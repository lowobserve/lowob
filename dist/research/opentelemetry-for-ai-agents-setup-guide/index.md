# OpenTelemetry for AI agents: a setup guide

Source: https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-12
Function: Strategy

> Summary: Set up OpenTelemetry for an AI agent in six steps: pin GenAI v0.1.0, install the OpenAI instrumentation, keep content off, add agent spans, export over OTLP.

**OpenTelemetry for AI is the OpenTelemetry SDK plus the GenAI semantic conventions, a shared set of gen_ai.* names for model calls, agent runs and tool calls. To set it up for an agent, pin the conventions to semantic-conventions-genai v0.1.0, install the SDK with an OTLP exporter and an official model instrumentation, and leave content capture off. Add agent and tool spans by hand, then point the exporter at your backend. It worked when model and tool spans nest under one agent span and token counts match the usage your provider returns.**

**IN SHORT:** OpenTelemetry (OTel) is the open standard for traces, metrics and logs. For AI, it adds a naming standard, the GenAI semantic conventions, so a model call or tool call looks the same in every backend. That's what makes LLM tracing portable, because you instrument once and then switch or add backends by changing an endpoint. The instrumentation packages cover model calls, while agent and tool steps are usually yours to add. Everything is still at Development status, so pin your versions.

## Key facts

