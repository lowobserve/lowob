# Braintrust Pricing: GB Processed, Scores, Retention, the Startup Offer and Worked Monthly Costs

Source: https://lowob.com/research/braintrust-pricing/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: Braintrust Pro is $249 a month with 5 GB and 50,000 scores, then $3 a GB and $1.50 per 1,000 scores. Scores drive the bill: about $1,095 at 600,000 runs.

**Braintrust Pro costs $249 a month with 5 GB of processed data and 50,000 scores, then $3 per GB and $1.50 per 1,000 scores. At 600,000 scored agent runs that comes to about $1,095 a month, and three quarters of it is scores.** Starter is free with 1 GB and 10,000 scores, and qualifying startups can apply for 6 to 12 months of Pro free.

**IN SHORT:** Braintrust bills on data processed and on scores, which are the automated checks you run on outputs. If you're running text agents, the data charge barely moves and nearly all of the usage bill is scores. The biggest saving available is scoring a sample of production traffic instead of every run.

**What this means for 2027:** Figure out what share of production traffic you want to score before you pick a plan. At 600,000 runs a month, scoring 10% instead of everything takes the Pro bill from $1,095 to $285.

## Key facts

| Fact | Starter | Pro | Checked |
| --- | --- | --- | --- |
| Price | $0 | $249 a month | Dec 9, 2026 |
| Processed data | 1 GB, then $4 a GB | 5 GB, then $3 a GB | Dec 9, 2026 |
| Scores | 10,000, then $2.50 per 1,000 | 50,000, then $1.50 per 1,000 | Dec 9, 2026 |
| Retention | 14 days | 30 days; up to 180 days at $0.50 per GB a month | Dec 9, 2026 |
| Braintrust credits (built-in models) | 10, then $1 each | 100, then $1 each | Dec 9, 2026 |
| Users | Unlimited | Unlimited | Dec 9, 2026 |
| Startup offer | n/a | For new customers at Series A or earlier: 6 months of Pro with $100K+ in VC funding; 12 months via partner VCs | Dec 23, 2026 |

## How does Braintrust bill?

Braintrust bills on three meters on top of the plan fee: processed data in GB, scores per 1,000, and Braintrust credits. The credits pay for Loop, its built-in assistant, for Patterns, and for features that run on built-in models, such as Topics and playgrounds. Loop and Patterns use credits even when you bring your own model key, and once you're past the included credits, each one costs $1. Enterprise adds custom terms and on-premises or hosted deployment.

