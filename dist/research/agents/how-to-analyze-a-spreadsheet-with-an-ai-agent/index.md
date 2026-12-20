# How to analyze a spreadsheet with an AI agent (and check its math)

Source: https://lowob.com/research/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Copy a skill that explains what changed in your numbers, works from a file and checks every figure two ways. Includes a 5-minute test and a worked example.

<section id="answer">

**To analyze a spreadsheet with an AI agent, give it the file read-only, ask what changed and why, and require it to work out every number two ways and list any blank, text or duplicate cells it found first. A person reads the check line before any number goes into a report or a decision.**

</section>

**IN SHORT:** An agent is good at explaining why a number moved and bad at being trusted on arithmetic. So make it prove each figure two different ways and show you when they disagree. Then you only have to read one line.

## Key facts

| Fact | Detail |
|---|---|
| The skill's working rules | Read the file and never change it; write results to a new file or tab. Work out every number two ways; if they differ, say so and show both. List blanks, text in number cells and duplicates before calculating (the skill text) |
| Locking the agent down | `allowed_tools` does not constrain `bypassPermissions`; in that mode unlisted tools are approved too. A deny rule does constrain it ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Worked sample, checked by hand | Conversion rate 3.0% to 2.4% is a 0.6-point drop. Depending on the order you split mix and rate, each effect lands between 0.25 and 0.35 points (**lowob**'s hand check of the skill's sample) |
| Analysis tools | Julius AI $20 a month; Hex $36 a user a month; Metabase free and open source, with cloud from $100 a month; Data Studio free ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Claude | $20 a month, or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Pilot on **lowob**'s own file | Not run yet. **lowob** plans to compare an agent against a script on **lowob**'s tools data (1,031 entries) and publish the result; none is published as of December 20, 2026 |

## Want this? Copy this skill

Hand an agent a spreadsheet and ask "what changed and why". This is the groundcontrol skill "Explain why a metric changed", with a section for working from a file: it calculates every number two ways and tells you if they differ.

```markdown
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

1. **Claude (claude.ai or desktop):** paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `explain-a-metric-change`, zip the folder and upload it at Customize > Skills > + > Upload a skill. This needs code execution turned on.
2. **Claude Code:** save it to `.claude/skills/explain-a-metric-change/SKILL.md` in a project, or `~/.claude/skills/explain-a-metric-change/SKILL.md` for every project. Then type `/explain-a-metric-change`.
3. **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Whether your ChatGPT plan supports skills is not confirmed as of December 20, 2026.

Then send this as your first message:

```text
Our conversion rate fell from 3.0% to 2.4%. Explain it.

Last month: Desktop 4,000 sessions, 160 conversions. Mobile 6,000 sessions, 140 conversions.
This month: Desktop 3,000 sessions, 120 conversions. Mobile 9,000 sessions, 168 conversions.
```

## What you should see

*Tested by **lowob** on December 20, 2026, in the groundcontrol skills library, using this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Last month: Desktop 4,000 sessions / 160 conversions; Mobile 6,000 / 140. Total 10,000 / 300 (3.0%).
This month: Desktop 3,000 / 120; Mobile 9,000 / 168. Total 12,000 / 288 (2.4%).
```

