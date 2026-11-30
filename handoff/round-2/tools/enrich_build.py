#!/usr/bin/env python3
"""Round 2 build step for lowob.com. Run it on the BUILT site, after the normal build and before deploy:

    python3 tools/enrich_build.py dist            # dist = the folder Cloudflare deploys
    python3 tools/enrich_build.py dist --dry-run  # report only

Standard library only. Adds static HTML and JSON-LD; no new scripts, so page speed is unaffected.
Safe to run twice: every insertion is marked and skipped if already there.
Because the site rebuilds daily, the calendar boxes stay current; past dates drop off on the next build.

What it does
  1. Series box ("In this series") on the 73 pages in data/clusters.csv.
  2. Calendar box ("On the calendar") on research articles whose market or topic matches Ground Control
     deadlines, events or regulatory dates. Up to 3 upcoming items, each linking to its Ground Control row.
  3. Directory <-> research links: "Covered in" on directory entries, "In the directory" on the ranked pages.
  4. Per-row calendar files (.ics) for every dated deadline, event and regulatory date, with an
     "Add to calendar" link on each row.
  5. JSON-LD ItemList on the directory and regulatory-dates pages; directory.json export next to the CSV.
  6. Replaces the boilerplate JSON-LD keywords ("..., enterprise brain, AI agents") with each page's own tags.
  7. Wraps the opening answer paragraph of older articles in <section id="answer">, as newer pages already do.
"""
import argparse, csv, datetime as dt, html, json, os, re, sys
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, '..', 'data')
MARK = 'data-r2'
MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split()

def esc(s): return html.escape(s or '', quote=True)
def short_date(iso):
    d = dt.date.fromisoformat(iso); return f'{d.day} {MONTHS[d.month-1]} {d.year}'

class Site:
    def __init__(self, root, dry):
        self.root, self.dry, self.changed, self.log = root, dry, {}, defaultdict(int)
    def path(self, url):
        p = os.path.join(self.root, url.strip('/'), 'index.html') if not url.endswith('.html') else os.path.join(self.root, url.strip('/'))
        return p
    def read(self, url):
        if url in self.changed: return self.changed[url]
        p = self.path(url)
        if not os.path.exists(p): return None
        return open(p, encoding='utf-8').read()
    def write(self, url, text):
        if text != self.read(url): self.changed[url] = text
    def put_file(self, rel, text):
        self.log['files written'] += 1
        if self.dry: return
        p = os.path.join(self.root, rel.strip('/')); os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, 'w', encoding='utf-8').write(text)
    def flush(self):
        if self.dry: return
        for url, text in self.changed.items(): open(self.path(url), 'w', encoding='utf-8').write(text)

def h1_of(page):
    m = re.search(r'<h1[^>]*>(.*?)</h1>', page or '', re.S)
    return html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip() if m else ''

def label(text, limit=70):
    if len(text) <= limit: return text
    for sep in ('?', ':'):
        i = text.find(sep)
        if 10 < i < limit: return text[:i + (1 if sep == '?' else 0)]
    return text[:limit].rsplit(' ', 1)[0] + '…'

def insert_box(page, box):
    """Before Related reading, else before Next move, else at the end of the article body."""
    for pat in (r'<section class="toc-featured-links"', r'<section class="research-next-action'):
        m = re.search(pat, page)
        if m: return page[:m.start()] + box + '\n' + page[m.start():]
    m = re.search(r'(<div[^>]+id="article-body"[^>]*>)', page)
    if m:
        # end of the article body: the matching </div> is hard to find with regex; fall back to before </main>
        pass
    i = page.find('</main>')
    return page[:i] + box + '\n' + page[i:] if i != -1 else None

