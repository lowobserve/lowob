from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import Mock, patch

from indexnow import ORIGIN
from indexnow_after_build import BUILD_APP, BUILD_NAME, GitHub, WORKFLOW, main_history, next_release, reconcile
from indexnow_release import changed_routes, release_snapshot, verify_live


def write_site(dist, pages, listed=None, redirects=''):
    for route, body in pages.items():
        file = dist / route.lstrip('/') / 'index.html'
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(body)
    paths = pages.keys() if listed is None else listed
    locations = ''.join(f'<url><loc>{ORIGIN}{path}</loc></url>' for path in paths)
    (dist / 'sitemap.xml').write_text(f'<urlset>{locations}</urlset>')
    (dist / '_redirects').write_text(redirects)


class ProductionCheckTests(unittest.TestCase):
    def test_preview_pending_failed_and_other_workers_cannot_authorize_submission(self):
        github = GitHub('test-token', '1')
        build = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
        worker = 'https://dash.cloudflare.com/e21152bca2de7e82e97c4f856f14119f/workers/services/view/lowob'
        valid = {
            'app': {'id': BUILD_APP}, 'name': BUILD_NAME, 'head_sha': 'main-sha',
            'status': 'completed', 'conclusion': 'success', 'external_id': build,
            'details_url': f'{worker}/production/builds/{build}', 'check_suite': {'id': 10},
        }
        wrong_checks = [
            {**valid, 'details_url': f'{worker}/production/previews/sync/builds/{build}'},
            {**valid, 'details_url': valid['details_url'].replace('/lowob/', '/other/')},
            {**valid, 'status': 'in_progress', 'conclusion': None},
            {**valid, 'conclusion': 'failure'},
            {**valid, 'head_sha': 'another-commit'},
            {**valid, 'app': {'id': 999}},
        ]
        with patch.object(github, 'items', return_value=wrong_checks), patch.object(github, 'request') as suite:
            self.assertIsNone(github.production_build('main-sha'))
            suite.assert_not_called()

        with patch.object(github, 'items', return_value=[valid]), patch.object(github, 'request') as suite:
            suite.return_value = {'head_branch': 'preview/sync', 'head_sha': 'main-sha'}
            self.assertIsNone(github.production_build('main-sha'))
            suite.return_value = {'head_branch': 'main', 'head_sha': 'main-sha'}
            self.assertEqual(github.production_build('main-sha'), build)

    def test_pending_release_spans_missed_runs_and_skips_a_failed_tip(self):
        github = Mock()
        github.acknowledged.side_effect = lambda sha: sha == 'notified'
        github.production_build.side_effect = {'failed': None, 'next': 'build-next', 'missed': 'build-missed'}.get
        self.assertEqual(next_release(github, ['failed', 'next', 'missed', 'notified'], []),
                         ('next', 'build-next', 'notified'))
        self.assertIsNone(next_release(github, ['notified'], []))

    def test_first_run_uses_the_latest_success_before_workflow_installation(self):
        github = Mock()
        github.acknowledged.return_value = False
        github.production_build.side_effect = {'first': 'first-build', 'live-base': 'old-build'}.get
        self.assertEqual(next_release(github, ['first'], ['failed-base', 'live-base']),
                         ('first', 'first-build', 'live-base'))

    def test_merge_commit_is_the_workflow_installation_on_first_parent_history(self):
        with TemporaryDirectory() as directory:
            repo = Path(directory)

            def run_git(*args):
                return subprocess.check_output(['git', '-c', 'user.name=IndexNow Test', '-c',
                                                'user.email=indexnow@example.com', *args],
                                               cwd=repo, text=True).strip()

            run_git('init', '-q', '-b', 'main')
            run_git('commit', '-q', '--allow-empty', '-m', 'Production baseline')
            base = run_git('rev-parse', 'HEAD')
            run_git('switch', '-q', '-c', 'preview')
            workflow = repo / WORKFLOW
            workflow.parent.mkdir(parents=True)
            workflow.write_text('name: IndexNow\n')
            run_git('add', WORKFLOW)
            run_git('commit', '-q', '-m', 'Add notification workflow')
            run_git('switch', '-q', 'main')
            run_git('merge', '--no-ff', '-q', '-m', 'Install workflow', 'preview')
            installed = run_git('rev-parse', 'HEAD')
            run_git('commit', '-q', '--allow-empty', '-m', 'Another production release')
            head = run_git('rev-parse', 'HEAD')
            with patch('indexnow_after_build.git', side_effect=run_git):
                self.assertEqual(main_history(), ([head, installed], [base]))


