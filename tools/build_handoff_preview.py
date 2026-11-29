#!/usr/bin/env python3
"""Integrate the November handoff into an isolated lowob clone for local review."""
from argparse import ArgumentParser
from collections import defaultdict
import csv
from html import escape, unescape
import json
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import urlsplit, urlunsplit
import xml.etree.ElementTree as ET

from handoff_articles import (HOLD, ORIGIN, CHECKED, baseline, brand, copy_source_assets,
                              dump, mirror, read_articles, render_article, slugify, soup)
from handoff_ground_control import SRC, merge_ground_control, module_data, update_regulatory_article
from build_system_handoff import build as build_system
from update_site_navigation import update_navigation
from handoff_layout import OUTLOOK_ROUTE, add_ground_collection, apply_homepage, build_outlook, update_hub


NEWS_SRC = "research-release-source/news/news.json"
SITEMAP_NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
SM = "{" + SITEMAP_NS + "}"
ARTICLE_TEMPLATE = "dist/research/what-is-a-deal-desk/index.html"
NEWS_TOPICS = {
    "AI governance and regulation": ("Regulation", "AI regulation", "ai-regulation-tracker"),
    "AI models and infrastructure": ("Platforms", "AI infrastructure", "ai-model-retirement-calendar"),
    "Web3 and digital asset GTM": ("Markets", "Crypto", "crypto-gtm-asia-2027"),
    "Sales, RevOps and customer success": ("Research", "B2B growth", "b2b-sales-statistics-2026"),
    "Marketing strategy and operations": ("Research", "B2B growth", "b2b-marketing-statistics-2026"),
}
NEWS_MATCH = {
    "cmi-b2b-content-trends-2026": "marketingprofs-publish-the-2026-b2b",
    "occ-bulletin-2026-54": "occ-publishes-bulletin-2026-54",
    "zapier-ai-agents-survey-2026": "zapier-surveys-513",
    "edelman-linkedin-thought-leadership-2026": "executives-do-with-thought",
}
SOURCE_NAMES = {
    "zapier.com": "Zapier", "contentmarketinginstitute.com": "Content Marketing Institute",
    "edelman.com": "Edelman", "occ.gov": "OCC", "occ.treas.gov": "OCC",
    "eur-lex.europa.eu": "EUR-Lex", "fca.org.uk": "FCA", "blockworks.co": "Blockworks",
    "openrouter.ai": "OpenRouter", "fsc.go.kr": "Financial Services Commission",
    "digital-strategy.ec.europa.eu": "European Commission", "aws.amazon.com": "AWS",
    "sec.gov": "SEC", "cftc.gov": "CFTC", "hkma.gov.hk": "HKMA",
    "theinformation.com": "The Information", "cointelegraph.com": "Cointelegraph",
}


def prepare_news(site, dist, handoff, articles, titles):
    raw_news = json.loads(baseline(site, NEWS_SRC))
    baseline_items = raw_news["items"]
    for item in baseline_items:
        item["id"] = (item.get("id") or slugify(item["date"] + "-" + item["headline"])[:70])
    batch = json.loads((handoff / "03-news-desk/news.json").read_text())
    incoming = {row["slug"]: row for row in batch["items"]}
    for page in (x for x in articles if x["kind"] == "news"):
        slug = page["slug"]
        feed = incoming[slug]
        kind, topic, backup = NEWS_TOPICS.get(page["meta"].get("hub"), ("Markets", "Markets and technology", "b2b-marketing-statistics-2026"))
        if kind == "Markets" and re.search(r"fca|legislation|regulat|rule|fsc|bank|eba|ai-act|cftc|sec-|bill", slug):
            kind, topic, backup = "Regulation", "Regulation and policy", "ai-regulation-tracker"
        related = []
        for match in re.finditer(r'\]\((?:https://lowob\.com)?(/research/[^/)]+/)', page["raw"]):
            route = match[1]
            if route in titles and route != "/research/ground-control/" and route not in related:
                related.append(route)
        research = [r.strip("/").split("/")[-1] for r in related[:4]] or [backup]
        old = next((r for r in baseline_items if NEWS_MATCH.get(slug, "!-no-match-!") in r["id"]), None)
        source = feed["sources"][0]["url"]
        hostname = (urlsplit(source).hostname or "").removeprefix("www.")
        item = dict(id=feed["id"], date=feed["event_date"], headline=page["title"], source=SOURCE_NAMES.get(hostname, hostname),
                    url=source, kind=kind, topic=topic, why=page["description"], research=research, article=page["route"])
        if old:
            item.update(id=old["id"], research=list(dict.fromkeys([*old["research"], *research])), topic=old["topic"])
            baseline_items[baseline_items.index(old)] = item
        else:
            baseline_items.append(item)
        page["news"] = item
    raw_news["updated"] = CHECKED
    dump(site / NEWS_SRC, raw_news)
    for item in batch["items"]:
        item["image"] = ORIGIN + f"/news/cards/{item['id']}.png"
    batch["items"].sort(key=lambda r: (r["event_date"], r["slug"]))
    dump(dist / "data/news.json", batch)
    return incoming


