# How to cluster Search Console queries into topics with AI

Source: https://lowob.com/research/agents/cluster-queries-into-topics/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Distribution

> Summary: Copy a skill that groups Search Console queries into topics, totals clicks and impressions, and gives each cluster one action, with an 11-query example.

**To cluster Search Console queries, you group them by the question behind them, total the clicks and impressions for each group, work out an impression-weighted average position, and give every cluster one action, which is improve, merge, write new, or leave. The skill below does the grouping and the math from a CSV export, and it checks its own totals against your file.**

**IN SHORT:** A flat list of queries doesn't tell you much. Once they're grouped into topics, you can see which page should own each one and what to do next, and then a person picks the action and edits the site.

## Want this? Copy this skill

If you want your Search Console queries grouped into topics with one clear action each, this is the skill for it. It groups queries by meaning and intent, totals clicks and impressions, computes impression-weighted position and CTR, maps each cluster to a page, and recommends improve, merge, new page or leave.

```
---
name: cluster-search-console-queries
description: "Clusters Google Search Console (or Bing Webmaster Tools) query exports by topic and intent, totals clicks and impressions, computes impression-weighted average position and CTR per cluster, maps clusters to existing pages, and recommends one action each (improve, merge, new page, leave). Use when analyzing GSC data, planning content from search queries, or finding quick SEO wins."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/cluster-search-console-queries/
---
# Cluster Search Console queries

## Step 1: Read the export
Expect columns like query, clicks, impressions, CTR, position. If there is a page column, use it. If the user also lists their site's pages, use those for mapping. Say how many rows you received. A Search Console export holds at most 1,000 rows, so say if you hit that cap.

## Step 2: Cluster
Group queries that a single page could fully answer. Use meaning and intent, not just shared words ("crm pricing per user" and "hubspot vs attio" are both comparison intent). Give each cluster:
- a plain name,
- an intent: learn, compare, decide, do, or brand,
- its queries.
Put leftovers in "Unclustered". Every row goes in exactly one cluster.

## Step 3: Do the math, carefully
Per cluster: total clicks, total impressions, CTR (clicks / impressions), and **impression-weighted** average position (sum of position x impressions, divided by total impressions). Round position to one decimal. Show a grand total row and check it equals the sum of the input rows. If it doesn't, find the error before answering.

## Step 4: Recommend
For each cluster, one action:
- **Improve:** average position 4 to 15 with real impressions. Say which page and what to change (title, answer-first section, missing subtopic).
- **New page:** no page clearly owns it.
- **Merge:** two pages split the same cluster.
- **Leave:** already strong or too small to matter.
Rank the actions by likely gain (impressions x room to climb).

## Output
1. Cluster table: name, intent, queries, clicks, impressions, CTR, avg position, owner page, action.
2. Top three actions in plain sentences.
3. Any caveats (small numbers, date range, missing page data).
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `cluster-search-console-queries`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that ([Anthropic](https://support.claude.com/en/articles/12512180)). Custom skills need code execution turned on. The free plan can upload them too, and menu names move.
- **Claude Code:** save it to `.claude/skills/cluster-search-console-queries/SKILL.md` in a project, or `~/.claude/skills/cluster-search-console-queries/SKILL.md` for every project. Then type `/cluster-search-console-queries` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.
- **First message:** Attach the Queries.csv export (and a list of your page URLs), then write: "Cluster these queries."

## What you should see

**lowob** ran the skill on the small sample below on December 20, 2026, following its text exactly. The queries are sample data and not **lowob**'s own export. Your assistant's wording will differ, and it hasn't yet been rerun in every app.

```
query,clicks,impressions,position
crm for small business,40,2100,8.2
best crm for small teams,22,1500,9.6
small business crm free,9,900,12.1
how to choose a crm,15,600,6.4
crm vs spreadsheet,6,450,11.0
spreadsheet to crm migration,2,120,14.3
what is a sales pipeline,30,800,4.1
sales pipeline stages,18,1100,7.7
pipeline stages b2b,3,300,15.2
crm pricing per user,5,700,13.5
hubspot vs attio,4,350,10.8
```

And the output:

```
Received 11 rows.

