#!/usr/bin/env python3
"""Build the Batch A research pages from Markdown into dist/research/.

Rebuilds reuse the shell (head assets, menu, cover, footer) of the page already
in dist. New pages borrow the shell of a recent article. Only the article's own
head metadata, hero, body and contents list are generated here.

Usage: python3 tools/build_batch_a.py [--src research-release-source/batch-a/articles] [--dist dist]
"""
import argparse
import datetime as dt
import html
import json
import re
import sys
from pathlib import Path

import markdown
import yaml
from bs4 import BeautifulSoup

SITE = "https://lowob.com"
DONOR = "a-cheaper-ai-model-is-not-always-the-cheaper-choice"
HOLD = {"synapse-stack"}  # needs the SYNAPSE update first (see START-HERE.md)
DEFAULT_SOCIAL = SITE + "/assets/lowob-social-preview-2026-12.jpg"
CHART_DIR = "assets/research/batch-a"


def esc(s):
    return html.escape(str(s), quote=True)


def slugify(text):
    text = re.sub(r"[*_`]", "", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)
    text = text.lower().replace("&", " and ")
    text = re.sub(r"['’.]", "", text)
    text = re.sub(r"[^a-z0-9_]+", "-", text).strip("-")
    return text


def md(text):
    return markdown.markdown(text, extensions=["tables", "fenced_code", "sane_lists"])


def inline_md(text):
    out = md(text.strip())
    return re.sub(r"^<p>|</p>$", "", out.strip())


def heading_md(text):
    return inline_md(text).replace("<strong>lowob</strong>", "<b>lowob</b>")


def plain(text):
    return BeautifulSoup(md(text), "html.parser").get_text(" ", strip=True)


def short_date(iso):
    d = dt.date.fromisoformat(iso)
    return f"{d.strftime('%b')} {d.day}, {d.year}"


def long_date(iso):
    d = dt.date.fromisoformat(iso)
    return f"{d.strftime('%B')} {d.day}, {d.year}"


def svg_size(dist, src):
    p = dist / src.lstrip("/")
    head = p.read_text(encoding="utf-8", errors="replace")[:600]
    m = re.search(r'viewBox="\s*[\d.]+[ ,]+[\d.]+[ ,]+([\d.]+)[ ,]+([\d.]+)', head)
    if not m:
        return None
    return int(float(m.group(1))), int(float(m.group(2)))


def polish(fragment_html, dist, state):
    """Apply the article template's conventions to converted Markdown."""
    soup = BeautifulSoup(fragment_html, "html.parser")
    for table in soup.find_all("table"):
        for th in table.find_all("th"):
            th["scope"] = "col"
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
        state["figures"] += 1
        n = state["figures"]
        fig = soup.new_tag("figure")
        fig["class"] = "bo-figure handoff-figure"
        fig["id"] = f"figure-{n}"
        new_img = soup.new_tag("img")
        new_img["alt"] = img.get("alt", "")
        new_img["decoding"] = "async"
        new_img["loading"] = "lazy"
        new_img["src"] = img["src"]
        size = svg_size(dist, img["src"]) if img["src"].endswith(".svg") else None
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
    if lines and lines[0].startswith("*By "):
        lines.pop(0)
    text = "\n".join(lines)
    last_checked = None
    m2 = re.search(r"^\*Last checked.*\*\s*$", text, flags=re.M)
    if m2:
        last_checked = m2.group(0).strip()
        text = text[: m2.start()] + text[m2.end():]
    m3 = re.search(r'<section id="answer">\s*(.*?)\s*</section>', text, flags=re.S)
    answer = m3.group(1) if m3 else ""
    if m3:
        text = text[: m3.start()] + text[m3.end():]
    parts = re.split(r"^## +(.+?)\s*$", text, flags=re.M)
    preamble = parts[0].strip()
    sections = [(parts[i].strip(), parts[i + 1].strip()) for i in range(1, len(parts), 2)]
    return fm, answer, preamble, sections, last_checked, body


def guess_label(fm):
    t = fm["title"].lower()
    if " vs " in t or "compared" in t:
        return "Comparison"
    if t.startswith("how to") or "guide" in t:
        return "Guide"
    if "benchmark" in t:
        return "Research"
    return "Explainer"


