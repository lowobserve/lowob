# Your Team Has AI. Does It Have More Time?

Source: https://lowob.com/research/your-team-has-ai-does-it-have-more-time/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-28
Updated: 2026-12-24
Function: Synapse

> Summary: Measure AI time savings after review and corrections, then name where the saved time goes, and check that the work receiving it actually improves.

**In short:** Measure the time you get back after review, exceptions and rework, and then show what your team can do with that capacity before you claim a saving. In the illustrative example below, 300 minutes saved on drafting across twenty cases comes down to 160 once checking and fixing are counted.

The draft got faster, but the QA queue (QA means the quality checks before work ships) got longer. So follow the whole job through, and then ask what your team can do with whatever time is left over.

**If you already know this:** the best public evidence suggests AI does save real time for people who use it, but the averages are modest, and one careful 2025 study found a slowdown, though its authors now call that result out of date. The only number worth putting in a budget is your own matched measurement, taken after review.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Workers who used generative AI reported saving about 5.4% of their work hours, roughly 2.2 hours a week; across all workers, including non-users, that was about 1.4%. The Fed's page notes that a later post revised its 2024 results | Nov 2024 survey, published Feb 2025 | [Federal Reserve Bank of St. Louis](https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity) |
| The St. Louis Fed's series on time saved by generative AI stood at 2.08% of all work hours | Q3 2026 | [FRED, series RPSGENAITSALL](https://fred.stlouisfed.org/series/RPSGENAITSALL) |
| In a randomized trial with early-2025 tools, 16 experienced developers working on 246 tasks took 19% longer with AI tools, though they had expected a 24% speedup; METR's February 2026 update calls the result out of date | July 2025 | [METR study](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) |

