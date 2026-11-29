"""Keep the production shell and add the review routes and homepage module."""
from collections import defaultdict
from datetime import date
from html import escape
import json
from urllib.parse import urlsplit
import re

from handoff_articles import ORIGIN, brand, soup


OUTLOOK_ROUTE = "/research/2027-outlook/"
FUNCTION_COLORS = {"Strategy": "#a879ff", "Growth": "#39ff14", "Distribution": "#48a8ff", "Revenue": "#ff6b35"}


def card_markup(page, rank, prefix=""):
    route = page["route"]
    label = escape(page["function"] or "Research")
    kind = escape(brand(page["meta"].get("type", "2027 Outlook").split(" (")[0]).capitalize())
    title = escape(page["title"])
    description = escape(page["description"])
    styles = FUNCTION_COLORS.get(page["function"], "#39ff14")
    market = page["meta"].get("groundControlMarket")
    tags = "|".join(str(v) for v in [page["function"], market, "topic:" + page["meta"]["hub"] if page["meta"].get("hub") else ""] if v)
    mark = f'<span>{escape(market)}</span>' if market else ""
    return (f'<a class="research-card{prefix}" href="{route}" data-library-card data-rank="{rank}" data-tags="{escape(tags, quote=True)}" '
            f'style="--article-signal:{styles}"><div class="research-card-meta"><span>{label}</span> <span>{kind}</span>{mark}</div>'
            f'<h3>{title}</h3><p>{description}</p><span class="research-card-arrow" aria-hidden="true">↗</span></a>')


def build_outlook(dist, site_pages):
    outlook = [p for p in site_pages if p["group"] == "Outlook 2027"]
    hub = dist / "research/index.html"
    source = hub.read_text()
    page = soup(source)
    detail = page.select_one(".detail-workspace")
    beg = source.index('<div class="detail-workspace">')
    end = source.index("<footer", beg)
    doc = soup(source[:beg] + '<div class="detail-workspace">' + source[end:])
    doc.title.string = "2027 Outlook | lowob"
    description = "Ten 2027 outlooks by Chris Wells covering AI, web3, fintech, infrastructure, fundraising and commercial markets."
    for t in doc.head.select('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]'):
        t["content"] = description
    for t in doc.head.select('meta[property="og:title"], meta[name="twitter:title"]'):
        t["content"] = "2027 Outlook | lowob"
    for t in doc.head.select('link[rel="canonical"], meta[property="og:url"]'):
        t["href" if t.name == "link" else "content"] = ORIGIN + OUTLOOK_ROUTE
    for t in doc.find_all("script", type="application/ld+json"):
        t.decompose()
    for t in doc.head.select('link[rel="alternate"]'):
        t.decompose()
    for t in doc.find_all("script", src=True):
        if "research-interactions.js" in t["src"]:
            t.decompose()
    jsonld = doc.new_tag("script", type="application/ld+json")
    jsonld.string = json.dumps({"@context": "https://schema.org", "@type": "CollectionPage",
                               "url": ORIGIN + OUTLOOK_ROUTE, "name": "2027 Outlook", "description": description,
                               "mainEntity": {"@type": "ItemList", "itemListElement": [
                                   {"@type": "ListItem", "position": i, "url": p["url"], "name": p["title"]}
                                   for i, p in enumerate(outlook, 1)]}}, ensure_ascii=False)
    doc.head.append(jsonld)
    groups = defaultdict(list)
    for article in outlook:
        groups[article["function"]].append(article)
    rows = "".join(
        f'<section class="handoff-outlook-group" aria-labelledby="outlook-{name.lower()}"><h2 id="outlook-{name.lower()}">{name}</h2>'
        f'<div class="research-grid">{"".join(card_markup(p, i) for i, p in enumerate(groups[name], 1))}</div></section>'
        for name in FUNCTION_COLORS if groups[name])
    portal = str(detail.select_one(".rx-nav") or "")
    body = (portal + '<section class="detail-hero research-hero"><span><strong>lowob</strong> RESEARCH</span>'
            '<h1>2027 Outlook</h1><p>Ten market outlooks by Chris Wells. Each gives a forecast for 2027 and the evidence that would change it.</p>'
            '<p class="handoff-review-tag">Private preview · Publication pending</p></section>'
            '<section class="research-library handoff-outlook"><a href="/#ground-control-beta">Ground Control forecast ↗</a>'
            + rows + '</section>')
    doc.head.append(doc.new_tag("link", rel="stylesheet", href="/assets/handoff-review.css"))
    doc.select_one(".detail-workspace").insert(0, *list(soup(body).contents))
    target = dist / OUTLOOK_ROUTE.strip("/")
    target.mkdir(parents=True, exist_ok=True)
    (target / "index.html").write_text(doc.decode())
    # Link the collection next to the Ground Control entry on the existing library.
    link = ('<a class="gc-hub-card handoff-outlook-link" href="/research/2027-outlook/"><span><strong>lowob</strong> RESEARCH</span>'
            '<strong>2027 Outlook</strong><em>Ten market outlooks by Chris Wells</em></a>')
    head = re.sub(r'(<a class="gc-hub-card"[^>]*>.*?</a>)', lambda m: m[1] + link, source, count=1)
    hub.write_text(head)


