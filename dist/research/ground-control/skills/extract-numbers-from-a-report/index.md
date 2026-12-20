# Pull every number out of a report

groundcontrol by **lowob** BETA · Skills library · Research · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Goes through a report or PDF and lists every statistic with its exact wording, unit, date, base and page, so nothing gets misquoted later.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: extract-numbers-from-a-report
description: "Extracts every statistic and figure from a report, study, filing or PDF into a table: the exact quote, the number, unit, what it measures, time period, sample or base, page or section, and flags for ambiguity (forecast vs actual, percent vs percentage points, missing base). Use before quoting a report in content, building charts, or comparing sources."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/extract-numbers-from-a-report/
---
# Pull every number out of a report

## Step 1: Extract
Go through the text in order. For every number that describes something (not page numbers or list numbering), record:
- exact quote (the sentence or clause),
- value and unit (%, $, people, x),
- what it measures,
- period (year, quarter, "as of"),
- base or sample (n=, "of respondents", "of US adults"),
- page or section,
- type: actual, forecast, estimate, target.

## Step 2: Flag
- Forecasts or targets that could be mistaken for actuals.
- Percent vs percentage points.
- Missing base or period.
- Numbers that conflict within the report.
- Rounded or "nearly" figures.

## Step 3: Output
The table, then the flags list, then "Safe to quote as-is": the figures with full context and no flags.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Pull every number out of a report

## Step 1: Extract
Go through the text in order. For every number that describes something (not page numbers or list numbering), record:
- exact quote (the sentence or clause),
- value and unit (%, $, people, x),
- what it measures,
- period (year, quarter, "as of"),
- base or sample (n=, "of respondents", "of US adults"),
- page or section,
- type: actual, forecast, estimate, target.

## Step 2: Flag
- Forecasts or targets that could be mistaken for actuals.
- Percent vs percentage points.
- Missing base or period.
- Numbers that conflict within the report.
- Rounded or "nearly" figures.

## Step 3: Output
The table, then the flags list, then "Safe to quote as-is": the figures with full context and no flags.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `extract-numbers-from-a-report`; Claude packages it for you to add. Or make a folder named `extract-numbers-from-a-report`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/extract-numbers-from-a-report/` (for you) or `.claude/skills/extract-numbers-from-a-report/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/extract-numbers-from-a-report` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Pull every number out of this report excerpt.

Page 4: "In our 2026 survey of 2,000 US adults, 38% said they had used an AI assistant for shopping in the past month, up 11 points from 2025."
Page 5: "We expect this share to pass 50% by 2028."
Page 7: "Nearly two-thirds of those users said it saved them time. Average basket size was $54, compared with $47 for non-users."
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
p4: 2026 survey of 2,000 US adults; 38% used an AI assistant for shopping in the past month; up 11 points from 2025.
p5: expect share to pass 50% by 2028.
p7: nearly two-thirds of users said it saved time; average basket $54 vs $47 for non-users.
```

**After (the skill's output)**

```text
| # | Quote | Value | Measures | Period | Base | Page | Type |
|---|---|---|---|---|---|---|---|
| 1 | "survey of 2,000 US adults" | 2,000 | survey sample size | 2026 | n/a | 4 | actual |
| 2 | "38% said they had used an AI assistant for shopping in the past month" | 38% | share who used an AI assistant for shopping | past month, 2026 survey | 2,000 US adults | 4 | actual |
| 3 | "up 11 points from 2025" | +11 percentage points | change in that share | 2025 to 2026 | same survey question, implied | 4 | actual |
| 4 | "pass 50% by 2028" | 50% | the same share | by 2028 | n/a | 5 | forecast |
| 5 | "Nearly two-thirds of those users said it saved them time" | "nearly two-thirds" (no exact figure given) | users who said it saved time | 2026 | AI shopping users (about 760 if 38% of 2,000) | 7 | actual |
| 6 | "Average basket size was $54" | $54 | average basket, users | 2026 | AI shopping users | 7 | actual |
| 7 | "compared with $47 for non-users" | $47 | average basket, non-users | 2026 | non-users | 7 | actual |

Flags
- #3 is percentage points, not percent: the share went from 27% to 38% (implied), which is a 41% relative increase. Don't write "up 11%".
- #4 is a forecast. Quote it as the report's expectation.
- #5 is rounded ("nearly two-thirds"). Don't convert it to a precise percent.
- #6 and #7: the report doesn't say whether the basket figures are from the survey (self-reported) or transaction data, or which period they cover.

Safe to quote as-is: #1, #2.
```

**What changed and why:** The 27% for 2025 and the 760 users are derived (38 minus 11; 38% of 2,000) and are labeled as implied, not as figures from the report.

## Make it yours

- For long PDFs, run it section by section and merge the tables.
- Add a 'chart-ready' output: only actual figures with full context, as CSV.
- Pair with the fact-check skill (03) when the numbers go into a draft.

## When it goes wrong

| What you see | What to do |
|---|---|
| Page numbers are missing from a PDF paste. | Paste with page markers, or use a PDF tool that keeps them. |
| Forecasts slip into 'actual'. | Ask for a second pass that lists every 'expect', 'will', 'by 20XX' sentence. |
| It calls 11 points '11%'. | Step 2 flags it. Ask for points vs percent on every change. |

## Tools this skill uses

- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)
- **ChatGPT**: [groundcontrol entry](https://lowob.com/cortex/tools/chatgpt/)
- **Zotero**: listed in the groundcontrol tool directory; [vendor site](https://www.zotero.org/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Write a research brief with citations](/research/ground-control/skills/research-brief-with-citations/): Answers a research question in a short brief where every claim carries a citation, the evidence is graded, and what isn't known is said out loud.
- [Watch competitors' pricing pages](/research/ground-control/skills/watch-competitor-pricing/): Keeps a dated snapshot of each competitor's pricing page and, on every run, reports exactly what changed: plans, prices, limits, wording and what it might mean.
- [Synthesize customer interviews](/research/ground-control/skills/customer-interview-synthesis/): Reads a set of customer interview notes and pulls out the themes, with how many people said each and their exact words, plus what surprised you.

## Record

| Field | Value |
|---|---|
| id | lowob/extract-numbers-from-a-report |
| job | research |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
