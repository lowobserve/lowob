# Arize AX Review (2027)

Source: https://lowob.com/synapse/tools/arize-ax/
Publisher: lowob (https://lowob.com)
Published: 2026-12-13 · Updated: 2026-12-14

> Summary: Arize AX is an agent and LLM observability platform, part of Dynatrace since October 1, 2026, that costs $0 for 25,000 spans a month and $50 a month for 50,000 spans, checked December 14, 2026.

**Verdict:** Buy Arize AX if you want hosted tracing with unlimited users for $50 a month or already run Dynatrace; skip it if you trace millions of spans or need to self-host under an open-source license.

**lowob take:** AX Pro is the cheapest paid door into hosted observability, and unlimited users on every plan is rare. Two things keep it off the **lowob** picks: overage runs $0.0008 a span, so 1 million spans costs about $810 a month, and Arize now belongs to Dynatrace, which plans to fold it into its own platform. Phoenix, the self-host option, is under Elastic License 2.0, which is not an open-source license.

## Key facts

|  |  |
| --- | --- |
| Category | Observability and evals |
| **lowob** verdict | Reviewed; not a 2027 pick, because span overage and the Dynatrace takeover make it a weaker default than Langfuse or Braintrust |
| Best for | Teams that want agent and LLM observability with unlimited users and a cheap paid tier. |
| Not for | Teams tracing millions of spans a month, or that need an open-source self-hosted tool. |
| Pricing | AX Free $0 (25,000 spans a month, 1 GB, 15-day retention); AX Pro $50 a month (50,000 spans, 10 GB, 30-day retention); Enterprise on quote; unlimited users on all three. Checked Dec 14, 2026. |
| What sets the bill | Spans a month, then GB ingested. Users are unlimited. |
| Ownership | Dynatrace completed its acquisition of Arize on October 1, 2026. |
| Watch out for | Overage is in Arize's docs but not on its pricing page: $0.0008 per span and $3 per GB on Pro. Confirm the rate in the account before a launch. |
| Website | [arize.com](https://arize.com) |
| Last reviewed | Dec 14, 2026 |

## Arize AX pricing in 2027

Prices below come from [Arize AX's pricing page](https://arize.com/pricing/), checked December 14, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| AX Free | $0 per month | Monthly | 25,000 spans, 1 GB ingestion, 15-day retention, unlimited users |
| AX Pro | $50 per month | Monthly | 50,000 spans, 10 GB ingestion, 30-day retention, unlimited users, SaaS only |
| AX Enterprise | Custom | Annual | Custom spans, ingestion and retention; SaaS or self-hosted |

**Worked cost:** 500,000 spans a month on AX Pro: $50 for the first 50,000 plus 450,000 x $0.0008 = $360, so about $410 a month before any GB overage at $3 per GB. At 1 million spans it is about $810.

**Free option:** AX Free: $0, no card, 25,000 spans a month, 1 GB of ingestion, 15-day retention and unlimited users.

**Costs to watch:** Pro overage is $0.0008 per span and $3 per GB (Arize's docs). Longer retention and self-hosting need Enterprise.

**From the vendor's terms:** AX Pro is SaaS only. Retention is 15 days on Free and 30 days on Pro. The pricing page does not mention annual billing or an overage cap, so set a usage alert.

**Ownership:** Dynatrace completed its acquisition of Arize on October 1, 2026 and says Arize will keep supporting Phoenix and AX, with its capabilities folded into Dynatrace later. Ask for plan pricing to be held through your term.

## What Arize AX is

Arize AX traces and evaluates LLM applications and agents. Plans are sized by spans (the individual steps inside a trace), data ingestion and retention, and both Free and Pro include unlimited users.

Arize also makes Phoenix, a source-available tool under Elastic License 2.0 that you run yourself; the pricing page lists no price or limits for it. AX Pro is SaaS only, while AX Enterprise can run as SaaS or self-hosted. The pricing page does not mention annual billing. Dynatrace completed its acquisition of Arize on October 1, 2026.

In **lowob**'s stack map it sits under [observability and evals](https://lowob.com/synapse/stack/observability-and-evals/), part of the governance layer. Traces and scored tasks. Buy the tool, build the task set: that's the part that travels with you.

## Where it sits in **lowob**'s picks

Arize AX is not one of **lowob**'s 2027 picks for observability and evals, because span overage and the Dynatrace takeover make it a weaker default than the two picks. The picks there are [Langfuse](https://lowob.com/synapse/tools/langfuse/) (top pick and best value) and [Braintrust](https://lowob.com/synapse/tools/braintrust/) (pick for eval-heavy teams). The full list is in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/).

## Alternatives to Arize AX

* [**Langfuse**](https://lowob.com/synapse/tools/langfuse/): top pick and best value for observability and evals. Teams that want tracing and evals they can self-host.
* [**Braintrust**](https://lowob.com/synapse/tools/braintrust/): pick for eval-heavy teams. Teams that judge model and prompt changes against scored test sets.
* [**LangSmith**](https://lowob.com/synapse/tools/langsmith/): Best for tracing and evaluating LangChain and LangGraph apps. Reviewed; not a **lowob** pick.
* [**Helicone**](https://lowob.com/synapse/tools/helicone/): Simple request logging. In maintenance mode since Mintlify bought it on March 3, 2026, so avoid it for new builds.

Side by side: [Langfuse vs Braintrust vs Arize AX](https://lowob.com/synapse/compare/langfuse-vs-braintrust-vs-arize-ax/).

See every option in [observability and evals](https://lowob.com/synapse/stack/observability-and-evals/).

## Where **lowob** RESEARCH covers Arize AX

* [Arize AX Pricing: How Spans and GB Add Up, Phoenix vs AX, and Worked Monthly Costs](https://lowob.com/research/arize-ax-pricing/)
* [LLM Observability Pricing Compared for 2027: LangSmith, Langfuse, Datadog, Arize and Braintrust](https://lowob.com/research/llm-observability-pricing-compared/)
* [LLM Evaluation Platforms Compared for 2027: Braintrust, LangSmith, Langfuse, Arize and Opik](https://lowob.com/research/llm-evaluation-platforms-compared/)
* [Open-Source LLM Observability Tools Going Into 2027: Who Got Acquired, What's Still Independent, and How to Stay Portable](https://lowob.com/research/open-source-llm-observability-tools/)

## Common questions

**How much does Arize AX cost?** AX Free is $0 a month for 25,000 spans and AX Pro is $50 a month for 50,000 spans and 10 GB, both with unlimited users. AX Enterprise is quoted.

**What happens if you go over the Arize AX Pro limits?** Arize's docs list Pro overage at $0.0008 per span and $3 per GB. At 500,000 spans a month that is about $410 in total, and at 1 million spans about $810.

**Who owns Arize?** Dynatrace. It completed the acquisition on October 1, 2026 and says Arize will keep supporting Phoenix and AX while its capabilities are folded into Dynatrace.

**What is the difference between Arize AX and Phoenix?** Phoenix is the tool you run yourself, licensed under Elastic License 2.0. AX is the hosted product with Free, Pro and Enterprise plans, and only Enterprise can be self-hosted.

Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=Arize%20AX&source=synapse-review). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this tool connected to the rest of your stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-arize-ax) It starts with a free one-hour consultation.

## Sources

* [Arize AX's pricing page](https://arize.com/pricing/), checked December 14, 2026
* [Arize AX docs: pricing and usage](https://arize.com/docs/ax/get-started/pricing-and-usage), overage rates, checked December 14, 2026
* [Dynatrace: acquisition of Arize completed](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize), October 1, 2026
* [Phoenix license](https://arize.com/docs/phoenix/self-hosting/license), Elastic License 2.0
* [Arize AX official site](https://arize.com)
* [**lowob** SYNAPSE: observability and evals](https://lowob.com/synapse/stack/observability-and-evals/)
