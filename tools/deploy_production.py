#!/usr/bin/env python3
"""Publish a reviewed Lowob build and notify IndexNow after production verification."""

import argparse
from collections import Counter
from contextlib import contextmanager
from fcntl import flock, LOCK_EX
from hashlib import sha256
import json
import os
from pathlib import Path
from subprocess import run
from tempfile import NamedTemporaryFile, TemporaryDirectory
from time import sleep
from uuid import UUID

from indexnow import BATCH_LIMIT, ORIGIN, site_key, submit_batch
from indexnow_release import changed_routes, release_snapshot, verify_key, verify_live


def save_state(path, state):
    with NamedTemporaryFile(mode='w', dir=path.parent, delete=False, encoding='utf-8') as stream:
        temporary = Path(stream.name)
        json.dump(state, stream, separators=(',', ':'), sort_keys=True)
        stream.write('\n')
        stream.flush()
        os.fsync(stream.fileno())
    os.replace(temporary, path)


@contextmanager
def lock_state(path):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.with_suffix(path.suffix + '.lock').open('a') as lock:
        flock(lock, LOCK_EX)
        yield


def active_version(status):
    versions = status['versions']
    if len(versions) != 1 or versions[0]['percentage'] != 100:
        raise RuntimeError('Expected one Lowob version at 100% on production.')
    return str(UUID(versions[0]['version_id']))


def build_digest(dist, config):
    digest = sha256(config.read_bytes())
    for asset in sorted(dist.rglob('*')):
        if asset.is_symlink():
            raise ValueError('Release assets must be regular files and directories.')
        if asset.is_file():
            digest.update(asset.relative_to(dist).as_posix().encode() + b'\0')
            digest.update(sha256(asset.read_bytes()).digest())
    return digest.hexdigest()


