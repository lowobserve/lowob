# Usage-Based Billing Platforms Compared: Metronome, Orb, Stripe Billing and More

Source: https://lowob.com/research/usage-based-billing-platforms/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Revenue
Research checked: 2026-11-28

> Summary: Metronome, Orb, Stripe Billing, Lago and Chargebee compared on credits, commits, real-time metering, revenue recognition and price, from vendor docs, November 2026.

<section id="answer">

**Usage-based billing software turns usage events, like tokens or API calls, into priced invoices, and the good ones keep a live balance of prepaid credits and enterprise commitments.** If you sell AI on credits, pick on one question first: does the balance drop in real time, or only when the invoice closes? Metronome, Orb and Lago do real time; basic Stripe Billing does not.

</section>

**IN SHORT:** If you sell AI on credits or usage, billing is part of the product, because the balance a customer sees is the thing they're buying. Stripe Billing is fine for simple postpaid usage, Metronome (now Stripe's own) and Orb are built for credits and enterprise commits, Lago is the open-source route, and Chargebee suits subscription-first companies adding usage. This comparison is based on vendor documentation and public pricing as of November 2026, not hands-on testing.

## Key facts

| | |
| --- | --- |
| Stripe Billing list price | 0.7% of Billing volume, pay as you go (Nov 2026) |
| Stripe Meters allowance | Up to 100M events a month included in Billing pricing |
| Metronome ownership | Acquired by Stripe, completed January 14, 2026 |
| Metronome Starter | 0.8% of billing volume plus $0.04 per 1,000 events |
| Orb Business | $6 per credit; commits and revenue reports on Enterprise only |
| Lago | Free AGPLv3 self-hosted; cloud Launch at 0.7% after $100,000 free once |
| Chargebee Billing | $0 + 0.80% or $99 + 0.65% of monthly invoicing volume |
| AI credits adoption | 29% of 230+ B2B and AI companies use AI credits; 33% more plan to (survey, Apr to May 2026) |

## Why does billing matter more when you sell AI?

Because with AI, the price changes with every request, and the customer is watching the meter. A seat price is set once a year; a credit balance moves every time an agent runs. If the balance is wrong or late, customers stop trusting the product and finance can't close the month.

The shift is real. In a 2026 survey of more than 230 B2B software and AI companies run by the newsletter Growth Unhinged (which Metronome sponsors), hybrid pricing was the most common model at 37%, up from 25% a year earlier. 29% already use AI credits and another 33% plan to introduce them within 6 to 12 months. Three in four changed pricing in the past year, so your billing system has to absorb price changes without an engineering sprint.

