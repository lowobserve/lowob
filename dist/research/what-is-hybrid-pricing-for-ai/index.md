# What Is Hybrid Pricing for AI Products?

Source: https://lowob.com/research/what-is-hybrid-pricing-for-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-24
Function: Revenue

> Summary: Hybrid pricing combines a platform or seat fee with usage or outcome charges. Models compared, examples from Intercom, Salesforce and HubSpot, margin math.

**Hybrid pricing combines a fixed fee, such as a platform fee or per-seat price, with a variable charge for usage or outcomes.** The fixed part gives the vendor predictable revenue and covers baseline cost, while the variable part scales with the work the AI actually does. It's becoming common, with 37% of software companies using a hybrid in Kyle Poyar's 2026 survey, up from 25% a year earlier ([seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/) has the details). It suits AI agents in particular, because every run has a real compute cost.

**IN SHORT:** Seats alone lose money on heavy users, and usage alone makes revenue lumpy and buyers nervous, so hybrid pricing takes a floor from one and a meter from the other. Deciding to do it is the easy part. What takes work is setting the fee, the included allowance and the overage rate so that margin holds at both ends.

If you want to see how others do it, the [AI Pricing Index](https://lowob.com/research/ai-pricing-index/) compares the pricing models of 26 AI products going into 2027.

## Key facts

|  |  |
| --- | --- |
| What it is | Fixed fee (platform or seat) plus variable charge (usage or outcome) |
| Common shapes | Platform fee plus usage; seat plus included credits plus overage; seat plus per-outcome fee |
| Intercom | $19 (new-customer discount from $29) to $132 per seat a month on annual billing, plus $0.99 per Fin outcome; Fin Voice $1.99 |
| Salesforce Agentforce | $150 per user a month add-ons (Sales, Service, Field Service, Operations; Industries $175), or Flex Credits at $0.005 each (20 credits per action) |
| Salesforce bundle | Agentforce 1 Editions (Max Edition) from $550 per user a month, including 2.75M Flex Credits per org per year |
| HubSpot | Customer Platform includes 500, 5,000 or 10,000 credits a month (Starter, Professional, Enterprise); capacity packs $10 per 1,000 credits; unused credits expire monthly |
| Prices checked | November 28, 2026; Salesforce rechecked December 13, 2026 |

![Hybrid prices at three vendors. Intercom seats run from $19, a new-customer discount from $29, to $132 a month plus $0.99 per Fin outcome, Salesforce Agentforce add-ons are $150 per user a month and its Max Edition starts at $550 with 2.75M Flex Credits per org per year, and HubSpot includes 500, 5,000 or 10,000 credits a month.](https://lowob.com/assets/research/visuals/what-is-hybrid-pricing-for-ai-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## How does hybrid pricing work?

The customer pays two things on one invoice: a fixed amount that doesn't change month to month, and a variable amount that tracks usage or results.

The fixed part usually buys access, meaning the platform, a number of seats, integrations, admin and support, and often an included allowance of usage. The variable part kicks in for usage beyond the allowance, or for every outcome the AI delivers. Hybrid borrows from two pure models, which are covered in [what seat-based pricing for AI is](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) and [what outcome-based pricing for AI is](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/).

> **If you already know this:** the included allowance is the lever most teams get wrong. If it's too small, every customer hits overage in month one and feels nickel-and-dimed, and if it's too large you've rebuilt seat pricing, heavy-user problem and all.

## How do hybrid models compare with the alternatives?

| Model | What the customer pays | Vendor revenue | Buyer predictability | Risk for the vendor | Good fit |
| --- | --- | --- | --- | --- | --- |
| **Seat only** | Fixed per user | Predictable | High | Heavy users erode margin | Copilots used by every employee at similar intensity |
| **Usage only** | Per credit, token or task | Lumpy | Low | Revenue swings, hard to forecast | Developer APIs |
| **Outcome only** | Per resolved ticket, booked meeting | Lumpy | Medium | Disputes over what counts | Clear, measurable jobs |
| **Platform fee plus usage** | Flat fee, then per unit | Floor plus upside | Medium | Fee set too low to cover baseline | Agents and workflow automation |
| **Seat plus included credits plus overage** | Per user, allowance, then per credit | Floor plus upside | Medium to high | Allowance mis-sized | Suites adding AI to existing seats |
| **Seat plus per-outcome fee** | Per user, then per result | Floor plus upside | Medium | Outcome definition | Support and service AI |

All three families are compared in depth in [seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/).

## What do real hybrid prices look like?

Three large vendors each run a different hybrid, and the prices below come from their own pricing pages, checked November 28, 2026, with Salesforce rechecked December 13.

**Intercom (now called Fin, [owned by Salesforce since September 10, 2026](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/)): seat plus per-outcome.** Support teams pay per seat (Essential $19, a new-customer discount from $29; Advanced $85; Expert $132; all per month on annual billing), and Advanced includes 20 free Lite seats while Expert includes 50. The Fin AI Agent is charged at $0.99 per outcome on every plan, at most once per conversation, and the charge is taken back if the customer returns to the same conversation within 48 hours. Voice outcomes cost $1.99. So the seat pays for your people and the outcome fee pays for the AI's work.

**Salesforce Agentforce: a menu of hybrids.** You can buy Agentforce per user, at $150 a month for the Sales, Service, Field Service and Operations add-ons or $175 for Industries. You can also pay by consumption with Flex Credits at $500 per 100,000 ($0.005 each), where an action burns 20 credits, about $0.10. There's a $5 per user a month Agentforce User License too, and it requires Flex Credits. And Agentforce 1 Editions (Max Edition) start at $550 per user a month with 2.75M Flex Credits per org per year included, which is the classic hybrid of a seat price with an included pool.

**HubSpot: subscription plus included credits plus packs.** HubSpot subscriptions include a monthly credit allowance that varies by product and tier, and on the Customer Platform it's 500 credits on Starter, 5,000 on Professional and 10,000 on Enterprise. Agents burn credits per action, at 50 per resolved customer agent conversation, 100 per lead for the prospecting agent and 1,000 per piece of content. Extra capacity costs $10 per 1,000 credits. Credits refresh monthly and any you haven't used expire. [AI credits explained](https://lowob.com/research/ai-credits-explained/) shows how those burn rates turn into bills.

## What does the margin math look like?

Hybrid pricing protects margin at both ends of your customer base, and you can see it in an illustrative example for a single AI agent product, using made-up numbers.

**Assumptions (illustrative):**

- Platform fee: $2,000 a month. Usage fee: $0.50 per task.
- Your cost to serve: $400 a month per customer (hosting, support) plus $0.15 per task in inference.
- Customer A runs 1,000 tasks a month. Customer B runs 20,000.

| Pricing | Customer A revenue / cost / margin | Customer B revenue / cost / margin |
| --- | --- | --- |
| **Hybrid:** $2,000 + $0.50 per task | $2,500 / $550 / **78%** | $12,000 / $3,400 / **72%** |
| **Flat only:** $2,500 a month | $2,500 / $550 / **78%** | $2,500 / $3,400 / **minus 36%** |
| **Usage only:** $0.60 per task | $600 / $550 / **8%** | $12,000 / $3,400 / **72%** |

Flat pricing makes money on the light user and loses it on the heavy one. Usage pricing does the reverse, since the light user barely covers the $400 baseline. The hybrid is the one that keeps both customers above 70%.

Two formulas to keep handy:

```
gross margin = (fee + units × price − baseline cost − units × unit cost) ÷ (fee + units × price)
fee floor    = baseline cost ÷ (1 − target margin)
```

If your baseline is $400 and you want a 75% margin on it, the platform fee should be at least $1,600. That floor only covers the baseline. Usage in this example earns 70% ($0.50 charged against $0.15 of cost), so with a $1,600 fee Customer A comes out at about 74%. To hold 75% at any volume, you'd also raise the usage rate to $0.60. And if the fee drops below $400, a light user loses you money before they've run a single task.

That example has no included allowance, and adding one changes the fee. Say your typical customer runs 3,000 tasks a month and you include 4,000, so they use 75% of it. A customer who uses all 4,000 costs you $400 plus $600, or $1,000, and on the $2,000 fee your margin drops to 50%. To hold 75% with the allowance fully used, the fee would need to be $4,000. Put another way, every extra 1,000 tasks you include can cost you $150 a month and needs about $600 more in the fee, so work that out before you decide how generous to be.

## How do you design a hybrid price?

1. **Find your baseline cost per customer** with zero usage: hosting, support, onboarding amortized over a year.
2. **Set the fixed fee** to cover baseline at your target margin (the fee floor), then price up for the usage you include and for unmetered value such as integrations and admin.
3. **Pick one value metric** for the variable part, such as a task, a resolution or a credit. Stick to one, because two meters on one product confuse buyers.
4. **Size the allowance** so a typical customer uses 60 to 80% of it. That way light users feel they got value, and heavy users can see overage as a sign of success.
5. **Set the overage rate** above your unit cost by at least your target margin, and publish it.
6. **Give buyers controls:** usage caps, alerts and a forecast. Intercom's refund on reopened conversations is a good example of a trust feature.
7. **Offer a commit option** for large customers who want a lower rate in exchange for a floor; see [what a minimum commit is](https://lowob.com/research/what-is-a-minimum-commit/).

## When is hybrid pricing the wrong choice?

Hybrid isn't always worth the complexity, and you can skip it when:

- **Usage is flat and predictable.** If every customer uses roughly the same amount, a subscription is simpler to sell and to bill.
- **You're in a pilot.** A buyer who can't forecast usage may stall on a variable line, and a fixed pilot fee with a usage cap often closes faster. You can switch to hybrid at renewal.
- **Your unit cost is negligible.** If inference is a rounding error in your cost of goods, the meter adds friction and doesn't protect any margin.
- **You can't measure the variable unit reliably.** If you and the customer can't agree on a count, you'll spend the margin on disputes.
- **Procurement needs one number.** Some enterprise buyers need a fixed annual figure, so offer them a committed hybrid instead of an open meter.

## What lowob would do

1. Calculate your baseline cost per customer and the fee floor this week.
2. Pull last quarter's usage by customer and plot it; find your light, typical and heavy users.
3. Model flat, usage and hybrid pricing for those three customers, as in the table above.
4. Choose one variable unit you can count and the customer can verify.
5. Size the included allowance so a typical customer uses 60 to 80% of it.
6. Test the new price on new deals for one quarter before moving existing customers.

To see which pricing model holds its margin on your heaviest customers, run the [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/). [More free tools](https://lowob.com/tools/).

## Common questions

### What is hybrid pricing for AI?

Hybrid pricing for AI is a pricing model that combines a fixed fee, such as a platform fee or per-seat price, with a variable charge based on usage or outcomes. The fixed part covers access and baseline cost, and the variable part scales with the work the AI does.

### What is platform fee plus usage pricing?

It's a common hybrid where the customer pays a flat recurring fee for access, often with some usage included, and then pays per unit beyond that, such as per credit, per task or per resolved conversation.

### Why is hybrid pricing popular for AI agents?

It's popular because AI has a real cost every time it runs. Pure seat pricing loses money on heavy users and pure usage pricing makes revenue hard to forecast, but a hybrid gives the vendor a floor and keeps price tied to cost.

### What are examples of hybrid AI pricing?

Intercom charges per seat plus $0.99 per Fin outcome. Salesforce sells Agentforce as per-user add-ons or as Flex Credits at $0.005 each. HubSpot includes monthly credits with its subscriptions and sells more at $10 per 1,000.

### Is hybrid pricing the same as usage-based pricing?

No. Usage-based pricing charges only for what's used, and hybrid adds a fixed component on top, so the customer pays something even in a quiet month.

### When shouldn't you use hybrid pricing?

Skip it when usage is flat and predictable, since a simple subscription is easier to sell. It can also feel like two bills to a buyer who can't forecast usage at all, such as in an early pilot, where a fixed pilot fee may close faster.

### How do you set the platform fee?

Start from what it costs you to serve a customer who barely uses the product, then add the cost of any usage you include and the value of anything that isn't metered (integrations, support, admin). Then make sure the fee alone covers those costs with margin.

### What's the difference between an included allowance and a minimum commit?

An included allowance comes with the fixed fee and usually expires each month if you don't use it. A minimum commit is a promise to spend a set amount over a term, usually in exchange for a lower unit rate, and you pay it whether or not you use it.

In this series · AI pricing

- [Seat vs Usage Pricing (and Outcomes): How to Choose for an AI Product](https://lowob.com/research/seats-usage-or-outcomes/) Choosing a model: hub
- [How to Price an AI Product](https://lowob.com/research/how-to-price-an-ai-product/) How-to
- [Usage-Based Pricing for AI](https://lowob.com/research/what-is-usage-based-pricing-for-ai/) Usage-based
- [Seat-Based Pricing for AI](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) Seat-based
- [What Is Outcome-Based Pricing for AI?](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/) Outcome-based
- [What Is a Value Metric in Pricing? Examples, Tests and AI Metrics](https://lowob.com/research/what-is-a-value-metric/) Value metric
- [Per-Resolution vs Per-Outcome Pricing: What Changed and What to Check](https://lowob.com/research/per-resolution-vs-per-outcome-pricing/) Per-resolution vs per-outcome
- [AI Credits Explained: What One Costs, How They Burn, and How to Budget](https://lowob.com/research/ai-credits-explained/) Credits
- [AI Credit Cost Calculator: Credits Used, Monthly Cost and Overage Risk](https://lowob.com/research/ai-credit-cost-calculator/) Calculator
- [What Are AI Credit Overages? What Happens When Credits Run Out](https://lowob.com/research/what-are-ai-credit-overages/) Overages
- [AI Pricing Statistics for 2027 Planning: 42% of AI Builders Now Charge by Usage](https://lowob.com/research/ai-pricing-statistics-2026/) Statistics
- [How 20 AI Companies Price Their Agents Going Into 2027 (Teardown)](https://lowob.com/research/ai-agent-pricing-teardown-2026/) Teardown of 20 companies

## Next move

Run the three-customer margin table on your own numbers this week, and if one column goes negative you've found your pricing problem. Then compare the options in [seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Intercom: Pricing](https://www.intercom.com/pricing)
- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [HubSpot Credits](https://www.hubspot.com/products/artificial-intelligence/credits)
- [HubSpot pricing: Customer Platform](https://www.hubspot.com/pricing/suite)
- [Salesforce: completes acquisition of Fin (September 10, 2026)](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Hybrid Pricing for AI Products?. **lowob**. Published November 29, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-hybrid-pricing-for-ai/](https://lowob.com/research/what-is-hybrid-pricing-for-ai/)

BibTeX

```
@online{lowob2026whatishybridpricingforai,
  author  = {{lowob RESEARCH}},
  title   = {What Is Hybrid Pricing for AI Products?},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/what-is-hybrid-pricing-for-ai/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added what an included allowance does to the platform fee, with the math.
- December 23, 2026: Corrected the platform fee example, since the $1,600 floor covers only the baseline cost, and added sources for the survey figure and for Salesforce owning Fin.
- December 13, 2026: Salesforce add-ons corrected from $125 to $150 a month (Industries $175) and Agentforce 1 Editions (Max Edition) from 2.5M to 2.75M Flex Credits a year, per Salesforce's pricing page checked December 13, 2026. Key-numbers chart updated.
- Nov 29, 2026: First published.
