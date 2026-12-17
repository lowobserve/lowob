#!/usr/bin/env python3
"""SEO and backlink fixes, December 16, 2026 (Step 0 of the backlink pack).

Idempotent: safe to run twice. Run from the repo root:
    python3 tools/seo_fixes_20261216.py

1. /press/ page (press and media kit), its index.md, two logo SVGs,
   /media-kit/ redirects, sitemap and llms.txt entries.
2. "Press" link in the shared footer.
3. "Cite this" block under Key facts on the three flagship research pages.
4. "Embed this chart" code under every chart on those pages.
5. citation_* meta tags on the five research tool pages.
"""
import html
import json
import re
import shutil
from pathlib import Path

DIST = Path(__file__).resolve().parent.parent / "dist"
SITE = "https://lowob.com"
TODAY = "2026-12-16"

FLAGSHIPS = {
    "ai-pricing-index": {
        "short": "AI Pricing Index, Q1 2027",
        "date": "December 9, 2026",
        "csv": "ai-pricing-index-2027-q1.csv",
        "json": "ai-pricing-index-2027-q1.json",
    },
    "llm-observability-cost-benchmark": {
        "short": "LLM Observability Cost Benchmark, Q1 2027",
        "date": "December 9, 2026",
        "csv": "llm-observability-cost-benchmark-2027-q1.csv",
        "json": "llm-observability-cost-benchmark-2027-q1.json",
    },
    "ai-model-risk-crosswalk": {
        "short": "AI Model Risk Crosswalk, Q1 2027",
        "date": "December 9, 2026",
        "csv": "ai-model-risk-crosswalk-2027-q1.csv",
        "json": "ai-model-risk-crosswalk-2027-q1.json",
    },
}

TOOLS = [
    "llm-observability-cost-calculator",
    "ai-use-case-risk-tier",
    "ai-vendor-questionnaire",
    "ai-meter-budget-planner",
    "ai-pricing-calculator",
]

STYLE = (
    '<style id="seo-20261216">'
    ".cite-this{margin:1.6em 0;padding:1em 1.15em;border:1px solid color-mix(in srgb,currentColor 28%,transparent);border-radius:6px}"
    ".cite-this h3{margin:0 0 .5em;font-size:1rem}"
    ".cite-this .cite-text{user-select:all;-webkit-user-select:all;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.86em;line-height:1.5;overflow-wrap:anywhere;margin:0 0 .6em}"
    ".cite-this p:last-child{margin-bottom:0}"
    ".chart-embed{margin:-.4em 0 1.6em;font-size:.9em}"
    ".chart-embed summary{cursor:pointer;opacity:.8}"
    ".chart-embed textarea{display:block;width:100%;min-height:7.5em;margin-top:.6em;padding:.6em;font:12px/1.45 ui-monospace,Menlo,Consolas,monospace;color:inherit;background:transparent;border:1px solid color-mix(in srgb,currentColor 28%,transparent);border-radius:4px;resize:vertical}"
    "</style>"
)


def read(p):
    return p.read_text(encoding="utf-8")


def write(p, s):
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(s, encoding="utf-8")


# ---------------------------------------------------------------- 1. press page

PRESS_DESC = (
    "Press and media kit for lowob: company boilerplate, founder bio and headshot, "
    "logo files, the latest research numbers, and how to cite or correct our data."
)

