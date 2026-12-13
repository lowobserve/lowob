---
title: 'Open-Source LLM Observability Tools in 2026: Who Got Acquired, What''s Still
  Independent, and How to Stay Portable'
seoTitle: 'Open-Source LLM Observability Tools (2026): Langfuse, Phoenix, Opik'
slug: open-source-llm-observability-tools
description: Langfuse went to ClickHouse, Helicone to Mintlify, Traceloop to ServiceNow,
  Arize to Dynatrace. The open-source LLM observability options in late 2026 and how
  to avoid lock-in.
pillar: Strategy
type: comparison
primary_query: llm observability tools open source
gsc_evidence: 'Observability cluster is the best-ranked big cluster: 86 queries, 407
  impressions, avg position 25.5. Top-5 platforms page has the most impressions on
  the site (439). ''llm observability tools open source'', ''llm tracing platform'',
  ''llm monitoring platforms for customer-facing applications'' (pos 7) all point
  to an open-source comparison.'
author: Chris Wells
status: published
dataAsOf: '2026-11-29'
related:
- /research/top-5-llm-observability-and-evaluation-platforms/
- /research/llm-observability-pricing-compared/
- /research/langfuse-vs-langsmith/
- /research/opentelemetry-genai-semantic-conventions-explained/
- /research/agent-observability-2027/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# Open-Source LLM Observability Tools Going Into 2027: Who Got Acquired, What's Still Independent, and How to Stay Portable

*Updated 29 November 2026 · Next review: February 2027 · By Chris Wells*

**IN SHORT:** LLM observability tools record what your AI app did (prompts, responses, tool calls, cost, latency) so you can debug it and measure quality. In 2026 most of the well-known open-source options changed owners: Langfuse to ClickHouse, Helicone to Mintlify (now in maintenance mode), Traceloop to ServiceNow, and Arize to Dynatrace. The safest choice is a tool that accepts OpenTelemetry data, so you can switch later without rewriting your instrumentation.

## Key facts

