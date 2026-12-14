#!/usr/bin/env python3
"""Build research pages from a content drop's Markdown into dist/.

This is tools/build_batch_a.py extended for the December 13 content drop (Batch C, D and E):

  - the page URL comes from `url_path`, else `canonical_candidate`, else /research/<slug>/, so hub
    pages (/research/lists/) and the groundcontrol research pages build at their own paths;
  - `type: rebuild-merge` reuses the live page's shell like any rebuild;
  - the byline is read from the Markdown byline, so "Updated", editions and review dates show;
  - `itemlist`, `jsonld` and `dataset_jsonld` front matter is written as structured data;
  - <section class="lowob-sortable"> keeps its section and its table is built from the pipe table inside;
  - every page loads /assets/lowob-sortable.css and /assets/lowob-sortable.js;
  - new pages take their format label and colour from their card on the research hub;
  - each page gets its own citation_* meta tags, and its Markdown twin at <path>/index.md.

Usage: python3 tools/build_content_drop.py --src research-release-source/batch-c/articles [--dist dist] [--only slug ...]
"""
import argparse
import datetime as dt
import html
import json
import re
import sys
from pathlib import Path

import yaml
from bs4 import BeautifulSoup

import build_batch_a as ba
from build_batch_a import SITE, DONOR, DEFAULT_SOCIAL, esc, slugify, md, inline_md, heading_md, plain, short_date, long_date, svg_size

MONTHS = {m: i for i, m in enumerate(
    "January February March April May June July August September October November December".split(), 1)}
SORTABLE = re.compile(r'<section class="lowob-sortable"([^>]*)>\s*\n(.*?)\n\s*</section>', flags=re.S)
HEAD_STRIP = ba.HEAD_STRIP + [
    r'<meta\b[^>]*\bname="citation_[a-z_]+"[^>]*>',
    r'<link\b[^>]*lowob-sortable\.css[^>]*>',
]


def brand(text_html):
    """The brand name is always bold with <b>."""
    return text_html.replace("<strong>lowob</strong>", "<b>lowob</b>")


def local(html_text):
    """Links to this site are root-relative in page bodies, so a preview stays on the preview."""
    return re.sub(r'href="https://lowob\.com(/[^"]*)"', r'href="\1"', html_text)


def page_path(fm):
    p = fm.get("url_path")
    if not p and fm.get("canonical_candidate"):
        p = str(fm["canonical_candidate"]).replace(SITE, "")
    if not p:
        p = f"/research/{fm['slug']}/"
    return "/" + p.strip("/") + "/"


def polish(fragment_html, dist, state, wrap_tables=True):
    """build_batch_a.polish, with two differences: tables inside a sortable section are not wrapped
    in a second scroll box, and an image that is not a chart becomes a plain figure."""
    soup = BeautifulSoup(fragment_html, "html.parser")
    for table in soup.find_all("table"):
        for th in table.find_all("th"):
            th["scope"] = "col"
        if not wrap_tables:
            continue
        wrap = soup.new_tag("div")
        wrap["aria-label"] = "Scrollable table"
        wrap["class"] = "article-table-scroll"
        wrap["role"] = "region"
        wrap["tabindex"] = "0"
        table.wrap(wrap)
    for img in soup.find_all("img"):
        p = img.find_parent("p")
        if p is None:
            continue
        is_chart = img["src"].endswith(".svg")
        fig = soup.new_tag("figure")
        new_img = soup.new_tag("img")
        new_img["alt"] = img.get("alt", "")
        new_img["decoding"] = "async"
        new_img["loading"] = "lazy"
        new_img["src"] = img["src"]
        if not is_chart:
            fig["class"] = "bo-figure"
            fig.append(new_img)
            img.extract()
            rest = [c for c in list(p.contents) if not (isinstance(c, str) and not c.strip())]
            if rest:
                cap = soup.new_tag("figcaption")
                for child in rest:
                    cap.append(child.extract())
                fig.append(cap)
            p.replace_with(fig)
            continue
        state["figures"] += 1
        n = state["figures"]
        fig["class"] = "bo-figure handoff-figure"
        fig["id"] = f"figure-{n}"
        size = svg_size(dist, img["src"])
        if size:
            new_img["width"], new_img["height"] = str(size[0]), str(size[1])
        state["charts"].append(img["src"])
        fig.append(new_img)
        cap = soup.new_tag("figcaption")
        img.extract()
        for child in list(p.contents):
            if isinstance(child, str) and not child.strip():
                continue
            cap.append(child.extract())
        if cap.contents:
            cap.append(" ")
        link = soup.new_tag("a", href=f"#figure-{n}")
        link["class"] = "figure-link"
        link.string = "Link to this chart"
        cap.append(link)
        fig.append(cap)
        p.replace_with(fig)
    for pre in soup.find_all("pre"):
        wrap = soup.new_tag("div")
        wrap["class"] = "handoff-code"
        pre.wrap(wrap)
        btn = soup.new_tag("button", type="button")
        btn["class"] = "handoff-copy"
        btn["data-copy-code"] = ""
        btn.string = "Copy"
        wrap.insert(0, btn)
    return str(soup)


