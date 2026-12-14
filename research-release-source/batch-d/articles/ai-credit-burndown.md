---
id: "BD-01"
title: "AI Credit Burndown: Forecast Before the Overage Bill"
slug: "ai-credit-burndown"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "new"
datePublished: "2026-12-13"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/ai-credit-burndown/"
primary_section: "Revenue"
search_query: "credit burndown"
secondary_queries: ["quarterly ai development credit packs based on usage", "ai credits pricing", "ai credit overages", "ai credit burndown", "how to forecast ai credit usage", "when to buy more ai credits"]
seo_title: "AI Credit Burndown: Forecast Before the Overage Bill"
meta_description: "Track a prepaid AI credit pool month by month, add a growth rate, and decide when to buy another pack or cap usage. Worked Salesforce, Microsoft, HubSpot cases."
aeo_question: "How do you forecast AI credit burndown?"
ai_summary: "A credit burndown tracks cumulative AI credits used against the pool you prepaid, month by month, with a growth rate added. A straight-line forecast made early in a term undercounts a growing workload: in an illustrative Salesforce pool of 1.2 million credits growing 8% a month, the month-3 straight-line projection is about 360,000 credits short of the true year. Vendors treat the edge of the pool differently, so the right move past it differs: Salesforce bills at the contracted rate, Microsoft blocks agents at 125% of prepaid capacity unless pay-as-you-go is attached, and HubSpot pauses features at a limit 50% above monthly credits."
social_description: "A straight-line forecast in month 3 can miss a year of AI credit use by 360,000 credits. A month-by-month burndown method, with Salesforce, Microsoft and HubSpot worked through."
visual_alt: "At 10% monthly growth, the 1.2M-credit pool runs out in month 12. Illustrative line chart of cumulative credits used against a 1.2 million credit pool at 0%, 8% and 10% monthly growth."
robots: "index,follow"
language: "en-US"
reading_time: "12-minute read"
pillar: "Revenue"
charts: ["/assets/research/batch-d/ai-credit-burndown-1.svg", "/assets/research/batch-d/ai-credit-burndown-2.svg", "/assets/research/batch-d/ai-credit-burndown-3.svg"]
related_services: ["lowob SYNAPSE"]
cta_source: "batchd-bd-01"
---

# AI credit burndown: how to forecast a prepaid pool before the overage bill

*By [Chris Wells](https://lowob.com/about/#chris) · Published December 13, 2026 · Updated December 13, 2026 · 12-minute read · Revenue*

<section id="answer">

**A credit burndown tracks cumulative AI credits used against the pool you prepaid, one row per month, with a growth rate added to the forecast. Without the growth term, an early forecast undercounts a workload that's still ramping: in an illustrative 1.2 million credit Salesforce pool growing 8% a month, the straight-line projection made in month 3 is about 360,000 credits short of the true year. What you do when the forecast crosses the pool depends on the vendor's rule at the edge, so read that rule before you buy more.**

</section>

**IN SHORT:** Forecast the whole term. Put a growth rate in the projection, check it monthly, and know what each vendor does at the edge of the pool: Salesforce bills extra credits at your contracted rate, Microsoft blocks agents at 125% of prepaid capacity unless a pay-as-you-go plan is attached, and HubSpot pauses features at a limit set 50% above your monthly credits. For what a credit is and how vendors price it, start with [AI credits explained](/research/ai-credits-explained/).

This page is the forecasting step that comes after the budget. The [AI credits explained](/research/ai-credits-explained/) hub covers price per credit and burn rates. The [AI credit overages guide](/research/what-are-ai-credit-overages/) covers what each vendor does when you run out, and gives a straight-line formula for the current month. Here the question is the full term: an annual pool, a monthly pack or a monthly allowance, tracked from the first month to renewal.

## Key facts

| Fact | Detail (checked December 13, 2026) |
|---|---|
| Salesforce Flex Credits | $500 per 100,000 credits; an Agentforce action uses 20 credits, a voice action 30 ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Salesforce at the edge | "There is no overage penalty." Extra usage billed at the contracted rate, monthly in arrears; unused credits don't carry into later terms ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Microsoft Copilot Studio packs | $200 per pack per month for 25,000 Copilot Credits ([Microsoft](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio)); pay-as-you-go $0.01 per credit ([Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide)) |
| Microsoft at the edge | Agents blocked at 125% of prepaid capacity, including conversations in progress, unless a pay-as-you-go plan is attached; enforcement resets monthly ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)) |
| Microsoft annual pre-purchase (P3) | Nine tiers from 300,000 credits at 5% off to 300,000,000 at 20% off; unused P3 credits expire at the end of the annual term ([Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide)) |
| HubSpot credits | $10 per 1,000 credits ($0.010 each); customer agent 50 credits per resolution ([HubSpot](https://www.hubspot.com/products/artificial-intelligence/credits)) |
| HubSpot at the edge | Account limit set 50% above total monthly credits once packs are bought; features pause at the limit; credits expire each usage period; alerts at 75%, 85% and 90% ([HubSpot Knowledge Base](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)) |
| GitHub Copilot | Admins set budgets at enterprise, cost center and user level, and choose to allow extra usage or cap spend when the pool runs out ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)) |