| Fact | As of | Source |
|---|---|---|
| ClickHouse acquired Langfuse on 16 Jan 2026; Langfuse core stays MIT-licensed and self-hostable | Jan 2026 | [ClickHouse](https://clickhouse.com/zh/blog/clickhouse-acquires-langfuse-open-source-llm-observability) |
| Mintlify acquired Helicone on 3 Mar 2026; Helicone is in maintenance mode | Mar 2026 | [Helicone](https://helicone.ai/blog/joining-mintlify); [PostHog](https://posthog.com/compare/best-helicone-alternatives) |
| ServiceNow acquired Traceloop (OpenLLMetry) in March 2026; OpenLLMetry stays Apache 2.0 | Mar 2026 | [Traceloop](https://www.traceloop.com/blog/traceloop-is-joining-servicenow) |
| Cisco completed its acquisition of Galileo in May 2026; it's now part of Splunk | May 2026 | [Splunk](https://www.splunk.com/de_de/form/gartner-market-guide-for-ai.html) |
| Dynatrace agreed to acquire Arize AI for about $915M (13 Aug 2026) and completed the deal on 1 Oct 2026 | Oct 2026 | [Dynatrace](https://www.dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize/) |
| OpenAI announced its acquisition of Promptfoo on 9 Mar 2026 | Mar 2026 | [Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026) |
| Gartner: only 18% of organizations use AI evaluation tools; projected 60% by 2028 | Feb 2026 | [Sayari, citing Gartner](https://sayari.com/blog/gartner-ai-tprm-category/) |

![Most teams still don't evaluate their AI: Use AI eval tools, 2026 18%; Gartner 2028 projection 60%.](/assets/research/charts/open-source-llm-observability-tools-1.svg)
*Chart: **lowob** RESEARCH. Source: Gartner via Sayari.*

## The open-source options in late 2026

| Tool | Owner | License | Self-host | OpenTelemetry ingest | Status |
|---|---|---|---|---|---|
| **Langfuse** | ClickHouse | MIT core (enterprise features separate) | Yes | Yes | Active; most widely deployed open-source option |
| **Arize Phoenix** | Dynatrace (via Arize, Oct 2026) | Elastic License 2.0 | Yes | Built on OpenTelemetry | Active; read the license terms |
| **Opik** | Comet | Apache 2.0 | Yes | Yes | Active, independent |
| **OpenLLMetry** | ServiceNow (via Traceloop) | Apache 2.0 | It's instrumentation, not a backend | Built on OpenTelemetry | Active SDK; feeds any backend |
| **W&B Weave** | CoreWeave | Apache 2.0 | Not stated | Yes | Active |
| **Helicone** | Mintlify | Apache 2.0 | Yes | Not stated | Maintenance mode; new sign-ups closed |
| **Promptfoo** (testing, not tracing) | OpenAI | MIT | Runs locally | Not stated | Active |
| **DeepEval** (evaluation) | Confident AI | Apache 2.0 | Yes | Not stated | Active |

Ownership, license and OpenTelemetry details as compiled by [Developers Digest (Oct 2026)](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026), cross-checked against vendor announcements. Licenses can change; check the repository before you deploy.

If you already know this: "open source" now spans very different licenses. MIT and Apache 2.0 let you do almost anything. Elastic License 2.0 restricts offering the software as a managed service. If you're a vendor building on top of one of these, the license matters more than the feature list.

## Why the acquisitions happened

LLM observability turned out to be a data problem. Every AI call generates traces that need cheap, fast storage and querying. Langfuse already ran on ClickHouse before the deal ([ClickHouse](https://clickhouse.com/fr/blog/clickhouse-acquires-langfuse-open-source-llm-observability)). Platform companies (ServiceNow, Cisco/Splunk, Dynatrace, Datadog) want AI monitoring inside the dashboards their customers already use. Gartner made it a named category with its first Market Guide for AI Evaluation and Observability Platforms in February 2026 ([Gartner](https://www.gartner.com/en/documents/7387730)).

So standalone tools are being folded into bigger platforms. If you already use the acquirer, fine. If you picked a tool because it was independent, you now have a risk to manage.

## How to stay portable

1. **Instrument with OpenTelemetry**, using the GenAI semantic conventions (see [our explainer](/research/opentelemetry-genai-semantic-conventions-explained/)) or OpenLLMetry. Then the backend is swappable.
2. **Keep your evaluation datasets outside the tool**, in your own storage, versioned. Evals are the hard-won asset.
3. **Export traces regularly**, or route a copy to your own warehouse.
4. **Avoid proxy-only setups** for critical apps. A proxy that goes into maintenance mode (as Helicone did) leaves you migrating under pressure.

## Which one should you pick?

| If you... | Start with |
|---|---|
| Want the most-used open-source option with self-hosting | Langfuse |
| Care most about retrieval and embedding diagnostics | Arize Phoenix (check the license) |
| Want Apache 2.0 and an independent vendor | Opik |
| Already run Datadog, Splunk or Dynatrace | Their built-in AI or agent observability, instrumented with OpenTelemetry |
| Need tests in CI before deploying prompts | Promptfoo or DeepEval alongside a tracing tool |

## What we'd do

1. **Instrument one app with OpenTelemetry this week.**
2. **Self-host Langfuse or Opik** on a small instance and send traces to it.
3. **Build a 100-example evaluation set** from real traffic and store it in your repo.
4. **Re-check ownership and licenses quarterly.** This market is still consolidating.

## Common questions

**What is the best open-source LLM observability tool?**
For most teams in late 2026, Langfuse: it's the most widely deployed, MIT-licensed at the core and self-hostable. Opik is a strong Apache 2.0 alternative from an independent vendor.

**Was Langfuse acquired?**
Yes. ClickHouse acquired Langfuse on 16 January 2026. Langfuse says its core remains open source and self-hostable, and Langfuse Cloud continues as a service.

**What happened to Helicone?**
Mintlify acquired Helicone on 3 March 2026 and it entered maintenance mode, with security fixes and new model support but no new features, and new sign-ups closed.

**Is Arize Phoenix open source?**
It's source-available under the Elastic License 2.0, which allows self-hosting but restricts offering it as a managed service. Dynatrace completed its acquisition of Arize on 1 October 2026.

**Why does OpenTelemetry matter for LLM observability?**
It's a vendor-neutral standard for traces. If your app emits OpenTelemetry data, you can change observability backends without rewriting instrumentation.

## Next move

Check which tool your AI apps send traces to today, who owns it, and what license it uses. If any answer surprises you, add OpenTelemetry instrumentation before you need to migrate.

## Changelog

- **29 Nov 2026:** First published, reflecting 2026 acquisitions of Langfuse, Helicone, Traceloop, Galileo, Promptfoo and Arize.
- **Next review, Feb 2027:** check Phoenix's license and roadmap under Dynatrace, and any further deals.

## Sources

- [ClickHouse: ClickHouse acquires Langfuse](https://clickhouse.com/zh/blog/clickhouse-acquires-langfuse-open-source-llm-observability)
- [Helicone: Helicone joins Mintlify](https://helicone.ai/blog/joining-mintlify)
- [PostHog: Helicone alternatives](https://posthog.com/compare/best-helicone-alternatives)
- [Traceloop: Traceloop is joining ServiceNow](https://www.traceloop.com/blog/traceloop-is-joining-servicenow)
- [Splunk: Gartner Market Guide (Galileo acquisition note)](https://www.splunk.com/de_de/form/gartner-market-guide-for-ai.html)
- [Startups Acquired: AI startup acquisitions in 2026](https://www.startupsacquired.com/reports/ai-startup-acquisitions-2026)
- [Dynatrace: Dynatrace completes acquisition of Arize](https://www.dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize/)
- [Developers Digest: LLM observability acquisitions, 2025 to 2026](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)
- [Gartner: Market Guide for AI Evaluation and Observability Platforms](https://www.gartner.com/en/documents/7387730)
- [Sayari: Gartner names AI evaluation a category](https://sayari.com/blog/gartner-ai-tprm-category/)
