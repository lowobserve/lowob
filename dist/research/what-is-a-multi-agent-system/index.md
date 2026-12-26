# What Is a Multi-Agent System?

Source: https://lowob.com/research/what-is-a-multi-agent-system/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-13
Updated: 2026-12-23
Function: Strategy

> Summary: A multi-agent system splits a task across several AI agents under a lead agent. Where it helps, what it costs, how it fails, and when one agent is better.

A multi-agent system is a setup in which several AI agents, each with its own instructions, tools and context, work on parts of a task and pass results between them, usually under a lead agent that plans the work and combines the answers. It helps when work splits into independent parts that can run in parallel, such as broad research, but it uses far more tokens than a single agent and fails in new ways when agents need to share context. If you're on a commercial team, you should most likely start with one agent.

## What a multi-agent system means

A single agent runs one [agent loop](https://lowob.com/research/what-is-an-agent-loop/) with one context window. A multi-agent system runs several, and adds a way for them to divide work and exchange results. There are only a few common patterns.

| Pattern | How it works | Good fit | Main risk |
| --- | --- | --- | --- |
| Orchestrator and workers | A lead agent plans, starts subagents, then merges their findings | Broad research with independent threads | Lead misjudges how to split the work |
| Handoff | One agent passes the whole task to a specialist | Triage, then a specialist reply | Context lost at the handover |
| Sequential pipeline | Each agent does one stage, then passes it on | Fixed stages, such as research then draft then check | Errors carried forward |
| Group chat | Several agents discuss and a manager decides | Exploring options | Cost, and agreement mistaken for accuracy |
| Cross-vendor | Agents from different vendors exchange tasks | Work spanning two companies' systems | Trust, identity and logging across boundaries |

Microsoft Agent Framework 1.0 ships sequential, concurrent, handoff and group-chat orchestration. Cross-vendor exchange is what the [Agent2Agent protocol](https://lowob.com/research/what-is-the-agent2agent-protocol/) standardizes.

## The evidence for and against

The strongest published case for multiple agents comes from Anthropic, whose research feature uses a lead agent on Claude Opus 4 with subagents on Claude Sonnet 4 that search in parallel. On Anthropic's internal research evaluation it beat single-agent Opus 4 by 90.2%. Much of what separates a good run from a poor one seems to be spend. On a different test, the BrowseComp browsing benchmark, token usage alone explained 80% of the variance in performance. Against an ordinary chat, a single agent used about 4 times the tokens and a multi-agent system about 15 times. Anthropic also named where it fits poorly, which is tasks where agents must share the same context, tasks with many dependencies between agents, and most coding.

Cognition's essay "Don't Build Multi-Agents", by Walden Yan, made the opposite case for tightly coupled work. In its example you split "build a Flappy Bird clone" between two subagents, and one builds a background resembling Super Mario Bros while the other builds a bird that does not match. Each made reasonable choices the other never saw. Its principles were to share full context and full traces, and to recognize that every action embeds decisions.

The academic evidence points the same way. Cemri and colleagues analyzed more than 1,600 annotated traces from seven popular frameworks, with high agreement between annotators, and sorted the failures into system design issues, inter-agent misalignment and task verification. Those are failures of setup, coordination and checking, and a better model alone doesn't fix them.

## Why it matters for a commercial team

The split that works looks like research. Say you're profiling 40 target accounts before a planning session (an illustrative case), where each account can be researched on its own and the lead agent assembles a table. An error in one profile doesn't corrupt another, and a person can check each row.

The split that fails is the kind that takes judgment. A proposal where pricing, scope and terms must agree is the Flappy Bird problem, because a pricing agent and a scope agent will make choices that conflict. It's safer to have one agent with the full context and a person approving.

Accountability matters too. Each agent should be its own registered identity with its own permissions, as set out in [What Is Agent Identity?](https://lowob.com/research/what-is-agent-identity/). And where several agents contribute, a single person still owns what leaves the building.

## How to decide

1. **Are the parts independent?** Parallel agents can help if each part can be done without seeing the others.
2. **Can the merged result be checked?** Don't split the work if a person can't verify the combined output quickly.
3. **Is the cost acceptable?** Anthropic's own systems used roughly 15 times the tokens of a chat. Yours will differ, so take that as a starting budget and measure a few real runs.
4. **Who owns the output?** Name one person before the system runs.

Anthropic's figures also give you a quick way to test the cost. Going from one agent, at about 4 times a chat, to several, at about 15 times, takes nearly four times the tokens (15 divided by 4 is 3.75). If a single-agent run costs you $1 on the same model, plan for something close to $4 with several. For the 40 account profiles above, at one run each, that's about $40 against $150. The extra $110 is easy to justify if it saves a person a day of research before a planning session. It's hard to justify if someone still has to redo half the rows, so run five accounts both ways first and count the corrections. These dollar amounts are only an illustration, and the ratio comes from one vendor's systems.

## What lowob would do

- **Several agents, one task.** A lead agent splits up the work, subagents run in parallel and the results get merged.
- **Good for breadth.** Research threads that are independent gain the most.
- **Bad for tightly coupled work.** You'll get conflicts when agents can't see each other's choices.
- **Cost and failure modes multiply.** Start with one agent and only split off what can run in parallel.

## Common questions

### What is an example of a multi-agent system?

Anthropic's research feature is one. A lead agent plans a query, starts several subagents that search in parallel, and combines their findings into one answer.

### Are multi-agent systems better than single agents?

For broad, parallel research, published results suggest yes, at a much higher token cost. For tasks where every step depends on earlier choices, single agents are usually more reliable.

### Why do multi-agent systems fail?

Research on more than 1,600 traces found 14 failure modes in three groups: poor system design, misalignment between agents, and weak verification of the final result.

## Sources and notes

- [Anthropic, How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), June 13, 2025. Vendor engineering post; results are on Anthropic's internal evaluation.
- [Walden Yan, Don't Build Multi-Agents](https://cognition.com/blog/dont-build-multi-agents), Cognition, June 12, 2025. Vendor essay; an argument, with no measurement behind it.
- [Cemri et al., Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657v3), March 2025, revised October 2025. Academic preprint.
- [Visual Studio Magazine, Microsoft ships production-ready Agent Framework 1.0](https://visualstudiomagazine.com/articles/2026/04/06/microsoft-ships-production-ready-agent-framework-1-0-for-net-and-python.aspx), April 6, 2026. Trade press reporting a vendor release.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Multi-Agent System?. **lowob**. Published October 13, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-a-multi-agent-system/](https://lowob.com/research/what-is-a-multi-agent-system/)

BibTeX

```
@online{lowob2026whatisamultiagentsystem,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Multi-Agent System?},
  organization = {lowob},
  date    = {2026-10-13},
  urldate = {2026-10-13},
  url     = {https://lowob.com/research/what-is-a-multi-agent-system/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Separated Anthropic's two evaluations and said what its token figures are compared with.
- Oct 13, 2026: First published.

## Next move

If a vendor proposes a multi-agent design, ask them which parts of the task run independently and what the token cost is per run compared with a single agent. If you can't get a clear answer to either, pilot a single agent first.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
