# AI Pricing and Billing Tools Going Into 2027: Who Owns What After the Metronome, Orb and m3ter Deals

Source: https://lowob.com/research/ai-pricing-and-billing-tools/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Revenue

> Summary: Stripe bought Metronome, Adyen bought Orb, Salesforce bought m3ter. The usage-based billing tools AI companies use, and how to choose one.

*Updated December 23, 2026 · Next review: March 2027*

**IN SHORT:** If you charge for AI by tokens, credits, tasks or outcomes, you need software that counts usage in real time and turns it into invoices. Three well-known independent tools were bought in 2026, with Stripe taking Metronome, Adyen taking Orb and Salesforce taking m3ter, while Lago is an open-source option that's still independent. Start with the one that fits where your payments and CRM already live, which means Metronome for Stripe, Orb for Adyen and m3ter for Salesforce, and look at Lago if you'd rather host it yourself.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Stripe completed its acquisition of Metronome on January 14, 2026 | Jan 2026 | [Stripe](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition) |
| Sacra reports the Metronome deal at about $1B; Metronome bills for OpenAI, Anthropic, Databricks and NVIDIA | 2026 | [Sacra](https://sacra.com/research/why-stripe-bought-metronome/) |
| Adyen completed its acquisition of Orb on July 1, 2026; Orb says it runs as a stand-alone product | Jul 2026 | [Adyen](https://www.adyen.com/en_GB/knowledge-hub/why-adyen-acquired-orb); [Orb](https://www.withorb.com/blog/usage-metering-billing-software) |
| Salesforce completed its acquisition of m3ter on July 1, 2026, folding it into Agentforce Revenue Management | Jul 2026 | [Salesforce](https://salesforce.com/news/stories/salesforce-signs-definitive-agreement-to-acquire-m3ter/), [Orb](https://www.withorb.com/blog/m3ter-alternatives) |
| A 2026 PwC and m3ter study found 52% of 350+ software leaders run usage-based pricing in production | 2026 | [Orb, citing PwC/m3ter](https://www.withorb.com/blog/consumption-based-billing-software) |
| Hybrid pricing was the largest pricing bucket (37%) in a 230+ company survey | Apr to May 2026 | [Growth Unhinged](https://growthunhinged.com/p/the-state-of-b2b-monetization-in-2026) |

*Chart: **lowob** RESEARCH. Source: Stripe; Orb; Adyen.*

![Timeline of 2026 billing tool acquisitions: Stripe completed Metronome on January 14; Adyen closed Orb and Salesforce completed m3ter on July 1.](https://lowob.com/assets/research/charts/ai-pricing-and-billing-tools-1.svg)

Chart: **lowob** RESEARCH.

## Why AI pricing needs different billing software

Classic subscription billing charges a fixed amount per seat per month, and AI breaks that in two ways. Each AI action costs you money to deliver, so heavy users can wipe out your margin on a flat plan, and the value often isn't tied to how many people log in. That's why many AI companies now use some mix of seats, usage, credits and outcomes (see [how to price an AI product](https://lowob.com/research/how-to-price-an-ai-product/)).

To bill that way you need four things:

1. **Metering:** counting usage events (tokens, API calls, tasks, resolutions) as they happen.
2. **Rating:** applying your price rules (tiers, discounts, included credits, overages).
3. **Credits and commits:** prepaid balances that burn down, with alerts before they run out (see [AI credits explained](https://lowob.com/research/ai-credits-explained/)).
4. **Invoicing and revenue reporting** that finance trusts.

## The tools, side by side

| Tool | Owner (Nov 2026) | Best for | Open source? | Watch out for |
| --- | --- | --- | --- | --- |
| **Stripe Billing + Metronome** | Stripe | Companies already on Stripe payments; very high usage volume | No | Ties billing and payments to one provider |
| **Orb** | Adyen | Complex hybrid and usage pricing; teams wanting payment-provider choice | No | Check roadmap commitments after the acquisition |
| **m3ter** | Salesforce | Companies running quote-to-cash in Salesforce | No | Strongest inside Salesforce; less neutral outside it |
| **Lago** | Independent | Teams that want to self-host or avoid lock-in | Yes (open source core) | You run more of it yourself |
| **Chargebee** | Independent | Subscription-first companies adding usage | No | Usage features are an extension of a subscription core |
| **Zuora** | Silver Lake and GIC, private since February 2025 (absorbed Togai earlier) | Large enterprises with complex finance needs | No | Heavier to implement |
| **Maxio** | Not confirmed, so ask | Finance-led B2B SaaS teams | No | Less built for very high event volumes |

Ownership and positioning drawn from vendor statements and buyer guides listed in Sources; check each vendor's current terms before you sign.

If the basics are familiar, the thing to watch is that the consolidation changes the build-vs-buy question. When your payment processor or your CRM owns your billing meter, switching either one gets harder. If independence matters to you, get a clause in the contract that lets you export raw usage events, because invoices alone won't let you rebuild your history somewhere else.

Usage events can move the bill more than the percentage does. In **lowob**'s [billing platform comparison](https://lowob.com/research/usage-based-billing-platforms/), a company billing $200,000 a month on 50 million usage events would pay $16,800 a year at list price on Stripe Billing, $28,800 on Lago's cloud Launch plan and $43,200 on Metronome Starter, on prices checked December 13, 2026. Event fees are $24,000 of that Metronome figure, so work out whether you can send one event per request instead of one per token before you compare quotes. Orb doesn't print its event rate and m3ter publishes no prices, so you can't put a full number on either without talking to sales.

## How to choose in four questions

1. **Where do your payments run?** If it's Stripe, Stripe Billing with Metronome is the path of least resistance, and if it's Adyen, that's Orb. If you want to stay neutral, look at Lago or Chargebee.
2. **Where do deals get quoted?** If sales quotes complex contracts in Salesforce, m3ter inside Agentforce Revenue Management avoids a second system.
3. **How many events per second?** Millions of token events per second is an infrastructure problem, but most B2B AI products are far below that and don't need the heaviest option.
4. **Do you need credits and commits?** If you sell prepaid credits, or expect to, confirm the tool handles burn-down, rollover rules, top-ups and alerts natively. Basic Stripe Billing only applies credits when the invoice is finalized, so a customer can run past zero mid-cycle, and that's the point where you'd want Metronome, Orb or Lago instead, though Lago marks its real-time balance as a premium feature ([how each one handles credits](https://lowob.com/research/usage-based-billing-platforms/)).

## What the tools won't do for you

Billing software will charge whatever you configure, but it won't tell you what to charge. Those hard calls stay with you.

- **The value metric:** what unit of usage tracks what the customer gets (see [what is a value metric](https://lowob.com/research/what-is-a-value-metric/)).
- **The margin floor:** your cost per task, so you know what price keeps you profitable (see [AI gross margin explained](https://lowob.com/research/ai-gross-margin-explained/)).
- **Budget controls for customers:** give buyers spending caps and alerts, because most vendors sell prepaid commitments that can run out. Bain found about four in five vendors adding AI pricing choose capacity models, where the customer commits to an amount up front, over paying only for what's used ([Bain](https://www.bain.com/insights/ai-pricing-a-reality-check-on-effort-usage-and-outcomes/)).

## What lowob would do

1. **Write your pricing on one page** before you look at tools: metric, tiers, included credits, overage rate.
2. **Count your events.** Estimate peak events per second and monthly volume.
3. **Shortlist two tools** based on where payments and CRM already live.
4. **Run a pilot on last month's real usage data** and compare the invoices to what you actually billed.
5. **Negotiate raw-event export** into the contract.

## Common questions

**What are AI pricing tools?**
Software that meters AI usage (tokens, credits, tasks, outcomes), applies your price rules and produces invoices. Examples include Stripe Billing with Metronome, Orb, m3ter, Lago and Chargebee.

**Who owns Metronome, Orb and m3ter now?**
Stripe completed its Metronome acquisition in January 2026. Adyen completed its Orb acquisition and Salesforce completed its m3ter acquisition on July 1, 2026.

**Is there an open-source usage-based billing tool?** Yes. Lago is open source and can be self-hosted.

**Do I need usage-based billing software to sell AI credits?** Once you're past a handful of contracts, yes. Credits need real-time burn-down, alerts and overage handling, and spreadsheets and basic subscription tools handle those badly.

**What's the most common AI pricing model in 2026?**
Hybrid: a seat or platform fee plus usage or credits. One survey of 230+ software companies put hybrid at 37%, the largest single bucket, with pure outcome pricing far behind.

## Next move

Write down your three biggest customers' last-month usage and what you invoiced them. If you can't reconstruct the invoice from the usage, you need a meter before you need a new price.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Stripe: Stripe completes Metronome acquisition](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)
- [Salesforce: Salesforce signs definitive agreement to acquire m3ter, with a note that it closed July 1, 2026](https://salesforce.com/news/stories/salesforce-signs-definitive-agreement-to-acquire-m3ter/)
- [Business Wire: Silver Lake and GIC complete acquisition of Zuora](https://www.businesswire.com/news/home/20250213299888/en/Silver-Lake-and-GIC-Complete-Acquisition-of-Zuora)
- [Sacra: Why Stripe bought Metronome](https://sacra.com/research/why-stripe-bought-metronome/)
- [Adyen: Why Adyen acquired Orb](https://www.adyen.com/en_GB/knowledge-hub/why-adyen-acquired-orb)
- [Orb: Best usage metering and billing software in 2026](https://www.withorb.com/blog/usage-metering-billing-software)
- [Orb: m3ter alternatives](https://www.withorb.com/blog/m3ter-alternatives)
- [Orb: Consumption-based billing software (PwC/m3ter data)](https://www.withorb.com/blog/consumption-based-billing-software)
- [Chargebee: usage billing tools in 2026](https://www.chargebee.com/best-recurring-payment-system/index.html)
- [Growth Unhinged: The state of B2B monetization in 2026](https://growthunhinged.com/p/the-state-of-b2b-monetization-in-2026)
- [Bain: AI pricing, a reality check](https://www.bain.com/insights/ai-pricing-a-reality-check-on-effort-usage-and-outcomes/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). AI Pricing and Billing Tools Going Into 2027: Who Owns What After the Metronome, Orb and m3ter Deals. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/ai-pricing-and-billing-tools/](https://lowob.com/research/ai-pricing-and-billing-tools/)

BibTeX

```
@online{lowob2026aipricingandbillingtools,
  author  = {{lowob RESEARCH}},
  title   = {AI Pricing and Billing Tools Going Into 2027: Who Owns What After the Metronome, Orb and m3ter Deals},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/ai-pricing-and-billing-tools/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/ai-pricing-and-billing-tools/#figure-1](https://lowob.com/research/ai-pricing-and-billing-tools/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added list prices for one example workload and explained how basic Stripe Billing handles prepaid credits.
- December 23, 2026: Corrected Zuora's ownership (Silver Lake and GIC), marked Maxio's as not confirmed, and moved the m3ter, Bain and hybrid pricing figures to their original sources.
- Dec 9, 2026: Refocused for 2027 planning. Figures are unchanged and keep their original dates.
- Nov 30, 2026: First published.
- **Next review, Mar 2027:** check for further consolidation and new AI-native billing entrants.