def file_for(dist, route):
    stem = route.lstrip("/")
    path = dist / stem
    if path.is_file():
        return path
    return path / "index.html" if (path / "index.html").is_file() else None


def updated_link(raw, route, dist):
    if not raw or raw.startswith(("#", "mailto:", "tel:", "javascript:", "data:", "//")):
        return raw
    ref = urlsplit(raw)
    if ref.scheme not in ("", "http", "https") or ref.netloc not in ("", "lowob.com", "www.lowob.com"):
        return raw
    path = ref.path
    if path.startswith("/"):
        absolute_path = path
    elif path and (dist / route.lstrip("/") / path).is_file():
        absolute_path = route + path
    else:
        return raw
    if absolute_path.endswith("/index.html"):
        absolute_path = absolute_path.removesuffix("index.html")
    if not absolute_path.endswith("/") and file_for(dist, absolute_path) and (dist / absolute_path.lstrip("/")).is_dir():
        absolute_path += "/"
    if ref.fragment and absolute_path == "/news/":
        aliases = {
            "2026-11-09-edelman-and-linkedin-on-what-executives-do-with-thought-lea": "/news/edelman-linkedin-thought-leadership-2026/",
            "2026-11-04-occ-publishes-bulletin-2026-54-an-examiner-framework-for-ba": "/news/occ-bulletin-2026-54/",
        }
        if ref.fragment in aliases:
            return aliases[ref.fragment]
    return urlunsplit(("", "", absolute_path, ref.query, ref.fragment))


def fix_updated_links(dist, path, route):
    html = path.read_text()
    changed = [0]
    suppressions = []
    def anchor(m):
        prefix, url, suffix, content = m.groups()
        href = unescape(url)
        slug = urlsplit(href).path.rstrip("/").split("/")[-1]
        if slug in HOLD and (href.startswith("/") or urlsplit(href).netloc in ("lowob.com", "www.lowob.com")):
            suppressions.append({"from": route, "held": slug})
            return content
        dst = updated_link(href, route, dist)
        if dst != href:
            changed[0] += 1
            return prefix + escape(dst, quote=True) + suffix + content + "</a>"
        return m[0]
    html = re.sub(r'(<a\b[^>]*?\bhref=")([^"]+)("[^>]*>)([\s\S]*?)</a>', anchor, html, flags=re.I)
    def footer_nav(match):
        section = re.sub(r'<a href="[^"]+">Services</a>', '<a href="/system/">lowob SYSTEM</a>', match[0])
        if 'href="/the-read/"' not in section:
            section = section.replace('<a href="/system/">lowob SYSTEM</a>',
                                      '<a href="/system/">lowob SYSTEM</a><a href="/the-read/">The Read</a>', 1)
        return section
    html = re.sub(r'<nav aria-label="Footer navigation">[\s\S]*?</nav>', footer_nav, html, flags=re.I)
    path.write_text(brand(html))
    return suppressions


def normalize_mirror(dist, page, text):
    code_or_link = re.compile(r'(^```[^\n]*\n[\s\S]*?^```[^\n]*$)|(!?)\[([^\]\n]+)\]\(([^\s)]+)\)', re.M)
    def replace(m):
        if m[1]:
            return m[1]
        marker, label, url = m[2], m[3], m[4]
        href = updated_link(url, page["route"], dist)
        path = urlsplit(href).path
        if path.rstrip("/").split("/")[-1] in HOLD and href.startswith("/"):
            return label
        if marker and href.endswith(".png") and (dist / href.lstrip("/")).with_suffix(".svg").exists():
            href = href.removesuffix(".png") + ".svg"
        if marker and not href.startswith(("/", "http")):
            href = page["route"] + Path(href).with_suffix(".svg").name
        if href.startswith("/"):
            href = ORIGIN + href
        return f"{marker}[{label}]({href})"
    return code_or_link.sub(replace, text)


