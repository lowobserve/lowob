# Langfuse vs LangSmith for 2027: Pricing, Self-Hosting, Evals and a Verdict

Source: https://lowob.com/research/langfuse-vs-langsmith/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-16
Function: Product
Research checked: 2026-11-28

> Summary: Langfuse vs LangSmith, November 2026: prices, billing units, retention, self-hosting, evals and OpenTelemetry side by side, with worked costs and a verdict by team.

<section id="answer">

**Langfuse and LangSmith both trace, evaluate and review LLM apps, and both ingest OpenTelemetry, so features are close.** The real differences are hosting and billing. Langfuse's core is MIT-licensed and free to self-host, with unlimited users from $29 a month. LangSmith charges $39 per seat, keeps base traces 14 days and self-hosts only on Enterprise.

</section>

**IN SHORT:** Pick Langfuse if you must self-host without an enterprise contract, have a big team, or need long retention. Pick LangSmith if you build on LangChain or LangGraph and want its pairwise evals and deployment tools. Before you sign either, export one full agent run over OpenTelemetry and load it into the other tool.

## Key facts

| | Langfuse | LangSmith |
| --- | --- | --- |
| License | Core MIT; some enterprise features separately licensed | Platform proprietary; SDK MIT |
| Free cloud tier | Hobby: 50,000 units a month, 2 users, 30 days | Developer: 1 seat, 5,000 base traces a month |
| Paid cloud entry | Core: $29 a month, unlimited users | Plus: $39 per seat a month, 10,000 base traces |
| Billing unit | Every trace, observation and score | Seats plus traces |
| Retention at list price | 30 days (Hobby), 90 days (Core), 3 years (Pro, Enterprise) | 14 days (base), 180 days (extended, extra fee) |
| Self-hosting | Free open-source edition; Enterprise and Government editions custom-priced | Enterprise add-on with a license key |
| Startup offer | US$2,000 in credits for the first year | Discounted rates and up to $10,000 in credits for VC-backed startups |
| Ownership | Acquired by ClickHouse, January 16, 2026 | LangChain |
| Last checked | November 28, 2026 | November 28, 2026 |

This comparison is based on each vendor's own pricing pages and documentation as of November 28, 2026. We didn't run a hands-on benchmark; see "How we'd test it" below.

## What's the difference between Langfuse and LangSmith?

