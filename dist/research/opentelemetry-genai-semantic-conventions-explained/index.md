# OpenTelemetry GenAI semantic conventions explained: agent spans, gen_ai.* attributes and status (December 2026)

Source: https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-12
Function: Strategy

> Summary: OpenTelemetry's gen_ai.* semantic conventions for model, agent and tool spans, explained. Agent spans are still in Development as of December 2026; what to pin.

**The OpenTelemetry GenAI semantic conventions (OTel GenAI) are a shared set of gen_ai.\* names for telemetry from model calls, agent runs, tool calls and token usage, so any compatible backend can read the same traces. As of December 12, 2026 they live in their own repo, semantic-conventions-genai, whose first standalone release, v0.1.0, defines five agent-related span types. Every one of them is still at Development status, so target v0.1.0 for new work and pin it.**

**IN SHORT:** If you instrument an AI app with these names, you can switch or add observability vendors without re-instrumenting. The standard still moves, though. v0.1.0 merged the workflow span into the agent span, renamed the client agent and tool spans, and split the token metric. More breaking changes are merged and waiting for the next release. Pin the version and keep attribute names in one file. Leave prompt capture off until you've decided who can see it.

For list prices on the same agent workload across six tools, see the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/).

**If you are buying a tool and won't write the code,** ask each vendor four questions. Does it accept OpenTelemetry traces directly? Which version of the GenAI conventions does it read? (Datadog, for example, documents 1.37 and later: [Datadog](https://docs.datadoghq.com/llm_observability/instrument/otel_instrumentation/).) What happens to a span it can't map: kept, changed or dropped? Can you export traces with the original gen_ai.\* names? Clear answers mean you can leave later by changing where the data is sent.

## Key facts

