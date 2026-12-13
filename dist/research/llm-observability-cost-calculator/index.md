# LLM Observability Cost Calculator

Source: https://lowob.com/research/llm-observability-cost-calculator/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Enter runs, spans, model calls, scores, data and seats, and see the monthly list price of Langfuse, Braintrust, Datadog, Logfire, Arize and LangSmith.

Enter your agent workload and see what six LLM observability tools would charge at list price, cheapest first. Each tool bills a different unit, so the answer changes with the shape of your traffic.

## Your workload

List prices from each vendor's pricing page, checked December 9, 2026 (Datadog November 28). The defaults match the Production workload in the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/).

Agent runs a monthOne run is one request or task your agent handles end to end.Spans per runEvery step you trace: model calls, tool calls, retrievals.Model calls per runOnly the LLM calls. Datadog bills these alone.Scores per runEvaluation results attached to a run.Data per run (KB)Prompts, outputs and metadata stored per run.People who need accessLangSmith and Logfire charge by seat.

## Monthly list price, six tools

[Send to **lowob** →](https://lowob.com/contact/?offer=synapse&topic=tool-research-llm-observability-cost-calculator&source=tool-research-llm-observability-cost-calculator)

"Send to lowob" copies your results and opens the brief form, so you can paste them in.

## How the calculator prices each tool

Each tool bills a different unit, which is why the same workload can cost several times more on one than another. The formulas are the ones behind the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/):

* **Langfuse Pro:** $199 a month with 100,000 units, where a unit is a trace, a span or a score. Overage runs $8 per 100,000 units up to 1 million, $7 to 10 million, $6.50 to 50 million and $6 beyond.
* **Braintrust Pro:** $249 with 5 GB and 50,000 scores; $3 per extra GB and $1.50 per 1,000 extra scores.
* **Datadog LLM Observability Pro:** $160 covers 100,000 LLM spans, then $3.50 per 10,000 (annual billing). Only model-call spans count.
* **Pydantic Logfire Team:** $49 with 10 million records and 5 seats, then $2 per million records and $25 per seat up to 12. Above 12 seats the calculator switches to Growth at $249.
* **Arize AX Pro:** $50 with 50,000 spans and 10 GB, then $0.0008 per span and $3 per GB.
* **LangSmith Plus:** $39 per seat with 10,000 base traces, then a reported $5.00 per 1,000 traces.

These are list prices before discounts, taxes and add-ons such as longer retention. Free tiers and self-hosting (Langfuse's core is MIT-licensed) can cost less; the [pricing comparison](https://lowob.com/research/llm-observability-pricing-compared/) covers them.

## Where to go next

[**LLM observability cost benchmark**Six tools at three workloads, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)[**LLM observability pricing compared**Plans, free tiers and retention side by side](https://lowob.com/research/llm-observability-pricing-compared/)[**What is LLM observability?**Traces, spans and evaluations explained](https://lowob.com/research/what-is-llm-observability/)[**AI meter budget planner**Every usage meter in your AI contracts, with caps](https://lowob.com/research/ai-meter-budget-planner/)

## Want a second pair of eyes on your results?

Copy your results, then send them with a short brief. Chris reads every brief and replies within two working days. Every engagement starts with a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-research-llm-observability-cost-calculator)[All free tools](https://lowob.com/tools/)

## Common questions

### Which LLM observability tool is cheapest?

It depends on your workload's shape. At 600,000 runs a month with 10 spans each and 10 people, Pydantic Logfire Team comes out lowest at list price ($174). Tools that bill per span get expensive fastest as span counts grow.

### Why is LangSmith marked with an asterisk?

LangChain publishes LangSmith's seat price and included traces but no rate for traces beyond the allowance. The calculator uses $5.00 per 1,000 traces, a figure reported by a third party, so confirm it before you budget.

### Does the calculator include free plans?

No. It prices each vendor's main paid plan so the numbers compare like with like. Free tiers cap volume, users or retention well below most production workloads.

### Is anything I enter stored?

Your inputs are saved in this browser so you can come back to them. Nothing is sent anywhere unless you choose to.

## Sources

* [Langfuse: pricing](https://langfuse.com/pricing)
* [Braintrust: pricing](https://www.braintrust.dev/pricing)
* [Datadog: LLM Observability pricing (checked November 28, 2026)](https://www.datadoghq.com/pricing/?product=llm-observability)
* [Pydantic: Logfire pricing](https://pydantic.dev/pricing)
* [Arize: AX pricing and usage](https://arize.com/docs/ax/get-started/pricing-and-usage)
* [LangChain: LangSmith pricing](https://www.langchain.com/pricing)
* [UsagePricing: reported LangSmith trace rate (third party)](https://www.usagepricing.com/blueprint/activity/langsmith-2026-07-21-lcu-lsu-reprice)
* [lowob RESEARCH: LLM observability cost benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)

Your answers stay in this browser. Nothing is sent to **lowob** unless you choose to send a brief.
