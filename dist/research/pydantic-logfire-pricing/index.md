# Pydantic Logfire Pricing for 2027: What a Record Costs and Why It Wins at Volume

Source: https://lowob.com/research/pydantic-logfire-pricing/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: Logfire pricing for 2027: $49 for 10M records, $2 per million after, seats, retention, OpenTelemetry, and why it was cheapest at volume in the lowob benchmark.

**Pydantic Logfire Team costs $49 a month for 10 million records, then $2 per million, with five seats included and $25 for each extra seat up to 12.** In the **lowob** Q1 2027 benchmark it was the cheapest of six tools at production and scale volume: $174 a month at 600,000 agent runs and $274 at 6 million.

**IN SHORT:** Logfire wins on price because a record costs a fraction of a cent and 10 million a month come with every plan that has a listed price, including the free one. The catch is that every log, span and metric counts, and retention tops out at 90 days below Enterprise. Self-hosting is listed only for Enterprise, and Pydantic's FAQ still describes it as planned.

**What this means for 2027:** If your agents get busier next year, a per-record price of $2 per million barely moves the bill. The thing to watch is that every ordinary log line you send also counts, so decide what goes to Logfire before volume grows.

## Key facts

| Plan | Price | Included | Beyond that | Seats | Retention |
| --- | --- | --- | --- | --- | --- |
| Personal | $0 | 10M records a month | Ingestion pauses at the cap | 1 seat plus 2 read-only guests | 30 days |
| Team | $49 a month | 10M records | $2 per million records | 5 included, then $25 each up to 12 | 30 days |
| Growth | $249 a month | 10M records | $2 per million records | Unlimited, flat price | Up to 90 days |
| Enterprise | Custom | Custom | Volume-discounted, against a usage commit | Unlimited | Custom, multi-year available |

Prices from Pydantic's pricing page, checked December 9, 2026. A record is "one log, span, or metric sent to Logfire."

## What does Logfire charge for?

Logfire charges for one thing, which is records. Logs, spans and metrics all draw down the same allowance, and Personal, Team and Growth each include 10 million a month. Past that, Team and Growth charge $2 per million, while the free Personal plan simply stops ingesting at the cap, so it can't run up a bill.

Seats are the other thing that moves the price. Team includes five and charges $25 for each extra seat, with a ceiling of 12, so a team of 13 or more has to move to Growth, which costs $249 a month with unlimited seats and up to 90 days of retention. It's worth looking at Growth before you get there, because Team at the full 12 seats is $224 a month, only $25 less than Growth, and Growth also takes retention from 30 days to up to 90. Team and Growth customers can also ask for a spending cap by email. Once you pass that cap, new telemetry is hidden but still captured up to a threshold.

## Why is Logfire the cheapest tool at volume in this benchmark?

Logfire is the cheapest because its unit is very cheap and the included allowance is large. The [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) prices one agent (10 spans, 3 model calls, 1 score and 20 KB per run, 10 people) across six tools, and on Logfire that agent creates 10 records per run.

![Lollipop chart: monthly list price at 6 million agent runs. Pydantic Logfire Team $274; Langfuse Pro $4,821; Datadog LLM Observability Pro $6,425; Braintrust Pro $9,519; LangSmith Plus $30,340; Arize AX Pro $48,340. Source: lowob RESEARCH.](https://lowob.com/research/pydantic-logfire-pricing/chart-scale.svg)

At 600,000 runs, 6 million records still fit inside the 10 million included, so the bill is the $49 plan plus five extra seats, or $174. At 6 million runs it reaches $274, against $4,821 for Langfuse Pro and $48,340 for Arize AX Pro. On unit price, Logfire charges $2 per million billable units, while Arize charges $800 per million extra spans ($0.0008 each) and Datadog $350 per million extra LLM spans.

## What's the catch with records?

The catch is that every ordinary log line counts as a record too. The benchmark assumes only the agent's spans go to Logfire, but many teams also send their application logs and metrics, and those are records too. Suppose each run also writes 20 ordinary log lines, which makes it 30 records per run:

| Monthly runs (10 people) | Team, spans only | Team, spans plus 20 logs per run | Growth, spans only |
| --- | --- | --- | --- |
| Pilot (30,000) | $174 | $174 | $249 |
| Production (600,000) | $174 | $190 | $249 |
| Scale (6,000,000) | $274 | $514 | $349 |

Even with three times the records, the scale bill ($514) stays far below the other five tools. Retention and hosting are the bigger trade-offs. Team keeps data for 30 days and Growth for up to 90, against three years on Langfuse Pro. Self-hosting is listed only for Enterprise, and the pricing FAQ says it's still planned, for early 2027.

## Does Logfire work with OpenTelemetry?

Yes, Logfire works with OpenTelemetry. It takes data on a standard OTLP endpoint, and Pydantic wrote in April 2026 that Logfire "is built around" the OpenTelemetry GenAI conventions, so traces from any compatible instrumentation show up as readable LLM conversations. Those conventions are still at Development status (checked December 9, 2026), so pin the version you emit. The latest renames are in the [GenAI migration checklist](https://lowob.com/research/opentelemetry-genai-migration-checklist/).

## What lowob would do

Pick Logfire when volume is high, the team works in Python or already emits OpenTelemetry, and 30 to 90 days of history is enough. Before signing, route one week of real traffic through it, including the logs you plan to send, and read the record count off the usage page. If you need traces kept for six months or longer, only Enterprise covers that on Logfire, so get a quote and compare it with the retention options in [how long to keep agent traces](https://lowob.com/research/how-long-to-keep-agent-traces/). For the rest of the field, there's [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/).

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=logfire-pricing&source=pydantic-logfire-pricing)

## Common questions

### How much does Pydantic Logfire cost?

Logfire is free on the Personal plan, up to 10 million records a month. Team is $49 a month with 10 million records, then $2 per million, and five seats included ($25 per extra seat, up to 12). Growth is $249 a month with unlimited seats, and Enterprise is custom. Prices checked December 9, 2026.

### What counts as a record in Logfire?

A record is one log, span or metric sent to Logfire, so ordinary application logs count against the same allowance as your agent traces.

### How long does Logfire keep data?

Logfire keeps data for 30 days on Personal and Team, up to 90 days on Growth, and a custom period (including multi-year) on Enterprise.

### Can you self-host Logfire?

Not yet. Enterprise lists self-hosted as an option, but the pricing FAQ says self-hosting is still planned as part of that deployment, for early 2027.

## Sources

- [Pydantic: Logfire pricing (checked Dec 9, 2026)](https://pydantic.dev/pricing)
- [Pydantic: Logfire and the OpenTelemetry GenAI conventions (Apr 14, 2026)](https://pydantic.dev/articles/vercel-ai-sdk-logfire-otel)
- [OpenTelemetry: GenAI semantic conventions status](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/README.md)
- [**lowob** RESEARCH: LLM observability cost benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)
- [**lowob** RESEARCH: OpenTelemetry GenAI semantic conventions explained (checked Nov 28, 2026)](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added what the Team plan costs at its 12-seat ceiling ($224 a month) next to Growth, and made clear the 10 million included records apply to Personal, Team and Growth.
- December 23, 2026: Corrected the advice on keeping traces for six months or longer, which only Logfire's Enterprise plan covers, and dated the self-hosting plan to early 2027.
- Dec 9, 2026: Published.