FENCE = re.compile(r"^```.*?^```[ \t]*$", flags=re.S | re.M)


def split_outside_fences(pattern, text):
    """re.split, but a heading inside a fenced code block is code, not a heading."""
    held = []
    text = FENCE.sub(lambda m: (held.append(m.group(0)), f"FENCEKEEP{len(held) - 1}X")[1], text)
    parts = re.split(pattern, text, flags=re.M)
    return [re.sub(r"FENCEKEEP(\d+)X", lambda m: held[int(m.group(1))], x) for x in parts]


def heading_ids(text):
    """'### 1. LiteLLM {#litellm}' names its own anchor."""
    return re.sub(r"^(#{3,6} .*?)[ \t]*\{#([A-Za-z0-9_-]+)\}[ \t]*$", r'<a id="\2"></a>\n\n\1', text, flags=re.M)


def next_move(text):
    """build_batch_a.build_next_move, with link labels read as Markdown."""
    def label_html(label):
        out = brand(inline_md(label))
        return re.sub(r"<b>lowob</b> ([A-Z]{2,})", r'<span class="lk"><b>lowob</b> \1</span>', out)

    paras = [p for p in re.split(r"\n\s*\n", text) if p.strip()]
    out = ['<aside class="research-next-action v2-article-action" aria-label="Next move"><h2 id="next-move">Next move</h2>']
    if paras:
        out.append(f"<p>{inline_md(paras[0])}</p>")
    links = re.findall(r"\[([^\]]+)\]\((/contact/\?offer=(?!review)[^)]+)\)", text)
    if links:
        label, href = links[0]
        out.append(
            '<div class="v2-actions"><span class="offer-action">'
            f'<a class="primary-action" href="{esc(href)}"><span class="offer-label">{label_html(label)} →</span></a>'
            "</span>"
        )
        if len(links) > 1:
            label2, href2 = links[1]
            l2 = label_html(label2)
            out.append(f'<a class="v2-secondary" href="{esc(href2)}">Or {l2[0].lower() + l2[1:]} →</a>')
        out.append("</div>")
    for p in paras[1:]:
        out.append(f"<p>{inline_md(p)}</p>")
    out.append("</aside>")
    return local(brand("".join(out)))


def anchors(html_text):
    """An empty <a id> or <span id> on its own line names the entry under it."""
    html_text = re.sub(
        r'<p>\s*<(a|span) id="([^"]+)">\s*</\1>\s*</p>\s*<h([3-6])>', r'<h\3 id="\2">', html_text)
    html_text = re.sub(r'<p>\s*(<(a|span) id="[^"]+">\s*</\2>)\s*</p>', r"\1", html_text)
    return html_text