## What is credit burndown, and why does a straight-line forecast miss?

**Credit burndown** is the running record of how much of a prepaid credit pool you've used, set against how much of the term has passed. A **pool** is the block of credits you bought or were given for a period. The burndown answers one question each month: at the current pace, will the pool run out before the term ends, or will credits be left to expire?

The simplest forecast is a straight line. The [overages guide](/research/what-are-ai-credit-overages/) gives **lowob**'s straight-line formula for a single month: used so far, divided by days elapsed, times days in the month. Stretched across a term, the same idea says: cumulative use divided by months elapsed, times months in the term.

That works for a flat workload. A new AI workload often grows through its first year as teams add use cases, connect more channels and route more tickets to the agent. A straight line built from the early months bakes in the early, smaller months.

The burndown adds one term to that line. The method is **lowob**'s own:

**Next month's use = this month's use × (1 + monthly growth).**
**On track = cumulative use + projected use for the remaining months ≤ pool.**

Here is the cost of skipping the growth term, using the worked example below. With 8% monthly growth, the straight-line projection made in month 3 is 779,136 credits for the year. The true year comes to 1,138,628. The gap is 359,492 credits, about 360,000. A team reading the month-3 straight line would think it had bought far too much.

## What kind of pool are you burning: annual, monthly or rolling?

The shape of the pool decides what a burndown is for. An annual pool can be spent unevenly across the year. A monthly pool resets, so a slow month wastes credits and a busy month hits the edge.

| Vendor | Pool period | Unused credits | What happens past the pool | Overage price |
|---|---|---|---|---|
| Salesforce Flex Credits | Contract term | Don't carry into the next term | Billed at the contracted rate, monthly in arrears | Contracted rate (list $0.005) |
| Microsoft Copilot Studio packs | Monthly (enforcement resets monthly) | Pack rollover not stated on the pages read; P3 credits expire at the end of the annual term | Agents blocked at 125% of prepaid capacity unless pay-as-you-go is attached | $0.01 pay-as-you-go |
| HubSpot credits | Monthly | Expire at the end of each usage period | Features pause at the limit (monthly credits + 50%) unless auto-upgrade is on | $0.010, the same as the pack price |

