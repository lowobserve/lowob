# How to audit your software subscriptions with an AI agent

Source: https://lowob.com/research/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Copy a skill that finds every recurring charge, totals the monthly and yearly cost, flags price rises and overlaps, and gives a keep-or-cancel list.

<section id="answer">

**To audit your subscriptions with an AI agent, give it one to three months of card or bank exports, have it group the recurring charges and flag price rises, overlaps and renewals, and make the cancellation decisions yourself. The agent reads and adds up. It never cancels, downgrades, contacts a merchant or changes a plan. It also keeps a "decided" list, so next month it skips what you already reviewed.**

</section>

**IN SHORT:** A subscription audit finds what you pay for every month and what you could stop paying for. The agent does the finding and the arithmetic. You do the deciding and the cancelling, because cancelling is a step with real consequences.

## Key facts

| Fact | Detail |
|---|---|
| A skill is a folder with a SKILL.md file | YAML front matter followed by Markdown ([Agent Skills spec](https://agentskills.io/specification)) |
| Where it goes in Claude Code | `~/.claude/skills/<name>/SKILL.md` or `.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)) |
| Where it goes on claude.ai | ZIP the folder and upload at Customize > Skills > + > "Upload a skill"; code execution must be on ([Claude help](https://support.claude.com/en/articles/12512180)) |
| Claude | $20 a month or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Monarch Money | $14.99 a month or $99.99 a year ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Tiller | $99 a year after a 30-day free trial ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Tropic | From $3,083 a month, based on headcount ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Vertice | From $30,000 (Intake-to-Procure); spend optimization from $40,000 ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Zip and Spendflo | Zip: not published, pricing on request. Spendflo: not published, get a quote ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Vendor pricing pages and features of those procurement tools | Not read by **lowob** as of December 20, 2026 |

## The opening five

### Want this? Copy this skill

Want every recurring charge in a card or bank export found, totaled by month and year, and checked for price rises and overlaps, with a keep-or-cancel list at the end? Copy this skill. It is groundcontrol skill #49, set up with renewal reminders and a "decided" list. You do the cancelling.

````markdown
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
````

The skill is groundcontrol skill #49 (`monthly-subscription-audit`), unchanged except for the last section, **Running as an agent**, which this piece adds.

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `monthly-subscription-audit`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/monthly-subscription-audit/SKILL.md` in a project, or `~/.claude/skills/monthly-subscription-audit/SKILL.md` for every project, then type `/monthly-subscription-audit` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:**

```text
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

```text
Nov and Dec 2026 card charges: Dropbox 11.99 x2; Netflix 15.49 then 17.99; Spotify 11.99 x2; Adobe 59.99 x2; Apple 2.99 x2 and 9.99 x2; Planet Fitness 24.99 x2; Calm annual 69.99 (Dec 14).
Notes: no gym since September; Dropbox and iCloud may both store photos.
```

After:

```text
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

Every total was computed from the latest charge per service (Netflix at $17.99, not $15.49), and Calm's annual charge is kept out of the monthly figure.

Visual: The library's real run

1. Before (Raw charges): NETFLIX.COM 15.49 then 17.99 · APPLE.COM/BILL 9.99 · PLANETFIT 24.99
2. After (Audit): Netflix +16.1% · Apple $9.99 unknown, check · Planet Fitness unused since September (your note)
### Make it yours

- Export from Rocket Money, Monarch or Copilot Money and paste the recurring list. The skill still adds the overlap and price-rise checks.
- Add your own categories, such as "work tools" and "home", to split the totals.
- Set a monthly reminder or scheduled task to run it on the first of the month.
- Keep a "decided" list so next month's audit skips what you already reviewed.
- **As an agent:** schedule it for the first of the month and keep the "decided" list in the same folder.

### When it goes wrong

| What you see | What to do |
|---|---|
| It misses annual subscriptions. | Give it 12 months of data once a year, or search for "annual" and "renewal". |
| Merchant names are cryptic. | It marks them unknown. Look them up in the merchant's or app store's subscription list. |
| It offers to cancel for you. | It won't. Cancelling is a person's job, on the company's own site or app. |

Agent-only failure: it lists a one-off purchase as a subscription. The fix is to keep the rule "same merchant, similar amount, regular cycle" and add "ask me" for anything seen only once.

## What counts as a recurring charge?

A recurring charge is the same merchant billing a similar amount on a regular cycle: monthly, yearly or weekly. The skill also picks up one-offs with words like "trial", "annual", "renewal" or "membership", and groups name variants, so APPLE.COM/BILL is Apple even when two different Apple subscriptions hide behind it.

Picture Quillmoor, a made-up 12-person company that runs on Google Workspace, Slack, HubSpot and a WordPress site. Its finance person exports three months of card charges. Say the agent lists 24 recurring charges. The ops lead decides which to cancel and does it herself.

Visual: From charges to a keep-or-cancel list

1. Trigger: 1st of the month
2. Input: 3 months of charges
3. Agent step: Find recurring charges
4. Agent step: Flag price rises, overlaps, renewals
5. Person approves: Ops lead decides and cancels
6. Output: Updated decided list

## How does it spot price rises, trials and overlaps?

It compares each service's latest charge with the one before it and shows old, new and percent change. Netflix going from $15.49 to $17.99 is +$2.50, or 16.1%. A first charge after a trial, or a large first annual charge, gets a "trial converted?" flag. Two services doing the same job (the test flagged Dropbox against iCloud) get an overlap flag.

"Unused" is different. The agent can't see your habits, so it flags a service as unused only if you say so in your notes.

## What about renewal dates and notice periods?

Card lines show charges, not contracts. If a vendor's terms are in the folder, the skill lists the renewal date and the notice period, and puts a reminder 30 days before each annual renewal. If they aren't there, it won't invent them. Cancellation terms, refund rules and notice periods vary, so read them before you cancel.

## What is the "decided" list?

It's a short file of what you've already reviewed. Next month the audit skips those items unless their price changed. Without it, the same overlap shows up every month and you start ignoring the report. With it, the report shrinks to what's new.

Visual: This agent's five parts

1. Model, used. Any capable chat model
2. Instructions, used. Never cancel or contact
3. Skills, used. monthly-subscription-audit
4. Tools, used. Read-only export
5. Memory, used. Decided list

## Can you check the totals?

Yes, and you should. The skill shows its math: 59.99 + 24.99 + 17.99 + 11.99 + 11.99 + 9.99 + 2.99 = $139.93 a month in the test. Add up three of the lines yourself. If the agent's total is off, ask it to recompute from the latest charge per service.

## When is a procurement tool worth it instead?

Procurement tools (software that manages buying and renewing a company's software) list starting prices of a different size. Here is what groundcontrol shows, in different units, so don't add them up:

Visual: What the audit tools list as their starting price

1. Basis: Price text as written in groundcontrol, read 2026-12-20. Units differ; see the note on each bar.
2. Tiller: $99 ($99 a year after a 30-day trial)
3. Tropic: $3083 (From $3,083 a month, by headcount)
4. Vertice: $30000 (From $30,000 (Intake-to-Procure))
| Option | Starting price as listed |
|---|---|
| This audit, in a Claude chat | $20 a month, or $17 on annual billing |
| Tiller | $99 a year after a 30-day trial |
| Tropic | From $3,083 a month, based on headcount |
| Vertice | From $30,000 (Intake-to-Procure); spend optimization from $40,000 |
| Zip, Spendflo | Not published |

**lowob** hasn't read those vendors' own pricing pages or feature lists, so this is a price comparison, not a verdict. The view here: a 12-person company with one card export should start with the monthly audit. Look at a tool when the spend is spread across many cards and contracts, or when several people buy software.

## What do you do with the cancel list?

Take it to the vendor. **lowob**'s pages on [reducing AI seats before renewal](https://lowob.com/research/reduce-ai-seats-before-renewal/) and [renewal emails that get a better price](https://lowob.com/research/ai-renewal-emails-that-get-a-better-price/) cover that step. For the by-hand version of this audit, see [the 2027 stack audit](https://lowob.com/research/the-2027-stack-audit/) and its [workbook](https://lowob.com/research/stack-audit-workbook-kit/). If AI usage fees are part of the bill, [how to budget AI credits for a 20-person team](https://lowob.com/research/how-to-budget-ai-credits-for-a-20-person-team/) is the companion.

## What we'd do

1. Export one to three months of card charges and remove card numbers.
2. Write two lines of notes: what you know you don't use, and what you suspect overlaps.
3. Run the skill and check the totals against your own sum.
4. Decide keep, downgrade or cancel for each line. Cancel on the vendor's own site.
5. Save the "decided" list in the same folder. Run again on the first of next month.
6. Add seats from each vendor's admin page once, because card lines don't show them.
7. Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Can the agent cancel subscriptions for me?

No. Cancelling is a person's job on the vendor's site. The skill's rules forbid it.

### How often should I run it?

Monthly, on the first of the month. Once a year, feed it 12 months so it catches annual charges.

### What about team seats?

List seats from each vendor's admin page and add them to the export. Card lines don't show seats.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026 (prices as listed there)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The 2027 Stack Audit: How to Audit Your Tools and Own Your Company's Memory](https://lowob.com/research/the-2027-stack-audit/)
- [The 2027 Stack Audit Workbook as a Spreadsheet (Free CSV)](https://lowob.com/research/stack-audit-workbook-kit/)
- [An AI stack audit, worked through: a before and after](https://lowob.com/research/what-an-ai-stack-audit-finds/)
- [How to Cut AI Seats Before Renewal: Rules by Vendor](https://lowob.com/research/reduce-ai-seats-before-renewal/)
- [How to budget AI credits for a 20-person team: template](https://lowob.com/research/how-to-budget-ai-credits-for-a-20-person-team/)
- [What Is Hiding Inside an AI Subscription?](https://lowob.com/research/what-is-hiding-inside-an-ai-subscription/)
