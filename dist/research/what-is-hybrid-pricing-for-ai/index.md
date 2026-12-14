# What Is Hybrid Pricing for AI Products?

Source: https://lowob.com/research/what-is-hybrid-pricing-for-ai/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-13
Function: Revenue

> Summary: Hybrid pricing combines a platform or seat fee with usage or outcome charges. Models compared, examples from Intercom, Salesforce and HubSpot, margin math.

<section id="answer">

**Hybrid pricing combines a fixed fee, such as a platform fee or per-seat price, with a variable charge for usage or outcomes.** The fixed part gives the vendor predictable revenue and covers baseline cost. The variable part scales with the work the AI actually does. For AI agents, where every run has a real compute cost, it's fast becoming the default.

</section>

**IN SHORT:** Seats alone lose money on heavy users. Usage alone makes revenue lumpy and buyers nervous. Hybrid pricing takes a floor from one and a meter from the other. Choosing it is easy. The hard part is setting the fee, the included allowance and the overage rate so margin holds at both ends.

The [AI Pricing Index](https://lowob.com/research/ai-pricing-index/) compares the pricing models of 26 AI products going into 2027.

## Key facts

| | |
|---|---|
| What it is | Fixed fee (platform or seat) plus variable charge (usage or outcome) |
| Common shapes | Platform fee plus usage; seat plus included credits plus overage; seat plus per-outcome fee |
| Intercom | $19 (new-customer discount from $29) to $132 per seat a month on annual billing, plus $0.99 per Fin outcome; Fin Voice $1.99 |
| Salesforce Agentforce | $150 per user a month add-ons (Sales, Service, Field Service, Operations; Industries $175), or Flex Credits at $0.005 each (20 credits per action) |
| Salesforce bundle | Agentforce 1 Editions (Max Edition) from $550 per user a month, including 2.75M Flex Credits per org per year |
| HubSpot | Customer Platform includes 500, 5,000 or 10,000 credits a month (Starter, Professional, Enterprise); capacity packs $10 per 1,000 credits; unused credits expire monthly |
| Prices checked | November 28, 2026; Salesforce rechecked December 13, 2026 |

![Key numbers: $19 $19 (new-customer discount from $29) to $132 per seat a month on annual billing, plus $0.99 per Fin outcome; $150 $150 per user a month add-ons (Sales, Service, Field Service, Operations); $550 Max Edition from $550 per user a month, including 2.75M Flex Credits per org per year; 5,000 Customer Platform includes 500, 5,000 or 10,000 credits a month (Starter, Professional, Enterprise)](https://lowob.com/assets/research/visuals/what-is-hybrid-pricing-for-ai-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## How does hybrid pricing work?

The customer pays two things on one invoice: a fixed amount that doesn't change month to month, and a variable amount that tracks usage or results.

The fixed part usually buys access: the platform, a number of seats, integrations, admin and support, and often an included allowance of usage. The variable part kicks in for usage beyond the allowance, or for every outcome the AI delivers. For the two pure models it borrows from, see [what seat-based pricing for AI is](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) and [what outcome-based pricing for AI is](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/).

> **If you already know this:** the included allowance is the lever most teams get wrong. Too small and every customer hits overage in month one and feels nickel-and-dimed. Too large and you've rebuilt seat pricing with a heavy-user problem.

## How do hybrid models compare with the alternatives?

| Model | What the customer pays | Vendor revenue | Buyer predictability | Risk for the vendor | Good fit |
|---|---|---|---|---|---|
| **Seat only** | Fixed per user | Predictable | High | Heavy users erode margin | Copilots used by every employee at similar intensity |
| **Usage only** | Per credit, token or task | Lumpy | Low | Revenue swings, hard to forecast | Developer APIs |
| **Outcome only** | Per resolved ticket, booked meeting | Lumpy | Medium | Disputes over what counts | Clear, measurable jobs |
| **Platform fee plus usage** | Flat fee, then per unit | Floor plus upside | Medium | Fee set too low to cover baseline | Agents and workflow automation |
| **Seat plus included credits plus overage** | Per user, allowance, then per credit | Floor plus upside | Medium to high | Allowance mis-sized | Suites adding AI to existing seats |
| **Seat plus per-outcome fee** | Per user, then per result | Floor plus upside | Medium | Outcome definition | Support and service AI |

All three families are compared in depth in [seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/).

## What do real hybrid prices look like?

Three large vendors each run a different hybrid. Prices below are from their own pricing pages, checked November 28, 2026.

**Intercom: seat plus per-outcome.** Support teams pay per seat (Essential $19, a new-customer discount from $29; Advanced $85; Expert $132; all per month on annual billing). Advanced includes 20 free Lite seats and Expert 50. The Fin AI Agent is charged at $0.99 per outcome on every plan, at most once per conversation, and refunded if the conversation is reopened. Voice outcomes cost $1.99. The seat pays for humans; the outcome fee pays for the AI's work.

**Salesforce Agentforce: a menu of hybrids.** You can buy Agentforce per user, at $150 a month for the Sales, Service, Field Service and Operations add-ons or $175 for Industries. Or you can pay by consumption with Flex Credits at $500 per 100,000 ($0.005 each), where an action burns 20 credits, about $0.10. A $5 per user a month Agentforce User License requires Flex Credits. And Agentforce 1 Editions (Max Edition) start at $550 per user a month with 2.75M Flex Credits per org per year included. That last one is the classic hybrid: seat price with an included pool.

**HubSpot: subscription plus included credits plus packs.** HubSpot subscriptions include a monthly credit allowance that varies by product and tier: on the Customer Platform it's 500 credits on Starter, 5,000 on Professional and 10,000 on Enterprise. Agents burn credits per action: 50 per resolved customer agent conversation, 100 per lead for the prospecting agent, 1,000 per piece of content. Extra capacity costs $10 per 1,000 credits. Credits refresh monthly and unused ones expire. For how those burn rates turn into bills, see [AI credits explained](https://lowob.com/research/ai-credits-explained/).

## What does the margin math look like?

Hybrid pricing protects margin at both ends of your customer base. Here's an illustrative example with made-up numbers for a single AI agent product.

**Assumptions (illustrative):**

- Platform fee: $2,000 a month. Usage fee: $0.50 per task.
- Your cost to serve: $400 a month per customer (hosting, support) plus $0.15 per task in inference.
- Customer A runs 1,000 tasks a month. Customer B runs 20,000.

| Pricing | Customer A revenue / cost / margin | Customer B revenue / cost / margin |
|---|---|---|
| **Hybrid:** $2,000 + $0.50 per task | USD 2,500 / $550 / **78%** | $12,000 / $3,400 / **72%** |
| **Flat only:** USD 2,500 a month | USD 2,500 / $550 / **78%** | USD 2,500 / $3,400 / **minus 36%** |
| **Usage only:** $0.60 per task | $600 / $550 / **8%** | $12,000 / $3,400 / **72%** |

Flat pricing makes money on the light user and loses it on the heavy one. Usage pricing does the reverse: the light user barely covers the $400 baseline. The hybrid keeps both customers above 70%.

Two formulas to keep handy:

```
gross margin = (fee + units × price − baseline cost − units × unit cost) ÷ (fee + units × price)
fee floor    = baseline cost ÷ (1 − target margin)
```

With a $400 baseline and a 75% target margin, the platform fee should be at least $1,600. Below that, light users are a loss before they run a single task.

## How do you design a hybrid price?

1. **Find your baseline cost per customer** with zero usage: hosting, support, onboarding amortized over a year.
2. **Set the fixed fee** to cover baseline at your target margin (the fee floor), then price up for unmetered value such as integrations and admin.
3. **Pick one value metric** for the variable part: a task, a resolution, a credit. One. Two meters on one product confuse buyers.
4. **Size the allowance** so a typical customer uses 60 to 80% of it. Light users feel they got value; heavy users see overage as a sign of success.
5. **Set the overage rate** above your unit cost by at least your target margin, and publish it.
6. **Give buyers controls:** usage caps, alerts and a forecast. Intercom's refund on reopened conversations is a good example of a trust feature.
7. **Offer a commit option** for large customers who want a lower rate in exchange for a floor; see [what a minimum commit is](https://lowob.com/research/what-is-a-minimum-commit/).

## When is hybrid pricing the wrong choice?

Hybrid isn't always worth the complexity. Skip it when:

- **Usage is flat and predictable.** If every customer uses roughly the same amount, a subscription is simpler to sell and to bill.
- **You're in a pilot.** A buyer who can't forecast usage may stall on a variable line. A fixed pilot fee with a usage cap often closes faster; switch to hybrid at renewal.
- **Your unit cost is negligible.** If inference is a rounding error in your cost of goods, the meter adds friction without protecting margin.
- **You can't measure the variable unit reliably.** If you and the customer can't agree on a count, you'll spend the margin on disputes.
- **Procurement needs one number.** Some enterprise buyers need a fixed annual figure; offer a committed hybrid instead of an open meter.

## What **lowob** would do

1. Calculate your baseline cost per customer and the fee floor this week.
2. Pull last quarter's usage by customer and plot it; find your light, typical and heavy users.
3. Model flat, usage and hybrid pricing for those three customers, as in the table above.
4. Choose one variable unit you can count and the customer can verify.
5. Size the included allowance at the typical customer's usage.
6. Test the new price on new deals for one quarter before moving existing customers.

To see which pricing model holds its margin on your heaviest customers, run the [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/). [More free tools](https://lowob.com/tools/).

## Common questions

### What is hybrid pricing for AI?

A pricing model that combines a fixed fee, such as a platform fee or per-seat price, with a variable charge based on usage or outcomes. The fixed part covers access and baseline cost; the variable part scales with the work the AI does.

### What is platform fee plus usage pricing?

A common hybrid where the customer pays a flat recurring fee for access, often with some usage included, then pays per unit beyond that, such as per credit, per task or per resolved conversation.

### Why is hybrid pricing popular for AI agents?

Because AI has a real cost every time it runs. Pure seat pricing loses money on heavy users, and pure usage pricing makes revenue hard to forecast. A hybrid gives the vendor a floor and keeps price tied to cost.

### What are examples of hybrid AI pricing?

Intercom charges per seat plus $0.99 per Fin outcome. Salesforce sells Agentforce as per-user add-ons or as Flex Credits at $0.005 each. HubSpot includes monthly credits with its subscriptions and sells more at $10 per 1,000.

### Is hybrid pricing the same as usage-based pricing?

No. Usage-based pricing charges only for what's used. Hybrid adds a fixed component on top, so the customer pays something even in a quiet month.

### When shouldn't you use hybrid pricing?

When usage is flat and predictable, a simple subscription is easier to sell. When your buyer can't forecast usage at all, such as in an early pilot, a hybrid can feel like two bills; a fixed pilot fee may close faster.

### How do you set the platform fee?

Start from what it costs you to serve a customer who barely uses the product, add the value of anything that isn't metered (integrations, support, admin), and make sure the fee alone covers that baseline with margin.

### What's the difference between an included allowance and a minimum commit?

An included allowance comes with the fixed fee and usually expires each month if unused. A minimum commit is a promise to spend a set amount over a term, usually in exchange for a lower unit rate, and you pay it whether or not you use it.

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
- [AI Pricing Statistics for 2027 Planning: 42% of AI Companies Now Charge by Usage](https://lowob.com/research/ai-pricing-statistics-2026/) Statistics
- [How 20 AI Companies Price Their Agents Going Into 2027 (Teardown)](https://lowob.com/research/ai-agent-pricing-teardown-2026/) Teardown of 20 companies

## Next move

Run the three-customer margin table on your own numbers this week. If one column goes negative, you've found your pricing problem. Then compare the options in [seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Intercom: Pricing](https://www.intercom.com/pricing)
- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [HubSpot Credits](https://www.hubspot.com/products/artificial-intelligence/credits)
- [HubSpot pricing: Customer Platform](https://www.hubspot.com/pricing/suite)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- December 13, 2026: Salesforce add-ons corrected from $125 to $150 a month (Industries $175) and Agentforce 1 Editions (Max Edition) from 2.5M to 2.75M Flex Credits a year, per Salesforce's pricing page checked December 13, 2026. Key-numbers chart updated.
- Nov 29, 2026: First published.
