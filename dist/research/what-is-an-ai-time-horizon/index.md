# What Is an AI Agent's Time Horizon?

Source: https://lowob.com/research/what-is-an-ai-time-horizon/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-15
Updated: 2026-12-14
Function: Strategy

> Summary: An AI time horizon is the length of task, in human expert time, that a model completes at a given success rate. What METR's measure shows and where it stops.

*[The Build Order](https://lowob.com/research/#the-build-order) · Agents*

<section id="answer">

An AI agent's time horizon is the length of task, measured by how long it takes a skilled human, that the agent can complete with a stated probability, usually 50%. The measure comes from METR, an AI evaluation non-profit, which found that the 50% horizon of frontier models has doubled roughly every seven months since 2019. It is a useful signal of how fast agents are improving, and a poor guide to how much client work an agent can be trusted with unsupervised.

</section>

## What the time horizon means

METR times skilled people on a suite of tasks, mostly software, machine learning and related technical work, ranging from seconds to many hours. It then runs AI agents on the same tasks and fits a curve of success rate against human task length. The 50% time horizon is the human task length at which the agent succeeds half the time.

In the original March 2025 study, models succeeded almost always on tasks taking humans under about four minutes and less than 10% of the time on tasks over about four hours. Claude 3.7 Sonnet's 50% horizon was about one hour.

| The time horizon is | The time horizon is not |
|---|---|
| The human task length an agent completes 50% of the time | How long the agent itself takes to run |
| Measured mainly on software and research tasks | A measure of sales, legal or account management work |
| A trend line for comparing models over time | A guarantee for any single task |
| Sensitive to task choice and human baselines, by METR's own account | A precise number to plan staffing on |

## What the trend shows

**Doubling.** METR's original estimate was a doubling every seven months over roughly six years. When it fitted only 2024 and 2025 data, forecasts for month-long tasks came about 2.5 years sooner, which METR flagged as a real source of model uncertainty.

**Time Horizon 1.1.** In January 2026 METR increased its suite from 170 to 228 tasks, raised the number of tasks over eight hours from 14 to 31, and moved to the Inspect evaluation framework. Under TH1.1 the doubling time since 2023 was about 131 days and since 2024 about 89 days. Claude Opus 4.5 had the highest TH1.1 estimate reported in that post, 320 minutes, with a wide confidence interval of 170 to 729 minutes.

**Limits.** METR's time-horizons page, last updated in September 2026 and no longer actively maintained, says measurements above 16 hours are unreliable with the current suite. Its July 2025 cross-domain study found exponential trends across nine benchmarks, but with horizons ranging widely: software, math and question answering clustered around 50 to 200 minutes or more, while visual computer use was 40 to 100 times shorter. METR also cautions that benchmarks are likely easier for models than real-world tasks.

> A 50% time horizon tells you how fast agents are improving. It does not tell you what to let them send.

## How a business should use it

The measure answers a research question. Operating decisions need other measures. Four adjustments make it useful for planning.

| Adjustment | Why |
|---|---|
| Discount for reliability | Client work needs far more than 50% success; METR notes that measuring 99% would need many more, very short tasks |
| Discount for domain | Commercial work involves screens, documents and judgment, often closer to computer-use tasks than to code |
| Separate capability from speed-up | In a separate early-2025 METR trial, 16 experienced developers took 19% longer with AI tools while believing they were about 20% faster; METR's February 2026 update calls that speed result out of date and points to a likely speedup with newer tools |
| Keep a person at the gate | Longer horizons mean longer unsupervised chains, so errors compound before anyone looks |

The practical reading is that agents will take on longer chains of work each year, and that the share of a workflow an agent can draft will grow. It argues for building the context layer, the decision record and the approval gate now, so that when an agent can handle a two-day task, the firm has the evidence to decide whether to let it.

## What **lowob** would do

- **Know what is measured.** Human task length at 50% success, mostly on software tasks.
- **Expect fast change.** Horizons have doubled every few months on METR's recent estimates.
- **Discount for your work.** Higher reliability needs and different domains shorten the useful horizon.
- **Raise autonomy on your own evidence.** Benchmarks set expectations; your error rates set the dial.

## Common questions

### What is METR's time horizon?

A measure of the length of task, timed on skilled humans, that an AI agent can complete with a given probability, usually 50%.

### How fast is the AI time horizon growing?

METR's original study found doubling about every seven months since 2019. Its January 2026 update estimated about 131 days since 2023 and about 89 days since 2024.

### Does a longer time horizon mean AI can replace human work?

Not directly. It is measured at 50% success, mostly on software tasks, and METR notes benchmarks are likely easier for models than real work.

### What is the difference between the 50% and 80% time horizon?

The 80% horizon is the task length an agent completes four times in five. It is shorter than the 50% horizon because higher reliability is harder to reach.

## Sources and notes

- [METR, Measuring AI ability to complete long tasks](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/), March 19, 2025. Original study; METR notes some figures predate TH1.1.
- [METR, Time Horizon 1.1](https://metr.org/blog/2026-01-29-time-horizon-1-1/), January 29, 2026. Updated task suite and doubling estimates.
- [METR, Task-completion time horizons of frontier AI models](https://metr.org/time-horizons/), last updated September 8, 2026. Methodology page; no longer actively updated.
- [METR, How does time horizon vary across domains?](https://metr.org/blog/2025-07-14-how-does-time-horizon-vary-across-domains), July 14, 2025. Cross-benchmark analysis; METR calls many estimates noisy.
- [The Decoder, AI coding can make developers slower even if they feel faster](https://the-decoder.com/ai-coding-can-make-developers-slower-even-if-they-feel-faster/), July 11, 2025. Press report of METR's randomized trial.
- [METR, uplift update](https://metr.org/blog/2026-02-24-uplift-update/), February 24, 2026. METR says its early-2025 result is out of date and points to a likely speedup with newer tools, while calling its new data unreliable.

## Changelog

- Nov 15, 2026: First published.

Dec 14, 2026: Added METR's February 2026 note that its early-2025 slowdown result is out of date.

## Related research

- [What Is an AI Agent, and Where Does It Fit in the Brain?](https://lowob.com/research/what-is-an-ai-agent/)
- [The First AI Agent Should Be Boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/)
- [Where Judgment Arrives First](https://lowob.com/research/where-judgment-arrives-first/)
- [Gateway 1: Nothing Sends Without a Person](https://lowob.com/research/nothing-sends-without-a-person/)

## Next move

Time one recurring commercial task end to end, such as preparing an account review. Compare it with the horizons above, then test an agent on the first draft only, and record its error rate before giving it more.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
