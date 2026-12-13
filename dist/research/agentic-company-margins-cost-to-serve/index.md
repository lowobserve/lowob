# Margins and the Cost to Serve: How Agent Companies Should Show Gross Margin to Investors

Source: https://lowob.com/research/agentic-company-margins-cost-to-serve/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: How AI agent companies should calculate and present gross margin in 2027: what goes in cost of revenue, cost per task, the levers, credits, and benchmarks.

**Investors judge an agent company's gross margin after every delivery cost (model inference, tools, human review, monitoring and hosting) and compare it with benchmarks: ICONIQ puts the average AI product at 45% in 2025, rising to a projected 59% in 2027, while listed AI companies range from 27% to 83%.** What earns credit is a falling cost per task with named reasons, shown at list price with credits separated.

**IN SHORT:** Agents cost money every time they run, so margins vary widely. Include human review and monitoring in cost of revenue, show cost per task monthly by component, and explain each change. Routing, caching, shorter work, batching and less review lower the cost; falling model prices help but aren't a plan. Show the ability to switch models, and never put credits in the headline margin.

**Note.** This is operating guidance, not investment, legal or tax advice. **lowob** advises on narrative, metrics and readiness; it doesn't arrange, value or negotiate rounds.

**What this means for 2027:** Investors will compare an agent company's gross margin with public filings and survey benchmarks, and they'll want it calculated after every cost of delivering the agent, including human review. A margin that's improving because cost per task is falling, for reasons the founder can name, is worth more than a high margin today that depends on credits.

## Key facts

