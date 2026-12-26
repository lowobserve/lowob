# How Long to Keep AI Agent Traces: Retention by Tool, and What Regulators Expect

Source: https://lowob.com/research/how-long-to-keep-agent-traces/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Trace retention by tool runs from 14 days to 3 years. The EU AI Act wants high-risk logs kept six months or more, and the OCC wants decisions reconstructable.

Default trace retention runs from **14 days (LangSmith base traces) to 3 years (Langfuse Pro)**, while the EU AI Act asks providers and deployers of high-risk systems to keep automatically generated logs for at least six months. Most default plans fall short, so regulated teams either pay for longer retention or export traces to their own store. This page is general information and is not legal advice.

**IN SHORT:** Of the tools compared here, only Langfuse, on Pro and Enterprise, lists full traces past six months without an add-on or a custom quote. The EU sets a six-month floor from December 2027 for Annex III systems; the OCC framework sets no period but asks that material decisions can be reconstructed. Export to storage you control and keep vendor retention for debugging.

**What this means for 2027:** EU duties for Annex III high-risk systems start on December 2, 2027, and most default trace retention is measured in days. Decide now whether the observability tool is your record, or whether traces get exported to a store you control.

## Key facts

| Tool or rule                 | Default retention                                 | Longer option                                                                                                          |
|------------------------------|---------------------------------------------------|------------------------------------------------------------------------------------------------------------------------|
| Langfuse                     | 30 days (Hobby), 90 days (Core), 3 years (Pro)    | Enterprise                                                                                                             |
| LangSmith                    | 14 days (base traces)                             | 180 days (extended traces), $2.50 more per 1,000 traces                                                               |
| Braintrust Pro               | 30 days                                           | Up to 180 days at $0.50 per GB a month                                                                                |
| Arize AX Pro                 | 30 days                                           | Configurable on Enterprise                                                                                             |
| Pydantic Logfire             | 30 days (Team)                                    | Up to 90 days (Growth); multi-year on Enterprise                                                                       |
| Datadog Pro                  | 15 days                                           | 30, 60 or 90 days at $5, $6.50 or $7.50 per 10,000 LLM spans a month on annual terms ($6.50, $8 or $9 on-demand) |
| Comet Opik Cloud             | 60 days                                           | Up to 400 days at $29 per 100k spans                                                                                  |
| EU AI Act, Art. 19 and 26(6) | At least six months for logs of high-risk systems | Longer if other EU or national law requires                                                                            |
| OCC 2026-54 framework        | No fixed period                                   | "Appropriate to legal, supervisory, audit, customer-remediation, and operational needs"                                |

Tool retention from the [cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) and vendor pages, checked December 9, 2026. The LangSmith fee, Datadog's annual rates, Braintrust's 180-day limit and the PostHog note were added in a later read.

## How long do observability tools keep agent traces?

Mostly 14 to 30 days on the plans teams start with. Langfuse Pro, at three years, is the one plan in the table that clears six months of full traces without an add-on.