def render(text, dist, state):
    """Markdown to article HTML, keeping sortable sections as sections around a real table."""
    held = []

    def stash(m):
        held.append((m.group(1), m.group(2)))
        return f"\n\nSORTABLEHOLDER{len(held) - 1}\n\n"

    text = SORTABLE.sub(stash, heading_ids(text))
    out = polish(md(text), dist, state)
    for i, (attrs, inner) in enumerate(held):
        table = polish(md(inner), dist, state, wrap_tables=False)
        assert "<table" in table, "sortable section has no table"
        token = f"<p>SORTABLEHOLDER{i}</p>"
        assert token in out
        out = out.replace(token, f'<section class="lowob-sortable"{attrs}>\n{table}\n</section>')
    return local(brand(anchors(out)))


def parse(path):
    raw = path.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", raw, flags=re.S)
    if not m:
        raise SystemExit(f"{path}: no front matter")
    fm = yaml.safe_load(m.group(1))
    for k in ("datePublished", "dateModified"):
        fm[k] = str(fm[k])[:10]
    body = m.group(2).strip("\n")
    lines = body.split("\n")
    assert lines[0].startswith("# "), path
    lines = lines[1:]
    while lines and not lines[0].strip():
        lines.pop(0)
    byline = ""
    if lines and re.match(r"^\*[^*].*\*$", lines[0].strip()):
        byline = lines.pop(0).strip()
    text = "\n".join(lines)
    last_checked = None
    m2 = re.search(r"^\*Last checked.*\*\s*$", text, flags=re.M)
    if m2:
        last_checked = m2.group(0).strip()
        text = text[: m2.start()] + text[m2.end():]
    tail_note = None
    m4 = re.search(r"\n(\*[^*\n][^\n]*\*)\s*$", text)
    if m4 and not m4.group(1).startswith("**"):
        tail_note = m4.group(1).strip()
        text = text[: m4.start()]
    m3 = re.search(r'<section id="answer">\s*(.*?)\s*</section>', text, flags=re.S)
    answer = m3.group(1) if m3 else ""
    if m3:
        text = text[: m3.start()] + text[m3.end():]
    held = []
    text = SORTABLE.sub(lambda mm: (held.append(mm.group(0)), f"SORTABLEKEEP{len(held) - 1}")[1], text)
    parts = split_outside_fences(r"^## +(.+?)\s*$", text)

    def back(s):
        return re.sub(r"SORTABLEKEEP(\d+)", lambda mm: held[int(mm.group(1))], s)

    preamble = back(parts[0].strip())
    sections = [(parts[i].strip(), back(parts[i + 1].strip())) for i in range(1, len(parts), 2)]
    return fm, answer, preamble, sections, last_checked, tail_note, byline, body


def byline_html(byline, fm):
    """'*By [Chris Wells](…) · Published December 1, 2026 · Updated December 13, 2026 · 12-minute read · Top picks*'
    becomes the hero byline. Returns (has_author, html)."""
    segs = [s.strip() for s in byline.strip("*").split(" · ") if s.strip()]
    has_author = bool(segs) and segs[0].startswith("By [")
    if has_author:
        segs = segs[1:]
    if not segs:
        segs = [f"Published {long_date(fm['datePublished'])}", str(fm["reading_time"]), str(fm["primary_section"])]
    out = []
    for s in segs:
        m = re.match(r"^(Published|Updated) ([A-Z][a-z]+) (\d{1,2}), (\d{4})$", s)
        if m:
            iso = f"{m.group(4)}-{MONTHS[m.group(2)]:02d}-{int(m.group(3)):02d}"
            if m.group(1) == "Updated" and iso == fm["datePublished"] and has_author:
                continue
            out.append(f'{m.group(1)} <time datetime="{iso}">{short_date(iso)}</time>')
        else:
            out.append(brand(inline_md(s)))
    return has_author, " · ".join(out)


def hub_card(dist, path):
    """Format label and colour of this page's card on the research hub, if it has one."""
    hub = (dist / "research" / "index.html").read_text(encoding="utf-8")
    m = re.search(
        r'<a class="research-card" href="%s"[^>]*?style="--article-signal:(#[0-9a-fA-F]{3,8})"[^>]*>'
        r'<div class="research-card-meta"><span>([^<]*)</span>' % re.escape(path), hub)
    return (m.group(2), m.group(1)) if m else (None, None)


