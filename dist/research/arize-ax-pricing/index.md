# Arize AX Pricing: How Spans and GB Add Up, Phoenix vs AX, and Worked Monthly Costs

Source: https://lowob.com/research/arize-ax-pricing/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Arize AX Pro is $50 a month with 50,000 spans and 10 GB, then $0.0008 a span and $3 a GB. At 600,000 agent runs that is about $4,816 a month. Phoenix is free.

**Arize AX Pro costs $50 a month for 50,000 trace spans and 10 GB of ingestion, then $0.0008 per extra span and $3 per extra GB; at 600,000 agent runs of 10 spans each, that comes to about $4,816 a month at list.** Phoenix, Arize's self-hosted tool, is free to download and run.

**IN SHORT:** Arize prices AX on spans, so the bill follows how much your agent does per run, not how many people use it (users are unlimited). That makes it cheap at pilot volume and expensive at scale for chatty agents. Phoenix is the escape hatch: built on OpenTelemetry, deployable with Docker or Kubernetes, and released under the Elastic License 2.0, with your own infrastructure as the cost.

**What this means for 2027:** Count spans per run before you choose an observability plan. On AX, trimming an agent's spans is the cheapest saving available.

## Key facts

| Fact | Value | Checked |
| --- | --- | --- |
| AX Free | $0; 25,000 spans and 1 GB a month; 15 days retention | 9 Dec 2026 |
| AX Pro | $50 a month; 50,000 spans and 10 GB; 30 days retention | 9 Dec 2026 |
| AX Pro overage | $0.0008 a span; $3 a GB; billed automatically | 9 Dec 2026 |
| AX Enterprise | Custom; SaaS or self-hosted; configurable retention | 9 Dec 2026 |
| Users | Unlimited on every AX plan | 9 Dec 2026 |
| Phoenix | Self-hosted; Elastic License 2.0; built on OpenTelemetry | Oct to Dec 2026 |
| Benchmark, 600,000 runs | $4,816 a month on AX Pro | 9 Dec 2026 |

## How does Arize AX bill?

Two meters. Every trace span counts against the monthly span allowance, and the data you send counts against the GB allowance. On Pro, usage past either is billed automatically. Arize's pricing docs don't define how spans and GB are counted, so assume every span your instrumentation emits counts: model calls, tool calls, retrieval steps and wrappers alike.

The GB meter rarely matters for text agents. At about 20 KB a run, 600,000 runs send 12 GB, two over the allowance, which adds $6. The span meter does the damage: 10 spans a run is 6 million spans, and 5.95 million of them cost $0.0008 each.

## Phoenix or AX?

Phoenix is Arize's open tool for tracing, evaluation, experiments and prompt work. Arize calls it open source; the license file in its repository is the Elastic License 2.0, so read it before building a product on top. It runs with Docker or on Kubernetes via a Helm chart, and its tracing uses OpenTelemetry instrumentation. The software costs nothing; you pay for servers, storage and the time to run them.

AX is the managed product: hosted, with unlimited users, support tiers and, on Enterprise, a self-hosted option and configurable retention. AX Free is enough to try it (25,000 spans, 15 days of history). Pro adds email support and 30 days. Arize also mentions discounted pricing for early-stage startups, through an application.

## Worked costs at three volumes

| Workload | Spans a month | AX Pro list price |
| --- | --- | --- |
| Pilot: 30,000 runs | 300,000 | $250 |
| Production: 600,000 runs | 6 million | $4,816 |
| Scale: 6 million runs | 60 million | $48,340 |

Each run here makes 10 spans, three model calls and one score and sends 20 KB, the workload in our [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/). At production volume AX Pro is the most expensive of the six tools there; Datadog, which bills only model-call spans, lists at $755. Cut the agent to three spans a run and AX Pro drops to $1,456. For the open-source options, see [open-source LLM observability tools](https://lowob.com/research/open-source-llm-observability-tools/).

## How does AX compare at production volume?

| Tool and plan | Billing unit | 600,000 runs a month |
| --- | --- | --- |
| Pydantic Logfire Team | Records: one per log, span or metric (10 per run); 5 seats included, $25 each after | $174 |
| Langfuse Pro | Units: every trace, span and score (12 per run) | $705 |
| Datadog LLM Observability Pro | LLM spans only (3 per run) | $755 |
| Braintrust Pro | GB processed plus scores | $1,095 |
| LangSmith Plus (reported rate) | Seats plus traces (10 seats, 1 trace per run) | $3,340 |
| Arize AX Pro | Spans plus GB (10 spans per run) | $4,816 |

Same workload, list prices, checked 9 December 2026 (Datadog 28 November). LangSmith's figure uses a third-party trace rate because LangChain doesn't publish one. Tools that bill a coarser unit, such as model-call spans or records, stay flat for longer.

## What we'd do

* **Pilot on AX Free or Pro.** At pilot volume Pro costs about $250 a month, close to every other tool.
* **Move to Phoenix or Enterprise before scale.** At millions of runs, list-price AX Pro is hard to justify; self-host Phoenix or negotiate a span rate.
* **Drop spans you never read.** Wrapper and framework spans cost the same as model calls. Compare tools in [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/).

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=arize-pricing&source=arize-ax-pricing)

## Common questions

### How much does Arize AX cost?

AX Free is $0 with 25,000 spans and 1 GB a month. AX Pro is $50 a month with 50,000 spans and 10 GB, then $0.0008 per extra span and $3 per extra GB. Enterprise is custom.

### Is Arize Phoenix free?

Yes, to download and self-host. Phoenix is released under the Elastic License 2.0 and runs on Docker or Kubernetes. You pay for your own infrastructure.

### Why does Arize AX get expensive at scale?

It bills every span past 50,000 a month. An agent with 10 spans a run creates 6 million spans at 600,000 runs, about $4,800 a month at list price on AX Pro.

### Does Arize AX charge per user?

No. Arize's pricing page lists unlimited users on AX Free, Pro and Enterprise. The bill follows spans and data volume.

## Sources

* [Arize Docs: AX pricing and usage (checked 9 Dec 2026)](https://arize.com/docs/ax/get-started/pricing-and-usage)
* [Arize: pricing (checked Dec 2026)](https://arize.com/pricing/)
* [Arize: Phoenix repository on GitHub](https://github.com/Arize-ai/phoenix)
* [Arize: Phoenix license, Elastic License 2.0](https://github.com/Arize-ai/phoenix/blob/main/LICENSE)
* [Datadog: LLM Observability pricing (via lowob benchmark, checked 28 Nov 2026)](https://www.datadoghq.com/pricing/?product=llm-observability)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
