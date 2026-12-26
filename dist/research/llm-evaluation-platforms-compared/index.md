# LLM evaluation platform pricing compared (2027)

Source: https://lowob.com/research/llm-evaluation-platforms-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-09
Updated: 2026-12-23
Function: Strategy

> Summary: Braintrust, Langfuse, Logfire, LangSmith and Arize priced on one workload of 100,000 traces and 300,000 scores a month. Rates checked December 2026.

**The same 100,000 traces and 300,000 scores a month cost from $49 on Pydantic Logfire to $624 on Braintrust at list price, because each platform bills a different unit. Langfuse comes to about $61, Arize AX to $330 and LangSmith to $489. Look at the billable unit first when you're picking one, then how long data is kept, then seats.**

**IN SHORT:** The monthly fee doesn't tell you what the bill will be. A trace is one recorded run of your app, and a score is one automated check on that run. Some platforms charge for scores, some for traces, and some for every step inside a trace, so count your own first and then use the worked table below.

## Key facts

| Fact | Detail |
| --- | --- |
| Braintrust Starter | $0; 10 credits (+$1 per credit), 1 GB processed data (+$4 per GB), 10,000 scores (then $2.50 per 1,000), 14-day retention, unlimited users ([Braintrust](https://www.braintrust.dev/pricing)) |
| Braintrust Pro | $249 a month; 100 credits (+$1), 5 GB (+$3 per GB), 50,000 scores (+$1.50 per 1,000), 30-day retention, then $0.50 per GB a month to keep data longer ([Braintrust](https://www.braintrust.dev/pricing)) |
| Braintrust credit | Credits pay for Loop, Patterns and features that run on built-in models, such as Topics and playgrounds. Loop and Patterns use credits even with your own model key ([Braintrust](https://www.braintrust.dev/pricing)) |
| Pydantic Logfire Team | $49 a month; 10 million records included, then $2 per million up to a spending cap; 5 seats, then $25 each up to 12; 30-day retention ([Pydantic](https://pydantic.dev/pricing)) |
| Logfire Personal and Growth | Personal: free, 10 million records, hard-capped, 30-day retention. Growth: $249 a month, unlimited seats, up to 90-day retention ([Pydantic](https://pydantic.dev/pricing)) |
| Langfuse | Hobby free (50,000 units, 30-day access); Core $29 a month (100,000 units, 90 days); Pro $199 a month (3 years); Enterprise $2,499 a month; Teams add-on $300 a month. Extra units are $8 per 100,000, falling to $7 past 1 million, $6.50 past 10 million and $6 past 50 million ([Langfuse](https://langfuse.com/pricing)) |
| Langfuse "unit" | Each trace, observation (a step inside a trace), score and facet result counts as one unit ([Langfuse](https://langfuse.com/pricing)) |
| LangSmith | Developer $0 with 1 seat and 5,000 base traces; Plus $39 per seat a month with 10,000 base traces. Extra traces are $5 per 1,000 (0.005 LSU each, at $1 per LSU, LangChain's billing unit). Base traces are kept 14 days; keeping one for 180 days adds $2.50 per 1,000 ([LangChain](https://www.langchain.com/pricing)) |
| Arize AX | Free $0: 25,000 spans, 1 GB, 15-day retention; AX Pro $50 a month: 50,000 spans, 10 GB, 30-day retention; $0.0008 per extra span and $3 per extra GB ([Arize](https://arize.com/pricing/)) |
| Logfire session replay | Early access; $4 per 1,000 units from January 1, 2027 ([Pydantic](https://pydantic.dev/pricing)) |

## What are you actually paying for in an LLM evaluation platform?

You pay for storing traces and running checks over them (a score might be "did the answer cite a source?"), and each vendor meters a different piece. Braintrust bills scores and data, while LangSmith bills traces and seats. Arize bills spans, the individual steps inside a trace, and Logfire bills records, which are spans, logs and metrics. Langfuse bills units, which count traces, steps and scores alike.

That's why "Pro is $249" doesn't tell you much on its own. The base fee buys an allowance, and what matters is how far past it your workload runs.

## What does each platform's free plan include?

Every platform here has a free plan, but what happens when you reach the limit depends on the platform.

| Platform | Free plan | What happens at the limit |
| --- | --- | --- |
| Braintrust Starter | 10,000 scores, 1 GB, 14-day retention | Overage rates apply ($2.50 per 1,000 scores) |
| Logfire Personal | 10 million records a month, 3 projects, 30-day retention | Hard cap: ingestion pauses, no overage |
| Langfuse Hobby | 50,000 units, 2 users, 30-day access | Paid plan needed |
| LangSmith Developer | 5,000 base traces, 1 seat | Stops until you add a card, then $5 per 1,000 traces |
| Arize AX Free | 25,000 spans, 1 GB, 15-day retention | Upgrade to Pro |

If you need to stay at $0, Logfire is the safest, because it pauses at the cap and can't bill you by accident. LangSmith's free plan also stops at its limit until you add a card. Braintrust Starter is free to start but charges for anything past the allowance.

## What does each paid plan cost?

Prices read December 19 and 20, 2026. LangSmith's extra-trace rate was read December 23, and the Braintrust and Logfire prices were rechecked that day.

| Platform | Paid plan | Price | Included | Overage |
| --- | --- | --- | --- | --- |
| Braintrust Pro | Pro | $249 a month | 50,000 scores, 5 GB, 100 credits | $1.50 per 1,000 scores; $3 per GB; $1 per credit |
| Langfuse Core | Core | $29 a month | 100,000 units, 90 days | $8 per 100,000 units, less at volume |
| Logfire Team | Team | $49 a month | 10 million records, 5 seats | $2 per million, up to a spending cap |
| LangSmith Plus | Plus | $39 per seat a month | 10,000 base traces | $5 per 1,000 traces |
| Arize AX Pro | AX Pro | $50 a month | 50,000 spans, 10 GB | $0.0008 per span; $3 per GB |

## What does 100,000 traces and 300,000 scores cost on each?

It costs from $49 to $624. The workload is 100,000 traces a month, each with one app step and three automated checks (300,000 scores), at about 20 KB a trace. That leaves out longer retention and the cost of any model that does the grading, and LangSmith is priced for one seat. The arithmetic is **lowob**'s, from published rates.

| Platform | Calculation | Monthly cost |
| --- | --- | --- |
| Braintrust Pro | $249 + (300,000 - 50,000) x $1.50 per 1,000 = $249 + $375. Data is 2 GB, inside the 5 GB included | $624 |
| Langfuse Core | 1 trace + 1 step + 3 scores = 5 units a trace, or 500,000 units; 400,000 over the 100,000 included = 4 x $8 = $32; plus $29 | $61 |
| Logfire Team | 1 app span + 3 check spans = 4 records a trace, or 400,000, under the 10 million included | $49, assuming each check is logged as one span |
| LangSmith Plus | 100,000 - 10,000 = 90,000 extra traces x $5 per 1,000 = $450; plus one $39 seat | $489, plus $39 for each extra seat |
| Arize AX Pro | 4 spans a trace = 400,000; 350,000 over the 50,000 included x $0.0008 = $280; plus $50. Data is inside the 10 GB included | $330 |

The top bill is about 13 times the bottom one, and that comes down to the billing unit. The order also moves if your work has a different shape. With 10 app steps in each trace instead of one, Arize would rise to $1,050 and Langfuse to $129, while Braintrust, LangSmith and Logfire wouldn't move. If you scored one trace in ten, Braintrust would drop to its $249 base fee.

## Which overage rates are hard to find?

LangSmith's overage rate is the hard one to find. The pricing page says "pay as you go" and keeps the rate behind a small info icon: 0.005 LSU for each extra trace and 0.0025 LSU more to keep it 180 days, with an LSU at $1. Arize prints its rates in its [pricing docs](https://arize.com/docs/ax/get-started/pricing-and-usage). Whichever you choose, get the rate written into the order form.

Braintrust, Langfuse and Logfire print theirs on the main page, and Logfire lets you set a spending cap. With Braintrust, the one number you can't work out in advance is credits, because it depends on how much your team uses Loop, Patterns and the built-in models.

## What costs are missing from every price page?

The numbers above leave out four things.

- **The judge model.** If a language model grades your outputs, you pay its vendor for every call, and this is often the biggest line. At about $0.006 a call on Claude Sonnet 5.5, 300,000 scores cost about $1,800 a month, more than any platform fee above. A small model such as Haiku 5.5 brings that to about $90, if its grades hold up. The working is in [what judge calls cost](https://lowob.com/research/llm-as-a-judge-cost-and-validation/).
- **Retention.** Braintrust charges $0.50 per GB a month to keep data past 30 days on Pro ([Braintrust](https://www.braintrust.dev/pricing)). On LangSmith, keeping all 100,000 traces for 180 days would add $250 a month.
- **Seats.** LangSmith charges $39 for every seat, so ten people cost $390 before traces. Logfire Team includes 5 seats, then $25 each up to 12 ([Pydantic](https://pydantic.dev/pricing)). Braintrust, Arize AX and Langfuse Core don't charge per user.
- **Data volume.** Braintrust and Arize also bill by the GB. You'd hardly notice it at 20 KB a trace, but at 200 KB this workload would be 20 GB and add $45 on Braintrust and $30 on Arize.

## How does retention change the bill?

How long you need to keep data can settle the plan before price does. Braintrust Starter keeps it 14 days and Pro 30, while Logfire Team keeps 30 days and Growth up to 90. LangSmith keeps base traces 14 days. Langfuse Core keeps 90 days and Pro keeps 3 years. If an auditor may ask for last quarter's results, Langfuse Core has the longest history of the entry-level paid plans.

## Which should you pick by team size?

These picks come from published prices and limits only, and **lowob** hasn't run the five side by side.

- **Solo or tiny team, light volume:** start on a free plan and keep an eye on the limit. Logfire Personal won't bill you past its cap.
- **A small team scoring heavily:** start with Langfuse. A score costs at most $0.08 per 1,000 there, against $1.50 per 1,000 on Braintrust Pro. Choose Braintrust when comparing prompts and models side by side is the main job and you can score a sample.
- **A larger team:** look for plans with no per-user fee, since twenty people on LangSmith Plus cost $780 a month before any extra traces.

## What lowob would do

1. Count your own monthly traces, scorers per trace and retention need.
2. Convert that to each vendor's unit using the table above.
3. If LangSmith is on your list, get the $5 per 1,000 rate and the 180-day fee in the order form.
4. Add the judge-model bill from your model vendor's current price page.
5. Check the prices again before you sign. Logfire's session-replay price starts January 1, 2027.

## Common questions

### How much does Braintrust cost?

Braintrust Starter is $0 and Pro is $249 a month. Pro includes 50,000 scores, then charges $1.50 per 1,000. Credits cover Loop, Patterns and built-in models, and you get 100 a month on Pro before paying $1 each.

### Is Logfire cheaper than Braintrust?

On this workload, yes, Logfire is cheaper: $49 against $624, assuming each check is logged in Logfire as one span. Braintrust gives you more for experiments and side-by-side comparison. If you score only a sample, the gap shrinks to $49 against $249.

### What is a "unit" in Langfuse?

A Langfuse unit is anything it stores and counts, so each trace, each observation (a step inside a trace), each score and each facet result is one unit. A trace with one step and three scores is five units.

### Is there a free LLM evaluation platform?

Yes, all five have a free plan: Braintrust Starter, Logfire Personal, Langfuse Hobby, LangSmith Developer and Arize AX Free. Logfire's has the most room, at 10 million records a month.

### Do I pay for the judge model separately?

Yes. If an LLM grades your outputs, the model vendor bills you for those calls, and none of the platform price pages includes them.

## Next move

Take one week of real traffic and count three things: traces, steps per trace and scores per trace. Multiply up to a month and run them through the [cost calculator](https://lowob.com/research/llm-observability-cost-calculator/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-llm-evaluation-platforms-pricing-compare) Starts with a free one-hour consultation.

## Sources

- [Braintrust pricing](https://www.braintrust.dev/pricing)
- [Pydantic Logfire pricing](https://pydantic.dev/pricing)
- [Langfuse pricing](https://langfuse.com/pricing)
- [LangChain (LangSmith) pricing](https://www.langchain.com/pricing)
- [Arize pricing](https://arize.com/pricing/)
- [Arize docs: pricing and usage](https://arize.com/docs/ax/get-started/pricing-and-usage)
- Related on **lowob**: [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/), [Braintrust pricing](https://lowob.com/research/braintrust-pricing/), [Logfire pricing](https://lowob.com/research/pydantic-logfire-pricing/), [LangSmith pricing](https://lowob.com/research/langsmith-pricing-2027/), [Langfuse pricing](https://lowob.com/research/langfuse-pricing/), [LLM evaluation metrics](https://lowob.com/research/llm-evaluation-metrics/), [LLM observability cost calculator](https://lowob.com/research/llm-observability-cost-calculator/), [observability and evals](https://lowob.com/synapse/stack/observability-and-evals/)

Want help choosing and wiring up an evaluation stack? [Book SYNAPSE](https://lowob.com/contact/?offer=synapse).

Checked December 19 to 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). LLM evaluation platform pricing compared (2027). **lowob**. Published December 9, 2026, updated December 23, 2026. [https://lowob.com/research/llm-evaluation-platforms-compared/](https://lowob.com/research/llm-evaluation-platforms-compared/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Rechecked the Braintrust and Logfire prices, and added Braintrust's retention fee and Logfire's extra seat price to the key facts.
- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.
- Dec 9, 2026: Published.