def build_article(fm, path, answer, preamble, sections, last_checked, tail_note, dist, keep):
    slug_id = path.strip("/").split("/")[-1]
    state = {"figures": 0, "charts": []}
    toc, body, faq, sources_urls = [], [], [], []
    body.append('<section class="kol-intro lowob-intro handoff-answer" id="answer">\n' + local(brand(md(answer))) + "\n</section>")
    if preamble:
        pre_html = render(preamble, dist, state)
        pre_html = pre_html.replace("<p><strong>IN SHORT:</strong>", '<p class="handoff-in-short"><strong>IN SHORT:</strong>', 1)
        body.append(pre_html)
    if keep.get("data_link"):
        body.append(keep["data_link"])

    named = {t.lower(): (t, x) for t, x in sections}
    changelog = named.get("changelog", (None, None))[1]
    related = named.get("related research", (None, None))[1]
    has_sources = any(t.lower().startswith("sources") for t, _ in sections)

    def changelog_html():
        if changelog:
            return f'<details id="changelog" class="v2-article-change"><summary>Changelog</summary>{local(brand(md(changelog)))}</details>'
        return f'<details id="changelog" class="v2-article-change"><summary>Changelog</summary><p>{short_date(fm["datePublished"])}: First published.</p></details>'

    def related_html():
        if not related:
            return ""
        return f'<nav class="research-related" aria-label="Related research"><h2>Related research</h2>{local(brand(md(related)))}</nav>'

    for title, text in sections:
        key = title.lower()
        if key in ("changelog", "related research"):
            continue
        if key == "common questions":
            toc.append(("common-questions", title))
            qs = split_outside_fences(r"^### +(.+?)\s*$", text)
            parts = ['<section class="bo-faq" aria-labelledby="common-questions">']
            if keep.get("tool_inline"):
                parts.append(keep["tool_inline"])
            parts.append('<h2 id="common-questions">Common questions</h2>')
            for i in range(1, len(qs), 2):
                q, a = qs[i].strip(), qs[i + 1].strip()
                faq.append((plain(q), plain(a)))
                parts.append(f"<h3>{brand(inline_md(q))}</h3>{render(a, dist, state)}")
            if keep.get("series"):
                parts.append(keep["series"])
            nm = named.get("next move")
            if nm:
                parts.append(next_move(nm[1]))
            parts.append("</section>")
            body.append("".join(parts))
            if nm:
                toc.append(("next-move", "Next move"))
            continue
        if key == "next move":
            if "common questions" not in named:
                toc.append(("next-move", "Next move"))
                body.append(next_move(text))
            continue
        if key.startswith("sources"):
            sid = slugify(title)
            toc.append((sid, title))
            soup = BeautifulSoup(md(text), "html.parser")
            for a in soup.find_all("a"):
                href = a.get("href", "")
                if href.startswith("http") and not href.startswith(SITE):
                    sources_urls.append(href)
                    a["target"] = "_blank"
                    a["rel"] = "noopener noreferrer"
            parts = [f'<section class="kol-sources archive-sources" aria-labelledby="{sid}"><h2 id="{sid}">{esc(title)}</h2>', local(brand(str(soup)))]
            if last_checked:
                parts.append(f"<p>{brand(inline_md(last_checked))}</p>")
            if tail_note:
                parts.append(f"<p>{brand(inline_md(tail_note))}</p>")
            year = fm["datePublished"][:4]
            url = SITE + path
            dates = f"Published {long_date(fm['datePublished'])}"
            if fm["dateModified"] != fm["datePublished"]:
                dates += f", updated {long_date(fm['dateModified'])}"
            bib_key = "lowob" + year + re.sub(r"[^a-z0-9]", "", slug_id)
            parts.append(
                '<section aria-labelledby="cite-this-heading" class="research-cite" id="cite-this">\n'
                '<h2 id="cite-this-heading">How to cite this</h2>\n'
                "<p>Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.</p>\n"
                f'<p class="research-cite-plain"><strong>Cite as:</strong> Wells, C. ({year}). <cite>{esc(fm["title"])}</cite>. <b>lowob</b> RESEARCH. {dates}. <a href="{path}">{url}</a></p>\n'
                "<details>\n<summary>BibTeX</summary>\n<pre><code>"
                + esc(
                    f"@online{{{bib_key},\n  author  = {{Wells, Chris}},\n  title   = {{{fm['title']}}},\n"
                    f"  year    = {{{year}}},\n  publisher = {{lowob RESEARCH}},\n  url     = {{{url}}}\n}}"
                )
                + "</code></pre>\n</details>\n"
                '<p class="research-cite-note">Using a chart? Each chart has its own link. If you quote one, credit "Source: <b>lowob</b> RESEARCH" and link to this page.</p>\n</section>'
            )
            parts.append(changelog_html())
            parts.append(related_html())
            parts.append("</section>")
            body.append("".join(parts))
            continue
        hid = slugify(title)
        if hid == "what-lowob-would-do":
            hid = "what-wed-do"
        toc.append((hid, title))
        sec = render(text, dist, state)
        if key == "key facts":
            n = 0

            def tag_row(m):
                nonlocal n
                n += 1
                return f'<tr id="fact-{n}">'

            head, sep, rest = sec.partition("<tbody>")
            sec = head + sep + re.sub(r"<tr>", tag_row, rest)
        body.append(f'<h2 id="{hid}">{heading_md(title)}</h2>\n{sec}')

    if not has_sources:
        # hub and profile pages: no sources block, so the closing parts stand on their own
        if tail_note:
            body.append(f"<p>{brand(inline_md(tail_note))}</p>")
        if changelog:
            body.append(changelog_html())
        if related:
            body.append(related_html())
    return "\n".join(body), toc, faq, sources_urls, state, related