# ---------- 1. series boxes ----------
def series_boxes(site):
    clusters = defaultdict(list)
    for r in csv.DictReader(open(os.path.join(DATA, 'clusters.csv'))): clusters[r['cluster']].append(r)
    for name, rows in clusters.items():
        titles = {r['url']: label(h1_of(site.read(r['url']))) for r in rows}
        for r in rows:
            page = site.read(r['url'])
            if page is None: site.log['series: page missing'] += 1; continue
            if f'{MARK}="series"' in page: continue
            items = ''.join(
                f'<li{" class=\"r2-hub\"" if o["role"]=="hub" else ""}><a href="{o["url"]}">{esc(titles[o["url"]] or o["intent"])}</a>'
                f'<span>{esc(o["intent"])}</span></li>' for o in rows if o['url'] != r['url'] and titles.get(o['url']))
            box = (f'<aside class="r2-box r2-series" {MARK}="series" aria-label="In this series">'
                   f'<p class="r2-eyebrow">In this series · {esc(name)}</p><ul>{items}</ul></aside>')
            new = insert_box(page, box)
            if new: site.write(r['url'], new); site.log['series boxes'] += 1

# ---------- tags from the research index ----------
def article_tags(site):
    idx = site.read('/research/') or ''
    tags = {}
    for m in re.finditer(r'<a class="research-card" href="([^"]+)"[^>]*data-tags="([^"]*)"', idx):
        tags.setdefault(m.group(1), [t for t in html.unescape(m.group(2)).split('|') if t])
    return tags

def markets_for(tags):
    """Map an article's tags to Ground Control markets and what to show."""
    flat = ' '.join(tags).lower()
    mk = set()
    if re.search(r'crypto|web3|tokeniz|stablecoin|digital asset', flat): mk.add('web3')
    if re.search(r'fintech', flat): mk |= {'fintech'}
    if re.search(r'\bai\b|ai |agents|llm', flat) or 'AI' in tags: mk.add('ai')
    show = set()
    if 'regulation' in flat or 'governance' in flat or 'licensing' in flat: show.add('regulatory')
    if 'fundrais' in flat or 'capital' in flat or mk & {'web3', 'fintech'}: show.add('deadlines')
    if re.search(r'go-to-market|sales|marketing|partnerships|community|media|events|crypto|fintech|agents', flat): show.add('events')
    return mk, show

# ---------- 2. calendar boxes ----------
def calendar_boxes(site, gc, today, tags):
    reg = []
    for x in gc.get('regulatory', []):
        if not x.get('date') or x['date'] < today: continue
        text = (x.get('title') or '') + ' ' + (x.get('what') or '')
        m = {'web3', 'fintech'} if re.search(r'crypto|stablecoin', text, re.I) else {'ai'}
        reg.append(dict(date=x['date'], name=x.get('title') or x.get('when'), kind='Rule', markets=m,
                        url='/research/ground-control/regulation/#' + x['id']))
    dls = [dict(date=x['date'], name=x['name'], kind='Deadline',
                markets={'ai', 'web3'} if x.get('market') == 'both' else {x.get('market')},
                url='/research/ground-control/deadlines/#' + x['id'])
           for x in gc.get('deadlines', []) if x.get('date', '') >= today and x.get('id')]
    evs = [dict(date=x['start'], name=x['name'], kind='Event', markets={x.get('market')},
                url='/research/ground-control/events/#' + x['id'])
           for x in gc.get('events', []) if (x.get('start') or '') >= today and x.get('id')]
    pools = {'regulatory': sorted(reg, key=lambda i: i['date']), 'deadlines': sorted(dls, key=lambda i: i['date']),
             'events': sorted(evs, key=lambda i: i['date'])}
    for url, t in tags.items():
        if not re.match(r'^/research/[^/]+/$', url) or '/ground-control/' in url: continue
        page = site.read(url)
        if page is None or 'research-article-hero' not in page: continue
        page = re.sub(r'<aside[^>]*data-r2="calendar"[^>]*>.*?</aside>', '', page, flags=re.S)
        site.write(url, page)
        mk, show = markets_for(t)
        picked = []
        for kind in ('regulatory', 'deadlines', 'events'):
            if kind not in show: continue
            for it in pools[kind]:
                if it['markets'] & mk and it not in picked:
                    picked.append(it)
                    if sum(1 for p in picked if p['kind'] == it['kind']) >= (2 if kind != 'events' else 1): break
        picked = sorted(picked, key=lambda i: i['date'])[:3]
        if not picked: continue
        lis = ''.join(f'<li><time datetime="{i["date"]}">{short_date(i["date"])}</time>'
                      f'<a href="{i["url"]}">{esc(i["name"])}</a><span>{i["kind"]}</span></li>' for i in picked)
        box = (f'<aside class="r2-box r2-calendar" {MARK}="calendar" aria-label="On the calendar">'
               f'<p class="r2-eyebrow">On the calendar · <b>groundcontrol</b></p><ul>{lis}</ul>'
               f'<p class="r2-more"><a href="/research/ground-control/">See every date →</a></p></aside>')
        new = insert_box(page, box)
        if new: site.write(url, new); site.log['calendar boxes'] += 1

