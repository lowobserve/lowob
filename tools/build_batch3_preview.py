"""Add the November 29 editorial package to the existing static preview."""
import argparse
import csv
from datetime import date
from html import escape
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
from urllib.parse import urlsplit

import yaml

from build_handoff_preview import ARTICLE_TEMPLATE, NEWS_SRC, fix_updated_links, normalize_mirror, write_redirects
from cards import news_cards
from ground_control import portal_navigation
from handoff_articles import HOLD, ORIGIN, dump, mirror, render_article, soup
from handoff_research_catalog import card_markup, library_filters, update_research
from update_site_navigation import update_navigation

SITE = Path(__file__).resolve().parents[1]
OUTLOOK = "06-research-2027-outlook-addition"
FOLDERS = {"Research": "09-new-pages-batch-3", "News": "10-news-desk-batch-2", "2027 Outlook": OUTLOOK}
SERIES = ["marketing-2027-" + sector for sector in
          ("ecommerce", "ai-b2b-software", "crypto-web3", "fintech", "local-services", "commercial-systems")]


def articles(root, dist):
    with (root / "RELEASE-MANIFEST-batch-3.csv").open() as f:
        manifest = {r["slug"]: r for r in csv.DictReader(f)}
    pages = []
    for kind, directory in FOLDERS.items():
        folder = root / directory
        for file in sorted(folder.glob("*.md")):
            source = file.read_text()
            if not source.startswith("---\n"):
                continue
            _, front, raw = source.split("---\n", 2)
            meta = yaml.safe_load(front)
            slug = meta["slug"]
            row = manifest[slug]
            url = row["url"]
            route = urlsplit(url).path
            if slug in HOLD or row["kind"] != kind or row["status"] not in ("Ready", "Ships with Outlook"):
                raise ValueError(f"Ineligible source {slug}")
            target = dist / route.strip("/") / "index.html"
            if target.exists() and 'data-handoff-batch="3"' not in target.read_text():
                raise ValueError(f"An existing page already owns {route}")
            schema_dir = folder / ("seo/jsonld" if kind == "2027 Outlook" else "jsonld")
            meta.setdefault("hub", row["hub"])
            page = dict(source=file, raw=raw, meta=meta, batch3=True, slug=slug, url=url, route=route,
                        kind="news" if kind == "News" else "research", group="Outlook 2027" if directory == OUTLOOK else kind,
                        title=meta["title"], browser_title=meta["title"], description=meta["description"],
                        function=row["pillar"], schema=json.loads((schema_dir / (slug + ".json")).read_text()))
            if directory == OUTLOOK:
                page["image"] = f"/assets/research/2027/{slug}-social.png"
            pages.append(page)
    if len(pages) != 129 or {p["slug"] for p in pages} != set(manifest):
        raise ValueError("Source pages and release manifest disagree")
    return pages


def merge_news(root, dist, pages):
    catalog = json.loads((SITE / NEWS_SRC).read_text())
    feed = json.loads((dist / "data/news.json").read_text())
    stories = {s["id"]: s for s in catalog["items"]}
    entries = {s["slug"]: s for s in feed["items"]}
    incoming = {s["slug"]: s for s in json.loads((root / FOLDERS["News"] / "news-additions.json").read_text())}
    for p in (p for p in pages if p["kind"] == "news"):
        meta = p["meta"]
        source = meta["sources"][0]
        line = incoming[p["slug"]]
        event = str(meta["event_date"])
        sid = event + "-" + p["slug"]
        related = [urlsplit(url).path.strip("/").split("/")[-1] for url in meta["related"]]
        story = dict(id=sid, date=event, headline=p["title"], source=source["title"], url=source["url"],
                     kind="Markets", topic=meta["hub"], why=p["description"], research=related, article=p["route"])
        if p["slug"] in {"japan-stablecoin-redemption", "eu-ai-retrieval-press-publisher-rights", "coinbase-national-trust-custody-diligence"}:
            story["kind"] = "Regulation"
        p["news"] = stories[sid] = story
        entries[p["slug"]] = dict(line, id=sid, sources=meta["sources"], summary=p["description"], published=None,
                                  checked=str(meta["checked"]), author=meta["author"], image=ORIGIN + f"/news/cards/{sid}.png")
    catalog["items"] = list(stories.values())
    catalog["updated"] = max(catalog["updated"], max(e["checked"] for e in entries.values()))
    feed["items"] = sorted(entries.values(), key=lambda e: (e["event_date"], e["slug"]))
    dump(SITE / NEWS_SRC, catalog)
    dump(dist / "data/news.json", feed)
    return catalog


