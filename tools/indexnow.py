#!/usr/bin/env python3
"""Notify IndexNow (Bing, Yandex, Seznam, Naver and others; Bing feeds ChatGPT and Copilot search)
of new or changed lowob.com URLs. Run AFTER the site is live, so the key file is reachable.

  python3 indexnow.py --dist /path/to/lowob/dist                # every URL in sitemap.xml
  python3 indexnow.py --dist /path/to/lowob/dist --since 2026-11-16   # only URLs with lastmod on/after a date
  python3 indexnow.py --dist dist --only /news/ /research/what-is-sr-26-2/   # just these

The key file <key>.txt must be served at https://lowob.com/<key>.txt (it is in dist/).
"""
import argparse, json, re
from http.client import HTTPSConnection
from pathlib import Path
from urllib.parse import urlsplit

HOST = 'lowob.com'
ORIGIN = f'https://{HOST}'
BATCH_LIMIT = 10000


def site_key(dist):
    paths = [path for path in dist.glob('*.txt')
             if re.fullmatch(r'[0-9a-f]{32}', path.stem)
             and path.read_text().strip() == path.stem]
    if len(paths) != 1:
        raise ValueError('Expected one IndexNow key file at the root of the release.')
    return paths[0].stem


def submit_batch(key, urls):
    if not 0 < len(urls) <= BATCH_LIMIT:
        raise ValueError(f'IndexNow expects between 1 and {BATCH_LIMIT} URLs per batch.')
    if any(urlsplit(url).scheme != 'https' or urlsplit(url).netloc != HOST for url in urls):
        raise ValueError(f'IndexNow batches must contain only HTTPS URLs on {HOST}.')
    body = {'host': HOST, 'key': key, 'keyLocation': f'{ORIGIN}/{key}.txt', 'urlList': urls}
    connection = HTTPSConnection('api.indexnow.org', timeout=30)
    try:
        connection.request('POST', '/indexnow', json.dumps(body).encode(),
                           {'Content-Type': 'application/json; charset=utf-8'})
        response = connection.getresponse()
        if response.status not in (200, 202):
            raise RuntimeError(f'IndexNow returned HTTP {response.status}.')
        return response.status
    finally:
        connection.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--dist', required=True)
    ap.add_argument('--since', help='YYYY-MM-DD; only URLs whose lastmod is on or after this date')
    ap.add_argument('--only', nargs='+', help='paths or full URLs to send instead of the sitemap, e.g. /news/ /research/what-is-sr-26-2/')
    ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()
    dist = Path(a.dist)
    key = site_key(dist)
    sm = (dist / 'sitemap.xml').read_text()
    urls = []
    for loc, lastmod in re.findall(r'<loc>([^<]+)</loc>(?:<lastmod>([^<]+)</lastmod>)?', sm):
        if a.since and (not lastmod or lastmod[:10] < a.since):
            continue
        urls.append(loc)
    if a.only:
        urls = [u if u.startswith('http') else f'https://{HOST}' + (u if u.startswith('/') else '/' + u) for u in a.only]
    for extra in ([] if a.only else ['https://lowob.com/llms.txt', 'https://lowob.com/llms-full.txt', 'https://lowob.com/research/summaries.md', 'https://lowob.com/research/feed.xml', 'https://lowob.com/news/feed.xml']):
        if extra not in urls:
            urls.append(extra)
    urls = list(dict.fromkeys(urls))
    print(f'{len(urls)} URLs')
    if a.dry_run or not urls:
        return
    for start in range(0, len(urls), BATCH_LIMIT):
        status = submit_batch(key, urls[start:start + BATCH_LIMIT])
        print('IndexNow response:', status)


if __name__ == '__main__':
    main()
