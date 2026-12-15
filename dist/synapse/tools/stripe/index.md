# Stripe Review (2027)

Source: https://lowob.com/synapse/tools/stripe/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: Stripe charges 2.9% plus $0.30 for each successful domestic card payment in the US, with no setup fee, on prices checked December 14, 2026.

**Verdict:** Use it if the business sells online and wants payments, subscriptions and invoicing live in days; ask for custom or interchange-plus pricing once card volume is large, and add a dedicated metering tool if usage billing logic is complex. It is **lowob**'s top pick for payments, subscriptions and usage metering.

**lowob take:** The card rate is only the first layer. Billing adds 0.7% of subscription volume and Tax Basic 0.5% per transaction, so a subscription business on both pays closer to 4.1% plus $0.30 than 2.9%. Model the whole stack, and note that Stripe now sends usage-based billing to Metronome, which it owns.

## Key facts

|   |   |
| --- | --- |
| Category | Payments, subscriptions and usage metering |
| **lowob** verdict | Top pick for payments, subscriptions and usage metering |
| Best for | Companies selling online, including AI products billed on usage. |
| Not for | Very high-volume merchants on list pricing, who should negotiate first. |
| Pricing | 2.9% + $0.30 per domestic card payment; ACH 0.8% capped at $5; Billing 0.7% of subscription volume; no setup fees. Checked Dec 14, 2026. |
| The bill is set by | Payment volume: a percentage plus a fixed fee per successful charge, with further percentages for Billing, Invoicing and Tax. |
| Ownership | Stripe completed its acquisition of Metronome and agreed to acquire OpenRouter on August 19, 2026. |
| Watch out for | Fees vary by payment method and country, and stack by product. Model them before launch. |
| Website | [stripe.com](https://stripe.com) |
| Last reviewed | Dec 14, 2026 |

## Stripe pricing in 2027

Prices come from [Stripe's pricing page](https://stripe.com/pricing), checked December 14, 2026, and exclude tax. Figures are US list prices.

| Plan | Price | Unit that sets the bill | What it includes |
| --- | --- | --- | --- |
| Payments | 2.9% + $0.30 | per successful domestic card charge | No setup or closure fees |
| ACH Direct Debit | 0.8% | per charge, capped at $5 |  |
| Billing | 0.7% | of subscription volume | Or from $620 a month on a 1-year contract |
| Usage-based billing (Metronome) | $0.04 per 1,000 ingest events + 0.8% | events ingested and billing volume | Stripe's page refers usage-based billing to Metronome |
| Invoicing | 0.4% | per paid invoice |  |
| Tax Basic | 0.5% | per transaction | Tax Complete from $90 a month on a 1-year contract |
| Radar | From $0.05 | per screened transaction | Or from $10 a month |
| Connect | $2 + 0.25% + $0.25 | per monthly active account, of payout volume, per payout | Applies when the platform sets pricing for its users |

**Worked cost:** A SaaS company billing $50,000 a month across 500 card subscriptions of $100 pays 500 × ($2.90 + $0.30) = $1,600 in card fees, $350 for Billing (0.7%) and $250 for Tax Basic (0.5%): $2,200 a month, or 4.4% of revenue.

**Costs to watch:** International cards, currency conversion and dispute fees are not on the main price list and add to the domestic rate.

## Watch-outs from Stripe's own terms

* Refunding a card payment costs nothing extra, but the original processing fee is not returned.
* The monthly options for Billing and Tax Complete are 1-year contracts.
* Interchange-plus pricing is offered only as custom pricing for large volumes.
* International card and currency conversion rates sit outside the headline 2.9% + $0.30.
* Each product is a separate percentage, so the effective rate depends on how many are switched on.

The [renewal checker](https://lowob.com/synapse/renewal-checker/) turns these into questions to settle in writing before signing.

## What Stripe is

Stripe handles online payments, subscriptions, invoicing and usage-based billing with metering, plus tax and revenue reporting.

Stripe completed its Metronome acquisition on January 14, 2026. It agreed to acquire the model gateway [OpenRouter](https://lowob.com/synapse/tools/openrouter/) on August 19, 2026; completion was reported November 10 by FourWeekMBA and is not confirmed by Stripe.

In **lowob**'s stack map it sits under [billing, pricing and payments](https://lowob.com/synapse/stack/billing-pricing-and-payments/), part of the governance layer. Usage metering and subscriptions. Many independents changed owners in 2026.

## Where it sits in **lowob**'s picks

It's the top pick for payments, subscriptions and usage metering in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/).

## Alternatives to Stripe

* [**Lago**](https://lowob.com/synapse/tools/lago/): open-source pick for usage billing a team controls. Teams that want control over usage billing logic.
* [**Metronome**](https://lowob.com/synapse/tools/metronome/): Best for complex usage-based billing. Now owned by Stripe.
* [**Orb**](https://lowob.com/synapse/tools/orb/): Best for flexible usage pricing and billing. Now owned by Adyen.
* [**m3ter**](https://lowob.com/synapse/tools/m3ter/): Best for usage-based pricing for B2B. Now owned by Salesforce.

Side by side: [Stripe Billing vs Metronome vs Orb vs m3ter vs Lago](https://lowob.com/synapse/compare/stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago/).

Also in the category, without a **lowob** review yet: Chargebee and Recurly.

See every option in [billing, pricing and payments](https://lowob.com/synapse/stack/billing-pricing-and-payments/).

## Where **lowob** RESEARCH covers Stripe

* [Stripe's OpenRouter Deal: What Model Routing Is and What Changes for Your Team](https://lowob.com/research/stripe-openrouter-model-routing/)
* [Usage-Based Billing Platforms Compared: Metronome, Orb, Stripe Billing and More](https://lowob.com/research/usage-based-billing-platforms/)
* [The Top 100 Fintech and Payments Companies for 2027](https://lowob.com/research/top-100-fintech-companies-2027/)
* [What Are Agent Payment Protocols? x402, AP2 and Others Explained](https://lowob.com/research/what-are-agent-payment-protocols/)
* [AI Pricing and Billing Tools Going Into 2027: Who Owns What After the Metronome, Orb and m3ter Deals](https://lowob.com/research/ai-pricing-and-billing-tools/)

## Common questions

**What does Stripe charge?** 2.9% plus $0.30 per successful domestic card payment in the US, checked December 14, 2026. ACH Direct Debit is 0.8% capped at $5, Billing is 0.7% of subscription volume and Invoicing 0.4% per paid invoice.

**Does Stripe return fees on refunds?** No. Issuing a card refund has no extra cost, but the original processing fee is kept.

**Can Stripe bill on usage?** Yes. Stripe's pricing page refers usage-based billing to Metronome, which Stripe owns, at $0.04 per 1,000 ingest events plus 0.8% of billing volume.

**Is there an open-source alternative to Stripe Billing?** Lago is **lowob**'s open-source pick for teams that want control over usage billing logic.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-stripe-synapse). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=Stripe&source=synapse-review).

Connecting Stripe to the rest of the stack is **lowob** SYNAPSE work. The SYNAPSE audit is starting from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-stripe)

## Sources

* [Stripe's pricing page](https://stripe.com/pricing), checked December 14, 2026
* [Stripe: Stripe completes Metronome acquisition](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)
* [Stripe: Stripe agrees to acquire OpenRouter (August 19, 2026)](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)
* [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/)
