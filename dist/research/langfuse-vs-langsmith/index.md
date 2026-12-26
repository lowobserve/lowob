# Langfuse vs LangSmith for 2027: Pricing by Team Size, Self-Hosting, Evals and a Verdict

Source: https://lowob.com/research/langfuse-vs-langsmith/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-21
Function: Strategy

> Summary: Pick Langfuse to self-host free or for teams of 2+ (flat $29 or $199). Pick LangSmith for LangChain and LangGraph agents ($39 per seat). Dec 12 prices.

**Choose Langfuse if you want free self-hosting, long retention or a flat price for a growing team: Core is $29 a month and Pro is $199, both with unlimited users. Choose LangSmith if you build on LangChain or LangGraph and want its agent hosting and evaluators, and budget $39 per seat plus $5 per 1,000 traces past the first 10,000.**

**IN SHORT:** Both tools trace LLM apps, run evals and accept OpenTelemetry. They differ on hosting, pricing model and retention. Langfuse is open source, flat-priced and keeps data up to 3 years on Pro. LangSmith is proprietary, priced per seat, keeps base traces 14 days and is the native choice if you build on LangChain or LangGraph. Prices checked December 12, 2026.

What would your workload cost? The [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) prices six tools at three volumes.

## Key facts

| Fact              | Langfuse                                                                                                  | LangSmith                                                                                                          |
|-------------------|-----------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------|
| License           | MIT core, free to self-host ([Langfuse](https://langfuse.com/pricing-self-host))                          | Proprietary; self-hosting needs Enterprise ([LangChain](https://www.langchain.com/pricing))                        |
| Free plan         | Hobby: 50k units, 2 users, 30 days ([Langfuse](https://langfuse.com/pricing))                             | Developer: 1 seat, 5k base traces, 14 days ([LangChain](https://www.langchain.com/pricing))                        |
| Entry paid plan   | Core $29 a month, unlimited users ([Langfuse](https://langfuse.com/pricing))                             | Plus $39 per seat a month ([LangChain](https://www.langchain.com/pricing))                                        |
| Included usage    | 100k units                                                                                                | 10k base traces                                                                                                    |
| Overage           | $8 per 100k units to 1M, $7 to 10M, $6.50 to 50M, $6 above ([Langfuse](https://langfuse.com/pricing)) | $5 per 1k base traces ([LangChain](https://www.langchain.com/pricing), behind the info icon in the feature table) |
| Longest retention | 3 years on Pro ($199)                                                                                    | 180 days extended, $2.50 more per 1k traces                                                                       |
| OpenTelemetry     | OTLP over HTTP ([Langfuse](https://langfuse.com/integrations/native/opentelemetry))                       | Supported ([LangSmith docs](https://docs.langchain.com/langsmith/trace-with-opentelemetry))                        |
| Owner             | ClickHouse, since January 16, 2026 ([Langfuse](https://langfuse.com/blog/joining-clickhouse))             | LangChain                                                                                                          |

## What changed since November 28

- **LangSmith Developer carries a new-user offer that ends December 31, 2026.** The plan's list price is $0 for one seat with 5k base traces, and the page doesn't say what the offer adds.
- **LangSmith added the LSU.** One LangChain Standard Unit costs $1.00 and prices Agent Server compute (0.0675 LSU per vCPU-hour), sandboxes, Tuned Evaluators (0.015 LSU per successful run) and Fleet (7 LSUs per org a month on Developer, 37 on Plus) ([LangChain](https://www.langchain.com/pricing)).
- **Langfuse plan cards no longer show volume tiers.** They say "$8/100k units. Lower with volume." The FAQ on the same page still lists graduated bands down to $6 per 100k.
- **Langfuse launched trace evaluations (beta) on December 4.** LLM-as-a-judge, decision-model and code evaluators can now score a whole trace. They replace the legacy trace evaluators that stopped producing results on Langfuse Cloud at the v4 cutover on November 16 ([Langfuse](https://langfuse.com/changelog/2026-12-04-trace-evaluations-beta)).
- **LangSmith added controls over who can see trace inputs and outputs** on November 17, 2026, on Enterprise plans ([LangChain](https://langchain.com/blog/protect-sensitive-data-in-your-traces-new-controls-in-langsmith)).

## What is the difference between Langfuse and LangSmith?

Langfuse is an open-source LLM engineering platform: tracing, prompt management, evals and datasets. You can run it on your own servers for free or use Langfuse Cloud. LangSmith is LangChain's hosted platform for tracing, evaluating and now deploying agents. It works with any framework, but it's built first for LangChain and LangGraph.

Commercially, Langfuse sells a flat-priced platform. LangSmith sells seats plus usage, and increasingly a place to run your agents.

## How much do Langfuse and LangSmith cost by team size?

![At 25 people LangSmith Plus costs $975 and Langfuse Core $29. Grouped bar chart of monthly base cost for 1, 5, 10 and 25 people: LangSmith Plus $39 to $975, Langfuse Core flat $29, Langfuse Pro flat $199](https://lowob.com/assets/research/batch-a/langfuse-vs-langsmith-1.svg) *Chart:* ***lowob*** *RESEARCH. Source: LangChain and Langfuse pricing pages, December 12, 2026. Plan fee only, before usage.* [Link to this chart](#figure-1)

LangSmith Plus is $39 per seat. Five people cost $195 a month, ten cost $390 and 25 cost $975. Langfuse Core stays $29 and Pro stays $199 at any headcount. On plan fee, Langfuse Core is cheaper from the first seat, and Pro becomes cheaper than LangSmith Plus at six people ($234 vs $199). A seat is any distinct user, including invited users, and LangSmith gives no credit for seats removed mid-month.

For one person, both have a free plan: Langfuse Hobby (50k units, 2 users) and LangSmith Developer (1 seat, 5k base traces).

Seats are only part of the bill. The rest is usage, and the two tools count it in different units. Langfuse counts each trace, observation (a span, event or model call) and score as one unit. LangSmith counts one trace per run, however many steps it has. A deep agent run is cheap in LangSmith traces and expensive in Langfuse units.

## What do they cost on real workloads?

Both examples are illustrative and use list prices. LangSmith overage is $5 per 1,000 base traces ([LangChain](https://www.langchain.com/pricing)), the same rate UsagePricing recorded in July 2026 ([UsagePricing](https://www.usagepricing.com/blueprint/activity/langsmith-2026-07-21-lcu-lsu-reprice)). Langfuse uses its graduated bands. LangChain's two rates were added in a later read of its pricing page.

**Example A: five-person team, simple app.** 20,000 runs a month. Each run is 1 trace, 3 observations and 1 score: 5 Langfuse units.

- Langfuse Core: 100k units, inside the allowance. **$29**, 90 days.
- LangSmith Plus: 5 x $39 = $195, plus 10k extra traces x $5 per 1k = $50. **About $245**, 14 days.

**Example B: twelve-person team, production agent.** 100,000 runs a month. Each run is 1 trace, 15 observations and 2 scores: 18 units, 1.8M a month.

- Langfuse Core: $29 + 9 x $8 + 8 x $7 = **about $157**, 90 days.
- Langfuse Pro: $199 + 9 x $8 + 8 x $7 = **about $327**, 3 years.
- LangSmith Plus: 12 x $39 = $468, plus 90k extra traces x $5 per 1k = $450. **About $918**, 14 days. Keeping all 100,000 traces for 180 days adds 100 x $2.50 = $250, or about $1,168.

The gap narrows when runs get very deep, because LangSmith charges per trace and Langfuse per step. At 50 units per run, Example B's Langfuse Core bill would be about $381 ($29 + 9 x $8 + 40 x $7). LangSmith's stays the same. In Example B the two bills meet at about 129 units per run: 12.9M units cost about $919 on Langfuse Core, using its $8, $7 and $6.50 bands. Below that depth Langfuse lists lower. Above it LangSmith does.

## How do the features compare?

**Langfuse vs LangSmith: feature and plan matrix.** From each vendor's pricing page and docs, checked Dec 12, 2026.

| Feature               | Langfuse                           | LangSmith                       |
|-----------------------|------------------------------------|---------------------------------|
| Open-source core      | MIT                                | No                              |
| Free self-hosting     | Yes, you run the infra             | Enterprise only                 |
| OpenTelemetry ingest  | OTLP over HTTP                     | Yes                             |
| Flat team price       | Unlimited users                    | $39 per seat                   |
| Included usage (paid) | 100k units                         | 10k base traces                 |
| Published overage     | $8 per 100k units, falling to $6 | $5 per 1k traces               |
| Longest retention     | 3 years (Pro)                      | 180 days, +$2.50 per 1k traces |
| Whole-trace evals     | Trace evaluations (beta)           | Traces and threads              |
| Agent hosting         | No                                 | Agent Server (LSU)              |
| Input/output masking  | Client-side; server on self-host   | Env vars and rules              |

*Table:* ***lowob*** *RESEARCH. Source: Langfuse and LangChain pricing pages and docs, December 12, 2026.*

**Tracing.** Both capture nested runs with inputs, outputs, tokens and latency. Langfuse accepts OpenTelemetry over HTTP and maps the GenAI semantic conventions to its data model; its own attributes win when both are set. gRPC is not supported yet ([Langfuse](https://langfuse.com/integrations/native/opentelemetry)). LangSmith also accepts OpenTelemetry ([LangSmith docs](https://docs.langchain.com/langsmith/trace-with-opentelemetry)).

**Evals.** LangSmith online evaluators can trigger on traces, on any run or on threads (multi-turn), with a sampling rate to control cost ([LangSmith docs](https://docs.langchain.com/langsmith/online-evaluations)). Langfuse now runs observation-level evaluators in real time plus trace evaluations in beta. If you're migrating legacy Langfuse trace evaluators, scores move from one per trace to one per matching observation ([Langfuse](https://langfuse.com/faq/all/llm-as-a-judge-migration)).

**Retention.** Langfuse Core keeps 90 days, Pro 3 years. LangSmith base traces keep 14 days; extended traces keep 180 days for $2.50 more per 1,000. Langfuse's limits are on viewing: older data stays stored until you set a deletion policy, which needs Pro or higher ([Langfuse](https://langfuse.com/docs/administration/data-retention)). LangSmith deletes a trace's inputs and outputs shortly after its period ends ([LangSmith docs](https://docs.langchain.com/langsmith/usage-and-billing)). LangSmith online evaluators extend retention by default, which you can switch off per evaluator.

**Agent hosting.** LangSmith Plus includes one small serverless Agent Server, with more compute billed in LSUs. Langfuse doesn't host agents, though it now lists an AI Gateway for routing model calls and tracking spend.

**Privacy.** Langfuse masks data with a client-side function. Self-hosted deployments with an Enterprise license can also mask at ingestion ([Langfuse docs](https://langfuse.com/docs/observability/features/masking), [self-hosted masking](https://langfuse.com/self-hosting/security/data-masking)). LangSmith supports `LANGSMITH_HIDE_INPUTS`, `LANGSMITH_HIDE_OUTPUTS` and rule-based masking ([LangSmith docs](https://docs.langchain.com/langsmith/mask-inputs-outputs)). Its controls over who can see trace inputs and outputs are on Enterprise plans. The guide to [LLM tracing for customer-facing applications](https://lowob.com/research/llm-tracing-customer-facing-applications/) covers both tools' masking in detail.

## Should you self-host or use the cloud?

![Four-step decision path: data must stay in, who runs it, compare the bill, test a real trace](https://lowob.com/assets/research/batch-a/langfuse-vs-langsmith-3.svg) *Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *analysis of Langfuse and LangChain pricing and self-hosting pages, December 12, 2026.* [Link to this chart](#figure-2)

1.  **Must traces stay inside your network?** If yes, self-host. Langfuse's core is free to run. LangSmith offers hybrid and self-hosted deployment only on Enterprise.

Self-hosted Langfuse is not the same product as Langfuse Cloud Pro. Project-level access control, data retention policies, audit logs and ingestion masking need a self-hosted Enterprise license, which is custom-priced ([Langfuse](https://langfuse.com/pricing-self-host)). Without a retention policy, self-hosted Langfuse keeps data indefinitely ([Langfuse](https://langfuse.com/docs/administration/data-retention)).

2.  **Who will run it?** Self-hosting means you own the database, storage, upgrades and on-call. If no one on your team will take that on, use the cloud.
3.  **Compare the bill.** Price the cloud plan at today's volume and at 10x, then set that against infrastructure plus staff time.
4.  **Test a real trace.** Send one real agent run over OpenTelemetry to both tools before you commit.

## What's the verdict?

- **Pick Langfuse** if you need self-hosting, have more than one or two people who need access, or want 90 days to 3 years of history without add-ons.
- **Pick LangSmith** if your stack is LangChain or LangGraph, you want to deploy agents on the same platform, or your runs are very deep (past about 125 steps each) and few people need seats.
- **Either way,** instrument with OpenTelemetry so the choice is reversible. For deep agent tracing, see [LLM observability for multi-step agents](https://lowob.com/research/llm-observability-multi-step-agents/).

## What **lowob** would do

1.  Count who needs access. Above five people, per-seat pricing becomes the main cost.
2.  Measure one real run: how many observations and scores it creates.
3.  Price both at today's volume and at 10x, with the retention you need.
4.  Decide how many LangSmith traces need 180 days. Online evaluators extend traces by default, at $2.50 per 1,000.
5.  Run both on the same traces for two weeks, then decide.

Both tools have a **lowob** SYNAPSE review: [Langfuse](https://lowob.com/synapse/tools/langfuse/) and the new [LangSmith review](https://lowob.com/synapse/tools/langsmith/), with plans and limits checked December 13, 2026.

## Common questions

### Is Langfuse cheaper than LangSmith?

For teams of two or more, usually yes, because Langfuse Core ($29) and Pro ($199) are flat with unlimited users. LangSmith Plus is $39 per seat. Very deep runs at high volume can narrow the gap.

### Is there an open-source alternative to LangSmith?

Yes. Langfuse is the closest: its core is MIT-licensed, free to self-host and covers tracing, prompt management, evals and datasets. Comet Opik is also open source, and Arize Phoenix is free to self-host under the Elastic License 2.0. See the comparison of [LLM observability tools](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

### Is Langfuse self-hosted or cloud better?

Self-host when traces must stay in your network and someone owns the database, storage and upgrades. Use Langfuse Cloud otherwise: Core is $29 a month with 90 days of history, and Pro is $199 with 3 years.

### Can you self-host LangSmith?

Only on Enterprise, which is custom-priced and invoiced annually. Langfuse's MIT-licensed core is free to self-host.

### Does Langfuse work with LangChain?

Yes. Langfuse is framework-agnostic and accepts OpenTelemetry traces, so LangChain and LangGraph apps can send traces to it.

### What is LangSmith's overage price?

$5.00 per 1,000 base traces past the monthly allowance, and $2.50 more per 1,000 to keep them 180 days. The plan cards say only pay as you go; the rates are behind an info icon on LangChain's pricing page, as 0.005 and 0.0025 LSU at $1 per LSU.

### How long do Langfuse and LangSmith keep traces?

Langfuse: 30 days on Hobby, 90 days on Core, 3 years on Pro and Enterprise. LangSmith: 14 days for base traces, 180 days for extended traces at $2.50 more per 1,000.

### Who owns Langfuse now?

ClickHouse acquired Langfuse on January 16, 2026. Langfuse said it stays open source and self-hostable with no planned license change, and its self-hosting page still lists the MIT license.

### Is LangSmith free?

LangSmith Developer is $0 for one seat and 5k base traces a month, then $5 per 1,000. A separate new-user offer on that plan ends December 31, 2026.
