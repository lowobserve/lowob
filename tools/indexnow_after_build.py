#!/usr/bin/env python3
"""Submit changes from a confirmed production Workers Build to IndexNow."""

from collections import Counter
import json
import os
from pathlib import Path
import re
import subprocess
import tarfile
from tempfile import TemporaryDirectory
from time import sleep
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from indexnow import BATCH_LIMIT, ORIGIN, site_key, submit_batch
from indexnow_release import changed_routes, release_snapshot, verify_key, verify_live


REPOSITORY = 'lowobserve/lowob'
WORKFLOW = '.github/workflows/indexnow-production.yml'
RECEIPT = 'indexnow/production'
BUILD_NAME = 'Workers Builds: lowob'
BUILD_APP = 85455
BUILD_URL = re.compile(
    r'https://dash\.cloudflare\.com/e21152bca2de7e82e97c4f856f14119f'
    r'/workers/services/view/lowob/production/builds/([0-9a-f-]{36})'
)


class GitHub:
    def __init__(self, token, run_id):
        self.token = token
        self.run_id = run_id

    def request(self, path, payload=None):
        request = Request(
            f'https://api.github.com/repos/{REPOSITORY}/{path}',
            data=None if payload is None else json.dumps(payload).encode(),
            headers={
                'Accept': 'application/vnd.github+json',
                'Authorization': f'Bearer {self.token}',
                'Content-Type': 'application/json',
                'User-Agent': 'lowob-indexnow',
                'X-GitHub-Api-Version': '2022-11-28',
            },
        )
        with urlopen(request, timeout=20) as response:
            return json.load(response)

    def items(self, path, key=None, **filters):
        page = 1
        while True:
            query = urlencode({'per_page': 100, 'page': page, **filters})
            result = self.request(f'{path}?{query}')
            rows = result if key is None else result[key]
            yield from rows
            if len(rows) < 100:
                return
            page += 1

    def production_build(self, commit):
        checks = self.items(f'commits/{commit}/check-runs', 'check_runs',
                            app_id=BUILD_APP, check_name=BUILD_NAME, filter='all')
        for check in checks:
            url = BUILD_URL.fullmatch(check.get('details_url') or '')
            if not url or url[1] != check.get('external_id'):
                continue
            if (check['app']['id'], check['name'], check['head_sha'], check['status'], check['conclusion']) != (
                BUILD_APP, BUILD_NAME, commit, 'completed', 'success'
            ):
                continue
            suite = self.request(f"check-suites/{check['check_suite']['id']}")
            if suite['head_branch'] == 'main' and suite['head_sha'] == commit:
                return url[1]
        return None

    def acknowledged(self, commit):
        return any(status['context'] == RECEIPT and status['state'] == 'success'
                   for status in self.items(f'commits/{commit}/statuses'))

    def acknowledge(self, commit, count):
        self.request(f'statuses/{commit}', {
            'context': RECEIPT,
            'state': 'success',
            'description': f'IndexNow accepted {count} URLs' if count else 'No eligible URL changes',
            'target_url': f'https://github.com/{REPOSITORY}/actions/runs/{self.run_id}',
        })


def git(*args):
    return subprocess.check_output(['git', *args], text=True).strip()


def main_history():
    commits = git('rev-list', '--first-parent', 'HEAD').splitlines()
    installed = git('log', '--first-parent', '--diff-merges=first-parent', '--diff-filter=A',
                    '-1', '--no-patch', '--format=%H', 'HEAD', '--', WORKFLOW)
    if installed not in commits:
        raise RuntimeError('Cannot locate workflow installation in the main branch history.')
    boundary = commits.index(installed) + 1
    return commits[:boundary], commits[boundary:]


def next_release(github, current, earlier):
    target = None
    for commit in current:
        if github.acknowledged(commit):
            return (*target, commit) if target else None
        if target is None and (build := github.production_build(commit)):
            target = (commit, build)
    if target is None:
        return None

    # The first run starts from the last deployed main commit before this workflow existed.
    # Later runs use the last GitHub receipt, so a failed notification can be caught up.
    for commit in earlier:
        if github.production_build(commit):
            return (*target, commit)
    raise RuntimeError('Cannot identify a successful production build to use as the initial baseline.')


def wait_for_build(github, commit):
    for attempt in range(25):
        if github.production_build(commit):
            return
        if attempt == 0:
            print(f'Waiting for the production Workers Build for {commit[:12]}.', flush=True)
        if attempt < 24:
            sleep(10)


def extract_dist(commit, destination):
    with subprocess.Popen(['git', 'archive', commit, 'dist'], stdout=subprocess.PIPE) as process:
        with tarfile.open(fileobj=process.stdout, mode='r|') as archive:
            archive.extractall(destination, filter='data')
        if process.wait() != 0:
            raise RuntimeError(f'Could not read dist/ from {commit}.')
    return destination / 'dist'


def verify_production(key, changes):
    for delay in (2, 4, 8, None):
        try:
            verify_key(key)
            return verify_live(changes)
        except (OSError, RuntimeError):
            if delay is None:
                raise
            sleep(delay)


def reconcile(github, wait=False):
    current, earlier = main_history()
    if github.acknowledged(current[0]):
        print('The current main commit already has an IndexNow receipt.')
        return
    if wait:
        wait_for_build(github, current[0])
    release = next_release(github, current, earlier)
    if release is None:
        print('No successful production build with pending IndexNow changes.')
        return

    target, build, base = release
    print(f'Production build {build}. Comparing {base[:12]} to {target[:12]}.', flush=True)
    with TemporaryDirectory(prefix='lowob-indexnow-') as directory:
        scratch = Path(directory)
        previous = release_snapshot(extract_dist(base, scratch / 'before'))
        dist = extract_dist(target, scratch / 'after')
        changes = changed_routes(previous, release_snapshot(dist, previous), dist)
        print(f'IndexNow changes: {dict(Counter(change["kind"] for change in changes))}', flush=True)
        urls = []
        if changes:
            key = site_key(dist)
            urls = [ORIGIN + change['path'] for change in verify_production(key, changes)]
            for start in range(0, len(urls), BATCH_LIMIT):
                batch = urls[start:start + BATCH_LIMIT]
                status = submit_batch(key, batch)
                print(f'IndexNow received {len(batch)} URLs (HTTP {status}).', flush=True)
    github.acknowledge(target, len(urls))


def main():
    if os.environ.get('GITHUB_REPOSITORY') != REPOSITORY or os.environ.get('GITHUB_REF') != 'refs/heads/main':
        raise SystemExit('IndexNow submission runs only in lowobserve/lowob on main.')
    try:
        reconcile(GitHub(os.environ['GH_TOKEN'], os.environ['GITHUB_RUN_ID']),
                  wait=os.environ.get('GITHUB_EVENT_NAME') == 'push')
    except (OSError, RuntimeError, ValueError) as error:
        raise SystemExit(str(error)) from error


if __name__ == '__main__':
    main()
