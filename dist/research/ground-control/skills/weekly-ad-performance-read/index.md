# Read weekly ad performance

Source: https://lowob.com/research/ground-control/skills/weekly-ad-performance-read/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Turns a campaign export into a one-screen read: what spent, what returned, what to change, with every budget move left for a person to approve.

**What it does:** Turns a campaign export into a one-screen read: what spent, what returned, what to change, with every budget move left for a person to approve.

groundcontrol by **lowob** BETA · Skills library · Marketing and ads · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** A person approves any budget, bid, pause or campaign change; the skill only reads and recommends.

## What can one week of ad data tell you?

It's enough to spot a problem, but usually not enough to cut a campaign. The skill warns that anything under about 20 conversions swings a lot from week to week, so on a small account use the weekly read to catch a cost that has jumped or a campaign that has stopped converting, and give it another week before you make a big move.

You need spend, impressions, clicks and conversions for each campaign, plus your target cost per conversion. Add revenue if you want return on ad spend. Without a target or last week's numbers the skill can still do the math, but it has nothing to mark a campaign on or off target against.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: weekly-ad-performance-read
description: "Analyzes a weekly paid media export (Google Ads, Meta, LinkedIn or mixed): computes CTR, CPC, CPA and ROAS per campaign and in total, compares against targets or last week, explains what drove results in plain English, and proposes up to three changes. Never changes budgets, bids or campaigns; a person approves any spend change. Use for weekly ad reports and paid media check-ins."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/weekly-ad-performance-read/
---
# Read weekly ad performance

## Step 1: Compute
Per campaign and in total: CTR (clicks / impressions), CPC (spend / clicks), CPA (spend / conversions), conversion rate (conversions / clicks), ROAS (revenue / spend) if revenue exists. Show your totals and check that they equal the sum of the rows. Round money to cents, rates to one decimal.

## Step 2: Compare
Against the user's targets (target CPA, break-even ROAS) and last week if given. Mark each campaign: on target, watch, off target.

## Step 3: Explain
Three to five plain sentences on what happened. Note known distortions:
- Brand search often looks great because those people were already looking for you.
- Retargeting results depend on the size of the audience feeding it.
- Small conversion counts (under about 20) swing a lot week to week.
- Platforms count conversions differently; don't add platform-reported conversions across platforms as if they were unique.

## Step 4: Recommend, don't act
Up to three changes, each with the reason and the expected trade-off. Write them as proposals. Do not change budgets, bids, targeting or campaign status. A person approves any change and makes it.

## Output
Table, three-to-five-sentence read, proposals, caveats.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Read weekly ad performance

## Step 1: Compute
Per campaign and in total: CTR (clicks / impressions), CPC (spend / clicks), CPA (spend / conversions), conversion rate (conversions / clicks), ROAS (revenue / spend) if revenue exists. Show your totals and check that they equal the sum of the rows. Round money to cents, rates to one decimal.

## Step 2: Compare
Against the user's targets (target CPA, break-even ROAS) and last week if given. Mark each campaign: on target, watch, off target.

## Step 3: Explain
Three to five plain sentences on what happened. Note known distortions:
- Brand search often looks great because those people were already looking for you.
- Retargeting results depend on the size of the audience feeding it.
- Small conversion counts (under about 20) swing a lot week to week.
- Platforms count conversions differently; don't add platform-reported conversions across platforms as if they were unique.

## Step 4: Recommend, don't act
Up to three changes, each with the reason and the expected trade-off. Write them as proposals. Do not change budgets, bids, targeting or campaign status. A person approves any change and makes it.

## Output
Table, three-to-five-sentence read, proposals, caveats.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named weekly-ad-performance-read; Claude packages it for you to add. Or make a folder named weekly-ad-performance-read, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/weekly-ad-performance-read/ (for you) or .claude/skills/weekly-ad-performance-read/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /weekly-ad-performance-read to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Read last week's ad results. Target CPA $30. Break-even ROAS 2.5.

Campaign | Spend | Impressions | Clicks | Conversions | Revenue
Search - Brand | 120 | 2,000 | 300 | 30 | 2,400
Search - Generic | 900 | 45,000 | 900 | 18 | 1,620
Meta - Prospecting | 600 | 80,000 | 640 | 12 | 1,080
Meta - Retargeting | 200 | 15,000 | 300 | 10 | 900
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.

### Before: the sample input

Sample input

