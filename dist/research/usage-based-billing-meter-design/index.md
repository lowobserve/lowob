# Usage-Based Billing Starts With Deciding What to Count

Source: https://lowob.com/research/usage-based-billing-meter-design/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Revenue

> Summary: Define the billable event before choosing billing software. Deduplicate retries, keep an event ledger and run a shadow invoice. A worked overage example.

**Usage-based billing starts by defining one billable event the customer, finance and engineering all recognize, such as a completed document.** From there, deduplicate retries, keep a usage ledger, show customers the same usage they're billed for, and run a shadow invoice before you charge anyone.

**IN SHORT:** At $0.04 per document over a 1,000 allowance, 1,120 completions mean $4.80 of overage, and counting 75 retries makes it $7.80. Those are small sums, but they become sales problems when procurement can't reproduce the invoice.

## Key facts

|  |  |
| --- | --- |
| Billable event | One the customer recognizes, e.g. a completed document |
| Example overage | $4.80 for 1,120 completions on a 1,000 allowance |
| With retries counted | $7.80 |
| Layers | Product, meter, billing, customer view |
| Test | Shadow invoices for basic, heavy and custom accounts |

## How should you design usage-based billing?

Say a customer uploads a document, it times out twice and then finally processes. The infrastructure sees three attempts but the customer sees one result, so if you're charging for completed documents, there should be one billable event everyone can recognize.

At $0.04 per additional document on a 1,000-document allowance, 1,120 completions produce $4.80 in overage, and if you count another 75 retries the bill becomes $7.80. The dollar difference is small here, but it becomes a sales problem the first time procurement asks you to reproduce the invoice and nobody can.

| Layer | Decision to make | How to prove it |
| --- | --- | --- |
| Product | Precisely when a document counts | Test retries, failures and duplicate uploads |
| Meter | Who owns aggregation and corrections | Replay the same event and check one charge |
| Billing | How caps, tiers and invoice cutoff work | Rebuild a statement from the event ledger |
| Customer view | What usage the customer sees and when | Compare their view with the invoice |

As of December 2026, Stripe owns Metronome ([it completed the deal in January](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)) and [its documentation](https://docs.stripe.com/billing/subscriptions/usage-based) recommends it for new usage-based billing integrations, while Stripe's basic meters stay supported for existing ones. Either way, choose the tool by whether it can explain custom contracts, aggregation rules and corrections cleanly to the customer and to finance. Decide separately what happens to product access when someone corrects past usage.

Metronome says OpenAI moved from homegrown billing to automated tooling with usage visible to customers. A much smaller business can ask the same useful question, which is whether the customer, finance and the person who emitted the event can all identify what was charged.

Before going live, run a shadow invoice for a basic account, a heavy user and one custom deal, with late events and retries included. Then give someone outside engineering the signed terms and event export and have them reproduce the total.

## Where usage billing goes wrong

- **Retries and timeouts billed** as separate usage.
- **Late events** landing after the invoice cutoff.
- **Corrections** that change the bill but not product access, or the reverse.
- **Customer dashboards** that show different numbers from the invoice.

Late events are the ones to settle in writing before you launch. Say 30 of those 1,120 completions arrive after the invoice closes. The bill goes out at 1,090 completions, or $3.60 of overage, and the other $1.20 needs somewhere to go. If you roll those 30 into next month they use up next month's allowance, so a customer who stays well under 1,000 never pays for them and one who's already over pays the full $1.20. Neither is wrong, but the customer should be able to find the rule in the contract. Check what your billing system does by default too. On Stripe, an event that arrives after an invoice finalizes [may show in the meter summary](https://lowob.com/research/usage-based-billing-platforms/) without updating that invoice or the next one.

## What lowob would do

1. Write exactly when a unit counts, and test retries, failures and duplicate uploads.
2. Decide who owns aggregation and corrections.
3. Set how caps, tiers and invoice cutoff work, and rebuild a statement from the ledger.
4. Show customers the same usage the invoice uses.
5. Run shadow invoices and have someone outside engineering reproduce one.

## Common questions

### What is a billable event?

The specific action you charge for, defined so the customer, finance and engineering would all count it the same way.

### Do I need dedicated usage billing software?

Not always. If you bill in arrears and don't sell prepaid credits or signed commitments, the billing system you already have may be enough, as long as it can explain contracts, aggregation and corrections. Stripe recommends Metronome for new integrations, and **lowob**'s [comparison of usage-based billing platforms](https://lowob.com/research/usage-based-billing-platforms/) covers when it makes sense to move and what each one costs.

### How do I handle retries in usage billing?

Deduplicate them, so that one result for the customer means one charge.

### What is a shadow invoice?

It's a bill you calculate but don't send, so you can check the numbers before going live.

## Next move

Give someone in finance your contract terms and one account's event export, and ask them to reproduce last month's bill.

Related: [What is usage-based pricing for AI?](https://lowob.com/research/what-is-usage-based-pricing-for-ai/)

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Metronome customer story, OpenAI](https://metronome.com/customer-stories/open-ai)
- [Stripe usage-based billing](https://stripe.com/billing/features)
- [Stripe meters](https://docs.stripe.com/billing/subscriptions/usage-based)
- [Stripe completes Metronome acquisition](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition), January 14, 2026

*Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Usage-Based Billing Starts With Deciding What to Count. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/usage-based-billing-meter-design/](https://lowob.com/research/usage-based-billing-meter-design/)

BibTeX

```
@online{lowob2026usagebasedbillingmeterde,
  author  = {{lowob RESEARCH}},
  title   = {Usage-Based Billing Starts With Deciding What to Count},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/usage-based-billing-meter-design/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of late events and a direct answer on when you need dedicated billing software.
- December 23, 2026: Added the source and date for Stripe's purchase of Metronome.
- Nov 29, 2026: First published.

[Review my usage-to-invoice design](https://lowob.com/the-read/)
