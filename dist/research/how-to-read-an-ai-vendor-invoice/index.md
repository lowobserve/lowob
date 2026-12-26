# How to read an AI vendor invoice, line by line

Source: https://lowob.com/research/how-to-read-an-ai-vendor-invoice/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Revenue

> Summary: A sample AI vendor invoice read line by line: seats, prorations, credits, overage, true-ups and tax, the four lines that were wrong, and how to dispute them.

**An AI vendor invoice has six kinds of line: seats, prorations for mid-period seat changes, included credits, overage on credits used above the allowance, true-ups that settle commitments, and tax. Seats are billed ahead and usage is billed after, and the errors sit where the two meet: overage rates, rollover, double-counted true-ups and tax on the wrong users.**

**IN SHORT:** Read an AI invoice with the order form beside it, starting with the order form's unit, rate and commitment and then checking each invoice line against it. Seats and prorations rarely go wrong unless you've just cut seats, but overage, rollover, true-ups and tax often do, because they depend on terms and dates the billing system may not hold. In the sample below, four errors add $351.98 to a bill that should be $817.41.

## Key facts

| Fact | Detail | Source and date |
| --- | --- | --- |
| How prorations work | A credit for unused time on the old plan and a charge for remaining time on the new one, by default shown as two line items | Stripe documentation, accessed December 14, 2026 |
| Proration precision | Stripe calculates prorations "down to the second" by default | Stripe documentation, accessed December 14, 2026 |
| Proration credits | "Negative prorations aren't automatically refunded and positive prorations aren't immediately billed" | Stripe documentation, accessed December 14, 2026 |
| Usage isn't prorated | "Usage-based billing isn't subject to proration" | Stripe documentation, accessed December 14, 2026 |
| Overage billing | Above entitlement, "your rate is your contracted rate billed monthly in arrears" | Salesforce Agentforce pricing, accessed December 14, 2026 |
| Shortfall true-up | "True-up at term end if usage is below commitment" | Salesforce Agentforce pricing (Pre-Commit), accessed December 14, 2026; marked as not yet widely available |
| Removed seats | Claude Team gives no credit or refund for removed members; GitHub Copilot bills a removed seat to the end of the cycle | Anthropic and GitHub, as checked by **lowob** RESEARCH, December 13, 2026 |
| Tax on remote software | Taxable when sold to a New York purchaser; tax should follow the share of users located in New York | New York Tax Bulletin ST-128, updated October 16, 2026, accessed December 14, 2026 |

## What does a typical AI vendor invoice look like?

> **This invoice is a sample.** The vendor, the customer, the prices, the contract terms and the tax rate are invented to show how the lines work. To keep it easy to follow, it puts December's seats and December's usage on one invoice. When seats are billed ahead and usage is billed after, a real invoice can carry next month's seats beside last month's usage, so check the dates on each line before you compare them.

**Example AI Vendor, Inc.** · Invoice INV-SAMPLE-1226 · Billing period December 1 to 31, 2026 · Customer: Example Co. (annual Team plan, billed monthly)

The contract terms assumed for this sample: $30 per seat a month; 25 committed seats; 1,000 AI credits included per committed seat each month; overage at the committed rate of $0.010 per credit; one month of rollover for unused credits; a 10% annual-commitment discount on the committed seats; a quarterly true-up to peak seats, for seats not already billed. Sixty percent of users are in New York. The tax rate is 8%.

| Line | Description | Quantity | Rate | Amount |
| --- | --- | --- | --- | --- |
| A | Team plan seats, Dec 1 to 31 | 25 | $30.00 | $750.00 |
| B | Added seats, Dec 11 to 31 (21 of 31 days) | 3 | $30.00 × 21/31 | $60.97 |
| C | Removed seat, from Dec 21 | 1 | No credit under plan terms | $0.00 |
| D | Included AI credits (25 × 1,000) | 25,000 | Included | $0.00 |
| E | AI credit overage (31,400 used, 25,000 included) | 6,400 | $0.012 | $76.80 |
| F | Rollover credits from November | 2,000 | Not shown | Not applied |
| G | Q4 seat true-up, peak 28 against 25 committed, Oct to Dec | 3 × 3 months | $30.00 | $270.00 |
| H | Annual-commitment discount, 10% of line A |  |  | −$75.00 |
|  | **Subtotal** |  |  | **$1,082.77** |
| I | Sales tax, 8% of subtotal |  |  | $86.62 |
|  | **Total due** |  |  | **$1,169.39** |

*Chart: **lowob** RESEARCH. Source: the sample invoice in this guide; proration method from Stripe's documentation.*

## What is each line for?

### Line A: what are seats?

A seat is a paid right for one named user, and it's billed ahead, for the period about to start. Check the count against the order form and don't go by the number of people in the admin console. Those can differ, because removing a person from the console doesn't always lower the paid count.

### Line B: what is a proration?

