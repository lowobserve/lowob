"""Render the System overview and offering routes with the existing lowob shell."""
from argparse import ArgumentParser
from collections import defaultdict
from html import escape
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

from bs4 import BeautifulSoup

ORIGIN = "https://lowob.com"
CSS = "/assets/system-handoff.css?v=system-controls-20261129"
HEADER_CSS = "/assets/read-cta-parity-20261123.css"
ACTION_CSS = "/assets/lowob-actions.css?v=20261129"
JS = "/assets/system-handoff.js?v=system-controls-20261129"
READ = "/the-read/"
SYNAPSE = "/system/synapse/"
FUNCTIONS = {
    "Strategy": ("#a879ff", "Choose where to compete"),
    "Growth": ("#23d8ff", "Create demand"),
    "Distribution": ("#ff42d0", "Reach the right audience"),
    "Revenue": ("#ff6b35", "Turn interest into business"),
    "Synapse": ("#39ff14", "AI, tools, and workflows across all four"),
}
PANELS = ("When to use it", "How we work", "What you get", "How to assess progress")
SYSTEM_SUPPORT = "Bring us the decision you’re stuck on. We’ll look at the evidence, pinpoint what’s slowing you down, and recommend where to start."
TIMING_NOTE = "Timing starts after scope approval and once the required inputs and access are available. Client approvals, partner responses, buying cycles, and implementation dependencies can affect the calendar."
ENGAGEMENT = (
    ("The Read", "2–3 weeks", "Diagnose and prioritize. The written audit and priced 90-day plan name the bottleneck, priorities, and measures."),
    ("Agree the scope", "At or just after the readout", "Choose the outcome, owner, inputs, and dated first milestone."),
    ("Build or embed", "Timing depends on the scope", "Deliver and review the work. Use the final week to hand off the results, ownership, and next actions."),
)


def insert_html(attach, value):
    for child in list(BeautifulSoup(value, "html.parser").contents):
        attach(child)


def local(url):
    parsed = urlsplit(url)
    if parsed.netloc != "lowob.com" or parsed.scheme != "https":
        raise ValueError(f"Unexpected internal URL {url}")
    return parsed.path + (f"#{parsed.fragment}" if parsed.fragment else "")


def anchor(url, label, cls=None):
    attr = f' class="{cls}"' if cls else ""
    return f'<a{attr} href="{escape(url, quote=True)}">{escape(label)}</a>'


def action(url, label, *, secondary=False):
    variant = "secondary" if secondary else "primary"
    text = escape(label).replace("lowob", '<span class="action-brand">lowob</span>')
    return f'<a class="system-{variant} lowob-action lowob-action-{variant}" href="{escape(url, quote=True)}"><span>{text}</span></a>'


def research_links(items, owner, incoming):
    for title, url in items:
        if (owner[0], owner[1]) not in incoming[local(url)]:
            incoming[local(url)].append(owner)
    return "".join(f"<li>{anchor(local(url), title)}</li>" for title, url in items)


def related_research(items, owner, incoming):
    return ('<aside class="system-related-research"><h3>Related research</h3><ul>'
            f'{research_links(items, owner, incoming)}</ul></aside>')


def tiles(grid, offerings, *, verify_order=False):
    if verify_order and "system-linked-capabilities" not in grid.get("class", []):
        existing = [li.get_text(" ", strip=True) for li in grid.find_all("li", recursive=False)]
        assert existing == [name for name, _ in offerings], existing
    if "system-linked-capabilities" not in grid.get("class", []):
        grid["class"].append("system-linked-capabilities")
    grid.clear()
    for title, item in offerings:
        insert_html(grid.append, f'<li class="hover-invert"><a href="{item["route"]}"><strong>{escape(title)}</strong>'
                    f'<span>{escape(item["Descriptor"])}</span></a></li>')


def style(doc, *, shell=None, map_script=False):
    current = doc.head.select_one('link[href^="/assets/system-handoff.css"]')
    if current:
        current["href"] = CSS
    else:
        doc.head.append(doc.new_tag("link", rel="stylesheet", href=CSS))
    if shell is not None:
        for selector in (".topbar", "#site-index"):
            doc.select_one(selector).replace_with(BeautifulSoup(str(shell.select_one(selector)), "html.parser"))
        for href in (HEADER_CSS, ACTION_CSS):
            if not doc.head.select_one(f'link[href="{href}"]'):
                doc.head.append(doc.new_tag("link", rel="stylesheet", href=href))
    if map_script:
        existing = doc.body.select_one('script[src^="/assets/system-handoff.js"]')
        if existing:
            existing["src"] = JS
        else:
            doc.body.append(doc.new_tag("script", src=JS, defer=""))