def update_hub(dist, articles):
    path = dist / "research/index.html"
    text = path.read_text()
    doc = soup(text)
    all_grid = doc.select_one("#library-all")
    if not all_grid:
        raise ValueError("Research library grid missing")
    by_route = {p["route"]: p for p in articles if p["kind"] == "research"}
    existing = {a["href"] for a in all_grid.select("a.research-card[href]")}
    def update_existing(match):
        markup, href = match.group(0), match[1]
        if page := by_route.get(href):
            markup = re.sub(r'(<h[23][^>]*>).*?(</h[23]>)', lambda m: m[1] + escape(page["title"]) + m[2], markup, count=1, flags=re.S)
            markup = re.sub(r'(<p[^>]*>).*?(</p>)', lambda m: m[1] + escape(page["description"]) + m[2], markup, count=1, flags=re.S)
        return markup
    text = re.sub(r'<a class="research-card" href="([^"]+)"[^>]*>[\s\S]*?</a>', update_existing, text)
    max_rank = max(int(tag["data-rank"]) for tag in all_grid.select("[data-rank]"))
    new_markup = "".join(card_markup(p, i) for i, p in enumerate(
        (p for p in by_route.values() if p["route"] not in existing), max_rank + 1))
    text = re.sub(r'<div[^>]+\bid="library-all"[^>]*>', lambda m: m[0] + new_markup, text, count=1)
    text = text.replace('<div class="research-library-heading">', '<div class="research-library-heading" id="all">', 1)
    path.write_text(text)


def render_module(data):
    chips = ''.join(f'<button type="button" class="gc27-chip" aria-pressed="false" data-market="{m["id"]}">{escape(m["label"])}</button>'
                    for m in data["markets"])
    forecasts = ''.join(
        f'<li class="gc27-call" data-call="{m["id"]}"><div><a href="{m["url"]}">{escape(m["label"])}</a>'
        '<span data-call-status>Locked</span></div><span class="gc27-redacted" aria-hidden="true"></span>'
        '<p>+ What would prove it wrong</p></li>' for m in data["markets"])
    gates = ''.join(
        f'<li data-date="{g["date"]}"><a class="gc27-gate-link" href="{g["url"]}"><time datetime="{g["date"]}">{date.fromisoformat(g["date"]):%d %b}</time>'
        f'<span class="gc27-gate"><b>{escape(g["name"])}</b><span>{escape(g["gate"])}</span></span><span class="gc27-days"></span></a>'
        f'<a class="gc27-calendar" href="{g["calendar"]}" download aria-label="Add {escape(g["name"], quote=True)} to Calendar">+ Calendar</a></li>'
        for g in data["deadlines"])
    findings = ''.join(f'<li><a href="{f["url"]}"><span class="gc27-tag">{f["tag"]}</span><b>{escape(f["title"])}</b>'
                       f'{("<span>" + escape(f["body"]) + "</span>") if f.get("body") else ""}</a></li>' for f in data["findings"])
    return f'''<section class="gc-entry gc27" id="ground-control-beta" aria-labelledby="gc27-title">
  <div class="gc-entry-copy">
    <a class="gc-entry-brand gc-home-brand-link scroll-reveal" href="{data["allDatesUrl"]}" aria-label="Explore Ground Control">
      <strong>groundcontrol</strong><em class="gc-beta-badge">BETA</em><span>by <b>lowob</b></span>
    </a>
    <p class="gc27-eyebrow" data-gc27="issue">Issue 01 · The 2027 forecast · Send date pending</p>
    <h2 class="scroll-reveal" id="gc27-title">Know what’s coming in 2027, <span>for your market.</span></h2>
    <p class="gc-entry-lead scroll-reveal">One call per market on where 2027 is heading, the deadlines worth planning around, and what would prove us wrong. One email a month, checked by hand.</p>
    <form class="gc-beta-form scroll-reveal" id="gc-beta-form" action="https://formspree.io/f/myeyngpb" method="POST" data-staging-preview>
      <input type="hidden" name="form_type" value="Ground Control 2027">
      <input type="hidden" name="_subject" value="New Ground Control 2027 signup">
      <input type="hidden" name="markets_selected" id="gc-markets">
      <fieldset class="gc27-picker"><legend>Pick your markets</legend><div class="gc27-chips" data-gc27="chips">{chips}</div></fieldset>
      <div class="gc-beta-field">
        <label for="gc-beta-email">Where should we send it?</label>
        <input id="gc-beta-email" name="email" type="email" autocomplete="email" placeholder="you@company.com" required>
        <button type="submit" data-gc27="cta">Send me the 2027 forecast →</button>
      </div>
      <ul class="gc27-benefits"><li>Right away: every date below as a calendar file.</li><li>Issue 01: the full forecast for the markets you picked.</li><li>No paid placement. Unsubscribe in one click.</li></ul>
      <p class="gc-beta-privacy">Written by Chris Wells. Your email is handled under our <a href="/privacy/">Privacy policy</a>.</p>
      <p class="gc-beta-privacy">Internal preview. Email signup is simulated here.</p>
      <p class="gc-beta-status" id="gc-beta-status" role="status"></p>
    </form>
  </div>
  <aside class="gc27-board" aria-label="Ground Control watchlist and 2027 forecast">
    <div class="gc27-bar"><span>Closing next</span><span class="gc27-verified" data-gc27="verified">Checked by hand · Nov 28, 2026</span></div>
    <div class="gc27-panel">
      <ol class="gc27-gates" data-gc27="closing">{gates}</ol>
      <div class="gc27-board-links">
        <a class="gc27-more" data-gc27="all-dates" href="{data["allDatesUrl"]}" hidden>See every 2027 date →</a>
        <a class="gc27-more" href="{data["calendarUrl"]}" download>Download calendar ↓</a>
      </div>
    </div>
    <div class="gc27-panel gc27-forecast">
      <div class="gc27-panel-head"><span class="gc27-label">The 2027 forecast · 8 calls</span><span data-gc27="count" role="status">Pick a market to choose your calls</span></div>
      <ul class="gc27-calls" data-gc27="calls">{forecasts}</ul>
      <div class="gc27-board-links">
        <a href="#gc-beta-email" class="gc27-action" data-gc27="second-cta">Get the forecast →</a>
        <a class="gc27-more" href="{data["collectionUrl"]}">Explore the 2027 Outlook →</a>
      </div>
    </div>
    <div class="gc27-panel">
      <p class="gc27-label">What we’re seeing</p>
      <ul class="gc27-findings" data-gc27="findings">{findings}</ul>
    </div>
  </aside>
</section>'''


