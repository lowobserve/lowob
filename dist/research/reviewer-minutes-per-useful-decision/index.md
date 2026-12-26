# Reviewer Minutes per Useful Decision

Source: https://lowob.com/research/reviewer-minutes-per-useful-decision/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-28
Updated: 2026-12-23
Function: Strategy

> Summary: Token costs get the attention. The number that decides whether a judgment system pays for itself is human review time per decision that actually helped.

Token costs get the attention, but the number that decides whether a judgment system pays for itself is how much human review time goes into each decision that actually helped. In the worked example below, one brief takes about $42 of people's time and well under $1 of tokens. Expect the review time per useful decision to rise before it falls. Economists call that pattern a productivity J-curve, and the early rise is where a program can lose its sponsor. So measure the baseline, predict the peak, put the crossover date in writing, and treat a miss as a decision.

![Steps: Count people as well as tokens. Review, adjudication and checks can cost far more than inference.; Divide by useful decisions. Volume nobody values should make the metric worse.; Ask "did it help?" in the moment. Retrospective judgments of AI productivity are unreliable.; Write the J-curve down. Baseline, peak and crossover date go in the business case.](https://lowob.com/assets/research/visuals/reviewer-minutes-per-useful-decision-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## Tokens are the visible cost

When people talk about AI costs they mostly talk about inference, which makes sense, since token bills are new, visible and growing. Stanford's 2025 AI Index found that the cost of querying a model performing at GPT-3.5 level fell about 280-fold between November 2022 and October 2024, so prices for equivalent performance collapsed.

Spending went the other way. Menlo Ventures' bottom-up estimate put enterprise generative AI spend at $37 billion in 2025, against $11.5 billion in 2024, with $12.5 billion of it on foundation model APIs. In 2026 some listed software companies began reporting the bill. In August, Trend Micro cut its full-year operating income forecast from ¥56.4 billion to ¥44.4 billion, about 21%, after cloud-related expenses "including AI token costs tied to model usage" rose beyond its projections. The explainer on [AI inference cost](https://lowob.com/research/what-is-ai-inference-cost/) covers why falling unit prices and rising bills are consistent.

Those numbers matter, but for a judgment system they aren't the biggest cost.

## The human cost dominates

Every record needs a reviewer, every conflict needs an adjudicator, someone has to check every falsifier on its date and someone has to catch every seeded error. In a setup like the one below, the hours skilled people spend on review and adjudication cost far more than the tokens.

You can do the arithmetic on a napkin. The figures below are illustrative assumptions, so swap in your own.

| Cost line per decision brief | Illustrative assumption | Illustrative cost |
| --- | --- | --- |
| Model tokens | 50,000 input and 5,000 output tokens at mid-tier list prices | Well under $1 |
| Reviewer time | 12 minutes of a senior person costed at $120 an hour | $24 |
| Adjudication of a conflict | 1 in 5 briefs, 20 minutes each, same rate | $8 on average |
| Falsifier check and error sampling | 5 minutes per decision, spread over the year | $10 |

On assumptions like these, people cost more than forty times what the model does. A 50% cut in token prices barely moves the total, while a 50% cut in review time changes the business case.

It's also worth watching which way the review time moves. If the minutes per brief come down as precedent builds up, you've got software that gets cheaper to run. If they stay flat, price it and staff it as a service.

> If review time does not fall as the record grows, the system is a service with software attached.

## The metric

**Reviewer minutes per useful decision** = total human time spent on review, adjudication and falsifier checks, divided by the number of decisions where the decision-maker judged, at the time, that the system's preparation helped.

It makes a good headline number for three reasons.

It includes all the human cost, which goes well beyond the approval click.

It only counts useful decisions, so a system that produces volume nobody values scores badly.

It should be harder to game through fatigue. A tired reviewer who approves faster will push up an approval rate, but there's no reason to expect the decision-maker to call more of those decisions useful. [Approval rate measures fatigue too](https://lowob.com/research/approval-rate-measures-fatigue-too/) sets out why speed-based measures mislead.

Here's the example from the table run through the metric. Each brief takes 21 minutes of people's time, made up of 12 for review, an average of 4 for adjudication and 5 for the falsifier check. If you run ten briefs and the decision-maker says six of them helped, that's 210 minutes over six, or 35 minutes and $70 per useful decision. Now compare the ways to bring it down. Halving the review time gets you to 25 minutes. Leaving the review alone and getting eight of the ten to help gets you to about 26. Even just dropping two of the four briefs that didn't help takes it to 28, and nobody has to review any faster. So before you ask reviewers to speed up, look at which kinds of brief didn't help and stop making those.

You have to ask "did it help?" at the moment of decision, since a survey later on only gets what people remember. People misjudge their own productivity with AI by wide margins. In METR's early-2025 trial, experienced developers were measured 19% slower with AI tools and still believed they had been 20% faster. METR's [February 2026 update](https://metr.org/blog/2026-02-24-uplift-update/) says the speed result is probably out of date and that a speedup is now likely with newer tools, though it calls its new data weak evidence. But the misjudgment is the finding that matters here. An answer given in the moment will be noisy, but it's closer to what happened than one collected weeks later.

## Expect a J-curve

Erik Brynjolfsson, Daniel Rock and Chad Syverson describe a "productivity J-curve" for general-purpose technologies such as AI. To get value out of them you have to invest heavily in complementary intangibles, meaning new processes, new skills and new ways of working. That investment is real but poorly measured, so measured productivity looks worse in the early years and better once the intangibles pay off.

A gated judgment system goes through the same curve in miniature. In its early weeks it adds review, because precedent doesn't exist yet, the schema is still being tuned and reviewers are learning the tool. So the metric will rise before it falls. That's normal, and it's also where a program can lose its sponsor if nobody said it would happen.

So say it at the start, and put it in writing.

| Step | When | What is written down |
| --- | --- | --- |
| Baseline | Before launch | Minutes per decision without the system, by decision class |
| Predicted peak | Business case | Expected peak in minutes per useful decision and the week it occurs |
| Crossover date | Business case | Date by which the metric must fall below the baseline |
| Review | On the crossover date | Crossed, or a decision: redesign, narrow scope, or reprice as a service |

If you miss the crossover, treat that as a decision point, since waiting another quarter rarely helps. The [Gateway 2](https://lowob.com/research/gateway-two-a-dollar-figure-on-every-commercial-decision/) piece covers how to put a dollar figure on each decision class, so you can choose between redesign and reprice based on numbers.

## What this means for margins

In **lowob**'s own modeling of an operator-run desk, the economics only work once review time per client falls to under half of what the first month requires. Above that margins are thin, and below it they're healthy. The ratio will differ for every organization, but the existence of a threshold won't. For the wider method of measuring returns, see [how to measure AI ROI](https://lowob.com/research/how-to-measure-ai-roi/).

## What would prove this wrong

This would be wrong if there were judgment systems where review time per useful decision stays flat or rises indefinitely while the organization still captures clear net value. That would mean the metric is measuring the wrong thing, perhaps because the value lies in better decisions rather than cheaper ones. If that happens, the fix is to add an outcome measure beside the time measure, and keep counting minutes.

## What lowob would do

- **Count people as well as tokens.** Review, adjudication and checks can cost far more than inference.
- **Divide by useful decisions.** Volume nobody values should make the metric worse.
- **Ask "did it help?" in the moment.** Retrospective judgments of AI productivity are unreliable.
- **Write the J-curve down.** Baseline, peak and crossover date go in the business case, and the review happens on that date.

## Common questions

### What is the biggest cost of running an AI decision-support system?

Usually human review. In **lowob**'s worked example, review, adjudication and falsifier checks cost about $42 a brief against well under $1 for tokens, and the gap grows as token prices for equivalent performance fall.

### How do you measure the ROI of human review in AI systems?

Use reviewer minutes per useful decision: total human time on review, adjudication and falsifier checks, divided by decisions where the decision-maker judged at the time that the system's preparation helped. Compare it with a pre-launch baseline.

### Why does review time go up after launching an AI system?

Precedent doesn't exist yet, the schema is being tuned and reviewers are learning the tool. Economists describe the same early dip for new technologies as a productivity J-curve, so predict the peak and set a crossover date.

### What should happen if review time does not fall?

Treat the miss as a decision point: change the design, narrow the scope, or reprice the work as a service. If review time never falls as the record grows, the system is a service with software attached.

## Sources and notes

- [Tom's Hardware, AI costs drop 280-fold, but harmful incidents rise 56% in last year: Stanford 2025 AI Index report](https://www.tomshardware.com/tech-industry/artificial-intelligence/ai-costs-drop-280-fold-but-harmful-incidents-rise-56-percent-in-last-year-stanford-2025-ai-report-highlights-china-us-competition), April 9, 2025. Trade press summary of Stanford HAI's 2025 AI Index.
- [Menlo Ventures, 2025: The State of Generative AI in the Enterprise](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/), December 9, 2025. Investor research; survey of 495 US enterprise decision-makers plus a bottom-up market model.
- [Subscription Insider, Trend Micro AI growth highlights rising subscription costs](https://www.subscriptioninsider.com/blog/trend-micro-ai-growth-highlights-rising-subscription-costs), August 17, 2026. Trade press; the company also cited a review of other costs, so tokens were not the only factor.
- [Brynjolfsson, Rock and Syverson, The Productivity J-Curve: How Intangibles Complement General Purpose Technologies](https://www.nber.org/papers/w25148), NBER Working Paper 25148, 2018, revised 2020. Peer-reviewed version in *AEJ: Macroeconomics*, 2021; economy-wide data, with no firm-level deployment detail.
- [The Register, AI coding tools make developers slower but they think they're faster, study finds](https://www.theregister.com/2025/07/11/ai_code_tools_slow_down/), July 11, 2025. Trade press report of METR's randomized trial with 16 developers.
- [METR, uplift update](https://metr.org/blog/2026-02-24-uplift-update/), February 24, 2026. METR says its early-2025 result is probably out of date and points to a likely speedup with newer tools, while calling its new data unreliable.
- The cost table is illustrative arithmetic; the metric, the J-curve plan and the desk threshold are **lowob**'s own method and modeling.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Reviewer Minutes per Useful Decision. **lowob**. Published September 28, 2026, updated December 23, 2026. [https://lowob.com/research/reviewer-minutes-per-useful-decision/](https://lowob.com/research/reviewer-minutes-per-useful-decision/)

BibTeX

```
@online{lowob2026reviewerminutesperuseful,
  author  = {{lowob RESEARCH}},
  title   = {Reviewer Minutes per Useful Decision},
  organization = {lowob},
  date    = {2026-09-28},
  urldate = {2026-09-28},
  url     = {https://lowob.com/research/reviewer-minutes-per-useful-decision/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of reviewer minutes per useful decision, using the figures in the cost table.
- December 23, 2026: Reworded how METR describes its early-2025 slowdown result, and tied the claim that review costs more than tokens to the worked example.
- Sep 28, 2026: First published.

Dec 14, 2026: Added METR's February 2026 note that its early-2025 slowdown result is out of date.

## Next move

Before your next AI-assisted decision class goes live, time ten decisions made without it. That baseline, in minutes per decision, is the number you'll judge the crossover date against.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
