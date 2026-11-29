"""Render the November handoff in the existing static article layout."""
import csv
from datetime import date
from html import escape
import json
from pathlib import Path
import re
import shutil
import subprocess
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

from bs4 import BeautifulSoup
from markdown_it import MarkdownIt
import yaml

from cards import card

ORIGIN = "https://lowob.com"
CHECKED = "2026-11-28"
HOLD = {
    "colorado-ai-act-2027", "ai-search-visibility-tools", "commercial-ai-predictions-2027",
    "what-is-agentic-commerce", "press-release-template", "ai-red-teaming-tools",
    "semantic-layer-tools-compared", "onchain-data-apis-for-ai-agents",
}
OUTLOOK = "06-research-2027-outlook"
GROUPS = {
    "01-refreshes": "Refresh",
    "02-new-pages-batch-1": "Batch 1",
    "03-news-desk": "News Desk",
    "05-new-pages-batch-2": "Batch 2",
    f"{OUTLOOK}/content/research": "Outlook 2027",
}
DOWNLOADS = {
    "account-plan-template": "account-plan-template.csv",
    "ai-credit-cost-calculator": "ai-credit-cost.csv",
    "marketing-rfp-template": "marketing-rfp-scoring.csv",
    "qbr-template": "qbr-template.csv",
    "tam-sam-som-calculator": "tam-sam-som.csv",
}
FIGURE_PLACEMENT = {
    "lowob-langfuse-langsmith-billing.svg": ("How do the prices compare", "heading"),
    "what-is-a-context-graph-trace.svg": ("What does a context graph look like", "code"),
    "press-release-structure.svg": ("What is the structure of a press release", "code"),
    "lowob-semantic-layer.svg": ("What does a semantic layer look like", "code"),
    "lowob-crm-decay.svg": ("How fast does CRM data decay", "heading"),
    "what-is-function-calling-round-trip.svg": ("How does function calling work", "heading"),
    "what-is-organizational-memory-bins.svg": ("retention bins", "heading"),
    "what-is-tam-sam-som-nested.svg": ("worked example", "table"),
    "ai-agent-pricing-teardown-2026-models.svg": ("", "answer"),
    "lowob-copilot-pack-vs-payg.svg": ("worked examples", "heading"),
    "lowob-inference-budget-model.svg": ("worked example", "heading"),
    "lowob-geo-holdout-timeline.svg": ("the step plan", "heading"),
    "lowob-b2b-buying-timeline-2026.svg": ("the statistics", "heading"),
    "lowob-data-tool-fit.svg": ("verdict", "heading"),
    "lowob-agent-retrieval-path.svg": ("", "answer"),
    "lowob-plan-owner-hands.svg": ("", "answer"),
    "qbr-60-minute-agenda.svg": ("agenda", "heading"),
    "lowob-cdp-architecture.svg": ("", "answer"),
    "lowob-dsp-quality-gap.svg": ("", "answer"),
    "lowob-stablecoin-supply-top10.svg": ("supply", "heading"),
    "lowob-qbr-agenda.svg": ("agenda", "heading"),
    "lowob-intent-30-day-test.svg": ("How do you test an intent provider", "heading"),
    "lowob-web3-community-stack.svg": ("Which", "heading"),
    "what-are-agent-payment-protocols-x402-flow.svg": ("x402", "paragraph"),
    "lowob-llm-trace-waterfall.svg": ("What does a trace look like", "heading"),
    "lowob-customer-advisory-board-year.svg": ("How do you set one up", "heading"),
    "what-is-a-minimum-commit-drawdown.svg": ("worked example", "table"),
    "what-is-a-value-metric-spectrum.svg": ("Value metric examples", "heading"),
    "lowob-ai-share-of-voice-example.svg": ("Worked example", "heading"),
    "lowob-confidential-inference-flow.svg": ("How does confidential computing work", "steps"),
    "lowob-rwa-tokenization-stack.svg": ("How does tokenization work", "paragraph"),
    "lowob-clean-room-flow.svg": ("How does a data clean room work", "heading"),
    "lowob-committed-vs-consumption.svg": ("Worked example", "table"),
}
MARKDOWN = MarkdownIt("commonmark", {"html": True}).enable(["table", "strikethrough"])
HTML_PARSER = "html.parser"


def soup(html):
    return BeautifulSoup(html, HTML_PARSER)


def dump(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2, default=str) + "\n")


def brand(text):
    return re.sub(r"\blowob\b", "lowob", str(text), flags=re.I)


def slugify(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower().replace("’", "").replace("'", "")).strip("-")


def baseline(site, path):
    return subprocess.check_output(["git", "show", f"HEAD:{path}"], cwd=site, text=True)


def read_articles(handoff):
    articles = []
    for folder, group in GROUPS.items():
        for path in sorted((handoff / folder).glob("*.md")):
            source = path.read_text()
            if not source.startswith("---\n"):
                continue
            _, front, raw = source.split("---", 2)
            meta = yaml.safe_load(front)
            if meta["slug"] in HOLD:
                continue
            kind = "news" if group == "News Desk" else "research"
            url = meta.get("url") or f"{ORIGIN}/{kind}/{meta['slug']}/"
            schema_path = handoff / OUTLOOK / "seo/jsonld" if group == "Outlook 2027" else path.parent / "jsonld"
            articles.append({
                "source": path, "raw": raw, "meta": meta, "slug": meta["slug"], "url": url,
                "route": urlsplit(url).path, "kind": kind, "group": group,
                "title": brand(meta["title"]), "description": brand(meta.get("description") or meta["summary"]),
                "function": meta.get("function") or meta.get("pillar") or "",
                "schema": json.loads((schema_path / f"{meta['slug']}.json").read_text()),
            })
    if len(articles) != 161:
        raise ValueError(f"Expected 161 review pages, found {len(articles)}")
    return articles


