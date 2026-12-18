# How to budget AI credits for a 20-person team: template

Source: https://lowob.com/research/how-to-budget-ai-credits-for-a-20-person-team/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14
Function: Strategy

> Summary: A step-by-step AI credit budget for a 20-person team with a downloadable spreadsheet, worked at list prices on Salesforce, Microsoft and HubSpot.

To budget AI credits for a 20-person team, multiply tasks a month by credits per task, price the credits at the vendor's rate, subtract any credits the plan includes, then test the total against a forecast that is 30% wrong; on the illustrative volumes below, two jobs cost $360 a month on Salesforce, $70 on Microsoft and $385 on HubSpot at list prices, before seats.

**IN SHORT:** One formula works for every vendor: credits a month = tasks a month x credits per task, and cost = billed credits x price per credit. The downloadable spreadsheet has the vendor rates, this worked example and a blank template, with live formulas. It is a starting point, not financial advice.

## Key facts

| Fact | Detail | Source and date |
|---|---|---|
| Formula | Tasks a month x credits per task x price per credit, minus included credits | Formula on [AI credits explained](https://lowob.com/research/ai-credits-explained/), December 13, 2026 |
| Salesforce, worked example | $360 a month: 64,000 Flex Credits ($320) plus 8 licenses ($40) | Calculated below from Salesforce list prices |
| Microsoft, worked example | $70 a month: 7,000 Copilot Credits at pay as you go | Calculated below from Microsoft list prices |
| HubSpot, worked example | $385 a month: 38,500 billed credits | Calculated below from HubSpot list prices |
| Download | [Spreadsheet (.xlsx)](https://lowob.com/assets/research/how-to-budget-ai-credits-for-a-20-person-team/how-to-budget-ai-credits-for-a-20-person-team.xlsx) | This page |

## The template, step by step

Each step has one input and one place to get it. The spreadsheet's blank sheet has a row for each tool and task.

| Step | What to enter | Where the number comes from | Cell formula |
|---|---|---|---|
| 1. List tasks | Each job an AI feature does: a support chat, a lead research, a helpdesk answer | Last month's logs, or a pilot month | None |
| 2. Count tasks | Tasks a month for the whole team | Logs; for a new tool, a pilot month on pay as you go | Input |
| 3. Credits per task | Steps a task takes, times the vendor's credits per step | The vendor's own rate sheet | Steps x credits per step |
| 4. Credits a month | Tasks times credits per task | Calculated | Tasks x credits per task |
| 5. Price | Price per credit, and credits the plan includes | The vendor's pricing page | Billed credits x price |
| 6. Test the forecast | How much usage could come in below forecast | A pilot month | Credits prepaid x share unused x price |

## Which vendor rates does the worked example use?

The rates are as recorded on the [Salesforce vs Microsoft vs HubSpot](https://lowob.com/research/salesforce-vs-microsoft-vs-hubspot-credits/) and [AI credits explained](https://lowob.com/research/ai-credits-explained/) pages, which cite each vendor's page.

| Vendor | Meter | Rate | Source |
|---|---|---|---|
| Salesforce | Flex Credit; Agentforce action; User License | $500 per 100,000 credits ($0.005 each); 20 credits; $5 a user a month | Salesforce Agentforce pricing |
| Microsoft | Copilot Credit pack; pay as you go | $200 a month per 25,000 credits, billed annually; $0.01 a credit | Microsoft Copilot Studio licensing guidance |
| Microsoft | Generative answer; agent action; tenant graph grounding | 2; 5; 10 credits | Microsoft Learn, updated November 24, 2026 |
| HubSpot | HubSpot Credit | $0.010 each ($10 per 1,000-credit pack) | HubSpot product catalog |
| HubSpot | Customer Agent; Prospecting Agent; Data Agent | 50 per resolved conversation; 100 per lead; 10 per prompt | HubSpot product catalog |
| HubSpot | Included credits, single Professional hub | 3,000 a month | HubSpot product catalog |

## What does a 20-person team's monthly budget look like?

The inputs below are illustrative, invented for this example: 500 support conversations a month, 70% of them resolved, 200 sales-research tasks, 8 reps, and the step counts from the pages above (4 actions per support conversation, 6 per research task). The vendor prices and credit rates are the vendors' own.

**Salesforce, on Flex Credits:**

| Line | Arithmetic | Credits | Cost at list |
|---|---|---|---|
| Support | 500 x (4 actions x 20 credits) x $0.005 | 40,000 | $200.00 |
| Research | 200 x (6 actions x 20 credits) x $0.005 | 24,000 | $120.00 |
| Licenses | 8 reps x $5 | n/a | $40.00 |
| **Total** | 40,000 + 24,000 credits, plus licenses | 64,000 | **$360.00** |

**Microsoft, on Copilot Credits, with reps licensed for Microsoft 365 Copilot:**

| Line | Arithmetic | Credits | Cost at list |
|---|---|---|---|
| Support | 500 x ((2 answers x 2) + (2 actions x 5)) = 500 x 14 | 7,000 | |
| Research | Not charged when a licensed user runs the agent under their own identity | 0 | |
| Pay as you go | 7,000 x $0.01 | 7,000 | $70.00 |
| One pack instead | 1 pack of 25,000 credits at $200 | 25,000 | $200.00 |
| **Total (cheaper option)** | Pay as you go | 7,000 | **$70.00** |

If the reps were not licensed, research would add 200 x 26 credits (10 for grounding, 3 answers x 2, 2 actions x 5) = 5,200 credits, for 12,200 credits and $122.00 at pay as you go. A pack pays only above 20,000 credits a month ($200 divided by $0.01).

**HubSpot, on HubSpot Credits:**

| Line | Arithmetic | Credits | Cost at list |
|---|---|---|---|
| Support | 500 x 70% = 350 resolved x 50 credits x $0.010 | 17,500 | $175.00 |
| Research | 200 x (100 for a lead + 2 data prompts x 10) x $0.010 | 24,000 | $240.00 |
| Included | Single Professional hub | -3,000 | -$30.00 |
| **Total** | 17,500 + 24,000 - 3,000 = 38,500 x $0.010 | 38,500 | **$385.00** |

These totals cover credits and metering licenses only. CRM seats and Microsoft 365 Copilot licenses are extra, which is why the totals are not a comparison of the three vendors.

## What if the forecast is wrong?

None of the three vendors rolls unused credits over, so the cost of a high forecast is a straight loss. Salesforce, for example, bills extra credits at the contracted rate with no overage penalty, so a prepaid year is the case to test. At list, a year of 64,000 credits a month is 768,000 credits x $0.005 = $3,840. If usage comes in 30% below forecast, 768,000 x 30% = 230,400 credits go unused, worth 230,400 x $0.005 = $1,152.

On HubSpot, once packs are bought the account limit is set to 50% above the monthly credits, and features pause at the limit, so a low forecast shows up as a stopped agent. On Microsoft, agents are blocked at 125% of prepaid capacity unless pay as you go is set up.

**Opinion:** **lowob** suggests running one month on pay as you go with alerts on, then committing to about 70% of that month's usage and trading some price for rollover and a capped overage rate.

## Weekly check

Compare cumulative credits used with the pool. The point where usage crosses the pool is where overage starts, and a steady weekly rise crosses it sooner than a monthly total suggests. The [credit burndown](https://lowob.com/research/ai-credit-burndown/) page shows the chart.

This is a budgeting template, not financial advice. The volumes are illustrative; confirm every rate on the vendor's own page.

## Common questions

### How many AI credits does a 20-person team need?

It depends on tasks a month and credits per task, not on headcount. Multiply the two, then subtract any credits the plan includes. In the worked example, 500 support conversations and 200 research tasks use 64,000 Flex Credits on Salesforce, 7,000 Copilot Credits on Microsoft (research by licensed reps is not charged) and 38,500 billed HubSpot Credits.

### When is pay as you go cheaper than a pack?

On Microsoft, a $200 pack holds 25,000 credits and pay as you go is $0.01 a credit, so a pack pays only above 20,000 credits a month ($200 divided by $0.01). Below that, pay as you go costs less. On HubSpot, packs and pay as you go both cost $0.010 a credit.

### What happens to unused credits?

Salesforce, Microsoft and HubSpot each say unused credits do not roll over. In the worked example, a year prepaid on Salesforce at list is 768,000 credits ($3,840); usage 30% below forecast leaves 230,400 credits, worth $1,152, unused.

## Sources

- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/), as read for the linked lowob pages, December 14, 2026
- [Microsoft Learn: Copilot Studio billing rates and management (last updated November 24, 2026)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management), as read for the linked lowob pages, December 14, 2026
- [Microsoft Licensing: Copilot Studio licensing guidance](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio), as read for the linked lowob pages, December 14, 2026
- [HubSpot: Product and Services Catalog (HubSpot Credits)](https://legal.hubspot.com/hubspot-product-and-services-catalog), as read for the linked lowob pages, December 14, 2026
- [HubSpot Knowledge Base: Understand HubSpot Credits and billing (updated November 24, 2026)](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing), as read for the linked lowob pages, December 14, 2026
- [lowob RESEARCH: Salesforce vs Microsoft vs HubSpot AI credits, priced (2027)](https://lowob.com/research/salesforce-vs-microsoft-vs-hubspot-credits/), as read for the linked lowob pages, December 14, 2026
- [lowob RESEARCH: AI credits explained](https://lowob.com/research/ai-credits-explained/), as read for the linked lowob pages, December 14, 2026
- Prices and plan terms change; confirm on the vendor's own page before buying. Reviews are editorial. Prices are checked on the vendor's own page and dated.

## Next move

Pull last month's agent logs, count the steps in a typical task and fill the blank sheet before the next renewal.

A **lowob** SYNAPSE audit lists every AI tool, seat and usage bill a company pays for, with how each is metered and capped. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

**[Book lowob SYNAPSE →](https://lowob.com/synapse/)** Starts with a free one-hour consultation.
