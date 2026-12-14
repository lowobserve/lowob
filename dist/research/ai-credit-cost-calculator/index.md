# AI Credit Cost Calculator: Credits Used, Monthly Cost and Overage Risk

Source: https://lowob.com/research/ai-credit-cost-calculator/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-13
Function: Revenue

> Summary: See credits used, monthly cost and overage risk for your usage. Dated rate table for Salesforce, Microsoft, HubSpot and Fin, with CSV export.

Pick a vendor, enter how often each AI action runs, and see credits used, monthly cost and overage risk.

## The calculator

### 1. Vendor and rates

### 2. Your monthly volumes

Enter how often each action runs in a month. Credit burn rates are filled in from the vendor's page; change them if yours differ.

| Action | Credits each | Times a month |
|---|---|---|

<section id="answer">

**To work out what AI credits cost, multiply each task's monthly volume by the credits it burns, subtract any included credits, and multiply the rest by the price per credit.** Pick a vendor below, enter your usage, and the calculator shows credits used, monthly cost and overage risk, using published rates checked December 13, 2026 (Fin: November 28, 2026).

</section>

**IN SHORT:** One AI credit costs half a cent to a cent at the big vendors, but the task cost is what matters: a HubSpot resolved conversation is about $0.50, a Microsoft agent action about $0.04 to $0.05. Use the calculator to price your own volumes, then check two things before you buy: where pay as you go beats a prepaid pack, and what happens to credits you don't use.

## Key facts

| | |
|---|---|
| Price per credit | Salesforce $0.005; Microsoft $0.01 (pay as you go) or $0.008 (pack); HubSpot $0.010 |
| Typical burn | Salesforce 20 credits per agent action; Microsoft 5 per agent action, 2 per generative answer; HubSpot 50 per resolution |
| Microsoft pack | 25,000 credits for $200 a month; breaks even with pay as you go at 20,000 credits |
| HubSpot included credits | 500 (Starter), 3,000 (Professional), 5,000 (Enterprise) a month on Sales Hub, per HubSpot's Sales Hub pricing page; HubSpot's credits pages don't list edition amounts |
| Outcome pricing | Fin $0.99 per outcome (a resolution, procedure handoff, disqualification or self-serve routing); $9.99 per qualification; $1.99 per Voice outcome |
| Rollover | None at Salesforce, Microsoft (packs) or HubSpot |
| Rates last checked | November 28, 2026; Fin and Salesforce rechecked December 13, 2026 |

Three defaults to know. For the Microsoft pack option, the calculator adds the $200 pack fee and prices usage beyond 25,000 credits at the $0.01 pay-as-you-go rate. That only applies if you link a pay-as-you-go plan: without one, Microsoft blocks the environment's agents once the tenant reaches 125% of prepaid capacity. HubSpot starts with 3,000 included credits, the Sales Hub Professional allowance; change it to 500 or 5,000 for Starter or Enterprise. Fin isn't a credit model, so the calculator sets the price to $1 and enters each outcome's dollar price as its "credits", which gives the right total.

## Vendor rate table (checked December 13, 2026; Fin November 28, 2026)

| Vendor | Price per credit | Action | Credits | Cost per action | Included or packs | Rollover |
|---|---|---|---|---|---|---|
| **Salesforce Flex Credits** | $500 per 100,000 ($0.005) | Agent action (standard) | 20, per Salesforce's worked examples | $0.10 | Agentforce 1 Editions (Max Edition) include 2.75M Flex Credits per org per year | Don't roll into later terms |
| **Microsoft Copilot Studio** | $0.01 pay as you go; $200 per 25,000-credit pack ($0.008) | Classic answer / generative answer / agent action | 1 / 2 / 5 | $0.01 / $0.02 / $0.05 pay as you go | Prepurchase plan tiers from $2,850 for 300,000 credits (5% off) to 20% off at the top tier | Pack credits don't roll over |
| |  | Tenant graph grounding | 10 per message | $0.10 | |  |
| |  | Content processing | 8 per page | $0.08 | |  |
| |  | Voice (classic / GenAI / premium GenAI) | 10 / 35 / 75 per minute | $0.10 / $0.35 / $0.75 per minute | |  |
| **HubSpot Credits** | $0.010; packs of 1,000 for $10 | Customer agent resolution (messaging) | 50 | $0.50 | 500 / 3,000 / 5,000 a month (Sales Hub Starter / Professional / Enterprise); features pause at 150% of monthly credits unless auto-upgrade is on | Expire monthly |
| |  | Customer agent (voice), per minute | 50 | $0.50 | |  |
| |  | Prospecting agent, per lead | 100 | $1.00 | |  |
| |  | Data agent, per response | 10 | $0.10 | |  |
| |  | Content agent, per piece | 1,000 | $10.00 | |  |
| **Fin** | Per outcome, with no credits | Resolution / procedure handoff | 1 outcome | $0.99 | None | Not applicable |
| |  | Qualification | 1 outcome | $9.99 | |  |
| |  | Fin Voice | 1 outcome | $1.99 | |  |

