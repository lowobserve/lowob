# How to Run an Incrementality Test on a B2B Budget

Source: https://lowob.com/research/b2b-incrementality-test-guide/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Growth

> Summary: Run a B2B incrementality test on about $10,000: one channel, one region split, one outcome you can count. Steps, a worked example and noisy results.

**You can run a B2B incrementality test on about $10,000 if you test one channel, split your market into matched groups of regions, and measure one outcome you can count every week, like demo requests.** Keep ads running in one group, pause them in the other for four to six weeks, and compare the change against how the two groups tracked before.

**IN SHORT:** Big lift studies need big budgets because they're chasing small effects. A B2B team can get around that by asking a blunter question, which is whether this channel is doing anything at all and whether it's close to what the platform claims. A region holdout on one channel, read honestly, answers that for the cost of pausing the channel in some regions for four to six weeks.

## Key facts

|  |  |
| --- | --- |
| Test design | Geo holdout: pause one channel in some regions, keep it on in others |
| Regions needed | At least 10 for a two-group design (Google GeoX guidance) |
| Pre-period | Around 90 days of weekly or daily history (the GeoLift walkthrough example uses 90 days) |
| Test length | 4 to 6 weeks; GeoX uses 28 days in its example and suggests 6 to 8 weeks for volatile metrics |
| Cooldown | 1 to 2 weeks after the test (GeoX) |
| Pre-test fit check | Groups should track closely; GeoX recommends R² of at least 0.8 |
| Confidence level | GeoLift's default alpha is 0.1 (90% confidence) |
| Budget in this guide | About $10,000 of media in the regions that keep their ads on during the test |

## Why is incrementality hard in B2B?

It's hard because B2B has small numbers, long cycles and buyers who touch a lot of channels before they ever fill in a form. A consumer brand can count thousands of purchases a day, but a B2B company might see 100 demo requests a month, with deals closing months later.

That breaks the usual approach in two ways. The first is that user-level lift studies run by ad platforms need volume your account may not have, and Google's geography-based Conversion Lift is only available through an account representative, with a feasibility rating it advises you not to ignore. The second is that platform-reported conversions count people who saw or clicked an ad and later converted, including the ones who would've converted anyway, and that's the gap an incrementality test measures. If the difference is new to you, start with [what incrementality testing is](https://lowob.com/research/what-is-incrementality-testing/) and [attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/).

The fix is to ask a smaller question. You aren't trying to measure a 3% lift with precision. You're trying to find out whether a channel you spend real money on is driving roughly what it claims, or only a fraction of it.

## How does a geo holdout test work?

