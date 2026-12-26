# How to Choose an AI Agent Platform: A Buyer's Checklist

Source: https://lowob.com/research/how-to-choose-an-ai-agent-platform/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Strategy

> Summary: A buyer's checklist for choosing an AI agent platform: what it decides, connectors, permissions, approvals, replayable runs, measured reliability and run cost.

Choose an AI agent platform by testing it on your own tasks against six things: what it decides, which systems it connects to, how it limits permissions, how humans approve actions, what each run costs and whether you can replay a run. Ask for measured success rates on work like yours, repeated over several trials. If a vendor can't show you one complete run, the platform isn't ready for client-facing work.

This checklist is for owners, operations leads and revenue leaders who are choosing where their company's agents will run. It uses the definition from the hub piece, [What Is an AI Agent?](https://lowob.com/research/what-is-an-ai-agent/), where an agent is a model working in a loop toward a goal, acting through tools within limits, and the platform is what sets those tools and limits.

## What is an AI agent platform?

An AI agent platform is software for building, running and governing agents: it supplies model access, connectors to company systems, the loop that runs the agent, permissions, approval steps and logs.

They come in four forms. You might already be paying for agents built into your CRM, support desk or productivity suite. There are packaged agents from specialist vendors that do one job, general agent builders that let staff configure agents without code, and developer frameworks that engineers build on directly, which are compared in [Top 5 Agent Frameworks for Production](https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/). If you're a firm of 20 to 500 people, the first two are usually where you start.

## What should you check before choosing an AI agent platform?

Put these twelve questions to every vendor in writing. A genuine answer will name specifics, while a weak one leans on adjectives. If you only have time for four, ask about decisions, approval, replay and reliability, because those are built into the product, while cost caps, data terms and exit terms are things you can often negotiate into the contract.

| Area | Question to ask | What good looks like | Evidence to request |
| --- | --- | --- | --- |
| Decisions | What does the agent decide for itself? | Names choices: which tool, which record, when to stop | A run log showing those choices |
| Goal and stop | How are a goal and stop condition set? | Step limit, spend cap or defined done state | Configuration screen |
| Connectors | Which of our systems can it read and write, and through what standard? | Native connectors plus an open standard such as MCP | Connector list for your stack |
| Identity | Does each agent run as its own identity? | A registered agent identity, separate from any person's login or admin key | Admin console view |
| Permissions | Can access be limited per agent and per action? | Least privilege, scoped tools, read-only modes | Permission model documentation |
| Approval | Which actions can require a named person's approval? | Configurable gate per action type, approvals logged | A logged approval record |
| Replay | Can we replay one complete run? | Shows inputs, steps, tool calls, outputs and approver | A live replay of a real run |
| Reliability | What is its success rate on tasks like ours? | A rate on a defined sample, repeated, with the grading method | Evaluation results in place of a demo |
| Untrusted input | How does it handle instructions hidden in inbound content? | Separates reading from acting; named injection controls | Security documentation |
| Cost | What does one run cost, and can we cap it? | Per-run cost visible; budgets per agent | Usage report from a pilot |
| Data | Where is our data processed and retained, and is it used for training? | Clear terms, a data processing agreement, regional options | Contract and DPA |
| Exit | Can we take our prompts, logs and records with us? | Export in open formats | Export sample |

### Decisions, goals and connectors

The first question filters out most mislabelled products, because if the answer is "nothing", what you're looking at is automation. That may be exactly what you need, but it should be priced and tested as automation. Gartner estimated in June 2025 that only about 130 of the thousands of vendors making agentic claims offered genuine agentic capability, and the explainer [What Is Agent Washing?](https://lowob.com/research/what-is-agent-washing/) covers how to test for it.

For connectors, look for platforms that support open standards. The Linux Foundation announced the Agentic AI Foundation on December 9, 2025 with the Model Context Protocol, contributed by Anthropic, as a founding project, citing more than 10,000 published MCP servers. If a connector is built to an open standard, you're less likely to get locked to one vendor.

### Identity, permissions and approval

