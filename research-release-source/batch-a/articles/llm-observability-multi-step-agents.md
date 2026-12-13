---
id: "BA-N02"
title: "LLM observability for multi-step agents: what to trace and why"
slug: "llm-observability-multi-step-agents"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "new"
datePublished: "2026-12-12"
dateModified: "2026-12-12"
canonical_candidate: "https://lowob.com/research/llm-observability-multi-step-agents/"
primary_section: "Strategy"
search_query: "llm observability platforms that support multi-step workflows"
secondary_queries: ["agent observability nested traces", "how to trace multi-step ai agents", "llm observability for agents", "agent loop detection tracing"]
seo_title: "LLM Observability for Multi-Step Agents: What to Trace"
meta_description: "Langfuse, LangSmith, Datadog and Arize AX all show multi-step agent runs as nested traces. What to record per step, how to total cost and how to catch loops."
aeo_question: "What should you trace in a multi-step AI agent, and which LLM observability platforms support nested agent traces?"
ai_summary: "Langfuse, LangSmith, Datadog Agent Observability and Arize AX all support multi-step workflows: each documents nested agent traces and reads OpenTelemetry gen_ai.* spans. Record each run as one trace with an agent span at the root and plan, model (inference) and tool spans nested under it. Roll cost and tokens up from model spans only, since the spec says usage on different span types is not additive, and alert on tool calls or inference calls per run to catch loops."
social_description: "What to record at each step of an AI agent run, how to roll up cost per run, how to catch loops, and which platforms show nested agent traces."
visual_alt: "Two repeated tool calls add 2.4 seconds to an 11.6-second run. Illustrative trace waterfall of one 11.6-second agent run: a plan step, a knowledge-base search, two model calls, three identical lookup_order tool calls in a row (the last two highlighted as a loop), and a final answer."
robots: "index,follow"
language: "en-US"
reading_time: "8-minute read"
pillar: "Strategy"
charts: ["/assets/research/batch-a/llm-observability-multi-step-agents-1.svg"]
related_services: ["lowob SYNAPSE"]
cta_source: "batcha-ba-n02"
---

# LLM observability for multi-step agents: what to trace and why

