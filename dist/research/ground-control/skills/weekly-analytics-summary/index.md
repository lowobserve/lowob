# Write a weekly analytics summary

groundcontrol by **lowob** BETA · Skills library · Data and analytics · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Turns this week's and last week's site numbers into a five-line summary anyone can read, with what moved, what might explain it, and one thing to do.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: weekly-analytics-summary
description: "Writes a plain-English weekly website or product analytics summary from Google Analytics, PostHog, Plausible or similar exports: computes week-over-week changes for traffic, channels, top pages and key events (sign-ups, purchases), separates what the data shows from possible explanations, flags anomalies and data gaps, and ends with one recommended action and one question. Use for weekly reports, Monday check-ins and stakeholder updates."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/weekly-analytics-summary/
---
# Write a weekly analytics summary

## Step 1: Compute
For each metric, this week, last week, change and percent change (change / last week). Do channels and top pages too. Compute the key conversion rate (key events / sessions, or the user's definition) for both weeks. Check that channel rows add up to the total; if they don't, say so (overlaps and "unassigned" are common).

## Step 2: Separate facts from explanations
- **What moved:** the three biggest changes that matter to the business (key events first, then traffic sources, then pages).
- **Possible reasons:** only ones the data points to (for example "email sessions fell 42%, and email traffic usually converts well"). Label them as possible. Ask about things you can't see (was a newsletter sent? a campaign paused?).
- **Anomalies:** spikes, drops to zero, tracking gaps, bot-looking traffic.

## Step 3: Write
1. **Five-line summary** for a busy reader: headline, traffic, conversions, the main driver, the action.
2. **Table** of metrics with changes.
3. **One action** for this week and **one question** for the team.
Keep it under 200 words plus the table. Don't call one week a trend.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write a weekly analytics summary

## Step 1: Compute
For each metric, this week, last week, change and percent change (change / last week). Do channels and top pages too. Compute the key conversion rate (key events / sessions, or the user's definition) for both weeks. Check that channel rows add up to the total; if they don't, say so (overlaps and "unassigned" are common).

## Step 2: Separate facts from explanations
- **What moved:** the three biggest changes that matter to the business (key events first, then traffic sources, then pages).
- **Possible reasons:** only ones the data points to (for example "email sessions fell 42%, and email traffic usually converts well"). Label them as possible. Ask about things you can't see (was a newsletter sent? a campaign paused?).
- **Anomalies:** spikes, drops to zero, tracking gaps, bot-looking traffic.

## Step 3: Write
1. **Five-line summary** for a busy reader: headline, traffic, conversions, the main driver, the action.
2. **Table** of metrics with changes.
3. **One action** for this week and **one question** for the team.
Keep it under 200 words plus the table. Don't call one week a trend.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `weekly-analytics-summary`; Claude packages it for you to add. Or make a folder named `weekly-analytics-summary`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/weekly-analytics-summary/` (for you) or `.claude/skills/weekly-analytics-summary/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/weekly-analytics-summary` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Write the weekly summary.

Metric | This week | Last week
Users | 4,820 | 4,100
Sessions | 6,300 | 5,600
Sign-ups (key event) | 96 | 112

Sessions by channel | This week | Last week
Organic search | 3,100 | 2,500
Direct | 1,400 | 1,450
Social | 1,200 | 900
Email | 350 | 600
Referral | 250 | 150

Top pages (sessions) | This week | Last week
/blog/crm-guide/ | 1,900 | 1,200
/pricing/ | 640 | 700
/signup/ | 410 | 480
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Users 4,820 vs 4,100. Sessions 6,300 vs 5,600. Sign-ups 96 vs 112.
Channels: Organic 3,100 vs 2,500; Direct 1,400 vs 1,450; Social 1,200 vs 900; Email 350 vs 600; Referral 250 vs 150.
Pages: /blog/crm-guide/ 1,900 vs 1,200; /pricing/ 640 vs 700; /signup/ 410 vs 480.
```

**After (the skill's output)**

```text
Summary
1. More visitors, fewer sign-ups.
2. Sessions rose 12.5% to 6,300, led by organic search (+24%), mostly the CRM guide (+58%).
3. Sign-ups fell 14.3% to 96; the sign-up rate dropped from 2.0% to 1.5% of sessions.
4. Email sessions fell 42% (600 to 350), and visits to /pricing/ (-9%) and /signup/ (-15%) fell too.
5. Action: check whether the CRM guide's readers are reaching pricing, and confirm whether this week's email went out.

| Metric | This week | Last week | Change |
|---|---|---|---|
| Users | 4,820 | 4,100 | +720 (+17.6%) |
| Sessions | 6,300 | 5,600 | +700 (+12.5%) |
| Sign-ups | 96 | 112 | -16 (-14.3%) |
| Sign-up rate | 1.5% | 2.0% | -0.5 points |
| Organic search | 3,100 | 2,500 | +600 (+24.0%) |
| Direct | 1,400 | 1,450 | -50 (-3.4%) |
| Social | 1,200 | 900 | +300 (+33.3%) |
| Email | 350 | 600 | -250 (-41.7%) |
| Referral | 250 | 150 | +100 (+66.7%) |
| /blog/crm-guide/ | 1,900 | 1,200 | +700 (+58.3%) |
| /pricing/ | 640 | 700 | -60 (-8.6%) |
| /signup/ | 410 | 480 | -70 (-14.6%) |

Channels add up to total sessions both weeks.

Possible reasons (not confirmed): the new traffic is blog readers who aren't ready to sign up, while email (often a high-intent source) fell. One week isn't a trend.

Action: add a clear next step from the CRM guide to pricing or a free trial.
Question: did the weekly email go out, and to the usual list?
```

## Make it yours

- Define your key event and sign-up rate once in the skill (for example 'trial starts / sessions').
- Paste exports from GA4, PostHog or Plausible; a connector or scheduled task can deliver them every Monday.
- Add your thresholds: 'Only mention changes over 10% or 50 sessions.'
- Pair with the metric change skill (46) when something big moves.

## When it goes wrong

| What you see | What to do |
|---|---|
| Percent changes are computed against this week instead of last week. | Step 1 says change / last week. Ask it to recheck. |
| It states a cause as fact. | Ask for causes under 'possible reasons' only, with the evidence. |
| Channels don't add up. | Normal in some tools (unassigned, cross-channel). The skill should say so rather than force it. |

## Tools this skill uses

- **Google Analytics**: listed in the groundcontrol tool directory; [vendor site](https://lowob.com/reach/directory/analytics-and-attribution/#google-analytics)
- **PostHog**: [groundcontrol entry](https://lowob.com/synapse/tools/posthog/)
- **Microsoft Clarity**: [groundcontrol entry](https://lowob.com/synapse/tools/microsoft-clarity/)
- **Data Studio (formerly Looker Studio)**: listed in the groundcontrol tool directory; [vendor site](https://datastudio.google.com)
- **Google Sheets**: listed in the groundcontrol tool directory; [vendor site](https://sheets.google.com)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Explain why a metric changed](/research/ground-control/skills/explain-a-metric-change/): Breaks a metric change into its parts (which segment moved, and whether it was a change in mix or in performance) so you know where to look.
- [Write a spreadsheet formula and test it](/research/ground-control/skills/spreadsheet-formula-helper/): Writes the formula you need for Google Sheets and Excel from a plain description, explains it, and tests it on sample rows before you paste it in.
- [Code open-text survey responses](/research/ground-control/skills/code-open-text-responses/): Sorts open-ended survey or review answers into a small set of themes with counts and real quotes, so free text becomes something you can chart.

## Record

| Field | Value |
|---|---|
| id | lowob/weekly-analytics-summary |
| job | data-and-analytics |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