def load_original(site, page, lookup):
    if page["group"] != "Refresh":
        return None, None
    html = baseline(site, "dist" + page["route"] + "index.html")
    original = soup(html)
    schema = [json.loads(script.string) for script in original.select('script[type="application/ld+json"]')]
    flat = [x for block in schema for x in (block if isinstance(block, list) else block.get("@graph", [block]))]
    article = next((x for x in flat if x.get("@type") in ("Article", "TechArticle", "BlogPosting")), {})
    md = original.select_one('meta[property="article:published_time"]')
    published = article.get("datePublished") or (md and md.get("content")) or lookup.get(page["url"])
    if not published:
        raise ValueError(f"No baseline publication date for {page['route']}")
    return original, str(published)[:10]


def image_size(path):
    from PIL import Image

    if path.suffix == ".svg":
        svg = ET.parse(path).getroot()
        box = svg.get("viewBox", "").split()
        size = [svg.get("width") or box[2], svg.get("height") or box[3]]
        return tuple(round(float(re.match(r"[0-9.]+", x)[0])) for x in size)
    with Image.open(path) as image:
        return image.size


def remove_comments(raw):
    return re.sub(r"<!--.*?-->", "", raw, flags=re.S)


def render_markdown(raw):
    # Some drafts use an HTML table wrapper around Markdown table rows.
    raw = re.sub(r"<table([^>]*)>\s*(?=\|)([\s\S]*?)</table>", r"<div\1>\n\n\2\n\n</div>", raw)
    return soup(MARKDOWN.render(raw))


def asset_references(comment, folder):
    names = re.findall(r"\b[\w-]+\.(?:svg|png)\b", comment, flags=re.I)
    return list(dict.fromkeys(
        path.name for name in names if (path := folder / Path(name).with_suffix(".svg")).is_file()
    ))


def section_contents(heading):
    nodes = []
    for item in heading.next_siblings:
        if item.name in ("h1", "h2"):
            break
        if item.name:
            nodes.append(item)
    return nodes


def figure_spec(page, asset, comment):
    heading, placement = FIGURE_PLACEMENT.get(asset, ("", "answer"))
    lines = comment.splitlines()
    for i, line in enumerate(lines):
        if asset not in line and Path(asset).with_suffix(".png").name not in line:
            continue
        nearby = "\n".join(lines[i:i + 3])
        alt = re.search(r'Alt text(?:\s*\([^)]*\))?\s*(?::|=)?\s*["“](.+?)["”](?:\s*[.]|\s*$)', nearby, re.I | re.S)
        if not alt:
            alt = re.search(r'Alt text(?:\s*\([^)]*\))?\s*:\s*["“]([^"”]+)', nearby, re.I)
        if not alt:
            titles = re.findall(r'["“]([^"”]+)["”]', line)
            if titles and len(titles[-1]) > 100 and "Alt" in line:
                return heading, placement, brand(titles[-1])
        else:
            return heading, placement, brand(" ".join(alt[1].split()))
    svg = ET.parse(page["source"].parent / asset).getroot()
    desc = next((el.text for el in svg if el.tag.endswith("}desc") and el.text), None)
    return heading, placement, brand(desc or Path(asset).stem.replace("lowob-", "").replace("-", " ").capitalize())


