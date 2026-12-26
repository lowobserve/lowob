# Build vs Buy AI Agents: A Decision Guide for Mid-Size Firms

Source: https://lowob.com/research/build-vs-buy-ai-agents/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-24
Updated: 2026-12-23
Function: Strategy

> Summary: Most firms now buy AI rather than build it. For a mid-size firm, buy the agent and the wiring, and own the record of decisions and outcomes it produces.

Buying an AI agent means paying a vendor for a packaged product that does a defined job. Building one means assembling models, tools and orchestration code yourself. For most firms of 20 to 500 people the answer is to buy or configure the agent, and to own the part no vendor can supply: the record of what was decided, by whom, and what happened next.

The Build Order, end to end.

## What the options really are

There are really three choices inside "build or buy". A mid-size firm rarely writes its own model, so building means building the agent around someone else's.

**Buy** a packaged agent from a specialist vendor: an AI SDR, a support agent, a meeting-notes agent. The vendor owns the logic, the prompts and the integrations.

**Configure** an agent inside a platform you already pay for, like your CRM, your productivity suite or your support desk. You set the goals, tools and limits, and the platform runs it.

**Build** on a model API and an agent framework, with your own code for tools, memory and guardrails. You own everything, including the maintenance.

|  | Buy | Configure | Build |
| --- | --- | --- | --- |
| Time to first use | Fastest | Fast, if the platform fits | Slowest |
| Upfront cost | Low; subscription | Low to medium; platform add-on | High; engineering time |
| Running cost | Per seat, usage or outcome | Platform pricing, often usage | Model tokens, hosting, staff |
| Fit to your process | Vendor's process | Platform's limits | Exactly yours |
| Who maintains it | Vendor | Vendor and your admin | You |
| Data and record ownership | Contract-dependent | Usually inside your platform | Yours |
| Main risk | Vendor lock-in, agent washing | Platform ceiling | Cost overrun, key-person risk |

## What the evidence says

The market has moved toward buying. Menlo Ventures, an investor in AI companies, found the purchased share of enterprise AI use cases rose from 53% to 76% between 2024 and 2025. MIT NANDA's 2025 report, [The GenAI Divide](https://webberwentzel.com/News/Documents/2025/MIT1757411281972.pdf), points the same way. It drew on 52 interviews, 153 survey responses and more than 300 public AI initiatives, and found partnerships and vendor tools reached deployment about twice as often as internal builds. That's a small sample of self-reported results, so take it as a sign and not proof.

Buying isn't safe by default, though. In June 2025 Gartner estimated that only about 130 of the thousands of vendors selling agentic AI are real, which means many products sold as agents are chatbots or fixed workflows (see [What is agent washing?](https://lowob.com/research/what-is-agent-washing/)). It also predicted that more than 40% of agentic AI projects will be canceled by the end of 2027 ([Reuters](https://www.thestar.com.my/tech/tech-news/2025/06/25/over-40-of-agentic-ai-projects-will-be-scrapped-by-2027-gartner-says)). That forecast doesn't separate bought projects from built ones, and analyst Anushree Verma described most current projects as "early stage experiments or proofs of concept."

At this size, building only makes sense in a few cases, which are when the process is a genuine differentiator, when no vendor reaches the systems involved, or when regulators require control a vendor can't document. Even then, OpenAI's guide to building agents recommends human oversight for high-risk actions and limits on retries, and as the builder you'd have to engineer and maintain both.

## Decision checklist

Answer each question for one specific job, not for "AI agents" in general.

| Question | If yes, lean toward |
| --- | --- |
| Does a vendor already do this exact job for firms like yours? | Buy |
| Does a platform you already pay for offer an agent that reaches the right systems? | Configure |
| Is the process how you win against competitors? | Build, or configure deeply |
| Do you have an engineer who can own it for two years after it ships? | Build is possible |
| Would losing the vendor lose your decision history? | Fix the contract, or do not buy |
| Can you export runs, approvals and outcomes in a usable format? | Required for any option |
| Is the job client-facing or hard to check? | Start at draft level whichever you choose |

## The lowob view