*By [Chris Wells](https://lowob.com/about/#chris) · Published December 12, 2026 · 8-minute read · Strategy*

<section id="answer">

**Langfuse, LangSmith, Datadog Agent Observability and Arize AX all support multi-step workflows: each documents nested agent traces and reads OpenTelemetry gen_ai.* spans. Trace each agent run as one tree, with an agent span at the root and plan, model and tool spans nested under it. Roll cost and tokens up from the model spans only, and alert when tool calls per run jump, which is how loops show up. Picking the wrong tool is a smaller risk than your own instrumentation leaving steps out.**

</section>

**IN SHORT:** A single model call is easy to log. A multi-step agent is harder, because it plans, calls tools, retries and calls the model again, and any step can fail quietly. For each run, tracing has to tell you what the agent did and in what order, what it cost and whether it got stuck. The OpenTelemetry GenAI conventions give you standard names for each step, so those answers carry over between tools.

## Key facts

| Fact | Detail |
|---|---|
| Standard span types for agents | Internal invoke agent, client invoke agent, create agent, plan, execute tool, plus inference spans for model calls ([OpenTelemetry agent spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md)) |
| Status | Development: names may still change ([OpenTelemetry maturity levels](https://opentelemetry.io/docs/specs/otel/maturity-levels/)) |
| Per-run metrics | gen_ai.invoke_agent.duration, .inference_calls and .tool_calls, new in v0.1.0; calls are counted once regardless of retries ([CHANGELOG](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md)) |
| Token rollups | Span usage attributes are not additive across span types ([CHANGELOG](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md)) |
| Langfuse | Builds an agent graph from observation timing and nesting ([Langfuse](https://langfuse.com/docs/observability/features/agent-graphs)) |
| Datadog | An agent trace is a root agent span with nested LLM, task, tool, embedding, retrieval and workflow spans ([Datadog](https://docs.datadoghq.com/llm_observability/quickstart/terms/)) |
| LangSmith | Threads need session_id or thread_id metadata on every run, or child runs drop out of token and cost totals ([LangSmith](https://docs.langchain.com/langsmith/threads)) |

## Why do multi-step agents need different tracing?

Because the failure is rarely in one call. An agent can return a confident answer after a tool silently failed, or call the same tool five times. It can pick a bad plan in step one and spend the next ten steps on it. A log of model calls shows none of that. A trace does, because it keeps the parent-child structure: which step caused which.

![Two repeated tool calls add 2.4 seconds to an 11.6-second run. Illustrative trace waterfall of one 11.6-second agent run: a plan step, a knowledge-base search, two model calls, three identical lookup_order tool calls in a row (the last two highlighted as a loop), and a final answer.](/assets/research/batch-a/llm-observability-multi-step-agents-1.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** worked example (illustrative timings, not measured)*

In this illustrative run, the agent called lookup_order three times in a row. Each call succeeded on its own. Only the trace shows that the second and third were wasted, adding 2.4 seconds and two tool calls to a run that should have taken about 9 seconds.

## What should you record at each step?

Use one span per step, named with the gen_ai.* conventions, and record the following on each.

**What to record per step in a multi-step agent.** Span types from OpenTelemetry semantic-conventions-genai v0.1.0.

| Span | Record | Why |
|---|---|---|
| Agent (invoke_agent) | Agent name, conversation ID | Group and filter runs |
| Plan | Agent name, child inference span | See the plan the agent chose |
| Inference (chat) | Model, input/output tokens, finish reason | Cost and quality per call |
| Tool (execute_tool) | Tool name, call ID, error type | Find failing or repeated tools |
| Run totals | Inference calls, tool calls, duration | Budgets and loop alerts |
| Feedback | Evaluation result on the span | Tie quality to a step |

*Table: **lowob** RESEARCH. Source: [OpenTelemetry semantic-conventions-genai docs](https://github.com/open-telemetry/semantic-conventions-genai/tree/main/docs/gen-ai); **lowob** worked example*

**Agent span.** gen_ai.invoke_agent.internal, with gen_ai.agent.name and gen_ai.conversation.id. The main branch adds gen_ai.agent.invocation.root to mark the outermost run, but it isn't in v0.1.0, so leave it out until a release includes it. If your code decides the steps rather than the model, use the operation name invoke_workflow.

**Plan span.** gen_ai.plan.internal, only when your instrumentation can reliably tell planning apart from ordinary model calls. The model call that writes the plan should be its child, which lets you see a bad plan before it costs you ten steps.

**Inference spans.** One per model call: gen_ai.request.model, gen_ai.usage.input_tokens and output_tokens, cache and reasoning tokens when non-zero, and gen_ai.response.finish_reasons. A finish reason of length on a mid-run step often explains a broken answer later.

**Tool spans.** gen_ai.execute_tool with gen_ai.tool.name, gen_ai.tool.call.id when the provider gave one, and error.type when the tool failed or returned an error. Arguments and results are opt-in, because they often carry customer data.

**Feedback.** Attach scores as a gen_ai.evaluation.result event on the span being judged, so a bad score points to the step that earned it as well as the run.

For the code, see the [OpenTelemetry for AI agents setup guide](/research/opentelemetry-for-ai-agents-setup-guide/).

## Can you replay an agent run from a trace?

Only if you recorded what went in. A trace with content capture off shows structure, timing, tokens and errors. That's enough to see where a run went wrong. You can't re-run a step from it, because the prompt and tool arguments are missing.

There are two ways to keep inputs without copying customer data across your tracing tool. Set content capture to EVENT_ONLY, so content goes to log events that can have a shorter retention than spans. Or use the spec's upload hooks, which store content elsewhere and put only a reference on the span (gen_ai.input.messages_ref and similar). Either way, decide who can see it first. The piece on [LLM tracing for customer-facing applications](/research/llm-tracing-customer-facing-applications/) covers masking.

## How do you roll up cost and tokens per run?

Sum the inference spans under the run's root, and don't add the agent span's token count on top. The spec says usage attributes on different span types are not additive, so an agent span that reports totals would double-count.

A worked example (illustrative): a run makes three model calls that use 1,200, 2,400 and 3,000 input tokens and 150, 300 and 600 output tokens. The run total is 6,600 input and 1,050 output tokens. If the agent span also reports 6,600 and 1,050 and you add every span, the dashboard shows 13,200 and 2,100, twice the real cost.

Tools differ in how they handle this:

- **Langfuse** stores usage and cost only on generation and embedding observations. It calculates cost from submitted usage and the model name, using price definitions you can override.
- **LangSmith** totals tokens and cost per thread, but only for runs that carry the thread metadata. Set session_id or thread_id on child runs too.
- **Datadog** bills Agent Observability per LLM span ingested, and one agent workflow can produce several. Tool, retrieval and workflow spans are not billed. Its free tier covers up to 40,000 LLM spans a month ([Datadog pricing](https://www.datadoghq.com/pricing/?product=llm-observability)).

Run depth also drives the tracing bill itself. Langfuse counts every observation and score as a billable unit, LangSmith counts one trace per run, and Datadog counts model calls only. A 12-step run is 1 LangSmith trace but 12 or more Langfuse units. [LLM observability pricing compared](/research/llm-observability-pricing-compared/) prices the same run in each unit.

Watch cost per run and ignore cost per call, because a cheaper model that needs three more steps can cost more per answer.

## How do you detect agent loops?

Count calls per run and compare them with your normal range. v0.1.0 added two per-run metrics for this: gen_ai.invoke_agent.tool_calls and gen_ai.invoke_agent.inference_calls. Each logical call is counted once, even if it was retried. Build three checks on them:

1. **Ceiling.** Alert when tool calls per run pass a set number, for example twice your median. If the median run makes 4 tool calls, alert at 8.
2. **Repeats.** Flag a run where the same tool name appears several times in a row. Matching arguments makes this sharper. If argument capture is off, store a hash of the arguments in a custom attribute of your own.
3. **Duration.** gen_ai.invoke_agent.duration buckets now extend to 24 hours, so long-running agents still land in a bucket. Alert on runs far above your normal range.

Set a hard step limit in the agent itself too. Tracing only tells you a loop happened, and it's the limit that stops the bill.

## Which LLM observability platforms handle nested agent traces?

All four tracked here document it, based on vendor documentation as of December 12, 2026. They were not tested hands-on.

| Platform | How it shows agent structure | Reads OTel gen_ai.* |
|---|---|---|
| Langfuse | Observation types including agent, tool, chain and retriever; agent graph inferred from nesting, with aggregated and expanded views | Yes, over OTLP HTTP |
| LangSmith | Child runs inside a trace; threads group multi-turn runs | Yes; gen_ai.tool.name sets the run type to tool |
| Datadog Agent Observability | Span kinds agent, workflow, LLM, tool, task, embedding, retrieval; agent span as root | Yes, conventions v1.37 and later |
| Arize AX | gen_ai.operation.name classifies spans as LLM, embedding, tool, retriever, agent and chain; unclear spans are left unclassified | Yes, native since August 11, 2026 |

**Pick this when:**

- **Langfuse:** you want an agent graph that draws loops as cycles, or you need to self-host.
- **LangSmith:** the agent is built on LangGraph or LangChain and you evaluate multi-turn threads.
- **Datadog Agent Observability:** your services already report to Datadog and the agent makes many tool calls per model call.
- **Arize AX:** you already emit OpenTelemetry gen_ai.* spans and want them ingested without a client-side processor.

None of the four can show a step you didn't instrument, so the instrumentation matters more than which one you pick. For prices, see [LLM observability pricing compared](/research/llm-observability-pricing-compared/). For a wider shortlist, see [LLM observability tools: 10 platforms compared](/research/top-5-llm-observability-and-evaluation-platforms/). For the two most often compared, see [Langfuse vs LangSmith](/research/langfuse-vs-langsmith/).

## What we'd do

1. Instrument one agent end to end: agent span at the root, every tool wrapped, model calls auto-instrumented.
2. Add a dashboard for cost per run and tool calls per run, built from inference spans and the v0.1.0 run metrics.
3. Set an alert on tool calls per run and a hard step limit in code.
4. Keep content off by default, and keep inputs for replay in a separate store with shorter retention.

## Common questions

### What is a multi-step agent trace?

One trace per agent run, with a root agent span and child spans for each plan, model call and tool call, so you can see the order and cause of every step.

### Which LLM observability platforms support multi-step workflows?

Langfuse, LangSmith, Datadog Agent Observability and Arize AX all document nested agent traces and read OpenTelemetry gen_ai.* spans. This is based on vendor documentation as of December 12, 2026, not hands-on tests.

### How do you trace multi-step AI agents?

Open one agent span per run, wrap every tool call in its own span, and let model calls nest under the step that made them. Use the OpenTelemetry gen_ai.* names so any of the four platforms can read the result.

### Should I sum tokens on agent spans and model spans?

No. Sum model (inference) spans only. The spec says usage on different span types is not additive.

### How do I spot an agent stuck in a loop?

Watch tool calls per run, repeated tool names in a row and run duration. Add a hard step limit in the agent.

### Do I need prompt content to debug agents?

Not for most problems. Structure, tokens, finish reasons and errors find the step that failed. You need content to replay a step.

### What is the difference between invoke_agent and invoke_workflow?

invoke_agent means the model drives the steps through tool calls. invoke_workflow means your code defines the steps. Both are recorded on the same internal agent span type.

## Next move

If you want agent tracing, cost-per-run dashboards and loop alerts set up across your tools, [Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batcha-ba-n02). To map the rest of your stack, try the free [stack builder](/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](/contact/?offer=review&source=batcha-ba-n02).

## Related research

- [OpenTelemetry for AI agents: a setup guide](/research/opentelemetry-for-ai-agents-setup-guide/)
- [OpenTelemetry GenAI semantic conventions explained](/research/opentelemetry-genai-semantic-conventions-explained/)
- [LLM observability tools: 10 platforms compared](/research/top-5-llm-observability-and-evaluation-platforms/)
- [LLM observability pricing compared](/research/llm-observability-pricing-compared/)
- [Langfuse vs LangSmith](/research/langfuse-vs-langsmith/)
- [Why AI agent projects fail](/research/why-ai-agent-projects-fail/)
- [LLM tracing for customer-facing applications](/research/llm-tracing-customer-facing-applications/)

## Sources

- [OpenTelemetry: GenAI agent spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md)
- [OpenTelemetry: Execute tool spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md)
- [OpenTelemetry: GenAI spans and content capture](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md)
- [OpenTelemetry semantic-conventions-genai: CHANGELOG (v0.1.0)](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md)
- [OpenTelemetry: maturity levels](https://opentelemetry.io/docs/specs/otel/maturity-levels/)
- [Langfuse: Agent graphs](https://langfuse.com/docs/observability/features/agent-graphs)
- [Langfuse: Observation types](https://langfuse.com/docs/observability/features/observation-types)
- [Langfuse: Token and cost tracking](https://langfuse.com/docs/observability/features/token-and-cost-tracking)
- [LangSmith: Threads](https://docs.langchain.com/langsmith/threads)
- [LangSmith: Trace with OpenTelemetry](https://docs.langchain.com/langsmith/trace-with-opentelemetry)
- [Datadog: Agent Observability terms and concepts](https://docs.datadoghq.com/llm_observability/quickstart/terms/)
- [Datadog: Agent Observability overview](https://docs.datadoghq.com/llm_observability/)
- [Datadog: Agent Observability OpenTelemetry instrumentation](https://docs.datadoghq.com/llm_observability/instrumentation/otel_instrumentation/)
- [Datadog: Pricing](https://www.datadoghq.com/pricing/?product=llm-observability)
- [Arize: Arize AX supports OpenTelemetry GenAI semantic conventions (August 11, 2026)](https://arize.com/blog/arize-ax-opentelemetry-genai-semantic-conventions/)

*Last checked December 12, 2026. Written by Chris Wells, **lowob**.*
