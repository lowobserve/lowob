"""Merge the November 28 Ground Control handoff with the stable tracker."""
from datetime import date, timedelta
from html import escape
import json
from pathlib import Path
import re

from handoff_articles import CHECKED, baseline, dump, slugify


SRC = "research-release-source/ground-control"
ANALYSIS = "/research/the-10-ai-regulatory-dates-to-watch-through-2027/"
BASE = "/research/ground-control/"
MARKET_SLUGS = {
    "ai": ("AI", "ai-budgets-2027"),
    "web3": ("web3", "crypto-market-structure-2027"),
    "fintech": ("Fintech", "stablecoins-2027-genius-act"),
    "infra": ("Infrastructure", "ai-compute-power-memory-2027"),
    "gtm": ("Go-to-market", "b2b-buying-2027"),
    "ent": ("Enterprise systems", "enterprise-context-layer-2027"),
    "ads": ("Advertising & media", "advertising-2027-ai-answers"),
    "comm": ("Community", "community-owned-audience-2027"),
}
GATE_DETAILS = {
    "money2020-asia-2027-discount": ("Money20/20 Asia", "event", "fintech", "The $600 discount on Standard passes ends."),
    "insead-ai-founder-sprint-2027": ("INSEAD", "accel", "ai", "Apply to the 2027 AI Founder Sprint."),
    "canada-ai-compute-access-fund-soi": ("Government of Canada", "grant", "ai", "Submit a statement of interest for the AI Compute Access Fund."),
    "gsma-ai-financial-health-fund": ("GSMA", "grant", "fintech", "Apply to the Innovation Fund for AI-enabled financial health."),
    "yc-x27": ("Y Combinator", "accel", "both", "Estimated from previous cycles. Use the organizer’s announcement when available."),
    "fca-crypto-authorization-window": ("Financial Conduct Authority", "event", "web3", "Application window for crypto authorization under the new UK regime."),
}
EVENT_DETAILS = {
    "das-nyc-2027": ("Digital asset market structure and institutional counterparties", "web3"),
    "rsac-2027": ("Security teams assessing AI and its deployment risks", "ai"),
    "money2020-asia-2027": ("Payments, banking and fintech partnerships in Asia", "fintech"),
    "saastr-ai-annual-2027": ("B2B founders and operators building AI products", "ai"),
    "web-summit-vancouver-2027": ("Technology founders, investors and commercial teams", "ai"),
    "ai-engineer-worlds-fair-2027": ("AI engineers and founders building agents and AI infrastructure", "ai"),
    "signal-week-2027": ("European digital asset and infrastructure teams", "web3"),
    "token2049-singapore-2027": ("Crypto operators, exchanges and investors in Asia", "web3"),
    "speedrun-sr009-demo-day": ("Founders and investors following the SR009 cohort", "funding"),
}
ARCHIVE = {
    "Devcon 8": "The Mumbai edition brought Ethereum builders, wallet teams and infrastructure operators together.",
    "DeFi Security Summit": "The IIT Bombay program focused on protocol security and risk during Devcon week.",
    "Bluechip26": "The Vienna event focused on stablecoin ratings, security and regulation.",
    "Solana Breakpoint": "The first UK edition convened Solana payments and consumer app teams at Olympia.",
    "Microsoft Ignite": "The San Francisco edition focused on Copilot, agent identity and governance.",
}
RANKED = {
    "ai": ["Gartner Data & Analytics Summit", "SaaStr AI Annual", "AI Engineer World's Fair", "HumanX", "Google Cloud Next"],
    "web3": ["Consensus Miami", "EthCC[10]", "Signal Week (formerly Paris Blockchain Week)", "TOKEN2049 Dubai", "Consensus Hong Kong"],
}


def stamp(row, **fields):
    row.update(checked=CHECKED, **fields)


