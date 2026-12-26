# What Is Intent Data, and How Reliable Is It?

Source: https://lowob.com/research/what-is-intent-data/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-07
Updated: 2026-12-24
Function: Growth

> Summary: Intent data is behavioral evidence that a company is researching a topic, used to time outreach. How it is collected, where it misleads, and how to test it.

Intent data is behavioral evidence that an organization is researching a topic, used to infer that it may be preparing to buy. It comes from your own channels, from partner sites and from third-party publisher networks. It's a useful timing signal at account level and a weak one at person level, so use it to decide where your attention goes first, and still do the qualification.

## What intent data means

Intent data is a record of research behavior attributed to an organization.

There are three common sources. First-party intent comes from your own properties, through website visits, content downloads, pricing page views, product usage and email engagement. Second-party intent is another company's first-party data shared with you, typically a review site or marketplace reporting which accounts viewed your category. Third-party intent is aggregated from networks of publishers you have no relationship with, then resolved to companies and sold as a feed.

| Type | Where it comes from | Strength | Weakness |
| --- | --- | --- | --- |
| First-party | Your site, product, emails | You control it and know the context | Only sees buyers already aware of you |
| Second-party | Review sites, marketplaces, partners | Close to a buying decision | Narrow coverage, one source's audience |
| Third-party | Publisher co-ops and networks | Sees research before buyers find you | Inferred, account-level, hard to audit |

## How third-party intent is built

It's worth understanding the mechanics, since they explain most of the reliability questions.

### Collection

Bombora, a third-party intent provider, collects through a data co-op of publishers, most of which specialize in B2B content. In a 2021 post it said the co-op captures "over 1 billion visits worth of data per day", uses consented data, mainly first-party cookies, and doesn't use bidstream data. Topics are assigned by analyzing the content and metadata of the pages people read.

### Identity resolution

Each visit then has to be attributed to a company. Bombora describes matching consented IP addresses, publisher logins with business email, partner identity graphs and behavioral modeling. It also acknowledged that the shift to remote work from spring 2020 made identity resolution harder across the industry, because home connections don't map to employers.

### Scoring