def timeline(items, *, button, secondary=""):
    steps = "".join(f'<li><h3>{anchor(READ, title) if title == "The Read" else escape(title)}</h3>'
                    f'<span>{escape(timing)}</span><p>{escape(summary)}</p></li>'
                    for title, timing, summary in items)
    return (f'<ol class="system-timeline">{steps}</ol><div class="system-actions">'
            f'{action(READ, button)}{secondary}</div>')


def overview(dist, data, groups, incoming, shell):
    path = dist / "system/index.html"
    doc = BeautifulSoup(path.read_text(), "html.parser")
    if "system-handoff-overview" not in doc.body["class"]:
        doc.body["class"].append("system-handoff-overview")
    style(doc, shell=shell, map_script=True)
    doc.select_one(".preview-system-header > p").string = data["hero"]
    for tag in doc.head.select('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]'):
        tag["content"] = data["hero"]
    for el in doc.select("#system-map, #synapse, .preview-service-section .system-related-research"):
        el.decompose()
    nav = doc.select_one(".preview-service-nav")
    nav["aria-label"] = "lowob System sections"
    for name, (color, _) in FUNCTIONS.items():
        slug = name.lower()
        link = nav.select_one(f'a[href="#{slug}"], a[href="/system/#{slug}"]')
        if link is None:
            link = doc.new_tag("a")
            link.string = name
            nav.append(link)
        link["href"] = f"#{slug}"
        link["style"] = f"--signal:{color}"
    map_links = "".join(f'<a href="{SYNAPSE if name == "Synapse" else "#" + name.lower()}" '
                        f'style="--signal:{color}"><strong>{name}</strong><span>{label}</span></a>'
                        for name, (color, label) in FUNCTIONS.items())
    insert_html(nav.insert_after, '<section id="system-map" class="system-wrap system-map" aria-labelledby="system-map-title">'
                f'<h2 id="system-map-title">System map</h2><div class="system-map-links">{map_links}</div></section>')
    for name, offerings in groups.items():
        section = doc.select_one(f"#{name.lower()}")
        tiles(section.select_one(".capability-grid"), offerings, verify_order=True)
        insert_html(section.select_one(".capability-grid").insert_after,
                    related_research(data["pillar"][name], (f"{name} in lowob SYSTEM", f"/system/#{name.lower()}"), incoming))
    insert_html(doc.select_one("#revenue").insert_after,
                '<section class="system-wrap system-synapse" id="synapse" aria-labelledby="system-synapse-title">'
                '<div><h2 id="system-synapse-title">Synapse</h2>'
                f'<p>{escape(data["synapse"]["descriptor"])}</p></div>{action(SYNAPSE, "Explore Synapse ↗", secondary=True)}</section>')
    cta = doc.select_one(".system-read-cta")
    cta["class"] = ["system-read-cta", "system-engagement", "system-wrap"]
    cta.clear()
    insert_html(cta.append, f'<h2 id="system-read-title">What an engagement looks like</h2><p>{escape(SYSTEM_SUPPORT)}</p>'
                + timeline(ENGAGEMENT, button="Start with The Read"))
    path.write_text(doc.decode())


def detail_shell(template, route, title, description, function, body):
    doc = BeautifulSoup(template, "html.parser")
    doc.body["class"] = ["system-handoff-detail"]
    doc.select_one("main.detail-page")["style"] = f"--signal:{FUNCTIONS[function][0]}"
    style(doc)
    page_title = f"{title} | lowob SYSTEM"
    doc.title.string = page_title
    for tag in doc.head.select('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]'):
        tag["content"] = description
    for tag in doc.head.select('meta[property="og:title"], meta[name="twitter:title"]'):
        tag["content"] = page_title
    for tag in doc.head.select('link[rel="canonical"], meta[property="og:url"]'):
        tag["href" if tag.name == "link" else "content"] = ORIGIN + route
    for tag in doc.head.select('script[type="application/ld+json"], link[rel="alternate"]'):
        tag.decompose()
    trail = [("lowob SYSTEM", "/system/")]
    if function != "Synapse":
        trail.append((function, f"/system/#{function.lower()}"))
    breadcrumb = "".join(f'<li>{anchor(url, label)}</li>' for label, url in trail)
    data = [
        {"@context": "https://schema.org", "@type": "Service", "name": title, "description": description,
         "url": ORIGIN + route, "serviceType": "Commercial operations" if function == "Synapse" else function,
         "provider": {"@type": "Organization", "name": "lowob", "url": ORIGIN}},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": i, "name": name, "item": ORIGIN + path}
            for i, (name, path) in enumerate([*trail, (title, route)], 1)]},
    ]
    for value in data:
        schema = doc.new_tag("script", type="application/ld+json")
        schema.string = json.dumps(value, ensure_ascii=False)
        doc.head.append(schema)
    hero = (f'<nav class="system-wrap system-breadcrumb" aria-label="Breadcrumb"><ol>{breadcrumb}'
            f'<li aria-current="page">{escape(title)}</li></ol></nav>'
            f'<section class="detail-hero service-detail-hero system-offering-hero"><h1>{escape(title)}</h1>'
            f'<p>{escape(description)}</p></section>')
    workspace = doc.select_one(".detail-workspace")
    for node in workspace.select(":scope > section, :scope > .service-next"):
        node.decompose()
    insert_html(workspace.select_one(".detail-system").insert_before, hero + body)
    return doc


