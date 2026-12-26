# Orb Review (2027)

Source: https://lowob.com/synapse/tools/orb/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Orb review for 2027: Adyen-owned usage billing, Business at $6.00 per credit (about 0.60% of billings) plus unpublished event fees, and who it best fits.

Orb does real-time usage billing and prepaid credits. Its Business plan is $6.00 per credit, which works out to about 0.60% of what you bill, plus an event charge it doesn't publish, checked December 14, 2026. Enterprise is on quote, and Adyen has owned Orb since July 1, 2026.

**Verdict:** Orb suits AI products that sell prepaid credits and need the balance to move as usage lands, with Adyen or Stripe collecting payment. If you sell annual commits, you'll need its Enterprise plan and a quote, because commitments aren't on Business.

**lowob take:** You can't work out a full bill from Orb's page, because Business charges for events and doesn't say how much. Ask for that rate before anything else. Adyen owns Orb now, so if you collect payments through Stripe, ask how long that integration is guaranteed too.

## Key facts

| Category | [Usage-based billing and prepaid credits](https://lowob.com/synapse/stack/billing-pricing-and-payments/) |
| --- | --- |
| **lowob** verdict | Not a 2027 pick: the event rate is unpublished, so the full cost can't be worked out before a quote |
| Best for | Self-serve and hybrid AI products that need real-time credit burn-down, especially teams on Adyen or wanting a choice of processor. |
| Pricing | Business: $6.00 per credit (about 0.60% of billing volume) plus event ingestion at an unpublished rate; 100 free credits at signup; Enterprise custom. Checked Dec 14, 2026. |
| What sets the bill | Credits at $6.00 each (about 0.60% of billing volume), plus an event charge Orb does not publish |
| Watch out for | Commitments, revenue reports and NetSuite and Salesforce sync are Enterprise only. Credits don't stop usage at zero by default. |
| Notes | Changed hands: Adyen (closed Jul 1, 2026) |
| Website | [withorb.com](https://www.withorb.com) |
| Last reviewed | Dec 14, 2026 |

## Orb pricing in 2027

Prices below come from [Orb's pricing page](https://www.withorb.com/pricing), checked December 14, 2026. Prices are in USD and exclude tax and payment processing.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Business | $6.00 per credit, or less with volume discounts | Usage (credit blocks, top up any time) | Real-time event ingestion and alerting, hybrid and usage billing, Orb Invoicing, A/R aging, Adyen and Stripe integrations, automated price changes, finance and tax integrations |
| Enterprise | Custom | Contract | Everything in Business, plus commitments, customer hierarchies, collections, NetSuite and Salesforce, revenue reports and period locks, 99.9% SLA, data exports, custom roles and audit logs |
| Enterprise Support Bundle | Custom | Add-on | Sold with Enterprise |

**Free option:** You get 100 free credits when you sign up for Business, but there's no free plan.

**Worked cost ($200,000 billed a month, 50 million events):** Orb's FAQ says a credit "works out to 0.60% of billing volume", plus events and other meters. On the **lowob** RESEARCH worked example ($200,000 billed a month across 50 million events), that is about 0.60% × $200,000 = $1,200 a month, or $14,400 a year, plus event charges Orb does not publish. Treat $14,400 as a floor, not a total, and get the event rate in writing.

**How to judge the event rate you're quoted:** On that same example, Orb comes out level with Metronome Starter ($3,600 a month) if its event rate is $0.048 per 1,000, and level with Lago Launch ($2,400) at $0.024. Against basic Stripe Billing ($1,400, assuming no event fee because Stripe's page doesn't state one), it has to stay under $0.004. Those figures are **lowob**'s arithmetic from the published prices, so rerun them with your own billings and event count. You'll find the other platforms' costs worked out in [Usage-Based Billing Platforms Compared](https://lowob.com/research/usage-based-billing-platforms/).

**Minimum:** None stated on the pricing page.

**Costs to watch:** The event ingestion rate isn't published. Automatic top-ups have no maximum, which your code must cap, and alerting SLAs and the 99.99% uptime SLA are paid Enterprise add-ons.

**Who it fits:** It's a fit for AI products selling prepaid credits that need the balance to move as usage lands, with Adyen or Stripe collecting payment. Enterprise sellers with annual commits need the Enterprise plan and a quote.

**Before signing, ask** for a renewal cap, the event rate at your forecast volume and raw usage-event export, in writing.

## What Orb is

Orb meters raw events, prices them and invoices the result, with prepaid credit blocks recorded in an append-only ledger. Its documentation says the balance changes "as soon as events are ingested" by default. Blocks draw down by license allocations first, then scoped blocks, then the soonest to expire. When the balance hits zero, usage keeps running and is billed as overage at month end, unless your application blocks it when Orb's depletion webhook fires.

For enterprise contracts, Orb documents prepaid commitments that fund a credit pool, postpaid commitments that "true up any shortfall against the committed amount" at term end or on a recurring cadence, and phase-based subscriptions for multi-year ramps. Orb's pricing page puts commitments on Enterprise only.

Ownership: Adyen's release says the deal "officially closed on July 1, 2026" and that Adyen will begin integrating Orb's billing. Orb's blog puts the price at $335 million and says Orb "continues to operate as a stand-alone product." Both can be true today, but ask what the integration means for Stripe users over your contract term.

For tax, Orb connects to Anrok, Avalara, Numeral, Sphere, Stripe Tax and TaxJar (US sales tax only), applies provider-returned reverse charge for eligible B2B customers and validates EU VAT IDs through VIES. Orb's documentation is plain that "Orb doesn't decide how much tax you owe."

## Where it sits in lowob's picks

Orb is reviewed here but it isn't a pick. The picks in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) are [Stripe](https://lowob.com/synapse/tools/stripe/) and [Lago](https://lowob.com/synapse/tools/lago/), with Orb named for complex hybrid pricing and Adyen shops. Of the platforms **lowob** RESEARCH read, Orb documents its credit behavior the most completely, but its event rate is unpublished, and that fails the "cost you can cap" test until a quote fixes it.

## Alternatives to Orb

- [**Stripe**](https://lowob.com/synapse/tools/stripe/): top pick for payments, subscriptions and usage metering, with Metronome as its recommended platform for credits and commits.
- [**Lago**](https://lowob.com/synapse/tools/lago/): open-source pick for usage billing you control. Launch publishes its event rate ($20 per million after a one-time 5 million free).
- [**Metronome**](https://lowob.com/synapse/tools/metronome/): Stripe-owned, and it publishes a self-serve price and documents commits, true-up and ramps.
- [**m3ter**](https://lowob.com/synapse/tools/m3ter/): Salesforce-owned usage pricing for mid-size and large B2B, quote-only.
- Chargebee: subscription billing with usage added. Not reviewed yet.

See every option in [billing, pricing and payments](https://lowob.com/synapse/stack/billing-pricing-and-payments/), or the side-by-side [Stripe Billing vs Metronome vs Orb vs m3ter vs Lago](https://lowob.com/synapse/compare/stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago/).

## Where lowob RESEARCH covers Orb

- [Usage-Based Billing Platforms Compared: Metronome, Orb, Stripe Billing and More](https://lowob.com/research/usage-based-billing-platforms/)
- [AI Pricing and Billing Tools Going Into 2027: Who Owns What After the Metronome, Orb and m3ter Deals](https://lowob.com/research/ai-pricing-and-billing-tools/)
- [AI Pricing in 2027: The Seat Survives, the Meter Takes Over](https://lowob.com/research/ai-pricing-2027/)
- [AI Credit Overages Explained: What Happens When You Run Out](https://lowob.com/research/what-are-ai-credit-overages/)
- [AI Credits Explained: What One Costs, How They Burn, and How to Budget](https://lowob.com/research/ai-credits-explained/)

## Common questions

**Who owns Orb?** Adyen. Adyen's July 1, 2026 release says the Orb acquisition "officially closed on July 1, 2026." Orb's own blog gives the price as $335 million and says Orb continues to operate as a stand-alone product.

**What does Orb cost?** Business is $6.00 per credit, or less with volume discounts. Orb's FAQ says one credit works out to 0.60% of billing volume, plus event ingestion and other metered dimensions, which the page does not price. Enterprise is custom. Checked December 14, 2026.

**Does Orb support prepaid credits that burn down in real time?** Yes. Orb's documentation says the balance changes as soon as events are ingested and every change is recorded in an append-only ledger. At zero, usage keeps running and is billed as overage unless your application blocks it on Orb's depletion webhook.

**Does Orb support commitments and true-up?** Yes, on Enterprise. Prepaid commitments fund a credit pool that usage draws down, and postpaid commitments true up any shortfall at term end or on a recurring cadence. Orb's pricing page lists commitments as Enterprise only.

**Can I use Orb with Stripe payments now that Adyen owns it?** Orb's pricing page lists Adyen and Stripe payment integrations on both plans, and Orb says it supports customers' preferred payment processors. Adyen says it will integrate Orb's billing into its own offering, so ask for a written commitment on outside processors.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Orb also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/). [Suggest a tool for review](mailto:chris@lowob.com?subject=Tool%20review). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want Orb connected to the rest of the stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-orb) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [Orb: Pricing](https://www.withorb.com/pricing)
- [Adyen: Adyen closes Talon.One and Orb acquisitions (July 1, 2026)](https://www.adyen.com/press-and-media/adyen-closes-talonone-and-orb-acquisitions-announces-leadership-updates)
- [Orb: Usage billing software for Adyen users](https://www.withorb.com/blog/usage-billing-software-adyen-users)
- [Orb Docs: Prepurchase credits](https://docs.withorb.com/product-catalog/prepurchase)
- [Orb Docs: Enterprise billing with Orb](https://docs.withorb.com/enterprise/enterprise-billing)
- [Orb Docs: Tax](https://docs.withorb.com/guides/integrations-and-exports/tax)
- [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/)

Pricing is a commercial decision. **[Book lowob READ →](https://lowob.com/the-read/)**

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/stack/)