Both tools record what your LLM app did (each call, retrieval and tool use, stitched into a trace), let you score outputs with people, code or a model acting as judge, and turn real traffic into test datasets. If traces and spans are new to you, start with [what traces and spans are in LLM apps](https://lowob.com/research/what-are-traces-and-spans-in-llm-apps/).

The differences that change your decision:

| Area | Langfuse | LangSmith |
| --- | --- | --- |
| **Who it's built around** | Framework-neutral | LangChain and LangGraph, with OpenTelemetry for everything else |
| **How you pay** | Per data point, users unlimited from Core | Per seat, plus per trace |
| **Where it runs** | Cloud (EU, US, Japan, HIPAA regions) or self-hosted for free | Cloud (US, EU, APAC regions), or self-hosted or hybrid on Enterprise |
| **Retention** | Up to 3 years at list price on Pro | 14 days base; 180 days extended at an extra fee |
| **Evaluation** | Datasets, experiments, LLM-as-a-judge, code evaluators, annotation queues, a GitHub Action for CI | Datasets, experiments, LLM-as-judge, code, pairwise evaluators and pairwise annotation queues, Tuned Evaluators (beta) |
| **Bigger stack** | AI Gateway (beta) in self-hosted architecture | Agent Server deployments, Fleet, sandboxes, metered in LSUs |

## How do the prices compare?

![Side-by-side cards: Langfuse bills every data point with unlimited users from Core and free MIT self-hosting, so cost grows with trace depth; LangSmith bills $39 per seat plus traces with self-hosting as an Enterprise add-on, so cost grows with headcount.](https://lowob.com/research/langfuse-vs-langsmith/lowob-langfuse-langsmith-billing.svg)

They meter different things, so list prices alone mislead. Langfuse counts every data point: one trace with 12 spans and a score is 14 units. LangSmith counts one trace per run however deep it goes, but every invited user is a paid seat.

### Langfuse Cloud plans

| Plan | Price | Included | Overage | Users | Data access | Annotation queues |
| --- | --- | --- | --- | --- | --- | --- |
| Hobby | Free | 50,000 units a month | Not available | 2 | 30 days | 1 |
| Core | $29 a month | 100,000 units | $8 per 100,000 (100k to 1M), $7 (1M to 10M), $6.50 (10M to 50M), $6 (50M+) | Unlimited | 90 days | 3 |
| Pro | $199 a month | 100,000 units | Same as Core | Unlimited | 3 years | Unlimited |
| Pro + Teams add-on | +$300 a month | | | Unlimited | 3 years | Unlimited |
| Enterprise | $2,499 a month | 100,000 units | Same as Core; custom volume pricing on yearly commitment | Unlimited | 3 years | Unlimited |

Pro adds SOC 2 and ISO 27001 reports and a HIPAA business associate agreement on request. The Teams add-on brings enterprise SSO (Okta, for example), SSO enforcement and fine-grained role-based access. Enterprise adds audit logs, a SCIM API for user provisioning, an uptime SLA and a named support engineer.

### LangSmith plans

| Plan | Price | Seats | Included traces | Retention | Self-hosting |
| --- | --- | --- | --- | --- | --- |
| Developer | $0, then pay as you go | 1 | 5,000 base traces a month | 14 days base, 180 extended | No |
| Plus | $39 per seat a month, then pay as you go | Unlimited, each paid | 10,000 base traces a month | 14 days base, 180 extended | No |
| Enterprise | Custom, invoiced annually | Custom | Custom | Custom | Self-hosted or hybrid in your VPC |

The catch in the fine print: LangSmith's pricing page lists included traces and says "pay as you go" after that, but doesn't show the per-trace rate or the fee to upgrade base traces to extended retention. usagepricing.com reports that a July 2026 reprice set overage traces at $5.00 per 1,000, double the $2.50 previously listed. We couldn't confirm that on LangChain's own pages, so ask for the rate in writing.

The second catch: LangSmith upgrades traces to extended retention automatically in some cases. Its billing docs say online evaluators and automation rules extend retention by default, and an automation rule that matches any run upgrades the whole trace. Feedback sent from the UI and manual annotation-queue adds don't. If you run online evaluators across all production traffic, expect to pay extended rates on those traces unless you opt out.

## Worked example: what would each cost?

These are illustrative workloads priced at list rates. The LangSmith overage uses the reported $5.00 per 1,000 traces, which LangChain hasn't published on its pricing page.

| Workload | Langfuse | LangSmith |
| --- | --- | --- |
| **Small team, shallow app:** 2 people, 20,000 runs a month, 5 units each (100,000 units) | Core: $29 (all included) | Plus: 2 × $39 = $78, plus 10,000 extra traces ≈ $50, about $128 |
| **Mid team, agent app:** 8 people, 50,000 runs, 12 spans plus 1 score each (650,000 units) | Core: $29 + 5.5 × $8 = $73. Pro with 3-year retention: $243 | Plus: 8 × $39 = $312, plus 40,000 extra traces ≈ $200, about $512 |
| **Deep agents, few people:** 3 people, 10,000 runs, 60 units each (600,000 units) | Core: $29 + 5 × $8 = $69 | Plus: 3 × $39 = $117, all traces included |

What this shows: at list price Langfuse is usually cheaper on the cloud, and the gap widens with headcount. LangSmith closes the gap when runs are very deep and the team is small, because depth is free on a per-trace meter. Neither number includes extended retention on LangSmith or Langfuse's Teams add-on, and enterprise deals are negotiated. For more vendors on the same basis, see [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/).

## How does self-hosting compare?

Self-hosting is the sharpest difference. Langfuse's open-source edition is free under the MIT license and includes organization-level access control and enterprise SSO. LangSmith self-hosting is an add-on to the Enterprise plan, and you contact sales for a license key even to trial it.

| | Langfuse | LangSmith |
| --- | --- | --- |
| Free self-hosted edition | Yes (MIT core) | No |
| Paid self-hosted editions | Enterprise (custom price; adds project-level access control, audit logs, SCIM, retention management) and Government (adds FIPS 140-3 modules, hardened images, air-gapped deployment) | Enterprise add-on |
| How you deploy | Docker Compose for testing on a single VM (no high availability or backups); Kubernetes with Helm, or AWS, Azure and GCP guides for production | Kubernetes with Helm; Terraform can provision the cluster, datastores and Helm release together |
| Data stores | PostgreSQL, ClickHouse, Redis or Valkey, S3-compatible blob storage | ClickHouse (or SmithDB on version 0.17 and later), PostgreSQL, Redis or Valkey, blob storage (required from version 0.18) |

If you already know this: Langfuse's paid self-hosted pricing is on top of any ClickHouse commercial plan you hold, and is billed through AWS Marketplace or invoice. On LangSmith, the newer SmithDB store needs its own PostgreSQL 18+ metastore and a dedicated object storage bucket.

## How do evaluation features compare?

Both cover the core workflow: offline evaluation on datasets before you ship, online evaluation on live traffic, and human, code and model graders. The differences sit at the edges. For the basics, see [what AI evals are](https://lowob.com/research/what-are-ai-evals/) and [LLM-as-a-judge explained](https://lowob.com/research/llm-as-a-judge-explained/).

- **LangSmith** has pairwise evaluators that compare outputs from two versions of your app, and pairwise annotation queues built for quick A/B review. Its docs make the case plainly: picking the better of two summaries is often easier than giving one an absolute score. Tuned Evaluators are in public beta on Plus and Cloud Enterprise in the US, at 0.015 LSU ($0.015) per successful evaluation run.
- **Langfuse** has a GitHub Action (`langfuse/experiment-action`) that runs an experiment on each pull request and fails the build when a score crosses your threshold. Annotation queues support handoff to a QA team, and Score Analytics shows how human and model scores agree.

**A change Langfuse Cloud users need to check:** trace-level LLM-as-a-judge evaluators are deprecated in Langfuse v4. On Langfuse Cloud they stopped producing results at the v4 cutover on November 16, 2026. Self-hosted v4 stops them once you run in `events_only` mode. The replacement is observation-level evaluators, which score individual LLM calls, retrievals and tool calls. Langfuse publishes a migration guide.

## How does OpenTelemetry support compare?

Both accept OpenTelemetry traces over OTLP/HTTP, which is your exit route if you switch later.

| | Langfuse | LangSmith |
| --- | --- | --- |
| Endpoint | `https://cloud.langfuse.com/api/public/otel` (EU), `https://us.cloud.langfuse.com/api/public/otel` (US) | `https://api.smith.langchain.com/otel`, plus EU, APAC and AWS US hosts; self-hosted at `/api/v1/otel` |
| Auth | HTTP Basic with public and secret key | `x-api-key` header; optional project header |
| Protocol | HTTP/JSON or HTTP/protobuf; no gRPC yet | OTLP/HTTP |
| GenAI conventions | Aims to follow OpenTelemetry GenAI semantic conventions; `langfuse.*` attributes take precedence | Standard OTel clients work; LangChain apps can set `LANGSMITH_OTEL_ENABLED=true` |

## Verdict: which should you choose?

Based on vendor documentation and public pricing as of November 2026:

1. **You must self-host and don't want an enterprise contract: Langfuse.** It's the only one of the two with a free, production-capable self-hosted edition.
2. **You have more than five or so people who need access: Langfuse.** Unlimited users from Core beats $39 per seat as headcount grows.
3. **You need long retention for audits or regression history: Langfuse Pro.** Three years at $199 a month versus 180 days at an unpublished fee.
4. **You build on LangChain or LangGraph: LangSmith.** The integration is built in, and you'll likely use its deployment products too.
5. **You compare model or prompt versions head to head: LangSmith.** Pairwise evaluators and pairwise queues are first-class.
6. **You're a solo developer: either free tier.** Langfuse Hobby gives more volume (50,000 units, 2 users); LangSmith Developer gives one seat and 5,000 traces.

The risks to weigh: Langfuse is now owned by ClickHouse, which promised to keep the core MIT-licensed and the cloud standalone, but roadmap priorities can shift after any acquisition. LangSmith's risks are seat costs climbing with team size, 14-day base retention and an overage rate you have to ask for.

## How we'd test it

1. Instrument one real agent workflow with OpenTelemetry and send the same traffic to both for two weeks.
2. Count units in Langfuse and traces in LangSmith, and price each month at list rates.
3. Build one dataset from production traces in each and run the same LLM-as-a-judge evaluator.
4. Time how long a reviewer takes to clear 50 items in each annotation queue.
5. Export a full trace and a dataset from each and import them into the other.
6. For self-hosting, stand up each on Kubernetes and log the hours spent.

## What we'd do

1. Write down your three constraints: self-hosting, number of users, and retention days.
2. Estimate units per run: count spans in one typical trace and add your scores.
3. Price both with the worked-example formula above, and ask LangChain for its per-trace and extended-retention rates in writing.
4. If you're on Langfuse Cloud, check today for trace-level evaluators that stopped after November 16, 2026, and migrate them.
5. Run the two-week side-by-side above before you sign an annual contract.

## Common questions

**Is Langfuse better than LangSmith?**
Neither is better in general. Langfuse wins if you need free self-hosting, many users or long retention at list price. LangSmith wins if you build on LangChain or LangGraph, want pairwise evaluation, or plan to use LangChain's deployment products.

**Is LangSmith open source?**
No. Only its client SDK is MIT-licensed. The platform is proprietary, and self-hosting is an Enterprise add-on that needs a license key from LangChain sales.

**Is Langfuse free?**
The self-hosted core is free under the MIT license. Langfuse Cloud has a free Hobby plan with 50,000 units a month, 2 users and 30 days of data access; paid cloud plans start at $29 a month.

**How do Langfuse and LangSmith prices compare?**
Langfuse Cloud costs $29, $199 or $2,499 a month with 100,000 units included, then $8 per 100,000 units at first. LangSmith Developer is free for one seat and Plus is $39 per seat a month with 10,000 base traces; its overage rate isn't on the pricing page.

**Can I use LangSmith without LangChain?**
Yes. LangSmith accepts OpenTelemetry traces over OTLP from any standard client at its /otel endpoint, with your API key in a header. LangChain and LangGraph just have a built-in shortcut.

**How long do Langfuse and LangSmith keep data?**
Langfuse keeps 30 days on Hobby, 90 days on Core and 3 years on Pro and Enterprise. LangSmith keeps base traces 14 days and extended traces 180 days, and extended costs more.

**Who owns Langfuse now?**
ClickHouse acquired Langfuse on January 16, 2026. ClickHouse said the core stays MIT-licensed, self-hosting stays allowed and Langfuse Cloud keeps running as a standalone service.

**Can I switch from LangSmith to Langfuse later?**
Mostly, because both ingest OpenTelemetry. Traces move more easily than datasets, evaluators and prompts, so export one full agent run and a dataset and load them into the other tool before you commit.

## Next move

Count the units in one real trace this week and price both tools with the table above. If evaluation is the bigger question than tracing, compare [OpenAI Evals alternatives](https://lowob.com/research/openai-evals-alternatives/), and for the wider field see our [top 5 LLM observability and evaluation platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

## Changelog

- 2026-11-28: New title, description and answer block. Refreshed both price tables (Langfuse graduated overage, Teams add-on, startup credits; LangSmith startup credits, Tuned Evaluator rate, reported July 2026 trace reprice). Added LangSmith's default retention auto-upgrades, the Langfuse v4 evaluator cutover date, SmithDB and blob storage changes in self-hosted LangSmith, three worked cost examples, a verdict by use case, "How we'd test it" and eight FAQs.
- 2026-11-17: Updated.
- 2026-11-16: Published.

## Sources

- [Langfuse: Pricing](https://langfuse.com/pricing.md)
- [Langfuse: Self-hosted pricing](https://langfuse.com/pricing-self-host.md)
- [Langfuse: Self-host Langfuse](https://langfuse.com/docs/self-hosting)
- [Langfuse: Evaluation overview](https://langfuse.com/docs/evaluation/overview.md)
- [Langfuse: LLM-as-a-Judge](https://langfuse.com/docs/evaluation/evaluation-methods/llm-as-a-judge)
- [Langfuse: OpenTelemetry integration](https://langfuse.com/integrations/native/opentelemetry)
- [Langfuse: OpenTelemetry languages guide](https://langfuse.com/resources/engineering/opentelemetry-languages.md)
- [Langfuse repository license](https://raw.githubusercontent.com/langfuse/langfuse/main/LICENSE)
- [ClickHouse: ClickHouse welcomes Langfuse (Jan 16, 2026)](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability)
- [LangChain: Pricing](https://www.langchain.com/pricing)
- [LangChain docs: LangSmith usage and billing](https://docs.langchain.com/langsmith/usage-and-billing.md)
- [LangChain docs: Self-hosted LangSmith](https://docs.langchain.com/langsmith/self-hosted)
- [LangChain docs: LangSmith evaluation concepts](https://docs.langchain.com/langsmith/evaluation-concepts)
- [LangChain docs: Trace with OpenTelemetry](https://docs.langchain.com/langsmith/trace-with-opentelemetry)
- [LangSmith SDK license](https://raw.githubusercontent.com/langchain-ai/langsmith-sdk/main/LICENSE)
- [usagepricing.com: LangSmith July 2026 reprice (reported per-trace rate)](https://www.usagepricing.com/blueprint/activity/langsmith-2026-07-21-lcu-lsu-reprice)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