def extra_jsonld(fm, path):
    """Structured data supplied in the front matter. Returns (blocks, replaces_article)."""
    blocks, kinds = [], set()

    def load(value, name):
        if isinstance(value, str):
            try:
                value = json.loads(value)
            except ValueError as e:
                raise SystemExit(f"{path}: {name} is not valid JSON: {e}")
        return value

    def types(x):
        if isinstance(x, dict) and "@graph" in x:
            return {str(i.get("@type")) for i in x["@graph"] if isinstance(i, dict)}
        return {str(x.get("@type"))} if isinstance(x, dict) else set()

    for name in ("jsonld", "dataset_jsonld", "itemlist"):
        if fm.get(name) is None:
            continue
        data = load(fm[name], name)
        t = types(data)
        if name == "itemlist" and "ItemList" in kinds:
            continue  # the page's own graph already carries the list
        kinds |= t
        blocks.append(data)
    replaces_article = bool(kinds & {"ProfilePage", "WebPage", "CollectionPage"})
    return blocks, replaces_article, kinds


def head_block(fm, path, faq, sources_urls, image_url, image_obj):
    url = SITE + path
    seo = fm["seo_title"]
    article = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": fm["title"],
        "description": fm["meta_description"],
        "author": {"@type": "Person", "@id": SITE + "/about/#chris", "name": "Chris Wells", "url": SITE + "/about/#chris"},
        "publisher": {"@id": SITE + "/#org"},
        "mainEntityOfPage": url,
        "url": url,
        "citation": sources_urls,
        "datePublished": fm["datePublished"],
        "dateModified": fm["dateModified"],
        "image": image_obj,
        "articleSection": fm["primary_section"],
        "copyrightHolder": {"@id": SITE + "/#org"},
        "isAccessibleForFree": True,
        "creditText": "lowob RESEARCH",
    }
    crumbs = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "lowob", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Research", "item": SITE + "/research/"},
            {"@type": "ListItem", "position": 3, "name": fm["title"], "item": url},
        ],
    }
    extras, replaces_article, kinds = extra_jsonld(fm, path)
    blocks = [] if replaces_article else [article]
    if "BreadcrumbList" not in kinds:
        blocks.append(crumbs)
    if faq:
        blocks.append(
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq
                ],
            }
        )
    blocks += extras
    social = fm.get("social_description") or fm["meta_description"]
    og_type = "profile" if "ProfilePage" in kinds else "article"
    out = [
        f"<title>{esc(seo)} | lowob</title>",
        f'<link href="{url}" rel="canonical"/>',
        f'<link href="{path}index.md" rel="alternate" title="Markdown version" type="text/markdown"/>',
        f'<meta name="description" content="{esc(fm["meta_description"])}"/>',
        '<meta content="Chris Wells" name="author"/>',
        '<meta content="index, follow, max-image-preview:large" name="robots"/>',
        f'<meta content="{og_type}" property="og:type"/>',
        f'<meta content="{esc(seo)}" property="og:title"/>',
        f'<meta content="{esc(social)}" property="og:description"/>',
        f'<meta content="{url}" property="og:url"/>',
        f'<meta content="{esc(image_url)}" property="og:image"/>',
        '<meta content="1200" property="og:image:width"/>',
        '<meta content="630" property="og:image:height"/>',
        f'<meta content="{esc(fm["title"])}" property="og:image:alt"/>',
        '<meta content="lowob" property="og:site_name"/>',
        f'<meta content="{fm["datePublished"]}" property="article:published_time"/>',
        f'<meta content="{fm["dateModified"]}" property="article:modified_time"/>',
        '<meta content="summary_large_image" name="twitter:card"/>',
        f'<meta content="{esc(seo)}" name="twitter:title"/>',
        f'<meta content="{esc(social)}" name="twitter:description"/>',
        f'<meta content="{esc(image_url)}" name="twitter:image"/>',
    ]
    if not replaces_article:
        out += [
            f'<meta name="citation_title" content="{esc(fm["title"])}"/>',
            '<meta name="citation_author" content="Wells, Chris"/>',
            f'<meta name="citation_publication_date" content="{fm["datePublished"].replace("-", "/")}"/>',
            f'<meta name="citation_online_date" content="{fm["dateModified"].replace("-", "/")}"/>',
            '<meta name="citation_publisher" content="lowob"/>',
            f'<meta name="citation_public_url" content="{url}"/>',
            '<meta name="citation_language" content="en"/>',
        ]
    for b in blocks:
        payload = json.dumps(b, ensure_ascii=False).replace("</", "<\\/")
        out.append(f'<script type="application/ld+json">{payload}</script>')
    return "".join(out), replaces_article


