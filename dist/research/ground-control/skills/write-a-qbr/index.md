# Write a QBR

Source: https://lowob.com/research/ground-control/skills/write-a-qbr/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Turns a quarter's numbers, wins and issues into a quarterly business review: an executive summary, results against goals, what's next, and a slide outline.

**What it does:** Turns a quarter's numbers, wins and issues into a quarterly business review: an executive summary, results against goals, what's next, and a slide outline.

groundcontrol by **lowob** BETA · Skills library · Sales and CRM · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing to approve while it runs, because it only reads and drafts. Read the review yourself before the customer sees it.

## When this skill is worth using

It works best when you and the customer agreed goals at the start of the quarter, because the whole review is built on goals against results. If there weren't any, the skill asks once, and without them what you get is a report. It writes the document and an outline for eight slides, so for the hour itself use the [QBR template](https://lowob.com/research/qbr-template/), which has the 60-minute agenda. That template runs to ten slides, so pick one outline before you start building the deck.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: write-a-qbr
description: "Writes a quarterly business review (QBR) for a customer or internal account: one-paragraph executive summary, goals vs results with changes computed, wins, issues and what was done, value delivered, next quarter's plan with owners and dates, asks, and an eight-slide outline. Uses only the numbers supplied and shows the math. Use for customer success reviews, agency client reviews and account check-ins."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/write-a-qbr/
---
# Write a QBR

## Step 1: Inputs
Goals for the quarter, results (this quarter and last), wins, issues and fixes, usage or delivery data, next quarter's priorities, and what you need from the customer. Ask once for missing goals; without goals, it's a report, not a review.

## Step 2: Compute
For each metric: this quarter, last quarter, change (absolute and percent), and goal status (hit, close, missed). Show the formula once. Don't round in a way that changes the story.

## Step 3: Write
1. **Executive summary:** four sentences: headline result, the main reason, the main issue, the next-quarter focus.
2. **Goals vs results:** table.
3. **Wins:** three, each tied to a number or a concrete outcome.
4. **Issues and what we did:** honest, with what changed.
5. **Next quarter:** three priorities, each with an owner, date and measure.
6. **Asks:** what you need from them (access, decisions, introductions).
7. **Slide outline:** eight slides, one line each.

## Rules
- Only numbers from the inputs. Mark estimates.
- No spin: a missed goal is called missed, with the reason.
- Anonymize if asked: describe the customer by type and size.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write a QBR

## Step 1: Inputs
Goals for the quarter, results (this quarter and last), wins, issues and fixes, usage or delivery data, next quarter's priorities, and what you need from the customer. Ask once for missing goals; without goals, it's a report, not a review.

## Step 2: Compute
For each metric: this quarter, last quarter, change (absolute and percent), and goal status (hit, close, missed). Show the formula once. Don't round in a way that changes the story.

## Step 3: Write
1. **Executive summary:** four sentences: headline result, the main reason, the main issue, the next-quarter focus.
2. **Goals vs results:** table.
3. **Wins:** three, each tied to a number or a concrete outcome.
4. **Issues and what we did:** honest, with what changed.
5. **Next quarter:** three priorities, each with an owner, date and measure.
6. **Asks:** what you need from them (access, decisions, introductions).
7. **Slide outline:** eight slides, one line each.

## Rules
- Only numbers from the inputs. Mark estimates.
- No spin: a missed goal is called missed, with the reason.
- Anonymize if asked: describe the customer by type and size.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named write-a-qbr; Claude packages it for you to add. Or make a folder named write-a-qbr, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills need code execution turned on, which is in Settings > Capabilities on a personal plan and in Organization settings on Team and Enterprise. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/write-a-qbr/ (for you) or .claude/skills/write-a-qbr/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /write-a-qbr to call it. If you already added it in the Claude apps, Claude Code 2.1.273 or later can load it when you sign in with the same account.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. A skill you've added in the Claude apps doesn't carry over to the API, so upload it there as well.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Write a QBR for Q4. Customer: a 30-location fitness chain (anonymize). We run their paid social and email.

Goals Q4: 1,800 new member sign-ups; cost per sign-up under $40; email revenue $90,000.
Results Q4: 2,050 sign-ups (Q3: 1,600); cost per sign-up $36 (Q3: $44); email revenue $82,000 (Q3: $75,000).
Wins: new-year campaign launched Dec 1; referral email added in October.
Issues: November email deliverability dip (fixed by Dec 2 after list cleanup).
Next: open 2 new locations' launch campaigns; test SMS; Q1 goal 2,400 sign-ups.
Ask: final dates for the new locations.
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when the skill was run on the sample. Your wording will be different, but you should get the same seven parts in the same order.

