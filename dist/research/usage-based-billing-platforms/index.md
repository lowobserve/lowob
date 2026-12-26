# Usage-Based Billing Platforms Compared for AI Products

Source: https://lowob.com/research/usage-based-billing-platforms/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-14
Function: Revenue

> Summary: Stripe Billing, Metronome, Orb, m3ter, Lago and Chargebee compared on prepaid credits, real-time metering, price changes, list cost and who owns each one now.

**A usage-based billing platform turns usage events, such as tokens or API calls, into priced invoices. The ones built for AI also keep a running balance of prepaid credits. All three specialist platforms changed hands in 2026 and are still sold under their own names: Stripe bought Metronome, Adyen bought Orb and Salesforce bought m3ter. For a company billing $200,000 a month on 50 million usage events, the plans that publish every rate list at about $15,480 (Stripe Billing on an annual contract) to $43,200 a year (Metronome Starter). Orb doesn't publish its event charge and m3ter publishes no prices at all.**

**IN SHORT:** Shortlist on three questions before price. Does the credit balance drop as usage arrives, or only when the invoice closes? Can you see usage in real time? Can you change a price mid-cycle without a rebuild? Vendor documentation, as of December 13, 2026, answers those for Stripe Billing, Metronome, Orb and Lago. m3ter and Chargebee are only partly covered, with gaps marked "Not covered", so no platform gets a score. Nothing here was tested hands-on.

