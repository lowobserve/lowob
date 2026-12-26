# How to analyze a spreadsheet with an AI agent (and check its math)

Source: https://lowob.com/research/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Copy a skill that explains what changed in your numbers, works from a file and checks every figure two ways. Includes a 5-minute test and a worked example.

**To analyze a spreadsheet with an AI agent, give it the file read-only, ask what changed and why, and require it to work out every number two ways and list any blank, text or duplicate cells it found first. A person reads the check line before any number goes into a report or a decision.**

**IN SHORT:** An agent is good at showing which part of your data moved a number, but you can't just trust its arithmetic. So make it prove each figure two different ways and show you when they disagree, and read that check line before anything else.

## Key facts

| Fact | Detail |
| --- | --- |
| The skill's working rules | Read the file and never change it; write results to a new file or tab. Work out every number two ways; if they differ, say so and show both. List blanks, text in number cells and duplicates before calculating (the skill text) |
| Locking the agent down | `allowed_tools` does not constrain `bypassPermissions`; in that mode unlisted tools are approved too. A deny rule does constrain it ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Worked sample, checked by hand | Conversion rate 3.0% to 2.4% is a 0.6-point drop. Depending on the order you split mix and rate, each effect lands between 0.25 and 0.35 points (**lowob**'s hand check of the skill's sample) |
| Analysis tools | Julius AI $20 a month; Hex $36 a user a month; Metabase free and open source, with cloud from $100 a month; Data Studio free ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Claude | $20 a month, or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Pilot on **lowob**'s own file | Not run yet. **lowob** plans to compare an agent against a script on **lowob**'s tools data (1,031 entries) and publish the result; none is published as of December 20, 2026 |

## Want this? Copy this skill

This one is for when you want to hand an agent a spreadsheet and ask "what changed and why". It's the groundcontrol skill "Explain why a metric changed" with a section added for working from a file, so it calculates every number two ways and tells you if they differ.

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

## Running as an agent
- Read the file you were given and never change it. Write results to a new file or a new tab.
- Work out every number two ways (for example a formula and a short script, or two different formulas). If they differ, say so and show both.
- Round only at the end. Write the exact rows you used for each total.
- If a column has blanks, text in number cells or duplicate rows, list them before you calculate and say how you treated them.
- Save the result as a draft. A person reads the "What would confirm it" list before anyone acts.
```

## Try it in 5 minutes

1. **Claude (claude.ai or desktop):** paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `explain-a-metric-change`, zip the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. This needs code execution turned on.
2. **Claude Code:** save it to `.claude/skills/explain-a-metric-change/SKILL.md` in a project, or `~/.claude/skills/explain-a-metric-change/SKILL.md` for every project. Then type `/explain-a-metric-change`.
3. **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Whether your ChatGPT plan supports skills is not confirmed as of December 20, 2026.

Then send this as your first message:

```
Our conversion rate fell from 3.0% to 2.4%. Explain it.

