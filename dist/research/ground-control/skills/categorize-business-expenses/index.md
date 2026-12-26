# Categorize business expenses

Source: https://lowob.com/research/ground-control/skills/categorize-business-expenses/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: A free skill that sorts a month of business charges into bookkeeping categories, totals them and flags what your bookkeeper should check.

**What it does:** Sorts a month of business transactions into bookkeeping categories, totals them, and flags anything that looks personal, unclear or in need of a receipt, ready for you or your bookkeeper to confirm.

groundcontrol by **lowob** BETA · Skills library · Finance and ops · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** None while it runs, because the skill only reads and drafts. You or your bookkeeper still confirm the categories before anything goes into your books, and none of it is tax or accounting advice.

It's a good fit when you have a month of card or bank charges to tidy up before they go to your bookkeeper. If you're really looking for subscriptions to cancel, [Run a monthly subscription audit](https://lowob.com/research/ground-control/skills/monthly-subscription-audit/) is built for that. There's also [a version for invoice files](https://lowob.com/research/agents/how-to-sort-invoices-and-expenses-with-an-ai-agent/), though **lowob** hasn't tested how well it reads PDFs.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: categorize-business-expenses
description: "Categorizes small-business transactions from a bank, card or accounting export into standard expense categories (software, advertising, travel, meals, office, utilities, contractors, fees), totals each, flags personal-looking or ambiguous charges, notes where a receipt or business purpose is usually needed, and outputs a review list for a bookkeeper. Not tax advice. Use for monthly bookkeeping, expense reports and tax prep."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/categorize-business-expenses/
---
# Categorize business expenses

Not tax or accounting advice. A bookkeeper or accountant confirms categories and what's deductible.

## Step 1: Categories
Use the user's chart of accounts if given. Otherwise use: Software and subscriptions, Advertising and marketing, Travel, Meals, Office supplies, Utilities and internet, Contractors, Bank and payment fees, Equipment, Other.

## Step 2: Assign
Each transaction gets one category and a confidence (high, medium, low). Use the merchant and amount. Don't guess the business purpose.

## Step 3: Flag
- Looks personal (streaming, groceries, personal shopping).
- Needs a business purpose note (meals, travel).
- Large one-offs that might be equipment rather than an expense.
- Unknown merchants.

## Step 4: Output
1. Table: date / merchant / amount / category / confidence / flag.
2. Totals by category, with a check that they add up to the total.
3. Review list for the bookkeeper.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Categorize business expenses

Not tax or accounting advice. A bookkeeper or accountant confirms categories and what's deductible.

## Step 1: Categories
Use the user's chart of accounts if given. Otherwise use: Software and subscriptions, Advertising and marketing, Travel, Meals, Office supplies, Utilities and internet, Contractors, Bank and payment fees, Equipment, Other.

## Step 2: Assign
Each transaction gets one category and a confidence (high, medium, low). Use the merchant and amount. Don't guess the business purpose.

## Step 3: Flag
- Looks personal (streaming, groceries, personal shopping).
- Needs a business purpose note (meals, travel).
- Large one-offs that might be equipment rather than an expense.
- Unknown merchants.

## Step 4: Output
1. Table: date / merchant / amount / category / confidence / flag.
2. Totals by category, with a check that they add up to the total.
3. Review list for the bookkeeper.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named categorize-business-expenses; Claude packages it for you to add. Or make a folder named categorize-business-expenses, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/categorize-business-expenses/ (for you) or .claude/skills/categorize-business-expenses/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /categorize-business-expenses to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. They don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Categorize December's business card charges.

Dec 1 Google Workspace 14.00
Dec 2 Adobe 59.99
Dec 4 Delta Air Lines 412.30
Dec 4 Uber 38.20
Dec 6 Staples 64.15
Dec 8 Blue Bottle Coffee 11.50
Dec 10 Meta Ads 250.00
Dec 12 Netflix 17.99
Dec 15 Comcast Business 129.99
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when **lowob** followed the skill strictly on nine sample charges from December. Your wording will differ, but you should get one row per charge, totals that match the sum of the charges and a short list for the bookkeeper.

### Before: the sample input

Sample input

```
Dec 1 Google Workspace 14.00 / Dec 2 Adobe 59.99 / Dec 4 Delta 412.30 / Dec 4 Uber 38.20 / Dec 6 Staples 64.15 / Dec 8 Blue Bottle Coffee 11.50 / Dec 10 Meta Ads 250.00 / Dec 12 Netflix 17.99 / Dec 15 Comcast Business 129.99
```

### After: the skill’s output

Skill output

```
| Date | Merchant | Amount | Category | Confidence | Flag |
|---|---|---|---|---|---|
| Dec 1 | Google Workspace | $14.00 | Software and subscriptions | high | |
| Dec 2 | Adobe | $59.99 | Software and subscriptions | high | |
| Dec 4 | Delta Air Lines | $412.30 | Travel | high | note the business purpose of the trip |
| Dec 4 | Uber | $38.20 | Travel | medium | note the purpose |
| Dec 6 | Staples | $64.15 | Office supplies | medium | keep the receipt (could include equipment) |
| Dec 8 | Blue Bottle Coffee | $11.50 | Meals | low | who and what it was for |
| Dec 10 | Meta Ads | $250.00 | Advertising and marketing | high | |
| Dec 12 | Netflix | $17.99 | Other | low | looks personal |
| Dec 15 | Comcast Business | $129.99 | Utilities and internet | high | |

Totals
| Category | Total |
|---|---|
| Travel | $450.50 |
| Advertising and marketing | $250.00 |
| Utilities and internet | $129.99 |
| Software and subscriptions | $73.99 |
| Office supplies | $64.15 |
| Other (looks personal) | $17.99 |
| Meals | $11.50 |
| Total | $998.12 |
Check: matches the sum of all nine charges.

For the bookkeeper
- Netflix: personal charge on the business card? If so, record it as an owner draw or reimburse it, as your bookkeeper prefers.
- Blue Bottle and Uber: add business purpose notes.
- Delta: trip purpose and dates.

Not tax advice; confirm categories and deductibility with your bookkeeper or accountant.
```

## Make it yours

- Paste in your chart of accounts so the categories match your books exactly. Without one, the skill falls back on ten general categories.
- Add the rules you always apply, such as "All Meta and Google Ads charges are Advertising", so the same vendor lands in the same place every month.
- If your accounting app already sorts charges with AI, use this skill to review its choices.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It decides a meal is deductible. | It shouldn't, because that call belongs to your accountant. Ignore it and ask them. |
| Totals off by cents. | Ask it to recheck, or add up the amounts in a spreadsheet. |
| Merchant names are ambiguous ('SQ *JOES'). | These should come back marked low confidence. Add a note saying what the charge was. |

## Why did Netflix end up in Other?

Netflix went into Other because the skill treats streaming as something that looks personal, so it flags the charge with low confidence and doesn't quietly file it as software. If streaming is a real cost for your business, say so in your rules. If it isn't, your bookkeeper decides whether it's an owner draw or gets paid back.

## What should you remove before pasting a statement?

Take out card numbers, account numbers and your address, since the date, merchant and amount are all the skill needs. The sample prompt is set up that way, so you can copy its layout.

## Tools this skill uses

- **Google Sheets**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Sheets); [vendor site](https://sheets.google.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Stripe**: [groundcontrol review](https://lowob.com/synapse/tools/stripe/); [vendor site](https://stripe.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Run a monthly subscription audit](https://lowob.com/research/ground-control/skills/monthly-subscription-audit/): Finds every recurring charge in a bank or card statement, totals what you really spend a month and a year, flags price rises, overlaps and trial conversions, and gives you a keep-or-cancel list. You do the canceling.
- [Turn a walkthrough into an SOP](https://lowob.com/research/ground-control/skills/write-an-sop/): Turns a rambling explanation, a screen-recording transcript or messy notes into a clean standard operating procedure: trigger, owner, numbered steps, checks and what to do when it goes wrong.
- [Write a spreadsheet formula and test it](https://lowob.com/research/ground-control/skills/spreadsheet-formula-helper/): Writes the formula you need for Google Sheets and Excel from a plain description, explains it, and tests it on sample rows before you paste it in.

## Record

| id | lowob/categorize-business-expenses |
| --- | --- |
| job | finance-and-ops |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/categorize-business-expenses/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
