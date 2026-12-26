# How to analyze Search Console data with AI (copy this skill)

Source: https://lowob.com/research/agents/analyze-search-console/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Distribution

> Summary: Copy a skill that reads your Search Console export and lists what to fix first: queries people see but don't click, and pages just off page one.

**To analyze Search Console data with AI, export your queries, check the totals, then look for four things: queries seen but not clicked, pages just off page one, risers and fallers between two periods, and noise. End with three actions, and say what the data can't prove. The skill below does all of it from a plain CSV, so you don't need a connector or a paid tool.**

**IN SHORT:** Search Console tells you what people searched, how often your pages showed up and how often they were clicked. A chat assistant can sort that export into short lists in a minute, as long as it labels every cause as "possible". It gives the advice, and a person edits the site.

## Want this? Copy this skill

If you want to know what to fix first in Search Console, give this skill your Queries or Pages export. It checks the totals, builds four lists and ends with three actions.

```
---
name: analyze-search-console
description: "Analyzes a Google Search Console export and says what to fix first: queries that show up but rarely get clicked, pages stuck just off page one, pages and queries that fell between two periods, and rows that look like noise. Computes impression-weighted figures, separates data from guesses, and lists three actions. Use for a Search Console review, a monthly SEO check, or when asked what to do with Search Console data."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
---
# Analyze Search Console

## Input
A Queries export and/or a Pages export (CSV pasted or attached), with clicks, impressions, CTR and position. Optional: a second export for an earlier period; the date range of each. If dates are missing, ask.

## Step 1: Orient
State: rows received, date range, total clicks and impressions, overall CTR. Check the total against the sum of rows. Note that exports show at most the top 1,000 rows and that the newest days can be preliminary.

## Step 2: Find four lists (show at most 8 rows each)
1. **Seen, not clicked:** impressions in the top quarter of rows, clicks 0 or CTR under 1%, position 1 to 10. Likely cause: the title or snippet does not match the query.
2. **Almost there:** position 8 to 20 with real impressions. Likely cause: the page covers the topic thinly or another page competes.
3. **Fallers and risers** (only with two periods): change in clicks and position, biggest 8 each way. Compute change only for rows in both periods.
4. **Noise:** branded queries, URLs typed as queries, odd long strings. Say they were set aside.

## Step 3: Say what the data cannot tell you
Average position mixes many searches. Low impressions mean a weak signal. Do not name a cause as fact; call it "possible cause".

## Step 4: Three actions
Each action: the page or query, what to change, and which list it came from. Order by likely effect.

## Output
Orientation line, the four lists as tables, limits, three actions. Do not change any site.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `analyze-search-console`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that ([Anthropic](https://support.claude.com/en/articles/12512180)). Custom skills need code execution turned on. Claude's help page lists the Free plan for skills, as read on December 23, 2026, and menu names move.
- **Claude Code:** save it to `.claude/skills/analyze-search-console/SKILL.md` in a project, or `~/.claude/skills/analyze-search-console/SKILL.md` for every project. Then type `/analyze-search-console` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.
- **First message:** Attach the Queries.csv export, then write: "Analyze this Search Console export. Date range: [dates]."

## What you should see

On December 20, 2026, **lowob** ran the skill's rules on its own Queries export (3 months to December 19, 2026, 1,000 rows). A short script did the run instead of a chat assistant, so the numbers are exact, but your assistant's wording will differ.

```
Orientation: 1,000 rows (the export cap), 18 clicks, 13,021 impressions, CTR 0.14%.

Seen, not clicked (42 rows; top 5): query / impressions / position
seobility alternative / 130 / 7.4
better than seobility / 114 / 7.1
what is ai credit overages / 85 / 9.0
zendesk relate 2027 / 83 / 5.9
can ai credits be negotiated as well as seat price? / 40 / 4.3

Almost there (13 rows; top 4): query / impressions / position
what is ai credit overages / 85 / 9.0
marketing mix modelling / 68 / 16.1
hightouch vs segment / 66 / 17.9
seat-based pricing for ai tools / 63 / 17.6

Risers and fallers: skipped, only one period supplied.
Noise set aside: the brand query "lowob" (10 clicks, 74 impressions).

Limits: average position blends many searches; the export holds at most 1,000 rows, so small queries are missing.

