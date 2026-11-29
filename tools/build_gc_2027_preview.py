"""Integrate the Ground Control v3 handoff in the existing review shell."""
import argparse
from datetime import date
from html import escape
import json
from pathlib import Path
import re

from build_handoff_preview import write_redirects
from ground_control import portal_navigation
from handoff_articles import ORIGIN, dump, slugify, soup

DIST = Path(__file__).resolve().parents[1] / "dist"
ROUTE = "/research/ground-control/2027/"
VERSION = "v3-20261129"
CALENDAR = "/assets/ics/ground-control-2027.ics"


def preview_form(section):
    form = section.form
    form.attrs.pop("action", None)
    form["method"] = "dialog"
    form["data-staging-preview"] = ""
    status = form.select_one("[role=status]")
    status.string = "Internal preview. Signup is simulated."
    for link in section.select('a[href="/privacy"]'):
        link["href"] = "/privacy/"


def load_data(folder):
    data = json.loads((folder / "01-homepage-module/gc-2027.json").read_text())
    # Use the revised Batch 3 title specified in the v3 handoff.
    ecommerce = next(p for p in data["pieces"] if p["key"] == "ecommerce")
    ecommerce["title"] = soup((DIST / ecommerce["url"].strip("/") / "index.html").read_text()).h1.get_text(" ", strip=True)
    rows = json.loads((DIST / "research/ground-control/data/deadlines.json").read_text())["items"]
    for gate in data["closing"]:
        name = slugify(gate["name"]).removesuffix("-2027")
        if "#" not in gate["url"]:
            matches = [r for r in rows if r["date"] == gate["date"] and name in slugify(r["name"])]
            if len(matches) == 1:
                gate["url"] = data["allDatesUrl"] + "#" + matches[0]["id"]
        gate["calendar"] = f'/assets/ics/{gate["date"]}-{slugify(gate["name"])}.ics'
        if not (DIST / gate["calendar"].lstrip("/")).is_file():
            raise ValueError(f'Missing calendar for {gate["name"]}')
    for item in data["pieces"]:
        if not (DIST / item["url"].strip("/") / "index.html").is_file():
            raise ValueError(f'Missing Outlook page {item["url"]}')
    return data


def fallback_dates(data, limit):
    return [x for x in sorted(data["closing"], key=lambda g: g["date"]) if x["date"] >= data["lastVerified"]][:limit]


def homepage(folder, data):
    s = soup((folder / "01-homepage-module/section.html").read_text()).section
    for el in s.select(".scroll-reveal"):
        el["class"].remove("scroll-reveal")
        el.attrs.pop("style", None)
    s.select_one(".gc27-panel")["id"] = "ground-control-forecast"
    s.select_one(".gc-beta-field")["id"] = "ground-control-signup"
    preview_form(s)
    lead = s.select_one(".gc-entry-lead")
    lead.replace_with(soup(str(lead).replace("All 16 pieces", f'All <span data-gc27="lead-count">{len(data["pieces"])}</span> pieces')))
    calls = s.select_one('[data-gc27="calls"]')
    calls.clear()
    featured = sorted(data["pieces"], key=lambda p: not p.get("featured", False))
    for item in featured[:data["showCalls"]]:
        calls.append(soup(f'<li><a href="{item["url"]}"><span class="gc27-tag">{escape(item["market"])}</span>'
                          f'<b>{escape(item["title"])}</b><span class="gc27-read">Read →</span></a></li>').li)
    closing = s.select_one('[data-gc27="closing"]')
    closing.clear()
    for gate in fallback_dates(data, data["showGates"]):
        day = date.fromisoformat(gate["date"])
        closing.append(soup(f'<li data-date="{day}"><a class="gc27-gate-link" href="{gate["url"]}">'
                            f'<time datetime="{day}">{day:%d %b}</time><span class="gc27-gate"><b>{escape(gate["name"])}</b> '
                            f'{escape(gate["gate"])}</span><span class="gc27-days"></span></a></li>').li)
    hp = DIST / "index.html"
    source, n = re.subn(r'<section\b(?=[^>]*id="ground-control-beta")[^>]*>.*?</section>', lambda _: str(s),
                        hp.read_text(), count=1, flags=re.S)
    if n != 1:
        raise ValueError("Homepage Ground Control section missing")
    for js, version in (("gc-2027.js", VERSION + "-anchors"), ("ground-control-entry.js", VERSION)):
        source = re.sub(r"/assets/" + re.escape(js) + r'(?:\?v=[^"\s]+)?', "/assets/" + js + "?v=" + version, source)
    if "/assets/gc-2027-v3.css" not in source:
        source = re.sub(r'<link\b[^>]*href="/assets/gc-2027\.css[^"]*"[^>]*>', lambda m:
                        m[0] + f'<link rel="stylesheet" href="/assets/gc-2027-v3.css?v={VERSION}">', source, count=1)
    hp.write_text(source)


