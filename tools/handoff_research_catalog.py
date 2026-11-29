"""Index the November handoff using the established Research library cards and controls."""
from datetime import date
from html import escape
import json
import re

from handoff_articles import ORIGIN, brand, soup

COLORS = {"Strategy": "#a879ff", "Growth": "#23d8ff", "Distribution": "#ff42d0", "Revenue": "#ff6b35"}
HUB_TOPICS = {
    "Marketing strategy and measurement": ("Marketing, content and brand",),
    "AI pricing and packaging": ("AI pricing and economics",),
    "Sales, RevOps and customer success": ("Sales and revenue operations",),
    "AI governance and regulation": ("AI governance and regulation",),
    "LLMOps and observability": ("LLM observability and evaluation",),
    "Media and distribution": ("Media buying and ad tech",),
    "Enterprise brain and context layer": ("Enterprise brain and decision records",),
    "AI agents in GTM": ("AI agents",),
    "Web3 and digital asset GTM": ("Crypto and fintech",),
    "Fundraising and capital": ("Fundraising and investors",),
}
OUTLOOK_TAGS = {
    "advertising-2027-ai-answers": ("Media", "AI", "topic:Media buying and ad tech"),
    "ai-budgets-2027": ("AI", "topic:AI pricing and economics"),
    "ai-compute-power-memory-2027": ("AI", "Emerging technology", "topic:AI models and infrastructure"),
    "ai-search-citations-2027": ("AI", "Media", "topic:Marketing, content and brand"),
    "b2b-buying-2027": ("Emerging technology", "topic:Sales and revenue operations", "topic:Go-to-market and positioning"),
    "community-owned-audience-2027": ("Media", "Emerging technology", "topic:Community and creators"),
    "crypto-market-structure-2027": ("Crypto", "Fintech", "topic:Crypto and fintech"),
    "enterprise-context-layer-2027": ("AI", "Emerging technology", "topic:Enterprise brain and decision records"),
    "fundraising-2027-vc-family-offices": ("Emerging technology", "Fintech", "topic:Fundraising and investors"),
    "stablecoins-2027-genius-act": ("Crypto", "Fintech", "topic:Crypto and fintech", "topic:AI governance and regulation"),
}
MARKETS = ("AI", "Crypto", "Fintech", "Media", "Emerging technology")
OUTLOOK_ROUTE = "/research/2027-outlook/"
FILTER_JS = "/assets/research-library.js?v=20261129"
ARROW = ('<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"'
         ' stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"></path>'
         '<path d="M7 17 17 7"></path></svg>')


def tags_for(page, previous=()):
    if page.get("batch3"):
        meta = page["meta"]
        subjects = [meta.get("hub"), *meta.get("tags", [])]
        terms = " ".join([page["title"], meta.get("groundControlMarket", ""), *filter(None, subjects)])
        markets = {"AI": r"\b(?:ai|agents?|llm)\b", "Crypto": r"\b(?:crypto|web3|stablecoins?|tokenized)\b",
                   "Fintech": r"\b(?:fintech|bank|payments?|stablecoins?)\b",
                   "Media": r"\b(?:media|ads|advertising|publisher|creators?)\b"}
        return list(dict.fromkeys([page["function"], *[m for m, pattern in markets.items() if re.search(pattern, terms, re.I)],
                                   *["topic:" + t for t in subjects if t]]))
    topics = tuple("topic:" + name for name in HUB_TOPICS.get(page["meta"].get("hub"), ()))
    slug = page["slug"]
    headline = page["title"].lower()
    function = page["function"]
    editorial = ("category:" + function,) if function and function not in COLORS else ()
    existing = tuple(p for p in previous if p not in COLORS and not p.startswith("category:") and p)
    if slug in OUTLOOK_TAGS:
        return list(dict.fromkeys((function, *OUTLOOK_TAGS[slug], *existing)))
    market = [market for market in MARKETS if market in existing]
    if not market:
        if re.search(r"\b(ai|llm|mcp|agentic|agent|copilot|model)\b", headline) or any(
                re.search(r"AI|LLM|Enterprise brain", topic) for topic in topics):
            market.append("AI")
        if "topic:Crypto and fintech" in topics or re.search(r"\b(stablecoin|onchain|crypto|web3|tokenization)\b", headline):
            market.append("Crypto")
        if re.search(r"stablecoin|fintech|financial|banking|crypto.*regulat", headline):
            market.append("Fintech")
        if "topic:Media buying and ad tech" in topics or re.search(r"advertising|sponsored|media buying|connected tv", headline):
            market.append("Media")
    market = market or ["Emerging technology"]
    return list(dict.fromkeys(p for p in (function, *editorial, *market, *topics, *existing) if p))


