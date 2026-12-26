# What Is Incrementality Testing?

Source: https://lowob.com/research/what-is-incrementality-testing/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Growth

> Summary: Incrementality testing measures what your marketing caused by holding some people or places back. Methods, sample size, cost, and how to read the result.

**Incrementality testing measures what your marketing actually caused by holding some people or places back and comparing them with those who saw it.** The difference between the two groups is the incremental lift. It's the honest check on attribution, which only tells you which ads were near a sale and leaves open whether they made it happen.

**IN SHORT:** Attribution gives credit, while incrementality tests for cause. You split your audience or your markets, advertise to one side only and measure the gap. It was the most-used measurement method among US brands and agencies in IAB's February 2026 survey. A survey by Haus, which sells this kind of testing, found it the most trusted, and the minimum spend for a test on Google has dropped to $5,000.

## Key facts

|  |  |
| --- | --- |
| Use among US brands and agencies | 76% run incrementality tests, the most common approach (IAB, February 2026, n=430) |
| Use all three methods | 39% combine incrementality, attribution and MMM (IAB, February 2026) |
| Test frequency | Buyers expect testing to grow from 3 to 5 tests a year to 11+ (IAB, February 2026) |
| Trust | 60% trust independent incrementality testing vs 40% for MMM and 37% for in-platform reporting (Haus survey, January 2026, n=500, from a company that sells incrementality testing) |
| Google minimum spend | $5,000 per experiment, down from tests that could cost over $100,000 |
| Google minimum conversions | 150 in the treatment group and 65 in the control group (Bayesian Conversion Lift) |
| Google reporting | Results from about day 4, once certainty of lift passes 50%; processing up to 10 days |
| PSA vs ghost ads | Ghost ads can measure lift just as precisely for a tenth of the cost or less (Johnson, Lewis, Nubbemeyer, 2016) |

## What is incrementality testing, exactly?

It's a controlled experiment applied to marketing. You take a population, split it into a test group that can see your ads and a control group that can't, and run the campaign. After the test, you compare the two groups on the outcome you care about, whether that's purchases, sign-ups or revenue.

The control group tells you what would have happened anyway, because some people would have bought without seeing a single ad, such as loyal customers, people who searched your brand name and people a friend sent. Attribution counts many of those sales as ad-driven. An incrementality test doesn't, because the control group buys them too.

That's why the two numbers often disagree. Attribution answers "which touchpoints were present before the sale?" and incrementality answers "how many extra sales did the spend cause?", and only the second one tells you whether the spend is paying for itself. The difference gets a fuller treatment in [attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/).

A "lift test" is the same thing. Ad platforms call their versions conversion lift (did people buy?) or brand lift (did people remember the ad?).

## What are the main methods?

There are five common designs, and the right one depends on where the ads run and whether you can track individuals.

| Method | How the control works | Best for | Cost | The catch |
| --- | --- | --- | --- | --- |
| User holdout (platform conversion lift) | Platform randomly withholds your ads from a share of users | Single-platform digital: Google, Meta | Lost sales in the holdout; Google from $5,000 spend | The platform grades its own homework, and it measures one channel only |
| Ghost ads | Control users see whatever they'd normally see; the platform logs where your ad would have shown | Display and social where offered | No extra media cost for the control | Only available where the platform builds it |
| PSA test | Control users are shown an unrelated ad, often a charity public service ad | Older display setups, custom deals | You pay for the control's impressions | Biased on platforms that optimize delivery |
| Geo-lift | Turn spend on in some regions, off or held flat in matched regions | TV, radio, out-of-home, retail, cross-channel | Lost sales in holdout regions, plus analysis time | Lower statistical power; needs stable regional data |
| On/off (time-based) | Stop the channel for a period and compare with before | Last resort | Lost sales while paused | Seasonality and news can swamp the result |

**PSA tests are mostly obsolete, for two reasons.** In their 2016 paper on ghost ads, Johnson, Lewis and Nubbemeyer note that PSAs cost real money and coordination, and that platforms which optimize delivery show the PSA and your ad to different kinds of people, which breaks the comparison. Ghost ads fix both problems by logging the impressions your ad would have won without buying anything for the control.