These three rows carry most of the risk. OWASP's LLM06:2025 entry defines excessive agency as damaging actions taken in response to unexpected, ambiguous or manipulated model outputs. Its prevention list includes minimizing tools and permissions, requiring user approval for high-impact operations and enforcing authorization in downstream systems rather than relying on the model, and OWASP's prompt injection entry says it's unclear whether fool-proof prevention exists. So a platform should let you keep agents that read untrusted content away from actions that send or pay.

Buyers are right to be cautious here. In Gartner's 2025 survey, 74% of IT application leaders believed AI agents represent a new attack vector, and only 13% strongly agreed they had the right governance structures. KPMG's Q3 2026 survey found that 49% of US leaders at $1 billion-plus firms had defined high-risk use cases where agents can't make autonomous decisions. [Nothing Sends Without a Person](https://lowob.com/research/nothing-sends-without-a-person/) explains how to set up the approval step.

## How do you test an AI agent platform before you sign?

Run it on a fixed sample of your own tasks, several times each, and grade the results against a written standard. One successful demo doesn't tell you much about the hundredth run.

Independent measurements show why. METR's research found 80% time horizons roughly five times shorter than 50% horizons, and lower performance on messier tasks. On Salesforce AI Research's CRMArena-Pro benchmark, leading agents scored about 58% on single-turn business tasks and about 35% when the task ran over several turns. So put multi-step tasks, messy inputs and at least one case designed to fail into your pilot. The guide [How to Evaluate an AI Agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/) sets out graders and metrics.

The repeat runs matter more than they look. If an agent gets a task right 90% of the time, the chance of five clean runs in a row is 0.9 multiplied by itself five times, or about 59%, so roughly four times in ten you'd see at least one failure. If the agent's work goes straight to a client, judge it on that second number. If a person checks every output first, the 90% is fairer, and what you want to know is how long the checking takes.

| Pilot step | What to record |
| --- | --- |
| Pick one frequent, checkable task | The baseline time and error rate today |
| Run the same tasks repeatedly | Success on every trial, including the worst one |
| Include messy and adversarial inputs | What it did with a hidden instruction or a stale record |
| Keep it at draft level | Every output reviewed by a named person |
| Review cost per run weekly | Tokens or credits consumed, and retries |

## Should you buy an agent platform or build on a framework?

Buy or configure first, unless agents are your product. McKinsey's 2026 survey found 32% of respondents had decided against buying at least one software product or feature because they could build it in-house with agentic coding tools, so building is more practical than it was, but you're still left owning maintenance, evaluation and security.

