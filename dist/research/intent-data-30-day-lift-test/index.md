# Intent Data Lift Test: A Free 30-Day Test Sheet

Source: https://lowob.com/research/intent-data-30-day-lift-test/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-13
Updated: 2026-12-23
Function: Revenue

> Summary: Test an intent data provider in 30 days: a backtest on won deals, a holdout split and a sheet that works out predictive lift, coverage and action lift. Free.

**This kit turns the test from the [top 5 intent data providers review](https://lowob.com/research/top-5-intent-data-providers/) into one CSV. Week one is a backtest on deals already won. Weeks two to four split this month's surging accounts into a treated half and a holdout half. The sheet then works out predictive lift, coverage and action lift, and says buy when predictive lift is above 2 and action lift is above 1. The review asks for action lift clearly above 1, so check the counts yourself before you sign.**

**[Download the CSV](https://lowob.com/data/kits/intent-data-30-day-lift-test.csv)**. Fill in the value column. The example column repeats the illustrative numbers from the review so the formulas can be checked before real data goes in.

## Who should run it?

Count your closed-won accounts from the last 24 months first. If there are fewer than about 50, the sheet says stop, since there's no baseline to measure lift against and first-party data will say more. If you pass, you need four things in place before week one, which are 5 to 15 topics agreed with sales and found in the vendor's catalog, a fixed account list the vendor can't add to, opportunity creation dates the team trusts, and a named person who keeps the holdout clean.

## What does the sheet calculate?

| Metric | How it is calculated | What it shows |
| --- | --- | --- |
| Predictive lift | Opportunity rate of surging accounts / rate of non-surging accounts | Whether surging accounts are more likely to buy at all. 1.0 means noise |
| Coverage | Won deals with intent in the 90 days before the opportunity / all won deals | How much of the pipeline the signal can see |
| Action lift | Opportunity rate of treated surging / rate of holdout surging | Whether acting on the signal changes anything |
| Cost per extra opportunity | Quarterly contract cost / (surging opportunities minus those expected at the non-surging rate) | A best case for what each extra opportunity costs before the team's time |

In the review's illustrative example, 1,000 of 10,000 accounts surge and 40 open an opportunity (4%), while 90 of the other 9,000 do (1%), which makes predictive lift 4.0. At the 1% base rate, you'd expect 10 opportunities from the surging group, so 30 are extra. Coverage is measured on won deals, as the review defines it: won deals that showed intent in the 90 days before the opportunity opened, divided by all won deals. The opportunity counts in this example don't give it, so the week-one backtest file supplies the two numbers.

Read the sheet's cost per extra opportunity as a best case. It credits the signal with all 30, though many of those accounts may have been about to buy whether you called them or not. The review prices it from the two halves instead, with 25 opportunities in the treated 500 against 15 in the holdout, so 10 are extra. Take the median Bombora contract Vendr reports, $24,750 a year or about $6,190 a quarter, and that's about $619 each, where the sheet's formula would give about $206. So work out the treated against holdout version by hand before you compare it with what an opportunity costs you today. Even that gap could be luck. With 15 in the holdout, the treated half would need 29 to pass the test described in the next section.

## Why does action lift decide the purchase?

If treated and holdout surging accounts convert at the same rate, the signal predicts buying but outreach isn't changing it, and the contract pays to watch deals that would have come anyway. The sheet returns "Buy" only when both lift numbers clear the bar, with a prompt to negotiate a six-month term or an exit clause tied to them.

The sheet clears any action lift above 1, so look at the counts behind it before you sign. Say you split the example's 1,000 surging accounts into two halves of 500, and the holdout opens opportunities at the same 4%, which is 20. If outreach did nothing at all, the treated half could still land a few above or below 20 by luck. On a standard test at 95% confidence (Fisher's exact, two-sided), the treated half would need 36 opportunities, a lift of 1.8, before you could rule luck out. At 25 against 20 the lift is 1.25 and the sheet would pass it, but a gap at least that big, in one direction or the other, turns up more than half the time by chance.

A second block scores the vendor's documentation out of 5, with a point to check for each of these: source of signal disclosed, match method described, weekly or faster refresh documented, a public or credibly reported price, and something to backtest against. The review scored Bombora 4, Demandbase 4, 6sense 3, G2 3 and Informa TechTarget 2 on documentation. A low score means you should ask more questions in the sales process, though the data may still be good.

## Next move

Export your closed-won accounts from the last 24 months and ask one broad and one narrow vendor for a historical file on that list. To have the backtest read against your account plan, [book **lowob** READ](https://lowob.com/the-read/).

## Sources

- [**lowob** RESEARCH: Top 5 B2B Intent Data Providers, and How to Test One in 30 Days](https://lowob.com/research/top-5-intent-data-providers/) (published November 29, 2026; read December 13, 2026)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Intent Data Lift Test: A Free 30-Day Test Sheet. **lowob**. Published December 13, 2026, updated December 23, 2026. [https://lowob.com/research/intent-data-30-day-lift-test/](https://lowob.com/research/intent-data-30-day-lift-test/)

BibTeX

```
@online{lowob2026intentdata30daylifttest,
  author  = {{lowob RESEARCH}},
  title   = {Intent Data Lift Test: A Free 30-Day Test Sheet},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/intent-data-30-day-lift-test/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Explained why the sheet's cost per extra opportunity is a best case, and how to work it out from the treated and holdout halves.
- December 23, 2026: Matched the buy rule to the review it comes from and added how big a gap has to be before it counts.
- **December 13, 2026.** Kit published from the 30-day test, lift metrics and documentation score on the top 5 intent data providers review.
