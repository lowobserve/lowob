# Langfuse vs Braintrust vs Arize AX: which should you use in 2027?

Source: https://lowob.com/synapse/compare/langfuse-vs-braintrust-vs-arize-ax/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Langfuse vs Braintrust vs Arize AX for 2027: cost at 1M traces a month, self-hosting, OpenTelemetry, evals and who owns each tool now. Checked Dec 14, 2026.

At 1 million traces a month with a 10% sample scored, list prices come to about $369 on Braintrust, $803 on Langfuse and $8,040 on Arize AX. This compares the three on cost, self-hosting, OpenTelemetry, evals and who owns each one now, drawing on **lowob** SYNAPSE reviews.

## The short answer

It depends on how much you score. At 1 million traces a month, if you score a 10% sample, Braintrust is the cheapest of the three (about $369, against $803 on Langfuse). If you score every trace, Langfuse is the cheapest (about $861, against $1,719), and the lines cross at roughly 40% scored.

For most teams Langfuse is the best fit, with unlimited users from $29 a month, 90 days of history, and a core that's free to host yourself. Choose Braintrust when your daily work is testing prompt and model changes against scored examples. Arize AX makes sense as the hosted step up from Phoenix, its free self-hosted tool, or for light tracing with unlimited users up to the 50,000 spans a month (a span is one step inside a trace) that its $50 plan includes. Past that, every extra 100,000 spans costs $80, against $8 at most for 100,000 units on Langfuse.

