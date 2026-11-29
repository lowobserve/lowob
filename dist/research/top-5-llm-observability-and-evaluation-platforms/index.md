# LLM Observability Tools: 5 Platforms Compared on Tracing, Evals, OpenTelemetry and Price

Source: https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-10-20
Function: Operations
Research checked: 2026-11-28

> Summary: Langfuse, LangSmith, Arize, Braintrust and Datadog compared on tracing, evals, OpenTelemetry, self-hosting and list price, plus how to move off OpenAI Evals.

<section id="answer">

**The five LLM observability tools we'd shortlist in November 2026 are Langfuse, LangSmith, Arize (Phoenix and AX), Braintrust and Datadog LLM Observability.** Langfuse is the pick if you must self-host, LangSmith if you build on LangChain, Braintrust if evals are the job, and Datadog if you already pay for Datadog. Arize suits teams that want a free open-source start.

</section>

**IN SHORT:** Pick on three questions: can it run in your environment, can you export every trace in OpenTelemetry format, and what does it cost at your real volume. List prices differ by up to seven times on the same workload. If you're on OpenAI Evals, it has been read-only since October 31 and shuts down November 30, 2026: export now.

This review is based on vendor documentation and public pricing as of November 2026. We haven't run these tools head to head; the "How we'd test it" section says how we would.

## Key facts

| | |
| --- | --- |
| Tools compared | Langfuse, LangSmith, Arize, Braintrust, Datadog |
| Free to self-host | Langfuse core (MIT license), Arize Phoenix |
| Cheapest paid plan | Langfuse Core, $29 a month |
| Lowest priced at our worked volume (600,000 runs a month) | Langfuse Pro, about $705 a month at list price |
| Shortest default retention | LangSmith base traces, 14 days |
| OpenTelemetry GenAI conventions | Still at Development status; moved to their own repository in v1.42.0, June 12, 2026 |
| OpenAI Evals shutdown | November 30, 2026 (notice given June 3, 2026) |
| Prices checked | November 28, 2026 |

## What is LLM observability, and why do you need a tool for it?

LLM observability means recording what your AI application actually did on each request: the prompt, each model call, each tool call, the output, the cost and the time taken. A "trace" is the full record of one request; a "span" is one step inside it. Evals (evaluations) are the other half: scoring whether the output was any good, either on a fixed test set or on live traffic.

