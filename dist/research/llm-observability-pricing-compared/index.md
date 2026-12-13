# LLM Observability Pricing Compared for 2027 (Checked November 2026): Langfuse, LangSmith, Arize, Braintrust, Datadog

Source: https://lowob.com/research/llm-observability-pricing-compared/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-16
Function: Revenue
Research checked: 2026-11-28

> Summary: Dated LLM observability price table for Langfuse, LangSmith, Arize AX, Braintrust and Datadog, with billing units, overage rates, retention and two worked bills.

<section id="answer">

**LLM observability pricing depends mostly on the billing unit, not the plan fee.** As of November 28, 2026, entry paid plans run from $29 a month (Langfuse Core) to $249 (Braintrust Pro). Each vendor counts something different: units, seats and traces, spans and gigabytes, scores, or model calls only. At production volume, that can swing the bill several times over.

</section>

**IN SHORT:** At small volume, almost everyone is free or under $120 a month, and the real difference is how long your data is kept. At production volume, convert every vendor to your own run shape before comparing. Then add judge-model costs, add-ons and retention, which aren't in the headline price.

## Key facts

| | |
| --- | --- |
| Prices checked | November 28, 2026, from each vendor's own pricing page or docs |
| Lowest paid plan | Langfuse Core, $29 a month |
| Billing units in use | Units, seats plus traces, spans plus GB, GB plus scores, LLM spans |
| Free-tier retention | 14 to 30 days |
| Longest list-price retention | Langfuse Pro and Enterprise, 3 years |
| Overage not stated on the page | LangSmith (page says pay as you go; reported $5.00 per 1,000 traces) |
| Production example (600,000 runs a month) | About $705 (Langfuse Pro) to about $4,816 (Arize AX Pro) |
| Hidden cost to budget | Judge-model calls, about $0.01 to $0.10 per assessment (Langfuse estimate) |

## How is LLM observability priced?

Every vendor bills a different thing, and that's the whole story. LLM observability means recording what your AI app or agent did on each request (the prompt, the model call, the tools it used, the answer and any score) so you can debug and improve it. Vendors charge for storing and processing those records, but they slice them differently.

| Vendor | What you pay for | What counts |
| --- | --- | --- |
| Langfuse | Units | Any tracing data point: a trace, an observation (span, event or generation) or a score |
| LangSmith | Seats plus traces | Each user is a seat; each top-level run is a trace |
| Arize AX | Spans plus gigabytes | Each step recorded as a span, plus data ingested |
| Braintrust | Gigabytes processed plus scores | Data volume, plus each evaluation score |
| Datadog | LLM spans | Only calls to a model provider such as OpenAI or Anthropic; tool and retrieval spans aren't billed |

**If you already know this:** the same agent run can be 1 billable item at LangSmith, 3 at Datadog, 10 at Arize and 12 at Langfuse. Comparing plan fees without converting your run shape is meaningless.

## LLM observability price table (dated November 28, 2026)

This is the dataset behind this page. Every figure is from the vendor's own pricing page or docs on the date shown, except where marked.