def add_figures(doc, dist, page, comment):
    folder = page["source"].parent
    inserted = set()
    for img in list(doc.select("img")):
        src = img["src"]
        if src.startswith("/assets/research/2027/"):
            candidate = (dist / src.lstrip("/")).with_suffix(".svg")
            if candidate.exists():
                img["src"] = "/" + candidate.relative_to(dist).as_posix()
        elif not src.startswith(("/", "http")):
            candidate = folder / Path(src).with_suffix(".svg")
            if not candidate.exists():
                candidate = folder / src
            target = dist / page["route"].strip("/") / candidate.name
            shutil.copyfile(candidate, target)
            img["src"] = "/" + target.relative_to(dist).as_posix()
            inserted.add(candidate.name)
        if img["src"].startswith("/"):
            img["width"], img["height"] = map(str, image_size(dist / img["src"].lstrip("/")))
        img["loading"], img["decoding"] = "lazy", "async"
        holder = img.parent
        content = [node for node in holder.contents if node is not img and str(node).strip()]
        if holder.name == "p" and (not content or (content[-1].name == "em" and
                                                   content[-1].get_text(strip=True).startswith("Chart:"))):
            fig = doc.new_tag("figure", attrs={"class": "bo-figure handoff-figure"})
            if content or img.get("title"):
                caption = doc.new_tag("figcaption")
                if content:
                    caption.extend([node.extract() for node in content])
                else:
                    caption.string = img["title"]
                fig.append(caption)
            fig.insert(0, img.extract())
            holder.replace_with(fig)
        if page["meta"].get("figure") and img["src"].startswith("/assets/research/batch-3/"):
            target = dist / img["src"].lstrip("/")
            svg = soup(target.read_text()).svg
            svg["aria-label"] = img["alt"]
            link = doc.new_tag("a", href="/" + target.with_suffix(".png").relative_to(dist).as_posix(),
                               attrs={"aria-label": "Open full-size figure: " + img["alt"]})
            img.replace_with(link)
            link.append(svg)

    if page["slug"] == "what-is-a-quarterly-business-review":
        comment += '\nqbr-60-minute-agenda.svg. ' + next(
            (line for line in comment.splitlines() if line.startswith("Alt text")), ""
        )
    for asset in asset_references(comment, folder):
        if asset in inserted:
            continue
        target = dist / page["route"].strip("/") / asset
        shutil.copyfile(folder / asset, target)
        heading_text, placement, alt = figure_spec(page, asset, comment)
        img = doc.new_tag("img", src="/" + target.relative_to(dist).as_posix(), alt=alt, loading="lazy", decoding="async")
        img["width"], img["height"] = map(str, image_size(target))
        fig = doc.new_tag("figure", attrs={"class": "bo-figure handoff-figure"})
        fig.append(img)
        headings = doc.find_all("h2")
        # Quoted Markdown headings in the handoff take precedence over the fallback.
        line = next((l for l in comment.splitlines() if asset in l or Path(asset).with_suffix(".png").name in l), "")
        placement_lines = line.split("Alt text", 1)[0]
        quoted = re.findall(r'["“]([^"”]+)["”]', placement_lines)
        def matching(fragment, exact=False):
            key = slugify(fragment)
            return next((h for h in headings if key and (slugify(h.get_text()) == key if exact else key in slugify(h.get_text()))), None)
        heading = next((h for q in quoted if len(q.split()) >= 2 and (h := matching(q, exact=True))), None)
        heading = heading or matching(heading_text) or next((h for q in quoted if len(q.split()) >= 3 and (h := matching(q))), None)
        if heading:
            nodes = section_contents(heading)
            content_tag = {"code": "pre", "table": "table", "steps": "ol", "paragraph": "p"}.get(placement)
            anchor = next((n for n in nodes if n.name == content_tag or (content_tag and n.find(content_tag))), None)
            if anchor and placement == "code":
                anchor.replace_with(fig)
            else:
                (anchor or heading).insert_after(fig)
        else:
            anchor = doc.select_one("#answer") or doc.find("p")
            (anchor or doc.find("h2")).insert_after(fig)


def table_rows(table):
    if not table:
        return []
    return [[c.get_text(" ", strip=True) for c in tr.find_all(["th", "td"], recursive=False)]
            for tr in table.find_all("tr")]


def tables_under(doc, match):
    heads = [h for h in doc.find_all("h2") if re.search(match, h.get_text(), re.I)]
    return [t for head in heads for n in section_contents(head)
            for t in ([n] if n.name == "table" else n.find_all("table"))]


def comparison_table(doc):
    anchor = doc.select_one("#compare")
    if not anchor:
        return None
    if anchor.name == "table":
        return anchor
    container = anchor.parent if anchor.parent.name == "p" else anchor
    return anchor.find("table") or container.find_next_sibling("table")


def add_faq_styles(doc):
    heading = next((h for h in doc.find_all("h2") if h.get_text(strip=True).lower() in ("common questions", "frequently asked questions", "faq")), None)
    if not heading:
        return
    group = doc.new_tag("section", attrs={"class": "bo-faq"})
    contents = section_contents(heading)
    heading.insert_before(group)
    group.append(heading.extract())
    for node in contents:
        strong = node.find("strong", recursive=False) if node.name == "p" else None
        if strong and strong.get_text(strip=True).endswith("?"):
            question = doc.new_tag("h3")
            question.extend(list(strong.contents))
            strong.extract()
            for br in node.find_all("br", recursive=False)[:1]:
                br.extract()
            group.append(question)
        if node.get_text(strip=True) or node.find():
            group.append(node.extract())


def style_body(doc, page, original):
    h1 = doc.find("h1")
    h1.decompose()
    if answer := doc.select_one("#answer"):
        answer["class"] = ["kol-intro", "lowob-intro", "handoff-answer"]
    for paragraph in doc.find_all("p"):
        if re.match(r"^in short:", paragraph.get_text(strip=True), re.I):
            paragraph["class"] = ["handoff-in-short"]
    prior = {slugify(h.get_text(" ", strip=True)): h["id"] for h in original.select(".research-article-body h2[id], .research-article-body h3[id]")} if original else {}
    used = {x["id"] for x in doc.select("[id]")}
    for h in doc.find_all(["h2", "h3"]):
        key = slugify(h.get_text(" ", strip=True))
        if "id" not in h.attrs:
            anchor = prior.get(key, key)
            h["id"] = anchor if anchor not in used else f"{anchor}-{len(used)}"
        used.add(h["id"])
    for h in doc.find_all("h2"):
        text = h.get_text(strip=True).lower()
        cls = {
            "sources": "kol-sources archive-sources", "sources and notes": "kol-sources archive-sources",
            "references": "kol-sources archive-sources", "related research": "research-related",
            "next move": "research-next-action archive-next-action", "lowob takeaways": "lowob-takeaways",
        }.get(text)
        if not cls:
            continue
        group = doc.new_tag("section", attrs={"class": cls})
        contents = section_contents(h)
        h.insert_before(group)
        group.append(h.extract())
        for node in contents:
            group.append(node.extract())
    add_faq_styles(doc)
    for code in list(doc.select("pre")):
        box = doc.new_tag("div", attrs={"class": "handoff-code"})
        code.wrap(box)
        button = doc.new_tag("button", type="button", attrs={"data-copy-code": "", "class": "handoff-copy"})
        button.string = "Copy"
        code.insert_before(button)


