# Discount Governance

Source: https://lowob.com/research/discount-governance/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-29
Updated: 2026-12-23
Function: Revenue

> Summary: Small discounts carry outsized profit effects. How to set discount bands, approval rights and give-get rules, and how to learn from every exception granted.

Discount governance is the set of rules that decides who may offer what discount, in exchange for what, and how the decision is recorded. It matters because price changes have an outsized effect on profit, and the classic Harvard Business Review analysis found that a 1% improvement in realized price lifted operating profit by 11.1% for an average large firm, against 3.3% for a 1% rise in volume. If all you have is an approval chain, it slows deals down without teaching anyone anything. A working system sets discount bands, attaches a trade to every concession, rules within a stated time and records the reason, so you can review the pattern of exceptions and improve the bands.

Discounting is one of the most frequent commercial decisions a firm makes, and one of the least examined. A seller asks for 15% to close by quarter end, and a manager approves it because the forecast needs the deal. Nobody records why, and a year later nobody checks whether the customer renewed at the discounted price or the list price.

[Part 4 of this series](https://lowob.com/research/pricing-architecture-for-services-firms/) covered pricing architecture, meaning how list prices, packages and terms are set. This piece picks up after that, with how a firm decides, deal by deal, how far to move from the price it set. The explainer on [deal desks](https://lowob.com/research/what-is-a-deal-desk/) covers the team that often runs this process, while this piece covers the rules that team runs.

## Why small discounts matter more than they look

The figures are old, but the arithmetic still works the same way. In "Managing Price, Gaining Profit", published in Harvard Business Review in 1992, Michael Marn and Robert Rosiello compared profit levers using the average economics of 2,463 companies in the Compustat database. With volume held steady, a 1% improvement in price lifted operating profit by 11.1%, compared with 7.8% for a 1% cut in variable cost and 3.3% for a 1% rise in volume. It runs in reverse too, so on those averages a 1% discount gives up about 11% of operating profit. Your own number depends on your margin. At a 20% operating margin, a 1% discount costs about 5% of operating profit, and at a 5% margin it costs about 20%.

The effect is stronger where margins are thin. McKinsey's July 2026 analysis of 10-K filings from 140 public distributors found that a 1% price increase could lift EBITDA margin by more than 22%.

Marn and Rosiello also showed why firms underestimate the leak. They traced the "pocket price waterfall", which is the fall from list price to invoice price and then to the revenue you actually keep once payment terms, volume rebates, promotional allowances and freight come off. In their examples the drop from invoice price to pocket price ranged from 16.7% in consumer packaged goods to 28.9% in lighting products. For a single product at similar volumes, the range of pocket prices customers actually paid ran from 35% in one case to 500% in another. A spread like that can build up without anyone choosing it, as exceptions get granted one at a time.

Services and software firms have fewer off-invoice items, but they've got their own, like free implementation days, extended payment terms, uncapped usage, multi-year price locks and early renewal credits. Each one is a discount that doesn't show up in the discount field.

## What goes wrong in practice

Three failures keep coming up, and you can see each one in the evidence.

The first is speed. Everstage's 2026 survey of 195 VP-level revenue leaders in North America, a vendor-run and self-reported study, found that 47% of teams took three days or more to approve a pricing exception, and 40% still built quotes and configured pricing by hand. A slow approval chain doesn't stop discounting. It can teach sellers to ask for more than they need, so the number that gets approved lands where they wanted it.

The second is timing. Ebsta and Pavilion's 2024 benchmark of 4.2 million opportunities reported that offering discounts early in the sales process was associated with a 39% lower win rate. That figure comes from a vendor dataset and it's a correlation, but there's a plausible reason for it, which is that an early discount tells the buyer the first price was a starting point and invites a second round.

The third is that overrides become the norm. McKinsey's 2026 distribution work describes a building materials distributor whose sellers overrode system-generated prices in more than half of all transactions, and overrides fell by 80% after the firm cleaned up its product data and then rebuilt how prices were set. So if overrides are frequent, check the price list as well as the sellers.

There's also a link to forecasting. Gartner's 2020 research on forecast confidence warned that sales leaders may be more willing to approve a discount they'd normally reject when they think they need the revenue to hit a quarterly target. Those are the discounts **lowob** would review first, because they were granted for your quarter and not for anything the customer gave you.

## The rules: bands, rights and trades

A discount policy that works fits on one page. It sets the bands, says who can approve each one, sets a turnaround time and lists the trades a seller should ask for in return.

| Discount band (off list or standard price) | Who approves | Turnaround | What must be recorded |
| --- | --- | --- | --- |
| Within standard band (for example up to 5%) | Seller | Immediate | Reason code |
| Above standard, below senior threshold | Sales manager | Same working day | Reason, the trade obtained, competing offer if any |
| Above senior threshold | Deal desk or revenue leader with finance | Two working days | Reason, trade, margin after discount, renewal price |
| Non-price concessions (free services, extended terms, price locks) | Same as the cash-equivalent band | As above | Cash-equivalent value, reason, trade |
| Below the floor | Named executive only | Two working days | Full case, expected outcome, review date |

Set the band thresholds yourself, from your own margin structure, because another firm's bands won't fit. What the table is really showing is that each level has an owner, a clock and a record. The last row matters too, since a floor that anyone can breach with enough pressure isn't much of a floor.

The second rule is give-get, which means every concession above the standard band should buy something the firm values. Common trades are a longer term, upfront payment, a larger initial commitment, a case study or reference, a faster signature, or reduced scope. A discount with no trade attached is a price cut.

| Concession requested | Trade worth asking for | Why it is a fair exchange |
| --- | --- | --- |
| Higher discount on year one | Multi-year term at stepped prices | Lower year-one price is recovered over the term |
| Extended payment terms | Price at or near list | Terms cost the firm working capital. Margin is untouched |
| Free implementation days | Named reference or case study rights | Lowers the firm's future selling cost |
| Price lock on renewal | Larger committed volume | Locks in revenue as well as price |
| Discount for end-of-quarter signature | Signature date written into the approval | Makes the trade testable after the fact |

The third rule is speed, and the turnaround times above are as important as the approval levels, since a same-day answer removes the incentive to pad the request. McKinsey's distribution research recommends an override-rate threshold, enforced with execution data, alongside price floors and clear escalation paths for strategic accounts. It's the same idea, where you measure how often the rules are broken and treat a rising rate as a sign to look at the rules.

## Learn from every exception

The approval chain decides each deal, but it's the record that tells you whether the policy is getting better. Every exception above the standard band is a commercial decision with a reason, an owner, a status and an expected outcome, which is the shape set out in [The commercial decisions worth recording](https://lowob.com/research/the-commercial-decisions-worth-recording/). That piece singled out discount approvals as one of those decisions, because they come up every week and you know whether the deal closed within a sales cycle.

The field that matters most is the expected outcome. "Approved 18% to beat a competing quote" is a reason, while "Approved 18% to beat a competing quote; expect renewal at list in year two" is a prediction you can check later. The piece on [the field that makes a record a judgment](https://lowob.com/research/the-field-that-makes-a-record-a-judgment/) makes the case in general.

Then once a quarter, put four questions to the exception log. Which reason codes appear most often, and do they point to a list price that's wrong for a segment? Which sellers or managers approve most often, and are their deals renewing? Did the recorded trades actually happen, so did the case study get written and did the multi-year customer stay? And what's the spread of realized prices for similar deals, which is the modern version of Marn and Rosiello's pocket price band?

If you've granted the same exception for the same reason ten times in a quarter, it's not really an exception anymore. Change the band or the price, and record that decision too.

Illustrative example: a discount band that was wrong

- **Decision:** Raise the standard discount band for one segment from 5% to 10%, and remove manager approval for that range.
- **Reason and owner:** A quarter's exception log showed most deals in the segment approved at 8 to 10% against the same competitor, with no difference in renewal rates. Agreed by the revenue leader and finance; owned by the deal desk.
- **What changed:** Approval volume fell and turnaround for the remaining exceptions shortened. The firm set a review for two quarters later to check realized price and renewal rates in the segment.

Illustrative: a made-up mid-size B2B software and services firm, not a client case.

## What lowob would do

- **Price moves profit more than volume.** A 1% average discount can cost around a tenth of operating profit, which is reason enough to have a written policy.
- **Speed is part of control.** Slow approvals teach sellers to pad requests, and same-day answers remove the reason to.
- **Trade for every concession above the standard band.** If nothing is given in return, approve it as a price cut.
- **Read the exception log quarterly.** If the same exceptions keep repeating, the band or the price is wrong.

### Before you publish a discount policy

- Discount bands set from the firm's own margin structure
- An approver and a turnaround time named for each band
- A floor that only one named executive can breach
- Non-price concessions converted to a cash-equivalent value
- A give-get list sellers can use in negotiation
- Reason, trade and expected outcome captured on every exception
- A quarterly review of the exception log booked with finance

## Common questions

### What is discount governance in sales?

Discount governance is the set of rules that decides who can approve which discounts, how fast, in exchange for what, and how each decision is recorded and reviewed.

### How much does a discount affect profit?

In Marn and Rosiello's analysis of 2,463 companies, a 1% change in realized price changed operating profit by about 11%. The thinner your margin, the bigger the effect, so a 1% discount costs a firm with a 5% operating margin about 20% of its operating profit.

### Who should approve sales discounts?

A common setup lets sellers approve within a small standard band, sales managers approve the next band, and a deal desk or revenue leader with finance approve larger discounts, with a single executive for anything below the floor.

### What is a give-get in sales negotiation?

A give-get is a rule that every concession, such as a discount or free services, is exchanged for something of value to the seller, such as a longer term, upfront payment or a reference.

## Sources and notes

- [Marn and Rosiello, Managing Price, Gaining Profit, Harvard Business Review](https://pages.charlotte.edu/wp-content/uploads/sites/868/2014/12/ManagingPrice.pdf), September to October 1992. Course copy of the article; profit-lever figures use Compustat averages of the time.
- [McKinsey, Pricing in distribution: A strategic growth engine](https://www.mckinsey.com/industries/industrials/our-insights/pricing-in-distribution-a-strategic-growth-engine), July 2026. Consultancy analysis of 140 distributors' filings; case examples are anonymized clients.
- [Everstage, Approval Queue Report](https://www.everstage.com/approval-queue-report), 2026. Vendor-run survey of 195 North American revenue leaders; self-reported.
- [Ebsta and Pavilion, 2024 B2B Sales Benchmarks](https://www.ebsta.com/ebsta-pavilion-b2b-sales-benchmarks-2024/), 2024. Vendor dataset; early-discount effect is a correlation.
- [Gartner, Less Than 50% of Sales Leaders Have High Confidence in Forecasting Accuracy](https://www.gartner.com/en/newsroom/press-releases/2020-02-12-gartner-says-less-than-50--of-sales-leaders-and-selle), February 2020. Analyst press release; sample size not stated.
- [Salesforce, What Is a Deal Desk?](https://www.salesforce.com/blog/sales/deal-desk/). Vendor guide to deal desk scope and responsibilities.
- [Forrester, Defining Deal Management And Review Levels](https://www.forrester.com/report/defining-deal-management-and-review-levels-/RES172218), September 2018. Analyst report; only the summary is public.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Discount Governance. **lowob**. Published September 29, 2026, updated December 23, 2026. [https://lowob.com/research/discount-governance/](https://lowob.com/research/discount-governance/)

BibTeX

```
@online{lowob2026discountgovernance,
  author  = {{lowob RESEARCH}},
  title   = {Discount Governance},
  organization = {lowob},
  date    = {2026-09-29},
  urldate = {2026-09-29},
  url     = {https://lowob.com/research/discount-governance/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Matched the Gartner forecast finding to its wording, softened two unsourced statements about what most firms do, and added how the cost of a discount changes with your margin.
- Sep 29, 2026: First published.

## Next move

Export every deal from the last two quarters with list price, realized price and approver, and sort by the gap between the two prices. If the largest gaps have no recorded reason, start by adding a mandatory reason field before you change any band.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