![Line chart of weekly demo requests in two region groups. They move together for about 90 days, then group B pauses ads for 4 to 6 weeks and drops below group A; the extra gap during the test is the lift. A 1 to 2 week cooldown follows. Illustrative shape, not data.](https://lowob.com/research/b2b-incrementality-test-guide/lowob-geo-holdout-timeline.svg)

A geo holdout splits your market into two groups of regions that behave alike, then changes only one thing in one group. In a go-dark test, that change is pausing a channel. Google's GeoX docs describe go-dark, heavy-up and holdback designs, and for a small B2B budget go-dark is the cheapest, since you save money instead of spending more.

You compare each group against its own history. Say group B produced a steady share of group A's demos before the test. If that share drops during the test, the drop is your estimate of what the ads were doing. Regions work because you can target ads by location, and you usually know a lead's state or country from your form or CRM without any user-level tracking. Google's comparison of its own lift types calls geo splits noisier than user splits, but notes they capture offline conversions and work across channels, which suits B2B.

## Which design fits your budget?

| Design | What you do | Cost | Fits when |
| --- | --- | --- | --- |
| Go-dark holdout | Pause the channel in test regions | Saves spend during the test | You already spend on the channel and want to know if it works |
| Heavy-up | Increase spend in test regions | Extra media | You want to know if more spend would pay |
| Platform lift study | Ad platform runs the split | Media, plus access requirements | You have a rep and enough volume |
| Matched-market launch | Launch a new channel in some regions only | The new spend | You're testing a channel you don't run yet |

If it's your first test and you've got $10,000, going dark on an existing channel gets you the most answer per dollar.

## The step plan

1. **Pick one channel.** Choose the one with the biggest spend and the least certainty, which is often paid social or non-brand search. Test one at a time, or you won't know which one moved the number.
2. **Pick one outcome you can count.** Use the earliest stage that matters, such as demo requests, trial sign-ups or sales-accepted leads. You need the region on every record and enough volume that each group sees dozens per test window. A handful won't tell you anything.
3. **Pull the history.** Get weekly counts by region for at least the last 90 days. The GeoLift tool wants location, date and the outcome as columns, with no gaps.
4. **Split the regions.** Use at least 10 (US states, metro areas or countries). GeoX suggests random assignment if you have 10 to 20, and with more than that you group similar regions first, then randomize within each group. Keep your largest regions out if one would swamp a group.
5. **Check the fit.** Plot both groups over the pre-period and make sure they rise and fall together. GeoX recommends an R² (how closely one group predicts the other) of at least 0.8 and warns against going below 0.5. If the fit is poor, split them again.
6. **Write down the decision rule before you start.** For example: "If incremental cost per demo is under $600, we keep the channel; if the range rules out the platform's number, we cut its reported CPA from planning."
7. **Run it.** Pause the channel in group B for four to six weeks, covering at least one full buying cycle for your earliest outcome (the GeoLift walkthrough's rule of thumb). Freeze other changes in those regions: no new campaigns, no pricing changes.
8. **Cool down, then read.** Leave a one to two week cooldown so late conversions land, then analyze.

## A worked example

Here's how one test might play out, with illustrative numbers throughout.

A software company spends on LinkedIn ads across the US and gets about 150 demo requests a month. LinkedIn reports 70 conversions a month from its ads.

**The setup.** It splits the 20 states that bring in most of its demos into two groups with similar demo volume. Over the 90-day pre-period, group B produced 0.95 demos for every demo in group A, and the two tracked closely week to week.

**The test.** For six weeks, ads keep running in group A, which spends $10,000. Ads pause in group B.

| Group | Demos during test | Ads |
| --- | --- | --- |
| A | 95 | On, $10,000 |
| B | 70 | Paused |

**The math.**

| Step | Calculation | Result |
| --- | --- | --- |
| What A would have done without ads | 70 / 0.95 | 73.7 demos |
| Incremental demos | 95 minus 73.7 | 21.3 demos |
| Incremental cost per demo | $10,000 / 21.3 | about $470 |
| LinkedIn-reported conversions in A over the same period | (from the platform report) | 45 |
| Platform-reported cost per demo | $10,000 / 45 | about $222 |

So the channel does work, but it drives about half of what the platform says, and each extra demo costs about twice as much.

## How do you read noisy results?

Read the range around the estimate as well as the estimate itself. Small counts are noisy and in B2B that noise is often as big as the effect.

A rough way to size it is to treat each count as varying by about its square root, which is a standard assumption for counts of independent events. In the example, 95 demos vary by about 9.7 and the 73.7 baseline by about 8.8, so the incremental estimate of 21.3 has a standard error of about 13.

| Confidence | Range for incremental demos | Includes zero? |
| --- | --- | --- |
| 90% (plus or minus 1.645 x 13) | about -0.1 to 43 | Just |
| 95% (plus or minus 1.96 x 13) | about -4 to 47 | Yes |

A statistician would call the lift not significant at 95%, but look at what the range rules out. At 90%, even the top of the range, 43, sits below the platform's 45, so the test says the platform overcounts. At 95% the top is 47, so it can't quite say that. Either way, the honest number to plan with is closer to 21 than 45, and you can act on that without a significant lift.

Now try the example rule from the step plan, which was to keep the channel if an incremental demo costs under $600. At $10,000 of spend that means at least 16.7 extra demos, and the estimate of 21.3 clears it, but 16.7 also sits well inside the range, so this test can't settle that question. Running it a bit longer won't help much either. If the true lift stayed at 21.3 demos for every $10,000, you'd need roughly 20 times the data before the low end of a 90% range got above 16.7.

So when you write your rule, pick a number that's a long way from where you expect the result to land. "Is the platform's 45 right?" was a question this test could just about answer, while "is it $470 or $600 a demo?" wasn't. If the decision really does hang on a gap that small, save the effort, set the budget on judgment and use the test for a channel you have bigger doubts about.

Three rules for noisy results:

- **Decide what number would change your plan, before you look.** A result is useful if its range is entirely on one side of that number.
- **Use 90% confidence for go or no-go marketing calls.** GeoLift uses alpha 0.1 as its default. Be stricter only when the decision is expensive to reverse.
- **Treat the square-root shortcut as a floor on noise.** Real data varies more than that (weekly swings, one big account), so actual ranges are wider. If you have the history, run GeoLift's market selection or GeoX to get a proper minimum detectable effect, which is the smallest lift the test can reliably see. In the GeoLift walkthrough, a 15-day test in two cities had a minimum detectable effect of about 10%.

If the range is too wide to decide anything, don't just run it again the same way. Run it longer, add regions or move to a higher-volume outcome. The guide to [tests that close questions](https://lowob.com/research/tests-that-close-questions/) covers how to size a test so it ends with a decision.

## What can go wrong?

Contamination is a common way for geo tests to fail, so look for these before you question the statistics.

- **Ads leak across borders.** Location targeting isn't perfect, and a remote buyer can live in one state while their company sits in another. If you route leads by company HQ region, use that.
- **Sales behavior changes.** If reps hear about the test and push harder in the dark regions, what you end up measuring is the reps. Tell as few people as possible.
- **Something else changes.** An event, a press hit or a price change in one group breaks the comparison. Log everything that happens during the window.
- **The outcome is too late.** A six-week test that measures closed deals will show almost nothing. Measure the first stage and follow those leads into pipeline afterward.
- **One region dominates.** If California is a third of your demos, leave it out of both groups, or run it as its own test against a set of other states that tracks it.

## What lowob would do

1. Pick the channel with the most spend and least certainty, and confirm you can target it by region.
2. Export 90 days of demo requests (or your earliest real outcome) by region and week.
3. Split at least 10 regions into two groups and plot them. Re-split until they track.
4. Write the decision rule and share it with whoever owns the budget.
5. Run a six-week go-dark in one group, then a two-week cooldown.
6. Report the range, the platform's number and the decision, on one page.

## Common questions

### What is a B2B incrementality test?

It's an experiment that measures how many extra leads, demos or deals a channel causes, by comparing a group that sees your ads with a similar group that doesn't. It tells you what would've happened anyway, which platform-reported conversions can't.

### Can you run an incrementality test with $10,000?

Yes, if you test one channel, split by region and measure an outcome with enough volume, like demo requests or sign-ups. A go-dark test, where you pause spend in some regions, can even cost less than business as usual.

### How long should a B2B incrementality test run?

Four to six weeks for most B2B tests. Google's GeoX docs use a 28-day example and suggest six to eight weeks for volatile metrics, plus a one to two week cooldown before you read the final numbers.

### How many regions do I need for a geo test?

At least 10 for a simple two-group design, according to Google's GeoX guidance. With 10 to 20 regions, assign them at random; with more, group similar regions first and randomize within each group.

### What outcome should a B2B incrementality test measure?

The earliest outcome that matters to revenue and that you can count by region and week: demo requests, trial sign-ups or sales-accepted leads. Closed revenue is too slow and too rare for a small test.

### What if the incrementality test result isn't statistically significant?

Look at the range before you call it a failure, because the verdict on its own can mislead. A wide range that still rules out the platform's reported number tells you the platform is overcounting, and that's often the decision you needed.

### Can I use LinkedIn or Google's built-in lift tests instead?

Sometimes you can. Google's geography-based Conversion Lift needs an account representative and a feasibility check. LinkedIn's ads testing page describes A/B tests and Brand Lift. Ask your rep what conversion lift options your account has. A do-it-yourself region split works either way.

### What's the difference between incrementality and attribution?

Attribution splits credit for the conversions that happened among the touchpoints. Incrementality asks how many of those conversions would've happened without the ad at all, and you need an experiment to answer that.

In this series · Incrementality

- [What Is Incrementality Testing?](https://lowob.com/research/what-is-incrementality-testing/) Definition hub
- [Attribution vs Incrementality: What Did Your Marketing Actually Cause?](https://lowob.com/research/attribution-vs-incrementality/) Comparison
- [What Is a Geo-Lift Test?](https://lowob.com/research/what-is-a-geo-lift-test/) Method: geo-lift

## Next move

This week, export 90 days of demo requests by state and plot two random halves against each other, and if they track, you've got a test. For the background, read [what incrementality testing is](https://lowob.com/research/what-is-incrementality-testing/), and to size it so it ends in a decision, read [tests that close questions](https://lowob.com/research/tests-that-close-questions/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Google Meridian: GeoX FAQs](https://developers.google.com/meridian/geox/faqs)
- [GeoLift (Meta open source): Walkthrough](https://facebookincubator.github.io/GeoLift/docs/GettingStarted/Walkthrough)
- [Google Ads Help: Set up Conversion Lift based on geography](https://support.google.com/google-ads/answer/14097193?hl=en)
- [Google Ads Help: Comparing lift types](https://support.google.com/google-ads/answer/14097991)
- [LinkedIn Marketing Solutions: Ads testing](https://business.linkedin.com/advertise/ads/testing)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Run an Incrementality Test on a B2B Budget. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/b2b-incrementality-test-guide/](https://lowob.com/research/b2b-incrementality-test-guide/)

BibTeX

```
@online{lowob2026b2bincrementalitytestgui,
  author  = {{lowob RESEARCH}},
  title   = {How to Run an Incrementality Test on a B2B Budget},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/b2b-incrementality-test-guide/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added what the worked example can and can't decide under a $600 cost-per-demo rule, and corrected which regions the $10,000 is spent in.
- December 23, 2026: Corrected the monthly totals in the worked example so they fit the test numbers, and dropped an unsourced claim about how often contamination causes failures.
- Nov 29, 2026: First published.
