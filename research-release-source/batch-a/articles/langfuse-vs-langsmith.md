---
id: "BA-R13"
title: "Langfuse vs LangSmith for 2027: Pricing by Team Size, Self-Hosting, Evals and a Verdict"
slug: "langfuse-vs-langsmith"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "rebuild"
datePublished: "2026-11-16"
dateModified: "2026-12-12"
canonical_candidate: "https://lowob.com/research/langfuse-vs-langsmith/"
primary_section: "Strategy"
search_query: "langfuse vs langsmith"
secondary_queries: ["langsmith vs langfuse", "langfuse or langsmith", "langsmith pricing", "langfuse pricing", "langfuse self-hosted vs cloud", "langsmith alternative open source"]
seo_title: "Langfuse vs LangSmith 2027: Pricing, Self-Hosting, Verdict"
meta_description: "Pick Langfuse to self-host free or for teams of 2+ (flat $29 or $199). Pick LangSmith for LangChain and LangGraph agents ($39 per seat). Dec 12 prices."
aeo_question: "Should I use Langfuse or LangSmith?"
ai_summary: "Choose Langfuse if you need free self-hosting, long retention or a team of more than one person, because Core ($29) and Pro ($199) are flat with unlimited users. Choose LangSmith if you build on LangChain or LangGraph and want its agent hosting and evaluators, budgeting $39 per seat plus pay-as-you-go traces. Both accept OpenTelemetry, so test one real agent trace in each before committing."
social_description: "Langfuse vs LangSmith with December 2026 prices: cost by team size, a feature matrix and a self-host vs cloud decision path."
visual_alt: "At 25 people LangSmith Plus costs $975 and Langfuse Core $29. Grouped bar chart of monthly base cost for 1, 5, 10 and 25 people: LangSmith Plus $39 to $975, Langfuse Core flat $29, Langfuse Pro flat $199"
robots: "index,follow"
language: "en-US"
reading_time: "10-minute read"
pillar: "Strategy"
charts: ["/assets/research/batch-a/langfuse-vs-langsmith-1.svg", "/assets/research/batch-a/langfuse-vs-langsmith-3.svg"]
related_services: ["lowob SYNAPSE"]
cta_source: "batcha-ba-r13"
---

# Langfuse vs LangSmith for 2027: pricing by team size, self-hosting, evals and a verdict

