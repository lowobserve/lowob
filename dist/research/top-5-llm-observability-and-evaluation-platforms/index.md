# LLM Observability Tools for 2027: 10 Platforms Compared on Tracing, Evals, OpenTelemetry and Price

Source: https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-10-20
Updated: 2026-12-13
Function: Strategy

> Summary: The best LLM observability tools for 2027: Langfuse, LangSmith, Arize, Braintrust and Datadog, compared on self-hosting, OpenTelemetry, evals and Dec 12 prices.

<section id="answer">

**The five LLM observability tools worth shortlisting for 2027 are Langfuse, LangSmith, Arize, Braintrust and Datadog. Pick Langfuse to self-host or keep long history cheaply, LangSmith if you build on LangChain or LangGraph, Arize to start open source, Braintrust if evals drive your work, and Datadog if you already pay for it.**

</section>

**IN SHORT:** All five trace model calls, run evaluations and accept OpenTelemetry data, so features rarely decide it. What decides it is where the data lives, what the vendor counts as a billable unit and how long it keeps your traces. Prices below were checked on December 12, 2026. Five more tools, ranked six to ten, cover narrower needs.

What would your workload cost? The [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) prices six tools at three volumes.

## Key facts

| Fact | Detail |
|---|---|
| Cheapest paid plan | Langfuse Core, $29 a month, unlimited users ([Langfuse](https://langfuse.com/pricing)) |
| Free self-hosting | Langfuse core is MIT-licensed and free to self-host ([Langfuse](https://langfuse.com/pricing-self-host)) |
| LangSmith entry price | Plus is $39 per seat a month with 10k base traces ([LangChain](https://www.langchain.com/pricing)) |
| Datadog entry price | Pro is $160 a month on annual terms, 100k LLM spans ([Datadog](https://www.datadoghq.com/pricing/?product=llm-observability)) |
| Braintrust entry price | Pro is $249 a month with 100 credits, 5 GB, 50k scores ([Braintrust](https://www.braintrust.dev/pricing)) |
| Arize entry price | AX Pro is $50 a month with 50k spans and 10 GB ([Arize](https://arize.com/pricing/)) |
| Shortest and longest list retention | LangSmith base traces and Braintrust Starter, 14 days; Langfuse Pro, 3 years ([LangChain](https://www.langchain.com/pricing), [Braintrust](https://www.braintrust.dev/pricing), [Langfuse](https://langfuse.com/pricing)) |
| Ownership changes in 2026 | ClickHouse acquired Langfuse (Jan 16); Dynatrace completed its Arize acquisition (Oct 1) ([Langfuse](https://langfuse.com/blog/joining-clickhouse), [Dynatrace](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize)) |
| Standard status | OpenTelemetry GenAI conventions are still Development status ([OpenTelemetry](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md)) |

## What changed since November 28

- **Braintrust added credits.** Every plan now includes Braintrust credits (10 on Starter, 100 on Pro), then $1 per credit. Credits pay for Loop, Patterns and features that use built-in models, even when you bring your own provider key ([Braintrust](https://www.braintrust.dev/pricing)).
- **LangSmith Developer is free for new users through December 31.** The page doesn't say what changes after that date. LangSmith also now prices add-ons in a new unit, the LSU (LangChain Standard Unit, $1.00 each), used for Agent Server compute, sandboxes, Tuned Evaluators and Fleet ([LangChain](https://www.langchain.com/pricing)).
- **Langfuse plan cards no longer show volume tiers.** They now say "$8/100k units. Lower with volume." The FAQ lower on the same page still lists graduated rates of $8, $7, $6.50 and $6 per 100k. This comparison prices at $8 as an upper bound.
- **Arize's pricing page has no overage rates.** Arize's docs list $0.0008 per extra span and $3 per extra GB on AX Pro, billed automatically ([Arize docs](https://arize.com/docs/ax/get-started/pricing-and-usage)). The pricing page does not repeat them, so confirm the rate before you rely on it.
- **Datadog renamed the product.** LLM Observability is now sold as Agent Observability. The prices did not change. The pricing URL still uses the old name.
- **Langfuse launched trace evaluations (beta) on December 4.** They score a whole trace, such as "did the agent solve the task" ([Langfuse changelog](https://langfuse.com/changelog/2026-12-04-trace-evaluations-beta)).

## What is LLM observability?

LLM observability means recording what your AI application did on every request, so you can debug it, measure quality and control cost. The core record is a **trace**: one end-to-end run, such as a user question that triggers three model calls and two tool calls. Each step inside a trace is a **span** (some vendors call it an observation). **Evals** are automated or human scores attached to traces, for example "was the answer grounded in the retrieved documents."

A plain log shows that a request happened. An observability tool shows the prompt, the answer, the tokens, the latency of each step and the score, so you can find which step broke.

Vendors also call this an LLM observability platform or an LLM monitoring platform. The terms overlap. Monitoring usually means dashboards and alerts on cost, latency and error rates. Observability adds the full trace behind each number, so you can open the one request that went wrong.

## How do the top five compare?

**Top five LLM observability tools: what each one offers.** Cloud plans as listed on vendor pricing pages and docs, checked December 12, 2026.

| Tool | Self-host | OTel ingest | Evals | Free tier | Published overage |
|---|---|---|---|---|---|
| Langfuse | Free (MIT) | OTLP/HTTP | Yes | 50k units | $8 per 100k |
| LangSmith | Enterprise only | Yes | Yes | 5k traces | Not shown |
| Arize AX | Ent. / Phoenix OSS | GenAI native | Yes | 25k spans | Not on page |
| Braintrust | Enterprise only | OTLP/HTTP | Yes | 10k scores | Credits, GB, scores |
| Datadog | No | Yes | Yes | 40k LLM spans | $3.50 per 10k |

*Table: **lowob** RESEARCH. Source: Langfuse, LangChain, Arize, Braintrust and Datadog pricing pages and docs, December 12, 2026.*

### 1. Langfuse: best for self-hosting and long retention

Langfuse's core is MIT-licensed and free to self-host. In the cloud, Hobby is free with 50k units a month, 30 days of data access and 2 users. Core is $29 a month with 100k units, 90 days and unlimited users. Pro is $199 a month with 3 years of data access and retention management. Enterprise is $2,499 a month. A unit is any trace, observation, score or facet result. Extra units cost $8 per 100k, lower with volume. A Teams add-on ($300 a month, on Pro only) adds enterprise SSO, fine-grained access control and a dedicated support channel ([Langfuse](https://langfuse.com/pricing)).

Langfuse accepts OpenTelemetry over HTTP at `/api/public/otel` and maps the GenAI conventions to its own data model ([Langfuse](https://langfuse.com/integrations/native/opentelemetry)). ClickHouse acquired the company on January 16, 2026. Langfuse said it stays open source and self-hostable, with no planned license change ([Langfuse](https://langfuse.com/blog/joining-clickhouse)).

Pick Langfuse when traces must stay in your network, many people need access, or you need more than 90 days of history.

On Langfuse Cloud, legacy trace-level LLM-as-a-judge evaluators stopped producing results at the v4 cutover on November 16, 2026. The replacements are observation-level evaluators and the new trace evaluations ([Langfuse](https://langfuse.com/faq/all/llm-as-a-judge-migration)).

### 2. LangSmith: best for LangChain and LangGraph teams

LangSmith comes from the LangChain team. Developer is $0 for 1 seat and 5k base traces, free for new users through December 31. Plus is $39 per seat a month with 10k base traces and one free small serverless Agent Server. Enterprise is custom and the only plan that can be self-hosted. Base traces keep 14 days; extended traces keep 180 days for an extra fee the page doesn't state. Usage beyond the allowance is "pay as you go" ([LangChain](https://www.langchain.com/pricing)).

The per-trace overage rate isn't on the pricing page. A third-party tracker reported $5.00 per 1,000 traces (0.005 LSU each) after a July 2026 reprice ([UsagePricing](https://www.usagepricing.com/blueprint/activity/langsmith-2026-07-21-lcu-lsu-reprice)), and LangChain hasn't confirmed it. LangSmith accepts OpenTelemetry traces ([LangSmith docs](https://docs.langchain.com/langsmith/trace-with-opentelemetry)).

Pick LangSmith when the app is built on LangChain or LangGraph, few people need seats, and you want to host agents on the same platform.

One cost to check first: online evaluators extend trace retention by default, which can move traces into the paid extended tier. You can opt out per evaluator, and a sampling rate limits how many runs get scored ([LangSmith docs](https://docs.langchain.com/langsmith/online-evaluations)).

### 3. Arize (Phoenix and AX): best for starting open source

Phoenix is Arize's open-source, local-first tool for tracing and evals. AX is the hosted product: Free has 25k spans, 1 GB and 15 days; Pro is $50 a month with 50k spans, 10 GB and 30 days; Enterprise is custom and can be self-hosted ([Arize](https://arize.com/pricing/)). AX announced native ingestion of OpenTelemetry GenAI conventions on August 11, 2026 ([Arize](https://arize.com/blog/arize-ax-opentelemetry-genai-semantic-conventions/)).

Arize makes sense if you want to start on open-source Phoenix at no license cost and move to a hosted plan later. Price that hosted plan carefully, because the pricing page lists no overage rates. Arize's docs list extra spans on Pro at $0.0008 each, which is $80 per 100k, plus $3 per extra GB ([Arize docs](https://arize.com/docs/ax/get-started/pricing-and-usage)). That is about ten times Langfuse's list rate per unit, so Pro suits low volume and Enterprise quotes take over above it. Dynatrace completed its acquisition of Arize on October 1, 2026, and said Arize will keep supporting both Phoenix and AX ([Dynatrace](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize)).

### 4. Braintrust: best for eval-heavy teams

Braintrust is built around experiments and scoring. Starter is $0 with 10 credits, 1 GB of processed data, 10k scores and 14 days, then $1 per credit, $4 per GB and $2.50 per 1,000 scores. Pro is $249 a month with 100 credits, 5 GB, 50k scores and 30 days, extendable to 180 days at $0.50 per GB a month. Users are unlimited on every plan. Self-hosting is an Enterprise option ([Braintrust](https://www.braintrust.dev/pricing)). It accepts OpenTelemetry over HTTP ([Braintrust docs](https://docs.braintrust.dev/integrations/sdk-integrations/opentelemetry/send-traces-and-logs)).

Braintrust suits teams where experiments and scoring are the daily work and many people need access without a per-seat fee. It gets expensive if you score every production trace, because scores are a priced unit ($1.50 per 1,000 on Pro, after the 50k included). Scoring 600,000 runs once each costs about $825 a month in scores alone. On Pro, extra data is $3 per GB and extra credits are $1 each. Qualifying startups can get Pro free for 6 to 12 months.

### 5. Datadog Agent Observability: best if you already run Datadog

Datadog's Free tier covers up to 40k LLM spans a month with 15-day retention. Pro is $160 a month on annual terms ($200 month-to-month, $240 on-demand) with 100k LLM spans. Extra spans cost $3.50 per 10k on annual terms. Retention add-ons run $6.50, $8 and $9 per 10k spans a month for 30, 60 and 90 days ([Datadog](https://www.datadoghq.com/pricing/?product=llm-observability)).

Datadog bills only LLM spans, meaning calls to a model provider. Tool, retrieval and workflow spans are tracked but not billed. That makes it cheap for tool-heavy agents. It accepts OpenTelemetry traces that follow version 1.37 or later of the GenAI conventions. Frameworks that used to emit an older version need `OTEL_SEMCONV_STABILITY_OPT_IN=gen_ai_latest_experimental` set ([Datadog docs](https://docs.datadoghq.com/llm_observability/instrumentation/otel_instrumentation/)).

Datadog is the pick when your services already report to it and you want LLM traces next to the rest of your monitoring. It won't work if traces have to stay on your own servers, because there is no self-hosted option, and 15 days is short for production agents. Keeping 90 days costs $9 per 10k LLM spans a month, more than twice the $3.50 it costs to ingest them.

## What do LLM observability tools cost at volume?

Each vendor counts a different thing, so the same workload gets a different bill from each one. The chart below prices three plans at 100k, 1M and 10M units or spans. Langfuse counts every trace, observation and score. Datadog counts model calls only. A tool-heavy agent might create 12 Langfuse units but only 3 Datadog spans per run, so compare on your own run shape.

![At 10M units or spans Langfuse Core lists $821, Datadog $3,625. Grouped bar chart of monthly list cost for Langfuse Core, Langfuse Pro and Datadog Pro annual at 100K, 1M and 10M units or spans](https://lowob.com/assets/research/batch-a/top-5-llm-observability-and-evaluation-platforms-2.svg)

*Chart: **lowob** RESEARCH. Source: **lowob** worked example from Langfuse and Datadog pricing pages, December 12, 2026. Illustrative: Langfuse priced at $8 per 100k units (upper bound); Datadog at $160 including 100k LLM spans plus $3.50 per 10k.* [Link to this chart](#figure-1)

At 10M, Langfuse Core lists at about $821 and Datadog Pro at about $3,625. But 10M Langfuse units might be only 2.5M Datadog spans for the same agent, which lists at about $1,000 (assuming 12 units and 3 LLM calls per run). The full worked examples, including LangSmith, Arize and Braintrust, are in [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/).

[**LLM observability cost calculator** See what each of these tools would cost for your own runs, spans and seats.](https://lowob.com/research/llm-observability-cost-calculator/)

## What about tools six to ten?

| Rank | Tool | Best for | Price signal |
|---|---|---|---|
| 6 | Comet Opik | Open source with a cheap hosted option | Apache 2.0, free to self-host; free cloud 25k spans; Pro $19 a month with 100k spans, then $5 per 100k |
| 7 | MLflow | Teams already on MLflow or Databricks | Open source, free to self-host |
| 8 | Pydantic Logfire | Python teams using Pydantic | Personal free with 10M records; Team $49 a month, then $2 per 1M records |
| 9 | W&B Weave | Teams already on Weights & Biases | Pro from $60 a month with 1.5 GB of Weave ingestion |
| 10 | HoneyHive | Small teams wanting a free hosted start | Developer free: 10k events, 30 days, 5 users; the only other plan is custom Enterprise |

Sources: [Opik on GitHub](https://github.com/comet-ml/opik), [Comet pricing](https://www.comet.com/site/pricing/), [Pydantic pricing](https://pydantic.dev/pricing), [CoreWeave Forge pricing](https://www.coreweave.com/forge-pricing) and [HoneyHive](https://www.honeyhive.ai/pricing), checked December 12, 2026. Weights & Biases pricing now sits on CoreWeave's Forge pricing page. MLflow was not rechecked for this update.

**Gone or folded in:**

- **Humanloop** sunset its platform after the team joined Anthropic ([Humanloop](https://humanloop.com/)).
- **Helicone** was acquired by Mintlify on March 3, 2026 and put in maintenance mode, with security fixes and new model support but no shutdown date ([Helicone](https://www.helicone.ai/blog/joining-mintlify)). It was then sold on to Experiential Labs on December 6, 2026 (reported by [Dealroom](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/)). Existing URLs, keys and SDKs keep working during the migration.
- **Galileo** was acquired by Cisco and is now sold as Splunk Agent Observability ([Splunk](https://www.splunk.com/en_us/about-splunk/acquisitions/galileo.html)).
- **OpenAI Evals** shut down on November 30, 2026. The shutdown covered the Evals API and dashboard, datasets, the prompt optimizer and graders. OpenAI points users to Promptfoo ([OpenAI](https://developers.openai.com/api/docs/deprecations)).

## Which LLM observability tool fits your team?

**Which LLM observability tool fits.** A starting shortlist by situation, based on list pricing and published features, Dec 12, 2026.

| If your team... | Start with | Why |
|---|---|---|
| Must keep traces in-house | Langfuse (self-host) | MIT core, free to self-host; you run the infra |
| Builds on LangChain or LangGraph | LangSmith Plus | Native tracing; get the overage rate in writing |
| Already pays for Datadog | Datadog Pro | Bills LLM calls only; tool spans are free |
| Lives in evals and experiments | Braintrust Pro | Unlimited users; scores are a priced unit |
| Wants open source first, cloud later | Arize Phoenix, then AX | Phoenix is free; AX Pro is $50 a month |
| Needs long history on a budget | Langfuse Pro | 3 years of data access at $199 a month |

*Table: **lowob** RESEARCH. Source: **lowob** analysis of vendor pricing pages, December 12, 2026.*

- **B2B SaaS with customer data in traces:** start with Langfuse self-hosted or an Enterprise plan with masking. Langfuse masks on the client on every plan. Masking at ingestion is for self-hosted deployments and needs an Enterprise license ([Langfuse docs](https://langfuse.com/docs/observability/features/masking), [self-hosted masking](https://langfuse.com/self-hosting/security/data-masking)). LangSmith has `LANGSMITH_HIDE_INPUTS` and `LANGSMITH_HIDE_OUTPUTS` plus rule-based masking. On November 17, 2026 it added controls over who can see trace content, on Enterprise plans only ([LangChain](https://langchain.com/blog/protect-sensitive-data-in-your-traces-new-controls-in-langsmith)).
- **Small team, low volume:** Langfuse Core at $29 flat or a free tier. Free tiers keep data 14 to 30 days.
- **Tool-heavy agents at high volume:** Datadog bills model calls only, so price it against Langfuse on your own run shape. Add Datadog's retention fee if you need more than 15 days.
- **Large team:** per-seat pricing grows with headcount. LangSmith Plus costs $390 a month for 10 people before usage. Langfuse, Braintrust and Arize don't charge per user. See [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/).

## How should you trace multi-step agents and customer-facing apps?

**Multi-step agents** need a span tree, with each plan, model call and tool call as its own span under one trace. A flat log can't show which step failed or what it cost. The OpenTelemetry GenAI conventions now define agent, plan and tool spans, but they are still Development status, so pin your versions. The guide to [LLM observability for multi-step agents](https://lowob.com/research/llm-observability-multi-step-agents/) covers span design and which platforms show agent graphs well.

**Customer-facing applications** add two needs: masking personal data before it leaves your service, and sampling so evals don't score every conversation. The guide to [LLM tracing for customer-facing applications](https://lowob.com/research/llm-tracing-customer-facing-applications/) covers both.

Instrument with OpenTelemetry where you can, whichever tool you pick. All five accept it, so switching vendors later means changing an endpoint and leaving your code alone. See [OpenTelemetry GenAI semantic conventions explained](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/) and the [OpenTelemetry for AI agents setup guide](https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/).

## What **lowob** would do

1. Write down one real run: traces, spans, model calls, scores and payload size. Price it at each shortlisted vendor at today's volume and at 10x.
2. Decide retention first. For production agents, plan on at least 90 days, and price it.
3. Instrument with OpenTelemetry so the backend is replaceable.
4. Run two vendors side by side for two weeks on the same traces before you sign anything annual.
5. Get any overage rate that is missing from the pricing page (LangSmith, Arize) in writing.

## Common questions

### What are the best LLM observability tools?

No one tool is best for everyone. Langfuse leads for self-hosting and long retention, LangSmith for LangChain users, Braintrust for evals, Datadog for existing Datadog shops and Arize for open source first.

### Which LLM observability tools are open source?

Langfuse (MIT core), Arize Phoenix, Comet Opik (Apache 2.0) and MLflow. LangSmith, Braintrust and Datadog are proprietary. LangSmith and Braintrust offer self-hosting on Enterprise plans, and Datadog doesn't offer it at all.

### Do LLM observability tools support OpenTelemetry?

Yes. Langfuse, LangSmith, Arize AX, Braintrust and Datadog all accept OpenTelemetry traces. The GenAI conventions are still Development status, so attribute names can change. Pin the convention version your instrumentation emits.

### What is the cheapest LLM observability platform?

Free tiers cost nothing but keep data 14 to 30 days. The cheapest paid plan is Langfuse Core at $29 a month with unlimited users. Self-hosted Langfuse has no license fee, but you pay for infrastructure and upkeep.

### What is an LLM monitoring platform?

It's the same category under another name. An LLM monitoring platform tracks cost, latency, errors and quality scores for model calls in production. The ten tools here all do that, and the top five also keep the full trace behind each number.

### What is the difference between LLM observability and LLM evaluation?

Observability records what happened on each request. Evaluation scores whether it was good. Most platforms now do both, but they price them differently. Braintrust charges per score, and Langfuse counts each score as a billable unit.

### Is Datadog LLM Observability the same as Agent Observability?

Yes. Datadog now sells the product as Agent Observability, with the same prices.

### What is the best LLM observability tool for B2B SaaS?

If traces hold customer data, put masking and hosting first. Langfuse self-hosted keeps data in your network. LangSmith's controls over who sees trace content are on Enterprise plans. Otherwise pick by billing unit and retention. The guide to [LLM tracing for customer-facing applications](https://lowob.com/research/llm-tracing-customer-facing-applications/) covers what to log and what to redact.

In this series · LLM observability

- [What Is LLM Observability?](https://lowob.com/research/what-is-llm-observability/) Definition hub
- [What Are Traces and Spans in LLM Applications?](https://lowob.com/research/what-are-traces-and-spans-in-llm-apps/) Concepts
- [LLM Observability vs Application Monitoring](https://lowob.com/research/llm-observability-vs-apm/) Comparison with APM
- [LLM Observability Pricing Compared (November 2026)](https://lowob.com/research/llm-observability-pricing-compared/) Pricing
- [Langfuse vs LangSmith for 2027: Pricing, Self-Hosting, Evals and a Verdict](https://lowob.com/research/langfuse-vs-langsmith/) Head-to-head
- [OpenTelemetry GenAI Semantic Conventions](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/) Standard reference
- [OpenAI Evals Alternatives: 5 Eval Platforms to Move To](https://lowob.com/research/openai-evals-alternatives/) Eval alternatives

## Next move

Picking an observability stack is one layer of a bigger AI stack decision. **lowob** SYNAPSE maps the stack, prices it at your volume and sets the order of work. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batcha-ba-r01), or build a free shortlist first with the [stack builder](https://lowob.com/synapse/stack/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batcha-ba-r01)

Building a tool that belongs here? [Suggest it for review](https://lowob.com/contact/?offer=review&source=batcha-ba-r01).

## Sources

- [Langfuse pricing](https://langfuse.com/pricing)
- [Langfuse self-hosting pricing](https://langfuse.com/pricing-self-host)
- [Langfuse OpenTelemetry integration](https://langfuse.com/integrations/native/opentelemetry)
- [Langfuse: upgrade trace-level evaluators](https://langfuse.com/faq/all/llm-as-a-judge-migration)
- [Langfuse changelog: trace evaluations beta](https://langfuse.com/changelog/2026-12-04-trace-evaluations-beta)
- [Langfuse masking docs](https://langfuse.com/docs/observability/features/masking)
- [Langfuse self-hosted data masking](https://langfuse.com/self-hosting/security/data-masking)
- [Langfuse: joining ClickHouse](https://langfuse.com/blog/joining-clickhouse)
- [LangChain pricing (LangSmith)](https://www.langchain.com/pricing)
- [LangSmith: trace with OpenTelemetry](https://docs.langchain.com/langsmith/trace-with-opentelemetry)
- [LangSmith: online evaluations](https://docs.langchain.com/langsmith/online-evaluations)
- [LangChain: new controls for sensitive data in traces](https://langchain.com/blog/protect-sensitive-data-in-your-traces-new-controls-in-langsmith)
- [UsagePricing: LangSmith reprice, July 21, 2026](https://www.usagepricing.com/blueprint/activity/langsmith-2026-07-21-lcu-lsu-reprice)
- [Arize pricing](https://arize.com/pricing/)
- [Arize docs: pricing and usage](https://arize.com/docs/ax/get-started/pricing-and-usage)
- [Arize AX OpenTelemetry GenAI announcement](https://arize.com/blog/arize-ax-opentelemetry-genai-semantic-conventions/)
- [Dynatrace completes acquisition of Arize](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize)
- [Braintrust pricing](https://www.braintrust.dev/pricing)
- [Braintrust OpenTelemetry docs](https://docs.braintrust.dev/integrations/sdk-integrations/opentelemetry/send-traces-and-logs)
- [Datadog pricing: Agent Observability](https://www.datadoghq.com/pricing/?product=llm-observability)
- [Datadog OpenTelemetry instrumentation](https://docs.datadoghq.com/llm_observability/instrumentation/otel_instrumentation/)
- [Comet Opik on GitHub](https://github.com/comet-ml/opik)
- [Comet pricing (Opik)](https://www.comet.com/site/pricing/)
- [Pydantic pricing (Logfire)](https://pydantic.dev/pricing)
- [CoreWeave Forge pricing (W&B Weave)](https://www.coreweave.com/forge-pricing)
- [HoneyHive pricing](https://www.honeyhive.ai/pricing)
- [Humanloop](https://humanloop.com/)
- [Helicone: joining Mintlify](https://www.helicone.ai/blog/joining-mintlify)
- [Dealroom: Experiential Labs acquires Helicone (December 2026)](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/)
- [Splunk: Galileo acquisition](https://www.splunk.com/en_us/about-splunk/acquisitions/galileo.html)
- [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations)
- [OpenTelemetry: GenAI spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md)

*Last checked December 12, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- December 13, 2026: Helicone was sold on to Experiential Labs on December 6, 2026 (reported by Dealroom), after Mintlify bought it on March 3, 2026. Braintrust Starter overage rates added and the Pro overage rates labeled as Pro, per braintrust.dev/pricing read December 13, 2026.
- December 12, 2026: Rebuilt for 2027. Rechecked all top-five prices. Added "What changed since November 28" (Braintrust credits, LangSmith Developer free through December 31 and the LSU unit, Langfuse plan cards without volume tiers, Arize overage not on its pricing page, Datadog renamed to Agent Observability, Langfuse trace evaluations). Added a capability matrix, a cost-at-volume chart, a fit table, notes on multi-step agents and customer-facing tracing, and HoneyHive details from its pricing page. Corrected the Datadog OpenTelemetry setup note, the Langfuse and LangSmith plan limits on masking and access controls, and the notes on tools six to ten and retired tools; added source links for each ownership change.
- December 9, 2026: Refocused for 2027 planning; checked tools six to ten.
- November 28, 2026: Fact-checked prices, added a 600,000-run worked example and the OpenAI Evals shutdown note.
- October 20, 2026: First published as a top-five list.

## Related research

- [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/)
- [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/)
- [LLM observability for multi-step agents](https://lowob.com/research/llm-observability-multi-step-agents/)
- [LLM tracing for customer-facing applications](https://lowob.com/research/llm-tracing-customer-facing-applications/)
- [OpenTelemetry for AI agents: setup guide](https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/)