A proration charges or credits part of a period when something changes mid-cycle. Here, 3 seats added on December 11 cover 21 of December's 31 days: 3 × $30 × 21 ÷ 31 = $60.97. Stripe's documentation gives the general pattern: a credit for unused time on the old plan and a charge for the remaining time on the new one. By default Stripe calculates prorations "down to the second", so a figure a few cents off a by-the-day calculation is not an error.

### Line C: why is there no credit for a removed seat?

Many plans don't credit removed seats. **lowob** RESEARCH found on December 13, 2026 that Claude Team gives no credit or refund for removed members, and that GitHub Copilot bills a removed seat to the end of the cycle. Even where a billing system creates a credit, Stripe notes that negative prorations "aren't automatically refunded", and they usually sit as a balance against the next invoice. So a $0.00 line is correct if the plan says so. The rules by vendor are in [how to cut AI seats before renewal](https://lowob.com/research/reduce-ai-seats-before-renewal/).

### Line D: what are included credits?

Included credits are the usage allowance that comes bundled with seats or a platform fee, which here is 1,000 per committed seat each month. They carry no charge, but the line sets the baseline that overage is counted from. Check that the number matches the committed seats and the order form, and whether added seats bring extra credits. [AI credits explained](https://lowob.com/research/ai-credits-explained/) covers how allowances are set.

### Line E: what is overage?

Overage is usage above the allowance, billed after the fact. Stripe notes that usage-based billing "isn't subject to proration", so overage is counted and not prorated. Salesforce's published terms are a useful benchmark, saying that above entitlement, "your rate is your contracted rate billed monthly in arrears". The rate on this line should match the order form, and here it doesn't. [AI credit overages explained](https://lowob.com/research/what-are-ai-credit-overages/) covers the mechanics.

### Line F: where did the rollover go?

Rollover carries unused credits into the next period, if the contract allows it. Many contracts don't, and **lowob** RESEARCH's [rollover rules for 12 vendors](https://lowob.com/research/do-ai-credits-roll-over/) show the range. When the contract does allow it, rolled-over credits should be used up before overage is counted. A missing rollover line is easy to miss, since it never shows as a charge and just inflates line E.

### Line G: what is a true-up?

A true-up settles the gap between what was committed and what was actually used. An upward true-up bills for seats or usage above the commitment, often quarterly or at the anniversary. A shortfall true-up bills for usage below a commitment. Salesforce's Pre-Commit plan, for example, has a "True-up at term end if usage is below commitment", though Salesforce still marks that plan as not yet widely available. Read which kind the contract has, what period it covers, and whether it excludes seats already billed through prorations.

### Line H: is the discount applied to the right lines?

Discounts are often scoped to particular lines: committed seats, one product, the first year. Check the scope in the order form. Stripe's documentation notes that its proration lines are marked as not discountable, and that discounts on invoices with both kinds of line "only apply" to the non-proration items. So a discount missing from line B may be how the system works, not an error. Check what the contract says.

### Line I: should tax be charged, and on what?

Whether AI software is taxed depends on the state and on where the users are. New York's bulletin says a license to remotely access software sold to a New York purchaser "is subject to state and local sales tax". Where users are both in and outside New York, the seller should collect tax on "the portion of the receipt attributable to the users located in New York". Other states have their own rules for the users outside New York, which is why the corrected line covers New York only.

## Worked example: what should this invoice have said?

Four errors show up when the lines are checked against the contract terms assumed above, on lines E, F, G and I.

| Line | Billed | Should be | Why | Difference |
| --- | --- | --- | --- | --- |
| E, overage rate | 6,400 × $0.012 |  | Contract rate is $0.010 |  |
| F, rollover | Not applied | 2,000 credits | One month of rollover allowed |  |
| E with F, corrected | $76.80 | (6,400 − 2,000) × $0.010 = $44.00 | Rate and rollover together | $32.80 |
| G, true-up | $270.00 | $0.00 | The 3 seats were added December 11 and already billed on line B; they weren't there in October or November | $270.00 |
| I, tax | 8% × $1,082.77 = $86.62 | 8% × 60% × $779.97 = $37.44 | Tax on the corrected subtotal, for the New York share of users only | $49.18 |

The corrected subtotal is $750.00 + $60.97 + $44.00 − $75.00 = $779.97. With New York tax of $37.44, the corrected total is $817.41. The invoice billed $1,169.39, so the difference is $1,169.39 − $817.41 = $351.98, or 43% more than the contract supports. Tax may still be owed in other states for the other 40% of users, which is why you raise the tax line's correction as a query and don't impose it as a number.

Lines A, B, C, D and H check out. That's typical, since seat lines are simple multiplication and the errors sit where contract terms meet usage and dates.

## Which five lines are most likely to be wrong?

The five most likely to be wrong depend on contract terms, dates or locations a billing system may not hold, so look at the overage rate, rollover and prepaid credits, true-ups, seat counts after a reduction, and tax. The credits-per-action table is worth a glance too. If the vendor changed how many credits an action consumes, overage grows without any rate on the invoice changing, which is why the **lowob** [credit negotiation guide](https://lowob.com/research/can-you-negotiate-ai-credits/) puts the credit definition first on its list of clauses to ask for.

## What should you dispute, and how?

Dispute any line where the amount billed differs from what the contract and the usage record support. Do it in writing, inside the dispute window in the contract, and one line at a time.

> Subject: Invoice INV-SAMPLE-1226: four lines to correct
>
> Hi [Name],
>
> We've checked invoice INV-SAMPLE-1226 against our order form dated [date]. Four lines need correcting, listed as three items:
>
> Line E/F: overage billed at $0.012 per credit on 6,400 credits. Our contracted rate is $0.010 (order form, section [x]), and our 2,000 November rollover credits weren't applied. Corrected: 4,400 x $0.010 = $44.00.
>
> Line G: the Q4 true-up bills 3 seats for October to December. Those seats were added on December 11 and are already billed on line B. Corrected: $0.00.
>
> Line I: tax is charged on the full subtotal. 60% of our users are in New York; our user locations are attached. Please recalculate on the corrected subtotal.
>
> Please send a corrected invoice or a credit note. We'll pay the undisputed amount by the due date.
>
> Thanks,
> [Name]

Three habits make disputes quick. Attach the evidence, meaning the order form clause, the usage export and the seat change confirmation. Pay the undisputed amount on time, so your account stays in good standing while the rest is settled. And log each correction, so your next renewal starts from the vendor's track record. The [renewal emails](https://lowob.com/research/ai-renewal-emails-that-get-a-better-price/) pick up from there, and [how to negotiate an AI software contract](https://lowob.com/research/how-to-negotiate-an-ai-software-contract/) has the clauses that make invoices checkable in the first place.

## Common questions

### What is a proration on a software invoice?

A proration on a software invoice is a charge or credit for part of a billing period, usually when seats or plans change mid-cycle. Stripe's documentation gives the standard pattern, which is a credit for unused time on the old plan and a charge for the remaining time on the new one. Stripe calculates prorations to the second by default and doesn't refund negative prorations automatically.

### Should sales tax be charged on AI software?

It depends on the state and where the users are. New York, for example, taxes remotely accessed software sold to New York purchasers, and says tax should follow the portion of the receipt attributable to users located in New York. Tax charged on the full invoice when many users are elsewhere is worth querying.

### How do I dispute a software invoice?

Do it in writing, within the dispute window in the contract, line by line. For each line, name it, the amount billed, the amount the contract supports and the clause or usage record behind it. Ask for a corrected invoice or a credit note, and offer to pay the undisputed amount on time so your account stays in good standing.

## Next move

Pull last month's invoice for your largest AI tool, along with the order form and the usage export. Check lines E, F, G and I against the contract, the same way as above, and if any line is off, send the dispute email before the window closes.

To have every AI tool, seat and usage bill checked at once, a **lowob** SYNAPSE audit covers each tool's owner, seats paid against seats used, and how usage is billed and capped. **lowob** SYNAPSE audit: starting from $1,000. A SYNAPSE review is also included with every **lowob** READ of all four functions booked by March 31, 2027.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

Starts with a free one-hour consultation.

## Sources

- [Prorations](https://docs.stripe.com/billing/subscriptions/prorations), Stripe documentation, accessed December 14, 2026. Billing platform documentation; describes Stripe's defaults, which other billing systems may not share.
- [Agentforce pricing](https://www.salesforce.com/agentforce/pricing/), Salesforce, accessed December 14, 2026. Vendor pricing page; source of the overage and Pre-Commit true-up terms; subject to change.
- [Tax Bulletin ST-128, Computer Software](https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/computer_software.htm), New York State Department of Taxation and Finance, issued August 5, 2014, updated October 16, 2026, accessed December 14, 2026. Informational bulletin; not tax advice.
- [How to cut AI seats before renewal: rules by vendor](https://lowob.com/research/reduce-ai-seats-before-renewal/), **lowob** RESEARCH, December 13, 2026, accessed December 14, 2026. Source of the Claude Team and GitHub Copilot removed-seat rules, each checked on the vendor's own page.
- [AI credit overages explained](https://lowob.com/research/what-are-ai-credit-overages/), **lowob** RESEARCH, accessed December 14, 2026.
- [Do AI credits roll over?](https://lowob.com/research/do-ai-credits-roll-over/), **lowob** RESEARCH, December 9, 2026, accessed December 14, 2026.
- [Can you negotiate AI credits?](https://lowob.com/research/can-you-negotiate-ai-credits/), **lowob** RESEARCH, updated December 8, 2026, accessed December 14, 2026.
- [**lowob** SYNAPSE](https://lowob.com/synapse/), live page, accessed December 14, 2026.

The invoice, its contract terms, its tax rate and the dispute email are invented by **lowob**. Nothing on this page is tax or legal advice.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to read an AI vendor invoice, line by line. **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-read-an-ai-vendor-invoice/](https://lowob.com/research/how-to-read-an-ai-vendor-invoice/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
