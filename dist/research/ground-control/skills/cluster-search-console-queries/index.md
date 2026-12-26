# Cluster Search Console queries

Source: https://lowob.com/research/ground-control/skills/cluster-search-console-queries/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: A free AI skill that groups Search Console queries into topics, totals clicks and impressions, and names the page and next step for each one.

**What it does:** Groups a Search Console query export into topic clusters, totals clicks and impressions for each, and says which page should own each cluster and what to do next.

groundcontrol by **lowob** BETA · Skills library · SEO · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing, since it only reads the export and recommends. Go over the top three actions before anyone edits a page.

## When should you cluster your Search Console queries?

Do it when you have a long list of queries and no clear idea which page to work on next. In the sample on this page, four queries that look separate turn out to be one topic with 5,100 impressions, and there's already a page that should own it.

It won't help much on a new site with only a few impressions, because averages built on so little don't tell you anything. The skill also can't see the results page, so search for the top cluster yourself before you rewrite something. There's a longer walkthrough in [how to cluster queries into topics](https://lowob.com/research/agents/cluster-queries-into-topics/).

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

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
Expect columns like query, clicks, impressions, CTR, position. If there is a page column, use it. If the user also lists their site's pages, use those for mapping. Say how many rows you received.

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

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Cluster Search Console queries

## Step 1: Read the export
Expect columns like query, clicks, impressions, CTR, position. If there is a page column, use it. If the user also lists their site's pages, use those for mapping. Say how many rows you received.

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

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named cluster-search-console-queries; Claude packages it for you to add. Or make a folder named cluster-search-console-queries, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/cluster-search-console-queries/ (for you) or .claude/skills/cluster-search-console-queries/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /cluster-search-console-queries to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Cluster this Search Console export (last 3 months). Our pages: /crm-basics/ and /blog/sales-pipeline/.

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

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.

### Before: the sample input

Sample input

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

### After: the skill’s output

Skill output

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

**What changed and why:** Position is weighted by impressions (for example, Choosing a CRM: 46,350 / 5,100 = 9.1), and the totals were checked against the raw rows before the answer went out.

## Make it yours

- Export 3 to 16 months from Search Console (Performance, then Export). An export **lowob** worked from [held 1,000 rows](https://lowob.com/research/agents/analyze-search-console/), which can leave out small queries on a bigger site, and the API can return up to 25,000 rows per request. Past about 1,000 rows, run it in Claude Code or with a spreadsheet so the math is done in code.
- Add your list of pages so every cluster gets an owner.
- Add a rule for your brand, for example 'Queries containing my brand name go in Brand.'
- Run it once a month and keep the cluster names the same so you can compare.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| Totals don't match the export. | Step 3 asks it to check. If it still drifts, ask it to compute in code (Claude Code or a code tool) or paste fewer rows per pass. |
| Clusters are too broad ('CRM'). | Ask: 'A cluster is what one page can fully answer. Split any cluster with two intents.' |
| It recommends a new page for every cluster. | Give it your page list; most clusters belong to a page you already have. |
| Average position looks wrong. | Make sure it is impression-weighted, not a simple average of the rows. |

## Tools this skill uses

- **Google Search Console**: [groundcontrol review](https://lowob.com/synapse/tools/google-search-console/); [vendor site](https://search.google.com/search-console)
- **Bing Webmaster Tools**: [groundcontrol review](https://lowob.com/synapse/tools/bing-webmaster-tools/); [vendor site](https://www.bing.com/webmasters)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Claude Code**: [groundcontrol review](https://lowob.com/synapse/tools/claude-code/); [vendor site](https://claude.com/claude-code)
- **Google Sheets**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Sheets); [vendor site](https://sheets.google.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Write schema markup](https://lowob.com/research/ground-control/skills/write-schema-markup/): Writes valid JSON-LD structured data for a page using only facts that are visible on the page, then tells you how to test it.
- [Check internal links](https://lowob.com/research/ground-control/skills/check-internal-links/): Reads a list of your pages and the links between them, then finds orphan pages, broken links and weak spots, and suggests specific links with anchor text.
- [Write meta titles and descriptions](https://lowob.com/research/ground-control/skills/write-meta-titles-descriptions/): Writes title tags and meta descriptions for a batch of pages, within length limits, each one matching what the page actually offers.

## Record

| id | lowob/cluster-search-console-queries |
| --- | --- |
| job | seo |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/cluster-search-console-queries/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
