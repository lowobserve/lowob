# What Is an AI Agent, and Where Does It Fit in the Brain?

Source: https://lowob.com/research/what-is-an-ai-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-06-05
Updated: 2026-12-23
Function: Strategy

> Summary: A working definition of an AI agent, what the evidence says agents can and cannot do in late 2026, and the five places they connect to a company's brain.

An AI agent is a model working in a loop toward a goal: it picks its next step, acts through tools, checks the result and repeats until it's done or a limit stops it. In a company it fits between what the business knows and what it sends out: it reads the record, prepares or takes an action, and a named person approves anything that leaves the building. Agents are improving fast. In November 2026 the testing group METR estimated the best could handle technical tasks worth up to 27 hours of expert work, but that means succeeding about half the time, which is why most agents at work still hand back to a person.

The word "agent" now covers almost everything sold with a model inside it. A chat window that answers questions, a workflow that runs the same five steps every night, and a system that decides its own next move while holding a user's email permissions are routinely marketed under the same label. Gartner has a name for the practice, "agent washing", and in mid-2025 it estimated that only about 130 of the thousands of vendors making agentic claims offered genuine agentic capability.

The confusion matters because the label decides what gets bought, what gets approved and who's accountable when something goes wrong. A chat assistant can give you a wrong answer, but an agent can take a wrong action, confidently, with real permissions. Here you'll get a working definition, what the evidence says agents can do today, and how they connect to what this series calls the enterprise brain, meaning your company's systems, its record of what it decided and why, and the approvals and feedback around them.

## A working definition of an AI agent

An AI agent is a model working in a loop toward a goal. It decides what to do next, uses tools to act, observes the result, and repeats until the goal is met or a limit stops it.

