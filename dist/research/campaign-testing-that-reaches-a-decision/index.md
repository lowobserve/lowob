# Campaign Testing That Reaches a Decision

Source: https://lowob.com/research/campaign-testing-that-reaches-a-decision/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-14
Updated: 2026-12-23
Function: Growth

> Summary: At a 3% conversion rate, detecting a rise to 3.6% takes about 14,000 visitors per version. Sample sizes, metrics and holdouts for low-volume B2B tests.

A campaign test reaches a decision when three things are fixed before it starts, which are the metric, the smallest effect worth acting on, and what the firm will do for each possible result. Plenty of B2B tests skip all three and are too small to detect the lift they're looking for. Detecting a lift in landing page conversion from 3% to 3.6% needs about 14,000 visitors in each arm, and Forrester finds fewer than 1% of leads become closed deals, so testing on revenue directly is rarely possible. What works is testing bigger changes on upstream metrics, using concurrent holdouts instead of before-and-after comparisons, and recording every result, including the null ones.

Part 8 set a cost ceiling for every demand channel, and Part 9 gave every piece of content a job. Both leave you with questions a test could answer, like whether a channel beats its ceiling or whether a piece moves its stage, and this part covers how to run those tests so they end in a decision.

The earlier piece [Tests that close questions](https://lowob.com/research/tests-that-close-questions/) made the core argument for early-stage firms choosing between channels, which is to write a threshold, run two or three options in parallel and fund the winner. This part assumes you're already doing that and adds what it leaves out, meaning the arithmetic of sample size, the choice of metric, and what to do when the numbers are too small for any test at all.

## Why most tests end in "promising"

A typical campaign test runs for a few weeks, compares two versions, shows one ahead and gets reported as promising. Nothing gets decided because nothing was set in advance. Nobody agreed on a metric, on how big an effect would justify a change, or on what to do with a win, a loss or a tie.

This is a decision problem before it's a statistics problem. In McKinsey's survey of 1,228 respondents, only 20% said their organizations excel at decision making, and 61% said most of the time they spent on decisions was used ineffectively. A test without a pre-written decision adds to that time, because what you get is a number, a meeting about the number and, usually, a second test.

## The arithmetic of B2B volumes

The second reason tests fail is that they're too small. How many observations you need to detect a difference depends on the baseline rate and on how big the difference is. Using the standard approximation for comparing two rates, at a 5% significance level and 80% power, the requirements look like this.

| What is being tested | Baseline | Rate worth detecting | Needed in each arm |
| --- | --- | --- | --- |
| Landing page conversion, modest lift | 3% | 3.6% (20% relative) | about 13,900 |
| Landing page conversion, large lift | 3% | 4.5% (50% relative) | about 2,500 |
| Outbound reply rate | 2% | 3% | about 3,800 |
| Outbound reply rate, higher base | 5% | 7.5% | about 1,500 |
| Meeting to qualified opportunity | 20% | 25% | about 1,100 |
| Meeting to qualified opportunity, large lift | 20% | 30% | about 290 |

The figures are **lowob**'s calculation and assume a simple random split, and they show two things. Small improvements on low base rates need traffic most B2B firms don't have. Tests further down the funnel, where rates are higher, need fewer observations, but each one is much more expensive to produce, and 290 meetings per arm is a quarter's work for many teams.

Revenue is out of reach for most tests. Forrester's research finds fewer than 1% of leads convert to closed deals, so a test that waits for closed revenue would need thousands of leads per arm and a full sales cycle, and the market may have moved by then.

> If your test is too small to detect the effect you're hoping for, the result will be noise, and you'll act on it anyway.

## Choosing the metric

Pick the closest step to revenue that the test can measure in its time window, and get sales to agree that a movement in it matters. In practice that's usually qualified opportunities, accepted meetings, or progression from one defined stage to the next, using the [pipeline stage definitions](https://lowob.com/research/what-are-pipeline-stage-definitions/) the firm already has.

There are three common traps.

**The platform's own number.** Ad platforms report conversions using their own models. Google, for example, retired first-click, linear, time-decay and position-based attribution in 2023 and made data-driven attribution the default in Google Ads and Analytics. A data-driven attribution figure is a model's way of allocating credit, and you need a controlled comparison to see what the ads actually caused. The piece on [attribution versus incrementality](https://lowob.com/research/attribution-vs-incrementality/) covers the difference.

**Winning against the wrong alternative.** Challenger's research on 2.5 million recorded sales conversations found around half of lost deals ended in no decision rather than a loss to a competitor. So if your test measures share of wins against competitors, it can miss the effect that matters most, which is whether the buyer decided at all.

**The cheap upstream proxy.** Click-through rate is easy to move and only weakly connected to revenue, and a subject line that doubles opens and halves replies has lost.

## Designs that survive low volume

The design matters as much as the size. Before-and-after comparisons are the most common and the least reliable, because the baseline moves on its own. Ebsta and Pavilion's 2024 benchmarks, drawn from 4.2 million opportunities across 530 companies, recorded win rates 18% lower than in 2022 and found 44% of deals delayed or pushed back, so a campaign launched into that environment could look worse than an earlier period whatever it did. If you run the test and control at the same time, you remove most of that drift.

Non-randomized methods can mislead even at very large volumes. Gordon, Zettelmeyer and colleagues compared common observational measurement methods against 15 randomized advertising experiments at Facebook, published in *Marketing Science* in 2019, and found the observational methods generally overestimated ad effectiveness, and in some cases underestimated it.

| Design | How it works | When it is valid | Main weakness |
| --- | --- | --- | --- |
| Random split | Visitors or contacts randomly assigned to version A or B | High volume, short feedback loop | Needs the sample sizes above |
| Account holdout | A random set of target accounts receives nothing for a period | Account-based programs, outbound, events | Fewer units; needs accounts of similar size and fit |
| Geographic or time holdout | A region or period without the campaign | Paid media with clear geographic targeting | Regions and periods differ in other ways |
| Before and after | Compare the period after a change with the period before | Rarely; only for very large, abrupt effects | Baselines move; seasonality and market shifts dominate |
| Platform lift study | The ad platform runs its own holdout | Paid social and search, with enough spend | The seller of the media designs and reports the test |

Account holdouts suit B2B best. You randomly withhold a campaign from a fifth of the target list for a quarter and then compare qualified opportunities per account between the two groups, which measures lift, meaning the gain above a baseline. It uses accounts as the unit, which matches how buying groups actually buy. The catch is that a small list only shows you large differences. With 400 accounts and 80 of them held out, if 10% of the held-out accounts turn into qualified opportunities, the campaign group would need to reach about 21% before you could count on seeing it, by **lowob**'s calculation at the same 5% significance and 80% power.

## Write the decision before the test

Every test should start with a short decision card, filled in and agreed before launch.

1. **The question.** One sentence: does version B produce more qualified opportunities per account than version A?
2. **The metric and its source.** Named field, named system, named definition.
3. **The smallest effect worth acting on.** Set from the economics in Part 8: the improvement that would move a channel inside its cost ceiling.
4. **The sample and the stop date.** From the arithmetic above. If the sample is not reachable, change the test or do not run it.
5. **The decision for each result.** If B wins by at least the minimum effect: switch and scale. If B loses: stop B. If neither: keep A, record the null and do not extend more than once.
6. **The owner.** The person who will make the call on the stop date.

Two rules make the card work. First, don't stop early when the result looks good, because checking repeatedly and stopping at the first favorable reading makes false positives far more likely than the significance level suggests. Johari, Pekelis and Walsh showed that with continuous monitoring, even at 10,000 samples, the false positive rate can easily rise fivefold above the nominal level. Second, treat a null result as a result. "We could not detect a difference of 20% or more" is useful, because it tells you a difference that large is unlikely, so keeping the cheaper option is reasonable. It doesn't prove the two are equal, since a smaller difference could still be there.

Tests on real buyers also cost something beyond budget. Gartner's 2025 survey of 632 buyers found 73% actively avoid suppliers who send irrelevant outreach, so a badly targeted outbound variant can lose the account as well as the test.

## When the volume is too low to test

A 50-person firm faces plenty of questions that can't be tested at all, such as whether to attend a particular conference, reposition for a new segment or hire a partner manager. For those, decide by judgment and record the decision properly, with the choice, the reason, the owner, the expected outcome and a check date, as [Part 9 of The Build Order](https://lowob.com/research/the-commercial-decisions-worth-recording/) sets out. When the sample is one, that's the right tool.

There are useful options between full tests and pure judgment. You can test bigger differences, since large effects need far smaller samples, or pool similar tests across quarters. You can also run qualitative tests, where five buyer interviews on two versions of a message won't produce statistics but will often show which one people misunderstand. The piece on [win-loss analysis](https://lowob.com/research/what-is-win-loss-analysis/) covers how to run those conversations without leading the buyer.

Whichever method you use, put every test and every judgment call in one log, with the card, the result, the decision taken and a ruled-out list of what was tried and failed. After a year that log is the firm's real evidence about what works in its market, and it's the most useful document a new head of marketing can inherit.

Illustrative example: replacing a split test with a holdout

- **Decision:** Abandon a planned A/B test of two outbound sequences and run a one-quarter account holdout instead, withholding the new sequence from a random fifth of 400 target accounts.
- **Reason and owner:** The decision card showed the A/B test would need about 3,800 contacts per arm to detect a reply-rate lift from 2% to 3%, more than the quarter's list. Owned by the head of growth; minimum effect set from the channel's cost ceiling.
- **What changed:** The holdout measured qualified opportunities per account, which sales already trusted; the first sequence showed no detectable difference. With only 80 accounts held out, that makes a large effect unlikely and leaves room for a small one, so the null was recorded and the second sequence was tested with a larger change.

Illustrative: a composite of a mid-size B2B technology firm, not a real client, and the figures are illustrative.

## What lowob would do

- **Write the decision first.** Metric, minimum effect, sample, stop date and the action for each result.
- **Do the arithmetic before launch.** If the sample cannot detect the effect, change the test.
- **Measure close to revenue.** Qualified opportunities or stage progression, agreed with sales.
- **Run concurrent comparisons.** Holdouts beat before-and-after comparisons because baselines move.
- **Record nulls and judgment calls.** The test log is the firm's evidence about its market.

### Before you launch a campaign test

- A one-sentence question and a named metric with its source
- A minimum effect worth acting on, taken from the channel economics
- A sample size calculation showing the test can detect that effect
- A concurrent control or holdout; before-and-after comparisons don't qualify
- A written action for a win, a loss and a null
- A named owner and a stop date that will not move

## Common questions

### How big a sample do you need for a B2B A/B test?

It depends on the baseline and the lift. At a 3% conversion rate, detecting a rise to 3.6% needs about 14,000 visitors per version, while detecting a rise to 4.5% needs about 2,500.

### What should you measure in a B2B marketing test?

Measure the step closest to revenue that the test can reach in time, usually qualified opportunities, accepted meetings or stage progression, defined in the CRM and agreed by sales.

### What is a holdout test in B2B marketing?

It's a test where a random set of target accounts is left out of a campaign for a period, and you compare outcomes per account between the two groups. It measures lift above a baseline, though with a few hundred accounts it only picks up large differences.

### What do you do with an inconclusive test result?

Treat it as a result. If you didn't detect a difference of the size you cared about, keep the cheaper option, record the null, and extend the test at most once.

## Sources and notes

- [Forrester, Saying Goodbye To MQLs](https://www.forrester.com/blogs/saying-goodbye-to-mqls-sweet-and-no-sorrow), November 21, 2023. Analyst blog; underlying sample not stated in the post.
- [McKinsey, Decision making in the age of urgency](https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/decision-making-in-the-age-of-urgency), April 30, 2019. Survey of 1,228 respondents, about a third of them C-level executives; self-reported; fielded in 2018.
- [Google Ads Help, First click, linear, time decay, and position-based attribution models are going away](https://support.google.com/google-ads/answer/13427716). Platform documentation; describes the platform's own measurement.
- [Challenger, How to Overcome Customer Indecision Using the JOLT Effect Approach](https://challengerinc.com/losing-to-customer-indecision/). Research on 2.5 million recorded sales calls, 2020; Challenger sells sales training.
- [Ebsta and Pavilion, 2024 B2B Sales Benchmarks](https://www.ebsta.com/ebsta-pavilion-b2b-sales-benchmarks-2024/). 4.2 million opportunities across 530 companies; vendor research; the page is inconsistent on one revenue figure.
- [Johari, Pekelis and Walsh, Always Valid Inference: Continuous Monitoring of A/B Tests](https://ar5iv.arxiv.org/html/1512.04922), arXiv:1512.04922. Academic paper (Stanford and Optimizely authors); source of the fivefold false positive figure under continuous monitoring.
- [INFORMS, How measurable is online advertising?](https://www.informs.org/News-Room/INFORMS-Releases/News-Releases/How-measurable-is-online-advertising), March 20, 2019. Publisher's release for Gordon, Zettelmeyer, Bhargava and Chapsky in *Marketing Science*; 15 consumer advertising experiments, with no B2B cases.
- [Gartner, 61% of B2B buyers prefer a rep-free buying experience](https://gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience), June 25, 2025. Survey of 632 B2B buyers.
- The sample size table is **lowob**'s calculation using the standard two-proportion approximation (5% two-sided significance, 80% power); the design table, decision card and example are **lowob**'s framework and illustration.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Campaign Testing That Reaches a Decision. **lowob**. Published August 14, 2026, updated December 23, 2026. [https://lowob.com/research/campaign-testing-that-reaches-a-decision/](https://lowob.com/research/campaign-testing-that-reaches-a-decision/)

BibTeX

```
@online{lowob2026campaigntestingthatreach,
  author  = {{lowob RESEARCH}},
  title   = {Campaign Testing That Reaches a Decision},
  organization = {lowob},
  date    = {2026-08-14},
  urldate = {2026-08-14},
  url     = {https://lowob.com/research/campaign-testing-that-reaches-a-decision/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected how McKinsey's survey respondents are described, clarified what a null result shows, and added the lift a 400-account holdout can detect.
- Aug 14, 2026: First published.

## Next move

Take the test your team is running now and fill in the six-line decision card after the fact. If the sample can't detect the effect you were hoping for, stop it this week and redesign it as a larger change or an account holdout.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