def csv_file(path, rows):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", newline="") as out:
        csv.writer(out, lineterminator="\n").writerows(rows)


def download_links(doc, page, urls, before=None):
    if not urls:
        return
    wrap = doc.new_tag("p", attrs={"class": "handoff-downloads"})
    for name, link in urls:
        a = doc.new_tag("a", href=link, download="")
        a.string = name
        wrap.append(a)
    target = before or next((h for h in doc.find_all("h2") if re.search("Download|CSV|The dataset", h.get_text(), re.I)), None)
    source = doc.select_one(".kol-sources")
    if target:
        target.insert_after(wrap)
    elif source:
        source.insert_before(wrap)
    else:
        doc.append(wrap)
    page["downloads"] = urls


def article_assets(doc, dist, page, additions):
    slug = page["slug"]
    folder = page["source"].parent
    data = dist / "data"
    urls = []
    if file := DOWNLOADS.get(slug):
        contents = re.search(r"```csv\s*\n(.+?)\n```", page["raw"], re.S)[1]
        (data / file).write_text(contents + "\n")
        urls.append(("Download CSV", f"/data/{file}"))
    if (ready := folder / f"{slug}.csv").is_file():
        shutil.copyfile(ready, data / ready.name)
        urls.append(("Download CSV", f"/data/{ready.name}"))
        if slug == "customer-health-score-template":
            additions["templates"][slug] = list(csv.DictReader(ready.open()))
        else:
            for row in csv.DictReader(ready.open()):
                additions["statistics"].append({"article": page["url"], **{
                    k: (v.lower() == "true" if k == "vendor_run" else v) for k, v in row.items()
                }})
    if slug == "ai-vendor-security-questionnaire":
        rows, section = [], ""
        for node in doc.find_all(["h3", "table"]):
            if node.name == "h3":
                section = node.get_text(" ", strip=True)
            elif table_rows(node) and table_rows(node)[0][:2] == ["#", "Question"]:
                rows.extend([section, *r] for r in table_rows(node)[1:] if len(r) == 3)
        if len(rows) != 50:
            raise ValueError(f"Questionnaire has {len(rows)} questions")
        csv_file(data / f"{slug}.csv", [["section", "number", "question", "what_a_good_answer_looks_like"], *rows])
        (data / f"{slug}.md").write_text(page["body"])
        urls = [("Download CSV", f"/data/{slug}.csv"), ("Download Markdown", f"/data/{slug}.md")]
    if slug == "ai-regulation-tracker":
        table = doc.select_one("#tracker table")
        rows = []
        for tr in table.select("tbody tr"):
            cells = tr.find_all("td")
            row = {k: c.get_text(" ", strip=True) for k, c in zip(("jurisdiction", "rule", "status", "date", "scope"), cells)}
            row["source_url"] = cells[-1].a["href"]
            rows.append(row)
        dump(data / f"{slug}.json", {"checked": CHECKED, "items": rows})
        csv_file(data / f"{slug}.csv", [list(rows[0]), *[list(r.values()) for r in rows]])
        additions["regulation"] = rows
        urls = [("Download tracker CSV", f"/data/{slug}.csv"), ("Download tracker JSON", f"/data/{slug}.json")]
    if slug == "ai-model-retirement-calendar":
        urls = [("Model retirement data (JSON)", "/data/model-retirements.json"),
                ("Model retirement calendar (.ics)", "/data/model-retirements.ics")]
    stats_tables = {
        "ai-pricing-statistics-2026": "Key facts", "enterprise-ai-adoption-statistics-2026": "Key facts|Master table",
        "stablecoin-statistics-2026": "The stats|The dataset|The numbers", "marketing-agency-fees-2026": "The dataset",
        "ai-funding-statistics-2026": "The dataset",
    }
    if slug in stats_tables:
        rows = []
        for tab in tables_under(doc, stats_tables[slug]):
            for tr in tab.select("tbody tr"):
                cells = tr.find_all("td")
                if len(cells) < 2:
                    continue
                row = {
                    "stat": cells[0].get_text(" ", strip=True), "value": cells[1].get_text(" ", strip=True),
                    "details": " | ".join(c.get_text(" ", strip=True) for c in cells[2:]),
                    "source_url": next((a["href"] for a in tr.select('a[href^="http"]')), ""),
                    "checked": CHECKED,
                }
                rows.append(row)
        if not rows:
            first = doc.find("table")
            rows = [{"stat": row[0], "value": row[1], "details": " | ".join(row[2:]), "source_url": "", "checked": CHECKED}
                    for row in table_rows(first)[1:] if len(row) > 1]
        for row in rows:
            additions["statistics"].append({"article": page["url"], **row})
        if rows:
            csv_file(data / f"{slug}.csv", [list(rows[0]), *[list(row.values()) for row in rows]])
            urls.append(("Download CSV", f"/data/{slug}.csv"))
    download_links(doc, page, urls)