| Cluster | Intent | Queries | Clicks | Impr. | CTR | Avg pos. | Owner page | Action |
|---|---|---|---|---|---|---|---|---|
| Choosing a small-business CRM | decide | crm for small business; best crm for small teams; small business crm free; how to choose a crm | 86 | 5,100 | 1.7% | 9.1 | /crm-basics/ | Improve |
| Sales pipeline basics | learn | what is a sales pipeline; sales pipeline stages; pipeline stages b2b | 51 | 2,200 | 2.3% | 7.4 | /blog/sales-pipeline/ | Improve |
| CRM pricing and comparisons | compare | crm pricing per user; hubspot vs attio | 9 | 1,050 | 0.9% | 12.6 | none | New page |
| Moving off a spreadsheet | do | crm vs spreadsheet; spreadsheet to crm migration | 8 | 570 | 1.4% | 11.7 | /crm-basics/ (partial) | Improve (add a section) |
| Total | | 11 queries | 154 | 8,920 | 1.7% | | | |

Check: totals match the input (154 clicks, 8,920 impressions).

Top three actions
1. /crm-basics/ sits around position 9 for the biggest cluster (5,100 impressions). Retitle it toward "how to choose a CRM for a small team", open with a direct answer, and add a short section on free plans, since "small business crm free" ranks worst in the cluster (12.1).
2. /blog/sales-pipeline/ already ranks 4.1 for "what is a sales pipeline" but 7.7 for "sales pipeline stages" (1,100 impressions). Add a clear stages section with a table, and a B2B example for "pipeline stages b2b" (15.2).
3. No page owns pricing and comparisons (1,050 impressions, 0.9% CTR). A vendor-neutral "CRM pricing per user, compared" page fits the intent.