[Braintrust's plan docs](https://docs.braintrust.dev/plans-and-limits) define processed data as everything you send in across logs, experiments and datasets, in bytes. It's measured as it arrives, so deleting data later doesn't bring the number down.

![Lollipop chart: Braintrust Pro list price at 600,000 agent runs a month. Scores past 50,000: $825; Pro base fee: $249; data past 5 GB: $21. Total $1,095. Source: Braintrust pricing; lowob calculation.](https://lowob.com/research/braintrust-pricing/chart-braintrust-bill.svg)

## What does longer retention cost?

Longer retention costs $0.50 per GB a month past the included period, for up to 180 days, on a Pro plan that otherwise keeps data for 30 days. Say your team sends 12 GB a month and keeps everything for 180 days. At steady state you're holding about five extra months of data, roughly 60 GB, which works out to about $30 a month and is cheap next to scores. Starter keeps 14 days, which is short if you want to compare releases.

## Worked costs

| Workload | Starter | Pro |
| --- | --- | --- |
| Pilot: 30,000 runs, every run scored | $50 | $249 |
| Production: 600,000 runs, every run scored | $1,519 (14-day retention) | $1,095 |
| Production: 600,000 runs, 10% scored | $169 (14-day retention) | $285 |
| Scale: 6 million runs, every run scored | $15,451 (14-day retention) | $9,519 |

The workload here is the one in the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/), at 20 KB and one score per run. It counts all 20 KB as processed data and leaves out Braintrust credits, so you'd pay more if you go past the included credits on Loop, Topics or playgrounds. Starter doesn't stop when you hit its limits, it just bills what you use past them. If you score every run, Starter is cheaper until about 188,000 runs a month, where both plans cost about $456, and past that point Pro costs less.

If you score 10% of 600,000 runs, Starter still costs less ($169 against $285), and what you'd be paying for with Pro is 30 days of history instead of 14. Before you start sampling, read [LLM as a judge, explained](https://lowob.com/research/llm-as-a-judge-explained/) on checking that a model-graded score can be trusted.

## How does Braintrust compare with other tools?

| Tool and plan | Billing unit | 600,000 runs a month |
| --- | --- | --- |
| Pydantic Logfire Team | Records: one per log, span or metric (10 per run); 10 seats, 5 included, $25 each after | $174 |
| Langfuse Pro | Units: every trace, span and score (12 per run) | $705 |
| Datadog LLM Observability Pro | LLM spans only (3 per run) | $755 |
| Braintrust Pro | GB processed plus scores | $1,095 |
| LangSmith Plus | Seats plus traces (10 seats, 1 trace per run) | $3,340 |
| Arize AX Pro | Spans plus GB (10 spans per run) | $4,816 |

On the benchmark workload, Braintrust Pro sits in the middle at production volume. It costs more than Logfire, Langfuse and Datadog, and far less than LangSmith and Arize AX. These prices come from the [same benchmark](https://lowob.com/research/llm-observability-cost-benchmark/), checked December 9, 2026, or November 28 for Datadog. Look at retention along with the price, because Langfuse Pro keeps three years and Braintrust Pro keeps 30 days.

## Who gets the startup offer?

New customers at Series A or earlier with at least $100,000 in VC funding are eligible for six months of Pro, and startups backed by Braintrust's partner VC firms are eligible for twelve. You have to apply, and Braintrust says benefits vary with funding source, amount and stage. Six months of Pro at list is worth $1,494 in plan fees. The page doesn't say if overage is covered, so ask before you count on it.

## What lowob would do

- **Sample scores in production.** Score every run while you're testing, then move to a fixed share in production plus every run that a user flags.
- **Apply for the startup offer before upgrading.** If you're eligible, six months of Pro is worth $1,494 at list.
- **Compare on your own workload.** You can see Braintrust beside Langfuse, LangSmith and Arize in [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/) and [the top five platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=braintrust-pricing&source=braintrust-pricing)

## Common questions

### How much does Braintrust cost?

Braintrust is free on Starter, with 1 GB of processed data, 10,000 scores and 14 days of retention. Pro is $249 a month with 5 GB, 50,000 scores and 30 days, then $3 per GB and $1.50 per 1,000 scores. Enterprise is custom.

### What drives the Braintrust bill?

Scores usually drive the bill. At 600,000 runs a month with one score each, scores past the 50,000 included cost $825 of a $1,095 Pro bill, while data at 20 KB a run adds $21.

### Does Braintrust have a startup program?

Yes, new Braintrust customers at Series A or earlier with at least $100,000 in VC funding can apply for six months of Pro. Startups backed by its partner VC firms can get twelve.

### How long does Braintrust keep data?

Braintrust keeps data for 14 days on Starter and 30 days on Pro. On Pro you can extend that up to 180 days at $0.50 per GB a month, and Enterprise has custom retention policies.

## Sources

- [Braintrust: pricing (checked Dec 9, 2026)](https://www.braintrust.dev/pricing)
- [Braintrust Docs: Plans and limits (checked Dec 23, 2026)](https://docs.braintrust.dev/plans-and-limits)
- [Braintrust: startup program (checked Dec 23, 2026)](https://www.braintrust.dev/startups)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected how Braintrust defines processed data, clarified who can apply for the startup offer, and dated the competitor prices.
- Dec 9, 2026: Published.
