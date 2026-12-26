# OpenTelemetry GenAI Migration Checklist: Moving to semantic-conventions-genai v0.1.0

Source: https://lowob.com/research/opentelemetry-genai-migration-checklist/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: A checklist for moving to OpenTelemetry semantic-conventions-genai v0.1.0: 20 breaking changes, the renames that matter, migration order, and what is new.

Moving to semantic-conventions-genai v0.1.0 means handling **20 breaking changes**. The ones most teams hit first are the token metric split, the new inference duration metric, the cache_write rename, workflows merging into the agent span, and mistral_ai becoming mistral. As of December 23, 2026 the changelog lists no newer release, and every GenAI document was still at Development status when checked on December 9.

**IN SHORT:** Start by pinning what you emit and listing every renamed name across your code and dashboards. Then centralize attribute names, upgrade instrumentation and check each backend field by field, and pick up the new per-run call metrics and prompt version attribute while you're there.

**What this means for 2027:** The GenAI conventions are still at Development status, so expect more renames. If your team keeps every gen_ai.* name in one file and tests against two backends, you'll have a lot less to change when the next release comes.

## Key facts

| Fact | Value |
| --- | --- |
| Target version | semantic-conventions-genai v0.1.0, depends on semantic-conventions v1.45.0 |
| Changelog entries in v0.1.0 | 20 breaking changes, 2 deprecations, 1 new component, 30 enhancements, 4 bug fixes, 19 clarifications |
| Newer release since November 28 | None as of December 23, 2026. New entries are collected in the repository's changelog.d folder before a release |
| Status | Development for every GenAI document |
| Schema URL | Still "TODO" in the repository README |
| Content capture default | OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT = NO_CONTENT |
| Checked | December 9, 2026, on the GitHub repository |

Background on the conventions is in the [GenAI semantic conventions explainer](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/) (verified November 28, 2026).

## What changed since November 28?

Nothing has been released. On December 23 the changelog still listed v0.1.0 as the only release. Its Unreleased section was empty, but that doesn't mean nothing is coming, because a note in the file says new entries go into a changelog.d folder first. That folder is the place to look for the next set of renames. When checked on December 9, the GenAI index was marked Development and the README's schema URL still read "TODO." So the migration target is the same one **lowob**'s conventions explainer described in November.

