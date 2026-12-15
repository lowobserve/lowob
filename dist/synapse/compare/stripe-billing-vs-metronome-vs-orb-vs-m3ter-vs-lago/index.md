# Stripe Billing vs Metronome vs Orb vs m3ter vs Lago: which should you use in 2027?

Source: https://lowob.com/synapse/compare/stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: Five usage-billing platforms for AI companies compared side by side: who owns each one, how each is priced, how they handle credits, commits and true-up, and which fits a UK company, from **lowob** SYNAPSE reviews.

## The short answer

This is five products from four owners. Stripe completed its acquisition of Metronome on January 14, 2026, so Stripe Billing versus Metronome is now a choice inside one company, and Stripe's documentation calls Metronome the recommended starting point for all new usage-based integrations. Adyen closed its acquisition of Orb on July 1, 2026, and Salesforce completed its acquisition of m3ter the same day. Lago is the one left with no acquirer found.

- **On Stripe, billing usage in arrears:** stay on Stripe Billing at 0.7% of billing volume.
- **Selling prepaid credits or annual commits, on Stripe:** Metronome, which documents real-time drawdown, true-up and ramps.
- **On Adyen, or wanting a choice of processor:** Orb, with commitments on its Enterprise plan.
- **Enterprise deals quoted in Salesforce:** m3ter, by quote only.
- **Open source, self-hosting or full control:** Lago.