Still deciding the model? Start with [what usage-based pricing for AI is](https://lowob.com/research/what-is-usage-based-pricing-for-ai/) and [how to price an AI product](https://lowob.com/research/how-to-price-an-ai-product/). This page is about the system that bills it.

## How does usage-based billing actually work?

![Six steps of usage-based billing, from usage event to meter, rate, credit balance, invoice and revenue recognition, contrasting invoice-time credits with real-time drawdown.](https://lowob.com/research/usage-based-billing-platforms/lowob-billing-pipeline.svg)

Every platform does the same six jobs:

1. **Usage event.** Your app records each billable action: 1,200 tokens, one agent run.
2. **Meter.** The platform totals events per customer: sum, count or maximum.
3. **Rate.** It applies a price, which may vary by dimension (model, region, tier).
4. **Balance.** It draws down prepaid credits or commitments and tracks overage.
5. **Invoice and payment.** It bills the remainder and collects.
6. **Revenue recognition.** It tells accounting what's earned. Prepaid credits are a liability until used.

Step 4 is where platforms split. Stripe's own comparison page says that in its basic usage billing, credits are only reconciled at invoice time and customers can exceed their balance during the cycle. Metronome's docs say balances update in real time as customers use the product. If you promise "buy 10,000 credits and we'll stop at zero," you need the second kind.

If you already know this: the fine print on credits is in the priority rules. Metronome burns prepaid commits and credits before postpaid commits, and lower priority numbers first. Stripe applies grants by priority, then earliest expiry, then promotional before paid. Decide your own rules before you configure either.

## How do the platforms compare?

<div id="compare">

| | Stripe Billing (basic usage) | Metronome | Orb | Lago | Chargebee Billing |
| --- | --- | --- | --- | --- | --- |
| **Credits and prepaid** | Credit grants; reconciled at invoice time | Credits (free grants) and prepaid commits; real-time drawdown | Credits and allocations on Business | Prepaid wallets; balance typically updates within a second | Credits and prepaid listed; behavior not detailed publicly |
| **Commits and contracts** | Not supported | Prepaid and postpaid commits, true-ups, ramps, rollover | Commitments on Enterprise only | Custom minimum commitments on Enterprise | Contract terms on Enterprise |
| **Real-time metering** | Asynchronous; usage may lag on upcoming invoices | Yes, with low-latency alerts | Yes, real-time ingestion and alerting | Yes, metered on arrival | Near real-time aggregation |
| **Event limits** | 1,000 calls/sec; 10,000 events/sec via streams; 100M events/month included | Priced per event: $0.04 per 1,000 | Not published | 5M events free once, then $20 per million (Launch) | 100M events/month on Flow |
| **Revenue recognition** | Stripe Revenue Recognition, from $25/month + 0.25% | Through Stripe; NetSuite and Salesforce on Custom | Revenue reports on Enterprise | Accrual-basis revenue from billing data | RevRec add-on; usage and contract recognition on Enterprise |
| **List price** | 0.7% of volume, or monthly plans from $620 | Starter 0.8% + events; Custom by quote | $6 per credit; Enterprise custom | Free self-hosted; Launch 0.7%; Scale from $12,000/yr | $0 + 0.80% or $99 + 0.65%; Enterprise custom |
| **Self-host** | No | No | No | Yes (AGPLv3) | No |
| **lowob score** | 2/5 | 4/5 | 3/5 | 4/5 | 2/5 |

</div>

**How we score (5 points):** one point each for (1) real-time prepaid credit drawdown, (2) enterprise commitments with true-ups, (3) revenue recognition and ERP sync available, (4) a published price you can model before a sales call, and (5) an exit path, meaning self-hosting or open source. Stripe Billing gets price and revenue recognition only. Metronome misses the exit point. Orb misses price (event ingestion isn't priced publicly) and exit. Lago misses revenue recognition because we couldn't confirm ASC 606 schedules or general-ledger posting from its pages. Chargebee gets price and revenue recognition; we couldn't confirm real-time credit drawdown or commits from its public pages. The score is about fit for selling AI on credits, not overall product quality.

## What does each platform do best?

**Stripe Billing** is the default if you already take payments on Stripe and bill postpaid usage. Meters are included up to 100M events a month. The limits are the ones Stripe itself lists: no real-time credit burndown, no commits or ramps, no dimensional pricing. Stripe now calls Metronome its primary usage billing platform and the recommended starting point for new integrations, though existing basic integrations stay fully supported.

**Metronome** is the enterprise contract engine. Commits can be prepaid or postpaid, with a true-up invoice if spend falls short, and recurring grants can expire or roll over for a set number of periods. Stripe completed the acquisition on January 14, 2026, and Patrick Collison said its metering already powers OpenAI, Anthropic and NVIDIA. The catch: Stripe's compatibility table lists gaps with Metronome, including no Connect, Adaptive Pricing or Workflows support, and Checkout only through custom work. A Checkout flow for buying Metronome credits exists but is in private preview.

**Orb** is the strongest independent option for product-led AI companies. Its January 2026 release names Replit, Glean, Vercel and Supabase as customers. The Business tier is self-serve and includes credits, simulations and threshold billing, but commitments, NetSuite and Salesforce sync, and revenue reports are Enterprise only. If you sign enterprise deals, price Enterprise from day one.

**Lago** suits teams that want to own the billing code or keep data in their own environment. The self-hosted edition is free under AGPLv3; cloud runs in the US or EU. Wallets support balance alerts and automatic top-ups.

**Chargebee** fits companies whose revenue is mostly subscriptions, adding usage or AI on top. Flow includes 100M usage events a month, and the page lists token, credit and agent-based pricing. Its pricing slider puts the breakeven between the two rates at about $66,000 a month.

## What will it cost? A worked example (illustrative)

Take an AI company billing $200,000 a month across 50 million usage events. These are list prices from public pages in November 2026, before payment processing, tax and negotiation. Illustrative only.

| Platform | Volume fee | Event fee | Monthly total (list) |
| --- | --- | --- | --- |
| Stripe Billing, pay as you go | 0.7% = $1,400 | Included (under 100M) | $1,400 |
| Metronome Starter | 0.8% = $1,600 | 50M × $0.04/1k = $2,000 | $3,600 |
| Orb Business | about 0.60% = $1,200 | Not published | $1,200 + events |
| Lago Launch (after free allowances) | 0.7% = $1,400 | 50 × $20 = $1,000 | $2,400 |
| Chargebee Flow, $99 rate | 0.65% = $1,300 + $99 | Included (under 100M) | $1,399 |

Two lessons. Event pricing moves the total more than the headline percentage, so pre-aggregate (one event per request, not per token) before you compare. And the cheapest line isn't the cheapest system if it can't stop a customer at zero credits.

## How long does implementation take?

Expect weeks for a clean start and months for a migration. Orb's case study says Vercel was running in about three weeks. Lago's migration guide gives 8 to 12 weeks for companies under 500 customers, 3 to 6 months for mid-market and 6 to 12 months for complex enterprises, and its six-step plan includes a 4 to 8 week parallel run. Both are vendor numbers, so treat them as best cases.

Most of the work isn't the API. It's defining a billable event, mapping every live contract, and reconciling old and new invoices line by line; Lago names proration, tax timing, time zones and rounding as the usual mismatches.

## What goes wrong? Pitfalls to check

- **Credits that only settle at invoice time.** Customers overspend, then dispute the bill. Confirm real-time drawdown if you sell prepaid credits.
- **Event volume pricing.** Metering every token multiplies event fees. Aggregate per request or per minute.
- **Rate limits.** Stripe's standard meter endpoint takes 1,000 calls a second per account, and one concurrent call per customer per meter; high volume needs meter event streams.
- **Late events.** Stripe accepts events up to 35 days old, but usage arriving after an invoice finalizes may not be billed. Set a grace period.
- **Dimension limits.** Stripe caps unique dimension combinations at 10,000 per meter per hour and 100 per customer. Price by model and region and you can hit this.
- **Credit rules you didn't choose.** Default burn order may spend paid credits before promotional ones. Set priority explicitly.
- **Stored value.** Stripe prohibits using billing credits as gift cards, stored value or for third-party purchases. Check this before you design a credits wallet.

## How we'd test it

We haven't run these platforms ourselves for this review. Here's the test we'd run before signing:

1. Send a week of real production events (anonymized) into each sandbox.
2. Configure your actual price book, including one enterprise contract with a commit and a ramp.
3. Grant 1,000 prepaid credits and burn them past zero. Time how fast the balance and alert update.
4. Change a price mid-cycle and check the invoice.
5. Void an invoice and issue a credit note; check what happens to credits.
6. Export the month to your accounting system and reconcile.

## What we'd do

1. Write down your billable event in one sentence, and the three dimensions you price on. This week.
2. Decide whether credits are prepaid (balance must stop at zero) or postpaid (reconcile at month end). That single answer narrows the list.
3. List your next 12 months of deal types: self-serve, enterprise commit, marketplace. Check which tier of each vendor covers all three.
4. Run the worked example above with your real volume and event count.
5. Ask each vendor for a sandbox and run steps 3 to 5 from "How we'd test it."
6. Plan a parallel run of at least one full billing cycle before cutover.

## Common questions

**What is usage-based billing software?**
Software that takes raw usage events, such as API calls or tokens, totals them, prices them and turns them into invoices. The better platforms also track prepaid credit balances in real time and handle enterprise contracts with commitments.

**Metronome vs Orb: what's the difference?**
Both meter usage in real time and handle credits and commits. Metronome is now owned by Stripe and is Stripe's recommended route for usage billing; Orb is independent and publishes a self-serve Business tier, but keeps commitments and revenue reports for Enterprise.

**Can Stripe Billing handle prepaid AI credits?**
Partly. Stripe's basic usage billing supports credit grants, but its own docs say credits are only reconciled at invoice time, so customers can overspend during the cycle. For real-time drawdown Stripe points you to Metronome.

**How much does usage-based billing software cost?**
Most charge a percentage of billed volume. List prices in November 2026: Stripe Billing 0.7%, Metronome Starter 0.8% plus $0.04 per 1,000 events, Lago Launch 0.7% after a one-time free allowance, and Chargebee from 0.65% plus $99 a month.

**How long does it take to implement a billing platform?**
Vendor figures range from about three weeks (Orb's Vercel case study) to 8 to 12 weeks for a company with under 500 customers and 6 to 12 months for a complex enterprise (Lago's migration guide). Budget for a parallel run.

**Do I need revenue recognition in my billing tool?**
You need it somewhere once usage and prepaid credits make up real revenue, because prepaid credits are a liability until they're used. It can live in the billing tool, an add-on like Stripe Revenue Recognition, or your ERP.

**Is there an open-source usage-based billing platform?**
Yes. Lago publishes an AGPLv3 open-source edition you can self-host for free, alongside paid cloud plans.

**When should I switch from Stripe Billing to a dedicated platform?**
When you sell prepaid credits that must stop or alert at zero, sign enterprise deals with commitments or ramps, or price on several dimensions such as model and region. Stripe's own docs list those as the reasons to move to Metronome.

## Next move

Before you book a single demo, write the credit rules your customer will see: what a credit buys, when it expires, and what happens at zero. Our guide to [AI credits explained](https://lowob.com/research/ai-credits-explained/) shows how the big vendors set those rules, and [what AI credit overages are](https://lowob.com/research/what-are-ai-credit-overages/) covers the part customers argue about.

## Sources

- [Stripe: Billing pricing](https://stripe.com/billing/pricing)
- [Stripe Docs: Compare basic usage-based billing and Metronome](https://docs.stripe.com/billing/subscriptions/usage-based/compare-metronome)
- [Stripe Docs: Billing credits](https://docs.stripe.com/billing/subscriptions/usage-based/billing-credits)
- [Stripe Docs: Record usage for billing with the API](https://docs.stripe.com/billing/subscriptions/usage-based/recording-usage-api)
- [Stripe: Revenue Recognition pricing](https://stripe.com/revenue-recognition/pricing)
- [Stripe newsroom: Stripe completes Metronome acquisition (Jan 14, 2026)](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)
- [Stripe Docs: Sell prepaid usage credits with Checkout (private preview)](https://docs.stripe.com/payments/checkout/metronome-credit-purchases)
- [Stripe Docs: Migrate to Metronome](https://docs.stripe.com/billing/subscriptions/usage-based/migrate-to-metronome)
- [Metronome: Pricing](https://metronome.com/pricing)
- [Metronome Docs: Apply credits and commits](https://docs.metronome.com/pricing-packaging/apply-credits-commits/)
- [Orb: Pricing](https://www.withorb.com/pricing)
- [Orb: Vercel case study](https://www.withorb.com/case-studies/vercel)
- [Orb press release: new brand (Business Wire, Jan 2026)](https://www.businesswire.com/news/home/20260105778835/en/Orb-Unveils-New-Brand-Reflecting-the-Rise-of-Revenue-Design-in-the-AI-Economy)
- [Lago: Pricing](https://www.getlago.com/pricing)
- [Lago: Billing system migration guide](https://getlago.com/blog/billing-system-migration)
- [Chargebee: Pricing](https://www.chargebee.com/pricing/)
- [Growth Unhinged: The state of B2B monetization in 2026](https://growthunhinged.com/p/the-state-of-b2b-monetization-in-2026)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