*Table: **lowob** RESEARCH. Sources: [Salesforce](https://www.salesforce.com/agentforce/pricing/), [Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management), [Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide), [HubSpot Knowledge Base](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing), checked December 13, 2026.*

A note on Microsoft packs. None of the three Microsoft pages read on December 13 says whether unused pack credits carry into the next month. The "resets monthly" wording on the billing page points to a monthly allocation, but it doesn't say so outright. Ask your Microsoft rep and get the answer in writing.

A **rolling** pool, where unused credits carry forward for some period, is the friendliest shape for a burndown, because an under-forecast month isn't lost. Salesforce and HubSpot don't offer one, and Microsoft's pages don't say. The [rollover guide](/research/do-ai-credits-roll-over/) lists the vendors that do.

People search for quarterly AI development credit packs. No vendor page read for this guide sells a quarterly pool. Salesforce's Pre-Commit option has a true-up at the end of the term, and none at the end of each quarter. You can still review a burndown quarterly; the pool itself runs for the contract term or the month.

![Microsoft charges 25% more per credit past the pool than in a pack. Bar chart of list price per credit inside and past the pool: Salesforce $0.005 both, Microsoft $0.008 in a pack and $0.010 past it, HubSpot $0.010 both](/assets/research/batch-d/ai-credit-burndown-3.svg)
*Chart: **lowob** RESEARCH. Source: Salesforce, Microsoft and HubSpot pricing pages (Dec 13, 2026)*

At list prices only Microsoft charges more past the edge: $200 divided by 25,000 is $0.008 a credit in a pack, against $0.01 pay-as-you-go, which is 25% more. Salesforce and HubSpot charge the same per credit on both sides of the line.

## How do you build a month-by-month burndown table?

Five columns are enough: the month, credits used that month, cumulative credits, credits left in the pool, and the projection for the full term made in that month.

1. **Set the pool.** Total credits for the term and the date it ends.
2. **Log actual use monthly.** Take it from the vendor's usage page; your own task counts can drift from what the vendor bills.
3. **Measure growth.** Divide this month's use by last month's. Use the average of the last three months once you have them.
4. **Project the rest of the term.** Apply the growth rate to each remaining month and add the result to cumulative use.
5. **Compare to the pool.** Over it means overage is coming. Well under it means credits will expire.

Keep the straight-line projection in the table too. Watching the two converge is how you learn whether your growth estimate is any good.

One rule of thumb from **lowob**: on an annual pool, compare the share of the pool used with the share of the term gone. In the 8% example below, month 6 ends with 440,156 credits used, 37% of the pool, at 50% of the term. A straight line reads that as a comfortable underspend. The growth projection says the pool will be 95% used by year end.

## What does a Salesforce Flex Credit pool look like over a year?

Take an illustrative Salesforce pre-purchase. **Pre-Purchase** is one of three ways Salesforce sells Flex Credits: you pay upfront for the term's usage. The other two are **Pre-Commit** (no upfront payment, billed monthly in arrears, with a true-up at term end if usage falls below the commitment) and **PayGo** (no commitment, billed monthly in arrears), per [Salesforce's pricing page](https://www.salesforce.com/agentforce/pricing/), checked December 13, 2026.

In this illustrative worked example, a team buys 1,200,000 Flex Credits for one year. At $500 per 100,000, that's 1,200,000 ÷ 100,000 × $500 = $6,000. Month 1 uses 3,000 agent actions at 20 credits each, which is 60,000 credits. Use then grows 8% a month.

| Month | Use at 8% growth | Cumulative | Left in pool | Straight-line projection made that month |
|---|---|---|---|---|
| 1 | 60,000 | 60,000 | 1,140,000 | 720,000 |
| 2 | 64,800 | 124,800 | 1,075,200 | 748,800 |
| 3 | 69,984 | 194,784 | 1,005,216 | 779,136 |
| 4 | 75,583 | 270,367 | 929,633 | 811,100 |
| 5 | 81,629 | 351,996 | 848,004 | 844,791 |
| 6 | 88,160 | 440,156 | 759,844 | 880,311 |
| 7 | 95,212 | 535,368 | 664,632 | 917,774 |
| 8 | 102,829 | 638,198 | 561,802 | 957,296 |
| 9 | 111,056 | 749,253 | 450,747 | 999,005 |
| 10 | 119,940 | 869,194 | 330,806 | 1,043,032 |
| 11 | 129,535 | 998,729 | 201,271 | 1,089,523 |
| 12 | 139,898 | 1,138,628 | 61,372 | 1,138,628 |

*Straight-line projection = cumulative ÷ months elapsed × 12. Illustrative; not vendor data.*

![At 10% monthly growth, the 1.2M-credit pool runs out in month 12. Illustrative line chart of cumulative credits used against a 1.2 million credit pool at 0%, 8% and 10% monthly growth](/assets/research/batch-d/ai-credit-burndown-1.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** worked example at Salesforce Flex Credit list price (Dec 13, 2026)*

Run the same pool at three growth rates and the year ends three different ways.

| Monthly growth | Credits used in year | Unused at term end | Value at $0.005 | Pool runs out |
|---|---|---|---|---|
| 0% | 720,000 | 480,000 | $2,400 expired | No |
| 8% | 1,138,628 | 61,372 | about $307 expired | No |
| 10% | 1,283,057 | 83,057 over | about $415 overage at list rate | Month 12 |

The asymmetry is the useful part. At flat use, $2,400 of a $6,000 purchase expires, because unused Flex Credits don't carry into later terms. At 10% growth, the overage costs about $415, billed at the contracted rate with no penalty. Under list pricing, buying too much is the costlier mistake with Salesforce, by a wide margin. Negotiated Flex Credit prices go through Salesforce sales and couldn't be checked for this guide, so confirm your own contracted rate before you rely on that.

Two Salesforce rules shape the choice of model. Flex Credits and the $2 per conversation meter can't both be used in the same org. And conversation pricing, add-ons and Agentforce 1 Editions aren't available with PayGo or Pre-Commit. Salesforce's [pricing page](https://www.salesforce.com/agentforce/pricing/) says its pricing is subject to change. For the full price list, see [Salesforce Agentforce pricing](/research/salesforce-agentforce-pricing/).

## When should you buy another Microsoft Copilot Studio pack instead of paying as you go?

Add a pack when you expect to use more than 20,000 credits past your packs in a month. Below that, pay as you go.

The rule comes straight from the list prices, checked December 13, 2026. A pack is $200 for 25,000 credits ([Microsoft](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio)). Pay-as-you-go is $0.01 per credit, billed in arrears at the end of each billing month with no upfront commitment ([Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide)). $200 buys 20,000 pay-as-you-go credits, so a pack pays for itself once overage passes 20,000 credits, which is 80% of a pack.

**Worked example (illustrative).** An agent uses 216,000 credits a month.

| Option | Calculation | Monthly cost |
|---|---|---|
| 8 packs + pay-as-you-go | 8 × $200 + 16,000 × $0.01 | $1,760 |
| 9 packs | 9 × $200 | $1,800 |
| All pay-as-you-go | 216,000 × $0.01 | $2,160 |

![Eight packs plus pay-as-you-go is cheapest for 216,000 credits a month. Bar chart: 8 packs plus pay-as-you-go $1,760, 9 packs $1,800, all pay-as-you-go $2,160](/assets/research/batch-d/ai-credit-burndown-2.svg)
*Chart: **lowob** RESEARCH. Source: Microsoft Copilot Studio pricing (Dec 13, 2026); **lowob** worked example*

The overage here is 16,000 credits, under the 20,000 line, so the ninth pack doesn't pay. The same rule at other volumes:

| Credits a month | Cheapest mix | Cost |
|---|---|---|
| 180,000 | 7 packs + 5,000 pay-as-you-go | $1,450 |
| 200,000 | 8 packs | $1,600 |
| 240,000 | 9 packs + 15,000 pay-as-you-go | $1,950 |

The cheapest mix only holds with a pay-as-you-go plan attached. Without one, [Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) says agents in the environment are blocked once the tenant reaches 125% of prepaid capacity, including conversations in progress. For 8 packs that's 250,000 credits. Capacity is pooled across the whole tenant, so every agent's usage counts toward that 125% point.

Check two things before you count credits at all. Microsoft lists no charge on these meters when the user has a Microsoft 365 Copilot license, and its billing rates vary by feature: 1 credit for a classic answer, 2 for a generative answer, 5 for an agent action, 10 for tenant graph grounding, 8 per page of content processing. Tenant graph grounding at 10 credits costs five times a generative answer at 2. More detail is in [Microsoft Copilot pricing](/research/microsoft-copilot-pricing-2026/).

## What do HubSpot credit packs actually change?

With HubSpot, the number of packs you buy barely changes the bill. It changes when your features stop.

Packs and overage both cost $0.010 a credit. Packs are $10 per 1,000 ([HubSpot](https://www.hubspot.com/products/artificial-intelligence/credits)), and overage is billed monthly in arrears in increments of 10 credits ([HubSpot Knowledge Base](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)). One detail: on the KB page, the $0.010 rate appears only behind a link.

What the packs do decide is the **account credit limit**, which HubSpot sets automatically to 50% above total monthly credits once packs are bought. HubSpot's own example: 3,000 included credits plus 5,000 bought is 8,000, so the limit is 12,000. At the limit, credit-using features pause until the next reset date, unless auto-upgrade is on, which moves the account to a bigger pack. Credits reset monthly and unused ones expire.

**Worked example (illustrative).** A customer agent resolves 1,500 conversations a month at 50 credits each: 1,500 × 50 = 75,000 credits. Assume 5,000 included credits; that figure is an assumption, because the credits page and the KB both point to HubSpot's product catalog for included amounts and don't list them.

| Option | Credits a month | Cost | Limit (credits + 50%) | Resolutions before pause |
|---|---|---|---|---|
| 70 packs | 75,000 | 70 × $10 = $700 | 112,500 | 2,250 |
| 60 packs + overage | 65,000 | $600 + 10,000 × $0.010 = $700 | 97,500 | 1,950 |

Both cost $700. The 70-pack option gives you room for 300 more resolutions before the agent pauses. For a support agent, a pause mid-month is a service outage, so size the packs to your busiest month and let the price take care of itself. For the full HubSpot rate sheet, see [HubSpot credits explained](/research/hubspot-credits-explained/).

## When should you cap usage instead of buying more?

Cap where a pause is cheap and overspend isn't. Buy more, or allow overage, where a pause breaks something a customer sees.

The vendors give you different levers. GitHub lets admins set budgets at the enterprise, cost center and user level, pool included credits across the organization, and choose either to allow extra usage at published rates or to cap spend when the pool runs out ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)). HubSpot's limit pauses features. Microsoft's 125% rule blocks agents unless pay-as-you-go is attached. Salesforce's pricing page describes billing overage at the contracted rate.

**lowob**'s view, by use case:

- **Internal tools and experiments.** Cap. A paused coding assistant or internal search agent costs an afternoon; uncapped experiments are where surprise bills come from. User-level budgets, as GitHub offers, keep one heavy user from draining the pool.
- **Customer-facing agents.** Don't rely on a hard stop. On Microsoft, attach a pay-as-you-go plan so a busy month doesn't block a live conversation. On HubSpot, buy packs to set the limit above your peak.
- **Annual pools with no overage penalty.** A cap mostly protects you from a runaway workflow, since overage is billed at the contracted rate. Watch the burndown instead.

A setting in an admin console can change. If a cap matters, put it in the contract; the [usage cap clause](/research/ai-usage-cap-contract-clause/) sets out what that clause needs.

## Which alerts should fire, and at what percentage?

Fire two kinds of alert: percentage of the pool used, and the forecast against the pool. The first is what vendors send. The second is the one that gives you time to act.

What the vendors publish, checked December 13, 2026:

- **HubSpot** emails billing contacts at 75%, 85% and 90% use, and when the limit is passed ([HubSpot Knowledge Base](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)).
- **Microsoft** emails the tenant admin and posts a notice in the Power Platform admin center when enforcement starts at 125% ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)). As the page describes it, the notice comes with the block.
- **GitHub**'s announcement describes budgets at three levels and gives no alert percentages ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)).

