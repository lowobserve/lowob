# How to budget AI credits for a 20-person team: template

Source: https://lowob.com/research/how-to-budget-ai-credits-for-a-20-person-team/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Strategy

> Summary: A step-by-step AI credit budget for a 20-person team with a downloadable spreadsheet, worked at list prices on Salesforce, Microsoft and HubSpot.

**To budget AI credits for a 20-person team, multiply tasks a month by credits per task, price the credits at the vendor's rate, subtract any credits the plan includes, then test the total against a forecast that is 30% wrong. On the illustrative volumes below, two jobs cost $360 a month on Salesforce, $385 on HubSpot and $70 on Microsoft if your reps already have Microsoft 365 Copilot licenses ($122 if they don't). Those are list prices, before CRM seats and Copilot licenses.**

**IN SHORT:** One formula works for every vendor, where credits a month = tasks a month x credits per task, and cost = billed credits x price per credit. You can download a spreadsheet with the vendor rates, this worked example and a blank template, all with live formulas. It is a starting point, not financial advice.

## Key facts

| Fact | Detail | Source and date |
| --- | --- | --- |
| Formula | Tasks a month x credits per task x price per credit, minus included credits | Formula on [AI credits explained](https://lowob.com/research/ai-credits-explained/), December 13, 2026 |
| Salesforce, worked example | $360 a month: 64,000 Flex Credits ($320) plus 8 licenses ($40) | Calculated below from Salesforce list prices |
| Microsoft, worked example | $70 a month: 7,000 Copilot Credits at pay as you go, with reps licensed for Microsoft 365 Copilot ($122 without) | Calculated below from Microsoft list prices |
| HubSpot, worked example | $385 a month: 38,500 billed credits | Calculated below from HubSpot list prices |
| Download | [Spreadsheet (.xlsx)](https://lowob.com/assets/research/how-to-budget-ai-credits-for-a-20-person-team/how-to-budget-ai-credits-for-a-20-person-team.xlsx) | This page |

## The template, step by step

Each step has one input and one place to get it, and the blank sheet in the spreadsheet has a row for each tool and task.

| Step | What to enter | Where the number comes from | Cell formula |
| --- | --- | --- | --- |
| 1. List tasks | Each job an AI feature does: a support chat, a lead research, a helpdesk answer | Last month's logs, or a pilot month | None |
| 2. Count tasks | Tasks a month for the whole team | Logs; for a new tool, a pilot month on pay as you go | Input |
| 3. Credits per task | Steps a task takes, times the vendor's credits per step | The vendor's own rate sheet | Steps x credits per step |
| 4. Credits a month | Tasks times credits per task | Calculated | Tasks x credits per task |
| 5. Price | Price per credit, and credits the plan includes | The vendor's pricing page | Billed credits x price |
| 6. Test the forecast | How much usage could come in below forecast | A pilot month | Credits prepaid x share unused x price |

## Which vendor rates does the worked example use?

The rates are the ones recorded on the [Salesforce vs Microsoft vs HubSpot](https://lowob.com/research/salesforce-vs-microsoft-vs-hubspot-credits/) and [AI credits explained](https://lowob.com/research/ai-credits-explained/) pages, and those pages cite each vendor's page.

| Vendor | Meter | Rate | Source |
| --- | --- | --- | --- |
| Salesforce | Flex Credit; Agentforce action; User License | $500 per 100,000 credits ($0.005 each); 20 credits; $5 a user a month | Salesforce Agentforce pricing |
| Microsoft | Copilot Credit pack; pay as you go | $200 a month per 25,000 credits, billed annually; $0.01 a credit | Microsoft Copilot Studio licensing guidance |
| Microsoft | Generative answer; agent action; tenant graph grounding | 2; 5; 10 credits | Microsoft Learn, updated November 24, 2026 |
| HubSpot | HubSpot Credit | $0.010 each ($10 per 1,000-credit pack) | HubSpot product catalog |
| HubSpot | Customer Agent; Prospecting Agent; Data Agent | 50 per resolved conversation; 100 per lead; 10 per prompt | HubSpot product catalog |
| HubSpot | Included credits, single Professional hub | 3,000 a month | HubSpot product catalog |

## What does a 20-person team's monthly budget look like?

The inputs below are illustrative and made up for this example. They're 500 support conversations a month with 70% of them resolved, 200 sales-research tasks, 8 reps, and the step counts from the pages above (4 actions per support conversation, 6 per research task). The prices and credit rates are the vendors' own.

**Salesforce, on Flex Credits:**

| Line | Arithmetic | Credits | Cost at list |
| --- | --- | --- | --- |
| Support | 500 x (4 actions x 20 credits) x $0.005 | 40,000 | $200.00 |
| Research | 200 x (6 actions x 20 credits) x $0.005 | 24,000 | $120.00 |
| Licenses | 8 reps x $5 | n/a | $40.00 |
| **Total** | 40,000 + 24,000 credits, plus licenses | 64,000 | **$360.00** |

**Microsoft, on Copilot Credits, with reps licensed for Microsoft 365 Copilot:**

| Line | Arithmetic | Credits | Cost at list |
| --- | --- | --- | --- |
| Support | 500 x ((2 answers x 2) + (2 actions x 5)) = 500 x 14 | 7,000 |  |
| Research | Not charged when a licensed user runs the agent under their own identity | 0 |  |
| Pay as you go | 7,000 x $0.01 | 7,000 | $70.00 |
| One pack instead | 1 pack of 25,000 credits at $200 | 25,000 | $200.00 |
| **Total (cheaper option)** | Pay as you go | 7,000 | **$70.00** |

If your reps weren't licensed, research would add 200 x 26 credits (10 for grounding, 3 answers x 2, 2 actions x 5) = 5,200 credits, which makes 12,200 credits and $122.00 at pay as you go. A pack only pays off above 20,000 credits a month ($200 divided by $0.01).

**HubSpot, on HubSpot Credits:**

| Line | Arithmetic | Credits | Cost at list |
| --- | --- | --- | --- |
| Support | 500 x 70% = 350 resolved x 50 credits x $0.010 | 17,500 | $175.00 |
| Research | 200 x (100 for a lead + 2 data prompts x 10) x $0.010 | 24,000 | $240.00 |
| Included | Single Professional hub | -3,000 | -$30.00 |
| **Total** | 17,500 + 24,000 - 3,000 = 38,500 x $0.010 | 38,500 | **$385.00** |

These totals only cover credits and metering licenses. CRM seats and Microsoft 365 Copilot licenses cost extra, so don't read the totals as a comparison of the three vendors.

## What if the forecast is wrong?

None of the three vendors rolls unused credits over, so if you prepay on a high forecast, that money is simply gone. Salesforce is the clearest case to test, because it bills extra credits at the contracted rate with no overage penalty, so starting low costs you nothing extra while prepaying too much does. At list, a year of 64,000 credits a month is 768,000 credits x $0.005 = $3,840. If usage comes in 30% below forecast, 768,000 x 30% = 230,400 credits go unused, worth 230,400 x $0.005 = $1,152.

A low forecast shows up differently. On HubSpot, once you've bought packs the account limit is set at up to 50% above the monthly credits and features pause at the limit, so what you see is a stopped agent. On Microsoft, agents are blocked at 125% of prepaid capacity unless pay as you go is set up.

**Opinion:** **lowob** suggests running one month on pay as you go with alerts on before you commit to anything, and then only committing if you get something for it. At the volumes above there's no reason to prepay on Microsoft, where 7,000 credits is well under the 20,000 a pack needs to pay off, or on HubSpot, where packs and pay as you go cost the same per credit at list. If a vendor does offer a discount, commit to about 70% of that month's usage. Since none of the three offers rollover as standard, ask whether the vendor will trade some of the discount for rollover and a capped overage rate.

## Weekly check

Each week, compare the credits you've used so far with the pool. Overage starts where usage crosses the pool, and if usage is still growing, a straight-line forecast tells you too late. The [credit burndown](https://lowob.com/research/ai-credit-burndown/) page works through a 1.2 million credit pool growing 8% a month, where the straight line drawn in month 3 comes out about 360,000 credits short of the year.

This is a budgeting template, not financial advice. The volumes are illustrative; confirm every rate on the vendor's own page.

## Common questions

### How many AI credits does a 20-person team need?

It depends on tasks a month and credits per task, not on headcount. You multiply the two and then subtract any credits the plan includes. In the worked example, 500 support conversations and 200 research tasks use 64,000 Flex Credits on Salesforce, 7,000 Copilot Credits on Microsoft (research by licensed reps isn't charged) and 38,500 billed HubSpot Credits.

### When is pay as you go cheaper than a pack?

On Microsoft, a $200 pack holds 25,000 credits and pay as you go is $0.01 a credit, so a pack only pays off above 20,000 credits a month ($200 divided by $0.01), and below that pay as you go costs less. On HubSpot, packs and pay as you go both cost $0.010 a credit.

### What happens to unused credits?

Salesforce, Microsoft and HubSpot each say unused credits don't roll over. In the worked example, a year prepaid on Salesforce at list is 768,000 credits ($3,840), and if usage runs 30% below forecast, 230,400 credits, worth $1,152, go unused.

## Next move

Before the next renewal, pull last month's agent logs, count the steps in a typical task and fill in the blank sheet.

A **lowob** SYNAPSE audit lists every AI tool, seat and usage bill a company pays for, with how each is metered and capped. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

Starts with a free one-hour consultation.

## Sources

- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/), as read for the linked **lowob** pages, December 14, 2026
- [Microsoft Learn: Copilot Studio billing rates and management (last updated November 24, 2026)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management), as read for the linked **lowob** pages, December 14, 2026
- [Microsoft Licensing: Copilot Studio licensing guidance](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio), as read for the linked **lowob** pages, December 14, 2026
- [HubSpot: Product and Services Catalog (HubSpot Credits)](https://legal.hubspot.com/hubspot-product-and-services-catalog), as read for the linked **lowob** pages, December 14, 2026
- [HubSpot Knowledge Base: Understand HubSpot Credits and billing (updated November 24, 2026)](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing), as read for the linked **lowob** pages, December 14, 2026
- [**lowob** RESEARCH: Salesforce vs Microsoft vs HubSpot AI credits, priced (2027)](https://lowob.com/research/salesforce-vs-microsoft-vs-hubspot-credits/), as read for the linked **lowob** pages, December 14, 2026
- [**lowob** RESEARCH: AI credits explained](https://lowob.com/research/ai-credits-explained/), as read for the linked **lowob** pages, December 14, 2026
- Prices and plan terms change; confirm on the vendor's own page before buying. Reviews are editorial. Prices are checked on the vendor's own page and dated.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to budget AI credits for a 20-person team: template. **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-budget-ai-credits-for-a-20-person-team/](https://lowob.com/research/how-to-budget-ai-credits-for-a-20-person-team/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
