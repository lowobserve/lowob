# How to sort invoices and expenses with an AI agent (that never pays or posts)

Source: https://lowob.com/research/agents/how-to-sort-invoices-and-expenses-with-an-ai-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Copy a skill that sorts a month of expenses and invoices, flags duplicates and missing receipts, and stops before anything is posted or paid.

<section id="answer">

**To sort invoices and expenses with an AI agent, give it your exports read-only, have it categorize each line and flag duplicates and missing receipts, and let a person confirm the categories and post the entries. The agent never signs in to a bank, posts to your books, pays an invoice or marks one paid. It hands your bookkeeper a CSV, and "sorted" never means "posted".**

</section>

**IN SHORT:** An agent can do the dull part of month-end: put each charge in a category, add up the totals and point at the odd ones. A person does everything that moves money or changes the books. Think of it as a tidy pile of paper for your bookkeeper, not a replacement for one.

## Key facts

| Fact | Detail |
|---|---|
| A skill is a folder with a SKILL.md file | YAML front matter followed by Markdown ([Agent Skills spec](https://agentskills.io/specification)) |
| Where it goes in Claude Code | `~/.claude/skills/<name>/SKILL.md` for every project, or `.claude/skills/<name>/SKILL.md` for one ([Claude Code docs](https://code.claude.com/docs/en/skills)) |
| Where it goes on claude.ai | ZIP the folder and upload it at Customize > Skills > + > "Upload a skill"; code execution must be on ([Claude help](https://support.claude.com/en/articles/12512180)) |
| Making an agent read-only | `allowed_tools` auto-approves the tools you list but does not remove the others, so block Write and Bash with `disallowed_tools`. A deny rule still applies in `bypassPermissions` mode ([Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Record keeping | The IRS says to keep records indefinitely if you do not file a return. The page does not list receipts or invoices separately ([IRS](https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records)) |
| Claude | $20 a month or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Tiller | $99 a year after a 30-day free trial ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Accounting software agents (QuickBooks, Xero, Bill.com) | Not read by **lowob** as of December 20, 2026 |

## The opening five

### Want this? Copy this skill

Want a month of business transactions sorted into bookkeeping categories, totaled, and checked for anything unclear, personal or missing a receipt? Copy this skill. It is groundcontrol skill #50, set up to read invoice files too and to stop before anything is posted or paid.

````markdown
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

## Running as an agent
- Read only the exports or files you are given (a card or bank CSV, a folder of invoice PDFs). Never sign in to a bank or card account.
- Never post entries to accounting software, pay an invoice, mark one paid or delete anything. Write a CSV for the bookkeeper to import.
- For each invoice, list: vendor, invoice number, date, due date, amount, currency, and the page you read it from. If a field is not on the page write "not shown".
- Flag possible duplicates (same vendor and amount within 7 days) and any amount that differs from the last invoice from that vendor.
- Keep a "needs a receipt" list. A person confirms every category before it is used.
````

The skill is groundcontrol skill #50 (`categorize-business-expenses`), unchanged except for the last section, **Running as an agent**, which this piece adds.

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `categorize-business-expenses`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/categorize-business-expenses/SKILL.md` in a project, or `~/.claude/skills/categorize-business-expenses/SKILL.md` for every project, then type `/categorize-business-expenses` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:**

```text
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

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. Your wording will differ; the shape should not.

Before:

```text
Dec 1 Google Workspace 14.00 / Dec 2 Adobe 59.99 / Dec 4 Delta 412.30 / Dec 4 Uber 38.20 / Dec 6 Staples 64.15 / Dec 8 Blue Bottle Coffee 11.50 / Dec 10 Meta Ads 250.00 / Dec 12 Netflix 17.99 / Dec 15 Comcast Business 129.99
```

After:

```text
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

Two things to notice. Netflix landed in "Other" with a "looks personal" flag instead of being quietly filed as software. And the totals carry a check against the sum of all nine charges. The test covered the card export. It did not cover reading invoice PDFs, so **lowob** has not tested that step as of December 20, 2026.

Visual: Raw lines and sorted lines

1. Before (Raw lines): Netflix 17.99 · Staples 64.15 · Delta Air Lines 412.30 · Uber 38.20
2. After (Sorted): Netflix looks personal · Staples office supplies (keep the receipt) · Delta and Uber travel (note the purpose)
### Make it yours

- Paste your chart of accounts so the categories match your books exactly.
- Add rules you always apply, such as "All Meta and Google Ads charges are Advertising".
- If your accounting app has an AI categorizer, use this skill to review its choices.
- **As an agent:** add a "vendor rules" list (for example "Slack is always Software") that a person edits, so the same vendor is sorted the same way each month.

### When it goes wrong

| What you see | What to do |
|---|---|
| It decides a meal is deductible. | It shouldn't. Deductibility is for your accountant. |
| Totals are off by cents. | Ask it to recheck, or sum the column in a sheet. |
| Merchant names are ambiguous ("SQ *JOES"). | It marks them low confidence. Add a note on what the charge was. |

Agent-only failure: it reads an invoice total from the wrong line, such as a subtotal or a past balance. The fix is to keep "page it was read from" in the output and spot-check the five largest invoices against the PDF.

## What does the agent do, and what does it never do?

It reads files you give it, sorts each line, adds up the totals and flags what looks wrong. It never signs in to a bank or card account, posts an entry to your accounting software, pays an invoice, marks one paid or deletes anything. Those are the steps where a mistake costs money, so they stay with a person.

Visual: Sort freely, post never

1. Runs alone: Read exports: No change
2. Runs alone: Suggest categories: A person confirms
3. Needs a person: Post entries to accounting software: Finance person
4. Needs a person: Mark an invoice paid: Finance person
5. Never: Pay or move money: Only a person, in the bank
6. Never: Sign in to a bank: Never needed
7. Rule: Sorted does not mean posted, and read does not mean paid.
Picture Quillmoor, a made-up 12-person company with two founders, a small sales and marketing team, one finance person and one ops lead. On the first of the month the finance person exports December's card transactions and drops the vendor invoices into one folder. The agent sorts both. The finance person confirms the categories and sends the CSV to the bookkeeper.

Visual: From exports to a checked CSV

1. Input: Card export and invoice folder, read-only
2. Agent step: Sort into categories
3. Agent step: Flag duplicates, odd amounts, missing receipts
4. Output: CSV for the bookkeeper
5. Person approves: Finance person confirms
6. Stop: Agent never posts or pays

## How do exports go in and a CSV come out?

Give the agent a card or bank CSV and a folder of invoice PDFs, read-only, and ask for one CSV back. In Claude Code or the Agent SDK you can enforce that: allow Read, and block Write and Bash for the invoice folder. Note that `allowed_tools` does not remove other tools by itself. You have to list the ones to block, and a deny rule holds even in `bypassPermissions` mode.

The agent should never be the one that imports the CSV. Your bookkeeper does that, after reading it.

Visual: This agent's five parts

1. Model, used. Mid-tier model
2. Instructions, used. Never sign in, post or pay
3. Skills, used. categorize-business-expenses
4. Tools, used. Read-only files
5. Memory, used. Vendor rules list
If you want a tool to hold the export, Tiller lists $99 a year after a 30-day free trial and Claude lists $20 a month (both from groundcontrol). **lowob** hasn't read QuickBooks, Xero or Bill.com agent features, so **lowob** won't compare them here.

## How should categories and vendor rules work?

Use your own chart of accounts if you have one. If not, the skill's ten defaults are enough to start. The real gain comes from a vendor-rules list that a person edits: "Slack is always Software", "Meta and Google Ads are Advertising". With that list in the same folder, March's sort matches February's.

## How does it catch duplicates and odd amounts?

For each invoice the skill lists the vendor, invoice number, date, due date, amount, currency and the page it read the figures from. If a field isn't on the page it writes "not shown". It then flags any charge from the same vendor for the same amount within 7 days, and any amount that differs from that vendor's last invoice.

Here is the layout, with made-up numbers:

| Vendor | Invoice | Date | Amount | Page | Flag |
|---|---|---|---|---|---|
| Northfield Hosting | 4471 | Dec 3 | $87.50 | p. 1 | |
| Northfield Hosting | 4471 | Dec 5 | $87.50 | p. 1 | possible duplicate |
| Brightpath Print | 220 | Dec 9 | $312.00 | p. 2 | differs from last invoice ($284.00) |

A flag is a question for a person, not a verdict. Two identical charges might be two seats.

## Which receipts do you still need?

The skill keeps a "needs a receipt" list: meals, travel, anything it can't tie to a business purpose, and large one-offs that might be equipment. It doesn't guess purposes. It asks.

## How long should you keep records?

The IRS's general rule is three years from filing, longer in some cases, and indefinitely if you never file a return. Its page doesn't list receipts and invoices as separate items, they support the return. That is general information, not tax advice, so ask your accountant what applies to you.

## What does the month-end check look like?

Four checks, in this order. Do the totals add up to the export total? Is every flagged line answered? Is the receipts list shorter than last month's? Has someone other than the agent read the CSV? Only then does it go to the bookkeeper. For reading a single AI vendor's invoice line by line, see [how to read an AI vendor invoice](https://lowob.com/research/how-to-read-an-ai-vendor-invoice/).

## What we'd do

1. Export this month's card transactions as a CSV and remove card numbers.
2. Put the month's invoices in one folder the agent can read but not change.
3. Paste the skill and the export, and run it once on the transactions alone.
4. Read the flags. Fix the vendor-rules list for anything it got wrong.
5. Add the invoice folder next month, and spot-check the five largest against the PDFs.
6. Send the CSV to your bookkeeper. You post, they post, the agent never does.
7. Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Can an agent pay my invoices?

It should not. A person approves and makes every payment, in the bank's own site.

### Does it replace my bookkeeper?

No. It prepares a clean list. Your bookkeeper confirms it and posts it.

### How long should I keep records?

The IRS general rule is 3 years from filing, with longer periods in some cases. This is general information, not tax advice, so ask your accountant.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Claude Agent SDK: permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [IRS: how long should I keep records](https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [How to read an AI vendor invoice, line by line](https://lowob.com/research/how-to-read-an-ai-vendor-invoice/)
- [What is a true-up in an AI contract? Definition and examples](https://lowob.com/research/what-is-a-true-up-in-an-ai-contract/)
- [Everyday money with AI: bills and spending](https://lowob.com/research/personal-os/17-bills-and-spending/)
- [A Weekly Marketing Report That Ends in a Spend Decision](https://lowob.com/research/weekly-ecommerce-spend-report/)
- [AI Credit Cost Calculator: Credits Used, Monthly Cost and Overage Risk](https://lowob.com/research/ai-credit-cost-calculator/)
