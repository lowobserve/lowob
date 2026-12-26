# How to audit your software subscriptions with an AI agent

Source: https://lowob.com/research/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Copy a skill that finds every recurring charge, totals the monthly and yearly cost, flags price rises and overlaps, and gives a keep-or-cancel list.

**To audit your subscriptions with an AI agent, give it one to three months of card or bank exports, have it group the recurring charges and flag price rises, overlaps and renewals, and make the cancellation decisions yourself. The agent reads and adds up. It never cancels, downgrades, contacts a merchant or changes a plan. It also keeps a "decided" list, so next month it skips what you already reviewed.**

**IN SHORT:** A subscription audit shows you what you pay for every month and what you could stop paying for. The agent does the finding and the arithmetic, while you do the deciding and the cancelling, because cancelling has real consequences.

## Key facts

| Fact | Detail |
| --- | --- |
| A skill is a folder with a SKILL.md file | YAML front matter followed by Markdown ([Agent Skills spec](https://agentskills.io/specification)) |
| Where it goes in Claude Code | `~/.claude/skills/<name>/SKILL.md` or `.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)) |
| Where it goes on claude.ai | ZIP the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that; code execution must be on ([Claude help](https://support.claude.com/en/articles/12512180)) |
| Claude | $20 a month or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Monarch Money | $14.99 a month or $99.99 a year ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Tiller | $99 a year after a 30-day free trial ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Tropic | From $3,083 a month, based on the number of employees ([Tropic](https://www.tropicapp.io/pricing), December 23, 2026) |
| Vertice | From $20,000 (Cloud Cost Optimization), $30,000 (Intake-to-Procure) or $40,000 (Spend Optimization), with no billing period stated ([Vertice](https://www.vertice.one/pricing), December 23, 2026) |
| Zip and Spendflo | Zip: not published, pricing on request. Spendflo: not published, get a quote ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| What **lowob** read | The Tropic and Vertice pricing pages, on December 23, 2026. **lowob** hasn't tested any of these procurement tools |

## Copy the skill and try it

### Want this? Copy this skill

If you want every recurring charge in a card or bank export found, totaled by month and year and checked for price rises and overlaps, with a keep-or-cancel list at the end, copy this skill. It's groundcontrol skill #49 (`monthly-subscription-audit`), unchanged except for a last section, **Running as an agent**, which adds renewal reminders and a "decided" list. You do the cancelling.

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
Keep, downgrade or cancel for each, with the yearly saving. Note that cancellation terms, refund rules and notice periods vary by company: the user should check them before cancelling.

## Rule
Never cancel, change plans, contact merchants or move money. A person approves every decision and does each cancellation themselves.

## Running as an agent
- Read only the exports you are given. Never sign in to a card, bank or vendor account.
- Never cancel, downgrade, contact a merchant or change a plan. Output a keep, downgrade or cancel list with the yearly saving; a person does every cancellation.
- For each subscription also list the renewal date and the notice period if the vendor's terms are in the file. Put a reminder 30 days before each annual renewal.
- Keep a "decided" list: anything the person has already reviewed is skipped next month unless its price changed.
```

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `monthly-subscription-audit`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/monthly-subscription-audit/SKILL.md` in a project, or `~/.claude/skills/monthly-subscription-audit/SKILL.md` for every project, then type `/monthly-subscription-audit` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:**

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

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. Your wording will differ; the shape should not. The sample is a personal-style export. **lowob** has not yet run it on a company export with team seats.

Before:

```
Nov and Dec 2026 card charges: Dropbox 11.99 x2; Netflix 15.49 then 17.99; Spotify 11.99 x2; Adobe 59.99 x2; Apple 2.99 x2 and 9.99 x2; Planet Fitness 24.99 x2; Calm annual 69.99 (Dec 14).
Notes: no gym since September; Dropbox and iCloud may both store photos.
```

After:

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
- Dropbox: cancel if iCloud already holds all your photos (confirm before cancelling, and check you have a copy of everything in Dropbox). Saves $143.88 a year.
- Calm: if you didn't mean to renew, check its refund policy soon; the charge was on December 14.
- Netflix: keep or downgrade; the price went up $2.50 a month.
- Apple charges: identify both before deciding.
- Adobe and Spotify: keep unless you say otherwise.
If you cancel the gym and Dropbox: $36.98 a month, $443.76 a year.

You decide and do any cancellation yourself. Nothing has been changed on any account.
```

Every total was worked out from the latest charge for each service (so Netflix counts at $17.99, not $15.49), and Calm's annual charge is kept out of the monthly figure.

![The library's real run. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent-3.svg)

The real test run.

Text version of this visual

1. Before (Raw charges): NETFLIX.COM 15.49 then 17.99 · APPLE.COM/BILL 9.99 · PLANETFIT 24.99
2. After (Audit): Netflix +16.1% · Apple $9.99 unknown, check · Planet Fitness unused since September (your note)

### Make it yours

- Export from Rocket Money, Monarch or Copilot Money and paste the recurring list. The skill still adds the overlap and price-rise checks.
- Add your own categories, such as "work tools" and "home", to split the totals.
- Set a monthly reminder or scheduled task to run it on the first of the month.
- Keep a "decided" list so next month's audit skips what you already reviewed.

### When it goes wrong

| What you see | What to do |
| --- | --- |
| It misses annual subscriptions. | Give it 12 months of data once a year, or search for "annual" and "renewal". |
| Merchant names are cryptic. | It marks them unknown. Look them up in the merchant's or app store's subscription list. |
| It offers to cancel for you. | Say no. The skill's rules forbid it, and cancelling is a person's job, on the company's own site or app. |

One mistake you can get from an agent is a one-off purchase listed as a subscription. The fix is to keep the rule "same merchant, similar amount, regular cycle" and add "ask me" for anything it has only seen once.

## What counts as a recurring charge?

A recurring charge is the same merchant billing a similar amount on a regular cycle: monthly, yearly or weekly. The skill also picks up one-offs with words like "trial", "annual", "renewal" or "membership", and groups name variants, so APPLE.COM/BILL is Apple even when two different Apple subscriptions hide behind it.

Picture Quillmoor, a made-up 12-person company that runs on Google Workspace, Slack, HubSpot and a WordPress site. Its finance person exports three months of card charges. Say the agent lists 24 recurring charges. The ops lead decides which to cancel and does it herself.

![From charges to a keep-or-cancel list. Steps: 1st of the month; 3 months of charges; Find recurring charges; Flag price rises, overlaps, renewals; Ops lead decides and cancels; Updated decided list.](https://lowob.com/assets/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent-1.svg)

The agent flow.

Text version of this visual

1. Trigger: 1st of the month
2. Input: 3 months of charges
3. Agent step: Find recurring charges
4. Agent step: Flag price rises, overlaps, renewals
5. Person approves: Ops lead decides and cancels
6. Output: Updated decided list

## How does it spot price rises, trials and overlaps?

It compares each service's latest charge with the one before and shows the old price, the new one and the percent change, so Netflix going from $15.49 to $17.99 is +$2.50, or 16.1%. That takes at least two months of charges, because one month has nothing to compare with. A first charge after a trial, or a large first annual charge, gets a "trial converted?" flag, and two services doing the same job get an overlap flag. The test flagged Dropbox against iCloud, helped by a note in the input saying both might hold the same photos.

"Unused" is different, because the agent can't see your habits. It only flags a service as unused if you say so in your notes.

## What about renewal dates and notice periods?

Card lines only show you charges and not contracts. If a vendor's terms are in the folder, the skill lists the renewal date and the notice period and puts a reminder 30 days before each annual renewal, and if they aren't there, it won't make them up. Cancellation terms, refund rules and notice periods vary, so read them before you cancel.

## What is the "decided" list?

It's a short file of what you've already reviewed, and next month the audit skips those items unless their price changed. Without it, the same overlap shows up every month and you start ignoring the report, but with it the report shrinks down to what's new.

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Any capable chat model
2. Instructions, used. Never cancel or contact
3. Skills, used. monthly-subscription-audit
4. Tools, used. Read-only export
5. Memory, used. Decided list

## Can you check the totals?

Yes, and you should. The skill shows its math, which in the test was 59.99 + 24.99 + 17.99 + 11.99 + 11.99 + 9.99 + 2.99 = $139.93 a month. Add up three of the lines yourself, and if the agent's total is off, ask it to recompute from the latest charge per service.

It's also worth checking that the audit pays for itself. In the test, dropping the gym and Dropbox saves $36.98 a month, or $443.76 a year. If you paid for Claude only to do this, that's $20 a month or $240 a year on monthly billing, so you'd still be $203.76 ahead. With a handful of subscriptions and nothing obvious to cut it wouldn't cover the cost, and you'd be better off going down the list by hand once a year.

## When is a procurement tool worth it instead?

A procurement tool (software that manages buying and renewing a company's software) starts to make sense when the spend is spread across many cards and contracts, or when several people buy software. Until then it's a lot of money next to a monthly audit. The chart shows the starting prices groundcontrol lists, and the units differ, so don't add them up:

![What the audit tools list as their starting price. Bars: Tiller 99; Tropic 3083; Vertice 30000.](https://lowob.com/assets/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent-4.svg)

What these tools list as a starting price (units differ)

Text version of this visual

1. Basis: Price text as written in groundcontrol, read 2026-12-20. Units differ; see the note on each bar.
2. Tiller: $99 ($99 a year after a 30-day trial)
3. Tropic: $3083 (From $3,083 a month, by headcount)
4. Vertice: $30000 (From $30,000 (Intake-to-Procure))

This audit runs in a Claude chat, at $20 a month or $17 on annual billing. Tiller is $99 a year after a 30-day trial, and Tropic starts at $3,083 a month, based on headcount. The Vertice bar is Intake-to-Procure, from $30,000. Its Cloud Cost Optimization starts lower, at $20,000, and Spend Optimization starts at $40,000, and its page doesn't say what period any of them cover. Zip and Spendflo don't publish a price that **lowob** could find.

**lowob** has read the Tropic and Vertice pricing pages but hasn't tested any of these tools, so take this as a price comparison and not a verdict. A 12-person company with one card export should start with the monthly audit. There's more on what each one charges in [SaaS procurement software pricing](https://lowob.com/research/saas-procurement-software-pricing-2027/).

## What do you do with the cancel list?

Take it to the vendor, and **lowob**'s pages on [reducing AI seats before renewal](https://lowob.com/research/reduce-ai-seats-before-renewal/) and [renewal emails that get a better price](https://lowob.com/research/ai-renewal-emails-that-get-a-better-price/) cover that step. If you'd rather do this audit by hand, see [the 2027 stack audit](https://lowob.com/research/the-2027-stack-audit/) and its [workbook](https://lowob.com/research/stack-audit-workbook-kit/). And if AI usage fees are part of the bill, [how to budget AI credits for a 20-person team](https://lowob.com/research/how-to-budget-ai-credits-for-a-20-person-team/) goes with it.

## What lowob would do

1. Export one to three months of card charges and remove card numbers.
2. Write two lines of notes: what you know you don't use, and what you suspect overlaps.
3. Run the skill and check the totals against your own sum.
4. Decide keep, downgrade or cancel for each line. Cancel on the vendor's own site.
5. Save the "decided" list in the same folder, and run it again on the first of next month.
6. Add seats from each vendor's admin page once, because card lines don't show them.
7. Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Can the agent cancel subscriptions for me?

No. The skill's rules forbid it, and cancelling is a person's job on the vendor's site.

### How often should I run it?

Monthly, on the first of the month. Once a year, feed it 12 months so it catches annual charges.

### What about team seats?

List the seats from each vendor's admin page and add them to the export, since card lines don't show them.

In this series · **lowob** AGENTS · Module 6: Research, data and operations

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to get a market research brief you can trust from an AI agent](https://lowob.com/research/agents/how-to-run-a-market-research-brief-with-an-ai-agent/) Research, data and operations
- [How to analyze a spreadsheet with an AI agent (and check its math)](https://lowob.com/research/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent/) Research, data and operations
- [How to write the weekly story behind your dashboard with an AI agent](https://lowob.com/research/agents/how-to-write-a-dashboard-narrative-with-an-ai-agent/) Research, data and operations
- [How to sort invoices and expenses with an AI agent (that never pays or posts)](https://lowob.com/research/agents/how-to-sort-invoices-and-expenses-with-an-ai-agent/) Research, data and operations
- [How to pull the key terms out of a contract with AI (not legal advice)](https://lowob.com/research/agents/how-to-summarize-contract-key-terms-with-ai/) Research, data and operations
- [How to track policy and compliance dates with an AI agent (without invented deadlines)](https://lowob.com/research/agents/how-to-track-policy-and-compliance-dates-with-an-agent/) Research, data and operations
- [How to write a job description and screening notes with AI (without ranking people)](https://lowob.com/research/agents/how-to-write-a-job-description-and-screening-notes-with-ai/) Research, data and operations
- [How to plan your week from your calendar with an AI agent](https://lowob.com/research/agents/how-to-plan-your-week-from-your-calendar-with-an-ai-agent/) Research, data and operations

## Next move

Export the last three months of card charges, take the card numbers out and run the audit once. Settle the easy lines yourself and bring the overlaps you can't decide on to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-audit-your-software-subscriptions) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026 (prices as listed there)
- [Tropic pricing](https://www.tropicapp.io/pricing) and [Vertice pricing](https://www.vertice.one/pricing), read December 23, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to audit your software subscriptions with an AI agent. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent/](https://lowob.com/research/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added Vertice's lowest starting price to the comparison and what the test audit would save against the cost of Claude.
- December 23, 2026: Added prices read from the Tropic and Vertice pages and replaced a price table that was not displaying properly.
- December 20, 2026: First published.