| Fact | Value | Source and date |
| --- | --- | --- |
| Average AI product gross margin | 45% in 2025; 53% projected for 2026 and 59% for 2027 | ICONIQ, via [**lowob**'s AI gross margins page](https://lowob.com/research/ai-gross-margins-public-filings/) |
| GAAP gross margins of listed AI software companies | From 27% (C3 AI) to 83.4% (Palantir) in the latest 2026 quarters | Company filings, via **lowob** |
| Gross margin of fast-growing AI "supernovas" vs "shooting stars" | About 25% (often negative) vs about 60% | [Bessemer](https://www.bvp.com/atlas/the-state-of-ai-2025), 2025 |
| Fall in the cost of a fixed level of AI performance | About 47% a quarter, about 13x a year | [Epoch AI](https://epoch.ai/publications/the-plunging-price-of-thought), 2026 |
| Organizations whose AI use was constrained by operating costs, including tokens | About 20% | [McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai), 2026 |
| Software companies saying AI hurt, didn't affect or improved gross margin | 16, 22 and 18 of 56 | KeyBanc 2026 survey via [SaaStr](https://saastr.com/keybancs-2026-ai-x-software-survey-24-growth-only-6-at-the-rule-of-40-and-43-of-vendors-watching-customers-vibe-code-their-product) |
| Anthropic's share of enterprise API spend | 55%, up from 40% a year earlier | Menlo Ventures, Nov 2026, via [**lowob**](https://lowob.com/research/raising-for-an-ai-company/) |

## Why is gross margin the hardest question for agent companies?

Because every task costs money to run, and agents run many steps per task. A traditional SaaS product's cost to serve barely changes when a customer uses it more. An agent's does: each request calls a model, often several times, plus tools, retrieval and sometimes a person who reviews the result. Investors who grew up on 80% SaaS margins now see AI companies with margins in a much wider range.

The public numbers show the spread. In their latest 2026 quarters, Palantir reported a GAAP gross margin of 83.4%, SoundHound 34.1% and C3 AI 27%, and Anthropic's prospectus showed compute and infrastructure at 57% of revenue (reported as an operating line, not a gross margin). ICONIQ's survey put the average AI product at 45% in 2025, with 53% projected for 2026 and 59% for 2027. **lowob** covers those filings in [AI gross margins from public filings](https://lowob.com/research/ai-gross-margins-public-filings/).

The spread follows the business model. Where inference is a small part of what the customer pays for, margins look like SaaS. Where every unit of revenue triggers model calls and human review, margins look more like services until the company drives the cost down.

## What belongs in cost of revenue for an agent company?

Everything it takes to deliver the agent's work to the customer. Investors will recalculate it if you leave things out, so include them from the start:

| Cost | Examples | Often left out? |
| --- | --- | --- |
| Model inference | Tokens for every model call, including retries and failed attempts | Retries and failures |
| Tools and retrieval | Search, databases, third-party APIs the agent calls, vector storage | Third-party API fees |
| Human review | People who approve, correct or sample the agent's outputs for customers | Often, and investors always ask |
| Monitoring and evaluation | Observability, eval runs, logging, retention | Usually |
| Hosting | Application hosting, queues, storage | Rarely |
| Customer support and onboarding | Support for production customers, setup included in the price | Sometimes moved to operating expense |
| Payment and marketplace fees | Card fees, cloud marketplace fees | Marketplace fees |

Human review is the item that most changes the picture. An agent that drafts and a person on the vendor's staff approves is partly a service. That can be the right design for trust (see [The trust tax](https://lowob.com/research/selling-ai-agents-trust-and-security/)), but its cost belongs in cost of revenue, and investors will want to see it fall as approval rates rise and more workflows move to automatic sending.

Monitoring is the item most often missed. The [**lowob** LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) priced six tools on one agent workload; at the production volume, monthly costs ranged from about $174 to about $4,816 depending on the tool.

## How should you show cost per task?

As a monthly series, broken into its parts, with the changes that moved it. A single cost-per-task number says little; a trend with reasons says a lot. The illustration below shows the structure for an agent priced at $1.00 a task.

For each month, show cost per task by component, and annotate the changes: "moved simple requests to a smaller model," "added prompt caching," "approval rate passed 90% on billing questions, review moved to sampling." Investors read that as an operating team that understands its own economics.

## What actually lowers the cost to serve?

The levers are known, and investors will ask which you've pulled:

1. **Routing.** Send simple requests to smaller, cheaper models and reserve the frontier model for hard ones. This is usually the largest single saving.
2. **Caching.** Cache repeated context (instructions, knowledge, tool definitions) so it isn't paid for on every call.
3. **Shorter work.** Trim prompts, cut unnecessary steps, stop loops early. Agents that call tools in long chains often waste most of their tokens on steps that don't change the result.
4. **Batching.** Run work that doesn't need an immediate answer in batch, where providers often price it lower.
5. **Less review.** Move categories with consistently high approval rates from approval to sampling.
6. **Falling prices.** Epoch AI estimates the cost of a given level of AI performance falls about 13 times a year. That helps, but Bessemer noted that margin expansion at AI companies has lagged the pace of model cost declines, because companies use the savings to add capability rather than margin.

The last point is worth saying out loud to investors. "Model prices will fall" is not a margin plan. "We will pass some of the decline to customers, keep some, and here is the split" is.

## How does model choice affect the margin story?

Directly. A company tied to one provider is exposed to that provider's prices, rate limits and roadmap. Menlo Ventures' November 2026 survey found Anthropic's share of enterprise API spend rose from 40% to 55% in a year, OpenAI's from 27% to 31%, and Google's fell from 21% to 9%. Shares that move that fast mean the cheapest or best model this year may not be next year's. Investors want to see that the company can switch, and ideally has: a routing layer, evaluations that compare models on the company's own tasks, and contracts that don't lock it to one provider. **lowob** covers routing in [What is an LLM gateway?](https://lowob.com/research/what-is-an-llm-gateway/)

## How should cloud and model credits appear?

As a temporary cost reduction with an end date, never in the headline margin. Credits from cloud providers and model labs are valuable runway for an agent company, and most investors expect founders to use them. But a gross margin calculated with credits is not the margin the business will have. Show both: margin with credits, margin at list price, and the date the credits run out. Investors will calculate the second one anyway.

## How does pricing connect to margin?

Through the unit. If cost scales with tasks and price scales with seats, heavy users destroy the margin. If price scales with tasks, outcomes or volume, margin holds as usage grows. KeyBanc's 2026 survey of software companies found AI had hurt gross margin at 16 of 56, had no effect at 22 and improved it at 18; the difference is usually whether pricing moved to match the new cost structure. [Pricing an agent the buyer can model](https://lowob.com/research/selling-ai-agents-pricing/) covers the pricing side, and the [**lowob** AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/) works the numbers.

## What margin story do investors want to hear?

Four things, in this order:

1. The current gross margin after every delivery cost, at list price, with credits shown separately.
2. The trend over at least six months, with cost per task by component.
3. The levers already pulled and what each did.
4. A target margin at scale, with the assumptions behind it, compared with public benchmarks such as the 45% to 59% ICONIQ range and the listed companies above.

| If your margin is | What investors will want to see |
| --- | --- |
| Below 30% | A clear path: which costs fall with scale, which levers are next, and why it isn't a services business |
| 30% to 50% | The trend and the levers; this is common for agent companies with human review |
| 50% to 65% | Shooting star territory; show it holds as usage grows |
| Above 65% | Proof that it includes every delivery cost and isn't flattered by credits |

Preparing a raise in 2027? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=raising-agentic&source=agentic-company-margins-cost-to-serve) or email [chris@lowob.com](mailto:chris@lowob.com). Every engagement starts with a free one-hour consultation.

**Note.** This is operating guidance, not investment, legal or tax advice. **lowob** advises on narrative, metrics and readiness; it doesn't arrange, value or negotiate rounds.

## Common questions

### What gross margin do AI agent companies have?

It varies widely. ICONIQ found an average of 45% for AI products in 2025, projecting 53% for 2026 and 59% for 2027. Bessemer found about 60% for efficient fast growers and about 25% for the fastest growers. Listed AI software companies reported 27% to 83% in 2026.

### What costs go into an AI agent company's cost of revenue?

Model inference including retries, tools and retrieval, human review of outputs, monitoring and evaluation, hosting, support for production customers, and payment or marketplace fees.

### How can an AI agent company improve gross margin?

Route simple requests to smaller models, cache repeated context, shorten agent workflows, batch non-urgent work, reduce human review where approval rates are high, and price on a unit that scales with cost.

### Should cloud credits be included in gross margin?

Not in the headline number. Show margin with credits, margin at list price, and when the credits expire. Investors will calculate the list-price margin anyway.

## Sources

* [lowob: AI gross margins from public filings (company filings and ICONIQ)](https://lowob.com/research/ai-gross-margins-public-filings/)
* [Bessemer: The State of AI 2025](https://www.bvp.com/atlas/the-state-of-ai-2025)
* [Epoch AI: The plunging price of thought](https://epoch.ai/publications/the-plunging-price-of-thought)
* [McKinsey: The state of AI in 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)
* [SaaStr: KeyBanc 2026 AI x software survey](https://saastr.com/keybancs-2026-ai-x-software-survey-24-growth-only-6-at-the-rule-of-40-and-43-of-vendors-watching-customers-vibe-code-their-product)
* [SaaStr: ICONIQ Pacesetter Index](https://saastr.com/whats-truly-great-now-in-b2b-ai-per-iconiq-115-growth-at-100m-55-gross-margins-and-655k-in-revenue-per-employee)
* [TBPN digest: Bessemer on margin expansion lagging cost declines](https://tbpn-digest.vercel.app/story/2025-08-13/bessemers-talia-goldberg-top-ai-companies-reaching-100m-arr-in-15-years-vs-6-7-years-for-prior-cloud-era)
* [lowob: Raising for an AI company (Menlo Ventures data)](https://lowob.com/research/raising-for-an-ai-company/)
* [lowob RESEARCH: LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/)
* [lowob: AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
