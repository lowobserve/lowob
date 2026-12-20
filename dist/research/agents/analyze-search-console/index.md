# How to analyze Search Console data with AI (copy this skill)

Source: https://lowob.com/research/agents/analyze-search-console/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Distribution

> Summary: Copy a skill that reads your Search Console export and lists what to fix first: unclicked queries, near-page-one pages and fallers. Tested on real data.

<section id="answer">

**To analyze Search Console data with AI, export your queries, check the totals, then look for four things: queries seen but not clicked, pages just off page one, risers and fallers between two periods, and noise. End with three actions, and say what the data can't prove. The skill below does all of it from a plain CSV, so you don't need a connector or a paid tool.**

</section>

**IN SHORT:** Search Console tells you what people searched, how often your pages showed up and how often they were clicked. A chat assistant can sort that export into short lists in a minute, as long as it labels every cause as "possible". It advises, and a person edits the site.

## Want this? Copy this skill

Want to know what to fix first in Search Console? Give this skill your Queries or Pages export. It checks the totals, builds four lists, and ends with three actions.

```markdown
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

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `analyze-search-console`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Anthropic](https://support.claude.com/en/articles/12512180)). Custom skills need code execution turned on. Whether the free plan can upload one is not confirmed as of December 20, 2026, and menu names move.
- **Claude Code:** save it to `.claude/skills/analyze-search-console/SKILL.md` in a project, or `~/.claude/skills/analyze-search-console/SKILL.md` for every project. Then type `/analyze-search-console` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.
- **First message:** Attach the Queries.csv export, then write: "Analyze this Search Console export. Date range: [dates]."

## What you should see

**lowob** ran the skill on its own Queries export (3 months to December 19, 2026, 1,000 rows) on December 20, 2026. A short script that follows the skill's rules computed the lists, so the numbers are exact. Your assistant's wording will differ. Tested by **lowob** on December 20, 2026.

```text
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

Visual: A raw export becomes three actions