Two fine-print points. Microsoft doesn't charge for most of these features when a user with a Microsoft 365 Copilot license uses an agent under their own identity, but autonomous agents and agent flows are charged at the standard rate. Reasoning models add 10 credits per 1,000 billed tokens on top. Vendors change burn rates; their own pages win.

## How do you calculate AI credit cost by hand?

Use one formula for every credit vendor:

```
credits used   = sum of (monthly volume x credits per action)
billable       = credits used - included or prepaid credits (if positive)
monthly cost   = billable x price per credit  (+ any pack or seat fees)
unused credits = included or prepaid credits - credits used (if positive)
```

For outcome pricing, skip the credit step: cost = outcomes x price per outcome.

## Copyable template

| Action | Credits each | Per month | Credits |
|---|---|---|---|
| (action 1) | |  | |
| (action 2) | |  | |
| Total | |  | |
| Included or prepaid | |  | |
| Billable beyond allowance | |  | |
| Price per credit | |  | |
| Estimated monthly cost | |  | |

The same template as CSV:

```csv
action,credits_each,per_month,credits
action_1,,,
action_2,,,
total,,,
included_or_prepaid,,,
billable_beyond_allowance,,,
price_per_credit,,,
estimated_monthly_cost_usd,,,
```

## Worked examples

