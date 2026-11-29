# OpenTelemetry GenAI Semantic Conventions: gen_ai.* Attribute Reference, Code and Tool Support

Source: https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-16
Function: Operations
Research checked: 2026-11-28

> Summary: The OpenTelemetry GenAI conventions explained: gen_ai.* attribute reference, span and metric names, a Python example, tool support and spec status as of November 2026.

<section id="answer">

**The OpenTelemetry GenAI semantic conventions are a shared set of names, under the gen_ai.* prefix, for telemetry from model calls, agent runs, tool calls, token usage and evaluations.** They let any compatible backend read the same traces. As of November 28, 2026, every GenAI signal is still at Development status, so names can change and you should pin versions.

</section>

**IN SHORT:** If you instrument your AI app with these names, you can switch or add observability vendors without re-instrumenting. The catch is that the standard is still moving: names changed between June and November 2026. Pin the conventions version, keep attribute names in one place, and leave prompt capture off until you've decided who can see it.

## Key facts

| | |
| --- | --- |
| What it is | OpenTelemetry's naming standard for GenAI spans, metrics and events |
| Prefix | `gen_ai.*` |
| Status | Development, for every GenAI signal (checked November 28, 2026) |
| Home | open-telemetry/semantic-conventions-genai, a dedicated repo |
| Move recorded | semantic-conventions v1.42.0, released June 12, 2026 |
| First standalone release | v0.1.0, release commit dated November 21, 2026; depends on semantic-conventions v1.45.0 (released November 2, 2026) |
| Content capture default | `NO_CONTENT` (prompts and outputs are not recorded) |
| Well-known providers listed | 17, from `anthropic` to `x_ai` |
| Python instrumentations | 13 released packages in opentelemetry-python-genai: 12 at 1.3b0, one at 1.2b0 |

## What do the GenAI conventions define?

