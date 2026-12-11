from http.client import HTTPSConnection
from hashlib import sha256
import json
from pathlib import Path
from subprocess import CalledProcessError
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import Mock, patch

import deploy_production as deploy
from indexnow import submit_batch
from indexnow_release import changed_routes, check_response, public_route, release_snapshot


OLD = '13d04c6c-e0ad-410c-a08e-0984a5a24eba'
NEW = 'a667fd07-1193-4e83-91cb-48f923ed10fe'


def status(version, deployment):
    return {'id': deployment, 'versions': [{'version_id': version, 'percentage': 100}]}


def make_site(root, pages, other_urls=(), redirects=''):
    root.mkdir()
    urls = list(other_urls)
    for route, body in pages.items():
        file = root / route.strip('/') / 'index.html'
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(body)
        urls.append('https://lowob.com' + route)
    (root / 'sitemap.xml').write_text('<urlset>' + ''.join(f'<url><loc>{u}</loc></url>' for u in urls) + '</urlset>')
    (root / '_redirects').write_text(redirects)


class ReleaseDiffTest(unittest.TestCase):
    def test_editorial_urls_are_not_confused_with_preview_paths(self):
        self.assertIsNone(public_route('/directory-preview-gc-beta/entity/aave/'))
        self.assertIsNone(public_route('/research/_review/sample/'))
        self.assertEqual(public_route('/news/ireland-dpc-ai-training-private-messages/'),
                         '/news/ireland-dpc-ai-training-private-messages/')

    def test_dynamic_redirects_expand_only_for_known_public_urls(self):
        with TemporaryDirectory() as scratch:
            root = Path(scratch)
            old, new = root / 'old', root / 'new'
            make_site(old, {'/': 'same', '/category/a/': 'old', '/category/b/': 'old'})
            make_site(new, {'/': 'same'}, redirects='/category/b/ /special/ 301\n/category/* /new/:splat 308\n')
            before = release_snapshot(old)
            changes = changed_routes(before, release_snapshot(new, before), new)
            self.assertEqual({entry['path']: entry['location'] for entry in changes},
                             {'/category/a/': 'https://lowob.com/new/a/', '/category/b/': 'https://lowob.com/special/'})

    def test_live_comparison_handles_only_known_edge_injection(self):
        expected = b'<body>Reviewed</body>'
        change = {'path': '/', 'status': 200, 'sha256': sha256(expected).hexdigest()}
        analytics = (b'<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js/v1" '
                     b'data-cf-beacon="fixture"></script>\n')
        bridge = b'<script src="/.webmcp/bridge.js" data-packs="c2pa"></script>'
        served = b'<body>Reviewed' + bridge + analytics + b'</body>'
        self.assertTrue(check_response(change, 200, None, served))
        self.assertFalse(check_response(change, 200, None, served.replace(b'Reviewed', b'Unexpected')))

    def test_public_change_types_preview_exclusion_and_no_change(self):
        with TemporaryDirectory() as scratch:
            root = Path(scratch)
            old, new = root / 'old', root / 'new'
            make_site(old, {'/': 'same', '/edited/': 'before', '/deleted/': 'gone',
                            '/merged/': 'move', '/removed-from-sitemap/': 'still here'},
                      redirects='/old-target/ /edited/ 301\n/removed-redirect/ /edited/ 301\n')
            make_site(new, {'/': 'same', '/edited/': 'after', '/added/': 'new', '/review-preview/': 'hidden'},
                      other_urls=('https://branch-lowob.workers.dev/',),
                      redirects='/merged/ /edited/ 301\n/old-target/ /added/ 308\n/review-preview/ /added/ 301\n')
            retained = new / 'removed-from-sitemap'
            retained.mkdir()
            (retained / 'index.html').write_text('still here')
            before = release_snapshot(old)
            after = release_snapshot(new, before)
            self.assertEqual(changed_routes(after, after, new), [])
            self.assertEqual({change['path']: change['kind'] for change in changed_routes(before, after, new)},
                             {'/added/': 'new', '/deleted/': 'deleted', '/edited/': 'modified',
                              '/merged/': 'redirected', '/old-target/': 'redirected', '/removed-redirect/': 'deleted'})
            self.assertTrue(check_response({'path': '/deleted/', 'status': 404}, 410, None, b''))
            self.assertFalse(check_response({'path': '/deleted/', 'status': 404}, 200, None, b''))
            self.assertIn('/removed-from-sitemap/', after)
            retained.joinpath('index.html').unlink()
            self.assertEqual([item['kind'] for item in changed_routes(after, release_snapshot(new, after), new)], ['deleted'])