You need a dedicated tool because ordinary application monitoring tells you a request was slow, not that the answer was wrong. See [what LLM observability is](https://lowob.com/research/what-is-llm-observability/) and [how it differs from APM](https://lowob.com/research/llm-observability-vs-apm/).

**If you already know this:** the real differences are data location, OpenTelemetry export, and the billing unit (Langfuse: traces, observations and scores; Arize: spans plus GB; Braintrust: GB plus scores; Datadog: LLM spans only; LangSmith: traces plus seats).

## How we ranked them

We weighted four things for a 20 to 500 person company that may face a security review:

| Criterion | Weight | What we looked for |
| --- | --- | --- |
| Self-hosting and data control | 30% | Can it run in your cloud, and on which plan |
| Open standards | 25% | OpenTelemetry (OTel) ingest and export, so you can leave |
| Agent tracing and evals | 25% | Nested tool calls, datasets, LLM-as-judge scoring, human review |
| Price at production volume | 20% | List price at 600,000 agent runs a month |

## LLM observability tools compared

| | Langfuse | LangSmith | Arize (Phoenix / AX) | Braintrust | Datadog LLM Observability |
| --- | --- | --- | --- | --- | --- |
| Best for | Self-hosting, open source | LangChain and LangGraph teams | Free open-source start, ML teams | Eval-first teams | Teams already on Datadog |
| Tracing | Yes; traces, observations, scores | Yes | Yes; Phoenix built on OTel | Yes | Yes; only LLM spans billed |
| Evals | Datasets, experiments, LLM-as-judge | Yes | Yes | Core product; scores billed | Unlimited evals on Free and Pro |
| OpenTelemetry ingest | Yes (Java, Go, custom listed) | Yes, OTLP endpoint | AX described as OTel compliant; Phoenix built on OTel | Yes, OTLP endpoint (US and EU) | Yes, via OTel or HTTP API |
| Self-host | Free (MIT core); Enterprise self-host custom | Enterprise only (self-hosted or hybrid) | Phoenix free; AX Enterprise only | Enterprise only (on-prem or hosted) | Not offered on product page |
| Free tier | 50,000 units, 30-day retention | 1 seat, 5,000 base traces | AX Free: 25,000 spans, 15 days | 1 GB, 10,000 scores, 14 days | 40,000 LLM spans, 15 days |
| Entry paid price | Core $29/mo; Pro $199/mo | Plus $39 per seat/mo | AX Pro $50/mo | Pro $249/mo | Pro $160/mo |
| Retention on paid plan | 90 days (Core); 3 years (Pro) | 14 days base; 180 days extended (extra fee) | 30 days (AX Pro) | 30 days; up to 180 at $0.50/GB/mo | 15 days; add-ons to 30, 60, 90 days |
| Date checked | Nov 28, 2026 | Nov 28, 2026 | Nov 28, 2026 | Nov 28, 2026 | Nov 28, 2026 |

For a deeper cost breakdown, see [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/). For the two most common finalists, see [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/).

## The five, one by one

### 1. Langfuse

**Langfuse is our first pick because its core is open source under the MIT license and free to self-host without limits.** ClickHouse acquired Langfuse on January 16, 2026, and said the core stays fully open source, existing deployments are unaffected, and Langfuse Cloud keeps running.

Cloud overage is graduated: $8 per 100,000 units up to 1 million, $7 to 10 million, $6.50 to 50 million, $6 above. Enterprise ($2,499 a month, yearly) adds audit logs, SCIM and an uptime SLA; a $300 a month Teams add-on gives Pro enterprise SSO.

**The catch:** on self-hosted, audit logs, data retention policies and SCIM are Enterprise features with custom pricing. Free self-host is not the same as audit-ready self-host.

### 2. LangSmith

**LangSmith is the natural choice if your agents are built on LangChain or LangGraph.** It also accepts OpenTelemetry traces over OTLP, including on self-hosted deployments.

Plus includes 10,000 base traces, then pay as you go; the pricing page doesn't state the per-trace rate. Only Enterprise offers self-hosted or hybrid deployment.

**The catch:** base traces are kept 14 days. Extended traces last 180 days for an extra fee the page doesn't list. If your audit cycle is quarterly, budget for extended retention.

### 3. Arize (Phoenix and AX)

**Arize gives you two products: Phoenix, open source and self-hosted, and AX, the managed platform.** Phoenix's README says it's built on OpenTelemetry and deploys with Docker or Kubernetes.

AX Pro includes 50,000 spans and 10 GB, then bills $0.0008 per extra span and $3 per extra GB automatically.

**The catch:** per-span overage adds up fast for agents that make many calls. See the worked example below.

### 4. Braintrust

**Braintrust is built around evaluation: datasets, scorers and experiments first, tracing second.** It takes OpenTelemetry traces through a US or EU OTLP endpoint.

Pro includes 5 GB ($3 per extra GB) and 50,000 scores ($1.50 per extra 1,000), with unlimited users on every plan.

**The catch:** scores are billed. If you score every production trace, scores, not data, drive the bill.

### 5. Datadog LLM Observability

**Datadog makes sense when your infrastructure monitoring already lives there.** It bills only LLM spans; tool, workflow, agent, embedding and retrieval spans are free. It accepts spans via OpenTelemetry or its HTTP API.

**The catch:** the product page makes no self-hosting offer, and on-demand rates above 100,000 spans aren't on the page.

## What does it cost at volume? A worked example

This example uses illustrative volumes, not a customer's. Assume 20,000 agent runs a day (600,000 a month). Each run is one trace with 10 spans, 3 of them model calls, one quality score, and about 20 KB of data.

| Tool and plan | How we counted it | List price per month | Retention |
| --- | --- | --- | --- |
| Langfuse Pro | 12 units per run = 7.2 million units. $199 + 9 × $8 + 62 × $7 | About $705 | 3 years |
| Braintrust Pro | 12 GB and 600,000 scores. $249 + 7 × $3 + 550 × $1.50 | About $1,095 | 30 days |
| Arize AX Pro | 6 million spans, 12 GB. $50 + 5.95 million × $0.0008 + 2 × $3 | About $4,816 | 30 days |
| Datadog Pro | 1.8 million LLM spans; $160 covers 100,000 | Quote needed | 15 days |
| LangSmith Plus | 600,000 traces plus $39 per seat | Quote needed | 14 days |

The billing unit matters more than the headline price: Arize's $50 plan becomes the most expensive here because it charges per span. And retention is part of the price: three years versus 14 days is a bigger gap than the dollars show.

## How do you move off OpenAI's hosted Evals?

**OpenAI gave notice on June 3, 2026 that Evals (the dashboard, API and graders for eval workflows) shuts down on November 30, 2026.** Langfuse's migration guide says existing evals went read-only on October 31, 2026. OpenAI's own recommended replacement is Promptfoo. The Reusable Prompts API (`/v1/prompts`) and Agent Builder shut down the same day.

The urgent part is export: the export scripts need the API, so once it's gone, so is your history. Then rebuild:

1. **Datasets.** Each eval row becomes a dataset item. Prompt inputs go to the input field; grader reference values go to the expected output.
2. **Graders.** String-check and Python graders become code evaluators. Label-model and score-model graders become LLM-as-judge evaluators. Text similarity becomes a library scorer.
3. **Runs.** The prompt template becomes a managed prompt; runs become experiments you can compare side by side.
4. **Production.** Replace evals on stored completions with live evaluators on traces, and gate releases in CI on regressions.

That mapping comes from Langfuse's guide; the same shape works in Braintrust or LangSmith. For a full list of replacements, see [OpenAI Evals alternatives](https://lowob.com/research/openai-evals-alternatives/).

## Where does the OpenTelemetry GenAI standard stand?

**It's usable but not stable.** OpenTelemetry's GenAI semantic conventions (the agreed attribute names, like `gen_ai.*`, for model calls) moved to their own repository in v1.42.0 on June 12, 2026. Dash0's September 2026 guide reports every `gen_ai.*` attribute is still at Development, so names can change between releases without a deprecation window.

Pin your instrumentation versions, test export to a second backend early, and treat "OTel support" in a sales deck as a question. Many teams also route model calls through a gateway that emits traces; see [the best LLM gateways](https://lowob.com/research/best-llm-gateways/).

## Gone, folded in, or left out

- **Humanloop** sunset its platform on September 8, 2025.
- **Helicone** joined Mintlify on March 3, 2026 and stays live in maintenance mode, with security updates, new model support and fixes.
- **Galileo** is now part of Cisco and sold as Splunk Agent Observability.

## How we'd test it

We'd run the same agent against all five for two weeks:

- [ ] Instrument once with OpenTelemetry, send to each backend, note what breaks.
- [ ] Check one multi-step run shows tool calls, cost and human approval on one screen.
- [ ] Run 200 eval cases through one LLM-as-judge scorer.
- [ ] Export all traces and re-import to a second tool.
- [ ] Compare the invoice estimate with our own unit count.

## Verdict by use case

| If you need | Pick | Why |
| --- | --- | --- |
| Data in your own cloud on a budget | Langfuse | MIT core, free self-host, 3-year retention on Pro cloud |
| LangChain or LangGraph agents | LangSmith | Native integration; OTLP ingest too |
| Free open-source start, ML team | Arize Phoenix | Self-hosted, built on OTel; upgrade path to AX |
| Evals as the main job | Braintrust | Eval-first design, unlimited users |
| One pane with your infrastructure | Datadog | Only LLM spans billed; existing dashboards and alerts |

Not for you: if you make fewer than a few thousand model calls a month, the free tiers of Langfuse or Phoenix are enough, and none of the paid plans earns its keep yet.

## What we'd do

1. If you use OpenAI Evals, export everything today. The API shuts down November 30, 2026, and the export scripts need it.
2. Count your real units: traces, spans, model calls and scores per run, and KB per run.
3. Price that volume in two tools' own units, not their headline plan.
4. Instrument with OpenTelemetry, pinned, so switching costs a config change.
5. Set retention to match your audit or review cycle, then confirm the plan covers it.

## Common questions

**What are the best LLM observability tools in 2026?**
Our top five are Langfuse, LangSmith, Arize (Phoenix and AX), Braintrust and Datadog LLM Observability. Langfuse wins if you need to self-host; LangSmith if you build on LangChain or LangGraph; Braintrust if evals are the main job; Datadog if you already run Datadog.

**Which LLM observability tools can I self-host?**
Langfuse's MIT-licensed core and Arize Phoenix are free to self-host. LangSmith, Arize AX and Braintrust offer self-hosted or on-prem deployment only on their Enterprise plans. Datadog's page makes no self-hosting offer.

**How much does Langfuse cost?**
Hobby is free with 50,000 units a month. Core is $29, Pro $199 and Enterprise $2,499 a month, each with 100,000 units, then $8 per 100,000 units, falling to $6 at high volume. Self-hosting the open-source core is free.

**What happens to OpenAI Evals?**
OpenAI gave notice on June 3, 2026 that Evals (dashboard, API and graders) shuts down on November 30, 2026. Export your evals, runs and data while the API still works, then rebuild them as datasets and evaluators elsewhere.

**Is the OpenTelemetry GenAI standard stable?**
No. The GenAI conventions are still at Development status and moved to their own repository in June 2026, so attribute names can change. Pin your instrumentation versions and test export before you rely on it.

**What's the difference between LLM observability and evals?**
Observability records what your app actually did: each trace, model call, tool call, cost and latency. Evals score whether the output was good, on test datasets or on live traffic. Every tool here does both; they differ in which they do best.

**Which LLM observability tool is cheapest at scale?**
In our illustrative example of 600,000 agent runs a month, Langfuse Pro came out cheapest at about $705 a month at list price. Arize AX Pro came out most expensive at about $4,816, because it bills per span. Your result depends on your billing unit, so price your own volume.

**How long do these tools keep my traces?**
It varies a lot. Langfuse Pro keeps data for 3 years, Braintrust Pro and Arize AX Pro for 30 days, Datadog for 15 days by default, and LangSmith base traces for 14 days. Match retention to your audit cycle before you compare prices.

## Next move

Count one day of your agent's traffic in traces, spans and scores, then price it in [our observability pricing comparison](https://lowob.com/research/llm-observability-pricing-compared/). If you're leaving OpenAI Evals, start with [OpenAI Evals alternatives](https://lowob.com/research/openai-evals-alternatives/).

## Changelog

- 2026-11-28: Edited and fact-checked before launch: verified all prices, retention, overage tiers and dates against vendor pages; updated OpenAI Evals wording to reflect read-only status and imminent shutdown; added two FAQs (cheapest at scale, retention) so FAQ and front matter match at 8; added visual direction.
- 2026-11-28: New title; comparison table (tracing, evals, OTel, self-host, price, date checked); section on moving off OpenAI hosted Evals; Arize GB charge added to worked example; Galileo status updated; links to pricing comparison, Langfuse vs LangSmith, gateways and Evals alternatives; FAQ expanded from search queries.
- 2026-11-16: Prices checked.
- 2026-10-20: Published.

## Sources

- [Langfuse: Pricing](https://langfuse.com/pricing)
- [Langfuse: Self-hosted pricing](https://langfuse.com/pricing-self-host)
- [Langfuse: Migrate from OpenAI Evals](https://langfuse.com/resources/engineering/migrate-from-openai-evals)
- [ClickHouse: ClickHouse welcomes Langfuse (Jan 16, 2026)](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability)
- [LangChain: LangSmith pricing](https://www.langchain.com/pricing)
- [LangChain docs: Trace with OpenTelemetry](https://docs.langchain.com/langsmith/trace-with-opentelemetry)
- [Arize: Pricing](https://arize.com/pricing/)
- [Arize docs: AX pricing and usage](https://arize.com/docs/ax/get-started/pricing-and-usage)
- [Arize Phoenix on GitHub](https://github.com/Arize-ai/phoenix)
- [Braintrust: Pricing](https://www.braintrust.dev/pricing)
- [Braintrust docs: Send traces and logs with OpenTelemetry](https://docs.braintrust.dev/integrations/sdk-integrations/opentelemetry/send-traces-and-logs.md)
- [Datadog: LLM Observability](https://www.datadoghq.com/product/llm-observability/)
- [OpenAI: Deprecations](https://developers.openai.com/api/docs/deprecations.md)
- [OpenTelemetry: GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/)
- [OpenTelemetry: semantic-conventions-genai repository](https://github.com/open-telemetry/semantic-conventions-genai)
- [Dash0: OpenTelemetry GenAI semantic conventions explained (Sep 2026)](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained)
- [Humanloop: Changelog](https://humanloop.com/docs/changelog)
- [Helicone: Helicone joins Mintlify (Mar 3, 2026)](https://helicone.ai/blog/joining-mintlify)
- [Splunk: Galileo acquisition](https://www.splunk.com/en_us/about-splunk/acquisitions/galileo.html)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