def tool_rows(doc, comment, page):
    slug = page["slug"]
    result = []
    for candidate in re.findall(r'(?m)\{\s*"name"\s*:[^\n}]+\}', comment):
        row = json.loads(candidate)
        result.append(row)
    if slug == "usage-based-billing-platforms":
        pattern = r"(?m)^- ([^|]+)\| (https?://[^ ]+) \| ([^|]+)\| lowob score ([\d.]+)"
        result.extend({"name": n.strip(), "url": u, "price": p.strip(), "lowob_score": float(s), "category": "usage-based billing"}
                      for n, u, p, s in re.findall(pattern, comment))
    comparison = comparison_table(doc)
    rows = table_rows(comparison)
    if slug == "top-5-ai-sdr-tools" and rows:
        for row in rows[1:]:
            if len(row) < 6:
                continue
            vendor = ("HubSpot", "Artisan", "Reply.io", "AiSDR", "Salesforce")[len(result)]
            approval = "yes" if row[3].startswith("Yes") else "partial" if row[3].startswith("Partial") else None
            result.append({"name": row[0], "vendor": vendor, "category": "AI SDR", "channels": row[2],
                           "approval_gate": approval, "approval_gate_detail": row[3],
                           "pricing_model": row[1], "lowob_score": first_score(row[-1])})
    if slug == "web3-community-tools" and rows:
        if rows[0][0].lower() in ("criterion", "dimension", "feature", ""):
            for i, tool in enumerate(rows[0][1:], 1):
                row = {"name": tool, "category": "web3 community"}
                row.update({slugify(r[0]).replace("-", "_"): r[i] for r in rows[1:] if len(r) > i})
                if "galxe" in tool.lower():
                    row.update(status="closing", quest_end="2026-12-05", read_only="2026-12-15", lowob_score=None)
                else:
                    row["lowob_score"] = first_score(row.get("lowob_score", ""))
                result.append(row)
        else:
            for row in rows[1:]:
                if row:
                    result.append({"name": row[0], "category": "web3 community", "lowob_score": first_score(row[-1]),
                                   **({"status": "closing", "quest_end": "2026-12-05", "read_only": "2026-12-15"} if "galxe" in row[0].lower() else {})})
    if "ItemList" in comment and not result:
        score_table = next((table_rows(t) for t in doc.find_all("table")
                            if (r := table_rows(t)) and r[0] and
                            any("score" in s.lower() for s in r[0]) and len(r) > 2), [])
        if score_table:
            index = next(i for i, h in enumerate(score_table[0]) if "score" in h.lower())
            result.extend({"name": r[0], "category": page["meta"].get("hub"), "lowob_score": first_score(r[index])}
                          for r in score_table[1:] if len(r) > index and first_score(r[index]))
        if not result and rows:
            score = next((r for r in rows[1:] if r and "score" in r[0].lower()), [])
            if score:
                result.extend({"name": n, "category": page["meta"].get("hub"), "lowob_score": first_score(s)}
                              for n, s in zip(rows[0][1:], score[1:]))
            elif rows[0][0].lower() in ("tool", "platform", "provider", "product", "vendor"):
                result.extend({"name": r[0], "category": page["meta"].get("hub")} for r in rows[1:] if r)
    unique = {}
    for row in result:
        key = row["name"].lower()
        unique[key] = {**unique.get(key, {}), **row}
    for row in unique.values():
        row.setdefault("checked", CHECKED)
        row["article"] = page["url"]
    return list(unique.values())


def first_score(value):
    match = re.search(r"(?<![\d.])([1-5](?:\.\d+)?)(?:\s*/\s*5|\s*$)", str(value))
    return float(match[1]) if match else None


