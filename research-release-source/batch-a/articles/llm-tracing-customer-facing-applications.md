---
id: "BA-N01"
title: "LLM tracing for customer-facing applications: what to log and what to redact"
slug: "llm-tracing-customer-facing-applications"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "new"
datePublished: "2026-12-12"
dateModified: "2026-12-12"
canonical_candidate: "https://lowob.com/research/llm-tracing-customer-facing-applications/"
primary_section: "Strategy"
search_query: "llm tracing platforms for customer-facing applications"
secondary_queries: ["llm tracing pii redaction", "mask prompts in llm traces", "langfuse masking", "langsmith hide inputs outputs", "llm trace retention"]
seo_title: "LLM Tracing for Customer-Facing Apps: Log vs Redact"
meta_description: "Langfuse, LangSmith and Datadog can all trace customer-facing apps. Log structure on every turn, mask content before export and set short retention."
aeo_question: "What should you log and what should you redact when tracing a customer-facing LLM application?"
ai_summary: "Langfuse, LangSmith and Datadog Agent Observability all document the controls a customer-facing LLM app needs: masking before export, limits on who sees content, and retention settings. Log every turn's structure, model, token counts, finish reasons, tool names, errors and user feedback, but keep prompt and tool content off by default (OpenTelemetry's NO_CONTENT). When you need content, mask it in the client before export (Langfuse mask functions, LangSmith hide and anonymizer options), restrict who can see it (LangSmith added input/output access controls on November 17, 2026), and set retention as a backstop."
social_description: "What to log on every customer turn, where customer data hides in a trace, and how Langfuse, LangSmith and Datadog let you mask, restrict and expire it."
visual_alt: "Four opt-in attributes carry customer content in a trace. Span tree of one customer support turn with the content attributes highlighted for redaction: input messages, output messages, tool call arguments and tool call results. Model, tokens, tool names, errors and feedback scores are marked safe to keep."
robots: "index,follow"
language: "en-US"
reading_time: "9-minute read"
pillar: "Strategy"
charts: ["/assets/research/batch-a/llm-tracing-customer-facing-applications-1.svg"]
related_services: ["lowob SYNAPSE"]
cta_source: "batcha-ba-n01"
---

# LLM tracing for customer-facing applications: what to log and what to redact