**Geo-lift is the workhorse for everything outside a walled garden.** Meta's open-source GeoLift tool uses the Augmented Synthetic Control Method, which means it builds a weighted blend of untreated regions that tracked your test regions closely before the test, then compares the two during it. Meta's own documentation says people-based tests have higher power and recommends them where possible. If geo is the route you need, [what is a geo-lift test](https://lowob.com/research/what-is-a-geo-lift-test/) covers the design.

## How big does the test need to be?

It needs to be big enough to tell a real effect from noise, and the smaller the effect you want to detect, the bigger it gets. Sample size is driven by your baseline conversion rate, the smallest lift you care about (the minimum detectable effect) and how sure you want to be.

A useful rule of thumb, attributed to Lehr (1992), says the sample per group is about 16 times the variance divided by the square of the difference you want to detect, for 80% power and a two-sided 5% significance level. For conversion rates, the variance is the average rate times one minus that rate.

**Worked example (illustrative numbers):** your baseline conversion rate is 2%.

- To detect a 20% relative lift (2.0% to 2.4%), you need about 21,500 people per group.
- To detect a 10% relative lift (2.0% to 2.2%), you need about 82,000 per group.

Halving the lift you want to detect roughly quadruples the sample. So if you're hoping to spot a 5% lift with a test sized for 20%, expect it to come back inconclusive.

Platforms set their own floors. Google's Bayesian Conversion Lift needs at least 150 conversions in the treatment group and 65 in the control, and at least $5,000 of spend. For geo tests, run a power analysis on your historical regional data before you start. GeoLift's walkthrough uses 90 days of pre-test data and simulates which market combinations give enough power for the budget.

**Duration rule:** run for at least one full purchase cycle, which is the rule GeoLift's walkthrough uses. If people take three weeks to decide, a ten-day test can miss a lot of the effect.

## What does an incrementality test cost?

It costs less than it used to, but more than the media line suggests, and there are four costs to count:

1. **Minimum spend.** Google says an incrementality experiment that might have cost upwards of $100,000 can now run for $5,000, and that its updated methods give conclusive results up to 50% more often.
2. **Forgone sales in the holdout.** If the channel works, the control group buys less, and that's the real price of knowing. A 10% holdout on a channel that truly drives 1,000 extra sales a month costs about 100 sales for that month (illustrative).
3. **Control media, for PSA tests only.** The 2016 ghost ads paper estimated that PSAs for a 30% control group would have raised one retargeting test's cost by 43%.
4. **People and time.** Someone has to design, monitor and read the test, and nobody can change the campaign while it runs.

If you use a third-party testing vendor, add their fee too. No vendor prices are listed here, because vendors such as Haus only give them by quote.

## How do you read the results?

Start with lift, incremental conversions and cost per incremental conversion, and then decide whether the uncertainty is small enough to act on.

- **Lift** = (test conversion rate minus control conversion rate) divided by control conversion rate.
- **Incremental conversions** = test-group conversions minus what the test group would have done at the control rate.
- **Incremental cost per acquisition (iCPA)** = spend divided by incremental conversions. Compare it with the CPA your platform reports.

![Illustrative incrementality test. The control group converts at 1.0% and the test group at 1.2%, a 20% lift. Of 10,800 test-group conversions, only 1,800 were caused by the ads, so the real cost per incremental conversion is $50, not the $15 the platform reports.](https://lowob.com/research/what-is-incrementality-testing/lowob-incrementality-readout.svg)

**Worked example (illustrative numbers):** say you spend $90,000. The test group has 900,000 people and converts at 1.2%, so that's 10,800 conversions, and the 100,000-person control converts at 1.0%. At the control rate, the test group would have made 9,000 conversions anyway, which means the campaign caused 1,800. Lift is 20%, and your iCPA is $90,000 / 1,800 = $50. If the platform's dashboard credits 6,000 conversions to the campaign, it's showing a $15 CPA, when each conversion the ads actually caused cost more than three times that.

Then read the uncertainty. Google's Bayesian reports give a credible interval and a probability that the campaign increased conversions, and its help page uses an example with 90% certainty and a 5% to 15% lift range. A wide interval that includes zero means the result is inconclusive, which isn't the same as "doesn't work."

**Checklist before you act on a result:**

- Did both groups get the same treatment apart from the ads (same prices, same emails, same offers)?
- Did you hit the planned sample size and run a full purchase cycle?
- Did anything unusual happen in one group only (a store opening, a regional news story)?
- Is the interval tight enough that both ends lead to the same decision?

## When is incrementality testing not worth it?

It isn't worth it when the decision doesn't hinge on the answer, or when you can't get enough volume. A channel spending $2,000 a month with 20 conversions won't produce a readable test. Neither will a B2B program with a six-month sales cycle and 40 deals a quarter, at least not on closed revenue, so test on an earlier signal like qualified pipeline instead (see the [B2B incrementality test guide](https://lowob.com/research/b2b-incrementality-test-guide/)).

It's also not a replacement for a full model. A test measures one channel at one time, while marketing mix modeling estimates every channel at once from history, and tests are the best way to calibrate it. The IAB found only 39% of brands and agencies use all three methods together, and that's the setup to aim for. There's more in [what is marketing mix modeling](https://lowob.com/research/what-is-marketing-mix-modeling/).

## What lowob would do

1. **Pick the channel with the biggest gap between spend and doubt.** That's usually branded search, retargeting or a large social budget, where attribution credit looks too good.
2. **Write the decision down first,** for example "If iCPA is under $X we keep spending; if over $Y we cut by half." If there's no decision riding on it, don't run the test.
3. **Size it before you launch.** Use your baseline rate and the smallest lift that would change the decision. If the sample is out of reach, test a bigger budget change or a different channel.
4. **Use the cheapest valid design.** That means platform conversion lift for one walled garden, and geo-lift for TV, retail or cross-channel.
5. **Freeze everything else.** No creative swaps, price changes or regional promos in one group only.
6. **Read iCPA, not platform CPA,** and feed the result into your budget and, if you have one, your mix model.
7. **Put the next test on the calendar.** One test only gives you a single data point, and running them quarterly is what turns it into a measurement program.

## Common questions

### What is incrementality testing in simple terms?

It's a controlled experiment for marketing, where you show ads to one group, hold back a similar group and then compare them. The gap between the two is what your marketing actually caused, which can be different from what it got credit for.

### What's the difference between incrementality and attribution?

Attribution takes the conversions that happened and assigns credit to the touchpoints people saw, while incrementality asks whether those conversions would have happened anyway. One is a bookkeeping rule and the other is a measurement.

### What is a lift test?

A lift test is another name for an incrementality test, and ad platforms call theirs conversion lift or brand lift. The lift is the percentage increase in the test group's outcome over the control group's.

### How much does an incrementality test cost?

Google lowered the minimum spend for its incrementality experiments to $5,000, from tests that could cost upwards of $100,000. The bigger cost is usually the sales you give up in the holdout group, plus weeks of time.

### How long should an incrementality test run?

Long enough to cover at least one full purchase cycle and hit your planned sample size, whichever takes longer. Meta's GeoLift guidance uses the full-purchase-cycle rule, and Google's lift reports need several days before results appear.

### What is a holdout group?

A holdout group is the people or regions you deliberately don't advertise to during the test, so they show what would have happened without the campaign. They have to be randomly chosen or carefully matched, or the comparison is meaningless.

### Is a geo-lift test better than a user holdout?

Neither is better in general. User holdouts have more statistical power and work inside one platform, while geo-lift works for channels without user-level tracking, like TV, radio, retail or cross-platform spend.

### What if my test result is inconclusive?

It means the test couldn't tell the effect apart from noise, though the effect may still be real. Check whether you had enough conversions, then either run longer, raise spend, or accept that the channel's effect is smaller than you hoped.

In this series · Incrementality

- [Attribution vs Incrementality: What Did Your Marketing Actually Cause?](https://lowob.com/research/attribution-vs-incrementality/) Comparison
- [How to Run an Incrementality Test on a B2B Budget](https://lowob.com/research/b2b-incrementality-test-guide/) How-to on a B2B budget
- [What Is a Geo-Lift Test?](https://lowob.com/research/what-is-a-geo-lift-test/) Method: geo-lift

## Next move

Pick your most over-credited channel and write the one-line decision rule for it this week. Then read [attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/) to see where your current numbers are likely inflated, and [what is a geo-lift test](https://lowob.com/research/what-is-a-geo-lift-test/) if the channel isn't on Google or Meta.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [IAB: State of Data 2026, the AI-powered measurement transformation (February 2026)](https://s3.amazonaws.com/media.mediapost.com/uploads/IAB_StateofDataReport_February_2026pdf.pdf)
- [EMARKETER: Incrementality testing earns marketers' top trust (Haus 2026 Marketing Decision Confidence Index)](https://www.emarketer.com/content/incrementality-testing-earns-marketers--top-trust)
- [Google Ads Help: Incrementality experiments, lower minimum spend](https://support.google.com/google-ads/answer/16719772)
- [Google Ads Help: About Bayesian methodology in Conversion Lift](https://support.google.com/google-ads/answer/16627074)
- [Search Engine Land: Google makes incrementality testing easier, cheaper, and faster](https://searchengineland.com/google-makes-incrementality-testing-easier-cheaper-and-faster-464575)
- [Meta GeoLift documentation: Introduction](https://facebookincubator.github.io/GeoLift/docs/intro)
- [Meta GeoLift documentation: Walkthrough](https://facebookincubator.github.io/GeoLift/docs/GettingStarted/Walkthrough)
- [Johnson, Lewis and Nubbemeyer: Ghost Ads, improving the economics of measuring ad effectiveness (February 2016)](https://conference.nber.org/conf_papers/f84173.pdf)
- [Tinuiti: Ghost ads explained (December 15, 2025)](https://tinuiti.com/blog/measurement/ghost-ads/)
- [James Hanley, McGill: The 16 s-squared over d-squared rule for sample size (after Lehr, 1992)](https://jhanley.biostat.mcgill.ca/c607/ch07/16_s_sq_over_d_sq.pdf)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Incrementality Testing?. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-incrementality-testing/](https://lowob.com/research/what-is-incrementality-testing/)

BibTeX

```
@online{lowob2026whatisincrementalitytest,
  author  = {{lowob RESEARCH}},
  title   = {What Is Incrementality Testing?},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/what-is-incrementality-testing/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Noted that the trust survey comes from Haus, which sells incrementality testing, and narrowed what a lift test can tell you.
- Nov 29, 2026: First published.
