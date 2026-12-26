# Margins and the Cost to Serve: How Agent Companies Should Show Gross Margin to Investors

Source: https://lowob.com/research/agentic-company-margins-cost-to-serve/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: How AI agent companies should calculate and present gross margin in 2027: what goes in cost of revenue, cost per task, the levers, credits, and benchmarks.

**Investors judge an agent company's gross margin after every delivery cost (model inference, tools, human review, monitoring and hosting) and compare it with benchmarks: ICONIQ puts the average AI product at 45% in 2025, rising to a projected 59% in 2027, while three listed AI software companies range from 27% to 83%.** What earns you credit is a cost per task that's falling for reasons you can name, shown at list price with credits separated out.

**IN SHORT:** Agents cost money every time they run, so margins vary a lot. Count human review and monitoring in cost of revenue, show cost per task by component every month, and explain each change. Routing, caching, shorter work, batching and less review all bring the cost down, and falling model prices help but aren't a plan. Show that you can switch models, and never put credits in the headline margin.

**Note.** This is operating guidance, not investment, legal or tax advice. **lowob** advises on narrative, metrics and readiness; it doesn't arrange, value or negotiate rounds.

**What this means for 2027:** Investors will compare your gross margin with public filings and survey benchmarks, and they'll want it calculated after every cost of delivering the agent, including human review. A margin that's improving because cost per task is falling, for reasons you can name as the founder, is worth more than a high margin today that depends on credits.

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

