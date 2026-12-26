# What is a true-up in an AI contract? Definition and examples

Source: https://lowob.com/research/what-is-a-true-up-in-an-ai-contract/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Strategy

> Summary: A true-up compares usage with what was committed and bills the gap. Definitions, worked examples from Metronome, Lago and Salesforce, and what to write down.

**A true-up is a reconciliation at a set date in a contract: the vendor compares actual usage or seats with what the buyer committed to and bills the difference. In usage contracts that is usually a shortfall. Metronome's documentation shows a $10,000 commit with $9,000 spent producing a $1,000 true-up invoice.**

**IN SHORT:** A true-up is how a commitment gets enforced. The amount rarely surprises anyone, but the terms around it can, because cadence (annual or quarterly), whether the payment comes back as credit, what counts toward the commitment, and whether seats can go down as well as up all change the bill. Negotiate those before the discount.

The **lowob** guide to [minimum commits](https://lowob.com/research/what-is-a-minimum-commit/) covers commits and drawdown math, and it has a short section on the true-up. This piece goes further into the true-up itself, including the three kinds, how cadence changes the bill, and the contract wording.

## Key facts

| Fact | Detail | Source and date |
| --- | --- | --- |
| Metronome postpaid commit | Billed in arrears; a true-up invoice is issued if spend in the access period falls short. Example: $10,000 commit, $9,000 spent, $1,000 true-up | Metronome Docs, accessed Dec 14, 2026 |
| Salesforce Agentforce Pre-Commit | "No upfront payment," billed monthly in arrears, "true-up at term end if usage is below commitment." Salesforce marks it as not yet widely available (read Dec 23, 2026) | Salesforce Agentforce pricing, accessed Dec 14, 2026 |
| Lago minimum commitment | Assessed in arrears at the end of the billing period; example $120,000 annual minimum, $96,000 used, $24,000 true-up; premium license only | Lago Docs, accessed Dec 14, 2026 |
| Orb commitments | Postpaid commitments "true up any shortfall," once at term end or on a recurring cadence with prorated targets | Orb Docs, accessed Dec 14, 2026 |
| Azure commitment (MACC) | A missed commitment or milestone triggers a shortfall charge "in the form of an Azure prepayment credit"; alerts 90, 60 and 30 days before expiry | Microsoft Learn (updated Mar 20, 2026), accessed Dec 14, 2026 |
| Microsoft Enterprise Agreement | True-up is "an annual reconciliation process" for licenses added during the year; order due 30 to 60 days before the anniversary; three-year agreement | Microsoft Licensing, accessed Dec 14, 2026 |

## What does a true-up mean?

In plain words, a contract sets a number (dollars of usage, credits, seats), a date to check it, and a rule for the gap. The true-up is that check and the bill that follows.

You'll see three kinds in AI contracts:

1. **Shortfall true-up (usage commitments).** The buyer promised to spend at least a set amount. If actual usage falls short, the gap is billed. Metronome, Orb, Lago and Salesforce's Agentforce Pre-Commit all document this form.
2. **Seat or license true-up.** The buyer added users during the year without paying for each one at the time. At the anniversary, the vendor counts and bills the additions. Microsoft's Enterprise Agreement calls this "an annual inventory of products, services, users, and devices added during the year."
3. **Overage settlement.** Some contracts call the billing of usage above an allowance a true-up too. Salesforce, Microsoft and HubSpot all bill overage monthly in arrears instead. Salesforce says Flex Credit usage above entitlement is billed at "your contracted rate billed monthly in arrears," with no overage penalty.

It matters which way it runs. Overage costs you more when usage is high and a shortfall true-up costs you more when usage is low, so you can be hit by both in one year if usage spikes in one product and stalls in another.

## How is a shortfall true-up calculated?

It's subtraction: you take the eligible spend away from the commitment, and the gap is billed on the true-up date. These are the vendor examples:

| Example | Commitment | Eligible spend | True-up | Source |
| --- | --- | --- | --- | --- |
| Metronome postpaid commit | $10,000 | $9,000 | $1,000 | Metronome Docs |
| Lago annual minimum | $120,000 | $96,000 ($88,000 January to November, $8,000 December) | $24,000, so the closing invoice is $8,000 + $24,000 = $32,000 | Lago Docs |
| Azure MACC | Contract amount | Eligible invoiced spend | The remaining balance, issued as an Azure prepayment credit | Microsoft Learn |

Two details decide what goes on the "eligible spend" line, and they're where buyers get caught:

- **What counts.** Lago calculates the commitment on the pre-tax amount, before discounts, coupons or credits, and includes the subscription fee and usage fees. On Azure, consumption covered by Microsoft-issued credits doesn't count toward the commitment, and neither does consumption covered by a prepayment (though the prepayment purchase does). A buyer's own dashboard can show a commitment on track while the vendor's ledger shows it behind.
- **What the true-up buys.** On Azure, the shortfall comes back as prepayment credit, but Microsoft Learn adds that "consumption charges covered by shortfall credits don't accrue toward your MACC." So the credit has value, but it can't help you meet the next commitment.

## Worked example: does an annual or quarterly true-up cost more?

The same usage can produce very different bills depending on the cadence. Orb's documentation describes both options. One is a single true-up that "compares cumulative drawdown to the target and bills any gap," and the other is a recurring cadence where Orb "prorates the commitment target across the term and trues up at each boundary."

Illustrative composite, not a client. An AI company signs a postpaid $120,000 annual commit. Usage ramps through the year: $18,000 in Q1, $26,000 in Q2, $36,000 in Q3 and $40,000 in Q4, exactly $120,000 in total. Assume, as in [Orb's postpaid option without rollover](https://docs.withorb.com/enterprise/commitments), that usage is billed in full as it accrues and an earlier true-up isn't credited against later usage.

**Annual true-up:** usage of $120,000 meets the $120,000 commitment. True-up: $0. Total paid: $120,000.

**Quarterly true-up with prorated targets ($30,000 a quarter, cumulative):**

| Quarter | Usage billed | Cumulative target | Cumulative billed before true-up | True-up | Cumulative billed |
| --- | --- | --- | --- | --- | --- |
| Q1 | $18,000 | $30,000 | $18,000 | $12,000 | $30,000 |
| Q2 | $26,000 | $60,000 | $56,000 | $4,000 | $60,000 |
| Q3 | $36,000 | $90,000 | $96,000 | $0 | $96,000 |
| Q4 | $40,000 | $120,000 | $136,000 | $0 | $136,000 |

Total paid: $136,000 for $120,000 of usage. The quarterly cadence cost **$16,000** more, 13.3%, because the slow start was billed before the fast finish could cover it. If the contract credits early true-ups against later usage, the total falls back to $120,000, so that single sentence in the order form is worth $16,000 here.

*Chart: **lowob** RESEARCH. Illustrative composite; cadence options from Orb Docs, accessed December 14, 2026.*

## Worked example: what does a shortfall do to the unit price?

Salesforce's Agentforce Pre-Commit carries a "true-up at term end if usage is below commitment." As of December 23, 2026, Salesforce's page marked the option as not yet widely available, so ask whether you can get it. Salesforce lists Flex Credits at $500 per 100,000, or $0.005 a credit.

*Illustrative.* A company pre-commits to 2.5 million Flex Credits for a year, $12,500 at list. Its agent launch slips and it uses 1.8 million.

- Shortfall: 2,500,000 − 1,800,000 = 700,000 credits.
- True-up at list: 700,000 × $0.005 = $3,500 (assuming the true-up is priced at the committed rate; confirm this in the contract).
- Effective price: $12,500 ÷ 1,800,000 = about $0.0069 a credit, 39% above list.

Salesforce also states that unused Flex Credits don't roll over into later terms, so the 700,000 credits don't follow the company into year two. A discount for committing has to be larger than the share of the commitment left unused, or pay-as-you-go would have been cheaper. The [minimum commit guide](https://lowob.com/research/what-is-a-minimum-commit/) has the break-even table.

## How do seat true-ups work?

Seat true-ups run the other way, since they're there to catch growth. Under Microsoft's Enterprise Agreement, licenses added during the year are reconciled at the anniversary, at "pre-agreed terms and pricing," and the true-up order "is due 30 to 60 days prior to your Enrollment anniversary." The Enterprise Agreement is a three-year agreement.

The question to settle is whether a seat you add mid-year is billed for the full year or from the month it was added. Microsoft's guidance page doesn't say for true-up orders, so get it into the contract.

*Illustrative.* A team adds 30 seats of an AI assistant at $30 per user a month in month 8 of a 12-month term.

- Billed for the full year: 30 × $30 × 12 = $10,800.
- Prorated from month 8 (five months, months 8 to 12): 30 × $30 × 5 = $4,500.

The gap is $6,300 on one line item. The reverse right, a **true-down**, is rarer. Microsoft's guidance describes, for its Subscription Enrollment, "the ability to increase or decrease subscription counts on an annual basis", while the standard true-up language covers additions. With AI assistants, where idle seats are common, the true-down date can be worth more than the seat discount. The **lowob** guide to [cutting AI seats before renewal](https://lowob.com/research/reduce-ai-seats-before-renewal/) covers the audit.

## How do you negotiate a true-up?

The amount follows from the commitment, so your leverage is in the terms. These are roughly in order of value:

1. **Cadence.** Unless early usage is certain, go for a single true-up at term end instead of quarterly or monthly targets.
2. **Credit, not cash.** Ask for any shortfall to be issued as credit for future use, as Azure does, and ask how long that credit lasts.
3. **Creditable true-ups.** On a recurring cadence, ask for earlier true-up payments to count against later usage.
4. **Rollover.** Ask for part of an unused balance to carry into the renewal. Metronome supports a rollover percentage on renewal, so the tooling exists.
5. **A ramp.** Set a lower commitment in the first quarters that rises later, which matches how AI rollouts grow.
6. **Scope.** Have all products and models count, including ones launched during the term.
7. **Seat terms.** Prorated pricing for mid-term additions and a true-down date.
8. **Visibility.** Get monthly drawdown statements and alerts. Microsoft sends Azure commitment alerts 90, 60 and 30 days before expiry, so ask other vendors for the same.

The **lowob** guides to [negotiating an AI software contract](https://lowob.com/research/how-to-negotiate-an-ai-software-contract/) and [negotiating AI credits](https://lowob.com/research/can-you-negotiate-ai-credits/) have wording for the call.

Help-center pages change. Microsoft's own licensing guidance says that where it conflicts with the customer's agreement, the terms of the agreement control, so what counts is your order form.

## Common questions

### When does a true-up happen?

It happens when the contract says it does. Salesforce's Agentforce Pre-Commit has a true-up at term end. Orb supports one true-up at term end or a recurring cadence with prorated targets. Lago assesses a minimum commitment at the end of each billing period. Microsoft's Enterprise Agreement true-up order is due 30 to 60 days before the enrollment anniversary.

### Is a true-up the same as overage?

No. Overage is usage above an allowance, usually billed as it happens or monthly in arrears. A shortfall true-up is a charge for usage below a commitment, settled at the end of a period. Seat true-ups, as in Microsoft's Enterprise Agreement, reconcile the licenses added during the year.

### What is a true-down?

It's the reverse, a right to reduce licensed quantities at a set date, and it isn't automatic. Microsoft's Enterprise Agreement guidance describes adding licenses at true-up and, for its Subscription Enrollment, the ability to increase or decrease subscription counts annually.

## Next move

Find the true-up clause in your largest AI contract that's up for renewal in 2027 and write down four things, which are the date, the cadence, cash or credit, and what counts. If any of the four is missing, ask about that first. To see how billing platforms implement true-ups, read the [billing platform comparison](https://lowob.com/synapse/compare/stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago/).

A true-up is one clause in one contract. A **lowob** SYNAPSE audit lists every AI tool, seat and usage bill a company pays for, with each commitment, cap and notice date beside it. **lowob** SYNAPSE audit: starting from $1,000.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

Starts with a free one-hour consultation.

To model usage first, use the [AI credit cost calculator](https://lowob.com/research/ai-credit-cost-calculator/).

## Sources

- [Metronome Docs: Create a prepaid or postpaid commit](https://docs.metronome.com/guides/pricing-packaging/apply-credits-and-commits/create-a-pre-paid-commit), accessed December 14, 2026
- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/), accessed December 14, 2026
- [Lago Docs: Commitments](https://getlago.com/docs/guide/plans/commitment), accessed December 14, 2026
- [Orb Docs: Enterprise billing](https://docs.withorb.com/enterprise/enterprise-billing), accessed December 14, 2026
- [Orb Docs: Commitments](https://docs.withorb.com/enterprise/commitments), accessed December 14, 2026
- [Microsoft Learn: Track your Microsoft Azure Consumption Commitment (MACC)](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/track-consumption-commitment) (last updated March 20, 2026), accessed December 14, 2026
- [Microsoft Licensing: Enterprise Agreement guidance](https://www.microsoft.com/licensing/guidance/Enterprise-Agreement), accessed December 14, 2026
- [Microsoft Licensing: Copilot Studio licensing guidance](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio), accessed December 14, 2026
- [HubSpot Knowledge Base: Understand HubSpot Credits and billing](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing) (updated November 24, 2026), accessed December 14, 2026

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What is a true-up in an AI contract? Definition and examples. **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-a-true-up-in-an-ai-contract/](https://lowob.com/research/what-is-a-true-up-in-an-ai-contract/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