PRESS_SECTIONS = [
    ("About <strong>lowob</strong>", """
<p><strong>Short:</strong> <strong>lowob</strong> is a senior-led commercial and marketing studio for AI, web3, fintech and media companies, based in Los Angeles.</p>
<p><strong>Long:</strong> <strong>lowob</strong> runs strategy, growth, distribution and revenue as one connected system, with the people who set the strategy staying in the work. It also publishes <a href="/research/"><strong>lowob</strong> RESEARCH</a>, dated pricing data and market research for buyers and operators, and <a href="/research/ground-control/">groundcontrol by <strong>lowob</strong></a>, a tracker of the events, deadlines and tools that move its markets. <strong>lowob</strong> was founded by Chris Wells.</p>
<p>Always write <strong>lowob</strong> in lowercase, including at the start of a sentence.</p>
"""),
    ("Founder", """
<p><strong>Chris Wells</strong> is the founder of <strong>lowob</strong>. He has spent more than fifteen years on the operator side of revenue, partnerships, media, advertising and technology, across media companies, technology businesses, startups and emerging-market platforms. He is based in Los Angeles.</p>
<p><a href="/assets/chris-wells.jpeg" download>Download headshot (JPEG)</a> · <a href="https://www.linkedin.com/in/cwcaus/" rel="noreferrer" target="_blank">Chris on LinkedIn</a> · <a href="/about/#chris">Full bio</a></p>
"""),
    ("Latest research", """
<p>Each piece is free to use with a link back. Data downloads are on each page.</p>
<ul>
<li><a href="/research/ai-pricing-index/">AI Pricing Index, Q1 2027</a>: 19 of 26 AI products now meter usage, and 7 of those 19 do not publish what the meter costs.</li>
<li><a href="/research/llm-observability-cost-benchmark/">LLM Observability Cost Benchmark, Q1 2027</a>: the same agent workload costs $174 to $4,816 a month at 600,000 runs, depending on the tool.</li>
<li><a href="/research/ai-model-risk-crosswalk/">AI Model Risk Crosswalk, Q1 2027</a>: 12 AI governance controls mapped across SR 26-2, OCC Bulletin 2026-54, the NIST AI RMF and the EU AI Act; 8 appear in all four.</li>
<li><a href="/research/ground-control/">groundcontrol by <strong>lowob</strong></a>: 759 events in 187 cities, ranked by category.</li>
</ul>
"""),
    ("Citing and embedding", """
<p>Credit <strong>lowob</strong> RESEARCH and link to the page you used. Each flagship page has a ready-made citation under its key facts and embed code under each chart. For example:</p>
<p class="cite-text">lowob, "AI Pricing Index, Q1 2027" (December 9, 2026), https://lowob.com/research/ai-pricing-index/</p>
"""),
    ("Logo", """
<p>The <strong>lowob</strong> mark is eight bars around a center. Use it on its own or beside the lowercase word <strong>lowob</strong>. Don't stretch, recolor or rotate it.</p>
<p><a href="/press/lowob-mark-dark.svg" download>Mark for light backgrounds (SVG)</a> · <a href="/press/lowob-mark-light.svg" download>Mark for dark backgrounds (SVG)</a> · <a href="/assets/favicon.svg" download>App icon (SVG)</a></p>
"""),
    ("Corrections", """
<p>If something in our research is wrong or out of date, <a href="/contact/?topic=pricing-index&amp;source=press">tell us here</a> or email chris@<strong>lowob</strong>.com. We fix confirmed errors and note each change in the page's changelog.</p>
"""),
    ("Contact", """
<p>Interviews, data questions and press requests: <a href="mailto:chris@lowob.com">chris@<strong>lowob</strong>.com</a>. We reply within two working days.</p>
"""),
]


