# How to cluster Search Console queries into topics with AI

Source: https://lowob.com/research/agents/cluster-queries-into-topics/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Distribution

> Summary: Copy a skill that groups your Search Console queries into topics, totals clicks and impressions, and gives each cluster one action. Real example.

<section id="answer">

**To cluster Search Console queries, group them by the question behind them, total clicks and impressions for each group, compute an impression-weighted average position, and give every cluster one action: improve, merge, write new, or leave. The skill below does the grouping and the math from a CSV export, and it checks its own totals against your file.**

</section>

**IN SHORT:** A flat list of queries tells you little. Grouped into topics, it tells you which page should own each topic and what to do next. A person picks the action and edits the site.

## Want this? Copy this skill

Want your Search Console queries grouped into topics, with one clear action each? This skill groups queries by meaning and intent, totals clicks and impressions, computes impression-weighted position and CTR, maps each cluster to a page, and recommends improve, merge, new page or leave.

```markdown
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

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `cluster-search-console-queries`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Anthropic](https://support.claude.com/en/articles/12512180)). Custom skills need code execution turned on. Whether the free plan can upload one is not confirmed as of December 20, 2026, and menu names move.
- **Claude Code:** save it to `.claude/skills/cluster-search-console-queries/SKILL.md` in a project, or `~/.claude/skills/cluster-search-console-queries/SKILL.md` for every project. Then type `/cluster-search-console-queries` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.
- **First message:** Attach the Queries.csv export (and a list of your page URLs), then write: "Cluster these queries."

## What you should see

The skill was run on the small sample below, following its text exactly, on December 20, 2026. Tested by **lowob** on December 20, 2026. Your assistant's wording will differ, and it hasn't yet been rerun in every app.

```text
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

