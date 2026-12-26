# AI Credit Burndown: Forecast Before the Overage Bill

Source: https://lowob.com/research/ai-credit-burndown/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-13
Updated: 2026-12-23
Function: Revenue

> Summary: Track a prepaid AI credit pool month by month, add a growth rate, and decide when to buy another pack or cap usage. Worked Salesforce, Microsoft, HubSpot cases.

**A credit burndown tracks cumulative AI credits used against the pool you prepaid, one row per month, with a growth rate added to the forecast. Without the growth term, an early forecast undercounts a workload that's still ramping: in an illustrative 1.2 million credit Salesforce pool growing 8% a month, the straight-line projection made in month 3 is about 360,000 credits short of the true year. What you do when the forecast crosses the pool depends on the vendor's rule at the edge, so read that rule before you buy more.**

**IN SHORT:** Forecast the whole term, not only this month. Put a growth rate in the projection, check it monthly and know what each vendor does at the edge of the pool, because it differs: Salesforce bills extra credits at your contracted rate, Microsoft blocks agents at 125% of prepaid capacity unless a pay-as-you-go plan is attached, and HubSpot pauses features at an account limit, which it sets at up to 50% above your monthly credits once you've bought packs. If you want to start with what a credit is and how vendors price it, read [AI credits explained](https://lowob.com/research/ai-credits-explained/).

This page covers the forecasting step that comes after the budget. The [AI credits explained](https://lowob.com/research/ai-credits-explained/) hub has price per credit and burn rates, and the [AI credit overages guide](https://lowob.com/research/what-are-ai-credit-overages/) covers what each vendor does when you run out, with a straight-line formula for the current month. Here the question is the full term, whether that's an annual pool, a monthly pack or a monthly allowance, tracked from the first month to renewal.

## Key facts

| Fact | Detail (checked December 13, 2026) |
| --- | --- |
| Salesforce Flex Credits | $500 per 100,000 credits; an Agentforce action uses 20 credits, a voice action 30 ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Salesforce at the edge | "There is no overage penalty." Extra usage billed at the contracted rate, monthly in arrears; unused credits don't carry into later terms ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Microsoft Copilot Studio packs | $200 per pack per month for 25,000 Copilot Credits ([Microsoft](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio)); pay-as-you-go $0.01 per credit ([Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide)) |
| Microsoft at the edge | Agents blocked at 125% of prepaid capacity, including conversations in progress, unless a pay-as-you-go plan is attached; enforcement resets monthly ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)) |
| Microsoft annual pre-purchase (P3) | Nine tiers from 300,000 credits at 5% off to 300,000,000 at 20% off; unused P3 credits expire at the end of the annual term ([Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide)) |
| HubSpot credits | $10 per 1,000 credits ($0.010 each); customer agent 50 credits per resolution ([HubSpot](https://www.hubspot.com/products/artificial-intelligence/credits)) |
| HubSpot at the edge | Account limit set at up to 50% above total monthly credits once packs are bought; features pause at the limit; credits expire each usage period; alerts at 75%, 85% and 90% ([HubSpot Knowledge Base](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)) |
| GitHub Copilot | Admins set budgets at enterprise, cost center and user level, and choose to allow extra usage or cap spend when the pool runs out ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)) |

## What is credit burndown, and why does a straight-line forecast miss?

**Credit burndown** is the running record of how much of a prepaid credit pool you've used, set against how much of the term has passed. A **pool** is the block of credits you bought or were given for a period. Each month the burndown answers one question, which is whether at the current pace the pool will run out before the term ends or leave you with credits that expire.

