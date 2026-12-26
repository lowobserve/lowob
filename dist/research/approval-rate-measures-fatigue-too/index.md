# Approval Rate Measures Fatigue Too

Source: https://lowob.com/research/approval-rate-measures-fatigue-too/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-11
Updated: 2026-12-23
Function: Strategy

> Summary: Approval rate rises when AI improves, but also when reviewers tire. Four cheap checks that tell the two apart, and how to report the number honestly.

"Accepted without edit" goes up when an AI system gets better, but it also goes up when reviewers get tired, trust fluent text, stop seeing hard cases or ask for less. On its own the number can't tell these apart, and the people producing it often can't either. In an early-2025 randomized trial, experienced developers were 19% slower with AI and believed they were 20% faster. Newer tools have probably changed the speed result, but the gap between what people felt and what was measured is the point here. A few cheap measures can separate improvement from fatigue, so report approval rate beside them or not at all.

The share of outputs approved without changes is an obvious metric to reach for in human-in-the-loop AI. It's easy to compute, it tends to go up over time and it looks like learning, so sponsors like it. In the approval gate design, [Gateway 1](https://lowob.com/research/nothing-sends-without-a-person/), it's one of the numbers the queue produces automatically, which makes it an easy one to report first.

## Four forces that raise it without quality

| Force | Mechanism | What it looks like in the queue |
| --- | --- | --- |
| Fatigue | Vigilance is finite and declines within a session | By the fortieth item of the afternoon, approval is a click |
| Automation bias | Fluent output is trusted whether or not it is correct | Fewer edits as the model's prose improves, with no change in factual accuracy |
| Selection | Routing sends the system only easy cases | Approval rises while usefulness stays flat |
| Narrowing ambition | Outputs drift toward safer, blander content because that is what passes | Less to correct, and less of value |

**Fatigue.** A well-documented comparison comes from clinical decision support. Heleen van der Sijs and colleagues reviewed 17 studies of drug safety alerts in computerized prescribing systems and found clinicians overrode them in roughly 49% to 96% of cases. The authors are careful to say that many overrides were justified, but they name the conditions that make people stop reading, including low specificity, unclear information and unnecessary disruption to work. An approval queue full of routine, mostly correct drafts creates similar conditions. The reviewer learns that the right answer is usually "yes", and the click becomes a habit.

**Automation bias.** Raja Parasuraman and Dietrich Manzey's 2010 review describes how people who rely on an imperfect aid make omission errors, where they miss problems it didn't flag, and commission errors, where they follow its wrong advice. It also found that training or instructions didn't prevent the bias. As language models become more fluent, this bias has more to work with. Fluency isn't accuracy, but it feels like it.

**Selection.** If routing logic only sends the system cases it handles well, its approval rate rises while its contribution stays the same. This is common when a team scopes a pilot to "start with the easy ones" and then never widens it.

**Narrowing ambition.** Outputs drift toward whatever gets approved without edits. It's hard to fault a draft that names no risk, commits to no number and makes no recommendation, so there's less to correct and also less of value.

## The perception problem

