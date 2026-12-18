# Your Team Has AI. Does It Have More Time?

Source: https://lowob.com/research/your-team-has-ai-does-it-have-more-time/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-28
Function: Synapse

> Summary: Measure AI time savings after review and corrections, then name where the saved time goes, and check that the work receiving it actually improves.

<section id="answer">

**In short:** Measure time recovered after review, exceptions and rework. Then show what the team can accomplish with the recovered capacity before claiming a saving.

</section>

The draft got faster. The QA queue (QA means the quality checks before work ships) got longer. Follow the whole job and then ask what the team can do with the time that's left over.

**If you already know this:** the best public evidence suggests AI saves real time for people who use it, but the averages are modest and some careful studies find slowdowns. Your own matched measurement, after review, is the only number worth putting in a budget.

## Key facts

| Fact | As of | Source |
|---|---|---|
| Workers who used generative AI reported saving about 5.4% of their work hours, roughly 2.2 hours a week; across all workers, including non-users, that was about 1.4% | Nov 2024 survey, published Feb 2025 | [Federal Reserve Bank of St. Louis](https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity) |
| The St. Louis Fed's series on time saved by generative AI stood at 2.16% of all work hours | Q1 2026 | [FRED, series RPSGENAITSALL](https://fred.stlouisfed.org/series/RPSGENAITSALL) |
| In a randomized trial with early-2025 tools, 16 experienced developers working on 246 tasks took 19% longer with AI tools, though they had expected a 24% speedup; METR's February 2026 update calls the result out of date | July 2025 | [METR study](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) |

