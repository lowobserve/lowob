"""Keep the production shell and add the homepage module."""
from datetime import date
from html import escape
import re

from handoff_research_catalog import OUTLOOK_ROUTE, build_outlook, update_research as update_hub
from handoff_articles import soup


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
    <a class="gc-entry-brand gc-home-brand-link" href="{data["allDatesUrl"]}" aria-label="Explore Ground Control">
      <strong>groundcontrol</strong><em class="gc-beta-badge">BETA</em><span>by <b>lowob</b></span>
    </a>
    <p class="gc27-eyebrow" data-gc27="issue">Issue 01 · The 2027 forecast · Send date pending</p>
    <h2 id="gc27-title">Know what’s coming in 2027, <span>for your market.</span></h2>
    <p class="gc-entry-lead">One call per market on where 2027 is heading, the deadlines worth planning around, and what would prove us wrong. One email a month, checked by hand.</p>
    <a class="gc27-more gc27-forecast-jump" href="#ground-control-forecast">See the forecast ↓</a>
    <form class="gc-beta-form" id="gc-beta-form" action="https://formspree.io/f/myeyngpb" method="POST" data-staging-preview>
      <input type="hidden" name="form_type" value="Ground Control 2027">
      <input type="hidden" name="_subject" value="New Ground Control 2027 signup">
      <input type="hidden" name="markets_selected" id="gc-markets">
      <fieldset class="gc27-picker" id="ground-control-signup"><legend>Pick your markets</legend><div class="gc27-chips" data-gc27="chips">{chips}</div></fieldset>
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
        <a class="gc27-more" data-gc27="all-dates" href="{data["allDatesUrl"]}">See every 2027 date →</a>
        <a class="gc27-more" href="{data["calendarUrl"]}" download>Download calendar ↓</a>
      </div>
    </div>
    <div class="gc27-panel gc27-forecast" id="ground-control-forecast" data-gc27="forecast" tabindex="-1" role="region" aria-labelledby="gc27-forecast-title">
      <div class="gc27-panel-head"><h3 class="gc27-label" id="gc27-forecast-title">The 2027 forecast · 8 calls</h3><span data-gc27="count" role="status">Pick a market to choose your calls</span></div>
      <ul class="gc27-calls" data-gc27="calls">{forecasts}</ul>
      <div class="gc27-board-links">
        <a href="#ground-control-signup" class="gc27-action" data-gc27="second-cta">Get the forecast →</a>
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
    section = re.sub(r"(gc-2027\.(?:js|css)|lowob-radar\.js|ground-control-entry\.js|scroll-reveal\.js)\?v=[^\" ]+", r"\1?v=forecast-scroll-20261129", section)
    section = section.replace("Live view of upcoming deadlines and recent research.", "Upcoming deadlines, checked by hand.")
    section = section.replace(">Browse research<", ">Research<").replace(">Index<", ">Menu<")
    section = re.sub(r'(<a[^>]+class="radar-secondary-action"[^>]*>).*?(</a>)',
                     r'\g<1>See how we work\g<2>', section, count=1, flags=re.S)
    section = section.replace("positioning, growth, distribution, partnerships and revenue", "strategy, growth, distribution and revenue")
    section = section.replace("strategy, growth, distribution, partnerships and revenue", "strategy, growth, distribution and revenue")
    section = section.replace("in AI, Web3, fintech, media and technology", "in AI, web3, fintech, media and technology")
    section = section.replace('<a href="/system/">Services</a>', '<a href="/system/">lowob SYSTEM</a><a href="/the-read/">The Read</a>')
    library = soup((dist / "research/index.html").read_text())
    total = len(library.select("#library-all a.research-card"))
    section = re.sub(r"Browse all \d+ lowob research articles", f"Browse all {total} lowob research articles", section)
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
    join = '<a class="gc-banner-cta" href="/#ground-control-beta">Join the beta</a>'
    forecast = '<a class="gc-banner-cta" href="/#ground-control-forecast">See the forecast</a>'
    if forecast not in text:
        text = text.replace(join, join + " " + forecast, 1)
    anchor = '<section class="gc-section gc-join">'
    text = re.sub(r'<section class="gc-section gc-outlook">.*?</section>', "", text, count=1, flags=re.S)
    path.write_text(text.replace(anchor, markup + anchor, 1))
