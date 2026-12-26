# LLM Observability Pricing Compared for 2027: LangSmith, Langfuse, Datadog, Arize and Braintrust

Source: https://lowob.com/research/llm-observability-pricing-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-13
Function: Revenue

> Summary: LangSmith Plus is $39/seat, Langfuse Core $29 flat, Datadog Pro $160 annual. Full Dec 12 price table, worked bills at 8,000 and 600,000 runs, and hidden costs.

**LangSmith Plus costs $39 per seat a month with 10k base traces. Langfuse Core costs $29 a month flat with 100k units and unlimited users, and Pro is $199. Datadog Agent Observability Pro costs $160 a month on annual terms ($200 monthly, $240 on-demand) with 100k LLM spans.**

**IN SHORT:** The plan fee is the small part of the bill. What matters is the billing unit: LangSmith counts traces and seats, Langfuse counts every trace, observation and score, Datadog counts only model calls, Arize counts spans and gigabytes, and Braintrust counts gigabytes, scores and credits. At 600,000 agent runs a month, the cheapest of the six tools priced here is Pydantic Logfire Team at $174, then Langfuse Core at $535. Convert your own workload into each unit before you compare. All prices checked December 12, 2026.

For list prices on the same agent workload across six tools, see the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/).

## Key facts

| Fact                   | Detail                                                                                                                                                                 |
|------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| LangSmith Plus         | $39 per seat a month, 10k base traces, 14-day base retention ([LangChain](https://www.langchain.com/pricing))                                                         |
| LangSmith overage      | $5.00 per 1,000 extra base traces; $2.50 per 1,000 to keep them 180 days ([LangChain](https://www.langchain.com/pricing), behind the info icon in the feature table) |
| Langfuse Core / Pro    | $29 / $199 a month, 100k units, then $8 per 100k to 1M, $7 to 10M, $6.50 to 50M, $6 above ([Langfuse](https://langfuse.com/pricing))                             |
| Datadog Pro            | $160 annual, $200 monthly, $240 on-demand; 100k LLM spans ([Datadog](https://www.datadoghq.com/pricing/?product=llm-observability))                                 |
| Datadog overage        | $3.50 / $4.20 / $5 per 10k LLM spans by term ([Datadog](https://www.datadoghq.com/pricing/?product=llm-observability))                                              |
| Braintrust Pro         | $249 a month, 100 credits, 5 GB, 50k scores ([Braintrust](https://www.braintrust.dev/pricing))                                                                        |
| Arize AX Pro           | $50 a month, 50k spans, 10 GB; then $0.0008 per span and $3 per GB ([Arize](https://arize.com/pricing/))                                                            |
| Pydantic Logfire Team  | $49 a month, 5 seats, 10M records, then $2 per million records and $25 per extra seat ([Pydantic](https://pydantic.dev/pricing))                                    |
| Longest list retention | Langfuse Pro and Enterprise, 3 years ([Langfuse](https://langfuse.com/pricing))                                                                                        |

## What changed since November 28

- **Braintrust added credits.** Starter includes 10 and Pro 100, then $1 each. Credits pay for Loop, Patterns and built-in-model features, even with your own provider key.
- **LangSmith Developer carries a new-user offer that ends December 31, 2026.** The card's list price is $0 for one seat, and the page doesn't say what the offer adds. LangSmith also introduced the LSU (LangChain Standard Unit) at $1.00, which prices Agent Server compute (0.0675 LSU per vCPU-hour), Tuned Evaluators (0.015 LSU per successful run) and Fleet (7 LSUs per org a month on Developer, 37 on Plus).
- **Langfuse plan cards dropped the volume tiers.** They now read "$8/100k units. Lower with volume." The FAQ on the same page still lists $8, $7, $6.50 and $6 per 100k by band. This comparison uses the graduated rates, where each band applies only to the units inside it.
- **Arize's overage is easy to miss.** The plan cards show only the allowance; the info icons add $0.0008 per extra span and $3 per extra GB on Pro ([Arize](https://arize.com/pricing/)).
- **Datadog renamed LLM Observability to Agent Observability.** Prices are unchanged.

## How do LLM observability tools bill?

| Vendor           | Billable unit                                           | What one agent run counts as                   |
|------------------|---------------------------------------------------------|------------------------------------------------|
| LangSmith        | Seats plus traces                                       | 1 trace per run, plus each seat                |
| Langfuse         | Units: each trace, observation, score and facet result  | Every step and every score                     |
| Datadog          | LLM spans: calls to a model provider only               | Model calls; tool and retrieval spans are free |
| Arize AX         | Spans plus GB ingested                                  | Every span                                     |
| Braintrust       | GB processed, scores, credits                           | Payload size plus each score                   |
| Pydantic Logfire | Records: each log, span or metric; seats past 5 on Team | Every span, plus any other logs you send       |

Sources: [LangChain](https://www.langchain.com/pricing), [Langfuse](https://langfuse.com/pricing), [Datadog](https://www.datadoghq.com/pricing/?product=llm-observability), [Arize](https://arize.com/pricing/), [Braintrust](https://www.braintrust.dev/pricing), [Pydantic](https://pydantic.dev/pricing).

Take a run with 10 spans, 3 of them model calls, and 1 score, and count it each vendor's way. That run is 1 LangSmith trace, 3 Datadog spans, 10 Arize spans, 10 Logfire records and 12 Langfuse units (1 trace, 10 observations, 1 score). On Braintrust it is 1 score plus its payload in GB.

## What is the full price table?

| Vendor and plan                 | Monthly price                                  | Included                                                                  | Retention                         | Overage                                                  |
|---------------------------------|------------------------------------------------|---------------------------------------------------------------------------|-----------------------------------|----------------------------------------------------------|
| Langfuse Hobby                  | $0                                            | 50k units, 2 users                                                        | 30 days                           | None listed                                              |
| Langfuse Core                   | $29                                           | 100k units, unlimited users                                               | 90 days                           | $8 per 100k, falling to $6 by band                     |
| Langfuse Pro                    | $199                                          | 100k units, unlimited users                                               | 3 years                           | $8 per 100k, falling to $6 by band                     |
| Langfuse Enterprise             | $2,499                                        | 100k units                                                                | 3 years                           | Same bands; custom volume pricing on a yearly commitment |
| Langfuse Teams add-on (for Pro) | +$300                                         | SSO, fine-grained RBAC, dedicated channel; already included in Enterprise | n/a                               | n/a                                                      |
| LangSmith Developer             | $0                                            | 1 seat, 5k base traces                                                    | 14 days                           | $5 per 1k traces                                        |
| LangSmith Plus                  | $39 per seat                                  | 10k base traces, unlimited seats                                          | 14 days base, 180 extended        | $5 per 1k traces; +$2.50 per 1k to extend              |
| LangSmith Enterprise            | Custom, annual                                 | Custom                                                                    | Custom                            | Committed credits                                        |
| Datadog Free                    | $0                                            | 40k LLM spans                                                             | 15 days                           | n/a                                                      |
| Datadog Pro                     | $160 annual / $200 monthly / $240 on-demand | 100k LLM spans                                                            | 15 days                           | $3.50 / $4.20 / $5 per 10k                            |
| Arize AX Free                   | $0                                            | 25k spans, 1 GB                                                           | 15 days                           | n/a                                                      |
| Arize AX Pro                    | $50                                           | 50k spans, 10 GB                                                          | 30 days                           | $0.0008 per span, $3 per GB                            |
| Braintrust Starter              | $0                                            | 10 credits, 1 GB, 10k scores                                              | 14 days                           | $1 per credit, $4 per GB, $2.50 per 1k scores         |
| Braintrust Pro                  | $249                                          | 100 credits, 5 GB, 50k scores                                             | 30 days (to 180 at $0.50 per GB) | $1 per credit, $3 per GB, $1.50 per 1k scores         |
| Pydantic Logfire Personal       | $0                                            | 1 seat, 10M records                                                       | 30 days                           | None; ingestion pauses                                   |
| Pydantic Logfire Team           | $49                                           | 5 seats, 10M records                                                      | 30 days                           | $2 per 1M records, $25 per seat to 12                  |

Sources: vendor pricing pages linked in Key facts, checked December 12, 2026. Langfuse's FAQ lists graduated rates per 100k units: $8 up to 1M, $7 from 1M to 10M, $6.50 from 10M to 50M and $6 above 50M. The LangSmith and Arize overage rates, the Logfire rows and Datadog's annual retention rates were added in a later read of the vendor pages.

## What does LangSmith cost?

LangSmith pricing has two parts: seats and traces. Developer is $0 for one seat and 5k base traces. Plus is $39 per seat a month with 10k base traces shared across the workspace. Seats are billed monthly, prorated when added, with no credit for seats removed mid-month. Traces are billed monthly in arrears ([LangChain](https://www.langchain.com/pricing)).

The overage is easy to miss. The plan cards say "pay as you go"; the rate sits behind an info icon in the feature table: 0.005 LSU per extra base trace ([LangChain](https://www.langchain.com/pricing)). One LSU is $1, so that is $5.00 per 1,000 traces. UsagePricing recorded the same rate on July 21, 2026, double the $2.50 per 1,000 on the page archived June 9, 2026 ([UsagePricing](https://www.usagepricing.com/blueprint/activity/langsmith-2026-07-21-lcu-lsu-reprice)).

Retention costs extra too. Base traces keep 14 days, and upgrading a trace to 180 days adds 0.0025 LSU, or $2.50 per 1,000. Enterprise is custom, invoiced annually upfront, and the only plan with hybrid or self-hosted deployment.

**Pick LangSmith Plus when** you build on LangChain or LangGraph and few people need seats. Each extra 100,000 traces adds $500 a month, or $750 with 180-day retention.

## What does Langfuse cost?

Langfuse pricing is flat per plan with unlimited users on Core and above. Core at $29 and Pro at $199 both include 100k units. The difference is retention: 90 days on Core, 3 years on Pro. Pro also adds retention controls, SOC 2 and ISO 27001 reports and HIPAA compliance. Enterprise is $2,499 a month. Extra units cost $8 per 100k up to 1M, then $7, $6.50 and $6 in higher bands. The $300 Teams add-on (SSO, fine-grained roles) goes on top of Pro; Enterprise already includes those features. The core product is MIT-licensed and free to self-host ([Langfuse self-host](https://langfuse.com/pricing-self-host)). Early-stage startups can apply for $2,000 in first-year credits.

**Pick Langfuse Core when** you need 90 days of history at the lowest plan fee. Pick Pro when you need up to 3 years, compliance reports or a deletion policy. Each extra 1M units adds at most $80 a month.

## What does Datadog LLM Observability cost?

Datadog's LLM Observability, now called Agent Observability, has a Free tier with 40k LLM spans a month and 15-day retention. Pro includes 100k LLM spans and costs $160 a month on annual terms, $200 month-to-month or $240 on-demand. Extra spans cost $3.50, $4.20 or $5 per 10k on the same three terms. An LLM span is a single call to a model provider. Tool, retrieval and workflow spans are not billed. The term you sign changes the price:

![Datadog on-demand costs about 43% more than annual at 10M spans. Grouped bar chart of monthly cost at 100K, 1M and 10M units for Langfuse Pro and Datadog Pro on annual, monthly and on-demand terms](https://lowob.com/assets/research/batch-a/llm-observability-pricing-compared-1.svg) *Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example from Langfuse and Datadog pricing pages, December 12, 2026. Illustrative: list price; Langfuse at $8 per 100k units to 1M, then $7 to 10M; Datadog extra 10k LLM spans at $3.50 annual, $4.20 monthly, $5 on-demand.* [Link to this chart](#figure-1)

At 10M units, Langfuse Pro lists at about $901. At 10M LLM spans, annual terms list at $3,625 a month, monthly at $4,358 and on-demand at $5,190. On-demand costs about 43% more than annual at that volume. Those 10M Datadog spans are a much bigger workload than 10M Langfuse units, because Datadog skips tool and retrieval spans. Datadog also includes its Sensitive Data Scanner at 1 GB of scanning per 10k LLM spans.

Datadog Pro is the cheap option if you already run Datadog and your agents make many tool calls per model call. Sign annual terms if the volume is steady, and price retention before you commit.

## What does Braintrust cost?

Braintrust pricing has no seat fee. Starter is $0 with 10 credits, 1 GB of processed data, 10k scores and 14 days of retention. Beyond that, Starter charges $1 per credit, $4 per GB and $2.50 per 1,000 scores. Pro is $249 a month with 100 credits, 5 GB, 50k scores and 30 days, then $1 per credit, $3 per GB and $1.50 per 1,000 scores. Pro retention extends to 180 days at $0.50 per GB a month. Enterprise is custom and adds on-prem or hosted deployment ([Braintrust](https://www.braintrust.dev/pricing)).

Credits pay for Loop, Patterns and features that run on Braintrust's built-in models, such as Topics and playgrounds. Loop and Patterns draw credits even when you bring your own provider key. Qualifying startups can get Pro free for 6 to 12 months.

Braintrust Pro is for teams whose main workload is evals and who need many people in the tool. Scores drive the bill: 1M scores a month on Pro costs 950 x $1.50, or $1,425, on top of the $249 fee.

## What does Arize AX cost?

Arize AX pricing has three tiers. Free is $0 with 25k spans, 1 GB and 15 days. Pro is $50 a month with 50k spans, 10 GB and 30 days. Enterprise is custom and can be self-hosted. Users are unlimited on every tier ([Arize](https://arize.com/pricing/)). Phoenix, Arize's self-hosted tracing and eval tool, has no license fee and uses the Elastic License 2.0.

Past the Pro allowance, Arize charges $0.0008 per span and $3 per GB, shown behind the info icons on its pricing page ([Arize](https://arize.com/pricing/)). At that rate each extra 1M spans costs $800 a month, so Pro stops making sense well before production volume.

AX Pro only suits you under about 100k spans a month. Above that, start on Phoenix or ask for an Enterprise quote. Dynatrace completed its acquisition of Arize on October 1, 2026, and said Arize will keep supporting both Phoenix and AX ([Dynatrace](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize)).

## How do the free tiers compare?

![Free tiers range from 5k to 50k a month, in different units. Horizontal bar chart of monthly free-tier allowances: Langfuse Hobby 50k units, Datadog Free 40k LLM spans, Arize AX Free 25k spans, Braintrust Starter 10k scores, LangSmith Developer 5k traces](https://lowob.com/assets/research/batch-a/llm-observability-pricing-compared-2.svg) *Chart:* ***lowob*** *RESEARCH. Source: Langfuse, Datadog, Arize, Braintrust and LangChain pricing pages, December 12, 2026. Units differ by vendor.* [Link to this chart](#figure-2)

LangSmith's 5k traces looks smallest, but a trace is a whole run. At 12 units per run, Langfuse's 50k units is about 4,200 runs, while LangSmith's 5k traces is 5,000 runs. All free tiers keep data 14 to 30 days, which is fine for building and too short for production.

## What does retention cost?

**What longer trace retention costs.** Default retention and the list price of keeping data longer, checked Dec 12, 2026.

| Vendor           | Default                      | Longer option          | Price of longer                                                                       |
|------------------|------------------------------|------------------------|---------------------------------------------------------------------------------------|
| Langfuse         | 30 / 90 days (Hobby / Core)  | 3 years (Pro)          | $199 a month flat                                                                    |
| LangSmith        | 14 days (base traces)        | 180 days (extended)    | $2.50 per 1k traces                                                                  |
| Arize AX         | 15 / 30 days (Free / Pro)    | Custom (Enterprise)    | Quote                                                                                 |
| Braintrust       | 14 / 30 days (Starter / Pro) | Up to 180 days (Pro)   | $0.50 per GB per month                                                               |
| Datadog          | 15 days                      | 30 / 60 / 90 days      | $5 / $6.50 / $7.50 per 10k LLM spans on annual terms; $6.50 / $8 / $9 on-demand |
| Pydantic Logfire | 30 days (Personal / Team)    | Up to 90 days (Growth) | $249 a month, unlimited seats                                                        |

*Table:* ***lowob*** *RESEARCH. Source: Langfuse, LangChain, Arize, Braintrust and Datadog pricing pages, December 12, 2026.*

Retention changes rankings. Matching 90 days on Datadog for 1.8M LLM spans a month adds 180 x $7.50, or $1,350 a month, on annual terms ([Datadog price list](https://www.datadoghq.com/pricing/list/)). Langfuse Core includes 90 days at $29. Braintrust Pro charges by stored size instead: $0.50 per GB a month to keep data up to 180 days.

## What does a real bill look like?

**Worked example 1, small team (illustrative).** 8,000 runs a month, 3 users. Each run is 1 trace, 10 spans (3 model calls), 1 score, about 20 KB.

| Plan                  | Math                                       | Monthly    | Retention |
|-----------------------|--------------------------------------------|------------|-----------|
| Langfuse Core         | 96k units, inside 100k                     | $29       | 90 days   |
| LangSmith Plus        | 3 seats x $39; 8k traces inside 10k       | $117      | 14 days   |
| Arize AX Pro          | $50 + 30k extra spans x $0.0008          | about $74 | 30 days   |
| Braintrust Starter    | 0.16 GB, 8k scores, inside free limits     | $0        | 14 days   |
| Datadog Free          | 24k LLM spans, inside 40k                  | $0        | 15 days   |
| Pydantic Logfire Team | 80k records, inside 10M; 3 seats, inside 5 | $49       | 30 days   |

**Worked example 2, production agent (illustrative).** 600,000 runs a month, 10 users, same run shape: 7.2M Langfuse units, 600k traces, 6M spans, 1.8M LLM spans, 12 GB, 600k scores.

![Pydantic Logfire Team lists lowest at $174 for 600,000 runs. Horizontal bar chart of list-price monthly bills for a 600,000-run agent: Pydantic Logfire Team $174, Langfuse Core $535, Langfuse Pro $705, Datadog Pro $755, Braintrust Pro $1,095, LangSmith Plus $3,340, Arize AX Pro $4,816](https://lowob.com/assets/research/batch-a/llm-observability-pricing-compared-4.svg) *Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example; vendor pricing pages December 12, 2026; UsagePricing; Arize docs. Illustrative.* [Link to this chart](#figure-3)

How each figure is built, with Langfuse at its graduated rates:

- **Pydantic Logfire Team:** $49 + 5 extra seats x $25 = $174. The 6M spans fit inside 10M records, leaving 4M for other logs. 30 days.
- **Datadog Pro, annual:** $160 + 170 x $3.50 = about $755. 15 days. Adding 90-day retention at $7.50 per 10k brings it to about $2,105. Datadog's list could also be read as $7.50 replacing the $3.50, so ask which applies.
- **Langfuse Pro:** $199 + 9 x $8 + 62 x $7 = about $705. 3 years. Langfuse Core has the same usage math on a $29 fee: about $535, with 90 days.
- **Braintrust Pro:** $249 + 7 GB x $3 + 550k scores x $1.50 per 1k = about $1,095, assuming no extra credit use. 30 days.
- **LangSmith Plus:** 10 seats x $39 + 590k traces x $5 per 1k = about $3,340. 14 days.
- **Arize AX Pro:** $50 + 5.95M spans x $0.0008 + 2 GB x $3 = about $4,816. 30 days. At this volume, ask for an Enterprise quote.

The order depends on the run shape. Datadog lists low here because only 3 of 10 spans are model calls. If every span were a model call, Datadog would bill 6M spans and list at about $2,225. Logfire's total stays low only if 30 days of history is enough.

[**LLM observability cost calculator** Run these prices on your own agent workload: runs a month, spans per run and seats, across six tools.](https://lowob.com/research/llm-observability-cost-calculator/)

## What costs are not on the pricing page?

- **Judge-model calls.** Each LLM-as-a-judge score is another model call. Illustrative: a judge call of 2,000 input and 200 output tokens on gpt-6.1-terra ($1 in, $5 out per 1M tokens) costs about $0.003. Scoring 600k runs is about $1,800 a month on top of the tool bill ([OpenAI](https://developers.openai.com/api/docs/pricing)). Sample instead.
- **Platform-run evaluators.** LangSmith Tuned Evaluators cost 0.015 LSU per successful run, or $15 per 1,000 runs. Braintrust's Loop and Patterns draw credits.
- **Silent retention upgrades.** LangSmith online evaluators extend trace retention by default. You can opt out per evaluator ([LangSmith docs](https://docs.langchain.com/langsmith/online-evaluations)).
- **Add-ons.** Langfuse Teams is $300 a month on top of Pro. Datadog's longer retention is $5 to $9 per 10k LLM spans a month, by term and length.
- **Seat creep.** LangSmith Plus grows $39 with every person who needs access, and that soon includes PMs and support leads as well as engineers.
- **Self-hosting.** Langfuse's license is free; the database, storage, upgrades and on-call are not. LangSmith self-hosting needs Enterprise.
- **Exit.** Instrument with OpenTelemetry so you can move. See the [OpenTelemetry for AI agents setup guide](https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/).

## Which plan should you pick?

- **Free, short history is fine:** Braintrust Starter (unlimited users) or Datadog Free if you run Datadog.
- **90 days of history, lowest fee:** Langfuse Core at $29.
- **High volume, 30 days is enough:** Pydantic Logfire Team at $49, up to 12 seats.
- **Long history, low cost:** Langfuse Pro, 3 years at $199.
- **Already on Datadog:** Datadog Pro on annual terms. Budget for retention.
- **Eval-heavy:** Braintrust Pro. Scores are priced, so sample.
- **LangChain or LangGraph:** LangSmith Plus. Budget $5 per 1,000 traces past 10,000.
- **Self-hosting first:** Langfuse (MIT) or Arize Phoenix (Elastic License 2.0). Budget for the infrastructure and the people who run it.

For features beyond price, see the comparison of [LLM observability tools](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

## What **lowob** would do

1.  Write down your run shape: traces, spans, model calls, scores, KB per run.
2.  Convert it into each vendor's unit and price it at today's volume and at 10x.
3.  Choose retention (at least 90 days for production agents) and add its cost.
4.  Price judge-model calls separately and plan to score a sample.
5.  Ask the two cheapest vendors for annual quotes, with overage and retention rates in writing.

## Common questions

### How much does LangSmith cost?

Developer is $0 for one seat and 5k base traces. Plus is $39 per seat a month with 10k base traces. Extra base traces cost $5 per 1,000, and keeping a trace 180 days adds $2.50 per 1,000.

### How much does Langfuse cost?

Hobby is free, Core is $29 a month, Pro is $199 and Enterprise is $2,499. Paid plans include 100k units, then $8 per 100k up to 1M, falling to $6 above 50M. Self-hosting the open-source core is free.

### How much does Datadog LLM Observability cost?

Datadog bills only model calls. Free covers 40k LLM spans. Pro is $160 a month annual, $200 monthly or $240 on-demand for 100k LLM spans, then $3.50 to $5 per 10k.

### How much does Braintrust cost?

Starter is free with 10 credits, 1 GB and 10k scores, then $1 per credit, $4 per GB and $2.50 per 1,000 scores. Pro is $249 a month with 100 credits, 5 GB and 50k scores, then $1 per credit, $3 per GB and $1.50 per 1,000 scores. Users are unlimited.

### How much does Arize AX cost?

Free covers 25k spans and 1 GB, Pro is $50 a month with 50k spans and 10 GB, and Enterprise is custom. Past the Pro allowance, Arize charges $0.0008 per extra span and $3 per extra GB.

### Is LangSmith free?

Developer is $0 for one seat with 5k base traces a month, then $5 per 1,000. A separate new-user offer on that plan ends December 31, 2026.

### Which is cheaper, Langfuse or LangSmith?

For teams of two or more, usually Langfuse, because it doesn't charge per seat. See [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/) for team-size math.

### What is the cheapest LLM observability tool at scale?

In the 600,000-run example with 10 users, Pydantic Logfire Team lists lowest at $174 with 30 days of history. Langfuse Core ($535, 90 days), Langfuse Pro ($705, 3 years) and Datadog Pro ($755, 15 days) come next. The order changes with run shape and retention.

### What are the hidden costs of LLM observability?

Judge-model calls, platform evaluators, retention upgrades, seats, add-ons and self-hosting infrastructure. In the 600,000-run example, judge calls alone add about $1,800 a month if every run is scored.