def package_page(folder, data):
    reference = soup((folder / "02-landing-page/index.html").read_text())
    shell = soup((DIST / "research/ground-control/index.html").read_text())
    head = shell.head
    shell.title.string = reference.title.string
    desc = reference.select_one('meta[name=description]')["content"]
    for meta in head.select('meta[name="description"], meta[name="twitter:description"], meta[property="og:description"]'):
        meta["content"] = desc
    for meta in head.select('meta[name="twitter:title"], meta[property="og:title"]'):
        meta["content"] = reference.title.string
    shell.select_one('link[rel="canonical"]')["href"] = ORIGIN + ROUTE
    shell.select_one('meta[property="og:url"]')["content"] = ORIGIN + ROUTE
    shell.select_one('meta[name="robots"]')["content"] = "noindex, nofollow, noarchive"
    for tag in head.select('script[type="application/ld+json"], link[rel="alternate"], link[href*="ground-control.css"], link[href*="news.css"]'):
        tag.decompose()
    head.append(shell.new_tag("meta", attrs={"http-equiv": "Content-Security-Policy", "content": "form-action 'none'; connect-src 'self'"}))
    head.append(shell.new_tag("link", rel="stylesheet", href="/assets/read-cta-parity-20261123.css"))
    head.append(shell.new_tag("link", rel="stylesheet", href=f"/assets/gc-2027-package.css?v={VERSION}"))
    schema = shell.new_tag("script", type="application/ld+json")
    schema.string = json.dumps({"@context": "https://schema.org", "@type": "CollectionPage", "name": reference.title.string,
                                "description": desc, "url": ORIGIN + ROUTE, "mainEntity": {"@type": "ItemList",
                                "numberOfItems": len(data["pieces"]), "itemListElement": [{"@type": "ListItem", "position": i,
                                "name": p["title"], "url": ORIGIN + p["url"]} for i,p in enumerate(data["pieces"],1)]}}, ensure_ascii=False)
    head.append(schema)
    section = reference.main
    section.name, section["id"] = "section", "gc-package"
    preview_form(section)
    section.select_one("#pick-note")["aria-live"] = "polite"
    section.select_one(".btn-ghost")["href"] = "/research/2027-outlook/"
    list_el = section.select_one("#outlook")
    for key, label in data["series"].items():
        pieces = [p for p in data["pieces"] if p["series"] == key]
        list_el.append(soup(f'<li class="row series"><span>{escape(label)}</span><em>{len(pieces)} pieces</em></li>').li)
        for p in pieces:
            list_el.append(soup(f'<li class="row" data-m="{p["key"]}"><span class="mkt">{escape(p["market"])}</span>'
                                f'<span class="title">{escape(p["title"])}</span><a class="read" href="{p["url"]}" '
                                f'aria-label="Read {escape(p["title"], quote=True)}">Read →</a><span class="locked c-deck">Deck</span>'
                                f'<span class="locked c-pkg">{p["sources"]} sources · {p["charts"]} ch.</span></li>').li)
    for gate in fallback_dates(data, 4):
        day = date.fromisoformat(gate["date"])
        section.select_one("#gates").append(soup(f'<li><time datetime="{day}">{day:%d %b}</time><a class="g" href="{gate["url"]}">'
            f'<b>{escape(gate["name"])}</b><span>{escape(gate["gate"])}</span></a><span class="days"></span>'
            f'<a class="cal" download href="{gate["calendar"]}" aria-label="Download calendar for {escape(gate["name"])}">+ Calendar</a></li>').li)
    section.select_one("#gates + .links").append(soup(f'<a download href="{CALENDAR}">Download all dates (.ics)</a>').a)
    inline = shell.new_tag("script", type="application/json", id="gc-data")
    inline.string = json.dumps(data, ensure_ascii=False).replace("<", "\\u003c")
    section.append(inline)
    workspace = shell.select_one(".detail-workspace")
    footer = workspace.footer.extract()
    workspace.clear()
    workspace.extend([section, footer])
    for script in list(shell.select("script[src]")):
        if "/assets/clone.js" not in script["src"]:
            script.decompose()
    for js in ("ground-control-entry.js", "gc-2027-package.js"):
        shell.body.append(shell.new_tag("script", src=f"/assets/{js}?v={VERSION}", defer=""))
    path = DIST / ROUTE.strip("/") / "index.html"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(shell.decode())
    return desc


def build(folder):
    data = load_data(folder)
    dump(DIST / "assets/gc-2027.json", data)
    homepage(folder, data)
    desc = package_page(folder, data)
    portal_navigation(DIST, date.fromisoformat(data["lastVerified"]))
    url = ORIGIN + ROUTE
    sm = DIST / "sitemap.xml"
    if f"<loc>{url}</loc>" not in sm.read_text():
        sm.write_text(sm.read_text().replace("</urlset>", f"  <url><loc>{url}</loc></url>\n</urlset>"))
    llms = DIST / "llms.txt"
    if f"]({url})" not in llms.read_text():
        llms.write_text(llms.read_text().replace("## Research", f"- [The 2027 Outlook package]({url}): {desc}\n\n## Research", 1))
    write_redirects(DIST)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("handoff", type=Path)
    build(parser.parse_args().handoff)
