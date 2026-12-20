# Metronome vs Orb vs Stripe Billing vs Lago: what each costs in 2027

Source: https://lowob.com/synapse/compare/stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-14
Updated: 2026-12-20
Function: Revenue

> Summary: What Metronome, Orb, Stripe Billing and Lago charge in 2027: published fees, event costs and a worked example at $100k, $1M and $10M a month.

<section id="answer">

**At $1 million a month in billings, the published list fees come to roughly $6,000 on Orb, $7,000 on Stripe Billing, $9,000 on Lago Cloud Launch and $12,000 on Metronome Starter, before any unpublished extras. The gap comes mostly from event fees, not the percentage: $4,000 of Metronome's $12,000 is event ingestion. These are published list fees only, and we don't claim any of the four is cheapest.**

</section>

**IN SHORT:** A usage-based billing platform meters what your customers use and turns it into invoices. These four charge a percentage of the money they bill for you, and some add a fee per event they process. The percentage looks similar across the four. The event fee, and what each vendor doesn't publish, moves the bill.

## Key facts

| Fact | Detail |
|---|---|
| Stripe Billing, pay-as-you-go | 0.7% of Billing volume, no recurring fees ([Stripe](https://stripe.com/billing/pricing)) |
| Stripe Billing, pay monthly | Page lists $620 a month with a "Save 11%" note for $1,000,000+ monthly volume and 0.67% for additional volume; the wording is ambiguous, so we don't use it in any figure ([Stripe](https://stripe.com/billing/pricing)) |
| Stripe usage-based fee | Not published on the pricing page; its Metronome card links to Metronome's pricing ([Stripe](https://stripe.com/billing/pricing)) |
| Metronome Starter | 0.8% of billing volume plus $0.04 per 1,000 ingested events; Custom has no listed price; no minimums listed ([Metronome](https://metronome.com/pricing)) |
| Stripe and Metronome | Announcement dated January 14, 2026, titled "Stripe completes Metronome acquisition"; Stripe plans to integrate Metronome capabilities with Stripe Billing. Closing date not stated; whether Metronome stays standalone isn't stated ([Stripe](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)) |
| Orb Business | $6.00 per credit, lower with volume; 1 credit is about 0.60% of billing volume, plus event ingestion and other metered dimensions; 100 free credits on sign-up; Enterprise is custom ([Orb](https://www.withorb.com/pricing)) |
| Orb event fee | Not published ([Orb](https://www.withorb.com/pricing)) |
| Lago self-hosted | AGPLv3 open source, free ([Lago](https://getlago.com/pricing)) |
| Lago Cloud Launch | No minimum; first $100,000 of billings free (one time), then 0.7%; first 5 million events free (one time), then $20 per million ([Lago](https://getlago.com/pricing)) |
| Lago Cloud Scale | $12,000 a year minimum; billings from 0.6%, falling with volume; event rates by agreement ([Lago](https://getlago.com/pricing)) |
| Lago Enterprise | Custom; Cloud, VPC or on-premises ([Lago](https://getlago.com/pricing)) |
| m3ter | No prices published; "Talk to us" ([m3ter](https://www.m3ter.com/pricing)) |
| Chargebee | "$0 + 0.80%" and "$99 + 0.65%" against a monthly invoicing volume slider; which plan each applies to is not stated ([Chargebee](https://www.chargebee.com/pricing/)) |

The Stripe page was read from a copy dated December 19, 2026, and the Metronome copy was stored December 20.

## What does each usage-based billing platform charge?

Each charges a percentage of billed volume. Stripe Billing's pay-as-you-go rate is 0.7%. Metronome Starter is 0.8% plus an event fee. Orb's credit works out to about 0.60%, with event ingestion extra. Lago Cloud Launch is 0.7% after the first $100,000 of billings, plus an event rate after 5 million free events.

## Is Stripe usage-based billing just the 0.7% fee?

Based on the page, pay-as-you-go is 0.7% of Billing volume with no recurring fees, and that is the only rate Stripe prints. A usage-based fee isn't published there; Stripe's pricing page points to Metronome's page for that product. The "pay monthly" option lists $620 a month with a "Save 11%" note and a 0.67% rate for additional volume, and the wording leaves unclear how the $620 and 0.67% fit together. Ask Stripe for the formula in writing before you model it.

## What does Metronome cost now that it is part of Stripe?

Metronome Starter lists 0.8% of billing volume plus $0.04 per 1,000 ingested events, with no minimums listed. Custom pricing has no listed price. Stripe announced on January 14, 2026 that it completed the acquisition, and says it plans to integrate Metronome's capabilities with Stripe Billing. What we can't tell you: the closing date, or whether Metronome stays a separate product with its own price list. That could change the numbers on this page, so we'll recheck when Stripe says more.

## Which fees are not published?

More than you'd like. Here's the list.

| Vendor | Published | Not published |
|---|---|---|
| Stripe Billing | 0.7% pay-as-you-go | Usage-based fee; how the $620 plan and 0.67% combine |
| Metronome | Starter: 0.8% + $0.04 per 1,000 events | Custom pricing |
| Orb | $6.00 per credit, about 0.60% | Event ingestion fee, volume discount tiers |
| Lago | Self-hosted free; Launch and Scale terms | Scale event rates, Enterprise |
| m3ter | Nothing | Everything |

## How do event volumes change the bill?

Event fees can outweigh the percentage once events are plentiful, which is typical for AI products that bill per call. Our worked example makes one assumption you should check against your own data: 100 events for every $1 of billed volume (so $100,000 in billings is 10 million events). The table shows published list fees at steady state, ignoring one-time free allowances and unpublished fees.

| Monthly billed volume and events | Stripe Billing (0.7%) | Metronome Starter | Orb Business (about 0.60%, events extra) | Lago Cloud Launch (steady state) |
|---|---|---|---|---|
| $100k and 10M events | $700 | $1,200 | at least $600 | $900 |
| $1M and 100M events | $7,000 | $12,000 | at least $6,000 | $9,000 |
| $10M and 1B events | $70,000 | $120,000 | at least $60,000 | $90,000 |

Here is how we got the numbers. Metronome at $1M: 0.8% is $8,000, and 100 million events at $0.04 per 1,000 is $4,000, so $12,000 in all. Lago at $1M: 0.7% is $7,000, plus 100 million events at $20 per million is $2,000, so $9,000. Orb and Stripe are the percentage only. In Lago's first month at $100k, the free allowances cut the bill to about $100.

At $10M a month, Lago's Scale plan would apply instead: billings from 0.6% (about $60,000) plus event rates set by agreement, with a $12,000-a-year minimum. We can't price events there.



If your volume is a different shape, change the events assumption. The more events per dollar, the more the event fee dominates.

## When is self-hosted Lago cheaper?

When your team can run it, because the software is free under AGPLv3. You still pay for servers and for the people who keep billing running, and neither shows on a pricing page. We haven't costed that, so it's a question about your staffing, not a number we can print.

## Does it support annual commits with drawdown?

Not confirmed. None of the vendor pages we read states how annual commits with drawdown work, so we won't claim it for any of the four. Ask each vendor directly, and ask for the answer in the order form.

## Which one should a growing AI company start with?

Not yet tested by **lowob**, so we won't name a best one. Our decision path: if you already bill through Stripe, price Stripe Billing first because it's the simplest published formula. If you expect very high event volumes, get Orb's and Lago's event fees in writing, because those decide the bill. If you want to control hosting, look at Lago self-hosted. Chargebee lists "$0 + 0.80%" or "$99 + 0.65%" of monthly invoicing volume, which at $1M would be $8,000 or $6,599 if those figures apply, though the page doesn't say which plan each belongs to.

## What we'd do

1. Estimate monthly billed volume and monthly events for the next 12 months.
2. Fill the table above with your numbers.
3. Email each vendor the same example and ask for the event fee, the minimum and any commit terms in writing.
4. Ask Stripe how Metronome will be sold and priced from here.
5. Set a recheck for the end of March 2027.

Want a billing-stack shortlist for your usage model? Book a **lowob** SYNAPSE call at [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

## Which suits a UK AI company?

*From the earlier version of this page, as last checked December 14, 2026.*

Tax and currency rarely decide this on their own, because in every case but Stripe the billing tool hands tax to a separate engine. What decides it is where payments run and whether you sell prepaid credits or commits. From the vendors' own pages, read December 14, 2026:

- **Stripe Billing.** Priced for the UK at 0.7% pay as you go. Standard UK cards cost 1.5% + £0.20 and EU cards 2.5% + £0.20. Stripe Tax collects UK VAT when the business is UK-based; Tax Basic is 0.5% per transaction and Tax Complete starts at £70 a month on a one-year contract. Stripe's UK tax guide notes that domestic B2B sales are typically charged VAT even with a GB VAT number, and that UK businesses can use the non-Union OSS scheme for EU sales.
- **Metronome.** Supports GBP and EUR, one fiat currency per rate card. Tax runs through Stripe Tax, Anrok (connected through Stripe) or Avalara, and Metronome support has to switch tax application on.
- **Orb.** Multiple currencies with conversion rates. Tax through Anrok, Avalara, Numeral, Sphere or Stripe Tax (TaxJar is US sales tax only), with EU VAT IDs validated through VIES and reverse charge applied when the provider returns it.
- **m3ter.** Launched out of London (reported). Its integrations include Xero, QuickBooks, NetSuite, Stripe, Chargebee, Paddle and Salesforce. One organization currency sets the billing currency. The pages read don't document tax, so VAT comes from the invoicing or payments layer it feeds.
- **Lago.** Lago Cloud runs in the US or EU, or you self-host. Its EU taxes module validates VAT IDs through VIES and applies reverse charge, but Lago calls it community-maintained, covering "very basic European tax scenarios", and doesn't mention the UK. Lago recommends Anrok or Avalara for production.

**The verdict for a UK AI company:** on Stripe, start with Stripe Billing and Stripe Tax, and move to Metronome in GBP when you sell prepaid credits or annual commits. On Adyen, or when processor choice matters, look at Orb with a tax provider. Mid-size B2B with a Salesforce deal desk and Xero or NetSuite should price m3ter. If customer contracts require EU hosting or self-hosting, Lago, paired with Anrok or Avalara. None of the five is a merchant of record; a company that wants VAT taken off its hands entirely should look at a merchant of record in the same [category](/synapse/stack/billing-pricing-and-payments/). This is product guidance, not tax advice.

## Cost at $200,000 billed a month and 50 million events, compared

*From the earlier version of this page, as last checked December 14, 2026.*

Seats don't set the price on any of these; billing volume and event count do. So the comparison uses the worked example from **lowob** RESEARCH: an AI company billing $200,000 a month ($2.4 million a year) across 50 million usage events a month. List prices only, before payment processing, tax, add-ons, implementation and discounts.

| Platform and plan | Monthly arithmetic | Annual list cost |
| --- | --- | --- |
| Stripe Billing, pay as you go | 0.7% × $200,000 = $1,400. The pricing page states no event fee | $16,800 |
| Metronome Starter | 0.8% × $200,000 = $1,600, plus 50,000,000 ÷ 1,000 × $0.04 = $2,000. Total $3,600 | $43,200 |
| Orb Business | About 0.60% × $200,000 = $1,200, plus event ingestion at an unpublished rate | $14,400 plus event charges |
| m3ter | Not published | By quote |
| Lago Launch (cloud) | 0.7% × $200,000 = $1,400, plus 50 × $20 = $1,000 for events. Total $2,400 | $28,800 ($28,000 in year one after the one-time free $100,000 and 5 million events) |
| Lago Scale | From 0.6% × $200,000 = $1,200, above the $12,000 annual minimum; event rates by agreement | $14,400 plus events |
| Lago self-hosted | No license fee under AGPLv3 | $0 license; your infrastructure and staff time |

Two things move these numbers most. First, event fees: $24,000 of Metronome Starter's $43,200 is events, and pre-aggregating to 5 million events a month cuts Starter to $1,600 + $200 = $1,800 a month ($21,600 a year). Second, the line Stripe customers should ask about in writing: neither Stripe's nor Metronome's pricing page says whether Stripe Billing's fee also applies to volume invoiced through Metronome.

## Common questions

### Is Metronome still independent?

Not in ownership. Stripe announced the acquisition on January 14, 2026. Whether Metronome stays a standalone product isn't stated on the page.

### Does Stripe charge extra for usage-based billing?

Stripe's pricing page lists 0.7% of Billing volume for pay-as-you-go and doesn't publish a separate usage-based fee. Its Metronome card links to Metronome's pricing.

### What is Orb's price per event?

Not published. Orb says credits are consumed by dimensions like billings processed and events ingested, but the pricing page doesn't give an event rate.

### Is Lago free?

The self-hosted version is free under AGPLv3. Lago Cloud Launch is free up to the first $100,000 of billings and 5 million events, then 0.7% and $20 per million events.

### What is the best Metronome alternative?

Not yet tested by **lowob**. On published fees, the four vendors here differ mostly by event pricing, so compare quotes for your own volumes.

## Sources

- [Stripe Billing pricing](https://stripe.com/billing/pricing)
- [Stripe: completes Metronome acquisition](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)
- [Metronome pricing](https://metronome.com/pricing)
- [Orb pricing](https://www.withorb.com/pricing)
- [Lago pricing](https://getlago.com/pricing)
- [m3ter pricing](https://www.m3ter.com/pricing)
- [Chargebee pricing](https://www.chargebee.com/pricing/)
- Related on **lowob**: [Usage-based billing platforms](https://lowob.com/research/usage-based-billing-platforms/), [Meter design](https://lowob.com/research/usage-based-billing-meter-design/), [Metronome](https://lowob.com/synapse/tools/metronome/), [Orb](https://lowob.com/synapse/tools/orb/), [Lago](https://lowob.com/synapse/tools/lago/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.

## Related research

- [Usage-Based Billing Platforms Compared for AI Products](https://lowob.com/research/usage-based-billing-platforms/)
- [Usage-Based Billing Starts With Deciding What to Count](https://lowob.com/research/usage-based-billing-meter-design/)
- [Metronome Review (2027)](https://lowob.com/synapse/tools/metronome/)
- [Orb Review (2027)](https://lowob.com/synapse/tools/orb/)
- [Lago Review (2027)](https://lowob.com/synapse/tools/lago/)
- [The Best Billing and Payments Platforms for AI Products in 2027](https://lowob.com/synapse/stack/billing-pricing-and-payments/)
- [AI Pricing and Billing Tools Going Into 2027: Who Owns What After the Metronome, Orb and m3ter Deals](https://lowob.com/research/ai-pricing-and-billing-tools/)