Three actions:
1. "seobility alternative" and "better than seobility" (244 impressions together, position about 7, no clicks). Possible cause: the title doesn't say "alternative". Check the ranking page's title. [seen-not-clicked]
2. "what is ai credit overages" (85 impressions, position 9.0). On both lists. Possible cause: the answer isn't in the first lines. [both lists]
3. "seat-based pricing for ai tools" (63 impressions, position 17.6). Possible cause: thin coverage. Compare headings with the top results. [almost there]
```

![A real before and after for this skill.](https://lowob.com/assets/agents/analyze-search-console-3.svg)

A raw export becomes three actions

Text version of this visual

1. Before (Raw export): A 1,000-row CSV of queries.
2. After (Analysis (real run)): Three short lists (risers and fallers needs a second period), the limits, and three actions, each labeled with its likely cause.
3. Change: Found 42 seen-not-clicked rows
4. Change: Set the brand query aside
5. Change: Said "possible cause" every time

The first list is the most useful and the least certain. That's why the skill says "possible cause" every time. **lowob** only supplied one period, so the risers and fallers list was skipped, and the output says so instead of inventing a comparison.

## Make it yours

1. Change the thresholds: top quarter by impressions, CTR under 1%, positions 8 to 20.
2. Add a page column from the Pages export to name the ranking page.
3. Add a brand list (your company and product names) so they're set aside.
4. Pair it with the [cluster skill](https://lowob.com/research/agents/cluster-queries-into-topics/) once you know which topics matter.

## When it goes wrong

- **It states a cause as fact** ("your title is the problem"). The skill says to call it a "possible cause". If it still doesn't, add: "Never write a cause as fact. Label every cause 'possible'."
- **The totals look off.** Ask it to show the sum of the rows next to the export's total. Step 1 already asks for that check.
- **You pasted only the top of the file.** Say so, so the skill can state the limit.

## Key facts

| Fact | Detail |
| --- | --- |
| CTR | Clicks divided by impressions ([Google](https://support.google.com/webmasters/answer/7576553)) |
| Average position | The average position of the topmost result; the newest data is preliminary, and the report shows three months by default ([Google](https://support.google.com/webmasters/answer/7576553)) |
| API row limit | rowLimit runs from 1 to 25,000 (default 1,000); it may return only the top rows, not all of them ([Google](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)) |
| Bulk export | Sends a daily export of performance data to BigQuery, excluding anonymized queries; cost and row limits not confirmed as of December 20, 2026 ([Google](https://support.google.com/webmasters/answer/12918484)) |
| History | Google's traffic-drop guide uses a 16-month view; retention is not stated on the page **lowob** read ([Google](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)) |
| AI report | The Generative AI performance report shows impressions for AI Overviews and AI Mode, with clicks and CTR rolling out from December 1, 2026; it does not show citations ([Google](https://support.google.com/webmasters/answer/16984139?hl=en)) |
| **lowob**'s own export | Queries, 3 months to December 19, 2026: 1,000 rows, 18 clicks, 13,021 impressions, CTR 0.14% (**lowob**'s Search Console export) |

## What do clicks, impressions, CTR and position mean?

An impression is a time your page appeared in results, a click is a visit that came from one, and CTR (click-through rate) is clicks divided by impressions. Average position is where your page sat on the results page, counting from 1 at the top. Google defines it by the topmost result, and the newest days can still change.

For **lowob**'s own export, that came to 18 clicks on 13,021 impressions, a CTR of 0.14%. With numbers that small an average doesn't tell you much, so **lowob** read the lists instead.

Your own name can hide how small the number is. The query "**lowob**" brought 10 of those 18 clicks from only 74 impressions, so without it the export shows 8 clicks on 12,947 impressions, a CTR of about 0.06%. That's less than half the headline figure, and it's the one that tells you how people who don't know you yet respond to your pages. Before you compare two months, set your brand queries aside in both, because a busy week for your name can look like better search results when nothing on the site has changed.

## How do you export the data?

Open the Performance report in [Google Search Console](https://lowob.com/synapse/tools/google-search-console/), set the date range, and use the export button on the Queries tab. Export the Pages tab as well if you want the skill to name the ranking page. Bing has its own free tool, [Bing Webmaster Tools](https://lowob.com/synapse/tools/bing-webmaster-tools/), with its own export.

The export **lowob** used held 1,000 rows, which matches the API's default of 1,000 rows (the API can return up to 25,000 per request). Small queries can fall off the bottom, so say how many rows you have. Anonymized queries are also left out of the BigQuery bulk export.

## What are the four lists?

Each list answers a different question, and each one is capped at 8 rows so you can actually read it.

| List | What it catches | Possible cause the skill names |
| --- | --- | --- |
| Seen, not clicked | High impressions, position 1 to 10, almost no clicks | The title or snippet doesn't match the query |
| Almost there | Position 8 to 20 with real impressions | Thin coverage, or another page competes |
| Risers and fallers | Biggest changes in clicks and position, rows in both periods only | Needs two exports |
| Noise | Branded queries, URLs typed as queries, odd long strings | Set aside, not analyzed |

![From an export to three actions, with the limits stated](https://lowob.com/assets/agents/analyze-search-console-1.svg)

From an export to three actions, with the limits stated

Text version of this visual

1. Input: Search Console export
2. Agent step: Check totals and date range
3. Agent step: Find four lists
4. Agent step: Say what the data can't tell you
5. Person approves: You choose an action
6. Output: Three actions

On **lowob**'s export, the skill found 42 seen-not-clicked rows and 13 almost-there rows. Two of the top rows were "seobility alternative" and "better than seobility": 244 impressions together, position about 7, no clicks.

## What can't the export tell you?

It can't tell you why something happened. Average position blends many searches, low impressions are a weak signal, the newest days are preliminary, and the row cap hides small queries. So treat every cause as a guess to check against the page, which is why Step 3 of the skill exists.

## How do you compare two periods?

Export the same report for two date ranges of equal length, give both to the skill, and only compute change for rows that are in both. Google's own guide for traffic drops suggests the same moves, which are to view 16 months, compare periods, split by search type, check position, find the affected pages, and then look at technical reports and ranking updates ([Google](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)). Check Google's [ranking updates dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) for updates inside your window, though **lowob** hasn't confirmed the end dates it gives.

## How do you read the new AI reports?

Search Console's Generative AI performance report covers AI Overviews and AI Mode. It has had impressions for all properties since August 31, 2026, clicks and CTR are rolling out from December 1, 2026, and it shows no citations. Its export lists only pages, with no queries. For the 7 days to December 19, 2026, **lowob**'s own export showed 208 pages, 834 impressions and 4 clicks, which is too small to read much into. For the tracking side, see [how to measure AI search visibility](https://lowob.com/research/how-to-measure-ai-search-visibility/).

## What three actions come out?

Each action names a page or query, what to change and which list it came from. These came from **lowob**'s run:

1. "seobility alternative" and "better than seobility": check whether the ranking page's title says "alternative". Possible cause, not a finding.
2. "what is ai credit overages" (85 impressions, position 9.0) appears on two lists. Possible cause: the answer isn't in the first lines.
3. "seat-based pricing for ai tools" (63 impressions, position 17.6): compare headings with the top results.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/analyze-search-console-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model reads the CSV and does the sums.
2. Instructions, used. Date range and brand names.
3. Skills, used. analyze-search-console
4. Tools, not used
5. Memory, not used

## Where does a person step in?

A person chooses which action to take and makes every change to the site. The skill only reads and advises, so it won't edit anything.

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/analyze-search-console-4.svg)

The skill analyzes; a person decides and edits the site

Text version of this visual

1. Runs alone: Read the export: Read only
2. Runs alone: Compute totals and lists: Shows the sums
3. Needs a person: Change a title or page: Site owner
4. Never: Edit your site: Not its job
5. Never: State a cause as fact: Data can't show it
6. Rule: Advice only. A person edits the site.

Cost is small, since Search Console and Bing Webmaster Tools are both free (per groundcontrol by **lowob**, checked December 20, 2026). A chat plan covers the run: Claude is $20 a month or $17 on annual billing ($200), ChatGPT Go is $8 a month. A 1,000-row export is roughly 20,000 to 30,000 tokens, **lowob**'s estimate and not a measurement. At Sonnet 5.6's API price of $2 per million input tokens, that's about $0.04 to $0.06 of input.

Quillmoor is a made-up company of 12 people (2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person) that runs on Google Workspace, Slack, HubSpot and a WordPress site. On the first Monday of each month, its marketing lead runs the skill and picks one action.

## What lowob would do

1. Export the Queries tab for the last 3 months and note the date range.
2. Paste the skill into a chat, attach the file, and read the four lists.
3. Pick one action from the three and check the ranking page by hand.
4. Make the change and write down the date, then rerun next month with a second export so the risers and fallers list works.

## Common questions

### How many rows can I export?

**lowob**'s export stopped at 1,000 rows, which is also the API's default. The API allows up to 25,000 rows per request, though it may return only the top rows.

### How far back does the data go?

Google's own traffic-drop guide uses a 16-month view, but the page doesn't say how long data is kept, so **lowob** doesn't promise it.

### Is there a way to get all the rows?

Not quite all of them. Search Console's bulk export sends daily data to BigQuery, but it leaves out anonymized queries, and **lowob** hasn't confirmed its cost or row limits.

### Does AI Overviews traffic show up?

Yes, in the Generative AI performance report, which shows impressions for AI Overviews and AI Mode, with clicks and CTR rolling out from December 1, 2026. It doesn't show citations.

In this series · **lowob** AGENTS · Module 3: SEO and AI search skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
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
- [How to watch competitors' content with AI (a weekly report)](https://lowob.com/research/agents/competitor-content-watch/) SEO and AI search skills

## Next move

Export your Queries tab for the last three months and run the skill on it this week. Keep the file too, because next month it's the earlier period you need for the risers and fallers list.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-analyze-search-console) Starts with a free one-hour consultation.

## Sources

- [Google: Performance report definitions](https://support.google.com/webmasters/answer/7576553)
- [Google: Search Analytics query API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- [Google: Bulk data export](https://support.google.com/webmasters/answer/12918484)
- [Google: Debugging drops in search traffic](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)
- [Google: Generative AI performance report](https://support.google.com/webmasters/answer/16984139?hl=en)
- [Google: Search ranking updates dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)
- [Anthropic: add a custom skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Claude pricing](https://claude.com/pricing) and [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- **lowob**'s own Search Console exports, December 19, 2026
- groundcontrol by **lowob** tool data, read December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to analyze Search Console data with AI (copy this skill). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/analyze-search-console/](https://lowob.com/research/agents/analyze-search-console/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Made clear that clicks and CTR are still rolling out in the Generative AI performance report, and updated the steps for adding the skill to Claude.
- December 23, 2026: Said plainly that a script following the skill's rules made the sample run, updated what's known about Claude's free plan, and added the click rate without the brand query.
- December 20, 2026: First published.