![Bar chart: developers expected AI tools to make them 24% faster, but the measured result was 19% slower.](https://lowob.com/assets/research/dec26/your-team-has-ai-does-it-have-more-time-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: METR, July 2025.* METR said on February 24, 2026 that this result is out of date and that newer tools likely give a speedup.

These don't contradict each other as much as it might seem. Across many jobs, the savings people report themselves are positive and small. A careful 2025 trial on one hard kind of work found the opposite of what participants expected, though METR [now calls](https://metr.org/blog/2026-02-24-uplift-update/) that result out of date. If you're a manager, they both point the same way, which is to measure your own queue and not trust the feeling of speed.

## Why does a faster draft not always save time?

The demo makes a draft in minutes, but back in the queue your analyst is still checking the figures, fixing an error that keeps recurring and waiting for approval. Drafting is faster in this example. What you need to know as the manager is whether the finished work costs less or arrives sooner.

| Illustrative sample of twenty cases | Minutes |
| --- | --- |
| Initial effort avoided, 15 minutes each | 300 |
| Added review, five minutes each | −100 |
| Additional correction time not already in review | −40 |
| Net time recovered | 160 |

![Across twenty cases, 300 minutes of initial effort avoided less 100 of review and 40 of correction leaves 160 minutes recovered.](https://lowob.com/assets/research/dec26/your-team-has-ai-does-it-have-more-time-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

Almost half of what looked like a saving went back into checking and fixing. What's left is the real number, and it's the one to plan around.

## How do you measure it fairly?

Compare matched work at an agreed level of quality. Pick a representative queue, write down how a case becomes acceptable, and then measure the effort with and without AI on cases of similar complexity, including the time spent preparing inputs and sorting out real failures.

Keep how long the customer waits separate from how much effort your staff put in, since saving fifteen minutes of elapsed time may give you a different result from saving fifteen minutes of hands-on labor. If the outputs aren't comparable in quality, or they're reviewed against different standards, fix the measurement before you claim a benefit.

In the example, the net time works out to eight minutes a case on average. If those hours come back in small gaps, they may matter for service speed or backlog while payroll stays the same. At an illustrative $60 per hour of loaded time, 160 minutes is $160 in capacity value. If the pilot runs up $120 of software plus attributable administration outside the measured sample, compare those costs explicitly, because that would leave $40 of value on these twenty cases. Then figure out whether any of the capacity can be redeployed or turned into an expense you avoid.

## Where should the recovered time go?

Give the time you get back somewhere useful to go, and name the next piece of work that can take it, such as reviewing more cases or clearing a queue faster. If the bottleneck is an approval further downstream, cutting drafting time may not change throughput at all.

Compare handoffs and elapsed time around the pilot, and record any severe failures separately, because saving time doesn't make an unsafe result okay. Once the team has changed its process, run the comparison again on cases you haven't used yet and check that the saving holds up. [US National Institute of Standards and Technology Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1) · [**lowob** AI workflow and commercial systems context](https://lowob.com/synapse/)

When you review it, attach a before-and-after example that the queue owner can judge for themselves. If assisted cases move faster but repeat contacts go up, include the support effort that comes back after the measured task closes. And if people use the saved time differently, record where it went and don't assume every minute gets released evenly. When you can show a clear use for the capacity, finance has a reason to renew even if no payroll expense changes.

## How do you follow one hour into the queue?

Take one hour and follow it into the queue that needs it. Say the net 160 minutes you recovered are spread across five people and several days. That may be enough to shorten turnaround on individual requests, even though it doesn't free up a whole shift.

Agree up front where the time you get back can go. If your team wants to clear more cases, ask whether reviewers or an outside approval are still the bottleneck, and if the benefit is a faster first response, measure it at the point where the customer gets an answer they can use.

Have the operations owner check back after the first month, and include any work that shifted to colleagues, extra exceptions and repeat contacts. A measure such as minutes per accepted result can help when cost and quality use the same case definition. The FinOps Foundation's unit-economics framework separates inputs from business measures, which for a labor claim means showing what the business did with the capacity after the model ran. [FinOps Foundation unit economics](https://www.finops.org/framework/capabilities/unit-economics/)

## A worked month: one support queue

Here's how a month-one review might read, using illustrative figures.

| Measure | Before | Month one | Read |
| --- | --- | --- | --- |
| Hands-on minutes per accepted case | 22 | 14 | Real saving after review |
| Median time to first usable answer | 9 hours | 6 hours | Customers notice this |
| Repeat contacts within 7 days | 11% | 13% | Watch; may eat part of the saving |
| Cases closed per week, same team | 180 | 205 | Some of the recovered time went into the backlog |
| Severe errors | 0 | 1 | Reviewed; confirmation rule added |

The saving is real, but it's smaller than the demo suggested, and two measures are moving the wrong way, with repeat contacts up from 11% to 13% and one severe error where there had been none. The case for renewing rests on faster first answers and more cases closed, while payroll stays the same. It's a story finance can check.

It's also worth checking how much of the saved time actually shows up in that table. Eight minutes saved on each of the original 180 cases is 1,440 minutes a week. The 25 extra cases took 14 minutes each, which is 350 minutes, so about 1,090 minutes, or roughly 18 hours a week, went somewhere the table doesn't show.

That could be fine. It might have gone into the extra repeat contacts, into training or into work nobody was getting to before. But if you're the one signing the renewal, ask where those 18 hours went before you count them, and only put the 350 minutes you can point to in the business case.

## Common mistakes

**Timing the draft and not the job.** The demo measures how fast something gets generated, but your budget pays for finished work.

**Mixing elapsed time and effort.** It's good when a customer waits less and it's good when a person works less, but they're different claims.

**Assuming saved minutes become cash.** Small gaps spread across a team rarely change payroll, so say what they do change.

**Ignoring work that comes back later.** Repeat contacts and fixes further downstream belong in the measurement too.

## Worksheet: the net time calculation

| Field | Baseline | Assisted |
| --- | --- | --- |
| Queue and definition of an accepted case |  |  |
| Cases measured |  |  |
| Hands-on minutes per case (drafting) |  |  |
| Review minutes per case |  |  |
| Correction minutes per case |  |  |
| Elapsed time to a usable result |  |  |
| Repeat contacts or returns |  |  |
| Severe errors |  |  |
| Tool and admin cost for the period |  |  |
| Where recovered time went |  |  |

**Net time recovered** = drafting minutes avoided − added review − added correction = ______ minutes per case.

## What lowob would do

Before you call it a saving, measure the time saved after review and rework, and then decide where that time is going to go.

1. **Pick one queue** and define what an accepted case looks like.
2. **Time the whole job before and after,** including fixes and waiting.
3. **Keep customer wait time and staff effort** separate.
4. **Count review, correction and returns** against the saving.
5. **Compare the net value with the full cost** of tools and administration.
6. **Send the recovered hours to a named queue** and check whether its work improves.
7. **Repeat on new cases after a month** before you renew or expand.

## Common questions

### Can time instead of money justify AI?

It can, if the time you get back improves something the business values and you can see the included costs and any changes in quality.

### Why do some studies find AI slows people down?

Checking and fixing the output takes time, and experts doing familiar work may already be fast. That's why you measure the whole job on your own queue and don't rely on averages.

### How many cases do we need to measure?

Twenty matched cases will give you a first read. Use more if your cases vary a lot, and always repeat it on a fresh set before you scale.

### Should we count self-reported time savings?

Count them as a signal, yes, but don't use them as the number in a budget. In [METR's 2025 trial](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), developers still believed AI had made them 20% faster when the timings showed them 19% slower. METR now treats that slowdown as out of date, but its [2026 update](https://metr.org/blog/2026-02-24-uplift-update/) still says self-reported speedups can be quite unreliable, so pair your surveys with timed samples.

### What if the saving is real but payroll doesn't change?

Then say what does change, whether that's faster answers, a smaller backlog or more cases reviewed, and measure it. Those are legitimate returns when you can see them.

## Sources and notes

- [Federal Reserve Bank of St. Louis: the impact of generative AI on work productivity](https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity)
- [FRED: time savings from generative AI as a share of all work hours (RPSGENAITSALL)](https://fred.stlouisfed.org/series/RPSGENAITSALL)
- [METR: measuring the impact of early-2025 AI on experienced open-source developer productivity](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
- [METR: uplift update (February 24, 2026)](https://metr.org/blog/2026-02-24-uplift-update/)
- [NIST: AI 600-1, Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- [FinOps Foundation: unit economics](https://www.finops.org/framework/capabilities/unit-economics/)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Your Team Has AI. Does It Have More Time?. **lowob**. Published November 28, 2026, updated December 24, 2026. [https://lowob.com/research/your-team-has-ai-does-it-have-more-time/](https://lowob.com/research/your-team-has-ai-does-it-have-more-time/)

BibTeX

```
@online{lowob2026yourteamhasaidoesithavem,
  author  = {{lowob RESEARCH}},
  title   = {Your Team Has AI. Does It Have More Time?},
  organization = {lowob},
  date    = {2026-11-28},
  url     = {https://lowob.com/research/your-team-has-ai-does-it-have-more-time/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Corrected the worked month to show that only part of the saved time went into extra cases, with the arithmetic.
- December 23, 2026: Corrected the worked month to show two measures moving the wrong way, sourced the point about self-reported savings to METR, and noted that the St. Louis Fed later revised its 2024 results.
- Nov 28, 2026: First published.

Dec 14, 2026: Added METR's February 2026 note that its early-2025 slowdown result is out of date.

## Next move

Pick the queue that's going to get the recovered time, and measure whether its work actually improves.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-076) · [Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