def merge_crawler_files(site, dist, handoff, articles):
    # The supplied builder runs in preview mode. Keep valid historical dates and
    # omit proposed lastmod values until an approved release actually goes live.
    smap = ET.fromstring(baseline(site, "dist/sitemap.xml"))
    nodes = {node.findtext(SM + "loc"): node for node in smap}
    ground_control = ET.parse(dist / "sitemap.xml").getroot()
    archive = handoff / "08-sitemap-and-llms/out"
    candidate = ET.fromstring("<urls>" + (archive / "sitemap-new-urls.xml").read_text() + "</urls>")
    proposed = {url.findtext("loc") for url in candidate}
    proposed.update(row["loc"] for row in csv.DictReader((archive / "sitemap-lastmod-updates.csv").open()))
    accepted = {a["url"] for a in articles}
    if not accepted <= proposed:
        raise ValueError(f"Missing from supplied release output: {sorted(accepted - proposed)}")
    for loc in sorted(accepted | {ORIGIN + OUTLOOK_ROUTE}):
        if loc not in nodes:
            entry = ET.SubElement(smap, SM + "url")
            ET.SubElement(entry, SM + "loc").text = loc
            nodes[loc] = entry
    dead = ORIGIN + "/research/ground-control/deadlines/"
    deadlines_indexable = any(e.findtext(SM + "loc") == dead for e in ground_control)
    if dead in nodes and not deadlines_indexable:
        smap.remove(nodes[dead])
    elif dead not in nodes and deadlines_indexable:
        entry = ET.SubElement(smap, SM + "url")
        ET.SubElement(entry, SM + "loc").text = dead
    ET.register_namespace("", SITEMAP_NS)
    ET.indent(smap, "  ")
    ET.ElementTree(smap).write(dist / "sitemap.xml", xml_declaration=True, encoding="utf-8")

    link_url = re.compile(r"^\s*- \[.*\]\((https://lowob\.com/[^)]+)\):")
    labels = {}
    for name in ("llms-research-new.md", "llms-research-updated.md", "llms-news.md"):
        for line in (archive / name).read_text().splitlines():
            if m := link_url.match(line):
                if m[1] in accepted:
                    labels[m[1]] = brand(line)
    if len(labels) != len(accepted):
        raise ValueError("The release builder supplied an incomplete llms.txt roster")
    base_lines = baseline(site, "dist/llms.txt").rstrip().splitlines()
    seen = set()
    out = []
    for line in base_lines:
        m = link_url.match(line)
        url = m[1] if m else None
        if url in labels:
            if url not in seen:
                out.append(labels[url])
                seen.add(url)
        else:
            if url == dead and not deadlines_indexable:
                continue
            if url and urlsplit(url).path in ("/", "/news/", "/research/ground-control/", "/research/ground-control/deadlines/",
                                             "/research/ground-control/directory/", "/research/ground-control/regulation/", "/research/ground-control/events/"):
                source = file_for(dist, urlsplit(url).path).read_text()
                meta = soup(source).select_one('meta[name="description"]')
                line = line[:m.end()] + " " + meta["content"]
                seen.add(url)
            out.append(brand(line))
    if deadlines_indexable and dead not in seen:
        insert = out.index("## Research")
        page = soup((dist / "research/ground-control/deadlines/index.html").read_text())
        out[insert:insert] = [f'- [Funding deadlines]({dead}): {page.select_one("meta[name=description]")["content"]}', ""]
    out.extend([
        "", "- [2027 Outlook](https://lowob.com/research/2027-outlook/): Ten market outlooks from Chris Wells.",
        *[labels[a["url"]] for a in articles if a["kind"] == "research" and a["url"] not in seen],
        "", "## News", "", *[labels[a["url"]] for a in sorted(
            (p for p in articles if p["kind"] == "news"), key=lambda p: p["meta"]["event_date"], reverse=True)],
    ])
    (dist / "llms.txt").write_text("\n".join(out) + "\n")

    def mirror_key(path):
        text = path.read_text()
        m = re.search(r"(?m)^Published: (\d{4}-\d{2}-\d{2})", text)
        # Publication-pending articles appear first in the private bundle.
        return (m[1] if m else "9999-12-31", path.parent.name)

    mirrors = sorted([*dist.glob("research/*/index.md"), *dist.glob("news/*/index.md")], key=mirror_key, reverse=True)
    (dist / "llms-full.txt").write_text(
        "# lowob research and News Desk: full text\n\n"
        "> Published articles and publication-pending handoff drafts in the hosted review preview.\n\n"
        + "\n\n---\n\n".join(path.read_text().strip() for path in mirrors) + "\n")
    return proposed


