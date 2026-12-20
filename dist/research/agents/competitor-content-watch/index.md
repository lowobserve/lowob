# How to watch competitors' content with AI (a weekly report)

Source: https://lowob.com/research/agents/competitor-content-watch/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Copy a skill that compares weekly snapshots of rivals' public pages and reports what is new, changed or removed, with a short labeled read.

<section id="answer">

**To watch competitors' content, take a dated snapshot of their public blog or resource pages each week, compare it with the last, and report what is new, changed or removed, labeling any read of what it means as inference.** The report should take five minutes to read and end with at most three options for a person to choose from. It never copies their text.

</section>

**IN SHORT:** You aren't trying to copy a rival. You want to know what they published, what they quietly changed and what they took down. A snapshot of titles, headings and dates is enough, and a good report keeps what you saw separate from what you guess.

## Key facts

| Fact | Detail |
|---|---|
| Firecrawl change tracking | Compares each scrape with the last for the same URL and labels it new, same, changed or removed (field `changeStatus`). Markdown format is required; git-diff mode adds no credits and JSON mode costs 5 credits a page ([Firecrawl docs](https://docs.firecrawl.dev/features/change-tracking)) |
| Google Alerts | Emails you when new results for a topic appear. The page doesn't say whether it is free ([Google](https://support.google.com/websearch/answer/4815696)) |
| robots.txt | It is not a way to keep a page out of Google (use noindex); Google reads at most 500 KiB; path rules are case-sensitive (page updated December 4, 2026) ([Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt)) |
| Google's crawlers | Its common crawlers always respect robots.txt for automatic crawls (page updated June 12, 2026) ([Google](https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers)) |
| llms.txt | A proposal, not a standard: a Markdown file at /llms.txt that lists a site's pages ([llmstxt.org](https://llmstxt.org/)) |
| Site terms | Not researched by **lowob** as of December 20, 2026. Check each site's terms yourself |

## The opening five

### Want this? Copy this skill

Want a weekly look at what your competitors publish? Copy this skill. It compares this period's snapshot of their public pages (titles, headings, dates, page list) with the last one, reports what is new, changed or removed, and separates what you saw from what you infer. It never copies their text.

````markdown
---
name: competitor-content-watch
description: "Compares a dated snapshot of a competitor's public pages (titles, headings, publish or update dates, page list) with the last snapshot and reports what is new, changed or removed, with a short read on what it may signal for your own content plan. Reads public pages only and never copies their text. Use for competitor content monitoring, a weekly or monthly content watch, or checking what rivals published."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
---
# Competitor content watch

## Input
1. The watch list: up to 5 competitor sites, each with a page to watch (a blog index, resources page or sitemap).
2. This period's snapshot: for each page, the URL, title, H1, H2s and visible date (pasted or fetched from public pages).
3. Last period's snapshot, if there is one.

## Step 1: Store the snapshot
Record per URL: title, H1, H2s, date shown, snapshot date. Keep your own short notes. Do not store or reproduce their body text.

## Step 2: Compare with last time
- **New:** URLs not in the last snapshot.
- **Changed:** same URL with a different title, H1, H2s or date.
- **Removed:** URLs gone.
- If there is no earlier snapshot, say "baseline only" and stop after Step 1.

## Step 3: Read it
For each new or changed item: the topic, the likely query it targets (as a guess, labeled), and whether you already have a page on it (the user supplies their page list).
Separate what you saw from what you infer.

## Step 4: Output
1. Date and sources.
2. Table: competitor / URL / new, changed or removed / what changed.
3. "What it may signal": at most 3 points, each labeled "inference".
4. "Your move": at most 3 options (write, update, ignore), each for a person to decide.

## Rules
Public pages only. Respect robots.txt and each site's terms. Never log in, bypass a block or copy text. One short fact quote at most, with attribution.
````

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `competitor-content-watch`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/competitor-content-watch/SKILL.md` in a project, or `~/.claude/skills/competitor-content-watch/SKILL.md` for every project, then type `/competitor-content-watch` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste last period's snapshot and this period's snapshot, then: "Report what is new, changed or removed."

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. The snapshots are made up (a sample).

Input:

```text
Last (2026-12-06), Competitor A blog index:
/guide-pricing | "Pricing guide" | updated 2026-09-01
/guide-onboarding | "Onboarding guide" | 2026-10-10
/news-q3 | "Q3 update" | 2026-10-05

This (2026-12-20):
/guide-pricing | "Pricing guide for 2027" | updated 2026-12-15
/guide-onboarding | "Onboarding guide" | 2026-10-10
/guide-ai-credits | "How AI credits work" | 2026-12-18
```

Output:

```text
Competitor A, 2026-12-06 to 2026-12-20 (sample data)
| URL | Status | What changed |
|---|---|---|
| /guide-ai-credits | New | "How AI credits work", dated 2026-12-18 |
| /guide-pricing | Changed | Title now "Pricing guide for 2027"; date 2026-09-01 -> 2026-12-15 |
| /news-q3 | Removed | No longer on the index |
| /guide-onboarding | Same | |

What it may signal (inference): they are building around AI-credit questions; they refreshed pricing for the new year.
Your move (a person decides): write or update our AI-credit page if we don't have a strong one; check our pricing page's date; ignore the removal.
```

Two things to notice. "May signal" is labeled inference, and the removal isn't over-read. A page vanishing from an index could mean almost anything.


### Make it yours

1. Keep the watch list small: up to five competitor pages.
2. Add "our matching page" to each row so the "Your move" line can be specific.
3. Run it weekly or monthly, and keep dated snapshots in a folder.
4. Add the names of your rivals' blog sections to the `description` ([Agent Skills specification](https://agentskills.io/specification)).

### When it goes wrong

The usual failure is reading one change as a strategy. The skill labels every signal "inference" and caps them at three. Add one line if it still drifts: "Never call a single change a strategy."

## What should you watch?

Watch the pages that show what a rival is publishing: a blog index, a resources page or a sitemap. Up to five sites is plenty. Picking whom to watch is a separate job; **lowob**'s page on [a competitor map built from lost deals, not logos](https://lowob.com/research/a-competitor-map-built-from-lost-deals-not-logos/) is where **lowob** would start. This piece covers content only. Pricing watches are their own topic.

## How do you take a snapshot?

Record, for each URL, the title, the H1, the H2s, the date shown and the date you looked. That's it. Don't store or reproduce their body text. You can paste this by hand for a small list, or let a fetch tool do it. Reading public pages is the normal case, but respect robots.txt and each site's terms, and never log in or get around a block. This is general information, not legal advice. Ask a lawyer about anything beyond reading public pages.

## How do you compare two snapshots?

Line up the URLs. New means the URL wasn't in the last snapshot. Changed means the same URL has a different title, H1, H2s or date. Removed means it's gone. The first run is a baseline only: the skill says so and stops.

Visual: A weekly snapshot becomes a five-minute report

1. Trigger: Weekly schedule
2. Tool call: Take snapshots of public pages: Read only
3. Agent step: Compare with last time
4. Agent step: Report new, changed, removed
5. Person approves: You decide the move
6. Output: One-page report

## What counts as a signal and what is inference?

What you saw is a fact: a URL appeared, a title changed, a date moved. What it means is a guess, and the skill must say so. In the sample above, "they are building around AI-credit questions" is inference from one new page. It could be a one-off. Keep a log across a few weeks before you call anything a pattern.

## Which tools can automate the capture?

Firecrawl's change tracking does the comparing for you: it compares each scrape with the last for the same URL and labels it new, same, changed or removed ([Firecrawl docs](https://docs.firecrawl.dev/features/change-tracking)). It needs Markdown format, and its JSON mode costs 5 credits a page. **lowob** hasn't confirmed the size of any free tier.

Google Alerts emails you when new results for a topic appear, but that's not a page-by-page change report ([Google](https://support.google.com/websearch/answer/4815696)). The page doesn't say what it costs.

From groundcontrol by **lowob**, read December 20, 2026: Firecrawl is $19 a month ($16 billed yearly), Apify is $19 a month, Jina Reader has a free plan with the paid price not published, Semrush is from $139 a month, Ahrefs is $29 a month and Claude is $20 a month or $17 on annual billing ($200). See [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/), [Firecrawl](https://lowob.com/synapse/tools/firecrawl/), [Semrush](https://lowob.com/synapse/tools/semrush/) and [Ahrefs](https://lowob.com/synapse/tools/ahrefs/).

Visual: The five parts of this agent

1. Model, used. A chat model compares and reports.
2. Instructions, used. The watch list and your page list.
3. Skills, used. competitor-content-watch
4. Tools, used. A fetch or crawl tool takes snapshots (read only).
5. Memory, used. Last period's snapshot.

## What are the limits and rules?

Public pages only, short notes, and a person decides. The skill never logs in, bypasses a block or copies text. It quotes at most one short fact, with attribution. If a rival's page is behind a script that hides the text, say "not reached" and move on.

## How do you turn the report into a decision?

Picture Quillmoor, a made-up 12-person firm. Its marketing lead reads the five-minute report each Monday and picks at most one move: write, update or ignore. That's **lowob**'s rule of thumb. A report that triggers five projects a week gets ignored by week three. To see what a rival's new page is up against, run it through **lowob**'s content-gap skill ([coming soon](https://lowob.com/research/agents/find-content-gaps-against-the-results-page/)).

## Where does a person step in?

A person decides what to do with the report. The agent only reads public pages and writes.

Visual: The agent watches public pages; a person decides

1. Runs alone: Read public pages: Read only
2. Runs alone: Compare and report: Shows its work
3. Needs a person: Decide what to write or update: Marketing lead
4. Never: Log in or bypass a block: Terms and trust
5. Never: Copy their text: Originality
6. Rule: Public pages, short notes, a person decides.

## What we'd do

1. Write down up to five rival pages to watch, and the page of yours that matches each.
2. Take a baseline snapshot this week and file it with the date.
3. Take the second snapshot next week and run the skill.
4. Read the three-part report, and pick at most one move.
5. Keep the dated snapshots for a month before you trust any pattern.
6. Want a weekly competitor content report your team acts on? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is it legal to watch competitors' public pages?

Reading public pages is usual, but check each site's terms and robots.txt. This is general information, not legal advice.

### Can a tool do it automatically?

Yes. Firecrawl's change tracking, for example, labels pages new, same, changed or removed.

### Is Google Alerts enough?

It emails you new results for a topic. It isn't a page-by-page change report.

### How often should I run it?

Weekly or monthly. The first run is a baseline.

## Sources

- [Firecrawl: change tracking](https://docs.firecrawl.dev/features/change-tracking)
- [Google Alerts help](https://support.google.com/websearch/answer/4815696)
- [Google: robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt)
- [Google: crawler overview](https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers)
- [llmstxt.org](https://llmstxt.org/)
- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Map Competitors From the Deals You Lost](https://lowob.com/research/a-competitor-map-built-from-lost-deals-not-logos/)
- [The Best Web Scraping and Document Parsing Tools for AI in 2027](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/)
- [Firecrawl Review (2027)](https://lowob.com/synapse/tools/firecrawl/)
- [Semrush Review (2027)](https://lowob.com/synapse/tools/semrush/)
- [Ahrefs Review (2027)](https://lowob.com/synapse/tools/ahrefs/)