| Vendor | Plan | Price (USD/month) | Included | Overage | Retention | Users | Checked |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Langfuse | Hobby | $0 | 50,000 units | Not available | 30 days | 2 | 2026-11-28 |
| Langfuse | Core | $29 | 100,000 units | $8 per 100,000 units (falls to $7, $6.50, $6 at volume) | 90 days | Unlimited | 2026-11-28 |
| Langfuse | Pro | $199 | 100,000 units | Same graduated rates | 3 years | Unlimited | 2026-11-28 |
| Langfuse | Teams add-on | +$300 on Pro | SSO enforcement, project-level access control | n/a | n/a | n/a | 2026-11-28 |
| Langfuse | Enterprise | $2,499 | 100,000 units | Same graduated rates | 3 years | Unlimited | 2026-11-28 |
| LangSmith | Developer | $0 | 5,000 base traces, 1 seat | Pay as you go | 14 days base | 1 | 2026-11-28 |
| LangSmith | Plus | $39 per seat | 10,000 base traces | Pay as you go; reported $5.00 per 1,000 traces (third party) | 14 days base; 180 days extended (extra fee, not stated) | Unlimited seats, each billed | 2026-11-28 |
| LangSmith | Enterprise | Custom | Custom | Custom | Custom | Custom | 2026-11-28 |
| Arize AX | Free | $0 | 25,000 spans, 1 GB | Not listed | 15 days | Unlimited | 2026-11-28 |
| Arize AX | Pro | $50 | 50,000 spans, 10 GB | $0.0008 per span; $3 per GB (from Arize's docs; not on the pricing page) | 30 days | Unlimited | 2026-11-28 |
| Arize AX | Enterprise | Custom | Custom | Custom | Configurable | Unlimited | 2026-11-28 |
| Braintrust | Starter | $0 | 1 GB, 10,000 scores | $4 per GB; $2.50 per 1,000 scores | 14 days | Unlimited | 2026-11-28 |
| Braintrust | Pro | $249 | 5 GB, 50,000 scores | $3 per GB; $1.50 per 1,000 scores | 30 days (extra $0.50 per GB per month, up to 180 days) | Unlimited | 2026-11-28 |
| Braintrust | Enterprise | Custom | Custom | Custom | Custom | Unlimited | 2026-11-28 |
| Datadog | Free | $0 | Up to 40,000 LLM spans | n/a | 15 days | Not stated | 2026-11-28 |
| Datadog | Pro | $160 annual ($200 month to month, $240 on demand) | 100,000 LLM spans | Per 10,000 LLM spans: $3.50 annual, $4.20 monthly, $5 on demand | 15 days; 30, 60 or 90 days for $6.50, $8 or $9 per 10,000 spans | Not stated | 2026-11-28 |

Langfuse's graduated overage: $8 per 100,000 units from 100,000 to 1 million, $7 from 1 to 10 million, $6.50 from 10 to 50 million, and $6 above 50 million. Arize and Braintrust also offer startup discounts; Braintrust says Pro can be free for 6 to 12 months for qualifying startups.

## What changed since our November 16 check

Two things moved. Datadog's pricing page now publishes its overage and retention add-on rates, so a Datadog production bill can be estimated from list prices. And on LangSmith, a third-party pricing tracker reports that since July 21, 2026, traces beyond the plan allowance are billed at 0.005 LangChain Standard Units each, with one unit at $1.00, which is $5.00 per 1,000 traces, up from $2.50. LangSmith's own pricing page now says usage is measured in LangChain Standard Units at $1.00 each, but it still doesn't state how many units a trace costs. So treat the $5.00 rate as reported, not published.

## Worked example 1: a small team

**Assumptions (illustrative):** 8,000 agent runs a month, 3 users. Each run is 1 trace, 10 spans (3 of them model calls, 7 tool or retrieval steps), 1 automated score and about 20 KB of data. That's 96,000 Langfuse units, 8,000 LangSmith traces, 80,000 Arize spans, 0.16 GB and 8,000 scores at Braintrust, and 24,000 Datadog LLM spans.

| Vendor and plan | How we counted it | Monthly list price | Retention |
| --- | --- | --- | --- |
| Langfuse Core | 96,000 units, inside 100,000 (Hobby is too small and allows 2 users) | $29 | 90 days |
| LangSmith Plus | 3 seats × $39; 8,000 traces inside 10,000 | $117 | 14 days |
| Arize AX Pro | $50 + 30,000 extra spans × $0.0008 (Free allows 25,000) | About $74 | 30 days |
| Braintrust Starter | 0.16 GB and 8,000 scores, inside free limits | $0 | 14 days |
| Datadog Free | 24,000 LLM spans, inside 40,000 | $0 | 15 days |

At this size, the price gap is small. The retention gap isn't. Two weeks of history is enough to debug yesterday's bug, but not to compare this month's agent against last quarter's.

## Worked example 2: a production agent

**Assumptions (illustrative):** 600,000 runs a month, same run shape, 10 users. That's 7.2 million Langfuse units, 600,000 traces, 6 million Arize spans, 12 GB and 600,000 scores, and 1.8 million LLM spans.

| Vendor and plan | How we counted it | Monthly list price | Retention |
| --- | --- | --- | --- |
| Langfuse Pro | $199 + 900,000 units at $8 per 100,000 ($72) + 6.2 million at $7 ($434) | About $705 | 3 years |
| Datadog Pro (annual) | $160 + 1.7 million extra LLM spans at $3.50 per 10,000 ($595) | About $755 | 15 days |
| Braintrust Pro | $249 + 7 GB at $3 ($21) + 550,000 scores at $1.50 per 1,000 ($825) | About $1,095 | 30 days |
| LangSmith Plus | 10 seats ($390) + 590,000 traces at the reported $5.00 per 1,000 ($2,950) | About $3,340 (reported rate) | 14 days |
| Arize AX Pro | $50 + 5.95 million spans at $0.0008 ($4,760) + 2 GB at $3 ($6) | About $4,816 | 30 days |

Three lessons:

1. **The unit decides the bill.** Arize and Langfuse both count steps, but Arize's per-span rate works out to $80 per 100,000 against Langfuse's $7 to $8. Datadog counts only model calls, so tool-heavy agents are cheap there.
2. **Retention changes the ranking.** Datadog is close to Langfuse on price, but buying 90-day retention on 1.8 million spans adds 180 × $9, about $1,620 a month. That's the cost of matching what Langfuse Core includes, and still far short of Langfuse Pro's 3 years.
3. **At this volume, ask for a quote.** Every vendor here sells annual or enterprise deals. List price is your ceiling and your negotiating anchor, not what you'd pay.

## What costs aren't on the pricing page?

- **Judge-model calls.** Automated scoring with an LLM as the judge means paying for another model call per score. Langfuse's docs estimate $0.01 to $0.10 per assessment. At 600,000 scores, that's $6,000 to $60,000 a month, which can dwarf the platform fee. Sample, don't score everything.
- **Add-ons.** Langfuse's SSO enforcement and project-level access control sit in a $300 a month Teams add-on on Pro.
- **Longer retention.** Braintrust charges $0.50 per GB per month for extra retention on Pro; Datadog sells 30, 60 and 90-day add-ons; LangSmith's extended traces carry an extra fee the page doesn't state.
- **Self-hosting.** Langfuse's open-source edition is free under MIT with no usage limits, but you run the database, storage and upgrades. LangSmith self-hosting is Enterprise only.
- **Exit.** Moving vendors means moving history. Check whether you can export traces in an open format before you commit.

## Which should you pick on price?

| If you need | Our pick on price | Why |
| --- | --- | --- |
| Free, small team, short history is fine | Braintrust Starter or Datadog Free | $0 with unlimited users at Braintrust; Datadog if you already use it |
| Long history at low cost | Langfuse Pro | 3 years of retention included at $199 plus low graduated overage |
| You already run Datadog | Datadog Pro | Bills only model calls, so tool-heavy agents stay cheap; budget for retention add-ons |
| Heavy evaluation workflow | Braintrust Pro | Scores are a priced unit, so cost tracks how much you evaluate |
| Deep LangChain or LangGraph use | LangSmith Plus | Price is per seat plus traces; get the trace rate in writing |

Price is one input. For features, see our [top 5 LLM observability and evaluation platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) and the head-to-head [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/).

## What we'd do

1. Write down your run shape: traces, spans, model calls, scores and KB per run.
2. Price it at each vendor using the table above, at today's volume and at 10 times today's.
3. Decide the retention you actually need (we'd want at least 90 days for any agent in production) and add its cost.
4. Estimate judge-model spend separately, and plan to score a sample.
5. Ask the two cheapest vendors for an annual quote, and get any unpublished overage rate in writing.

## Common questions

**How much does LLM observability cost?**
For a small team, often $0 to about $120 a month at list price. For a production agent doing 600,000 runs a month, our worked example ranges from about $705 (Langfuse Pro) to about $4,800 (Arize AX Pro), depending mostly on the billing unit.

**What is the cheapest LLM observability tool?**
At small volume, the free tiers of Braintrust, Datadog and Arize, and Langfuse Hobby, cost nothing but keep data for only 14 to 30 days. At production volume in our example, Langfuse Pro and Datadog Pro were the lowest list-price bills, with very different retention.

**How is LLM observability priced?**
Each vendor picks a different unit. Langfuse bills units (traces, observations and scores), LangSmith bills seats plus traces, Arize bills spans plus gigabytes, Braintrust bills gigabytes plus scores, and Datadog bills only LLM spans, meaning calls to a model provider.

**Does LangSmith publish its overage rate?**
Its pricing page says pay as you go beyond included traces without stating a per-trace rate in the page text. A third-party tracker reports $5.00 per 1,000 traces since July 21, 2026. Get the rate in writing before you commit.

**How long do LLM observability tools keep data?**
At list price: Langfuse 30 days (Hobby), 90 days (Core) or 3 years (Pro and Enterprise); LangSmith 14 days for base traces and 180 for extended; Arize AX 15 or 30 days; Braintrust 14 or 30 days; Datadog 15 days, with paid add-ons up to 90.

**Is self-hosting LLM observability cheaper?**
The license can be. Langfuse's open-source edition is free under MIT with no usage limits. LangSmith self-hosting is Enterprise only. You still pay for the database, storage and staff time to run it.

**What costs aren't on the pricing page?**
Judge-model calls for automated scoring (Langfuse estimates $0.01 to $0.10 per assessment), add-ons such as Langfuse's $300 Teams add-on for SSO, longer retention, and the infrastructure to self-host.

**How do I estimate my own LLM observability bill?**
Write down your run shape: traces, spans, model calls, scores and kilobytes per run. Multiply by monthly runs, convert to each vendor's unit, and price it at today's volume and at 10 times it. Then add retention and judge-model costs.

## Next move

Fill in your run shape this week and price it at two vendors, at today's volume and at 10 times it. Then use our [top 5 LLM observability and evaluation platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) to check the cheapest one does what you need.

## Changelog

- 2026-11-28: Edited and fact-checked before launch: rechecked every plan price, allowance, overage rate and retention period against Langfuse, LangChain, Arize, Braintrust and Datadog pages and the UsagePricing tracker; reran both worked examples (no changes needed); noted that Arize's overage rates come from its docs and that LangSmith now names its $1.00 unit but not the per-trace rate; added Braintrust's 180-day retention cap; added an eighth common question and a bill comparison chart.
- 2026-11-28: Rebuilt as a dated price table (one row per plan, with a checked date) for the tools dataset; added Datadog's newly listed overage and retention add-on rates; added the reported LangSmith trace rate; repriced both worked examples; added a pick-by-need table and FAQ.
- 2026-11-16: Prices checked.

## Sources

- [Langfuse: Pricing](https://langfuse.com/pricing)
- [Langfuse: Self-hosted pricing](https://langfuse.com/pricing-self-host)
- [Langfuse docs: LLM-as-a-Judge](https://langfuse.com/docs/evaluation/evaluation-methods/llm-as-a-judge)
- [LangChain: LangSmith pricing](https://www.langchain.com/pricing)
- [LangChain docs: LangSmith billing](https://docs.langchain.com/langsmith/billing)
- [UsagePricing: LangSmith LCU and LSU reprice, Jul 21, 2026 (third-party tracker)](https://www.usagepricing.com/blueprint/activity/langsmith-2026-07-21-lcu-lsu-reprice)
- [Arize: Pricing](https://arize.com/pricing/)
- [Arize AX docs: Pricing and usage](https://arize.com/docs/ax/get-started/pricing-and-usage)
- [Braintrust: Pricing](https://www.braintrust.dev/pricing)
- [Datadog: Pricing, Agent (LLM) Observability](https://www.datadoghq.com/pricing/?product=llm-observability)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
