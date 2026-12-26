# Prepaid commits and drawdown, explained with a worked example

Source: https://lowob.com/research/prepaid-commits-and-drawdown-explained/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Strategy

> Summary: Prepaid vs postpaid commits, drawdown, rollover and ramps, with worked examples from Microsoft's pre-purchase plan, m3ter and Metronome, and what to ask first.

**A prepaid commit is money paid to a vendor in advance for usage over a term, and drawdown is that usage reducing the balance. A postpaid commit bills usage as it happens and charges any shortfall at the end. Either way, unused balance is usually lost unless the contract says it rolls over, so the buyer carries the risk of guessing next year's usage wrong.**

**IN SHORT:** Vendors lead with the discount, but prepaying only saves money if usage reaches at least (1 minus the discount) of the commit, which is 95% for Microsoft's smallest Copilot Credit pre-purchase tier at 5% off. Three quieter terms decide the bill, so get them in writing first: what draws the balance down, what happens to whatever is left, and whether the commitment ramps.

## Key facts

| Fact | Detail | Source and date |
| --- | --- | --- |
| Prepaid vs postpaid | Prepaid commits are paid in advance; postpaid commits are paid in arrears, with a true-up invoice if spend falls short | Metronome Docs, accessed Dec 14, 2026 |
| Installments | A prepaid commit can be invoiced in parts; Metronome's example splits $10,000 into $4,000 and $6,000 | Metronome Docs, accessed Dec 14, 2026 |
| Real-time vs invoice-time | Stripe's basic usage billing reconciles credits "only at invoice time," so customers can exceed their balance; Metronome draws down in real time | Stripe Docs, accessed Dec 14, 2026 |
| m3ter Prepayment | "Payable regardless of the actual usage"; usage past it is billed as overage, with an optional surcharge | m3ter Docs, accessed Dec 14, 2026 |
| Microsoft Copilot Credit Pre-Purchase Plan | One-year, paid upfront; $1 commit unit = 100 credits; 5% off (3,000 units for $2,850) up to 20% off (3,000,000 for $2,400,000); unused units expire | Microsoft Licensing, accessed Dec 23, 2026 |
| Salesforce Agentforce | Pre-Purchase: pay upfront for the term. Pre-Commit: no upfront payment, billed monthly in arrears, true-up at term end, and marked as not yet widely available. Unused Flex Credits don't roll over | Salesforce Agentforce pricing, accessed Dec 23, 2026 |
| Unused balance options | Orb: forfeit at the end of each grant period, roll over until the end of the commitment, or expire a set time after each grant | Orb Docs, accessed Dec 14, 2026 |

