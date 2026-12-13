# How to Pilot a Stablecoin Receivables Workflow With One Buyer

Source: https://lowob.com/research/stablecoin-receivables-single-buyer-pilot/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Distribution
Research checked: 2026-11-29

> Summary: Pilot stablecoin receivables with one buyer and one invoice pattern. Track three clocks: payment seen, invoice posted and cash usable. Steps and an exception test.

<section id="answer">

**Pilot stablecoin receivables with one buyer, one invoice pattern and a clear reason the current route is worth improving.** Track three separate moments: when the payment is seen, when finance posts it against the invoice, and when the cash is usable. Test one normal invoice and one with a missing reference.

</section>

**IN SHORT:** "The payment arrived" can mean three different things. Bank-linked services, such as the PNC and Coinbase offering that converts incoming USDC to dollars in a PNC account, keep receipts in an existing account. Compare net received, time to usable funds and manual work with today's route.

## Key facts

| | |
| --- | --- |
| Scope | One buyer, one invoice pattern |
| Three clocks | Payer acts, provider confirms, finance can use the cash |
| Test cases | One normal invoice, one missing reference |
| Compare | Net received, time to usable funds, reconciliation effort |
| Example service | PNC and Coinbase USDC-to-dollar deposits (confirm eligibility) |


![Key facts: Scope: One buyer, one invoice pattern; Three clocks: Payer acts, provider confirms, finance can use the cash; Test cases: One normal invoice, one missing reference](https://lowob.com/assets/research/batch-3/stablecoin-receivables-single-buyer-pilot.svg)

## How do you test accepting stablecoin payments?

We'd start with one buyer, one invoice pattern and a reason the current payment route is worth improving. When the finance team says the payment arrived, ask whether they mean that they saw a transfer, posted the invoice or can use the proceeds. Those are separate milestones. The last two are where a receivables pilot often earns its value.

PNC and Coinbase announced an example in which incoming USDC can be converted to dollars and deposited in a designated PNC account. That describes a specific service and eligibility should be confirmed with the provider. Use it to see how a bank can keep the corporate receipt in its existing account experience.

| Pilot step | Observation |
|---|---|
| Issue invoice | Both parties see the same reference and amount |
| Receive payment | Record confirmation, fees and supported route |
| Post to ledger | Match the payment to the invoice and identify differences |
| Verify usable cash | Record timing and support response for exceptions |

Test one straightforward invoice and one missing-reference case under the provider's approved process. Compare net received, time to usable funds and manual reconciliation with the current route. Expand after the finance owner confirms the full result and the exception owner can show what they did.

## What to check before you commit

**Separate the three clocks.** In the PNC example the bank's deposit leg is part of the announced product. Your test should record when the payer acts, when the provider confirms receipt and when finance can post and use the money. Close each clock against independent evidence. A blockchain confirmation, a provider confirmation and a bank statement answer different questions.

For a hypothetical $10,000 invoice, the finance owner should be able to connect the invoice reference to the amount received and explain any variance using approved fee and conversion records. Compare the actual time and manual work against the existing payment route. Add a bank-holiday or cutoff case only within a provider-approved test. An exchange-wide status update can't tell you whether your specific route meets a supplier deadline, so check availability route by route.

## What we'd do

1. Pick one buyer and one recurring invoice pattern where the current route has a real problem.
2. Agree the invoice reference and amount both sides will see.
3. Record payment confirmation, fees, posting to the ledger and when cash is usable, each against independent evidence.
4. Run a missing-reference case through the provider's approved process.
5. Expand only after finance confirms the full result and the exception owner shows how they resolved issues.

## Common questions

**Can businesses accept stablecoins and receive dollars?**
Some bank and provider services convert incoming stablecoins to dollars and deposit them in a business account. Confirm eligibility and terms with the provider.

**When is a stablecoin payment actually received?**
For finance, when it is posted against the invoice and the cash is usable, not when the transfer confirms onchain.

**What should a receivables pilot measure?**
Net amount received, time to usable funds and the manual reconciliation work, compared with your current route.

**What exception should we test first?**
A payment that arrives without the right invoice reference, since that is where reconciliation breaks.

## Next move

Pick the one customer whose payments cause your finance team the most work today, and map the three clocks for their last invoice.

Related: [Fintech go-to-market: trust and distribution](https://lowob.com/research/fintech-gtm-trust-distribution/)

## Sources

- [PNC announcement](https://pnc.mediaroom.com/2026-11-09-PNC-Bank-Launches-Incoming-Stablecoin-Payments-for-Corporate-and-Institutional-Banking-Clients)
- [Reuters via The Globe and Mail on Binance recovery](https://www.theglobeandmail.com/business/article-binance-withdrawals-reopen-after-crypto-platform-completes-recovery/)

*Written by Chris Wells, **lowob**.*
