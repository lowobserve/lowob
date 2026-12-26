# Refresh a page that's losing traffic

Source: https://lowob.com/research/ground-control/skills/refresh-a-decaying-page/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Works out why a page lost search traffic from two Search Console date ranges, then writes a refresh plan. Free AI skill with a tested sample.

**What it does:** Reads a before-and-after Search Console comparison for one page, works out why it slipped, and writes a refresh plan with the exact sections to add, update or cut.

groundcontrol by **lowob** BETA · Skills library · SEO · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing to approve while it runs, because it gives you a plan and never touches the page. You decide which edits to make.

## Before you rewrite the page

Run this first when a page has slipped, because the fix depends on what was lost. A page that lost position needs better or newer content, and one that kept its position but lost clicks may only need a new title and description. You need two matching date ranges from Search Console. Google's own steps for a traffic drop start from a 16-month view, which is long enough to compare the same months a year apart, as the sample does. The fuller walkthrough is in [how to refresh decaying pages](https://lowob.com/research/agents/refresh-decaying-pages/).

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: refresh-a-decaying-page
description: "Diagnoses content decay for one page from a Search Console date comparison (clicks, impressions, position by query) plus the page outline and last updated date, then writes a refresh plan: what changed, likely causes (outdated facts, new intent, competitors, cannibalization), and specific edits. Use for traffic drops, content refreshes and 'why is this page declining' questions."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/refresh-a-decaying-page/
---
# Refresh a page that's losing traffic

## Step 1: Read the comparison
For each query: clicks, impressions and position, before and after. Compute the change for each. Sort by lost clicks.

## Step 2: Diagnose
Name the pattern:
- **Position fell, impressions steady:** others now outrank you. Likely: outdated content, thinner coverage, a fresher competitor.
- **Impressions fell, position steady:** fewer people searching, or the results page changed (AI answers, more ads, new features). Check whether a query is seasonal.
- **Clicks fell, position and impressions steady:** your snippet lost appeal, or an AI answer or feature now takes the click. Rewrite title and description; make the answer quotable.
- **New queries appearing:** the intent is shifting. Cover the new angle.
- **Two of your pages trading positions:** cannibalization. Merge or split clearly.
Say which pattern fits and how sure you are. Don't claim a cause the data can't show.

## Step 3: Refresh plan
- Facts or dates to update (list them; mark `[check]` where you need current data).
- Sections to add, rewrite or cut, with one line each.
- Title and description rewrite if clicks fell.
- An "Updated [month year]" note, only if the refresh is substantial.
- How to measure: the same comparison, four to six weeks after the refresh.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Refresh a page that's losing traffic

## Step 1: Read the comparison
For each query: clicks, impressions and position, before and after. Compute the change for each. Sort by lost clicks.

## Step 2: Diagnose
Name the pattern:
- **Position fell, impressions steady:** others now outrank you. Likely: outdated content, thinner coverage, a fresher competitor.
- **Impressions fell, position steady:** fewer people searching, or the results page changed (AI answers, more ads, new features). Check whether a query is seasonal.
- **Clicks fell, position and impressions steady:** your snippet lost appeal, or an AI answer or feature now takes the click. Rewrite title and description; make the answer quotable.
- **New queries appearing:** the intent is shifting. Cover the new angle.
- **Two of your pages trading positions:** cannibalization. Merge or split clearly.
Say which pattern fits and how sure you are. Don't claim a cause the data can't show.

## Step 3: Refresh plan
- Facts or dates to update (list them; mark `[check]` where you need current data).
- Sections to add, rewrite or cut, with one line each.
- Title and description rewrite if clicks fell.
- An "Updated [month year]" note, only if the refresh is substantial.
- How to measure: the same comparison, four to six weeks after the refresh.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named refresh-a-decaying-page; Claude packages it for you to add. Or make a folder named refresh-a-decaying-page, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills need code execution turned on, which is in Settings > Capabilities on a personal plan and in Organization settings on Team and Enterprise. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/refresh-a-decaying-page/ (for you) or .claude/skills/refresh-a-decaying-page/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /refresh-a-decaying-page to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
This page lost traffic. Diagnose it and write a refresh plan.

Page: /guides/best-budget-laptops/ (last updated March 2025)
Outline: Intro / Top 5 picks (2025 models) / What to look for / FAQ