def save_review_index(dist, articles):
    links = {
        "Homepage": "/", "Research": "/research/", "2027 Outlook": OUTLOOK_ROUTE, "News Desk": "/news/",
        "Ground Control": "/research/ground-control/", "Ground Control homepage module": "/#ground-control-beta",
        "Deadlines": "/research/ground-control/deadlines/", "Events": "/research/ground-control/events/",
        "Regulatory dates": "/research/ground-control/regulation/", "Model retirement calendar": "/research/ai-model-retirement-calendar/",
    }
    groups = defaultdict(list)
    for page in articles:
        groups[page["group"]].append(page)
    entries = "".join(f'<li><a href="{u}">{escape(name)}</a></li>' for name, u in links.items())
    collections = "".join(
        f'<section><h2>{escape(name)} ({len(items)})</h2><ul>' +
        "".join(f'<li><a href="{p["route"]}">{escape(p["title"])}</a></li>' for p in items) + "</ul></section>"
        for name, items in groups.items()
    )
    html = ('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            '<meta name="robots" content="noindex,nofollow"><title>lowob handoff review</title><link rel="icon" href="/assets/favicon.svg">'
            '<style>body{background:#101210;color:#f0f3ef;font:16px/1.55 system-ui,sans-serif;margin:0}main{max-width:70rem;margin:auto;padding:clamp(18px,5vw,52px)}'
            'a{color:#83f773}h1,h2{line-height:1.2}section{padding-top:1rem;border-top:1px solid #363e34;margin-top:1.6rem}li{margin:.15rem 0}</style>'
            f'</head><body><main><h1>lowob handoff review</h1><p>161 articles in the November 28, 2026 private preview.</p><nav aria-label="Sections"><ul>{entries}</ul></nav>{collections}</main></body></html>')
    root = dist / "_review"
    root.mkdir(exist_ok=True)
    (root / "index.html").write_text(html)
    dump(root / "routes.json", [{"path": p["route"], "title": p["title"], "slug": p["slug"], "section": p["group"],
                                 "published": p["published"], "image": p["image"]} for p in articles])


def write_redirects(dist):
    routes = {"/" + p.parent.relative_to(dist).as_posix() + "/" for p in dist.rglob("index.html")
              if p.parent != dist and not p.parent.relative_to(dist).as_posix().startswith("_review")}
    rules = ["/index.html / 301"]
    for route in sorted(routes):
        rules.extend([f"{route.rstrip('/')} {route} 301", f"{route}index.html {route} 301"])
    if len(rules) > 2000:
        raise ValueError("Static redirect file exceeds Cloudflare's rules limit")
    (dist / "_redirects").write_text("# Canonical URLs for directory pages\n" + "\n".join(rules) + "\n")


