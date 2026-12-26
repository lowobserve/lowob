# Calibration Is the Honest Learning Signal

Source: https://lowob.com/research/calibration-is-the-honest-learning-signal/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-08
Updated: 2026-12-23
Function: Strategy

> Summary: Have people record a probability before each decision, then score it against what happened. How calibration and the Brier score work, with an example.

To tell whether judgment is improving, have the person making each decision write down a probability first, then compare it with what actually happened once you have a few dozen outcomes. Nobody can game the gap between the two afterwards, which you can't say about a system that grades its own outputs. Rating agencies have published this kind of scorecard for decades, and a large government forecasting tournament showed calibration can be trained. Few business functions seem to do it, even though it costs one number per decision.

![Steps: Grade against the world. The system's own view is circular.; One probability per decision. Recorded before the meeting, by the person making the call.; Score with a proper rule. The Brier score rewards informative probabilities over hedging.; Start private. Show people their own curve first; league tables come later, if ever.](https://lowob.com/assets/research/visuals/calibration-is-the-honest-learning-signal-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## Why most learning claims are circular

Most claims that a system "learns" are circular. It finds a pattern, applies it and then scores itself on how often later cases matched the pattern, and of course they did, since the pattern was applied to them. Approval rates, acceptance rates and pattern hit rates all share this flaw to some degree. [Approval rate measures fatigue too](https://lowob.com/research/approval-rate-measures-fatigue-too/) sets out the other forces that push those numbers up.

A learning signal you can trust comes from outside the system. Someone makes a prediction with a probability, the world produces an outcome the system didn't cause, and nobody can game the gap between the two after the fact. This is also what [outcome write-back](https://lowob.com/research/what-is-outcome-write-back/) is for, because without the outcome recorded against the decision there's nothing to compare.

## The model already exists

Credit rating is calibration at institutional scale. S&P Global Ratings publishes annual default and transition studies showing how often issuers at each rating actually defaulted over different horizons. The study cited here covers 1981 to 2024. Across that period, AAA-rated corporates had a five-year cumulative default rate of 0.34%, fewer than four defaults per 1,000 ratings, and S&P states that "lower-rated issuers and securities have generally exhibited higher default rates."

That's a public scorecard for judgment. If the ratings mean anything, default rates should rise steadily as ratings fall and keep doing so over time, and when they don't, the market notices.

Weather forecasting got there first. Glenn Brier introduced his score in the *Monthly Weather Review* in 1950 to verify forecasts expressed as probabilities. "70% chance of rain" became something that could be checked.

For a company, the useful move is to take that discipline beyond the core product to every decision class where outcomes arrive, such as renewals, approvals, early-warning flags, hiring, partnerships and pricing. Most functions don't have anything like a default study, so they can't tell whether their judgment is improving. The playbook on [forecasting that holds](https://lowob.com/research/forecasting-that-holds/) applies the same logic to the sales forecast.

## How it works, in plain terms

When someone makes a decision, they record a probability for the outcome they expect, say "Renews at or above current value: 70%" or "Ships within six months: 60%." When the outcome arrives, it's recorded against the prediction.

Once you have enough cases, you can see two things.

**Calibration**: of everything predicted at 70%, did roughly 70% happen? If only half did, the judgment is overconfident at that level.

**Discrimination** (forecasting researchers also call it resolution): did the things predicted at 90% happen much more often than those predicted at 50%? A person who says 60% about everything can be perfectly calibrated and useless.

The Brier score combines both. For yes-or-no outcomes it's the mean squared difference between each probability and what happened, coded 1 or 0. It runs from 0 (perfect) to 1, and lower is better. A forecaster who always says 50% scores 0.25. The table below shows three illustrative forecasters on the same ten renewals, six of which renew.

| Forecaster | What they said | What happened | Brier score | Reading |
| --- | --- | --- | --- | --- |
| The hedger | 60% on all ten | 6 of 10 renewed | 0.240 | Calibrated, no discrimination |
| The discriminator | 90% on six, 20% on four | 5 of the six and 1 of the four renewed | 0.162 | Calibrated and informative |
| The optimist | 95% on all ten | 6 of 10 renewed | 0.363 | Overconfident |

Illustrative arithmetic, **lowob**'s example. The discriminator wins even though two of their calls went the wrong way, because their probabilities carried information. The score rewards honest, informative probabilities over hedging, and it punishes confidence that the outcomes don't support.

Compare the score with your own base rate too, because a low Brier score can mean very little. In the table, the hedger is that baseline, giving every renewal the usual 60% and scoring 0.240. If 90% of your renewals go through anyway, someone who says 90% every time scores 0.09 without knowing anything about the accounts. A team scoring 0.10 there is doing slightly worse than that, even though 0.10 looks better than the discriminator's 0.162. So don't rank the renewals team against the team forecasting new deals. Score each one against its own base rate, on the same kind of decision.

## The signal can be trained

The strongest evidence that calibration can be trained comes from the Good Judgment Project, run by Barbara Mellers, Philip Tetlock and colleagues in a US government forecasting tournament. In their 2014 paper in Psychological Science, three interventions improved accuracy over two years. Training in probability reasoning reduced biases, taught forecasters to use reference classes and gave them simple heuristics such as averaging estimates. Teaming let forecasters share information and argue about reasons. Tracking placed the top 2% of first-year performers into elite teams. All three improved both calibration and resolution.

There are two cautions. The tournament asked geopolitical questions with clear resolution dates, which most business decisions don't have. And the gains came from training, teaming and tracking, so the study doesn't show that keeping a record of past predictions is enough on its own. In practice, treat the calibration record as something for people to learn from, and add a short training session on base rates so they have a way to learn.

## What it needs

| Requirement | Why | Practical threshold |
| --- | --- | --- |
| Volume within a comparable class | Calibration is invisible on a handful of cases | A few dozen outcomes per probability band before the picture is stable |
| Prediction captured before the outcome | Collected afterwards, a probability measures memory and self-image more than judgment | Field locked once the decision is recorded |
| The person who made the call | Team or averaged probabilities hide whose judgment is improving | One named forecaster per decision |
| A safe introduction | Early league tables teach people to predict 50% about everything | Private feedback for the first cycles |

Volume is why calibration works first where decisions are frequent and similar, such as renewals, discount approvals and early-warning flags. If your decisions are rare and all different, a calibration curve may take years to stabilize, and the piece [Below the volume floor](https://lowob.com/research/below-the-volume-floor/) covers what works instead.

Within a few cycles, you can see where your organization's judgment is overconfident, which categories it systematically misreads and whose calls in which areas tend to be right. That gives you something you can measure when you say the organization is learning. Adding the probability is one field in the [decisions worth recording](https://lowob.com/research/the-commercial-decisions-worth-recording/).

## What would prove this wrong

If calibration feedback produced no improvement in decision-makers' later calibration or discrimination over several cycles, the signal would be honest but not useful. The forecasting evidence suggests people can improve with training, but that hasn't been shown at scale for commercial decisions, so treat the first cycles as a test of this claim.

## What lowob would do

- **Grade against the world. The system's own view is circular.** Only outcomes the system did not produce are an honest signal.
- **One probability per decision.** Recorded before the meeting, by the person making the call.
- **Score with a proper rule.** The Brier score rewards informative probabilities over hedging.
- **Start private.** Show people their own curve first. League tables can come later, if they come at all.

## Common questions

### How can you tell if an organization's judgment is improving?

Record a probability for the expected outcome when each decision is made. Then, once you have enough cases to measure calibration and discrimination, compare the predictions with what happened and score them with a rule such as the Brier score.

### What is the difference between calibration and discrimination?

Calibration means outcomes predicted at a given probability happen about that often. Discrimination means high-probability predictions come true much more often than low ones; someone who says 60% about everything can be calibrated but useless.

### What is a Brier score?

It's the mean squared difference between probability forecasts and outcomes coded 1 or 0. It runs from 0 to 1, lower is better, and always saying 50% scores 0.25. Glenn Brier introduced it for weather forecasts in 1950.

### How many outcomes do you need before calibration data is useful?

A few dozen outcomes per probability band within a comparable decision class. In practice, plot predicted against actual after forty to fifty outcomes and treat early curves as directional.

## Sources and notes

- [S&P Global, Ratings track record: standing the test of time](https://investorfactbook.spglobal.com/sp-global-ratings/ratings-track-record-standing-the-test-of-time/), citing S&P Global Ratings' corporate default study of March 27, 2025. Rating agency's own investor material; covers 1981 to 2024.
- [Mellers et al., Psychological Strategies for Winning a Geopolitical Forecasting Tournament](https://www.psychologicalscience.org/journals/psychological-science/0956797614524255/), *Psychological Science*, 2014. Peer-reviewed; geopolitical questions with clear resolution, so read across to business decisions with care.
- [University of Virginia Library, A Brief on Brier Scores](https://library.virginia.edu/data/articles/a-brief-on-brier-scores), Jacob Goldstein-Greenwood, February 15, 2021. University statistics explainer; cites Brier's 1950 *Monthly Weather Review* paper.
- The three-forecaster table is **lowob**'s illustrative arithmetic; the requirements table is **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Calibration Is the Honest Learning Signal. **lowob**. Published September 8, 2026, updated December 23, 2026. [https://lowob.com/research/calibration-is-the-honest-learning-signal/](https://lowob.com/research/calibration-is-the-honest-learning-signal/)

BibTeX

```
@online{lowob2026calibrationisthehonestle,
  author  = {{lowob RESEARCH}},
  title   = {Calibration Is the Honest Learning Signal},
  organization = {lowob},
  date    = {2026-09-08},
  urldate = {2026-09-08},
  url     = {https://lowob.com/research/calibration-is-the-honest-learning-signal/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how to compare a Brier score with your own base rate, with a worked example.
- December 23, 2026: Corrected what the Good Judgment Project study shows about feedback on its own.
- Sep 8, 2026: First published.

## Next move

Pick one decision class with outcomes inside two quarters (renewals are the usual choice) and add a locked probability field to the record this week. Once you have forty outcomes in, plot predicted against actual.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
