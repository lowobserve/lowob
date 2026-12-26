# Stripe Review (2027)

Source: https://lowob.com/synapse/tools/stripe/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: Stripe charges 2.9% + $0.30 per US card payment, plus 0.7% for Billing and 0.5% for Tax. Worked cost at $50,000 a month, refund terms and billing alternatives.

Stripe charges 2.9% plus $0.30 for each successful domestic card payment in the US, with no setup fee, on prices checked December 23, 2026.

**Verdict:** If you sell online and want payments, subscriptions and invoicing live in days, use Stripe. Once your card volume is large, ask for custom or interchange-plus pricing, and if your usage billing logic is complex, add a dedicated metering tool. It's **lowob**'s top pick for payments, subscriptions and usage metering.

**lowob take:** The card rate is only the first layer of what you'll pay. Billing adds 0.7% of subscription volume and Tax Basic adds 0.5% per transaction, so a subscription business using both is paying closer to 4.1% plus $0.30 than 2.9%. Model the whole stack before you commit, and keep in mind that Stripe now points new usage-based billing to Metronome, which it owns and prices separately.

## Key facts

| Category | Payments, subscriptions and usage metering |
| --- | --- |
| **lowob** verdict | Top pick for payments, subscriptions and usage metering |
| Best for | Companies selling online, including AI products billed on usage. |
| Not for | Very high-volume merchants on list pricing, who should negotiate first. |
| Pricing | 2.9% + $0.30 per domestic card payment; ACH 0.8% capped at $5; Billing 0.7% of subscription volume; no setup fees. Checked Dec 23, 2026. |
| The bill is set by | Payment volume: a percentage plus a fixed fee per successful charge, with further percentages for Billing, Invoicing and Tax. |
| Ownership | Stripe completed its purchase of Metronome on January 14, 2026, and agreed to acquire OpenRouter on August 19, 2026. |
| Watch out for | Fees vary by payment method and country, and stack by product. Model them before launch. |
| Website | [stripe.com](https://stripe.com) |
| Last reviewed | Dec 14, 2026 |

## Stripe pricing in 2027

These prices come from [Stripe's pricing page](https://stripe.com/pricing), checked December 23, 2026. They're US list prices and don't include tax.

| Plan | Price | Unit that sets the bill | What it includes |
| --- | --- | --- | --- |
| Payments | 2.9% + $0.30 | per successful domestic card charge | No setup or closure fees |
| ACH Direct Debit | 0.8% | per charge, capped at $5 |  |
| Billing | 0.7% | of subscription volume | Or from $620 a month on a 1-year contract |
| Usage-based billing (Metronome) | $0.04 per 1,000 ingest events + 0.8% | events ingested and billing volume | Real-time metering through Metronome. Basic metering through Stripe's Meters API is included in Billing, up to 100 million events a month |
| Invoicing | 0.4% | per paid invoice |  |
| Tax Basic | 0.5% | per transaction | Tax Complete from $90 a month on a 1-year contract |
| Radar | From $0.05 | per screened transaction | Or from $10 a month |
| Connect | $2 + 0.25% + $0.25 | per monthly active account, of payout volume, per payout | Applies when the platform sets pricing for its users |

**Worked cost:** Say you run a SaaS company billing $50,000 a month across 500 card subscriptions of $100. You'd pay 500 × ($2.90 + $0.30) = $1,600 in card fees, $350 for Billing (0.7%) and $250 for Tax Basic (0.5%), which comes to $2,200 a month, or 4.4% of revenue.

**When the $620 Billing option makes sense:** At 0.7%, Billing reaches $620 a month at about $88,600 of subscription volume ($620 ÷ 0.007), so below that, pay as you go. The page doesn't spell out how much volume the $620 covers. The likeliest reading is the first $100,000 a month, with 0.67% on anything above it ([**lowob**'s billing comparison](https://lowob.com/synapse/compare/stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago/) explains why), so get the formula in writing before you sign for a year.

**Costs to watch:** International cards, currency conversion and disputes all add to the domestic rate, and those fees aren't on the main price list.

## Watch-outs from Stripe's own terms

- A card refund doesn't cost anything extra, but you don't get the original processing fee back.
- If you take the monthly option for Billing or Tax Complete, you're signing a 1-year contract.
- You can only get interchange-plus pricing as custom pricing for large volumes.
- Each product adds its own percentage, so your effective rate depends on how many you switch on.

Before you sign, put these through the [renewal checker](https://lowob.com/synapse/renewal-checker/), which turns them into questions to settle in writing.

## What Stripe is

Stripe handles online payments, subscriptions, invoicing and usage-based billing with metering, and it does tax and revenue reporting too.

Stripe completed its Metronome acquisition on January 14, 2026, and on August 19, 2026 it [agreed to acquire](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter) [OpenRouter](https://lowob.com/synapse/tools/openrouter/), a model gateway. [FourWeekMBA](https://fourweekmba.com/ai-stripe-closes-openrouter-deal-owning-a-790t-token-router/) reported on November 10 that the deal had closed, quoting a Stripe post on X, but Stripe's newsroom still showed only the August agreement on December 23, 2026.

You'll find it on **lowob**'s stack map under [billing, pricing and payments](https://lowob.com/synapse/stack/billing-pricing-and-payments/), in the governance layer with usage metering and subscriptions. Many of the independents there changed owners in 2026.

## Where it sits in lowob's picks

In [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/), Stripe is the top pick for payments, subscriptions and usage metering.

## Alternatives to Stripe

- [**Lago**](https://lowob.com/synapse/tools/lago/): The open-source pick for usage billing your team controls, if you want a say over the billing logic.
- [**Metronome**](https://lowob.com/synapse/tools/metronome/): Best for complex usage-based billing, and Stripe now owns it.
- [**Orb**](https://lowob.com/synapse/tools/orb/): Best for flexible usage pricing and billing. Adyen owns it now.
- [**m3ter**](https://lowob.com/synapse/tools/m3ter/): Best for B2B companies pricing on usage, and it's now part of Salesforce.

Side by side: [Stripe Billing vs Metronome vs Orb vs m3ter vs Lago](https://lowob.com/synapse/compare/stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago/).

Also in the category, without a **lowob** review yet: Chargebee and Recurly.

See every option in [billing, pricing and payments](https://lowob.com/synapse/stack/billing-pricing-and-payments/).

## Skills that use Stripe

- [Categorize business expenses](https://lowob.com/research/ground-control/skills/categorize-business-expenses/): Sorts a month of business transactions into bookkeeping categories, totals them, and flags anything that looks personal, unclear or in need of a receipt, ready for you or your bookkeeper to confirm.

See [every skill that uses Stripe](https://lowob.com/research/ground-control/skills/tools/#stripe) in the [**lowob** skills library](https://lowob.com/research/ground-control/skills/).

## Where lowob RESEARCH covers Stripe

- [Stripe's OpenRouter Deal: What Model Routing Is and What Changes for Your Team](https://lowob.com/research/stripe-openrouter-model-routing/)
- [Usage-Based Billing Platforms Compared: Metronome, Orb, Stripe Billing and More](https://lowob.com/research/usage-based-billing-platforms/)
- [The Top 100 Fintech and Payments Companies for 2027](https://lowob.com/research/top-100-fintech-companies-2027/)
- [What Are Agent Payment Protocols? x402, AP2 and Others Explained](https://lowob.com/research/what-are-agent-payment-protocols/)
- [AI Pricing and Billing Tools Going Into 2027: Who Owns What After the Metronome, Orb and m3ter Deals](https://lowob.com/research/ai-pricing-and-billing-tools/)

## Common questions

**What does Stripe charge?** It's 2.9% plus $0.30 for each successful domestic card payment in the US, checked December 23, 2026. ACH Direct Debit is 0.8% capped at $5, Billing is 0.7% of subscription volume and Invoicing is 0.4% per paid invoice.

**Does Stripe return fees on refunds?** No. It doesn't cost extra to issue a card refund, but Stripe keeps the original processing fee.

**Can Stripe bill on usage?** Yes, in two ways. Basic metering through the Meters API comes with Stripe Billing at 0.7% of volume, up to 100 million events a month. Stripe's docs recommend Metronome, which it owns, for new usage-based setups, at $0.04 per 1,000 ingest events plus 0.8% of billing volume.

**Is there an open-source alternative to Stripe Billing?** Yes, Lago. It's **lowob**'s open-source pick for teams that want control over their usage billing logic.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-stripe-synapse). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Stripe).

Connecting Stripe to the rest of the stack is **lowob** SYNAPSE work. The SYNAPSE audit starts at $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-stripe)

## Sources

- [Stripe's pricing page](https://stripe.com/pricing), checked December 23, 2026
- [Stripe: Stripe completes Metronome acquisition](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)
- [Stripe: Stripe agrees to acquire OpenRouter (August 19, 2026)](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)
- [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
