#!/usr/bin/env python3
"""Build lowob NEWSDESK pages from Markdown, then list them on /news/ and in /news/feed.xml.

Each Markdown file is published at the `url` in its front matter, in the shell of an existing
news article. `type: news-analysis` is a news piece, `type: brief` is a Monday Morning Brief
issue (nested slug) and `type: collection` is an archive page.

Usage: python3 tools/build_news.py --src research-release-source/update-17/news [--dist dist]
"""
import argparse
import datetime
import html
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

import yaml

import build_batch_a as ba
import build_content_drop as cd
from build_batch_a import SITE, DEFAULT_SOCIAL, esc, slugify, inline_md, heading_md, plain, short_date
from build_content_drop import brand, local, render, split_outside_fences

DONOR = "fdic-it-exam-rfi-ai-agents-post-quantum"
LK = '<span class="lk"><b>lowob</b> NEWSDESK</span>'
HEAD_STRIP = cd.HEAD_STRIP + [r'<meta\b[^>]*\bproperty="og:image:(?:width|height)"[^>]*>']
KIND = {"news-analysis": "News analysis", "brief": "Monday Morning Brief", "collection": "Archive"}
# hub filter topic for each piece, from the topics the hub already has
TOPICS = [
    (("stablecoin", "crypto", "staking"), "Crypto and fintech"),
    (("digital euro", "payments", "fintech", "bnpl", "banking"), "Fintech and digital assets"),
    (("agent", "agents", "workspace", "salesforce"), "AI agents"),
    (("anthropic", "frontier", "models", "ai safety"), "AI models and infrastructure"),
    (("bing", "seo", "search", "publishers"), "Media and distribution"),
    (("ftc", "privacy", "vppa", "supreme court", "regulation"), "Regulation and policy"),
]


def parse(path):
    raw = path.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", raw, flags=re.S)
    fm = yaml.safe_load(m.group(1))
    for k in ("published", "updated", "checked"):
        fm[k] = str(fm[k])[:10]
    body = m.group(2).strip("\n")
    lines = body.split("\n")
    assert lines[0].startswith("# "), path
    lines = lines[1:]
    while lines and not lines[0].strip():
        lines.pop(0)
    # "**lowob** NEWSDESK · Issue 1 · … · By Chris Wells" repeats the byline
    if lines and lines[0].startswith("**lowob** NEWSDESK ·"):
        lines.pop(0)
    text = "\n".join(lines).strip("\n")
    checked = ""
    m2 = re.search(r"\n(\*Checked [^\n]*\*)\s*$", text)
    if m2:
        checked = m2.group(1)
        text = text[: m2.start()]
    parts = split_outside_fences(r"^## +(.+?)\s*$", text)
    preamble = parts[0].strip()
    sections = [(parts[i].strip(), parts[i + 1].strip()) for i in range(1, len(parts), 2)]
    return fm, preamble, sections, checked, body


def external(html_text):
    """Links that leave the site open in a new tab, as on the other news pages."""
    return re.sub(r'<a href="(https?://(?!lowob\.com)[^"]+)">', r'<a href="\1" target="_blank" rel="noopener noreferrer">', html_text)


def topic_for(fm):
    text = " ".join(str(t).lower() for t in fm.get("tags", [])) + " " + fm["title"].lower()
    for words, topic in TOPICS:
        if any(w in text for w in words):
            return topic
    return "Markets and technology"


def page_title(dist, path):
    p = dist / path.strip("/") / "index.html"
    if not p.exists():
        return None
    m = re.search(r"<h1[^>]*>(.*?)</h1>", p.read_text(encoding="utf-8"), flags=re.S)
    return html.unescape(re.sub(r"<[^>]+>", "", m.group(1))).strip() if m else None