def prepare_review_only_files(dist):
    csp = "form-action 'self'; connect-src 'self'"
    tag = f'<meta http-equiv="Content-Security-Policy" content="{csp}">'
    for page in ("index.html", "contact/index.html"):
        file = dist / page
        text = file.read_text()
        if tag not in text:
            text = text.replace("</head>", tag + "</head>", 1)
        if 'id="brief-form"' in text and 'id="brief-form" data-staging-preview' not in text:
            text = text.replace('id="brief-form"', 'id="brief-form" data-staging-preview', 1)
        file.write_text(text)
    (dist / "robots.txt").write_text("User-agent: *\nDisallow: /\n")
    headers = dist / "_headers"
    rule = "/*\n  X-Robots-Tag: noindex, nofollow, noarchive\n"
    if rule not in headers.read_text():
        headers.write_text(rule + "\n" + headers.read_text())
    legacy = dist / "research/what-ai-agents-still-cannot-do"
    for file in ("index.html", "index.md"):
        path = legacy / file
        path.write_text(path.read_text().replace("Judgement", "Judgment"))


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--handoff", type=Path, required=True)
    parser.add_argument("--today", default="2026-11-29")
    args = parser.parse_args()
    site = Path(__file__).resolve().parent.parent
    dist, handoff = site / "dist", args.handoff.resolve()
    for path in ("dist/index.html", "dist/research/index.html", "dist/sitemap.xml",
                 "dist/research/the-10-ai-regulatory-dates-to-watch-through-2027/index.html"):
        (site / path).write_text(baseline(site, path))
    template = baseline(site, ARTICLE_TEMPLATE)
    image_alts = copy_source_assets(handoff, dist)

    articles = read_articles(handoff)
    titles = {}
    live_dates = {}
    for path in dist.glob("research/*/index.html"):
        route = "/" + path.parent.relative_to(dist).as_posix() + "/"
        text = path.read_text()
        if m := re.search(r"<h1\b[^>]*>(.*?)</h1>", text, re.S):
            titles[route] = unescape(re.sub(r"<[^>]+>", "", m[1]))
        if m := re.search(r'"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})', text):
            live_dates[ORIGIN + route] = m[1]
    titles.update({p["route"]: p["title"] for p in articles})
    incoming = prepare_news(site, dist, handoff, articles, titles)
    rows = {"statistics": [], "tools": [], "glossary": [], "templates": {}, "regulation": []}
    changes = {}
    for page in articles:
        changes[page["route"]] = render_article(site, dist, page, template, titles, live_dates, rows, image_alts)
    dump(dist / "data/statistics.json", {"checked": CHECKED, "items": rows["statistics"], "regulation": rows["regulation"], "templates": rows["templates"]})
    for name in ("tools", "glossary"):
        dump(dist / f"data/{name}.json", {"checked": CHECKED, "items": rows[name]})

    tags_by_route = update_hub(dist, articles, site / "research-release-source/topic-tags.json")
    merge_ground_control(site, handoff)
    subprocess.run([sys.executable, "tools/news.py", "--dist", str(dist), "--data", NEWS_SRC], cwd=site, check=True)
    subprocess.run([sys.executable, "tools/ground_control.py", "--dist", str(dist), "--data", SRC, "--news", NEWS_SRC, "--today", args.today], cwd=site, check=True)
    subprocess.run([sys.executable, "tools/cards.py", "--dist", str(dist), "--news", NEWS_SRC, "--gc", SRC], cwd=site, check=True)
    for page in (p for p in articles if p["kind"] == "news"):
        orig = dist / page["image"].lstrip("/")
        target = dist / "news/cards" / f"{incoming[page['slug']]['id']}.png"
        if orig != target:
            target.write_bytes(orig.read_bytes())
    ground = json.loads((dist / "research/ground-control/data/ground-control.json").read_text())
    dump(dist / "data/events.json", {"checked": CHECKED, "items": ground["events"]})
    dump(dist / "data/regulation.json", {"checked": CHECKED, "items": ground["regulatory"]})
    dump(dist / "data/regulations.json", {"checked": CHECKED, "items": ground["regulatory"]})
    (dist / "data/deadlines.json").write_bytes((dist / "research/ground-control/data/deadlines.json").read_bytes())
    update_regulatory_article(dist)
    build_outlook(dist, articles, tags_by_route)
    add_ground_collection(dist, articles)
    apply_homepage(dist, module_data(dist))

    changes.update({r: file_for(dist, r) for r in [
        "/", "/research/", OUTLOOK_ROUTE, "/news/", "/research/ground-control/",
        "/research/ground-control/deadlines/", "/research/ground-control/events/",
        "/research/ground-control/regulation/", "/research/ground-control/directory/",
        "/research/the-10-ai-regulatory-dates-to-watch-through-2027/",
    ]})
    suppressions = [hold for route, path in changes.items() for hold in fix_updated_links(dist, path, route)]
    for page in articles:
        (dist / page["route"].strip("/") / "index.md").write_text(normalize_mirror(dist, page, mirror(page)))
    prepare_review_only_files(dist)
    merge_crawler_files(site, dist, handoff, articles)
    system_source = json.loads((site / "system-source/offerings.json").read_text())
    build_system(dist, system_source)
    update_navigation(dist)
    save_review_index(dist, articles)
    write_redirects(dist)
    dump(dist / "_review/held-link-notes.json", suppressions)
    print(f"Review build: {len(articles)} articles, {len(rows['tools'])} tool rows, {len(rows['statistics'])} statistics, {len(suppressions)} held links suppressed.")


if __name__ == "__main__":
    main()
