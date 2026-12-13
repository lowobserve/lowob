# OpenTelemetry GenAI Migration Checklist: Moving to semantic-conventions-genai v0.1.0

Source: https://lowob.com/research/opentelemetry-genai-migration-checklist/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: A checklist for moving to OpenTelemetry semantic-conventions-genai v0.1.0: 20 breaking changes, the renames that matter, migration order, and what is new.

Moving to semantic-conventions-genai v0.1.0 means handling **20 breaking changes**. The ones most teams hit first are the token metric split, the new inference duration metric, the cache\_write rename, workflows merging into the agent span, and mistral\_ai becoming mistral. As of December 9, 2026 there is no newer release and every GenAI document is still at Development status.

**IN SHORT:** Pin what you emit, inventory every renamed name across code and dashboards, centralize attribute names, upgrade instrumentation, then check each backend field by field. Adopt the new per-run call metrics and prompt version attribute while you are there.

**What this means for 2027:** The GenAI conventions are still at Development status, so more renames will come. Teams that keep every gen\_ai.\* name in one file and test against two backends will absorb the next release in a day.

## Key facts

| Fact | Value |
| --- | --- |
| Target version | semantic-conventions-genai v0.1.0, depends on semantic-conventions v1.45.0 |
| Changelog entries in v0.1.0 | 20 breaking changes, 2 deprecations, 1 new component, 30 enhancements, 4 bug fixes, 19 clarifications |
| Newer release since November 28 | None; the changelog's Unreleased section is empty |
| Status | Development for every GenAI document |
| Schema URL | Still "TODO" in the repository README |
| Content capture default | OTEL\_INSTRUMENTATION\_GENAI\_CAPTURE\_CONTENT = NO\_CONTENT |
| Checked | December 9, 2026, on the GitHub repository |

Background on the conventions is in our [GenAI semantic conventions explainer](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/) (verified November 28, 2026).

## What changed since November 28?

Nothing released. On December 9 the repository's changelog still listed v0.1.0 as the only release, its Unreleased section was empty, the GenAI index was marked Development and the README's schema URL still read "TODO." The migration target is the same one we described in November.

## What's on the migration checklist?

The breaking changes most teams will hit, from the v0.1.0 changelog:

| # | Area | Before (v1.41.0 and earlier) | Now (v0.1.0) |
| --- | --- | --- | --- |
| 1 | Token metric | gen\_ai.client.token.usage histogram with gen\_ai.token.type | gen\_ai.client.inference.operation.input\_tokens and .output\_tokens histograms |
| 2 | Inference duration | gen\_ai.client.operation.duration | gen\_ai.client.inference.duration |
| 3 | Streaming latency | gen\_ai.client.operation.time\_to\_first\_chunk | gen\_ai.client.inference.time\_to\_first\_chunk |
| 4 | Other durations | Embeddings, agent and tool calls on gen\_ai.client.operation.duration | gen\_ai.client.embeddings.duration, gen\_ai.client.invoke\_agent.duration, gen\_ai.execute\_tool.duration |
| 5 | Cache writes | gen\_ai.usage.cache\_creation.input\_tokens | gen\_ai.usage.cache\_write.input\_tokens (and gone from the internal invoke\_agent span) |
| 6 | Workflows | invoke\_workflow span, gen\_ai.workflow.name | Merged into gen\_ai.invoke\_agent.internal; use gen\_ai.agent.name |
| 7 | top\_k | gen\_ai.request.top\_k as double, also on retrieval | Integer; retrieval uses gen\_ai.retrieval.top\_k |
| 8 | Mistral provider | mistral\_ai | mistral |
| 9 | Agent span fields | gen\_ai.provider.name required, gen\_ai.agent.version and gen\_ai.agent.id present | Removed from the internal invoke\_agent span |
| 10 | Structured attributes | JSON-string fallback allowed on spans | Structured values required |
| 11 | Exceptions | gen\_ai.client.operation.exception | gen\_ai.client.inference.exception, .embeddings.exception, .invoke\_agent.exception |
| 12 | MCP errors | rpc.response.status\_code | rpc.status\_code |