def build_page(src, dist):
    fm, preamble, sections, checked, md_body = parse(src)
    url = fm["url"]
    path = url.replace(SITE, "")
    flat = path.strip("/").replace("news/", "", 1).replace("/", "-")
    kind = KIND[fm["type"]]
    shell = (dist / "news" / DONOR / "index.html").read_text(encoding="utf-8")
    head_end = shell.index("</head>")
    head, rest = shell[:head_end], shell[head_end:]
    state = {"figures": 0, "charts": []}

    toc, body, cites = [], [], []
    if preamble:
        pre = render(preamble, dist, state)
        pre = pre.replace("<p><strong>IN SHORT:</strong>", '<p class="handoff-in-short"><strong>IN SHORT:</strong>', 1)
        body.append(external(pre))
    checked_html = ""
    if checked:
        checked_html = "<p>" + brand(inline_md(checked)).replace("<b>lowob</b> NEWSDESK", LK) + "</p>"
    has_sources = False
    for title, text in sections:
        hid = slugify(re.sub(r"\*\*", "", title))
        if hid == "what-lowob-would-do":
            hid = "what-wed-do"
        toc.append((hid, title))
        sec = external(render(text, dist, state))
        if title.lower() == "sources":
            has_sources = True
            cites = re.findall(r'<a href="(https?://[^"]+)"', sec)
            body.append(f'<section class="kol-sources archive-sources"><h2 id="sources">Sources</h2>{sec}{checked_html}</section>')
        else:
            body.append(f'<h2 id="{hid}">{heading_md(title)}</h2>\n{sec}')
    if not has_sources and checked_html:
        body.append(checked_html)
    body_html = "\n".join(body)

    seo = re.sub(r"\s*\|\s*lowob( NEWSDESK)?\s*$", "", fm["seo_title"])
    title_tag = fm["seo_title"] if "| lowob" in fm["seo_title"] else fm["seo_title"] + " | lowob"
    crumbs = [("lowob", SITE + "/"), ("News Desk", SITE + "/news/")]
    if fm["type"] == "brief":
        crumbs.append(("Monday Morning Brief", SITE + "/news/monday-brief/"))
    crumbs.append((fm["title"], url))
    blocks = []
    if fm.get("jsonld"):
        blocks.append(json.loads(fm["jsonld"]) if isinstance(fm["jsonld"], str) else fm["jsonld"])
    else:
        blocks.append({
            "@context": "https://schema.org", "@type": "NewsArticle", "headline": fm["title"],
            "description": fm["summary"],
            "author": {"@type": "Person", "name": "Chris Wells", "url": SITE + "/about/#chris"},
            "publisher": {"@type": "Organization", "name": "lowob", "url": SITE + "/"},
            "mainEntityOfPage": url, "url": url, "citation": cites, "image": DEFAULT_SOCIAL,
            "articleSection": "NEWSDESK", "datePublished": fm["published"], "dateModified": fm["updated"],
        })
    blocks.append({
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        "itemListElement": [{"@type": "ListItem", "position": i, "name": n, "item": u} for i, (n, u) in enumerate(crumbs, 1)],
    })
    for pat in HEAD_STRIP:
        head = re.sub(pat, "", head, flags=re.S)
    head = re.sub(r'<link\b[^>]*lowob-sortable\.css[^>]*>', "", head)
    head += "".join([
        f"<title>{esc(title_tag)}</title>",
        f'<link href="{url}" rel="canonical"/>',
        f'<link href="{path}index.md" rel="alternate" title="Markdown version" type="text/markdown"/>',
        f'<meta name="description" content="{esc(fm["summary"])}"/>',
        '<meta content="Chris Wells" name="author"/>',
        '<meta content="index, follow, max-image-preview:large" name="robots"/>',
        f'<meta content="{"website" if fm["type"] == "collection" else "article"}" property="og:type"/>',
        f'<meta content="{esc(seo)}" property="og:title"/>',
        f'<meta content="{esc(fm["summary"])}" property="og:description"/>',
        f'<meta content="{url}" property="og:url"/>',
        f'<meta content="{DEFAULT_SOCIAL}" property="og:image"/>',
        '<meta content="1200" property="og:image:width"/><meta content="630" property="og:image:height"/>',
        f'<meta content="{esc(fm["title"])}" property="og:image:alt"/>',
        '<meta content="lowob" property="og:site_name"/>',
        f'<meta content="{fm["published"]}" property="article:published_time"/>',
        f'<meta content="{fm["updated"]}" property="article:modified_time"/>',
        '<meta content="summary_large_image" name="twitter:card"/>',
        f'<meta content="{esc(seo)}" name="twitter:title"/>',
        f'<meta content="{esc(fm["summary"])}" name="twitter:description"/>',
        f'<meta content="{DEFAULT_SOCIAL}" name="twitter:image"/>',
    ])
    for b in blocks:
        head += '<script type="application/ld+json">' + json.dumps(b, ensure_ascii=False).replace("</", "<\\/") + "</script>"

    # hero
    words = len(re.findall(r"\w+", md_body))
    reading = fm.get("reading_time") or f"{max(1, round(words / 230))}-minute read"
    bits = [f'From <a href="/news/">{LK}</a>', f'<time datetime="{fm["published"]}">{short_date(fm["published"])}</time>']
    if fm["type"] == "news-analysis":
        first = str((fm.get("key_dates") or [{}])[0].get("date", ""))
        if re.fullmatch(r"\d{4}-\d{2}-\d{2}", first) and first != fm["published"]:
            bits.append(f'Event <time datetime="{first}">{short_date(first)}</time>')
    if fm["type"] == "brief":
        bits.append(f'Issue {fm["issue"]}')
        bits.append(f'<time datetime="{fm["issue_date"]}">{esc(fm["issue_date_display"])}</time>')
    if fm["type"] != "collection":
        bits.append(esc(reading))
    hero = (
        f'<header class="research-article-hero"><h1>{esc(fm["title"])}</h1>'
        f'<div class="research-article-meta"><p class="bo-series"><span>{esc(kind)}</span><a href="/news/">{LK}</a></p>'
        '<span class="byline-by">By <a href="/about/#chris"><strong>Chris Wells</strong></a></span>'
        f'<span class="byline-from">{" · ".join(bits)}</span></div></header>'
    )
    h0 = rest.index('<header class="research-article-hero')
    h1 = rest.index("</header>", h0) + len("</header>")
    rest = rest[:h0] + hero + rest[h1:]
    b0 = rest.index('<div class="research-article-body')
    a0 = rest.index('<aside class="research-article-aside', b0)
    b1 = rest.rindex("</div>", b0, a0)
    open_tag = f'<div class="research-article-body editorial-rewrite bo-article" data-original-slug="{flat}" id="article-body">'
    rest = rest[:b0] + open_tag + body_html + "\n" + rest[b1:]
    toc_html = "<h2>Content List</h2><ol>" + "".join(f'<li><a href="#{i}">{heading_md(t)}</a></li>' for i, t in toc) + "</ol>"
    rest, n = re.subn(r"<h2>Content List</h2><ol>.*?</ol>", lambda _: toc_html, rest, count=1, flags=re.S)
    assert n == 1
    rest = rest.replace(DONOR, flat)

    target = dist / path.strip("/") / "index.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(head + rest, encoding="utf-8")
    twin = (
        f"# {fm['title']}\n\nSource: {url}\nPublisher: lowob ({SITE})\n"
        f"Published: {fm['published']} · Updated: {fm['updated']}\n\n> Summary: {fm['summary']}\n\n"
        + "\n".join(md_body.split("\n")[1:]).lstrip("\n").rstrip("\n") + "\n"
    )
    (target.parent / "index.md").write_text(twin, encoding="utf-8")
    fm["_path"], fm["_flat"], fm["_kind"] = path, flat, kind
    fm["_research"] = list(dict.fromkeys(re.findall(r'href="(/research/[^"#?]+/)"', body_html)))
    fm["_source"] = cites[0] if cites else ""
    return fm


