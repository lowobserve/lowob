---
id: "BA-R04"
title: "OpenTelemetry GenAI semantic conventions explained: agent spans, gen_ai.* attributes and status (December 2026)"
slug: "opentelemetry-genai-semantic-conventions-explained"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "rebuild"
datePublished: "2026-11-16"
dateModified: "2026-12-12"
canonical_candidate: "https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/"
primary_section: "Strategy"
search_query: "opentelemetry genai semantic conventions"
secondary_queries: ["opentelemetry genai semantic conventions agent spans status 2026", "opentelemetry for ai", "opentelemetry semantic conventions agentic systems", "otel genai semantic conventions"]
seo_title: "OpenTelemetry GenAI Semantic Conventions (Dec 2026)"
meta_description: "OpenTelemetry's gen_ai.* conventions name every model, agent and tool span. All agent spans are still Development. Target genai v0.1.0 and pin it."
aeo_question: "What is the status of the OpenTelemetry GenAI semantic conventions for agent spans in December 2026?"
ai_summary: "The OpenTelemetry GenAI semantic conventions are shared gen_ai.* names for model calls, agent runs, tool calls and token usage. As of December 12, 2026 they live in the semantic-conventions-genai repo, whose first standalone release v0.1.0 (November 21, 2026) defines create agent, client invoke agent, internal invoke agent, plan and execute tool spans, all at Development status. Target v0.1.0 for new work and pin it, because names changed in that release and more breaking changes are already merged for the next one."
social_description: "Where the OpenTelemetry GenAI agent spans stand in December 2026: five span types, what v0.1.0 renamed, which version to target, and a gen_ai.* reference."
visual_alt: "Span tree of one agent run: an invoke_workflow root span contains an invoke_agent span with a plan span, inference spans, an execute_tool span and a remote client invoke_agent span; a create_agent span sits in a separate trace."
robots: "index,follow"
language: "en-US"
reading_time: "11-minute read"
pillar: "Strategy"
charts: ["/assets/research/batch-a/opentelemetry-genai-semantic-conventions-explained-1.svg", "/assets/research/batch-a/opentelemetry-genai-semantic-conventions-explained-2.svg"]
related_services: ["lowob SYNAPSE"]
cta_source: "batcha-ba-r04"
---

# OpenTelemetry GenAI semantic conventions explained: agent spans, gen_ai.* attributes and status (December 2026)