All three are in the **lowob** guide to [the best LLM observability and eval tools for 2027](https://lowob.com/synapse/stack/observability-and-evals/). Langfuse is the **lowob** top pick and best value for observability and evals; Braintrust is the **lowob** pick for eval-heavy teams; Arize AX is reviewed but is not a 2027 pick.

**IN SHORT:** The plan fee tells you very little about the bill. Langfuse counts every trace, step and score, Braintrust counts gigabytes, scores and credits, and Arize counts spans and gigabytes, so the same work gets you three very different invoices. Two of the three also have new owners, since ClickHouse bought Langfuse and Dynatrace bought Arize.

## Langfuse vs Braintrust vs Arize AX: side by side

|  | Langfuse | Braintrust | Arize AX |
| --- | --- | --- | --- |
| Category | Tracing, prompts and evals | Evals, experiments and logging | Agent and LLM observability |
| **lowob** verdict | Top pick and best value for observability and evals | Pick for eval-heavy teams; cheapest at 1 million traces if you score a sample | Not a 2027 pick: about $8,040 a month at 1 million traces on Pro's overage rate, against $803 on Langfuse Core |
| Best for | Teams that want tracing and evals they can self-host, with many people in the tool. | Teams that judge model and prompt changes against scored test sets every day. | Low-volume teams that want unlimited users on a cheap paid tier, or a hosted path from source-available Phoenix. |
| Pricing | Hobby free: 50k units, 2 users, 30 days. Core $29 a month, Pro $199, Enterprise $2,499; each includes 100k units, then $8 per 100k, falling to $6 with volume. Checked Dec 14, 2026. | Starter $0: 1 GB, 10k scores, 10 credits. Pro $249 a month: 5 GB, 50k scores, 100 credits, then $3 per GB, $1.50 per 1,000 scores, $1 per credit. Enterprise custom. Checked Dec 14, 2026. | AX Free $0: 25k spans, 1 GB, 15 days. AX Pro $50 a month: 50k spans, 10 GB, 30 days. Enterprise custom. Docs list Pro overage at $0.0008 per span and $3 per GB. Checked Dec 14, 2026. |
| Watch out for | Every observation and score is a billable unit, so deep agents and scoring every trace push the bill up. SSO needs the $300 Teams add-on on Pro. | Scores are a priced unit: scoring every production trace costs far more than the plan. Credits for Loop and built-in-model features are billed too. | Overage is in the docs, not on the pricing page. At production volume, span charges dwarf the $50 plan. |
| Notes | Changed hands (ClickHouse, 2026), free tier, open source (MIT core) | Free tier, independent | Changed hands (Dynatrace, closed Oct 2026), free tier; Phoenix is free to self-host |
| Website | langfuse.com | braintrust.dev | arize.com |
| Last reviewed | Dec 14, 2026 | Dec 14, 2026 | Dec 14, 2026 |

## What decides it: hosting, standards, evals and ownership

|  | Langfuse | Braintrust | Arize AX |
| --- | --- | --- | --- |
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

- Your traces have to stay inside your own network, and someone on the team can run the database and upgrades.
- More than a handful of people need access, and you'd rather pay one flat plan fee than pay for seats.
- You need more than 30 days of history: Core keeps 90 days for $29, Pro keeps 3 years for $199.
- You score most or all of your traces and want the lowest list price at 1 million traces a month.

Choose Braintrust if:

- Your team's main job is running experiments on datasets and comparing prompts and models side by side.
- You can score a sample of production traffic. At 1 million traces a month, it's the cheapest of the three until you're scoring about 40%.
- You want unlimited users with no per-seat fee and can live with 30 days of default retention.

Choose Arize AX if:

- You trace up to about 50,000 spans a month, which is what the $50 plan includes, and you prefer Arize's tools. On price alone Langfuse Core is lower at that size, at $29 with 100,000 units and unlimited users.
- You want to start with Phoenix, which is free to run on your own servers, and move to hosting later.
- You already run Dynatrace and want your AI traces to end up in that platform as Arize is folded in.

## What each one is

Langfuse. Langfuse is an open-source platform for tracing AI applications, managing prompts and running evaluations. It accepts OpenTelemetry traces and maps the GenAI conventions onto its own data model, and when both are set, its own attributes win. ClickHouse acquired the company, announced January 16, 2026. ClickHouse says the core remains under its existing MIT license, Langfuse says "there are no planned changes to licensing," and Langfuse Cloud keeps running as a standalone service. If you're self-hosting, note that Langfuse's self-hosted Enterprise pricing is "additive to your ClickHouse commercial plan," so large self-hosted deployments now sit inside a ClickHouse commercial relationship. On December 4, 2026 Langfuse launched trace evaluations in beta, which score a whole trace (for example, did the agent solve the task) with LLM-as-a-judge, decision-model or code evaluators.

Braintrust. Braintrust is an evaluation and observability platform built around datasets of scored tasks, experiments and side-by-side comparisons. Every plan has unlimited users, and Pro adds unlimited human review scores, custom charts, environments and role-based access. Credits pay for Loop and features that run on Braintrust's built-in models, at $1 per credit after the allowance. Self-hosting is an Enterprise option and it's hybrid, which means your logs, traces, datasets and prompts sit in a data plane in your AWS, GCP or Azure account while Braintrust hosts the web interface and control plane. Braintrust raised an $80 million Series B at an $800 million valuation in February 2026, led by Iconiq (reported by SiliconANGLE and Axios). Qualifying startups can get Pro free for 6 to 12 months.

Arize AX. Arize AX traces and evaluates LLM applications and agents. Plans are sized by spans (the individual steps inside a trace), ingested gigabytes and retention, and all of them have unlimited users. AX Pro is SaaS only, while AX Enterprise can run as SaaS or self-hosted. Arize also makes Phoenix, a local-first tool released under the Elastic License 2.0, which Arize says is free to self-host with no feature gates. One thing to flag for a legal team that screens licenses is that the Elastic License 2.0, unlike Langfuse's MIT license, isn't an OSI-approved open-source license. Dynatrace completed its acquisition of Arize on October 1, 2026. It says Arize will keep supporting both Phoenix and AX, and that Arize's capabilities will later be folded into Dynatrace. Arize's pricing page doesn't mention Dynatrace.

## Cost at 1 million traces a month, compared

These are list prices only, checked December 14, 2026. The workload is just an illustration, so swap in your own run shape.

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
- Total $50 + $7,960 + $30 = about $8,040 a month, with 30 days of retention. Arize publishes these overage rates, and at this volume it's worth asking for an AX Enterprise quote. Self-hosted Phoenix has no license fee; you pay for the servers and the people who run them.

| At 1M traces a month | Langfuse Core | Langfuse Pro | Braintrust Pro | Arize AX Pro |
| --- | --- | --- | --- | --- |
| 10% of traces scored | about $803 | about $973 | about $369 | about $8,040 (docs rate) |
| Every trace scored | about $861 | about $1,031 | about $1,719 | about $8,040 (docs rate) |
| Retention included | 90 days | 3 years | 30 days | 30 days |

Table: **lowob** SYNAPSE. Source: Langfuse, Braintrust and Arize pricing pages and Arize docs, December 14, 2026. Illustrative list prices before tax and before any negotiated discount.

What the table shows. While you're sampling, Braintrust wins. Each extra 100,000 scores adds $150 there and about $6.50 on Langfuse, so the two meet at about 400,000 scores a month, or 40% of traces (about $820 each). Big payloads narrow Braintrust's lead, and at 100 KB a trace its data line alone would be (100 GB - 5 GB) x $3 = $285. Langfuse is also the only one with 90 days or more of history in the price. Arize AX Pro's span rate ($80 per 100,000) is ten times Langfuse's highest rate of $8, which makes Pro a low-volume plan.

Costs no plan page shows. If a language model does your scoring, every score is also a call on your own model bill. **lowob**'s worked example puts one at about [$0.006 on Claude Sonnet 5.5](https://lowob.com/research/llm-as-a-judge-cost-and-validation/), which is about $600 a month at 100,000 scores and $6,000 at 1 million, on top of any figure above. So score a sample.

What a team of 20 pays in plan fees. None of the three charges per user. Langfuse Core is $29 a month for 20 people, but if you need single sign-on and fine-grained access control, that means Pro plus the $300 Teams add-on, or $499 a month. Braintrust Pro is $249 and Arize AX Pro is $50. For contrast, LangSmith Plus would be 20 x $39 = $780 a month before traces, then $5 per 1,000 traces past the first 10,000.

Before you sign or renew, run the tool through the [renewal checker](https://lowob.com/synapse/renewal-checker/) and ask for a renewal cap and the overage rate in writing. To price it on your own workload, use the [LLM observability cost calculator](https://lowob.com/research/llm-observability-cost-calculator/).

## Read the full reviews

- [Langfuse review 2027](https://lowob.com/synapse/tools/langfuse/)
- [Braintrust review 2027](https://lowob.com/synapse/tools/braintrust/)
- [Arize AX review 2027](https://lowob.com/synapse/tools/arize-ax/)
- [LangSmith review 2027](https://lowob.com/synapse/tools/langsmith/), for teams building on LangChain or LangGraph
- [The best LLM observability and eval tools for 2027](https://lowob.com/synapse/stack/observability-and-evals/)
- [Helicone review 2027](https://lowob.com/synapse/tools/helicone/): in maintenance mode, so not for new builds

## Where lowob RESEARCH covers this

- [LLM Observability Tools for 2027: 10 Platforms Compared on Tracing, Evals, OpenTelemetry and Price](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/)
- [LLM Observability Pricing Compared for 2027: LangSmith, Langfuse, Datadog, Arize and Braintrust](https://lowob.com/research/llm-observability-pricing-compared/)
- [Langfuse vs LangSmith for 2027: Pricing by Team Size, Self-Hosting, Evals and a Verdict](https://lowob.com/research/langfuse-vs-langsmith/)
- [Arize AX Pricing: How Spans and GB Add Up, Phoenix vs AX, and Worked Monthly Costs](https://lowob.com/research/arize-ax-pricing/)
- [LLM Evaluation Platforms Compared for 2027: Braintrust, LangSmith, Langfuse, Arize and Opik](https://lowob.com/research/llm-evaluation-platforms-compared/)
- [Open-Source LLM Observability Tools Going Into 2027](https://lowob.com/research/open-source-llm-observability-tools/)
- [OpenTelemetry GenAI Semantic Conventions Explained](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/)
- [LLM-as-a-Judge Explained: When Model Graders Work and When They Fail](https://lowob.com/research/llm-as-a-judge-explained/)

## Common questions

### Which is cheapest at 1 million traces a month?

It depends on scoring. With 10 spans per trace and 10% scored, Braintrust Pro is cheapest at about $369 a month, against about $803 for Langfuse Core. If you score every trace, Langfuse wins at about $861 against about $1,719, and the two cross at about 40% scored. Arize AX Pro lists at about $8,040, so at that volume ask for an Enterprise quote.

### Which of the three can you self-host for free?

You can self-host Langfuse for free, since its core is MIT-licensed and Langfuse says you get all the core features without limitations. Its self-hosted Enterprise version is custom-priced. Arize Phoenix is also free to self-host, under the Elastic License 2.0. Self-hosting Braintrust or Arize AX is Enterprise-only and priced on quote.

### Do Langfuse, Braintrust and Arize AX support OpenTelemetry?

Yes. Langfuse takes OTLP over HTTP at /api/public/otel (no gRPC yet). Braintrust takes OTLP over HTTP at api.braintrust.dev/otel/v1/traces. Arize AX natively ingests OpenTelemetry GenAI spans as of August 11, 2026, alongside its own OpenInference conventions.

### Who owns Langfuse and Arize now?

ClickHouse owns Langfuse, in a deal announced January 16, 2026, and says the core stays MIT-licensed. Dynatrace completed its acquisition of Arize on October 1, 2026, and says Arize will keep supporting Phoenix and AX. Braintrust is independent and raised an $80 million Series B in February 2026 (reported).

### Which is best for evals?

Braintrust is the best for evals when the main job is running experiments on scored datasets. Langfuse covers datasets, model-graded scoring and, since December 4, 2026, whole-trace evaluations in beta, at a far lower price per score. Arize AX runs model-graded and code checks on live production spans.

### What does a team of 20 pay?

Counting plan fees only, it's $29 a month on Langfuse Core, $249 on Braintrust Pro and $50 on Arize AX Pro, all with unlimited users. Usage is what decides the real bill, and if you need SSO on Langfuse, that takes Pro plus the $300 Teams add-on, or $499 a month.

Reviews are editorial. Prices are checked on the vendor's own page and dated. List prices before tax, checked December 14, 2026. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this comparison run on your own shortlist and usage? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-compare-langfuse-vs-braintrust-vs-arize-ax) Starting from $1,000, set by scope on a free one-hour consultation.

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