def card_markup(page, rank, tags, published):
    meta = page["meta"]
    kind = brand(meta.get("type", "2027 Outlook").split(" (")[0])
    if kind != "2027 Outlook":
        kind = kind.capitalize()
    function = page["function"] or "Research"
    market = meta.get("groundControlMarket")
    if not market:
        market = " · ".join(value for value in MARKETS if value in tags)
    attribution = "By <strong>Chris Wells</strong>"
    if published:
        stamp = date.fromisoformat(str(published)[:10])
        attribution += f' · <time datetime="{stamp}">{stamp:%-d %B %Y}</time>'
    return (f'<a class="research-card" href="{page["route"]}" data-library-card data-rank="{rank}" '
            f'data-tags="{escape("|".join(tags), quote=True)}" style="--article-signal:{COLORS.get(function, "#39ff14")}">'
            f'<div class="research-card-meta"><span>{escape(kind)}</span><span>{attribution}</span></div>'
            f'<h2>{escape(page["title"])}</h2><div class="research-card-foot">'
            f'<span>{escape(function)}{" · " + escape(str(market)) if market else ""}</span>'
            f'<p class="research-card-desc">{escape(page["description"])}</p><span aria-hidden="true">{ARROW}</span></div></a>')


def library_filters(markup, tag_set):
    doc = soup(markup)
    select = doc.select_one("#preview-library-topic")
    select.clear()

    def option(parent, value, label):
        el = doc.new_tag("option", value=value)
        el.string = label
        parent.append(el)

    option(select, "", "All topics")
    for prefix, heading in (("topic:", "Topics"), ("category:", "Editorial categories")):
        tags = sorted(t for t in tag_set if t.startswith(prefix))
        if tags:
            group = doc.new_tag("optgroup", label=heading)
            select.append(group)
            for tag in tags:
                option(group, tag, tag.removeprefix(prefix))
    return str(select)


def remove_catalog_script(doc):
    for item in doc.select("script"):
        src = item.get("src", "")
        if "research-library.js" in src or "const panels={featured:" in item.get_text():
            item.decompose()


def update_research(dist, articles, topic_path):
    path = dist / "research/index.html"
    text = path.read_text()
    base = soup(text)
    library = base.select_one(".preview-research-library")
    by_route = {p["route"]: p for p in articles if p["kind"] == "research"}
    known = {a["href"]: a for a in library.select("#library-all a.research-card[href]")}
    shelves = json.loads(topic_path.read_text())
    tags_by_route = {}
    original_max = max(int(tag["data-rank"]) for tag in known.values())
    missing = set(by_route) - known.keys()
    next_ranks = {r: i for i, r in enumerate(sorted(missing), original_max + 1)}
    cards = {}

    def card_for(page, prior):
        route = page["route"]
        old = known.get(route)
        published_tag = old.select_one("time") if old else None
        # The refresh already carries the preserved live date in its page metadata.
        date_tag = re.search(r'<meta\b(?=[^>]*property="article:published_time")[^>]*content="([^"]+)"',
                             (dist / route.strip("/") / "index.html").read_text())
        published = date_tag[1] if date_tag else (published_tag.get("datetime") if published_tag else None)
        tags = tags_for(page, prior)
        tags_by_route[route] = tags
        shelves[page["slug"]] = [t.removeprefix("topic:") for t in tags if t.startswith("topic:")]
        rank = int(old["data-rank"]) if old else next_ranks[route]
        return card_markup(page, rank, tags, published)

    for route, page in by_route.items():
        item = known.get(route)
        prior = item["data-tags"].split("|") if item else []
        cards[route] = card_for(page, prior)

    text = re.sub(r'<a class="research-card" href="([^"]+)"[^>]*>[\s\S]*?</a>',
                  lambda m: cards.get(m[1], m[0]), text)
    new_markup = "".join(cards[r] for r in sorted(missing))
    if new_markup:
        text = re.sub(r'<div[^>]+id="library-all"[^>]*>', lambda m: m[0] + new_markup, text, count=1)
    tags_used = {tag for tags in shelves.values() for tag in ("topic:" + name for name in tags)}
    tags_used.update(t for tags in tags_by_route.values() for t in tags)
    tags_used.update(t for card in known.values() for t in card["data-tags"].split("|"))
    controls = library_filters(str(library), tags_used)
    text = re.sub(r'<select\b[^>]*id="preview-library-topic"[^>]*>[\s\S]*?</select>', lambda m: controls, text, count=1)
    text = re.sub(r'<script>\s*\(\(\) => \{\s*const root=document.querySelector\(\'.preview-research-library\'\);[\s\S]*?</script>',
                  "", text, count=1)
    if FILTER_JS not in text:
        text = text.replace("</body>", f'<script src="{FILTER_JS}" defer></script></body>', 1)
    # Keep All available as an in-page link from each article.
    text = text.replace('<div class="research-library-heading">', '<div class="research-library-heading" id="all">', 1)
    path.write_text(text)
    topic_path.write_text(json.dumps(shelves, ensure_ascii=False, indent=2) + "\n")
    return tags_by_route


