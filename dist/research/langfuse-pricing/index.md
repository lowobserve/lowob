# Langfuse pricing explained: units and the four volume tiers

Source: https://lowob.com/research/langfuse-pricing/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Langfuse pricing explained: Hobby free, Core $29, Pro $199, Enterprise $2,499, what a unit is, four volume tiers from $8 to $6, and costs at three workloads.

**Langfuse charges $29 a month on Core and $199 on Pro, each with 100,000 units included, then $8 per 100,000 units, falling to $7, $6.50 and $6 in higher volume bands.** A unit is any trace, observation, score or facet result.

**IN SHORT:** Every paid plan bills units at the same graduated rate, so plans differ by base fee and retention. At 12 units per agent run, Pro costs $220 a month at 30,000 runs, $705 at 600,000 and $4,821 at 6 million. The core is MIT-licensed and free to self-host.

**What this means for 2027:** Langfuse's bill grows with every span an agent emits. As agents in 2027 take more steps per task, count units per run in a real trace before you budget, and decide early whether self-hosting the free core is the cheaper route.

## Key facts

| Plan         | Price a month | Included units                                                                   | Retention                                            | Users       | Checked     |
|--------------|---------------|----------------------------------------------------------------------------------|------------------------------------------------------|-------------|-------------|
| Hobby        | Free          | 50,000                                                                           | 30 days                                              | 2           | Dec 9, 2026 |
| Core         | $29          | 100,000                                                                          | 90 days                                              | Unlimited   | Dec 9, 2026 |
| Pro          | $199         | 100,000                                                                          | 3 years                                              | Unlimited   | Dec 9, 2026 |
| Enterprise   | $2,499       | 100,000                                                                          | 3 years                                              | Unlimited   | Dec 9, 2026 |
| Teams add-on | $300         | Enterprise SSO, SSO enforcement, fine-grained roles, a dedicated support channel | Bought on top of Pro; Enterprise already includes it | Same as Pro | Dec 9, 2026 |
| Self-hosted  | Free          | MIT-licensed core                                                                | Your choice                                          | Unlimited   | Dec 9, 2026 |

## What is a unit?

Langfuse's FAQ says each trace, observation, score and facet result counts as one billable unit. An observation is a span, event or generation inside a trace. So a single agent run is several units: in the benchmark workload used here, one trace, 10 spans and one score make 12 units per run.

That multiplier is the number to get right. An agent that calls three tools and retries twice can emit far more observations than you expect, and every one is a unit. Open a real trace, count its observations, and use that figure.

**What each run shape costs.** The same 100,000 runs a month cost very different amounts depending on how many units each run creates, at Langfuse's graduated rates:

| Run shape                                            | Units per run | Units a month | Core  | Pro   |
|------------------------------------------------------|---------------|---------------|-------|-------|
| Simple chat: 1 trace, 3 observations, 1 score        | 5             | 500,000       | $61  | $231 |
| Benchmark agent: 1 trace, 10 spans, 1 score          | 12            | 1,200,000     | $115 | $285 |
| Production agent: 1 trace, 15 observations, 2 scores | 18            | 1,800,000     | $157 | $327 |
| Deep agent: 50 units                                 | 50            | 5,000,000     | $381 | $551 |

These run shapes are illustrative. Going from 5 to 50 units multiplies the units by ten and the Core bill by about six, because the base fee stays flat and later units fall in a cheaper band.

## What are the four volume tiers?

The first 100,000 units are included on every paid plan. Beyond that, the rate falls in four bands, and each band applies only to the units inside it:

| Units in the month       | Price per 100,000 units | Cost of a full band |
|--------------------------|-------------------------|---------------------|
| 0 to 100,000             | Included                | $0                 |
| 100,000 to 1 million     | $8                     | $72                |
| 1 million to 10 million  | $7                     | $630               |
| 10 million to 50 million | $6.50                  | $2,600             |
| Above 50 million         | $6                     | $6 per 100,000     |

The bands are identical on Core, Pro and Enterprise. The plans differ in base fee, retention and features, not in the unit rate. Usage is charged at the end of the month.

## What do the benchmark's three workloads cost?

Using the workloads from the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) at 12 units per run:

| Workload                 | Units a month | Core    | Pro     | Enterprise |
|--------------------------|---------------|---------|---------|------------|
| Pilot, 30,000 runs       | 360,000       | $50    | $220   | $2,520    |
| Production, 600,000 runs | 7,200,000     | $535   | $705   | $3,005    |
| Scale, 6,000,000 runs    | 72,000,000    | $4,651 | $4,821 | $7,121    |

![Ranked chart of Langfuse monthly list cost: Pro, scale $4,821; Core, scale $4,651; Pro, production $705; Core, production $535; Pro, pilot $220; Core, pilot $50. 12 units per run. Source: lowob RESEARCH from langfuse.com/pricing, Dec 9, 2026.](https://lowob.com/research/langfuse-pricing/chart-langfuse-workloads.svg)

Per thousand runs, Pro falls from $7.33 at pilot volume to $0.80 at scale, because the base fee spreads out and the bands get cheaper. Core and Pro differ by exactly $170 at every volume, so the choice between them is about retention: 90 days or 3 years.

**The window limits viewing; it doesn't delete.** Langfuse calls the 90 days and 3 years a data access window. Older traces stay stored and come back into view after an upgrade. Automatic deletion is a separate setting on Pro and Enterprise ([Langfuse](https://langfuse.com/docs/administration/data-retention)). A team that must erase personal data on a schedule should budget for Pro, even if 90 days of history is plenty, or run its own deletions through the API, which every plan allows ([Langfuse](https://langfuse.com/docs/administration/data-deletion)).

**Which plan fits:**

- **Hobby:** one or two people testing, under 50,000 units a month.
- **Core:** a production agent whose team looks back 90 days or less.
- **Pro:** longer history, a deletion policy, or a customer asking for the SOC 2 and ISO 27001 reports.
- **Pro plus Teams, $499 a month:** a customer or IT team that requires single sign-on or project-level roles.
- **Enterprise, $2,499:** audit logs, SCIM user provisioning or an uptime agreement. SSO alone doesn't justify it.

## Are there discounts?

Early-stage startups get US$2,000 in credits for the first year, as do research and student users, and those credits apply to any paid plan. Yearly commitments are always available on Enterprise, and on Core, Pro and Teams above a minimum contract value the page doesn't state.

## What **lowob** would do

Count units per run from a real trace, then price Core if 90 days of retention covers your audits and Pro if it doesn't. At scale volumes, compare the bill with running the MIT core yourself. That means six services with a documented minimum of 9 CPUs and 21.5 GiB of memory before blob storage ([Langfuse](https://langfuse.com/self-hosting/configuration/scaling)); [what self-hosting Langfuse costs](https://lowob.com/research/self-hosting-langfuse-cost/) works through it. The list of [open-source LLM observability tools](https://lowob.com/research/open-source-llm-observability-tools/) covers the alternatives. For the head-to-head on features, see [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/) and the [LangSmith pricing](https://lowob.com/research/langsmith-pricing-2027/) page.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=llm-observability-cost&source=langfuse-pricing)

## Common questions

### What counts as a Langfuse unit?

Each trace, observation (span, event or generation), score and facet result counts as one billable unit.

### How much does Langfuse cost per 100,000 units?

$8 per 100,000 units from 100,000 to 1 million, $7 from 1 to 10 million, $6.50 from 10 to 50 million and $6 above 50 million. The first 100,000 are included on paid plans.

### What is the difference between Langfuse Core and Pro?

Core is $29 a month with 90 days of data access; Pro is $199 with 3 years. Pro also adds data retention management, higher rate limits and SOC 2 and ISO 27001 reports. Both include 100,000 units, unlimited users and the same unit rates.

### Is Langfuse free to self-host?

Yes. The core is MIT-licensed and free to self-host, with no usage limits. You run six services yourself. Audit logs, data retention policies and project-level roles need the custom-priced Enterprise edition.

## Sources

- [Langfuse: pricing and FAQ (checked 9 and Dec 10, 2026)](https://langfuse.com/pricing)
- [Langfuse docs: data retention](https://langfuse.com/docs/administration/data-retention)
- [Langfuse docs: scaling and minimum infrastructure](https://langfuse.com/self-hosting/configuration/scaling)
- [Langfuse: self-hosted pricing](https://langfuse.com/pricing-self-host)
- [**lowob** RESEARCH : LLM Observability Cost Benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)
- [**lowob** RESEARCH : Langfuse vs LangSmith (Nov 28, 2026)](https://lowob.com/research/langfuse-vs-langsmith/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

- Dec 9, 2026: Published.
