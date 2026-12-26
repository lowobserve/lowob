# Flat seat vs consumption pricing for AI tools: which is easier to budget?

Source: https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-12
Updated: 2026-12-23
Function: Revenue

> Summary: Flat per-seat AI pricing is easier to budget: cost moves only with headcount. Consumption tracks usage and swings with volume. Caps and commits narrow the gap.

**Flat per-seat pricing is easier to budget: the bill only changes when headcount changes. Consumption pricing tracks how much the AI actually does, so it is fairer but swings with volume. Caps, annual commits and hybrid plans are how you make consumption pricing predictable enough to forecast.**

**IN SHORT:** A seat is a fixed fee per person, while consumption (also called usage-based or metered pricing) charges per unit of work, such as a credit, a span or an outcome. Seats give finance one number, and consumption gives you a bill that rises in your busy season. Many AI vendors now sell both, sometimes for the same product, so the choice is often yours to make at signing.

## Key facts

| Fact | Detail |
| --- | --- |
| Intercom Copilot | $29 per teammate a month, "Unlimited usage" ([Intercom](https://www.intercom.com/pricing)) |
| Fin (formerly Intercom, now part of Salesforce) | $0.99 per outcome, at most once per conversation ([Intercom](https://www.intercom.com/pricing)) |
| Intercom spend controls | "Spending limits and alerts keep your costs predictable" ([Intercom](https://www.intercom.com/pricing)) |
| Salesforce unmetered add-on | $150 per user a month for Sales, Service, Field Service and Operations ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Salesforce Flex Credits | $500 per 100,000 credits; a standard action is 20 credits (about $0.10); unused credits don't roll into later terms ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Datadog Agent Observability Pro | $160 a month annual, $200 month to month, $240 on demand ([Datadog](https://www.datadoghq.com/pricing/?product=llm-observability)) |
| Datadog extra spans | Per 10,000 spans: $3.50 annual, $4.20 monthly, $5 on demand ([Datadog](https://www.datadoghq.com/pricing/?product=llm-observability)) |
| Microsoft Copilot Credits | $200 a month for a 25,000-credit pack (about $0.008 each) or $0.01 pay-as-you-go; unused pack credits don't roll over ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |

## What is the difference between seat and consumption pricing?

**Seat pricing** charges a flat fee for each named user, so the price is the same whether they use it a lot or a little. Intercom's Copilot is a clean example at $29 per teammate a month with unlimited usage ([Intercom](https://www.intercom.com/pricing)).

**Consumption pricing** charges for units of work. The unit differs by vendor: Intercom charges $0.99 per Fin outcome, Salesforce sells Flex Credits at half a cent each, and Datadog bills per 10,000 traced spans. The bill is volume times price. One ownership note: Intercom, now renamed Fin, has been part of Salesforce since September 10, 2026 ([Salesforce](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/)). Its pricing page still carries the Intercom name and its own price list, so it's treated as a separate product here.

Some vendors offer both for the same capability. Salesforce sells Agentforce as an unmetered per-user add-on at $150 a month, or as Flex Credits consumed per action ([Salesforce](https://www.salesforce.com/agentforce/pricing/)). When one vendor sells the same capability both ways, you're choosing how to budget as much as what to buy. For the full map of models, see [Seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/) and [What is seat-based pricing for AI?](https://lowob.com/research/what-is-seat-based-pricing-for-ai/).

## Why is consumption pricing harder to budget?

The bill picks up every swing in your volume, so if your volume doubles in November, the bill does too.

The word to know is **variance**: how far each month lands from the average. Seat spend has almost none. Consumption spend has exactly as much as your usage does, since the bill is usage times a fixed price.

![Pay-per-outcome spend peaks at $1,287 while seats hold at $580. Illustrative line chart of 12 months of spend: flat seats hold at $580 a month, pay-per-outcome spend runs from $446 in February to $1,287 in December, and an $800 cap flattens the November and December peak](https://lowob.com/assets/research/batch-a/seat-vs-consumption-pricing-budget-predictability-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example using Intercom list prices ($29 Copilot seat, $0.99 Fin outcome), Dec 12, 2026.*

The chart is illustrative and compares the shapes of the two bills. The two products aren't equivalent, since Copilot helps your agents and Fin answers customers. Assume 20 seats at $29, which is $580 every month and $6,960 a year. Then assume a support AI resolving 450 to 1,300 conversations a month with a holiday peak, at $0.99 each. Its bill runs from $446 in February to $1,287 in December, or $8,346 for the year, so the December bill is almost three times February's.

As a budget line, the usage bill averages about $695 a month, but any single month can land anywhere from 36% under that average to 85% over it, while the seat bill lands on $580 every time. If you budgeted on the average, you'd be short by about $590 in December.

The usage bill is fair, since it's high when the AI does more work, but it's also harder to fit into a budget line you set in January.

## How do caps, commits and hybrids make usage predictable?

Three tools narrow the gap.

**Caps.** A spend cap stops billing at a set amount, and in the chart an $800 monthly cap cuts the year to $7,520. The catch is that the AI doesn't do the work past the cap. At $0.99 an outcome, $800 covers 808 resolutions, so in a 1,300-resolution December almost 500 conversations go to a human queue instead, in your busiest month. Some vendors build the cap in. Microsoft blocks Copilot Studio agents at 125% of prepaid credits unless pay-as-you-go billing is set up ([Microsoft Learn](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management)), and HubSpot pauses credit-based features at the account credit limit ([HubSpot Knowledge Base](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)). Intercom says spending limits and alerts are available, but its pricing page doesn't detail how they work ([Intercom](https://www.intercom.com/pricing)). Ask what happens at the limit before you set one.

**Commits.** You agree to buy a set amount up front, usually at a lower rate, and pay overage past it. Datadog shows how much timing matters: the same 10,000 extra spans cost $3.50 on an annual commitment and $5 on demand, a 43% premium for flexibility ([Datadog](https://www.datadoghq.com/pricing/?product=llm-observability)). Microsoft's Copilot Credits show the same pattern: about $0.008 a credit in a prepaid pack against $0.01 pay-as-you-go, a 25% premium ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)). The risk runs the other way too. Commit too high and the unused part is lost. Salesforce states unused Flex Credits do not roll over into later terms ([Salesforce](https://www.salesforce.com/agentforce/pricing/)), and Microsoft says the same of pack credits. **lowob**'s rule of thumb is to commit to the usage you are sure of, about 70% of a measured month, and let the rest run at the pay-as-you-go rate. If your volume is seasonal, don't measure in a busy month. In the example above, 70% of December's bill is about $900 against a February bill of $446, so a monthly commit at that level would go half unused in February. Go by your quietest month instead.

**Hybrids.** A base fee plus metered usage. Many AI products now work this way: a platform or seat fee covers access and some included units, and usage covers the rest. Datadog Agent Observability Pro is $160 a month on an annual plan with 100,000 spans included, then $3.50 per 10,000 after. A team that traces 250,000 spans a month pays $160 plus 15 blocks at $3.50, which is $212.50. Budget the base as fixed and model only the overage as variable.

For the mechanics of overage bills, see [AI credit overages explained](https://lowob.com/research/what-are-ai-credit-overages/). For the unit prices behind these examples, see the [2027 AI credit cost benchmarks](https://lowob.com/research/ai-credit-cost-benchmarks-2027/).

## Which should you choose?

Whatever the vendor's default plan is, match the model to the shape of your usage.

**Which pricing model fits your budget?** Decision guide. Match the situation to the model that keeps spend predictable.

| If this is true | Lean toward | Why |
| --- | --- | --- |
| Headcount is stable, usage per person is heavy | Flat per seat | Cost moves only when you hire |
| Volume swings by season or campaign | Consumption with a cap | You pay for peaks, the cap limits surprises, but check what happens to customers once you hit it |
| You know your baseline from a real month | Commit plus overage | Commit below forecast, buy the rest |
| Few people, lots of automated work | Consumption | Seats would sit idle |
| Finance needs one number for the year | Seats or annual commit | Seats are a fixed line, and so is a commit while usage stays under it |
| New tool, no usage history yet | Pay as you go, then commit | Measure first, then lock a rate |

*Table:* ***lowob*** *RESEARCH. Source:* ***lowob*** *analysis.*

To test an unmetered seat, divide the seat price by the metered price to find the break-even usage. At Salesforce list prices, a $150 unmetered user equals 30,000 Flex Credits, which is 1,500 standard actions a month at 20 credits each. So a user who triggers fewer than about 1,500 standard actions a month costs less on credits, and one who triggers more costs less on the seat. A metered user also needs the $5 Agentforce User License, which brings the break-even down to about 1,450. That's roughly 70 actions every working day, which means the unmetered seat suits heavy daily users and credits suit everyone else. Run the same test on any vendor that sells both.

Seats hide a different risk called shelfware, meaning seats you pay for that nobody uses. A predictable bill isn't a good one if a third of the seats sit idle.

## What lowob would do

1. Pull 12 months of usage if you have it. One month won't show the swing between your lowest and highest month, and that swing is the number finance needs.
2. Where a vendor sells both models, compute the break-even usage per user and put each team on the cheaper side of it.
3. For new tools, run pay as you go for a month or two, then commit to about 70% of measured usage, or your quietest month if that's lower, and let the rest run as overage.
4. Set alerts at 50% and 80% of monthly budget, and decide in writing what a hard cap does to customers before you turn one on.
5. At renewal, ask for rollover of unused units and 90 days' notice of any change to unit prices or burn rates.

## Common questions

### Is per-seat pricing more predictable than usage pricing?

Yes. Seat cost changes only when you add or remove people, while usage cost changes with volume every month. That predictability can cost more if many seats go unused.

### What is AI flat-seat pricing?

A fixed monthly fee per named user that covers the AI feature however much that person uses it. Intercom Copilot at $29 per teammate and Salesforce's $150 unmetered Agentforce add-on are two published examples.

### What is consumption pricing for AI tools?

Paying per unit of work the AI does, such as a credit, an action, a traced span or a resolved conversation. The bill equals volume times unit price.

### How do you budget for usage-based AI pricing?

Forecast from at least one real month of usage, budget the base fee as fixed, model overage as a range from your lowest to highest month, and use alerts or caps to stop surprises.

### What is a hybrid pricing model?

A fixed fee (seat or platform) that includes some usage, plus metered charges past it. Datadog Agent Observability Pro, at $160 a month with 100,000 spans included, is one example.

### Is a spend cap a good idea?

For internal tools, usually yes. For customer-facing AI, only if it's clear what happens at the cap, because if the AI stops answering, the budget limit reaches your customers.

### Should I commit to an annual volume?

Yes, once you have usage history. Datadog's extra spans cost $3.50 per 10,000 on an annual commitment vs $5 on demand, and a Microsoft Copilot Credit costs about $0.008 in a pack vs $0.01 pay-as-you-go. But unused commits are often lost, so commit below your forecast.

## Next move

To model seats against usage for your own tools and contracts, [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n12). To map what you run today, use the free [stack builder](https://lowob.com/synapse/stack/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n12)

Building a tool that belongs here? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

## Sources

- [Intercom pricing](https://www.intercom.com/pricing)
- [Salesforce Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Datadog Agent Observability pricing](https://www.datadoghq.com/pricing/?product=llm-observability)
- [Microsoft: Copilot Studio licensing guidance](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)
- [Microsoft Learn: Copilot Studio billing rates and management](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management)
- [HubSpot Knowledge Base: Understand HubSpot Credits and billing](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)

*Last checked December 12, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Flat seat vs consumption pricing for AI tools: which is easier to budget?. **lowob**. Published December 12, 2026, updated December 23, 2026. [https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/](https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/)

BibTeX

```
@online{lowob2026seatvsconsumptionpricingbudgetpredictability,
  author  = {{lowob RESEARCH}},
  title   = {Flat seat vs consumption pricing for AI tools: which is easier to budget?},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how to set a commit when usage is seasonal, and corrected the note on annual commits, which can still run over.
- December 23, 2026: Added the $5 license to the Agentforce break-even, which brings it to about 1,450 actions a month.
- Dec 12, 2026: First published.
