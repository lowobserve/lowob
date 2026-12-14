# Top 5 B2B Intent Data Providers, and How to Test One in 30 Days

Source: https://lowob.com/research/top-5-intent-data-providers/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-13
Function: Growth

> Summary: Bombora, 6sense, Demandbase, G2 and Informa TechTarget compared on signal source, match method, refresh and price, plus a 30-day test to score lift.

<section id="answer">

**The best intent data providers for most B2B teams are Bombora, 6sense, Demandbase, G2 Buyer Intent and Informa TechTarget, and the right one depends on where your buyers do their research.** Each sells a probability that an account is in market. None sells a list of buyers. Test it against your own closed-won accounts before you sign for a year.

</section>

**IN SHORT:** Intent data watches what companies read and tells you which ones are researching your topic more than usual. The five providers here differ in where they watch (publisher co-ops, ad bidstreams, review sites, tech publications) and how they match reading to a company. Most don't publish prices, so the 30-day test at the end of this page is how you find out whether any of them is worth the money for you.

This review is based on vendor documentation and public pricing as of November 2026. These products were not run on live pipeline; the "How do you test" section describes the test.

## Key facts

| | |
|---|---|
| Bombora co-op | Thousands of B2B sites; 25,300+ topics; 86% of co-op data shared only with Bombora |
| Bombora scoring window | Last 3 weeks of activity vs a 12-week baseline, per account and topic |
| Bombora reported price | Median $24,750 a year, range $12,250 to $80,525 (Vendr, 34 purchases, Feb 2026) |
| 6sense identity coverage | 570M+ IP addresses, 75M+ company profiles (vendor figure) |
| Demandbase refresh | Scored weekly; up to 13 months of history; 650,000+ keywords |
| G2 Buyer Intent | Buying Stage and Activity Level update daily; covers G2, Capterra, Software Advice, GetApp |
| Informa TechTarget | 150+ tech editorial sites with registered members |
| Last checked | November 28, 2026 |

## What are you actually buying?

