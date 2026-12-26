# Explain why a metric changed

Source: https://lowob.com/research/ground-control/skills/explain-a-metric-change/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Breaks a metric change into its parts (which segment moved, and whether it was a change in mix or in performance) so you know where to look.

**What it does:** Breaks a metric change into its parts (which segment moved, and whether it was a change in mix or in performance) so you know where to look.

groundcontrol by **lowob** BETA · Skills library · Data and analytics · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing, since it only reads your numbers and explains them. Confirm the likely cause before anyone acts on it.

## When does splitting a metric help?

Use it when a rate has moved, like conversion, click-through or churn, and you have the same segments for both periods. It separates two things that look the same on a dashboard: more of your traffic coming from a weaker segment, and a segment that got worse. You'd fix those in different ways, so figure out which one you have before you change the site.

For a plain total like revenue, the segment table still shows where the change came from, but the mix and rate math in Step 3 is written for rates. If all you have is one overall number for each period there's nothing to split yet, so get a breakdown by device or channel first.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: explain-a-metric-change
description: "Diagnoses why a KPI changed (conversion rate, revenue, churn, CPA, average order value) by splitting it across segments such as device, channel, country or plan, separating mix effects (more traffic from a weaker segment) from rate effects (a segment got worse), and showing the math. Ends with the likely driver, what would confirm it, and next checks. Use for 'why did X drop' questions and analytics investigations."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/explain-a-metric-change/
---
# Explain why a metric changed

## Step 1: State the change
Metric, before, after, change in points or units, and percent.

## Step 2: Split by segment
Use the segments the user provides (device, channel, region, plan, new vs returning). For each: before and after volume, share of total, and the metric.

