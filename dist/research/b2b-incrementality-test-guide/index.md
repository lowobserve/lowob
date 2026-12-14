# How to Run an Incrementality Test on a B2B Budget

Source: https://lowob.com/research/b2b-incrementality-test-guide/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Growth

> Summary: Run a B2B incrementality test on about $10k: one channel, one region split, one outcome you can count. Step plan, worked example and how to read noisy results.

<section id="answer">

**You can run a B2B incrementality test on about $10,000 if you test one channel, split your market into matched groups of regions, and measure one outcome you can count every week, like demo requests.** Keep ads running in one group, pause them in the other for four to six weeks, and compare the change against how the two groups tracked before.

</section>

**IN SHORT:** Big lift studies need big budgets because they chase small effects. A B2B team can skip that by asking a blunter question: is this channel doing anything at all, and is it close to what the platform claims? A region holdout on one channel, read honestly, answers that for the cost of a month of paused spend.

## Key facts

| | |
|---|---|
| Test design | Geo holdout: pause one channel in some regions, keep it on in others |
| Regions needed | At least 10 for a two-group design (Google GeoX guidance) |
| Pre-period | Around 90 days of weekly or daily history (the GeoLift walkthrough example uses 90 days) |
| Test length | 4 to 6 weeks; GeoX uses 28 days in its example and suggests 6 to 8 weeks for volatile metrics |
| Cooldown | 1 to 2 weeks after the test (GeoX) |
| Pre-test fit check | Groups should track closely; GeoX recommends R² of at least 0.8 |
| Confidence level | GeoLift's default alpha is 0.1 (90% confidence) |
| Budget in this guide | About $10,000 of media in the treated regions over the test |

## Why is incrementality hard in B2B?

It's hard because B2B has small numbers, long cycles and buyers who touch many channels before they ever fill in a form. A consumer brand can count thousands of purchases a day. A B2B company might see 100 demo requests a month, and a deal closes months later.