![Bar chart: developers expected AI tools to make them 24% faster, but the measured result was 19% slower.](https://lowob.com/assets/research/dec26/your-team-has-ai-does-it-have-more-time-1.svg)

*Chart: **lowob** RESEARCH. Source: METR, July 2025.* METR said on February 24, 2026 that this result is out of date and that newer tools likely give a speedup. [Link to this chart](#figure-1)

These don't contradict each other as much as they seem to. Self-reported savings across many jobs are positive and small. A careful trial on one hard kind of work found the opposite of what participants expected, and METR said in its [February 2026 update](https://metr.org/blog/2026-02-24-uplift-update/) that the result is out of date and that newer tools likely give a speedup. Both point the same way for a manager: measure your own queue, and don't trust the feeling of speed.

## Why does a faster draft not always save time?

The demo makes a draft in minutes. Back in the queue, the analyst still checks the figures, fixes a recurring error and waits for approval. In this example, drafting is faster. The manager needs to know whether the work that finishes is cheaper or arrives sooner.

| Illustrative sample of twenty cases | Minutes |
|---|---:|
| Initial effort avoided, 15 minutes each | 300 |
| Added review, five minutes each | −100 |
| Additional correction time not already in review | −40 |
| Net time recovered | 160 |

![Across twenty cases, 300 minutes of initial effort avoided less 100 of review and 40 of correction leaves 160 minutes recovered.](https://lowob.com/assets/research/dec26/your-team-has-ai-does-it-have-more-time-2.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-2)

Almost half of the apparent saving went back into checking and fixing. That's the real number, and the one to plan around.

## How do you measure it fairly?

Use matched work and agreed quality. Select a representative queue and document how a case becomes acceptable. Measure baseline and assisted effort for comparable complexity, including time spent preparing inputs and resolving real failures.

Keep customer wait time and staff effort distinct. Fifteen minutes of elapsed time saved may produce different results from fifteen minutes of hands-on labor saved. If outputs aren't comparable in quality or are reviewed on different standards, repair the measurement before claiming a benefit.

Net time in the example is eight minutes per case on average. If the hours arrive in small gaps, they may matter for service speed or backlog while leaving payroll unchanged. At an illustrative $60 per hour of loaded time, 160 minutes corresponds to $160 in capacity value. If the pilot incurs $120 of software plus attributable administration outside the measured sample, compare those costs explicitly. Establish whether any of the capacity can be redeployed or converted to avoided expense.

## Where should the recovered time go?

Give recovered capacity somewhere useful to go. Name the next work that can absorb it, such as reviewing more cases or resolving a queue faster. If the bottleneck is downstream approval, shaving drafting time may leave throughput unchanged.

Compare handoffs and elapsed time around the pilot. Record any severe failures separately, because effort saved can't authorize unsafe results. Repeat on an unseen cohort after the team changes its process and check that the claimed benefit survives. [US National Institute of Standards and Technology Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1) · [**lowob** AI workflow and commercial systems context](https://lowob.com/synapse/)

In the review, attach a before-and-after example that the queue owner can judge. If assisted cases move faster but repeat contacts rise, include the support effort that returns after the measured task closes. If team members use the saved time differently, record where it went rather than assuming every minute is released evenly. A clear use of capacity gives finance a reason to renew even if no payroll expense changes.

## How do you follow one hour into the queue?

Follow one hour into the queue that needs it. Suppose the net 160 minutes of recovered effort are spread across five people and several days. They may be enough to shorten turnaround on individual requests without creating a whole unstaffed shift.

Agree where the regained time can go. If the team wants to clear more cases, ask whether reviewers or an external approval are still the bottleneck. If the benefit is a faster first response, measure it at the point the customer receives a usable answer.

Give the operations owner a check after the first month. Include work shifted to colleagues, extra exceptions and repeat contacts. A measure such as minutes per accepted result can help when cost and quality use the same case definition. The FinOps Foundation's unit-economics framework distinguishes inputs from business measures. For a labor claim, that means showing what the business did with the capacity after the model ran. [FinOps Foundation unit economics](https://www.finops.org/framework/capabilities/unit-economics/)

## A worked month: one support queue

A month-one review might read like this. The figures are illustrative.

| Measure | Before | Month one | Read |
|---|---:|---:|---|
| Hands-on minutes per accepted case | 22 | 14 | Real saving after review |
| Median time to first usable answer | 9 hours | 6 hours | Customers notice this |
| Repeat contacts within 7 days | 11% | 13% | Watch; may eat part of the saving |
| Cases closed per week, same team | 180 | 205 | Recovered time went into the backlog |
| Severe errors | 0 | 1 | Reviewed; confirmation rule added |

The saving is real but smaller than the demo suggested, and one measure is moving the wrong way. The renewal case rests on faster first answers and more cases closed. Payroll stays the same. That's a story finance can check.

## Common mistakes

**Timing the draft and not the job.** The demo measures generation. The budget pays for finished work.

**Mixing elapsed time and effort.** A customer waiting less and a person working less are both good, but they're different claims.

**Assuming saved minutes become cash.** Small gaps spread across a team rarely change payroll. Say what they do change.

**Ignoring work that comes back later.** Repeat contacts and downstream fixes belong in the measurement.

## Worksheet: the net time calculation

| Field | Baseline | Assisted |
|---|---|---|
| Queue and definition of an accepted case | |  |
| Cases measured | |  |
| Hands-on minutes per case (drafting) | |  |
| Review minutes per case | |  |
| Correction minutes per case | |  |
| Elapsed time to a usable result | |  |
| Repeat contacts or returns | |  |
| Severe errors | |  |
| Tool and admin cost for the period | |  |
| Where recovered time went | |  |

**Net time recovered** = drafting minutes avoided − added review − added correction = ______ minutes per case.

## What **lowob** would do

Measure time saved after review and rework, and then decide where that time goes, before calling it a saving.

1. **Pick one queue** and define what an accepted case looks like.
2. **Time the whole job before and after,** including fixes and waiting.
3. **Keep customer wait time and staff effort** separate.
4. **Count review, correction and returns** against the saving.
5. **Compare the net value with the full cost** of tools and administration.
6. **Send the recovered hours to a named queue** and check whether its work improves.
7. **Repeat on new cases after a month** before you renew or expand.

## Common questions

### Can time instead of money justify AI?

It can if the reclaimed time improves something the business values and the included costs and quality changes are visible.

### Why do some studies find AI slows people down?

Checking and fixing output takes time, and experts on familiar work may already be fast. That's why the whole job is measured on your own queue rather than relying on averages.

### How many cases do we need to measure?

Twenty matched cases give a first read. Use more where cases vary a lot, and always repeat on a fresh set before scaling.

### Should we count self-reported time savings?

As a signal, yes. As the number in a budget, no. People tend to feel faster than they are, so pair surveys with timed samples.

### What if the saving is real but payroll doesn't change?

Then say what does change, such as faster answers, a smaller backlog or more cases reviewed, and measure that. Those are legitimate returns when they're visible.

## Sources and notes

- [Federal Reserve Bank of St. Louis: the impact of generative AI on work productivity](https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity)
- [FRED: time savings from generative AI as a share of all work hours (RPSGENAITSALL)](https://fred.stlouisfed.org/series/RPSGENAITSALL)
- [METR: measuring the impact of early-2025 AI on experienced open-source developer productivity](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
- [METR: uplift update (February 24, 2026)](https://metr.org/blog/2026-02-24-uplift-update/)
- [NIST: AI 600-1, Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- [FinOps Foundation: unit economics](https://www.finops.org/framework/capabilities/unit-economics/)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## Changelog

- Nov 28, 2026: First published.

Dec 14, 2026: Added METR's February 2026 note that its early-2025 slowdown result is out of date.

## Related research

- [How Do You Know if Your AI Employee Is Doing a Good Job?](https://lowob.com/research/how-do-you-know-if-your-ai-employee-is-doing-a-good-job/)
- [Agent Evaluation With Twenty Real Commercial Tasks](https://lowob.com/research/agent-evaluation-with-twenty-real-commercial-tasks/)
- [The Friday Afternoon AI Failure Nobody Planned For](https://lowob.com/research/the-friday-afternoon-ai-failure-nobody-planned-for/)

## Next move

Choose the queue that gets the recovered time and measure whether its work improves.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-076)

[Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