def build_press():
    t = read(DIST / "terms/index.html")
    head, body = t.split("</head>", 1)

    head = re.sub(r"<title>.*?</title>", "<title>Press and media kit | lowob</title>", head, flags=re.S)
    head = head.replace("https://lowob.com/terms/", "https://lowob.com/press/")
    for old in re.findall(r'content="The terms for reading[^"]*"', head):
        head = head.replace(old, f'content="{PRESS_DESC}"')
    head = head.replace('content="Terms of use"', 'content="Press and media kit"')
    head = re.sub(
        r'<script type="application/ld\+json">.*?</script>',
        '<script type="application/ld+json">'
        + json.dumps({
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "WebPage",
                    "@id": f"{SITE}/press/#webpage",
                    "url": f"{SITE}/press/",
                    "name": "Press and media kit | lowob",
                    "description": PRESS_DESC,
                    "isPartOf": {"@id": f"{SITE}/#website"},
                    "about": {"@id": f"{SITE}/#org"},
                    "publisher": {"@id": f"{SITE}/#org"},
                },
                {
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                        {"@type": "ListItem", "position": 1, "name": "lowob", "item": f"{SITE}/"},
                        {"@type": "ListItem", "position": 2, "name": "Press", "item": f"{SITE}/press/"},
                    ],
                },
            ],
        })
        + "</script>",
        head,
        count=1,
        flags=re.S,
    )
    head = head.replace("https://lowob.com/assets/share/terms.jpg", "https://lowob.com/share.png")
    assert "terms" not in head.lower(), "terms left in head"

    body = body.replace("source=terms", "source=press")
    start = body.index('<section class="legal-page-hero">')
    end = body.index("</section></section>", start) + len("</section></section>")
    sections = "".join(
        f'<section><span>{i:02d}</span><h2>{h}</h2>{c.strip()}</section>'
        for i, (h, c) in enumerate(PRESS_SECTIONS, 1)
    )
    hero = (
        '<section class="legal-page-hero"><span>PRESS / <strong>lowob</strong></span>'
        "<h1>Press and media kit</h1>"
        "<p>Facts, numbers and files for writing about <strong>lowob</strong> and its research.</p>"
        '<p class="legal-page-meta">Updated December 16, 2026 · chris@<strong>lowob</strong>.com</p></section>'
    )
    body = body[:start] + hero + '<section class="legal-page-copy">' + sections + "</section>" + body[end:]
    body = body.replace("</main>", STYLE.replace(".cite-this .cite-text", ".cite-text") + "</main>", 1)
    write(DIST / "press/index.html", head + "</head>" + body)

    # Markdown twin, like every other page.
    md = ["# Press and media kit", "", f"URL: {SITE}/press/", "", PRESS_DESC, ""]
    for h, c in PRESS_SECTIONS:
        md.append("## " + re.sub(r"<[^>]+>", "", h))
        md.append("")
        txt = c.replace("&amp;", "&")
        txt = re.sub(r'<a href="(/[^"]*)"[^>]*>(.*?)</a>', lambda m: f"[{m[2]}]({SITE}{m[1]})", txt)
        txt = re.sub(r'<a href="([^"]*)"[^>]*>(.*?)</a>', r"[\2](\1)", txt)
        txt = re.sub(r"<li>", "- ", txt)
        txt = re.sub(r"</p>\s*<p", "</p>\n\n<p", txt)
        txt = re.sub(r"</?strong>", "", txt)
        txt = re.sub(r"<[^>]+>", "", txt)
        md.extend(l.strip() for l in txt.strip().splitlines())
        md.append("")
    write(DIST / "press/index.md", re.sub(r"\[(?:<[^>]+>)*(.*?)\]", r"[\1]", "\n".join(md)))

    # Logo files from the favicon geometry, transparent background.
    fav = read(DIST / "assets/favicon.svg")
    bars = "".join(re.findall(r"<rect x=\"29\"[^>]*/>", fav))
    for name, fill in (("lowob-mark-dark.svg", "#080808"), ("lowob-mark-light.svg", "#f4f4f1")):
        write(
            DIST / "press" / name,
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512" role="img" aria-label="lowob">'
            f'<g fill="{fill}">{bars}</g></svg>\n',
        )

    # Redirects for the old /media-kit/ address the checklist mentions.
    r = read(DIST / "_redirects")
    if "\n/media-kit " not in "\n" + r:
        r = r.rstrip("\n") + "\n/media-kit/ /press/ 301\n/media-kit /press/ 301\n"
        write(DIST / "_redirects", r)

    # Sitemap.
    s = read(DIST / "sitemap.xml")
    if "<loc>https://lowob.com/press/</loc>" not in s:
        anchor = "<loc>https://lowob.com/about/</loc>"
        i = s.index("</url>", s.index(anchor)) + len("</url>")
        s = s[:i] + f"\n  <url>\n    <loc>https://lowob.com/press/</loc>\n    <lastmod>{TODAY}</lastmod>\n  </url>" + s[i:]
        write(DIST / "sitemap.xml", s)

    # llms.txt, beside About.
    l = read(DIST / "llms.txt")
    if "https://lowob.com/press/)" not in l:
        line = next(x for x in l.splitlines() if x.startswith("- [About](https://lowob.com/about/)"))
        l = l.replace(
            line,
            line + "\n- [Press and media kit](https://lowob.com/press/): Boilerplate, founder bio, logo files, latest research numbers, and how to cite or correct lowob data. Markdown: https://lowob.com/press/index.md",
            1,
        )
        write(DIST / "llms.txt", l)


# ---------------------------------------------------------------- 2. footer link

