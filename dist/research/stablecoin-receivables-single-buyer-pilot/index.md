# How to Pilot a Stablecoin Receivables Workflow With One Buyer

Source: https://lowob.com/research/stablecoin-receivables-single-buyer-pilot/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Distribution

> Summary: Pilot stablecoin receivables with one buyer and one invoice pattern. Track three clocks: payment seen, invoice posted, cash usable. Steps and a test.

**Pilot stablecoin receivables with one buyer, one invoice pattern and a clear reason the current route is worth improving.** You'll want to track three separate moments, which are when the payment is seen, when finance posts it against the invoice, and when the cash is usable. Then test one normal invoice and one with a missing reference.

**IN SHORT:** "The payment arrived" can mean three different things. With bank-linked services, such as PNC's limited Coinbase-powered pilot that converts incoming USDC to dollars for eligible corporate clients, the receipt stays in an existing account. Compare net received, time to usable funds and manual work with the route you use today.

## Key facts

|  |  |
| --- | --- |
| Scope | One buyer, one invoice pattern |
| Three clocks | Payment seen, invoice posted, cash usable |
| Test cases | One normal invoice, one missing reference |
| Compare | Net received, time to usable funds, reconciliation effort |
| Example service | PNC and Coinbase USDC-to-dollar deposits (limited pilot, confirm eligibility) |

## How do you test accepting stablecoin payments?

Start with one buyer, one invoice pattern and a reason the current payment route is worth improving. When your finance team says the payment arrived, ask whether they mean they saw a transfer, posted the invoice or can use the proceeds. Those are separate milestones, and a faster transfer mostly helps with the first.

One example is from PNC and Coinbase, who announced on November 9, 2026 that eligible corporate and institutional clients can have incoming USDC converted to dollars and deposited in a designated PNC account ([PNC](https://pnc.mediaroom.com/2026-11-09-PNC-Bank-Launches-Incoming-Stablecoin-Payments-for-Corporate-and-Institutional-Banking-Clients)). It's a limited pilot, so confirm eligibility with the bank. It's a useful look at how a bank can keep the corporate receipt inside the account experience it already has.

| Pilot step | Observation |
| --- | --- |
| Issue invoice | Both parties see the same reference and amount |
| Receive payment | Record confirmation, fees and supported route |
| Post to ledger | Match the payment to the invoice and identify differences |
| Verify usable cash | Record timing and support response for exceptions |

Test one straightforward invoice and one missing-reference case under the provider's approved process, and compare net received, time to usable funds and manual reconciliation with your current route. Expand once the finance owner confirms the full result and the exception owner can show what they did.

## What to check before you commit

**Separate the three clocks.** Start timing when the payer acts, then record when the provider confirms the payment, when finance posts it against the invoice and when the money is usable. Check each one against independent evidence, since a blockchain confirmation, a provider confirmation and a bank statement answer different questions.

Take a hypothetical $10,000 invoice. The finance owner should be able to connect the invoice reference to the amount received and use approved fee and conversion records to explain any variance. Compare the actual time and manual work against the payment route you have now, and only add a bank-holiday or cutoff case within a provider-approved test. A provider's general status page can't tell you whether your specific route meets a supplier deadline, so check availability route by route.

Here's how the three clocks can read on that invoice, with made-up times. The payer acts at 10:00 on Monday, the provider confirms at 10:05, finance posts it at 2:30 in the afternoon because the reference was missing, and the cash is usable at 3:00. The transfer took five minutes and the whole receipt took five hours, and nearly four and a half of those went on matching the payment to an invoice. So the thing to fix first is getting the invoice number into the payment instruction, before you compare fees. A missing reference would hold up a wire too, so if that's where your current route loses its time, fix it before you pilot anything. If posting had taken ten minutes and the cash had landed the next day, the delay would sit in the conversion or the bank leg, and that's a question for the provider.

## What lowob would do

1. Pick one buyer and one recurring invoice pattern where the current route has a real problem.
2. Agree the invoice reference and amount both sides will see.
3. Record payment confirmation, fees, posting to the ledger and when cash is usable, each against independent evidence.
4. Run a missing-reference case through the provider's approved process.
5. Expand only after finance confirms the full result and the exception owner shows how they resolved issues.

## Common questions

### Can businesses accept stablecoins and receive dollars?

Yes, through bank and provider services that convert incoming stablecoins to dollars and deposit them in a business account. Not every business qualifies, so confirm eligibility and terms with the provider.

### When is a stablecoin payment actually received?

For finance, it's received when it's posted against the invoice and the cash is usable. An onchain confirmation comes earlier than that.

### What should a receivables pilot measure?

Measure net amount received, time to usable funds and the manual reconciliation work, and compare each with your current route.

### What exception should we test first?

Test a payment that arrives without the right invoice reference, since that's where reconciliation breaks.

## Next move

Pick the one customer whose payments cause your finance team the most work today, and map the three clocks for their last invoice.

Related: [Fintech go-to-market: trust and distribution](https://lowob.com/research/fintech-gtm-trust-distribution/)

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [PNC announcement](https://pnc.mediaroom.com/2026-11-09-PNC-Bank-Launches-Incoming-Stablecoin-Payments-for-Corporate-and-Institutional-Banking-Clients)

*Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Pilot a Stablecoin Receivables Workflow With One Buyer. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/stablecoin-receivables-single-buyer-pilot/](https://lowob.com/research/stablecoin-receivables-single-buyer-pilot/)

BibTeX

```
@online{lowob2026stablecoinreceivablessin,
  author  = {{lowob RESEARCH}},
  title   = {How to Pilot a Stablecoin Receivables Workflow With One Buyer},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/stablecoin-receivables-single-buyer-pilot/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Made the three clocks the same throughout: payment seen, invoice posted and cash usable.
- December 23, 2026: Made clear that PNC's Coinbase service is a limited pilot, and added a worked example of the three clocks.
- Nov 29, 2026: First published.

[Review my route to market](https://lowob.com/the-read/)