Two deprecations also matter: gen\_ai.output.messages[].finish\_reason gives way to gen\_ai.response.finish\_reasons, and the gen\_ai.retrieval.client span is deprecated in favor of gen\_ai.retrieval for retrieval done by GenAI frameworks.

## In what order should you migrate?

1. **Pin.** Write down the conventions version and instrumentation package versions you emit today.
2. **Inventory.** Search your code, dashboards, alerts and saved queries for every name in the table above.
3. **Centralize.** Move hand-set attribute names into one constants file.
4. **Upgrade instrumentation,** then check the content switch each package actually reads. The OpenAI package's README used OTEL\_INSTRUMENTATION\_GENAI\_CAPTURE\_MESSAGE\_CONTENT when we checked in November, not the spec's variable.
5. **Dual-run dashboards.** Keep old and new metric names side by side for one release cycle.
6. **Check each backend.** Datadog reads the conventions from v1.37 on; Langfuse's docs listed older message attribute names in November. Send one run to two backends and compare field by field.
7. **Cost check.** New per-run metrics can change billable volume on tools that bill metrics as records.

## How do you know the migration worked?

Send one recorded agent run through the old and new instrumentation and compare. Model call counts, token totals and tool calls should match exactly. Every dashboard panel built on a renamed metric should show data again within a day. Then open a few production spans and confirm that no gen\_ai.input.messages or gen\_ai.output.messages attributes appear, which proves content capture is still off.

## What's new and worth adopting?

A few additions pay for themselves. gen\_ai.invoke\_agent.inference\_calls and gen\_ai.invoke\_agent.tool\_calls count model and tool calls per agent run, which is what you need to [count spans before you buy](https://lowob.com/research/how-to-count-spans-per-agent-run/). gen\_ai.prompt.version ties every run to a prompt template. gen\_ai.request.reasoning.level records requested reasoning effort. There are also new spans for planning, memory operations and A2A (Agent2Agent) calls.

## What we'd do

Do the migration in one sprint while the change list is still short, and keep the old metric names alive in dashboards for a month. Then set a quarterly check of the changelog. For which tools read the conventions and what they cost, see the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) and [traces and spans explained](https://lowob.com/research/what-are-traces-and-spans-in-llm-apps/).

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=otel-genai-migration&source=opentelemetry-genai-migration-checklist)

## Common questions

### What is semantic-conventions-genai v0.1.0?

The first standalone release of OpenTelemetry's GenAI semantic conventions, after they moved out of the core semantic-conventions repository. It depends on semantic-conventions v1.45.0.

### Has a newer GenAI conventions release come out?

Not as of December 9, 2026. The changelog lists v0.1.0 as the only release and its Unreleased section is empty.

### What replaced gen\_ai.client.token.usage?

Two histograms: gen\_ai.client.inference.operation.input\_tokens and gen\_ai.client.inference.operation.output\_tokens. There are also new gen\_ai.client.inference.usage.\* counters for running totals.

### Are the OpenTelemetry GenAI conventions stable?

No. Every GenAI document is still at Development status, so breaking changes can continue. Pin the version you emit.

## Sources

* [OpenTelemetry semantic-conventions-genai: CHANGELOG (checked Dec 9, 2026)](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/CHANGELOG.md)
* [OpenTelemetry: GenAI conventions index and status](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/README.md)
* [OpenTelemetry semantic-conventions-genai: README (schema URL)](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/README.md)
* [OpenTelemetry semantic-conventions-genai repository](https://github.com/open-telemetry/semantic-conventions-genai)
* [OpenTelemetry Python: OpenAI instrumentation README](https://raw.githubusercontent.com/open-telemetry/opentelemetry-python-genai/main/instrumentation/opentelemetry-instrumentation-genai-openai/README.rst)
* [Datadog: OpenTelemetry instrumentation](https://docs.datadoghq.com/llm_observability/instrumentation/otel_instrumentation/)
* [Langfuse: OpenTelemetry integration](https://langfuse.com/integrations/native/opentelemetry)
* [lowob RESEARCH: OpenTelemetry GenAI semantic conventions explained (checked Nov 28, 2026)](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/)
* [lowob RESEARCH: LLM observability cost benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