**After (the skill's output)**

```text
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
- As an agent, ask it to write the check as a formula next to your data so you can see both numbers in the sheet.

## When it goes wrong

| What you see | What to do |
|---|---|
| It blames mobile users without looking at mix. | Step 3 is the point of the skill. Ask for both orders. |
| Rounding changes the answer. | Ask it to carry two decimals through the math. |
| No segments given. | It can't split the change. Give at least one segment breakdown. |
| It reports a total that is slightly off because a cell holds text such as "1,200 units". | Keep the rule "list blanks, text in number cells and duplicates before you calculate". |

## What can an agent do with a spreadsheet, and what can't it?

It can read a table, split a change by segment, spot a pattern and explain it in plain words. That is why this skill makes it show a second method instead of asking you to trust one. It can't know why a number moved, only what the numbers allow. A tracking change, a campaign or a release date is something you have to confirm.

Visual: From a file to a checked finding

1. Input: Spreadsheet file, read-only
2. Agent step: List blanks, text and duplicates
3. Agent step: Work out each number two ways
4. Agent step: Split change into mix and rate
5. Person approves: Person reads the check line
6. Output: Draft finding

## Why give it the file read-only?

Because the worst outcome of a data question is a quietly changed source. The skill reads the file, never edits it and writes results to a new file or a new tab. Letting an agent run scripts on your files? Use a sandbox with minimal privileges, and a deny rule rather than only an allow list. An allow list alone does not constrain an agent running in bypass mode.

## What is mix versus rate?

It is the one idea that explains most "why did this fall" questions. A rate (conversion rate, click-through rate, churn) can move because the rate inside each segment changed, or because the share of volume moved between segments, or both. In the sample, conversion fell from 3.0% to 2.4%. Mobile's share of sessions grew from 60% to 75%, and mobile converts at about half the desktop rate (mix). Mobile also got worse, from 2.33% to 1.87% (rate). Desktop held at 4.00%.

| Segment | Sessions before | Sessions after | Rate before | Rate after |
|---|---|---|---|---|
| Desktop | 4,000 | 3,000 | 4.00% | 4.00% |
| Mobile | 6,000 | 9,000 | 2.33% | 1.87% |
| Total | 10,000 | 12,000 | 3.00% | 2.40% |

The split depends on which you compute first. Rates first gives a rate effect of -0.28 points and a mix effect of -0.32. Mix first gives -0.25 and -0.35. So the drop is roughly half and half, and the skill reports it as a range.

Visual: The library's real run

1. Before (Question): Our conversion rate fell from 3.0% to 2.4%. Explain it.
2. After (Skill output): Half the drop is mix (more mobile traffic) and half is rate (mobile itself got worse). Desktop did not change.

## What is the two-methods check?

The agent must produce each number two ways, for example a formula and a short script, or two different formulas, and report any difference. When they agree, you can trust the arithmetic. When they differ, you see both and decide. This catches the failure **lowob** worries about most: a total that is slightly off and looks fine. It does not catch a wrong question or a wrong conclusion, so you still read the conclusion.

**lowob** has not yet run its pilot on its own file, a table of 1,031 tool entries where a script supplies the ground truth for five questions. When it does, each question, the agent's answer and the script's answer will be published side by side. Until then, treat this method as sound reasoning with a worked sample, not as measured accuracy. The guide to [evaluating an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/) covers grading whole answers.

## What about blanks, text in number cells and duplicates?

It lists them before it calculates and says how it treated each one. A cell that holds "1,200 units" as text, a blank row or a duplicated order can each shift a total without any visible error. When totals disagree between tools, that is often the cause; **lowob**'s page on [three dashboards that claim the same sale](https://lowob.com/research/three-dashboards-claim-the-same-sale/) shows how disagreeing numbers happen.

## How do you go from an answer to an action?

The conclusion comes with a "What would confirm it" list and "Next checks". In the sample: find where the extra 3,000 mobile sessions came from, check mobile conversion by channel, and look at the mobile funnel for a new drop-off. At Quillmoor, **lowob**'s example company of 12 people, the ops lead exports last month's and this month's website sessions and sales by device. The agent explains the conversion drop, and the ops lead checks the two-methods line before sharing it.

## When should you write a formula instead?

Same analysis every week? Put the formula in the sheet. Need to know why a number moved? Ask the agent. Need a plain summary? A pivot table is enough. Start with the chat you already have, and move to a sheet-native tool only if the weekly routine justifies it. Workbooks like the [stack audit workbook](https://lowob.com/research/stack-audit-workbook-kit/) and the [model gateway economics spreadsheet](https://lowob.com/research/the-model-gateway-economics-spreadsheet/) are examples of sheets worth analyzing. For analytics tooling, see **lowob**'s [analytics and attribution stack](https://lowob.com/synapse/stack/analytics-and-attribution/).

Visual: Which way do I analyze it?

- Question: Same analysis every week?
-   If yes: Answer: Put the formulas in the sheet: Skill #47 writes them.
-   If no: Question: Need to know why a number moved?
-     If yes: Answer: Ask the agent: Use the two-methods check.
-     If no: Answer: Use a pivot table
Visual: This agent's five parts

1. Model, used. Any capable chat model
2. Instructions, used. Two ways; data problems first
3. Skills, used. explain-a-metric-change
4. Tools, used. Read file; optional script
5. Memory, not used

## What we'd do this week

1. Pick one metric that moved last month and export it by one segment (device, channel or region).
2. Give the file to the agent read-only and run the sample first.
3. Read the check line before the conclusion.
4. Confirm one cause with a source other than the agent, such as a release log.
5. If you repeat the question weekly, move it into a sheet formula.

Want help building your first agent? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Can I trust the numbers an agent gives me?

Trust them after the two-methods check. Ask it to show both and to say when they differ.

### Will it change my file?

Not if you give it read-only access and have it write results to a new tab.

### Which tool should I use?

Start with the chat you have. Move to a sheet-native tool only if you run the same analysis weekly.

### Has **lowob** measured how accurate this is?

Not yet. The sample was checked by hand, and the pilot against a script on a real file is planned, with no result published as of December 20, 2026.

## Sources

- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [How to evaluate an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/)
- [Three dashboards claim the same sale](https://lowob.com/research/three-dashboards-claim-the-same-sale/)
- [Stack audit workbook kit](https://lowob.com/research/stack-audit-workbook-kit/)
- [The model gateway economics spreadsheet](https://lowob.com/research/the-model-gateway-economics-spreadsheet/)
- [Analytics and attribution stack](https://lowob.com/synapse/stack/analytics-and-attribution/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Model Gateway Economics Spreadsheet](https://lowob.com/research/the-model-gateway-economics-spreadsheet/)
- [The 2027 Stack Audit Workbook as a Spreadsheet (Free CSV)](https://lowob.com/research/stack-audit-workbook-kit/)
- [Three Dashboards Claim the Same Sale](https://lowob.com/research/three-dashboards-claim-the-same-sale/)
- [The Best Analytics and Attribution Tools for 2027](https://lowob.com/synapse/stack/analytics-and-attribution/)
- [How to Evaluate an AI Agent: Tests, Metrics and Graders](https://lowob.com/research/how-to-evaluate-an-ai-agent/)
