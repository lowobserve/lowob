# AI Gross Margin Explained: Why AI Products Earn Less Than SaaS

Source: https://lowob.com/research/ai-gross-margin-explained/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Revenue

> Summary: AI gross margin is revenue minus inference, compute and review costs, over revenue. ICONIQ put it at 45% in 2025, far below SaaS. Why, and how to raise it.

AI gross margin is revenue minus the direct cost of delivering AI features, mainly inference, compute and human review, divided by revenue. ICONIQ put the average for AI products at 45% in 2025, against the 80% to 85% SaaS Capital cites for SaaS license revenue. The gap exists because every AI request has a cost, and it's widest where heavy users sit on flat-priced seats.

Margin is where you find out if a pricing model holds up. In **lowob**'s pricing hub, [Seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/), a support-agent example at $0.99 per resolution falls from 71.5% to 14% margin when caching lapses and resolution rates drop. This page explains the measure itself, why it sits below SaaS, and what moves it.

The [AI Pricing Index](https://lowob.com/research/ai-pricing-index/) has list prices across 26 AI products, and it's updated quarterly with a free CSV.

## What is AI gross margin?

AI gross margin is the share of AI revenue left after paying the direct, mostly variable costs of serving it. The formula is revenue minus cost of revenue, divided by revenue.

What you count as cost of revenue matters more than the arithmetic. SaaS Capital lists hosting, staff who keep production running, customer support and success staff (excluding account management), third-party software or data in the product, and other direct staff costs needed to deliver the service, but its article doesn't mention AI costs. If you apply its principle that direct, primarily variable delivery costs belong in cost of revenue, AI adds lines that SaaS rarely had.

| Cost line | In classic SaaS | In an AI product |
| --- | --- | --- |
| Hosting and compute | Mostly fixed, falls per user with scale | Grows with every request |
| Model inference | None | Per token or per call, from an API or own hardware |
| Tools billed per use | Rare | Search, code execution and runtime, often separate |
| Human review of outputs | None | Staff who check or correct AI work before it ships |
| Support and success | Present | Present, often higher during adoption |
| Third-party data | Sometimes | Often, for retrieval or grounding |

## Why do AI products earn less than SaaS?

AI products earn less because SaaS has near-zero cost per use and AI does not. A spreadsheet costs its vendor almost nothing extra when a customer opens it twice as often, while an assistant answering twice as many questions sends twice as many tokens to a model.

The cost also rises as products mature. ICONIQ's 2026 report says "as products scale, talent's share of cost falls while inference rises", and notes that inference costs rise from beta to general availability. Agents add to it: Anthropic reported in June 2025 that its agents used about 4 times the tokens of chat and multi-agent systems about 15 times.

Usage is also uneven. Kyle Poyar estimates, from his own experience rather than his survey, that the top 10% of power users drive more than 70% of token consumption, and on a flat seat price those are the users who set the margin.

## What gross margins do AI companies actually earn?

Investor surveys put AI product margins between about 25% and 60%, against 80% to 85% for SaaS license revenue. Each figure below is self-reported or estimated by its publisher.

| Group | Gross margin | Source | Date |
| --- | --- | --- | --- |
| AI products, average | 45% in 2025; 53% projected 2026; 59% projected 2027 | ICONIQ, State of AI, about 300 executives | July 2026 |
| Fastest-growing AI start-ups ("Supernovas") | About 25%, often negative | Bessemer Venture Partners, State of AI | August 2025 |
| Fast-growing AI start-ups ("Shooting Stars") | About 60% | Bessemer Venture Partners, State of AI | August 2025 |
| AI margin targets, median | About 50%; 12% target 80% or more | Kyle Poyar, Growth Unhinged, 230+ companies | May 2026 |
| SaaS license revenue | Generally 80% to 85% | SaaS Capital | October 2024 |

Bessemer describes the Supernovas as "often trading distribution for profit in the short term". A low margin can be a growth choice, but it can't be a permanent one.

## How do you calculate gross margin on an AI seat?

Estimate tokens per user per month, price them at the model's list rate, and compare the cost with the seat price, once for the average user and once for a heavy user. The example here is illustrative and uses Anthropic's Claude Sonnet 5.5 list prices, checked November 16, 2026: $2 per million input tokens, $10 per million output and $0.10 per million cached input.

Say a seat sells at $25 a month, and the average user makes 400 requests a month, each reading 8,000 input tokens and writing 600 output tokens.

| Case | Model cost per month | Margin on a $25 seat, before other costs |
| --- | --- | --- |
| Average user, no caching | $8.80 | 64.8% |
| Average user, 6,000 of 8,000 input tokens cached | $4.24 | 83.0% |
| Heavy user at 5 times the average, no caching | $44.00 | Negative 76% |
| Heavy user at 5 times the average, with caching | $21.20 | 15.2% |

Caching is worth about 18 points of margin on the average user, but the heavy user decides whether the seat is viable at all. That helps explain why business plans now pair seats with limits. Anthropic's Claude Team page, for example, says usage limits apply and sells premium seats with "5x more usage than standard seats", as checked on November 16, 2026.

The example leaves out cache-write charges, hosting, support and review, and in a real cost of revenue these come on top.

## Should human review count in AI gross margin?

Yes, when the product can't be delivered without it. SaaS Capital includes "other direct employee costs required to deliver the ongoing service" in cost of revenue, so if staff check AI outputs before customers receive them, that time is a delivery cost. Leaving it out flatters the margin and hides the largest line, which in the support example in **lowob**'s [pricing hub](https://lowob.com/research/seats-usage-or-outcomes/) is review, at about five times the cost of the model.

## How do you raise AI gross margin?

Lower the cost per task and price the variable part of usage. On the cost side, the levers are covered in [what AI inference cost is](https://lowob.com/research/what-is-ai-inference-cost/) and [prompt caching](https://lowob.com/research/what-is-prompt-caching/). On Anthropic's November 16, 2026 list prices, Claude Haiku 5.5 input costs $0.10 per million tokens on prompts up to 100,000 tokens ($0.50 on longer ones) against $2 for Sonnet 5.5, and the Batch API halves both input and output prices.

On the price side, move heavy use into a metered or credit component. [AI credits explained](https://lowob.com/research/ai-credits-explained/) covers the mechanics, and [how to price an AI product](https://lowob.com/research/how-to-price-an-ai-product/) sets out where margin fits in the method. If you're raising money, investors ask about the trend, and the piece on [raising for an AI company](https://lowob.com/research/raising-for-an-ai-company/) covers what they expect to see.

## What lowob would do

- **Start from the cost per use.** Every AI request costs something to serve where SaaS mostly didn't, and that's the structural reason margins sit below SaaS.
- **Count review in cost of revenue.** It's a delivery cost, and in the pricing hub's support example it's the largest line.
- **Model the top tenth of users on their own.** On a flat seat price the heavy users decide the margin, and the average hides them.
- **Price the variable part.** Seats with limits, credits or metering protect margin as usage grows.

Before you publish a price, test it with the free [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/), which compares seat, usage, hybrid and outcome pricing from your cost per task. [More free tools](https://lowob.com/tools/).

## Common questions

### What is a typical gross margin for an AI company?

A typical gross margin for an AI product is about 45%, going by ICONIQ's July 2026 report on 2025, which projects 53% for 2026. Bessemer's August 2025 report put its fastest-growing AI start-ups at about 25% and other fast growers at about 60%. SaaS Capital says SaaS license revenue typically earns 80% to 85%.

### Why are AI gross margins lower than SaaS?

Every AI request has a direct cost in model inference and compute, which classic SaaS largely did not. Costs rise with usage, agents multiply tokens per task, and by one analyst's estimate the top 10% of power users drive more than 70% of token consumption. Many AI products also need people to review outputs, which adds a delivery cost that SaaS products did not carry.

### How do you calculate gross margin for an AI product?

Subtract cost of revenue from revenue and divide by revenue. For AI, cost of revenue should include model inference, compute, per-use tools, third-party data, support and any human review needed to deliver the output. Calculate it per customer segment as well as in total, because heavy users can turn a healthy average into a loss.

### What gross margin should an AI startup target?

Kyle Poyar's May 2026 survey of more than 230 software companies found a median target AI margin of about 50%, with only 12% aiming for 80% or more. A lower margin can be a deliberate growth choice, as Bessemer notes, but the trend should rise as caching, smaller models and pricing changes take effect.

## Sources and notes

- [ICONIQ, 2026 State of AI Report](https://iconiq.com/growth/reports/state-of-ai-2026), July 2026. Investor research; about 300 executives; 2026 and 2027 figures are projections.
- [Bessemer Venture Partners, The State of AI 2025](https://www.bvp.com/atlas/the-state-of-ai-2025), August 13, 2025. Investor report; benchmarks are Bessemer's own and the sample is not disclosed on the page.
- [SaaS Capital, What should be included in COGS for my SaaS business](https://www.saas-capital.com/blog-posts/what-should-be-included-in-cogs-for-my-saas-business/), October 2024. Lender's guidance from its portfolio and survey; no sample size given.
- [Kyle Poyar, Growth Unhinged: The state of B2B monetization in 2026](https://growthunhinged.com/p/the-state-of-b2b-monetization-in-2026), May 13, 2026. Newsletter survey supported by Metronome; the power-user estimate is the author's own, separate from the survey data.
- [Anthropic, Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing), accessed November 16, 2026. Vendor list prices; change often.
- [Anthropic, Claude pricing](https://claude.com/pricing), accessed November 16, 2026. Vendor pricing page for business plans.
- [Anthropic, How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), June 13, 2025. Vendor engineering report.
- The seat example is **lowob**'s illustration; requests, token counts and the caching share are assumptions.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). AI Gross Margin Explained: Why AI Products Earn Less Than SaaS. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/ai-gross-margin-explained/](https://lowob.com/research/ai-gross-margin-explained/)

BibTeX

```
@online{lowob2026aigrossmarginexplained,
  author  = {{lowob RESEARCH}},
  title   = {AI Gross Margin Explained: Why AI Products Earn Less Than SaaS},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-12-21},
  url     = {https://lowob.com/research/ai-gross-margin-explained/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- December 23, 2026: Added the prompt-length condition to the Claude Haiku 5.5 price, corrected the caching gain to about 18 points and labeled the heavy-user figure as an estimate.
- Nov 16, 2026: First published.

## Next move

Pull last month's model and review costs by customer and rank customers by cost against revenue. If the top tenth are below your margin floor, price their excess usage before the next renewal cycle.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
