"""Compare deployable Lowob artifacts and validate the corresponding public URLs."""

from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from html.parser import HTMLParser
from http.client import HTTPSConnection
from pathlib import PurePosixPath
import re
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

from indexnow import HOST, ORIGIN


REDIRECT_STATUSES = {301, 302, 303, 307, 308}
PRIVATE_SEGMENT = re.compile(r'^_?(?:review|preview|private|staging)$', re.I)
PREVIEW_ROOT = re.compile(r'^(?:preview|directory-preview|review-preview|staging)(?:-|$)', re.I)
REDIRECT_VARIABLE = re.compile(r'(\*|:[A-Za-z]\w*)')
NOINDEX = re.compile(r'\b(?:noindex|none)\b', re.I)
ROBOTS_NAMES = {'robots', 'bingbot', 'yandex', 'naverbot', 'seznambot', 'yepbot'}
EDGE_WEBMCP = re.compile(
    rb'<script\b(?=[^>]*\bsrc=["\'](?:https://lowob\.com)?/\.webmcp/bridge\.js["\'])'
    rb'(?=[^>]*\bdata-packs=)[^>]*>\s*</script>', re.I
)
EDGE_ANALYTICS = re.compile(
    rb'<script\b(?=[^>]*\bsrc=["\']https://static\.cloudflareinsights\.com/beacon\.min\.js(?:/[^"\'\s]+)?["\'])'
    rb'(?=[^>]*\bdata-cf-beacon=)[^>]*>\s*</script>\r?\n(?=</body>)', re.I
)


def public_route(value):
    url = urlsplit(value)
    if (url.scheme, url.netloc) not in {('', ''), ('https', HOST)} or url.query or url.fragment:
        return None
    route = url.path
    decoded = unquote(route)
    if not route.startswith('/') or decoded.startswith('//') or '\\' in decoded:
        return None
    segments = decoded.strip('/').split('/')
    if PREVIEW_ROOT.match(segments[0]) or any(part in {'.', '..'} or PRIVATE_SEGMENT.fullmatch(part) for part in segments):
        return None
    return route


def backing_file(dist, route):
    path = dist / PurePosixPath(unquote(route).lstrip('/'))
    options = (path / 'index.html',) if route.endswith('/') else (
        path, path.with_suffix('.html'), path / 'index.html'
    )
    return next((item for item in options if item.is_file() and item.resolve().is_relative_to(dist)), None)


class RobotsMeta(HTMLParser):
    noindex = False

    def handle_starttag(self, tag, attributes):
        if tag == 'meta':
            attrs = dict(attributes)
            if (attrs.get('name') or '').lower() in ROBOTS_NAMES and NOINDEX.search(attrs.get('content') or ''):
                self.noindex = True


def fingerprint(file):
    body = file.read_bytes()
    if file.suffix == '.html':
        closing_head = body.lower().find(b'</head>')
        head = body if closing_head < 0 else body[:closing_head]
        metadata = RobotsMeta()
        metadata.feed(head.decode('utf-8-sig', errors='replace'))
        if metadata.noindex:
            return None
    return {'status': 200, 'sha256': sha256(body).hexdigest()}


def redirect_expression(route):
    parts = []
    for segment in REDIRECT_VARIABLE.split(route):
        if segment == '*':
            parts.append('(?P<splat>.*)')
        elif re.fullmatch(r':[A-Za-z]\w*', segment):
            parts.append(f'(?P<{segment[1:]}>[^/]+)')
        else:
            parts.append(re.escape(segment))
    return re.compile(''.join(parts))