def build_outlook(dist, pages, tags_by_route):
    hub = dist / "research/index.html"
    source = hub.read_text()
    outlook = [p for p in pages if p["group"] == "Outlook 2027"]
    begin = source.index('<div class="detail-workspace">')
    end = source.index("<footer", begin)
    doc = soup(source[:begin] + '<div class="detail-workspace">' + source[end:])
    description = "Ten 2027 outlooks by Chris Wells covering AI, web3, fintech, infrastructure, fundraising and commercial markets."
    doc.title.string = "2027 Outlook | lowob"
    for tag in doc.head.select('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]'):
        tag["content"] = description
    for tag in doc.head.select('meta[property="og:title"], meta[name="twitter:title"]'):
        tag["content"] = "2027 Outlook | lowob"
    for tag in doc.head.select('link[rel="canonical"], meta[property="og:url"]'):
        tag["href" if tag.name == "link" else "content"] = ORIGIN + OUTLOOK_ROUTE
    for tag in doc.head.select('script[type="application/ld+json"], link[rel="alternate"]'):
        tag.decompose()
    remove_catalog_script(doc)
    for tag in doc.find_all("script", src=True):
        if "research-interactions.js" in tag["src"]:
            tag.decompose()
    schema = doc.new_tag("script", type="application/ld+json")
    schema.string = json.dumps({"@context": "https://schema.org", "@type": "CollectionPage", "url": ORIGIN + OUTLOOK_ROUTE,
                                "name": "2027 Outlook", "description": description, "mainEntity": {
                                    "@type": "ItemList", "itemListElement": [
                                        {"@type": "ListItem", "position": i, "url": p["url"], "name": p["title"]}
                                        for i, p in enumerate(outlook, 1)]}}, ensure_ascii=False)
    doc.head.append(schema)
    root = soup(source)
    original = root.select_one(".preview-research-library")
    controls = original.select_one(".research-filter-tiers")
    for button in controls.select("[data-library-view]"):
        button.decompose()
    choices = controls.select_one(".research-function-filters")
    choices.insert(0, soup('<button type="button" data-library-function="" aria-pressed="true">All</button>').button)
    search_label = controls.select_one(".preview-research-search span")
    search_label.string = "Search Outlook"
    ground = '<a class="handoff-forecast-link" href="/#ground-control-forecast">See the forecast ↗</a>'
    all_tags = {t for p in outlook for t in tags_by_route[p["route"]]}
    topic = library_filters(str(original), all_tags)
    markup = (str(root.select_one(".rx-nav")) + '<section class="detail-hero research-hero"><span><strong>lowob</strong> RESEARCH</span>'
              '<h1>2027 Outlook</h1><p>Ten market outlooks by Chris Wells. Each gives a forecast for 2027 and the evidence that would change it.</p>'
              '<p class="handoff-review-tag">Preview · Publication pending</p></section>'
              '<section class="research-library preview-research-library handoff-outlook" data-library-kind="Outlook" aria-label="Outlook articles">'
              f'{ground}{controls}<label class="preview-topic-select"><span>Topic</span>{topic}</label>'
              f'<p class="preview-library-status" id="preview-library-status" aria-live="polite">Showing {len(outlook)} Outlook articles.</p>'
              '<div class="research-grid" id="library-all" data-library-panel="all">'
              + "".join(card_markup(p, i, tags_by_route[p["route"]], None) for i, p in enumerate(outlook, 1))
              + '</div><p class="research-empty" id="preview-library-empty" hidden>No Outlook articles match.</p>'
              '<div class="preview-library-more"><button id="preview-library-more" type="button" hidden>Show more</button></div></section>')
    doc.select_one(".detail-workspace").insert(0, *list(soup(markup).contents))
    doc.head.append(doc.new_tag("link", rel="stylesheet", href="/assets/handoff-review.css?v=outlook-cards-20261129"))
    doc.body.append(doc.new_tag("script", src=FILTER_JS, defer=""))
    target = dist / OUTLOOK_ROUTE.strip("/") / "index.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(doc.decode())
    if 'class="gc-hub-card handoff-outlook-link"' not in source:
        link = ('<a class="gc-hub-card handoff-outlook-link" href="/research/2027-outlook/"><span><strong>lowob</strong> RESEARCH</span>'
                '<strong>2027 Outlook</strong><em>Ten market outlooks by Chris Wells</em></a>')
        hub.write_text(re.sub(r'(<a class="gc-hub-card"[^>]*>.*?</a>)', lambda m: m[1] + link, source, count=1))
