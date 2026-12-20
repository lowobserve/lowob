# How to outline an article from search data (copy this skill)

Source: https://lowob.com/research/agents/outline-from-search-data/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Copy a skill that turns your Search Console queries and top-result headings into an outline where every heading has data behind it. Tested on real queries.

<section id="answer">

**To outline an article from search data, pick the one main query, group the other queries by the question behind them, order the groups into H2s and label every heading with the data that backs it. The skill below does that from a Search Console export you paste in. It marks any heading with no data row behind it as a judgment call, so a person can cut it.**

</section>

**IN SHORT:** Search data tells you what people actually ask. The skill turns a list of queries into an outline where every heading points to its data, and it won't invent queries or competitor headings it wasn't given.

## Key facts

| Fact | Detail |
|---|---|
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Customize > Skills ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| What the report measures | Search Console defines click-through rate as clicks divided by impressions, and average position as the topmost result's average. The newest data is preliminary, and the report shows three months by default ([Google Search Console help](https://support.google.com/webmasters/answer/7576553)) |
| Row limits | The API's rowLimit is 1 to 25,000, default 1,000, and it may return only the top rows rather than all of them ([Search Console API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)) |
| How Google finds pages | Google primarily finds pages through links from other pages. Sitemaps help but aren't required. Headings help users ([Google SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)) |
| Bulk export | Search Console can send a daily export of performance data to BigQuery. Cost and row limits were not on the page **lowob** read ([Google Search Console help](https://support.google.com/webmasters/answer/12918484)) |
| Data retention | Google's own traffic-drop page uses a 16-month view, which suggests about 16 months of history. The Performance report page doesn't state retention, so this is inferred ([Google: debugging traffic drops](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)) |
| Prices (groundcontrol) | Google Search Console: free, no paid tier ([Search Console](https://lowob.com/synapse/tools/google-search-console/)). Claude: $20 a month, or $17 on annual billing ($200). ChatGPT: $8 a month ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)). Ahrefs: $29 a month ([Ahrefs](https://lowob.com/synapse/tools/ahrefs/)). Semrush: from $139 a month ([Semrush](https://lowob.com/synapse/tools/semrush/)). Frase: $69 a month. Surfer: $49 a month, billed yearly ([groundcontrol directory](https://lowob.com/research/ground-control/directory/)) |
| Cost to run | A chat plan covers it, and the export is free |

## Want this? Copy this skill

Want an outline built from what people actually search, not from a guess? Copy this skill. You paste your Search Console queries and, if you have them, the headings of the top results. It picks the main query, groups the questions, orders the H2s and marks each heading with the data row behind it. It's a new skill from **lowob**, and it passed the reference validator (agentskills validate) on December 20, 2026.

````markdown
---
name: outline-from-search-data
description: "Builds an article outline from search data you supply: Search Console queries for the topic plus the headings of the top-ranking pages. Groups the questions people ask, picks the one main query, sets the H2 order, and marks every heading with the data row that backs it. Use when planning an article, guide or refresh from queries and results-page headings, or when asked for an outline from search data."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
---
# Outline from search data

## Input
1. A list of queries with impressions and position (a Search Console export, pasted).
2. Optional: the H1 and H2 headings of the top 3 to 5 pages that rank for the main query (pasted).
3. The audience, in one line.
If either list is missing, say so and work from what you have. Never invent queries or competitor headings.

## Step 1: Pick the main query
The query that best describes the whole page, not just the one with the most impressions. State it and why.

## Step 2: Group the rest
Group the other queries by the question behind them. Name each group as a question a reader would ask. Drop queries that are about a different topic and list them under "Not for this page".

## Step 3: Build the outline
- One H1 that answers the main query.
- A one-sentence answer to put first.
- 5 to 8 H2s in the order a reader needs them. Write each as a question where natural.
- For each H2: the data behind it (query and impressions, or the competitor heading it answers), and one line on what the section must contain.
- Mark any H2 that no data backs as "Judgment call" so a person can cut it.

## Step 4: Gaps
List 1 to 3 things no supplied competitor heading covers but the queries ask about. Do not claim a gap if you were given no competitor headings.

## Output
1. Main query and reason.
2. Outline table: H2 / data behind it / what it must contain.
3. Not for this page.
4. Gaps.
Do not write the article.
````

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `outline-from-search-data`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/outline-from-search-data/SKILL.md` in a project, or `~/.claude/skills/outline-from-search-data/SKILL.md` for every project. Then type `/outline-from-search-data`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste the sample queries below (or your own export), then: "Outline an article for a finance lead at a 12-person company."

## What you should see

Tested by **lowob** on December 20, 2026, with the skill text followed exactly. The input is real: 8 queries from the site's own Search Console export (3 months to December 19, 2026). No competitor headings were supplied. Your output will differ in wording.

*Input:*
```text
query | impressions | position
what is ai credit overages | 85 | 9.0
what are ai credit overages | 33 | 8.9
ai credit overages | 15 | 11.5
ai credit overages meaning | 6 | 9.2
can ai credits be negotiated as well as seat price? | 40 | 4.3
how much do ai credits cost | 23 | 6.9
ai credit cost | 20 | 8.0
apa itu ai credit overages | 6 | 10.0
```
*Output:*
```text
Main query: "what is ai credit overages" (85 impressions, position 9.0). The "what are..." and "...meaning" forms ask the same thing, so one page covers 139 impressions.

| H2 | Data behind it | Must contain |
|---|---|---|
| What are AI credit overages? | main query + 3 variants (139 impr) | One-sentence definition; when included credits run out |
| How much do AI credits cost once you go over? | "how much do ai credits cost" 23 + "ai credit cost" 20 | Published overage rates only; a worked example |
| Can you negotiate credits as well as seat price? | 40 impr, position 4.3 | What is negotiable, in plain terms |
| How do you avoid overages? | Judgment call (no data row) | Practical steps; cut if no source |

Not for this page: "apa itu ai credit overages" (Indonesian, 6 impr).
Gaps: none claimed. No competitor headings were supplied.
```

Worth noticing: the skill refused to claim a content gap because it had no competitor headings. That's the behavior you want.

Visual: From a query list to an outline

1. Before (8 queries): A list of 8 raw queries with impressions.
2. After (Outline (real run)): An outline of 4 H2s, each tied to its queries, and one query set aside as off-topic.
3. Change: Grouped 139 impressions into one page
4. Change: Labeled one heading a judgment call
5. Change: Set aside the off-language query

## Make it yours

1. Paste the headings of the top 3 to 5 results under the input to get the Gaps section.
2. Change "5 to 8 H2s" to fit your house length.
3. Add your own "must contain" rule, for example "every price needs a source".
4. The `description`: add trigger words your team types.

## When it goes wrong

The usual failure is invented competitor headings when you give it none. The skill's Input section says never to invent them. If it still does, add this line: "If no competitor headings are given, write 'no gap claimed'."

## What is search data, and where do you get it?

Search data is the list of searches that showed your pages in Google, with how often (impressions) and where you ranked (position). You get it from the Performance report in Search Console: export the Queries tab. The interface shows up to 1,000 rows, and the API allows up to 25,000 rows a request. Two cautions. The newest data is preliminary, and average position is an average across many searches, not an exact rank.

## How do you pick the main query?

Pick the query that best describes the whole page, not just the one with the most impressions, and say why. In the sample, "what is ai credit overages" had 85 impressions at position 9.0, and two close variants asked the same thing. One page covers all 139 impressions, so one page it is.

Visual: Every heading traces back to a query or a labeled judgment call

1. Input: Search Console queries (and top headings)
2. Agent step: Pick the main query
3. Agent step: Group the rest by question
4. Agent step: Order H2s; mark each with its data
5. Person approves: You approve the outline
6. Output: Outline table

## How do you group queries into headings?

Group the rest by the question behind them and name each group as a question a reader would ask. The sample's eight queries became four H2s.

| H2 | Data behind it |
|---|---|
| What are AI credit overages? | Main query plus 3 variants, 139 impressions |
| How much do AI credits cost once you go over? | "how much do ai credits cost" 23, "ai credit cost" 20 |
| Can you negotiate credits as well as seat price? | 40 impressions, position 4.3 |
| How do you avoid overages? | Judgment call, no data row |

## What if no data backs a heading?

Label it a judgment call and let a person cut it. The fourth heading above has no query behind it, and the skill says so. **lowob** likes this rule because it makes the outline's weakest parts visible before anyone drafts them.

## How do you add the results page?

Paste the H1 and H2 headings of the top three to five pages that rank for the main query. With those, the skill can list one to three gaps: things the queries ask about that no competitor heading covers. Without them it claims no gap, as the sample shows.

## What do you do with queries that don't belong?

Set them aside under "Not for this page". In the sample, an Indonesian-language query with 6 impressions went there. Dropping it is a decision a person can reverse.

## How do you hand the outline to a writer?

Pass the table along with the brief: H2, the data behind it, and what the section must contain. At Quillmoor, **lowob**'s made-up 12-person company, the marketing lead exports its queries, picks one topic and gets an outline where each heading cites its query. The writer, or the drafting skill, then works from that. See [write a content brief](https://lowob.com/research/agents/write-a-content-brief/) for the step before this one, and [cluster queries into topics](https://lowob.com/research/agents/cluster-queries-into-topics/) for grouping many queries at once.

Visual: The five parts of this agent

1. Model, used. A chat model groups queries and writes the outline.
2. Instructions, used. The audience line.
3. Skills, used. outline-from-search-data
4. Tools, not used
5. Memory, not used

## Where does a person step in?

A person approves the outline before drafting. The skill writes no article, and it only reads the data you paste.

Visual: The skill outlines from data; a person approves the plan

1. Runs alone: Group the queries you paste: Reads only
2. Runs alone: Draft the outline: Shows its data
3. Needs a person: Approve the outline: Editor
4. Never: Invent queries or competitor headings: Not in the input
5. Rule: Data in, outline out. A person approves.

## What we'd do

1. Export the Queries tab from Search Console for the topic you care about.
2. Paste 8 to 30 related queries with impressions and position, plus the top results' headings if you have them.
3. Run the skill and read the "Not for this page" and "Judgment call" lines first.
4. Cut or keep each judgment call, then approve the outline.
5. Run it on five more topics before you trust it. **lowob** ran it once on a small sample.

If you'd like a content plan built from your own search data, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### Where do I get the queries?

From the Performance report in Search Console: export the Queries tab.

### How many rows can I export?

The interface shows up to 1,000 rows. The API allows up to 25,000 rows a request.

### Do I need the competitors' headings?

Only to find gaps. Without them the skill claims no gap.

### Is average position exact?

No. It is an average across many searches.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: upload a skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Google Search Console help: performance report](https://support.google.com/webmasters/answer/7576553)
- [Search Console API: searchanalytics.query](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- [Google Search Console help: bulk export](https://support.google.com/webmasters/answer/12918484)
- [Google: debugging traffic drops](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)
- [Google: SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [lowob: Google Search Console](https://lowob.com/synapse/tools/google-search-console/)
- [lowob: Claude](https://lowob.com/synapse/tools/claude/)
- [lowob: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [lowob: Ahrefs](https://lowob.com/synapse/tools/ahrefs/)
- [lowob: Semrush](https://lowob.com/synapse/tools/semrush/)
- [lowob: groundcontrol directory](https://lowob.com/research/ground-control/directory/)
- [lowob: AI credits explained](https://lowob.com/research/ai-credits-explained/)
- [lowob: SEO platforms and crawlers](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/)
- [lowob: what SEO is now](https://lowob.com/research/what-seo-is-now/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Google Search Console Review (2027)](https://lowob.com/synapse/tools/google-search-console/)
- [AI Credits Explained: What One Costs, How They Burn, and How to Budget](https://lowob.com/research/ai-credits-explained/)
- [The Best SEO Tools for 2027](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/)
- [What SEO Is Now: How Search Ranking Works Today](https://lowob.com/research/what-seo-is-now/)
- [The Best AI Writing and Research Assistants for 2027](https://lowob.com/synapse/stack/writing-and-research-assistants/)
