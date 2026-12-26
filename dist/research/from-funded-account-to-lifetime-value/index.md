# From Funded Account to Lifetime Value

Source: https://lowob.com/research/from-funded-account-to-lifetime-value/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-06-30
Updated: 2026-12-23
Function: Revenue

> Summary: Fintech revenue is a chain from acquisition to lifetime value. The two leaks are accounts that never fund and accounts that fund once and go dormant.

A funded account's lifetime value is what it earns you while it stays active, minus fraud and credit losses and compliance cost. An account that nets $6.00 a month, in a channel where 8% go dormant each month, is worth about $75. There are two leaks to watch. Accounts that never fund push up what each funded one costs you, and accounts that fund once and go dormant cut short what it earns. Losses are the line that's easy to leave out, and LexisNexis Risk Solutions estimates that each dollar of fraud loss now costs US financial services firms $5.75 in total, up from $4.00 in 2021. Work the number out separately for each channel, since two channels can cost the same to acquire through and retain very differently.

![Five steps for fintech revenue. Name every revenue line with a rate per funded account, build the chain per channel, measure time from verification to first funding, report active funded accounts separately, and put losses and compliance cost in the same table as revenue, allocated by channel and cohort.](https://lowob.com/assets/research/visuals/from-funded-account-to-lifetime-value-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

*This is an operating note on how to measure a business. It isn't financial advice.*

## Name your revenue model

A fintech's revenue per funded account comes from a short list of sources. Which ones apply depends on your product, so name them and write down the rate each one earns.

| Revenue line | Applies if you | What sets the rate | Watch for |
| --- | --- | --- | --- |
| Interchange | Issue cards | Network rates and, in the US, whether the issuing bank is capped | Rule changes; the issuing partner's size |
| Transaction or FX fees | Move money | Your pricing and the corridor | Competitor price cuts |
| Interest margin | Lend | Cost of funds and credit losses | Loss rate by cohort |
| Subscription | Sell software to businesses | Plan mix | Downgrades hidden by new sales |
| Interest on balances | Hold customer funds and earn on them | Rates and the share passed to customers | Rate cycle |

Interchange, the fee a merchant's bank pays the card issuer on each purchase, shows why the detail matters. In the US, the Federal Reserve's Regulation II caps debit interchange for issuers with $10 billion or more in assets at 21 cents plus 5 basis points (0.05%) of the transaction, plus a 1 cent fraud-prevention adjustment. On a $50 purchase that's 24.5 cents. Issuers below $10 billion are exempt from the cap.

That cap is now in doubt. On October 26, 2026, a federal appeals court upheld a ruling that throws it out, because it counted fixed costs the law doesn't allow ([Venable](https://www.venable.com/insights/publications/2026/11/eighth-circuit-vacates-federal-reserves-debit-card)), and in December the Fed asked the full court to reconsider ([Bloomberg](https://news.bgov.com/banking-law/fed-asks-full-us-appeals-court-to-rethink-swipe-fee-decision)). The cap stays in place until the court's order formally takes effect, and then the Fed would have to write a new one. A 2023 Fed proposal to lower the cap to 14.4 cents plus 4 basis points and a 1.3 cent adjustment was never adopted. So model your card revenue twice, once at today's cap and once at a lower one.

Most products have one primary line and one or two secondary ones. If a deck says "multiple revenue streams" without a per-account figure, it suggests nobody has measured the lines. Put the per-account figure next to each line, especially if you're [raising in a regulated category](https://lowob.com/research/raising-in-a-regulated-category/).

## The unit economics chain

Every funded account travels a chain, and each link in it has a cost or a yield. The table below is the whole model.

| Link | What you measure | Typical leak |
| --- | --- | --- |
| Acquire | Cost per sign-up, by channel | Paying for sign-ups that never verify |
| Verify and onboard | Cost per verified account, pass rate | Drop-off at identity checks, manual review cost |
| Activate | Share of verified accounts with a first funded transaction | Accounts that never fund |
| Earn | Monthly revenue per funded account | Low usage, wrong product mix |
| Retain | 30, 90 and 365-day retention of funded accounts | Dormancy after first use |
| Lifetime value | Revenue per funded account over its retained life, less losses and compliance cost | Unallocated losses hiding the real number |

Run the numbers per channel, as blended figures hide the losers. A [partner channel](https://lowob.com/research/distribute-through-whoever-already-holds-the-customer/) and a paid one can have the same cost per funded account and very different retention. The academic evidence points the same way. Schmitt, Skiera and Van den Bulte tracked about 10,000 customers of a German bank over 33 months, and found referred customers were roughly 18% less likely to leave at any given point, with 82.0% retained at the end against 79.2% for others, and were at least 16% more valuable over six years. A blended figure would have hidden that difference.

### A worked lifetime value

Take two channels that look identical on cost. The numbers here are invented to show the method.

| Per funded account | Paid social | Partner |
| --- | --- | --- |
| Cost to acquire | $90 | $90 |
| Monthly revenue while active | $8.00 | $8.00 |
| Fraud and credit losses a month | $1.20 | $0.50 |
| Compliance cost a month | $0.80 | $0.80 |
| Net monthly value | $6.00 | $6.70 |
| Share going dormant each month | 8% | 3% |
| Lifetime value | $75 | $223 |
| Lifetime value less cost to acquire | -$15 | $133 |

The formula is net monthly value divided by the share of accounts that go dormant each month. For paid social that's $6.00 ÷ 0.08 = $75. For the partner it's $6.70 ÷ 0.03 = $223.

There are two mistakes that would hide the problem. If you use revenue without losses and compliance, paid social looks profitable at $100 ($8.00 ÷ 0.08). If you blend equal numbers of both channels, the average is $149, comfortably above the $90 cost. Only the net figure, by channel, shows paid social losing $15 an account.

You can run it the other way too. Divide net monthly value by the cost to acquire and you get the dormancy rate where a channel breaks even, which for paid social is $6.00 ÷ $90, or about 6.7% a month. So paid social has to get from 8% down to 6.7% just to cover its cost, and that gives whoever owns onboarding a number to aim for.

The formula assumes accounts go dormant at a steady rate, and real ones often drop off fastest at the start. So read the $75 and $223 as projections, not observed lifetimes, and they aren't discounted for the time it takes the money to arrive. With under two years of data, report what accounts have actually earned at 12 months instead. That's a different and smaller measure, so label it as 12-month value and don't put the two side by side.

> If the board asks for a growth number, give them the funded accounts that are still active, as those are the ones still earning.

## The two leaks

The first leak is accounts that never fund. They passed verification and cost you money, and they sit at zero. The cause is usually friction between "approved" and "first transaction", such as a funding method that doesn't work with the customer's bank, a limit that's too low, or no reason to move money today.

The friction starts before approval. Signicat's 2022 survey of 7,600 consumers in 14 European countries found 68% had abandoned a financial application in the previous year, the highest since the study began in 2016. The most cited reason, at 38%, was lacking the right identity credentials, and the average time before giving up was just under 19 minutes. It's vendor research from an identity verification company, but it shows how much of the chain you can lose before an account even exists.

The fix is to measure the time from verification to first funding and set a target in days. Anything that runs past it gets a prompt, a person or a smaller first step.

The second leak is dormancy, where an account funds once, does the thing it came for, and goes quiet. It earns nothing but still counts as a funded account. This is the hidden churn in fintech, because nobody closes the account. They just stop.

Define dormant in your product's terms, for example no transaction in 60 days. Then report funded accounts and active funded accounts as two separate numbers, and the gap between them is your real retention problem. The explainer on [customer churn](https://lowob.com/research/what-is-customer-churn/) covers the formulas.

## Activation and habit

Activation is the first funded transaction, habit is more like the tenth, and you want to design for both. Activation needs the smallest possible first step, so think of a low minimum, a pre-filled funding route and a clear reason to act now. Habit needs a recurring reason, such as a payroll date, a monthly transfer, or a card used for one specific category of spend.

Then figure out which behavior predicts retention in your own data. A good place to start is a simple action repeated early, such as a second transfer in the first month. Check whether the customers who did it are still active at 90 days, build onboarding to get customers to that action, and measure the share who reach it.

Illustrative example: two channels, one acquisition cost

- **Decision:** Shift budget from a paid social channel to an accounting-software partner, although both cost about the same per funded account.
- **Reason and owner:** Cohort reporting by channel showed the partner's funded accounts were still active at 365 days at a much higher rate, with lower fraud losses per account. Owned by the head of growth, with finance confirming the loss allocation.
- **What changed:** Lifetime value per funded account, net of losses and compliance cost, rose for the blended book, and payback shortened, without any change to the product.

Illustrative: a made-up small-business payments product, not a client case. No figures are from a real company.

## Cross-sell, losses and compliance

Once an account is funded and active, the next way to raise lifetime value is a second product. A customer who trusts you with payments may consider you for savings, lending or FX, and you've already paid to acquire and verify them. Measure products per funded account, and track which first product leads to which second one. Cross-sell is where [the trust you've built](https://lowob.com/research/trust-is-the-product/) pays back.

Then come the lines that are easy to leave out. One is fraud and credit losses, allocated per funded account by channel and cohort, and the other is compliance cost per account, covering monitoring, manual review and reporting. The LexisNexis True Cost of Fraud study, a 2025 survey of 507 risk and fraud executives, found each dollar of fraud cost US financial services firms $5.75, up from $4.00 in 2021, and that 30% of their fraud occurred at new account creation. That last figure ties losses directly to acquisition channels. A channel with cheap acquisition and high loss rates isn't cheap, and you only see it when losses sit in the same table as revenue.

## What to report monthly

[Stop reporting reach](https://lowob.com/research/stop-reporting-reach/) made the general case. In fintech, the monthly report has eight lines.

| Line | Cut by |
| --- | --- |
| Funded accounts, new and total active | Channel, cohort |
| Activation rate from verified to funded | Channel |
| Retention of funded accounts at 30, 90 and 365 days | Cohort and channel |
| Revenue per funded account | Product |
| Loss rate | Channel, cohort |
| Cost per funded account | Channel |
| Payback period | Channel |
| Products per funded account | First product |

Stop reporting downloads, sign-ups and total accounts as results, as they count inputs rather than outcomes and make the business look bigger than it is. [Commercial KPIs a board will trust](https://lowob.com/research/commercial-kpis-a-board-will-trust/) covers how to define each measure once and reconcile it to finance, and [LTV:CAC vs CAC payback](https://lowob.com/research/ltv-cac-vs-cac-payback/) covers which ratio to lead with.

## What lowob would do

- **Name every revenue line with a rate per funded account.** Check which rules and partners set each rate.
- **Build the chain per channel.** Channels with the same acquisition cost can retain very differently.
- **Measure time from verification to first funding.** Set a target in days and intervene when it slips.
- **Report active funded accounts separately.** Dormancy is churn that nobody announces.
- **Put losses and compliance cost in the same table as revenue.** Allocate them by channel and cohort.

## Common questions

### What are the biggest revenue leaks in a fintech app?

The two big ones are accounts that pass verification but never fund, and accounts that fund once and go dormant. Dormancy is hidden churn because nobody closes the account. They just stop.

### How do you calculate lifetime value for a fintech customer?

Take monthly revenue per funded account, subtract fraud and credit losses and compliance cost, then divide by the share of accounts that go dormant each month. For example, $6.00 a month net with 8% going dormant gives $75. Run it per channel and cohort, since blended figures hide the losers.

### What metrics should a fintech report to its board each month?

Funded accounts new and total active, activation rate from verified to funded, retention at 30, 90 and 365 days by cohort and channel, revenue per funded account, loss rate, cost per funded account by channel, payback by channel and products per funded account.

### How much does debit card interchange earn a US fintech?

It depends on the issuing bank. Regulation II caps debit interchange for issuers with $10 billion or more in assets at 21 cents plus 5 basis points and a 1 cent fraud adjustment, or 24.5 cents on a $50 purchase, while smaller issuers are exempt. On October 26, 2026, an appeals court upheld a ruling that throws out this cap, and the Fed has asked the full court to reconsider. The cap still applies for now.

## Sources and notes

- [Federal Reserve, Debit Card Interchange Fees and Routing, proposed rule](https://www.govinfo.gov/content/pkg/FR-2023-11-14/html/2023-24034.htm), Federal Register, November 14, 2023. Primary source for the current cap and the proposal, which was not adopted.
- [Venable, Eighth Circuit Vacates Federal Reserve's Debit Card Interchange Fee Cap](https://www.venable.com/insights/publications/2026/11/eighth-circuit-vacates-federal-reserves-debit-card), November 2026. Law firm summary of the October 26 ruling.
- [Bloomberg, Fed Asks Full US Appeals Court to Rethink Swipe Fee Decision](https://news.bgov.com/banking-law/fed-asks-full-us-appeals-court-to-rethink-swipe-fee-decision), December 11, 2026.
- [LexisNexis Risk Solutions, True Cost of Fraud study press release](https://risk.lexisnexis.com/about-us/press-room/press-release/20250910-fraud-multiplier), September 10, 2025. Vendor research; survey of 507 executives by KS&R, April to May 2025.
- [The Fintech Times, 68% of European consumers abandon financial applications during onboarding, finds Signicat](https://thefintechtimes.com/68-of-european-consumers-abandon-financial-applications-during-onboarding-finds-signicat/), April 1, 2022. Vendor survey of 7,600 consumers in 14 countries; older than the other sources.
- [Schmitt, Skiera and Van den Bulte, Referral Programs and Customer Value](https://faculty.wharton.upenn.edu/wp-content/uploads/2012/04/Schmitt-Skiera-vandenBulte-2011-Referral-Programs-Customer-Value.pdf), Journal of Marketing, 2011. Academic study of one German bank, 2006 to 2008.
- The revenue table, unit economics chain, worked lifetime value, monthly report and example are **lowob**'s framework and illustration.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). From Funded Account to Lifetime Value. **lowob**. Published June 30, 2026, updated December 23, 2026. [https://lowob.com/research/from-funded-account-to-lifetime-value/](https://lowob.com/research/from-funded-account-to-lifetime-value/)

BibTeX

```
@online{lowob2026fromfundedaccounttolifet,
  author  = {{lowob RESEARCH}},
  title   = {From Funded Account to Lifetime Value},
  organization = {lowob},
  date    = {2026-06-30},
  urldate = {2026-06-30},
  url     = {https://lowob.com/research/from-funded-account-to-lifetime-value/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how to work out the dormancy rate at which a channel breaks even, and clarified how each of the two leaks costs you.
- December 23, 2026: Added that the worked lifetime values are undiscounted projections, and that 12-month value is a separate measure.
- Jun 30, 2026: First published.

## Next move

Pull last quarter's verified accounts and split them by channel into never funded, funded and active, and funded and dormant. If you can't produce that split, make it the first report you build. **lowob** SYSTEM covers this kind of growth and revenue work, and it starts with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