Monthly percentage alerts suit monthly pools. On an annual pool, 75% used might arrive in month 9 or month 11, and by then the choice is made. **lowob** adds two forecast alerts to any annual pool, checked monthly from the burndown table:

| Alert | Fires when | What to do |
|---|---|---|
| Overrun forecast | Projected term use passes 100% of the pool | Price the overage; on Microsoft, attach pay-as-you-go |
| Waste forecast | Projected term use falls under 80% of the pool | Move work onto the pool, or plan a smaller commitment at renewal |
| Pool used vs term elapsed | Share of pool used runs 15 points or more ahead of share of term gone | Re-measure growth; check for a runaway workflow |

The 80% and 15-point thresholds are **lowob**'s starting points; no vendor publishes them. Tighten them once you know how steady your workload is. The [AI meter budget planner](/research/ai-meter-budget-planner/) handles the monthly side, and the [AI credit cost calculator](/research/ai-credit-cost-calculator/) prices each task.

## What should you change at renewal once you have twelve months of burn?

Twelve months of burn gives you a measured growth rate and a measured peak month. Use both to size the next commitment, and to pick the buying model.

- **Salesforce.** If the year left credits to expire, commit lower: overage is billed at the contracted rate with no penalty, and unused credits don't carry into the next term. Pre-Commit avoids the upfront payment, but a term-end true-up applies if usage falls below the commitment. Remember that conversation pricing, add-ons and Agentforce 1 Editions aren't available with PayGo or Pre-Commit.
- **Microsoft.** Compare your year's total against the P3 tiers in the [Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide). Discounts run from 5% at 300,000 credits to 20% at 300,000,000, and unused P3 credits expire at the end of the annual term. Microsoft's pricing page also lists prepaid Copilot Credit Commit Units with up to 20% savings for paying upfront. A discount only pays if you burn the credits.
- **HubSpot.** Set packs to your peak month from the year, since the price per credit is the same either way and the limit is what moves.