The **lowob** guide to [minimum commits](https://lowob.com/research/what-is-a-minimum-commit/) covers commits in general and the break-even rule. This piece is the buyer's view of the prepaid form, with the mechanics a contract usually leaves vague.

## What is the difference between a prepaid and a postpaid commit?

Both are promises to spend at least a set amount over a term, and they differ in when the cash moves and when the gap gets settled.

|  | Prepaid commit | Postpaid commit |
| --- | --- | --- |
| When cash leaves | Up front, or on an installment schedule | As usage is billed, monthly in arrears |
| How usage is billed | Drawn down from the balance | Invoiced as it happens |
| If usage falls short | Unused balance expires, unless rollover applies | A true-up invoice for the gap |
| If usage runs over | Billed as overage at the contract's rate | Billed as usage at the contract's rate |
| Vendor examples | Salesforce Pre-Purchase; Microsoft Copilot Credit Pre-Purchase Plan; Metronome and Orb prepaid commits; m3ter Prepayments | Salesforce Pre-Commit; Metronome and Orb postpaid commits |

Metronome's documentation puts it simply: both are an agreement by a customer "to spend or use an amount over a period of time." Prepaid is paid in advance, postpaid in arrears. m3ter says its Prepayment amount "is understood as payable regardless of the actual usage."

A shortfall costs the same either way. What changes is cash flow and timing. A prepaid buyer finds out about a shortfall by watching a balance that won't empty, while a postpaid buyer finds out from the [true-up](https://lowob.com/research/what-is-a-true-up-in-an-ai-contract/) invoice.

## How does drawdown work?

Every eligible charge is subtracted from the balance, and a few details change the bill:

- **When it's subtracted.** Stripe's comparison says credits on its basic usage billing are "only reconciled at invoice time. Customers can exceed their balance during the cycle." Metronome, which Stripe now calls its "primary usage-based billing platform," supports prepaid credits and drawdown, where usage reduces the balance in real time. Real-time drawdown is what lets a vendor stop service, or warn, the moment a balance hits zero.
- **What draws it down.** m3ter lets a vendor limit drawdown to chosen products or charge types (usage, standing charges, minimum spend and others), and if that's left empty, any charge counts. A buyer should know whether the subscription fee or only usage comes out of the prepaid balance.
- **What happens at zero.** Metronome shows usage not covered by a commit as a separate "Overage" line. Orb says prepaid usage beyond the pool "is billed as regular usage at each price's own rate." m3ter lets the vendor add an overage surcharge.

m3ter's documentation gives a worked case: a $15,000 Prepayment paid as $1,250 a month, with a 1% overage surcharge. In a month where usage runs $3,400 past the balance, the surcharge makes it $3,434, and the bill is $1,250 + $3,434 = $4,684. The installment keeps coming even after the balance is gone.

## Worked example: prepay, packs or pay as you go?

Microsoft sells Copilot Credits three ways, and the comparison shows how a prepaid commit behaves against real usage. From Microsoft's licensing guidance, accessed December 23, 2026:

- **Pay as you go:** $0.01 per credit, billed in arrears.
- **Capacity packs:** 25,000 credits for $200 a month, billed annually; "unused credits do not roll over to the next month."
- **Pre-Purchase Plan:** one year, paid up front. Each Copilot Credit Commit Unit is $1 and converts to 100 credits; the smallest tier is 3,000 units for $2,850 (5% off). Unused units expire at the end of the term.

*Illustrative.* A company's agents use 300,000 credits a year, but unevenly: 15,000 a month for six months and 35,000 a month for the other six.

| Option | Arithmetic | Annual cost | Credits wasted |
| --- | --- | --- | --- |
| Pay as you go | 300,000 × $0.01 | $3,000 | 0 |
| One pack a month | 12 × $200 = $2,400, plus 6 × 10,000 over × $0.01 = $600 | $3,000 | 60,000 (6 × 10,000 unused in quiet months) |
| Pre-Purchase Plan | 3,000 units = 300,000 credits | $2,850 | 0 |

The prepaid pool wins here because it lasts the year, so quiet months and busy months average out, while unused pack credit expires every month. If usage were a steady 25,000 credits a month it would go the other way, since one pack a month covers all 300,000 credits for $2,400, which is $450 less than the pool. Now cut usage to 240,000 credits:

| Option | Annual cost | Effective price per credit |
| --- | --- | --- |
| Pay as you go | 240,000 × $0.01 = $2,400 | $0.0100 |
| Pre-Purchase Plan | $2,850 (60,000 credits expire) | $2,850 ÷ 240,000 = $0.0119 |

At 80% usage the prepaid commit costs $450 more than paying as it goes. One pack a month doesn't beat pay as you go either, because twelve packs are already $2,400 before any overage. The break-even rule is that a prepaid commit saves money only if usage reaches (1 − discount) of the pool. At 5% off that's 95%, and at Microsoft's top 20% tier it's 80%.

*Chart: **lowob** RESEARCH. Source: Microsoft Copilot Studio licensing guidance, accessed December 14, 2026. Illustrative usage. Above 100%, Microsoft says billing can switch to pay as you go or more pre-purchase plans can be bought.*

## What happens to an unused prepaid balance?

By default, an unused prepaid balance is usually lost. Microsoft's commit units expire at the end of the annual term, and Salesforce's Flex Credits don't roll over into later terms. The billing platforms vendors use show what's possible when a contract asks for more:

- **Orb** lets a vendor forfeit unused credits "at the end of each grant period," roll them over "until the end of the commitment," or expire them a set time after each grant.
- **Metronome** sets rollover as a percentage of the balance carried into a renewal contract, and supports recurring commits that issue a fresh balance with its own ledger each period.

*Illustrative composite, not a client.* A company prepays a $120,000 annual commit with an AI platform, invoiced as $60,000 on January 1 and $60,000 on July 1. Usage runs $7,000 a month in Q1, $9,000 in Q2, $10,000 in Q3 and $8,000 in Q4.

| Quarter | Usage | Balance remaining |
| --- | --- | --- |
| Q1 | $21,000 | $99,000 |
| Q2 | $27,000 | $72,000 |
| Q3 | $30,000 | $42,000 |
| Q4 | $24,000 | $18,000 |

The year ends with $18,000 unused, 15% of the commit. With no rollover, the company paid $120,000 for $102,000 of usage, an effective 17.6% premium on every dollar used. With a rollover term capped at 10% of the original commit, $12,000 carries into the renewal and $6,000 is forfeited. Because nothing in the vendor's default terms requires rollover, the cap is a negotiated number.

## What is a ramped commit, and when does it help?

A ramp is a commitment that rises over the contract. Stripe defines ramp schedules as committed usage that "scales up incrementally over the contract period," starting low and rising, and lists ramps among the features Metronome supports and its basic billing doesn't.

*Illustrative.* A two-year AI contract worth $240,000 in total. Usage turns out to be $102,000 in year one and $150,000 in year two. Assume usage above the commit is billed at the committed rate and unused balance doesn't roll over.

|  | Flat: $120,000 a year | Ramp: $90,000, then $150,000 |
| --- | --- | --- |
| Year 1 | $120,000 paid, $18,000 unused | $90,000 + $12,000 overage = $102,000 |
| Year 2 | $120,000 + $30,000 overage = $150,000 | $150,000, fully used |
| Two-year total | $270,000 | $252,000 |

Same vendor, same usage, same total commitment: the ramp saves $18,000, exactly the year-one shortfall. AI rollouts can start slowly while pilots, security review and training get done, so price a ramp against the discount before you choose. Here, the $18,000 it saves is 7.5% of the $240,000 commitment.

## Which billing tools handle prepaid commits?

If you're a founder selling AI with prepaid commits rather than buying them, your billing system has to support real-time drawdown, installments, rollover and ramps. Stripe's documentation says companies that need "prepaid credits or credit burndown" or "enterprise contracts, commits, or ramp schedules" should use Metronome rather than basic Stripe usage billing. The **lowob** SYNAPSE comparison of [Stripe Billing vs Metronome vs Orb vs m3ter vs Lago](https://lowob.com/synapse/compare/stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago/) sets out which platform documents which feature and what each costs on one worked example. There are also full reviews of [Metronome](https://lowob.com/synapse/tools/metronome/), [Orb](https://lowob.com/synapse/tools/orb/) and [m3ter](https://lowob.com/synapse/tools/m3ter/).

## Common questions

### What is the difference between a prepaid and a postpaid commit?

It comes down to when the cash moves and when the reconciliation happens. A prepaid commit is paid up front and drawn down, and unused balance is usually lost unless the contract allows rollover. A postpaid commit is billed in arrears as usage happens, and any shortfall is billed as a true-up, which is how Salesforce describes Agentforce Pre-Commit, at term end.

### Do prepaid commits roll over?

Only if the contract says so. Microsoft says unused Copilot Credit Commit Units expire at the end of the annual term. Orb offers forfeiting at the end of each grant period, rolling over until the end of the commitment, or expiring a set time after each grant. Metronome supports a rollover percentage on renewal.

### What is a ramped commit?

It's a commitment that starts lower and rises over the contract. Stripe defines ramp schedules as committed usage that scales up incrementally over the contract period. Ramps suit rollouts where you expect usage in the first quarters to be well below the run rate later.

## Next move

Take the last three months of usage with the vendor offering a prepaid deal, multiply the slowest month by 12, and compare it with (1 − discount) × the commit. If the slow-month figure falls short, ask for a ramp or rollover before discussing price.

A prepaid deal is one line in a stack of AI contracts. A **lowob** SYNAPSE audit lists every tool, seat and usage bill, with how each is metered and capped, before anything is prepaid. **lowob** SYNAPSE audit: starting from $1,000.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

Starts with a free one-hour consultation.

To run the numbers first, use the [AI credit cost calculator](https://lowob.com/research/ai-credit-cost-calculator/).

## Sources

- [Metronome Docs: Create a prepaid or postpaid commit](https://docs.metronome.com/guides/pricing-packaging/apply-credits-and-commits/create-a-pre-paid-commit), accessed December 14, 2026
- [Stripe Docs: Compare basic usage-based billing and Metronome](https://docs.stripe.com/billing/subscriptions/usage-based/compare-metronome), accessed December 14, 2026
- [m3ter Docs: Creating Prepayments for Accounts](https://docs.m3ter.com/guides/end-customer-accounts/creating-prepayments-for-accounts), accessed December 14, 2026
- [Orb Docs: Commitments](https://docs.withorb.com/enterprise/commitments), accessed December 14, 2026
- [Orb Docs: Enterprise billing](https://docs.withorb.com/enterprise/enterprise-billing), accessed December 14, 2026
- [Microsoft Licensing: Copilot Studio licensing guidance](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio), accessed December 23, 2026
- [Microsoft: Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio), accessed December 14, 2026
- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/), accessed December 23, 2026

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Prepaid commits and drawdown, explained with a worked example. **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/prepaid-commits-and-drawdown-explained/](https://lowob.com/research/prepaid-commits-and-drawdown-explained/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