| Fact | Detail |
| --- | --- |
| Conventions to target | semantic-conventions-genai v0.1.0, first standalone release, tagged at a release commit dated November 21, 2026 ([CHANGELOG](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md)) |
| Status | Development: breaking changes may occur ([maturity levels](https://opentelemetry.io/docs/specs/otel/maturity-levels/)) |
| Python OpenAI instrumentation | opentelemetry-instrumentation-genai-openai 1.3b0, October 23, 2026; needs Python 3.10 or later; continues opentelemetry-instrumentation-openai-v2 ([PyPI](https://pypi.org/project/opentelemetry-instrumentation-genai-openai/)) |
| Content capture default | no_content: prompts and replies are not recorded ([PyPI](https://pypi.org/project/opentelemetry-instrumentation-genai-openai/)) |
| Langfuse endpoint | https://cloud.langfuse.com/api/public/otel (EU); HTTP only, no gRPC ([Langfuse](https://langfuse.com/integrations/native/opentelemetry)) |
| LangSmith endpoint | https://api.smith.langchain.com/otel (US); the exporter appends /v1/traces ([LangSmith](https://docs.langchain.com/langsmith/trace-with-opentelemetry)) |
| Arize AX endpoint | https://otlp.arize.com/v1/traces over HTTP, with arize-space-id and authorization headers ([Arize](https://arize.com/docs/ax/concepts/otel-openinference/exporter)) |
| Datadog delay | 3 to 5 minutes before traces appear in Agent Observability ([Datadog](https://docs.datadoghq.com/llm_observability/instrumentation/otel_instrumentation/)) |

## How does OpenTelemetry fit into an AI agent?

In an agent, OpenTelemetry comes in four pieces. Your app creates spans through the OTel SDK, and an instrumentation package adds the spans for model calls automatically. You can also run a Collector (a small service that receives, processes and forwards telemetry), which can batch, mask and fan out. Then a backend such as Langfuse, LangSmith, Datadog or Arize stores the traces and shows them to you.

![Four-step pipeline: your app with the OpenTelemetry SDK, instrumentation that adds inference spans plus hand-written agent and tool spans, an optional Collector, and a backend such as Langfuse, LangSmith, Datadog or Arize.](https://lowob.com/assets/research/batch-a/opentelemetry-for-ai-agents-setup-guide-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: [OpenTelemetry semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai); [Langfuse](https://langfuse.com/integrations/native/opentelemetry), [LangSmith](https://docs.langchain.com/langsmith/trace-with-opentelemetry), [Datadog](https://docs.datadoghq.com/llm_observability/instrumentation/otel_instrumentation/) and [Arize](https://arize.com/docs/ax/concepts/otel-openinference/exporter) OTLP docs*

**OpenTelemetry for AI agents: setup steps.** What to do, and how to know each step worked.

| Step | What to do | How to check |
| --- | --- | --- |
| 1. Pick a version | Target genai v0.1.0; write it down | Version in README |
| 2. Install | SDK, OTLP exporter, OpenAI instrumentation | pip list shows packages |
| 3. Content capture | Leave no_content in production | No prompt text on spans |
| 4. Agent and tool spans | invoke_agent and execute_tool by hand | Tool spans nest under agent |
| 5. Export | Set OTLP endpoint and headers | Trace appears in backend |
| 6. Verify | Compare tokens, model, tree | Matches provider usage |

*Table:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example; [OpenTelemetry semantic-conventions-genai v0.1.0](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md)*

## Step 1: Which conventions version should you pick?

semantic-conventions-genai v0.1.0. The gen_ai.* names in the core semantic-conventions repo were deprecated in v1.42.0 (June 12, 2026), and v0.1.0 is the new repo's only release. Write it in your README next to your package versions.

Read the spec at the v0.1.0 tag, not on the main branch. When **lowob** read it on December 12, 2026, main already held unreleased changes, including new attributes and 12 breaking changes, and a name copied from there may not exist in the version you pinned. The [GenAI conventions explainer](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/) lists what v0.1.0 renamed and what is waiting for the next release.

## Step 2: How do you install the instrumentation?

For a Python agent that calls OpenAI, install the SDK, the OTLP HTTP exporter and the official instrumentation. The package needs Python 3.10 or later.

```
pip install opentelemetry-sdk opentelemetry-exporter-otlp-proto-http \
  "opentelemetry-instrumentation-genai-openai==1.3b0" openai
```

The pin matters since the instrumentation is still a beta, and a new release can change the span and metric names it emits. Run `pip freeze` and commit the result so your SDK and exporter versions are fixed too. This guide's code was run against opentelemetry-sdk 1.46.1.

opentelemetry-instrumentation-genai-openai continues the project published as opentelemetry-instrumentation-openai-v2, whose last release was 2.4b0 on May 1, 2026. The new package uses the latest experimental conventions with no opt-in. It shipped four weeks before v0.1.0, so its output can differ from v0.1.0 in places; step 6 is how you find out. If you stay on openai-v2, set OTEL_SEMCONV_STABILITY_OPT_IN=gen_ai_latest_experimental, or it emits the older v1.30.0 shape.

Then wire up tracing once, at startup:

```
# tracing.py
from opentelemetry import trace
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor
from opentelemetry.exporter.otlp.proto.http.trace_exporter import OTLPSpanExporter
from opentelemetry.instrumentation.genai.openai import OpenAIInstrumentor

provider = TracerProvider(resource=Resource.create({"service.name": "support-agent"}))
provider.add_span_processor(BatchSpanProcessor(OTLPSpanExporter()))
trace.set_tracer_provider(provider)

OpenAIInstrumentor().instrument()
```

With no arguments, OTLPSpanExporter() reads its endpoint and headers from environment variables, which you'll set in step 5. This file only sets up traces. The instrumentation also emits token and duration metrics, plus content events if you turn them on, and those need a MeterProvider and a LoggerProvider configured the same way.

## Step 3: How should you set content capture?

Leave it off in production. The OpenAI package reads its own variable with lowercase values:

```
export OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT=no_content
```

no_content is also the default, so what this line does is make the choice explicit and visible in your deploy config. The other values are span_only, event_only and span_and_event. The spec's generic name is OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT with uppercase values, so check each package's README for the variable it actually reads. Only turn content on after you've decided on retention, access and masking, which [LLM tracing for customer-facing applications](https://lowob.com/research/llm-tracing-customer-facing-applications/) covers.

## Step 4: How do you add agent and tool spans by hand?

The instrumentation creates a span for each model call, but it doesn't know where your agent run starts or which function is a tool. You add those two span types yourself, using the v0.1.0 names:

```
# agent.py
import os
from openai import OpenAI
from opentelemetry import trace

import tracing  # noqa: F401  (sets up the provider)

tracer = trace.get_tracer("support-agent")
client = OpenAI()
MODEL = os.environ.get("MODEL", "gpt-6-luna")
AGENT = "support"

def call_tool(name, fn, *args):
    with tracer.start_as_current_span(f"execute_tool {name}") as span:
        span.set_attribute("gen_ai.operation.name", "execute_tool")
        span.set_attribute("gen_ai.tool.name", name)
        span.set_attribute("gen_ai.tool.type", "function")
        span.set_attribute("gen_ai.agent.name", AGENT)
        try:
            return fn(*args)
        except Exception as exc:
            span.set_attribute("error.type", type(exc).__qualname__)
            raise

def run_agent(question, order_id, conversation_id):
    with tracer.start_as_current_span(f"invoke_agent {AGENT}") as span:
        span.set_attribute("gen_ai.operation.name", "invoke_agent")
        span.set_attribute("gen_ai.agent.name", AGENT)
        span.set_attribute("gen_ai.conversation.id", conversation_id)

        order = call_tool("lookup_order", lookup_order, order_id)
        reply = client.chat.completions.create(  # traced by the instrumentation
            model=MODEL,
            messages=[{"role": "user", "content": f"{question}\n\nOrder: {order}"}],
        )
        return reply.choices[0].message.content
```

Here lookup_order stands for your own function. Both spans default to INTERNAL kind, which matches the spec. The context manager records exceptions and sets the error status for you, and the helper adds error.type, which the spec requires when an operation fails.

Three rules from the spec:

- **Operation name.** Use invoke_workflow instead of invoke_agent if your code, not the model, decides the steps.
- **Conversation ID.** Set gen_ai.conversation.id only when you have a real one. Don't fall back to a generated UUID or the trace ID.
- **Agent name.** Keep gen_ai.agent.name to a small, fixed set of values. It goes into span names and metrics.

The example only sets attributes that v0.1.0 defines. The main branch adds gen_ai.agent.invocation.root for marking the outermost run, but it's unreleased, so leave it out until a release includes it.

## Step 5: How do you export to Langfuse, LangSmith, Datadog or Arize?

Pick one backend and set its environment variables in your shell or deploy config. The endpoints and headers below come from each vendor's docs, checked December 12, 2026.

**Langfuse** (EU shown; US is us.cloud.langfuse.com). The header makes spans show in real time; without it data can lag up to 10 minutes.

```
OTEL_EXPORTER_OTLP_ENDPOINT="https://cloud.langfuse.com/api/public/otel"
OTEL_EXPORTER_OTLP_HEADERS="Authorization=Bearer sk-lf-...,langfuse-project-id=<your-project-id>,x-langfuse-ingestion-version=4"
```

**LangSmith** (US shown; EU is eu.api.smith.langchain.com). The exporter adds /v1/traces itself; a base URL that already ends in /v1/traces returns 404. The two agent headers go together: send both or neither. Langsmith-Project is now the legacy project header, and LangSmith rejects it with a 400 if you send it alongside the agent headers.

```
OTEL_EXPORTER_OTLP_ENDPOINT="https://api.smith.langchain.com/otel"
OTEL_EXPORTER_OTLP_HEADERS="x-api-key=<your-langsmith-api-key>,Langsmith-Agent-Id=<your-agent-id>,Langsmith-Agent-Environment=local"
```

**Datadog Agent Observability.** Use the OTLP trace endpoint shown in Datadog's docs for your site; it includes /v1/traces. The dd-otlp-source header names the source, and the dd_llmobs_enabled resource attribute turns on conversion. Datadog reads GenAI conventions from v1.37 on.

```
OTEL_EXPORTER_OTLP_TRACES_PROTOCOL=http/protobuf
OTEL_EXPORTER_OTLP_TRACES_ENDPOINT=<YOUR_OTLP_TRACE_ENDPOINT>
OTEL_EXPORTER_OTLP_TRACES_HEADERS="dd-api-key=<your-api-key>,dd-otlp-source=llmobs"
OTEL_RESOURCE_ATTRIBUTES="dd_llmobs_enabled=true"
```

**Arize AX.** The current header names are arize-space-id and authorization. Arize's [tracer docs](https://arize.com/docs/ax/instrument/configure-your-tracer) say the older space_id and api_key names are still accepted but deprecated. The project goes in the openinference.project.name resource attribute.

```
OTEL_EXPORTER_OTLP_TRACES_ENDPOINT="https://otlp.arize.com/v1/traces"
OTEL_EXPORTER_OTLP_TRACES_HEADERS="arize-space-id=<your-space-id>,authorization=<your-api-key>"
OTEL_RESOURCE_ATTRIBUTES="openinference.project.name=support-agent"
```

To send to two backends at once, run a Collector and fan out from it:

```
receivers:
  otlp:
    protocols:
      http:
        endpoint: 0.0.0.0:4318
processors:
  batch: {}
exporters:
  otlphttp/langfuse:
    endpoint: https://cloud.langfuse.com/api/public/otel
    headers:
      Authorization: "Bearer ${env:LANGFUSE_SECRET_KEY}"
      langfuse-project-id: "${env:LANGFUSE_PROJECT_ID}"
      x-langfuse-ingestion-version: "4"
  otlphttp/langsmith:
    endpoint: https://api.smith.langchain.com/otel
    headers:
      x-api-key: "${env:LANGSMITH_API_KEY}"
      Langsmith-Agent-Id: "${env:LANGSMITH_AGENT_ID}"
      Langsmith-Agent-Environment: "local"
service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [batch]
      exporters: [otlphttp/langfuse, otlphttp/langsmith]
```

Your app then points OTEL_EXPORTER_OTLP_ENDPOINT at the Collector, for example http://localhost:4318, and drops its own OTEL_EXPORTER_OTLP_HEADERS, since the keys now live in the Collector's environment.

**Export direct when** you have one backend and no masking needs. **Add a Collector when** you send to two backends, want to mask or drop attributes in one place, or don't want vendor keys in the app's environment.

## Step 6: How do you check it worked?

Run one agent request and look for four things:

1. **One trace, one root.** The invoke_agent span is the root. The execute_tool span and the chat span sit under it.
2. **Model and tokens.** The chat span is named chat plus the model, for example chat gpt-6-luna. It carries gen_ai.request.model, gen_ai.usage.input_tokens and gen_ai.usage.output_tokens. Compare them with the usage field in the provider's response; they should be equal.
3. **No content.** With no_content set, gen_ai.input.messages and gen_ai.output.messages should be absent.
4. **Nothing dropped.** Datadog keeps only spans with gen_ai.* attributes or a few framework-specific ones, so any custom span without them disappears there. Allow 3 to 5 minutes before you look.

If nothing arrives, check the endpoint path first. OTEL_EXPORTER_OTLP_ENDPOINT takes a base URL that the exporter extends with /v1/traces, which is the form the LangSmith and Langfuse examples use, but the OTEL_EXPORTER_OTLP_TRACES_ENDPOINT variable is used as written, so it needs the full path. After that, check the headers. A wrong key usually shows up as a 401 or 403 in your app's logs and not in the backend.

## What lowob would do

1. Write "semantic-conventions-genai v0.1.0" and your package versions in the repo README.
2. Ship steps 2 to 4 with content off, and wrap every tool in one helper like call_tool.
3. Send to one backend first, then add a Collector and a second backend to prove portability.
4. Re-run step 6 after every instrumentation upgrade, and read the package changelog before you raise the pin.

## Common questions

### What is OpenTelemetry for AI?

The OpenTelemetry standard plus its GenAI semantic conventions: shared gen_ai.* names for model calls, agent runs, tool calls and token usage, so any compatible backend can read your traces.

### Do I need a Collector?

No, the SDK can export straight to a backend over OTLP. A Collector helps when you want to mask data in one central place or send to two backends.

### Which Python package instruments OpenAI?

opentelemetry-instrumentation-genai-openai, version 1.3b0 as of December 12, 2026. It continues opentelemetry-instrumentation-openai-v2.

### Does the instrumentation create agent spans for me?

Not for plain client code, where it only traces the model calls. Agent frameworks may emit agent spans, and otherwise you add invoke_agent and execute_tool spans by hand.

### Will my prompts be sent to the backend?

Not by default, since content capture is set to no_content, but test that it's really off before you ship.

### How do I send OpenTelemetry traces to Langfuse?

Point an OTLP HTTP exporter at https://cloud.langfuse.com/api/public/otel (EU) or https://us.cloud.langfuse.com/api/public/otel (US). Send an Authorization header with Bearer and your secret key, a langfuse-project-id header, and x-langfuse-ingestion-version=4 so data shows in real time. Step 5 has the exact variables.

### Does Langfuse support gRPC?

Not yet, per its docs. Use OTLP over HTTP with JSON or protobuf.

## Next move

If you want tracing wired into your agent and backends without the trial and error, [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n07). And to see what else your stack needs, try the free [stack builder](https://lowob.com/synapse/stack/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n07)

Building a tool that belongs here? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

## Sources

- [OpenTelemetry semantic-conventions-genai: repository README](https://github.com/open-telemetry/semantic-conventions-genai)
- [OpenTelemetry semantic-conventions-genai: CHANGELOG (v0.1.0)](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md)
- [OpenTelemetry: GenAI agent spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md)
- [OpenTelemetry: Execute tool spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md)
- [OpenTelemetry: maturity levels](https://opentelemetry.io/docs/specs/otel/maturity-levels/)
- [PyPI: opentelemetry-instrumentation-genai-openai](https://pypi.org/project/opentelemetry-instrumentation-genai-openai/)
- [PyPI: opentelemetry-instrumentation-openai-v2](https://pypi.org/project/opentelemetry-instrumentation-openai-v2/)
- [Langfuse: OpenTelemetry integration](https://langfuse.com/integrations/native/opentelemetry)
- [LangSmith: Trace with OpenTelemetry](https://docs.langchain.com/langsmith/trace-with-opentelemetry)
- [Datadog: Agent Observability OpenTelemetry instrumentation](https://docs.datadoghq.com/llm_observability/instrumentation/otel_instrumentation/)
- [Arize AX: OTLP exporter](https://arize.com/docs/ax/concepts/otel-openinference/exporter)
- [Arize AX: Configure your tracer](https://arize.com/docs/ax/instrument/configure-your-tracer)

*Last checked December 12, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). OpenTelemetry for AI agents: a setup guide. **lowob**. Published December 12, 2026. [https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/](https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/)

BibTeX

```
@online{lowob2026opentelemetryforaiagentssetupguide,
  author  = {{lowob RESEARCH}},
  title   = {OpenTelemetry for AI agents: a setup guide},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

Dec 12, 2026: First published.