Most feeds report a change against a baseline instead of an absolute count. Ocean.io, a data platform, publishes documentation for Bombora's Company Surge score that describes a score from 60 to 100, where 60 or above signals a significant increase. The score compares the last three weeks of activity with a 12-week baseline, with new data added weekly, as **lowob**'s [review of intent data providers](https://lowob.com/research/top-5-intent-data-providers/) sets out from Bombora's own pages. Because the score is relative, a small company with little baseline activity can surge on a handful of visits, while a large company's genuine project can be diluted across thousands of employees.

## How reliable it is

Forrester's survey, summarized by principal analyst Brett Kahnke in October 2023, gives a balanced picture. Adoption is high and most users report gains, most often higher outbound response rates and better prospecting. But the results didn't live up to expectations, particularly for sales and overall revenue growth. Only half used intent data for pipeline acceleration and fewer than a third for any customer-focused use, and many lacked reporting that tied intent to revenue.

The practical limits follow from how the data is built:

- **Account level only.** Most third-party intent tells you a company is researching, without naming who. Forrester names this as the top execution challenge.
- **Research, short of buying.** A surge can also come from a competitor, a consultant or a student.
- **Topic taxonomy.** You choose from the provider's topic list, so if your category is new, the topics may not describe it.
- **Overlap.** Using three providers that draw on similar publishers can triple-count the same signal.

## How to test a provider before trusting it

Don't just ask whether surging accounts ever converted. Run a test that compares accounts with the signal against accounts without it.

1. **Fix the population.** Take accounts that already match your ICP, so intent is tested on top of fit.
2. **Split by signal.** Record which accounts surged on your chosen topics during a fixed window, and which did not.
3. **Treat them the same.** Give both groups the same outreach, or none, for 60 to 90 days. If you want a quicker 30-day check that also tests whether acting on the signal helps, use the **lowob** [intent data lift test](https://lowob.com/research/intent-data-30-day-lift-test/).
4. **Compare outcomes.** Look at meetings booked, opportunities created and stage progression. If the surging group doesn't convert measurably better, the signal isn't earning its cost for you.
5. **Record the decision.** Write down which topics you kept, why, and when you'll review them, because signals and topics drift.

To put a price on it, take the made-up example in **lowob**'s [review of intent data providers](https://lowob.com/research/top-5-intent-data-providers/). Over a quarter, 500 surging accounts that got outreach opened 25 opportunities and 500 that were left alone opened 15, so acting on the signal was worth 10 extra. Vendr reports a median of $24,750 a year for Bombora, or about $6,190 a quarter, which makes it about $619 for each extra opportunity. Even that could be luck, because the treated half would have needed 29 to rule chance out. And if you have fewer than about 50 closed-won deals, skip intent data for now, since there's no baseline to test it against.

Treat intent data as borrowed context that helps a person decide where to look. The decision to contact an account, and the reason for it, belong in your own record.

## What lowob would do

- **Use intent for timing.** It can suggest when to look, but fit is a separate question.
- **Expect account-level signals.** Plan how you will find the right people before you buy the feed.
- **Test against a control group.** Knowing that surging accounts converted doesn't prove anything on its own.
- **Watch for overlap.** More providers can mean the same signal counted several times.

## Common questions

### What is intent data in B2B marketing?

It is behavioral evidence, such as content consumption or site visits, that an organization is researching a topic, used to infer which accounts may be in market.

### What is the difference between first-party and third-party intent data?

First-party intent comes from your own website, product and emails. Third-party intent is aggregated from publisher networks you do not own and resolved to companies by a provider.

### How accurate is intent data?

Intent data accuracy varies by provider and by company size. Bombora, for one, says it can match 74% of the business activity it sees to an account, which is its own 2023 figure. Forrester finds most users see benefits, though fewer than they expected, so test it against a control group of your own accounts.

### Can intent data identify individual buyers?

Usually not. Most third-party intent is resolved to the company level, and Forrester reports that finding the right decision-makers is the top challenge for users.

## Sources and notes

- [Forrester, Intent Data Expectations Vs. Reality: What's Working, And Where Are The Gaps?](https://www.forrester.com/blogs/intent-data-expectations-vs-reality-whats-working-and-where-are-the-gaps), October 2023. Analyst blog summarizing Forrester's Q1 2023 Global B2B Intent Data Survey; sample size not stated in the post.
- [Bombora, Company Surge intent data still works despite challenges like remote work and the cookieless future](https://bombora.com/blog/bomboras-company-surge-intent-data-still-works-despite-challenges-like-remote-work-and-the-cookieless-future/), October 2021. Vendor's own account of its collection and identity methods.
- [Ocean.io, Intent and Surge Score explained](https://support.ocean.io/en/articles/7039013-intent-and-surge-score-explained). Third-party product documentation describing Bombora's score scale and baseline; not Bombora's own documentation.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Intent Data, and How Reliable Is It?. **lowob**. Published September 7, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-intent-data/](https://lowob.com/research/what-is-intent-data/)

BibTeX

```
@online{lowob2026whatisintentdata,
  author  = {{lowob RESEARCH}},
  title   = {What Is Intent Data, and How Reliable Is It?},
  organization = {lowob},
  date    = {2026-09-07},
  urldate = {2026-09-07},
  url     = {https://lowob.com/research/what-is-intent-data/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added a worked example of what each extra opportunity costs, when to skip intent data, and Bombora's own match rate.
- December 23, 2026: Corrected the source for Bombora's scoring window and linked the lift test.
- Sep 7, 2026: First published.

## Next move

Pull the accounts that surged on your intent topics last quarter, along with the ICP accounts that didn't. Then compare how many in each group became opportunities, and decide whether the feed is earning its cost.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