Menlo Ventures, an investor in AI companies, reported in November 2026 that model capability, not price, was proving to be the decisive competitive advantage among model providers. If you're buying, that's a good argument for a platform that lets you change the underlying model without rebuilding. The decision guide [Build vs Buy AI Agents](https://lowob.com/research/build-vs-buy-ai-agents/) covers the trade-offs.

## What does an AI agent platform cost to run?

Running cost depends on usage more than license. McKinsey found about 20% of respondents saying AI operating costs, including tokens, had constrained their AI use, and KPMG found 43% of large US firms using usage or token budgets. List price doesn't tell you much, so ask for the per-run cost from the pilot. The pricing guide [How Much Does an AI Agent Cost?](https://lowob.com/research/how-much-does-an-ai-agent-cost/) and the pillar [Seats, Usage or Outcomes](https://lowob.com/research/seats-usage-or-outcomes/) cover the pricing models.

## What lowob would do

- **Start with what you own.** Gartner predicted in August 2025 that 40% of enterprise apps would feature task-specific agents by 2026, so check what your CRM or productivity suite already includes.
- **Ask what it decides.** If the answer is nothing, buy and price it as automation.
- **Insist on replay and approval.** If you can't replay a run, you can't show a client what the agent did or why.
- **Test repeatedly on your own tasks.** Getting it right on every trial matters more than the best demo.

## Common questions

### How do I choose an AI agent platform?

Test it on your own tasks and ask twelve questions: what it decides, how goals and stops are set, which systems it connects to, whether agents have their own identity, how permissions and approvals work, whether you can replay a run, its measured success rate, how it handles untrusted input, cost per run, data terms and exit options.

### What features should an AI agent platform have?

At minimum: connectors to your systems through an open standard such as MCP, a separate identity for each agent, per-agent permissions, configurable human approval for high-impact actions, complete logs you can replay, cost caps and an evaluation tool for testing on your own tasks. OWASP's 2025 guidance supports the permission and approval requirements.

### Should I build or buy an AI agent?

If you're a firm of 20 to 500 people, you should most likely buy or configure an agent on a platform you already use, unless agents are your product. McKinsey's 2026 survey found 32% of respondents had decided against buying at least one software product or feature because they could build it with agentic coding tools, but if you build, you own the maintenance, evaluation and security.

### How do I test an AI agent before buying?

Run it on a fixed sample of your own real tasks, several times each, with a written grading standard. Include multi-step tasks and messy or adversarial inputs, keep outputs at draft level and record cost per run. Benchmarks such as CRMArena-Pro show success falling from about 58% on single-turn tasks to about 35% on multi-turn tasks.

## In the news

- November 19, 2026 · NBC Bay Area on the first day of trading [Anthropic Goes Public at $83 a Share. What AI Buyers Should Check Now](https://lowob.com/news/anthropic-ipo-ai-vendor-diligence/) Anthropic priced its IPO at $83 and began trading on Nasdaq as ANT. Filings help diligence; buyers still need capacity, pricing and switching terms.
- September 24, 2026 · KPMG [KPMG Q3 2026 AI Pulse survey](https://lowob.com/news/#2026-09-24-kpmg-q3-2026-ai-pulse-survey) Large-company leaders on agent deployment. Useful as a benchmark for how far peers have actually got.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources and notes

- [Gartner, 40% of enterprise apps will feature task-specific AI agents by 2026](https://gartner.com/en/newsroom/press-releases/2025-08-26-gartner-predicts-40-percent-of-enterprise-apps-will-feature-task-specific-ai-agents-by-2026-up-from-less-than-5-percent-in-2025), August 26, 2025. Analyst prediction.
- [Gartner, survey of IT application leaders on AI agents](https://www.gartner.com/en/newsroom/press-releases/2025-09-30-gartner-survey-finds-just-15-percent-of-it-application-leaders-are-considering-piloting-or-deploying-fully-autonomous-ai-agents), September 30, 2025. Analyst survey of 360 leaders, May to June 2025.
- Gartner on agent washing, as reported by [Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2025/06/25/over-40-of-agentic-ai-projects-will-be-scrapped-by-2027-gartner-says), June 25, 2025. Secondary report.
- [OWASP, LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) and [LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/). Community security standard; general controls, with no product tests.
- [Linux Foundation, Formation of the Agentic AI Foundation](https://linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation), December 9, 2025. Foundation press release.
- [McKinsey, The state of AI in 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai), August 25, 2026. Consultancy survey of 1,719 respondents; self-reported.
- [KPMG, Q3 2026 AI Pulse](https://kpmg.com/us/en/media/news/q3-ai-pulse-2026.html), September 24, 2026. Consultancy survey of 314 US leaders at $1bn+ firms.
- [Menlo Ventures, 2026: The State of Enterprise AI](https://menlovc.com/wp-content/uploads/2026/11/menlo_ventures_enterprise_ai_report-2026-110326.pdf), November 3, 2026. Investor research; Menlo invests in AI companies.
- [Kwa et al. (METR), Measuring AI Ability to Complete Long Software Tasks](https://arxiv.org/abs/2503.14499), version 4, July 10, 2026, and [Huang et al., CRMArena-Pro](https://arxiv.org/abs/2505.18878), May 2025. Independent evaluator and a Salesforce AI Research benchmark.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Choose an AI Agent Platform: A Buyer's Checklist. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-choose-an-ai-agent-platform/](https://lowob.com/research/how-to-choose-an-ai-agent-platform/)

BibTeX

```
@online{lowob2026howtochooseanaiagentplat,
  author  = {{lowob RESEARCH}},
  title   = {How to Choose an AI Agent Platform: A Buyer's Checklist},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-11-16},
  url     = {https://lowob.com/research/how-to-choose-an-ai-agent-platform/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added what repeated test runs reveal about reliability, and which four questions to ask first.
- December 23, 2026: Corrected McKinsey's 32% figure, which covers software products or features, and removed a past event.
- Nov 16, 2026: First published.

## Next move

This week, send the twelve-question table to the two vendors on your shortlist and ask each for one live replay of a real run, then compare their answers side by side before any pilot starts.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
