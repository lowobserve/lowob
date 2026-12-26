# Metronome Review (2027)

Source: https://lowob.com/synapse/tools/metronome/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Metronome review for 2027: Stripe-owned usage billing, Starter at 0.8% plus $0.04 per 1,000 events, and how annual commits, drawdown and true-up work.

Metronome costs 0.8% of billing volume plus $0.04 per 1,000 events on Starter, and Custom is priced on request, checked December 14, 2026. It handles usage billing for credits, commits and enterprise contracts, and Stripe has owned it since January 14, 2026.

**Verdict:** Metronome is the billing platform to add when your payments already run on Stripe and your deals include prepaid credits, commits or ramps. If your usage is simple, billed in arrears and has no wallet, you can stay on basic Stripe Billing.

**lowob take:** Stripe tells new usage-based integrations to start on Metronome, but if your billing is simple you don't need it yet. On Starter the event fee is the one to watch, because at $200,000 billed a month it passes the percentage fee above about 40 million events, so roll events up before you send them.

## Key facts

| Category | [Usage-based billing for credits, commits and contracts](https://lowob.com/synapse/stack/billing-pricing-and-payments/) |
| --- | --- |
| **lowob** verdict | Not a separate 2027 pick: it is the part of the Stripe pick to add when contracts include credits or commits |
| Best for | Companies on Stripe payments selling prepaid credits, annual commits or ramped enterprise contracts. |
| Pricing | Starter: 0.8% of billing volume plus $0.04 per 1,000 ingested events; Custom on request. Checked Dec 14, 2026. |
| What sets the bill | Billing volume (0.8% on Starter) plus events ($0.04 per 1,000) |
| Watch out for | Per-event fees overtake the volume fee above about 40 million events a month at $200,000 billed. Several Stripe products don't work with it yet. |
| Notes | Changed hands: Stripe (completed Jan 14, 2026) |
| Website | [metronome.com](https://metronome.com) |
| Last reviewed | Dec 14, 2026 |

## Metronome pricing in 2027

Prices below come from [Metronome's pricing page](https://metronome.com/pricing), checked December 14, 2026. Prices are in USD and exclude tax and payment processing.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Starter | 0.8% of billing volume + $0.04 per 1,000 ingest events | Usage | Real-time metering and alerting; usage, seat, subscription and hybrid pricing; self-serve and custom enterprise contracts; native Stripe integration; embeddable dashboards |
| Custom | Pricing on request | Contract | Everything in Starter, plus Salesforce, NetSuite and AWS, Azure and GCP marketplace invoicing, warehouse exports, a dedicated account manager and enhanced SLAs |

**Free option:** None published. The page says "Start free, scale confidently" but gives no trial length or terms.

**Worked cost ($200,000 billed a month, 50 million events):** **lowob** RESEARCH's worked example is an AI company billing $200,000 a month across 50 million events. There, Starter costs 0.8% × $200,000 = $1,600 plus 50,000,000 ÷ 1,000 × $0.04 = $2,000, so $3,600 a month or $43,200 a year at list. If you pre-aggregate to 5 million events, it falls to $1,600 + $200 = $1,800 a month.

**Compared with basic Stripe Billing:** On the same $200,000 and 50 million events, basic Stripe Billing is 0.7%, or $1,400 a month, assuming no event fee because Stripe's pricing page doesn't state one. Metronome Starter is $2,200 a month more, and what you get for it is commits, ramps and a balance that draws down in real time. If you don't sell those yet, it makes sense to wait. If you do, cut the events first, because at 5 million a month the gap is down to $400. The same example is priced on Orb, Lago and Chargebee in [Usage-Based Billing Platforms Compared](https://lowob.com/research/usage-based-billing-platforms/).

**Minimum:** None listed on Starter. Custom is sold through sales.

**Costs to watch:** There's the $0.04 per 1,000 event fee and Stripe payment processing on top of it. Neither pricing page says whether Stripe Billing's own fee also applies to Metronome-invoiced volume, so ask in writing. Salesforce, NetSuite and marketplace invoicing come only on Custom.

**Who it fits:** Stripe customers who are moving past postpaid usage into prepaid credits, commits and ramps. With simple in-arrears usage and no wallet, a company can stay on basic Stripe Billing, which Stripe says stays fully supported.

**Before signing, ask** for a renewal cap, the per-event rate at your forecast volume and raw usage-event export, and get each of them in writing.

## What Metronome is

Metronome turns usage events, such as tokens, API calls or agent runs, into invoices. It meters the events, applies rate cards and draws down prepaid balances and commits in real time. It also supports dimensional pricing, where one meter charges different rates by attributes such as model or region.

Stripe completed its acquisition on January 14, 2026. Patrick Collison said Stripe is "looking forward to integrating these capabilities with the Stripe Billing platform." Stripe's documentation now calls Metronome "Stripe's primary usage-based billing platform" and the recommended starting point for all new integrations. In that split, Metronome handles metering, rating and billing, while Stripe handles payment collection, tax calculation and revenue recognition.

Stripe also lists a few things that don't work together yet. Metronome doesn't support Connect, Adaptive Pricing, Workflows or the Stripe Dashboard, and Checkout needs custom API calls and webhooks.

### Annual commits, drawdown and true-up

If your contracts include an annual commitment, this is the part of Metronome to understand first, so here's what the vendor's documentation says, read December 14, 2026.

- **Prepaid commits.** Your customer pays in advance, either up front or on an invoice schedule split into installments (Metronome's example: $4,000 on October 1 and $6,000 on November 1 for a $10,000 commit). Usage draws the balance down in real time, at the line-item level, and anything past the balance appears as overage on the invoice.
- **Postpaid commits (true-up).** Usage is billed in arrears as it occurs. Metronome's documentation says "a true-up invoice gets issued if the actual spend falls short." The invoice date defaults to the contract end date. Its example: a $10,000 commit with $9,000 spent produces a $1,000 true-up. An API call can switch the true-up off for a given commit.
- **Annual allotments.** Recurring commits issue a new commit with its own ledger each period, such as a yearly tier, with settings for expiry, rollover and anchor date.
- **Rollover and ramps.** A rollover percentage carries part of the remaining balance into a renewed contract. Stripe's comparison table marks ramp schedules and minimum-spend contracts as supported on Metronome and not on basic Stripe Billing.
- **Burn order.** Usage applies to one commit or credit at a time. Rollover commits burn first, then prepaid commits and credits, and postpaid commits last.

So yes, an annual commit with real-time drawdown and an end-of-term true-up is a documented Metronome pattern. The Starter plan card lists "custom enterprise contracts" but doesn't list commits by plan, so get it confirmed in writing which plan your contract terms need.

## Where it sits in lowob's picks

It's reviewed but it isn't a pick on its own. The picks in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) are [Stripe](https://lowob.com/synapse/tools/stripe/) for payments, subscriptions and usage metering, with Metronome as Stripe's recommended platform for credits and commits, and [Lago](https://lowob.com/synapse/tools/lago/) as the open-source pick. Think of Metronome as the part of the Stripe pick you add when contracts get complex.

## Alternatives to Metronome

- [**Stripe**](https://lowob.com/synapse/tools/stripe/): top pick for payments, subscriptions and usage metering. Its basic usage-based billing is enough for postpaid usage, but Stripe says its credits reconcile only at invoice time.
- [**Lago**](https://lowob.com/synapse/tools/lago/): open-source pick for usage billing you control, self-hosted under AGPLv3 or on Lago Cloud in the US or EU.
- [**Orb**](https://lowob.com/synapse/tools/orb/): usage billing with real-time credit burn-down and a choice of Adyen or Stripe for payments. Owned by Adyen since July 1, 2026.
- [**m3ter**](https://lowob.com/synapse/tools/m3ter/): usage pricing for mid-size and large B2B, quote-only. Owned by Salesforce since July 1, 2026.
- Chargebee: subscription billing with usage added. Not reviewed yet.

See every option in [billing, pricing and payments](https://lowob.com/synapse/stack/billing-pricing-and-payments/), or the side-by-side [Stripe Billing vs Metronome vs Orb vs m3ter vs Lago](https://lowob.com/synapse/compare/stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago/).

## Where lowob RESEARCH covers Metronome

- [Usage-Based Billing Platforms Compared: Metronome, Orb, Stripe Billing and More](https://lowob.com/research/usage-based-billing-platforms/)
- [AI Pricing and Billing Tools Going Into 2027: Who Owns What After the Metronome, Orb and m3ter Deals](https://lowob.com/research/ai-pricing-and-billing-tools/)
- [AI Pricing in 2027: The Seat Survives, the Meter Takes Over](https://lowob.com/research/ai-pricing-2027/)
- [AI Credits Explained: What One Costs, How They Burn, and How to Budget](https://lowob.com/research/ai-credits-explained/)
- [Usage-based billing meter design](https://lowob.com/research/usage-based-billing-meter-design/)

## Common questions

**Is Metronome owned by Stripe?** Yes. Stripe completed its acquisition of Metronome on January 14, 2026, per Stripe's newsroom. Metronome's pricing page says "Metronome is now part of Stripe." Stripe has not published a price.

**Does Metronome support annual commits with drawdown and true-up?** Yes, per Metronome's and Stripe's documentation. A prepaid commit is paid up front or in installments and usage draws it down in real time. A postpaid commit bills usage in arrears, and if spend falls short of the commitment, Metronome issues a true-up invoice, by default on the contract end date.

**What does Metronome cost?** Starter is 0.8% of billing volume plus $0.04 per 1,000 ingested events. Custom, which adds Salesforce, NetSuite and cloud marketplace invoicing, is priced on request. Checked December 14, 2026.

**Should a new Stripe customer use Metronome or basic Stripe Billing for usage pricing?** Use Metronome if you sell prepaid credits, commits or ramps, and basic Stripe Billing if your usage is simple and billed in arrears. Stripe's documentation calls Metronome the recommended starting point for all new usage-based integrations, and says basic usage-based billing stays fully supported for existing ones.

**Does Metronome work for a UK company billing in pounds?** Metronome's documentation lists GBP and EUR as supported currencies, with one fiat currency per rate card. Tax runs through Stripe Tax, Anrok (via Stripe) or Avalara, and tax application is switched on by Metronome support.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Metronome also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/). [Suggest a tool for review](mailto:chris@lowob.com?subject=Tool%20review). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want Metronome connected to the rest of the stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-metronome) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [Stripe: Stripe completes Metronome acquisition (January 14, 2026)](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)
- [Metronome: Pricing](https://metronome.com/pricing)
- [Stripe Docs: Compare basic usage-based billing and Metronome](https://docs.stripe.com/billing/subscriptions/usage-based/compare-metronome)
- [Metronome Docs: Apply credits and commits to contracts](https://docs.metronome.com/guides/pricing-packaging/apply-credits-and-commits/create-a-pre-paid-commit)
- [Metronome Docs: Disable true-up for a commit](https://docs.metronome.com/api-reference/credits-and-commits/disable-trueup-for-commit.md)
- [Metronome Docs: Set currencies and custom pricing units](https://docs.metronome.com/guides/pricing-packaging/make-pricing-changes/use-currency-custompricingunits)
- [Metronome Docs: Tax integrations](https://docs.metronome.com/integrations/tax-integrations)
- [Metronome Docs: Anrok](https://docs.metronome.com/integrations/tax-integrations/anrok)
- [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/)

Pricing is a commercial decision. **[Book lowob READ →](https://lowob.com/the-read/)**

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/stack/)