That breaks the usual approach in two ways. First, user-level lift studies run by ad platforms need volume your account may not have, and Google's geography-based Conversion Lift is only available through an account representative, with a feasibility rating it advises you not to ignore. Second, platform-reported conversions count people who saw or clicked an ad and later converted, including the ones who would have converted anyway. That's the gap an incrementality test measures. If the difference is new to you, start with [what incrementality testing is](https://lowob.com/research/what-is-incrementality-testing/) and [attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/).

The fix is to shrink the question. You aren't trying to measure a 3% lift with precision. You're trying to find out whether a channel you spend real money on is driving roughly what it claims, or a fraction of it.

## How does a geo holdout test work?

![Line chart of weekly demo requests in two region groups. They move together for about 90 days, then group B pauses ads for 4 to 6 weeks and drops below group A; the extra gap during the test is the lift. A 1 to 2 week cooldown follows. Illustrative shape, not data.](https://lowob.com/research/b2b-incrementality-test-guide/lowob-geo-holdout-timeline.svg)

A geo holdout splits your market into two groups of regions that behave alike, then changes only one thing in one group. In a go-dark test, the change is pausing a channel. Google's GeoX docs describe go-dark, heavy-up and holdback designs; for a small B2B budget, go-dark is the cheapest because it saves money rather than spending more.

You compare each group against its own history. Before the test, group B produced some steady share of group A's demos. During the test, if group B's share drops, that drop is what the ads were doing. Regions work because you can target ads by location and you usually know a lead's state or country from your form or CRM, without any user-level tracking. Google's comparison of its own lift types calls geo splits noisier than user splits, but notes they capture offline conversions and work across channels, which suits B2B.

## Which design fits your budget?

| Design | What you do | Cost | Fits when |
|---|---|---|---|
| Go-dark holdout | Pause the channel in test regions | Saves spend during the test | You already spend on the channel and want to know if it works |
| Heavy-up | Increase spend in test regions | Extra media | You want to know if more spend would pay |
| Platform lift study | Ad platform runs the split | Media, plus access requirements | You have a rep and enough volume |
| Matched-market launch | Launch a new channel in some regions only | The new spend | You're testing a channel you don't run yet |

For a first test on $10,000, go-dark on an existing channel gives the most answer per dollar.

## The step plan

1. **Pick one channel.** Choose the one with the biggest spend and the least certainty, often paid social or non-brand search. Test one at a time, or you won't know which one moved the number.
2. **Pick one outcome you can count.** Use the earliest stage that matters: demo requests, trial sign-ups or sales-accepted leads. You need the region on every record and enough volume that each group sees dozens per test window. A handful won't tell you anything.
3. **Pull the history.** Get weekly counts by region for at least the last 90 days. The GeoLift tool wants location, date and the outcome as columns, with no gaps.
4. **Split the regions.** Use at least 10 (US states, metro areas or countries). With 10 to 20, GeoX suggests random assignment; with more, group similar regions first, then randomize within each group. Keep your largest regions out if one would swamp a group.
5. **Check the fit.** Plot both groups over the pre-period. They should rise and fall together. GeoX recommends an R² (how closely one group predicts the other) of at least 0.8 and warns against going below 0.5. If the fit is poor, re-split.
6. **Write down the decision rule before you start.** For example: "If incremental cost per demo is under $600, we keep the channel; if the range rules out the platform's number, we cut its reported CPA from planning."
7. **Run it.** Pause the channel in group B for four to six weeks, covering at least one full buying cycle for your earliest outcome (the GeoLift walkthrough's rule of thumb). Freeze other changes in those regions: no new campaigns, no pricing changes.
8. **Cool down, then read.** Leave a one to two week cooldown so late conversions land, then analyze.

## A worked example

One test plays out like this (illustrative numbers throughout).

A software company spends on LinkedIn ads across the US and gets about 120 demo requests a month. LinkedIn reports 60 conversions a month from its ads.

**The setup.** It splits 20 states into two groups with similar demo volume. Over the 90-day pre-period, group B produced 0.95 demos for every demo in group A, and the two tracked closely week to week.

**The test.** For six weeks, ads keep running in group A, which spends $10,000. Ads pause in group B.

| Group | Demos during test | Ads |
|---|---|---|
| A | 95 | On, $10,000 |
| B | 70 | Paused |

**The math.**

| Step | Calculation | Result |
|---|---|---|
| What A would have done without ads | 70 / 0.95 | 73.7 demos |
| Incremental demos | 95 minus 73.7 | 21.3 demos |
| Incremental cost per demo | $10,000 / 21.3 | about $470 |
| LinkedIn-reported conversions in A over the same period | (from the platform report) | 45 |
| Platform-reported cost per demo | $10,000 / 45 | about $222 |

So the channel works, but it drives about half of what the platform says, and each extra demo costs about twice as much.

## How do you read noisy results?

Read the range around the estimate as well as the estimate. Small counts are noisy, and in B2B that noise is often as big as the effect.

A rough way to size it: treat each count as varying by about its square root (a standard assumption for counts of independent events). In the example, 95 demos vary by about 9.7 and the 73.7 baseline by about 8.8, so the incremental estimate of 21.3 has a standard error of about 13.

| Confidence | Range for incremental demos | Includes zero? |
|---|---|---|
| 90% (plus or minus 1.645 x 13) | about -0.3 to 43 | Just |
| 95% (plus or minus 1.96 x 13) | about -4 to 47 | Yes |

A statistician would call the lift not significant at 95%. But look at what the range rules out. At 90%, even the top of the range, 43, sits below the platform's 45, so the test says the platform overcounts. At 95% the top is 47, so it can't quite say so. Either way, the honest planning number is closer to 21 than 45. That's a decision you can act on without a significant lift.

Three rules for noisy results:

- **Decide what number would change your plan, before you look.** A result is useful if its range is entirely on one side of that number.
- **Use 90% confidence for go or no-go marketing calls.** GeoLift uses alpha 0.1 as its default. Be stricter only when the decision is expensive to reverse.
- **Treat the square-root shortcut as a floor on noise.** Real data has more variance (weekly swings, one big account), so actual ranges are wider. If you have the history, run GeoLift's market selection or GeoX to get a proper minimum detectable effect, the smallest lift the test can reliably see. In the GeoLift walkthrough, a 15-day test in two cities had a minimum detectable effect of about 10%.

If the range is too wide to decide anything, don't run it again the same way. Run longer, add regions, or move to a higher-volume outcome. The guide to [tests that close questions](https://lowob.com/research/tests-that-close-questions/) covers how to size a test so it ends with a decision.

## What can go wrong?

Most failed geo tests fail on contamination. The statistics are rarely the problem.

- **Ads leak across borders.** Location targeting isn't perfect, and remote buyers can live in one state while their company sits in another. Use company HQ region if that's how you route leads.
- **Sales behavior changes.** If reps hear about the test and push harder in the dark regions, you'll measure the reps. Tell as few people as possible.
- **Something else changes.** An event, a press hit or a price change in one group breaks the comparison. Log everything that happens during the window.
- **The outcome is too late.** If you measure closed deals, a six-week test will show almost nothing. Measure the first stage and follow those leads into pipeline afterward.
- **One region dominates.** If California is a third of your demos, it belongs in neither group, or in its own matched pair.

## What **lowob** would do

1. Pick the channel with the most spend and least certainty, and confirm you can target it by region.
2. Export 90 days of demo requests (or your earliest real outcome) by region and week.
3. Split into two groups of at least 10 regions and plot them. Re-split until they track.
4. Write the decision rule and share it with whoever owns the budget.
5. Run a six-week go-dark in one group, then a two-week cooldown.
6. Report the range, the platform's number and the decision, on one page.

## Common questions

### What is a B2B incrementality test?

An experiment that measures how many extra leads, demos or deals a channel causes, by comparing a group that sees your ads with a similar group that doesn't. It answers what would have happened anyway, which platform-reported conversions can't.

### Can you run an incrementality test with $10,000?

Yes, if you test one channel, split by region, and measure an outcome with enough volume, like demo requests or sign-ups. A go-dark test, where you pause spend in some regions, can even cost less than business as usual.

### How long should a B2B incrementality test run?

Four to six weeks for most B2B tests. Google's GeoX docs use a 28-day example and suggest six to eight weeks for volatile metrics, plus a one to two week cooldown before you read the final numbers.

### How many regions do I need for a geo test?

At least 10 for a simple two-group design, according to Google's GeoX guidance. With 10 to 20 regions, assign them at random; with more, group similar regions first and randomize within each group.

### What outcome should a B2B incrementality test measure?

The earliest outcome that matters to revenue and that you can count by region and week: demo requests, trial sign-ups or sales-accepted leads. Closed revenue is too slow and too rare for a small test.

### What if the incrementality test result isn't statistically significant?

Read the range. The verdict alone can mislead. A wide range that still rules out the platform's reported number tells you the platform is overcounting, which is often the decision you needed.

### Can I use LinkedIn or Google's built-in lift tests instead?

Sometimes. Google's geography-based Conversion Lift needs an account representative and a feasibility check. LinkedIn's ads testing page describes A/B tests and Brand Lift; ask your rep what conversion lift options your account has. A do-it-yourself region split works either way.

### What's the difference between incrementality and attribution?

Attribution splits credit for conversions that happened among the touchpoints. Incrementality asks how many of those conversions would have happened without the ad at all. You need an experiment to answer the second.

In this series · Incrementality

- [What Is Incrementality Testing?](https://lowob.com/research/what-is-incrementality-testing/) Definition hub
- [Attribution vs Incrementality: What Did Your Marketing Actually Cause?](https://lowob.com/research/attribution-vs-incrementality/) Comparison
- [What Is a Geo-Lift Test?](https://lowob.com/research/what-is-a-geo-lift-test/) Method: geo-lift

## Next move

This week, export 90 days of demo requests by state and plot two random halves against each other. If they track, you have a test. For the background, read [what incrementality testing is](https://lowob.com/research/what-is-incrementality-testing/); to size it so it ends in a decision, read [tests that close questions](https://lowob.com/research/tests-that-close-questions/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Google Meridian: GeoX FAQs](https://developers.google.com/meridian/geox/faqs)
- [GeoLift (Meta open source): Walkthrough](https://facebookincubator.github.io/GeoLift/docs/GettingStarted/Walkthrough)
- [Google Ads Help: Set up Conversion Lift based on geography](https://support.google.com/google-ads/answer/14097193?hl=en)
- [Google Ads Help: Comparing lift types](https://support.google.com/google-ads/answer/14097991)
- [LinkedIn Marketing Solutions: Ads testing](https://business.linkedin.com/advertise/ads/testing)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