![Statistic chart: 20 breaking changes in semantic-conventions-genai v0.1.0, out of 76 changelog entries, plus 30 enhancements, 2 deprecations and 19 clarifications. Source: OpenTelemetry changelog.](https://lowob.com/research/opentelemetry-genai-migration-checklist/chart-changes.svg)

## What's on the migration checklist?

These are the breaking changes most teams will hit, taken from the v0.1.0 changelog:

| # | Area | Before (v1.41.0 and earlier) | Now (v0.1.0) |
| --- | --- | --- | --- |
| 1 | Token metric | gen_ai.client.token.usage histogram with gen_ai.token.type | gen_ai.client.inference.operation.input_tokens and .output_tokens histograms, with embeddings on gen_ai.client.embeddings.operation.input_tokens |
| 2 | Inference duration | gen_ai.client.operation.duration | gen_ai.client.inference.duration |
| 3 | Streaming latency | gen_ai.client.operation.time_to_first_chunk and .time_per_output_chunk | gen_ai.client.inference.time_to_first_chunk and .time_per_output_chunk |
| 4 | Other durations | Embeddings, agent and tool calls on gen_ai.client.operation.duration | gen_ai.client.embeddings.duration, gen_ai.client.invoke_agent.duration, gen_ai.execute_tool.duration |
| 5 | Cache writes | gen_ai.usage.cache_creation.input_tokens | gen_ai.usage.cache_write.input_tokens (and gone from the internal invoke_agent span) |
| 6 | Workflows | invoke_workflow span, gen_ai.workflow.name | Merged into gen_ai.invoke_agent.internal; use gen_ai.agent.name. gen_ai.operation.name stays invoke_workflow |
| 7 | top_k | gen_ai.request.top_k as double, also on retrieval | Integer; retrieval uses gen_ai.retrieval.top_k |
| 8 | Mistral provider | mistral_ai | mistral |
| 9 | Agent span fields | gen_ai.provider.name required, gen_ai.agent.version and gen_ai.agent.id present | Removed from the internal invoke_agent span |
| 10 | Structured attributes | JSON-string fallback allowed on spans | Structured values required |
| 11 | Exceptions | gen_ai.client.operation.exception | gen_ai.client.inference.exception, .embeddings.exception, .invoke_agent.exception |
| 12 | MCP errors | rpc.response.status_code | rpc.status_code |

Two deprecations matter too. gen_ai.output.messages[].finish_reason gives way to gen_ai.response.finish_reasons, and for retrieval done by GenAI frameworks, the gen_ai.retrieval.client span is deprecated in favor of gen_ai.retrieval.

## In what order should you migrate?

1. **Pin.** Write down which conventions version and instrumentation package versions you're emitting today.
2. **Inventory.** Search your code, dashboards, alerts and saved queries for every name in the table above.
3. **Centralize.** Move any attribute names you've set by hand into one constants file.
4. **Upgrade instrumentation,** then check the content switch each package actually reads. The OpenAI package's README used OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT as of November 2026, not the spec's variable.
5. **Dual-run dashboards.** For about a month, keep old and new metric names side by side.
6. **Check each backend.** Datadog reads the conventions from v1.37 on, and Langfuse's docs listed older message attribute names in November, so send one run to two backends and compare field by field.
7. **Cost check.** New per-run metrics can change billable volume on tools that bill metrics as records.

## How do you know the migration worked?

Send one recorded agent run through both the old and new instrumentation and compare them. Model call counts, token totals and tool calls should match exactly, but you may see more token data points than before, because the new histograms also count failed calls and record 0 when a response carries no usage. Every dashboard panel built on a renamed metric should show data again within a day. Then open a few production spans and check that no gen_ai.input.messages or gen_ai.output.messages attributes appear, which is a good sign content capture is still off. It isn't proof, since content can also sit in events, so check those and each package's own capture setting too.

## What's new and worth adopting?

A few additions are well worth it. gen_ai.invoke_agent.inference_calls and gen_ai.invoke_agent.tool_calls count model and tool calls per agent run, which is what you need to [count spans before you buy](https://lowob.com/research/how-to-count-spans-per-agent-run/). gen_ai.prompt.version ties every run to a prompt template, and gen_ai.request.reasoning.level records the reasoning effort you requested. There are also new spans for planning, memory operations and A2A (Agent2Agent) calls.

## What lowob would do

Do the migration in one sprint while the change list is still short, keep the old metric names alive in dashboards for a month, and then set a quarterly check of the changelog. For which tools read the conventions and what they cost, see the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) and [traces and spans explained](https://lowob.com/research/what-are-traces-and-spans-in-llm-apps/).

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=otel-genai-migration&source=opentelemetry-genai-migration-checklist)

## Common questions

### What is semantic-conventions-genai v0.1.0?

It's the first standalone release of OpenTelemetry's GenAI semantic conventions, after they moved out of the core semantic-conventions repository, and it depends on semantic-conventions v1.45.0.

### Has a newer GenAI conventions release come out?

Not as of December 23, 2026. The changelog lists v0.1.0 as the only release. Its Unreleased section is empty, but pending entries are kept in a separate changelog.d folder, so look there for what's next.

### What replaced gen_ai.client.token.usage?

For inference, it was replaced by two histograms, gen_ai.client.inference.operation.input_tokens and gen_ai.client.inference.operation.output_tokens. Embeddings tokens moved to gen_ai.client.embeddings.operation.input_tokens. There are also new gen_ai.client.inference.usage.* counters for running totals.

### Are the OpenTelemetry GenAI conventions stable?

No. Every GenAI document was still at Development status when checked on December 9, 2026, so breaking changes can continue. Pin the version you emit.

## Sources

- [OpenTelemetry semantic-conventions-genai: CHANGELOG (checked Dec 23, 2026)](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/CHANGELOG.md)
- [OpenTelemetry: GenAI conventions index and status](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/README.md)
- [OpenTelemetry semantic-conventions-genai: README (schema URL)](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/README.md)
- [OpenTelemetry semantic-conventions-genai repository](https://github.com/open-telemetry/semantic-conventions-genai)
- [OpenTelemetry Python: OpenAI instrumentation README](https://raw.githubusercontent.com/open-telemetry/opentelemetry-python-genai/main/instrumentation/opentelemetry-instrumentation-genai-openai/README.rst)
- [Datadog: OpenTelemetry instrumentation](https://docs.datadoghq.com/llm_observability/instrumentation/otel_instrumentation/)
- [Langfuse: OpenTelemetry integration](https://langfuse.com/integrations/native/opentelemetry)
- [**lowob** RESEARCH: OpenTelemetry GenAI semantic conventions explained (checked Nov 28, 2026)](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/)
- [**lowob** RESEARCH: LLM observability cost benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Rechecked the changelog on December 23, 2026, added the embeddings token metric and corrected how to confirm that content capture is off.
- Dec 9, 2026: Published.