def set_schema(doc, page, comment, additions):
    if isinstance(page["schema"], dict) and "@graph" in page["schema"]:
        graph = page["schema"]
        article = next(node for node in graph["@graph"] if node["@type"] in ("Article", "NewsArticle"))
        for name in ("datePublished", "dateModified"):
            if not article.get(name):
                article.pop(name, None)
        article["image"] = ORIGIN + page["image"]
        return [graph]
    author = {"@type": "Person", "name": "Chris Wells", "url": ORIGIN + "/about/#chris"}
    publisher = {"@type": "Organization", "name": "lowob", "url": ORIGIN + "/"}
    c = {"@context": "https://schema.org"}
    schema = page["schema"]
    article = schema[0]
    for key in ("datePublished", "dateModified"):
        article.pop(key, None)
    if page["published"]:
        article["datePublished"] = page["published"]
    article.update(author=author, publisher=publisher, image=ORIGIN + page["image"], articleSection=page["function"])
    declared = comment + str(page["meta"].get("schema", ""))
    if "TechArticle" in declared:
        article["additionalType"] = "https://schema.org/TechArticle"
    if "Dataset" in declared or (page["downloads"] and "statistics" in page["slug"]) or page["slug"] == "ai-regulation-tracker":
        links = [u for _, u in page["downloads"] if u.endswith((".csv", ".json"))]
        if page["slug"] != "ai-regulation-tracker":
            links = [*links, "/data/statistics.json"]
        dataset = dict(c, **{"@type": "Dataset", "name": page["title"], "description": page["description"],
                             "url": page["url"], "creator": author, "publisher": publisher,
                             "temporalCoverage": ("2025-09/2026-11" if page["slug"] == "enterprise-ai-adoption-statistics-2026" else
                                                  "2025-07-18/2026-11-16" if page["slug"] == "stablecoin-statistics-2026" else "2024/2026"),
                             "distribution": [{"@type": "DataDownload", "contentUrl": ORIGIN + u,
                                               "encodingFormat": "text/csv" if u.endswith(".csv") else "application/json"} for u in dict.fromkeys(links)]})
        if page["meta"].get("sources"):
            dataset["isBasedOn"] = [s["url"] for s in page["meta"]["sources"]]
        schema.append(dataset)
    if "DefinedTerm" in declared:
        term_match = re.search(r'DefinedTerm\s*\(\s*(?:name )?"([^"]+)"', declared)
        synonym = re.search(r'alternateName "([^"]+)"', declared)
        name = term_match[1] if term_match else re.sub(r"^What (?:is|are) (?:an? )?", "", page["title"], flags=re.I).split("?")[0]
        definition = (doc.select_one("#answer") or doc.find("p")).get_text(" ", strip=True)
        record = {"term": name, "slug": page["slug"], "definition": definition, "url": page["url"], "checked": CHECKED}
        additions["glossary"].append(record)
        schema.append(dict(c, **{"@type": "DefinedTerm", "name": name, "description": definition, "url": page["url"],
                                "inDefinedTermSet": {"@type": "DefinedTermSet", "name": "lowob glossary", "url": ORIGIN + "/data/glossary.json"},
                                **({"alternateName": synonym[1]} if synonym else {})}))
    if "HowTo" in declared:
        how = next((h for h in doc.select("h2") if re.search(r"the step plan|how do you (build|use)|what we.d do", h.get_text(), re.I)), None)
        seq = next((n for n in section_contents(how) if n.name == "ol"), None) if how else None
        if seq:
            steps = [{"@type": "HowToStep", "position": i, "text": node.get_text(" ", strip=True)}
                     for i, node in enumerate(seq.find_all("li", recursive=False), 1)]
            schema.append(dict(c, **{"@type": "HowTo", "name": how.get_text(" ", strip=True), "step": steps, "author": author}))
    rows = tool_rows(doc, comment, page)
    additions["tools"].extend(rows)
    if "ItemList" in declared:
        names = []
        if page["slug"] == "the-5-agent-memory-layers-worth-testing-and-how-to-test-them":
            names = [re.sub(r"^\d+[.)]\s*", "", h.get_text(" ", strip=True))
                     for h in doc.find_all(["h2", "h3"]) if re.match(r"^\d+[.)]\s+", h.get_text(strip=True))][:5]
        if rows or names:
            elements = []
            for r in rows or [{"name": n} for n in names]:
                if r.get("status") == "closing" or r["name"] == "Discord AutoMod":
                    continue
                item = {"@type": "Thing" if names else "SoftwareApplication", "name": r["name"]}
                if r.get("url"):
                    item["url"] = r["url"]
                if r.get("price") == "free":
                    item["offers"] = {"@type": "Offer", "price": 0, "priceCurrency": "USD"}
                if r.get("lowob_score") and "Review" in declared:
                    item["review"] = {"@type": "Review", "author": author, "publisher": publisher,
                                      "reviewRating": {"@type": "Rating", "ratingValue": r["lowob_score"], "bestRating": 5, "worstRating": 1}}
                    if "not hands-on" in declared:
                        item["review"]["reviewBody"] = "Based on vendor documentation and public pricing."
                elements.append({"@type": "ListItem", "position": len(elements) + 1, "item": item})
            schema.append(dict(c, **{"@type": "ItemList", "name": page["title"], "numberOfItems": len(elements), "itemListElement": elements}))
    if page["group"] == "Outlook 2027":
        schema.append(dict(c, **{"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": i, "name": name, "item": url} for i, (name, url) in enumerate(
                [("lowob", ORIGIN + "/"), ("Research", ORIGIN + "/research/"), ("2027 Outlook", ORIGIN + "/research/2027-outlook/"), (page["title"], page["url"])], 1) ]}))
    return schema


def set_meta(doc, key, value, prop=False):
    attr = "property" if prop else "name"
    for tag in doc.head.find_all("meta", attrs={attr: key}):
        tag.decompose()
    if value:
        doc.head.append(doc.new_tag("meta", attrs={attr: key, "content": value}))


def set_head(doc, page, schema):
    doc.title.string = brand(page.get("browser_title") or page["meta"].get("seoTitle") or page["title"])
    doc.select_one('link[rel="canonical"]')["href"] = page["url"]
    for meta, value in {
        "description": page["description"], "author": "Chris Wells", "twitter:title": doc.title.string,
        "twitter:description": page["description"], "twitter:image": ORIGIN + page["image"], "robots": "index, follow",
    }.items():
        set_meta(doc, meta, value)
    for prop, value in {
        "og:title": doc.title.string, "og:description": page["description"], "og:url": page["url"],
        "og:image": ORIGIN + page["image"], "og:image:alt": page.get("image_alt", page["title"]),
        "og:site_name": "lowob", "article:published_time": page["published"], "article:modified_time": None,
    }.items():
        set_meta(doc, prop, value, prop=True)
    doc.select_one('link[type="text/markdown"]')["href"] = page["route"] + "index.md"
    for node in doc.find_all("script", type="application/ld+json"):
        node.decompose()
    for item in schema:
        node = doc.new_tag("script", type="application/ld+json")
        node.string = brand(json.dumps(item, ensure_ascii=False)).replace("<", "\\u003c")
        doc.head.append(node)
    if not doc.head.select_one('link[href^="/assets/handoff-review.css"]'):
        doc.head.append(doc.new_tag("link", rel="stylesheet", href="/assets/handoff-review.css?v=citation-wrap-20261129"))
    if not doc.body.select_one('script[src="/assets/handoff-article.js"]'):
        doc.body.append(doc.new_tag("script", src="/assets/handoff-article.js", defer=""))


