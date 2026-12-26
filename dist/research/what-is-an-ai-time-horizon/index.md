# What Is an AI Agent's Time Horizon?

Source: https://lowob.com/research/what-is-an-ai-time-horizon/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-06-07
Updated: 2026-12-23
Function: Strategy

> Summary: An AI time horizon is the length of task, in human expert time, that a model completes at a given success rate. What METR's measure shows and where it stops.

An AI agent's time horizon is the length of task it can finish with a stated chance of success, usually 50%. The length is measured by how long the task takes a skilled person. In November 2026, METR, the non-profit that created the measure, put the best public models at up to 27 hours on tasks a computer can score, with the figure doubling about every 3.6 months. It's a good signal of how fast agents are improving, but a poor guide to how much client work you can hand one without checking.

## What the time horizon means

METR times skilled people on a suite of tasks, mostly software, machine learning and related technical work, ranging from seconds to many hours. It then runs AI agents on the same tasks and fits a curve of success rate against human task length. The 50% time horizon is the human task length at which the agent succeeds half the time.

In the first study, in March 2025, models almost always succeeded on tasks that take people under about four minutes, and less than 10% of the time on tasks over about four hours. Claude 3.7 Sonnet's 50% horizon was about one hour.

| The time horizon is | The time horizon is not |
| --- | --- |
| The human task length an agent completes 50% of the time | How long the agent itself takes to run |
| Measured mainly on software and research tasks | A measure of sales, legal or account management work |
| A trend line for comparing models over time | A guarantee for any single task |
| Sensitive to which tasks are chosen and how the human times are set, by METR's own account | Precise enough to plan staffing on |

## What the trend shows

**The pace has picked up.** METR's first estimate was a doubling every seven months or so, over roughly six years. By November 2026 its estimate was about 3.6 months, with a likely range of 2.1 to 4.9 months. Run that range forward a year and you get anywhere from about 5 times longer to about 50 times longer, so it's no basis for a staffing plan.

| METR update | 50% time horizon of the top models | Doubling time |
| --- | --- | --- |
| March 2025 | About 1 hour (Claude 3.7 Sonnet) | About 7 months, since 2019 |
| January 2026 | 320 minutes, about 5.3 hours (Claude Opus 4.5) | About 131 days since 2023, 89 days since 2024 |
| November 2026 | Up to 27 hours, on automatically scored tasks | About 3.6 months (110 days) |

Read down the table for direction only. METR changed its set of tasks between updates, so the rows aren't a like-for-like comparison.

**What the newest numbers cover.** METR's [November 20, 2026 update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) added 36 new tasks in 12 families. The 27-hour figure comes from the part of that set with a clear goal and an automatic score, such as optimization problems, machine learning tasks and games. When METR pools those with its older tasks, it estimates about 39 hours for Opus 5.5 and 40 hours for GPT-6 Astra. The uncertainty is huge: the range for each starts at 12 or 13 hours and runs past 1,000.

**Where agents still fall short.** The same update finds agents weaker on work that needs judgment. On one judgment task, many models beat experts who had 5 minutes, and every public model lost to experts who had 15. METR also says only 9% of its human time estimates come directly from timing people, and many of the rest are researchers' estimates.

**It varies by type of work.** METR's July 2025 study across nine benchmarks found compounding growth across them, from very different starting points. Software, math and question answering clustered around 50 to 200 minutes or more. Tasks that meant looking at and clicking through a screen were 40 to 100 times shorter. METR also cautions that benchmarks are likely easier for models than real work.

> So a 50% time horizon is useful for seeing how fast agents are improving, while what you let one send to a client should depend on your own error rates.

## How a business should use it

A 50% success rate is a coin flip, so the headline number overstates what you can rely on. Make four adjustments before you plan with it.

