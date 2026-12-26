# Run a monthly subscription audit

Source: https://lowob.com/research/ground-control/skills/monthly-subscription-audit/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: A free AI skill that finds every recurring charge in your statement, totals the monthly and yearly cost, and suggests what to keep or cancel.

**What it does:** Finds every recurring charge in a bank or card statement, totals what you really spend a month and a year, flags price rises, overlaps and trial conversions, and gives you a keep-or-cancel list. You do the canceling.

groundcontrol by **lowob** BETA · Skills library · Finance and ops · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** A person decides what to keep or cancel and does every cancellation, downgrade or refund request themselves; the skill never acts on accounts.

## Who should run a subscription audit?

It's useful for anyone paying for more than a few services, because the charges are small, land on different days and are easy to stop noticing. Give it two or three months of transactions, since a price rise only shows up when there's an earlier charge to compare it with.

If a money app already lists your subscriptions, start from that list. What this adds is a check for two services doing the same job, and the yearly cost of each one. It can't know what you use, so tell it, the way the sample does with the gym.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: monthly-subscription-audit
description: "Audits personal or small-business subscriptions from bank, card or money app exports (Rocket Money, Monarch, Copilot): detects recurring charges, groups them by service, computes monthly and yearly cost, flags price increases, duplicates and overlapping services, free trials that converted, and annual renewals coming up, then proposes keep, downgrade or cancel. Never cancels, changes plans or contacts merchants; a person does that. A lowob CORTEX skill. Use for monthly money check-ins and cutting costs."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/monthly-subscription-audit/
---
# Run a monthly subscription audit

Part of a lowob CORTEX personal OS routine. Run it once a month.

## Step 1: Inputs
One to three months of transactions (date, merchant, amount). Ask the user to remove card and account numbers first. Optional: notes on what they use.

## Step 2: Find recurring charges
A charge is recurring if the same merchant bills a similar amount on a regular cycle (monthly, yearly, weekly). Also include one-off charges with words like "trial", "annual", "renewal" or "membership". Group merchant name variants (APPLE.COM/BILL is Apple; several Apple charges can be different subscriptions).

## Step 3: For each subscription
Service, cycle, latest amount, monthly equivalent, yearly cost, last charge date, and flags:
- **Price rise:** latest amount higher than the previous one (show old to new and percent).
- **Trial converted:** a first charge after a trial, or a large first annual charge.
- **Overlap:** two services doing the same job (two cloud storage plans, two music apps).
- **Unused:** only if the user says so.
- **Unknown:** merchant names you can't identify. Tell the user where to look (for Apple, the Subscriptions list in their Apple Account settings).

## Step 4: Totals
Monthly total of monthly subscriptions, yearly total including annual ones. Show the math.

## Step 5: Recommendations
Keep, downgrade or cancel for each, with the yearly saving. Note that cancellation terms, refund rules and notice periods vary by company: the user should check them before canceling.

## Rule
Never cancel, change plans, contact merchants or move money. A person approves every decision and does each cancellation themselves.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Run a monthly subscription audit

Part of a lowob CORTEX personal OS routine. Run it once a month.

## Step 1: Inputs
One to three months of transactions (date, merchant, amount). Ask the user to remove card and account numbers first. Optional: notes on what they use.

## Step 2: Find recurring charges
A charge is recurring if the same merchant bills a similar amount on a regular cycle (monthly, yearly, weekly). Also include one-off charges with words like "trial", "annual", "renewal" or "membership". Group merchant name variants (APPLE.COM/BILL is Apple; several Apple charges can be different subscriptions).

## Step 3: For each subscription
Service, cycle, latest amount, monthly equivalent, yearly cost, last charge date, and flags:
- **Price rise:** latest amount higher than the previous one (show old to new and percent).
- **Trial converted:** a first charge after a trial, or a large first annual charge.
- **Overlap:** two services doing the same job (two cloud storage plans, two music apps).
- **Unused:** only if the user says so.
- **Unknown:** merchant names you can't identify. Tell the user where to look (for Apple, the Subscriptions list in their Apple Account settings).

## Step 4: Totals
Monthly total of monthly subscriptions, yearly total including annual ones. Show the math.

## Step 5: Recommendations
Keep, downgrade or cancel for each, with the yearly saving. Note that cancellation terms, refund rules and notice periods vary by company: the user should check them before canceling.

## Rule
Never cancel, change plans, contact merchants or move money. A person approves every decision and does each cancellation themselves.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named monthly-subscription-audit; Claude packages it for you to add. Or make a folder named monthly-subscription-audit, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/monthly-subscription-audit/ (for you) or .claude/skills/monthly-subscription-audit/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /monthly-subscription-audit to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Audit my subscriptions from these two months of card charges (numbers removed). Notes: I haven't been to the gym since September. I think Dropbox and iCloud both store my photos.

Nov 2 DROPBOX 11.99
Nov 3 NETFLIX.COM 15.49
Nov 5 SPOTIFY 11.99
Nov 9 ADOBE *CREATIVE CLD 59.99
Nov 12 APPLE.COM/BILL 2.99
Nov 12 APPLE.COM/BILL 9.99
Nov 18 PLANETFIT 24.99
Dec 2 DROPBOX 11.99
Dec 3 NETFLIX.COM 17.99
Dec 5 SPOTIFY 11.99
Dec 9 ADOBE *CREATIVE CLD 59.99
Dec 12 APPLE.COM/BILL 2.99
Dec 12 APPLE.COM/BILL 9.99
Dec 14 CALM.COM ANNUAL 69.99
Dec 18 PLANETFIT 24.99
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.