class ProductionFlowTest(unittest.TestCase):
    def setUp(self):
        temporary = TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name)
        self.dist = self.root / 'dist'
        make_site(self.dist, {'/': 'after', '/added/': 'new'})
        self.config = self.root / 'wrangler.jsonc'
        self.config.write_text(json.dumps({'name': 'lowob', 'assets': {'directory': './dist'}}))
        original = self.root / 'before'
        make_site(original, {'/': 'before'})
        self.production = deploy.Production(self.config, self.root / 'state.json', 'wrangler')
        self.state = {'origin': 'https://lowob.com', 'active': {'version': OLD, 'routes': release_snapshot(original)}, 'pending': None}
        deploy.save_state(self.production.state_path, self.state)
        self.production.upload = Mock(return_value=NEW)
        self.production.status = Mock(return_value=status(OLD, 'old'))

    @patch.object(deploy, 'submit_batch')
    @patch.object(deploy, 'site_key', return_value='fixture-key')
    def test_failed_promotion_never_submits(self, key, submit):
        self.production.cloudflare = Mock(side_effect=CalledProcessError(1, 'wrangler'))
        with self.assertRaises(CalledProcessError):
            self.production.publish(self.state, 'Test only')
        submit.assert_not_called()
        self.assertEqual(self.production.load()['active']['version'], OLD)

    @patch.object(deploy, 'sleep')
    @patch.object(deploy, 'submit_batch')
    @patch.object(deploy, 'site_key', return_value='fixture-key')
    def test_successful_command_without_live_version_never_submits(self, key, submit, sleep):
        self.production.cloudflare = Mock()
        with self.assertRaises(RuntimeError):
            self.production.publish(self.state, 'Test only')
        submit.assert_not_called()
        self.assertEqual(self.production.load()['pending']['version'], NEW)

    @patch.object(deploy, 'BATCH_LIMIT', 1)
    @patch.object(deploy, 'verify_key')
    @patch.object(deploy, 'verify_live')
    @patch.object(deploy, 'submit_batch', side_effect=[200, RuntimeError('Temporary failure'), 202])
    @patch.object(deploy, 'site_key', return_value='fixture-key')
    def test_success_verifies_then_retries_only_unacknowledged_batch(self, key, submit, verify, check_key):
        def promote(*args):
            self.assertIn(f'{NEW}@100%', args)
            submit.assert_not_called()
            self.production.status.return_value = status(NEW, 'new')
        self.production.cloudflare = Mock(side_effect=promote)
        with self.assertRaisesRegex(RuntimeError, 'Temporary failure'):
            self.production.publish(self.state, 'Test only')
        journal = self.production.load()
        self.assertEqual(journal['pending']['submitted'], 1)
        verify.assert_called_once()
        self.production.finish(journal)
        self.assertEqual([call.args[1] for call in submit.call_args_list],
                         [['https://lowob.com/'], ['https://lowob.com/added/'], ['https://lowob.com/added/']])
        self.assertEqual(self.production.load()['active']['version'], NEW)
        self.assertIsNone(self.production.load()['pending'])

    @patch.object(deploy, 'submit_batch')
    def test_identical_release_updates_baseline_without_notifying(self, submit):
        self.state['active']['routes'] = release_snapshot(self.dist)
        self.production.cloudflare = Mock(side_effect=lambda *args: setattr(self.production.status, 'return_value', status(NEW, 'new')))
        self.production.publish(self.state, 'Test only')
        submit.assert_not_called()
        self.assertEqual(self.production.load()['active']['version'], NEW)


class IndexNowRequestTest(unittest.TestCase):
    @patch('indexnow.HTTPSConnection', spec=HTTPSConnection)
    def test_payload_only_uses_canonical_host(self, https):
        connection = https.return_value
        connection.getresponse.return_value.status = 200
        self.assertEqual(submit_batch('test-key', ['https://lowob.com/example/']), 200)
        method, endpoint, payload, headers = connection.request.call_args.args
        self.assertEqual((method, endpoint), ('POST', '/indexnow'))
        self.assertEqual(json.loads(payload)['urlList'], ['https://lowob.com/example/'])
        self.assertTrue(headers['Content-Type'].startswith('application/json'))
        with self.assertRaisesRegex(ValueError, 'only HTTPS URLs'):
            submit_batch('test-key', ['https://preview-lowob.workers.dev/'])
        connection.request.assert_called_once()


if __name__ == '__main__':
    unittest.main()