def merge_ground_control(site, handoff):
    support = handoff / "04-ground-control"
    dl, ev, rg = (json.loads(baseline(site, f"{SRC}/{n}.json")) for n in ("deadlines", "events", "regulatory"))
    dl["update_checked"] = ev["checked"] = rg["checked"] = CHECKED
    for row in dl["items"]:
        if row["name"].startswith(("Filecoin Kernel FY27", "Consensus Hong Kong 2027")):
            stamp(row, closes_this_week=True)
    for row in json.loads((support / "deadlines-additions.json").read_text()):
        org, kind, market, detail = GATE_DETAILS[row["id"]]
        dl["items"].append(dict(date=row["date"], name=row["name"], org=org, kind=kind, market=market,
                                detail=detail, conf=row["date_status"], url=row["source_url"], checked=row["last_checked"],
                                closes_this_week=row["id"] == "money2020-asia-2027-discount"))
    undated = []
    for row in list(dl["items"]):
        name = row["name"]
        if name.startswith(("ETHDenver 2027", "TOKEN2049 Dubai NEXUS")):
            old_id = slugify(row["date"] + "-" + name)[:80]
            if name.startswith("ETHDenver"):
                stamp(row, name="ETHDenver 2027 applications", org="ETHDenver", detail="Dates not announced. The 2026 event ran February 17 to 21.")
            else:
                stamp(row, detail="The Dubai conference is April 21 to 22, 2027. The NEXUS application deadline has not been published.")
            undated.append(dict(row, date=None, id=old_id, conf="tba"))
            dl["items"].remove(row)
        elif name == "AI Engineer World's Fair 2027":
            stamp(row, org="ai.engineer · San Francisco, June 29 to July 1",
                  detail="Moscone West. The call for papers deadline has not been announced.")
            undated.append(dict(row, date=None, id=slugify(row["date"] + "-" + name)[:80]))
            dl["items"].remove(row)
    dl["undated"] = undated
    dl["rolling"].append({
        "name": "a16z speedrun SR009", "org": "a16z", "kind": "accel", "market": "ai", "amount": "",
        "detail": "Applications are reviewed on a rolling basis. Residency starts in late July 2027. Demo Day is October 5, 2027.",
        "url": "https://speedrun.a16z.com/faq", "checked": CHECKED,
    })

    for row in ev["items"]:
        if row["name"] in ARCHIVE:
            row.update(archive=ARCHIVE[row["name"]])
        if row["name"] == "The AI Summit London":
            stamp(row, dates="9 to 10 Jun 2027", end="2027-06-10",
                  watch="Use the organizer’s 2027 dates shown on the event page")
        if row["name"] == "NVIDIA GTC":
            stamp(row, dates="15 to 18 Mar 2027", end="2027-03-18",
                  watch="Use NVIDIA’s published conference dates for registration and travel")
        if row["name"] == "ETHDenver 2027":
            stamp(row, dates="Dates not announced (2026 ran February 17 to 21)", url="https://www.ethdenver.com/")
        if row["name"] == "TOKEN2049 Dubai":
            stamp(row, end="2027-04-22", watch="The NEXUS application deadline has not been published")
    for row in json.loads((support / "events-additions.json").read_text()):
        use, market = EVENT_DETAILS[row["id"]]
        start, end = (date.fromisoformat(row[k]) for k in ("start_date", "end_date"))
        end_label = end.strftime("%-d %b %Y")
        if start == end:
            dates = end_label
        elif start.month == end.month:
            dates = f"{start.day} to {end_label}"
        else:
            dates = f"{start:%-d %b} to {end_label}"
        ev["items"].append(dict(name=row["name"], dates=dates, start=str(start), end=str(end), where=row["location"],
                                url=row["source_url"], market=market, best_for=use, watch="Confirm details before booking",
                                rank=99, source=row["source_url"], checked=row["last_checked"]))
    for market, top in RANKED.items():
        rows = [r for r in ev["items"] if r["market"] == market and not r.get("archive")]
        rows.sort(key=lambda r: top.index(r["name"]) if r["name"] in top else len(top) + r["rank"])
        for rank, row in enumerate(rows, 1):
            row["rank"] = rank
    for market in ("fintech", "funding"):
        for row in ev["items"]:
            if row["market"] == market:
                row["rank"] = None

    updates = {r["id"]: r for r in json.loads((support / "regulation-updates.json").read_text())}
    matches = {
        "synthetic-content marking": "eu-ai-act-art50-marking", "Colorado automated": "colorado-ai-act",
        "Annex III systems": "eu-ai-act-annex-iii", "Annex I products": "eu-ai-act-annex-i",
    }
    for row in rg["items"]:
        key = next((key for label, key in matches.items() if label in row["title"]), None)
        if key:
            update = updates[key]
            row.update(status=update["status"], source_url=update["source_url"], checked=update["last_checked"])
            row["date"] = "2026-12-02" if key == "eu-ai-act-art50-marking" else update["date"]
        if key == "eu-ai-act-art50-marking":
            row["what"] = ("Under Regulation (EU) 2026/1744, Article 50(2) machine-readable marking applies to providers of "
                           "generative systems already on the EU market before August 2, 2026. Two new AI Act prohibitions also apply.")
            row["source"] = "/news/eu-ai-act-ai-content-marking-dec-2026/"
    uk = updates["uk-crypto-regime-start"]
    rg["items"].append({"title": uk["name"], "when": "25 October 2027", "date": uk["date"],
                        "who": "Firms carrying out regulated UK cryptoasset activities",
                        "what": "The FCA’s new UK cryptoasset regime starts.", "todo": "Review which permissions your activity needs.",
                        "source": uk["source_url"], "source_url": uk["source_url"], "status": uk["status"], "checked": CHECKED})
    rg["summary"] = ("The final EU AI Omnibus, Regulation (EU) 2026/1744, was published July 24, 2026 and entered into force July 27, 2026. "
                     "Annex III high-risk obligations apply December 2, 2027 and Annex I product obligations August 2, 2028.")
    for name, payload in zip(("deadlines", "events", "regulatory"), (dl, ev, rg)):
        dump(site / SRC / f"{name}.json", payload)
    return dl, ev, rg