Asking reviewers whether they're still paying attention doesn't work well, because people misjudge their own performance with AI. [METR's randomized trial](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) in early 2025 followed 16 experienced open-source developers across 246 real tasks in codebases they knew well. Before starting, they predicted AI tools would make them 24% faster. Measured completion time rose by 19%, and afterwards they still estimated AI had made them 20% faster.

METR said in its [February 2026 update](https://metr.org/blog/2026-02-24-uplift-update/) that the speed result is probably out of date and that newer tools likely give a speedup, so the part that carries over is the gap between felt and measured speed. If experienced professionals misjudge their own speed by that margin, there's good reason to expect reviewers to misjudge their own vigilance too. Self-report can't rescue this metric, so you need an independent measurement.

> A rising approval rate with flat or falling error detection is a warning sign.

## Four measures that can

| Measure | How | What it tells you | Cost |
| --- | --- | --- | --- |
| Independent error sampling | A second reviewer assesses 3 to 5% of approved outputs blind | The critical-error rate behind the approval rate | A few reviewer hours a month |
| Seeded errors | Insert a handful of outputs with known, material flaws each month | Whether the gate catches what it should | Writing the flawed items |
| Time on item | Plot the distribution of review times by task | Approvals in seconds on complex items are not reviews | Free if the queue logs it |
| Ambition drift | Compare month-one and month-six outputs on similar cases | Whether outputs say less over time | An hour a quarter |

**Independent error sampling.** Take a random few percent of approved outputs and have a second reviewer assess them without seeing the first decision. The critical-error rate in that sample is the number that matters, and you should only read approval rate beside it.

Sample size decides how much that number can tell you. If fifty re-reviewed items turn up no critical errors, the true rate could still be as high as about 6% at 95% confidence, so one clean month doesn't prove the gate works. At 3 to 5%, it takes roughly 1,000 to 1,700 approvals to get to fifty. If your queue is smaller than that, re-review a bigger share or add a few months together before you read a trend into it.

**Seeded errors.** Put a small number of outputs with known, material flaws into the review queue and measure how many of them reviewers catch. Inspection functions have used planted test items for years. The US Transportation Security Administration projects fictional threat images onto X-ray scans of real bags to test screeners, with monthly reviews and remedial training below a target rate. The GAO's 2016 audit found the data incomplete at some airports, and the practical lesson is that a seeded test is only a measure if someone reads the results. It's the most direct test of whether the gate works.

**Time on item.** Look at the distribution of review time. The average hides rushed reviews. A long tail of three-second approvals on complex items is fatigue you can see.

**Ambition drift.** Every so often, compare outputs from month one and month six on similar cases for specificity, meaning numbers, named risks and concrete recommendations. If the later outputs say less, approval rates are rising for the wrong reason. The explainer on [AI evals](https://lowob.com/research/what-are-ai-evals/) covers how to keep a fixed comparison set for this.

## Reading the two numbers together

| Approval rate | Independent error rate | Seeded-error catch rate | Reading |
| --- | --- | --- | --- |
| Rising | Falling | Stable or rising | The system is improving and the gate still works |
| Rising | Flat or rising | Falling | Fatigue or automation bias; the gate is weakening |
| Rising | Falling | Falling | Easier cases or blander output; check selection and ambition drift |
| Falling | Flat | Stable | Reviewers are engaged; look at edit classes for the cause |

The second row matters most, and approval rate alone will never show it to you. It's also the row that should block any move along the autonomy dial. The comparison of [human-in-the-loop and human-on-the-loop](https://lowob.com/research/human-in-the-loop-vs-human-on-the-loop/) explains why a task should only move from approval to monitoring on evidence of a low independent error rate, never on approval rate.

## What would prove this wrong

This would be wrong if approval rates tracked independently sampled error rates closely across systems, reviewers and time. Approval rate would then be a good enough proxy and the extra measures would be overhead. The alert-override and automation-bias literature gives good reason to expect the two will diverge, but it comes from clinical and laboratory settings, so each organization should test the relationship on its own queue before relying on either assumption.

## What lowob would do

- **Four forces push approval up.** Fatigue, automation bias, easy-case selection and narrowing ambition all look like improvement.
- **Don't ask reviewers to self-assess.** People misjudge their own performance with AI by wide margins.
- **Sample and seed.** Re-review 3 to 5% of approvals blind and run a seeded-error test every month.
- **Report in pairs.** Never put approval rate on a dashboard without the error rate beside it.

## Common questions

### Is approval rate a good metric for human-in-the-loop AI?

Not on its own. It rises when the system improves but also when reviewers tire, trust fluent output, see only easy cases or accept blander output. Report it beside an independently sampled error rate.

### How do I check whether AI output reviewers are actually catching errors?

Each month, put a small number of outputs with known, material flaws into the review queue and measure how many of them reviewers catch. It's the most direct test of whether the gate works.

### How much of approved AI output should be re-reviewed?

**lowob**'s suggested starting point is to have a second reviewer re-review 3 to 5% of approved outputs blind, with a higher share for small queues. Report the critical-error rate from that sample beside the approval rate.

### What is alert fatigue and does it apply to AI review?

Alert fatigue is the habit of dismissing frequent prompts without reading them. In a review of 17 studies, clinicians overrode drug safety alerts in roughly 49% to 96% of cases, and although many of those overrides were justified, the authors tied the pattern to alerts that were unclear, unspecific or disruptive. An approval queue of mostly correct drafts creates similar conditions.

## Sources and notes

- [van der Sijs, Aarts, Vulto and Berg, Overriding of drug safety alerts in computerized physician order entry](https://repub.eur.nl/pub/60465), *Journal of the American Medical Informatics Association* 13(2), 2006. Peer-reviewed review of 17 studies; clinical setting, and many overrides were judged appropriate.
- [Parasuraman and Manzey, Complacency and Bias in Human Use of Automation: An Attentional Integration](https://trid.trb.org/View/1085175), *Human Factors* 52(3), June 2010. Peer-reviewed review; predates generative AI.
- [METR, Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), July 10, 2025. The original randomized trial, with 16 developers, one task type and early-2025 tools.
- [METR, uplift update](https://metr.org/blog/2026-02-24-uplift-update/), February 24, 2026. METR says its early-2025 result is probably out of date and points to a likely speedup with newer tools, while calling its new data unreliable.
- [US GAO, GAO-16-704: TSA should ensure testing data are complete and fully used](https://www.gao.gov/assets/gao-16-704.pdf), September 2016. Government audit of airport screening tests; used here for the seeded-test method only, with no AI evidence.
- The four-force, measures and reading tables are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Approval Rate Measures Fatigue Too. **lowob**. Published September 11, 2026, updated December 23, 2026. [https://lowob.com/research/approval-rate-measures-fatigue-too/](https://lowob.com/research/approval-rate-measures-fatigue-too/)

BibTeX

```
@online{lowob2026approvalratemeasuresfati,
  author  = {{lowob RESEARCH}},
  title   = {Approval Rate Measures Fatigue Too},
  organization = {lowob},
  date    = {2026-09-11},
  urldate = {2026-09-11},
  url     = {https://lowob.com/research/approval-rate-measures-fatigue-too/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how many approvals you need to re-review before the error rate means much.
- December 23, 2026: Now cites METR's own study, says its speed result is probably out of date, and notes that many of the overridden drug alerts were justified.
- Sep 11, 2026: First published.

Dec 14, 2026: Added METR's February 2026 note that its early-2025 slowdown result is out of date.

## Next move

Before your next dashboard review, pull fifty approved items at random and have a second person assess them blind. Put the critical-error rate beside the approval rate and see whether they tell the same story.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