FOOT_OLD = '<a href="/privacy/">Privacy policy</a><a href="/contact/?offer=featured&amp;source=footer">Get featured</a>'
FOOT_NEW = '<a href="/privacy/">Privacy policy</a><a href="/press/">Press</a><a href="/contact/?offer=featured&amp;source=footer">Get featured</a>'


def footer():
    n = 0
    for p in DIST.rglob("*.html"):
        t = read(p)
        if FOOT_OLD in t:
            write(p, t.replace(FOOT_OLD, FOOT_NEW))
            n += 1
    return n


# ---------------------------------------------------------------- 3 & 4. flagships


def embed_snippet(slug, info, src, alt):
    page = f"{SITE}/research/{slug}/"
    return (
        f'<figure style="margin:0"><a href="{page}"><img src="{SITE}{src}" alt="{html.escape(alt, quote=True)}" '
        f'width="1200" height="630" style="max-width:100%;height:auto"></a>'
        f'<figcaption>Source: <a href="{page}">lowob, {info["short"]}</a></figcaption></figure>'
    )


def flagships():
    for slug, info in FLAGSHIPS.items():
        p = DIST / "research" / slug / "index.html"
        t = read(p)
        if 'id="cite-this"' in t:
            continue
        page = f"{SITE}/research/{slug}/"
        base = f"/research/{slug}/data/"
        cite = (
            '<aside class="cite-this" id="cite-this" aria-label="Cite this"><h3>Cite this</h3>'
            f'<p class="cite-text">lowob, "{info["short"]}" ({info["date"]}), {page}</p>'
            f'<p>Free to use with a link back to this page. Data: <a href="{base}{info["csv"]}">CSV</a> · '
            f'<a href="{base}{info["json"]}">JSON</a>. Each chart below has embed code that credits this page. '
            f'Found an error? <a href="/contact/?topic=pricing-index&amp;source=cite-{slug}">Tell us</a>.</p></aside>'
        )
        # Under the Key facts table.
        k = t.index('<h2 id="key-facts">')
        end = t.index("</table></div>", k) + len("</table></div>")
        t = t[:end] + cite + t[end:]

        def add_embed(m):
            fig = m.group(0)
            src = re.search(r'src="([^"]+)"', fig).group(1)
            alt = html.unescape(re.search(r'alt="([^"]*)"', fig).group(1))
            snippet = embed_snippet(slug, info, src, alt)
            eid = "embed-" + Path(src).stem.replace("chart-", "")
            return fig + (
                f'<details class="chart-embed" id="{eid}"><summary>Embed this chart</summary>'
                f'<textarea readonly aria-label="Embed code for this chart">{html.escape(snippet)}</textarea></details>'
            )

        t, n = re.subn(r'<figure class="bo-figure handoff-figure">.*?</figure>', add_embed, t, flags=re.S)
        assert n >= 1, slug
        t = t.replace("</head>", STYLE + "</head>", 1)
        write(p, t)
        print(f"  {slug}: cite block + {n} embed(s)")


# ---------------------------------------------------------------- 5. tool pages


def tools():
    for slug in TOOLS:
        p = DIST / "research" / slug / "index.html"
        t = read(p)
        if 'name="citation_title"' in t:
            continue
        app = None
        for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', t, re.S):
            d = json.loads(m.group(1))
            for x in d.get("@graph", [d]):
                if x.get("@type") == "WebApplication":
                    app = x
        title = html.unescape(re.search(r"<title>(.*?)</title>", t, re.S).group(1)).split(" | ")[0]
        date = app["datePublished"].replace("-", "/")
        url = app.get("url") or f"{SITE}/research/{slug}/"
        tags = (
            f'<meta name="citation_title" content="{html.escape(title, quote=True)}"/>'
            '<meta name="citation_author" content="Wells, Chris"/>'
            f'<meta name="citation_publication_date" content="{date}"/>'
            f'<meta name="citation_online_date" content="{date}"/>'
            '<meta name="citation_publisher" content="lowob"/>'
            f'<meta name="citation_public_url" content="{url}"/>'
            '<meta name="citation_language" content="en"/>'
        )
        write(p, t.replace("</head>", tags + "</head>", 1))
        print(f"  {slug}: citation tags ({title}, {date})")


if __name__ == "__main__":
    build_press()
    print("press page built")
    print(f"footer link added to {footer()} pages")
    flagships()
    tools()