1. Before (Raw export): A 1,000-row CSV of queries.
2. After (Analysis (real run)): Four short lists, the limits, and three actions, each labeled with its likely cause.
3. Change: Found 42 seen-not-clicked rows
4. Change: Set the brand query aside
5. Change: Said "possible cause" every time
The first list is the most useful and the least certain. That's why the skill says "possible cause" every time. **lowob** only supplied one period, so the risers and fallers list was skipped, and the skill said so instead of inventing a comparison.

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
|---|---|
| CTR | Clicks divided by impressions ([Google](https://support.google.com/webmasters/answer/7576553)) |
| Average position | The average position of the topmost result; the newest data is preliminary, and the report shows three months by default ([Google](https://support.google.com/webmasters/answer/7576553)) |
| API row limit | rowLimit runs from 1 to 25,000 (default 1,000); it may return only the top rows, not all of them ([Google](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)) |
| Bulk export | Sends a daily export of performance data to BigQuery, excluding anonymized queries; cost and row limits not confirmed as of December 20, 2026 ([Google](https://support.google.com/webmasters/answer/12918484)) |
| History | Google's traffic-drop guide uses a 16-month view; retention is not stated on the page **lowob** read ([Google](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)) |
| AI report | The Generative AI performance report shows clicks, impressions and CTR for AI Overviews and AI Mode; it does not show citations ([Google](https://support.google.com/webmasters/answer/16984139?hl=en)) |
| **lowob**'s own export | Queries, 3 months to December 19, 2026: 1,000 rows, 18 clicks, 13,021 impressions, CTR 0.14% (**lowob**'s Search Console export) |

## What do clicks, impressions, CTR and position mean?

An impression is a time your page appeared in results, a click is a visit from them, and CTR (click-through rate) is clicks divided by impressions. Average position is where your page sat on the results page, counted from 1 at the top. Google defines it by the topmost result, and the newest days can still change.

For **lowob**'s own export that gave 18 clicks on 13,021 impressions, a CTR of 0.14%. With numbers that small, an average tells you little, so lists were read instead.

## How do you export the data?

Open the Performance report in [Google Search Console](https://lowob.com/synapse/tools/google-search-console/), set the date range, and use the export button on the Queries tab. Export the Pages tab as well if you want the skill to name the ranking page. Bing has its own free tool, [Bing Webmaster Tools](https://lowob.com/synapse/tools/bing-webmaster-tools/), with its own export.

The export **lowob** used held 1,000 rows, which matches the API's default of 1,000 rows (the API can return up to 25,000 per request). Small queries can fall off the bottom, so say how many rows you have. The BigQuery bulk export leaves out anonymized queries too.

## What are the four lists?

Each list answers a different question, and each shows at most 8 rows so you can read it.

| List | What it catches | Possible cause the skill names |
|---|---|---|
| Seen, not clicked | High impressions, position 1 to 10, almost no clicks | The title or snippet doesn't match the query |
| Almost there | Position 8 to 20 with real impressions | Thin coverage, or another page competes |
| Risers and fallers | Biggest changes in clicks and position, rows in both periods only | Needs two exports |
| Noise | Branded queries, URLs typed as queries, odd long strings | Set aside, not analyzed |

Visual: From an export to three actions, with the limits stated

1. Input: Search Console export
2. Agent step: Check totals and date range
3. Agent step: Find four lists
4. Agent step: Say what the data can't tell you
5. Person approves: You choose an action
6. Output: Three actions
On **lowob**'s export, the skill found 42 seen-not-clicked rows and 13 almost-there rows. Two of the top rows were "seobility alternative" and "better than seobility": 244 impressions together, position about 7, no clicks.

## What can't the export tell you?

It can't tell you why. Average position blends many searches, low impressions are a weak signal, and the newest days are preliminary. The export also hides small queries behind its row cap. Treat every cause as a guess to check against the page, which is why Step 3 of the skill exists.

## How do you compare two periods?

Export the same report for two date ranges of equal length and give both to the skill. Compute change only for rows in both. Google's own guide for traffic drops suggests the same moves: view 16 months, compare periods, split by search type, check position, find the affected pages, then look at technical reports and ranking updates ([Google](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)). Check Google's [ranking updates dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) for update dates inside your window; **lowob** hasn't confirmed its end dates.

## How do you read the new AI reports?

Search Console's Generative AI performance report covers AI Overviews and AI Mode, with clicks, impressions and CTR. It was rolled out to all properties by August 31, 2026, and it shows no citations. Its export lists pages only, with no queries. **lowob**'s own export for the 7 days to December 19, 2026 showed 208 pages, 834 impressions and 4 clicks. That's small, and the piece says so. For the tracking side, see [how to measure AI search visibility](https://lowob.com/research/how-to-measure-ai-search-visibility/).

## What three actions come out?

Each action names a page or query, what to change and which list it came from. From **lowob**'s run:

1. "seobility alternative" and "better than seobility": check whether the ranking page's title says "alternative". Possible cause, not a finding.
2. "what is ai credit overages" (85 impressions, position 9.0) appears on two lists. Possible cause: the answer isn't in the first lines.
3. "seat-based pricing for ai tools" (63 impressions, position 17.6): compare headings with the top results.

Visual: The five parts of this agent

1. Model, used. A chat model reads the CSV and does the sums.
2. Instructions, used. Date range and brand names.
3. Skills, used. analyze-search-console
4. Tools, not used
5. Memory, not used

## Where does a person step in?

A person chooses which action to take and makes every site change. The skill only reads and advises, and it won't edit anything.

Visual: The skill analyzes; a person decides and edits the site

1. Runs alone: Read the export: Read only
2. Runs alone: Compute totals and lists: Shows the sums
3. Needs a person: Change a title or page: Site owner
4. Never: Edit your site: Not its job
5. Never: State a cause as fact: Data can't show it
6. Rule: Advice only. A person edits the site.
Cost is small. Search Console is free and Bing Webmaster Tools is free (per groundcontrol by **lowob**, checked December 20, 2026). A chat plan covers the run: Claude is $20 a month or $17 on annual billing ($200), ChatGPT is $8 a month. A 1,000-row export is roughly 20,000 to 30,000 tokens, **lowob**'s estimate and not a measurement. On Sonnet 5.5's API price of $2 per million input tokens, that's about $0.05 of input.

Quillmoor is a made-up 12-person company (2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person, on Google Workspace, Slack, HubSpot and a WordPress site). Its marketing lead runs the skill on the first Monday of each month and picks one action.

## What we'd do

1. Export the Queries tab for the last 3 months and note the date range.
2. Paste the skill into a chat, attach the file, and read the four lists.
3. Pick one action from the three and check the ranking page by hand.
4. Make the change, write down the date, and rerun next month with a second export so the risers and fallers list works.

## Common questions

### How many rows can I export?

**lowob**'s export stopped at 1,000 rows, and the API's default is also 1,000. The API allows up to 25,000 rows per request, though it may return only the top rows.

### How far back does the data go?

Google's own traffic-drop guide uses a 16-month view. The page doesn't state retention, so **lowob** doesn't promise it.

### Is there a way to get all the rows?

Search Console's bulk export sends daily data to BigQuery. **lowob** hasn't confirmed its cost or row limits.

### Does AI Overviews traffic show up?

Yes, in the Generative AI performance report: clicks, impressions and CTR for AI Overviews and AI Mode. It doesn't show citations.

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

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Google Search Console Review (2027)](https://lowob.com/synapse/tools/google-search-console/)
- [Bing Webmaster Tools Review (2027)](https://lowob.com/synapse/tools/bing-webmaster-tools/)
- [The Best SEO Tools for 2027](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/)
- [How to Measure Your Visibility in AI Search](https://lowob.com/research/how-to-measure-ai-search-visibility/)
- [What SEO Is Now: How Search Ranking Works Today](https://lowob.com/research/what-seo-is-now/)
