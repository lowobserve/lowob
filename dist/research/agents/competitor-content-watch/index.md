# How to watch competitors' content with AI (a weekly report)

Source: https://lowob.com/research/agents/competitor-content-watch/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Copy a skill that compares weekly snapshots of rivals' public pages and reports what is new, changed or removed, with a short labeled read.

**To watch competitors' content, take a dated snapshot of their public blog or resource pages each week, compare it with the last one, and report what's new, changed or removed, labeling any read of what it means as inference.** You should be able to read the report in five minutes, and it ends with at most three options for a person to choose from. It never copies their text.

**IN SHORT:** The point isn't to copy a rival. You want to know what they published, what they quietly changed and what they took down, and a snapshot of titles, headings and dates is enough for that. A good report also keeps what you saw separate from what you're guessing.

## Key facts

| Fact | Detail |
| --- | --- |
| Firecrawl change tracking | Compares each scrape with the last for the same URL and labels it new, same, changed or removed (field `changeStatus`). Markdown format is required; git-diff mode adds no credits and JSON mode costs 5 credits a page ([Firecrawl docs](https://docs.firecrawl.dev/features/change-tracking)) |
| Google Alerts | Emails you when new results for a topic appear. The page doesn't say whether it is free ([Google](https://support.google.com/websearch/answer/4815696)) |
| robots.txt | It is not a way to keep a page out of Google (use noindex); Google reads at most 500 KiB; path rules are case-sensitive (page updated December 4, 2026) ([Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt)) |
| Google's crawlers | Its common crawlers always respect robots.txt for automatic crawls (page updated June 12, 2026) ([Google](https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers)) |
| llms.txt | A proposal, not a standard: a Markdown file at /llms.txt that lists a site's pages ([llmstxt.org](https://llmstxt.org/)) |
| Site terms | Not researched by **lowob** as of December 20, 2026. Check each site's terms yourself |

## Copy the skill and try it

### Want this? Copy this skill

If you want a weekly look at what your competitors publish, copy this skill. It compares this period's snapshot of their public pages (titles, headings, dates, page list) with the last one, reports what's new, changed or removed, and separates what you saw from what you're inferring. It never copies their text.

```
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
```

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `competitor-content-watch`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/competitor-content-watch/SKILL.md` in a project, or `~/.claude/skills/competitor-content-watch/SKILL.md` for every project, then type `/competitor-content-watch` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste last period's snapshot and this period's snapshot, then: "Report what is new, changed or removed."

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. The snapshots are made up (a sample).

Input:

```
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

```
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

There are two things to notice. "May signal" is labeled as inference, and the skill doesn't over-read the removal, since a page vanishing from an index could mean almost anything.

### Make it yours

1. Keep the watch list small: up to five competitor sites, with one page to watch on each.
2. Add "our matching page" to each row so the "Your move" line can be specific.
3. Run it weekly or monthly, and keep dated snapshots in a folder.
4. Add the names of your rivals' blog sections to the `description` ([Agent Skills specification](https://agentskills.io/specification)).

### When it goes wrong

The usual failure is reading one change as a strategy. The skill labels every signal "inference" and caps them at three. Add one line if it still drifts: "Never call a single change a strategy."

## What should you watch?

Watch the pages that show what a rival is publishing, such as a blog index, a resources page or a sitemap. Up to five sites is plenty, with one page to watch on each. Picking whom to watch is a separate job, and **lowob** would start with its page on [a competitor map built from lost deals, not logos](https://lowob.com/research/a-competitor-map-built-from-lost-deals-not-logos/). This guide only covers content, and pricing watches are their own topic.

## How do you take a snapshot?

For each URL, record the title, the H1, the H2s, the date shown and the date you looked, and that's all you need. Don't store or reproduce their body text. You can paste this in by hand for a small list, or let a fetch tool do it. Reading public pages is the normal case, but respect robots.txt and each site's terms, and never log in or get around a block. This is general information, not legal advice. Ask a lawyer about anything beyond reading public pages.

## How do you compare two snapshots?

Line up the URLs. A page is new if its URL wasn't in the last snapshot, changed if the same URL has a different title, H1, H2s or date, and removed if it's gone. The first run is only a baseline, so the skill says so and stops.

![A weekly snapshot becomes a five-minute report](https://lowob.com/assets/agents/competitor-content-watch-1.svg)

A weekly snapshot becomes a five-minute report

Text version of this visual

1. Trigger: Weekly schedule
2. Tool call: Take snapshots of public pages: Read only
3. Agent step: Compare with last time
4. Agent step: Report new, changed, removed
5. Person approves: You decide the move
6. Output: One-page report

## What counts as a signal and what is inference?

What you saw is a fact, like a URL appearing, a title changing or a date moving. What it means is a guess, and the skill has to say so. In the sample above, "they are building around AI-credit questions" is inference from one new page, and it could easily be a one-off. Keep a log across a few weeks before you call anything a pattern.

## Which tools can automate the capture?

Firecrawl's change tracking does the comparing for you. It checks each scrape against the last one for the same URL and labels it new, same, changed or removed ([Firecrawl docs](https://docs.firecrawl.dev/features/change-tracking)). It needs Markdown format, which costs the usual one credit a page, and its JSON mode costs 5 credits a page. The [free plan](https://lowob.com/synapse/tools/firecrawl/) gives you 1,000 credits a month.

That's plenty for a watch list this size. Five sites with one page each, checked every Monday, comes to 25 credits in a five-Monday month, or 125 in JSON mode. Even if you also scraped ten articles a week to get their H1s and H2s, you'd add 50 credits, or 250 in JSON mode. So you'd only need the $19 plan if you use Firecrawl for other work too, and if you're watching just one or two sites, pasting the snapshot in by hand is quick enough that you may not need a tool at all.

Google Alerts will email you when new results for a topic appear, but that isn't a page-by-page change report ([Google](https://support.google.com/websearch/answer/4815696)). Its help page doesn't list a price.

From groundcontrol by **lowob**, read December 20, 2026: Firecrawl's first paid plan is $19 a month ($16 billed yearly), Apify is $19 a month, Jina Reader has a free plan with the paid price not published, Semrush is from $139 a month, Ahrefs is $29 a month and Claude is $20 a month or $17 on annual billing ($200). See [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/), [Firecrawl](https://lowob.com/synapse/tools/firecrawl/), [Semrush](https://lowob.com/synapse/tools/semrush/) and [Ahrefs](https://lowob.com/synapse/tools/ahrefs/).

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/competitor-content-watch-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model compares and reports.
2. Instructions, used. The watch list and your page list.
3. Skills, used. competitor-content-watch
4. Tools, used. A fetch or crawl tool takes snapshots (read only).
5. Memory, used. Last period's snapshot.

## What are the limits and rules?

The skill sticks to public pages and short notes, and a person decides what happens. It never logs in, bypasses a block or copies text, and it quotes at most one short fact, with attribution. If a rival's page is behind a script that hides the text, have it say "not reached" and move on.

## How do you turn the report into a decision?

Picture Quillmoor, a made-up 12-person firm, where the marketing lead reads the five-minute report each Monday and picks at most one move, which is to write, update or ignore. That's **lowob**'s rule of thumb, because a report that triggers five projects a week is likely to get ignored before long. If you want to see what a rival's new page is up against, run it through **lowob**'s [content-gap skill](https://lowob.com/research/agents/find-content-gaps-against-the-results-page/).

## Where does a person step in?

A person decides what to do with the report, and all the agent does is read public pages and write the report.

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/competitor-content-watch-4.svg)

The agent watches public pages; a person decides

Text version of this visual

1. Runs alone: Read public pages: Read only
2. Runs alone: Compare and report: Shows its work
3. Needs a person: Decide what to write or update: Marketing lead
4. Never: Log in or bypass a block: Terms and trust
5. Never: Copy their text: Originality
6. Rule: Public pages, short notes, a person decides.

## What we'd do

1. Write down up to five rival sites, the page to watch on each, and the page of yours that matches it.
2. Take a baseline snapshot this week and file it with the date.
3. Take the second snapshot next week and run the skill.
4. Read the report, and pick at most one move.
5. Keep the dated snapshots for a month before you trust any pattern.
6. Want a weekly competitor content report your team acts on? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is it legal to watch competitors' public pages?

It depends on the site's terms, where you are and how you collect the pages, so there's no blanket yes. Reading public pages yourself is usual, but check each site's terms and robots.txt before you automate it, and ask a lawyer about anything beyond that. This is general information, not legal advice.

### Can a tool do it automatically?

Yes. Firecrawl's change tracking, for example, labels pages new, same, changed or removed.

### Is Google Alerts enough?

It'll email you new results for a topic, but it isn't a page-by-page change report.

### How often should I run it?

Run it weekly or monthly, and treat the first run as your baseline.

In this series · **lowob** AGENTS · Module 3: SEO and AI search skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to analyze Search Console data with AI (copy this skill)](https://lowob.com/research/agents/analyze-search-console/) SEO and AI search skills
- [How to cluster Search Console queries into topics with AI](https://lowob.com/research/agents/cluster-queries-into-topics/) SEO and AI search skills
- [How to find content gaps against the results page with AI](https://lowob.com/research/agents/find-content-gaps-against-the-results-page/) SEO and AI search skills
- [How to run an on-page SEO audit with AI (12 checks)](https://lowob.com/research/agents/on-page-seo-audit/) SEO and AI search skills
- [How to check your sitemap and canonicals with AI (technical SEO)](https://lowob.com/research/agents/technical-seo-audit-crawl-canonicals-sitemaps/) SEO and AI search skills
- [How to write schema markup with AI (JSON-LD, tested)](https://lowob.com/research/agents/write-schema-markup/) SEO and AI search skills
- [How to write meta titles and descriptions in bulk with AI](https://lowob.com/research/agents/write-meta-titles-and-descriptions/) SEO and AI search skills
- [How to suggest internal links with AI (find orphans first)](https://lowob.com/research/agents/suggest-internal-links/) SEO and AI search skills
- [How to track AI answer citations (ChatGPT, Perplexity, AI Overviews)](https://lowob.com/research/agents/track-ai-answer-citations/) SEO and AI search skills
- [How to make your pages readable by AI agents (without the llms.txt hype)](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/) SEO and AI search skills
- [How to refresh decaying pages with AI (diagnose first)](https://lowob.com/research/agents/refresh-decaying-pages/) SEO and AI search skills

## Next move

Take the baseline snapshot for one competitor this week, and bring it to a call with the page of yours it competes with.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-competitor-content-watch) Starts with a free one-hour consultation.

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

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to watch competitors' content with AI (a weekly report). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/competitor-content-watch/](https://lowob.com/research/agents/competitor-content-watch/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the size of Firecrawl's free plan and how many credits a five-site watch list uses.
- December 23, 2026: Updated where to upload a skill in Claude.
- December 20, 2026: First published.