Then take the terms to the vendor: rollover, overage rate and notice before burn rates change. The [AI credit negotiation guide](/research/can-you-negotiate-ai-credits/) covers each one. For renewal dates, the **lowob** CORTEX [renewals planner](/cortex/renewals/) makes a calendar file so the review comes before the charge.

## What **lowob** would do

1. Build the five-column burndown table on day one, with the pool, the term end and the vendor's edge rule at the top.
2. Log actual use monthly from the vendor's usage page and re-measure growth from the last three months.
3. On Microsoft, attach a pay-as-you-go plan to any customer-facing environment and add a pack only when overage passes 20,000 credits a month.
4. On HubSpot, buy packs to your peak month so the limit sits above it.
5. On Salesforce, buy the annual pool toward the low end of the forecast, since overage carries no penalty and expired credits are gone.
6. Bring the twelve-month table to renewal and negotiate from it.

## Common questions

### What is credit burndown?
The running record of credits used from a prepaid pool against time elapsed in the term. It shows whether you'll run out early or leave credits to expire.

### How do you forecast AI credit usage?
Log monthly use, measure month-over-month growth, apply it to the remaining months and add the result to cumulative use. Compare the total with the pool. A straight line from early months undercounts a growing workload.

### How far off is a straight-line credit forecast?
It depends on growth. In the illustrative Salesforce example above, at 8% monthly growth the month-3 straight line projects 779,136 credits against a true year of 1,138,628, about 360,000 short.

