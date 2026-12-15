# Langfuse vs Braintrust vs Arize AX: which should you use in 2027?

Source: https://lowob.com/synapse/compare/langfuse-vs-braintrust-vs-arize-ax/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: Langfuse, Braintrust and Arize AX compared on cost at 1 million traces a month, self-hosting, OpenTelemetry, evals and who owns each one now, from **lowob** SYNAPSE reviews.

## The short answer

Langfuse is best for most teams: it is the cheapest of the three at production volume, has unlimited users from $29 a month, and its MIT-licensed core is free to self-host. Braintrust is best for teams whose daily work is scoring model and prompt changes against test sets, as long as they sample what they score. Arize AX is best for low-volume tracing with unlimited users at $50 a month, or as the hosted step up from open-source Phoenix; past about 100,000 spans a month its span charges climb faster than either rival's, and at production volume it becomes an Enterprise quote.

All three are in the **lowob** guide to [the best LLM observability and eval tools for 2027](https://lowob.com/synapse/stack/observability-and-evals/). Langfuse is the **lowob** top pick and best value for observability and evals; Braintrust is the **lowob** pick for eval-heavy teams; Arize AX is reviewed but is not a 2027 pick.

**IN SHORT:** The plan fee is the small part of the bill. Each tool counts a different unit (Langfuse counts every trace, observation and score; Braintrust counts gigabytes, scores and credits; Arize counts spans and gigabytes), so the same workload gets three very different invoices. Two of the three also changed or are changing hands: Langfuse belongs to ClickHouse, and Arize to Dynatrace.

## Langfuse vs Braintrust vs Arize AX: side by side

| | Langfuse | Braintrust | Arize AX |
|---|---|---|---|
| Category | Tracing, prompts and evals | Evals, experiments and logging | Agent and LLM observability |
| **lowob** verdict | Top pick and best value for observability and evals | Pick for eval-heavy teams | Not a 2027 pick: about $8,040 a month at 1 million traces on Pro's overage rate, against $803 on Langfuse Core |
| Best for | Teams that want tracing and evals they can self-host, with many people in the tool. | Teams that judge model and prompt changes against scored test sets every day. | Low-volume teams that want unlimited users on a cheap paid tier, or a hosted path from open-source Phoenix. |
| Pricing | Hobby free: 50k units, 2 users, 30 days. Core $29 a month, Pro $199, Enterprise $2,499; each includes 100k units, then $8 per 100k, falling to $6 with volume. Checked Dec 14, 2026. | Starter $0: 1 GB, 10k scores, 10 credits. Pro $249 a month: 5 GB, 50k scores, 100 credits, then $3 per GB, $1.50 per 1,000 scores, $1 per credit. Enterprise custom. Checked Dec 14, 2026. | AX Free $0: 25k spans, 1 GB, 15 days. AX Pro $50 a month: 50k spans, 10 GB, 30 days. Enterprise custom. Docs list Pro overage at $0.0008 per span and $3 per GB. Checked Dec 14, 2026. |
| Watch out for | Every observation and score is a billable unit, so deep agents and scoring every trace push the bill up. SSO needs the $300 Teams add-on on Pro. | Scores are a priced unit: scoring every production trace costs far more than the plan. Credits for Loop and built-in-model features are billed too. | Overage is in the docs, not on the pricing page. At production volume, span charges dwarf the $50 plan. |
| Notes | Changed hands (ClickHouse, 2026), free tier, open source (MIT core) | Free tier, independent | Changed hands (Dynatrace, closed Oct 2026), free tier; Phoenix is free to self-host |
| Website | langfuse.com | braintrust.dev | arize.com |
| Last reviewed | Dec 14, 2026 | Dec 14, 2026 | Dec 14, 2026 |

## What decides it: hosting, standards, evals and ownership

| | Langfuse | Braintrust | Arize AX |
|---|---|---|---|
| Billing unit | Units: each trace, observation, score and facet result | Processed GB, scores and credits | Spans and GB ingested |
| Users | Hobby 2; unlimited on Core and above | Unlimited on every plan | Unlimited on every plan |
| Default retention | 30 days (Hobby), 90 days (Core), 3 years (Pro and Enterprise) | 14 days (Starter), 30 days (Pro, extendable at $0.50 per GB a month) | 15 days (Free), 30 days (Pro), configurable on Enterprise |
| Self-hosting | Free: MIT core, "all core Langfuse features for free without any limitations." Enterprise self-host is custom-priced. | Enterprise only, as a hybrid: your data plane runs in your cloud, Braintrust hosts the UI and control plane. | AX self-hosting on Enterprise only. Phoenix is free to self-host under the Elastic License 2.0. |
| OpenTelemetry | OTLP over HTTP (JSON or protobuf) at /api/public/otel; gRPC not supported yet; maps gen_ai.* attributes | OTLP over HTTP at api.braintrust.dev/otel/v1/traces; converts LLM calls into LLM spans | Native ingestion of OpenTelemetry GenAI spans since August 11, 2026, mapped to Arize's OpenInference |
| Evals | Datasets, LLM-as-a-judge, annotation queues; whole-trace evaluations in beta since December 4, 2026 | Datasets, experiments, scorers, playgrounds and human review; built around side-by-side comparison | Online LLM-as-a-judge and code evaluators on production spans and traces; offline evals via phoenix.evals |
| Owner | ClickHouse (announced January 16, 2026) | Independent; $80M Series B at an $800M valuation, February 2026 (reported) | Dynatrace (completed October 1, 2026) |

Sources: Langfuse, Braintrust and Arize pricing pages and docs, ClickHouse and Dynatrace announcements, checked December 14, 2026. Braintrust funding as reported by SiliconANGLE and Axios.

## Choose Langfuse, Braintrust or Arize AX

Choose Langfuse if:
- Traces have to stay inside your own network, and someone on the team can run the database and upgrades.
- More than a handful of people need access, and you want one flat plan fee instead of seats.
- You need more than 30 days of history: Core keeps 90 days for $29, Pro keeps 3 years for $199.
- You want the lowest list price at 1 million traces a month.

Choose Braintrust if:
- Your team's main job is running experiments on datasets and comparing prompts and models side by side.
- You can sample production scoring rather than scoring every trace.
- You want unlimited users with no per-seat fee and can live with 30 days of default retention.

Choose Arize AX if:
- You trace fewer than about 100,000 spans a month and want unlimited users for $50.
- You want to start on open-source Phoenix on your own servers and move to hosting later.
- You already run Dynatrace and want AI traces to land in that platform as Arize is folded in.

## What each one is

Langfuse. Langfuse is an open-source platform for tracing AI applications, managing prompts and running evaluations. It accepts OpenTelemetry traces and maps the GenAI conventions onto its own data model, with its own attributes winning when both are set. ClickHouse acquired the company, announced January 16, 2026; ClickHouse says the core remains under its existing MIT license, and Langfuse says "there are no planned changes to licensing." Langfuse Cloud keeps running as a standalone service. One detail to note on the self-hosted side: Langfuse's self-hosted Enterprise pricing is "additive to your ClickHouse commercial plan," so large self-hosted deployments now sit inside a ClickHouse commercial relationship. On December 4, 2026 Langfuse launched trace evaluations in beta, which score a whole trace (for example, did the agent solve the task) with LLM-as-a-judge, decision-model or code evaluators.

Braintrust. Braintrust is an evaluation and observability platform built around datasets of scored tasks, experiments and side-by-side comparisons. Every plan has unlimited users. Pro adds unlimited human review scores, custom charts, environments and role-based access. Credits pay for Loop and features that run on Braintrust's built-in models, at $1 per credit after the allowance. Self-hosting is an Enterprise option and is hybrid: logs, traces, datasets and prompts sit in a data plane in your AWS, GCP or Azure account, while Braintrust hosts the web interface and control plane. Braintrust raised an $80 million Series B at an $800 million valuation in February 2026, led by Iconiq (reported by SiliconANGLE and Axios). Qualifying startups can get Pro free for 6 to 12 months.

Arize AX. Arize AX traces and evaluates LLM applications and agents. Plans are sized by spans (the individual steps inside a trace), ingested gigabytes and retention, with unlimited users throughout. AX Pro is SaaS only; AX Enterprise can run as SaaS or self-hosted. Arize also makes Phoenix, a local-first tool released under the Elastic License 2.0, which Arize says is free to self-host with no feature gates. Unlike Langfuse's MIT license, the Elastic License 2.0 is not an OSI-approved open-source license, which matters if your legal team screens licenses. Dynatrace completed its acquisition of Arize on October 1, 2026; it says Arize will keep supporting both Phoenix and AX, and that Arize's capabilities will later be folded into Dynatrace. Arize's pricing page does not mention Dynatrace.

## Cost at 1 million traces a month, compared

List prices only, checked December 14, 2026. The workload is illustrative, so swap in your own run shape.

Assumptions: 1,000,000 traces a month. Each trace has 10 spans (observations) and about 20 KB of payload, so 20 GB a month. Two scoring policies: score a 10% sample (100,000 scores), or score every trace (1,000,000 scores). No extra Braintrust credit use.

How each vendor counts that workload:
- Langfuse: 1 trace + 10 observations + scores. Sampled: 1M + 10M + 0.1M = 11.1M units. Every trace scored: 12M units.
- Braintrust: 20 GB of processed data plus the scores.
- Arize AX: 10M spans and 20 GB.

Langfuse Core ($29, 100k units included). Langfuse's FAQ prices extra units in bands: $8 per 100k up to 1M, $7 from 1M to 10M, $6.50 from 10M to 50M, $6 above 50M.
- Sampled (11.1M units): 0.9M x $8 per 100k = $72; 9M x $7 per 100k = $630; 1.1M x $6.50 per 100k = $71.50. Usage $773.50 + $29 = about $803 a month. At the flat $8 shown on the plan card: 110 x $8 + $29 = $909.
- Every trace scored (12M units): $72 + $630 + (2M x $6.50 per 100k = $130) = $832 + $29 = about $861 a month ($981 at the flat $8).
- Langfuse Pro (3 years of history) is the same usage on a $199 fee: about $973 sampled, $1,031 fully scored.

Braintrust Pro ($249; 5 GB, 50k scores and 100 credits included).
- Data: (20 GB - 5 GB) x $3 = $45.
- Sampled: (100,000 - 50,000) scores x $1.50 per 1,000 = $75. Total $249 + $45 + $75 = about $369 a month.
- Every trace scored: (1,000,000 - 50,000) x $1.50 per 1,000 = $1,425. Total $249 + $45 + $1,425 = about $1,719 a month.
- Keeping 90 days instead of 30 would add roughly 40 GB held past 30 days x $0.50 = about $20 a month (estimate; confirm how Braintrust meters stored GB).

Arize AX Pro ($50; 50k spans and 10 GB included), at the overage rate in Arize's docs.
- Spans: (10,000,000 - 50,000) x $0.0008 = $7,960.
- Data: (20 GB - 10 GB) x $3 = $30.
- Total $50 + $7,960 + $30 = about $8,040 a month, with 30 days of retention. The pricing page publishes no overage, so treat this as a ceiling and ask for an AX Enterprise quote at this volume. Self-hosted Phoenix has no license fee; you pay for the servers and the people who run them.

| At 1M traces a month | Langfuse Core | Langfuse Pro | Braintrust Pro | Arize AX Pro |
|---|---|---|---|---|
| 10% of traces scored | about $803 | about $973 | about $369 | about $8,040 (docs rate) |
| Every trace scored | about $861 | about $1,031 | about $1,719 | about $8,040 (docs rate) |
| Retention included | 90 days | 3 years | 30 days | 30 days |

Table: **lowob** SYNAPSE. Source: Langfuse, Braintrust and Arize pricing pages and Arize docs, December 14, 2026. Illustrative list prices before tax and before any negotiated discount.

What the table shows. Braintrust is cheapest only while you sample scores and keep payloads small: at 100 KB per trace its data line alone would be (100 GB - 5 GB) x $3 = $285. Langfuse barely moves when you score more, because a score is one unit among eleven or twelve per trace, and it is the only one of the three with 90 days or more of history in the price. Arize AX Pro's span rate ($80 per 100,000 spans) is about ten times Langfuse's top band, so Pro is a low-volume plan.

Costs no plan page shows. Every LLM-as-a-judge score is also a model call on your own provider bill. **lowob** RESEARCH's worked example puts a judge call at about $0.003, which is about $300 a month at 100,000 scores and about $3,000 at 1 million, on top of any figure above. Sample.

What a team of 20 pays in plan fees. All three charge nothing per user. Langfuse Core is $29 a month for 20 people; if you need SSO and fine-grained access control, that means Pro plus the $300 Teams add-on, or $499 a month. Braintrust Pro is $249 and Arize AX Pro is $50. For contrast, LangSmith Plus would be 20 x $39 = $780 a month before traces, and its per-trace overage rate is not published.

Before you sign or renew, run the tool through the [renewal checker](https://lowob.com/synapse/renewal-checker/) and ask for a renewal cap and the overage rate in writing. To price it on your own workload, use the [LLM observability cost calculator](https://lowob.com/research/llm-observability-cost-calculator/).

## Read the full reviews

- [Langfuse review 2027](https://lowob.com/synapse/tools/langfuse/)
- [Braintrust review 2027](https://lowob.com/synapse/tools/braintrust/)
- [Arize AX review 2027](https://lowob.com/synapse/tools/arize-ax/)
- [LangSmith review 2027](https://lowob.com/synapse/tools/langsmith/), for teams building on LangChain or LangGraph
- [The best LLM observability and eval tools for 2027](https://lowob.com/synapse/stack/observability-and-evals/)
- [Helicone review 2027](https://lowob.com/synapse/tools/helicone/): in maintenance mode, so not for new builds

## Where **lowob** RESEARCH covers this

- [LLM Observability Tools for 2027: 10 Platforms Compared on Tracing, Evals, OpenTelemetry and Price](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/)
- [LLM Observability Pricing Compared for 2027: LangSmith, Langfuse, Datadog, Arize and Braintrust](https://lowob.com/research/llm-observability-pricing-compared/)
- [Langfuse vs LangSmith for 2027: Pricing by Team Size, Self-Hosting, Evals and a Verdict](https://lowob.com/research/langfuse-vs-langsmith/)
- [Arize AX Pricing: How Spans and GB Add Up, Phoenix vs AX, and Worked Monthly Costs](https://lowob.com/research/arize-ax-pricing/)
- [LLM Evaluation Platforms Compared for 2027: Braintrust, LangSmith, Langfuse, Arize and Opik](https://lowob.com/research/llm-evaluation-platforms-compared/)
- [Open-Source LLM Observability Tools Going Into 2027](https://lowob.com/research/open-source-llm-observability-tools/)
- [OpenTelemetry GenAI Semantic Conventions Explained](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/)
- [LLM-as-a-Judge Explained: When Model Graders Work and When They Fail](https://lowob.com/research/llm-as-a-judge-explained/)

## Common questions

**Which is cheapest at 1 million traces a month?** Langfuse. With 10 spans per trace and 10% of traces scored, Langfuse Core lists at about $803 a month using its graduated rates. Braintrust Pro is about $369 if you score only 10%, but about $1,719 if you score every trace. Arize AX Pro lists at about $8,040 at the overage rate in Arize's docs, so at that volume ask for an Enterprise quote.

**Which of the three can you self-host for free?** Langfuse, whose core is MIT-licensed and free to self-host without feature limits. Arize Phoenix is free to self-host under the Elastic License 2.0. Braintrust and Arize AX self-hosting are Enterprise-only and priced on quote.

**Do Langfuse, Braintrust and Arize AX support OpenTelemetry?** Yes. Langfuse takes OTLP over HTTP at /api/public/otel (no gRPC yet). Braintrust takes OTLP over HTTP at api.braintrust.dev/otel/v1/traces. Arize AX natively ingests OpenTelemetry GenAI spans as of August 11, 2026, alongside its own OpenInference conventions.

**Who owns Langfuse and Arize now?** ClickHouse acquired Langfuse, announced January 16, 2026, and says the core stays MIT-licensed. Dynatrace completed its acquisition of Arize on October 1, 2026, and says Arize will keep supporting Phoenix and AX. Braintrust is independent and raised an $80 million Series B in February 2026 (reported).

**Which is best for evals?** Braintrust, if experiments on scored datasets are the main job. Langfuse covers datasets, LLM-as-a-judge and, since December 4, 2026, whole-trace evaluations in beta, at a lower price per score. Arize AX runs online LLM-as-a-judge and code evaluators on production spans.

**What does a team of 20 pay?** Plan fees only: Langfuse Core $29 a month, Braintrust Pro $249 and Arize AX Pro $50, all with unlimited users. Usage decides the real bill. Langfuse SSO needs Pro plus the $300 Teams add-on, or $499 a month.

## Sources

- [Langfuse pricing](https://langfuse.com/pricing), checked December 14, 2026
- [Langfuse self-hosted pricing](https://langfuse.com/pricing-self-host)
- [Langfuse OpenTelemetry integration](https://langfuse.com/integrations/native/opentelemetry)
- [Langfuse changelog: trace evaluations (beta)](https://langfuse.com/changelog/2026-12-04-trace-evaluations-beta)
- [Langfuse: joining ClickHouse](https://langfuse.com/blog/joining-clickhouse)
- [ClickHouse welcomes Langfuse](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability)
- [Braintrust pricing](https://www.braintrust.dev/pricing), checked December 14, 2026
- [Braintrust docs: send OpenTelemetry traces](https://docs.braintrust.dev/integrations/sdk-integrations/opentelemetry/send-traces-and-logs)
- [Braintrust docs: self-hosting](https://www.braintrust.dev/docs/guides/self-hosting)
- [SiliconANGLE: Braintrust raises $80M Series B](https://siliconangle.com/2026/02/17/braintrust-breaks-80m-series-b-funding-round-become-observability-layer-ai/) (reported)
- [Axios Pro: Braintrust at $800 million valuation](https://www.axios.com/pro/enterprise-software-deals/2026/02/17/ai-observability-braintrust-80-million-800-million) (reported)
- [Arize pricing](https://arize.com/pricing/), checked December 14, 2026
- [Arize docs: pricing and usage](https://arize.com/docs/ax/get-started/pricing-and-usage)
- [Arize docs: online vs offline evaluators](https://arize.com/docs/ax/concepts/evaluators/online-vs-offline)
- [Arize: AX supports OpenTelemetry GenAI semantic conventions](https://arize.com/blog/arize-ax-opentelemetry-genai-semantic-conventions/)
- [Arize Phoenix docs: license](https://arize.com/docs/phoenix/self-hosting/license)
- [Dynatrace completes acquisition of Arize](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize)
- [LangChain pricing (LangSmith)](https://www.langchain.com/pricing), checked December 14, 2026

Reviews are editorial. Prices are checked on the vendor's own page and dated. List prices before tax, checked December 14, 2026. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-compare-langfuse-vs-braintrust-vs-arize-ax) Starting from $1,000, set by scope on a free one-hour consultation.
