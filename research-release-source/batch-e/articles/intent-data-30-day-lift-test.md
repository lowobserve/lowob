---
id: "BE-F4C"
title: "Intent Data Lift Test: A Free 30-Day Test Sheet"
slug: "intent-data-30-day-lift-test"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "new"
datePublished: "2026-12-13"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/intent-data-30-day-lift-test/"
primary_section: "Revenue"
search_query: "how to test intent data"
secondary_queries: ["intent data lift", "intent data backtest", "intent data holdout test", "how to measure intent data roi", "how to score intent data lift"]
seo_title: "Intent Data Lift Test: Free 30-Day Test Sheet (CSV)"
meta_description: "Test an intent data provider in 30 days: a backtest on won deals, a holdout split and a sheet that works out predictive lift, coverage and action lift. Free."
aeo_question: "How do you test an intent data provider before buying?"
ai_summary: "The lowob 30-day intent data lift test is a free CSV built from the lowob top 5 intent data providers review. It runs a backtest on closed-won accounts, then a forward test that splits surging accounts into treated and holdout halves, and calculates predictive lift (opportunity rate of surging accounts over non-surging), coverage (won deals with intent first over all won deals) and action lift (treated over holdout). The buy rule is predictive lift above about 2 and action lift above 1."
social_description: "Intent data can predict buying and still be a bad purchase. This free sheet runs the 30-day backtest and holdout and works out the lift for you."
robots: "index,follow"
language: "en-US"
reading_time: "3-minute read"
pillar: "Revenue"
charts: []
download: "/data/kits/intent-data-30-day-lift-test.csv"
related_services: ["lowob READ"]
cta_source: "batche-be-f4c"
jsonld: {"@context": "https://schema.org", "@type": "Dataset", "name": "30-day intent data lift test (lowob RESEARCH kit)", "description": "A four-week backtest and holdout plan for an intent data provider, with formulas for predictive lift, coverage, action lift and cost per extra opportunity.", "url": "https://lowob.com/research/intent-data-30-day-lift-test/", "creator": {"@type": "Person", "name": "Chris Wells", "url": "https://lowob.com/about/#chris"}, "publisher": {"@type": "Organization", "name": "lowob", "url": "https://lowob.com/"}, "datePublished": "2026-12-13", "dateModified": "2026-12-13", "isBasedOn": "https://lowob.com/research/top-5-intent-data-providers/", "isAccessibleForFree": true, "distribution": {"@type": "DataDownload", "encodingFormat": "text/csv", "contentUrl": "https://lowob.com/data/kits/intent-data-30-day-lift-test.csv"}}
---

# The 30-day intent data lift test: a free test sheet

*By [Chris Wells](https://lowob.com/about/#chris) · Published December 13, 2026 · 3-minute read · Revenue*

<section id="answer">

**This kit turns the test from the [top 5 intent data providers review](https://lowob.com/research/top-5-intent-data-providers/) into one CSV. Week one is a backtest on deals already won. Weeks two to four split this month's surging accounts into a treated half and a holdout half. The sheet then works out predictive lift, coverage and action lift, and applies the review's buy rule: predictive lift above about 2 and action lift above 1.**

</section>

**[Download the CSV](https://lowob.com/data/kits/intent-data-30-day-lift-test.csv)**. Fill in the value column. The example column repeats the illustrative numbers from the review so the formulas can be checked before real data goes in.

## Who should run it?

Count closed-won accounts from the last 24 months first. Under about 50, the sheet says stop: there is no baseline to measure lift against, and first-party data will say more. Teams that pass need four things in place before week one: 5 to 15 topics agreed with sales and found in the vendor's catalog, a fixed account list the vendor can't add to, opportunity creation dates the team trusts, and a named person who keeps the holdout clean.

## What does the sheet calculate?

| Metric | How it is calculated | What it shows |
|---|---|---|
| Predictive lift | Opportunity rate of surging accounts / rate of non-surging accounts | Whether surging accounts are more likely to buy at all. 1.0 means noise |
| Coverage | Won deals with intent in the 90 days before the opportunity / all won deals | How much of the pipeline the signal can see |
| Action lift | Opportunity rate of treated surging / rate of holdout surging | Whether acting on the signal changes anything |
| Cost per extra opportunity | Quarterly contract cost / (surging opportunities minus those expected at the non-surging rate) | What each extra opportunity costs before the team's time |

In the review's illustrative example, 1,000 of 10,000 accounts surge and 40 open an opportunity (4%), while 90 of the other 9,000 do (1%). Predictive lift is 4.0. At the 1% base rate, 10 opportunities were expected from the surging group, so 30 are extra. Coverage is measured on won deals, as the review defines it: won deals that showed intent in the 90 days before the opportunity opened, divided by all won deals. The opportunity counts in this example don't give it, so the week-one backtest file supplies the two numbers.

## Why does action lift decide the purchase?

If treated and holdout surging accounts convert at the same rate, the signal predicts buying but outreach isn't changing it, and the contract pays to watch deals that would have come anyway. The sheet returns "Buy" only when both lift numbers clear the bar, with a prompt to negotiate a six-month term or an exit clause tied to them.

A second block scores the vendor's documentation out of 5: source of signal disclosed, match method described, weekly or faster refresh documented, a public or credibly reported price, and something to backtest against. The review scored Bombora 4, Demandbase 4, 6sense 3, G2 3 and Informa TechTarget 2 on documentation. A low score means more questions in the sales process. The data may still be good.

## Next move

Export closed-won accounts from the last 24 months and ask one broad and one narrow vendor for a historical file on that list. To have the backtest read against the account plan, [book **lowob** READ](https://lowob.com/the-read/).

## Sources

- [**lowob** RESEARCH: Top 5 B2B Intent Data Providers, and How to Test One in 30 Days](https://lowob.com/research/top-5-intent-data-providers/) (published November 29, 2026; read December 13, 2026)

## Changelog

- **December 13, 2026.** Kit published from the 30-day test, lift metrics and documentation score on the top 5 intent data providers review.
- **December 13, 2026 (consistency pass).** Coverage is defined one way throughout, on won deals, matching the review's metric table and its updated worked example.
