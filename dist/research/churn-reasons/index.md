# Churn Reasons: How to Record Why Customers Really Leave

Source: https://lowob.com/research/churn-reasons/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-13
Updated: 2026-12-23
Function: Revenue

> Summary: Churn reason codes, cancellation surveys and save offers: what Stripe, Chargebee and Gainsight support, what customers say, and how to report reasons by ARR.

**A churn reason is the coded cause you record when a customer cancels or shrinks a contract. Keep a short list of codes, let the billing system set the involuntary ones (failed payments), and store the customer's stated reason apart from the account owner's view. Stripe and Chargebee both capture a reason at cancellation, but Stripe's survey is optional for the customer. Then report the reasons by revenue lost, because a count of logos hides the losses that hurt. The measures themselves (logo churn, revenue churn, gross and net) are defined in [what is customer churn](https://lowob.com/research/what-is-customer-churn/).**

**IN SHORT:** Your churn reasons are only as good as the moment you capture them and the list you capture them with. Billing tools give you a reason at cancellation for self-serve customers, but for contract customers it has to go on the lost or downsold renewal record, set by the account owner and checked against the customer's own words. A cancel-form answer tells you more about what to ask next than about what to fix. Before anyone decides what to fix, read the reasons by annual recurring revenue (ARR) lost.

## Key facts