The simplest forecast is a straight line. For a single month, the [overages guide](https://lowob.com/research/what-are-ai-credit-overages/) gives **lowob**'s straight-line formula, which is used so far, divided by days elapsed, times days in the month. Stretch the same idea across a term and it's cumulative use divided by months elapsed, times months in the term.

That works if your workload is flat. A new AI workload often grows through its first year as teams add use cases, connect more channels and route more tickets to the agent, and a straight line built from the early months bakes in those smaller numbers.

The burndown adds one term to that line, using a method that is **lowob**'s own:

**Next month's use = this month's use × (1 + monthly growth).**
**On track = cumulative use + projected use for the remaining months ≤ pool.**

The worked example below shows what you miss if you skip the growth term. With 8% monthly growth, the straight-line projection made in month 3 is 779,136 credits for the year, while the true year comes to 1,138,628. That's a gap of 359,492 credits, about 360,000, and a team reading the month-3 straight line would think it had bought far too much.

## What kind of pool are you burning: annual, monthly or rolling?

The shape of your pool decides what a burndown is for. You can spend an annual pool unevenly across the year, but a monthly pool resets, so a slow month wastes credits and a busy month hits the edge.

| Vendor | Pool period | Unused credits | What happens past the pool | Overage price |
| --- | --- | --- | --- | --- |
| Salesforce Flex Credits | Contract term | Don't carry into the next term | Billed at the contracted rate, monthly in arrears | Contracted rate (list $0.005) |
| Microsoft Copilot Studio packs | Monthly (enforcement resets monthly) | Unused pack credits don't roll over to the next month; P3 credits expire at the end of the annual term | Agents blocked at 125% of prepaid capacity unless pay-as-you-go is attached | $0.01 pay-as-you-go |
| HubSpot credits | Monthly | Expire at the end of each usage period | With no packs, features pause. With packs, extra use is billed up to a default limit of as much as monthly credits + 50%, then features pause, unless auto-upgrade is on | $0.010, the same as the pack price |

*Table:* ***lowob*** *RESEARCH. Sources: [Salesforce](https://www.salesforce.com/agentforce/pricing/), [Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management), [Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide), [HubSpot Knowledge Base](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing), checked December 13, 2026.*

A note on Microsoft packs. Microsoft's licensing guidance says unused pack credits "do not roll over to the next month."

A **rolling** pool, where unused credits carry forward for some period, is the friendliest shape for a burndown, because credits you don't use in a slow month aren't lost. Salesforce, Microsoft and HubSpot don't offer one, and the [rollover guide](https://lowob.com/research/do-ai-credits-roll-over/) lists the vendors that do.

People search for quarterly AI development credit packs, but no vendor page read for this guide sells a quarterly pool. Salesforce's Pre-Commit option has a true-up at the end of the term, and none at the end of each quarter. You can still review a burndown quarterly, though the pool itself runs for the contract term or the month.

![Microsoft charges 25% more per credit past the pool than in a pack. Bar chart of list price per credit inside and past the pool: Salesforce $0.005 both, Microsoft $0.008 in a pack and $0.010 past it, HubSpot $0.010 both](https://lowob.com/assets/research/batch-d/ai-credit-burndown-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Salesforce, Microsoft and HubSpot pricing pages (Dec 13, 2026)*

At list prices, Microsoft is the only one of the three that charges more past the edge. A pack works out to $0.008 a credit ($200 divided by 25,000) and pay-as-you-go is $0.01, which is 25% more. Salesforce and HubSpot charge the same per credit on both sides of the line.

## How do you build a month-by-month burndown table?

You only need five columns: the month, credits used that month, cumulative credits, credits left in the pool and the projection for the full term made in that month.

1. **Set the pool.** Total credits for the term and the date it ends.
2. **Log actual use monthly.** Take it from the vendor's usage page, because your own task counts can drift from what the vendor bills.
3. **Measure growth.** Divide this month's use by last month's. Use the average of the last three months once you have them.
4. **Project the rest of the term.** Apply the growth rate to each remaining month and add the result to cumulative use.
5. **Compare to the pool.** If the projection is over it, overage is coming, and if it's well under, credits will expire.

Keep the straight-line projection in the table too, and watching the two converge is how you find out whether your growth estimate is any good.

**lowob** has a rule of thumb for annual pools, which is to compare the share of the pool you've used with the share of the term that's gone. In the 8% example below, month 6 ends with 440,156 credits used, 37% of the pool, at 50% of the term. A straight line reads that as a comfortable underspend, but the growth projection says the pool will be 95% used by year end.

## What does a Salesforce Flex Credit pool look like over a year?

Take an illustrative Salesforce pre-purchase. **Pre-Purchase** is one of three ways Salesforce sells Flex Credits: you pay upfront for the term's usage. The other two are **Pre-Commit** (no upfront payment, billed monthly in arrears, with a true-up at term end if usage falls below the commitment) and **PayGo** (no commitment, billed monthly in arrears), per [Salesforce's pricing page](https://www.salesforce.com/agentforce/pricing/), checked December 13, 2026.

In this illustrative worked example, a team buys 1,200,000 Flex Credits for one year, which at $500 per 100,000 is 1,200,000 ÷ 100,000 × $500 = $6,000. Month 1 uses 3,000 agent actions at 20 credits each, which is 60,000 credits, and use then grows 8% a month.

| Month | Use at 8% growth | Cumulative | Left in pool | Straight-line projection made that month |
| --- | --- | --- | --- | --- |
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

![At 10% monthly growth, the 1.2M-credit pool runs out in month 12. Illustrative line chart of cumulative credits used against a 1.2 million credit pool at 0%, 8% and 10% monthly growth](https://lowob.com/assets/research/batch-d/ai-credit-burndown-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example at Salesforce Flex Credit list price (Dec 13, 2026)*

If you run the same pool at three growth rates, the year ends three different ways.

| Monthly growth | Credits used in year | Unused at term end | Value at $0.005 | Pool runs out |
| --- | --- | --- | --- | --- |
| 0% | 720,000 | 480,000 | $2,400 expired | No |
| 8% | 1,138,628 | 61,372 | about $307 expired | No |
| 10% | 1,283,057 | 83,057 over | about $415 overage at list rate | Month 12 |

The useful part is how lopsided the two misses are. At flat use, $2,400 of a $6,000 purchase expires, because unused Flex Credits don't carry into later terms, while at 10% growth the overage costs about $415, billed at the contracted rate with no penalty. So under list pricing, buying too much is the costlier mistake with Salesforce, by a wide margin. Negotiated Flex Credit prices go through Salesforce sales, so confirm your own contracted rate before you rely on that.

Two Salesforce rules affect which model you can choose. You can't use Flex Credits and the $2 per conversation meter in the same org, and conversation pricing, add-ons and Agentforce 1 Editions aren't available with PayGo or Pre-Commit. Salesforce's [pricing page](https://www.salesforce.com/agentforce/pricing/) says its pricing is subject to change. The full price list is in [Salesforce Agentforce pricing](https://lowob.com/research/salesforce-agentforce-pricing/).

## When should you buy another Microsoft Copilot Studio pack instead of paying as you go?

Add a pack when you expect to use more than 20,000 credits past your packs in a month. Below that, pay as you go.

The rule comes straight from the list prices, checked December 13, 2026. A pack is $200 for 25,000 credits ([Microsoft](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio)). Pay-as-you-go is $0.01 per credit, billed in arrears at the end of each billing month with no upfront commitment ([Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide)). $200 buys 20,000 pay-as-you-go credits, so a pack pays for itself once overage passes 20,000 credits, which is 80% of a pack.

**Worked example (illustrative).** An agent uses 216,000 credits a month.

| Option | Calculation | Monthly cost |
| --- | --- | --- |
| 8 packs + pay-as-you-go | 8 × $200 + 16,000 × $0.01 | $1,760 |
| 9 packs | 9 × $200 | $1,800 |
| All pay-as-you-go | 216,000 × $0.01 | $2,160 |

![Eight packs plus pay-as-you-go is cheapest for 216,000 credits a month. Bar chart: 8 packs plus pay-as-you-go $1,760, 9 packs $1,800, all pay-as-you-go $2,160](https://lowob.com/assets/research/batch-d/ai-credit-burndown-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Microsoft Copilot Studio pricing (Dec 13, 2026);* ***lowob*** *worked example*

The overage here is 16,000 credits, which is under the 20,000 line, so the ninth pack doesn't pay for itself. Here's the same rule at other volumes:

| Credits a month | Cheapest mix | Cost |
| --- | --- | --- |
| 180,000 | 7 packs + 5,000 pay-as-you-go | $1,450 |
| 200,000 | 8 packs | $1,600 |
| 240,000 | 9 packs + 15,000 pay-as-you-go | $1,950 |

There's one more option to price. At 216,000 credits a month this agent uses about 2.6 million a year, which is over the 300,000 minimum for the P3 annual plan. Microsoft's guide lists P3 discounts of 5% to 20% but doesn't say which rate they come off. If it's the $0.01 pay-as-you-go rate, even the top tier only gets you to $0.008 a credit, the same as a pack, so get that answer in writing before you prepay for a year.

The cheapest mix only holds if you have a pay-as-you-go plan attached. Without one, [Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) says agents in the environment are blocked once the tenant reaches 125% of prepaid capacity, including conversations in progress, and for 8 packs that's 250,000 credits. Capacity is pooled across the whole tenant, so every agent's usage counts toward that 125% point.

There are two things to check before you count credits at all. The first is licenses, because Microsoft lists no charge on these meters when someone signed in with a Microsoft 365 Copilot license uses the agent and it runs under their identity, within fair usage limits. Runs that start on their own and customers without that license are still charged. The second is the feature mix, since billing rates vary: 1 credit for a classic answer, 2 for a generative answer, 5 for an agent action, 10 for tenant graph grounding, 8 per page of content processing. That puts tenant graph grounding, at 10 credits, at five times the cost of a generative answer at 2. There's more detail in [Microsoft Copilot pricing](https://lowob.com/research/microsoft-copilot-pricing-2026/).

## What do HubSpot credit packs actually change?

With HubSpot, buying more packs doesn't get you a cheaper credit, but it does change when your features stop.

Packs and overage both cost $0.010 a credit. Packs are $10 per 1,000 ([HubSpot](https://www.hubspot.com/products/artificial-intelligence/credits)), and overage is billed monthly in arrears in increments of 10 credits ([HubSpot Knowledge Base](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)). One detail: on the KB page, the $0.010 rate appears only behind a link.

What the packs do decide is your **account credit limit**. With no packs, features pause as soon as the included credits run out. Once you've bought packs, HubSpot automatically sets the limit at up to 50% above total monthly credits, and a Super Admin or Billing Admin can change it. In HubSpot's own example, 3,000 included credits plus 5,000 bought is 8,000, so the limit is 12,000. What happens in between depends on a billing setting. Packs bought on or after September 16, 2026 default to pay as you go, so extra use is billed until you hit the limit and features then pause until the next reset date. Packs bought earlier default to auto-upgrade, which moves the account to a bigger pack for the rest of the commitment term. Credits reset monthly and unused ones expire.

**Worked example (illustrative).** A customer agent resolves 1,500 conversations a month at 50 credits each: 1,500 × 50 = 75,000 credits. Assume pay as you go is on and the limit sits at the full 50%, and the account has 5,000 included credits, which is what HubSpot's catalog lists for Professional on Data Hub or Customer Platform. Most other Professional plans include 3,000.

| Option | Credits a month | Cost | Limit (credits + 50%) | Resolutions before pause |
| --- | --- | --- | --- | --- |
| 70 packs | 75,000 | 70 × $10 = $700 | 112,500 | 2,250 |
| 60 packs + overage | 65,000 | $600 + 10,000 × $0.010 = $700 | 97,500 | 1,950 |

Both cost $700 in a month with 1,500 resolutions, and the 70-pack option gives you room for 300 more before the agent pauses. For a support agent, a pause mid-month is a service outage, so you want the limit well above your busiest month. That doesn't mean buying packs for your busiest month, though, because you pay for packs whether you use them or not. In a month with 1,000 resolutions the agent needs 50,000 credits, and 70 packs still cost $700 while 60 cost $600. The full rate sheet is in [HubSpot credits explained](https://lowob.com/research/hubspot-credits-explained/).

**A way to size it.** Since overage costs the same as a pack, buy the fewest packs that put the limit comfortably over your busiest month. If that month is 75,000 credits and you want 20% of room, you need a limit of 90,000, which takes 60,000 monthly credits, or 55 packs on top of the 5,000 included. The busy month still comes to $700 ($550 of packs plus 15,000 credits of overage), and the 50,000-credit month costs $550 instead of $700. This only works with pay as you go on, because auto-upgrade moves you to a bigger pack. It's also safer to start low, since packs can't be canceled or reduced until the contract term ends.

## When should you cap usage instead of buying more?

Cap usage where a pause is cheap and overspend isn't, and buy more, or allow overage, where a pause breaks something a customer sees.

Each vendor gives you a different lever. GitHub lets admins set budgets at the enterprise, cost center and user level, pool included credits across the organization, and choose either to allow extra usage at published rates or to cap spend when the pool runs out ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)). HubSpot's limit pauses features, and Microsoft's 125% rule blocks agents unless pay-as-you-go is attached. Salesforce's pricing page describes billing overage at the contracted rate.

Here's **lowob**'s view, by use case:

- **Internal tools and experiments.** Cap these. A paused coding assistant or internal search agent costs an afternoon, while uncapped experiments are where surprise bills come from. User-level budgets, like the ones GitHub offers, keep one heavy user from draining the pool.
- **Customer-facing agents.** Don't rely on a hard stop. On Microsoft, attach a pay-as-you-go plan so a busy month doesn't block a live conversation. On HubSpot, buy enough packs to put the limit above your peak.
- **Annual pools with no overage penalty.** Since overage is billed at the contracted rate, a cap mostly protects you from a runaway workflow, so watch the burndown instead.

A setting in an admin console can change, so if a cap matters, put it in the contract. The [usage cap clause](https://lowob.com/research/ai-usage-cap-contract-clause/) sets out what that clause needs.

## Which alerts should fire, and at what percentage?

Set up two kinds of alert, one on the percentage of the pool used and one on the forecast against the pool. Vendors send the first kind, and the second is the one that gives you time to act.

What the vendors publish, checked December 13, 2026:

- **HubSpot** emails billing contacts at 75%, 85% and 90% use, and when the limit is passed ([HubSpot Knowledge Base](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)).
- **Microsoft** emails the tenant admin and posts a notice in the Power Platform admin center when enforcement starts at 125% ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)). As the page describes it, the notice comes with the block.
- **GitHub**'s announcement describes budgets at three levels and gives no alert percentages ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)).

Monthly percentage alerts suit monthly pools. On an annual pool, 75% used might not arrive until month 9 or month 11, and by then the choice is made. So for any annual pool, **lowob** adds three alerts, two on the forecast and one on pace, checked monthly from the burndown table:

| Alert | Fires when | What to do |
| --- | --- | --- |
| Overrun forecast | Projected term use passes 100% of the pool | Price the overage; on Microsoft, attach pay-as-you-go |
| Waste forecast | Projected term use falls under 80% of the pool | Move work onto the pool, or plan a smaller commitment at renewal |
| Pool used vs term elapsed | Share of pool used runs 15 points or more ahead of share of term gone | Re-measure growth; check for a runaway workflow |

The 80% and 15-point thresholds are **lowob**'s starting points, and no vendor publishes them, so tighten them once you've seen how steady your workload is. The [AI meter budget planner](https://lowob.com/research/ai-meter-budget-planner/) handles the monthly side, and the [AI credit cost calculator](https://lowob.com/research/ai-credit-cost-calculator/) prices each task.

## What should you change at renewal once you have twelve months of burn?

After twelve months you have a measured growth rate and a measured peak month, and you can use both to size the next commitment and to pick the buying model.

- **Salesforce.** If the year left credits to expire, commit lower: overage is billed at the contracted rate with no penalty, and unused credits don't carry into the next term. Pre-Commit avoids the upfront payment, but a term-end true-up applies if usage falls below the commitment. Remember that conversation pricing, add-ons and Agentforce 1 Editions aren't available with PayGo or Pre-Commit.
- **Microsoft.** Compare your year's total against the P3 tiers in the [Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide). Discounts run from 5% at 300,000 credits to 20% at 300,000,000, and unused P3 credits expire at the end of the annual term. Microsoft's pricing page also lists prepaid Copilot Credit Commit Units with up to 20% savings for paying upfront. A discount only pays if you burn the credits.
- **HubSpot.** Set packs so the limit clears your peak month from the year, and no higher. The price per credit is the same either way, and pack credits you don't use expire every month.

Then take the terms to the vendor, meaning rollover, overage rate and notice before burn rates change, and the [AI credit negotiation guide](https://lowob.com/research/can-you-negotiate-ai-credits/) covers each one. For renewal dates, the **lowob** CORTEX [renewals planner](https://lowob.com/cortex/renewals/) makes a calendar file so your review comes before the charge.

## What lowob would do

1. Build the five-column burndown table on day one, with the pool, the term end and the vendor's edge rule at the top.
2. Log actual use monthly from the vendor's usage page and re-measure growth from the last three months.
3. On Microsoft, attach a pay-as-you-go plan to any customer-facing environment and add a pack only when overage passes 20,000 credits a month.
4. On HubSpot, keep pay as you go on and buy the fewest packs that put the limit above your peak month.
5. On Salesforce, buy the annual pool toward the low end of the forecast, since overage carries no penalty and expired credits are gone.
6. Bring the twelve-month table to renewal and negotiate from it.

## Common questions

### What is credit burndown?

It's the running record of credits used from a prepaid pool against time elapsed in the term, and it shows whether you'll run out early or leave credits to expire.

### How do you forecast AI credit usage?

Log your use each month, measure month-over-month growth, apply it to the remaining months and add the result to cumulative use, then compare the total with the pool. A straight line from the early months undercounts a growing workload.

### How far off is a straight-line credit forecast?

It depends on growth. In the illustrative Salesforce example above, at 8% monthly growth the month-3 straight line projects 779,136 credits against a true year of 1,138,628, about 360,000 short.

### Are there quarterly AI credit packs?

None of the vendor pages read for this guide sells a quarterly pool. Salesforce Flex Credits run for the contract term, with a term-end true-up on Pre-Commit; Microsoft packs and HubSpot credits are monthly.

### When is another Copilot Studio credit pack worth buying?

At list prices, when monthly pay-as-you-go overage would pass 20,000 credits. A $200 pack equals 20,000 credits at $0.01.

### What happens when Copilot Studio credits run out?

Microsoft blocks agents at 125% of prepaid capacity, including conversations in progress, unless the environment has a pay-as-you-go plan, which is billed for the overage instead.

### Does buying more HubSpot credit packs save money?

Not per credit, since packs and overage both cost $0.010. What more packs do is raise the account limit, which is set at up to 50% above total monthly credits, so features pause later.

### Is there an overage penalty on Salesforce Flex Credits?

Salesforce says "There is no overage penalty." Extra usage is billed at the contracted rate, monthly in arrears. Unused credits don't carry into later terms.

### Is it better to cap AI credit usage or allow overage?

Cap internal tools and experiments, where a pause is cheap. Allow overage, or buy headroom, for customer-facing agents, where a pause interrupts a customer.

### Do AI credits roll over?

Not at Salesforce or HubSpot. Microsoft pack credits don't roll over to the next month either; P3 credits expire at the end of the annual term. The [rollover guide](https://lowob.com/research/do-ai-credits-roll-over/) covers other vendors.

## Next move

This week, pull last month's usage from each AI vendor and start your burndown table. The method and the vendor prices are in the [AI credits explained](https://lowob.com/research/ai-credits-explained/) hub.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batchd-bd-01)

[Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batchd-bd-01) to set up usage tracking, alerts and caps across your AI tools. Not sure what you're paying for yet? Try the free [AI credit cost calculator](https://lowob.com/research/ai-credit-cost-calculator/).

## Sources

- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Microsoft: Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio)
- [Microsoft: Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide)
- [Microsoft Learn: Copilot Studio billing rates and management (updated Nov 24, 2026)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)
- [HubSpot: HubSpot Credits](https://www.hubspot.com/products/artificial-intelligence/credits)
- [HubSpot Knowledge Base: Understand HubSpot Credits and billing (updated Nov 24, 2026)](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)
- [GitHub: GitHub Copilot is moving to usage-based billing (Apr 27, 2026)](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)

*Last checked December 13, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). AI Credit Burndown: Forecast Before the Overage Bill. **lowob**. Published December 13, 2026, updated December 23, 2026. [https://lowob.com/research/ai-credit-burndown/](https://lowob.com/research/ai-credit-burndown/)

BibTeX

```
@online{lowob2026aicreditburndown,
  author  = {{lowob RESEARCH}},
  title   = {AI Credit Burndown: Forecast Before the Overage Bill},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/ai-credit-burndown/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected how to size HubSpot credit packs, with a worked example, noted that the default limit is up to 50%, and added the annual plan to the Microsoft comparison.
- December 23, 2026: Added HubSpot's September 16, 2026 change to its default billing setting, and the conditions on Microsoft's free use for Copilot license holders.
- December 13, 2026: First published with Salesforce, Microsoft and HubSpot prices checked December 13, 2026, three worked examples and three charts.
