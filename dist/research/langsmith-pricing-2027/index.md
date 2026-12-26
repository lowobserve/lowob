# LangSmith pricing 2027: seats, traces and the rate that's easy to miss

Source: https://lowob.com/research/langsmith-pricing-2027/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: LangSmith pricing for 2027: Developer free, Plus $39 a seat with 10,000 traces, then $5 per 1,000, plus $2.50 per 1,000 for 180-day retention. Worked bills.

**LangSmith Plus costs $39 per seat a month and includes 10,000 base traces; beyond that, extra traces cost $5 per 1,000.** The rate is easy to miss, because it sits behind an info icon on [LangChain's pricing page](https://www.langchain.com/pricing). At that rate, the benchmark workload of 600,000 runs a month comes to $3,340 with 10 seats.

**IN SHORT:** A seat is $39 a month, an extra trace is half a cent, and keeping a trace for 180 days instead of 14 adds a quarter of a cent. LangSmith bills one trace per run, which helps with busy agents, but at production volume traces are most of the bill.

**What this means for 2027:** Budget from your trace count, not your seat count. At 600,000 runs a month, traces are $2,950 of a $3,340 bill. If you're signing for the year, ask for a volume rate and get it in writing.

## Key facts

| Item                           | Detail                                                                                       | Checked                                                                             |
|--------------------------------|----------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------|
| Developer                      | $0, 1 seat, up to 5,000 base traces a month, then pay as you go                             | Dec 9, 2026                                                                         |
| Plus                           | $39 per seat a month, unlimited seats, up to 10,000 base traces a month, then pay as you go | Dec 9, 2026                                                                         |
| Enterprise                     | Custom; cloud, hybrid or self-hosted                                                         | Dec 9, 2026                                                                         |
| Rate per extra trace           | 0.005 LSU, or $5 per 1,000 traces at $1 per LSU                                            | [LangChain's pricing page](https://www.langchain.com/pricing), behind the info icon |
| Same rate, reported separately | $5.00 per 1,000 traces (third-party report)                                                 | Jul 2026                                                                            |
| Retention                      | Base traces 14 days; extended traces 180 days for 0.0025 LSU more, or $2.50 per 1,000       | [LangChain's pricing page](https://www.langchain.com/pricing)                       |
| Agent Server and Engine        | $1.00 per LSU; one small serverless Agent Server free on Plus                               | Dec 9, 2026                                                                         |
| Startups                       | Up to $10,000 in credits for VC-backed startups                                             | Dec 9, 2026                                                                         |

## Where is the trace rate?

The plan cards say only "pay as you go" past the included traces. The rate is in two places on the same page: the usage calculator, and an info icon in the trace volume row. Both give 0.005 LSU for each extra trace. An LSU is LangChain's billing unit and costs $1, so that's $5 per 1,000 traces. A [third-party tracker](https://www.usagepricing.com/blueprint/activity/langsmith-2026-07-21-lcu-lsu-reprice) recorded the same rate in July 2026.

An earlier version of this page said the rate wasn't published. That was wrong.

The same icon gives the fee for keeping traces longer. Base traces last 14 days. Upgrading one to 180 days costs 0.0025 LSU more, or $2.50 per 1,000. If you need every extra trace for audits or incident reviews, budget $7.50 per 1,000.

## What does LangSmith cost against other tools?

In the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/), one agent workload (10 spans, 3 model calls and 1 score per run, 10 people) is priced across six tools. At production volume of 600,000 runs a month:

![Ranked chart of monthly list cost at 600,000 agent runs: Logfire Team $174; Langfuse Pro $705; Datadog LLM Obs. Pro $755; Braintrust Pro $1,095; LangSmith Plus\* $3,340; Arize AX Pro $4,816. LangSmith uses a third-party reported trace rate. Source: lowob RESEARCH, LLM Observability Cost Benchmark, Q1 2027.](https://lowob.com/research/langsmith-pricing-2027/chart-langsmith-bench.svg)

LangSmith comes to $3,340 a month, second highest of the six. Most of that is traces: 590,000 beyond the included 10,000, at $5 per 1,000. At pilot volume (30,000 runs) it is $490, and at 6 million runs $30,340.

## How much do seats add?

LangSmith bills one trace per run, so the agent's internal steps don't multiply the bill the way per-span pricing does. Seats are the other variable. At 600,000 runs:

| Seats on Plus | Seat cost | Total at $5 per 1,000 extra traces |
|---------------|-----------|-------------------------------------|
| 3             | $117     | $3,067                             |
| 10            | $390     | $3,340                             |
| 25            | $975     | $3,925                             |

For a small team the seat line barely registers. For 25 people it is $975 a month, which is where [Langfuse](https://lowob.com/research/langfuse-pricing/) (unlimited users from $29) pulls ahead on price.

## What **lowob** would do

Count your traces first, and decide which ones you need to keep past 14 days. If you're past a few hundred thousand a month, ask LangChain for a volume discount in writing. Then run your real volume through the benchmark's method. If you build on LangChain or LangGraph, LangSmith's tooling may justify the price; the [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/) comparison covers that trade, and [traces and spans](https://lowob.com/research/what-are-traces-and-spans-in-llm-apps/) explains the units.

For every LangSmith plan, its limits and the alternatives in one place, see the [**lowob** SYNAPSE LangSmith review](https://lowob.com/synapse/tools/langsmith/).

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=llm-observability-cost&source=langsmith-pricing-2027)

## Common questions

### How much does LangSmith cost?

Developer is free for one seat with 5,000 base traces a month. Plus is $39 per seat a month with 10,000 base traces. Enterprise is custom. Extra traces cost $5 per 1,000.

### What does LangSmith charge per trace?

$5 per 1,000 traces past the monthly allowance. LangChain lists it as 0.005 LSU per trace, at $1 per LSU.

### How long does LangSmith keep traces?

Base traces are kept 14 days. Extended traces are kept 180 days for $2.50 more per 1,000.

### Can LangSmith be self-hosted?

Only on Enterprise, which offers self-hosted and hybrid options.

## Sources

- [LangChain: LangSmith pricing (checked Dec 9, 2026)](https://www.langchain.com/pricing)
- [LangChain: LangSmith billing docs (checked Dec 9, 2026)](https://docs.langchain.com/langsmith/billing)
- [UsagePricing: LangSmith reported trace rate](https://www.usagepricing.com/blueprint/activity/langsmith-2026-07-21-lcu-lsu-reprice)
- [**lowob** RESEARCH : LLM Observability Cost Benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)
- [Langfuse Pro pricing (benchmark source)](https://langfuse.com/pricing)
- [Braintrust Pro pricing (benchmark source)](https://www.braintrust.dev/pricing)
- [Datadog LLM Observability Pro pricing (benchmark source)](https://www.datadoghq.com/pricing/?product=llm-observability)
- [Pydantic Logfire Team pricing (benchmark source)](https://pydantic.dev/pricing)
- [Arize AX Pro pricing (benchmark source)](https://arize.com/docs/ax/get-started/pricing-and-usage)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

- Dec 9, 2026: Published.
