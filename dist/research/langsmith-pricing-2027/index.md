# LangSmith pricing 2027: seats, traces and the rate that isn't published

Source: https://lowob.com/research/langsmith-pricing-2027/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: LangSmith pricing for 2027: Developer free, Plus $39 per seat with 10,000 base traces, the trace rate LangChain does not publish, retention, benchmark costs.

**LangSmith Plus costs $39 per seat a month and includes 10,000 base traces; beyond that it is pay as you go at a rate LangChain doesn't publish.** At a reported $5.00 per 1,000 traces, our benchmark workload of 600,000 runs a month comes to $3,340 with 10 seats.

**IN SHORT:** The seat price is public, the trace price isn't, and the fee for keeping traces longer than 14 days isn't either. LangSmith bills one trace per run, which helps with busy agents, but at production volume the unpublished trace rate is most of the bill. Get both missing rates in writing.

**What this means for 2027:** LangSmith's seat price is public and its trace price isn't. Before you commit 2027 budget, get the per-trace rate and the extended-trace fee in writing, or you're signing a contract whose largest line is unknown.

## Key facts

| Item | Detail | Checked |
| --- | --- | --- |
| Developer | $0, 1 seat, up to 5,000 base traces a month, then pay as you go | 9 Dec 2026 |
| Plus | $39 per seat a month, unlimited seats, up to 10,000 base traces a month, then pay as you go | 9 Dec 2026 |
| Enterprise | Custom; cloud, hybrid or self-hosted | 9 Dec 2026 |
| Rate per extra trace | Not published on the pricing page or billing docs | 9 Dec 2026 |
| Reported rate | $5.00 per 1,000 traces (third-party report) | Jul 2026 |
| Retention | Base traces 14 days; extended traces 180 days for an additional, unpriced fee | 9 Dec 2026 |
| Agent Server and Engine | $1.00 per LSU; one small serverless Agent Server free on Plus | 9 Dec 2026 |
| Startups | Up to $10,000 in credits for VC-backed startups | 9 Dec 2026 |

## Which rate isn't published?

Both paid tiers say "pay as you go" past the included traces, and neither the pricing page nor the billing docs give the rate. The only figure we found is $5.00 per 1,000 traces, from a third-party pricing tracker. We use it in our numbers and mark it, but it isn't a LangChain price, and your quote may differ.

The extended-trace fee is missing too. Base traces are kept 14 days; upgrading a trace to extended keeps it 180 days "for an additional fee". If you need traces for audits or incident reviews longer than two weeks, that fee matters as much as the trace rate.

## What does LangSmith cost against other tools?

In the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/), one agent workload (10 spans, 3 model calls and 1 score per run, 10 people) is priced across six tools. At production volume of 600,000 runs a month:

LangSmith comes to $3,340 a month, second highest of the six. Most of that is traces: 590,000 beyond the included 10,000, at the reported rate. At pilot volume (30,000 runs) it is $490, and at 6 million runs $30,340.

## How much do seats add?

LangSmith bills one trace per run, so the agent's internal steps don't multiply the bill the way per-span pricing does. Seats are the other variable. At 600,000 runs:

| Seats on Plus | Seat cost | Total at the reported trace rate |
| --- | --- | --- |
| 3 | $117 | $3,067 |
| 10 | $390 | $3,340 |
| 25 | $975 | $3,925 |

For a small team the seat line barely registers. For 25 people it is $975 a month, which is where [Langfuse](https://lowob.com/research/langfuse-pricing/) (unlimited users from $29) pulls ahead on price.

## What we'd do

Ask LangChain for three numbers before signing: the rate per 1,000 base traces, the extended-trace fee, and any volume discount. Then run your real volume through the benchmark's method. If you build on LangChain or LangGraph, LangSmith's tooling may justify the price; our [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/) comparison covers that trade, and [traces and spans](https://lowob.com/research/what-are-traces-and-spans-in-llm-apps/) explains the units.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=llm-observability-cost&source=langsmith-pricing-2027)

## Common questions

### How much does LangSmith cost?

Developer is free for one seat with 5,000 base traces a month. Plus is $39 per seat a month with 10,000 base traces. Enterprise is custom. Extra traces are pay as you go.

### What does LangSmith charge per trace?

LangChain doesn't publish the rate on its pricing page or billing docs. A third-party tracker reports $5.00 per 1,000 traces.

### How long does LangSmith keep traces?

Base traces are kept 14 days. Extended traces are kept 180 days for an additional fee that isn't listed.

### Can LangSmith be self-hosted?

Only on Enterprise, which offers self-hosted and hybrid options.

## Sources

* [LangChain: LangSmith pricing (checked 9 Dec 2026)](https://www.langchain.com/pricing)
* [LangChain: LangSmith billing docs (checked 9 Dec 2026)](https://docs.langchain.com/langsmith/billing)
* [UsagePricing: LangSmith reported trace rate](https://www.usagepricing.com/blueprint/activity/langsmith-2026-07-21-lcu-lsu-reprice)
* [**lowob** RESEARCH: LLM Observability Cost Benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)
* [Langfuse Pro pricing (benchmark source)](https://langfuse.com/pricing)
* [Braintrust Pro pricing (benchmark source)](https://www.braintrust.dev/pricing)
* [Datadog LLM Observability Pro pricing (benchmark source)](https://www.datadoghq.com/pricing/?product=llm-observability)
* [Pydantic Logfire Team pricing (benchmark source)](https://pydantic.dev/pricing)
* [Arize AX Pro pricing (benchmark source)](https://arize.com/docs/ax/get-started/pricing-and-usage)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
