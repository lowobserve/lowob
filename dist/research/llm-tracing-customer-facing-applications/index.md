# LLM tracing for customer-facing applications: what to log and what to redact

Source: https://lowob.com/research/llm-tracing-customer-facing-applications/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-12
Updated: 2026-12-23
Function: Strategy

> Summary: Langfuse, LangSmith and Datadog can all trace customer-facing apps. Log structure on every turn, mask content before export and set short retention.

**Langfuse, LangSmith and Datadog Agent Observability all work as LLM tracing platforms for customer-facing applications, since each documents a way to mask or drop content before it leaves your app. For every customer turn, log the structure, meaning model, tokens, finish reason, tool names, errors, latency and the user's feedback score, and keep prompt, reply and tool content off by default. When you do need that content, mask it in your app before it leaves, limit who can see it, and expire it on a short retention. Masking does the protecting, and retention only limits how long anything it missed stays around.**

**IN SHORT:** A customer-facing AI app puts your customers' words into every trace, and most debugging doesn't need them, because structure, token counts and errors will find the broken step. When content is worth keeping, your first defense is not capturing it, then masking it before export, then restricting who sees it, and then deleting it on schedule. Langfuse, LangSmith and Datadog each support some of this, and none does all of it by default.

## Key facts

| Fact | Detail |
| --- | --- |
| OpenTelemetry default | NO_CONTENT: prompts, replies and tool data are not recorded; invalid values fall back to it ([GenAI spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md)) |
| Langfuse client masking | Python mask_otel_spans hook masks any exported span attribute; legacy mask covers SDK data ([Langfuse](https://langfuse.com/docs/observability/features/masking)) |
| Langfuse server masking | Self-hosted, Enterprise license, OTLP endpoint only; callback fails open by default ([Langfuse](https://langfuse.com/self-hosting/security/data-masking)) |
| LangSmith masking | LANGSMITH_HIDE_INPUTS and LANGSMITH_HIDE_OUTPUTS, plus regex rules via create_anonymizer ([LangSmith](https://docs.langchain.com/langsmith/mask-inputs-outputs)) |
| LangSmith access controls | November 17, 2026: control who sees trace inputs and outputs; Enterprise plans ([LangChain](https://langchain.com/blog/protect-sensitive-data-in-your-traces-new-controls-in-langsmith)) |
| Datadog retention | 15 days included; 30, 60 or 90 days for $6.50, $8 or $9 per 10,000 spans a month ([Datadog](https://www.datadoghq.com/pricing/?product=llm-observability)) |
| Langfuse retention | Per-project setting on Pro and Enterprise, minimum 3 days ([Langfuse](https://langfuse.com/docs/administration/data-retention)) |

## Why is tracing a customer-facing app different?

Because the inputs belong to someone else. With an internal tool the prompts are your team's own text, but a support bot's prompts are names, order numbers, addresses and complaints. A trace copies all of that into another system, often another vendor's, which has its own staff access, retention and backups.

That's no reason to stop tracing. A customer-facing app needs it even more, because its failures reach customers, and what works is keeping the metadata you always need separate from the content you rarely need.

## Where does customer data hide in a trace?

It hides in four places, which are input messages, output messages, tool call arguments and tool call results, and all of them are opt-in under the OpenTelemetry GenAI conventions. System instructions and tool definitions are also content attributes, but they usually hold your own text and nothing from the customer.

![Four opt-in attributes carry customer content in a trace. Span tree of one customer support turn with the content attributes highlighted for redaction: input messages, output messages, tool call arguments and tool call results. Model, tokens, tool names, errors and feedback scores are marked safe to keep.](https://lowob.com/assets/research/batch-a/llm-tracing-customer-facing-applications-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: [OpenTelemetry semantic-conventions-genai v0.1.0](https://github.com/open-telemetry/semantic-conventions-genai/tree/main/docs/gen-ai);* ***lowob*** *worked example*

There are two more leak paths that are easy to miss. Model replies can echo what the customer said, so masking only the inputs isn't enough. Langfuse also warns against putting personal data in OpenTelemetry baggage (context values that propagate across services), since it travels with every downstream call, including calls to third-party APIs ([Langfuse](https://langfuse.com/integrations/native/opentelemetry)).

## What should you log on every turn?

Log these on every customer turn, with content capture off:

- **Agent or conversation span:** gen_ai.conversation.id and a user ID you can look up internally but that doesn't identify the person on its own. A hash or internal account ID works.
- **Model call:** gen_ai.request.model, input and output tokens, gen_ai.response.finish_reasons, latency.
- **Tool calls:** gen_ai.tool.name, gen_ai.tool.call.id, error.type when a tool failed.
- **Outcome:** whether a human took over, and the user's feedback score.

That's enough to answer most support questions, like which conversations failed, at which step, on which model and at what cost. If you're running agent workflows, the full per-step list is in [LLM observability for multi-step agents](https://lowob.com/research/llm-observability-multi-step-agents/).

## What do the content capture levels mean?

The OpenTelemetry spec defines four values for OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT.

**OpenTelemetry GenAI content capture levels.** Default is NO_CONTENT.

| Value | Where content goes | Use it for |
| --- | --- | --- |
| NO_CONTENT (default) | Nowhere: metadata only | Production default |
| SPAN_ONLY | Span attributes | Debug with masking on |
| EVENT_ONLY | Log events, separate pipeline | Different retention for content |
| SPAN_AND_EVENT | Both | Short-lived debugging only |
| Invalid value | Falls back to NO_CONTENT | Test that it is really off |

*Table:* ***lowob*** *RESEARCH. Source: [OpenTelemetry semantic-conventions-genai, gen-ai-spans.md](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md)*

EVENT_ONLY is the useful middle ground. It sends content to log events, which can flow through a separate pipeline with shorter retention and tighter access than your spans. The spec also allows upload hooks that store the content somewhere else and leave only a reference on the span.

Packages don't always use the spec's variable name, and the official Python OpenAI instrumentation reads OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT with lowercase values ([PyPI](https://pypi.org/project/opentelemetry-instrumentation-genai-openai/)). Its default is also no_content, but test that capture is really off before launch by sending one request in staging and confirming the exported span has no message attributes.

```
export OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT=no_content
```

## How do you mask data before it leaves your app?

Mask in the client, so raw customer data never reaches the tracing vendor. That's also how you redact PII from LLM traces, by replacing or deleting the content attributes before export and keeping the metadata. Here's what each platform documents.

**Langfuse.** The Python SDK's recommended hook, mask_otel_spans, runs at export time on raw span attributes, including ones from third-party instrumentations, and returns patches that delete or replace them. The older mask function only covers data passed through Langfuse SDK calls, and in JavaScript the mask function sits on LangfuseSpanProcessor and applies to input, output and metadata. One limit is that mask_otel_spans only changes spans sent by that Langfuse client, and other exporters still get the raw spans. It also can't change span names, events or resource attributes, so keep customer data out of those.

**Langfuse self-hosted, server side.** An Enterprise-licensed callback can mask OTLP data as it's ingested, and you should treat it as a safety net behind client-side masking. It only covers the OTLP endpoint (/api/public/otel), which means events sent to the legacy ingestion endpoint skip it. It also fails open by default: if your callback fails or times out, events are processed unmasked. Set LANGFUSE_INGESTION_MASKING_CALLBACK_FAIL_CLOSED to true to drop those events instead.

**LangSmith.** Set LANGSMITH_HIDE_INPUTS=true and LANGSMITH_HIDE_OUTPUTS=true to send no inputs or outputs at all. If you only want partial masking, create_anonymizer takes regex rules, such as one that replaces email addresses with a placeholder, and it searches 10 nesting levels deep by default, so raise max_depth for deeply nested payloads. You can also process per function with process_inputs and process_outputs, which take precedence over client-level rules.

**Datadog Agent Observability.** It integrates with Datadog's Sensitive Data Scanner to find and redact sensitive data, and its SDK span processors can modify inputs and outputs or drop spans before they are sent.

**Any OTel pipeline.** An OpenTelemetry Collector can mask with its attributes, redaction or transform processors. That happens after the data has left your app, so run the Collector inside your own trust boundary.

**Pick this when:**

- **Langfuse:** you want one hook that masks every exported span, or you need to self-host so traces stay in your network.
- **LangSmith:** you want to switch inputs and outputs off with two environment variables, or you are on Enterprise and need to limit who reads content.
- **Datadog Agent Observability:** you already run Datadog and want its Sensitive Data Scanner applied to LLM spans.

For plan prices, see [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/). For a wider shortlist and a way to test it, see [agent observability tools compared for small teams](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

## Who should be able to see trace content?

As few people as the job needs. An engineer debugging latency needs the run tree and token counts and can work without the conversation, while a support lead reviewing bad answers may need the text, but only for their own customers.

LangSmith added this split on November 17, 2026. Admins can now limit who sees inputs and outputs while run trees, latency and cost stay visible, group users with per-workspace permissions, and write trace-level policies on metadata such as customer ID. These controls are on Enterprise plans. LangSmith still stores the complete trace and restricts access to it, and it doesn't redact the stored copy. Datadog scopes access to AI application data by its ml_app tag through Data Access Control.

## How long should you keep traces?

Only as long as you're using them. Think of LLM trace retention as the backstop for whatever masking missed. These are the list-price options as of December 12, 2026.

**Trace retention options by platform.**

| Platform | Default retention | Longer or shorter |
| --- | --- | --- |
| Datadog | 15 days | 30/60/90 days: $6.50/$8/$9 per 10k spans/mo |
| Langfuse Hobby / Core | 30 / 90 days access | Upgrade plan |
| Langfuse Pro | 3 years access | Per-project setting, minimum 3 days |
| LangSmith | 14 days (base traces) | Extended: 180 days, $2.50 more per 1,000 traces (read December 23, 2026) |
| Arize AX Free / Pro | 15 / 30 days | Enterprise: custom |
| Braintrust Starter / Pro | 14 / 30 days | Pro: up to 180 days, $0.50/GB/mo |

*Table:* ***lowob*** *RESEARCH. Source: [Datadog](https://www.datadoghq.com/pricing/?product=llm-observability), [Langfuse](https://langfuse.com/pricing), [LangChain](https://www.langchain.com/pricing), [Arize](https://arize.com/pricing/) and [Braintrust](https://www.braintrust.dev/pricing) pricing pages; [Langfuse data retention docs](https://langfuse.com/docs/administration/data-retention)*

A good way to set retention is to find the longest gap between a customer conversation and the moment someone would open its trace, such as your support reopen window or your eval review cycle, and then pick the plan that covers it. The defaults run from 14 days (LangSmith base traces, Braintrust Starter) to 3 years (Langfuse Pro).

On Langfuse, getting longer access on a plan isn't the same as having a retention policy. The per-project deletion setting is on Pro and Enterprise with a 3-day minimum, and it deletes traces, observations, scores and media, but not audit logs or datasets. Self-hosted Langfuse keeps data indefinitely unless you set a policy, which needs the Enterprise Edition. Copies you've saved into datasets for evaluation outlive trace retention, so mask before you save them.

## How do you capture user feedback?

Attach it to the trace the customer is rating, and then you can filter for bad answers and see the step behind each one.

- **Langfuse:** feedback is a score on the trace. The browser SDK can send it with a key that has scores-only permissions, and the server SDK uses create_score with the trace ID.
- **LangSmith:** create_feedback attaches a score to a run ([LangSmith](https://docs.langchain.com/langsmith/attach-user-feedback)).
- **OpenTelemetry:** a gen_ai.evaluation.result event on the span being judged.

With a thumbs-down and the trace structure, you can usually tell what broke without reading the conversation.

## What lowob would do

1. Ship with content capture at no_content and test it in staging.
2. Log conversation ID, a non-identifying user ID, model, tokens, tool names, errors and feedback on every turn.
3. If you need content, mask it client-side first and route it to a separate store with shorter retention.
4. Limit who can see inputs and outputs, and write retention down per project.
5. Re-test masking after every SDK or instrumentation upgrade.

## Common questions

### Which LLM tracing platforms work for customer-facing applications?

Langfuse, LangSmith and Datadog Agent Observability all do, because each one documents a way to mask or drop content in your own app before it's sent. LangSmith, on Enterprise plans, and Datadog can also limit who sees what's stored. Which one to pick depends on where you want the masking to run and who needs to read the content.

### How do you redact PII from LLM traces?

Keep content capture off, or mask prompts, replies and tool data in your app before export. Langfuse uses the mask_otel_spans hook in Python or a mask function in JavaScript, LangSmith uses hide variables and anonymizer rules, and Datadog uses SDK span processors plus its Sensitive Data Scanner.

### How does Langfuse masking work?

In Python, the mask_otel_spans hook runs at export and deletes or replaces span attributes, including those from third-party instrumentations. In JavaScript, a mask function on LangfuseSpanProcessor covers input, output and metadata. Server-side masking is for self-hosted deployments with an Enterprise license.

### How do I hide inputs and outputs in LangSmith?

Set LANGSMITH_HIDE_INPUTS=true and LANGSMITH_HIDE_OUTPUTS=true. Both work with the LangSmith SDK and LangChain. For partial masking, pass regex rules to create_anonymizer.

### Does OpenTelemetry log prompts by default?

No. The default is NO_CONTENT. Packages may read a different variable, so test it.

### Is masking or retention more important?

Masking is, because masked data was never there, while retention only limits how long a leak lasts.

### Can LangSmith hide inputs from some users?

Yes, on Enterprise plans since November 17, 2026. Run trees, latency and cost stay visible.

### Can Langfuse mask data on the server?

Yes, if you self-host with an Enterprise license, through an ingestion callback. It fails open by default.

### How long should LLM traces be kept?

Only as long as someone uses them. Default retention runs from 14 days on LangSmith base traces to 3 years on Langfuse Pro. Langfuse Pro and Enterprise can delete data per project after as little as 3 days.

### Should I store user IDs in traces?

Store an internal ID or hash in place of a name or email, and set it on every span so filtering works.

## Next move

If you want tracing set up for a customer-facing app with masking, access and retention decided up front, [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n01). To see where tracing fits in your stack, try the free [stack builder](https://lowob.com/synapse/stack/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n01)

Building a tool that belongs here? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

## Sources

- [OpenTelemetry: GenAI spans and content capture](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md)
- [OpenTelemetry: Execute tool spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md)
- [PyPI: opentelemetry-instrumentation-genai-openai](https://pypi.org/project/opentelemetry-instrumentation-genai-openai/)
- [Langfuse: Masking](https://langfuse.com/docs/observability/features/masking)
- [Langfuse: Server-side ingestion masking (self-hosted)](https://langfuse.com/self-hosting/security/data-masking)
- [Langfuse: Data retention](https://langfuse.com/docs/administration/data-retention)
- [Langfuse: User feedback](https://langfuse.com/docs/observability/features/user-feedback)
- [Langfuse: OpenTelemetry integration](https://langfuse.com/integrations/native/opentelemetry)
- [Langfuse: Pricing](https://langfuse.com/pricing)
- [LangSmith: Mask inputs and outputs](https://docs.langchain.com/langsmith/mask-inputs-outputs)
- [LangChain: Protect sensitive data in your traces, new controls in LangSmith (November 17, 2026)](https://langchain.com/blog/protect-sensitive-data-in-your-traces-new-controls-in-langsmith)
- [LangSmith: Attach user feedback](https://docs.langchain.com/langsmith/attach-user-feedback)
- [LangChain: Pricing](https://www.langchain.com/pricing)
- [Datadog: Agent Observability data security and RBAC](https://docs.datadoghq.com/llm_observability/data_security_and_rbac/)
- [Datadog: Pricing](https://www.datadoghq.com/pricing/?product=llm-observability)
- [Arize: Pricing](https://arize.com/pricing/)
- [Braintrust: Pricing](https://www.braintrust.dev/pricing)

*Last checked December 12, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). LLM tracing for customer-facing applications: what to log and what to redact. **lowob**. Published December 12, 2026, updated December 23, 2026. [https://lowob.com/research/llm-tracing-customer-facing-applications/](https://lowob.com/research/llm-tracing-customer-facing-applications/)

BibTeX

```
@online{lowob2026llmtracingcustomerfacingapplications,
  author  = {{lowob RESEARCH}},
  title   = {LLM tracing for customer-facing applications: what to log and what to redact},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/llm-tracing-customer-facing-applications/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added LangSmith's fee for keeping traces 180 days.
- Dec 12, 2026: First published.
