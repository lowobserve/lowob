# Braintrust Pricing: GB Processed, Scores, Retention, the Startup Offer and Worked Monthly Costs

Source: https://lowob.com/research/braintrust-pricing/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Braintrust Pro is $249 a month with 5 GB and 50,000 scores, then $3 a GB and $1.50 per 1,000 scores. Scores drive the bill: about $1,095 at 600,000 runs.

**Braintrust Pro costs $249 a month with 5 GB of processed data and 50,000 scores, then $3 per GB and $1.50 per 1,000 scores; at 600,000 scored agent runs that is about $1,095 a month, three quarters of it scores.** Starter is free with 1 GB and 10,000 scores, and qualifying startups can get Pro free for 6 to 12 months.

**IN SHORT:** Braintrust bills on data processed and on scores, the evaluations you run on outputs. For text agents the data meter barely moves; the score meter is the bill. Scoring a sample of production traffic instead of every run is the biggest saving available, and it's usually how evaluation should work anyway.

**What this means for 2027:** Decide what share of production traffic to score before you pick a plan. On Braintrust, that one number moves the bill more than volume does.

## Key facts

| Fact | Starter | Pro | Checked |
| --- | --- | --- | --- |
| Price | $0 | $249 a month | 9 Dec 2026 |
| Processed data | 1 GB, then $4 a GB | 5 GB, then $3 a GB | 9 Dec 2026 |
| Scores | 10,000, then $2.50 per 1,000 | 50,000, then $1.50 per 1,000 | 9 Dec 2026 |
| Retention | 14 days | 30 days; up to 180 days at $0.50 per GB a month | 9 Dec 2026 |
| Braintrust credits (built-in models) | 10, then $1 each | 100, then $1 each | 9 Dec 2026 |
| Users | Unlimited | Unlimited | 9 Dec 2026 |
| Startup offer | n/a | 6 months of Pro for new customers at Series A or earlier with $100K+ raised; 12 months via partner VCs | Dec 2026 |

## How does Braintrust bill?

Three meters on top of the plan fee. Processed data is measured in GB. Scores are evaluation results, counted per 1,000. Braintrust credits pay for built-in models and AI features such as Topics when you don't bring your own API key; past them, on-demand token rates apply. Enterprise adds custom terms and on-premises or hosted deployment.

The pricing page lists "What does processed data mean?" in its FAQ, but the answer didn't load in our check, and the plans docs don't define it either. Treat it as everything you log.

## What does longer retention cost?

Pro keeps data 30 days. Braintrust offers up to 180 days at $0.50 per GB a month past the included period. A team sending 12 GB a month that keeps everything for 180 days holds about five extra months of data at steady state, roughly 60 GB, so about $30 a month. Retention is cheap next to scores. Starter keeps 14 days, which is short for comparing releases.

## Worked costs

| Workload | Starter | Pro |
| --- | --- | --- |
| Pilot: 30,000 runs, every run scored | $50 | $249 |
| Production: 600,000 runs, every run scored | Not practical | $1,095 |
| Production: 600,000 runs, 10% scored | Not practical | $285 |
| Scale: 6 million runs, every run scored | Not practical | $9,519 |

The workload is the one in our [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/): 20 KB and one score per run. At pilot volume, Starter costs $50 in scores against Pro's $249, so stay on Starter until you need 30-day retention. In production, scoring 10% of runs cuts the Pro bill from $1,095 to about $285. For how to sample and validate a model-graded score, see [LLM as a judge, explained](https://lowob.com/research/llm-as-a-judge-explained/).

## How does Braintrust compare with other tools?

| Tool and plan | Billing unit | 600,000 runs a month |
| --- | --- | --- |
| Pydantic Logfire Team | Records: one per log, span or metric (10 per run); 5 seats included, $25 each after | $174 |
| Langfuse Pro | Units: every trace, span and score (12 per run) | $705 |
| Datadog LLM Observability Pro | LLM spans only (3 per run) | $755 |
| Braintrust Pro | GB processed plus scores | $1,095 |
| LangSmith Plus (reported rate) | Seats plus traces (10 seats, 1 trace per run) | $3,340 |
| Arize AX Pro | Spans plus GB (10 spans per run) | $4,816 |

On the benchmark workload Braintrust Pro sits in the middle at production volume, above Logfire, Langfuse and Datadog and well below Arize AX. Retention differs as much as price: Langfuse Pro keeps three years, Braintrust Pro 30 days.

## Who gets the startup offer?

New customers at Series A or earlier who have raised at least $100,000 qualify for six months of Pro; startups backed by Braintrust's partner VC firms get twelve. Braintrust says benefits vary with funding source, amount and stage. Six months of Pro at list is worth $1,494 in plan fees; overage still applies.

## What we'd do

* **Sample scores in production.** Score every run in testing, a fixed share in production, and every run that a user flags.
* **Apply for the startup offer before upgrading.** The application is a short form.
* **Compare on your own workload.** [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/) and [our top five platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) put Braintrust beside Langfuse, LangSmith and Arize.

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=braintrust-pricing&source=braintrust-pricing)

## Common questions

### How much does Braintrust cost?

Starter is free with 1 GB of processed data, 10,000 scores and 14 days of retention. Pro is $249 a month with 5 GB, 50,000 scores and 30 days, then $3 per GB and $1.50 per 1,000 scores. Enterprise is custom.

### What drives the Braintrust bill?

Usually scores. At 600,000 runs a month with one score each, scores past the 50,000 included cost about $825 of a $1,095 Pro bill. Data at 20 KB a run adds about $21.

### Does Braintrust have a startup program?

Yes. New customers at Series A or earlier with at least $100,000 raised can get six months of Pro; startups backed by Braintrust's partner VC firms get twelve.

### How long does Braintrust keep data?

Starter keeps 14 days and Pro 30 days. Pro can extend retention up to 180 days at $0.50 per GB a month. Enterprise has custom retention policies.

## Sources

* [Braintrust: pricing (checked 9 Dec 2026)](https://www.braintrust.dev/pricing)
* [Braintrust Docs: Plans and limits (checked Dec 2026)](https://www.braintrust.dev/docs/plans-and-limits)
* [Braintrust: startup program (checked Dec 2026)](https://www.braintrust.dev/startups)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