| Fact | Detail |
| --- | --- |
| Stripe cancellation survey | Cancellation in the customer portal is on by default; the reason survey is optional, and customers can cancel without picking a reason ([Stripe docs](https://docs.stripe.com/customer-management/cancellation-page), checked December 12, 2026) |
| Stripe standard reasons | Eight, of which you must display at least two; plus up to 25 custom reasons of up to 100 characters each ([Stripe docs](https://docs.stripe.com/customer-management/cancellation-page)) |
| Stripe data access | Subscription page, Stripe Sigma, or the `customer.subscription.updated` webhook ([Stripe docs](https://docs.stripe.com/customer-management/cancellation-page)) |
| Chargebee reason codes | Can be made mandatory for cancellation in both the UI and the API; custom reasons can't be edited after creation ([Chargebee docs](https://chargebee.com/docs/billing/2.0/site-configuration/reason-codes), page undated, checked December 13, 2026) |
| Chargebee dunning reasons | Added automatically when dunning ends in cancellation, such as Not Paid and No Card ([Chargebee docs](https://chargebee.com/docs/billing/2.0/site-configuration/reason-codes)) |
| Gainsight Renewal Center | Churn reasons reported by setting the churn chart's Category to Primary Reason; churn counts closed-lost renewals plus downsell ([Gainsight community](https://communities.gainsight.com/ideas/standard-churn-reasons-in-renewal-center-9709), [Gainsight support](https://support.gainsight.com/Gainsight_NXT/Renewal_Center/03User_Guides/Renewal_Center_Analytics_Calculations)) |
| Stated reasons, vendor data | Churnkey reports budget limitations at 32.97% and infrequent usage at 30.6% of voluntary churn in 2024 (vendor research, B2B and B2C not split) ([Churnkey](https://churnkey.co/reports/state-of-retention-2025)) |
| Involuntary share | No reliable primary figure found; Churnkey's report contradicts itself ([Churnkey](https://churnkey.co/reports/state-of-retention-2025)) |

## What is a churn reason, and how is it different from a closed-lost reason?

A churn reason is the value recorded, usually from a fixed list plus a short note, to say why an existing customer canceled or cut what they pay. It is the post-sale twin of the [closed-lost reason](https://lowob.com/research/what-is-a-closed-lost-reason/), which records why a prospect never bought.

The two fields look alike but behave differently. A closed-lost reason is written by a seller about a buyer who was never a customer, usually after a handful of calls, while a churn reason describes someone who used the product, sometimes for years. That means you have far more evidence to work with, including usage history, support tickets, the [customer health score](https://lowob.com/research/what-is-customer-health-scoring/) and renewal notes. The record also gets captured in more ways. A self-serve customer clicks a reason in a cancellation flow, and a contract customer tells an account manager on a call, or says nothing and lets the renewal lapse.

That second difference shapes everything below. Self-serve churn gets its reason at the billing layer, and contract churn gets it on a renewal record that a person writes. If you have both kinds, you can end up with two half-lists that don't match, and then you can't add their reason reports together.

Downgrades need a reason too. A customer who cuts seats from 100 to 40 has churned 60% of that revenue at a flat seat price (illustrative), and Gainsight counts downsell amounts inside its churn actuals (more below). If you only give full cancellations a reason, your reason report misses part of [gross revenue churn](https://lowob.com/research/nrr-vs-grr/).

## Voluntary or involuntary: which kind of churn is it?

Voluntary churn is a customer deciding to leave. Involuntary churn is a customer you lose because a payment failed, through an expired card, a declined charge or a dunning cycle (the sequence of retries and reminders after a failed payment) that ran out. They have separate fixes, so give them separate codes, and the [churn explainer](https://lowob.com/research/what-is-customer-churn/) makes the same point about the rate itself.

The cleanest way to keep them apart is to let the system set involuntary reasons and never let a person pick one. Chargebee does this automatically. When dunning ends in cancellation for unpaid invoices, it adds reasons such as Not Paid, No Card, Fraud Review Failed, Non Compliant EU Customer, Tax Calculation Failed, Currency incompatible with Gateway and Non Compliant Customer ([Chargebee](https://chargebee.com/docs/billing/2.0/site-configuration/reason-codes)). Anything carrying one of those codes belongs in the billing team's queue, away from the customer success review.

How big is involuntary churn? No reliable public figure was found. Churnkey's 2025 report says involuntary churn "can easily comprise 40%" of churn, yet its own 2024 monthly table shows about 1% involuntary against about 10% total, so neither number works as a benchmark ([Churnkey](https://churnkey.co/reports/state-of-retention-2025)). Recurly's January 9, 2024 release puts the possible cost to subscription companies at $129 billion in 2025, and the UK edition's headline gives it as £102 billion. That's Recurly's own estimate, taken from the 8.6% average revenue lift it says its churn tools bring, applied to a projected $1.5 trillion industry, and it doesn't say what share of churn is involuntary ([Recurly](https://recurly.com/press/failed-payments-could-cost-subscription-companies-more-than-102-billion-in-2025-uk/)). Stripe's November 13, 2024 survey of more than 2,000 subscription business leaders found 72% worried about churn hurting profits, and says a recovered monthly subscription typically lasts about seven more months. It gives no involuntary share either ([Stripe](https://stripe.com/es-us/blog/subscription-business-leaders-are-looking-for-a-better-way-to-combat-churn)).

The practical answer is to measure your own, and if the system sets the codes, you get the share out of the reason report for free.

## What reason codes should the list contain?

Keep a short list of primary reasons that covers both voluntary and involuntary churn, plus a required one-line note and a separate competitor field. In **lowob**'s view, long lists push people into "Other", and Churnkey's data shows how much that bucket can absorb, at 17.85% of stated reasons (below).

This is the starting list **lowob** would use for a B2B subscription business. It's a suggestion, built to map onto both the billing tools' defaults and a renewal record, so cut it down to the reasons your own customers give before you use it.

| Primary reason | Use when | Set by | Maps to Stripe standard reason |
| --- | --- | --- | --- |
| Price or budget | Cost was the stated blocker, or the budget was cut | Customer or owner | `It's too expensive` |
| Low adoption | They stopped using it, or never started | Owner, checked against usage | `I no longer need it` (partly) |
| Missing capability | A specific gap they named | Customer or owner | `I need more features` |
| Switched to competitor | They moved to another product (name in its own field) | Customer or owner | `I found an alternative` |
| Quality or reliability | Bugs, outages, the product didn't work as sold | Customer or owner | `Quality was lacking` |
| Too hard to use | Complexity, setup, usability | Customer or owner | `It was too complex to use` |
| Service or support | Their experience with your team | Customer or owner | `Customer service was lacking` |
| Champion or sponsor left | The person who bought it left or moved | Owner | none |
| Acquired, merged or closed | The customer's business changed shape | Owner | none |
| Need ended | The project or use case finished | Customer or owner | `I no longer need it` |
| Payment failed | Dunning ended in cancellation | System only | none |
| Other | Truly none of the above, note required | Customer or owner | `Other reason` |

Three rules help the list hold up. Record one primary reason per churn event, with an optional contributing reason, so the report adds up to 100%. Put the competitor's name in its own field, as the [closed-lost reasons report](https://lowob.com/research/closed-lost-reasons-report/) sets up for sales. And review "Other" every quarter, so that a note that keeps repeating becomes its own code and a code nobody uses comes off the list. Check usage before you code a customer who picked Stripe's `I no longer need it`, because that one answer covers both low adoption and a need that ended.

## What do billing tools offer out of the box (Stripe, Chargebee)?

Both capture a reason at the moment of cancellation, but they differ on whether the customer can skip it.

| Feature | Stripe customer portal | Chargebee reason codes |
| --- | --- | --- |
| Where the reason is captured | Optional cancellation survey in the customer portal | Cancellation (immediate, end of term or a set date); also voiding invoices, creating credit notes and refunding credit notes |
| Can the reason be required? | No. Customers can cancel without picking a reason | Yes. Once mandatory, it applies in both the UI and the API |
| Standard list | 8 standard reasons; display at least 2 | At least one default reason must stay enabled |
| Custom reasons | Up to 25 per portal configuration, 100 characters each | Allowed; can't be edited after creation, only disabled or deleted |
| Involuntary reasons | Not covered in the docs read | Added automatically when dunning ends in cancellation |
| Getting the data out | Subscription page, Stripe Sigma, `customer.subscription.updated` webhook | Not covered in the docs read |
| Save tools | Retention coupon in the portal; "lost benefit" messages up to 80 characters per product feature | Not covered in the docs read |

Sources: [Stripe docs](https://docs.stripe.com/customer-management/cancellation-page), checked December 12, 2026; [Chargebee docs](https://chargebee.com/docs/billing/2.0/site-configuration/reason-codes), undated, checked December 13, 2026. Stripe's eight standard reasons, in its wording, are `It's too expensive`, `I need more features`, `I found an alternative`, `I no longer need it`, `Customer service was lacking`, `It was too complex to use`, `Quality was lacking` and `Other reason`.

Two details change how you set these up. Stripe's survey is optional for the customer, so your Stripe reason data has a built-in gap, which is everyone who canceled without answering. Count them and report that number next to the reasons. Chargebee's custom reasons can't be edited once they're created, so a typo or a vague label stays until you disable or delete it. Write the list in a spreadsheet first and agree on it before you enter a single code.

Stripe's documentation changes often. Its changelog lists a Feedback Options API dated September 30, 2026, which this page didn't review, so check the current docs before you build.

## Where do churn reasons live in a CS platform or CRM?

For contract customers, they live on the renewal record, meaning the renewal opportunity that closed lost, or the one that closed with a lower amount. That's where the decision happened, and it keeps reason, amount and date together.

Gainsight works this way. In Gainsight Renewal Center, churn reasons are configured in Data Management and reported in the churn chart by setting Category to Primary Reason. A Gainsight staff reply in its community says this shipped in version 6.17, partly meeting a community request for 12 standard reasons such as Cost of Ownership, Low Adoption, Switch to Competitor and Other; the shipped list itself was not found, and the thread shows no dates ([Gainsight community](https://communities.gainsight.com/ideas/standard-churn-reasons-in-renewal-center-9709)). Gainsight counts churn actuals as the Target Amount of closed-lost renewals plus downsell amounts, so its churn reasons attach to lost or downsold renewal opportunities ([Gainsight support](https://support.gainsight.com/Gainsight_NXT/Renewal_Center/03User_Guides/Renewal_Center_Analytics_Calculations)).

This page didn't research whether HubSpot or Salesforce has a standard churn-reason field. What works in either one is the approach the [closed-lost reasons report](https://lowob.com/research/closed-lost-reasons-report/) builds for new business, applied to renewal opportunities, with a required custom reason picklist when a renewal closes lost or downsold, a competitor field, and a report grouped by reason. Run renewals on a calendar, as [renewals and expansion](https://lowob.com/research/renewals-and-expansion/) sets out, and each lost renewal produces its record on schedule.

If you have both self-serve and contract customers, pipe the billing reason into your CRM so one report covers both, and the Stripe webhook above is one way to do it.

## What do cancellation surveys say customers leave for?

Mostly money and low usage, at least in the one large dataset this research found, which comes from a vendor. Churnkey, a retention software vendor, reports that across its customers in 2024, budget limitations accounted for 32.97% of voluntary churn and infrequent usage for 30.6%. Together that is about 64% of stated reasons ([Churnkey](https://churnkey.co/reports/state-of-retention-2025)).

![Stated cancellation reasons in Churnkey's 2024 vendor data. Bars of stated reasons, share of voluntary churn: budget 32.97%, infrequent usage 30.6%, other 17.85%, expectations not met 8.63%, technical 4.69%, alternative 4.28%, usability 0.98%.](https://lowob.com/assets/research/batch-d/churn-reasons-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Churnkey, State of Retention 2025 (2024 data), read December 13, 2026*

Check what it's based on before you use it. Churnkey says the data covers over $3 billion in subscription revenue, 15 million subscriptions, 3 million cancellation sessions and 6 million failed payments across over a thousand companies, all for 2024. It doesn't report a B2B and B2C split, so treat it as a mixed picture of subscription cancellations and don't put it in your board deck as a B2B benchmark. No B2B-only survey of stated churn reasons with a named sample was found.

Two numbers in it matter more than the top bars. "Other" is the third-largest reason at 17.85%, which means nearly one stated reason in five told the company nothing. "Alternative solution" is only 4.28%, and that may say less about competitors than it seems to, because **lowob**'s reading is that a customer moving to a rival has little reason to say so in a cancel form.

## Why the stated reason is often not the real one

The cancel form catches customers when they least want to explain, and price and "not using it" are the easy answers. In **lowob**'s view, both are often true but they're rarely the whole cause. A team stops using a tool for a reason, maybe because the sponsor left, onboarding stalled or a rival product arrived through another department. "Too expensive" often means "not worth it", which is really a problem with value.

There are three gaps in the data to plan for. Stripe lets customers skip the survey, so some share of every cancellation carries no stated reason at all ([Stripe docs](https://docs.stripe.com/customer-management/cancellation-page)). Contract customers often don't fill in a form, so the reason is whatever the account owner writes after the fact. And owner-written reasons drift the way the [closed-lost explainer](https://lowob.com/research/what-is-a-closed-lost-reason/) describes for sales, toward the easiest answer, which that page says is usually price or a competitor.

The fix is to keep two fields, one for the reason the customer gave, in their words, and one for the reason the account owner believes after looking at usage and history. Where they disagree, the gap is what you've learned. For accounts above a revenue threshold you pick, run a short exit interview, and the question bank in [win-loss interview questions](https://lowob.com/research/win-loss-interview-questions/), which is written for lost deals, is a good place to start for churned customers. Then feed the confirmed reasons back into your health score, so the next [back-test of the score](https://lowob.com/research/customer-health-score-template/) is checked against why customers really left, and any churn scoring built on it has something true to learn from.

## How do you report churn reasons by revenue as well as count?

For every reason, show two columns, its share of churned accounts and its share of ARR lost. The first tells you what happens most and the second what costs you most, and they often disagree.

![Two competitor losses: 10% of churned logos, 40% of ARR lost. Illustrative paired bars for 20 churned accounts and $400,000 ARR lost, comparing each reason's share of accounts with its share of ARR; competitor losses are 10% and 40%.](https://lowob.com/assets/research/batch-d/churn-reasons-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example (illustrative)*

**Worked example (illustrative).** An invented B2B company loses 20 accounts worth $400,000 in ARR over a year.

| Reason | Accounts | ARR lost | Share by count | Share by ARR |
| --- | --- | --- | --- | --- |
| Budget cut | 6 | $60,000 | 30% | 15% |
| Low adoption | 5 | $50,000 | 25% | 12.5% |
| Champion left | 3 | $90,000 | 15% | 22.5% |
| Switched to competitor | 2 | $160,000 | 10% | 40% |
| Acquired or merged | 1 | $30,000 | 5% | 7.5% |
| Payment failed (involuntary) | 3 | $10,000 | 15% | 2.5% |
| Total | 20 | $400,000 | 100% | 100% |

Share by count is accounts divided by 20: budget cut is 6 ÷ 20 = 30%. Share by ARR is ARR lost divided by $400,000: competitor losses are $160,000 ÷ $400,000 = 40%. By count, the story is budget and adoption. By revenue, two competitor losses, averaging $80,000 each ($160,000 ÷ 2), are the largest problem, and a departed champion costs more than every budget cut combined ($90,000 against $60,000).

If you only looked at the count, you'd send the team to work on discounts and onboarding. Looking at revenue sends them to find out why two large customers chose a rival and whether others are close to doing the same. Keep the involuntary line in the report but out of the conversation about product and service, since the $10,000 here is a billing fix. The revenue figures also feed straight into [renewal forecasting](https://lowob.com/research/renewal-forecasting/), where reasons from past losses tell you which open renewals to mark at risk.

## Which churn reasons can a save offer fix?

Only the ones where the customer still wants the product but can't justify it right now. A save offer is something you put in the cancellation flow to keep the customer, such as a discount, a pause or a cheaper plan. In Churnkey's data, discounts made up 53.9% of accepted retention offers, "other" 20.2%, pauses 19.2% and plan changes 6.7% ([Churnkey](https://churnkey.co/reports/state-of-retention-2025)).

![Accepted save offers by type in Churnkey's vendor data. Bar chart of accepted retention offers by type as a share of all accepted offers: discount 53.9%, other 20.2%, pause 19.2%, plan change 6.7%.](https://lowob.com/assets/research/batch-d/churn-reasons-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Churnkey, State of Retention 2025, read December 13, 2026*

That chart shows the mix of offers that were accepted, so it isn't an acceptance rate, and it doesn't say how long saved customers stayed. Stripe's portal supports the simplest version, which is a retention coupon at cancellation and "lost benefit" messages of up to 80 characters per product feature ([Stripe docs](https://docs.stripe.com/customer-management/cancellation-page)).

| Primary reason | Save offer that fits | Better response |
| --- | --- | --- |
| Price or budget | Discount, or a plan change to a smaller tier | Show value in their numbers before the next renewal |
| Low adoption | Pause | Re-onboarding; find a new owner on their side |
| Need ended | Pause, if the need is seasonal | Let them go cleanly; ask for a referral |
| Missing capability | Rarely | Log the gap against the roadmap |
| Switched to competitor | Rarely | Exit interview; check other accounts for the same signs |
| Champion or sponsor left | No | Find and brief the new decision maker |
| Acquired, merged or closed | No | Map the new parent company |
| Payment failed | No (a save offer is the wrong tool) | Dunning: retries, card updates, reminders |

Quality, usability and service complaints aren't in the table, and in **lowob**'s view they work like a missing capability, so an offer rarely helps until the problem is fixed. Offers to the wrong reasons cost you something. If you give a discount to a customer who left for a missing feature, you just lower what they paid before leaving and teach the reason report that price was the problem. For contract customers, the "save" is the renewal conversation, which should start well before anyone reaches the cancel button.

## What lowob would do

1. Write a reason list of about ten primary codes plus "Other" with a required note, and a separate competitor field. Agree on it before you enter it into Chargebee, where custom reasons can't be edited once they're created.
2. Let the billing system set every involuntary code. Route those to billing, out of the customer success review.
3. Record a reason on downgrades as well as cancellations, and on the renewal record for contract customers.
4. Keep the customer's stated reason and the owner's assessed reason in two fields. Interview churned accounts above your revenue threshold.
5. Report every reason by count and by ARR lost, with the number of cancellations that carried no reason at all.
6. Match save offers to reasons. Use a discount or smaller plan for budget, and a pause for low adoption or a seasonal need. Don't make an offer for a lost champion, and only rarely for a competitor switch.

## Common questions

### What are churn reasons?

They're the coded causes you record when a customer cancels or reduces what they pay, usually a value from a fixed list plus a short note, and they let you count and size why revenue leaves.

### What is a good churn reason codes list?

About ten primary reasons covering price, low adoption, missing capability, competitor, quality, usability, service, champion left, acquisition, need ended and payment failed, plus "Other" with a required note. Cut it to what your customers actually say.

### What is the difference between voluntary and involuntary churn?

Voluntary churn is a customer choosing to leave. Involuntary churn is a customer lost to a failed payment. Code them separately, with involuntary codes set by the billing system.

### What percentage of churn is involuntary?

No reliable published figure was found. Churnkey's 2025 report gives two contradictory numbers, and Stripe's and Recurly's releases give none. Measure your own share from system-set codes.

### Why do customers cancel subscriptions?

In Churnkey's 2024 vendor data, budget limitations (32.97%) and infrequent usage (30.6%) were the top stated reasons for voluntary churn. That data doesn't separate B2B from B2C, and stated reasons often hide the cause.

### How do you add a cancellation survey in Stripe?

Stripe's customer portal includes an optional cancellation survey. You pick at least two of eight standard reasons and can add up to 25 custom ones. Customers can still cancel without answering.

### Can you make a cancellation reason mandatory?

In Chargebee, yes: once a reason is mandatory it applies in both the UI and the API. Stripe's docs say customers can cancel without picking a reason.

### Where should churn reasons be stored for B2B accounts?

On the renewal record that closed lost or downsold, with the amount and date. Gainsight Renewal Center reports churn reasons this way.

### How do you report churn reasons?

Show each reason's share of churned accounts and its share of ARR lost side by side, because a reason that's 10% of logos can be 40% of lost revenue.

### What is churn scoring?

It's a score that estimates how likely an account is to churn, usually built from health signals. You test it against confirmed churn reasons, and [what is customer health scoring](https://lowob.com/research/what-is-customer-health-scoring/) explains more.

## Next move

Pull last year's cancellations and lost renewals, code each one with the list above and then sort by ARR lost. If the top reason by revenue isn't the one your team talks about, start with that account list.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batchd-bd-15)

The measures behind the reasons are in [what is customer churn](https://lowob.com/research/what-is-customer-churn/). For a second opinion on what your churn is really telling you, [book **lowob** READ](https://lowob.com/contact/?offer=read&source=batchd-bd-15), an audit that covers your reasons, your renewal records and where the revenue is going. It starts with a free one-hour consultation.

## Sources

- [Stripe docs: Customer portal cancellation page (copy dated December 12, 2026)](https://docs.stripe.com/customer-management/cancellation-page)
- [Chargebee docs: Reason codes (undated)](https://chargebee.com/docs/billing/2.0/site-configuration/reason-codes)
- [Gainsight community: Standard churn reasons in Renewal Center](https://communities.gainsight.com/ideas/standard-churn-reasons-in-renewal-center-9709)
- [Gainsight support: Renewal Center analytics calculations](https://support.gainsight.com/Gainsight_NXT/Renewal_Center/03User_Guides/Renewal_Center_Analytics_Calculations)
- [Churnkey: State of Retention 2025 (2024 data; vendor research)](https://churnkey.co/reports/state-of-retention-2025)
- [Stripe blog: Subscription business leaders are looking for a better way to combat churn (November 13, 2024)](https://stripe.com/es-us/blog/subscription-business-leaders-are-looking-for-a-better-way-to-combat-churn)
- [Recurly press release: Failed payments could cost subscription companies (January 9, 2024)](https://recurly.com/press/failed-payments-could-cost-subscription-companies-more-than-102-billion-in-2025-uk/)

*Last checked December 13, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Churn Reasons: How to Record Why Customers Really Leave. **lowob**. Published December 13, 2026, updated December 23, 2026. [https://lowob.com/research/churn-reasons/](https://lowob.com/research/churn-reasons/)

BibTeX

```
@online{lowob2026churnreasons,
  author  = {{lowob RESEARCH}},
  title   = {Churn Reasons: How to Record Why Customers Really Leave},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/churn-reasons/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how to code Stripe's "I no longer need it" answer and how to treat quality, usability and service reasons.
- December 23, 2026: Corrected how Recurly's $129 billion estimate is described and matched the save offer advice to the table.
- December 13, 2026: First published.