def social_image(dist, page, img_alts):
    slug = page["slug"]
    if page.get("image"):
        return
    if page["group"] == "Outlook 2027":
        page["image"] = f"/assets/social/{slug}.png"
        page["image_alt"] = img_alts.get(page["image"], page["title"])
    elif page["kind"] == "news":
        page["image"] = f"/news/cards/{page['news']['id']}.png"
    else:
        page["image"] = page["route"] + "share.png"
        if page["group"] != "Refresh":
            card(dist / page["image"].strip("/"), page["function"] or "lowob research", page["title"])


def related_links(article, page, titles, doc):
    for href in page["meta"].get("related", []):
        if href.startswith(ORIGIN + "/"):
            href = urlsplit(href).path
        title = titles.get(href)
        if title:
            yield f'<a class="toc-featured-link" href="{escape(href)}"><span class="toc-featured-title">{escape(title)}</span></a>'
    if not page["meta"].get("related"):
        existing = doc.select(".research-related a, .archive-related a")
        for link in existing[:3]:
            if "href" in link.attrs:
                yield f'<a class="toc-featured-link" href="{escape(link["href"])}"><span class="toc-featured-title">{escape(link.get_text(" ", strip=True))}</span></a>'


def render_article(site, dist, page, template, titles, live_dates, additions, image_alts):
    old, published = load_original(site, page, live_dates)
    page["published"] = published
    doc = soup(str(old) if old and old.select_one(".preview-toc") else template)
    page_dir = dist / page["route"].strip("/")
    page_dir.mkdir(parents=True, exist_ok=True)
    comments = "\n".join(re.findall(r"<!--(.*?)-->", page["raw"], re.S))
    page["body"] = brand(remove_comments(page["raw"])).strip() + "\n"
    if page["slug"] == "what-is-a-marketing-funnel":
        source_section = old.select_one(".kol-sources, .archive-sources")
        links = [a["href"] for a in source_section.select("a[href^='https://']")][:4]
        placeholder = page["url"] + "#keep-existing-source-link"
        if len(links) != 4 or page["body"].count(placeholder) != 4:
            raise ValueError("Marketing funnel source links do not match the baseline")
        parts = page["body"].split(placeholder)
        page["body"] = "".join(part + link for part, link in zip(parts, [*links, ""]))
        page["schema"][0]["citation"] = links
    body = render_markdown(page["body"])
    add_figures(body, dist, page, comments)
    style_body(body, page, old)
    page["downloads"] = []
    article_assets(body, dist, page, additions)
    social_image(dist, page, image_alts)
    schema = set_schema(body, page, comments, additions)
    set_head(doc, page, schema)
    if page.get("batch3"):
        doc.select_one('meta[name="robots"]')["content"] = "noindex, nofollow, noarchive"
        doc.select_one('link[href^="/assets/handoff-review.css"]')["href"] = "/assets/handoff-review.css?v=batch3-controls-20261129"
        doc.head.append(doc.new_tag("link", rel="stylesheet", href="/assets/lowob-actions.css?v=20261129"))
        if cta := page["meta"].get("cta"):
            href = urlsplit(cta["url"]).path
            link = doc.new_tag("a", href=href, attrs={"class": "lowob-action lowob-action-primary"})
            link.string = cta["label"]
            block = doc.new_tag("p", attrs={"class": "handoff-end-action"})
            block.append(link)
            body.append(block)
    article = doc.select_one(".research-article")
    if "bo-article" not in article["class"]:
        article["class"].append("bo-article")
    article["data-handoff-article"] = ""
    if page.get("batch3"):
        article["data-handoff-batch"] = "3"
    article.find("h1").string = page["title"]

    words = len(re.findall(r"\b[^\W_]+\b", body.get_text(" ", strip=True)))
    label = brand(page["meta"].get("type", "2027 Outlook").split(" (")[0]).capitalize()
    rubrics = {"research": f'<a href="/research/"><b>lowob</b> RESEARCH</a>', "news": '<a href="/news/">News Desk</a>'}
    stamp = '<span class="handoff-review-tag">Publication pending</span>'
    if published:
        day = date.fromisoformat(published)
        stamp = f'<time datetime="{published}">{day.strftime("%-d %B %Y")}</time>'
    event = page["meta"].get("event_date")
    if event:
        day = date.fromisoformat(str(event))
        stamp += f' · Event <time datetime="{day}">{day.strftime("%-d %B %Y")}</time>'
    if page.get("batch3"):
        checked = date.fromisoformat(str(page["meta"].get("checked") or page["meta"]["dataAsOf"]))
        stamp += f' · Checked <time datetime="{checked}">{checked:%-d %b %Y}</time>'
    meta = (f'<p class="bo-series"><span>{escape(label)}</span>{rubrics[page["kind"]]}</p>'
            '<span class="byline-by">By <a href="/about/#chris"><strong>Chris Wells</strong></a></span>'
            f'<span class="byline-from">From {rubrics[page["kind"]]} · {stamp} · {max(1, round(words / 220))}-minute read'
            f'{(" · " + escape(page["function"])) if page["function"] else ""}</span>')
    meta_doc = article.select_one(".research-article-meta")
    meta_doc.clear()
    meta_doc.extend(list(soup(meta).contents))

    headlines = [h for h in body.find_all("h2") if h.get("id")]
    toc = "".join(f'<li><a href="#{escape(h["id"])}">{escape(h.get_text(" ", strip=True))}</a></li>' for h in headlines)
    recs = "".join(related_links(article, page, titles, body))
    toc_doc = article.select_one(".preview-toc")
    back = "/news/" if page["kind"] == "news" else "/research/#all"
    toc_doc.clear()
    toc_doc.extend(list(soup(
        f'<a class="toc-all-research" href="{back}">{"All News" if page["kind"] == "news" else "All Research"}</a>'
        f'<div class="toc-scroll-region" role="region" tabindex="0" aria-label="Scrollable content list">'
        f'<h2>Content List</h2><ol>{toc}</ol>{("<section class=\"toc-featured-links\"><h3>Related reading</h3>" + recs + "</section>") if recs else ""}</div>'
    ).contents))
    compare = comparison_table(body)
    if compare and (anchor := body.select_one("a#compare:not([href])")):
        empty_markup = anchor.parent if anchor.parent.name == "p" and not anchor.parent.get_text(strip=True) else anchor
        empty_markup.decompose()
        compare["id"] = "compare"
    sidebar = article.select_one(".research-article-body")
    sidebar.clear()
    sidebar.extend(list(body.contents))
    if following := doc.select_one(".research-article-next"):
        if page["group"] == "Outlook 2027":
            href, title = "/research/2027-outlook/", "2027 Outlook"
        else:
            href, title = back, ("News Desk" if page["kind"] == "news" else "Explore more research")
        following["href"] = href
        following.select_one("h2").string = title
        if p := following.find("p"):
            p.decompose()
    for t in doc.select(".research-article-body table"):
        if t.parent.get("class") == ["article-table-scroll"]:
            continue
        box = doc.new_tag("div", attrs={"class": "article-table-scroll", "tabindex": "0", "role": "region", "aria-label": "Scrollable table"})
        t.wrap(box)
        for th in t.select("thead th"):
            th["scope"] = "col"
        for tr in t.select("tbody tr"):
            cell = tr.find(["td", "th"])
            if cell and re.search(r"^lowob score$|^total$|^status$", cell.get_text(strip=True), re.I):
                tr["class"] = [*tr.get("class", []), "handoff-highlight-row"]
        if t.get("id") == "compare" or t.find_parent(id="compare"):
            box["class"].append("handoff-compare")
            if page["slug"] == "web3-community-tools":
                for row in t.select("tr"):
                    cs = row.find_all(["th", "td"], recursive=False)
                    if len(cs) > 2:
                        cs[2]["class"] = ["handoff-closing-cell"]
                        if cs[2].name == "th":
                            badge = doc.new_tag("small")
                            badge.string = "Closing"
                            cs[2].append(badge)
    target = page_dir / "index.html"
    source = doc.decode(formatter="minimal")
    head, ending, rest = source.partition("</head>")
    target.write_text(re.sub(r"[ \t]+(?=\n)", "", head) + ending + rest)
    return target


