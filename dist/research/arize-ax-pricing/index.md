# Arize AX Pricing: How Spans and GB Add Up, Phoenix vs AX, and Worked Monthly Costs

Source: https://lowob.com/research/arize-ax-pricing/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: Arize AX Pro is $50 a month with 50,000 spans and 10 GB, then $0.0008 a span and $3 a GB. At 600,000 agent runs that is about $4,816 a month. Phoenix is free.

**Arize AX Pro costs $50 a month for 50,000 trace spans and 10 GB of ingestion, then $0.0008 per extra span and $3 per extra GB; at 600,000 agent runs of 10 spans each, that comes to about $4,816 a month at list.** Phoenix, Arize's self-hosted tool, is free to download and run.

**IN SHORT:** Arize prices AX on spans, so what you pay follows how much your agent does per run and not how many people use it (users are unlimited). A pilot of 30,000 runs comes to about $250 a month, but it gets expensive at scale if your agent makes a lot of steps. Phoenix is the escape hatch, since it's built on OpenTelemetry, deploys with Docker or Kubernetes and is released under the Elastic License 2.0, with your own infrastructure as the cost.

**What this means for 2027:** Count spans per run before you choose an observability plan, because on AX the span count sets almost the whole bill, and it's the part you can bring down yourself.

## Key facts

| Fact | Value | Checked |
| --- | --- | --- |
| AX Free | $0; 25,000 spans and 1 GB a month; 15 days retention | Dec 9, 2026 |
| AX Pro | $50 a month; 50,000 spans and 10 GB; 30 days retention | Dec 9, 2026 |
| AX Pro overage | $0.0008 a span; $3 a GB; billed automatically | Dec 9, 2026 |
| AX Enterprise | Custom; SaaS or self-hosted; configurable retention | Dec 9, 2026 |
| Users | Unlimited on every AX plan | Dec 9, 2026 |
| Phoenix | Self-hosted; Elastic License 2.0; built on OpenTelemetry | Oct to Dec 2026 |
| Benchmark, 600,000 runs | $4,816 a month on AX Pro | Dec 9, 2026 |

## How does Arize AX bill?

There are two meters. Every trace span counts against the monthly span allowance, and the data you send counts against the GB allowance, and on Pro anything past either is billed automatically. Arize's pricing docs don't define how spans and GB are counted, so assume every span your instrumentation emits counts, including model calls, tool calls, retrieval steps and wrappers.

The GB meter rarely matters for text agents. At about 20 KB a run, 600,000 runs send 12 GB, two over the allowance, which adds $6. It's the span meter that does the damage, because 10 spans a run is 6 million spans, and 5.95 million of them cost $0.0008 each.

![Lollipop chart: Arize AX Pro list price a month at 600,000 agent runs. 20 spans per run $9,616; 10 spans per run $4,816; 3 spans per run $1,456; 1 spans per run $496. Source: Arize pricing docs; lowob calculation.](https://lowob.com/research/arize-ax-pricing/chart-arize-spans.svg)

## Phoenix or AX?

Phoenix is Arize's open tool for tracing, evaluation, experiments and prompt work. Arize calls it open source, but the license file in its repository is the Elastic License 2.0, so read it before you build a product on top. It runs with Docker or on Kubernetes via a Helm chart, and its tracing uses OpenTelemetry instrumentation. The software costs nothing, though you pay for servers, storage and the time to run them.

AX is the managed product. It's hosted, with unlimited users and support tiers, and Enterprise adds a self-hosted option and configurable retention. AX Free is enough to try it (25,000 spans, 15 days of history), while Pro adds email support and 30 days. Arize also mentions discounted pricing for early-stage startups, through an application.

## Worked costs at three volumes

| Workload | Spans a month | AX Pro list price |
| --- | --- | --- |
| Pilot: 30,000 runs | 300,000 | $250 |
| Production: 600,000 runs | 6 million | $4,816 |
| Scale: 6 million runs | 60 million | $48,340 |

Each run here makes 10 spans, three model calls and one score and sends 20 KB, the workload in the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/). At production volume AX Pro is the most expensive of the six tools there; Datadog, which bills only model-call spans, lists at $755. Cut the agent to three spans a run and AX Pro drops to $1,456. For the open-source options, see [open-source LLM observability tools](https://lowob.com/research/open-source-llm-observability-tools/).

## How does AX compare at production volume?

| Tool and plan | Billing unit | 600,000 runs a month |
| --- | --- | --- |
| Pydantic Logfire Team | Records: one per log, span or metric (10 per run); 5 seats included, $25 each after | $174 |
| Langfuse Pro | Units: every trace, span and score (12 per run) | $705 |
| Datadog LLM Observability Pro | LLM spans only (3 per run) | $755 |
| Braintrust Pro | GB processed plus scores | $1,095 |
| LangSmith Plus | Seats plus traces (10 seats, 1 trace per run) | $3,340 |
| Arize AX Pro | Spans plus GB (10 spans per run) | $4,816 |

Same workload, list prices, checked December 9, 2026 (Datadog November 28). LangSmith's figure uses the $5.00 per 1,000 trace rate behind the info icon on its pricing page. The rate matters as much as the unit here. Logfire also counts 10 records a run, but its Team plan includes 10 million records and charges $2 per million after that, while AX Pro's $0.0008 a span works out to $800 per million.

## What lowob would do

- **Pilot on AX Free or Pro.** At pilot volume Pro costs about $250 a month, close to Braintrust Pro at $249 and Langfuse Pro at $220, though Datadog is $160 and Langfuse Core $50 ([benchmark](https://lowob.com/research/llm-observability-cost-benchmark/)).
- **Move to Phoenix or Enterprise before scale.** At millions of runs, list-price AX Pro is hard to justify; self-host Phoenix or negotiate a span rate.
- **Drop spans you never read.** Wrapper and framework spans cost the same as model calls. Compare tools in [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/).

For AX plans, limits and alternatives in one place, see the [**lowob** SYNAPSE Arize AX review](https://lowob.com/synapse/tools/arize-ax/).

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=arize-pricing&source=arize-ax-pricing)

## Common questions

### How much does Arize AX cost?

AX Free is $0 with 25,000 spans and 1 GB a month. AX Pro is $50 a month with 50,000 spans and 10 GB, then $0.0008 per extra span and $3 per extra GB. Enterprise is custom.

### Is Arize Phoenix free?

Yes, it's free to download and self-host. Phoenix is released under the Elastic License 2.0 and runs on Docker or Kubernetes, and what you pay for is your own infrastructure.

### Why does Arize AX get expensive at scale?

It bills every span past 50,000 a month, so an agent with 10 spans a run, which creates 6 million spans at 600,000 runs, costs about $4,800 a month at list price on AX Pro.

### Does Arize AX charge per user?

No. Arize's pricing page lists unlimited users on AX Free, Pro and Enterprise. The bill follows spans and data volume.

## Sources

- [Arize Docs: AX pricing and usage (checked Dec 9, 2026)](https://arize.com/docs/ax/get-started/pricing-and-usage)
- [Arize: pricing (checked Dec 2026)](https://arize.com/pricing/)
- [Arize: Phoenix repository on GitHub](https://github.com/Arize-ai/phoenix)
- [Arize: Phoenix license, Elastic License 2.0](https://github.com/Arize-ai/phoenix/blob/main/LICENSE)
- [Datadog: LLM Observability pricing (via **lowob** benchmark, checked Nov 28, 2026)](https://www.datadoghq.com/pricing/?product=llm-observability)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected why Logfire costs less than Arize AX at volume: its rate is far lower, and both count about 10 units a run.
- Dec 9, 2026: Published.
