# LLM observability for a three-person team: setup and cost

Source: https://lowob.com/research/llm-observability-for-a-three-person-team/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14
Function: Revenue

> Summary: A three-person team can trace every agent run and score a 10% sample for about $49 a month. The minimum setup, and the same workload priced on seven tools.

A three-person team running one AI agent at 20,000 runs a month can trace every run and score a 10% sample for about $49 a month: $37 for Langfuse Core and about $12 in judge tokens, on list prices checked December 14, 2026. The setup that earns its keep is six things: one tool, every run traced, a login for all three people, one sampled score, two alerts and a weekly half hour reading traces.

**IN SHORT:** At this size the plan fee is small on almost every tool, and seats decide more than volume: most free plans stop at one or two users. Pick the tool by how it counts (runs, steps, model calls or gigabytes), because that is what moves the bill when volume grows tenfold. Skip SSO add-ons, scoring every run and self-hosting until there is a reason.

[LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/) has the full price tables and [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/) the head-to-head. This page works one small team's bill from start to finish.

## What is the minimum setup?

Six things. Everything else can wait.

1. **One tracing tool, with every run in it.** Not a sample of traces: at 20,000 runs a month, full tracing costs little, and the run nobody traced is the one a customer complains about.
2. **A login for all three people.** The person who answers customers needs to read traces as much as the person who writes the prompt.
3. **The same nine fields on every run:** run ID, timestamp, prompt version, model, tokens in and out, cost, latency, finish reason and error. [What to log from an AI agent](https://lowob.com/research/what-to-log-from-an-ai-agent/) has the full field list and what to keep out.
4. **One score on a 10% sample.** A single pass/fail judge on the failure that costs most, validated against a person's labels first. [Five judge prompts that hold up](https://lowob.com/research/llm-as-a-judge-prompts-that-hold-up/) has the prompts.
5. **Two alerts:** daily spend above a set figure, and error rate above a set figure.
6. **Thirty minutes a week reading traces together:** the 10 lowest-scored runs and 10 at random. This is the part no tool does for the team.

In **lowob**'s view, a team that does item 6 on a free plan is better observed than one that pays for a dashboard nobody opens.

## The workload being priced

> **The workload is illustrative.** The run count, steps per run and payload size are invented to make the arithmetic concrete. The prices are the vendors' own.

One support agent, three people who need access.

| Measure | Per run | Per month |
|---|---|---|
| Runs (one trace each) | 1 | 20,000 |
| Steps (spans), all kinds | 8 | 160,000 |
| Of which model calls | 3 | 60,000 |
| Judge scores (10% of runs) | 0.1 | 2,000 |
| Payload at about 20 KB a run | 20 KB | 0.4 GB |

Each vendor counts that same month differently:

| Tool | Billing unit | This workload in that unit |
|---|---|---|
| Langfuse | Units: every trace, step and score | 20,000 + 160,000 + 2,000 = 182,000 units |
| LangSmith | Seats, plus traces | 3 seats, 20,000 traces |
| Braintrust | GB processed, plus scores | 0.4 GB, 2,000 scores |
| Arize AX | Spans, plus GB | 160,000 spans, 0.4 GB |
| Datadog | LLM spans (model calls only) | 60,000 LLM spans |
| Helicone | Requests | 60,000 requests |
| PostHog | Events | 60,000 if only model calls are sent; 180,000 with every step and trace |

## What does each tool cost for this team?

| Tool and plan | Why this plan | Arithmetic | Monthly bill | Data kept |
|---|---|---|---|---|
| Braintrust Starter | Unlimited users; 1 GB and 10,000 scores included | Inside both allowances | **$0** | 14 days |
| PostHog (pay as you go, $0 base) | No seat charge; 100,000 events free | Model calls only: $0. Every step: 50,000 × $0.00035 + 30,000 × $0.000175 | **$0 to $22.75** | 1 year on Free |
| Langfuse Core | Hobby allows 2 users and 50,000 units | $29 + one extra 100,000-unit block at $8 | **$37** | 90 days |
| LangSmith Plus | Developer allows 1 seat | 3 × $39 = $117, plus 10,000 traces over the 10,000 included | **$117 + trace overage (rate not published)** | 14 days |
| Arize AX Pro | Free stops at 25,000 spans | $50 + (160,000 − 50,000) × $0.0008 = $50 + $88 | **$138** | 30 days |
| Helicone Pro | Hobby allows 1 seat | $79, plus 50,000 requests over the 10,000 included | **$79 + usage (rate not published)** | 1 month |
| Datadog Agent Observability | 60,000 LLM spans is over the 40,000 free | Base price for the first 100,000 LLM spans | **$160 annual, $200 monthly** | 15 days |

Sources: Langfuse, LangSmith, Braintrust, Arize AX and Helicone prices from each vendor's pricing page as recorded in the **lowob** SYNAPSE reviews, checked December 14, 2026; Arize's overage rate is from Arize's docs, not its pricing page. Datadog from its pricing list and PostHog from its pricing page, both read December 14, 2026. Prices exclude tax.

Three notes on the table.

- **Langfuse.** If the 82,000 units over the allowance are prorated and not billed as a whole block, the overage is 82,000 ÷ 100,000 × $8 = $6.56 and the bill is $35.56. The $37 figure is the upper bound.
- **LangSmith.** LangChain's pricing page says extra traces are pay as you go and shows no rate. A third-party tracker has reported $5.00 per 1,000 traces, which would add $50; that figure is reported, not confirmed by LangChain, and is covered in the [pricing comparison](https://lowob.com/research/llm-observability-pricing-compared/).
- **Helicone.** The **lowob** [Helicone review](https://lowob.com/synapse/tools/helicone/) does not recommend it for new builds, for the ownership reasons set out there.

## The worked monthly bill

**lowob**'s pick for this team is Langfuse Core, for the 90 days of history and because a fourth and fifth person cost nothing. The bill:

| Line | Arithmetic | Amount |
|---|---|---|
| Langfuse Core plan | Flat | $29.00 |
| Units over the 100,000 included | 182,000 − 100,000 = 82,000, billed as one block of 100,000 at $8 | $8.00 |
| Judge calls on Claude Sonnet 5.5 | 2,000 × (2,000 × $2 + 200 × $10) ÷ 1,000,000 = 2,000 × $0.006 | $12.00 |
| **Total a month** | $29 + $8 + $12 | **$49.00** |
| Total a year | $49 × 12 | $588.00 |

The judge line assumes a 2,000-token prompt and a 200-token verdict at Anthropic's list prices of $2 per million input tokens and $10 per million output tokens for Claude Sonnet 5.5, read December 14, 2026. On Claude Haiku 5.5, at $0.10 and $0.50, the same 2,000 calls cost 2,000 × $0.0003 = $0.60, if Haiku passes validation as a judge. The agent's own model bill is separate and far larger; observability is the small line.

Braintrust Starter at $0 is the right answer instead when 14 days of history is enough, and Datadog or PostHog when the team already runs one of them and wants agent traces beside everything else.

## What happens at ten times the volume?

The same agent at 200,000 runs a month: 1,600,000 spans, 600,000 model calls, 20,000 scores, 4 GB.

| Tool and plan | Arithmetic at 200,000 runs | Monthly bill |
|---|---|---|
| Braintrust Starter | 3 GB over × $4 + 10,000 scores over × $2.50 per 1,000 = $12 + $25 | $37 |
| PostHog | 600,000 events (model calls): $17.50 + $17.50 + $25 + $8. All 1,800,000 events: $156 | $68 to $156 |
| Langfuse Core | 1,820,000 units; 1,720,000 over = 18 blocks × $8 = $144, + $29 | $173 |
| Datadog (annual) | $160 + (600,000 − 100,000) ÷ 10,000 × $3.50 = $160 + $175 | $335 |
| Arize AX Pro | $50 + 1,550,000 × $0.0008 = $50 + $1,240 | $1,290 |
| LangSmith Plus | $117 + 190,000 traces at a rate not published | Not published |

PostHog's tiers, per event after the first 100,000 free: $0.00035 to 150,000, $0.000175 to 250,000, $0.0001 to 500,000, $0.00008 to 1 million and $0.00007 to 10 million. For 1,800,000 events that is $17.50 + $17.50 + $25 + $40 + $56 = $156.

The order changes. Arize AX Pro goes from cheaper than Datadog to almost four times its price ($1,290 ÷ $335 = 3.9), because it bills all eight steps of a run and Datadog bills three. That is the reason to choose by billing unit and not by plan fee. For other volumes, the [LLM observability cost calculator](https://lowob.com/research/llm-observability-cost-calculator/) runs the same arithmetic.

## What can a three-person team skip?

- **SSO and role add-ons.** Langfuse's Teams add-on is $300 a month on top of the $199 Pro plan, $499 against this team's $37. Three people can share a workspace with ordinary logins until a customer's security review asks otherwise.
- **Scoring every run.** A 10% sample shows a trend. Scoring all 20,000 runs on Sonnet 5.5 would cost 20,000 × $0.006 = $120 a month and add 18,000 Langfuse units.
- **Self-hosting.** Langfuse is open source and can be self-hosted, but a $37 bill does not repay the hours of running it. The case for self-hosting is data location, not price.
- **A second tool.** One place for traces. Two tools means neither is complete.

## Common questions

### What is the cheapest way for a small team to get LLM observability?
On list prices checked December 14, 2026, Braintrust Starter is $0 with unlimited users, 1 GB of data and 10,000 scores a month, with 14 days of retention. Langfuse Core is $29 a month with unlimited users and 90 days of data. Most other free plans stop at one or two users.

### Do three people need a paid observability tool at all?
They need the traces. Whether they need a paid plan depends on seats and retention: Langfuse Hobby allows 2 users and LangSmith Developer allows 1, so a third person is what moves a small team onto a paid plan.

### How much does the judge add to the bill?
Little at this size. Scoring 2,000 runs a month with a 2,000-token prompt and a 200-token verdict costs about $12 on Claude Sonnet 5.5 at Anthropic's list prices, and about $0.60 on Claude Haiku 5.5.

### When does the bill stop being small?
When volume grows tenfold on a tool that bills every step. The same agent at 200,000 runs a month is about $173 on Langfuse Core and about $1,290 on Arize AX Pro, because Arize bills each of the 1.6 million spans.

## Sources

- [Langfuse review](https://lowob.com/synapse/tools/langfuse/), **lowob** SYNAPSE: Hobby, Core and Teams add-on prices, units and retention from Langfuse's pricing page, checked December 14, 2026.
- [LangSmith review](https://lowob.com/synapse/tools/langsmith/), **lowob** SYNAPSE: Developer and Plus prices, included traces and retention from LangChain's pricing page, checked December 14, 2026.
- [Braintrust review](https://lowob.com/synapse/tools/braintrust/), **lowob** SYNAPSE: Starter and Pro allowances and overage from Braintrust's pricing page, checked December 14, 2026.
- [Arize AX review](https://lowob.com/synapse/tools/arize-ax/), **lowob** SYNAPSE: Free and Pro prices from Arize's pricing page and overage from Arize's docs, checked December 14, 2026.
- [Helicone review](https://lowob.com/synapse/tools/helicone/), **lowob** SYNAPSE: Hobby and Pro prices from Helicone's pricing page, checked December 14, 2026.
- [Datadog pricing list](https://www.datadoghq.com/pricing/list/), Agent Observability rows, read December 14, 2026. Vendor price list; source of the base price, the 40,000 free LLM spans and the per-10,000 rate.
- [PostHog pricing](https://posthog.com/pricing), AI observability, read December 14, 2026. Vendor pricing page; source of the free allowance, event tiers and retention.
- [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing), Anthropic, read December 14, 2026. Vendor pricing page; source of the judge token prices.
- [LLM Observability Pricing Compared for 2027](https://lowob.com/research/llm-observability-pricing-compared/), **lowob** RESEARCH, updated December 13, 2026. Source of the reported LangSmith trace rate.

Reviews are editorial. Prices are checked on the vendor's own page and dated. The workload is invented; every bill above is list price before tax and before any discount.

## Next move

Count last month's runs, steps per run and model calls per run, and put them through the second table above. Then check the two limits that bite first on a small team: seats on the free plan, and days of history.

For a team that wants the tracing, the sampled judge and the alerts set up against its own agent, that is **lowob** SYNAPSE work. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

**[Book lowob SYNAPSE →](https://lowob.com/synapse/)** Starts with a free one-hour consultation.