```text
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

Visual: A flat query list becomes a topic plan

1. Before (Flat list): A flat list of 11 queries.
2. After (Clusters): Four clusters with totals, an owning page and one action each.
3. Change: Grouped by intent
4. Change: Weighted position by impressions
5. Change: Added one action per cluster
Check the totals yourself: the four clusters add up to 154 clicks and 8,920 impressions, the same as the 11 input rows. That check is Step 3 of the skill, and it's the one to watch. **lowob** hasn't run its full 1,000-row export through it yet, so no count of improve, merge, new and leave actions is quoted.

## Make it yours

1. Export 3 to 16 months from Search Console (Performance, then Export). More rows give better clusters. Past about 1,000 rows, run it in Claude Code or a spreadsheet so code does the math.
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
|---|---|
| CTR | Clicks divided by impressions ([Google](https://support.google.com/webmasters/answer/7576553)) |
| Average position | Google's average is for the topmost result; the newest data is preliminary ([Google](https://support.google.com/webmasters/answer/7576553)) |
| Row limit, API | 1 to 25,000 rows (default 1,000); it may return only the top rows ([Google](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)) |
| Bulk export | Daily export to BigQuery, excluding anonymized queries; cost and row limits not confirmed ([Google](https://support.google.com/webmasters/answer/12918484)) |
| Generative AI export | Lists pages only, no queries (**lowob**'s own export, December 19, 2026) |
| Skill format | A skill is a folder with a SKILL.md file ([Agent Skills spec](https://agentskills.io/specification)) |

## Why cluster queries at all?

One query is noise, and a topic is something you can act on. "crm pricing per user" and "hubspot vs attio" look unrelated, but both come from someone comparing options, and one page could answer both. A list of 1,000 queries becomes maybe a dozen decisions.

The aim is a page that fully answers a topic. That fits Google's own self-test for helpful content, which asks whether the content provides original information, reporting, research or analysis ([Google](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)).

## How do you group by intent?

Group by what the searcher wants, not by shared words. The skill gives each cluster one intent: learn, compare, decide, do or brand. "What is a sales pipeline" and "sales pipeline stages" share words, but a searcher who types "crm vs spreadsheet" wants something else entirely.

Every row goes in exactly one cluster, and leftovers go in "Unclustered". That rule keeps the totals honest.

## How is average position weighted?

Weight each query's position by its impressions, so a query seen 2,000 times counts for more than one seen twice. The formula is the sum of position times impressions, divided by total impressions.

A simple average misleads, as these made-up numbers show. One query sits at position 3 with 2,000 impressions, another at position 30 with 2 impressions. The simple average is 16.5, which describes neither. The weighted figure is 3.0, which matches what searchers saw.

## Which page should own each cluster?

Give the skill your page list and it assigns one owner per cluster. If no page clearly owns it, the answer is "none", and the action is a new page. If two pages split one cluster, the action is merge. In the sample, "CRM pricing and comparisons" had 1,050 impressions, a 0.9% CTR and no owner.

## What are the four actions?

Each cluster gets one action, and the rule is short.

| Action | When it applies |
|---|---|
| Improve | Average position 4 to 15 with real impressions: say which page and what to change (title, answer-first section, missing subtopic) |
| New page | No page clearly owns the topic |
| Merge | Two pages split the same cluster |
| Leave | Already strong, or too small to matter |

Visual: Queries become topics, and each topic gets one action

1. Input: Queries export + page list
2. Agent step: Group by intent
3. Agent step: Total clicks, impressions, weighted position
4. Agent step: One action per cluster
5. Person approves: You pick the next move
6. Output: Cluster table
The skill ranks actions by likely gain: impressions times room to climb.

## What are the limits of a 1,000-row export?

The export caps at 1,000 rows, so the smallest queries are missing, and the skill says so when it hits the cap. The API can return up to 25,000 rows per request, but it may still give only the top ones. Small click counts and three months of data mean the sample's conclusions are leads to check, not facts.

## How do you track clusters over time?

Keep the cluster names stable and rerun monthly with the same page list. Compare each cluster's impressions, clicks and weighted position against last month. A cluster that jumps in impressions but not clicks may be a title problem, which **lowob**'s [Search Console analysis skill](https://lowob.com/research/agents/analyze-search-console/) checks first. For the wider picture, see [what SEO is now](https://lowob.com/research/what-seo-is-now/) and the [SEO platforms and crawlers stack](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/).

## Where does a person step in?

A person decides which cluster action to take and edits the site. The skill only reads and drafts. If you want to turn a cluster into an article, an [outline from search data](https://lowob.com/research/agents/outline-from-search-data/) is the next step.

Visual: The five parts of this agent

1. Model, used. A chat model groups queries.
2. Instructions, used. List of your pages.
3. Skills, used. cluster-search-console-queries
4. Tools, not used
5. Memory, not used
Visual: The skill clusters; a person decides the action

1. Runs alone: Group and total: Read only
2. Needs a person: Merge or write pages: Editor
3. Never: Edit the site: Not its job
4. Rule: Advice only.
The export is free, and Search Console has no paid tier (per groundcontrol by **lowob**, checked December 20, 2026). A chat plan covers the run: Claude is $20 a month or $17 on annual billing ($200), ChatGPT is $8 a month. Paid SEO tools exist, such as [Ahrefs](https://lowob.com/synapse/tools/ahrefs/) at $29 a month, and **lowob** hasn't tested them for this job.

Quillmoor is a made-up 12-person company (2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person). Its marketing lead clusters six months of queries and finds three topics where two pages compete. Those become merge decisions.

## What we'd do

1. Export 3 to 16 months of queries from the [Performance report](https://lowob.com/synapse/tools/google-search-console/), and list your page URLs.
2. Run the skill and check that its totals match your file.
3. Take the top action only. Rewrite one title and opening, or merge one pair of pages.
4. Rerun next month with the same cluster names and compare.

## Common questions

### Why weight position by impressions?

A simple average lets a query with 2 impressions count as much as one with 2,000. The weighted figure reflects what searchers actually saw.

### How many rows can I use?

**lowob**'s exports held 1,000 rows. The API allows up to 25,000 per request, though it may return only the top rows.

### Do I need a paid SEO tool?

No. The export is free and a chat plan does the grouping. **lowob** hasn't tested paid keyword tools for clustering.

### Can it also use Bing data?

Yes. The skill accepts Bing Webmaster Tools exports as well as Search Console ones.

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

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Google Search Console Review (2027)](https://lowob.com/synapse/tools/google-search-console/)
- [The Best SEO Tools for 2027](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/)
- [What SEO Is Now: How Search Ranking Works Today](https://lowob.com/research/what-seo-is-now/)
- [Ahrefs Review (2027)](https://lowob.com/synapse/tools/ahrefs/)