*By [Chris Wells](https://lowob.com/about/#chris) · Published November 16, 2026 · Updated December 12, 2026 · 10-minute read · Strategy*

<section id="answer">

**Choose Langfuse if you want free self-hosting, long retention or a flat price for a growing team: Core is $29 a month and Pro is $199, both with unlimited users. Choose LangSmith if you build on LangChain or LangGraph and want its agent hosting and evaluators, and budget $39 per seat plus pay-as-you-go traces.**

</section>

**IN SHORT:** Both tools trace LLM apps, run evals and accept OpenTelemetry. They differ on hosting, pricing model and retention. Langfuse is open source, flat-priced and keeps data up to 3 years on Pro. LangSmith is proprietary, priced per seat, keeps base traces 14 days and is the native choice if you build on LangChain or LangGraph. Prices checked December 12, 2026.

## Key facts

| Fact | Langfuse | LangSmith |
|---|---|---|
| License | MIT core, free to self-host ([Langfuse](https://langfuse.com/pricing-self-host)) | Proprietary; self-hosting needs Enterprise ([LangChain](https://www.langchain.com/pricing)) |
| Free plan | Hobby: 50k units, 2 users, 30 days ([Langfuse](https://langfuse.com/pricing)) | Developer: 1 seat, 5k base traces, 14 days ([LangChain](https://www.langchain.com/pricing)) |
| Entry paid plan | Core $29 a month, unlimited users ([Langfuse](https://langfuse.com/pricing)) | Plus $39 per seat a month ([LangChain](https://www.langchain.com/pricing)) |
| Included usage | 100k units | 10k base traces |
| Overage | $8 per 100k units, lower with volume ([Langfuse](https://langfuse.com/pricing)) | Pay as you go; $5 per 1k traces reported, unconfirmed ([UsagePricing](https://www.usagepricing.com/blueprint/activity/langsmith-2026-07-21-lcu-lsu-reprice)) |
| Longest retention | 3 years on Pro ($199) | 180 days extended, extra fee not stated |
| OpenTelemetry | OTLP over HTTP ([Langfuse](https://langfuse.com/integrations/native/opentelemetry)) | Supported ([LangSmith docs](https://docs.langchain.com/langsmith/trace-with-opentelemetry)) |
| Owner | ClickHouse, since January 16, 2026 ([Langfuse](https://langfuse.com/blog/joining-clickhouse)) | LangChain |

## What changed since November 28

- **LangSmith Developer is free for new users through December 31.** The pricing page doesn't say what changes after that.
- **LangSmith added the LSU.** One LangChain Standard Unit costs $1.00 and prices Agent Server compute (0.0675 LSU per vCPU-hour), sandboxes, Tuned Evaluators (0.015 LSU per successful run) and Fleet (7 LSUs per org a month on Developer, 37 on Plus) ([LangChain](https://www.langchain.com/pricing)).
- **Langfuse plan cards no longer show volume tiers.** They say "$8/100k units. Lower with volume." The FAQ on the same page still lists graduated bands down to $6 per 100k.
- **Langfuse launched trace evaluations (beta) on December 4.** LLM-as-a-judge, decision-model and code evaluators can now score a whole trace. They replace the legacy trace evaluators that stopped producing results on Langfuse Cloud at the v4 cutover on November 16 ([Langfuse](https://langfuse.com/changelog/2026-12-04-trace-evaluations-beta)).
- **LangSmith added controls over who can see trace inputs and outputs** on November 17, 2026, on Enterprise plans ([LangChain](https://langchain.com/blog/protect-sensitive-data-in-your-traces-new-controls-in-langsmith)).

## What is the difference between Langfuse and LangSmith?

Langfuse is an open-source LLM engineering platform: tracing, prompt management, evals and datasets. You can run it on your own servers for free or use Langfuse Cloud. LangSmith is LangChain's hosted platform for tracing, evaluating and now deploying agents. It works with any framework, but it's built first for LangChain and LangGraph.

Commercially, Langfuse sells a flat-priced platform. LangSmith sells seats plus usage, and increasingly a place to run your agents.

## How much do Langfuse and LangSmith cost by team size?

![At 25 people LangSmith Plus costs $975 and Langfuse Core $29. Grouped bar chart of monthly base cost for 1, 5, 10 and 25 people: LangSmith Plus $39 to $975, Langfuse Core flat $29, Langfuse Pro flat $199](/assets/research/batch-a/langfuse-vs-langsmith-1.svg)
*Chart: **lowob** RESEARCH. Source: LangChain and Langfuse pricing pages, December 12, 2026. Plan fee only, before usage.*

LangSmith Plus is $39 per seat. Five people cost $195 a month, ten cost $390 and 25 cost $975. Langfuse Core stays $29 and Pro stays $199 at any headcount. Langfuse Core is cheaper from the first seat, and Pro becomes cheaper than LangSmith Plus at six people ($234 vs $199). A seat is any distinct user, including invited users, and LangSmith gives no credit for seats removed mid-month.

For one person, both have a free plan: Langfuse Hobby (50k units, 2 users) and LangSmith Developer (1 seat, 5k base traces).

Seats are only part of the bill. The rest is usage, and the two tools count it in different units. Langfuse counts each trace, observation (a span, event or model call) and score as one unit. LangSmith counts one trace per run, however many steps it has. A deep agent run is cheap in LangSmith traces and expensive in Langfuse units.

## What do they cost on real workloads?

Both examples are illustrative and use list prices. LangSmith overage uses the reported $5 per 1,000 traces.

**Example A: five-person team, simple app.** 20,000 runs a month. Each run is 1 trace, 3 observations and 1 score: 5 Langfuse units.

- Langfuse Core: 100k units, inside the allowance. **$29**, 90 days.
- LangSmith Plus: 5 x $39 = $195, plus 10k extra traces x $5 per 1k = $50. **About $245**, 14 days.

**Example B: twelve-person team, production agent.** 100,000 runs a month. Each run is 1 trace, 15 observations and 2 scores: 18 units, 1.8M a month.

- Langfuse Core: $29 + 17 x $8 = **about $165**, 90 days.
- Langfuse Pro: $199 + 17 x $8 = **about $335**, 3 years.
- LangSmith Plus: 12 x $39 = $468, plus 90k extra traces x $5 per 1k = $450. **About $918**, 14 days.

The gap narrows when runs get very deep, because LangSmith charges per trace and Langfuse per step. At 50 units per run, Example B's Langfuse Core bill would be about $421 (4.9M extra units at $8 per 100k, plus $29). LangSmith's stays the same. In Example B the two bills meet at about 112 units per run: 11.2M units cost $29 + 111 x $8 = $917 on Langfuse Core. Below that depth Langfuse lists lower. Above it LangSmith does, if the reported $5 rate holds.

## How do the features compare?

**Langfuse vs LangSmith: feature and plan matrix.** From each vendor's pricing page and docs, checked Dec 12, 2026.

| Feature | Langfuse | LangSmith |
|---|---|---|
| Open-source core | MIT | No |
| Free self-hosting | Yes, you run the infra | Enterprise only |
| OpenTelemetry ingest | OTLP over HTTP | Yes |
| Flat team price | Unlimited users | $39 per seat |
| Included usage (paid) | 100k units | 10k base traces |
| Published overage | $8 per 100k units | Pay as you go, rate not shown |
| Longest retention | 3 years (Pro) | 180 days, extra fee |
| Whole-trace evals | Trace evaluations (beta) | Traces and threads |
| Agent hosting | No | Agent Server (LSU) |
| Input/output masking | Client-side; server on self-host | Env vars and rules |

*Table: **lowob** RESEARCH. Source: Langfuse and LangChain pricing pages and docs, December 12, 2026.*

**Tracing.** Both capture nested runs with inputs, outputs, tokens and latency. Langfuse accepts OpenTelemetry over HTTP and maps the GenAI semantic conventions to its data model; its own attributes win when both are set. gRPC is not supported yet ([Langfuse](https://langfuse.com/integrations/native/opentelemetry)). LangSmith also accepts OpenTelemetry ([LangSmith docs](https://docs.langchain.com/langsmith/trace-with-opentelemetry)).

**Evals.** LangSmith online evaluators can trigger on traces, on any run or on threads (multi-turn), with a sampling rate to control cost ([LangSmith docs](https://docs.langchain.com/langsmith/online-evaluations)). Langfuse now runs observation-level evaluators in real time plus trace evaluations in beta. If you're migrating legacy Langfuse trace evaluators, scores move from one per trace to one per matching observation ([Langfuse](https://langfuse.com/faq/all/llm-as-a-judge-migration)).

**Retention.** Langfuse Core keeps 90 days, Pro 3 years. LangSmith base traces keep 14 days; extended traces keep 180 days at an extra fee the pricing page does not state. LangSmith online evaluators extend retention by default, which you can switch off per evaluator.

**Agent hosting.** LangSmith Plus includes one small serverless Agent Server, with more compute billed in LSUs. Langfuse doesn't host agents, though it now lists an AI Gateway for routing model calls and tracking spend.

**Privacy.** Langfuse masks data with a client-side function. Self-hosted deployments with an Enterprise license can also mask at ingestion ([Langfuse docs](https://langfuse.com/docs/observability/features/masking), [self-hosted masking](https://langfuse.com/self-hosting/security/data-masking)). LangSmith supports `LANGSMITH_HIDE_INPUTS`, `LANGSMITH_HIDE_OUTPUTS` and rule-based masking ([LangSmith docs](https://docs.langchain.com/langsmith/mask-inputs-outputs)). Its controls over who can see trace inputs and outputs are on Enterprise plans. The guide to [LLM tracing for customer-facing applications](/research/llm-tracing-customer-facing-applications/) covers both tools' masking in detail.

## Should you self-host or use the cloud?

![Four-step decision path: data must stay in, who runs it, compare the bill, test a real trace](/assets/research/batch-a/langfuse-vs-langsmith-3.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** analysis of Langfuse and LangChain pricing and self-hosting pages, December 12, 2026.*

1. **Must traces stay inside your network?** If yes, self-host. Langfuse's core is free to run. LangSmith offers hybrid and self-hosted deployment only on Enterprise.

   Self-hosted Langfuse is not the same product as Langfuse Cloud Pro. Project-level access control, data retention policies, audit logs and ingestion masking need a self-hosted Enterprise license, which is custom-priced ([Langfuse](https://langfuse.com/pricing-self-host)). Without a retention policy, self-hosted Langfuse keeps data indefinitely ([Langfuse](https://langfuse.com/docs/administration/data-retention)).
2. **Who will run it?** Self-hosting means you own the database, storage, upgrades and on-call. If no one on your team will take that on, use the cloud.
3. **Compare the bill.** Price the cloud plan at today's volume and at 10x, then set that against infrastructure plus staff time.
4. **Test a real trace.** Send one real agent run over OpenTelemetry to both tools before you commit.

## What's the verdict?

- **Pick Langfuse** if you need self-hosting, have more than one or two people who need access, or want 90 days to 3 years of history without add-ons.
- **Pick LangSmith** if your stack is LangChain or LangGraph, you want to deploy agents on the same platform, or your runs are very deep (past about 100 steps each) and few people need seats.
- **Either way,** instrument with OpenTelemetry so the choice is reversible. For deep agent tracing, see [LLM observability for multi-step agents](/research/llm-observability-multi-step-agents/).

## What we'd do

1. Count who needs access. Above five people, per-seat pricing becomes the main cost.
2. Measure one real run: how many observations and scores it creates.
3. Price both at today's volume and at 10x, with the retention you need.
4. Ask LangChain for the trace overage rate in writing, and what Developer costs after December 31.
5. Run both on the same traces for two weeks, then decide.

## Common questions

### Is Langfuse cheaper than LangSmith?

For teams of two or more, usually yes, because Langfuse Core ($29) and Pro ($199) are flat with unlimited users. LangSmith Plus is $39 per seat. Very deep runs at high volume can narrow the gap.

### Is there an open-source alternative to LangSmith?

Yes. Langfuse is the closest: its core is MIT-licensed, free to self-host and covers tracing, prompt management, evals and datasets. Arize Phoenix and Comet Opik are also open source. See the comparison of [LLM observability tools](/research/top-5-llm-observability-and-evaluation-platforms/).

### Is Langfuse self-hosted or cloud better?

Self-host when traces must stay in your network and someone owns the database, storage and upgrades. Use Langfuse Cloud otherwise: Core is $29 a month with 90 days of history, and Pro is $199 with 3 years.

### Can you self-host LangSmith?

Only on Enterprise, which is custom-priced and invoiced annually. Langfuse's MIT-licensed core is free to self-host.

### Does Langfuse work with LangChain?

Yes. Langfuse is framework-agnostic and accepts OpenTelemetry traces, so LangChain and LangGraph apps can send traces to it.

### What is LangSmith's overage price?

The pricing page says "pay as you go" without a rate. A third-party tracker reported $5.00 per 1,000 traces after July 2026. LangChain hasn't confirmed it.

### How long do Langfuse and LangSmith keep traces?

Langfuse: 30 days on Hobby, 90 days on Core, 3 years on Pro and Enterprise. LangSmith: 14 days for base traces, 180 days for extended traces at an extra fee.

### Who owns Langfuse now?

ClickHouse acquired Langfuse on January 16, 2026. Langfuse said it stays open source and self-hostable with no planned license change, and its self-hosting page still lists the MIT license.

### Is LangSmith free?

LangSmith Developer is $0 for one seat and 5k base traces, and the page says it is free for new users until December 31. Usage beyond that is pay as you go.

## Next move

This choice is one part of a bigger stack decision that also covers models, a gateway and evals. **lowob** SYNAPSE maps it and prices it at your volume. [Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batcha-ba-r13), or try the free [stack builder](/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](/contact/?offer=review&source=batcha-ba-r13).

## Related research

- [LLM observability pricing compared](/research/llm-observability-pricing-compared/)
- [LLM observability tools: 10 platforms compared](/research/top-5-llm-observability-and-evaluation-platforms/)
- [OpenTelemetry GenAI semantic conventions explained](/research/opentelemetry-genai-semantic-conventions-explained/)
- [LLM tracing for customer-facing applications](/research/llm-tracing-customer-facing-applications/)
- [Seat vs consumption pricing and budget predictability](/research/seat-vs-consumption-pricing-budget-predictability/)

## Sources

- [Langfuse pricing](https://langfuse.com/pricing)
- [Langfuse self-hosting pricing](https://langfuse.com/pricing-self-host)
- [Langfuse OpenTelemetry integration](https://langfuse.com/integrations/native/opentelemetry)
- [Langfuse changelog: trace evaluations beta](https://langfuse.com/changelog/2026-12-04-trace-evaluations-beta)
- [Langfuse: upgrade trace-level evaluators](https://langfuse.com/faq/all/llm-as-a-judge-migration)
- [Langfuse masking docs](https://langfuse.com/docs/observability/features/masking)
- [Langfuse self-hosted data masking](https://langfuse.com/self-hosting/security/data-masking)
- [Langfuse: joining ClickHouse](https://langfuse.com/blog/joining-clickhouse)
- [Langfuse: data retention](https://langfuse.com/docs/administration/data-retention)
- [LangChain pricing (LangSmith)](https://www.langchain.com/pricing)
- [LangSmith: trace with OpenTelemetry](https://docs.langchain.com/langsmith/trace-with-opentelemetry)
- [LangSmith: online evaluations](https://docs.langchain.com/langsmith/online-evaluations)
- [LangSmith: mask inputs and outputs](https://docs.langchain.com/langsmith/mask-inputs-outputs)
- [LangChain: new controls for sensitive data in traces](https://langchain.com/blog/protect-sensitive-data-in-your-traces-new-controls-in-langsmith)
- [UsagePricing: LangSmith reprice, July 21, 2026](https://www.usagepricing.com/blueprint/activity/langsmith-2026-07-21-lcu-lsu-reprice)

## Changelog

- December 12, 2026: Verdict moved to the top. Rechecked all prices. Added "What changed since November 28" (LangSmith Developer free through December 31, LSU pricing, Langfuse plan cards without volume tiers, Langfuse trace evaluations beta, LangSmith trace-visibility controls). Added a cost-by-team-size chart, a feature matrix, a self-host vs cloud decision path and two new worked examples. Added the break-even run depth, the self-hosted Enterprise license limits and two questions on open-source alternatives and self-hosting.
- December 9, 2026: Reframed for 2027 planning; figures unchanged.
- November 28, 2026: Refreshed pricing; added the Langfuse v4 evaluator note, LangSmith retention behavior, worked examples and FAQs.
- November 17, 2026: Minor update.
- November 16, 2026: First published.

*Last checked December 12, 2026. Written by Chris Wells, **lowob**.*