### Before: the sample input

Sample input

```
Nov and Dec 2026 card charges: Dropbox 11.99 x2; Netflix 15.49 then 17.99; Spotify 11.99 x2; Adobe 59.99 x2; Apple 2.99 x2 and 9.99 x2; Planet Fitness 24.99 x2; Calm annual 69.99 (Dec 14).
Notes: no gym since September; Dropbox and iCloud may both store photos.
```

### After: the skill’s output

Skill output

```
| Service | Cycle | Latest | Per month | Per year | Flags |
|---|---|---|---|---|---|
| Adobe Creative Cloud | monthly | $59.99 | $59.99 | $719.88 | none |
| Planet Fitness | monthly | $24.99 | $24.99 | $299.88 | unused since September (your note) |
| Netflix | monthly | $17.99 | $17.99 | $215.88 | price rise: $15.49 to $17.99 (+$2.50, +16.1%) |
| Spotify | monthly | $11.99 | $11.99 | $143.88 | none |
| Dropbox | monthly | $11.99 | $11.99 | $143.88 | possible overlap with iCloud for photos |
| Apple ($9.99) | monthly | $9.99 | $9.99 | $119.88 | unknown: check your Apple subscriptions list |
| Apple ($2.99) | monthly | $2.99 | $2.99 | $35.88 | unknown: could be iCloud storage; check the same list |
| Calm | annual | $69.99 | $5.83 | $69.99 | new annual charge Dec 14: was this a trial that converted? |

Totals
- Monthly subscriptions: 59.99 + 24.99 + 17.99 + 11.99 + 11.99 + 9.99 + 2.99 = $139.93 a month, $1,679.16 a year.
- With Calm's annual charge: $1,749.15 a year.

Recommendations
- Planet Fitness: cancel if you're not going back. Saves $299.88 a year. Check its cancellation terms first; gym memberships often have their own process.
- Dropbox: cancel if iCloud already holds all your photos (confirm before canceling, and check you have a copy of everything in Dropbox). Saves $143.88 a year.
- Calm: if you didn't mean to renew, check its refund policy soon; the charge was on December 14.
- Netflix: keep or downgrade; the price went up $2.50 a month.
- Apple charges: identify both before deciding.
- Adobe and Spotify: keep unless you say otherwise.
If you cancel the gym and Dropbox: $36.98 a month, $443.76 a year.

You decide and do any cancellation yourself. Nothing has been changed on any account.
```

**What changed and why:** Every total was computed from the latest charge per service (Netflix at $17.99, not $15.49), and Calm's annual charge is kept out of the monthly figure. Both Apple charges are marked unknown, because the statement doesn't say what they're for.

## Make it yours

- Export from Rocket Money, Monarch or Copilot Money and paste in the recurring list. The skill still checks for overlaps, and for price rises if the export shows earlier charges.
- Add your categories ('work tools' vs 'home') to split the totals.
- Set a monthly reminder or a scheduled task to run it on the first of the month.
- Keep a 'decided' list so next month's audit skips what you've already reviewed.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It misses annual subscriptions. | Give it 12 months of data once a year, or search for 'annual' and 'renewal'. |
| Merchant names are cryptic. | The skill marks them unknown. Look them up in the merchant's or app store's subscription list. |
| It offers to cancel for you. | Say no. The skill's own rule is that it never cancels anything, so do that yourself on the company's own site or app. |

## Tools this skill uses

- **Rocket Money**: [groundcontrol review](https://lowob.com/cortex/tools/rocket-money/); [vendor site](https://rocketmoney.com)
- **Monarch Money**: [groundcontrol review](https://lowob.com/cortex/tools/monarch-money/); [vendor site](https://monarchmoney.com)
- **Copilot Money**: [groundcontrol review](https://lowob.com/cortex/tools/copilot-money/); [vendor site](https://copilot.money)
- **Google Sheets**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Sheets); [vendor site](https://sheets.google.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It never acts on your accounts. A person decides what to keep or cancel and does every cancellation, downgrade or refund request themselves.
- Paste exports with card and account numbers removed. The skill doesn't need them.

## Related skills

- [Categorize business expenses](https://lowob.com/research/ground-control/skills/categorize-business-expenses/): Sorts a month of business transactions into bookkeeping categories, totals them, and flags anything that looks personal, unclear or in need of a receipt, ready for you or your bookkeeper to confirm.
- [Turn a walkthrough into an SOP](https://lowob.com/research/ground-control/skills/write-an-sop/): Turns a rambling explanation, a screen-recording transcript or messy notes into a clean standard operating procedure: trigger, owner, numbered steps, checks and what to do when it goes wrong.
- [Write a spreadsheet formula and test it](https://lowob.com/research/ground-control/skills/spreadsheet-formula-helper/): Writes the formula you need for Google Sheets and Excel from a plain description, explains it, and tests it on sample rows before you paste it in.

## Record

| id | lowob/monthly-subscription-audit |
| --- | --- |
| job | finance-and-ops |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/monthly-subscription-audit/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