class Production:
    def __init__(self, config, state, wrangler):
        self.config = config.resolve()
        self.state_path = state.resolve()
        settings = json.loads(self.config.read_text())
        if settings.get('name') != 'lowob':
            raise ValueError('Expected the Cloudflare Worker named lowob.')
        self.dist = (self.config.parent / settings['assets']['directory']).resolve()
        if self.state_path.is_relative_to(self.dist):
            raise ValueError('Keep the IndexNow state outside the published assets directory.')
        self.wrangler = [wrangler] if wrangler else ['npx', '--yes', 'wrangler@4.171.0']

    def cloudflare(self, *args, capture=False, env=None):
        return run([*self.wrangler, *args, '--config', str(self.config)],
                   cwd=self.config.parent, env=env, check=True, text=True,
                   stdout=-1 if capture else None).stdout

    def status(self):
        return json.loads(self.cloudflare('deployments', 'status', '--name', 'lowob', '--json', capture=True))

    def require_active(self, version):
        if active_version(self.status()) != version:
            raise RuntimeError('Cloudflare production changed. Check the release state before continuing.')

    def load(self):
        if not self.state_path.is_file():
            raise RuntimeError('Initialize IndexNow state from the currently deployed release first.')
        state = json.loads(self.state_path.read_text())
        if state.get('origin') != ORIGIN:
            raise ValueError('The release state does not belong to lowob.com.')
        return state

    def initialize(self, verified_status=None):
        if self.state_path.exists():
            raise RuntimeError('This production state already exists.')
        status = json.loads(verified_status.read_text()) if verified_status else self.status()
        routes = release_snapshot(self.dist)
        verify_live([{'path': path, **routes[path]} for path in ('/', '/research/', '/cortex/stack/') if path in routes])
        save_state(self.state_path, {'origin': ORIGIN, 'active': {'version': active_version(status), 'routes': routes}, 'pending': None})
        print(f'Initialized the current production baseline with {len(routes)} URLs.')

    def plan(self, state, routes):
        changes = changed_routes(state['active']['routes'], routes, self.dist)
        print('IndexNow plan:', dict(Counter(row['kind'] for row in changes)))
        return changes

    def upload(self, message):
        with TemporaryDirectory() as scratch:
            trace = Path(scratch) / 'wrangler.jsonl'
            self.cloudflare('versions', 'upload', '--keep-vars', '--strict', '--message', message,
                            env={**os.environ, 'WRANGLER_OUTPUT_FILE_PATH': str(trace)})
            records = [json.loads(line) for line in trace.read_text().splitlines()]
            uploads = [item for item in records if item.get('type') == 'version-upload' and item.get('worker_name') == 'lowob']
            if len(uploads) != 1:
                raise RuntimeError('Wrangler did not report exactly one uploaded Lowob version.')
            return str(UUID(uploads[0]['version_id']))

    def finish(self, state):
        pending = state['pending']
        version = pending['version']
        for delay in (1, 2, 4, None):
            try:
                self.require_active(version)
                break
            except RuntimeError:
                if delay is None:
                    raise
                sleep(delay)
        remaining = pending['changes'][pending['submitted']:]
        if remaining:
            key = site_key(self.dist)
            for delay in (2, 4, 8, None):
                try:
                    verify_key(key)
                    verify_live(remaining)
                    break
                except (OSError, RuntimeError):
                    if delay is None:
                        raise
                    sleep(delay)
            for start in range(0, len(remaining), BATCH_LIMIT):
                batch = remaining[start:start + BATCH_LIMIT]
                self.require_active(version)
                status = submit_batch(key, [ORIGIN + change['path'] for change in batch])
                pending['submitted'] += len(batch)
                save_state(self.state_path, state)
                print(f'IndexNow received {len(batch)} URLs (HTTP {status}).')
        else:
            print('No pending IndexNow URLs for this deployment.')
        state['active'] = {'version': version, 'routes': pending['routes']}
        state['pending'] = None
        save_state(self.state_path, state)

    def publish(self, state, message):
        deployed = self.status()
        previous_version = active_version(deployed)
        pending = state['pending']
        digest = build_digest(self.dist, self.config)
        if pending and pending['version'] == previous_version:
            self.finish(state)
            if pending['digest'] == digest:
                return
        if state['active']['version'] != previous_version:
            raise RuntimeError('The recorded baseline does not match production. Reconcile the last deployed artifact.')
        routes = release_snapshot(self.dist, state['active']['routes'])
        changes = self.plan(state, routes)
        if changes:
            site_key(self.dist)
        version = self.upload(message)
        if build_digest(self.dist, self.config) != digest:
            raise RuntimeError('The staged build changed during upload.')
        if self.status()['id'] != deployed['id']:
            raise RuntimeError('Another release was deployed before promotion.')
        state['pending'] = {'version': version, 'routes': routes, 'digest': digest,
                            'changes': changes, 'submitted': 0}
        save_state(self.state_path, state)
        self.cloudflare('versions', 'deploy', f'{version}@100%', '--message', message, '--yes')
        self.finish(state)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=('initialize', 'plan', 'publish', 'retry'))
    parser.add_argument('--config', type=Path, required=True, help='Wrangler config for the reviewed artifact')
    parser.add_argument('--state', type=Path, required=True, help='persistent state file shared by production releases')
    parser.add_argument('--wrangler', help='Wrangler executable; defaults to the pinned npm version')
    parser.add_argument('--verified-status', type=Path, help='recorded Cloudflare status for the verified live artifact')
    parser.add_argument('--message', default='Publish reviewed Lowob release')
    args = parser.parse_args()
    if args.verified_status and args.action != 'initialize':
        parser.error('--verified-status is only for initializing the baseline')
    production = Production(args.config, args.state, args.wrangler)
    with lock_state(production.state_path):
        if args.action == 'initialize':
            production.initialize(args.verified_status)
            return
        state = production.load()
        if args.action == 'plan':
            changes = production.plan(state, release_snapshot(production.dist, state['active']['routes']))
            for change in changes:
                print(f"{change['kind']} {ORIGIN}{change['path']}")
        elif args.action == 'retry':
            if state['pending']:
                production.finish(state)
            else:
                print('No pending IndexNow submission.')
        else:
            production.publish(state, args.message)


if __name__ == '__main__':
    try:
        main()
    except (RuntimeError, ValueError) as error:
        raise SystemExit(str(error)) from error