def apply_homepage(dist, data):
    path = dist / "index.html"
    text = path.read_text()
    section, count = re.subn(
        r'<section class="gc-entry gc27" id="ground-control-beta"[\s\S]*?</section>(?=\s*<script[^>]*gc-2027)',
        lambda m: render_module(data), text, count=1)
    if not count:
        raise ValueError("Home Ground Control board not found")
    section = section.replace("gc-2027.js?v=forecast-right-20261119", "gc-2027.js?v=handoff-20261128")
    section = section.replace("gc-2027.css?v=forecast-right-20261119", "gc-2027.css?v=handoff-20261128")
    section = section.replace("Live view of upcoming deadlines and recent research.", "Upcoming deadlines, checked by hand.")
    section = section.replace(">Browse research<", ">Research<").replace(">Index<", ">Menu<")
    section = re.sub(r'(<a[^>]+class="radar-secondary-action"[^>]*>).*?(</a>)',
                     r'\g<1>See how we work\g<2>', section, count=1, flags=re.S)
    section = section.replace("positioning, growth, distribution, partnerships and revenue", "strategy, growth, distribution and revenue")
    section = section.replace("strategy, growth, distribution, partnerships and revenue", "strategy, growth, distribution and revenue")
    section = section.replace("in AI, Web3, fintech, media and technology", "in AI, web3, fintech, media and technology")
    section = section.replace('<a href="/system/">Services</a>', '<a href="/system/">lowob SYSTEM</a><a href="/the-read/">The Read</a>')
    # The legacy cached data remains for the radar; its own script and markup are untouched.
    path.write_text(section)


def add_ground_collection(dist, pages):
    path = dist / "research/ground-control/index.html"
    calls = [p for p in pages if p["group"] == "Outlook 2027"]
    markup = ('<section class="gc-section gc-outlook"><h2 class="gc-h2">2027 Outlook</h2>'
              '<p class="gc-sub">Read the research behind the forecast.</p><ol class="gc-mini">' +
              "".join(f'<li><b>{escape(p["meta"]["groundControlMarket"])}</b><a href="{p["route"]}">{escape(p["title"])}</a></li>'
                      for p in calls) + '</ol><a class="gc-more" href="/research/2027-outlook/">All 2027 Outlook research</a></section>')
    text = path.read_text()
    anchor = '<section class="gc-section gc-join">'
    path.write_text(text.replace(anchor, markup + anchor, 1))