### Are there quarterly AI credit packs?
None of the vendor pages read for this guide sells a quarterly pool. Salesforce Flex Credits run for the contract term, with a term-end true-up on Pre-Commit; Microsoft packs and HubSpot credits are monthly.

### When is another Copilot Studio credit pack worth buying?
At list prices, when monthly pay-as-you-go overage would pass 20,000 credits. A $200 pack equals 20,000 credits at $0.01.

### What happens when Copilot Studio credits run out?
Microsoft blocks agents at 125% of prepaid capacity, including conversations in progress, unless the environment has a pay-as-you-go plan, which is billed for the overage instead.

### Does buying more HubSpot credit packs save money?
Not per credit. Packs and overage both cost $0.010. More packs raise the account limit, which is set 50% above total monthly credits, so features pause later.

### Is there an overage penalty on Salesforce Flex Credits?
Salesforce says "There is no overage penalty." Extra usage is billed at the contracted rate, monthly in arrears. Unused credits don't carry into later terms.

### Is it better to cap AI credit usage or allow overage?
Cap internal tools and experiments, where a pause is cheap. Allow overage, or buy headroom, for customer-facing agents, where a pause interrupts a customer.

### Do AI credits roll over?
Not at Salesforce or HubSpot. Microsoft's pages read on December 13 don't say for monthly packs; P3 credits expire at the end of the annual term. The [rollover guide](/research/do-ai-credits-roll-over/) covers other vendors.

## Next move

Pull last month's usage from each AI vendor and start the burndown table this week. The method and the vendor prices are in the [AI credits explained](/research/ai-credits-explained/) hub.

[Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batchd-bd-01) to set up usage tracking, alerts and caps across your AI tools. Not sure what you're paying for yet? Try the free [AI credit cost calculator](/research/ai-credit-cost-calculator/).

## Related research

- [AI Credits Explained: What One Costs, How They Burn, and How to Budget](/research/ai-credits-explained/)
- [AI Credit Overages Explained: What Happens When You Run Out](/research/what-are-ai-credit-overages/)
- [Do AI Credits Roll Over? Vendor Rollover Rules](/research/do-ai-credits-roll-over/)
- [Can AI Credits Be Negotiated? Credits, Overages, Seats](/research/can-you-negotiate-ai-credits/)
- [How to Write a Usage Cap Into an AI Contract](/research/ai-usage-cap-contract-clause/)
- [AI Meter Budget Planner: Usage, Caps, Spend](/research/ai-meter-budget-planner/)
- [Credit-Based Pricing: How to Design AI Credits That Sell](/research/credit-based-pricing/)
- [Seat to Usage Pricing: A Migration Plan With Examples](/research/seat-to-usage-pricing-migration/)
- [How to Cut AI Seats Before Renewal: Rules by Vendor](/research/reduce-ai-seats-before-renewal/)

## Sources

- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Microsoft: Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio)
- [Microsoft: Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide)
- [Microsoft Learn: Copilot Studio billing rates and management (updated Nov 24, 2026)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)
- [HubSpot: HubSpot Credits](https://www.hubspot.com/products/artificial-intelligence/credits)
- [HubSpot Knowledge Base: Understand HubSpot Credits and billing (updated Nov 12, 2026)](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)
- [GitHub: GitHub Copilot is moving to usage-based billing (Apr 27, 2026)](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)

## Changelog

- December 13, 2026: First published with Salesforce, Microsoft and HubSpot prices checked December 13, 2026, three worked examples and three charts.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