def copy_source_assets(handoff, dist):
    shutil.copytree(handoff / OUTLOOK / "public/assets", dist / "assets", dirs_exist_ok=True)
    data = dist / "data"
    data.mkdir(exist_ok=True)
    ready = handoff / "02-new-pages-batch-1" / "data"
    for item in ready.iterdir():
        if item.is_file():
            shutil.copyfile(item, data / item.name)
    with (handoff / OUTLOOK / "data/image-rights-2027-wave.csv").open() as stream:
        rows = list(csv.DictReader(stream))
    return {"/" + r.get("path", r.get("file", "")).removeprefix("public/").lstrip("/"): r.get("alt_text", r.get("alt", "")) for r in rows}


def mirror(page):
    meta = [
        f"Source: {page['url']}", f"Publisher: lowob ({ORIGIN}/)", "Author: Chris Wells",
        f"Published: {page['published']}" if page["published"] else "",
        f"Event: {page['meta']['event_date']}" if page["meta"].get("event_date") else "",
        f"Function: {page['function']}" if page["function"] else "",
        f"Research checked: {page['meta'].get('checked', page['meta'].get('dataAsOf', CHECKED))}",
    ]
    downloads = "".join(f"- [{t}]({ORIGIN}{link})\n" for t, link in page["downloads"])
    content = re.sub(r"^# [^\n]+\n+", "", page["body"], count=1, flags=re.M)
    return (f"# {page['title']}\n\n" + "\n".join(x for x in meta if x) +
            f"\n\n> Summary: {page['description']}\n\n{content.rstrip()}\n" +
            (f"\n## Files\n\n{downloads}" if downloads else ""))