Caveats: three months of data and small click counts; the spreadsheet cluster (570 impressions) could be a section of /crm-basics/ rather than its own page.
```

![A real before and after for this skill.](https://lowob.com/assets/agents/cluster-queries-into-topics-3.svg)

A flat query list becomes a topic plan

Text version of this visual

1. Before (Flat list): A flat list of 11 queries.
2. After (Clusters): Four clusters with totals, an owning page and one action each.
3. Change: Grouped by intent
4. Change: Weighted position by impressions
5. Change: Added one action per cluster

Check the totals yourself: the four clusters add up to 154 clicks and 8,920 impressions, the same as the 11 input rows. That check is Step 3 of the skill, and it's the one to watch. **lowob** hasn't run its full 1,000-row export through it yet.

## Make it yours

1. Export 3 to 16 months from Search Console (Performance, then Export). More rows give better clusters. The export stops at 1,000 rows, so if you pull more than that through the API, run it in Claude Code or a spreadsheet so code does the math.
2. Add your page list so every cluster gets an owner.
3. Add a brand rule: "Queries containing our name go in Brand."
4. Run it monthly and keep the cluster names stable so you can compare.
5. Edit the `description`: add the trigger words your team types, so the skill loads when it should.

## When it goes wrong

- **Totals don't match the export.** Step 3 asks the assistant to check. If it still drifts, ask it to compute in code (Claude Code or a code tool), or paste fewer rows per pass.
- **Clusters are too broad** ("CRM"). Say: "A cluster is what one page can fully answer. Split any cluster with two intents."
- **It invents a page.** Give it your page list and tell it to write "none" when no page owns a cluster.

## Key facts

| Fact | Detail |
| --- | --- |
| CTR | Clicks divided by impressions ([Google](https://support.google.com/webmasters/answer/7576553)) |
| Average position | Google's average is for the topmost result; the newest data is preliminary ([Google](https://support.google.com/webmasters/answer/7576553)) |
| Row limit, API | 1 to 25,000 rows (default 1,000); it may return only the top rows ([Google](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)) |
| Bulk export | Daily export to BigQuery, excluding anonymized queries; cost and row limits not confirmed ([Google](https://support.google.com/webmasters/answer/12918484)) |
| Generative AI report | Breaks down by page, country, device and date, with no queries, so it can't be clustered this way ([Google](https://support.google.com/webmasters/answer/16984139)) |
| Skill format | A skill is a folder with a SKILL.md file ([Agent Skills spec](https://agentskills.io/specification)) |

## Why cluster queries at all?

A single query is mostly noise, but a topic is something you can act on. "crm pricing per user" and "hubspot vs attio" look unrelated, but both come from someone comparing options, and one page could answer both. That way a list of 1,000 queries turns into maybe a dozen decisions.

What you're aiming for is a page that fully answers a topic. That lines up with Google's own self-test for helpful content, which asks whether the content provides original information, reporting, research or analysis ([Google](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)).

## How do you group by intent?

Go by what the searcher wants, even where two queries share words. The skill gives each cluster one intent, which is learn, compare, decide, do or brand. "What is a sales pipeline" and "sales pipeline stages" share words, but someone who types "crm vs spreadsheet" wants something else entirely.

Every row goes into exactly one cluster, with any leftovers in "Unclustered", and that rule keeps the totals honest.

## How is average position weighted?

You weight each query's position by its impressions, so a query seen 2,000 times counts for more than one seen twice. To get the figure, multiply each position by its impressions, add those up and divide by total impressions.

A simple average can mislead you, and some made-up numbers show how. Say one query sits at position 3 with 2,000 impressions and another at position 30 with 2 impressions. The simple average is 16.5, which describes neither of them, while the weighted figure is 3.0, which matches what searchers saw.

## Which page should own each cluster?

Give the skill your page list and it assigns one owner per cluster. If no page clearly owns it, the answer is "none", and the action is a new page. If two pages split one cluster, the action is merge. In the sample, "CRM pricing and comparisons" had 1,050 impressions, a 0.9% CTR and no owner.

## What are the four actions?

Each cluster gets one of four actions, and the rule for picking is short.

| Action | When it applies |
| --- | --- |
| Improve | Average position 4 to 15 with real impressions: say which page and what to change (title, answer-first section, missing subtopic) |
| New page | No page clearly owns the topic |
| Merge | Two pages split the same cluster |
| Leave | Already strong, or too small to matter |

![Queries become topics, and each topic gets one action](https://lowob.com/assets/agents/cluster-queries-into-topics-1.svg)

Queries become topics, and each topic gets one action

Text version of this visual

1. Input: Queries export + page list
2. Agent step: Group by intent
3. Agent step: Total clicks, impressions, weighted position
4. Agent step: One action per cluster
5. Person approves: You pick the next move
6. Output: Cluster table

The skill ranks actions by likely gain: impressions times room to climb.

## What are the limits of a 1,000-row export?

The export caps at 1,000 rows, so your smallest queries will be missing, and the skill tells you when it hits the cap. The API can return up to 25,000 rows per request, but it may still give only the top ones. If your click counts are as small as the sample's, treat the conclusions as leads to check and not as facts.

## How do you track clusters over time?

Keep your cluster names stable and rerun it monthly with the same page list, then compare each cluster's impressions, clicks and weighted position against last month. If a cluster jumps in impressions but not clicks, it may be a title problem, which is the first thing **lowob**'s [Search Console analysis skill](https://lowob.com/research/agents/analyze-search-console/) checks. For the wider picture, see [what SEO is now](https://lowob.com/research/what-seo-is-now/) and the [SEO platforms and crawlers stack](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/).

## Where does a person step in?

A person decides which action to take on each cluster and edits the site, while the skill only reads and drafts. If you want to turn a cluster into an article, the next step is an [outline from search data](https://lowob.com/research/agents/outline-from-search-data/).

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/cluster-queries-into-topics-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model groups queries.
2. Instructions, used. List of your pages.
3. Skills, used. cluster-search-console-queries
4. Tools, not used
5. Memory, not used

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/cluster-queries-into-topics-4.svg)

The skill clusters; a person decides the action

Text version of this visual

1. Runs alone: Group and total: Read only
2. Needs a person: Merge or write pages: Editor
3. Never: Edit the site: Not its job
4. Rule: Advice only.

The export is free, and Search Console has no paid tier (per groundcontrol by **lowob**, checked December 20, 2026). Claude's free plan can load the skill, so try that first. If you run into its limits, a paid Claude plan is $20 a month or $17 on annual billing ($200), and ChatGPT Go is $8 a month. Paid SEO tools exist, such as [Ahrefs](https://lowob.com/synapse/tools/ahrefs/) at $29 a month, and **lowob** hasn't tested them for this job.

Quillmoor is a made-up 12-person company (2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person). Its marketing lead clusters six months of queries and finds three topics where two pages compete. Those become merge decisions.

## What we'd do

1. Export 3 to 16 months of queries from the [Performance report](https://lowob.com/synapse/tools/google-search-console/), and list your page URLs.
2. Run the skill and check that its totals match your file.
3. Take the top action only. Rewrite one title and opening, or merge one pair of pages.
4. Rerun next month with the same cluster names and compare.

## Common questions

### Why weight position by impressions?

With a simple average, a query with 2 impressions counts as much as one with 2,000, while the weighted figure reflects what searchers actually saw.

### How many rows can I use?

Up to 1,000 from a Search Console export, because that's where the export stops. The API allows up to 25,000 per request, though it may return only the top rows.

### Do I need a paid SEO tool?

No. The export is free and a chat plan can do the grouping. **lowob** hasn't tested paid keyword tools for clustering, though.

### Can it also use Bing data?

Yes. The skill accepts Bing Webmaster Tools exports as well as Search Console ones.

In this series · **lowob** AGENTS · Module 3: SEO and AI search skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to analyze Search Console data with AI (copy this skill)](https://lowob.com/research/agents/analyze-search-console/) SEO and AI search skills
- [How to find content gaps against the results page with AI](https://lowob.com/research/agents/find-content-gaps-against-the-results-page/) SEO and AI search skills
- [How to run an on-page SEO audit with AI (12 checks)](https://lowob.com/research/agents/on-page-seo-audit/) SEO and AI search skills
- [How to check your sitemap and canonicals with AI (technical SEO)](https://lowob.com/research/agents/technical-seo-audit-crawl-canonicals-sitemaps/) SEO and AI search skills
- [How to write schema markup with AI (JSON-LD, tested)](https://lowob.com/research/agents/write-schema-markup/) SEO and AI search skills
- [How to write meta titles and descriptions in bulk with AI](https://lowob.com/research/agents/write-meta-titles-and-descriptions/) SEO and AI search skills
- [How to suggest internal links with AI (find orphans first)](https://lowob.com/research/agents/suggest-internal-links/) SEO and AI search skills
- [How to track AI answer citations (ChatGPT, Perplexity, AI Overviews)](https://lowob.com/research/agents/track-ai-answer-citations/) SEO and AI search skills
- [How to make your pages readable by AI agents (without the llms.txt hype)](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/) SEO and AI search skills
- [How to refresh decaying pages with AI (diagnose first)](https://lowob.com/research/agents/refresh-decaying-pages/) SEO and AI search skills
- [How to watch competitors' content with AI (a weekly report)](https://lowob.com/research/agents/competitor-content-watch/) SEO and AI search skills

## Next move

Export your own queries, run the skill, and bring the top three actions to a call if you'd like a second opinion on them.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-cluster-queries-into-topics) Starts with a free one-hour consultation.

## Sources

- [Google: Performance report definitions](https://support.google.com/webmasters/answer/7576553)
- [Google: Search Analytics query API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- [Google: Bulk data export](https://support.google.com/webmasters/answer/12918484)
- [Google: Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Agent Skills specification](https://agentskills.io/specification)
- [Anthropic: add a custom skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- **lowob**'s own Search Console export, December 19, 2026
- groundcontrol by **lowob** tool data, read December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to cluster Search Console queries into topics with AI. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/cluster-queries-into-topics/](https://lowob.com/research/agents/cluster-queries-into-topics/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Made clear that the export stops at 1,000 rows and that Claude's free plan is enough to try the skill.
- December 23, 2026: Updated the steps for adding the skill to Claude, and confirmed that Claude's free plan can upload one.
- December 23, 2026: Corrected what Search Console's generative AI report breaks down, and labeled the example as sample data.
- December 20, 2026: First published.