# ---------- 3. directory <-> research ----------
def slugify(s): return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', s.lower())).strip('-')

def dir_ids(page):
    ids = {}
    for m in re.finditer(r'<li class="gc-card" id="([^"]+)"[^>]*>\s*<h3>(?:<a[^>]*>)?(.*?)(?:</a>)?</h3>', page or '', re.S):
        ids[html.unescape(re.sub(r'<[^>]+>', '', m.group(2))).strip()] = m.group(1)
    return ids

def directory_links(site):
    rows = list(csv.DictReader(open(os.path.join(DATA, 'directory-research.csv'))))
    d_url = '/research/ground-control/directory/'
    page = site.read(d_url)
    if page is None: site.log['directory page missing'] += 1; return
    by_name = defaultdict(list); by_page = defaultdict(list); ids = dir_ids(page)
    for r in rows:
        by_name[r['directory_name']].append(r)
        if r['directory_name'] in ids: by_page[r['research_url']].append((r['directory_name'], ids[r['directory_name']]))
        else: site.log['directory: name not found on page'] += 1
    def add(m):
        li_open, rid, body = m.group(1), m.group(2), m.group(3)
        name = next((n for n, i in ids.items() if i == rid), None)
        if not name or name not in by_name or MARK in body: return m.group(0)
        links = ''.join(f'<a href="{r["research_url"]}">{esc(r["link_text"])}</a>' for r in by_name[name])
        site.log['directory entries linked'] += 1
        return f'{li_open}{body}<div class="gc-links" {MARK}="covered"><span>Covered in</span>{links}</div></li>'
    page = re.sub(r'(<li class="gc-card" id="([^"]+)"[^>]*>)(.*?)</li>', add, page, flags=re.S)
    site.write(d_url, page)
    for url, names in by_page.items():
        p = site.read(url)
        if p is None or f'{MARK}="in-directory"' in p: continue
        links = ', '.join(f'<a href="{d_url}#{i}">{esc(n)}</a>' for n, i in sorted(set(names)))
        box = (f'<aside class="r2-box r2-directory" {MARK}="in-directory" aria-label="In the directory">'
               f'<p class="r2-eyebrow">In the <b>groundcontrol</b> directory</p><p>{links}</p></aside>')
        new = insert_box(p, box)
        if new: site.write(url, new); site.log['ranked pages linked to directory'] += 1

# ---------- 4. per-row calendar files ----------
def parse_end(dates, start):
    m = re.search(r'to (\d{1,2}) ([A-Z][a-z]{2}) (\d{4})', dates or '')
    if m and m.group(2) in MONTHS:
        try: return dt.date(int(m.group(3)), MONTHS.index(m.group(2)) + 1, int(m.group(1)))
        except ValueError: pass
    return dt.date.fromisoformat(start)

