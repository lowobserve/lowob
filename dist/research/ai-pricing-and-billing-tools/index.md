---
title: 'AI Pricing and Billing Tools in 2026: Who Owns What After the Metronome, Orb
  and m3ter Deals'
seoTitle: 'AI Pricing Tools 2026: Usage-Based Billing Software Compared'
slug: ai-pricing-and-billing-tools
description: Stripe bought Metronome, Adyen bought Orb, Salesforce bought m3ter. The
  usage-based billing tools AI companies use for credits, tokens and outcomes, and
  how to choose.
pillar: Revenue
type: comparison
primary_query: ai pricing tools
gsc_evidence: '''ai pricing tools'' 34 impressions at position 19; pricing cluster
  is the largest in the export (111 queries, 574 impressions, avg pos 42). No tools
  page yet.'
author: Chris Wells
status: published
dataAsOf: '2026-11-29'
related:
- /research/how-to-price-an-ai-product/
- /research/ai-credits-explained/
- /research/what-is-hybrid-pricing-for-ai/
- /research/ai-pricing-2027/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# AI Pricing and Billing Tools Going Into 2027: Who Owns What After the Metronome, Orb and m3ter Deals

*Updated 29 November 2026 · Next review: March 2027 · By Chris Wells*

**IN SHORT:** If you charge for AI by tokens, credits, tasks or outcomes, you need software that counts usage in real time and turns it into invoices. In 2026 the three best-known independent tools were all bought: Stripe bought Metronome, Adyen bought Orb and Salesforce bought m3ter. Lago is the main open-source option still independent. Pick based on where your payments and CRM already live, and on whether you sell credits and prepaid commits.

## Key facts

| Fact | As of | Source |
|---|---|---|
| Stripe completed its acquisition of Metronome on 14 January 2026 | Jan 2026 | [Stripe](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition) |
| Sacra reports the Metronome deal at about $1B; Metronome bills for OpenAI, Anthropic, Databricks and NVIDIA | 2026 | [Sacra](https://sacra.com/research/why-stripe-bought-metronome/) |
| Adyen completed its acquisition of Orb on 1 July 2026; Orb says it runs as a stand-alone product | Jul 2026 | [Adyen](https://www.adyen.com/en_GB/knowledge-hub/why-adyen-acquired-orb); [Orb](https://www.withorb.com/blog/usage-metering-billing-software) |
| Salesforce completed its acquisition of m3ter on 1 July 2026, folding it into Agentforce Revenue Management | Jul 2026 | [Orb](https://www.withorb.com/blog/m3ter-alternatives) |
| A 2026 PwC and m3ter study found 52% of 350+ software leaders run usage-based pricing in production | 2026 | [Orb, citing PwC/m3ter](https://www.withorb.com/blog/consumption-based-billing-software) |
| Hybrid seat-plus-usage was the largest pricing bucket (37%) in a 230+ company survey | Aug 2026 | [Enterprise DNA, on Growth Unhinged](https://enterprisedna.co/resources/ai-pulse/ai-pulse-2026-08-19-hybrid-seat-plus-credit-confirmed-as-the-market-s-actual-pri) |

![The meter got bought in 2026: Metronome to Stripe (Jan) 1; m3ter to Salesforce (Jul) 7; Orb to Adyen (Jul) 7.](/assets/research/charts/ai-pricing-and-billing-tools-1.svg)
*Chart: **lowob** RESEARCH. Source: Stripe; Orb; Adyen.*

## Why AI pricing needs different billing software

Classic subscription billing charges a fixed amount per seat per month. AI breaks that in two ways. First, each AI action costs you money to deliver, so heavy users can wipe out your margin on a flat plan. Second, the value often isn't tied to how many people log in. That's why most AI companies now use some mix of seats, usage, credits and outcomes (see [how to price an AI product](/research/how-to-price-an-ai-product/)).

To bill that way you need four things:

1. **Metering:** counting usage events (tokens, API calls, tasks, resolutions) as they happen.
2. **Rating:** applying your price rules (tiers, discounts, included credits, overages).
3. **Credits and commits:** prepaid balances that burn down, with alerts before they run out (see [AI credits explained](/research/ai-credits-explained/)).
4. **Invoicing and revenue reporting** that finance trusts.

## The tools, side by side

| Tool | Owner (Nov 2026) | Best for | Open source? | Watch out for |
|---|---|---|---|---|
| **Stripe Billing + Metronome** | Stripe | Companies already on Stripe payments; very high usage volume | No | Ties billing and payments to one provider |
| **Orb** | Adyen | Complex hybrid and usage pricing; teams wanting payment-provider choice | No | Check roadmap commitments after the acquisition |
| **m3ter** | Salesforce | Companies running quote-to-cash in Salesforce | No | Strongest inside Salesforce; less neutral outside it |
| **Lago** | Independent | Teams that want to self-host or avoid lock-in | Yes (open source core) | You run more of it yourself |
| **Chargebee** | Independent | Subscription-first companies adding usage | No | Usage features are an extension of a subscription core |
| **Zuora** | Independent (absorbed Togai earlier) | Large enterprises with complex finance needs | No | Heavier to implement |
| **Maxio** | Independent | Finance-led B2B SaaS teams | No | Less built for very high event volumes |

Ownership and positioning drawn from vendor statements and buyer guides listed in Sources; check each vendor's current terms before you sign.

If you already know this: the consolidation changes the build-vs-buy question. When your billing meter is owned by your payment processor or your CRM, switching either becomes harder. If independence matters to you, get a clause in the contract for export of raw usage events. Invoices alone won't let you rebuild history somewhere else.

## How to choose in four questions

1. **Where do your payments run?** If it's Stripe, Stripe Billing with Metronome is the path of least resistance. If it's Adyen, Orb. If you want to stay neutral, Lago or Chargebee.
2. **Where do deals get quoted?** If sales quotes complex contracts in Salesforce, m3ter inside Agentforce Revenue Management avoids a second system.
3. **How many events per second?** Millions of token events per second is an infrastructure problem. Most B2B AI products are far below that and don't need the heaviest option.
4. **Do you need credits and commits?** Most AI products end up selling prepaid credits. Confirm the tool handles burn-down, rollover rules, top-ups and alerts natively.

## What the tools won't do for you

Billing software charges whatever you configure. It won't tell you what to charge. The hard calls stay with you.

- **The value metric:** what unit of usage tracks what the customer gets (see [what is a value metric](/research/what-is-a-value-metric/)).
- **The margin floor:** your cost per task, so you know what price keeps you profitable (see [AI gross margin explained](/research/ai-gross-margin-explained/)).
- **Budget controls for customers:** buyers increasingly ask for spending caps and alerts. Bain notes that most "usage-based" AI pricing is really capacity pricing with overages, which buyers prefer because it's predictable ([Bain](https://www.bain.com/es-es/insights/ai-pricing-a-reality-check-on-effort-usage-and-outcomes/)).

## What we'd do

1. **Write your pricing on one page** before you look at tools: metric, tiers, included credits, overage rate.
2. **Count your events.** Estimate peak events per second and monthly volume.
3. **Shortlist two tools** based on where payments and CRM already live.
4. **Run a pilot on last month's real usage data** and compare the invoices to what you actually billed.
5. **Negotiate raw-event export** into the contract.

## Common questions

**What are AI pricing tools?**
Software that meters AI usage (tokens, credits, tasks, outcomes), applies your price rules and produces invoices. Examples include Stripe Billing with Metronome, Orb, m3ter, Lago and Chargebee.

**Who owns Metronome, Orb and m3ter now?**
Stripe completed its Metronome acquisition in January 2026. Adyen completed its Orb acquisition and Salesforce completed its m3ter acquisition on 1 July 2026.

**Is there an open-source usage-based billing tool?**
Yes. Lago is the best-known open-source option and can be self-hosted.

**Do I need usage-based billing software to sell AI credits?**
Past a handful of contracts, yes. Credits need real-time burn-down, alerts and overage handling that spreadsheets and basic subscription tools handle badly.

**What's the most common AI pricing model in 2026?**
Hybrid: a seat or platform fee plus usage or credits. One survey of 230+ software companies put hybrid at 37%, the largest single bucket, with pure outcome pricing far behind.

## Next move

Write down your three biggest customers' last-month usage and what you invoiced them. If you can't reconstruct the invoice from the usage, you need a meter before you need a new price.

## Changelog

- **29 Nov 2026:** First published, reflecting the 2026 Metronome, Orb and m3ter acquisitions.
- **Next review, Mar 2027:** check for further consolidation and new AI-native billing entrants.

## Sources

- [Stripe: Stripe completes Metronome acquisition](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)
- [Sacra: Why Stripe bought Metronome](https://sacra.com/research/why-stripe-bought-metronome/)
- [Adyen: Why Adyen acquired Orb](https://www.adyen.com/en_GB/knowledge-hub/why-adyen-acquired-orb)
- [Orb: Best usage metering and billing software in 2026](https://www.withorb.com/blog/usage-metering-billing-software)
- [Orb: m3ter alternatives](https://www.withorb.com/blog/m3ter-alternatives)
- [Orb: Consumption-based billing software (PwC/m3ter data)](https://www.withorb.com/blog/consumption-based-billing-software)
- [Chargebee: usage billing tools in 2026](https://www.chargebee.com/best-recurring-payment-system/index.html)
- [Enterprise DNA: hybrid pricing is the market's actual shape](https://enterprisedna.co/resources/ai-pulse/ai-pulse-2026-08-19-hybrid-seat-plus-credit-confirmed-as-the-market-s-actual-pri)
- [Bain: AI pricing, a reality check](https://www.bain.com/es-es/insights/ai-pricing-a-reality-check-on-effort-usage-and-outcomes/)