def panel(title, copy, extra=""):
    paragraphs = "".join(f"<p>{escape(text)}</p>" for text in copy.split("\n") if text.strip())
    return f'<section class="system-panel"><h2>{escape(title)}</h2>{paragraphs}{extra}</section>'


def service_page(template, title, item, related, incoming):
    route = item["route"]
    function = route.split("/")[2].title()
    range_text, milestone_text = item["Illustrative timeline after The Read"].split(". ", 1)
    milestones = milestone_text.removesuffix(".").split(" → ")
    ordered = "".join(f"<li>{escape(step)}</li>" for step in milestones)
    progress = "".join(panel(label, item[label]) for label in PANELS)
    example = (f'<section class="system-wrap system-example"><h2>Illustrative example</h2>'
               f'<p>{escape(item["Illustrative example"])}</p>{related_research(item["research"], (title, route), incoming)}</section>')
    engagement = ('<section class="system-wrap system-engagement"><h2>What an engagement can look like</h2>'
                  '<ol class="system-timeline system-timeline-service"><li><h3><a href="/the-read/">The Read</a></h3>'
                  '<span>2–3 weeks</span><p>Identify the commercial bottleneck and agree what to scope.</p></li>'
                  f'<li><h3>Illustrative timeline after The Read</h3><span>{escape(range_text)}</span><ol>{ordered}</ol></li></ol>'
                  f'<p class="system-timing-note">{TIMING_NOTE}</p><div class="system-actions">'
                  f'{action(READ, "Start with The Read")}'
                  f'{action(SYNAPSE, "Explore Synapse ↗", secondary=True)}</div></section>')
    pairs = list(related)
    index = next(i for i, (candidate, _) in enumerate(pairs) if candidate == title)
    shortlist = (pairs[index + 1:] + pairs[:index])[:3]
    related_markup = '<section class="system-wrap system-related-offerings"><h2>Related offerings</h2><ul class="capability-grid"></ul></section>'
    doc = detail_shell(template, route, title, item["Descriptor"], function,
                       f'<section class="system-wrap system-panels" aria-label="Service details">{progress}</section>'
                       + example + engagement + related_markup)
    tiles(doc.select_one(".system-related-offerings .capability-grid"), shortlist)
    return doc


def synapse_page(template, data, incoming):
    source = data["synapse"]
    owner = ("Synapse", SYNAPSE)
    panels = []
    for title, copy, research in data["syn_panels"]:
        extra = ""
        if title == "What we look at":
            copy, suffix = copy.split("\n", 1)
            label, url = research[0]
            prefix = suffix.strip().split("[", 1)[0].strip()
            research_links(research, owner, incoming)
            extra = f'<p class="system-panel-note">{escape(prefix)} {anchor(local(url), label)}</p>'
        if title == "What we build first":
            extra = ('<p class="system-panel-note">Read how to start with a pipeline clerk and design the approval step.</p>'
                     f'<ul class="system-panel-links">{research_links(research, owner, incoming)}</ul>')
        panels.append(panel(title, copy, extra))
    headers = ("Engagement stage", "What lowob does", "What the client receives")
    thead = "".join(f'<th scope="col">{escape(label)}</th>' for label in headers)
    rows = "".join(f'<tr><th scope="row">{escape(stage)}</th><td>{escape(work)}</td><td>{escape(result)}</td></tr>'
                   for stage, work, result in source["audit"])
    audit = ('<section class="system-wrap system-audit"><h2 id="synapse-audit">Engagement stages</h2>'
             '<div class="system-table-region" role="region" aria-labelledby="synapse-audit" tabindex="0">'
             f'<table><thead><tr>{thead}</tr></thead><tbody>{rows}</tbody></table></div></section>')
    workflow = "".join(panel(label, text) for label, text in source["workflow"].items())
    operating_title, operating_url = source["operating_model"]
    research_links([source["operating_model"]], owner, incoming)
    examples = "".join(panel(title, copy, f'<ul class="system-panel-links">{research_links(items, owner, incoming)}</ul>')
                       for title, copy, items in data["syn_examples"])
    timing = (
        ("The Read", "2–3 weeks", "Identify which tooling or workflow question deserves a deeper audit."),
        ("Audit and recommendations", "Illustrative timeline · 2–3 weeks", "Inventory the tools and map the handoff once the scope is approved."),
        ("Optional pilot", "Illustrative timeline · 2–4 more weeks", "Agree permissions and human approvals, run the workflow with its owner, and review cost, adoption, output quality, and time spent before deciding whether to extend it."),
    )
    return detail_shell(template, SYNAPSE, "Synapse", source["introduction"], "Synapse",
                        '<section class="system-wrap system-panels">' + "".join(panels) + '</section>' + audit
                        + '<section class="system-wrap system-workflow"><h2>Illustrative workflow</h2>'
                        + f'<div class="system-panels">{workflow}</div></section>'
                        + '<section class="system-wrap system-examples"><h2>How it connects the four functions</h2>'
                        + f'<div class="system-panels">{examples}</div><p>{anchor(local(operating_url), operating_title)}</p></section>'
                        + '<section class="system-wrap system-engagement"><h2>What an engagement can look like</h2>'
                        + timeline(timing, button="Start with The Read", secondary=action("/system/#synapse", "Back to lowob SYSTEM ↗", secondary=True)) + '</section>')