def ics(uid, start, end, summary, url, desc=''):
    s = dt.date.fromisoformat(start); e = end + dt.timedelta(days=1)
    fold = lambda t: re.sub(r'([,;\\])', r'\\\1', t).replace('\n', ' ')
    return '\r\n'.join(['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//lowob//Ground Control//EN', 'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT', f'UID:{uid}@lowob.com', 'DTSTAMP:' + dt.datetime.now(dt.timezone.utc).strftime('%Y%m%dT%H%M%SZ'),
        f'DTSTART;VALUE=DATE:{s:%Y%m%d}', f'DTEND;VALUE=DATE:{e:%Y%m%d}', 'SUMMARY:' + fold(summary)[:200],
        'URL:' + url, 'DESCRIPTION:' + fold(desc)[:600], 'END:VEVENT', 'END:VCALENDAR', ''])

def row_calendars(site, gc, today):
    jobs = [('deadlines', '/research/ground-control/deadlines/', lambda x: (x.get('date'), x.get('date'), x['name'], x.get('detail', ''))),
            ('events', '/research/ground-control/events/', lambda x: (x.get('start'), parse_end(x.get('dates'), x['start']).isoformat() if x.get('start') else None, x['name'], x.get('where', ''))),
            ('regulatory', '/research/ground-control/regulation/', lambda x: (x.get('date'), x.get('date'), x.get('title') or x.get('when'), x.get('todo', '')))]
    for key, url, f in jobs:
        page = site.read(url)
        if page is None: site.log[f'{key} page missing'] += 1; continue
        made = {}
        for x in gc.get(key, []):
            start, end, name, desc = f(x)
            if not start or not x.get('id') or start < today: continue
            rel = f'/research/ground-control/data/ics/{x["id"]}.ics'
            site.put_file(rel, ics(x['id'], start, dt.date.fromisoformat(end), name, f'https://lowob.com{url}#{x["id"]}', desc))
            made[x['id']] = rel
        def add(m):
            li, rid, body = m.group(1), m.group(2), m.group(3)
            if rid not in made or f'{MARK}="ics"' in body: return m.group(0)
            link = f'<a href="{made[rid]}" download {MARK}="ics">Add to calendar</a>'
            site.log[f'{key}: calendar links'] += 1
            if '<div class="gc-side">' in body: body = body.replace('<div class="gc-side">', '<div class="gc-side">' + link, 1)
            else: body += f'<div class="gc-side">{link}</div>'
            return f'{li}{body}</li>'
        site.write(url, re.sub(r'(<li class="gc-row" id="([^"]+)"[^>]*>)(.*?)</li>', add, page, flags=re.S))

# ---------- 5. ItemList schema + directory.json ----------
def add_jsonld(site, url, obj, mark):
    page = site.read(url)
    if page is None or f'{MARK}="{mark}"' in page: return
    tag = f'<script type="application/ld+json" {MARK}="{mark}">{json.dumps(obj, ensure_ascii=False)}</script>'
    site.write(url, page.replace('</head>', tag + '\n</head>', 1)); site.log[f'schema: {mark}'] += 1

def schema_and_exports(site, gc):
    d_url = '/research/ground-control/directory/'
    items = []; ids = dir_ids(site.read(d_url))
    for i, x in enumerate(gc.get('directory', []), 1):
        types = ' '.join(x.get('types') or [])
        node = {'@type': 'Organization', 'name': x['name']}
        if x.get('url'): node['url'] = x['url']
        if x.get('description'): node['description'] = x['description']
        items.append({'@type': 'ListItem', 'position': i, 'url': f'https://lowob.com{d_url}#{ids.get(x["name"], slugify(x["name"]))}', 'item': node})
    add_jsonld(site, d_url, {'@context': 'https://schema.org', '@type': 'ItemList', 'name': 'Ground Control directory: AI and web3 funders, accelerators, events and vendors',
                             'numberOfItems': len(items), 'itemListElement': items}, 'dir-list')
    r_url = '/research/ground-control/regulation/'
    regs = [{'@type': 'ListItem', 'position': i, 'url': f'https://lowob.com{r_url}#{x["id"]}',
             'name': (x.get('title') or '') + (f' ({x["when"]})' if x.get('when') else ''), 'description': x.get('what', '')}
            for i, x in enumerate(gc.get('regulatory', []), 1) if x.get('id')]
    add_jsonld(site, r_url, {'@context': 'https://schema.org', '@type': 'ItemList', 'name': 'AI and crypto regulatory dates to watch',
                             'numberOfItems': len(regs), 'itemListElement': regs}, 'reg-list')
    site.put_file('/research/ground-control/data/directory.json',
                  json.dumps({'built': gc.get('built'), 'items': gc.get('directory', [])}, ensure_ascii=False, indent=1))
    page = site.read(d_url)
    if page and 'directory.json' not in page:
        page = re.sub(r'<a href="/research/ground-control/data/directory\.csv" download(?:="")?>directory\.csv</a>',
                            '<a href="/research/ground-control/data/directory.csv" download="">directory.csv</a> · '
                            '<a href="/research/ground-control/data/directory.json" download="">directory.json</a>', page, count=1)
        site.write(d_url, page); site.log['directory.json link'] += 1