Last month: Desktop 4,000 sessions, 160 conversions. Mobile 6,000 sessions, 140 conversions.
This month: Desktop 3,000 sessions, 120 conversions. Mobile 9,000 sessions, 168 conversions.
```

## What you should see

*Tested by* ***lowob*** *on December 20, 2026, in the groundcontrol skills library, using this sample. That run didn't include the file rules added here, so it shows no two-ways check. Your wording will differ; the shape should not.*

**Before (the sample input)**

```
Last month: Desktop 4,000 sessions / 160 conversions; Mobile 6,000 / 140. Total 10,000 / 300 (3.0%).
This month: Desktop 3,000 / 120; Mobile 9,000 / 168. Total 12,000 / 288 (2.4%).
```

**After (the skill's output)**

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

**Checked by hand:** 3.0% to 2.4% is a 0.6-point drop, and the mix effect and the rate effect each land between 0.25 and 0.35 points depending on the order. The skill reports both orders as a range for that reason.

## Make it yours

- Add your standard segments in the order you usually check them.
- For large data, have Claude Code or a sheet compute the table, and let the skill explain it.
- Add "check the release log and tracking changelog first" if you keep one.
- As an agent, ask it to write the check as a formula in a new tab, so you can see both numbers in the sheet and your source data stays as it was.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It blames mobile users without looking at mix. | Step 3 is the point of the skill. Ask for both orders. |
| Rounding changes the answer. | Ask it to carry two decimals through the math. |
| No segments given. | It can't split the change. Give at least one segment breakdown. |
| It reports a total that is slightly off because a cell holds text such as "1,200 units". | Keep the rule "list blanks, text in number cells and duplicates before you calculate". |

## What can an agent do with a spreadsheet, and what can't it?

It can read a table, split a change by segment, spot a pattern and explain it in plain words, and this skill also makes it show a second method so you aren't asked to trust just one. What it can't do is tell you why a number moved beyond what the data shows, so a tracking change, a campaign or a release date is something you have to confirm.

![From a file to a checked finding. Steps: Spreadsheet file, read-only; List blanks, text and duplicates; Work out each number two ways; Split change into mix and rate; Person reads the check line; Draft finding.](https://lowob.com/assets/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent-1.svg)

The agent flow.

Text version of this visual

1. Input: Spreadsheet file, read-only
2. Agent step: List blanks, text and duplicates
3. Agent step: Work out each number two ways
4. Agent step: Split change into mix and rate
5. Person approves: Person reads the check line
6. Output: Draft finding

## Why give it the file read-only?

The worst thing that can come out of a data question is a source file that got changed without anyone noticing. So the skill reads the file, never edits it and writes results to a new file or a new tab. If you're letting an agent run scripts on your files, use a sandbox with minimal privileges and a deny rule, and don't rely on an allow list alone, which doesn't constrain an agent running in bypass mode.

## What is mix versus rate?

It's the one idea that explains most "why did this fall" questions. A rate (conversion rate, click-through rate, churn) can move because the rate inside each segment changed, because the share of volume moved between segments, or both. In the sample, conversion fell from 3.0% to 2.4%. Mobile's share of sessions grew from 60% to 75%, and mobile converts at about half the desktop rate, which is the mix part. Mobile also got worse, from 2.33% to 1.87%, which is the rate part, while desktop held at 4.00%.

| Segment | Sessions before | Sessions after | Rate before | Rate after |
| --- | --- | --- | --- | --- |
| Desktop | 4,000 | 3,000 | 4.00% | 4.00% |
| Mobile | 6,000 | 9,000 | 2.33% | 1.87% |
| Total | 10,000 | 12,000 | 3.00% | 2.40% |

The split depends on which one you work out first. If you do rates first you get a rate effect of -0.28 points and a mix effect of -0.32, and if you do mix first you get -0.25 and -0.35. So the drop is roughly half and half, and the skill reports it as a range.

![The library's real run. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent-3.svg)

The real test run.

Text version of this visual

1. Before (Question): Our conversion rate fell from 3.0% to 2.4%. Explain it.
2. After (Skill output): Half the drop is mix (more mobile traffic) and half is rate (mobile itself got worse). Desktop did not change.

## What is the two-methods check?

The agent has to produce each number two ways, say a formula and a short script, or two different formulas, and report any difference. When they agree the arithmetic is probably right, although both can still be wrong if they read the same bad cell, which is why the skill lists those first. When they differ you see both and decide. This catches the failure **lowob** worries about most, which is a total that's slightly off and looks fine. It won't catch a wrong question or a wrong conclusion, though, so you still need to read the conclusion.

Here's the check done by hand on the sample. This month's total is 288 conversions over 12,000 sessions, which is 2.40%. The second way is each device's rate times its share of sessions, 0.25 x 4.00% + 0.75 x 1.87%, which comes to 2.4025%. That small gap is only rounding, because mobile's rate is really 1.8667%, so the two match.

Now say the 9,000 was typed as "9,000 sessions" and got skipped. The first way gives 288 over 3,000, or 9.6%, and the second sees desktop as all of the traffic and gives 4.00%. They disagree, so you know to look. But if the mobile row was pasted in twice, the first way gives 456 over 21,000, or 2.17%, and the second gives 2.17% as well. Both agree and both are wrong, which is why you read the list of duplicates before you read the check line.

**lowob** hasn't run its pilot on its own file yet. That file is a table of 1,031 tool entries, and a script supplies the right answers to five questions. When the pilot runs, each question will be published with the agent's answer and the script's answer side by side. Until then, treat this method as sound reasoning with a worked sample and not as measured accuracy. The guide to [evaluating an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/) covers grading whole answers.

## What about blanks, text in number cells and duplicates?

The skill lists them before it calculates anything and says how it treated each one. A cell that holds "1,200 units" as text, a blank row or a duplicated order can each shift a total without any visible error, and that's often the cause when totals disagree between tools. **lowob**'s page on [three dashboards that claim the same sale](https://lowob.com/research/three-dashboards-claim-the-same-sale/) shows how disagreeing numbers happen.

## How do you go from an answer to an action?

Along with the conclusion you get a "What would confirm it" list and "Next checks". In the sample, those are to find where the extra 3,000 mobile sessions came from, check mobile conversion by channel, and look at the mobile funnel for a new drop-off. At Quillmoor, **lowob**'s example company of 12 people, the ops lead exports last month's and this month's website sessions and sales by device. The agent explains the conversion drop, and the ops lead checks the two-methods line before sharing it.

## When should you write a formula instead?

If it's the same analysis every week, put the formula in the sheet. Ask the agent when you need to know why a number moved, and if all you need is a plain summary, a pivot table is enough. Start with the chat you already have, and only move to a sheet-native tool if the weekly routine justifies it. Workbooks like the [stack audit workbook](https://lowob.com/research/stack-audit-workbook-kit/) and the [model gateway economics spreadsheet](https://lowob.com/research/the-model-gateway-economics-spreadsheet/) are examples of sheets worth analyzing. For analytics tooling, see **lowob**'s [analytics and attribution stack](https://lowob.com/synapse/stack/analytics-and-attribution/).

![Which way do I analyze it?. A decision tree that ends in a recommendation for each branch.](https://lowob.com/assets/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent-4.svg)

Which way do I analyze it?

Text version of this visual

- Question: Same analysis every week?
- If yes: Answer: Put the formulas in the sheet: A formula-writing skill can draft them.
- If no: Question: Need to know why a number moved?
- If yes: Answer: Ask the agent: Use the two-methods check.
- If no: Answer: Use a pivot table

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Any capable chat model
2. Instructions, used. Two ways; data problems first
3. Skills, used. explain-a-metric-change
4. Tools, used. Read file; optional script
5. Memory, not used

## What lowob would do this week

1. Pick one metric that moved last month and export it by one segment (device, channel or region).
2. Run the sample first, then give the agent your own file read-only.
3. Read the list of problem cells and the check line before the conclusion.
4. Confirm one cause with a source other than the agent, such as a release log.
5. If you repeat the question weekly, move it into a sheet formula.

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Can I trust the numbers an agent gives me?

You can rely on the arithmetic a lot more once it has passed the two-methods check, so ask the agent to show both and to say when they differ. Check the list of blanks, text cells and duplicates too, because both methods can read the same bad cell.

### Will it change my file?

Not if you give it read-only access and have it write results to a new tab.

### Which tool should I use?

Start with the chat you have. If the same question comes back every week, put the formula in the sheet, and only look at a sheet-native tool if that routine justifies paying for one.

### Has lowob measured how accurate this is?

Not yet. The sample was checked by hand, and the pilot against a script on a real file is planned, with no result published as of December 20, 2026.

In this series · **lowob** AGENTS · Module 6: Research, data and operations

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to get a market research brief you can trust from an AI agent](https://lowob.com/research/agents/how-to-run-a-market-research-brief-with-an-ai-agent/) Research, data and operations
- [How to write the weekly story behind your dashboard with an AI agent](https://lowob.com/research/agents/how-to-write-a-dashboard-narrative-with-an-ai-agent/) Research, data and operations
- [How to sort invoices and expenses with an AI agent (that never pays or posts)](https://lowob.com/research/agents/how-to-sort-invoices-and-expenses-with-an-ai-agent/) Research, data and operations
- [How to audit your software subscriptions with an AI agent](https://lowob.com/research/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent/) Research, data and operations
- [How to pull the key terms out of a contract with AI (not legal advice)](https://lowob.com/research/agents/how-to-summarize-contract-key-terms-with-ai/) Research, data and operations
- [How to track policy and compliance dates with an AI agent (without invented deadlines)](https://lowob.com/research/agents/how-to-track-policy-and-compliance-dates-with-an-agent/) Research, data and operations
- [How to write a job description and screening notes with AI (without ranking people)](https://lowob.com/research/agents/how-to-write-a-job-description-and-screening-notes-with-ai/) Research, data and operations
- [How to plan your week from your calendar with an AI agent](https://lowob.com/research/agents/how-to-plan-your-week-from-your-calendar-with-an-ai-agent/) Research, data and operations

## Next move

There's probably one number from last month that nobody on your team can fully explain, so export it by a single segment and have the agent work it out two ways. If the two don't agree, or the reason still isn't clear, bring what it found to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-analyze-a-spreadsheet-with-an-ai-) Starts with a free one-hour consultation.

## Sources

- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [How to evaluate an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/)
- [Three dashboards claim the same sale](https://lowob.com/research/three-dashboards-claim-the-same-sale/)
- [Stack audit workbook kit](https://lowob.com/research/stack-audit-workbook-kit/)
- [The model gateway economics spreadsheet](https://lowob.com/research/the-model-gateway-economics-spreadsheet/)
- [Analytics and attribution stack](https://lowob.com/synapse/stack/analytics-and-attribution/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to analyze a spreadsheet with an AI agent (and check its math). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent/](https://lowob.com/research/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of the two-methods check, with one mistake it catches and one it misses.
- December 23, 2026: Clarified what the two-methods check can and cannot catch.
- December 20, 2026: First published.
