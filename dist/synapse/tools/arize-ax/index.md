# Arize AX Review (2027)

Source: https://lowob.com/synapse/tools/arize-ax/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-13
Updated: 2026-12-24

> Summary: Arize AX is free for 25,000 spans a month and $50 a month for 50,000 spans and 10 GB in 2027. Overage is $0.0008 per span and $3 per GB in Arize's docs.

Arize AX is an agent and LLM observability platform that's been part of Dynatrace since October 1, 2026. It costs $0 for 25,000 spans a month and $50 a month for 50,000 spans, checked December 14, 2026.

**Verdict:** Buy Arize AX if you want hosted tracing with unlimited users for $50 a month, or you already run Dynatrace. Skip it if you're tracing millions of spans or need to self-host under an open-source license.

**lowob take:** At $50 a month, AX Pro is a cheap paid way into hosted observability, though Langfuse Core starts lower at $29, and you get unlimited users on every AX plan. Two things keep it off the **lowob** picks. Overage runs $0.0008 a span, so 1 million spans costs about $810 a month before any GB overage, and Arize now belongs to Dynatrace, which plans to fold it into its own platform. Also, the self-host option, Phoenix, is under Elastic License 2.0, which isn't an open-source license.

## Key facts

| Category | Observability and evals |
| --- | --- |
| **lowob** verdict | Reviewed; not a 2027 pick, because span overage and the Dynatrace takeover make it a weaker default than Langfuse or Braintrust |
| Best for | Teams that want agent and LLM observability with unlimited users and a cheap paid tier. |
| Not for | Teams tracing millions of spans a month, or that need an open-source self-hosted tool. |
| Pricing | AX Free $0 (25,000 spans a month, 1 GB, 15-day retention); AX Pro $50 a month (50,000 spans, 10 GB, 30-day retention); Enterprise on quote; unlimited users on all three. Checked Dec 14, 2026. |
| What sets the bill | Spans a month, then GB ingested. Users are unlimited. |
| Ownership | Dynatrace completed its acquisition of Arize on October 1, 2026. |
| Watch out for | Overage on Pro is $0.0008 per span and $3 per GB. Confirm the rate in the account before a launch. |
| Website | [arize.com](https://arize.com) |
| Last reviewed | Dec 14, 2026 |

## Arize AX pricing in 2027

Prices below come from [Arize AX's pricing page](https://arize.com/pricing/), checked December 14, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| AX Free | $0 per month | Monthly | 25,000 spans, 1 GB ingestion, 15-day retention, unlimited users |
| AX Pro | $50 per month | Monthly | 50,000 spans, 10 GB ingestion, 30-day retention, unlimited users, SaaS only |
| AX Enterprise | Custom | Annual | Custom spans, ingestion and retention; SaaS or self-hosted |

**Worked cost:** Say you send 500,000 spans a month on AX Pro. You pay $50 for the first 50,000, plus 450,000 x $0.0008 = $360, so it's about $410 a month before any GB overage at $3 per GB. At 1 million spans it's about $810. At the small end, 100,000 spans is $50 + 50,000 x $0.0008 = $90, and Langfuse Core includes 100,000 units for $29. It isn't a one for one match, because Langfuse also counts traces and scores as units, but it's a good number to have before you pick AX on price.

**Free option:** AX Free costs $0 with no card, and you get 25,000 spans a month, 1 GB of ingestion, 15-day retention and unlimited users.

**Costs to watch:** Going over on Pro costs $0.0008 per span and $3 per GB (Arize's docs), and you need Enterprise for longer retention or self-hosting.

**From the vendor's terms:** AX Pro is SaaS only, and retention is 15 days on Free and 30 days on Pro. The pricing page doesn't mention annual billing for Pro or an overage cap, so set a usage alert.

**Ownership:** Dynatrace completed its acquisition of Arize on October 1, 2026 and says Arize will keep supporting Phoenix and AX, with its capabilities folded into Dynatrace later. Ask them to hold your plan's pricing through your term.

## What Arize AX is

Arize AX traces and evaluates LLM applications and agents. Plans are sized by spans (the individual steps inside a trace), data ingestion and retention, and you get unlimited users on both Free and Pro.

Arize also makes Phoenix, a source-available tool under Elastic License 2.0 that you run yourself, and the pricing page doesn't list a price or limits for it. If you want to self-host AX itself, that's only on Enterprise.

In **lowob**'s stack map it sits under [observability and evals](https://lowob.com/synapse/stack/observability-and-evals/), part of the governance layer, which comes down to traces and scored tasks. You can buy a tool like AX for the tracing, but build your own task set, since that's the part you take with you if you switch.

## Where it sits in lowob's picks

Arize AX isn't one of **lowob**'s 2027 picks for observability and evals, because span overage and the Dynatrace takeover make it a weaker default than the two picks. Those are [Langfuse](https://lowob.com/synapse/tools/langfuse/) (top pick and best value) and [Braintrust](https://lowob.com/synapse/tools/braintrust/) (pick for eval-heavy teams). You can see the full list in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/).

## Alternatives to Arize AX

- [**Langfuse**](https://lowob.com/synapse/tools/langfuse/): top pick and best value for observability and evals. It's for teams that want tracing and evals they can self-host.
- [**Braintrust**](https://lowob.com/synapse/tools/braintrust/): pick for eval-heavy teams that judge model and prompt changes against scored test sets.
- [**LangSmith**](https://lowob.com/synapse/tools/langsmith/): Best for tracing and evaluating LangChain and LangGraph apps. Reviewed; not a **lowob** pick.
- [**Helicone**](https://lowob.com/synapse/tools/helicone/): Simple request logging. Mintlify bought it on March 3, 2026 and put it in maintenance mode, and it was then sold on to Experiential Labs in December (reported), so don't start new builds on it.

Side by side: [Langfuse vs Braintrust vs Arize AX](https://lowob.com/synapse/compare/langfuse-vs-braintrust-vs-arize-ax/).

See every option in [observability and evals](https://lowob.com/synapse/stack/observability-and-evals/).

## Where lowob RESEARCH covers Arize AX

- [Arize AX Pricing: How Spans and GB Add Up, Phoenix vs AX, and Worked Monthly Costs](https://lowob.com/research/arize-ax-pricing/)
- [LLM Observability Pricing Compared for 2027: LangSmith, Langfuse, Datadog, Arize and Braintrust](https://lowob.com/research/llm-observability-pricing-compared/)
- [LLM Evaluation Platforms Compared for 2027: Braintrust, LangSmith, Langfuse, Arize and Opik](https://lowob.com/research/llm-evaluation-platforms-compared/)
- [Open-Source LLM Observability Tools Going Into 2027: Who Got Acquired, What's Still Independent, and How to Stay Portable](https://lowob.com/research/open-source-llm-observability-tools/)

## Common questions

**How much does Arize AX cost?** AX Free is $0 a month for 25,000 spans, and AX Pro is $50 a month for 50,000 spans and 10 GB. Both come with unlimited users, and AX Enterprise is quoted.

**What happens if you go over the Arize AX Pro limits?** Arize's docs list Pro overage at $0.0008 per span and $3 per GB. Before any GB overage, 500,000 spans a month comes to about $410 in total and 1 million spans to about $810.

**Who owns Arize?** Dynatrace. It completed the acquisition on October 1, 2026 and says Arize will keep supporting Phoenix and AX while its capabilities are folded into Dynatrace.

**What is the difference between Arize AX and Phoenix?** Phoenix is the one you run yourself, and it's licensed under Elastic License 2.0. AX is the hosted product with Free, Pro and Enterprise plans, and you can only self-host it on Enterprise.

Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Arize%20AX). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this tool connected to the rest of your stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-arize-ax) It starts with a free one-hour consultation.

## Sources

- [Arize AX's pricing page](https://arize.com/pricing/), checked December 14, 2026
- [Arize AX docs: pricing and usage](https://arize.com/docs/ax/get-started/pricing-and-usage), overage rates, checked December 14, 2026
- [Dynatrace: acquisition of Arize completed](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize), October 1, 2026
- [Phoenix license](https://arize.com/docs/phoenix/self-hosting/license), Elastic License 2.0
- [Arize AX official site](https://arize.com)
- [**lowob** SYNAPSE: observability and evals](https://lowob.com/synapse/stack/observability-and-evals/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