def build_next_move(text, state):
    paras = [p for p in re.split(r"\n\s*\n", text) if p.strip()]
    out = ['<aside class="research-next-action v2-article-action" aria-label="Next move"><h2 id="next-move">Next move</h2>']
    if paras:
        out.append(f"<p>{inline_md(paras[0])}</p>")
    links = re.findall(r"\[([^\]]+)\]\((/contact/\?offer=(?!review)[^)]+)\)", text)
    if links:
        label, href = links[0]
        label_html = re.sub(r"\*\*lowob\*\* ([A-Z]+)", r'<span class="lk"><b>lowob</b> \1</span>', label)
        out.append(
            '<div class="v2-actions"><span class="offer-action">'
            f'<a class="primary-action" href="{esc(href)}"><span class="offer-label">{label_html} →</span></a>'
            "</span>"
        )
        if len(links) > 1:
            label2, href2 = links[1]
            label2_html = re.sub(r"\*\*lowob\*\* ([A-Z]+)", r'<span class="lk"><b>lowob</b> \1</span>', label2)
            out.append(f'<a class="v2-secondary" href="{esc(href2)}">Or {label2_html[0].lower() + label2_html[1:]} →</a>')
        out.append("</div>")
    for p in paras[1:]:
        out.append(f"<p>{inline_md(p)}</p>")
    out.append("</aside>")
    return "".join(out)


def build_article(fm, answer, preamble, sections, last_checked, dist, keep):
    slug = fm["slug"]
    state = {"figures": 0, "charts": []}
    toc, body, faq, sources_urls = [], [], [], []
    body.append(
        '<section class="kol-intro lowob-intro handoff-answer" id="answer">\n'
        + md(answer)
        + "\n</section>"
    )
    if preamble:
        pre_html = polish(md(preamble), dist, state)
        pre_html = pre_html.replace("<p><strong>IN SHORT:</strong>", '<p class="handoff-in-short"><strong>IN SHORT:</strong>', 1)
        body.append(pre_html)
    if keep.get("data_link"):
        body.append(keep["data_link"])

    named = {t.lower(): (t, x) for t, x in sections}
    changelog = named.get("changelog", (None, None))[1]
    related = named.get("related research", (None, None))[1]

    for title, text in sections:
        key = title.lower()
        if key in ("changelog", "related research"):
            continue
        if key == "common questions":
            toc.append(("common-questions", title))
            qs = re.split(r"^### +(.+?)\s*$", text, flags=re.M)
            parts = ['<section class="bo-faq" aria-labelledby="common-questions">']
            if keep.get("tool_inline"):
                parts.append(keep["tool_inline"])
            parts.append('<h2 id="common-questions">Common questions</h2>')
            for i in range(1, len(qs), 2):
                q, a = qs[i].strip(), qs[i + 1].strip()
                faq.append((plain(q), plain(a)))
                parts.append(f"<h3>{inline_md(q)}</h3>{polish(md(a), dist, state)}")
            if keep.get("series"):
                parts.append(keep["series"])
            nm = named.get("next move")
            if nm:
                parts.append(build_next_move(nm[1], state))
            parts.append("</section>")
            body.append("".join(parts))
            if nm:
                toc.append(("next-move", "Next move"))
            continue
        if key == "next move":
            if "common questions" not in named:
                toc.append(("next-move", "Next move"))
                body.append(build_next_move(text, state))
            continue
        if key.startswith("sources"):
            sid = slugify(title)
            toc.append((sid, title))
            src_html = md(text)
            soup = BeautifulSoup(src_html, "html.parser")
            for a in soup.find_all("a"):
                href = a.get("href", "")
                if href.startswith("http") and not href.startswith(SITE):
                    sources_urls.append(href)
                    a["target"] = "_blank"
                    a["rel"] = "noopener noreferrer"
            parts = [f'<section class="kol-sources archive-sources" aria-labelledby="{sid}"><h2 id="{sid}">{esc(title)}</h2>', str(soup)]
            if last_checked:
                parts.append(f"<p>{inline_md(last_checked)}</p>")
            year = fm["datePublished"][:4]
            url = f"{SITE}/research/{slug}/"
            dates = f"Published {long_date(fm['datePublished'])}"
            if fm["dateModified"] != fm["datePublished"]:
                dates += f", updated {long_date(fm['dateModified'])}"
            bib_key = "lowob" + year + re.sub(r"[^a-z0-9]", "", slug)
            parts.append(
                '<section aria-labelledby="cite-this-heading" class="research-cite" id="cite-this">\n'
                '<h2 id="cite-this-heading">How to cite this</h2>\n'
                "<p>Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.</p>\n"
                f'<p class="research-cite-plain"><strong>Cite as:</strong> Wells, C. ({year}). <cite>{esc(fm["title"])}</cite>. <b>lowob</b> RESEARCH. {dates}. <a href="/research/{slug}/">{url}</a></p>\n'
                "<details>\n<summary>BibTeX</summary>\n<pre><code>"
                + esc(
                    f"@online{{{bib_key},\n  author  = {{Wells, Chris}},\n  title   = {{{fm['title']}}},\n"
                    f"  year    = {{{year}}},\n  publisher = {{lowob RESEARCH}},\n  url     = {{{url}}}\n}}"
                )
                + "</code></pre>\n</details>\n"
                '<p class="research-cite-note">Using a chart? Each chart has its own link. If you quote one, credit "Source: <b>lowob</b> RESEARCH" and link to this page.</p>\n</section>'
            )
            if changelog:
                parts.append(f'<details id="changelog" class="v2-article-change"><summary>Changelog</summary>{md(changelog)}</details>')
            else:
                parts.append(f'<details id="changelog" class="v2-article-change"><summary>Changelog</summary><p>{short_date(fm["datePublished"])}: First published.</p></details>')
            if related:
                parts.append(f'<nav class="research-related" aria-label="Related research"><h2>Related research</h2>{md(related)}</nav>')
            parts.append("</section>")
            body.append("".join(parts))
            continue
        hid = slugify(title)
        if hid == "what-lowob-would-do":
            hid = "what-wed-do"
        toc.append((hid, title))
        sec = polish(md(text), dist, state)
        if key == "key facts":
            n = 0

            def tag_row(m):
                nonlocal n
                n += 1
                return f'<tr id="fact-{n}">'

            head, sep, rest = sec.partition("<tbody>")
            sec = head + sep + re.sub(r"<tr>", tag_row, rest)
        body.append(f'<h2 id="{hid}">{heading_md(title)}</h2>\n{sec}')
    return "\n".join(body), toc, faq, sources_urls, state, related


