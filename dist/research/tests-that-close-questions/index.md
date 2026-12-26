# A $10,000 Test That Closes a Question Beats a $10,000 Bet That Leaves It Open.

Source: https://lowob.com/research/tests-that-close-questions/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-05-13
Updated: 2026-12-23
Function: Strategy

> Summary: A test is defined by the decision it forces. Write the question and threshold first, test a few channels cheaply in parallel, then commit to one.

What makes something a test is the decision it forces, and that matters more than its size. So write the question and the threshold first, measure several channels cheaply at once, then commit to one properly. The discipline matters because most ideas don't work. Kohavi and Thomke reported that only about a third of Microsoft's experiments improved the metric they targeted, and 10% to 20% at Google and Bing. If your company can't say in advance what result would stop it, you'll read most of your failures as "promising".

![Steps: Write the decision first. A question, a threshold, a minimum volume and what happens on each side.; Expect most ideas to fail. Even the best testing programs see a minority of positive results.; Test in parallel, on tracking you own. Two or three channels in the same weeks, each with its own question.; Commit to one. Fund the channel that read until it is built or shows its ceiling.; Keep the ruled-out list. It stops the same channel being re-argued every quarter.](https://lowob.com/assets/research/visuals/tests-that-close-questions-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

Every company says it tests before it scales, but very few can show you the question a test was designed to answer, or the decision that followed.

The reason is that most tests aren't really tests. They're small versions of the thing the company already wanted to do, run for long enough to produce a number that can be described either way. Ten thousand dollars goes into a channel, a report comes back saying it's "promising", and another ten thousand follows.

That's a bet. A test is different in one respect, which is that it's designed so a question is closed when it ends.

## Write the question before spending a dollar

If a test is worth running, you can state it as a question with a threshold and a decision on each side.

Not: "Let's try personal-finance creators."

But: "Can personal-finance creators on cost-per-account terms produce funded accounts below eighty dollars each, at a volume of at least fifty in two weeks, using tracking we control? If yes, we build the program. If no, we do not revisit creators for two quarters."

The second version is uncomfortable to write, because it commits the company to a decision before it knows the answer, and that discomfort is the point. Without a decision agreed up front, a test turns into an argument once the results are in, and whoever wanted the channel in the first place tends to win it.

Researchers have a name for this. In "The preregistration revolution", published in PNAS in 2018, Nosek and colleagues define preregistration as committing to analytic steps without advance knowledge of the research outcomes. They separate prediction, which tests an idea about what will happen, from postdiction, which uses the data to explain what already did, and the risk they name is hindsight bias, where outcomes look more predictable after the fact. A growth report written after the money is spent is postdiction. Stefan Thomke makes the business version of the point in Harvard Business School's Working Knowledge, where a sound experiment needs a testable hypothesis, a control and a company that agrees to abide by the results.

| Field | Example |
| --- | --- |
| Question | Can personal-finance creators produce funded accounts on cost-per-account terms? |
| Threshold | Below $80 per funded account |
| Minimum volume | At least 50 funded accounts |
| Window | Two weeks |
| Tracking | Links and codes the company controls, reconciled to its own account data |
| If yes | Build the creator program and give it an owner |
| If no | Do not revisit creators for two quarters; record why |

The card also gives you the budget. Fifty accounts at $80 each is $4,000, so if you spend more than that and only get the 50, the test has already missed its threshold. If you've set aside $10,000 for the same question, you'd need more than 125 funded accounts to come in under $80, so either raise the minimum volume to match or spend less. Work this out before the money goes in, because a budget picked first and a threshold picked later won't usually agree.

## Why most ideas fail the threshold

The pre-written threshold matters more than you might think, because most ideas don't clear it. In "The surprising power of online experiments", published in Harvard Business Review in 2017, Ron Kohavi and Stefan Thomke reported that across Microsoft about a third of experiments proved effective, a third were neutral and a third were negative. At Google and Bing only about 10% to 20% generated positive results. In a [2019 interview](https://www.library.hbs.edu/working-knowledge/creating-the-experimentation-organization), Thomke said a company may find that only about one experiment in ten improves the bottom line.

These are organizations with large engineering teams, careful idea selection and millions of users, so there's little reason to think a growth team picking channels on a hunch will do better. And if most ideas fail, a process that lets each failure be described as "promising" will fund mostly failures.

## Measure cheaply, in several places at once

The instinct is to test one channel at a time and do it thoroughly, and that's the wrong instinct for two reasons.

Sequential tests are slow, and distribution questions have a season. If you test one channel a month, you spend a year learning what you could've learned in a month.

They're also biased, since the first channel gets the most attention and the best creative, and by the fourth everyone's tired. When you run channels in the same weeks, they also face the same market, the same news and the same seasonality, which a month-by-month sequence can't hold constant.

So run the two or three most plausible channels in parallel, each with a small budget, its own tracking and its own written question. A week is enough to learn whether a channel works at all, but it isn't enough to learn what it'll earn, and a test that claims otherwise is overselling itself.

Own the tracking, too. Gordon, Zettelmeyer, Bhargava and Chapsky compared observational measurement with randomized experiments across 15 advertising studies at Facebook, published in Marketing Science in 2019, and found that the observational methods often failed to measure the true effect and generally overstated it. A platform's own attribution report is an observational method. If you want the difference between what a channel was credited with and what it caused, see [attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/).

## Commit expensively, one at a time

This is where most companies drift. They've run three small tests, so they scale all three a little, on the theory that spreading the money around is the careful thing to do.

It isn't careful. You end up with three half-run experiments and none of them funded well enough to prove anything, when the whole reason to measure in parallel is so you can choose. Once something reads, put the budget, the creative attention and the operating effort there, until that channel is either built properly or shown to have a ceiling.

So the order to follow is to observe cheaply and in parallel, then commit expensively and one at a time, and companies that hold those two ideas loosely end up doing neither. The commitment phase is also where the arithmetic of proper testing applies, and [campaign testing that reaches a decision](https://lowob.com/research/campaign-testing-that-reaches-a-decision/) covers sample sizes and holdouts at B2B volumes. Kohavi and Thomke note that any company with at least a few thousand daily active users can run controlled tests. Below that, the honest alternative is the parallel read and a written decision.

## The one-week diagnostic

Here's a one-week version you can run for your own company, and [what a distribution diagnostic is](https://lowob.com/research/what-is-a-distribution-diagnostic/) explains the idea behind it. If your minimum volume needs longer, like the two weeks in the creator example, keep the same steps and stretch the middle.

**Day one:** Map which channels are open to the category, which require paperwork, and which are closed. Write the question for each channel worth testing.

**Days two through five:** Stand up tracking the company owns, place the small budgets and recruit the handful of partners or creators the test requires. Watch the early numbers for tracking failures, and leave the results for later.

**Day six:** Read the results against the thresholds you wrote on day one, with no re-interpretation.

**Day seven:** Write down the decision, what it cost and what was ruled out. The ruled-out list is the most valuable page, since it covers what the company will otherwise re-argue every quarter. The piece on [the graveyard](https://lowob.com/research/the-graveyard/) sets out how to keep that list so you can go back to it later.

## What a small test cannot tell you

The method only stays believable if you're honest about its limits.

| A one-week, small-budget test can show | It cannot show |
| --- | --- |
| Whether a channel is open to the category | Long-run customer value |
| Whether it converts at all | Seasonal effects |
| Roughly what an outcome costs at small scale | How the channel behaves at ten times the volume |
| Whether the tracking works | Whether the first cohort retains |

That's enough to decide where the next serious money goes, and it's far more than most companies know when they make that decision. Pricing questions work on the same logic, though legal and volume limits are tighter, and [pricing experiments in B2B](https://lowob.com/research/pricing-experiments-in-b2b/) covers them.

## What lowob would do

- **Write the decision first.** A question, a threshold, a minimum volume and what happens on each side, before the first dollar.
- **Expect most ideas to fail.** Even the best testing programs see a minority of positive results, so "promising" is not a result.
- **Test in parallel, on tracking you own.** Two or three channels in the same weeks, each with its own question.
- **Commit to one.** Fund the channel that read until it is built or shows its ceiling.
- **Keep the ruled-out list.** It stops the same channel being re-argued every quarter.

## Common questions

### How do you design a marketing test that leads to a decision?

Write the question, the threshold, the minimum volume, the time window and the decision for each outcome before you spend anything. Then read the result against those terms only, and record what was ruled out.

### Should you test marketing channels one at a time or in parallel?

In parallel, with a small budget, separate tracking and a written question for each. Testing them one after another is slow and biased, because the first channel gets the most attention and later ones face a different market.

### What percentage of A/B tests succeed?

A minority. Kohavi and Thomke reported about one third of Microsoft experiments improved their target metric, and 10% to 20% at Google and Bing.

### What can a small, one-week marketing test tell you?

It can tell you whether a channel is open, whether it converts, roughly what an outcome costs at small scale and whether your tracking works. It can't tell you long-run customer value, seasonal effects or how things behave at much larger volume.

## Sources and notes

- [Kohavi and Thomke, The surprising power of online experiments](https://web-docs.stern.nyu.edu/executive/The%20Surprising%20Power%20of%20Online%20Experiments.pdf), *Harvard Business Review*, September to October 2017. Practitioner article from large technology firms; hit rates reflect their idea pipelines, hosted copy.
- [Nosek, Ebersole, DeHaven and Mellor, The preregistration revolution](https://errorstatistics.com/wp-content/uploads/2017/07/nosek-et-al-preregistration-revolution.pdf), preprint of the paper published in *PNAS*, March 2018. Written for scientific research; the principle is borrowed for marketing.
- [Harvard Business School Working Knowledge, Creating the experimentation organization](https://www.library.hbs.edu/working-knowledge/creating-the-experimentation-organization), December 4, 2019. Interview with Stefan Thomke on his book; the one-in-ten figure is his general estimate.
- [INFORMS, How measurable is online advertising?](https://www.informs.org/News-Room/INFORMS-Releases/News-Releases/How-measurable-is-online-advertising), March 20, 2019. Press release on Gordon et al., *Marketing Science*; 15 Facebook experiments, consumer advertising.
- The question card, limits table and diagnostic week are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). A $10,000 Test That Closes a Question Beats a $10,000 Bet That Leaves It Open. **lowob**. Published May 13, 2026, updated December 23, 2026. [https://lowob.com/research/tests-that-close-questions/](https://lowob.com/research/tests-that-close-questions/)

BibTeX

```
@online{lowob2026teststhatclosequestions,
  author  = {{lowob RESEARCH}},
  title   = {A $10,000 Test That Closes a Question Beats a $10,000 Bet That Leaves It Open.},
  organization = {lowob},
  date    = {2026-05-13},
  urldate = {2026-05-13},
  url     = {https://lowob.com/research/tests-that-close-questions/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how to work out a test budget from the threshold and the minimum volume.
- December 23, 2026: Reworded Stefan Thomke's one-in-ten figure as his 2019 estimate and linked the interview.
- May 13, 2026: First published.

## Next move

Take the next channel your team wants to try and write its question card, with the threshold, minimum volume, window, tracking and the decision on each side. If nobody will sign the "if no" line, you're looking at a bet.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