def update_hub(dist, items):
    p = dist / "news" / "index.html"
    t = p.read_text(encoding="utf-8")
    new = []
    for fm in items:
        iid = f'{fm["published"]}-{fm["_flat"]}'
        if f'id="{iid}"' in t:
            continue
        topic = topic_for(fm)
        if fm["_source"]:
            host = urlparse(fm["_source"]).netloc.replace("www.", "")
            source = f'<p class="news-source"><a href="{esc(fm["_source"])}">{esc(host)}</a></p>'
        else:
            source = '<p class="news-source"><b>lowob</b> NEWSDESK</p>'
        links = [(u, page_title(dist, u)) for u in fm["_research"]]
        links = [(u, n) for u, n in links if n][:2]
        related = ""
        if links:
            related = '<div class="news-links"><span>Related research</span>' + "".join(f'<a href="{u}">{esc(n)}</a>' for u, n in links) + "</div>"
        new.append(
            f'<li class="news-item" data-topic="{esc(topic)}" id="{iid}"><div class="news-meta">'
            f'<time datetime="{fm["published"]}">{short_date(fm["published"])}</time><span class="news-kind">{esc(fm["_kind"])}</span><span>{esc(topic)}</span></div>'
            f'<div><h2><a href="{fm["_path"]}">{esc(fm["title"])}</a></h2>{source}'
            f'<p class="news-why"><strong>Why it matters.</strong> {esc(fm["summary"])}</p></div>{related}</li>'
        )
    if new:
        t = t.replace('<ol class="news-list">', '<ol class="news-list">' + "".join(new), 1)
        count = len(re.findall(r'<li class="news-item"', t))
        t = re.sub(r'(<p aria-live="polite" id="news-status">)\d+ stories', rf"\g<1>{count} stories", t, count=1)
        p.write_text(t, encoding="utf-8")
    return len(new)


def update_feed(dist, items):
    p = dist / "news" / "feed.xml"
    t = p.read_text(encoding="utf-8")
    new = []
    for fm in items:
        guid = f'{fm["published"]}-{fm["_flat"]}'
        if guid in t:
            continue
        new.append(
            f'<item><title>{esc(fm["title"])}</title><link>{fm["url"]}</link>'
            f'<guid isPermaLink="false">{guid}</guid>'
            f'<pubDate>{datetime.date.fromisoformat(str(fm["published"])[:10]).strftime("%a, %d %b %Y")} 12:00:00 +0000</pubDate>'
            f'<description>{esc(fm["summary"])}</description></item>'
        )
    if new:
        i = t.index("<item>")
        t = t[:i] + "".join(new) + t[i:]
        p.write_text(t, encoding="utf-8")
    return len(new)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", required=True)
    ap.add_argument("--dist", default="dist")
    ap.add_argument("--order", nargs="*", default=[], help="file names (without .md) in the order to list them, first on top")
    args = ap.parse_args()
    dist = Path(args.dist)
    built = {}
    for src in sorted(Path(args.src).glob("*.md")):
        fm = build_page(src, dist)
        built[src.stem] = fm
        print(f'{fm["type"]:14} {fm["_path"]}')
    order = [s for s in args.order if s in built] + [s for s in built if s not in args.order]
    listed = [built[s] for s in order if built[s]["type"] != "collection"]
    print("hub items added:", update_hub(dist, listed), "feed items added:", update_feed(dist, listed))


if __name__ == "__main__":
    sys.exit(main())
