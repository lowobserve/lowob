# LLM evaluation platform pricing compared (2027)

Source: https://lowob.com/research/llm-evaluation-platforms-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-09
Updated: 2026-12-20
Function: Strategy

> Summary: Braintrust, Langfuse, Logfire, LangSmith and Arize priced on one workload of 100,000 traces and 300,000 scores a month. Rates checked December 2026.

<section id="answer">

**LLM evaluation platforms bill on different units (Braintrust per score, Langfuse per unit, Logfire per record, LangSmith per trace), so the same 100,000-trace workload costs anywhere from about $49 to about $624 a month on published rates. Two of the five platforms **lowob** priced don't publish the overage rate that matters at this volume, so **lowob** can't compute them. Pick on the billable unit first, then retention, then seats.**

</section>

**IN SHORT:** The monthly fee is not the price. Each platform counts something different (scores, units, records, traces or spans), and the count decides your bill. **lowob** priced one workload on all five, said where **lowob** had to assume, and said where the number isn't published.

## Key facts

| Fact | Detail |
|---|---|
| Braintrust Starter | $0; 10 credits (+$1 per credit), 1 GB processed data (+$4 per GB), 10,000 scores (then $2.50 per 1,000), 14-day retention, unlimited users ([Braintrust](https://www.braintrust.dev/pricing)) |
| Braintrust Pro | $249 a month; 100 credits (+$1), 5 GB (+$3 per GB), 50,000 scores (+$1.50 per 1,000), 30-day retention ([Braintrust](https://www.braintrust.dev/pricing)) |
| Braintrust credit | The page doesn't explain what a credit buys. Not confirmed as of December 20, 2026 ([Braintrust](https://www.braintrust.dev/pricing)) |
| Pydantic Logfire Team | $49 a month; 10 million records included, then $2 per million up to a spending cap; 5 seats; 30-day retention ([Pydantic](https://pydantic.dev/pricing)) |
| Logfire Personal and Growth | Personal: free, 10 million records, hard-capped, 30-day retention. Growth: $249 a month, unlimited seats, up to 90-day retention ([Pydantic](https://pydantic.dev/pricing)) |
| Langfuse | Hobby free (50,000 units, 30-day access); Core $29 a month (100,000 units, $8 per 100,000 extra, 90 days); Pro $199 a month; Enterprise $2,499 a month; Teams add-on $300 a month ([Langfuse](https://langfuse.com/pricing)) |
| Langfuse "unit" | The definition wasn't on the part of the pricing page **lowob** read: not confirmed ([Langfuse](https://langfuse.com/pricing)) |
| LangSmith | Developer $0 per seat, 5,000 base traces; Plus $39 per seat a month, 10,000 base traces; base traces kept 14 days, extended 180 days; overage rate not stated ([LangChain](https://www.langchain.com/pricing)) |
| Arize AX | Free $0: 25,000 spans, 1 GB, 15-day retention; AX Pro $50 a month: 50,000 spans, 10 GB, 30-day retention; overage not stated ([Arize](https://arize.com/pricing/)) |
| Logfire session replay | Early access; $4 per 1,000 units from January 1, 2027 ([Pydantic](https://pydantic.dev/pricing)) |

## What are you actually paying for in an LLM evaluation platform?

You pay for storing traces and running scorers over them, and each vendor meters a different piece. A trace is one recorded run of your app. A score is one automated check on that run, such as "did the answer cite a source?". Braintrust bills scores. LangSmith bills traces. Logfire bills records, which are the spans it logs. Langfuse bills units, and Arize bills spans.

That's why a headline like "Pro is $249" tells you little. The base fee buys an allowance, and your workload either fits it or doesn't.

## What does each platform's free plan include?

Every platform here has a free way in, and they differ in what stops you.

| Platform | Free plan | What happens at the limit |
|---|---|---|
| Braintrust Starter | 10,000 scores, 1 GB, 14-day retention | Overage rates apply ($2.50 per 1,000 scores) |
| Logfire Personal | 10 million records a month, 3 projects, 30-day retention | Hard cap: ingestion pauses, no overage |
| Langfuse Hobby | 50,000 units, 30-day access | Paid plan needed; unit definition not confirmed |
| LangSmith Developer | 5,000 base traces, 1 seat | Pay-as-you-go thereafter; rate not stated |
| Arize AX Free | 25,000 spans, 1 GB, 15-day retention | Upgrade to Pro; overage not stated |

If you need to stay at $0 without surprises, Logfire's hard cap is the one design here that can't bill you by accident. That's a design fact from its pricing page, not a quality ranking.

## What does each paid plan cost?

Prices read December 19 and 20, 2026.

| Platform | Paid plan | Price | Included | Overage |
|---|---|---|---|---|
| Braintrust Pro | Pro | $249 a month | 50,000 scores, 5 GB, 100 credits | $1.50 per 1,000 scores; $3 per GB; $1 per credit |
| Langfuse Core | Core | $29 a month | 100,000 units, 90 days | $8 per 100,000 units |
| Logfire Team | Team | $49 a month | 10 million records, 5 seats | $2 per million, up to a spending cap |
| LangSmith Plus | Plus | $39 per seat a month | 10,000 base traces | Not stated |
| Arize AX Pro | AX Pro | $50 a month | 50,000 spans, 10 GB | Not stated |

## What does 100,000 traces and 300,000 scores cost on each?

The same monthly workload runs from about $49 to about $624 on the platforms where **lowob** can compute it. The assumption: 100,000 traces a month, 3 automated scorers per trace (300,000 scores), no judge-model cost, no retention upgrade. This is **lowob**'s arithmetic from the published rates, not a quote from any vendor.

| Platform | Calculation | Monthly cost |
|---|---|---|
| Braintrust Pro | $249 + (300,000 - 50,000) x $1.50 per 1,000 = $249 + $375 | $624, before data and credit overage (data volume unknown) |
| Langfuse Core | If each trace and each score is one unit: 400,000 units; 300,000 over the 100,000 included = 3 x $8 = $24; plus $29 | $53, a lower bound, and only if that unit definition is right |
| Logfire Team | About 4 records per trace (1 app span + 3 scorer spans) = 400,000 records, under the 10 million included | $49, if evals are logged as spans (not confirmed) |
| LangSmith Plus | 100,000 traces exceeds the 10,000 base; overage not published | Cannot compute |
| Arize AX Pro | 100,000 traces exceeds the 50,000 spans; overage not published | Cannot compute |


Read the spread, not the winner. Roughly an order of magnitude separates $49 and $624, and the gap comes from the billable unit, not from quality. **lowob**'s Langfuse and Logfire figures rest on assumptions **lowob** couldn't confirm, so treat them as floors.

## Which vendors do not publish overage rates?

LangSmith and Arize AX. LangSmith's page says "pay-as-you-go thereafter" without a rate, and Arize's page gives allowances for Free and Pro with no overage price. If your volume is above the base allowance, you can't price either from the public page. Ask for the rate in writing before you commit.

Braintrust and Langfuse print overage rates. Logfire prints one too ($2 per million records), with a spending cap. Braintrust also doesn't explain what a "credit" buys, so even its printed $1 per credit is hard to model.

## What costs are missing from every price page?

Four things sit outside the numbers above.

- **The judge model.** If an LLM grades your outputs, you pay the model vendor for those calls. None of these pages includes that cost, and **lowob** hasn't priced it here because that needs a dated price list from the model vendor.
- **Retention.** Braintrust charges $0.50 per GB a month for extra retention on Pro. LangSmith's extended traces are kept 180 days against 14 for base traces, with the upgrade fee not stated.
- **Seats.** LangSmith charges per seat. Logfire Team includes 5 seats, then $25 per extra seat up to 12.
- **Data volume.** Braintrust bills processed data per GB, and **lowob** had no volume to model.

## How does retention change the bill?

Retention is where the cheap plan stops being cheap. Braintrust Starter keeps data 14 days and Pro 30. Logfire Team keeps 30 days, Growth up to 90. Langfuse Core keeps 90 days and Pro keeps 3 years. If you must show an auditor last quarter's evals, the retention column picks your plan before the price does.

## Which should you pick by team size?

**lowob** hasn't tested these platforms against each other, so this is a decision rule, not a ranking.

- **Solo or tiny team, light volume:** start on a free plan and watch the limit. Logfire Personal won't bill you past its cap.
- **A small team scoring heavily:** compare Braintrust (scores) with Langfuse (units) on your own score count first, because they meter the same work very differently.
- **A larger team:** ask LangSmith and Arize for overage rates in writing. The public pages can't answer the question.

## What we'd do

1. Count your own monthly traces, scorers per trace and retention need.
2. Convert that to each vendor's unit using the table above.
3. Email LangSmith and Arize for overage rates, and Langfuse for its unit definition.
4. Add the judge-model bill from your model vendor's current price page.
5. Re-check on the first of each month. Logfire's session-replay price starts January 1, 2027.

## Common questions

### How much does Braintrust cost?

Starter is $0 and Pro is $249 a month. Pro includes 50,000 scores, then charges $1.50 per 1,000. What a credit buys isn't explained on the page.

### Is Logfire cheaper than Braintrust?

On **lowob**'s 100,000-trace example, $49 against $624. That assumes evals are logged as spans, which hasn't been confirmed, and the two platforms measure different things.

### What is a "unit" in Langfuse?

Langfuse's pricing page **lowob** read doesn't define it, so that can't be said. The $53 figure assumes one unit per trace and per score and is a lower bound.

### Is there a free LLM evaluation platform?

Yes, all five have a free plan, from Braintrust Starter to Logfire Personal. Their limits differ, so read the table above.

### Do I pay for the judge model separately?

Yes. If an LLM grades your outputs, the model vendor bills those calls and none of the platform price pages includes them.

## Sources

- [Braintrust pricing](https://www.braintrust.dev/pricing)
- [Pydantic Logfire pricing](https://pydantic.dev/pricing)
- [Langfuse pricing](https://langfuse.com/pricing)
- [LangChain (LangSmith) pricing](https://www.langchain.com/pricing)
- [Arize pricing](https://arize.com/pricing/)
- Related on **lowob**: [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/), [Braintrust pricing](https://lowob.com/research/braintrust-pricing/), [Logfire pricing](https://lowob.com/research/pydantic-logfire-pricing/), [LangSmith pricing](https://lowob.com/research/langsmith-pricing-2027/), [Langfuse pricing](https://lowob.com/research/langfuse-pricing/), [LLM evaluation metrics](https://lowob.com/research/llm-evaluation-metrics/), [LLM observability cost calculator](https://lowob.com/research/llm-observability-cost-calculator/), [observability and evals](https://lowob.com/synapse/stack/observability-and-evals/)

Want help choosing and wiring up an evaluation stack? [Book SYNAPSE](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.

## Related research

- [LLM Observability Pricing Compared for 2027: LangSmith, Langfuse, Datadog, Arize and Braintrust](https://lowob.com/research/llm-observability-pricing-compared/)
- [Braintrust Pricing: GB Processed, Scores, Retention, the Startup Offer and Worked Monthly Costs](https://lowob.com/research/braintrust-pricing/)
- [Pydantic Logfire Pricing for 2027: What a Record Costs and Why It Wins at Volume](https://lowob.com/research/pydantic-logfire-pricing/)
- [LangSmith pricing 2027: seats, traces and the rate that isn't published](https://lowob.com/research/langsmith-pricing-2027/)
- [Langfuse pricing explained: units and the four volume tiers](https://lowob.com/research/langfuse-pricing/)
- [LLM Evaluation Metrics: Which Predict Production Quality](https://lowob.com/research/llm-evaluation-metrics/)
- [LLM Observability Cost Calculator](https://lowob.com/research/llm-observability-cost-calculator/)
- [The Best LLM Observability and Eval Tools for 2027](https://lowob.com/synapse/stack/observability-and-evals/)