def head_block(fm, faq, sources_urls, image_url, image_obj):
    slug = fm["slug"]
    url = f"{SITE}/research/{slug}/"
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
    blocks = [article, crumbs]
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
    social = fm.get("social_description") or fm["meta_description"]
    out = [
        f"<title>{esc(seo)} | lowob</title>",
        f'<link href="{url}" rel="canonical"/>',
        f'<link href="/research/{slug}/index.md" rel="alternate" title="Markdown version" type="text/markdown"/>',
        f'<meta name="description" content="{esc(fm["meta_description"])}"/>',
        '<meta content="Chris Wells" name="author"/>',
        '<meta content="index, follow, max-image-preview:large" name="robots"/>',
        '<meta content="article" property="og:type"/>',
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
    for b in blocks:
        payload = json.dumps(b, ensure_ascii=False).replace("</", "<\\/")
        out.append(f'<script type="application/ld+json">{payload}</script>')
    return "".join(out)


HEAD_STRIP = [
    r"<title>.*?</title>",
    r'<link\b[^>]*\brel="canonical"[^>]*>',
    r'<link\b[^>]*\btype="text/markdown"[^>]*>',
    r'<meta\b[^>]*\b(?:name|property)="(?:description|author|robots|twitter:[a-z:]+|og:[a-z:_]+|article:[a-z_]+)"[^>]*>',
    r'<script type="application/ld\+json">.*?</script>',
]


def build_page(path, dist, reuse_shell=False):
    fm, answer, preamble, sections, last_checked, md_body = parse(path)
    slug = fm["slug"]
    target = dist / "research" / slug / "index.html"
    rebuild = target.exists() and (fm.get("type") == "rebuild" or reuse_shell)
    shell_path = target if rebuild else dist / "research" / DONOR / "index.html"
    shell = shell_path.read_text(encoding="utf-8")

    head_end = shell.index("</head>")
    head, rest = shell[:head_end], shell[head_end:]

    keep = {}
    image_url, image_obj = DEFAULT_SOCIAL, DEFAULT_SOCIAL
    label = guess_label(fm)
    cover = ""
    if rebuild:
        m = re.search(r'<meta\b[^>]*property="og:image"[^>]*>', head)
        if m:
            image_url = re.search(r'content="([^"]+)"', m.group(0)).group(1)
            image_obj = image_url
        for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', head, flags=re.S):
            try:
                data = json.loads(block)
            except ValueError:
                continue
            if isinstance(data, dict) and data.get("@type") == "Article" and data.get("image"):
                image_obj = data["image"]
        m = re.search(r'<p class="bo-series"><span>([^<]*)</span>', rest)
        if m:
            label = m.group(1)
        m = re.search(r'<img class="lsn-cover"[^>]*>', rest)
        if m:
            cover = m.group(0)
        m = re.search(r'<p class="research-data-link">.*?</p>', rest, flags=re.S)
        if m:
            keep["data_link"] = m.group(0)
        m = re.search(r'<p class="tool-inline">.*?</p>', rest, flags=re.S)
        if m:
            keep["tool_inline"] = m.group(0)
        m = re.search(r'<aside\b[^>]*class="r2-box r2-series"[^>]*>.*?</aside>', rest, flags=re.S)
        if m:
            keep["series"] = m.group(0)

    has_changelog = any(t.lower() == "changelog" for t, _ in sections) and fm.get("type") == "rebuild"
    body_html, toc, faq, sources_urls, state, related = build_article(
        fm, answer, preamble, sections, last_checked, dist, keep
    )

    for pat in HEAD_STRIP:
        head = re.sub(pat, "", head, flags=re.S)
    if "handoff-review.css" not in head:
        head += '<link href="/assets/handoff-review.css?v=citation-wrap-20261129" rel="stylesheet"/>'
    if "handoff-article.js" not in rest:
        rest = rest.replace("</body>", '<script defer="" src="/assets/handoff-article.js"></script>\n</body>', 1)
    head += head_block(fm, faq, sources_urls, image_url, image_obj)

    # hero
    h0 = rest.index('<header class="research-article-hero')
    h1 = rest.index("</header>", h0) + len("</header>")
    byline = f'Published <time datetime="{fm["datePublished"]}">{short_date(fm["datePublished"])}</time>'
    if rebuild and has_changelog:
        byline += ' · <a href="#changelog">What changed</a>'
    byline += f' · {esc(fm["reading_time"])} · {esc(fm["primary_section"])}'
    hero = (
        f'<header class="research-article-hero{" lsn-has-cover" if cover else ""}">{cover}'
        f'<h1>{esc(fm["title"])}</h1>'
        '<div class="research-article-meta preview-article-meta">'
        f'<p class="bo-series"><span>{esc(label)}</span><a href="/research/"><b>lowob</b> RESEARCH</a></p>'
        '<span class="byline-by">By <a href="/about/#chris"><strong>Chris Wells</strong></a></span>'
        f'<span class="byline-from">{byline}</span></div></header>'
    )
    rest = rest[:h0] + hero + rest[h1:]

    # body
    b0 = rest.index('<div class="research-article-body')
    b0_end = rest.index(">", b0) + 1
    a0 = rest.index('<aside class="research-article-aside', b0)
    b1 = rest.rindex("</div>", b0, a0)
    open_tag = (
        f'<div class="research-article-body editorial-rewrite bo-article" data-original-slug="{slug}" id="article-body" style="overflow-wrap:break-word">'
    )
    rest = rest[:b0] + open_tag + body_html + "\n" + rest[b1:]

    # contents list
    toc_html = "<h2>Content List</h2><ol>" + "".join(
        f'<li><a href="#{i}">{heading_md(t)}</a></li>' for i, t in toc
    ) + "</ol>"
    rest, n = re.subn(r"<h2>Content List</h2><ol>.*?</ol>", lambda _: toc_html, rest, count=1, flags=re.S)
    assert n == 1, f"{slug}: contents list not found"

    if not rebuild:
        rest = rest.replace(DONOR, slug)
        first = re.search(r"\[([^\]]+)\]\((/research/[^)]+)\)", related or "")
        if first:
            rest, n = re.subn(
                r'<a class="service-next research-article-next" href="[^"]*"([^>]*)><div><h2>.*?</h2><p>.*?</p></div></a>',
                lambda m: f'<a class="service-next research-article-next" href="{first.group(2)}"{m.group(1)}><div><h2>{inline_md(first.group(1))}</h2><p>Read next</p></div></a>',
                rest,
                count=1,
                flags=re.S,
            )

    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(head + rest, encoding="utf-8")

    md_out = (
        f"# {fm['title']}\n\nSource: {SITE}/research/{slug}/\nPublisher: lowob ({SITE}/)\nAuthor: Chris Wells\n"
        f"Published: {fm['datePublished']}\nUpdated: {fm['dateModified']}\nFunction: {fm['primary_section']}\n\n"
        f"> Summary: {fm['ai_summary']}\n\n"
    )
    rest_md = "\n".join(md_body.split("\n")[1:]).lstrip("\n")
    rest_md = re.sub(r"^\*By \[.*\n+", "", rest_md)
    (target.parent / "index.md").write_text(md_out + rest_md.rstrip("\n") + "\n", encoding="utf-8")
    return slug, ("rebuilt" if rebuild else "new"), len(toc), len(faq), state["figures"]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default="research-release-source/batch-a/articles")
    ap.add_argument("--dist", default="dist")
    ap.add_argument("--only", nargs="*", help="build only these slugs")
    ap.add_argument("--reuse-shell", action="store_true", help="reuse the shell of a page that is already in dist, whatever its type")
    args = ap.parse_args()
    dist = Path(args.dist)
    for path in sorted(Path(args.src).glob("*.md")):
        if args.only and path.stem not in args.only:
            continue
        if path.stem in HOLD:
            print(f"held     {path.stem}")
            continue
        slug, kind, toc, faq, figs = build_page(path, dist, args.reuse_shell)
        print(f"{kind:8} {slug}  sections={toc} faq={faq} charts={figs}")


if __name__ == "__main__":
    sys.exit(main())