| Adjustment | Why |
| --- | --- |
| Discount for reliability | Client work needs far more than 50% success; METR notes that measuring 99% would need many more, very short tasks |
| Discount for your kind of work | Commercial work involves screens, documents and judgment, which is often closer to the tasks agents do worst on than to code |
| Separate capability from speed-up | In a separate early-2025 METR trial, 16 experienced developers took 19% longer with AI tools while believing they were about 20% faster; METR's February 2026 update calls that speed result out of date and points to a likely speedup with newer tools |
| Keep a person at the approval step | Errors add up over a long job. If each step is right 95% of the time, ten steps in a row are all right only about 60% of the time |

In practice, expect agents to draft longer pieces of work each year. Get three things in place now: the background an agent needs written down in one place, a record of what it did and what you changed, and a named person who approves anything that goes out. Then, when an agent can handle a two-day task, you'll have the evidence to decide whether to let it.

## What lowob would do

- **Know what is measured.** It's human task length at 50% success, mostly on software tasks.
- **Expect fast change.** METR's latest estimate has horizons doubling about every 3.6 months, so recheck any limit you set at least twice a year.
- **Discount for your work.** If you need far better than 50%, or the job depends on judgment, plan for a much shorter horizon.
- **Give agents more room on your own evidence.** Log every error on your real tasks. When the rate stays low enough for the job, widen what the agent does alone.

## Common questions

### What is METR's time horizon?

METR's time horizon is a measure of the length of task, timed on skilled humans, that an AI agent can complete with a given probability, usually 50%.

### How fast is the AI time horizon growing?

The AI time horizon is doubling about every 3.6 months, on METR's November 2026 estimate. Its first study, in March 2025, put it at about every seven months since 2019, and the January 2026 update estimated about 131 days since 2023 and about 89 days since 2024.

### Does a longer time horizon mean AI can replace human work?

Not directly. It's measured at 50% success, mostly on software and technical tasks, and METR also finds agents weaker where judgment is needed and says benchmarks are likely easier for models than real work.

### What is the difference between the 50% and 80% time horizon?

The 80% horizon is the length of task an agent completes four times in five. It's shorter than the 50% horizon, because higher reliability is harder to reach. If a client is going to see the work, the 80% figure is the more useful of the two, though it's still not high enough on its own.

## Sources and notes

- [METR, Measuring AI ability to complete long tasks](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/), March 19, 2025. Original study; METR notes some figures predate TH1.1.
- [METR, Time Horizon 1.1](https://metr.org/blog/2026-01-29-time-horizon-1-1/), January 29, 2026. Updated task suite and doubling estimates.
- [METR, Q4 2026 capability update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), November 20, 2026. Newest estimates, new tasks and the judgment results.
- [METR, Task-completion time horizons of frontier AI models](https://metr.org/time-horizons/), last updated September 8, 2026. Methodology page; no longer actively updated.
- [METR, How does time horizon vary across domains?](https://metr.org/blog/2025-07-14-how-does-time-horizon-vary-across-domains), July 14, 2025. Cross-benchmark analysis; METR calls many estimates noisy.
- [The Decoder, AI coding can make developers slower even if they feel faster](https://the-decoder.com/ai-coding-can-make-developers-slower-even-if-they-feel-faster/), July 11, 2025. Press report of METR's randomized trial.
- [METR, uplift update](https://metr.org/blog/2026-02-24-uplift-update/), February 24, 2026. METR says its early-2025 result is out of date and points to a likely speedup with newer tools, while calling its new data unreliable.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an AI Agent's Time Horizon? **lowob**. Published June 7, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-an-ai-time-horizon/](https://lowob.com/research/what-is-an-ai-time-horizon/)

BibTeX

```
@online{lowob2026whatisanaitimehorizon,
  author  = {{lowob RESEARCH}},
  title   = {What Is an AI Agent's Time Horizon?},
  organization = {lowob},
  date    = {2026-06-07},
  urldate = {2026-06-07},
  url     = {https://lowob.com/research/what-is-an-ai-time-horizon/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- Jun 7, 2026: First published.

Dec 14, 2026: Added METR's February 2026 note that its early-2025 slowdown result is out of date.

## Next move

Time one recurring commercial task end to end, such as preparing an account review. Compare it with the horizons above, then test an agent on the first draft only, and record its error rate before giving it more.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