They define span types, metrics and events for the main things an AI app does, so every tool records them the same way. A span is one timed operation inside a trace (see [what traces and spans are in LLM apps](https://lowob.com/research/what-are-traces-and-spans-in-llm-apps/)).

| Span | Name format | Kind | What it records |
| --- | --- | --- | --- |
| Inference (`gen_ai.client.inference`) | `{gen_ai.operation.name} {gen_ai.request.model}`, for example `chat my-model` | CLIENT (INTERNAL for in-process models) | One model call |
| Invoke agent (`gen_ai.invoke_agent.internal`) | `invoke_agent {gen_ai.agent.name}` | INTERNAL | One agent or workflow run |
| Plan (`gen_ai.plan.internal`) | `plan {gen_ai.agent.name}` | INTERNAL | A planning or task-breakdown step, when it can be identified |
| Execute tool (`gen_ai.execute_tool`) | `execute_tool {gen_ai.tool.name}` | INTERNAL | One tool call |
| Create agent (`gen_ai.create_agent.client`) | `create_agent {gen_ai.agent.name}` | CLIENT | Creating a remote agent |

The index also covers embeddings, retrieval, remote agent invocations, realtime streaming, exceptions, and provider-specific pages for Anthropic, Azure AI Inference, AWS Bedrock and OpenAI. MCP (Model Context Protocol, the standard for connecting agents to tools) and A2A (Agent2Agent) have their own pages.

## gen_ai.* attribute reference

These are the attributes on the inference span, from the client inference spec as of November 28, 2026. Requirement levels: Required means always set it; Conditionally Required means set it when the condition holds; Recommended means set it if you can; Opt-In means off unless the user turns it on.

| Attribute | Level | What it holds |
| --- | --- | --- |
| `gen_ai.operation.name` | Required | The operation, such as `chat`, `generate_content`, `embeddings`, `execute_tool` |
| `gen_ai.provider.name` | Required | The provider, such as `openai`, `anthropic`, `aws.bedrock`, `gcp.vertex_ai` |
| `gen_ai.request.model` | Conditionally Required (if available) | The model the request was sent to |
| `error.type` | Conditionally Required (on error) | The class of error that ended the call |
| `gen_ai.request.seed`, `gen_ai.request.stream`, `gen_ai.request.top_k`, `gen_ai.request.service_tier` | Conditionally Required | Request settings, when set |
| `gen_ai.request.temperature`, `gen_ai.request.top_p`, `gen_ai.request.max_tokens`, `gen_ai.request.stop_sequences` | Recommended | Sampling settings |
| `gen_ai.request.reasoning.level` | Recommended (when applicable) | Requested reasoning effort |
| `gen_ai.response.id`, `gen_ai.response.model`, `gen_ai.response.finish_reasons` | Recommended | What came back |
| `gen_ai.response.time_to_first_chunk` | Recommended (streaming) | Seconds to first output chunk |
| `gen_ai.usage.input_tokens`, `gen_ai.usage.output_tokens` | Recommended | Total tokens in and out, all modalities |
| `gen_ai.usage.cache_read.input_tokens`, `gen_ai.usage.cache_write.input_tokens` | Recommended (when non-zero) | Cached input tokens |
| `gen_ai.usage.reasoning.output_tokens` | Recommended (when non-zero) | Reasoning tokens, included in output tokens |
| `server.address` | Recommended | The server called |
| `gen_ai.input.messages`, `gen_ai.output.messages` | Opt-In | The actual prompt and response content |

Tool spans add `gen_ai.tool.name` (Required), `gen_ai.tool.call.id` (Conditionally Required), `gen_ai.tool.type` and `gen_ai.tool.description` (Recommended), and `gen_ai.tool.call.arguments` and `gen_ai.tool.call.result` (Opt-In). Agent spans use `gen_ai.agent.name` and `gen_ai.conversation.id`.

### Metrics and events

| Name | Type | Measures |
| --- | --- | --- |
| `gen_ai.client.inference.duration` | Histogram, seconds | Model call duration |
| `gen_ai.client.inference.time_to_first_chunk` | Histogram, seconds | Streaming latency |
| `gen_ai.client.inference.usage.input_tokens` / `.output_tokens` | Counter, tokens | Running token totals |
| `gen_ai.client.inference.operation.input_tokens` / `.output_tokens` | Histogram, tokens | Tokens per call |
| `gen_ai.invoke_agent.duration` | Histogram, seconds | End-to-end agent run |
| `gen_ai.invoke_agent.inference_calls`, `gen_ai.invoke_agent.tool_calls` | Histogram | Model and tool calls per agent run |
| `gen_ai.evaluation.result` | Event | An evaluation score (`gen_ai.evaluation.name` required; score value, label and explanation) |

Attach the evaluation event to the span it judges. If you can't, set `gen_ai.response.id` so it can still be matched to the response.

## What does it look like in code?

The quickest route in Python is an official instrumentation package. For the OpenAI client:

```bash
pip install opentelemetry-instrumentation-genai-openai
export OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT=no_content
```

```python
from opentelemetry.instrumentation.genai.openai import OpenAIInstrumentor

OpenAIInstrumentor().instrument()
# Every OpenAI client call now emits gen_ai spans and token metrics
```

If you call a model through your own code, set the attributes yourself. A minimal manual span, with your own model name and response object:

```python
from opentelemetry import trace

tracer = trace.get_tracer("my-ai-app")
MODEL = "your-model-name"

with tracer.start_as_current_span(f"chat {MODEL}", kind=trace.SpanKind.CLIENT) as span:
    span.set_attribute("gen_ai.operation.name", "chat")
    span.set_attribute("gen_ai.provider.name", "openai")
    span.set_attribute("gen_ai.request.model", MODEL)
    span.set_attribute("gen_ai.request.max_tokens", 500)

    response = call_model(MODEL, messages)  # your client call

    span.set_attribute("gen_ai.response.id", response.id)
    span.set_attribute("gen_ai.response.model", response.model)
    span.set_attribute("gen_ai.usage.input_tokens", response.input_tokens)
    span.set_attribute("gen_ai.usage.output_tokens", response.output_tokens)
```

Keep those attribute names in one constants file, so a rename is one change, not fifty.

**If you already know this:** the OpenAI package's README names its content switch `OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT`, with lowercase values, not the `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT` variable in the spec. Check each package's README for the switch it actually reads. The package also continues the project previously published as `opentelemetry-instrumentation-openai-v2`, whose last PyPI release was 2.4b0 on May 1, 2026. If you're on the old name, read the new package's changelog before you swap.

## Are the GenAI conventions stable?

No. Every GenAI document is marked Development. Under OpenTelemetry's stability rules, signals in Development may have breaking changes, and long-term dependencies shouldn't be taken against them.

That isn't theoretical. The v0.1.0 changelog lists breaking changes since semantic-conventions v1.41.0, including:

| What changed | Before (v1.41.0) | Now (v0.1.0) |
| --- | --- | --- |
| Token metric | One `gen_ai.client.token.usage` histogram with `gen_ai.token.type` | Separate `...inference.operation.input_tokens` and `...output_tokens` histograms |
| Inference duration | Reported on `gen_ai.client.operation.duration` | `gen_ai.client.inference.duration` |
| Workflows | Separate invoke workflow span, `gen_ai.workflow.name` | Merged into the invoke agent span; uses `gen_ai.agent.name` |
| Cache writes | `gen_ai.usage.cache_creation.input_tokens` | `gen_ai.usage.cache_write.input_tokens` |
| Mistral provider value | `mistral_ai` | `mistral` |

Even OpenTelemetry's own packages lag: the OpenAI instrumentation README still lists `mistral_ai` and the older `gen_ai.system` label. Expect the same drift in every tool.

### Timeline

| Date | Event |
| --- | --- |
| June 12, 2026 | semantic-conventions v1.42.0 deprecates `gen_ai.*` in the core repo and records the move |
| August 11, 2026 | Arize AX announces native ingestion of GenAI conventions |
| November 2, 2026 | semantic-conventions v1.45.0 released |
| November 21, 2026 | semantic-conventions-genai v0.1.0, the first standalone release (release commit date) |

The new repo's README still lists its schema URL as "TODO".

## How do the conventions handle prompts and personal data?

Content is off by default. In the spec, the environment variable `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT` takes four values: `NO_CONTENT` (the default), `SPAN_ONLY`, `EVENT_ONLY` and `SPAN_AND_EVENT`. An invalid value should fall back to `NO_CONTENT`. Individual packages may use a different variable name (see the OpenAI note above), so test that capture is really off before you ship.

Prompts often contain customer data. Decide retention, access and redaction before you switch capture on in production.

## Which tools support the GenAI conventions?

Based on vendor documentation as of November 2026, not hands-on testing.

| Tool | How to send | GenAI support | Watch for |
| --- | --- | --- | --- |
| Langfuse | OTLP over HTTP (JSON or protobuf) to `/api/public/otel`; no gRPC yet | Maps `gen_ai.request.model`, `gen_ai.usage.*`, `gen_ai.conversation.id` (as session) and tool call fields; infers observation type from `gen_ai.operation.name` | Check message mapping: its docs list `gen_ai.prompt` and `gen_ai.completion` for input and output |
| LangSmith | OTLP to your API URL plus `/otel` | Maps current and deprecated token spellings, request settings and message attributes | Prefers current names but reads `gen_ai.usage.prompt_tokens`; can fan out to a second backend via a Collector |
| Arize AX | Native ingestion since August 11, 2026 | Maps `gen_ai.*` into OpenInference fields and keeps the original attributes on the span | Leaves span kind unset if it can't classify an operation |
| Datadog Agent Observability (formerly LLM Observability) | OTLP http/protobuf with `dd-otlp-source=llmobs`, plus `dd_llmobs_enabled=true` to turn on conversion | Reads conventions from v1.37 on; `OTEL_SEMCONV_STABILITY_OPT_IN=gen_ai_latest_experimental` for frameworks that default older | Keeps only spans with `gen_ai.*` (or a few other framework) attributes and drops the rest; about 3 to 5 minutes before traces appear |

For pricing and evaluation features beyond the conventions, see our [LLM observability platforms roundup](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

### How we'd test portability

1. Instrument one agent with the official packages, content capture off.
2. Send the same run to two backends through one OpenTelemetry Collector.
3. Compare model, token counts, tool calls and parent-child structure field by field.
4. Repeat after any instrumentation or conventions upgrade.

## What we'd do

1. Pin your instrumentation packages and write down which conventions version they target.
2. Put every `gen_ai.*` name you set by hand in one constants file.
3. Start with `NO_CONTENT` in production and decide content retention in writing.
4. Emit evaluation scores as `gen_ai.evaluation.result` events on the span being judged.
5. Send one full agent run to a second backend this month to prove portability.

## Common questions

**What are OpenTelemetry GenAI semantic conventions?**
They're OpenTelemetry's shared names for telemetry from AI systems: model calls, agent runs, tool calls, token counts and evaluation scores, all under the gen_ai.* prefix. Any backend that reads them can show the same traces, so you aren't locked into one vendor's format.

**Are the OpenTelemetry GenAI conventions stable?**
No. As of November 28, 2026 every GenAI signal is at Development status, which means breaking changes may occur and long-term dependencies shouldn't be taken against them. Pin the version your instrumentation targets.

**Where did the GenAI semantic conventions move to?**
To a dedicated repository, open-telemetry/semantic-conventions-genai. The core repo recorded the move in v1.42.0, released June 12, 2026, and the new repo published its first standalone release, v0.1.0, in November 2026.

**Does OpenTelemetry record prompts and responses?**
Not by default. Content capture is controlled by OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT, which defaults to NO_CONTENT. You can opt into SPAN_ONLY, EVENT_ONLY or SPAN_AND_EVENT, but set retention and access rules first.

**What are the required attributes on a GenAI inference span?**
gen_ai.operation.name and gen_ai.provider.name are required. The model, error type and several request settings are conditionally required, and token usage, response ID and finish reasons are recommended.

**What's the difference between gen_ai.usage.input_tokens and gen_ai.usage.prompt_tokens?**
input_tokens is the current name; prompt_tokens is an older spelling. Some backends, LangSmith included, still read the old spelling, but new instrumentation should emit the current one.

**Which observability tools support the GenAI conventions?**
Langfuse, LangSmith, Arize AX and Datadog all document OTLP ingestion of gen_ai.* spans, each mapping them into its own data model. Check which convention version each one reads before you rely on a field.

**Which version of the GenAI conventions should I target?**
Target semantic-conventions-genai v0.1.0 for new work, since the gen_ai.* names in the core repo are deprecated. Write the version down next to your instrumentation, because your backend may still read an older one.

## Next move

Install the official instrumentation for your main model client this week and send one trace to two backends. If you route calls through a gateway, check what it emits against this table using our [LLM gateways comparison](https://lowob.com/research/best-llm-gateways/), and brush up on [traces and spans](https://lowob.com/research/what-are-traces-and-spans-in-llm-apps/).

## Changelog

- 2026-11-28: New title; added a gen_ai.* attribute reference table, span, metric and event tables, Python code examples, a tool support matrix (Langfuse, LangSmith, Arize AX, Datadog), the v0.1.0 standalone release and its breaking changes, and a dated spec timeline.
- 2026-11-28: Edited and fact-checked before launch: fixed the OpenAI package's content-capture variable (it reads OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT, not the spec name); removed an unsupported claim that the old openai-v2 package is security-patch only; corrected the v1.45.0 release date to November 2; updated Datadog to Agent Observability and its required conversion setting; added an eighth FAQ; added visual direction.
- 2026-11-16: Spec status checked.

## Sources

- [OpenTelemetry semantic-conventions-genai: repository README](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/README.md)
- [OpenTelemetry: Semantic conventions for generative AI systems (index of signals)](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/README.md)
- [OpenTelemetry: Client inference spans and metrics](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/client-inference.md)
- [OpenTelemetry: GenAI agent spans](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/gen-ai-agent-spans.md)
- [OpenTelemetry: Execute tool spans](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/execute-tool.md)
- [OpenTelemetry: GenAI spans and content capture configuration](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/gen-ai-spans.md)
- [OpenTelemetry: GenAI events](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/gen-ai-events.md)
- [OpenTelemetry: GenAI metrics](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/gen-ai-metrics.md)
- [OpenTelemetry: Inference token metrics](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/gen-ai-token-metrics.md)
- [OpenTelemetry semantic-conventions-genai: CHANGELOG (v0.1.0)](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/CHANGELOG.md)
- [OpenTelemetry semantic-conventions: CHANGELOG (v1.42.0 records the move)](https://raw.githubusercontent.com/open-telemetry/semantic-conventions/main/CHANGELOG.md)
- [OpenTelemetry semantic-conventions: releases](https://github.com/open-telemetry/semantic-conventions/releases)
- [OpenTelemetry semantic-conventions: v1.45.0 release](https://github.com/open-telemetry/semantic-conventions/releases/tag/v1.45.0)
- [OpenTelemetry semantic-conventions-genai: release commit for v0.1.0](https://github.com/open-telemetry/semantic-conventions-genai/commit/d0e74ba6c48bcc4ded473b1828a8212f06b23753)
- [OpenTelemetry semantic-conventions v1.41.0: GenAI metrics](https://raw.githubusercontent.com/open-telemetry/semantic-conventions/v1.41.0/docs/gen-ai/gen-ai-metrics.md)
- [OpenTelemetry specification: versioning and stability](https://raw.githubusercontent.com/open-telemetry/opentelemetry-specification/main/specification/versioning-and-stability.md)
- [OpenTelemetry: maturity levels](https://opentelemetry.io/docs/specs/otel/maturity-levels/index.md)
- [OpenTelemetry Python GenAI instrumentations](https://raw.githubusercontent.com/open-telemetry/opentelemetry-python-genai/main/README.md)
- [OpenTelemetry Python: opentelemetry-instrumentation-genai-openai](https://raw.githubusercontent.com/open-telemetry/opentelemetry-python-genai/main/instrumentation/opentelemetry-instrumentation-genai-openai/README.rst)
- [PyPI: opentelemetry-instrumentation-openai-v2](https://pypi.org/project/opentelemetry-instrumentation-openai-v2/)
- [Langfuse: OpenTelemetry integration](https://langfuse.com/integrations/native/opentelemetry)
- [Langfuse: OpenTelemetry languages](https://langfuse.com/resources/engineering/opentelemetry-languages.md)
- [LangSmith: Trace with OpenTelemetry](https://docs.langchain.com/langsmith/trace-with-opentelemetry)
- [Arize: Arize AX supports OpenTelemetry GenAI semantic conventions (August 11, 2026)](https://arize.com/blog/arize-ax-opentelemetry-genai-semantic-conventions/)
- [Datadog: Agent Observability OpenTelemetry instrumentation](https://docs.datadoghq.com/llm_observability/instrumentation/otel_instrumentation/)
- [Dash0: OpenTelemetry GenAI semantic conventions explained](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
