# LLM observability for multi-step agents: what to trace and why

Source: https://lowob.com/research/llm-observability-multi-step-agents/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-12
Updated: 2026-12-23
Function: Strategy

> Summary: Langfuse, LangSmith, Datadog and Arize AX all show multi-step agent runs as nested traces. What to record per step, how to total cost and how to catch loops.

**Langfuse, LangSmith, Datadog Agent Observability and Arize AX all support multi-step workflows: each documents nested agent traces and reads OpenTelemetry gen_ai.* spans. Trace each agent run as one tree, with an agent span at the root and plan, model and tool spans nested under it. Roll cost and tokens up from the model spans only, and alert when tool calls per run jump, which is how loops show up. Picking the wrong tool is a smaller risk than your own instrumentation leaving steps out.**

**IN SHORT:** Logging a single model call is easy, but a multi-step agent is harder because it plans, calls tools, retries and calls the model again, and any step can fail quietly. For each run, tracing has to tell you what the agent did and in what order, what it cost and whether it got stuck. The OpenTelemetry GenAI conventions give you standard names for each step, so those answers carry over between tools.

## Key facts

| Fact | Detail |
| --- | --- |
| Standard span types for agents | Internal invoke agent, client invoke agent, create agent, plan, execute tool, plus inference spans for model calls ([OpenTelemetry agent spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md)) |
| Status | Development: names may still change ([OpenTelemetry maturity levels](https://opentelemetry.io/docs/specs/otel/maturity-levels/)) |
| Per-run metrics | gen_ai.invoke_agent.duration, .inference_calls and .tool_calls, new in v0.1.0; calls are counted once regardless of retries ([CHANGELOG](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md)) |
| Token rollups | Span usage attributes are not additive across span types ([CHANGELOG](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md)) |
| Langfuse | Builds an agent graph from observation timing and nesting ([Langfuse](https://langfuse.com/docs/observability/features/agent-graphs)) |
| Datadog | An agent trace is a root agent span with nested LLM, task, tool, embedding, retrieval and workflow spans ([Datadog](https://docs.datadoghq.com/llm_observability/quickstart/terms/)) |
| LangSmith | Threads need session_id or thread_id metadata on every run, or child runs drop out of token and cost totals ([LangSmith](https://docs.langchain.com/langsmith/threads)) |

## Why do multi-step agents need different tracing?

Because the failure is rarely in one call. An agent can return a confident answer after a tool has silently failed, or call the same tool five times, or pick a bad plan in step one and spend the next ten steps on it. A log of model calls shows none of that, while a trace does, because it keeps the parent-child structure of which step caused which.

![Two repeated tool calls add 2.4 seconds to an 11.6-second run. Illustrative trace waterfall of one 11.6-second agent run: a plan step, a knowledge-base search, two model calls, three identical lookup_order tool calls in a row (the last two highlighted as a loop), and a final answer.](https://lowob.com/assets/research/batch-a/llm-observability-multi-step-agents-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example (illustrative timings, not measured)*

In this illustrative run, the agent called lookup_order three times in a row and each call succeeded on its own. You'd only know from the trace that the second and third were wasted, adding 2.4 seconds and two tool calls to a run that should have taken about 9 seconds.

## What should you record at each step?

Use one span per step, named with the gen_ai.* conventions, and record the following on each.

**What to record per step in a multi-step agent.** Span types from OpenTelemetry semantic-conventions-genai v0.1.0.

| Span | Record | Why |
| --- | --- | --- |
| Agent (invoke_agent) | Agent name, conversation ID | Group and filter runs |
| Plan | Agent name, child inference span | See the plan the agent chose |
| Inference (chat) | Model, input/output tokens, finish reason | Cost and quality per call |
| Tool (execute_tool) | Tool name, call ID, error type | Find failing or repeated tools |
| Run totals | Inference calls, tool calls, duration | Budgets and loop alerts |
| Feedback | Evaluation result on the span | Tie quality to a step |

*Table:* ***lowob*** *RESEARCH. Source: [OpenTelemetry semantic-conventions-genai docs](https://github.com/open-telemetry/semantic-conventions-genai/tree/main/docs/gen-ai);* ***lowob*** *worked example*

**Agent span.** Use gen_ai.invoke_agent.internal, with gen_ai.agent.name and gen_ai.conversation.id. The main branch also adds gen_ai.agent.invocation.root to mark the outermost run, but it isn't in v0.1.0, so leave it out until a release includes it. If your code decides the steps rather than the model, use the operation name invoke_workflow.

**Plan span.** Add gen_ai.plan.internal only when your instrumentation can reliably tell planning apart from ordinary model calls. The model call that writes the plan should be its child, which lets you see a bad plan before it costs you ten steps.

**Inference spans.** You want one per model call, carrying gen_ai.request.model, gen_ai.usage.input_tokens and output_tokens, cache and reasoning tokens when non-zero, and gen_ai.response.finish_reasons. A finish reason of length on a mid-run step often explains a broken answer later.

**Tool spans.** Each one is gen_ai.execute_tool with gen_ai.tool.name, gen_ai.tool.call.id when the provider gave one, and error.type when the tool failed or returned an error. Arguments and results are opt-in, because they often carry customer data.

**Feedback.** Attach scores as a gen_ai.evaluation.result event on the span being judged, so a bad score points to the step that earned it as well as the run.

For the code, see the [OpenTelemetry for AI agents setup guide](https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/).

## Can you replay an agent run from a trace?

Only if you recorded what went in. With content capture off, a trace still shows structure, timing, tokens and errors, which is enough to see where a run went wrong, but you can't re-run a step from it because the prompt and tool arguments are missing.

If you want to keep inputs without copying customer data across your tracing tool, there are two ways to do it. You can set content capture to EVENT_ONLY, so content goes to log events that can have a shorter retention than spans, or you can use the spec's upload hooks, which store content elsewhere and put only a reference on the span (gen_ai.input.messages_ref and similar). Either way, decide who can see it first. The piece on [LLM tracing for customer-facing applications](https://lowob.com/research/llm-tracing-customer-facing-applications/) covers masking.

## How do you roll up cost and tokens per run?

Add up the inference spans under the run's root, and don't put the agent span's token count on top. The spec says usage attributes on different span types are not additive, so an agent span that reports totals would double-count.

A worked example (illustrative): a run makes three model calls that use 1,200, 2,400 and 3,000 input tokens and 150, 300 and 600 output tokens. The run total is 6,600 input and 1,050 output tokens. If the agent span also reports 6,600 and 1,050 and you add every span, the dashboard shows 13,200 and 2,100, twice the real cost.

The tools don't all handle this the same way:

- **Langfuse** stores usage and cost only on generation and embedding observations. It calculates cost from submitted usage and the model name, using price definitions you can override.
- **LangSmith** totals tokens and cost per thread, but only for runs that carry the thread metadata. Set session_id or thread_id on child runs too.
- **Datadog** bills Agent Observability per LLM span ingested, and one agent workflow can produce several. Tool, retrieval and workflow spans are not billed. Its free tier covers up to 40,000 LLM spans a month ([Datadog pricing](https://www.datadoghq.com/pricing/?product=llm-observability)).

How deep a run goes also drives the tracing bill itself, and each tool counts it differently. Langfuse counts every trace, observation and score as a billable unit, LangSmith counts one trace per run, and Datadog counts model calls only, so a 12-step run is 1 LangSmith trace but at least 13 Langfuse units (the trace plus its 12 steps). [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/) prices the same run in each unit.

The number to watch is cost per run rather than cost per call, because a cheaper model that needs three more steps can cost more per answer.

## How do you detect agent loops?

Count the calls in each run and compare them with your normal range. v0.1.0 added two per-run metrics for this, gen_ai.invoke_agent.tool_calls and gen_ai.invoke_agent.inference_calls, and each logical call is counted once even if it was retried. You can build three checks on them:

1. **Ceiling.** Alert when tool calls per run pass a set number, for example twice your median. If the median run makes 4 tool calls, alert at 8.
2. **Repeats.** Flag a run where the same tool name appears several times in a row, and match on arguments too if you want it sharper. If argument capture is off, store a hash of the arguments in a custom attribute of your own.
3. **Duration.** gen_ai.invoke_agent.duration buckets now extend to 24 hours, so long-running agents still land in a bucket. Alert on runs far above your normal range.

It's also worth setting a hard step limit in the agent itself. Tracing only tells you a loop happened, and it's the limit that stops the bill.

## Which LLM observability platforms handle nested agent traces?

All four tracked here document it, going by vendor documentation as of December 12, 2026. They were not tested hands-on.

| Platform | How it shows agent structure | Reads OTel gen_ai.* |
| --- | --- | --- |
| Langfuse | Observation types including agent, tool, chain and retriever; agent graph inferred from nesting, with aggregated and expanded views | Yes, over OTLP HTTP |
| LangSmith | Child runs inside a trace; threads group multi-turn runs | Yes; gen_ai.tool.name sets the run type to tool |
| Datadog Agent Observability | Span kinds agent, workflow, LLM, tool, task, embedding, retrieval; agent span as root | Yes, conventions v1.37 and later |
| Arize AX | gen_ai.operation.name classifies spans as LLM, embedding, tool, retriever, agent and chain; unclear spans are left unclassified | Yes, native since August 11, 2026 |

**Pick this when:**

- **Langfuse:** you want an agent graph that draws loops as cycles, or you need to self-host.
- **LangSmith:** the agent is built on LangGraph or LangChain and you evaluate multi-turn threads.
- **Datadog Agent Observability:** your services already report to Datadog and the agent makes many tool calls per model call, since only the model calls are billed.
- **Arize AX:** you already emit OpenTelemetry gen_ai.* spans and want them ingested without a client-side processor.

None of the four can show a step you didn't instrument, so the instrumentation matters more than which one you pick. If you're weighing cost, see [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/), and for a wider shortlist and a way to test it there's [agent observability tools compared for small teams](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/). The two most often compared get their own piece in [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/).

## What lowob would do

1. Start by instrumenting one agent end to end, with the agent span at the root, every tool wrapped and model calls auto-instrumented.
2. Add a dashboard for cost per run and tool calls per run, built from inference spans and the v0.1.0 run metrics.
3. Set an alert on tool calls per run and a hard step limit in code.
4. Keep content off by default, and keep inputs for replay in a separate store with shorter retention.

## Common questions

### What is a multi-step agent trace?

It's one trace per agent run, with a root agent span and child spans for each plan, model call and tool call, so you can see the order and cause of every step.

### Which LLM observability platforms support multi-step workflows?

Langfuse, LangSmith, Datadog Agent Observability and Arize AX all document nested agent traces and read OpenTelemetry gen_ai.* spans. This is based on vendor documentation as of December 12, 2026, not hands-on tests.

### How do you trace multi-step AI agents?

Open one agent span per run, wrap every tool call in its own span, and let model calls nest under the step that made them. Use the OpenTelemetry gen_ai.* names so any of the four platforms can read the result.

### Should I sum tokens on agent spans and model spans?

No. Sum model (inference) spans only. The spec says usage on different span types is not additive.

### How do I spot an agent stuck in a loop?

Watch tool calls per run, repeated tool names in a row and run duration. Add a hard step limit in the agent.

### Do I need prompt content to debug agents?

Not for most problems, since structure, tokens, finish reasons and errors will find the step that failed. You do need content to replay a step.

### What is the difference between invoke_agent and invoke_workflow?

invoke_agent means the model drives the steps through tool calls. invoke_workflow means your code defines the steps. Both are recorded on the same internal agent span type.

## Next move

If you want agent tracing, cost-per-run dashboards and loop alerts set up across your tools, [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n02). To map the rest of your stack, try the free [stack builder](https://lowob.com/synapse/stack/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n02)

Building a tool that belongs here? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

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

*Last checked December 12, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). LLM observability for multi-step agents: what to trace and why. **lowob**. Published December 12, 2026, updated December 23, 2026. [https://lowob.com/research/llm-observability-multi-step-agents/](https://lowob.com/research/llm-observability-multi-step-agents/)

BibTeX

```
@online{lowob2026llmobservabilitymultistepagents,
  author  = {{lowob RESEARCH}},
  title   = {LLM observability for multi-step agents: what to trace and why},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/llm-observability-multi-step-agents/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected how Langfuse counts a 12-step run: at least 13 units, because the trace counts as one.
- Dec 12, 2026: First published.