## Step 3: Mix vs rate
For a rate metric (conversion rate, CTR, churn rate):
- **Rate effect:** recompute the total using last period's mix with this period's segment rates.
- **Mix effect:** the rest of the change (this period's actual minus the rate-effect result).
- The split depends on the order you do it in, so also do it the other way round (this period's mix with last period's rates) and report both as a range.
Show the arithmetic.

## Step 4: Conclude
- The biggest driver, in plain words.
- What would confirm it (a release date, a tracking change, a campaign that shifted traffic).
- Two or three next checks.
Never claim a cause that the segments don't show. Check for tracking changes before blaming people or products.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Explain why a metric changed

## Step 1: State the change
Metric, before, after, change in points or units, and percent.

## Step 2: Split by segment
Use the segments the user provides (device, channel, region, plan, new vs returning). For each: before and after volume, share of total, and the metric.

## Step 3: Mix vs rate
For a rate metric (conversion rate, CTR, churn rate):
- **Rate effect:** recompute the total using last period's mix with this period's segment rates.
- **Mix effect:** the rest of the change (this period's actual minus the rate-effect result).
- The split depends on the order you do it in, so also do it the other way round (this period's mix with last period's rates) and report both as a range.
Show the arithmetic.

## Step 4: Conclude
- The biggest driver, in plain words.
- What would confirm it (a release date, a tracking change, a campaign that shifted traffic).
- Two or three next checks.
Never claim a cause that the segments don't show. Check for tracking changes before blaming people or products.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named explain-a-metric-change; Claude packages it for you to add. Or make a folder named explain-a-metric-change, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/explain-a-metric-change/ (for you) or .claude/skills/explain-a-metric-change/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /explain-a-metric-change to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Our conversion rate fell from 3.0% to 2.4%. Explain it.

Last month: Desktop 4,000 sessions, 160 conversions. Mobile 6,000 sessions, 140 conversions.
This month: Desktop 3,000 sessions, 120 conversions. Mobile 9,000 sessions, 168 conversions.
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.

Keep an eye on the counts as well as the rate. In this sample the conversion rate falls by 20%, but conversions only go from 300 to 288, because sessions grew from 10,000 to 12,000.

### Before: the sample input

Sample input

```
Last month: Desktop 4,000 sessions / 160 conversions; Mobile 6,000 / 140. Total 10,000 / 300 (3.0%).
This month: Desktop 3,000 / 120; Mobile 9,000 / 168. Total 12,000 / 288 (2.4%).
```

### After: the skill’s output

Skill output

```
The change: conversion rate fell from 3.0% to 2.4%, down 0.6 points (-20%).

| Segment | Sessions (share) before | After | Rate before | Rate after |
|---|---|---|---|---|
| Desktop | 4,000 (40%) | 3,000 (25%) | 4.00% | 4.00% |
| Mobile | 6,000 (60%) | 9,000 (75%) | 2.33% | 1.87% |
| Total | 10,000 | 12,000 | 3.00% | 2.40% |

Mix vs rate
- Order 1 (rates first): last month's mix with this month's rates = 0.40 x 4.00% + 0.60 x 1.87% = 2.72%. Rate effect: 3.00% to 2.72% = -0.28 points. Mix effect: 2.72% to 2.40% = -0.32 points.
- Order 2 (mix first): this month's mix with last month's rates = 0.25 x 4.00% + 0.75 x 2.33% = 2.75%. Mix effect: 3.00% to 2.75% = -0.25 points. Rate effect: 2.75% to 2.40% = -0.35 points.
- So the drop is roughly half mix and half rate: mix -0.25 to -0.32 points, rate -0.28 to -0.35 points.

Conclusion
Two things happened at once. A much bigger share of traffic came from mobile, which converts at about half the desktop rate (mix). And mobile itself got worse, from 2.33% to 1.87% (rate). Desktop didn't change.

What would confirm it
- A source of new mobile traffic this month (a social campaign, a new referral) for the mix part.
- A mobile site or checkout change, or a tracking change on mobile, for the rate part.

Next checks
1. Mobile sessions by channel: where did the extra 3,000 come from?
2. Mobile conversion rate by channel: did the existing mobile traffic drop, or only the new traffic?
3. Mobile funnel steps (cart, checkout) for a new drop-off.
```

## Make it yours

- Add your usual segments, in the order you check them.
- For a large export, have Claude Code or a spreadsheet work out the table, then let the skill explain it.
- Add 'check the release log and tracking changelog first' if you keep one.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It blames mobile users without looking at mix. | Step 3 is there for exactly this, so ask it to show the math in both orders. |
| Rounding changes the answer. | Ask it to carry two decimals through the math. |
| No segments given. | It can't split the change without them, so give it at least one breakdown, such as device or channel. |

## Tools this skill uses

- **Google Analytics**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Analytics); [**lowob** directory entry](https://lowob.com/reach/directory/analytics-and-attribution/#google-analytics)
- **PostHog**: [groundcontrol review](https://lowob.com/synapse/tools/posthog/); [vendor site](https://posthog.com)
- **Google Sheets**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Sheets); [vendor site](https://sheets.google.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Claude Code**: [groundcontrol review](https://lowob.com/synapse/tools/claude-code/); [vendor site](https://claude.com/claude-code)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Write a weekly analytics summary](https://lowob.com/research/ground-control/skills/weekly-analytics-summary/): Turns this week's and last week's site numbers into a five-line summary anyone can read, with what moved, what might explain it, and one thing to do.
- [Write a spreadsheet formula and test it](https://lowob.com/research/ground-control/skills/spreadsheet-formula-helper/): Writes the formula you need for Google Sheets and Excel from a plain description, explains it, and tests it on sample rows before you paste it in.
- [Code open-text survey responses](https://lowob.com/research/ground-control/skills/code-open-text-responses/): Sorts open-ended survey or review answers into a small set of themes with counts and real quotes, so free text becomes something you can chart.

## Record

| id | lowob/explain-a-metric-change |
| --- | --- |
| job | data-and-analytics |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/explain-a-metric-change/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