For list prices across 26 AI products, see the [AI Pricing Index](https://lowob.com/research/ai-pricing-index/), updated quarterly with a free CSV.

## Key facts

| Fact                      | Detail                                                                                                                                                                                                                           |
|---------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Metronome ownership       | Stripe completed the acquisition on January 14, 2026; still sold as Metronome ([Stripe newsroom](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition))                                                       |
| Orb ownership             | Adyen closed the acquisition on July 1, 2026; Orb keeps its own site and pricing page ([Adyen](https://www.adyen.com/press-and-media/adyen-closes-talonone-and-orb-acquisitions-announces-leadership-updates))                   |
| m3ter ownership           | Salesforce announced the deal on June 8, 2026; an editor's note on the release says it completed on July 1, 2026 ([Salesforce](https://www.salesforce.com/news/stories/salesforce-signs-definitive-agreement-to-acquire-m3ter/)) |
| Stripe Billing list price | 0.7% of Billing volume, pay as you go. On an annual contract paid monthly, $620 a month covers up to $100,000 of Billing volume, then 0.67% ([Stripe](https://stripe.com/billing/pricing))                                     |
| Metronome Starter         | 0.8% of billing volume plus $0.04 per 1,000 ingest events ([Metronome](https://metronome.com/pricing))                                                                                                                          |
| Orb Business              | $6.00 per credit, about 0.60% of billing volume per Orb's FAQ, plus event ingestion at a rate the page doesn't print ([Orb](https://www.withorb.com/pricing))                                                                   |
| m3ter                     | No prices published; four fee components named without amounts ([m3ter](https://www.m3ter.com/pricing))                                                                                                                          |
| Lago                      | Free self-hosted under AGPLv3; cloud Launch plan 0.7% of billings plus $20 per million events after one-time free allowances ([Lago](https://www.getlago.com/pricing))                                                          |
| Chargebee Billing         | Two formulas on a slider, "$0 + 0.80%" and "$99 + 0.65%" of monthly invoicing volume ([Chargebee](https://www.chargebee.com/pricing/))                                                                                         |

All prices are US list prices in USD before tax, checked December 13, 2026.

## What changed since November 29

- **Orb's ownership was wrong on this page.** The first version called Orb independent. Adyen closed its acquisition of Orb on July 1, 2026. The correction runs through every section below.
- **m3ter is now in the comparison.** The first version left it out. Salesforce owns it, and its pricing is by quote.
- **The old five-point score is gone.** Part of it rewarded an "exit path" and treated Orb as independent, and m3ter was never scored. The page now reports what each vendor's documentation says and stops there.
- **Stripe's "100 million events included" line is removed.** Stripe's Billing pricing page, as read on December 13, mentions no meter event allowance.
- **Costs are now annual**, and Orb's figure is shown as partial because its event charge is unpublished.
- **A sentence on how prepaid credits are treated in the accounts is removed.** No accounting source was read for it.

## What does a usage-based billing platform do?

It does six jobs between your product and your bank account. Every platform on this page covers the first three. They differ on the fourth.

1.  **Usage event.** Your application records each billable action, such as 1,200 tokens or one agent run.
2.  **Meter.** The platform totals events per customer.
3.  **Rate.** It applies a price to the total. This step is called rating.
4.  **Balance.** It draws down any prepaid credits or commitment and tracks what's left. A falling balance is a burn-down. Usage past the balance is overage.
5.  **Invoice and payment.** It bills the remainder and collects.
6.  **Revenue reporting.** It hands finance the data to book what was earned.

The vendors describe themselves the same way. Stripe says Metronome handles metering, rating and billing while Stripe handles payment collection, tax calculation and revenue recognition ([Stripe Docs](https://docs.stripe.com/billing/subscriptions/usage-based/compare-metronome)). Salesforce describes m3ter's capabilities as high-volume mediation, metering and rating ([Salesforce](https://www.salesforce.com/news/stories/salesforce-signs-definitive-agreement-to-acquire-m3ter/)).

Step 4 is where an AI product gets into trouble. Stripe's documentation says that in its basic usage-based billing, credits are reconciled only at invoice time, and it puts the consequence in eight words: "Customers can exceed their balance during the cycle." If you sell a wallet of 10,000 credits and promise it stops at zero, a platform that settles the balance once a month can't keep that promise for you.

More sellers are heading into that problem. In a poll of 230 B2B software and AI companies fielded in April and May 2026, Kyle Poyar's [Growth Unhinged](https://growthunhinged.com/p/the-state-of-b2b-monetization-in-2026) found 29% use AI credits and 33% more plan to within 6 to 12 months. Hybrid pricing reached 37%, up from 25% twelve months earlier, and three in four software companies changed either pricing or packaging in the last year (the year to May 2026). One disclosure belongs next to those numbers: the newsletter is sponsored by Metronome, a vendor on this page, now owned by Stripe.

This page covers the system that sends the bill. Choosing the pricing model comes first, and that work is in [AI Pricing: How AI Products Are Priced and How to Price One](https://lowob.com/research/how-to-price-an-ai-product/), [usage-based pricing for AI](https://lowob.com/research/what-is-usage-based-pricing-for-ai/), [hybrid pricing](https://lowob.com/research/what-is-hybrid-pricing-for-ai/) and [Seat-Based Pricing: How It Works and Where AI Breaks It](https://lowob.com/research/what-is-seat-based-pricing-for-ai/).

## Which platforms are worth shortlisting in 2027?

Six, for different reasons: Stripe Billing, Metronome, Orb, m3ter, Lago and Chargebee. Before features, read the owner column. The three specialists that buyers name together were all bought within six months of each other, two by payment processors and one by a CRM vendor.

| Platform       | Owner, as read December 13, 2026                                 | Still sold under its own name?                               | Published pricing basis                                                                                    |
|----------------|------------------------------------------------------------------|--------------------------------------------------------------|------------------------------------------------------------------------------------------------------------|
| Stripe Billing | Stripe                                                           | Yes                                                          | 0.7% of Billing volume pay as you go; from $620 a month on an annual contract; custom plans through sales |
| Metronome      | Stripe, since January 14, 2026                                   | Yes. Its pricing page says "Metronome is now part of Stripe" | Starter 0.8% plus $0.04 per 1,000 ingest events; Custom by quote                                          |
| Orb            | Adyen, since July 1, 2026                                        | Yes, with its own site and pricing page                      | Business $6.00 per credit plus unpriced event ingestion; Enterprise by quote                              |
| m3ter          | Salesforce, completed July 1, 2026                               | Yes. Its site says "m3ter is now part of Salesforce"         | By quote only                                                                                              |
| Lago           | No ownership statement on its pricing page; no acquisition found | Yes                                                          | Free self-hosted; Launch 0.7% plus events; Scale from $12,000 a year; Enterprise by quote                 |
| Chargebee      | Not covered                                                      | Yes                                                          | "$0 + 0.80%" or "$99 + 0.65%" of monthly invoicing volume; Enterprise by quote                           |

**Metronome** sits inside Stripe. Stripe now calls it its primary usage-based billing platform and the recommended starting point for all new integrations, and says existing basic integrations stay fully supported and need not migrate ([Stripe Docs](https://docs.stripe.com/billing/subscriptions/usage-based/compare-metronome)). Stripe stated no purchase price.

**Orb** has two statements on record, and both can be true. Adyen's release gives the July 1 closing date, no price, and nothing on whether Orb stays a separate product. [Orb's own blog](https://www.withorb.com/blog/usage-billing-software-adyen-users) puts the price at $335 million and says Orb continues as a stand-alone product that supports customers' preferred payment processors. Orb's pricing page lists both Adyen and Stripe payment integrations on both plans. Adyen, in a [September 29, 2026 article](https://www.adyen.com/knowledge-hub/why-adyen-acquired-orb), says it will integrate Orb's billing into its own offering and that a unified Adyen and Orb experience is coming, with no further roadmap detail.

**m3ter** is headed into a larger product. Salesforce says m3ter's capabilities come to Agentforce Revenue Management. Neither Salesforce's release nor m3ter's site says whether the m3ter brand will be kept, and Salesforce disclosed no price.

**Lago** is the open-source option. No acquirer turned up in this research, and its pricing page carries only Lago's own name. Read that as "nothing found" and ask the vendor if ownership matters to you.

Two more names come up in searches. Maxio lists Grow at $599 a month for up to $100,000 in monthly billings, with larger volumes on a quoted Scale plan ([Maxio](https://www.maxio.com/pricing)). Zuora's [pricing page](https://www.zuora.com/pricing/) carries no list prices; Orb's blog reports that Silver Lake and GIC took Zuora private in February 2025, a claim not confirmed here against Zuora's own releases.

Who this shortlist is not for: a company with one flat subscription and no meter. You don't need any of these yet.

## How do they compare on credits, commits and metering?

On the three things AI pricing needs most, vendor documentation gives answers for four platforms, and two are only partly covered here. Orb documents all three as supported. Metronome and Lago each document two and part of the third. Stripe's own comparison table marks real-time credit burn-down and real-time usage visibility as not supported in basic Stripe Billing. m3ter documents prepayments and overage but not when the drawdown happens; Chargebee is only partly covered.

"Not covered" marks a point this page doesn't assess. It doesn't say a feature is missing.

| Platform                                   | Prepaid credits with real-time burn-down                                                                                                                                                                                        | Real-time metering                                                                               | Mid-cycle price changes                                                                                                                                                                                                                                                      |
|--------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Stripe Billing (basic usage-based billing) | Partial. Credit grants exist, but they apply to invoices only at finalization. Stripe's table marks real-time credit burndown as not supported                                                                                  | Stripe says no. Meter events are processed asynchronously, so recent events may not show at once | Not covered                                                                                                                                                                                                                                                                  |
| Metronome                                  | Supported, in real time, per Stripe's comparison table                                                                                                                                                                          | Supported                                                                                        | Partial. Rate changes can be scheduled for all customers from a start time on the rate card, and per-customer overrides exist. The page read doesn't cover mid-period or retroactive changes                                                                                 |
| Orb                                        | Supported. Credits are deducted as usage is ingested and recorded in an append-only ledger ([Orb Docs](https://docs.withorb.com/product-catalog/prepurchase))                                                                   | Supported, with real-time usage and spend alerts                                                 | Supported. A plan change can take effect immediately, on a future date or at end of term. Orb invoices usage accrued on the old plan and prorates unused in-advance fees by day ([Orb Docs](https://docs.withorb.com/product-catalog/subscription-plan-change))              |
| m3ter                                      | Partial. m3ter's docs describe Prepayments drawn down by usage and other charges, with optional rollover or a grace period; when the drawdown happens is not published (checked December 14, 2026)                              | Not covered                                                                                      | Not covered                                                                                                                                                                                                                                                                  |
| Lago                                       | Supported, with a condition. The balance that counts current usage typically refreshes in under a second, and Lago marks it a premium feature ([Lago Docs](https://getlago.com/docs/guide/wallet-and-prepaid-credits/overview)) | Supported, per the pricing FAQ                                                                   | Partial. Prices on a plan with active subscriptions can be edited, and some edits may trigger invoices for every subscription on the plan. The page doesn't say whether an edit reprices usage already recorded ([Lago Docs](https://getlago.com/docs/guide/plans/overview)) |
| Chargebee                                  | The pricing page mentions credits and prepaid models; detail not published there                                                                                                                                                | The pricing page lists "near real-time aggregation"                                              | Not covered                                                                                                                                                                                                                                                                  |

Two details in that table change designs. On Orb, hitting zero doesn't stop usage by default: excess usage is charged as overage on the end-of-month invoice unless your own application blocks it when Orb's depletion webhook fires. On Lago, the real-time balance needs a premium license, and which plan includes it was not confirmed.

Commits matter once you sign enterprise deals. A commit is an amount the customer agrees to spend over a term, and a ramp is a commit that steps up over time.

| Platform               | Commits, minimums and ramps                                                                                                                                                              | Balance alerts and automatic top-ups                                                                           | Revenue recognition data and tax                                                                                                                |
|------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------|
| Stripe Billing (basic) | Stripe's table says no to all three                                                                                                                                                      | Usage alerts and thresholds supported. Top-ups not covered                                                     | Stripe Revenue Recognition, a separately priced product; Stripe Automatic Tax                                                                   |
| Metronome              | Prepaid and post-paid commits, minimums and ramp schedules, per Stripe's table. Whether Starter includes commits was not confirmed                                                       | Real-time alerting on the pricing page. Auto-recharge appears only in a customer story                         | Stores deferred, accrued and recognized revenue data daily but creates no journal entries. Tax through Stripe Automatic Tax, per Stripe's table |
| Orb                    | Enterprise plan only                                                                                                                                                                     | Webhooks at zero or below a custom threshold. Top-ups add a fixed amount below a threshold and have no maximum | Recognized and deferred revenue reports and period locks on Enterprise. "Tax integrations" on both plans                                        |
| m3ter                  | Documented: Prepayments paid up front, under a plan or on a schedule; overage billed with an optional surcharge percentage; a recurring minimum spend charge (checked December 14, 2026) | Not covered                                                                                                    | Not covered                                                                                                                                     |
| Lago                   | Partial. Minimum commitments can be set per customer subscription. Ramps not seen                                                                                                        | Low-balance alerts. Recurring top-up rules per wallet with minimum and maximum limits                          | Not confirmed from the pages read                                                                                                               |
| Chargebee              | "Contract terms" listed on Enterprise                                                                                                                                                    | Usage limits and alerts listed on the pricing page. Top-ups not covered                                        | RevRec is a separate product priced by demo or quote                                                                                            |

One more thing to read before you configure anything is burn order, meaning which credit gets spent first when a customer holds several. Every platform has a default. Stripe applies grants by priority, then earlier expiry, then promotional before paid ([Stripe Docs](https://docs.stripe.com/billing/subscriptions/usage-based/billing-credits)). Metronome burns rollover commits first, then prepaid commits and credits, then post-paid commits, and the commit type outranks the priority field. Orb starts with license allocations, then blocks scoped to specific items, then the blocks soonest to expire. m3ter draws down the balance with the earlier end date first, and its documentation says balances with identical end dates draw down in an unpredictable order. Lago runs wallet priority from 1 to 50. For how buyers experience these rules, see [AI credits explained](https://lowob.com/research/ai-credits-explained/).

## What does each platform cost at the same volume?

At list price, between about $15,480 and $43,200 a year for the plans that publish every rate, on the workload below. The chart leaves out the lowest figure, Stripe's annual-contract plan; without it the range starts at $16,788. Per-event fees drive most of the gap.

The scenario is illustrative: an AI company billing $200,000 a month ($2.4 million a year) across 50 million usage events a month. Annual cost is the monthly figure times 12, before payment processing, tax, add-ons, implementation and any negotiated discount.

![Where every rate is published, annual list cost runs from $16,788 (Chargebee) to $43,200 (Metronome Starter); Stripe Billing's $16,800 assumes no event fee because its page states none. Orb and Lago Scale are partial bars and are left unranked.](https://lowob.com/assets/research/batch-b/usage-based-billing-platforms-1.svg) *Chart:* ***lowob*** *RESEARCH. Source: vendor pricing pages read Dec 13, 2026;* ***lowob*** *worked example* [Link to this chart](#figure-1)

| Plan                                                                           | Monthly arithmetic                                                                                                                                                            | Annual list cost                                                                      |
|--------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------|
| Chargebee, "$99 + 0.65%" formula                                              | $99 + 0.65% × $200,000 = $1,399. Chargebee includes 100 million usage events a month on Flow, above this workload's 50 million; the page doesn't say which formula is Flow | $16,788                                                                              |
| Stripe Billing, pay as you go                                                  | 0.7% × $200,000 = $1,400. The pricing page states no event fee or allowance                                                                                                 | $16,800, billing fee only; assumes no event fee because the pricing page states none |
| Stripe Billing, annual contract paid monthly                                   | $620 for the first $100,000 + 0.67% × $100,000 = $1,290. The next step up, $1,500 for up to $250,000, costs more at this volume                                         | $15,480, billing fee only, on the same no-event-fee assumption                       |
| Chargebee, "$0 + 0.80%" formula                                               | 0.80% × $200,000 = $1,600                                                                                                                                                   | $19,200                                                                              |
| Lago Launch (cloud)                                                            | 0.7% × $200,000 = $1,400, plus 50 × $20 = $1,000 for events. Total $2,400                                                                                                | $28,800 ($28,000 in year one after the one-time free allowances)                    |
| Metronome Starter                                                              | 0.8% × $200,000 = $1,600, plus 50,000,000 ÷ 1,000 × $0.04 = $2,000 for events. Total $3,600                                                                              | $43,200                                                                              |
| Orb Business                                                                   | About 0.60% × $200,000 = $1,200, plus event ingestion at a rate Orb doesn't publish                                                                                         | $14,400 plus unpublished event charges                                               |
| Lago Scale                                                                     | From 0.6% × $200,000 = $1,200, above the $12,000 annual minimum. Event rates are set in the agreement                                                                      | $14,400 plus events by agreement                                                     |
| Lago self-hosted                                                               | No license fee under AGPLv3. You pay for your own infrastructure and staff time                                                                                               | $0 license                                                                           |
| m3ter                                                                          | Not published                                                                                                                                                                 | By quote                                                                              |
| Metronome Custom, Orb Enterprise, Chargebee Enterprise, Lago Enterprise, Zuora | Not published                                                                                                                                                                 | By quote                                                                              |

Orb's $14,400 is the lowest number in the table, and it would be wrong to call Orb the cheapest. Orb's FAQ says a credit is about 0.60% of billing volume, with event ingestion and other metered dimensions charged on top, and prints no rate for them. The Orb and Lago Scale rows are a known base with an unknown added. Chargebee's page doesn't label which formula belongs to which plan, so both are shown. Maxio isn't in the table because its $599 Grow plan stops at $100,000 in monthly billings and this workload lands on its quoted Scale plan.

The cheapest plan changes with size. Same published rates, monthly list cost:

| Plan                            | $50,000 billed, 5M events | $200,000 billed, 50M events | $500,000 billed, 50M events |
|---------------------------------|----------------------------|------------------------------|------------------------------|
| Stripe Billing, pay as you go   | $350                      | $1,400                      | $3,500                      |
| Stripe Billing, annual contract | $620                      | $1,290                      | $2,950                      |
| Chargebee, cheaper formula      | $400                      | $1,399                      | $3,349                      |
| Lago Launch                     | $450                      | $2,400                      | $4,500                      |
| Metronome Starter               | $600                      | $3,600                      | $6,000                      |

Stripe's annual contract pays off only above about $88,600 of monthly billing ($620 ÷ 0.7%). The two Stripe rows and Chargebee are cheapest. Stripe's own comparison table marks real-time credit burn-down as not supported in basic Stripe Billing, and Chargebee's credit features were not read for this page. Lago and Metronome document a balance that drops as usage arrives, so part of the gap between those rows pays for that. Lago's figures are after its one-time free allowances.

Events move the total more than the percentage does. Of Metronome Starter's $3,600 a month, $2,000 is event fees, which is $24,000 of the $43,200 a year. Of Lago Launch's $2,400 a month, $1,000 is event fees, which is $12,000 of the $28,800 a year. On Metronome the event fee equals the volume fee at 40 million events a month for this billing level (40,000,000 ÷ 1,000 × $0.04 = $1,600), and above that the events cost more than the percentage.

That makes pre-aggregation the largest cost lever in the published prices. Send one event per request instead of one per token and the count drops. If this workload were aggregated to 5 million events a month, Metronome Starter would cost $1,600 + $200 = $1,800 a month, or $21,600 a year. The design choices behind that are in [usage-based billing meter design](https://lowob.com/research/usage-based-billing-meter-design/).

Enterprise needs change the picture again. On Orb, commitments, NetSuite and Salesforce sync and revenue reports are Enterprise only. On Metronome, NetSuite, Salesforce and cloud marketplace integrations sit on Custom. Both are by quote, so the public plan prices above describe a self-serve company. Chargebee's two formulas cross at $66,000 of monthly invoicing (99 ÷ 0.0015), which matches the breakeven its page states.

## Which platform fits which stage of company?

Match the platform to the deals you'll sign in the next 12 months, then to the stack you already run. These are **lowob**'s views, and each one names the published feature it rests on.

**Postpaid usage, already on Stripe.** Basic Stripe Billing at 0.7%, or $620 a month on an annual contract once billing passes about $88,600 a month, is enough if customers pay in arrears and nobody holds a prepaid wallet. Stripe says these integrations stay supported. It's the wrong choice the day you sell credits that must stop at zero.

**Self-serve product with prepaid credits.** Metronome Starter, Orb Business and Lago Launch all publish a price with no stated minimum and document real-time credit burn-down. Orb gives 100 free credits at signup and has no free plan. Lago Launch access is "by request", with self-signup marked "coming soon". Check Orb's event rate and Lago's premium balance feature before you compare totals.

**Enterprise contracts with commits and ramps.** Metronome documents prepaid and post-paid commits, minimums and ramps. Orb keeps commitments on its Enterprise plan. m3ter documents commitments with definable overage rates and states that its pricing is designed for mid-size and large B2B SaaS companies. All three end in a sales conversation, so budget for a quote.

**A need to run billing in your own environment.** Lago is the only one of the six with a self-hosted edition, free under AGPLv3, and its Enterprise plan can run in a VPC or on premises.

**Subscription-first company adding usage.** Chargebee Flow includes 100 million usage events a month. That allowance is the reason to look, and the usage and credit features need checking in its documentation, which this research didn't read.

Ownership is now part of fit. If you collect payments on Stripe, Metronome is where Stripe is pointing new work, though Stripe lists gaps: Metronome doesn't support Connect, Adaptive Pricing, Workflows or the Stripe Dashboard, and Checkout needs custom API calls and webhooks. If Salesforce runs your quoting and revenue operations, m3ter is being built into that stack. If Adyen processes your payments, Orb is the one Adyen plans to integrate. A company on none of the three should ask each vendor, in writing, which outside processors and CRMs stay supported.

## How long does implementation take?

Vendors report two to three weeks for a new build at a single customer and 8 weeks to 12 months for a migration. Every figure below is vendor-reported, and the rows measure different things, so they can't be ranked against each other.

| Vendor                                  | Reported time   | What it measures                                                                                                                                                                    | Source and type                                                                                                          |
|-----------------------------------------|-----------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------|
| Metronome                               | 2 weeks         | One customer, Salad, replacing spreadsheet invoicing with automated usage tracking, invoicing and trial credits                                                                     | [Metronome customer story](https://metronome.com/customer-stories/salad), vendor's narration                             |
| Orb                                     | 3 weeks         | Vercel "up and running" after a load test. Invoicing and revenue recognition were listed as future plans                                                                            | [Orb case study](https://www.withorb.com/case-studies/vercel), vendor's narration                                        |
| m3ter                                   | 6 weeks         | A proposed plan for pay-as-you-go billing with m3ter, Salesforce CPQ and Stripe, with committed-spend deals at about 10 weeks. Dated May 2, 2023, before the Salesforce acquisition | [m3ter blog](https://www.m3ter.com/blog/from-product-to-cash-in-just-six-weeks), a plan with no customer result attached |
| Lago                                    | 8 to 12 weeks   | Migration from another billing system, under 500 customers                                                                                                                          | [Lago migration guide](https://getlago.com/blog/billing-system-migration), vendor guidance with no method or sample      |
| Lago                                    | 3 to 6 months   | Mid-market migration                                                                                                                                                                | Same                                                                                                                     |
| Lago                                    | 6 to 12 months  | Complex enterprise migration                                                                                                                                                        | Same                                                                                                                     |
| Stripe Billing, Chargebee, Zuora, Maxio | No figure found |                                                                                                                                                                                     |                                                                                                                          |

The two shortest rows are best cases chosen by the vendor. Lago's guide is the most useful for planning because it describes the slow part: a parallel run of 4 to 8 weeks with both systems billing side by side. It names proration, tax timing, time zones and rounding as the usual causes of mismatched invoices.

## What goes wrong in a usage-billing rollout?

Most failures trace to a default nobody chose. Each item below is a documented platform behavior, read on December 13, 2026. None is an incident report.

- **Credits that settle at invoice time.** Basic Stripe Billing applies credit grants at finalization, so a customer can pass zero mid-cycle.
- **Zero that doesn't stop usage.** Orb bills overage at month end unless your application enforces a block, and Orb notes its automatic top-ups have no maximum. A spend cap is your code's job. The buyer's side of this is in [AI credit overages explained](https://lowob.com/research/what-are-ai-credit-overages/).
- **A real-time balance behind a paywall.** Lago marks its ongoing balance as a premium feature.
- **Per-event pricing.** At $0.04 per 1,000 events on Metronome Starter and $20 per million on Lago Launch, metering every token multiplies the bill.
- **Rate and cardinality limits.** Stripe's meter events API takes 1,000 calls a second per account and one concurrent call per customer per meter. Its API v2 streams take up to 10,000 requests a second with up to 100 events each. Dimension limits are 10,000 unique combinations per meter per hour and 100 per customer ([Stripe Docs](https://docs.stripe.com/billing/subscriptions/usage-based/recording-usage-api)).
- **Late events.** Stripe accepts events up to 35 calendar days old. An event that arrives after an invoice finalizes may appear in meter summaries without updating that invoice or the next one.
- **Credit notes that don't restore credits.** On Stripe, voiding an invoice reinstates applied credits and a credit note does not.
- **Stored-value rules.** Stripe prohibits using billing credits as gift cards, stored value, payments to third parties or wallet balances.
- **Burn order you inherited.** See the defaults above, including m3ter's note that recalculating bills can change the drawdown order.

## Should you build it on your existing billing system?

Yes, if you bill usage in arrears and don't sell prepaid credits or signed commitments. Move when one of five things shows up.

Stripe publishes the list. It says basic usage-based integrations stay fully supported, and it names the reasons to move to Metronome: prepaid credits or burndown, enterprise contracts with commits or ramps, dimensional or composite pricing, real-time usage visibility, and high-volume ingestion. That list works as a test for any existing system, whoever sells it.

Subscription platforms have moved toward usage too. Chargebee Flow includes 100 million usage events a month. Maxio lists usage-based billing under "all plans include" and event-based billing as an optional module. No independent data on build-versus-buy cost was found for this page, so it offers no number.

Revenue recognition deserves its own line in the decision because it's often a separate purchase. Stripe Revenue Recognition is priced apart from Billing, starting at $25 a month for up to $10,000 of monthly volume and then 0.25% ([Stripe](https://stripe.com/revenue-recognition/pricing)). Metronome holds the revenue data and leaves journal entries to your ERP. Orb puts revenue reports on Enterprise. Chargebee sells RevRec by quote. Those are product features. No source read for this page covers how prepaid credits and commitments should be treated in your accounts, so this page says nothing on it; ask your accountant.

## What **lowob** would do

1.  Write the billable event in one sentence, and count how many events a month it produces at one per request.
2.  Decide whether a customer's balance must stop at zero. If yes, cross off any platform that settles credits at invoice time.
3.  List the deal types for the next 12 months: self-serve, enterprise commit, marketplace. Check which plan of each vendor covers all of them, and get the quoted plans priced now.
4.  Rerun the cost table with your own billings and event count, and ask Orb and m3ter for the missing rates in writing.
5.  In each sandbox, grant 1,000 credits and burn past zero, change a price mid-cycle, then void an invoice and issue a credit note. Record what the balance does each time.
6.  Ask each vendor what its new owner has committed to on outside payment processors, and for how long.
7.  Plan a parallel run of at least one full billing cycle before cutover.

## Common questions

### What is a usage-based billing platform?

Software that takes raw usage events, such as API calls or tokens, totals them per customer, prices them and produces invoices. Platforms built for AI products also track prepaid credit balances and enterprise commitments.

### Who owns Metronome, Orb and m3ter?

Stripe owns Metronome (completed January 14, 2026). Adyen owns Orb (closed July 1, 2026). Salesforce owns m3ter (completed July 1, 2026). All three are still sold under their own names as of December 13, 2026.

### Is Orb still independent?

No. Adyen closed its acquisition on July 1, 2026. Orb says it continues as a stand-alone product and supports other payment processors, and its pricing page lists both Adyen and Stripe integrations. Adyen says it will integrate Orb's billing into its own offering.

### Metronome vs Orb vs m3ter: what's the difference?

Metronome and Orb both document real-time credit burn-down and publish a self-serve price. Orb keeps commitments and revenue reports on Enterprise. m3ter publishes no prices and says its pricing is designed for mid-size and large B2B SaaS. m3ter documents prepayments drawn down by usage, with an optional overage surcharge; its docs don't say when the drawdown happens.

### Stripe Billing with Metronome vs m3ter vs Orb: which fits a growing AI company?

If payments already run on Stripe and you need prepaid credits, Metronome is Stripe's recommended starting point for new integrations. Orb fits a self-serve start at $6.00 per credit once you know its event rate. m3ter is quote-only. All prices here are US list prices in USD; local tax and currency terms aren't covered.

### Can Stripe Billing handle prepaid AI credits?

Partly. Basic usage-based billing supports credit grants, but Stripe's documentation says credits are reconciled only at invoice time, so a customer can exceed the balance during the cycle. Stripe points to Metronome for real-time burndown.

### How much does a usage-based billing platform cost?

Most charge a percentage of billed volume, and some add a fee per event. List prices on December 13, 2026: Stripe Billing 0.7% (or $620 a month for up to $100,000 of billing on an annual contract, then 0.67%), Metronome Starter 0.8% plus $0.04 per 1,000 events, Lago Launch 0.7% plus $20 per million events after one-time free allowances, and Chargebee 0.80% or $99 plus 0.65%.

### Does m3ter publish its pricing?

No. Its pricing page names a monthly core platform fee, add-ons, a support package and implementation services, with no amounts, and asks you to talk to sales.

### Is there an open-source usage-based billing tool?

Yes. Lago publishes a self-hosted edition under the AGPLv3 license with no license fee, alongside paid cloud plans.

### How long does it take to implement a billing platform?

Vendor-reported figures run from two weeks (a Metronome customer story) and three weeks (Orb's Vercel case study) for new builds to 8 to 12 weeks, or as long as 6 to 12 months, for migrations in Lago's guide. None is independently measured.