```
Search - Brand: $120, 2,000 impr, 300 clicks, 30 conv, $2,400
Search - Generic: $900, 45,000 impr, 900 clicks, 18 conv, $1,620
Meta - Prospecting: $600, 80,000 impr, 640 clicks, 12 conv, $1,080
Meta - Retargeting: $200, 15,000 impr, 300 clicks, 10 conv, $900
Target CPA $30, break-even ROAS 2.5
```

### After: the skill’s output

Skill output

```
| Campaign | Spend | CTR | CPC | Conv. rate | CPA | ROAS | Status |
|---|---|---|---|---|---|---|---|
| Search - Brand | $120.00 | 15.0% | $0.40 | 10.0% | $4.00 | 20.0 | on target |
| Search - Generic | $900.00 | 2.0% | $1.00 | 2.0% | $50.00 | 1.8 | off target |
| Meta - Prospecting | $600.00 | 0.8% | $0.94 | 1.9% | $50.00 | 1.8 | off target |
| Meta - Retargeting | $200.00 | 2.0% | $0.67 | 3.3% | $20.00 | 4.5 | on target |
| Total | $1,820.00 | 1.5% | $0.85 | 3.3% | $26.00 | 3.3 | on target |

Check: totals equal the rows (spend $1,820, 142,000 impressions, 2,140 clicks, 70 conversions, $6,000 revenue).

The read
Overall, the account hit target: $26 CPA and 3.3 ROAS. But brand search carries it: 30 of 70 conversions at $4 each, from people already searching for the business. Without brand, the other three campaigns spent $1,700 for 40 conversions ($42.50 CPA, 2.1 ROAS), below break-even. Generic search and prospecting both cost $50 per conversion; retargeting is healthy at $20. Conversion counts are small (10 to 30), so expect swings.

Proposals (for a person to approve)
1. Generic search: review the search terms report and add negatives before changing budget. Trade-off: fewer clicks, likely better CPA.
2. Prospecting: test two new creatives (see the ad copy skill) at the same budget for one more week before cutting. Trade-off: one more week near $50 CPA.
3. Retargeting: don't raise budget yet. It depends on prospecting and search traffic to fill the audience; raising it alone may just raise frequency.

Caveats: platform-reported conversions may overlap between Google and Meta.
```

**What changed and why:** The totals without brand search were worked out separately ($1,700 spend, 40 conversions, $3,600 revenue), and that's the number that changes the story. With brand included, the account comes in at $26 a conversion against a $30 target. Without it, the cost is $42.50.

## Make it yours

- Add your account's targets and naming rules so it can group campaigns (brand, non-brand, retargeting).
- Paste in last week's table too if you want week-over-week changes.
- Connect an export from Google Ads, Meta or a reporting tool on a schedule, and keep the rule that it recommends and never acts.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| Totals don't add up. | Step 1 asks it to check. For big exports, compute in a sheet or code and paste the totals. |
| It recommends pausing a campaign on one week of data. | Add: 'No pause recommendations under 20 conversions or two weeks of data.' |
| It offers to change budgets via a connector. | Say no. Spend changes are approved and made by a person. |

## Tools this skill uses

- **Google Ads**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Ads); [vendor site](https://ads.google.com)
- **Meta Ads**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Meta%20Ads); [**lowob** directory entry](https://lowob.com/reach/directory/search-and-paid-social/#meta-ads)
- **LinkedIn Ads**: [groundcontrol review](https://lowob.com/synapse/tools/linkedin-ads/); [vendor site](https://business.linkedin.com/marketing-solutions/ads)
- **Google Sheets**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Sheets); [vendor site](https://sheets.google.com)
- **Data Studio (formerly Looker Studio)**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Data%20Studio%20(formerly%20Looker%20Studio)); [vendor site](https://datastudio.google.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It only reads and recommends. A person approves any budget, bid, pause or campaign change and makes it in the ad account.

## Related skills

- [Write ad copy variants that fit the limits](https://lowob.com/research/ground-control/skills/ad-copy-variants/): Writes search and social ad copy in sets you can test, inside each platform's character limits, with counts and a quick policy check.
- [Write a one-page campaign plan](https://lowob.com/research/ground-control/skills/one-page-campaign-plan/): Turns a goal, budget and deadline into a one-page campaign plan with the audience, message, channel split, timeline and how you'll measure it.
- [Write a launch email sequence](https://lowob.com/research/ground-control/skills/launch-email-sequence/): Drafts a three-email launch sequence (announce, proof, last call) with subject lines and send timing, held as drafts until a person approves the send.

## Record

| id | lowob/weekly-ad-performance-read |
| --- | --- |
| job | marketing-and-ads |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/weekly-ad-performance-read/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