# ---------- 6. keywords ----------
def fix_keywords(site, tags):
    for url, t in tags.items():
        page = site.read(url)
        if page is None or '"keywords"' not in page: continue
        words = []
        for x in t:
            x = x.split(':', 1)[-1].strip()
            if x and x.lower() not in [w.lower() for w in words]: words.append(x)
        def sub(m):
            block = m.group(2)
            try: j = json.loads(block)
            except Exception: return m.group(0)
            nodes = j.get('@graph', [j]) if isinstance(j, dict) else j
            hit = False
            for n in nodes:
                kw = n.get('keywords') if isinstance(n, dict) else None
                if isinstance(kw, str) and re.search(r'enterprise brain, AI agents$', kw):
                    own = [w for w in words if w]
                    n['keywords'] = ', '.join(own) if own else re.sub(r',?\s*enterprise brain, AI agents$', '', kw); hit = True
            return m.group(1) + (json.dumps(j, ensure_ascii=False) if hit else block) + m.group(3)
        new = re.sub(r'(<script type="application/ld\+json"[^>]*>)(.*?)(</script>)', sub, page, flags=re.S)
        if new != page: site.write(url, new); site.log['keywords fixed'] += 1

# ---------- 7. answer section on older articles ----------
def wrap_answers(site, tags):
    for url in tags:
        page = site.read(url)
        if page is None or 'id="answer"' in page or 'research-article-hero' not in page: continue
        m = re.search(r'(<div[^>]+id="article-body"[^>]*>\s*)<p class="kol-intro lowob-intro">(.*?)</p>', page, re.S)
        if not m: continue
        rep = (f'{m.group(1)}<section class="kol-intro lowob-intro handoff-answer" id="answer" {MARK}="answer">'
               f'<p>{m.group(2)}</p></section>')
        site.write(url, page[:m.start()] + rep + page[m.end():]); site.log['answer sections added'] += 1

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('dist'); ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('--today', default=dt.date.today().isoformat())
    a = ap.parse_args()
    site = Site(a.dist, a.dry_run)
    gpath = os.path.join(a.dist, 'research/ground-control/data/ground-control.json')
    if not os.path.exists(gpath): sys.exit(f'Not found: {gpath}. Run this on the built site folder.')
    gc = json.load(open(gpath, encoding='utf-8'))
    tags = article_tags(site)
    if not tags: sys.exit('No research cards with data-tags found in research/index.html')
    series_boxes(site); calendar_boxes(site, gc, a.today, tags); directory_links(site)
    row_calendars(site, gc, a.today); schema_and_exports(site, gc); fix_keywords(site, tags); wrap_answers(site, tags)
    site.flush()
    print(('DRY RUN: would change ' if a.dry_run else 'Changed ') + f'{len(site.changed)} pages')
    for k, v in sorted(site.log.items()): print(f'  {k}: {v}')

if __name__ == '__main__': main()