| Fact                    | Detail                                                                                                                                                                                                                                                                                                                                |
|-------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| What it is              | OpenTelemetry's naming standard for GenAI spans, metrics and events, under the gen_ai.\* prefix ([semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai))                                                                                                                                          |
| Home                    | open-telemetry/semantic-conventions-genai, a dedicated repo; the core repo deprecated gen_ai.\* in v1.42.0, June 12, 2026 ([core CHANGELOG](https://github.com/open-telemetry/semantic-conventions/blob/main/CHANGELOG.md))                                                                                                           |
| Current version         | v0.1.0, "first standalone release", tagged at a release commit dated November 21, 2026; depends on core v1.45.0, released November 2, 2026 ([CHANGELOG](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md), [v1.45.0](https://github.com/open-telemetry/semantic-conventions/releases/tag/v1.45.0)) |
| Agent span types        | Create agent, client invoke agent, internal invoke agent, plan, execute tool ([agent spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md))                                                                                                                                |
| Status                  | Development for every GenAI span, metric and event; only shared attributes such as error.type, server.address and server.port are Stable ([agent spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md))                                                                    |
| What Development means  | Breaking changes may occur; don't take long-term dependencies ([OpenTelemetry maturity levels](https://opentelemetry.io/docs/specs/otel/maturity-levels/))                                                                                                                                                                            |
| Content capture default | NO_CONTENT: prompts and outputs are not recorded ([GenAI spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md))                                                                                                                                                                  |
| Still open              | The README lists the schema URL as "TODO". The main branch already holds 26 unreleased changes, 12 of them marked breaking ([README](https://github.com/open-telemetry/semantic-conventions-genai), [changelog.d](https://github.com/open-telemetry/semantic-conventions-genai/tree/main/changelog.d))                                |

## What changed since November 28

- **A full December status section on agent spans.** All five span types, their names, kinds and required attributes, with a span tree chart.
- **invoke_workflow and invoke_runner explained.** Both now live on the internal invoke agent span.
- **A "which version to target" answer** with the reasoning, and a status timeline through December 12.
- **A v0.1.0 change list focused on agents:** span renames, new agent metrics, gen_ai.skill.\* attributes and the MCP changes.
- **Rechecked December 12:** v0.1.0 is still the only tag and the schema URL is still "TODO". A new section lists the changes merged since v0.1.0 that are not yet released.
- **Corrected:** gen_ai.agent.invocation.root is not part of v0.1.0. It was merged afterward and is unreleased, so it is out of the code example and marked as such in the reference chart.
- **LangSmith and Arize rows updated** to match their current docs.
- **Langfuse's OTLP setup updated:** its docs now show a Bearer token with your secret key plus a project ID header.

## What do the GenAI conventions define?

They define span types, metrics and events for the main things an AI app does, so every tool records them the same way. A span is one timed operation inside a trace. A trace is the full tree of spans for one request.

| Span                                                 | Name format                                                        | Kind                                                       | What it records                               |
|------------------------------------------------------|--------------------------------------------------------------------|------------------------------------------------------------|-----------------------------------------------|
| Inference (gen_ai.client.inference)                  | {gen_ai.operation.name} {gen_ai.request.model}, e.g. chat my-model | CLIENT (v0.1.0 also allows INTERNAL for in-process models) | One model call                                |
| Create agent                                         | create_agent {gen_ai.agent.name}                                   | CLIENT                                                     | Creating an agent on a remote service         |
| Client invoke agent (gen_ai.client.invoke_agent)     | invoke_agent {gen_ai.agent.name}                                   | CLIENT                                                     | Calling an agent that runs in another process |
| Internal invoke agent (gen_ai.invoke_agent.internal) | {gen_ai.operation.name} {gen_ai.agent.name}                        | INTERNAL                                                   | One in-process agent or workflow run          |
| Plan (gen_ai.plan.internal)                          | plan {gen_ai.agent.name}                                           | INTERNAL                                                   | A planning step, when it can be told apart    |
| Execute tool (gen_ai.execute_tool)                   | execute_tool {gen_ai.tool.name}                                    | INTERNAL                                                   | One tool call                                 |

The docs also cover embeddings, retrieval, memory, realtime sessions, provider-specific pages, MCP (Model Context Protocol, the standard for connecting agents to tools) and A2A (the Agent2Agent protocol for calls between agents).

## What is the status of GenAI agent spans in December 2026?

Every agent span below is defined in v0.1.0 and marked Development, and none is Stable. The descriptions follow the v0.1.0 tag.

![Span tree of one agent run: an invoke_workflow root span contains an invoke_agent span with a plan span, inference spans, an execute_tool span and a remote client invoke_agent span; a create_agent span sits in a separate trace.](https://lowob.com/assets/research/batch-a/opentelemetry-genai-semantic-conventions-explained-1.svg) *Chart:* ***lowob*** *RESEARCH. Source: [OpenTelemetry semantic-conventions-genai v0.1.0 docs and CHANGELOG](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md)* [Link to this chart](#figure-1)

### Create agent span

A CLIENT span with operation create_agent. Use it when your code asks a remote service to create an agent. Required: gen_ai.operation.name and gen_ai.provider.name. Agent name, ID, description, version and model are conditionally required when available, and system instructions are opt-in.

### Client invoke agent span

gen_ai.client.invoke_agent is a CLIENT span for calling an agent that runs out of process, such as a hosted agent API. Required: gen_ai.operation.name (invoke_agent) and gen_ai.provider.name. It has its own duration metric, gen_ai.client.invoke_agent.duration, and its own exception event, gen_ai.client.invoke_agent.exception.

### Internal invoke agent span

gen_ai.invoke_agent.internal is the INTERNAL span for an agent running inside your process. Its operation name says what kind of control flow ran:

- **invoke_agent:** the model drives control flow through tool calls. The spec's examples: LangChain create_agent, OpenAI Agents Agent, ADK LlmAgent.
- **invoke_workflow:** your application defines the control flow. Examples: LangGraph StateGraph, CrewAI Crew, ADK Workflow.
- **invoke\_{framework_entrypoint}:** the entry point is neither. The named example is invoke_runner, for ADK and OpenAI Agents Runner.run(...).

Only gen_ai.operation.name is required. Conditionally required: gen_ai.agent.name (when a meaningful, low-cardinality name is available) and gen_ai.conversation.id (only when a real ID exists; never a generated UUID or the trace ID). Token counts are recommended when the operation is invoke_agent. The span is tied to a new gen_ai.main_agent entity, and failures are logged as a gen_ai.invoke_agent.exception event at WARN severity.

One attribute you may see in the docs on the main branch is not in v0.1.0: gen_ai.agent.invocation.root, which marks the outermost run in a process. It was merged after the release and is covered under "What is merged but not yet released?" below.

### Plan span

gen_ai.plan.internal, operation plan, INTERNAL. Report it only when planning can be reliably told apart from ordinary reasoning. The model call that produces the plan should be its child. The tool spans that carry the plan out are usually its siblings under the same invoke_agent span.

### Execute tool span

gen_ai.execute_tool, operation execute_tool, INTERNAL. Required: gen_ai.operation.name and gen_ai.tool.name. gen_ai.tool.call.id is conditionally required only when the model or provider supplied an ID. Arguments and results are opt-in because they often hold sensitive data. Refinements cover agent-as-a-tool handoffs (gen_ai.execute_tool.transfer), Agent Skills (load_skill, read_skill_resource, with gen_ai.skill.\* attributes) and shell commands (gen_ai.execute_tool.command).

## What changed in v0.1.0?

v0.1.0 lists its changes against core v1.41.0, the last release before the move. The ones that touch agents:

| What changed           | Before (v1.41.0)                                    | Now (v0.1.0)                                                                                      |
|------------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------|
| Workflows              | Separate invoke workflow span, gen_ai.workflow.name | Merged into gen_ai.invoke_agent.internal; operation stays invoke_workflow; uses gen_ai.agent.name |
| Client agent span      | gen_ai.invoke_agent.client                          | gen_ai.client.invoke_agent, with gen_ai.client.invoke_agent.duration                              |
| Tool span              | gen_ai.execute_tool.internal                        | gen_ai.execute_tool, with gen_ai.execute_tool.duration                                            |
| Agent metrics          | None per run                                        | gen_ai.invoke_agent.duration, .inference_calls, .tool_calls                                       |
| Framework entry points | Not covered                                         | invoke_runner and the invoke\_{framework_entrypoint} pattern                                      |
| Tool call ID           | Looser                                              | Conditionally required only when the provider supplied one                                        |
| Skills                 | Not covered                                         | gen_ai.skill.\* attributes on execute tool spans                                                  |
| MCP errors             | rpc.response.status_code                            | rpc.status_code; tool arguments and results opt-in on the MCP server span                         |
| Token metric           | gen_ai.client.token.usage with gen_ai.token.type    | Separate ...inference.operation.input_tokens and .output_tokens histograms                        |
| Inference duration     | gen_ai.client.operation.duration                    | gen_ai.client.inference.duration                                                                  |
| Cache writes           | gen_ai.usage.cache_creation.input_tokens            | gen_ai.usage.cache_write.input_tokens                                                             |

Two smaller agent changes matter if you built dashboards on v1.41.0. gen_ai.provider.name is no longer required on the internal invoke agent span, and cache token counts were removed from it, so read cache usage from inference spans instead.

![Release v0.1.0 shipped November 21 and is still Development status. Timeline from June 12 to December 12, 2026: core v1.42.0 deprecates gen_ai.\* in the core repo, Arize AX adds native GenAI ingestion on August 11, core v1.45.0 ships November 2, semantic-conventions-genai v0.1.0 ships November 21, and on December 12 everything is still Development.](https://lowob.com/assets/research/batch-a/opentelemetry-genai-semantic-conventions-explained-2.svg) *Chart:* ***lowob*** *RESEARCH. Source: [OpenTelemetry semantic-conventions releases](https://github.com/open-telemetry/semantic-conventions/releases/tag/v1.45.0), [semantic-conventions-genai CHANGELOG](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md), [Arize](https://arize.com/blog/arize-ax-opentelemetry-genai-semantic-conventions/)* [Link to this chart](#figure-2)

## What is merged but not yet released?

The CHANGELOG's Unreleased section is blank, which can look as if nothing is pending. That's a tooling detail. Pending entries sit as fragment files in the repo's [changelog.d folder](https://github.com/open-telemetry/semantic-conventions-genai/tree/main/changelog.d) until the next release. On December 12, 2026 that folder held 26 fragments, 12 of them marked breaking. The latest commit on main was dated December 11. No release date is published. The changes most likely to touch agent tracing:

| Pending change                                                                                        | Effect                                                                                                                                |
|-------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------|
| gen_ai.agent.invocation.root added to the internal invoke agent span and gen_ai.invoke_agent.duration | Set to true on the outermost run in a process; conditionally required only when the run is not nested                                 |
| gen_ai.provider.name relaxed on the client invoke agent span                                          | Conditionally required instead of required, so a remote agent with an unknown provider can be reported                                |
| INTERNAL kind no longer allowed on inference spans                                                    | gen_ai.client.inference should always be CLIENT                                                                                       |
| error.type on execute tool spans                                                                      | Recorded, with Error status, when a tool result indicates an error                                                                    |
| gen_ai.tool.definitions joins the shared content-capture setting                                      | The separate opt-in guidance for tool descriptions and schemas is removed                                                             |
| Interrupted streams                                                                                   | Reported as interrupted instead of error when the caller closes a stream early                                                        |
| Service tier                                                                                          | openai.request.service_tier and openai.response.service_tier replaced by gen_ai.request.service_tier and gen_ai.response.service_tier |
| Duration histogram buckets                                                                            | New recommended boundaries, including 6 hours in place of 5 on the agent duration metrics                                             |

The docs on the main branch describe the next release. They are not the v0.1.0 docs. When you read a spec page, switch the branch selector to the v0.1.0 tag, or you will copy names your pinned version does not define.

## Which version should you target?

Target semantic-conventions-genai v0.1.0 for new work. The gen_ai.\* names in the core repo are deprecated, and v0.1.0 is the only release of the new repo. Three cautions:

1.  **Find it by its tag.** v0.1.0 exists as a git tag (commit d0e74ba) and a changelog entry. Record the version and the commit in your own README.
2.  **Your packages may not match it.** The official Python OpenAI instrumentation, opentelemetry-instrumentation-genai-openai 1.3b0 (October 23, 2026), says it uses the latest experimental conventions unconditionally. It shipped four weeks before v0.1.0, and its README still lists mistral_ai and the older gen_ai.system label. The older package, opentelemetry-instrumentation-openai-v2 (last release 2.4b0, May 1, 2026), targets v1.30.0 unless you set OTEL_SEMCONV_STABILITY_OPT_IN=gen_ai_latest_experimental.
3.  **Your backend may read an older version.** Datadog documents support from v1.37 on. Check each backend before relying on a renamed field.

**Stay on an older version when** your backend's docs name one and your dashboards depend on fields v0.1.0 renamed, such as gen_ai.client.token.usage. Plan the move, but make it one change, tested against the table above.

**Moving from v1.41.0 or earlier, in order:**

1.  Write down the conventions version and package versions you emit today.
2.  Search code, dashboards, alerts and saved queries for the old names. Start with gen_ai.client.token.usage, gen_ai.client.operation.duration and gen_ai.usage.cache_creation.input_tokens.
3.  Upgrade the instrumentation, and keep old and new metrics side by side for one release cycle.
4.  Send the same recorded run through both setups. Model calls, tool calls and token totals should match exactly.
5.  Open a few production spans and confirm no prompt text is on them.

The [GenAI migration checklist](https://lowob.com/research/opentelemetry-genai-migration-checklist/) has the full list of renamed fields.

## gen_ai.\* attribute reference

Requirement levels: Required means always set it. Conditionally required means set it when the condition holds. Recommended means set it if you can. Opt-in means off unless someone turns it on.

**Attribute reference for agent spans.** semantic-conventions-genai v0.1.0, checked December 12, 2026.

| Attribute                                 | Where                                  | Level                           |
|-------------------------------------------|----------------------------------------|---------------------------------|
| gen_ai.operation.name                     | Every GenAI span                       | Required                        |
| gen_ai.provider.name                      | Inference, create agent, client invoke | Required                        |
| gen_ai.agent.name                         | Agent, plan and tool spans             | Cond. required                  |
| gen_ai.agent.invocation.root              | Internal invoke agent                  | Not in v0.1.0 (main only)       |
| gen_ai.conversation.id                    | Agent and tool spans                   | Cond. required                  |
| gen_ai.tool.name                          | Execute tool                           | Required                        |
| gen_ai.tool.call.id                       | Execute tool                           | Cond. required (if provider ID) |
| gen_ai.tool.call.arguments / .result      | Execute tool                           | Opt-in                          |
| gen_ai.request.model                      | Inference, agent spans                 | Cond. req. / recommended        |
| gen_ai.usage.input_tokens / output_tokens | Inference, invoke_agent                | Recommended                     |
| gen_ai.input.messages / output.messages   | Inference, invoke_agent                | Opt-in                          |

*Table:* ***lowob*** *RESEARCH. Source: [OpenTelemetry semantic-conventions-genai docs/gen-ai](https://github.com/open-telemetry/semantic-conventions-genai/tree/main/docs/gen-ai)*

The gen_ai.agent.invocation.root row is the one entry that is not in v0.1.0; it is merged on main and unreleased.

On inference spans, also record gen_ai.response.finish_reasons, and gen_ai.usage.cache_read.input_tokens and gen_ai.usage.reasoning.output_tokens when they are non-zero. The input total includes cached tokens, and the output total includes reasoning tokens. Both totals cover all modalities. The same tokens can be reported on more than one span type, so don't sum agent and inference spans together.

## What does it look like in code?

The quickest route in Python is an official instrumentation package. For the OpenAI client:

    pip install opentelemetry-instrumentation-genai-openai
    export OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT=no_content

    from opentelemetry.instrumentation.genai.openai import OpenAIInstrumentor

    OpenAIInstrumentor().instrument()
    # Every OpenAI client call now emits a gen_ai span.
    # Token and duration metrics need a MeterProvider as well.

Agent and tool spans usually need to be added by hand. A minimal version:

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

lookup_order and order_id are yours to supply. Spans default to INTERNAL kind, which both of these need. Every name in the example is in v0.1.0. Keep attribute names in one constants file, so a rename is one change. For the full setup with an exporter, see the [OpenTelemetry for AI agents setup guide](https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/).

The OpenAI package reads OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT with lowercase values, while the spec names the variable OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT. Check each package's README for the switch it actually reads.

## How do the conventions handle prompts and personal data?

Content is off by default. The spec's variable takes four values: NO_CONTENT (default), SPAN_ONLY, EVENT_ONLY and SPAN_AND_EVENT. An invalid value should fall back to NO_CONTENT. The spec also allows upload hooks that store content elsewhere and put only a reference on the span, using attributes such as gen_ai.input.messages_ref.

Prompts and tool arguments often contain customer data. Decide retention, access and redaction before you switch capture on in production. The guide to [LLM tracing for customer-facing applications](https://lowob.com/research/llm-tracing-customer-facing-applications/) covers masking options by tool.

## Which tools support the GenAI conventions?

Based on vendor documentation as of December 12, 2026. The tools were not tested hands-on.

| Tool                                                     | How to send                                                              | GenAI support                                                                                        | Watch for                                                                                                                                 |
|----------------------------------------------------------|--------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------|
| Langfuse                                                 | OTLP over HTTP (JSON or protobuf) to /api/public/otel; no gRPC yet       | Maps gen_ai.request.model, gen_ai.usage.\*, gen_ai.conversation.id (as session) and tool call fields | Auth is a Bearer secret key plus a langfuse-project-id header; add x-langfuse-ingestion-version=4 or data can lag up to 10 minutes        |
| LangSmith                                                | OTLP over HTTP to your API URL plus /otel                                | Maps current and deprecated token spellings, request settings and message attributes                 | Don't add /v1/traces to the base URL: the exporter appends it, and a doubled path returns 404. Langsmith-Project is now the legacy header |
| Arize AX                                                 | OTLP to otlp.arize.com; native GenAI ingestion announced August 11, 2026 | Maps gen_ai.\* into OpenInference fields and keeps the original attributes                           | Leaves span kind unset if it can't classify an operation                                                                                  |
| Datadog Agent Observability (formerly LLM Observability) | OTLP http/protobuf with dd-otlp-source=llmobs and dd_llmobs_enabled=true | Reads conventions from v1.37 on                                                                      | Keeps only spans with gen_ai.\* (or a few framework) attributes; allow 3 to 5 minutes before traces appear                                |

For pricing beyond the conventions, see [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/).

## What **lowob** would do

1.  Pin your instrumentation packages and write down that you target semantic-conventions-genai v0.1.0.
2.  Add invoke_agent and execute_tool spans by hand where your framework doesn't, using the v0.1.0 names.
3.  Put every gen_ai.\* name you set by hand in one constants file.
4.  Start with NO_CONTENT in production and decide content retention in writing.
5.  Send one full agent run to two backends through one Collector, and compare model, tokens, tool calls and parent-child structure field by field.
6.  Read the changelog.d folder before each upgrade. It shows the next release's breaking changes before they ship.

## Common questions

### What are OpenTelemetry GenAI semantic conventions?

They're OpenTelemetry's shared names for telemetry from AI systems: model calls, agent runs, tool calls, token counts and evaluation scores, all under the gen_ai.\* prefix. Any backend that reads them can show the same traces.

### Are the GenAI agent spans stable in 2026?

No. As of December 12, 2026, every GenAI agent span, metric and event is at Development status. Breaking changes may occur. v0.1.0 renamed several spans, and 12 more breaking changes are merged for the next release.

### What is OpenTelemetry for AI?

It's the OpenTelemetry standard for traces, metrics and logs, plus these GenAI conventions, applied to model calls and agents. The [OpenTelemetry for AI agents setup guide](https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/) walks through a working Python setup.

### Do the semantic conventions cover agentic systems?

Yes. v0.1.0 covers single agents, workflows and framework runners through the internal invoke agent span, remote agents through the client invoke agent span, planning, tool calls, agent-to-agent handoffs (gen_ai.execute_tool.transfer), MCP and A2A. All of it is at Development status.

### What agent span types exist?

Five: create agent, client invoke agent (gen_ai.client.invoke_agent), internal invoke agent (gen_ai.invoke_agent.internal), plan (gen_ai.plan.internal) and execute tool (gen_ai.execute_tool).

### What happened to the invoke_workflow span?

v0.1.0 merged it into gen_ai.invoke_agent.internal. The operation name stays invoke_workflow, and gen_ai.agent.name replaces gen_ai.workflow.name.

### What is invoke_runner?

An operation name for framework entry points that are neither an agent nor a workflow, such as ADK or OpenAI Agents Runner.run(...). It follows the invoke\_{framework_entrypoint} pattern.

### Which version of the GenAI conventions should I target?

semantic-conventions-genai v0.1.0. It depends on core v1.45.0. Write the version next to your instrumentation, because your backend may still read an older one, and read the spec at the v0.1.0 tag, not on main.