*By [Chris Wells](https://lowob.com/about/#chris) · Published November 16, 2026 · Updated December 12, 2026 · 11-minute read · Strategy*

<section id="answer">

**The OpenTelemetry GenAI semantic conventions (OTel GenAI) are a shared set of gen_ai.* names for telemetry from model calls, agent runs, tool calls and token usage, so any compatible backend can read the same traces. As of December 12, 2026 they live in their own repo, semantic-conventions-genai, whose first standalone release, v0.1.0, defines five agent-related span types. Every one of them is still at Development status, so target v0.1.0 for new work and pin it.**

</section>

**IN SHORT:** If you instrument an AI app with these names, you can switch or add observability vendors without re-instrumenting. The standard still moves, though. v0.1.0 merged the workflow span into the agent span, renamed the client agent and tool spans, and split the token metric. More breaking changes are merged and waiting for the next release. Pin the version and keep attribute names in one file. Leave prompt capture off until you've decided who can see it.

## Key facts

| Fact | Detail |
|---|---|
| What it is | OpenTelemetry's naming standard for GenAI spans, metrics and events, under the gen_ai.* prefix ([semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai)) |
| Home | open-telemetry/semantic-conventions-genai, a dedicated repo; the core repo deprecated gen_ai.* in v1.42.0, June 12, 2026 ([core CHANGELOG](https://github.com/open-telemetry/semantic-conventions/blob/main/CHANGELOG.md)) |
| Current version | v0.1.0, "first standalone release", tagged at a release commit dated November 21, 2026; depends on core v1.45.0, released November 2, 2026 ([CHANGELOG](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md), [v1.45.0](https://github.com/open-telemetry/semantic-conventions/releases/tag/v1.45.0)) |
| Agent span types | Create agent, client invoke agent, internal invoke agent, plan, execute tool ([agent spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md)) |
| Status | Development for every GenAI span, metric and event; only shared attributes such as error.type, server.address and server.port are Stable ([agent spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md)) |
| What Development means | Breaking changes may occur; don't take long-term dependencies ([OpenTelemetry maturity levels](https://opentelemetry.io/docs/specs/otel/maturity-levels/)) |
| Content capture default | NO_CONTENT: prompts and outputs are not recorded ([GenAI spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md)) |
| Still open | The README lists the schema URL as "TODO". The main branch already holds 26 unreleased changes, 12 of them marked breaking ([README](https://github.com/open-telemetry/semantic-conventions-genai), [changelog.d](https://github.com/open-telemetry/semantic-conventions-genai/tree/main/changelog.d)) |

## What changed since November 28

- **A full December status section on agent spans.** All five span types, their names, kinds and required attributes, with a span tree chart.
- **invoke_workflow and invoke_runner explained.** Both now live on the internal invoke agent span.
- **A "which version to target" answer** with the reasoning, and a status timeline through December 12.
- **A v0.1.0 change list focused on agents:** span renames, new agent metrics, gen_ai.skill.* attributes and the MCP changes.
- **Rechecked December 12:** v0.1.0 is still the only tag and the schema URL is still "TODO". A new section lists the changes merged since v0.1.0 that are not yet released.
- **Corrected:** gen_ai.agent.invocation.root is not part of v0.1.0. It was merged afterward and is unreleased, so it is out of the code example and marked as such in the reference chart.
- **LangSmith and Arize rows updated** to match their current docs.
- **Langfuse's OTLP setup updated:** its docs now show a Bearer token with your secret key plus a project ID header.

## What do the GenAI conventions define?

They define span types, metrics and events for the main things an AI app does, so every tool records them the same way. A span is one timed operation inside a trace. A trace is the full tree of spans for one request.

| Span | Name format | Kind | What it records |
|---|---|---|---|
| Inference (gen_ai.client.inference) | {gen_ai.operation.name} {gen_ai.request.model}, e.g. chat my-model | CLIENT (v0.1.0 also allows INTERNAL for in-process models) | One model call |
| Create agent | create_agent {gen_ai.agent.name} | CLIENT | Creating an agent on a remote service |
| Client invoke agent (gen_ai.client.invoke_agent) | invoke_agent {gen_ai.agent.name} | CLIENT | Calling an agent that runs in another process |
| Internal invoke agent (gen_ai.invoke_agent.internal) | {gen_ai.operation.name} {gen_ai.agent.name} | INTERNAL | One in-process agent or workflow run |
| Plan (gen_ai.plan.internal) | plan {gen_ai.agent.name} | INTERNAL | A planning step, when it can be told apart |
| Execute tool (gen_ai.execute_tool) | execute_tool {gen_ai.tool.name} | INTERNAL | One tool call |

The docs also cover embeddings, retrieval, memory, realtime sessions, provider-specific pages, MCP (Model Context Protocol, the standard for connecting agents to tools) and A2A (the Agent2Agent protocol for calls between agents).

## What is the status of GenAI agent spans in December 2026?

Every agent span below is defined in v0.1.0 and marked Development, and none is Stable. The descriptions follow the v0.1.0 tag.

![Span tree of one agent run: an invoke_workflow root span contains an invoke_agent span with a plan span, inference spans, an execute_tool span and a remote client invoke_agent span; a create_agent span sits in a separate trace.](/assets/research/batch-a/opentelemetry-genai-semantic-conventions-explained-1.svg)
*Chart: **lowob** RESEARCH. Source: [OpenTelemetry semantic-conventions-genai v0.1.0 docs and CHANGELOG](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md)*

### Create agent span

A CLIENT span with operation create_agent. Use it when your code asks a remote service to create an agent. Required: gen_ai.operation.name and gen_ai.provider.name. Agent name, ID, description, version and model are conditionally required when available, and system instructions are opt-in.

### Client invoke agent span

gen_ai.client.invoke_agent is a CLIENT span for calling an agent that runs out of process, such as a hosted agent API. Required: gen_ai.operation.name (invoke_agent) and gen_ai.provider.name. It has its own duration metric, gen_ai.client.invoke_agent.duration, and its own exception event, gen_ai.client.invoke_agent.exception.

### Internal invoke agent span

gen_ai.invoke_agent.internal is the INTERNAL span for an agent running inside your process. Its operation name says what kind of control flow ran:

- **invoke_agent:** the model drives control flow through tool calls. The spec's examples: LangChain create_agent, OpenAI Agents Agent, ADK LlmAgent.
- **invoke_workflow:** your application defines the control flow. Examples: LangGraph StateGraph, CrewAI Crew, ADK Workflow.
- **invoke_{framework_entrypoint}:** the entry point is neither. The named example is invoke_runner, for ADK and OpenAI Agents Runner.run(...).

Only gen_ai.operation.name is required. Conditionally required: gen_ai.agent.name (when a meaningful, low-cardinality name is available) and gen_ai.conversation.id (only when a real ID exists; never a generated UUID or the trace ID). Token counts are recommended when the operation is invoke_agent. The span is tied to a new gen_ai.main_agent entity, and failures are logged as a gen_ai.invoke_agent.exception event at WARN severity.

One attribute you may see in the docs on the main branch is not in v0.1.0: gen_ai.agent.invocation.root, which marks the outermost run in a process. It was merged after the release and is covered under "What is merged but not yet released?" below.

### Plan span

gen_ai.plan.internal, operation plan, INTERNAL. Report it only when planning can be reliably told apart from ordinary reasoning. The model call that produces the plan should be its child. The tool spans that carry the plan out are usually its siblings under the same invoke_agent span.

### Execute tool span

gen_ai.execute_tool, operation execute_tool, INTERNAL. Required: gen_ai.operation.name and gen_ai.tool.name. gen_ai.tool.call.id is conditionally required only when the model or provider supplied an ID. Arguments and results are opt-in because they often hold sensitive data. Refinements cover agent-as-a-tool handoffs (gen_ai.execute_tool.transfer), Agent Skills (load_skill, read_skill_resource, with gen_ai.skill.* attributes) and shell commands (gen_ai.execute_tool.command).

## What changed in v0.1.0?

v0.1.0 lists its changes against core v1.41.0, the last release before the move. The ones that touch agents:

| What changed | Before (v1.41.0) | Now (v0.1.0) |
|---|---|---|
| Workflows | Separate invoke workflow span, gen_ai.workflow.name | Merged into gen_ai.invoke_agent.internal; operation stays invoke_workflow; uses gen_ai.agent.name |
| Client agent span | gen_ai.invoke_agent.client | gen_ai.client.invoke_agent, with gen_ai.client.invoke_agent.duration |
| Tool span | gen_ai.execute_tool.internal | gen_ai.execute_tool, with gen_ai.execute_tool.duration |
| Agent metrics | None per run | gen_ai.invoke_agent.duration, .inference_calls, .tool_calls |
| Framework entry points | Not covered | invoke_runner and the invoke_{framework_entrypoint} pattern |
| Tool call ID | Looser | Conditionally required only when the provider supplied one |
| Skills | Not covered | gen_ai.skill.* attributes on execute tool spans |
| MCP errors | rpc.response.status_code | rpc.status_code; tool arguments and results opt-in on the MCP server span |
| Token metric | gen_ai.client.token.usage with gen_ai.token.type | Separate ...inference.operation.input_tokens and .output_tokens histograms |
| Inference duration | gen_ai.client.operation.duration | gen_ai.client.inference.duration |
| Cache writes | gen_ai.usage.cache_creation.input_tokens | gen_ai.usage.cache_write.input_tokens |

Two smaller agent changes matter if you built dashboards on v1.41.0. gen_ai.provider.name is no longer required on the internal invoke agent span, and cache token counts were removed from it, so read cache usage from inference spans instead.

![Release v0.1.0 shipped November 21 and is still Development status. Timeline from June 12 to December 12, 2026: core v1.42.0 deprecates gen_ai.* in the core repo, Arize AX adds native GenAI ingestion on August 11, core v1.45.0 ships November 2, semantic-conventions-genai v0.1.0 ships November 21, and on December 12 everything is still Development.](/assets/research/batch-a/opentelemetry-genai-semantic-conventions-explained-2.svg)
*Chart: **lowob** RESEARCH. Source: [OpenTelemetry semantic-conventions releases](https://github.com/open-telemetry/semantic-conventions/releases/tag/v1.45.0), [semantic-conventions-genai CHANGELOG](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md), [Arize](https://arize.com/blog/arize-ax-opentelemetry-genai-semantic-conventions/)*

## What is merged but not yet released?

The CHANGELOG's Unreleased section is blank, but that's a tooling detail. Pending entries sit as fragment files in the repo's [changelog.d folder](https://github.com/open-telemetry/semantic-conventions-genai/tree/main/changelog.d) until the next release. On December 12, 2026 that folder held 26 fragments, 12 of them marked breaking. The latest commit on main was dated December 11. No release date is published. The changes most likely to touch agent tracing:

| Pending change | Effect |
|---|---|
| gen_ai.agent.invocation.root added to the internal invoke agent span and gen_ai.invoke_agent.duration | Set to true on the outermost run in a process; conditionally required only when the run is not nested |
| gen_ai.provider.name relaxed on the client invoke agent span | Conditionally required instead of required, so a remote agent with an unknown provider can be reported |
| INTERNAL kind no longer allowed on inference spans | gen_ai.client.inference should always be CLIENT |
| error.type on execute tool spans | Recorded, with Error status, when a tool result indicates an error |
| gen_ai.tool.definitions joins the shared content-capture setting | The separate opt-in guidance for tool descriptions and schemas is removed |
| Interrupted streams | Reported as interrupted instead of error when the caller closes a stream early |
| Service tier | openai.request.service_tier and openai.response.service_tier replaced by gen_ai.request.service_tier and gen_ai.response.service_tier |
| Duration histogram buckets | New recommended boundaries, including 6 hours in place of 5 on the agent duration metrics |

The docs on the main branch describe the next release. They are not the v0.1.0 docs. When you read a spec page, switch the branch selector to the v0.1.0 tag, or you will copy names your pinned version does not define.

## Which version should you target?

Target semantic-conventions-genai v0.1.0 for new work. The gen_ai.* names in the core repo are deprecated, and v0.1.0 is the only release of the new repo. Three cautions:

1. **Find it by its tag.** v0.1.0 exists as a git tag (commit d0e74ba) and a changelog entry. Record the version and the commit in your own README.
2. **Your packages may not match it.** The official Python OpenAI instrumentation, opentelemetry-instrumentation-genai-openai 1.3b0 (October 23, 2026), says it uses the latest experimental conventions unconditionally. It shipped four weeks before v0.1.0, and its README still lists mistral_ai and the older gen_ai.system label. The older package, opentelemetry-instrumentation-openai-v2 (last release 2.4b0, May 1, 2026), targets v1.30.0 unless you set OTEL_SEMCONV_STABILITY_OPT_IN=gen_ai_latest_experimental.
3. **Your backend may read an older version.** Datadog documents support from v1.37 on. Check each backend before relying on a renamed field.

**Stay on an older version when** your backend's docs name one and your dashboards depend on fields v0.1.0 renamed, such as gen_ai.client.token.usage. Plan the move, but make it one change, tested against the table above.

## gen_ai.* attribute reference

Requirement levels: Required means always set it. Conditionally required means set it when the condition holds. Recommended means set it if you can. Opt-in means off unless someone turns it on.

**Attribute reference for agent spans.** semantic-conventions-genai v0.1.0, checked December 12, 2026.

| Attribute | Where | Level |
|---|---|---|
| gen_ai.operation.name | Every GenAI span | Required |
| gen_ai.provider.name | Inference, create agent, client invoke | Required |
| gen_ai.agent.name | Agent, plan and tool spans | Cond. required |
| gen_ai.agent.invocation.root | Internal invoke agent | Not in v0.1.0 (main only) |
| gen_ai.conversation.id | Agent and tool spans | Cond. required |
| gen_ai.tool.name | Execute tool | Required |
| gen_ai.tool.call.id | Execute tool | Cond. required (if provider ID) |
| gen_ai.tool.call.arguments / .result | Execute tool | Opt-in |
| gen_ai.request.model | Inference, agent spans | Cond. req. / recommended |
| gen_ai.usage.input_tokens / output_tokens | Inference, invoke_agent | Recommended |
| gen_ai.input.messages / output.messages | Inference, invoke_agent | Opt-in |

*Table: **lowob** RESEARCH. Source: [OpenTelemetry semantic-conventions-genai docs/gen-ai](https://github.com/open-telemetry/semantic-conventions-genai/tree/main/docs/gen-ai)*

The gen_ai.agent.invocation.root row is the one entry that is not in v0.1.0; it is merged on main and unreleased.

On inference spans, also record gen_ai.response.finish_reasons, and gen_ai.usage.cache_read.input_tokens and gen_ai.usage.reasoning.output_tokens when they are non-zero. The input total includes cached tokens, and the output total includes reasoning tokens. Both totals cover all modalities. The same tokens can be reported on more than one span type, so don't sum agent and inference spans together.

## What does it look like in code?

The quickest route in Python is an official instrumentation package. For the OpenAI client:

```bash
pip install opentelemetry-instrumentation-genai-openai
export OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT=no_content
```

```python
from opentelemetry.instrumentation.genai.openai import OpenAIInstrumentor

OpenAIInstrumentor().instrument()
# Every OpenAI client call now emits a gen_ai span.
# Token and duration metrics need a MeterProvider as well.
```

Agent and tool spans usually need to be added by hand. A minimal version:

```python
from opentelemetry import trace

tracer = trace.get_tracer("my-agent")

with tracer.start_as_current_span("invoke_agent support") as agent_span:
    agent_span.set_attribute("gen_ai.operation.name", "invoke_agent")
    agent_span.set_attribute("gen_ai.agent.name", "support")

    with tracer.start_as_current_span("execute_tool lookup_order") as tool_span:
        tool_span.set_attribute("gen_ai.operation.name", "execute_tool")
        tool_span.set_attribute("gen_ai.tool.name", "lookup_order")
        tool_span.set_attribute("gen_ai.tool.type", "function")
        result = lookup_order(order_id)  # your tool
```

lookup_order and order_id are yours to supply. Spans default to INTERNAL kind, which both of these need. Every name in the example is in v0.1.0. Keep attribute names in one constants file, so a rename is one change. For the full setup with an exporter, see the [OpenTelemetry for AI agents setup guide](/research/opentelemetry-for-ai-agents-setup-guide/).

The OpenAI package reads OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT with lowercase values, while the spec names the variable OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT. Check each package's README for the switch it actually reads.

## How do the conventions handle prompts and personal data?

Content is off by default. The spec's variable takes four values: NO_CONTENT (default), SPAN_ONLY, EVENT_ONLY and SPAN_AND_EVENT. An invalid value should fall back to NO_CONTENT. The spec also allows upload hooks that store content elsewhere and put only a reference on the span, using attributes such as gen_ai.input.messages_ref.

Prompts and tool arguments often contain customer data. Decide retention, access and redaction before you switch capture on in production. The guide to [LLM tracing for customer-facing applications](/research/llm-tracing-customer-facing-applications/) covers masking options by tool.

## Which tools support the GenAI conventions?

Based on vendor documentation as of December 12, 2026. The tools were not tested hands-on.

| Tool | How to send | GenAI support | Watch for |
|---|---|---|---|
| Langfuse | OTLP over HTTP (JSON or protobuf) to /api/public/otel; no gRPC yet | Maps gen_ai.request.model, gen_ai.usage.*, gen_ai.conversation.id (as session) and tool call fields | Auth is a Bearer secret key plus a langfuse-project-id header; add x-langfuse-ingestion-version=4 or data can lag up to 10 minutes |
| LangSmith | OTLP over HTTP to your API URL plus /otel | Maps current and deprecated token spellings, request settings and message attributes | Don't add /v1/traces to the base URL: the exporter appends it, and a doubled path returns 404. Langsmith-Project is now the legacy header |
| Arize AX | OTLP to otlp.arize.com; native GenAI ingestion announced August 11, 2026 | Maps gen_ai.* into OpenInference fields and keeps the original attributes | Leaves span kind unset if it can't classify an operation |
| Datadog Agent Observability (formerly LLM Observability) | OTLP http/protobuf with dd-otlp-source=llmobs and dd_llmobs_enabled=true | Reads conventions from v1.37 on | Keeps only spans with gen_ai.* (or a few framework) attributes; allow 3 to 5 minutes before traces appear |

For pricing beyond the conventions, see [LLM observability pricing compared](/research/llm-observability-pricing-compared/).

## What we'd do

1. Pin your instrumentation packages and write down that you target semantic-conventions-genai v0.1.0.
2. Add invoke_agent and execute_tool spans by hand where your framework doesn't, using the v0.1.0 names.
3. Put every gen_ai.* name you set by hand in one constants file.
4. Start with NO_CONTENT in production and decide content retention in writing.
5. Send one full agent run to two backends through one Collector, and compare model, tokens, tool calls and parent-child structure field by field.
6. Read the changelog.d folder before each upgrade. It shows the next release's breaking changes before they ship.

## Common questions

### What are OpenTelemetry GenAI semantic conventions?

They're OpenTelemetry's shared names for telemetry from AI systems: model calls, agent runs, tool calls, token counts and evaluation scores, all under the gen_ai.* prefix. Any backend that reads them can show the same traces.

### Are the GenAI agent spans stable in 2026?

No. As of December 12, 2026, every GenAI agent span, metric and event is at Development status. Breaking changes may occur. v0.1.0 renamed several spans, and 12 more breaking changes are merged for the next release.

### What is OpenTelemetry for AI?

It's the OpenTelemetry standard for traces, metrics and logs, plus these GenAI conventions, applied to model calls and agents. The [OpenTelemetry for AI agents setup guide](/research/opentelemetry-for-ai-agents-setup-guide/) walks through a working Python setup.

### Do the semantic conventions cover agentic systems?

Yes. v0.1.0 covers single agents, workflows and framework runners through the internal invoke agent span, remote agents through the client invoke agent span, planning, tool calls, agent-to-agent handoffs (gen_ai.execute_tool.transfer), MCP and A2A. All of it is at Development status.

### What agent span types exist?

Five: create agent, client invoke agent (gen_ai.client.invoke_agent), internal invoke agent (gen_ai.invoke_agent.internal), plan (gen_ai.plan.internal) and execute tool (gen_ai.execute_tool).

### What happened to the invoke_workflow span?

v0.1.0 merged it into gen_ai.invoke_agent.internal. The operation name stays invoke_workflow, and gen_ai.agent.name replaces gen_ai.workflow.name.

### What is invoke_runner?

An operation name for framework entry points that are neither an agent nor a workflow, such as ADK or OpenAI Agents Runner.run(...). It follows the invoke_{framework_entrypoint} pattern.

### Which version of the GenAI conventions should I target?

semantic-conventions-genai v0.1.0. It depends on core v1.45.0. Write the version next to your instrumentation, because your backend may still read an older one, and read the spec at the v0.1.0 tag, not on main.

## Next move

Install the official instrumentation for your main model client and send one agent run to two backends. If you want the pipeline, attribute map and backends wired for you, [Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batcha-ba-r04). To see where tracing fits in the rest of your tools, try the free [stack builder](/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](/contact/?offer=review&source=batcha-ba-r04).

## Related research

- [OpenTelemetry for AI agents: a setup guide](/research/opentelemetry-for-ai-agents-setup-guide/)
- [LLM observability for multi-step agents: what to trace and why](/research/llm-observability-multi-step-agents/)
- [LLM tracing for customer-facing applications](/research/llm-tracing-customer-facing-applications/)
- [Top 5 LLM observability and evaluation platforms](/research/top-5-llm-observability-and-evaluation-platforms/)
- [Langfuse vs LangSmith](/research/langfuse-vs-langsmith/)

## Sources

- [OpenTelemetry semantic-conventions-genai: repository README](https://github.com/open-telemetry/semantic-conventions-genai)
- [OpenTelemetry semantic-conventions-genai: CHANGELOG (v0.1.0)](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md)
- [OpenTelemetry semantic-conventions-genai: changelog.d (unreleased changes)](https://github.com/open-telemetry/semantic-conventions-genai/tree/main/changelog.d)
- [OpenTelemetry semantic-conventions-genai: docs/gen-ai folder](https://github.com/open-telemetry/semantic-conventions-genai/tree/main/docs/gen-ai)
- [OpenTelemetry: GenAI agent spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md)
- [OpenTelemetry: Client agent invocations](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/client-invoke-agent.md)
- [OpenTelemetry: Execute tool spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md)
- [OpenTelemetry: GenAI spans and content capture](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md)
- [OpenTelemetry semantic-conventions: CHANGELOG (v1.42.0 records the move)](https://github.com/open-telemetry/semantic-conventions/blob/main/CHANGELOG.md)
- [OpenTelemetry semantic-conventions: v1.45.0 release](https://github.com/open-telemetry/semantic-conventions/releases/tag/v1.45.0)
- [OpenTelemetry: maturity levels](https://opentelemetry.io/docs/specs/otel/maturity-levels/)
- [PyPI: opentelemetry-instrumentation-genai-openai](https://pypi.org/project/opentelemetry-instrumentation-genai-openai/)
- [PyPI: opentelemetry-instrumentation-openai-v2](https://pypi.org/project/opentelemetry-instrumentation-openai-v2/)
- [Langfuse: OpenTelemetry integration](https://langfuse.com/integrations/native/opentelemetry)
- [LangSmith: Trace with OpenTelemetry](https://docs.langchain.com/langsmith/trace-with-opentelemetry)
- [Arize: Arize AX supports OpenTelemetry GenAI semantic conventions (August 11, 2026)](https://arize.com/blog/arize-ax-opentelemetry-genai-semantic-conventions/)
- [Datadog: Agent Observability OpenTelemetry instrumentation](https://docs.datadoghq.com/llm_observability/instrumentation/otel_instrumentation/)

## Changelog

- December 12, 2026: Added a section on changes merged since v0.1.0 but not yet released; corrected gen_ai.agent.invocation.root, which is unreleased and not part of v0.1.0; updated the LangSmith and Arize rows. Added a December status section covering all five agent span types (create agent, client invoke agent, internal invoke agent including invoke_workflow and invoke_runner, plan, execute tool); an agent-focused v0.1.0 change table; a "which version to target" answer; a span tree, status timeline and attribute reference chart; a manual agent and tool span example; updated Langfuse OTLP auth; rechecked status, tags and schema URL.
- November 28, 2026: New title; added the gen_ai.* attribute reference, span, metric and event tables, Python examples, a tool support matrix, the v0.1.0 release and its breaking changes, and a dated timeline. Fixed the OpenAI package's content-capture variable, the v1.45.0 date and Datadog's product name.
- November 16, 2026: First published; spec status checked.

*Last checked December 12, 2026. Written by Chris Wells, **lowob**.*