Query | clicks before | clicks after | impr before | impr after | pos before | pos after
best budget laptop | 420 | 150 | 9,000 | 8,700 | 3.2 | 7.9
cheap laptop for students | 180 | 60 | 4,100 | 4,000 | 4.0 | 8.5
budget laptop 2026 | 0 | 12 | 0 | 2,900 | 0 | 14.0
(Before = Oct-Nov 2025, After = Oct-Nov 2026)
```

## What you should see

Tested by **lowob** on December 20, 2026.

The skill gave this back on the sample. Expect different wording on your page, but the same order, which is what changed, the diagnosis with how sure it is, then the plan.

The useful part here is the confidence line. It's fairly sure other pages now rank higher, because position fell while impressions held, and only medium on the old content being the whole reason, because no competitor pages were in the data. Before you spend a day on new laptop picks, look at what ranks above you now.

### Before: the sample input

Sample input

```
Page: /guides/best-budget-laptops/ (last updated March 2025)
Outline: Intro / Top 5 picks (2025 models) / What to look for / FAQ
best budget laptop: clicks 420 -> 150, impr 9,000 -> 8,700, pos 3.2 -> 7.9
cheap laptop for students: clicks 180 -> 60, impr 4,100 -> 4,000, pos 4.0 -> 8.5
budget laptop 2026: clicks 0 -> 12, impr 0 -> 2,900, pos n/a -> 14.0
```

### After: the skill’s output

Skill output

```
What changed (same two months, year over year)
| Query | Clicks | Impressions | Position |
|---|---|---|---|
| best budget laptop | -270 (420 to 150) | -300 | 3.2 to 7.9 |
| cheap laptop for students | -120 (180 to 60) | -100 | 4.0 to 8.5 |
| budget laptop 2026 | +12 | +2,900 (new) | new at 14.0 |
Net: -378 clicks.

Diagnosis: position fell while impressions held steady, on both main queries. Others now outrank the page. The page's picks are 2025 models and it hasn't been updated since March 2025, while searchers now add "2026". Most likely cause: the content is outdated. Confidence: fairly high on "outranked", medium on "outdated" being the whole reason (competitor pages aren't in this data).

Refresh plan
1. Replace "Top 5 picks (2025 models)" with current models. [check: current models and prices on the refresh date]
2. Add a "Best for students" pick and a short section, since that query lost 120 clicks.
3. Update "What to look for" with current spec baselines (RAM, storage, battery). [check]
4. Retitle: "Best Budget Laptops (2026): 5 Picks Under [price] [check]" and update the meta description to match.
5. Add a dated line: "Updated [month] 2026: new picks and prices."
6. Keep the URL; don't add a year to it, so next year's refresh is easy.
Measure: rerun this comparison 4 to 6 weeks after the refresh.
```

## Make it yours

- Add how often you refresh each type of page, for example 'buying guides every 6 months, how-tos every 12'.
- Paste in the headings from competing pages as well, then run the [content gaps skill](https://lowob.com/research/ground-control/skills/find-content-gaps-serp/) on the same page.
- Keep a refresh log in a sheet with the page, the date, what changed and the result at six weeks.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It blames an algorithm update with no evidence. | Step 2 tells it not to claim a cause the data can't show. Ask how confident it is and what data would confirm it. |
| It fills in current product names from memory. | Those should be marked [check]. Replace them with what you find on the day you refresh the page. |
| It mistakes a seasonal drop for decay. | Compare the same months a year apart, as the sample does. |

## Tools this skill uses

- **Google Search Console**: [groundcontrol review](https://lowob.com/synapse/tools/google-search-console/); [vendor site](https://search.google.com/search-console)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Ahrefs**: [groundcontrol review](https://lowob.com/synapse/tools/ahrefs/); [vendor site](https://ahrefs.com)
- **Semrush**: [groundcontrol review](https://lowob.com/synapse/tools/semrush/); [vendor site](https://semrush.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Cluster Search Console queries](https://lowob.com/research/ground-control/skills/cluster-search-console-queries/): Groups a Search Console query export into topic clusters, totals clicks and impressions for each, and says which page should own each cluster and what to do next.
- [Find content gaps against the results page](https://lowob.com/research/ground-control/skills/find-content-gaps-serp/): Compares your page with the pages that rank above it and lists the subtopics, questions and formats you're missing, plus one angle nobody covers.
- [Audit a page's on-page SEO](https://lowob.com/research/ground-control/skills/audit-on-page-seo/): Checks one page against a short on-page SEO checklist (title, description, headings, answer-first intro, links, images, schema, URL) and gives a ranked fix list with rewrites.

## Record

| id | lowob/refresh-a-decaying-page |
| --- | --- |
| job | seo |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/refresh-a-decaying-page/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