class ReleaseDeltaTests(unittest.TestCase):
    def test_delta_reports_changes_deletions_and_redirects_and_excludes_nonpublic_pages(self):
        with TemporaryDirectory() as directory:
            before, after = (Path(directory) / name for name in ('old', 'new'))
            write_site(before, {'/': 'home', '/change/': 'old', '/delete/': 'removed', '/private-later/': 'old'},
                       redirects='/old/ /change/ 301\n/steady/ /change/ 301\n')
            write_site(after, {'/': 'home', '/change/': 'new', '/new/': 'added', '/preview-only/': 'private',
                               '/private-later/': '<meta name="robots" content="noindex,follow">'},
                       redirects='/old/ /new/ 301\n/steady/ /change/ 301\n')
            previous = release_snapshot(before)
            changes = changed_routes(previous, release_snapshot(after, previous), after)
            self.assertEqual({change['path']: change['kind'] for change in changes}, {
                '/change/': 'modified', '/delete/': 'deleted', '/new/': 'new', '/old/': 'redirected',
            })
            self.assertEqual(changes[-1]['location'], ORIGIN + '/new/')

    def test_live_noindex_header_excludes_page_and_mismatch_blocks_the_batch(self):
        with TemporaryDirectory() as directory:
            dist = Path(directory)
            write_site(dist, {'/': 'home', '/page/': 'article'})
            changes = changed_routes({}, release_snapshot(dist), dist)
            responses = {'/': (200, None, b'home', ''), '/page/': (200, None, b'article', 'noindex')}
            with patch('indexnow_release.get_production', side_effect=responses.__getitem__):
                self.assertEqual([change['path'] for change in verify_live(changes)], ['/'])
            responses['/page/'] = (200, None, b'older article', '')
            with patch('indexnow_release.get_production', side_effect=responses.__getitem__):
                with self.assertRaisesRegex(RuntimeError, '/page/'):
                    verify_live(changes)

    def test_receipt_is_written_only_after_indexnow_accepts_the_live_delta(self):
        with TemporaryDirectory() as directory:
            before, after = (Path(directory) / name for name in ('old', 'new'))
            write_site(before, {'/': 'home', '/updated/': 'before'})
            write_site(after, {'/': 'home', '/updated/': 'after'})
            github = Mock()
            github.acknowledged.return_value = False
            github.production_build.side_effect = {'after': 'build', 'before': 'previous'}.get
            with (
                patch('indexnow_after_build.main_history', return_value=(['after'], ['before'])),
                patch('indexnow_after_build.extract_dist', side_effect=lambda sha, _: {'before': before, 'after': after}[sha]),
                patch('indexnow_after_build.site_key', return_value='test-key'),
                patch('indexnow_after_build.verify_production', side_effect=lambda _, changes: changes),
                patch('indexnow_after_build.submit_batch') as submit,
            ):
                submit.side_effect = RuntimeError('IndexNow rejected the request')
                with self.assertRaisesRegex(RuntimeError, 'IndexNow rejected'):
                    reconcile(github)
                github.acknowledge.assert_not_called()
                submit.reset_mock(side_effect=True)
                submit.return_value = 200
                reconcile(github)
                submit.assert_called_once_with('test-key', [ORIGIN + '/updated/'])
                github.acknowledge.assert_called_once_with('after', 1)


if __name__ == '__main__':
    unittest.main()