Look at the reasons as closely as the numbers. The changes and percentages all follow from the figures in the sample, but the summary credits the early new-year campaign for most of the gain, and the third win ties the referral email to the $7,000 growth in email revenue. The notes don't say either of those things. If you can't back a line like that with your own data, take it out before the customer asks about it.

### Before: the sample input

Sample input

```
Goals Q4: 1,800 sign-ups; cost per sign-up under $40; email revenue $90,000.
Results Q4: 2,050 sign-ups (Q3 1,600); $36 per sign-up (Q3 $44); email revenue $82,000 (Q3 $75,000).
Wins: new-year campaign Dec 1; referral email in October. Issue: November deliverability dip, fixed by Dec 2.
Next: 2 new location launches; SMS test; Q1 goal 2,400 sign-ups. Ask: new location dates.
```

### After: the skill’s output

Skill output

```
Executive summary
Q4 beat the sign-up goal: 2,050 new members against 1,800, at $36 each against a $40 ceiling. The early new-year campaign and lower cost per sign-up drove most of the gain. Email revenue grew but missed its goal, held back by a November deliverability dip that was fixed by December 2. Q1 focuses on two new-location launches, an SMS test and 2,400 sign-ups.

Goals vs results (change = Q4 minus Q3; percent = change / Q3)
| Metric | Goal | Q4 | Q3 | Change | Status |
|---|---|---|---|---|---|
| New sign-ups | 1,800 | 2,050 | 1,600 | +450 (+28.1%) | Hit (+250 over goal) |
| Cost per sign-up | under $40 | $36 | $44 | -$8 (-18.2%) | Hit |
| Email revenue | $90,000 | $82,000 | $75,000 | +$7,000 (+9.3%) | Missed by $8,000 |

Wins
1. Sign-ups up 28.1% on Q3, 250 over goal.
2. Cost per sign-up down $8 to $36.
3. Referral email added in October, part of the email channel's +$7,000.

Issues and what we did
- November deliverability dip: list cleaned and the issue fixed by December 2. Likely the main reason email missed its goal. [check: confirm with November send data]

Next quarter
| Priority | Owner | Date | Measure |
|---|---|---|---|
| Launch campaigns for 2 new locations | agency | when dates confirmed | sign-ups per new location |
| SMS test | agency, with customer approval of the list and messages | by end of February [check] | sign-ups from SMS |
| 2,400 sign-ups | both | March 31 | sign-ups vs goal |

Asks
- Final opening dates for the two new locations.

Slide outline
1. Q4 in one line
2. Goals vs results
3. Sign-ups and cost per sign-up trend
4. Email revenue and the November dip
5. Wins
6. What we fixed
7. Q1 plan and owners
8. What we need from you
```

## Make it yours

- Add the slides your QBR deck always has, along with your logo rules.
- Paste in last quarter's QBR so it can check what you said you'd do against what happened.
- Run the summary through the [humanize skill](https://lowob.com/research/ground-control/skills/humanize-ai-drafts/) before it goes to an executive.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| Percent changes are wrong. | Ask it to show each calculation, which is the change divided by last quarter's number. |
| It spins a missed goal as a win. | The rules tell it to call a miss a miss and give the reason, so ask for the plain version. |
| It makes up dates for next quarter. | Any date it wasn't given should be marked [check]. Fill those in yourself. |

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Google Sheets**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Sheets); [vendor site](https://sheets.google.com)
- **HubSpot**: [groundcontrol review](https://lowob.com/synapse/tools/hubspot/); [vendor site](https://hubspot.com)
- **Notion**: [groundcontrol review](https://lowob.com/cortex/tools/notion/); [vendor site](https://notion.so)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Clean CRM records](https://lowob.com/research/ground-control/skills/clean-crm-records/): Finds duplicates, inconsistent fields and broken values in a CRM export and produces a change list for a person to approve. It never merges or deletes on its own.
- [Research a prospect](https://lowob.com/research/ground-control/skills/research-a-prospect/): Builds a one-page account brief on a target company, with every fact dated and sourced, likely priorities, fit, and three honest opening angles.
- [Write a cold email worth replying to](https://lowob.com/research/ground-control/skills/cold-email-first-draft/): Writes a short, specific first-touch email from real research, in three variants, held as drafts until a person approves and sends.

## Record

| id | lowob/write-a-qbr |
| --- | --- |
| job | sales-and-crm |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/write-a-qbr/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
