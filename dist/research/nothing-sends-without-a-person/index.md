# Gateway 1: Nothing Sends Without a Person

Source: https://lowob.com/research/nothing-sends-without-a-person/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-24
Updated: 2026-12-23
Function: Distribution

> Summary: How to design human-in-the-loop approval for AI agents: who approves what, what to log, and how to stop review becoming a rubber stamp.

Human-in-the-loop approval means nothing an AI agent produces leaves the company until a named person approves it, and every approval is logged with who, when and what they saw. In the Build Order that rule is Gateway 1. It's a sensible first control because it limits the damage from prompt injection and from agents with too much access, gives regulated firms a record an examiner can follow, and keeps the first mistakes internal. It only works if reviewers actually check, though, so the gate needs its own measures.

Every commercial agent eventually produces something meant for someone outside the company, like a follow-up email, a proposal, a quote or a reply to a community question. The first time one of those goes out with the wrong figure, the wrong name or a claim the company can't support, the program loses the trust it needs to keep going.

The control that prevents this isn't new or sophisticated. It's a person who approves outbound work before it leaves, plus a log that records the approval, and it's simple enough to add to almost any agent design.

For the full playbook built on this principle, see [Selling AI Agents in 2027](https://lowob.com/research/selling-ai-agents-2027/).

## Why the gate is the industry's answer

**Security.** [OWASP's 2025 Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/) ranks prompt injection as the leading risk and lists excessive agency (a model with too many tools and too much permission) sixth. The two are a dangerous mix in a commercial agent that reads inbound email, holds a user's access and can send messages. The recommended mitigations are about how the system is built: keep tool scope and permissions to a minimum, require explicit approval for high-risk actions such as sending or deleting, and log every tool call with its parameters. A human gate before anything goes out puts the middle one into practice directly.

**Supervision.** In US financial services, [FINRA's 2027 oversight report](https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai), published December 7, 2026, says firms using AI agents should keep activity records detailed enough to reconstruct what the agent did. It creates no new requirement, but it does show what an examiner is likely to look for. In [Regulators Want the Chain of Decisions](https://lowob.com/research/regulators-want-the-chain-not-the-model/), **lowob** argued that what gets inspected is the sequence of evidence, approval and outcome rather than the model's internals, and a logged approval is what anchors that chain.

**Trust.** Gartner's forecast that over 40% of agentic AI projects will be canceled by the end of 2027 cites inadequate risk controls among the causes. With a visible gate, a sponsor can show the board that the first mistakes are meant to be caught internally.

## Designing the gate

The design has five parts: identity and limits, the context that goes in, past decisions that go in, the gate, and the outcome written back.

### A queue in place of an inbox

Drafts land in a queue owned by the person who's accountable for the client relationship. Each item carries the draft, the sources the agent used and a one-line reason, and the reviewer has three actions:

| Action | When | What gets logged |
| --- | --- | --- |
| Approve | The draft is correct as written | Approver, time, version sent |
| Edit and approve | The draft is close; the reviewer changes it | Approver, time, the edits made |
| Return | The draft is wrong or should not be sent | Approver, time, a short reason |

The edits and the return reasons are the most valuable data you get out of the gate. They show you where the agent is weak, and they become precedent for the next run.

### Who approves what

| Output | Approver | Notes |
| --- | --- | --- |
| Routine follow-up to an existing client | Account owner | Fast path; spot-checked weekly |
| First contact with a new prospect | Account owner | Check claims and personalization |
| Proposal or pricing | Account owner plus a second approver for non-standard terms | Discounts beyond standard need finance |
| Public post or community reply | Named communications owner | Strictest in crypto and fintech |
| Anything regulated (financial promotion, health claim) | Compliance reviewer | Existing review rules apply unchanged |

### The guardrails around the gate

- **Kill switch.** One named person can stop every agent immediately, and everyone knows who it is.
- **Spend caps.** Each agent has a usage budget with an alert well before the limit.
- **Test before change.** Any change to an agent's instructions runs against a small set of past cases before it goes live.
- **Logs with cost.** Every action is recorded with what the agent saw, what it did and what it cost.

## When the gate becomes a rubber stamp

A gate only works if reviewers verify what they approve, and the risk that they won't is well documented. In [Approval rate measures fatigue too](https://lowob.com/research/approval-rate-measures-fatigue-too/), **lowob** set out how approval rates rise when reviewers get tired, trust fluent text or see only easy cases, or when agents learn to produce safer, blander drafts. In [An Approval Without Checking Is Only a Signature](https://lowob.com/research/a-reviewer-who-does-not-verify-is-not-a-control/), it argued that an approval without verification is a signature rather than a check.

So measure the gate itself:

| Measure | How | What it tells you |
| --- | --- | --- |
| Independent spot-check | A second person reviews a random few percent of approved items blind | The real error rate behind the approval rate |
| Seeded errors | Occasionally insert a draft with a known flaw | Whether reviewers catch what they should |
| Time on item | Distribution of review times | Approvals in seconds on complex items are not reviews |
| Edit and return rates | Share of items edited or returned, by agent and task | Where the agent is weak, and whether reviewers are engaged |

Be careful how much you read into a small sample, though. If your team approves 100 drafts a week and someone rechecks 5% of them, that's five items, so it takes ten weeks to get to fifty. Even then, fifty rechecked items with no critical errors only tells you the true rate is probably [under about 6%](https://lowob.com/research/approval-rate-measures-fatigue-too/). A couple of clean weeks isn't enough to give an agent more autonomy. Recheck a bigger share while a task is new, and use seeded errors to find out sooner whether reviewers are catching things, since you know exactly how many flaws you put in.

## Raising autonomy at the gate

The gate is also where an agent earns trust. **lowob** uses [five autonomy levels](https://lowob.com/research/what-is-an-ai-autonomy-level/), from 0 to 4: answer, draft, act with approval, act and report, and act alone. When a task shows a low error rate on spot-checks for a sustained period, its autonomy can go up one level for that task only, from draft (1) to act with approval (2), or from act with approval to act and report (3) for reversible internal changes. Client-facing work stays at level 2 or below until there's strong evidence, and in regulated firms it may stay there permanently.

## Where the order bends

| Industry | What the gate must catch |
| --- | --- |
| Financial services and fintech | Financial promotions, suitability, anything a supervisor may reconstruct |
| Crypto and digital assets | Public statements that can move markets or create disclosure issues |
| Media and publishing | Brand safety and any blurring of editorial and commercial content |
| Healthcare and life sciences | Promotional claims and anything near patient data |
| Industrial distribution | Price, lead time and specification accuracy on quotes |
| Professional services | Confidential information from one client reaching another |

Illustrative example: catching a wrong figure

- **Decision:** Route every agent-drafted client email through the account owner's queue, with sources attached, and spot-check 5% of approvals weekly.
- **Reason and owner:** A draft follow-up quoted last quarter's pricing; it was caught by chance rather than by design. Owned by the head of operations.
- **What changed:** Return reasons show stale pricing as the most common error, which leads to marking price documents current or superseded in the context layer.

Illustrative: a composite of a mid-size services firm. It isn't a specific client.

## What lowob would do

- **One rule, logged.** Nothing leaves the company without a named approver and a record of what that person saw.
- **Design for three outcomes.** A reviewer can approve, edit or return, and the edits and returns are the most useful data.
- **Measure the gate.** Run spot-checks and seeded errors alongside approval rates.
- **Earn autonomy task by task.** Raise it one level at a time, on evidence.

### Gateway 1

- Every outbound action has a named approver
- Approvals, edits and returns are logged with sources and time
- A kill switch with a named owner
- Spend caps and alerts per agent
- Weekly spot-checks of approved items

## Common questions

### What is human-in-the-loop for AI agents?

It's a design in which a named person approves an agent's output before it takes effect outside the company, and the approval is logged. That limits the damage from errors and prompt injection and creates evidence for audits.

### Do AI agents need human approval?

For anything that reaches clients or the public, yes, at least until a task has a sustained record of low errors. Reversible internal changes can often just run and report afterward.

### How do you stop human review becoming a rubber stamp?

You measure it, with blind spot-checks of approved items, occasional seeded errors, time spent per item, and edit and return rates by task.

### What is excessive agency in AI?

It's an OWASP risk category for AI systems that are given more tools, permissions or autonomy than their task requires, so that a small error or manipulation can cause a damaging action.

## Sources and notes

- [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/), and [HackerOne's summary](https://www.hackerone.com/blog/owasp-top-10-llms-2025-how-genai-risks-are-evolving). Mitigation patterns via [this engineer's summary](https://dev.to/amasen/owasp-llm-top-10-what-every-engineer-building-with-ai-needs-to-know-in-2025-2gp8).
- Gartner forecast, June 2025, as reported by [Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2025/06/25/over-40-of-agentic-ai-projects-will-be-scrapped-by-2027-gartner-says).
- Supervisory expectations in financial services: [FINRA's 2027 oversight report on AI](https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai), summarized in [FINRA and AI going into 2027](https://lowob.com/research/finra-ai-guidance-2026/). [Snell & Wilmer on FINRA's 2026 report](https://www.swlaw.com/publication/finras-2026-oversight-report-signals-a-supervisory-reckoning-for-autonomous-ai/) is a law firm's stronger reading.
- The approval matrix and gate measures are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Gateway 1: Nothing Sends Without a Person. **lowob**. Published July 24, 2026, updated December 23, 2026. [https://lowob.com/research/nothing-sends-without-a-person/](https://lowob.com/research/nothing-sends-without-a-person/)

BibTeX

```
@online{lowob2026nothingsendswithoutapers,
  author  = {{lowob RESEARCH}},
  title   = {Gateway 1: Nothing Sends Without a Person},
  organization = {lowob},
  date    = {2026-07-24},
  urldate = {2026-07-24},
  url     = {https://lowob.com/research/nothing-sends-without-a-person/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how long a 5% spot-check takes to tell you anything.
- December 23, 2026: Updated the financial services section to FINRA's December 2026 oversight report, defined the autonomy levels and linked OWASP's own list.
- Jul 24, 2026: First published.

## Next move

Ask who would notice, today, if an agent sent a client the wrong figure. If the answer is "the client", put the gate in before you build the next agent.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