You're buying a guess about which accounts are researching a topic right now. If you're new to the term, start with the explainer on [what intent data is](https://lowob.com/research/what-is-intent-data/).

The mechanics are similar across vendors. A tag or ad system sees someone read an article. The vendor works out which company that reader probably works for, usually from the IP address. It counts reading on each topic per company, compares it with that company's normal level, and flags a spike. Every step loses accuracy: some reading can't be matched, some is matched to the wrong company, and a spike can be one intern writing a school report.

Bombora, to its credit, publishes its own number: it says 74% of business activity it sees is resolved to an account (a 2023 vendor figure). The rest never reaches an account score.

> **If you already know this:** the question that matters isn't "how accurate is it?" but "how much better than random is it on my account list?" Vendor accuracy claims rarely include false positive rates. Even HG Insights, a data vendor writing about its own category in August 2026, says vendors rarely disclose them.

## How do the five providers compare?

| | Bombora Company Surge | 6sense | Demandbase Intent | G2 Buyer Intent | Informa TechTarget Priority Engine |
|---|---|---|---|---|---|
| **Source of signal** | Consent-based tag on a co-op of thousands of B2B sites (gated, paywalled and open content) | Own publisher network with page-level NLP, ad metadata from its own ad platform, your web visits, partner data (Bombora, G2, TrustRadius, PeerSpot, Informa TechTarget) | Bidstream through its own B2B ad platform (1M+ publishers), B2B publisher network, open-web crawl, your site | Actions on G2 and its sister sites: profile, pricing, compare, alternatives and category views, plus competitor views | Research by registered members on 150+ tech editorial sites |
| **Match method** | Deterministic and probabilistic identity resolution; 74% of business activity resolved (2023); 8.5M+ accounts | Mainly IP address, plus cookies and device signals; unconfident matches discarded; account level only | Counts readers per keyword per account, scored against similar-sized accounts (low, medium, high) | Company-level signals on G2; the docs don't describe the matching method | Person level for registered members; account level for your own site visitors |
| **Refresh** | Weekly datasets; 3-week window vs 12-week baseline | Not stated; new keywords live within 24 hours | Weekly; "trending" flag when signals rise two standard deviations in 7 days vs prior 8 weeks | Daily for Buying Stage and Activity Level | No fixed interval stated |
| **Price** | Not public; Vendr reports a $24,750 median a year | Custom quote; Bombora Topic Pack is an add-on (12 Bombora topics included) | Not public | Paid add-on to Professional and Enterprise plans (pricing guide updated Aug 2025) | Not public |
| **Best for** | Broad topic coverage to feed other tools | Teams buying a full account platform | Teams running ads and account scoring together | Software vendors whose buyers compare on review sites | Selling to IT and tech buyers |
| **lowob score** | 4/5 | 3/5 | 4/5 | 3/5 | 2/5 |

**Scoring (5 points):** one point each for documentation, not product quality: (1) the source of signal is clearly disclosed, (2) the match method is described, (3) a refresh cadence of weekly or faster is documented, (4) a public or credibly reported price exists, and (5) the docs give you something to test with, such as history you can backtest against. Bombora loses the testing point because its pages don't state how much history you get. 6sense loses refresh and price. Demandbase loses price. G2 loses match method and price. Informa TechTarget loses refresh, price and the testing point. A low score means you'll need to ask more questions in the sales process. The data may still be good.

## Which provider fits which team?

**Pick Bombora if you want breadth and plan to pipe it elsewhere.** It's a data source with no app of its own; the co-op is consent-based and mostly exclusive. The catch: you get topics, not keywords you invent, so your category needs to exist in its 25,300+ topic list.

**Pick 6sense if you're buying an account platform anyway.** Intent is one input among web visits, CRM data and partner feeds, so you're testing a blend, and each partner source needs its own subscription.

**Pick Demandbase if ads and account scoring sit in the same team.** Its bidstream source comes from its own ad platform, and its scoring docs are the most explicit of the five, down to reader thresholds by company size. Bidstream (data from ad auctions) is broad but noisy, so weight its trending flags over single spikes.

**Pick G2 if you sell software and your buyers compare on review sites.** A pricing page view or a head-to-head comparison is about as close to buying as third-party intent gets. Coverage is narrow: only people who visit G2 and its sister sites.

**Pick Informa TechTarget if you sell to IT buyers.** Registered members give you person-level research, which is rarer. Its pages are thin on mechanics and price, so expect to dig.

**Skip intent data for now if** you have fewer than about 50 closed-won deals to test against. You can't measure lift without a baseline, and your own data will tell you more. See [intent data vs first-party data](https://lowob.com/research/intent-data-vs-first-party-data/) for that trade-off.

## How do you test an intent provider in 30 days?

You run two tests: a backtest on deals you already won, then a forward test with a holdout. Ask the vendor for a trial or a historical file on your target account list. If they won't give you either, that tells you something.

![A 30-day intent data test in four weeks](https://lowob.com/research/top-5-intent-data-providers/lowob-intent-30-day-test.svg)

| Week | What you do | What you get |
|---|---|---|
| 1 | Send the vendor your target account list plus closed-won and closed-lost accounts from the last 12 to 24 months. Ask for intent history on your topics | A backtest file |
| 1 | Check how many won deals showed intent in the 90 days before the opportunity opened | Coverage |
| 2 | Take this month's surging accounts and randomly split them in half: treated and holdout | A fair comparison |
| 2 to 4 | Sales and ads act on the treated half only. Nobody touches the holdout differently | Action lift |
| 4 | Compare meetings and opportunities across treated, holdout and non-surging accounts | Your lift score |

Thirty days shows meetings and early opportunities. Closed revenue takes longer. That's enough to decide whether to buy a year.

**Checklist before you start:**

- One topic list, agreed with sales, of 5 to 15 topics close to your product.
- A fixed account list. Don't let the vendor add accounts during the test.
- Opportunity creation dates in your CRM that you trust.
- A named person who keeps the holdout clean.

## How do you score lift?

Lift is the opportunity rate of surging accounts divided by the opportunity rate of everyone else on the same list. A lift of 1.0 means the signal is noise. Track three numbers, because each catches a different failure.

| Metric | How to calculate | What it tells you |
|---|---|---|
| Predictive lift | Opportunity rate of surging accounts / rate of non-surging accounts | Whether surging accounts are more likely to buy at all |
| Coverage | Won deals with intent before the opportunity / all won deals | How much of your pipeline the signal can see |
| Action lift | Opportunity rate of treated surging / rate of holdout surging | Whether acting on the signal changes anything |

**Worked example (illustrative numbers, not a real company):** you have 10,000 target accounts. In one quarter, 1,000 surge and 40 of them open an opportunity, a 4% rate. Of the 9,000 that don't surge, 90 open one, a 1% rate. Predictive lift is 4.0. Coverage is counted on won deals, as the table defines it, so it comes from the week 1 backtest file rather than from these opportunity counts. If you paid the Vendr median for Bombora, $24,750 a year, a quarter costs about $6,190. Without the signal you'd have expected 10 opportunities from those 1,000 accounts at the 1% base rate, so 30 are extra, about $206 each before your team's time. Then check action lift: if treated and holdout surging accounts convert at the same rate, the signal predicts buying but your outreach isn't changing it, and you're paying to watch deals that would have come anyway.

That last point is the one teams miss. Intent can be a good predictor and still a bad purchase. If you want to fold the signal into scoring, the piece on [lead scoring vs account scoring](https://lowob.com/research/lead-scoring-vs-account-scoring/) covers where it fits. The whole test, with these formulas, is a free sheet: the [30-day intent data lift test](https://lowob.com/research/intent-data-30-day-lift-test/) ([CSV](https://lowob.com/data/kits/intent-data-30-day-lift-test.csv)).

## What **lowob** would do

1. Pull your closed-won accounts from the last 24 months this week and count them. Under 50, stop here and use first-party data.
2. Write 10 topics with sales. Check each exists in the vendor's catalog.
3. Ask two vendors (one broad, one narrow, such as Bombora and G2) for a historical file on your account list, and compare coverage side by side.
4. Run the 30-day holdout with whichever has better backtest coverage.
5. Buy only if predictive lift is above about 2 and action lift is above 1. Negotiate a 6-month term or an exit clause tied to those numbers.

## Common questions

### What is the best intent data provider?

There isn't one best provider, there's a best fit for where your buyers research. Bombora is the broadest third-party co-op, Demandbase and 6sense bundle intent into an account platform, G2 shows people comparing software on review sites, and Informa TechTarget shows registered tech buyers on its own publications.

### Bombora vs 6sense: what's the difference?

Bombora is a data source: a co-op of publisher sites that reports which companies are researching which topics more than usual. 6sense is a platform that combines its own keyword signals, your web visits and partner data, including Bombora, into account scores and workflows. 6sense lists a Bombora Topic Pack as an add-on.

### How much does intent data cost?

Most providers don't publish prices. Vendr reports a median Bombora contract of $24,750 a year across 34 purchases, with a range of $12,250 to $80,525. G2 sells Buyer Intent as a paid add-on to its Professional and Enterprise plans. 6sense, Demandbase and Informa TechTarget quote on request.

### Is intent data accurate?

It's a probability. Providers resolve anonymous reading to companies with IP and cookie matching, and part of that activity can't be resolved or is resolved wrongly. Test it against your own closed-won accounts before you trust any vendor's accuracy number.

### How do I test intent data before buying?

Ask for historical data on your target account list and check whether your won deals showed intent in the 90 days before the opportunity opened. Then run a forward test with a holdout group that sales doesn't contact, and compare opportunity rates after 30 days.

### How do I score intent data lift?

Divide the opportunity rate of surging accounts by the rate of non-surging accounts in the same list. A lift of 1.0 means the signal tells you nothing. Also measure coverage: the share of your won deals that showed intent first.

### Is intent data worth it for a small team?

Usually not as a first purchase. If you have fewer than a few thousand target accounts or fewer than 50 closed-won deals to test against, start with your own website visits and CRM data, then add a narrow source like G2 if your buyers use review sites.

### What's the difference between first-party and third-party intent?

First-party intent is behavior on your own properties, like pricing page visits. Third-party intent is behavior elsewhere, like reading articles on publisher sites. First-party is more accurate but only covers people who already found you.

## Next move

Export your closed-won accounts from the last 24 months today and send them to one vendor with a request for a backtest file. If you need the basics first, read [what intent data is](https://lowob.com/research/what-is-intent-data/) and [intent data vs first-party data](https://lowob.com/research/intent-data-vs-first-party-data/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

LISTED HERE, OR SHOULD BE?

## Tell **lowob** what is new.

Building a product or service that belongs here? Running a raise, a program or a deadline founders should know about? Changed your pricing, terms or dates? Send a brief and it will be reviewed for the next update. Every claim is checked at the source, and listings are never paid for.

## Sources

- [Bombora: Company Surge intent data](https://bombora.com/intent/)
- [Bombora: the Data Co-op](https://bombora.com/data/)
- [Bombora blog: identity resolution match rate (Sep 29, 2023)](https://bombora.com/blog/identity-resolution-match-rate/)
- [Vendr: Bombora pricing (34 purchases, updated Feb 2026)](https://www.vendr.com/marketplace/bombora)
- [6sense: B2B intent data](https://6sense.com/platform/intent-data)
- [6sense: pricing](https://6sense.com/pricing)
- [Demandbase Support: Understanding Demandbase Intent](https://support.demandbase.com/hc/en-us/articles/360056755791)
- [G2 Documentation: Buyer Intent](https://documentation.g2.com/docs/buyer-intent)
- [G2: external pricing guide (updated Aug 2025)](https://sell.g2.com/hubfs/External%20Pricing%20Guide%20PDF%20FY26-Q4.pdf?hsLang=en)
- [Informa TechTarget: Priority Engine](https://www.informatechtarget.com/PriorityEngine)
- [HG Insights: The Hidden Cost of a 50% Hit Rate (vendor report, Aug 2026)](https://hginsights.com/wp-content/uploads/2026/08/HG-Insights-Insight-Report_-The-Hidden-Cost-of-a-50-Hit-Rate.pdf)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
