# LLM observability for a three-person team: setup and cost

Source: https://lowob.com/research/llm-observability-for-a-three-person-team/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Revenue

> Summary: A three-person team can trace every agent run and score a 10% sample for about $49 a month. The minimum setup, and the same workload priced on seven tools.

**A three-person team running one AI agent at 20,000 runs a month can trace every run and score a 10% sample for about $49 a month: $37 for Langfuse Core and about $12 in judge tokens, on list prices checked December 14 to 23, 2026. If 14 days of history is enough, Braintrust Starter has no plan fee at this size, so you'd pay only for the judge. The setup worth having is six things: one tool with every run in it, a login for all three people, the same nine fields on each run, one sampled score, two alerts and a weekly half hour reading traces.**

**IN SHORT:** At this size the tool costs from $0 to about $200 a month, and seats matter more than volume, since some free plans stop at one or two users. It still makes sense to pick by how the tool counts (runs, steps, model calls or gigabytes), because that's what moves the bill if your volume grows tenfold. Skip SSO add-ons, scoring every run and self-hosting until there's a reason.

For the full price tables, see [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/), and for the head-to-head, [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/). This page works through one small team's bill from start to finish.

## What is the minimum setup?

You need six things, and everything else can wait.

1. **One tracing tool, with every run in it.** Don't trace only a sample. At 20,000 runs a month, full tracing costs little, and the run nobody traced is the one a customer complains about.
2. **A login for all three people.** Whoever answers customers needs to read traces as much as whoever writes the prompt.
3. **The same nine fields on every run:** run ID, timestamp, prompt version, model, tokens in and out, cost, latency, finish reason and error. [What to log from an AI agent](https://lowob.com/research/what-to-log-from-an-ai-agent/) has the full field list and what to keep out.
4. **One score on a 10% sample.** Use a single pass/fail judge on the failure that costs you most, and validate it against a person's labels first. [Five judge prompts that hold up](https://lowob.com/research/llm-as-a-judge-prompts-that-hold-up/) has the prompts.
5. **Two alerts:** daily spend above a set figure, and error rate above a set figure.
6. **Thirty minutes a week reading traces together.** Read the 10 lowest-scored runs and 10 at random. No tool does this part for your team.

In **lowob**'s view, a team that does item 6 on a free plan has a better view of its agent than one paying for a dashboard nobody opens.

## The workload being priced

> **The workload is illustrative.** The run count, steps per run and payload size are made up to make the arithmetic concrete, while the prices are the vendors' own.

The example is one support agent and three people who need access.

| Measure | Per run | Per month |
| --- | --- | --- |
| Runs (one trace each) | 1 | 20,000 |
| Steps (spans), all kinds | 8 | 160,000 |
| Of which model calls | 3 | 60,000 |
| Judge scores (10% of runs) | 0.1 | 2,000 |
| Payload at about 20 KB a run | 20 KB | 0.4 GB |

That same month gets counted differently by each vendor:

| Tool | Billing unit | This workload in that unit |
| --- | --- | --- |
| Langfuse | Units: every trace, step and score | 20,000 + 160,000 + 2,000 = 182,000 units |
| LangSmith | Seats, plus traces | 3 seats, 20,000 traces |
| Braintrust | GB processed, plus scores | 0.4 GB, 2,000 scores |
| Arize AX | Spans, plus GB | 160,000 spans, 0.4 GB |
| Datadog | LLM spans (model calls only) | 60,000 LLM spans |
| Helicone | Requests | 60,000 requests |
| PostHog | Events | 60,000 if only model calls are sent; 180,000 with every step and trace |

## What does each tool cost for this team?

| Tool and plan | Why this plan | Arithmetic | Monthly bill | Data kept |
| --- | --- | --- | --- | --- |
| Braintrust Starter | Unlimited users; 1 GB and 10,000 scores included | Inside both allowances | **$0** | 14 days |
| PostHog (pay as you go, $0 base) | No seat charge; 100,000 events free | Model calls only: $0. Every step: 50,000 × $0.00035 + 30,000 × $0.000175 | **$0 to $22.75** | 1 year on Free, 2 years on pay as you go |
| Langfuse Core | Hobby allows 2 users and 50,000 units | $29 + one extra 100,000-unit block at $8 | **$37** | 90 days |
| LangSmith Plus | Developer allows 1 seat | 3 × $39 = $117, plus 10,000 traces over the 10,000 included × $0.005 = $50 | **$167** | 14 days |
| Arize AX Pro | Free stops at 25,000 spans | $50 + (160,000 − 50,000) × $0.0008 = $50 + $88 | **$138** | 30 days |
| Helicone Pro | Hobby allows 1 seat | $79, plus 50,000 requests over the 10,000 included | **$79 + usage (rate not published)** | 1 month |
| Datadog Agent Observability | 60,000 LLM spans is over the 40,000 free | Base price for the first 100,000 LLM spans | **$160 annual, $200 monthly** | 15 days |

Sources: Langfuse, LangSmith, Braintrust, Arize AX and Helicone prices from each vendor's pricing page as recorded in the **lowob** SYNAPSE reviews, checked December 14, 2026; Arize's overage rate is from Arize's docs, not its pricing page. Datadog from its pricing list and PostHog from its pricing page, both read December 14, 2026. Prices exclude tax.

There are three things to know about the table.

- **Langfuse.** If the 82,000 units over the allowance are prorated and not billed as a whole block, the overage is 82,000 ÷ 100,000 × $8 = $6.56 and the bill is $35.56. Langfuse's pricing page doesn't say which it does, so treat $37 as the upper bound.
- **LangSmith.** Extra traces cost $5.00 per 1,000, and the rate is easy to miss because it sits behind an info icon on LangChain's pricing page (read December 23, 2026). Keeping a trace for 180 days instead of 14 adds $2.50 per 1,000.
- **Helicone.** The **lowob** [Helicone review](https://lowob.com/synapse/tools/helicone/) does not recommend it for new builds, for the ownership reasons set out there.

## The worked monthly bill

**lowob**'s pick for this team is Langfuse Core, since you get 90 days of history and a fourth and fifth person cost nothing. Here's the bill:

| Line | Arithmetic | Amount |
| --- | --- | --- |
| Langfuse Core plan | Flat | $29.00 |
| Units over the 100,000 included | 182,000 − 100,000 = 82,000, billed as one block of 100,000 at $8 | $8.00 |
| Judge calls on Claude Sonnet 5.6 | 2,000 × (2,000 × $2 + 200 × $10) ÷ 1,000,000 = 2,000 × $0.006 | $12.00 |
| **Total a month** | $29 + $8 + $12 | **$49.00** |
| Total a year | $49 × 12 | $588.00 |

The judge line assumes a 2,000-token prompt and a 200-token verdict at Anthropic's list prices for Claude Sonnet 5.6, which were $2 per million input tokens and $10 per million output tokens when read on December 23, 2026. Sonnet 5.5, the previous version, costs the same. On Claude Haiku 5.5, at $0.10 and $0.50, the same 2,000 calls cost 2,000 × $0.0003 = $0.60, if Haiku passes validation as a judge. The agent's own model bill is separate and usually much larger.

If 14 days of history is enough for you, go with Braintrust Starter instead, since the plan is $0 and you'd only pay the $12 for the judge. Datadog or PostHog makes sense if your team already runs one of them and wants agent traces beside everything else.

## What happens at ten times the volume?

The same agent at 200,000 runs a month: 1,600,000 spans, 600,000 model calls, 20,000 scores, 4 GB.

| Tool and plan | Arithmetic at 200,000 runs | Monthly bill |
| --- | --- | --- |
| Braintrust Starter | 3 GB over × $4 + 10,000 scores over × $2.50 per 1,000 = $12 + $25 | $37 |
| PostHog | 600,000 events (model calls): $17.50 + $17.50 + $25 + $8. All 1,800,000 events: $156 | $68 to $156 |
| Langfuse Core | 1,820,000 units; 1,720,000 over = 9 blocks × $8 up to 1 million, then 9 blocks × $7 = $72 + $63 = $135, + $29 | $164 |
| Datadog (annual) | $160 + (600,000 − 100,000) ÷ 10,000 × $3.50 = $160 + $175 | $335 |
| LangSmith Plus | $117 + 190,000 × $0.005 = $117 + $950 | $1,067 |
| Arize AX Pro | $50 + 1,550,000 × $0.0008 = $50 + $1,240 | $1,290 |

PostHog's tiers, per event after the first 100,000 free: $0.00035 to 150,000, $0.000175 to 250,000, $0.0001 to 500,000, $0.00008 to 1 million and $0.00007 to 10 million. For 1,800,000 events that is $17.50 + $17.50 + $25 + $40 + $56 = $156.

At this volume the order changes. Arize AX Pro goes from cheaper than Datadog to almost four times its price ($1,290 ÷ $335 = 3.9), because it bills all eight steps of a run while Datadog bills three. That's why you should choose by billing unit and not by plan fee. For other volumes, the [LLM observability cost calculator](https://lowob.com/research/llm-observability-cost-calculator/) runs the same arithmetic.

## What can a three-person team skip?

- **SSO and role add-ons.** Langfuse's Teams add-on is $300 a month on top of the $199 Pro plan, which comes to $499 against this team's $37. Three people can share a workspace with ordinary logins until a customer's security review asks for more.
- **Scoring every run.** A 10% sample is enough to show you a trend. Scoring all 20,000 runs on Sonnet 5.6 would cost 20,000 × $0.006 = $120 a month and add 18,000 Langfuse units.
- **Self-hosting.** Langfuse is open source and you can host it yourself, but a $37 bill doesn't repay the hours of running it. The case for self-hosting is where your data sits, not price.
- **A second tool.** Keep your traces in one place, because if they're split across two tools, neither one has the full picture.

## Common questions

### What is the cheapest way for a small team to get LLM observability?

On list prices checked December 14, 2026, Braintrust Starter is $0 with unlimited users, 1 GB of data and 10,000 scores a month, with 14 days of retention. Langfuse Core is $29 a month with unlimited users and 90 days of data. Langfuse Hobby, LangSmith Developer and Helicone Hobby cap users at one or two.

### Do three people need a paid observability tool at all?

You do need the traces. Whether you need a paid plan depends on seats and retention. Langfuse Hobby allows 2 users and LangSmith Developer allows 1, so on those two tools a third person moves you onto a paid plan, while Braintrust Starter and PostHog can still cost $0.

### How much does the judge add to the bill?

Not much at this size. Scoring 2,000 runs a month with a 2,000-token prompt and a 200-token verdict costs about $12 on Claude Sonnet 5.6 at Anthropic's list prices, and about $0.60 on Claude Haiku 5.5.

### When does the bill stop being small?

It stops being small when volume grows tenfold on a tool that bills every step. The same agent at 200,000 runs a month is about $164 on Langfuse Core and about $1,290 on Arize AX Pro, because Arize bills each of the 1.6 million spans at a much higher rate.

## Next move

Count last month's runs, steps per run and model calls per run, and put them through the second table above. Then check the two limits a small team runs into first, which are seats on the free plan and days of history.

If you want the tracing, the sampled judge and the alerts set up against your own agent, **lowob** SYNAPSE does that. The audit starts from $1,000, and the scope is set on a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Langfuse review](https://lowob.com/synapse/tools/langfuse/), **lowob** SYNAPSE: Hobby, Core and Teams add-on prices, units and retention from Langfuse's pricing page, checked December 14, 2026.
- [LangSmith review](https://lowob.com/synapse/tools/langsmith/), **lowob** SYNAPSE: Developer and Plus prices, included traces and retention from LangChain's pricing page, checked December 14, 2026.
- [Braintrust review](https://lowob.com/synapse/tools/braintrust/), **lowob** SYNAPSE: Starter and Pro allowances and overage from Braintrust's pricing page, checked December 14, 2026.
- [Arize AX review](https://lowob.com/synapse/tools/arize-ax/), **lowob** SYNAPSE: Free and Pro prices from Arize's pricing page and overage from Arize's docs, checked December 14, 2026.
- [Helicone review](https://lowob.com/synapse/tools/helicone/), **lowob** SYNAPSE: Hobby and Pro prices from Helicone's pricing page, checked December 14, 2026.
- [Datadog pricing list](https://www.datadoghq.com/pricing/list/), Agent Observability rows, read December 14, 2026. Vendor price list; source of the base price, the 40,000 free LLM spans and the per-10,000 rate.
- [PostHog pricing](https://posthog.com/pricing), AI observability, read December 14, 2026. Vendor pricing page; source of the free allowance, event tiers and retention.
- [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing), Anthropic, read December 23, 2026. Vendor pricing page; source of the judge token prices.
- [Langfuse pricing](https://langfuse.com/pricing), read December 23, 2026. Vendor pricing page; source of the $8 and $7 overage bands.
- [LLM Observability Pricing Compared for 2027](https://lowob.com/research/llm-observability-pricing-compared/), **lowob** RESEARCH, updated December 13, 2026.

Reviews are editorial. Prices are checked on the vendor's own page and dated. The workload is invented; every bill above is list price before tax and before any discount.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). LLM observability for a three-person team: setup and cost. **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/llm-observability-for-a-three-person-team/](https://lowob.com/research/llm-observability-for-a-three-person-team/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
