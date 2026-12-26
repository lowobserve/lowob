# Metronome vs Orb vs Stripe Billing vs Lago: what each costs in 2027

Source: https://lowob.com/synapse/compare/stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-14
Updated: 2026-12-24
Function: Revenue

> Summary: What Metronome, Orb, Stripe Billing and Lago charge in 2027: published fees, event costs and a worked example at $100k, $1M and $10M a month.

**At $1 million a month in billings, the published list fees come to roughly $6,000 on Orb, $7,000 on Stripe Billing, $9,000 on Lago Cloud Launch and $12,000 on Metronome Starter, before any unpublished extras. The gap comes mostly from event fees, not the percentage: $4,000 of Metronome's $12,000 is event ingestion. These are published list fees only, and lowob doesn't claim any of the four is cheapest.**

**IN SHORT:** A usage-based billing platform meters what your customers use and turns it into invoices. These four charge a percentage of the money they bill for you, which looks similar across all of them, and some add a fee for each event they process. So what moves your bill is the event fee, along with whatever each vendor doesn't publish. m3ter is covered here too, but it publishes no prices.

## Key facts

| Fact | Detail |
| --- | --- |
| Stripe Billing, pay-as-you-go | 0.7% of Billing volume, no recurring fees ([Stripe](https://stripe.com/billing/pricing)) |
| Stripe Billing, pay monthly | Page lists $620 a month on a 1-year contract, with a "Save 11%" note, volume labels of "up to $100,000" and "$1,000,000+" a month, and 0.67% for additional volume; the wording is ambiguous, so it isn't used in any figure ([Stripe](https://stripe.com/billing/pricing)) |
| Stripe usage-based billing | Basic metering through the Meters API is included in Billing, up to 100 million events a month ([Stripe](https://stripe.com/pricing)). The Billing pricing page lists no separate usage fee, and its Metronome card links to Metronome's pricing ([Stripe](https://stripe.com/billing/pricing)) |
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

**lowob** read Stripe's and Lago's pages again on December 23, 2026, and Metronome's on December 20.

## What does each usage-based billing platform charge?

Each one charges a percentage of billed volume. Stripe Billing's pay-as-you-go rate is 0.7%, Metronome Starter is 0.8% plus an event fee, and Orb's credit works out to about 0.60% with event ingestion extra. Lago Cloud Launch is 0.7% after the first $100,000 of billings, plus an event rate once you're past 5 million free events.

## Is Stripe usage-based billing just the 0.7% fee?

For basic usage billing, yes. Pay-as-you-go is 0.7% of Billing volume with no recurring fees, and Stripe's main pricing page includes metering through its Meters API up to 100 million events a month. For prepaid credits and real-time balances, Stripe points you to Metronome, which has its own price. There's also a "pay monthly" option on a 1-year contract, listed at $620 a month with a "Save 11%" note and a 0.67% rate for additional volume, and the page doesn't say how they fit together. The likeliest reading is that $620 covers the first $100,000 a month, because 0.7% of $100,000 is $700 and $620 is 11% less. That's **lowob**'s arithmetic and not Stripe's wording, so ask Stripe for the formula in writing before you model it.

## What does Metronome cost now that it is part of Stripe?

Metronome Starter lists 0.8% of billing volume plus $0.04 per 1,000 ingested events, with no minimums listed, and Custom pricing has no listed price. Stripe announced on January 14, 2026 that it completed the acquisition, and says it plans to integrate Metronome's capabilities with Stripe Billing. Its documentation already names Metronome as the place to start for new usage-based setups. It isn't known whether Metronome stays a separate product with its own price list, which could change the numbers on this page, so **lowob** will recheck when Stripe says more.

Stripe isn't the only new owner here. Adyen has owned [Orb](https://lowob.com/synapse/tools/orb/) and Salesforce has owned [m3ter](https://lowob.com/synapse/tools/m3ter/) since July 1, 2026, and **lowob** found no acquisition of Lago. So with three of the five, you're also betting on what a payments company or a CRM vendor does next. Before you sign, ask for a cap on the renewal price, and with Orb ask for a written commitment that it'll keep working with processors other than Adyen.

## Which fees are not published?

Orb's event fee, the enterprise plans and all of m3ter's pricing are the big ones. Here's the list by vendor.

| Vendor | Published | Not published |
| --- | --- | --- |
| Stripe Billing | 0.7% pay-as-you-go, with basic metering up to 100 million events a month | How the $620 plan and 0.67% combine; what happens past 100 million events |
| Metronome | Starter: 0.8% + $0.04 per 1,000 events | Custom pricing |
| Orb | $6.00 per credit, about 0.60% | Event ingestion fee, volume discount tiers |
| Lago | Self-hosted free; Launch and Scale terms | Scale event rates, Enterprise |
| m3ter | Nothing | Everything |

## How do event volumes change the bill?

Once you have a lot of events, which is typical for AI products that bill per call, the event fees can outweigh the percentage. The worked example assumes 100 events for every $1 of billed volume (so $100,000 in billings is 10 million events), and that's worth checking against your own data. The table shows published list fees at steady state and ignores one-time free allowances and unpublished fees.

| Monthly billed volume and events | Stripe Billing (0.7%) | Metronome Starter | Orb Business (about 0.60%, events extra) | Lago Cloud Launch (steady state) |
| --- | --- | --- | --- | --- |
| $100k and 10M events | $700 | $1,200 | at least $600 | $900 |
| $1M and 100M events | $7,000 | $12,000 | at least $6,000 | $9,000 |
| $10M and 1B events | $70,000, though past the 100M events Stripe includes | $120,000 | at least $60,000 | $90,000 |

Here's how the numbers were worked out. For Metronome at $1M, 0.8% is $8,000 and 100 million events at $0.04 per 1,000 is $4,000, so $12,000 in all. For Lago at $1M, 0.7% is $7,000 and 100 million events at $20 per million is $2,000, which makes $9,000. Orb is the percentage only because its event fee isn't published, and Stripe is the percentage only because basic metering is included up to 100 million events a month. The $10M row is ten times past that, so get a quote before you count on $70,000. In Lago's first month at $100k, the free allowances cut the bill to about $100.

At $10M a month, Lago's Scale plan is worth a quote too, with billings from 0.6% (about $60,000) plus event rates set by agreement and a $12,000-a-year minimum. The events can't be priced there. Lago's page sets no volume ceiling on Launch, so the $90,000 in the table is still a price to compare that quote with.

If your volume has a different shape, change the events assumption, and keep in mind that the more events you have per dollar, the more the event fee dominates.

## When is self-hosted Lago cheaper?

It can be, if your team can run it, since the software is free under AGPLv3. You'll still pay for servers and for the people who keep billing running, and neither one shows up on a pricing page. Lago's docs also mark some features, including minimum commitments and the real-time wallet balance, as needing a [premium license](https://lowob.com/synapse/tools/lago/). **lowob** hasn't costed that, because it depends on your staffing, but the Cloud price tells you how much room you have. From the table above, Launch is $900 a month at $100,000 in billings, or $10,800 a year, which won't cover much of an engineer's time. At $1 million a month it's $108,000 a year, and that's where hosting it yourself starts to be worth pricing.

## Does it support annual commits with drawdown?

On Metronome and Orb, yes, though not on every plan. [Metronome](https://lowob.com/synapse/tools/metronome/) documents prepaid commits that usage draws down in real time, and a true-up invoice if spend falls short, but its Starter card doesn't say which plan includes them. [Orb](https://lowob.com/synapse/tools/orb/) documents both and lists commitments on Enterprise only, which is priced by quote. [m3ter](https://lowob.com/synapse/tools/m3ter/) has them under the name Prepayments, and [Lago](https://lowob.com/synapse/tools/lago/) marks minimum commitments as a premium-license feature. Stripe's own comparison doesn't show minimum-spend contracts as supported on basic Stripe Billing. If annual commits are part of your deals, the entry prices in the table may not be what you'd pay, so get the plan and the rate in the order form.

## Which one should a growing AI company start with?

**lowob** hasn't tested them, so it doesn't name a best one, but here's a way to decide. If you already bill through Stripe, price Stripe Billing first, since it's the simplest published formula, as long as you bill after the fact and stay under 100 million events a month. If you expect very high event volumes, get Orb's event rate and Lago's Scale rate in writing, because those decide the bill, and if you want to control hosting, look at Lago self-hosted. Chargebee lists "$0 + 0.80%" or "$99 + 0.65%" of monthly invoicing volume, which at $1M would be $8,000 or $6,599 if those figures apply, though the page doesn't say which plan each belongs to.

## What lowob would do

1. Estimate monthly billed volume and monthly events for the next 12 months.
2. Fill the table above with your numbers.
3. Email each vendor the same example and ask for the event fee, the minimum and any commit terms in writing.
4. Ask Stripe how Metronome will be sold and priced from here.
5. Set a recheck for the end of March 2027.

Want a billing-stack shortlist for your usage model? Book a **lowob** SYNAPSE call at [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

## Which suits a UK AI company?

Tax and currency rarely decide this on their own, because apart from Stripe, these tools mostly hand tax to a separate engine. Lago has a basic EU tax module of its own but recommends a separate engine for production. It comes down to where your payments run and whether you sell prepaid credits or commits. Here's what the vendors' own pages said when read on December 14, 2026:

- **Stripe Billing.** Priced for the UK at 0.7% pay as you go. Standard UK cards cost 1.5% + £0.20 and EU cards 2.5% + £0.20. Stripe Tax collects UK VAT when the business is UK-based; Tax Basic is 0.5% per transaction and Tax Complete starts at £70 a month on a one-year contract. Stripe's UK tax guide notes that domestic B2B sales are typically charged VAT even with a GB VAT number, and that UK businesses can use the non-Union OSS scheme for EU sales.
- **Metronome.** Supports GBP and EUR, one fiat currency per rate card. Tax runs through Stripe Tax, Anrok (connected through Stripe) or Avalara, and Metronome support has to switch tax application on.
- **Orb.** Multiple currencies with conversion rates. Tax through Anrok, Avalara, Numeral, Sphere or Stripe Tax (TaxJar is US sales tax only), with EU VAT IDs validated through VIES and reverse charge applied when the provider returns it.
- **m3ter.** Launched out of London (reported). Its integrations include Xero, QuickBooks, NetSuite, Stripe, Chargebee, Paddle and Salesforce. One organization currency sets the billing currency. The pages read don't document tax, so VAT comes from the invoicing or payments layer it feeds.
- **Lago.** Lago Cloud runs in the US or EU, or you self-host. Its EU taxes module validates VAT IDs through VIES and applies reverse charge, but Lago calls it community-maintained, covering "very basic European tax scenarios", and doesn't mention the UK. Lago recommends Anrok or Avalara for production.

**The verdict for a UK AI company:** if you're on Stripe, start with Stripe Billing and Stripe Tax, and move to Metronome in GBP when you sell prepaid credits or annual commits. If you're on Adyen, or processor choice matters to you, look at Orb with a tax provider. A mid-size B2B company with a Salesforce deal desk and Xero or NetSuite should price m3ter. If customer contracts require EU hosting or self-hosting, go with Lago, paired with Anrok or Avalara. None of the five is a merchant of record, so if you want VAT taken off your hands entirely, look at a merchant of record in the same [category](https://lowob.com/synapse/stack/billing-pricing-and-payments/). This is product guidance, not tax advice.

## Cost at $200,000 billed a month and 50 million events, compared

*List prices checked December 14, 2026. Stripe's and Lago's were read again December 23, and Metronome's December 20.*

Seats don't set the price on any of these; billing volume and event count do. So the comparison uses the worked example from **lowob** RESEARCH: an AI company billing $200,000 a month ($2.4 million a year) across 50 million usage events a month. List prices only, before payment processing, tax, add-ons, implementation and discounts.

| Platform and plan | Monthly arithmetic | Annual list cost |
| --- | --- | --- |
| Stripe Billing, pay as you go | 0.7% × $200,000 = $1,400. Basic metering is included up to 100 million events a month | $16,800 |
| Metronome Starter | 0.8% × $200,000 = $1,600, plus 50,000,000 ÷ 1,000 × $0.04 = $2,000. Total $3,600 | $43,200 |
| Orb Business | About 0.60% × $200,000 = $1,200, plus event ingestion at an unpublished rate | $14,400 plus event charges |
| m3ter | Not published | By quote |
| Lago Launch (cloud) | 0.7% × $200,000 = $1,400, plus 50 × $20 = $1,000 for events. Total $2,400 | $28,800 ($28,000 in year one after the one-time free $100,000 and 5 million events) |
| Lago Scale | From 0.6% × $200,000 = $1,200, above the $12,000 annual minimum; event rates by agreement | $14,400 plus events |
| Lago self-hosted | No license fee under AGPLv3 | $0 license; your infrastructure and staff time |

Two things move these numbers most. The first is event fees, which make up $24,000 of Metronome Starter's $43,200, and pre-aggregating to 5 million events a month cuts Starter to $1,600 + $200 = $1,800 a month ($21,600 a year). The second is something Stripe customers should ask about in writing, because neither Stripe's nor Metronome's pricing page says whether Stripe Billing's fee also applies to volume invoiced through Metronome.

## Common questions

### Is Metronome still independent?

Not in ownership, since Stripe announced on January 14, 2026 that it had completed the acquisition. The announcement doesn't say whether Metronome stays a standalone product.

### Does Stripe charge extra for usage-based billing?

Not for basic metering, which is included in Billing at 0.7% of volume, up to 100 million events a month. For prepaid credits, commits and real-time balances Stripe sends you to Metronome, which starts at 0.8% of billing volume plus $0.04 per 1,000 events.

### What is Orb's price per event?

Not published. Orb says credits are consumed by dimensions like billings processed and events ingested, but the pricing page doesn't give an event rate.

### Is Lago free?

The self-hosted version is free under AGPLv3. Lago Cloud Launch is free for the first $100,000 of billings and the first 5 million events, one time and not every month, then 0.7% and $20 per million events.

### What is the best Metronome alternative?

It depends on what you need, and **lowob** hasn't tested them side by side. Lago is the **lowob** open-source pick if you want to host billing yourself, and Orb is worth a quote if you're on Adyen or want a choice of payment processor. On published fees they differ mostly by event pricing, so compare quotes for your own volumes.

## Next move

Put your own monthly billings and event count into the table above, then send the same two numbers to each vendor on your list and ask for the event rate and the minimum in writing. Bring the quotes to a call if you'd like them compared.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-usage-based-billing-pricing-2027) Starts with a free one-hour consultation.

## Sources

- [Stripe Billing pricing](https://stripe.com/billing/pricing)
- [Stripe: completes Metronome acquisition](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)
- [Metronome pricing](https://metronome.com/pricing)
- [Orb pricing](https://www.withorb.com/pricing)
- [Lago pricing](https://getlago.com/pricing)
- [m3ter pricing](https://www.m3ter.com/pricing)
- [Chargebee pricing](https://www.chargebee.com/pricing/)
- Related on **lowob**: [Usage-based billing platforms](https://lowob.com/research/usage-based-billing-platforms/), [Meter design](https://lowob.com/research/usage-based-billing-meter-design/), [Metronome](https://lowob.com/synapse/tools/metronome/), [Orb](https://lowob.com/synapse/tools/orb/), [Lago](https://lowob.com/synapse/tools/lago/)

*Checked December 20, 2026, with Stripe's and Lago's pages read again December 23. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Metronome vs Orb vs Stripe Billing vs Lago: what each costs in 2027. **lowob**. Published December 14, 2026, updated December 24, 2026. [https://lowob.com/synapse/compare/stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago/](https://lowob.com/synapse/compare/stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 24, 2026: Corrected Stripe Billing, which includes basic usage metering up to 100 million events a month, and added who owns Orb and m3ter.
- December 23, 2026: Corrected the answer on annual commits, which Metronome and Orb Enterprise do support, and clarified Lago's one-time allowances and Stripe's pay monthly option.
- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.