def ical_text(text):
    return str(text).replace("\\", "\\\\").replace(";", "\\;").replace(",", "\\,").replace("\n", "\\n")


def fold_line(line):
    lines, part = [], ""
    for char in line:
        if len((part + char).encode("utf-8")) > 75:
            lines.append(part)
            part = " "
        part += char
    return "\r\n".join([*lines, part])


def calendar(items):
    fields = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//lowob//Ground Control//EN", "CALSCALE:GREGORIAN"]
    for row in items:
        day = date.fromisoformat(row["date"])
        fields.extend([
            "BEGIN:VEVENT", f"UID:{row['id']}@lowob.com", f"DTSTAMP:{CHECKED.replace('-', '')}T000000Z",
            f"DTSTART;VALUE=DATE:{day:%Y%m%d}", f"DTEND;VALUE=DATE:{day + timedelta(days=1):%Y%m%d}",
            f"SUMMARY:{ical_text(row['name'] + ': ' + row['gate'])}", f"URL:{row['source']}", "END:VEVENT",
        ])
    return ("\r\n".join(fold_line(x) for x in [*fields, "END:VCALENDAR"]) + "\r\n").encode()


def module_data(dist):
    deadlines = json.loads((dist / "research/ground-control/data/deadlines.json").read_text())
    gates = []
    keep = {
        "Filecoin Kernel FY27, intake closes": ("Filecoin Kernel FY27", "Intake closes"),
        "INSEAD AI Founder Sprint 2027 applications close": ("INSEAD AI Founder Sprint", "Applications close"),
        "Consensus Hong Kong 2027": ("Consensus Hong Kong", "Speaker deadline"),
        "Money20/20 Asia 2027: $600 off Standard passes ends": ("Money20/20 Asia", "$600 discount ends"),
        "Canada AI Compute Access Fund: statement of interest": ("Canada AI Compute Access Fund", "Statement of interest"),
        "GSMA Innovation Fund for AI-enabled financial health closes": ("GSMA AI financial health fund", "Applications close"),
        "Prezenti grants round closes": ("Prezenti grants", "Round closes"),
        "HumanX 2027 pitch competitions": ("HumanX", "Pitch applications close"),
        "EIC Accelerator, first 2027 cut-off": ("EIC Accelerator 2027", "First cut-off"),
        "UK FCA crypto authorization application window closes": ("UK FCA crypto authorization", "Application window closes"),
    }
    for row in deadlines["items"]:
        if row["name"] not in keep:
            continue
        name, gate = keep[row["name"]]
        id_ = f"{row['date']}-{slugify(name)}"
        path = f"/assets/ics/{id_}.ics"
        gates.append(dict(id=id_, date=row["date"], name=name, gate=gate, calendar=path, source=row["url"],
                          url=BASE + "deadlines/#" + row["id"]))
    eic = next(g for g in gates if g["name"] == "EIC Accelerator 2027")
    gates.append(dict(eic, id="2027-03-17-eic-accelerator-2027", date="2027-03-17", gate="Second cut-off",
                      calendar="/assets/ics/2027-03-17-eic-accelerator-2027.ics"))
    gates.sort(key=lambda g: (g["date"], g["name"]))
    (dist / "assets/ics").mkdir(exist_ok=True)
    all_dates = "/assets/ics/ground-control-2027.ics"
    for row in gates:
        (dist / row["calendar"].lstrip("/")).write_bytes(calendar([row]))
    (dist / all_dates.lstrip("/")).write_bytes(calendar(gates))
    markets = [{"id": key, "label": label, "url": f"/research/{slug}/"} for key, (label, slug) in MARKET_SLUGS.items()]
    findings = [
        {"tag": "Capital", "title": "Fewer rounds, bigger checks.", "url": "/research/fundraising-2027-vc-family-offices/"},
        {"tag": "Enterprise", "title": "Buyers want the record, not another tool.", "url": "/research/the-enterprise-brain-is-a-record-not-a-mind/"},
        {"tag": "Growth", "title": "Execution is cheap. Judgment is the moat.", "url": "/research/judgment-is-the-moat/",
         "body": "When anyone can ship the campaign, the edge is knowing which one to run."},
    ]
    data = dict(verified=CHECKED, issueDate=None, deadlines=gates, markets=markets, findings=findings,
                allDatesUrl=BASE, calendarUrl=all_dates, collectionUrl="/research/2027-outlook/")
    dump(dist / "assets/gc-2027.json", data)
    return data