PostHog looks like a second. It keeps events for one year on its free plan and two years on pay as you go ([PostHog](https://posthog.com/pricing)). But it deletes the prompts, outputs and tool definitions on AI events after 30 days and keeps only the metadata, such as model, tokens, cost and trace ID ([PostHog docs](https://posthog.com/docs/ai-observability/data-retention)). That record shows that a run happened and what it cost. It won't show what the agent was told or what it answered.

![Lollipop chart: default trace retention in days. Langfuse Pro 3 years; EU AI Act log minimum 6 months; Comet Opik Cloud 60 days; Arize AX Pro 30 days; Braintrust Pro 30 days; Pydantic Logfire Team 30 days; Datadog Pro 15 days; LangSmith base traces 14 days. Source: lowob RESEARCH from vendor pricing pages and the EU AI Act.](https://lowob.com/research/how-long-to-keep-agent-traces/chart-retention.svg)

Three near misses are worth knowing. LangSmith's extended traces and Braintrust's longest Pro setting both stop at 180 days, a few days short of six calendar months. Datadog's longest add-on is 90 days.

**Past the limit, is the data gone?** It depends on the tool. Langfuse's plan limits control how far back you can look; older data stays stored until you set a deletion policy, which needs Pro or higher ([Langfuse](https://langfuse.com/docs/administration/data-retention)). LangSmith removes a trace's inputs and outputs shortly after its period ends ([LangSmith docs](https://docs.langchain.com/langsmith/usage-and-billing)). For personal data that difference matters as much as the number of days.

## What does the EU AI Act require?

Article 12 requires high-risk systems to "technically allow for the automatic recording of events (logs) over the lifetime of the system." Article 19 makes providers keep those logs, and Article 26(6) makes deployers keep them, in both cases "for a period appropriate to the intended purpose" of at least six months, unless other EU or national law, including data protection law, says otherwise. Financial institutions keep the logs as part of the documentation their financial services rules already require. Both duties apply from December 2, 2027 for Annex III systems and August 2, 2028 for Annex I. [EU AI Act logging requirements](https://lowob.com/research/eu-ai-act-logging-requirements/) reads the three articles in detail.

## What do US bank examiners look for?

Reconstruction, more than a number of days. The OCC's November 2026 framework says examiners may look for records of inputs, outputs, retrieved sources, tool calls, approvals, overrides and actions "sufficient to reconstruct material decisions," with version control over models, prompts, data and tools. It says records "may be retained for periods appropriate to legal, supervisory, audit, customer-remediation, and operational needs while protecting sensitive information." A customer remediation can reach back much further than 30 days.

## What does six months cost?

For the benchmark agent at 600,000 runs a month (6 million spans, 1.8 million model calls, about 12 GB of trace data), here is the cost of the longest listed retention on each tool, on top of the normal bill:

| Tool                 | Added cost a month                           | Kept for                | Clears six months? |
|----------------------|----------------------------------------------|-------------------------|--------------------|
| Langfuse Pro         | $0 (3 years is in the plan)                 | 3 years                 | Yes                |
| Braintrust Pro       | About $30 once full                         | 180 days                | A few days short   |
| LangSmith Plus       | $1,500 (600 x $2.50)                       | 180 days                | A few days short   |
| Datadog Pro, annual  | $1,350 (180 x $7.50)                       | 90 days                 | No                 |
| Comet Opik Pro Cloud | $1,740 (60 x $29)                          | Up to 400 days          | Yes                |
| Pydantic Logfire     | Growth plan at $249, or an Enterprise quote | 90 days, or by contract | Only on Enterprise |

How those figures are built, and the way around them:

- **Langfuse Pro:** included in $705 a month; three years.
- **Braintrust Pro:** extended retention at $0.50 per GB a month. Pro already includes 30 days, so 180 days at 12 GB a month means about 60 GB beyond it, or roughly $30 a month once full.
- **Datadog Pro:** the 90-day add-on alone is $1,350 a month on annual terms, and it still doesn't reach six months.
- **Any tool plus export:** send traces through an OpenTelemetry Collector to your own storage, and keep the vendor for short-term debugging.

## What **lowob** would do

Set retention by the decision the agent supports. For anything an examiner or an EU regulator could ask about, keep at least six months in a store you control, with prompt content redacted or access-controlled, and a deletion rule for personal data. Have counsel confirm the period; the EU text sets a minimum, and other laws can lengthen or shorten it. Test the export once by rebuilding one real decision from the stored copy alone: the inputs, the sources retrieved, the tool calls and the person who approved it. Keep the observability tool's default for debugging. The [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) maps documentation duties across OCC, NIST and the EU AI Act, and [zero data retention](https://lowob.com/research/what-is-zero-data-retention/) covers the opposite pressure.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=trace-retention&source=how-long-to-keep-agent-traces)

## Common questions

### How long should you keep AI agent traces?

For high-risk systems under the EU AI Act, at least six months, unless other law sets a different period. For US banks, long enough to reconstruct material decisions for legal, audit and remediation needs. For debugging alone, 14 to 30 days is common.

### Which LLM observability tool keeps traces longest?

Langfuse Pro gives three years at list price. Comet Opik can extend to 400 days and Logfire Enterprise offers multi-year retention. PostHog keeps AI event metadata for one to two years but deletes prompts and outputs after 30 days.

### Does the EU AI Act set a log retention period?

Yes. Articles 19 and 26(6) require providers and deployers of high-risk AI systems to keep automatically generated logs for at least six months, unless EU or national law provides otherwise.

### Does the OCC set a retention period for AI records?

No. Its November 2026 framework says records may be retained for periods appropriate to legal, supervisory, audit, customer-remediation and operational needs.

## Sources

- [EU AI Act, Article 12](https://artificialintelligenceact.eu/article/12/)
- [EU AI Act, Article 19](https://artificialintelligenceact.eu/article/19/)
- [EU AI Act, Article 26](https://artificialintelligenceact.eu/article/26/)
- [OCC: Super Intelligence Supervisory Framework (Documentation, 2.14)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [OCC Bulletin 2026-54](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [Langfuse: pricing](https://langfuse.com/pricing)
- [LangSmith: pricing](https://www.langchain.com/pricing)
- [Braintrust: pricing](https://www.braintrust.dev/pricing)
- [Arize AX: pricing](https://arize.com/pricing/)
- [Pydantic Logfire: pricing](https://pydantic.dev/pricing)
- [Datadog: pricing](https://www.datadoghq.com/pricing/?product=llm-observability)
- [Datadog: price list](https://www.datadoghq.com/pricing/list/)
- [Comet Opik: pricing](https://www.comet.com/site/pricing/)
- [PostHog docs: AI event data retention](https://posthog.com/docs/ai-observability/data-retention)
- [Langfuse docs: data retention](https://langfuse.com/docs/administration/data-retention)
- [**lowob** RESEARCH: LLM observability cost benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

- Dec 9, 2026: Published.