Because every task costs money to run, and agents run many steps per task. A traditional SaaS product costs about the same to serve when a customer uses it more, but an agent costs more with every request, since each one calls a model, often several times, plus tools, retrieval and sometimes a person who reviews the result. Investors who are used to SaaS license margins of [80% to 85%](https://lowob.com/research/ai-gross-margin-explained/) now see AI companies with margins spread across a much wider range.

You can see the spread in the public numbers. In their latest 2026 quarters, Palantir reported a GAAP gross margin of 83.4%, SoundHound 34.1% and C3 AI 27%, and Anthropic's prospectus showed compute and infrastructure at 57% of revenue (reported as an operating line, not a gross margin). ICONIQ's survey put the average AI product at 45% in 2025, with 53% projected for 2026 and 59% for 2027. **lowob** covers those filings in [AI gross margins from public filings](https://lowob.com/research/ai-gross-margins-public-filings/).

![Ranked chart of gross margins: Palantir 83.4% GAAP in Q3 2026, AI Pacesetters 55% median, AI product average 45% in 2025, SoundHound 34.1% GAAP, and C3 AI 27% GAAP.](https://lowob.com/research/agentic-company-margins-cost-to-serve/chart-margins.svg)

The spread follows the business model. If inference is a small part of what the customer pays for, margins look like SaaS. If every unit of revenue sets off model calls and human review, they look more like a services business until the company drives the cost down.

## What belongs in cost of revenue for an agent company?

It's everything it takes to deliver the agent's work to the customer. Include all of it from the start, because if you leave things out, investors will recalculate it.

| Cost | Examples | Often left out? |
| --- | --- | --- |
| Model inference | Tokens for every model call, including retries and failed attempts | Retries and failures |
| Tools and retrieval | Search, databases, third-party APIs the agent calls, vector storage | Third-party API fees |
| Human review | People who approve, correct or sample the agent's outputs for customers | Often, and investors always ask |
| Monitoring and evaluation | Observability, eval runs, logging, retention | Usually |
| Hosting | Application hosting, queues, storage | Rarely |
| Customer support and onboarding | Support for production customers, setup included in the price | Sometimes moved to operating expense |
| Payment and marketplace fees | Card fees, cloud marketplace fees | Marketplace fees |

Human review changes the picture more than any other item. If your agent drafts and someone on your own staff approves, you're partly running a service. That can be the right design for trust (see [The trust tax](https://lowob.com/research/selling-ai-agents-trust-and-security/)), but its cost belongs in cost of revenue, and investors will want to see it fall as approval rates rise and more workflows move to automatic sending.

Monitoring is the one most often missed. The [**lowob** LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) priced six tools on one agent workload, and at 600,000 agent runs a month the bill ranged from $174 to $4,816 depending on the tool, so the most expensive one works out to about 0.8 cents a run.

## How should you show cost per task?

Show it as a monthly series, broken into its parts, with the changes that moved it. A single cost-per-task number doesn't say much, but a trend with reasons behind it does. The illustration below lays out the structure for an agent priced at $1.00 a task.

![Illustrative waterfall for an agent priced at $1.00 a task: $0.22 of model cost, $0.06 of tools and retrieval, $0.11 of human review and $0.03 of monitoring leave a $0.58 margin.](https://lowob.com/research/agentic-company-margins-cost-to-serve/chart-task.svg)

For each month, show cost per task by component and note what changed, such as "moved simple requests to a smaller model," "added prompt caching," or "approval rate passed 90% on billing questions, review moved to sampling." To an investor, that reads like an operating team that understands its own economics.

You can use the illustration to see which lever is worth pulling first. The $1.00 task costs $0.42 to deliver, with $0.22 of model calls, $0.06 of tools and retrieval, $0.11 of human review and $0.03 of monitoring, so the margin is 58%. Halve the model cost and it goes to 69%. Halve the human review instead and it's about 64%, and if you do both you're at about 75%. Halving the monitoring bill gets you less than two points, so in this example it isn't where to start. Run the same sums on your own components, because in a product with heavy review the order can flip.

## What actually lowers the cost to serve?

The levers are well known, and investors will ask which ones you've pulled.

1. **Routing.** Send simple requests to smaller, cheaper models and save the frontier model for the hard ones. How much it saves depends on how much of your traffic is simple, so measure that share first.
2. **Caching.** Cache the context you repeat (instructions, knowledge, tool definitions) so you aren't paying for it on every call.
3. **Shorter work.** Trim prompts, cut steps you don't need and stop loops early. Agents that call tools in long chains can spend a lot of tokens on steps that don't change the result.
4. **Batching.** If work doesn't need an immediate answer, run it in batch, where providers often price it lower.
5. **Less review.** Where a category's approval rate stays consistently high, move it from approval to sampling.
6. **Falling prices.** Epoch AI estimates the cost of a given level of AI performance has fallen about 47% a quarter, or roughly 13-fold a year, though it says the figures shouldn't be read as exact and the drop slows as a capability gets older. That helps, but Bessemer noted that margin expansion at AI companies has lagged the pace of model cost declines, because companies spend the savings on more capability rather than keeping them as margin.

That last point is worth saying out loud to investors. "Model prices will fall" isn't a margin plan, while "We will pass some of the decline to customers, keep some, and here is the split" is one.

## How does model choice affect the margin story?

It affects it directly, since a company tied to one provider is exposed to that provider's prices, rate limits and roadmap. Menlo Ventures' [November 2026 report](https://lowob.com/research/raising-for-an-ai-company/) found Anthropic's share of enterprise API spend rose from 40% to 55% in a year, OpenAI's from 27% to 31%, and Google's fell from 21% to 9%. Menlo invests in AI companies and runs a fund with Anthropic, so weigh that figure with it in mind. With shares moving that fast, this year's cheapest or best model may not be next year's. Investors want to see that you can switch, and ideally that you already have, which means a routing layer, evaluations that compare models on your own tasks, and contracts that don't lock you to one provider. **lowob** covers routing in [What is an LLM gateway?](https://lowob.com/research/what-is-an-llm-gateway/)

## How should cloud and model credits appear?

Show them as a temporary cost reduction with an end date, and never in the headline margin. Credits from cloud providers and model labs are valuable runway for an agent company, and most investors expect you to use them. But a gross margin calculated with credits isn't the margin your business will have, so show the margin with credits, the margin at list price and the date the credits run out. Investors will calculate the list-price one anyway.

In the $1.00 example above, credits that cover the whole model bill would make the margin read 80%. Nothing about the task got cheaper, though, and it goes back to 58% when the credits run out.

## How does pricing connect to margin?

Through the unit you charge for. If cost scales with tasks and price scales with seats, heavy users destroy the margin, but if price scales with tasks, outcomes or volume, margin holds as usage grows. KeyBanc's 2026 survey of software companies found AI had hurt gross margin at 16 of 56, had no effect at 22 and improved it at 18, and **lowob**'s view is that much of the difference comes down to whether pricing moved to match the new cost structure. [Pricing an agent the buyer can model](https://lowob.com/research/selling-ai-agents-pricing/) covers the pricing side, and the [**lowob** AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/) works the numbers.

## What margin story do investors want to hear?

Investors want four things, in this order.

1. The current gross margin after every delivery cost, at list price, with credits shown separately.
2. The trend over at least six months, with cost per task by component.
3. The levers you've already pulled and what each one did.
4. A target margin at scale, with the assumptions behind it, set against public benchmarks such as the 45% to 59% ICONIQ range and the listed companies above.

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

It varies a lot. ICONIQ found an average of 45% for AI products in 2025 and projects 53% for 2026 and 59% for 2027. Bessemer found about 60% for efficient fast growers and about 25% for the fastest growers. Listed AI software companies reported 27% to 83% in 2026.

### What costs go into an AI agent company's cost of revenue?

Model inference including retries, tools and retrieval, human review of outputs, monitoring and evaluation, hosting, support for production customers, and payment or marketplace fees.

### How can an AI agent company improve gross margin?

Route simple requests to smaller models, cache repeated context, shorten agent workflows, batch non-urgent work, reduce human review where approval rates are high, and price on a unit that scales with cost.

### Should cloud credits be included in gross margin?

Not in the headline number. Show margin with credits, margin at list price, and when the credits expire, since investors will calculate the list-price margin anyway.

## Sources

- [**lowob**: AI gross margins from public filings (company filings and ICONIQ)](https://lowob.com/research/ai-gross-margins-public-filings/)
- [Bessemer: The State of AI 2025](https://www.bvp.com/atlas/the-state-of-ai-2025)
- [Epoch AI: The plunging price of thought](https://epoch.ai/publications/the-plunging-price-of-thought)
- [McKinsey: The state of AI in 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)
- [SaaStr: KeyBanc 2026 AI x software survey](https://saastr.com/keybancs-2026-ai-x-software-survey-24-growth-only-6-at-the-rule-of-40-and-43-of-vendors-watching-customers-vibe-code-their-product)
- [SaaStr: ICONIQ Pacesetter Index](https://saastr.com/whats-truly-great-now-in-b2b-ai-per-iconiq-115-growth-at-100m-55-gross-margins-and-655k-in-revenue-per-employee)
- [TBPN digest: Bessemer on margin expansion lagging cost declines](https://tbpn-digest.vercel.app/story/2025-08-13/bessemers-talia-goldberg-top-ai-companies-reaching-100m-arr-in-15-years-vs-6-7-years-for-prior-cloud-era)
- [**lowob**: Raising for an AI company (Menlo Ventures data)](https://lowob.com/research/raising-for-an-ai-company/)
- [Menlo Ventures: 2026 State of Enterprise AI](https://menlovc.com/wp-content/uploads/2026/11/menlo_ventures_enterprise_ai_report-2026-110326.pdf), November 3, 2026. Survey of nearly 400 US enterprise decision makers, September 2026. Menlo invests in AI companies
- [**lowob** RESEARCH: LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/)
- [**lowob**: AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of what each cost lever, and credits, do to the margin on a $1.00 task.
- December 23, 2026: Added sources for the SaaS margin and Menlo Ventures figures, and Epoch AI's own caveat on falling prices.
- Dec 9, 2026: Published.