The loop itself is becoming a commodity, as [the piece on giving an agent good context](https://lowob.com/research/a-loop-with-good-context/) explains. The frameworks that run it are converging and the protocols that connect it to tools are standardizing. What separates a useful agent from a risky one is everything around the loop, and five components define it:

1. **Goal.** A statement of what done looks like and when to stop: "a two-page brief for Tuesday's meeting", "every deal with no activity in 30 days flagged", "a draft quote for this request using the current price book".
2. **Loop.** Reason about the next step, act, observe, decide again. This is the defining feature. A script follows a fixed path, while an agent chooses its own.
3. **Tools.** The actions available to it: search the CRM, read an inbox, query a database, draft an email, update a record, call another agent.
4. **Context.** What it can see before and during the task: documents, data, shared definitions and, most often missing, the company's past decisions on similar cases.
5. **Limits.** What it may touch, what it may spend, which actions need human approval, and when it must stop and ask.

### Three things sold as agents

|  | Chat assistant | Workflow automation | AI agent |
| --- | --- | --- | --- |
| Who chooses the next step | The person | The designer, in advance | The model, within limits |
| Acts on company systems | Rarely | Yes, in fixed ways | Yes, in ways it selects |
| Typical failure | A wrong or invented answer | Breaks when inputs change | A wrong action, taken confidently |
| Best suited to | Questions, drafts, analysis | Stable, repeatable steps | Varied tasks with a clear goal |
| Main control | Reader judgment | Testing the workflow | Permissions, approval gates, logs |

Gartner's own guidance draws the same line. Many use cases positioned as agentic don't need agentic implementations, and automation is still the better tool for routine, stable workflows. If a product is labeled an agent, a useful test is to ask what it decides for itself. If the answer is nothing, it's automation, and you should buy, test and price it that way.

### Autonomy is a dial you can turn up or down

The more useful question is how much an agent may do without a person, and this series uses a five-level scale for that.

Autonomy is a dial you can turn up or down. Client-facing work stays at level 2 or below until there is evidence to move it.

| Level | What the agent does | Commercial example |
| --- | --- | --- |
| 0. Answer | Responds to a question | "What did we propose to this client last year?" |
| 1. Draft | Prepares work for a person to review | A meeting brief; a follow-up email waiting in a queue |
| 2. Act with approval | Takes an action once a named person approves | Updates deal stages after a manager signs off |
| 3. Act and report | Acts within fixed bounds, then reports | Tags lead sources overnight and sends a summary |
| 4. Act alone | Acts with no review inside hard limits | Rare in commercial work, and rarely wise today |

**lowob**'s advice is to start at level 1 and move one task at a time, and to keep anything that reaches a client at level 2 or below until there's evidence to move it.

## What AI agents can do now

As of 2026, two things are true. Agents are improving fast, and they still can't be left alone with most business work.

### Capability: long tasks, but at uneven reliability

The most cited independent measure is METR's task-completion time horizon. METR estimates how long a task takes a human expert, then finds the length of task where an agent succeeds a given share of the time. Its January 2026 suite (Time Horizon 1.1) expanded to 228 tasks across software engineering, machine learning and cybersecurity, and 31 of those are estimated at eight or more human hours.

| Measure | What was reported | Source |
| --- | --- | --- |
| Best model in January 2026 | Claude Opus 4.5 at about 320 minutes (5.3 hours) of expert work at a 50% success rate; the likely range is wide, 170 to 729 minutes | [METR, January 29, 2026](https://metr.org/blog/2026-01-29-time-horizon-1-1/) |
| Best models in November 2026 | Up to 27 hours, on the tasks in METR's newer suite (TH2) whose answers can be checked | [METR, November 20, 2026](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) |
| Trend | Time horizon doubling about every 3.6 months, with a likely range of 2.1 to 4.9 months | [METR, November 20, 2026](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) |
| At 80% success | Horizons roughly five times shorter than at 50% | [METR's original study, March 2025](https://arxiv.org/abs/2503.14499) |

If you're reading this for a business, two points matter. The gap between 50% and 80% is large, because a task an agent only completes half the time is really a draft. Nobody can delegate on those odds, so plan around the shorter number. If the March 2025 ratio still holds, 27 hours at 50% is closer to five hours at 80%, though that's rough arithmetic across two studies and not a METR figure. These are also well-specified technical tasks with checkable answers. Commercial work is messier, with vaguer goals, incomplete data and success that gets judged weeks later.

The top figures are also rough. METR says its older suite is unreliable above 16 hours, and most task lengths in the newer one are researchers' estimates rather than timed human runs.

### Adoption: broad, but mostly supervised

Surveys agree that agents are now common in large companies, but they disagree on how deep that goes.

| Source | Sample | Finding |
| --- | --- | --- |
| Zapier, 2026 | Enterprise leaders | 71% report agents in production, up from 40% in 2025; most agents still need a person to finish the job |
| Mayfield CXO Survey, 2026 | 266 IT and innovation leaders, Fortune 2000 | 42% in production; 72% in production or pilot |
| ChapsVision / Sinequa, 2026 | 740 executives at $1bn+ companies | 51% report agents in live production, but most deployments are assistive rather than agentic |
| Anthropic enterprise survey, 2026 | Enterprises building agents | Nearly 90% use AI in software development; 86% deploy agents for production code |
| Gartner forecast | Analyst projection | 40% of enterprise applications to include task-specific agents by end of 2026 |
| Gartner forecast | Analyst projection | Over 40% of agentic AI projects canceled by end of 2027 on cost, unclear value or weak risk controls |

Put together, these show agents arriving inside software that companies already use, with coding ahead of other functions and a person still finishing much of the work. Most of the surveys come from vendors or investors, and each one defines "in production" its own way, so don't average them.

### In commercial work specifically

Salesforce's 2026 State of Sales survey of more than 4,000 sales professionals found that sellers spend about 40% of their time selling. Sellers using agents expect them to cut prospect research time by about a third and email drafting time by a similar share, and top-performing sellers were 1.7 times more likely than underperformers to use agents for prospecting. It's a vendor-run survey and expected savings aren't measured savings, but it does show where to look first, which is research, preparation, data entry and first drafts.

If you run a mid-size commercial team, here's a working view of where the boundary sits right now.

| Reliable today | Useful with a person in the loop | Not yet, or not wisely |
| --- | --- | --- |
| Research an account and write a brief | Draft outbound and follow-up emails | Send client communications unsupervised |
| Summarize calls and extract next steps | Update CRM stages and fields | Set prices or approve discounts |
| De-duplicate, tag and flag stale records | Draft quotes from a price book | Make low-volume strategic calls |
| Compare delivery against what was sold | Prepare campaign variants for testing | Track what changed over months without a record |
| Monitor news and signals for named accounts | Triage and route inbound requests | Act safely on untrusted inbound content |

### Two limits that point straight at the brain

**Memory over time.** Agents struggle to track how things changed over long periods. Patronus AI's MEMTRACK benchmark, built from realistic work spread across Slack, Linear and Git, found current models and memory add-ons struggling with long-running work and with conflicting information. [Why AI Memory Fails When the Data Is There](https://lowob.com/research/retrieval-is-not-the-bottleneck/) argues that most failures come after search, when the right material is found and then weighed badly when facts have changed. A bigger memory doesn't solve that, but a record that marks which decision is current does.

**Untrusted content.** OWASP's 2025 Top 10 for LLM applications ranks prompt injection first and lists "excessive agency" sixth, which is the risk that a model with too many tools and too much permission turns a small error into a damaging action. An agent that reads inbound email, holds a user's access and can send messages is exposed on both counts, because a stranger can put instructions in front of it and it has the permissions to act on them. The controls OWASP recommends are architectural: keep tool scope and permissions to a minimum, require approval for high-risk actions, and log every tool call.

## How agents plug into the enterprise brain

Agents are the part of the brain that reasons and acts. The brain itself is a loop that connects what a company stores, remembers what it decided and why, works across both, and learns when results come back. A CRM, a drive or a search index is only the store. Agents depend on every other layer, and they plug in at five points.

Five plug points: identity and limits, context in, precedent in, the gate, and the outcome written back.

**1. Identity and limits.** Every agent should act as its own registered [identity](https://lowob.com/research/what-is-agent-identity/) with its own permissions. Borrowing a person's login hides what it did. A separate identity makes each action traceable and keeps access narrow. Large vendors now treat agents as accounts to be registered and governed, and Microsoft reported nearly 40 million agents registered in Agent 365, its agent control plane, within two months of launch ([UC Today](https://www.uctoday.com/unified-communications/microsoft-365-copilot-passes-30-million-paid-seats-as-cloud-and-ai-growth-power-record-quarter/)). A mid-size firm needs the same idea at small scale, which is a register listing each agent, what it may touch, its autonomy level and its owner.

**2. Context in, through the wiring.** The agent reads company systems through connectors, and the Model Context Protocol has become the common standard for that. Anthropic donated it to the Linux Foundation's Agentic AI Foundation in December 2025, when more than 10,000 MCP servers had been published, and Google's Agent2Agent protocol for agent-to-agent communication also sits under the Linux Foundation. If you're buying, this means a connector built to an open standard works with more than one assistant, so the wiring layer is less of a lock-in than it was two years ago.

**3. Precedent in, from the record.** Before it acts, the agent sees the few most comparable past decisions, including what was decided, the reason, the outcome, and at least one case that went badly. Without this, an agent knows what's true but doesn't know how your company handles it. See [what decision precedent is](https://lowob.com/research/what-is-decision-precedent-in-ai/).

**4. The gate.** A named person approves anything that leaves the building, and the approval gets logged with who approved, when, and what they saw. The gate is also where autonomy is set. On evidence, you can promote an agent from level 1 to level 2 for one task without trusting it everywhere.

**5. Outcome written back.** When the result arrives (the deal closes, the quote is lost, the campaign underperforms), it's [written back to the decision that caused it](https://lowob.com/research/what-is-outcome-write-back/). This step is easy to skip since the result often lands months later, but it's also the step that lets the next run start from what actually happened.

> The agent's own loop runs in minutes, while the brain's loop, from decision to outcome to precedent, runs over months. If you only build the first one, work gets done faster but nothing feeds back into the next decision.

## How to choose and govern your first agent

Your first agent should be dull. Pick work that's frequent, checkable, low in risk and disliked by the people doing it, which on the commercial line usually means meeting preparation, CRM hygiene, or follow-up drafts that sit in a queue. Start at level 1 and earn level 2 with evidence.

Before any agent goes live, you should have written answers to three questions:

- What is its goal, and what is its stop condition?
- Which tools can it use, and which systems can it read?
- For one complete run, can you show what it saw, what it did and who approved the output?

If any answer is missing, it isn't ready. For the engineering side, see [Top 5 agent frameworks for production](https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/), which covers whether a run can pause for approval, survive a crash and swap models.

### Where agents earn their keep, by industry

| Industry | Where agents are useful now | The limit that matters most |
| --- | --- | --- |
| Professional services | Meeting briefs, proposal first drafts, research | Client confidentiality and conflicts |
| Financial services and fintech | Alert triage, case preparation, memo drafting | Reconstructing the chain for a supervisor |
| Media and publishing | Insertion orders, delivery reconciliation, renewal briefs | Sales context kept out of editorial |
| Crypto and digital assets | Community triage, monitoring, research | Nothing public without a person |
| B2B SaaS | Account research, expansion signals from usage | Product data permissions |
| Retail, DTC and luxury | Prompts for client advisers, order follow-up | Client consent and the human relationship |
| Industrial distribution | Draft quotes from price books and specifications | Price and lead-time accuracy |
| Healthcare and life sciences | Commercial operations support | Patient data never enters the loop |

Illustrative example: an agent register

- **Decision:** Every agent in the firm gets a one-line register entry: goal, tools, systems it can read, autonomy level and owner.
- **Reason and owner:** Three tools were being called agents and nobody could say what each one could touch. Owned by the head of operations.
- **What changed:** An "autonomous SDR" proposal is declined; the overnight CRM clean-up is reclassified as a level 3 agent with a nightly report.

Illustrative: a made-up 80-person advisory firm.

## What lowob would do

- **An agent is a loop with tools and limits.** If it doesn't choose its next step, buy it as automation.
- **Plan around the reliable number.** METR's March 2025 study found that an agent's task length at 80% success was roughly a fifth of what it handled at 50%.
- **Keep a record beside the agent.** Without past decisions and their outcomes to read, an agent gets through work faster but can't learn from how it turned out.
- **Govern five plug points.** Identity and limits, context in, precedent in, the gate, and outcomes written back.

### Before you call it an agent

- A written goal and stop condition
- Every tool and system it can reach, listed
- Its autonomy level set, and who can change it
- A named owner
- One run you can replay: what it saw, what it did, who approved it

## Common questions

### What is an AI agent?

An AI agent is a model working in a loop toward a goal. It chooses its next step, uses tools to act, checks the result and repeats until the goal is met or a limit stops it.

### How is an AI agent different from a chatbot or automation?

A chatbot answers questions and leaves the actions to you, while automation follows steps someone designed in advance. An agent chooses its own steps within limits, which makes it more flexible and also more risky.

### What can AI agents reliably do in 2026?

They can research accounts, summarize calls, clean records and draft work for a person to review. METR's tests show the best models finishing technical tasks that take an expert many hours, but only about half the time. METR's March 2025 study found the tasks are roughly five times shorter at 80% success, so most business deployments keep a person in the loop.

### How do AI agents connect to an enterprise brain?

They connect through five points: their own identity and permissions, context read through connectors, precedent from a decision record, an approval gate before anything leaves the company, and outcomes written back to the decisions that caused them.

### Why do so many agentic AI projects fail?

Gartner cites escalating costs, unclear business value and inadequate risk controls. **lowob**'s view is that the common root is often an agent given a vague goal, broad permissions and no record of past decisions to work from.

## Sources and notes

- METR: [Time Horizon 1.1](https://metr.org/blog/2026-01-29-time-horizon-1-1/), January 29, 2026; [Q4 2026 capability update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), November 20, 2026; [Measuring AI Ability to Complete Long Software Tasks](https://arxiv.org/abs/2503.14499), March 2025. METR's [time horizons page](https://metr.org/time-horizons/) has not been updated since September 8, 2026 and says measurements above 16 hours are unreliable with that suite.
- [Zapier, 2026 AI agents survey](https://zapier.com/blog/ai-agents-survey/). Vendor survey of enterprise leaders; self-reported.
- [Mayfield, The Agentic Enterprise in 2026](https://www.mayfield.com/the-agentic-enterprise-in-2026/). Survey of 266 Fortune 2000 IT and innovation leaders.
- [ChapsVision / Sinequa, The State of Enterprise Agentic AI in 2026](https://www.sinequa.com/?p=13327). Survey of 740 executives at $1bn+ enterprises.
- [Anthropic, How enterprises are building AI agents in 2026](https://claude.com/resources/articles/how-enterprises-are-building-ai-agents-in-2026). Vendor research.
- Gartner forecasts as reported by [Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2025/06/25/over-40-of-agentic-ai-projects-will-be-scrapped-by-2027-gartner-says) (June 2025) and [iTWire](https://itwire.com/guest-articles/guest-research/agentic-ai-goes-mainstream-in-the-enterprise,-but-94-raise-concern-about-sprawl,-outsystems-research-finds.html).
- [Salesforce, State of Sales 2026](https://www.salesforce.com/news/stories/state-of-sales-report-announcement-2026/). Survey of 4,000+ sales professionals; vendor-run, expected rather than measured savings.
- [Patronus AI, MEMTRACK](https://arxiv.org/abs/2510.01353), October 2025. Simulated multi-platform workflows.
- [OWASP Top 10 for LLM Applications 2025](https://www.hackerone.com/blog/owasp-top-10-llms-2025-how-genai-risks-are-evolving), via HackerOne's summary.
- [IT Brief, Anthropic donates MCP to new Agentic AI Foundation](https://itbrief.com.au/story/anthropic-donates-mcp-to-new-agentic-ai-foundation), January 2026.
- The capability boundary table and autonomy scale are **lowob**'s working framework for mid-size commercial teams. It isn't a benchmark.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an AI Agent, and Where Does It Fit in the Brain?. **lowob**. Published June 5, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-an-ai-agent/](https://lowob.com/research/what-is-an-ai-agent/)

BibTeX

```
@online{lowob2026whatisanaiagent,
  author  = {{lowob RESEARCH}},
  title   = {What Is an AI Agent, and Where Does It Fit in the Brain?},
  organization = {lowob},
  date    = {2026-06-05},
  urldate = {2026-06-05},
  url     = {https://lowob.com/research/what-is-an-ai-agent/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a rough estimate of what the 27-hour figure means at 80% success.
- December 23, 2026: Dated the 80% success ratio to METR's March 2025 study, linked the Agent 365 figure and relabeled the advisory firm example.
- Jun 5, 2026: First published.

## Next move

Start by listing every tool in your company that someone calls an agent. For each one, can you say what it can touch, what level of autonomy it has and who approves what it sends? If the list surprises you, that's the place to begin.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