![Microsoft Copilot Studio: pay as you go is cheaper below 20,000 credits a month; one $200 pack of 25,000 credits is cheaper from 20,000 credits up.](https://lowob.com/research/ai-credit-cost-calculator/lowob-copilot-pack-vs-payg.svg)

These use published rates and illustrative volumes. Your volumes will differ.

**Salesforce (illustrative):** 3,000 agent actions a month x 20 credits = 60,000 credits. At $0.005, that's $300 a month. Because Flex Credits don't roll into later terms, a prepaid commitment you underuse is money lost.

**Microsoft, pack vs pay as you go (illustrative):** 5,000 generative answers (10,000 credits) plus 1,000 agent actions (5,000 credits) = 15,000 credits. Pay as you go: $150. One pack: $200, with 10,000 credits expiring unused. The pack only wins above 20,000 credits a month ($200 divided by $0.01).

**HubSpot (illustrative):** 1,200 resolved conversations x 50 credits = 60,000 credits. A Professional Customer Platform account includes 5,000, so 55,000 are billable: about $550 a month at $0.010.

**Fin (illustrative):** the same 1,200 resolutions at $0.99 each = $1,188 a month. Higher than HubSpot on the AI fee alone, but the two products differ in seats and features, so compare the whole bill.

## What drives overage risk?

Overage risk is the gap between what you bought and what you use, in either direction. These are the usual causes:

- [ ] **Volume spikes.** A launch, an outage or a seasonal peak can double conversations in a week.
- [ ] **Hidden multipliers.** Grounding (10 credits at Microsoft), voice minutes and reasoning tokens add up faster than answers.
- [ ] **Automations that run unattended.** Scheduled agents burn credits with nobody watching.
- [ ] **Monthly resets.** HubSpot credits expire monthly, so you can't bank a quiet month against a busy one.
- [ ] **Over-buying.** A pack or commitment above real use expires unused.
- [ ] **Hard stops.** Microsoft blocks agents at 125% of prepaid capacity unless pay as you go is linked, so an under-bought pack can take a live agent offline.
- [ ] **Caps you didn't set.** HubSpot lets the account limit run up to 50% above your total monthly credits if you've bought extra; set alerts below that.

For what each vendor does when you run out, read [what AI credit overages are](https://lowob.com/research/what-are-ai-credit-overages/).

## What **lowob** would do

1. List your three highest-volume AI tasks and their monthly counts from the last 30 days.
2. Run them through the calculator for each vendor you're considering.
3. Check where pay as you go beats a pack or commitment at your volume.
4. Commit to roughly what a quiet month uses, and pay as you go above it.
5. Set usage alerts at 70% and 90% of allowance on day one.

Test a price before you publish it with the free [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/). It compares seat, usage, hybrid and outcome pricing from your cost per task. [More free tools](https://lowob.com/tools/).

## Common questions

### How much does an AI credit cost?

Between half a cent and a cent at the vendors tracked here. Salesforce Flex Credits cost $0.005, Microsoft Copilot Credits $0.01 pay as you go or $0.008 in a 25,000-credit pack, and HubSpot Credits $0.010.

### How do I calculate AI credit cost?

Multiply each task's monthly volume by the credits it burns, add them up, subtract any included credits, and multiply what's left by the price per credit. The calculator on this page does that for you.

### What is overage risk?

The chance that real usage goes past what you bought or were given, so you're billed extra or features pause. It also works the other way: if you prepay for more than you use, unused credits usually expire.

### Is a Microsoft Copilot Credit pack cheaper than pay as you go?

Only above 20,000 credits a month. A pack costs $200 for 25,000 credits, and pay as you go is $0.01 each, so below 20,000 credits pay as you go is cheaper.

### Do unused AI credits roll over?

Usually not. Salesforce Flex Credits don't roll into later terms, Microsoft pack credits don't roll over, and HubSpot Credits expire at the end of each month.

### How accurate is this calculator?

It uses each vendor's published rates, checked December 13, 2026 for Salesforce, Microsoft and HubSpot and November 28, 2026 for Fin. It doesn't include seat fees, discounts or taxes, and vendors change rates, so treat it as an estimate and check the vendor's page before you sign.

### Why compare cost per task instead of price per credit?

Because a credit means something different at each vendor. A HubSpot resolution burns 50 credits; a Microsoft generative answer burns 2. Only cost per finished task is comparable.

### What happens when you run out of Microsoft Copilot Credits?

Microsoft starts enforcement when a tenant reaches 125% of its prepaid capacity, and the environment's agents are blocked, even mid-conversation. Environments linked to a pay-as-you-go plan aren't blocked; the extra usage is billed instead.

In this series · AI pricing

- [Seat vs Usage Pricing (and Outcomes): How to Choose for an AI Product](https://lowob.com/research/seats-usage-or-outcomes/) Choosing a model: hub
- [How to Price an AI Product](https://lowob.com/research/how-to-price-an-ai-product/) How-to
- [Usage-Based Pricing for AI](https://lowob.com/research/what-is-usage-based-pricing-for-ai/) Usage-based
- [Seat-Based Pricing for AI](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) Seat-based
- [What Is Outcome-Based Pricing for AI?](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/) Outcome-based
- [What Is Hybrid Pricing for AI Products?](https://lowob.com/research/what-is-hybrid-pricing-for-ai/) Hybrid
- [What Is a Value Metric in Pricing? Examples, Tests and AI Metrics](https://lowob.com/research/what-is-a-value-metric/) Value metric
- [Per-Resolution vs Per-Outcome Pricing: What Changed and What to Check](https://lowob.com/research/per-resolution-vs-per-outcome-pricing/) Per-resolution vs per-outcome
- [AI Credits Explained: What One Costs, How They Burn, and How to Budget](https://lowob.com/research/ai-credits-explained/) Credits
- [What Are AI Credit Overages? What Happens When Credits Run Out](https://lowob.com/research/what-are-ai-credit-overages/) Overages
- [AI Pricing Statistics for 2027 Planning: 42% of AI Companies Now Charge by Usage](https://lowob.com/research/ai-pricing-statistics-2026/) Statistics
- [How 20 AI Companies Price Their Agents Going Into 2027 (Teardown)](https://lowob.com/research/ai-agent-pricing-teardown-2026/) Teardown of 20 companies

## Next move

Put last month's volume for your busiest AI task into the calculator for two vendors this week. For the background, read [AI credits explained](https://lowob.com/research/ai-credits-explained/) and [what AI credit overages are](https://lowob.com/research/what-are-ai-credit-overages/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Microsoft Learn: Copilot Studio billing rates](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management)
- [Microsoft licensing guidance: Copilot Studio](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)
- [HubSpot Credits](https://www.hubspot.com/products/artificial-intelligence/credits)
- [HubSpot pricing: Customer Platform](https://www.hubspot.com/pricing/suite)
- [Intercom Help: Fin outcomes and pricing](https://intercom.com/help/en/articles/8205718-fin-ai-agent-resolutions)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- December 13, 2026: Fin pricing now says $0.99 per outcome (resolution, procedure handoff, disqualification or self-serve routing), $9.99 per qualification and $1.99 per Voice outcome. Agentforce 1 Editions (Max Edition) include 2.75M Flex Credits a year, per Salesforce's pricing page checked December 13, 2026.
- Nov 29, 2026: First published.
- [Download CSV](https://lowob.com/data/ai-credit-cost.csv)
