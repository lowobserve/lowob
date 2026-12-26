# LLM Observability Cost Calculator

Source: https://lowob.com/research/llm-observability-cost-calculator/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: Enter runs, spans, model calls, scores, data and seats, and see the monthly list price of Langfuse, Braintrust, Datadog, Logfire, Arize and LangSmith.

Enter your agent workload and you'll see what six LLM observability tools would charge at list price, cheapest first. You need six numbers on hand: agent runs a month, spans, model calls and scores per run, the data stored per run in KB, and how many people need access. Each tool bills a different unit, so the answer changes with the shape of your traffic. On the example workload of 600,000 runs a month, the list price runs from $174 to $4,816.

## Your workload

List prices from each vendor's pricing page, checked December 22, 2026. The defaults match the Production workload in the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/).

Agent runs a month One run is one request or task your agent handles end to end.Spans per run Every step you trace: model calls, tool calls, retrievals.Model calls per run Only the LLM calls. Datadog bills these alone.Scores per run Evaluation results attached to a run.Data per run (KB) Prompts, outputs and metadata stored per run.People who need access LangSmith and Logfire charge by seat.

## Monthly list price by tool

[Send these results to **lowob** →](https://lowob.com/contact/?offer=synapse&topic=tool-research-llm-observability-cost-calculator&source=tool-research-llm-observability-cost-calculator)

Opens the brief form with these results filled in.

## How the calculator prices each tool

Because each tool bills a different unit, the same workload can cost several times more on one than on another. The formulas are the ones in the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/):

- **Langfuse Pro and Core:** Pro is $199 a month and Core $29, each with 100,000 units, where a unit is a trace, a span or a score. Extra units are $8 per 100,000, falling to $7 past 1 million, $6.50 past 10 million and $6 past 50 million, and each rate applies only to the units inside its band. Core keeps 90 days of data and Pro keeps 3 years (langfuse.com/pricing).
- **Braintrust Pro:** $249 a month with 100 credits, 5 GB and 50,000 scores, then $1 per extra credit, $3 per extra GB and $1.50 per 1,000 extra scores. The calculator assumes no extra credit use. Braintrust Starter is $0 with 10 credits, 1 GB and 10,000 scores, then $1 per credit, $4 per GB and $2.50 per 1,000 scores, but the calculator only prices Pro (braintrust.dev/pricing, checked December 13, 2026).
- **Datadog LLM Observability Pro:** $160 covers 100,000 LLM spans, then $3.50 per 10,000 (annual billing). Only model-call spans count.
- **Pydantic Logfire Team:** $49 with 10 million records and 5 seats, then $2 per million records and $25 per seat up to 12. Above 12 seats the calculator switches to Growth at $249.
- **Arize AX Pro:** $50 with 50,000 spans and 10 GB, then $0.0008 a span and $3 a GB. On the example workload that comes to $4,816 a month, the highest of the six.
- **LangSmith Plus:** $39 per seat with 10,000 base traces, then $5 per 1,000 traces. LangChain's pricing page gives the rate as 0.005 LSU a trace, at $1 per LSU, its billing unit.

These are list prices before discounts, taxes and add-ons such as longer retention. Free tiers and self-hosting (Langfuse's core is MIT-licensed) can cost less, and the [pricing comparison](https://lowob.com/research/llm-observability-pricing-compared/) covers them.

## What the example workload costs on each tool

The example is 600,000 runs a month, with 10 spans, three model calls, one score and about 20 KB of data per run, and a team of 10. The pilot column is the same agent at 30,000 runs.

| Tool and plan | Pilot, 30,000 runs | Example, 600,000 runs |
| --- | --- | --- |
| Pydantic Logfire Team | $174 | $174 |
| Langfuse Core | $50 | $535 |
| Langfuse Pro | $220 | $705 |
| Datadog LLM Observability Pro | $160 | $755 |
| Braintrust Pro | $249 | $1,095 |
| LangSmith Plus | $490 | $3,340 |
| Arize AX Pro | $250 | $4,816 |

The order changes as you grow. At pilot size Langfuse Core is the cheapest plan in the table and Logfire is third, and by 600,000 runs Logfire is lowest because its base plan already covers the volume. Braintrust Starter isn't in the table, but at pilot size it comes to about $50 too, for the 20,000 scores past its free 10,000, as long as you stay inside its 10 credits and are fine with 14 days of retention. At 600,000 runs the same plan would be about $1,519, more than Braintrust Pro. So run the calculator twice, once with this month's traffic and once with what you expect in a year, and check that the tool you pick still looks right in the second one. The figures come from the [benchmark](https://lowob.com/research/llm-observability-cost-benchmark/), which also has a column for 6 million runs.

## Where to go next

[**LLM observability cost benchmark** Six tools at three workloads, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/) [**LLM observability pricing compared** Plans, free tiers and retention side by side](https://lowob.com/research/llm-observability-pricing-compared/) [**What is LLM observability?** Traces, spans and evaluations explained](https://lowob.com/research/what-is-llm-observability/) [**AI meter budget planner** Every usage meter in your AI contracts, with caps](https://lowob.com/research/ai-meter-budget-planner/)

## Want a second pair of eyes on your results?

Copy your results, then send them with a short brief. Chris reads every brief and replies within two working days. Every engagement starts with a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-research-llm-observability-cost-calculator) · [All free tools](https://lowob.com/tools/)

## Common questions

### Which LLM observability tool is cheapest?

It depends on the shape of your workload. If you're at 600,000 runs a month with 10 spans each and 10 people, Pydantic Logfire Team comes out lowest at list price ($174). As your agents take more steps, the tools that bill every span at a high rate, such as Arize AX, get expensive fastest.

### What does LangSmith charge past its included traces?

LangChain charges $5 per 1,000 traces past the 10,000 included, and $2.50 more per 1,000 to keep them for 180 days instead of 14. The calculator uses the $5 rate. The rate sits behind an info icon on LangChain's pricing page, so get it in writing.

### Does the calculator include free plans?

No. It prices each vendor's main paid plan, plus Langfuse Core, so you're comparing like with like, and free tiers cap volume, users or retention well below most production workloads.

### Is anything I enter stored?

Your inputs are saved in this browser so you can come back to them. Nothing is sent anywhere unless you choose to.

## Sources

- [Langfuse: pricing](https://langfuse.com/pricing)
- [Braintrust: pricing](https://www.braintrust.dev/pricing)
- [Datadog: LLM Observability pricing](https://www.datadoghq.com/pricing/?product=llm-observability)
- [Pydantic: Logfire pricing](https://pydantic.dev/pricing)
- [Arize: AX pricing and usage](https://arize.com/docs/ax/get-started/pricing-and-usage)
- [LangChain: LangSmith pricing](https://www.langchain.com/pricing)
- [**lowob** RESEARCH: LLM observability cost benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)

Your answers stay in this browser. Nothing is sent to **lowob** unless you choose to send a brief.