def update_regulatory_article(dist):
    page = dist / ANALYSIS.strip("/") / "index.html"
    original = page.read_text()
    alert = ('<p class="handoff-in-short"><strong>Checked November 28, 2026.</strong> The final EU AI Omnibus, '
             '<a href="https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=en">Regulation (EU) 2026/1744</a>, '
             'was published July 24, 2026 and entered into force July 27, 2026. '
             'Article 50(2) marking for generative systems already on the market applies December 2, 2026. '
             'Annex III high-risk obligations apply December 2, 2027 and Annex I product obligations apply August 2, 2028. '
             'The <a href="/research/ground-control/regulation/">regulatory calendar</a> also tracks the UK crypto regime start on October 25, 2027.</p>')
    updated = re.sub(r'(<div class="research-article-body">)', lambda m: m[1] + alert, original, count=1)
    page.write_text(updated)
    mirror = page.with_name("index.md")
    from handoff_articles import soup
    reviewed = soup(alert).get_text(" ", strip=True).replace(" .", ".")
    if "**Checked November 28, 2026.**" not in mirror.read_text():
        text = mirror.read_text()
        left, separator, rest = text.partition("\n\n> Summary:")
        mirror.write_text(left + "\n\n" + reviewed.replace("Checked November 28, 2026.", "**Checked November 28, 2026.**", 1)
                          + separator + rest)