def outlook(dist, pages, tags):
    path = dist / "research/2027-outlook/index.html"
    doc = soup(path.read_text())
    grid = doc.select_one("#library-all")
    for el in grid.select("[data-outlook-series], #marketing-in-2027"):
        el.decompose()
    collection = json.loads(doc.select_one('script[type="application/ld+json"]').string)
    existing = [item for item in collection["mainEntity"]["itemListElement"] if item["url"].split("/")[-2] not in SERIES]
    title = doc.new_tag("h2", id="marketing-in-2027", attrs={"class": "outlook-series-heading", "data-series-heading": "marketing"})
    title.string = "Marketing in 2027"
    grid.append(title)
    by_slug = {p["slug"]: p for p in pages}
    for slug in SERIES:
        p = by_slug[slug]
        pos = len(existing) + 1
        card = soup(card_markup(p, pos, tags[p["route"]], None)).a
        card["data-outlook-series"] = "marketing"
        grid.append(card)
        existing.append({"@type": "ListItem", "position": pos, "url": p["url"], "name": p["title"]})
    all_tags = {t for c in grid.select("[data-library-card]") for t in c["data-tags"].split("|")}
    old_topics = doc.select_one("#preview-library-topic")
    old_topics.replace_with(soup(library_filters(str(old_topics), all_tags)).find("select"))
    description = "Sixteen 2027 outlooks by Chris Wells covering AI, web3, fintech, infrastructure, fundraising and marketing."
    collection["description"] = description
    collection["mainEntity"]["itemListElement"] = existing
    collection["mainEntity"]["numberOfItems"] = len(existing)
    doc.select_one('script[type="application/ld+json"]').string = json.dumps(collection, ensure_ascii=False)
    for meta in doc.head.select('meta[name=description],meta[property="og:description"],meta[name="twitter:description"]'):
        meta["content"] = description
    doc.select_one(".research-hero > p").string = "Sixteen market outlooks by Chris Wells. Each gives a forecast for 2027 and the evidence that would change it."
    doc.select_one("#preview-library-status").string = f"Showing {len(existing)} Outlook articles."
    doc.select_one('link[href^="/assets/handoff-review.css"]')["href"] = "/assets/handoff-review.css?v=batch3-controls-20261129"
    doc.select_one('script[src^="/assets/research-library.js"]')["src"] = "/assets/research-library.js?v=marketing-series-20261129"
    path.write_text(doc.decode())

    gc = dist / "research/ground-control/index.html"
    gc_doc = soup(gc.read_text())
    roster = gc_doc.select_one(".gc-outlook ol")
    seen = {a["href"] for a in roster.select("a")}
    for p in (by_slug[s] for s in SERIES):
        if p["route"] not in seen:
            roster.append(soup(f'<li><b>{escape(p["meta"]["groundControlMarket"])}</b><a href="{p["route"]}">{escape(p["title"])}</a></li>').li)
    # Preserve the directory generator's markup outside the Outlook list.
    rendered = re.sub(r'(<section class="gc-section gc-outlook">.*?)(<ol[^>]*>.*?</ol>)',
                      lambda m: m[1] + str(roster), gc.read_text(), count=1, flags=re.S)
    gc.write_text(rendered)


def discovery(dist, pages):
    sm = dist / "sitemap.xml"
    xml = sm.read_text()
    new = "".join(f"  <url><loc>{p['url']}</loc></url>\n" for p in pages if f">{p['url']}<" not in xml)
    sm.write_text(xml.replace("</urlset>", new + "</urlset>"))
    llms = dist / "llms.txt"
    text = llms.read_text().replace("Ten market outlooks from Chris Wells.", "Sixteen market outlooks from Chris Wells.")
    for kind, next_section in (("research", "## News"), ("news", "## lowob SYSTEM offerings")):
        lines = [f"- [{p['title']}]({p['url']}): {p['description']}" for p in pages
                 if p["kind"] == kind and f"]({p['url']})" not in text]
        if lines:
            text = text.replace(next_section, "\n".join(lines) + "\n\n" + next_section, 1)
    llms.write_text(text)
    files = [*dist.glob("research/*/index.md"), *dist.glob("news/*/index.md")]
    def order(path):
        published = re.search(r"^Published: (\d{4}-\d{2}-\d{2})", path.read_text(), flags=re.M)
        return (published[1] if published else "9999-12-31", path.parent.name)
    full = dist / "llms-full.txt"
    title = full.read_text().split("\n\n", 2)[:2]
    full.write_text("\n\n".join(title) + "\n\n" +
                    "\n\n---\n\n".join(p.read_text().strip() for p in sorted(files, key=order, reverse=True)) + "\n")


def build(root):
    dist = SITE / "dist"
    pages = articles(root, dist)
    shutil.copytree(root / FOLDERS["Research"] / "figures", dist / "assets/research/batch-3", dirs_exist_ok=True)
    shutil.copytree(root / OUTLOOK / "assets", dist / "assets/research/2027", dirs_exist_ok=True)
    catalog = merge_news(root, dist, pages)
    hub = dist / "research/index.html"
    library = soup(hub.read_text())
    titles = {a["href"]: a.h2.get_text(" ", strip=True) for a in library.select("#library-all a.research-card")}
    titles.update({p["route"]: p["title"] for p in pages})
    titles["/the-read/"] = "The Read"
    template = (SITE / ARTICLE_TEMPLATE).read_text()
    for p in pages:
        path = render_article(SITE, dist, p, template, titles, {}, {"tools": []}, {})
        fix_updated_links(dist, path, p["route"])
        path.with_name("index.md").write_text(normalize_mirror(dist, p, mirror(p)))
    tags = update_research(dist, pages, SITE / "research-release-source/topic-tags.json")
    outlook(dist, pages, tags)
    text = hub.read_text().replace("Ten market outlooks by Chris Wells", "Sixteen market outlooks by Chris Wells")
    featured = len(library.select("#library-featured a.research-card"))
    hub.write_text(re.sub(r"Showing 20 of \d+ featured articles", f"Showing 20 of {featured} featured articles", text))
    subprocess.run([sys.executable, "tools/news.py", "--dist", str(dist), "--data", NEWS_SRC], cwd=SITE, check=True)
    news_cards(dist, catalog)
    portal_navigation(dist, date.fromisoformat(catalog["updated"]))
    homepage = dist / "index.html"
    count = len(soup(hub.read_text()).select("#library-all a.research-card"))
    homepage.write_text(re.sub(r"Browse all \d+ lowob research articles", f"Browse all {count} lowob research articles", homepage.read_text()))
    discovery(dist, pages)
    update_navigation(dist)
    write_redirects(dist)
    print(f"{len(pages)} Batch 3 articles, {count} total research cards, {len(catalog['items'])} News Desk stories")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("handoff", type=Path)
    build(parser.parse_args().handoff.resolve())