def link_from_research(dist, incoming):
    for route, links in incoming.items():
        file = dist / route.strip("/") / "index.html"
        text = file.read_text()
        if "research-system-links" in text:
            text = re.sub(r'<section class="(?:toc-featured-links )?research-system-links">.*?</section>', "", text, count=1, flags=re.S)
        block = ('<section class="toc-featured-links research-system-links"><h3>Related services</h3><ul>'
                 + "".join(f'<li>{anchor(url, name)}</li>' for name, url in links) + '</ul></section>')
        # Keep the article and its contents list in their original order.
        sidebar = re.search(r'<div\b[^>]*\bclass="toc-scroll-region"[^>]*>.*?(?=</div>\s*</aside>)', text, re.S)
        if not sidebar:
            raise ValueError(f"Research sidebar markup not found on {route}")
        file.write_text(text[:sidebar.end()] + block + text[sidebar.end():])


def discovery(dist, data):
    sitemap = dist / "sitemap.xml"
    current = sitemap.read_text()
    links = [(name, item["route"], item["Descriptor"]) for name, item in data["services"].items()]
    links.append(("Synapse", SYNAPSE, data["synapse"]["descriptor"]))
    new_entries = "".join(f"  <url><loc>{ORIGIN}{route}</loc></url>\n" for _, route, _ in links if f">{ORIGIN}{route}<" not in current)
    sitemap.write_text(current.replace("</urlset>", new_entries + "</urlset>"))
    llms = dist / "llms.txt"
    before = llms.read_text().split("\n## lowob SYSTEM offerings\n", 1)[0]
    body = "\n".join(f"- [{title}]({ORIGIN}{route}): {description}" for title, route, description in links)
    llms.write_text(f"{before.rstrip()}\n\n## lowob SYSTEM offerings\n\n{body}\n")


def build(dist, data):
    groups = defaultdict(list)
    for title, item in data["services"].items():
        groups[item["route"].split("/")[2].title()].append((title, item))
    assert len(data["services"]) == 39 and list(groups) == list(FUNCTIONS)[:-1]
    shell = BeautifulSoup((dist / "index.html").read_text(), "html.parser")
    template = BeautifulSoup((dist / "strategy/index.html").read_text(), "html.parser")
    style(template, shell=shell)
    template = str(template)
    incoming = defaultdict(list)
    overview(dist, data, groups, incoming, shell)
    for function, pairs in groups.items():
        legacy = dist / function.lower() / "index.html"
        doc = BeautifulSoup(legacy.read_text(), "html.parser")
        style(doc)
        tiles(doc.select_one(".capability-grid"), pairs, verify_order=True)
        legacy.write_text(doc.decode())
        for title, item in pairs:
            path = dist / item["route"].strip("/") / "index.html"
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(service_page(template, title, item, pairs, incoming).decode())
    synapse = dist / SYNAPSE.strip("/") / "index.html"
    synapse.parent.mkdir(parents=True, exist_ok=True)
    synapse.write_text(synapse_page(template, data, incoming).decode())
    link_from_research(dist, incoming)
    discovery(dist, data)


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    root = Path(__file__).resolve().parents[1]
    parser.add_argument("--dist", type=Path, default=root / "dist")
    parser.add_argument("--source", type=Path, default=root / "system-source/offerings.json")
    args = parser.parse_args()
    build(args.dist, json.loads(args.source.read_text()))