*By [Chris Wells](https://lowob.com/about/#chris) · Published December 12, 2026 · 9-minute read · Strategy*

<section id="answer">

**Langfuse, LangSmith and Datadog Agent Observability all work as LLM tracing platforms for customer-facing applications: each documents masking before export, limits on who sees trace content, or both. Log the structure of every customer turn: model, tokens, finish reason, tool names, errors, latency and the user's feedback score. Keep prompt, reply and tool content off by default. When you need it, mask it in your app before it leaves, limit who can see it, and expire it on a short retention. Masking does the protecting, and retention only limits how long anything it missed stays around.**

</section>

**IN SHORT:** A customer-facing AI app puts your customers' words into every trace. Most debugging doesn't need those words. Structure, token counts and errors find the broken step. When content is worth keeping, the order of defense is: don't capture it, mask it before export, restrict who sees it, then delete it on schedule. Langfuse, LangSmith and Datadog each support some of this, and none does all of it by default.

## Key facts

| Fact | Detail |
|---|---|
| OpenTelemetry default | NO_CONTENT: prompts, replies and tool data are not recorded; invalid values fall back to it ([GenAI spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md)) |
| Langfuse client masking | Python mask_otel_spans hook masks any exported span attribute; legacy mask covers SDK data ([Langfuse](https://langfuse.com/docs/observability/features/masking)) |
| Langfuse server masking | Self-hosted, Enterprise license, OTLP endpoint only; callback fails open by default ([Langfuse](https://langfuse.com/self-hosting/security/data-masking)) |
| LangSmith masking | LANGSMITH_HIDE_INPUTS and LANGSMITH_HIDE_OUTPUTS, plus regex rules via create_anonymizer ([LangSmith](https://docs.langchain.com/langsmith/mask-inputs-outputs)) |
| LangSmith access controls | November 17, 2026: control who sees trace inputs and outputs; Enterprise plans ([LangChain](https://langchain.com/blog/protect-sensitive-data-in-your-traces-new-controls-in-langsmith)) |
| Datadog retention | 15 days included; 30, 60 or 90 days for $6.50, $8 or $9 per 10,000 spans a month ([Datadog](https://www.datadoghq.com/pricing/?product=llm-observability)) |
| Langfuse retention | Per-project setting on Pro and Enterprise, minimum 3 days ([Langfuse](https://langfuse.com/docs/administration/data-retention)) |

## Why is tracing a customer-facing app different?

Because the inputs belong to someone else. An internal tool's prompts are your team's text. A support bot's prompts are names, order numbers, addresses and complaints. A trace copies that text into another system, often another vendor, with its own staff access, retention and backups.

That's no reason to stop tracing. A customer-facing app needs it more, because failures reach customers. What works is separating the metadata you always need from the content you rarely need.

## Where does customer data hide in a trace?

In four places, all of them opt-in under the OpenTelemetry GenAI conventions: input messages, output messages, tool call arguments and tool call results. System instructions and tool definitions are also content attributes, but they usually hold your own text and nothing from the customer.

![Four opt-in attributes carry customer content in a trace. Span tree of one customer support turn with the content attributes highlighted for redaction: input messages, output messages, tool call arguments and tool call results. Model, tokens, tool names, errors and feedback scores are marked safe to keep.](/assets/research/batch-a/llm-tracing-customer-facing-applications-1.svg)
*Chart: **lowob** RESEARCH. Source: [OpenTelemetry semantic-conventions-genai v0.1.0](https://github.com/open-telemetry/semantic-conventions-genai/tree/main/docs/gen-ai); **lowob** worked example*

Two more leak paths are easy to miss. Model replies can echo what the customer said, so masking inputs alone is not enough. And Langfuse warns against putting personal data in OpenTelemetry baggage (context values that propagate across services), since it travels with every downstream call, including calls to third-party APIs ([Langfuse](https://langfuse.com/integrations/native/opentelemetry)).

## What should you log on every turn?

Log these on every customer turn, with content capture off:

- **Agent or conversation span:** gen_ai.conversation.id and a user ID you can look up internally but that doesn't identify the person on its own. A hash or internal account ID works.
- **Model call:** gen_ai.request.model, input and output tokens, gen_ai.response.finish_reasons, latency.
- **Tool calls:** gen_ai.tool.name, gen_ai.tool.call.id, error.type when a tool failed.
- **Outcome:** whether a human took over, and the user's feedback score.

That is enough to answer most support questions: which conversations failed, at which step, on which model, and at what cost. For the full per-step list in agent workflows, see [LLM observability for multi-step agents](/research/llm-observability-multi-step-agents/).

## What do the content capture levels mean?

The OpenTelemetry spec defines four values for OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT.

**OpenTelemetry GenAI content capture levels.** Default is NO_CONTENT.

| Value | Where content goes | Use it for |
|---|---|---|
| NO_CONTENT (default) | Nowhere: metadata only | Production default |
| SPAN_ONLY | Span attributes | Debug with masking on |
| EVENT_ONLY | Log events, separate pipeline | Different retention for content |
| SPAN_AND_EVENT | Both | Short-lived debugging only |
| Invalid value | Falls back to NO_CONTENT | Test that it is really off |

*Table: **lowob** RESEARCH. Source: [OpenTelemetry semantic-conventions-genai, gen-ai-spans.md](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md)*

EVENT_ONLY is the useful middle ground. Content goes to log events, which can flow through a separate pipeline with shorter retention and tighter access than your spans. The spec also allows upload hooks that store content elsewhere and leave only a reference on the span.

Packages don't always use the spec's variable name. The official Python OpenAI instrumentation reads OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT with lowercase values ([PyPI](https://pypi.org/project/opentelemetry-instrumentation-genai-openai/)). Its default is also no_content, but test that capture is really off before launch: send one request in staging and confirm the exported span has no message attributes.

```bash
export OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT=no_content
```

## How do you mask data before it leaves your app?

Mask in the client, so raw customer data never reaches the tracing vendor. This is also how to redact PII from LLM traces: replace or delete the content attributes before export, and keep the metadata. What each platform documents:

**Langfuse.** The Python SDK's recommended hook, mask_otel_spans, runs at export time on raw span attributes, including those from third-party instrumentations. It returns patches that delete or replace attributes. The older mask function covers only data passed through Langfuse SDK calls. In JavaScript, the mask function sits on LangfuseSpanProcessor and applies to input, output and metadata. One limit: mask_otel_spans only changes spans sent by that Langfuse client. Other exporters still get the raw spans. It also cannot change span names, events or resource attributes, so keep customer data out of those.

**Langfuse self-hosted, server side.** An Enterprise-licensed callback can mask OTLP data as it is ingested. Treat it as a safety net behind client-side masking. It covers only the OTLP endpoint (/api/public/otel); events sent to the legacy ingestion endpoint skip it. By default it fails open: if your callback fails or times out, events are processed unmasked. Set LANGFUSE_INGESTION_MASKING_CALLBACK_FAIL_CLOSED to true to drop those events instead.

**LangSmith.** Set LANGSMITH_HIDE_INPUTS=true and LANGSMITH_HIDE_OUTPUTS=true to send no inputs or outputs at all. For partial masking, create_anonymizer takes regex rules, such as one that replaces email addresses with a placeholder. By default it searches 10 nesting levels deep, so raise max_depth for deeply nested payloads. Per-function processing via process_inputs and process_outputs is also available, and it takes precedence over client-level rules.

**Datadog Agent Observability.** It integrates with Datadog's Sensitive Data Scanner to find and redact sensitive data, and its SDK span processors can modify inputs and outputs or drop spans before they are sent.

**Any OTel pipeline.** An OpenTelemetry Collector can mask with its attributes, redaction or transform processors. That happens after data leaves your app, so run the Collector inside your own trust boundary.

**Pick this when:**

- **Langfuse:** you want one hook that masks every exported span, or you need to self-host so traces stay in your network.
- **LangSmith:** you want to switch inputs and outputs off with two environment variables, or you are on Enterprise and need to limit who reads content.
- **Datadog Agent Observability:** you already run Datadog and want its Sensitive Data Scanner applied to LLM spans.

For plan prices, see [LLM observability pricing compared](/research/llm-observability-pricing-compared/). For a wider shortlist, see [LLM observability tools: 10 platforms compared](/research/top-5-llm-observability-and-evaluation-platforms/).

## Who should be able to see trace content?

As few people as the job needs. Engineers debugging latency need the run tree and token counts and can work without the conversation. Support leads reviewing bad answers may need the text, for their own customers only.

LangSmith added this split on November 17, 2026: admins can limit who sees inputs and outputs while run trees, latency and cost stay visible, group users with per-workspace permissions, and write trace-level policies on metadata such as customer ID. These controls are on Enterprise plans. LangSmith stores the complete trace and restricts access to it; it doesn't redact the stored copy. Datadog scopes access to AI application data by its ml_app tag through Data Access Control.

## How long should you keep traces?

Only as long as you use them. LLM trace retention is the backstop for whatever masking missed. List-price options as of December 12, 2026:

**Trace retention options by platform.**

| Platform | Default retention | Longer or shorter |
|---|---|---|
| Datadog | 15 days | 30/60/90 days: $6.50/$8/$9 per 10k spans/mo |
| Langfuse Hobby / Core | 30 / 90 days access | Upgrade plan |
| Langfuse Pro | 3 years access | Per-project setting, minimum 3 days |
| LangSmith | 14 days (base traces) | Extended: 180 days, extra fee |
| Arize AX Free / Pro | 15 / 30 days | Enterprise: custom |
| Braintrust Starter / Pro | 14 / 30 days | Pro: up to 180 days, $0.50/GB/mo |

*Table: **lowob** RESEARCH. Source: [Datadog](https://www.datadoghq.com/pricing/?product=llm-observability), [Langfuse](https://langfuse.com/pricing), [LangChain](https://www.langchain.com/pricing), [Arize](https://arize.com/pricing/) and [Braintrust](https://www.braintrust.dev/pricing) pricing pages; [Langfuse data retention docs](https://langfuse.com/docs/administration/data-retention)*

Set retention to the longest gap between a customer conversation and the moment someone would open its trace, such as your support reopen window or your eval review cycle. Then pick the plan that covers it. The defaults run from 14 days (LangSmith base traces, Braintrust Starter) to 3 years (Langfuse Pro).

On Langfuse, longer access on a plan is not the same as a retention policy. The per-project deletion setting is on Pro and Enterprise, with a 3-day minimum. It deletes traces, observations, scores and media, but not audit logs or datasets. Self-hosted Langfuse keeps data indefinitely unless you set a policy, which needs the Enterprise Edition. Copies saved into datasets for evaluation outlive trace retention, so mask before you save them.

## How do you capture user feedback?

Attach it to the trace the customer is rating, so you can filter bad answers and see the step behind them.

- **Langfuse:** feedback is a score on the trace. The browser SDK can send it with a key that has scores-only permissions, and the server SDK uses create_score with the trace ID.
- **LangSmith:** create_feedback attaches a score to a run ([LangSmith](https://docs.langchain.com/langsmith/attach-user-feedback)).
- **OpenTelemetry:** a gen_ai.evaluation.result event on the span being judged.

A thumbs-down plus the trace structure usually tells you what broke without reading the conversation.

## What we'd do

1. Ship with content capture at no_content and test it in staging.
2. Log conversation ID, a non-identifying user ID, model, tokens, tool names, errors and feedback on every turn.
3. If you need content, mask it client-side first and route it to a separate store with shorter retention.
4. Limit who can see inputs and outputs, and write retention down per project.
5. Re-test masking after every SDK or instrumentation upgrade.

## Common questions

### Which LLM tracing platforms work for customer-facing applications?

Langfuse, LangSmith and Datadog Agent Observability all document client-side masking or access controls. Pick based on where masking runs and who can see stored content.

### How do you redact PII from LLM traces?

Keep content capture off, or mask prompts, replies and tool data in your app before export. Langfuse uses a mask function, LangSmith uses hide variables and anonymizer rules, and Datadog uses SDK span processors plus its Sensitive Data Scanner.

### How does Langfuse masking work?

In Python, the mask_otel_spans hook runs at export and deletes or replaces span attributes, including those from third-party instrumentations. In JavaScript, a mask function on LangfuseSpanProcessor covers input, output and metadata. Server-side masking is for self-hosted deployments with an Enterprise license.

### How do I hide inputs and outputs in LangSmith?

Set LANGSMITH_HIDE_INPUTS=true and LANGSMITH_HIDE_OUTPUTS=true. Both work with the LangSmith SDK and LangChain. For partial masking, pass regex rules to create_anonymizer.

### Does OpenTelemetry log prompts by default?

No. The default is NO_CONTENT. Packages may read a different variable, so test it.

### Is masking or retention more important?

Masking, because masked data was never there. Retention only limits how long a leak lasts.

### Can LangSmith hide inputs from some users?

Yes, on Enterprise plans since November 17, 2026. Run trees, latency and cost stay visible.

### Can Langfuse mask data on the server?

Self-hosted, with an Enterprise license, through an ingestion callback. It fails open by default.

### How long should LLM traces be kept?

Only as long as someone uses them. Default retention runs from 14 days on LangSmith base traces to 3 years on Langfuse Pro. Langfuse Pro and Enterprise can delete data per project after as little as 3 days.

### Should I store user IDs in traces?

Store an internal ID or hash in place of a name or email, and set it on every span so filtering works.

## Next move

If you want tracing set up for a customer-facing app with masking, access and retention decided up front, [Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batcha-ba-n01). To see where tracing fits in your stack, try the free [stack builder](/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](/contact/?offer=review&source=batcha-ba-n01).

## Related research

- [LLM observability for multi-step agents: what to trace and why](/research/llm-observability-multi-step-agents/)
- [OpenTelemetry for AI agents: a setup guide](/research/opentelemetry-for-ai-agents-setup-guide/)
- [Langfuse vs LangSmith](/research/langfuse-vs-langsmith/)
- [LLM observability pricing compared](/research/llm-observability-pricing-compared/)
- [LLM observability tools: 10 platforms compared](/research/top-5-llm-observability-and-evaluation-platforms/)
- [AI support agents: renewal season](/research/renewal-season/08-ai-support-agents/)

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

*Last checked December 12, 2026. Written by Chris Wells, **lowob**.*