**lowob**'s rule is rent the wiring, own the record. In **lowob**'s company brain loop (your data, the connections to it, the decision record, reasoning and learning), a bought agent supplies reasoning and usually some wiring, and those are improving fast and are cheaper to rent than to build. The record is different. It holds each decision with its reason, owner, status and expected outcome, and the learning step writes the result back. It's specific to your firm and builds up value over years, and it's what you lose if a vendor holds it.

So the test for buying is less about features and more about how you'd get out. Before you sign, confirm that you can export every run, approval and outcome, that the agent's credentials are scoped to named systems, and that outcomes can be written back to a record you control. The size-by-size version of this argument is in [Buy context, own judgment](https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/).

Whatever you choose, set the autonomy dial separately from the purchase. [The dial](https://lowob.com/research/what-is-an-ai-autonomy-level/) has five levels, which are 0 (answer), 1 (draft), 2 (act with approval), 3 (act and report) and 4 (act alone). A bought agent that can send email should still start at draft, with a person doing the sending.

## What lowob would do

- **There are three options.** Buy a packaged agent, configure one on your platform, or build on a framework.
- **Most mid-size firms should buy or configure.** Survey evidence favors vendor and partner routes over internal builds.
- **Own the record whichever you choose.** Decisions, approvals and outcomes must be exportable and yours.
- **Autonomy is a separate decision.** Start every agent at draft level until the record shows it can go further.

## Common questions

### Should a small or mid-size company build or buy AI agents?

Usually buy or configure. It's worth building when the process is a true differentiator, when no vendor reaches the systems involved or when a regulator requires control a vendor can't document, and in each case you need an engineer who can maintain it for years.

### What is the success rate of building AI in-house versus buying?

MIT NANDA reported in 2025 that vendor and partnership tools reached deployment about 67% of the time, against about 33% for internal builds. It is one study with its own definition of success.

### What should I check before buying an AI agent?

Check which systems it can write to, which actions need approval and whether you can export runs and outcomes. It's also worth seeing whether the vendor's demo shows real decision-making or just a fixed workflow.

## Sources and notes

- [Menlo Ventures, 2025: The state of generative AI in the enterprise](https://menlovc.com/perspective/2025-the-state-of-generative-AI-in-the-enterprise/), December 9, 2025. Survey by an AI investor; 495 US respondents, self-reported.
- [Fortune via Yahoo Finance, MIT report: 95% of generative AI pilots at companies are failing](https://finance.yahoo.com/news/mit-report-95-generative-ai-105412686.html), August 18, 2025. News report of MIT NANDA research; success definitions are the authors' own.
- [Reuters via The Star, Over 40% of agentic AI projects will be scrapped by 2027, Gartner says](https://www.thestar.com.my/tech/tech-news/2025/06/25/over-40-of-agentic-ai-projects-will-be-scrapped-by-2027-gartner-says), June 25, 2025. News report of an analyst prediction, with no measured outcome.
- [OpenAI, A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), 2025. Vendor guide; guardrail and human-oversight patterns for builders.
- "Rent the wiring, own the record" and the autonomy dial are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Build vs Buy AI Agents: A Decision Guide for Mid-Size Firms. **lowob**. Published October 24, 2026, updated December 23, 2026. [https://lowob.com/research/build-vs-buy-ai-agents/](https://lowob.com/research/build-vs-buy-ai-agents/)

BibTeX

```
@online{lowob2026buildvsbuyaiagents,
  author  = {{lowob RESEARCH}},
  title   = {Build vs Buy AI Agents: A Decision Guide for Mid-Size Firms},
  organization = {lowob},
  date    = {2026-10-24},
  urldate = {2026-10-24},
  url     = {https://lowob.com/research/build-vs-buy-ai-agents/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the sample size of the MIT NANDA study to the report's own figures.
- December 23, 2026: Corrected the MIT NANDA success rate for internal builds to about 33%, and added the date and the 40% figure to Gartner's forecast.
- Oct 24, 2026: First published.

## Next move

Pick the one agent you're closest to buying and ask the vendor for a sample export of a week's runs, approvals and outcomes. If they can't produce one, treat that as your answer.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