Stripe is the **lowob** top pick for payments, subscriptions and usage metering, and Lago is the open-source pick, both in the **lowob** guide to [billing, pricing and payments](https://lowob.com/synapse/stack/billing-pricing-and-payments/). Metronome, Orb and m3ter are reviewed but are not picks.

## Stripe Billing vs Metronome vs Orb vs m3ter vs Lago: side by side

| | Stripe Billing | Metronome | Orb | m3ter | Lago |
|---|---|---|---|---|---|
| Category | Payments, subscriptions and usage metering | Usage billing for credits, commits and contracts | Usage billing and prepaid credits | Usage pricing, metering and rating for B2B | Open-source usage billing |
| **lowob** verdict | Top pick for payments, subscriptions and usage metering | Not a separate 2027 pick: it is the part of the Stripe pick to add when contracts include credits or commits | Not a 2027 pick: the event rate is unpublished, so the full cost can't be worked out before a quote | Not a 2027 pick: no published price, so the cost can't be capped before a quote | Open-source pick for usage billing you control |
| Owner | Stripe | Stripe (completed Jan 14, 2026) | Adyen (closed Jul 1, 2026) | Salesforce (completed Jul 1, 2026) | No acquisition found |
| Best for | Companies on Stripe billing usage in arrears, with no prepaid wallet. | Stripe customers selling prepaid credits, annual commits or ramped contracts. | Self-serve and hybrid AI products needing real-time credits, on Adyen or Stripe. | Mid-size and large B2B companies quoting in Salesforce. | Teams that want to self-host or control usage billing logic. |
| Pricing | Pay as you go 0.7% of Billing volume; annual plan from $620 a month (UK: £450). No event fee published. | Starter 0.8% of billing volume plus $0.04 per 1,000 events; Custom on request. | Business $6.00 per credit (about 0.60% of billing volume) plus unpublished event fees; 100 free credits; Enterprise custom. | Pricing on request. | Self-hosted free (AGPLv3); Launch 0.7% plus $20 per million events after one-time free allowances; Scale from 0.6%, $12,000 a year minimum. |
| Watch out for | Credits reconcile only at invoice time, so customers can overshoot; no commits or ramps. | Event fees; no Connect, Adaptive Pricing, Workflows or Stripe Dashboard support yet. | Event rate unpublished; commitments Enterprise only; zero balance doesn't stop usage by default. | No published prices; future inside Agentforce Revenue Management. | Self-hosting means owning revenue-critical code; real-time balance and commitments need a premium license; Launch is by request. |
| Notes | No monthly fee on pay as you go | Changed hands | Changed hands | Changed hands, Sales-led | Free tier, Open source |
| Website | [stripe.com/billing](https://stripe.com/billing) | [metronome.com](https://metronome.com) | [withorb.com](https://www.withorb.com) | [m3ter.com](https://www.m3ter.com) | [getlago.com](https://www.getlago.com) |
| Last reviewed | Dec 14, 2026 | Dec 14, 2026 | Dec 14, 2026 | Dec 14, 2026 | Dec 14, 2026 |

All prices checked December 14, 2026 on each vendor's pricing page, in USD unless marked, before tax and payment processing.

## Which to choose, by situation

| Situation | Choose | Why, from vendor docs | Watch out for |
|---|---|---|---|
| Early-stage usage pricing, billed in arrears | Stripe Billing | 0.7% pay as you go with no recurring fee; usage recording and alerts supported. Stripe says basic usage-based billing stays fully supported. | Credits apply only at invoice time. Move the day you sell a balance that must stop at zero. |
| Early-stage, self-serve with prepaid credits | Metronome Starter, Orb Business or Lago Launch | All three publish a self-serve price and document credits that draw down as usage arrives. | Metronome's event fee; Orb's unpublished event rate; Lago's real-time balance is premium and Launch is by request. |
| Prepaid credits and annual commits with drawdown and true-up | Metronome | Prepaid and postpaid commits, true-up invoices for shortfalls, recurring commits, rollover and ramps, all documented. | The Starter plan card doesn't list commits by plan; confirm which plan your terms need. |
| Enterprise contracts quoted in a CRM | m3ter (Salesforce), or Metronome Custom | m3ter documents Prepayments with drawdown and overage surcharges and a Salesforce connector. Metronome Custom adds Salesforce, NetSuite and cloud marketplace invoicing. Orb puts commitments, NetSuite and Salesforce on Enterprise. | All three end in a quote; m3ter publishes no prices at all. |
| Open source or self-hosting | Lago | The only one of the five with a self-hosted edition, free under AGPLv3; Enterprise runs in a VPC or on premises. | You own uptime of revenue-critical code. Minimum commitments and the real-time wallet balance need a premium license. |
| UK or EU VAT | Stripe Billing with Stripe Tax; Metronome through Stripe Tax; Orb through a tax provider | Stripe Tax collects UK VAT for UK-based businesses. Orb validates EU VAT IDs through VIES and applies provider-returned reverse charge. | No billing tool here files your VAT. Lago's built-in EU tax module is community-maintained and doesn't mention the UK; m3ter's pages read don't document tax. |
| Payments already on Adyen | Orb | Orb lists Adyen with automatic reconciliation on both plans, and Adyen plans a unified offering. | Ask what Adyen commits to on outside processors, and for how long. |

## Does Metronome support annual commits with drawdown and true-up?

Yes. Metronome's documentation, read December 14, 2026, covers all three.

- **Annual commit, paid up front or in installments.** A prepaid commit is paid in advance, either in one invoice or on an invoice schedule (Metronome's example splits a $10,000 commit into $4,000 and $6,000). Usage draws it down in real time, line item by line item, and usage past the balance shows as overage.
- **True-up.** A postpaid commit bills usage in arrears as it occurs. Metronome says "a true-up invoice gets issued if the actual spend falls short", on an invoice date that defaults to the contract end date. Its example: $9,000 spent against a $10,000 commit gives a $1,000 true-up. The true-up can be switched off per commit through the API.
- **Year-on-year terms.** Recurring commits issue a fresh commit with its own ledger each period, with settings for expiry, rollover and anchor date. On renewal, a rollover percentage carries part of the remaining balance forward. Ramps are supported.

Stripe's comparison table marks prepaid credits and drawdown, enterprise commits and minimums, and ramp schedules as supported on Metronome and not on basic Stripe Billing.

How the others compare on the same question:

| | Prepaid commit with drawdown | Shortfall true-up | Where it's documented |
|---|---|---|---|
| Stripe Billing (basic) | No; credit grants apply at invoice time | No commits or minimums | Stripe's comparison table |
| Metronome | Yes, real time | Yes, true-up invoice at contract end by default | Metronome docs; Stripe's table |
| Orb | Yes, prepaid commitments fund a credit pool | Yes, at term end or on a recurring cadence | Orb docs; Enterprise plan only |
| m3ter | Yes, Prepayments drawn down by usage and other charges | Minimum spend with an adjustment line; end-of-term treatment of unused prepayments not stated | m3ter docs |
| Lago | Wallets with prepaid credits | Minimum commitment with a true-up fee at the end of each billing period | Lago docs; premium license |

## Which suits a UK AI company?

Tax and currency rarely decide this on their own, because in every case but Stripe the billing tool hands tax to a separate engine. What decides it is where payments run and whether you sell prepaid credits or commits. From the vendors' own pages, read December 14, 2026:

- **Stripe Billing.** Priced for the UK at 0.7% pay as you go, or £450 a month on an annual plan covering up to £70,000 of monthly billing volume with 0.67% above that. Standard UK cards cost 1.5% + £0.20 and EU cards 2.5% + £0.20. Stripe Tax collects UK VAT when the business is UK-based; Tax Basic is 0.5% per transaction and Tax Complete starts at £70 a month on a one-year contract. Stripe's UK tax guide notes that domestic B2B sales are typically charged VAT even with a GB VAT number, and that UK businesses can use the non-Union OSS scheme for EU sales.
- **Metronome.** Supports GBP and EUR, one fiat currency per rate card. Tax runs through Stripe Tax, Anrok (connected through Stripe) or Avalara, and Metronome support has to switch tax application on.
- **Orb.** Multiple currencies with conversion rates. Tax through Anrok, Avalara, Numeral, Sphere or Stripe Tax (TaxJar is US sales tax only), with EU VAT IDs validated through VIES and reverse charge applied when the provider returns it.
- **m3ter.** Launched out of London (reported). Its integrations include Xero, QuickBooks, NetSuite, Stripe, Chargebee, Paddle and Salesforce. One organization currency sets the billing currency. The pages read don't document tax, so VAT comes from the invoicing or payments layer it feeds.
- **Lago.** Lago Cloud runs in the US or EU, or you self-host. Its EU taxes module validates VAT IDs through VIES and applies reverse charge, but Lago calls it community-maintained, covering "very basic European tax scenarios", and doesn't mention the UK. Lago recommends Anrok or Avalara for production.

**The verdict for a UK AI company:** on Stripe, start with Stripe Billing and Stripe Tax, and move to Metronome in GBP when you sell prepaid credits or annual commits. On Adyen, or when processor choice matters, look at Orb with a tax provider. Mid-size B2B with a Salesforce deal desk and Xero or NetSuite should price m3ter. If customer contracts require EU hosting or self-hosting, Lago, paired with Anrok or Avalara. None of the five is a merchant of record; a company that wants VAT taken off its hands entirely should look at a merchant of record in the same [category](https://lowob.com/synapse/stack/billing-pricing-and-payments/). This is product guidance, not tax advice.

## Choose each one if

**Choose Stripe Billing if** you already take payments on Stripe, bill usage in arrears and don't promise customers a balance that stops at zero.

**Choose Metronome if** you're on Stripe and sell prepaid credits, annual commits with true-up, ramps or dimensional pricing such as per-model token rates.

**Choose Orb if** you process payments on Adyen or want Adyen and Stripe both available, and you need real-time credit burn-down; budget for Enterprise if contracts carry commitments.

**Choose m3ter if** you're a mid-size or large B2B company whose sales team quotes in Salesforce and you're comfortable buying on a quote.

**Choose Lago if** you need open source, self-hosting, EU hosting or freedom from a payments or CRM owner, and you have engineers to run it.

## What each one is

**Stripe Billing.** Stripe's subscriptions, invoicing and basic usage-based billing, tied to Stripe payments, tax and revenue recognition. Stripe's documentation says its basic usage-based credits are "only reconciled at invoice time" and that customers "can exceed their balance during the cycle." [Read the review](https://lowob.com/synapse/tools/stripe/).

**Metronome.** Stripe's usage-billing platform for metering, rating, credits, commits and enterprise contracts. Stripe handles payment collection, tax and revenue recognition around it. [Read the review](https://lowob.com/synapse/tools/metronome/).

**Orb.** A usage-billing platform that deducts prepaid credits as events arrive and records them in an append-only ledger. Owned by Adyen, still sold under its own name. [Read the review](https://lowob.com/synapse/tools/orb/).

**m3ter.** A metering and rating platform for B2B usage pricing, owned by Salesforce and headed into Agentforce Revenue Management. [Read the review](https://lowob.com/synapse/tools/m3ter/).

**Lago.** An open-source billing platform for usage-based and hybrid pricing, with metering, invoicing and plan management you can host yourself or run on Lago Cloud. [Read the review](https://lowob.com/synapse/tools/lago/).

## Cost at $200,000 billed a month and 50 million events, compared

Seats don't set the price on any of these; billing volume and event count do. So the comparison uses the worked example from **lowob** RESEARCH: an AI company billing $200,000 a month ($2.4 million a year) across 50 million usage events a month. List prices only, before payment processing, tax, add-ons, implementation and discounts.

| Platform and plan | Monthly arithmetic | Annual list cost |
|---|---|---|
| Stripe Billing, pay as you go | 0.7% × $200,000 = $1,400. The pricing page states no event fee | $16,800 |
| Stripe Billing, annual plan | Starts at $620 a month for up to $100,000 of volume, 0.67% above. If those terms held: $620 + 0.67% × $100,000 = $1,290. Sold through sales, so get it quoted | about $15,480, indicative |
| Metronome Starter | 0.8% × $200,000 = $1,600, plus 50,000,000 ÷ 1,000 × $0.04 = $2,000. Total $3,600 | $43,200 |
| Orb Business | About 0.60% × $200,000 = $1,200, plus event ingestion at an unpublished rate | $14,400 plus event charges |
| m3ter | Not published | By quote |
| Lago Launch (cloud) | 0.7% × $200,000 = $1,400, plus 50 × $20 = $1,000 for events. Total $2,400 | $28,800 ($28,000 in year one after the one-time free $100,000 and 5 million events) |
| Lago Scale | From 0.6% × $200,000 = $1,200, above the $12,000 annual minimum; event rates by agreement | $14,400 plus events |
| Lago self-hosted | No license fee under AGPLv3 | $0 license; your infrastructure and staff time |

Two things move these numbers most. First, event fees: $24,000 of Metronome Starter's $43,200 is events, and pre-aggregating to 5 million events a month cuts Starter to $1,600 + $200 = $1,800 a month ($21,600 a year). Second, the line Stripe customers should ask about in writing: neither Stripe's nor Metronome's pricing page says whether Stripe Billing's fee also applies to volume invoiced through Metronome.

## Read the full reviews

- [Stripe review 2027](https://lowob.com/synapse/tools/stripe/)
- [Metronome review 2027](https://lowob.com/synapse/tools/metronome/)
- [Orb review 2027](https://lowob.com/synapse/tools/orb/)
- [m3ter review 2027](https://lowob.com/synapse/tools/m3ter/)
- [Lago review 2027](https://lowob.com/synapse/tools/lago/)
- [The best billing, pricing and payments tools for 2027](https://lowob.com/synapse/stack/billing-pricing-and-payments/)
- **lowob** RESEARCH: [Usage-Based Billing Platforms Compared](https://lowob.com/research/usage-based-billing-platforms/) and [AI Pricing and Billing Tools Going Into 2027](https://lowob.com/research/ai-pricing-and-billing-tools/)

## Common questions

**Did Stripe acquire Metronome?** Yes. Stripe's newsroom says it completed the acquisition on January 14, 2026, and Metronome's pricing page says "Metronome is now part of Stripe." Stripe has not disclosed a price. Stripe's documentation now calls Metronome the recommended starting point for all new usage-based integrations.

**Does Metronome support annual commits with drawdown and true-up?** Yes. Metronome's documentation describes prepaid commits, paid up front or in installments and drawn down by usage in real time, and postpaid commits, where a true-up invoice is issued if spend falls short, by default on the contract end date. Recurring commits cover yearly allotments, and a rollover percentage carries part of the balance into a renewal.

**Which billing platform suits a UK AI company?** It depends on where payments run and what you sell. On Stripe with postpaid usage, Stripe Billing plus Stripe Tax covers GBP pricing and UK VAT; add Metronome, which supports GBP rate cards, once you sell prepaid credits or commits. Orb suits Adyen users and validates EU VAT IDs through its tax providers. m3ter suits Salesforce-led B2B with Xero or NetSuite. Lago suits teams that need EU hosting or self-hosting, with a tax provider such as Anrok or Avalara.

**Which is cheapest?** On one worked example ($200,000 billed and 50 million events a month), list prices run from $16,800 a year (Stripe Billing pay as you go, no event fee published) to $43,200 (Metronome Starter). Orb's event fee and m3ter's prices are unpublished, so neither can be totaled. Lago self-hosted has no license fee.

**Is Orb still independent?** No. Adyen closed its acquisition of Orb on July 1, 2026. Orb says it runs as a stand-alone product and its pricing page lists Adyen and Stripe payment integrations.

**Is there an open-source option?** Lago. Its self-hosted edition is free under AGPLv3, and it is the only one of the five you can run in your own environment.

## Sources

- [Stripe: Stripe completes Metronome acquisition (January 14, 2026)](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)
- [Stripe Docs: Compare basic usage-based billing and Metronome](https://docs.stripe.com/billing/subscriptions/usage-based/compare-metronome)
- [Stripe: Billing pricing (US)](https://stripe.com/billing/pricing) and [UK](https://stripe.com/gb/billing/pricing)
- [Stripe: Pricing (UK)](https://stripe.com/gb/pricing)
- [Stripe Docs: Collect tax in the United Kingdom](https://docs.stripe.com/tax/supported-countries/europe/united-kingdom)
- [Metronome: Pricing](https://metronome.com/pricing)
- [Metronome Docs: Apply credits and commits to contracts](https://docs.metronome.com/guides/pricing-packaging/apply-credits-and-commits/create-a-pre-paid-commit)
- [Metronome Docs: Set currencies and custom pricing units](https://docs.metronome.com/guides/pricing-packaging/make-pricing-changes/use-currency-custompricingunits)
- [Metronome Docs: Anrok](https://docs.metronome.com/integrations/tax-integrations/anrok)
- [Orb: Pricing](https://www.withorb.com/pricing)
- [Adyen: Adyen closes Talon.One and Orb acquisitions (July 1, 2026)](https://www.adyen.com/press-and-media/adyen-closes-talonone-and-orb-acquisitions-announces-leadership-updates)
- [Orb Docs: Enterprise billing with Orb](https://docs.withorb.com/enterprise/enterprise-billing)
- [Orb Docs: Tax](https://docs.withorb.com/guides/integrations-and-exports/tax)
- [Salesforce: Salesforce signs definitive agreement to acquire m3ter (editor's note: completed July 1, 2026)](https://www.salesforce.com/news/stories/salesforce-signs-definitive-agreement-to-acquire-m3ter/)
- [m3ter: Pricing](https://www.m3ter.com/pricing)
- [m3ter Docs: Creating Prepayments for Accounts](https://docs.m3ter.com/guides/end-customer-accounts/creating-prepayments-for-accounts)
- [m3ter Docs: m3ter Integrations overview](https://docs.m3ter.com/guides/integrations/m3ter-integrations)
- [Lago: Pricing](https://www.getlago.com/pricing)
- [Lago Docs: Commitments](https://getlago.com/docs/guide/plans/commitment)
- [Lago Docs: Wallets and prepaid credits](https://getlago.com/docs/guide/wallet-and-prepaid-credits/overview)
- [Lago Docs: Lago EU taxes](https://getlago.com/docs/integrations/taxes/lago-eu-taxes)
- [**lowob** RESEARCH: Usage-Based Billing Platforms Compared](https://lowob.com/research/usage-based-billing-platforms/)

---

Pricing is a commercial decision. **[Book lowob READ →](https://lowob.com/the-read/)**

Reviews are editorial. Prices are checked on the vendor's own page and dated. List prices before tax, checked December 14, 2026. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-compare-stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago) Starting from $1,000, set by scope on a free one-hour consultation.