def release_snapshot(dist, previous=None):
    dist = dist.resolve()
    root = ElementTree.parse(dist / 'sitemap.xml').getroot()
    pages = {}
    if root.tag.split('}')[-1] != 'urlset':
        raise ValueError('Expected the static site sitemap to contain a urlset.')
    for node in root.findall('./{*}url/{*}loc'):
        route = public_route(node.text or '')
        if not route:
            continue
        asset = backing_file(dist, route)
        if not asset:
            raise ValueError(f'Sitemap URL has no staged file: {route}')
        if entry := fingerprint(asset):
            pages[route] = entry
    if '/' not in pages:
        raise ValueError('Expected the production homepage in sitemap.xml.')

    # Keep tracking previously listed pages that still have a deployable file.
    # A later release can then notify their deletion even if they left the sitemap earlier.
    for route, entry in (previous or {}).items():
        if entry['status'] == 200 and route not in pages and public_route(route) == route:
            asset = backing_file(dist, route)
            if asset and (current := fingerprint(asset)):
                pages[route] = current

    redirects, dynamic = {}, []
    rules = dist / '_redirects'
    if rules.exists():
        for line in rules.read_text().splitlines():
            fields = line.split()
            if not fields or fields[0].startswith('#'):
                continue
            source, target, *status_fields = fields
            route = public_route(source)
            if not route:
                continue
            status = int(status_fields[0]) if status_fields else 302
            if status not in REDIRECT_STATUSES:
                continue
            if REDIRECT_VARIABLE.search(route):
                dynamic.append((redirect_expression(route), target, status))
            else:
                redirects.setdefault(route, {'status': status, 'location': urljoin(ORIGIN + route, target)})
    # Resolve patterns against known pages and old URLs. An unexpanded pattern is not a URL.
    for route in pages.keys() | (previous or {}).keys():
        if route in redirects or public_route(route) != route:
            continue
        for expression, target, status in dynamic:
            match = expression.fullmatch(route)
            if match:
                destination = re.sub(r':[A-Za-z]\w*', lambda token: match.groupdict().get(token[0][1:], token[0]), target)
                redirects[route] = {'status': status, 'location': urljoin(ORIGIN + route, destination)}
                break
    return pages | redirects


def changed_routes(before, after, dist):
    dist = dist.resolve()
    changes = []
    for route in sorted(before.keys() | after.keys()):
        previous = before.get(route)
        current = after.get(route)
        if current is None:
            # Removing a URL from the sitemap does not necessarily remove its served file.
            retained = backing_file(dist, route)
            current = fingerprint(retained) if retained else {'status': 404}
            if current is None:
                continue
        if previous == current:
            continue
        status = current['status']
        if status in REDIRECT_STATUSES:
            kind = 'redirected'
        elif status == 404:
            kind = 'deleted'
        else:
            kind = 'modified' if previous else 'new'
        changes.append({'path': route, 'kind': kind, **current})
    return changes


def get_production(path):
    connection = HTTPSConnection(HOST, timeout=15)
    try:
        connection.request('GET', path, headers={'Cache-Control': 'no-cache', 'User-Agent': 'lowob-indexnow'})
        response = connection.getresponse()
        return response.status, response.getheader('Location'), response.read(), response.getheader('X-Robots-Tag', '')
    finally:
        connection.close()


def check_response(change, status, location, body):
    expected = change['status']
    if expected == 404:
        return status in (404, 410)
    if status != expected:
        return False
    if status in REDIRECT_STATUSES:
        return urljoin(ORIGIN + change['path'], location or '') == change['location']
    digest = change['sha256']
    if sha256(body).hexdigest() == digest:
        return True
    without_edge_tags = EDGE_ANALYTICS.sub(b'', EDGE_WEBMCP.sub(b'', body))
    return sha256(without_edge_tags).hexdigest() == digest


def verify_live(changes):
    def verify(change):
        if public_route(change['path']) != change['path']:
            raise ValueError('The release plan contained a non-production URL.')
        status, location, body, robots = get_production(change['path'])
        if not check_response(change, status, location, body):
            error = f"{change['path']} expected HTTP {change['status']} with release content, received HTTP {status}"
            return None, error
        return (None if status == 200 and NOINDEX.search(robots) else change), None

    with ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(verify, changes))
    errors = [error for _, error in results if error]
    if errors:
        raise RuntimeError('Live release did not match the IndexNow plan.\n' + '\n'.join(errors[:12]))
    return [change for change, _ in results if change]


def verify_key(key):
    status, _, body, _ = get_production(f'/{key}.txt')
    if status != 200 or body.decode('utf-8-sig').strip() != key:
        raise RuntimeError('The IndexNow key file is unavailable or different on production.')