STANDARD = ('<header class="research-article-hero', '<div class="research-article-body', '<aside class="research-article-aside', "<h2>Content List</h2>")


def build_page(src, dist, twin=True):
    fm, answer, preamble, sections, last_checked, tail_note, byline, md_body = parse(src)
    path = page_path(fm)
    slug_id = path.strip("/").split("/")[-1]
    target = dist / path.strip("/") / "index.html"
    rebuild = target.exists() and str(fm.get("type", "")).startswith("rebuild")
    if str(fm.get("type", "")).startswith("rebuild") and not target.exists():
        raise SystemExit(f"{path}: marked as a rebuild but there is no page at that address")
    donor = (dist / "research" / DONOR / "index.html").read_text(encoding="utf-8")
    old = target.read_text(encoding="utf-8") if rebuild else ""
    own_shell = rebuild and all(marker in old for marker in STANDARD)
    shell = old if own_shell else donor

    head_end = shell.index("</head>")
    head, rest = shell[:head_end], shell[head_end:]
    old_head = old[: old.index("</head>")] if rebuild else ""
    old_rest = old[len(old_head):] if rebuild else ""

    keep = {}
    image_url, image_obj = DEFAULT_SOCIAL, DEFAULT_SOCIAL
    card_label, card_signal = hub_card(dist, path)
    label = fm.get("label") or fm.get("page_label")
    cover, series_label = "", ""
    if rebuild:
        m = re.search(r'<meta\b[^>]*property="og:image"[^>]*>', old_head)
        if m:
            image_url = re.search(r'content="([^"]+)"', m.group(0)).group(1)
            image_obj = image_url
        for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', old_head, flags=re.S):
            try:
                data = json.loads(block)
            except ValueError:
                continue
            if isinstance(data, dict) and data.get("@type") == "Article" and data.get("image"):
                image_obj = data["image"]
        m = re.search(r'<p class="bo-series"><span>([^<]*)</span>', old_rest)
        if m and not label:
            label = m.group(1)
        m = re.search(r'<img class="lsn-cover"[^>]*>', old_rest)
        if m:
            cover = m.group(0)
        m = re.search(r'<header class="research-article-hero.*?</header>', old_rest, flags=re.S)
        if m:
            m2 = re.search(r'<p class="research-series-label">.*?</p>', m.group(0), flags=re.S)
            if m2:
                series_label = m2.group(0)
        m = re.search(r'<p class="research-data-link">.*?</p>', old_rest, flags=re.S)
        if m:
            keep["data_link"] = m.group(0)
        m = re.search(r'<p class="tool-inline">.*?</p>', old_rest, flags=re.S)
        if m:
            keep["tool_inline"] = m.group(0)
        m = re.search(r'<aside\b[^>]*class="r2-box r2-series"[^>]*>.*?</aside>', old_rest, flags=re.S)
        if m:
            keep["series"] = m.group(0)

    # cover art and share image are picked by file name: research--<path with "--">, or research--<slug>
    if not cover:
        names = ["research--" + "--".join(path.strip("/").split("/")[1:]), "research--" + slug_id]
        for name in names:
            svg = dist / "assets" / "article-art" / f"{name}.svg"
            jpg = dist / "assets" / "research" / "master" / f"{name}.jpg"
            if svg.exists() and jpg.exists():
                cover = f'<img class="lsn-cover" src="/assets/article-art/{name}.svg" alt="" width="420" height="201" decoding="async"/>'
                image_url = f"{SITE}/assets/research/master/{name}.jpg"
                image_obj = {
                    "@type": "ImageObject", "url": image_url, "width": 1200, "height": 630,
                    "creator": {"@type": "Organization", "@id": SITE + "/#org", "name": "lowob", "url": SITE + "/"},
                    "creditText": "lowob RESEARCH", "copyrightNotice": "\u00a9 2026 lowob",
                    "acquireLicensePage": SITE + "/terms/",
                }
                break

    body_html, toc, faq, sources_urls, state, related = build_article(
        fm, path, answer, preamble, sections, last_checked, tail_note, dist, keep
    )

    for pat in HEAD_STRIP:
        head = re.sub(pat, "", head, flags=re.S)
    if "handoff-review.css" not in head:
        head += '<link href="/assets/handoff-review.css?v=citation-wrap-20261129" rel="stylesheet"/>'
    head += '<link href="/assets/lowob-sortable.css" rel="stylesheet"/>'
    if "handoff-article.js" not in rest:
        rest = rest.replace("</body>", '<script defer="" src="/assets/handoff-article.js"></script>\n</body>', 1)
    if "lowob-sortable.js" not in rest:
        rest = rest.replace("</body>", '<script src="/assets/lowob-sortable.js" defer></script>\n</body>', 1)
    block, replaces_article = head_block(fm, path, faq, sources_urls, image_url, image_obj)
    head += block

    if not label:
        label = fm["primary_section"] if replaces_article else (card_label or ba.guess_label(fm))

    # hero
    h0 = rest.index('<header class="research-article-hero')
    h1 = rest.index("</header>", h0) + len("</header>")
    has_author, by = byline_html(byline, fm)
    # hub and profile pages use the heading written in the Markdown; articles use the front matter title
    h1_text = md_body.split("\n")[0][2:].strip().replace("**", "") if replaces_article else fm["title"]
    title_html = re.sub(r"\blowob\b", "<b>lowob</b>", esc(h1_text))
    hero = (
        f'<header class="research-article-hero{" lsn-has-cover" if cover else ""}">{cover}'
        f"<h1>{title_html}</h1>{series_label}"
        '<div class="research-article-meta preview-article-meta">'
        f'<p class="bo-series"><span>{esc(label)}</span><a href="/research/"><b>lowob</b> RESEARCH</a></p>'
        + ('<span class="byline-by">By <a href="/about/#chris"><strong>Chris Wells</strong></a></span>' if has_author else "")
        + f'<span class="byline-from">{by}</span></div></header>'
    )
    rest = rest[:h0] + hero + rest[h1:]

    # body
    b0 = rest.index('<div class="research-article-body')
    a0 = rest.index('<aside class="research-article-aside', b0)
    b1 = rest.rindex("</div>", b0, a0)
    open_tag = (
        f'<div class="research-article-body editorial-rewrite bo-article" data-original-slug="{slug_id}" id="article-body" style="overflow-wrap:break-word">'
    )
    rest = rest[:b0] + open_tag + body_html + "\n" + rest[b1:]

    # contents list
    toc_html = "<h2>Content List</h2><ol>" + "".join(
        f'<li><a href="#{i}">{heading_md(t)}</a></li>' for i, t in toc
    ) + "</ol>"
    rest, n = re.subn(r"<h2>Content List</h2><ol>.*?</ol>", lambda _: toc_html, rest, count=1, flags=re.S)
    assert n == 1, f"{path}: contents list not found"

    if not own_shell:
        # the borrowed shell: point it at this page and drop what belongs to the donor article
        rest = rest.replace(f"/research/{DONOR}/", path).replace(DONOR, slug_id)
        rest = re.sub(r'<aside class="r2-box r2-series dec-tools".*?</aside>', "", rest, count=1, flags=re.S)
        if card_signal:
            rest = re.sub(r'(<main class="lowob-shell detail-page" style="--signal:)#[0-9a-fA-F]{3,8}', r"\g<1>" + card_signal, rest, count=1)
        first = re.search(r"\[([^\]]+)\]\((?:https://lowob\.com)?(/research/[^)]+)\)", related or "")
        if first:
            rest, n = re.subn(
                r'<a class="service-next research-article-next" href="[^"]*"([^>]*)><div><h2>.*?</h2><p>.*?</p></div></a>',
                lambda m: f'<a class="service-next research-article-next" href="{first.group(2)}"{m.group(1)}><div><h2>{brand(inline_md(first.group(1)))}</h2><p>Read next</p></div></a>',
                rest,
                count=1,
                flags=re.S,
            )
        else:
            rest = re.sub(
                r'<a class="service-next research-article-next" href="[^"]*"([^>]*)><div><h2>.*?</h2><p>.*?</p></div></a>',
                lambda m: f'<a class="service-next research-article-next" href="/research/"{m.group(1)}><div><h2>All <b>lowob</b> RESEARCH</h2><p>Read next</p></div></a>',
                rest,
                count=1,
                flags=re.S,
            )

    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(head + rest, encoding="utf-8")

    md_out = (
        f"# {fm['title']}\n\nSource: {SITE}{path}\nPublisher: lowob ({SITE}/)\nAuthor: Chris Wells\n"
        f"Published: {fm['datePublished']}\nUpdated: {fm['dateModified']}\nFunction: {fm['primary_section']}\n\n"
        + (f"> Summary: {fm['ai_summary']}\n\n" if fm.get("ai_summary") else "")
    )
    rest_md = "\n".join(md_body.split("\n")[1:]).lstrip("\n")
    rest_md = re.sub(r"^\*[^*\n][^\n]*\*\n+", "", rest_md, count=1)
    if twin:
        (target.parent / "index.md").write_text(md_out + rest_md.rstrip("\n") + "\n", encoding="utf-8")
    kind = "rebuilt" if own_shell else ("rebuilt*" if rebuild else "new")
    return path, kind, label, len(toc), len(faq), state["figures"]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", required=True)
    ap.add_argument("--dist", default="dist")
    ap.add_argument("--only", nargs="*", help="build only these file names (without .md)")
    ap.add_argument("--no-twin", action="store_true", help="leave the page's index.md as it is")
    args = ap.parse_args()
    dist = Path(args.dist)
    for src in sorted(Path(args.src).glob("*.md")):
        if args.only and src.stem not in args.only:
            continue
        path, kind, label, toc, faq, figs = build_page(src, dist, twin=not args.no_twin)
        print(f"{kind:8} {path}  [{label}] sections={toc} faq={faq} charts={figs}")


if __name__ == "__main__":
    sys.exit(main())
