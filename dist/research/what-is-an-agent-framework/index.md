# What Is an Agent Framework?

Source: https://lowob.com/research/what-is-an-agent-framework/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-22
Updated: 2026-12-24
Function: Strategy

> Summary: An agent framework is software that runs AI agent loops, keeps state, pauses for approval and logs each step. What it does, the main options and what to check.

An agent framework is software that runs agent loops for you. It calls the model, executes the tools the model asks for, keeps state between steps, pauses for a person's approval and records what happened. The five **lowob** compares are LangGraph, Microsoft Agent Framework, the Claude Agent SDK, Google's Agent Development Kit and the OpenAI Agents SDK. When you're choosing one, look at how it handles state, approvals and tracing more than at the demos, and keep your instructions, tests and decision record outside it.

## What an agent framework means

Without a framework, your team writes the [agent loop](https://lowob.com/research/what-is-an-agent-loop/) by hand, which means sending the prompt, parsing any tool call, running the tool, appending the result, handling errors, retrying, enforcing a turn limit, saving state and logging every step. A framework packages that work. The **lowob** glossary's definition is short: software that runs agent loops, manages state and pauses for approval.

It helps to see where a framework sits among the other layers an agent depends on.

| Layer | What it does | Examples |
| --- | --- | --- |
| Model | Reads context and decides the next step | Claude, GPT, Gemini |
| Protocol | Standard way to reach tools or other agents | MCP for tools, A2A for agent-to-agent |
| Framework | Runs the loop, state, approvals, tracing | LangGraph, OpenAI Agents SDK, Microsoft Agent Framework, Google ADK, Claude Agent SDK |
| Hosting | Runs agents at scale | Microsoft Foundry (formerly Azure AI Foundry), Google Cloud Run, a team's own servers |
| Record | What was decided, why, by whom, and with what result | Yours to keep |

A framework is not a model and not an agent. It's the harness that one or more agents run in.

## What frameworks provide

The main options offer a pretty similar list of features, with different emphasis.

**State and durable execution.** LangGraph lists durable execution as a core capability, so agents "persist through failures and can run for extended periods". That matters in commercial work when a run has to wait days for an approval and then pick up where it stopped. How much survives a crash depends on the durability mode you set, so check that before you rely on it.

**Human in the loop.** LangGraph lets people inspect and modify agent state mid-run, the OpenAI Agents SDK lists built-in mechanisms for involving humans during runs, and the Claude Agent SDK has [hooks that can block a tool call](https://lowob.com/research/what-is-an-agent-loop/) before it runs. This is where autonomy levels are enforced in code.

**Guardrails.** OpenAI's SDK treats input and output validation as a primitive. A guardrail can block a draft that quotes a price outside policy before anyone sees it.

**Tracing.** OpenAI's SDK has built-in tracing; Microsoft says it contributed to OpenTelemetry, an open observability standard, so agent traces can flow into existing monitoring tools.

**Multi-agent patterns.** Microsoft's 1.0 release supports sequential, concurrent, handoff and group-chat orchestration, and Google's ADK supports fixed "workflow agents" alongside model-led routing. Many commercial tasks don't need any of these at first.

**Open standards.** Microsoft names MCP, A2A and OpenAPI support, and standard tool interfaces are what keep a framework replaceable.

## Why it matters for a commercial team

If you're a mid-size firm, choosing a framework usually isn't the first thing to do, since an assistant with connectors covers answering and drafting, which are levels 0 and 1 on **lowob**'s dial. You need a framework once you build your own agent that acts on systems, whether that's updating CRM records, routing approvals or running overnight jobs at level 3.

The framework is wiring for the reasoning layer, so it's fine to rent it. The things that carry your firm's judgment (the instructions, the precedents, the evaluation cases and the decision record) shouldn't live inside it. If those sit in plain files and databases you control, moving from one framework to another is an engineering task, and no history is lost. Five production options are compared in [Top 5 agent frameworks for production](https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/).

## What to check before choosing

| Question | Why it matters | What good looks like |
| --- | --- | --- |
| Can a run pause for approval and resume days later? | Commercial approvals are slow | Checkpointed state that survives restarts |
| Can it stop before a named action? | Enforces the autonomy level | Per-tool approval or blocking hooks |
| Is every step traced and exportable? | Audit and debugging | Standard trace format, exportable logs |
| Does it support several model providers? | Avoids lock-in to one model | Documented support for more than one |
| Are tools connected through MCP or OpenAPI? | Keeps tools reusable | Standard interfaces in place of custom glue |
| Is there a long-term support commitment? | Frameworks are young and change | Stable release with stated support |

Those questions do separate the options. In **lowob**'s [ranking of five frameworks](https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/), LangGraph comes first because it can save state at every step, pause at any step and run any model. Microsoft Agent Framework is the stronger fit if you're standardized on Azure. The Claude Agent SDK has permissions and hooks built in, but it only runs Claude models. Google's ADK works natively with A2A, though its tool confirmation doesn't support two of its session stores. The OpenAI Agents SDK is quick to learn and can pause for approval, but recovering partway through a run after a crash is largely yours to build.

So if a long run has to survive a failure, start with LangGraph or Microsoft. If it's a short job and you're already committed to one vendor's models, that vendor's own SDK is the simpler place to begin.

## What lowob would do

- **A framework runs the loop.** It handles state, tools, approvals and tracing.
- **Most firms need one later than they think.** Assistants with connectors already cover answering and drafting.
- **Choose on state and approvals.** A demo only shows you the happy path, so ask to see a run pause for approval and pick up again.
- **Keep judgment outside it.** Your instructions, precedents, tests and records stay yours.

## Common questions

### What are AI agent frameworks?

They're software libraries that handle the repeated work of running an AI agent, which covers calling the model, executing tools, keeping state, pausing for approval and logging each step. Examples include LangGraph, the OpenAI Agents SDK, Microsoft Agent Framework and Google ADK.

### Do I need an agent framework to use AI agents?

Not to start with. Assistants with connectors cover answering and drafting, and a framework matters when you build your own agent that acts on systems or runs unattended.

### What replaced AutoGen?

Microsoft Agent Framework, announced in October 2025 and released as 1.0 in April 2026, is the successor for new work. AutoGen now receives bug fixes and security patches only.

## Sources and notes

- [LangChain, LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview), accessed November 2026. Vendor documentation; named customers are self-reported.
- [OpenAI, Agents SDK documentation](https://openai.github.io/openai-agents-python/), accessed November 2026. Vendor documentation.
- [Microsoft, Introducing Microsoft Agent Framework](https://azure.microsoft.com/en-us/blog/introducing-microsoft-agent-framework/), October 1, 2025. Vendor announcement.
- [Visual Studio Magazine, Microsoft ships production-ready Agent Framework 1.0 for .NET and Python](https://visualstudiomagazine.com/articles/2026/04/06/microsoft-ships-production-ready-agent-framework-1-0-for-net-and-python.aspx), April 6, 2026. Trade press reporting a vendor release.
- [Google Cloud, Overview of Agent Development Kit](https://docs.cloud.google.com/agent-builder/agent-development-kit/overview), accessed November 2026. Vendor documentation.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an Agent Framework?. **lowob**. Published October 22, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-an-agent-framework/](https://lowob.com/research/what-is-an-agent-framework/)

BibTeX

```
@online{lowob2026whatisanagentframework,
  author  = {{lowob RESEARCH}},
  title   = {What Is an Agent Framework?},
  organization = {lowob},
  date    = {2026-10-22},
  urldate = {2026-10-22},
  url     = {https://lowob.com/research/what-is-an-agent-framework/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added how five frameworks compare on state, approval and model choice.
- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- Oct 22, 2026: First published.

## Next move

Before anyone picks a framework, write down the first agent's task, its autonomy level and the one action it must never take without approval. Then ask each candidate framework to show you that pause working.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
