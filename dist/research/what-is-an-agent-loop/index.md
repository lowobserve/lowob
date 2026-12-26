# What Is an Agent Loop?

Source: https://lowob.com/research/what-is-an-agent-loop/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-28
Updated: 2026-12-24
Function: Strategy

> Summary: An agent loop is the cycle in which an AI model picks a step, calls a tool, reads the result and repeats until done. How it works, stops and is controlled.

An agent loop is the repeated cycle in which an AI model reads the current state, decides on a next step, calls a tool, observes the result and goes round again until it finishes or a limit stops it. It is what separates an agent from a single model call. Every major agent toolkit now has the loop as standard, so what differs between agents is the context that goes in and the limits placed around it.

## What an agent loop means

A model on its own answers once, while an agent keeps going. Each pass through the loop has the same shape, and each step has its own way of going wrong.

| Step | What happens | Where it goes wrong | Control |
| --- | --- | --- | --- |
| Read | The model receives instructions, history and retrieved material | Stale or missing context | Current records, scoped retrieval, precedents |
| Decide | It chooses to answer or to call a tool | Misread goal, wrong tool | Clear tool descriptions, few tools |
| Act | The application runs the tool call | Over-broad action | Permissions, draft-only tools, blocking hooks |
| Observe | The result is added to context | Hostile or misleading tool output | Treat tool output as data. Never follow instructions found in it |
| Stop | The model gives a final answer, or a limit is hit | Runs long, costs too much | Turn and budget caps, a defined finish |

The pattern has a short history. In ReAct, from researchers at Princeton and Google Research, a model wrote a reasoning step, took an action such as a Wikipedia lookup, read the result and carried on. Grounding each step in retrieved facts reduced the hallucination and error propagation seen when models reasoned without acting.

## How it works in current tools

Anthropic's documentation for its Claude Agent SDK walks through a four-turn example. The agent is asked to fix failing tests, so it runs the tests, reads two files, edits one and reruns the tests, then replies in text with no tool call, and that text-only reply ends the loop. The SDK offers a maximum number of turns and a maximum spend in dollars. Both default to no limit, and the documentation recommends a budget as "a good default for production agents".

OpenAI's Agents SDK describes the same cycle with one addition: a handoff, where control passes to a different agent. It also starts with a cap. The `max_turns` setting [defaults to 10](https://lowob.com/research/agents/how-the-loop-works/), and a run that exceeds it raises a `MaxTurnsExceeded` error.

Two details matter if you're using this for business work. First, context accumulates. Every tool result stays in the conversation, and when the window fills, Anthropic's SDK summarizes older history. Its documentation warns that instructions from early in a session may not survive, so standing rules belong in a file that's reloaded on every request. Second, both SDKs let code step in between deciding and acting. Anthropic's "hooks" can block a tool call before it runs, and its permission modes range from asking before each tool to running without approval.

As an illustration, a meeting-prep agent searches the CRM for the account, reads the last email thread, opens the current proposal, drafts a brief and stops. That's four or five turns, all read-only except one draft, and nothing in the loop needs to send.

Because every tool result stays in the conversation, each turn also costs more than the one before. Say that agent starts with 5,000 tokens and adds 2,000 a turn. Over five turns it reads 45,000 tokens in total, and over ten turns it reads 140,000, so twice the turns is about three times the input. At $2 per million input tokens, the [list price of Claude Sonnet 5.6](https://lowob.com/research/what-is-ai-inference-cost/), that's $0.09 against $0.28 before caching and output.

The token counts are made up, but any loop that keeps its history grows the same way, so set the cap from the job. If a normal run takes five turns, **lowob** would cap it at about ten, which leaves room for a retry and still stops a run that's gone wrong.

## Why it matters for a commercial team

Since the loop is a commodity, don't base a buying decision on it. As argued in [A loop with good context](https://lowob.com/research/a-loop-with-good-context/), two agents running the same loop on the same model differ in what they are given to read and what they are allowed to do. Anthropic's own guidance makes the same point in engineering terms: agents need "ground truth" from the environment at each step, and it is "common to include stopping conditions (such as a maximum number of iterations) to maintain control".

It also means the loop is the wrong tool when you already know the steps. If a process always runs the same five steps in the same order, a fixed workflow is cheaper, faster and easier to test. Use a loop when the next step depends on what the last one found.

## Common mistakes

- **No cap.** If a loop has no turn or budget limit, an open-ended request can keep it running for a long time.
- **Judging only the final answer.** Review the trace to see which tools were called, in what order and with what inputs.
- **Too many tools.** Each tool definition you load takes context and adds a wrong choice the model can make.
- **Letting the loop send.** Keep outbound actions as drafts, so the last step of the loop hands work to a person.

## What lowob would do

- **The loop is standard.** Reason, act, observe and repeat is built into every major SDK.
- **The edges are where control lives.** That means the context going in, the tools allowed, approvals and stop rules.
- **Set a cap from day one.** Anthropic's Claude Agent SDK sets no limit on turns or spend unless you do, while OpenAI's stops at 10 turns by default.
- **Use a workflow when the steps are fixed.** A loop is only worth its cost when the next step is uncertain.

## Common questions

### What is the agentic loop in AI?

It's the cycle in which a model decides what to do next, calls a tool, reads the result and repeats until it finishes or reaches a limit. It is the defining feature of an AI agent.

### What is the ReAct pattern?

A method, published in 2022 and presented at ICLR 2023, in which a model alternates written reasoning steps with actions such as searches, using each result to decide the next step.

### How does an AI agent know when to stop?

It stops when the model returns a final answer with no further tool calls, or when a limit set by the developer, such as a maximum number of turns or a spending cap, is reached.

## Sources and notes

- [Yao et al., ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/pdf/2210.03629), ICLR 2023. Academic paper; benchmark tasks, so read across to business workflows with care.
- [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), December 19, 2024. Vendor engineering guidance; the page notes some tooling has since changed.
- [Anthropic, How the agent loop works (Claude Agent SDK)](https://code.claude.com/docs/en/agent-sdk/agent-loop), accessed December 23, 2026. Vendor documentation; options change between versions.
- [OpenAI, Running agents (Agents SDK)](https://openai.github.io/openai-agents-python/running_agents), accessed November 2026. Vendor documentation.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an Agent Loop?. **lowob**. Published September 28, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-an-agent-loop/](https://lowob.com/research/what-is-an-agent-loop/)

BibTeX

```
@online{lowob2026whatisanagentloop,
  author  = {{lowob RESEARCH}},
  title   = {What Is an Agent Loop?},
  organization = {lowob},
  date    = {2026-09-28},
  urldate = {2026-09-28},
  url     = {https://lowob.com/research/what-is-an-agent-loop/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added a worked example of what extra turns cost and how to set a cap.
- December 23, 2026: Added the default turn limits in the Anthropic and OpenAI agent SDKs.
- Sep 28, 2026: First published.

## Next move

Pick one agent your team already uses and read a full trace of a single run, step by step. Note every tool it called, and check whether any limit would have stopped it if it had kept going.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
