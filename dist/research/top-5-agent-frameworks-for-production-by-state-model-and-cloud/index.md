# Top 5 Agent Frameworks for Production, by State Model and Cloud

Source: https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-19
Updated: 2026-12-23
Function: Strategy

> Summary: LangGraph ranks first of five AI agent frameworks for production, ahead of Microsoft, Claude, Google and OpenAI, judged on state, approval and cloud.

LangGraph ranks first among agent frameworks for production going into 2027, followed by Microsoft Agent Framework, the Claude Agent SDK, Google's Agent Development Kit and the OpenAI Agents SDK. Framework choice is mostly a cloud and vendor decision, and the technical differences are smaller. The serious options all connect to tools through the same protocol, MCP, so if you're on a regulated team the tests that separate them are narrower: whether a run can pause at a named step for a person, resume after a crash without losing state, and run on more than one model.

A framework is the code that runs an agent's loop, which means it calls the model, executes the tools the model chooses, keeps state between steps and decides when to stop. The explainer on [what an agent framework is](https://lowob.com/research/what-is-an-agent-framework/) covers the category. This list is narrower, and it ranks five frameworks on what a supervisor, an auditor or an incident review will ask of a production agent, leaving the prototyping questions aside. The order is **lowob**'s judgment against the weights below, and no scores are published.

## How the list was ranked

| Criterion | Weight | Why it matters |
| --- | --- | --- |
| State and checkpointing | 30% | An agent that cannot resume after a failure, or pause at a named step for approval, cannot be supervised. |
| Human-approval gates | 25% | Supervisors now expect a review step that leaves evidence of who approved what. |
| Model and cloud neutrality | 25% | Locking orchestration to one model vendor is the hardest dependency to unwind later. |
| Cost transparency | 20% | Multi-agent patterns multiply model calls quietly. |

Tool connection isn't on the list because it no longer separates the field. The Model Context Protocol is the shared standard for connecting agents to tools and data, and there's an explainer on [what MCP is](https://lowob.com/research/what-is-the-model-context-protocol/). Microsoft restated MCP support in its 1.0 release, and Anthropic lists MCP as a built-in SDK capability. Agent-to-agent traffic has its own standard, A2A, which shipped its first stable specification in March 2026 and became a hosted project of the Agentic AI Foundation on August 17, 2026, with more than 150 supporting organizations. If you want to see how the two fit together, there's a comparison of [MCP and A2A](https://lowob.com/research/mcp-vs-a2a/).

## The list

**1. LangGraph**

**Best for:** teams that need durable, inspectable workflows across models.

**Why it ranks first:** it models an agent as a graph of steps with a checkpointer underneath. LangChain's documentation describes checkpointers as persisting "a thread's graph state as checkpoints", and lists the jobs that depend on them: resuming after an interruption, recovering from a failure, human-in-the-loop workflows and time travel through past states. Pausing is explicit. When you call `interrupt()` inside a node it suspends execution, saves the state and waits as long as needed, and the run resumes when the same thread ID is invoked with a resume value. That maps directly onto what a supervisor will ask for: show me the step, show me the state, show me who released it.

**Watch out for:** you'll do more design work up front than with role-based frameworks. The documentation also notes a detail that matters for side effects, which is that on resume the paused node restarts from its beginning, so any code before the `interrupt()` call runs again. Anything consequential before an interrupt needs to be idempotent. Check the durability mode too. In `async` mode a crash can lose some checkpoints, and in `exit` mode nothing is saved until the run ends or pauses, so use `sync` when every step has to survive ([LangChain](https://docs.langchain.com/oss/python/langgraph/checkpointers)). The commercial tracing and hosting product, LangSmith, is a separate purchase decision.

**Pricing:** the framework is open source. LangSmith's Developer plan is free for one seat and 5,000 base traces a month; Plus is $39 per seat per month with 10,000 base traces and one small serverless agent server included; Enterprise is custom, with self-hosted and hybrid options (checked December 23, 2026). Extra agent servers are billed on resource usage, in LangChain Standard Units of $1.00 each.

**What would change its rank:** another framework matching its checkpointing with less engineering.

**2. Microsoft Agent Framework**

**Best for:** firms standardized on Azure and Microsoft 365.

**Why it ranks here:** version 1.0 reached general availability on April 3, 2026 with "stable APIs, and a commitment to long-term support", unifying Semantic Kernel and AutoGen. Its workflow checkpoints capture the state of every executor, pending messages, pending requests and responses, and shared state, and they're written at the end of each superstep. You can restore a checkpoint into the same run or rehydrate it into a new workflow instance, and Cosmos DB storage is the documented production option. It's also more model-neutral than its parentage suggests, and the 1.0 release lists first-party connectors for Microsoft Foundry, Azure OpenAI, OpenAI, Anthropic Claude, Amazon Bedrock, Google Gemini and Ollama.

**Watch out for:** conversational multi-agent patterns get expensive. A group chat of four agents running five rounds is at least 20 model calls before any tool is used. At 1.0, Microsoft said A2A 1.0 support was "coming soon". Its own documentation also warns that checkpoint storage is a trust boundary: never load a checkpoint from a source that could have been tampered with.

**Pricing:** no framework fee is listed; you pay for the models and the Azure services you run it on.

**What would change its rank:** evidence of production use outside the Microsoft stack.

**3. Claude Agent SDK**

**Best for:** teams building on Claude that want the deepest support for the shared tool protocol.

**Why it ranks here:** the SDK gives your developers the same tools, agent loop and context management that power Claude Code, in Python and TypeScript. MCP, permissions that decide which tools run automatically and which need approval, lifecycle hooks, subagents and resumable sessions are all built in, and you aren't adding them through adapters. Anthropic's feature table shows the SDK running on every route it supports, which covers Anthropic's own API, Amazon Bedrock, Claude Platform on AWS, Google Cloud and Microsoft Foundry. That makes it more cloud-portable than it first appears.

**Watch out for:** it only runs Claude models, so it fails the model-neutrality test by design. Some features differ by provider, and web search, for example, isn't available through Amazon Bedrock. Use is governed by Anthropic's Commercial Terms of Service.

**Pricing:** you pay for Claude model usage on whichever provider you choose.

**What would change its rank:** support for other model providers.

**4. Google Agent Development Kit (ADK)**

**Best for:** teams on Google Cloud that need agents to talk to other agents.

**Why it ranks here:** it has native support for A2A, and it isn't tied to Gemini. ADK can expose an agent as an A2A server, and its `RemoteA2aAgent` client lets a local agent call a remote one as if it were a tool. Google's documentation is specific about when to use which. A2A is for a separate service, an agent maintained by another team or one written in another language, while local sub-agents are for internal code organization or anything that needs shared memory. It can also resume a stopped run once you [switch resumability on](https://adk.dev/runtime/resume/), and [pause a tool for confirmation](https://adk.dev/tools-custom/confirmation/). ADK is open source and available in Python, TypeScript, Go, Java and Kotlin.

**Watch out for:** approval is the weak spot, and it's why ADK stays below the three above it. Google's documentation says tool confirmation doesn't support the `DatabaseSessionService` or `VertexAiSessionService`, so test it with the session store you'd actually run. On resume, a tool can also run more than once, so guard anything that pays or sends. The documented production routes are Google's own (Runtime, Cloud Run and Google Kubernetes Engine). If your firm doesn't run on Google Cloud, budget for doing the deployment work yourself.

**Pricing:** the framework is open source; you pay for models and Google Cloud hosting.

**What would change its rank:** tool confirmation that works with its database and Vertex AI session stores, and easier, documented deployment outside Google Cloud.

**5. OpenAI Agents SDK**

**Best for:** simple, handoff-based agents on OpenAI models.

**Why it ranks here:** it has a clean handoff model that's quick to learn and widely documented. Its human-in-the-loop support is better than its reputation, too. You can mark a tool `needs_approval`, the run pauses with a list of pending interruptions, and the run state can be serialized to a database and resumed later, even in another process. Sessions keep conversation history across runs, with backends from SQLite and Redis to SQLAlchemy, MongoDB and Dapr.

**Watch out for:** pausing for approval is built in, but checkpointing every step of a long workflow and recovering mid-run after a crash are largely yours to build. OpenAI's own guidance says approval "doesn't guarantee exactly-once execution", and tells developers to use idempotency keys for consequential actions and to reconcile outcomes before retrying after a crash.

**Pricing:** the SDK is free to use; you pay for model calls.

**What would change its rank:** native durable state at the step level.

## Side by side

|  | LangGraph | Microsoft Agent Framework | Claude Agent SDK | Google ADK | OpenAI Agents SDK |
| --- | --- | --- | --- | --- | --- |
| State model | Graph state saved by a checkpointer per thread | Workflow checkpoint at the end of each superstep | Sessions that can resume or fork | Session events; resume point logged per agent | Sessions for history; serialisable run state |
| Resume after a crash | Yes, from the last checkpoint | Yes, same run or rehydrated instance | Session resume | Yes, once resumability is switched on; tools may run again | Approval pauses only; mid-run recovery is yours |
| Human approval | `interrupt()` at any node | Pending requests captured in checkpoints | Permission rules per tool | Tool confirmation, but not with the database or Vertex AI session stores | `needs_approval` per tool |
| Models | Any | Seven first-party connectors, including Claude and Gemini | Claude only | Gemini and Claude directly; others through connectors such as LiteLLM | OpenAI first; third-party adapters listed |
| Clouds | Any; LangSmith for hosting | Azure first; Cosmos DB for production checkpoints | Anthropic, AWS, Google Cloud, Microsoft Foundry | Google Cloud routes documented | Any |
| A2A | Not covered in the pages reviewed | "Coming soon" at 1.0 | Not covered in the pages reviewed | Native | Not covered in the pages reviewed |
| Paid layer, as listed in November 2026 | LangSmith Plus $39 per seat per month | None listed | Model usage | Model and hosting | Model usage |

"Not covered in the pages reviewed" means what it says. The feature may well exist, and all this tells you is that the vendor pages read for this list don't state it.

> If you're on a regulated team, what matters is which framework can show you the step, the state and the person who released it, more than how clever it is.

## Left out, and why

**CrewAI.** It's role-based and quick to prototype with. Conversational role patterns tend to add model calls, and no documentation turned up that would place it above the five on checkpointing or logged approval. It's a reasonable choice for a demo and a harder one to defend in front of a supervisor.

**Writing your own.** Large firms with unusual workflows sometimes build a custom orchestrator that runs workflows defined in configuration. That's defensible at that scale, where the firm already runs a platform team. At most firms it turns into a maintenance bill, and you end up rebuilding checkpointing and approval logging that the frameworks above already ship. The [build versus buy guide](https://lowob.com/research/build-vs-buy-ai-agents/) sets out the test.

## How to test any of them before you choose

Run three tests on a workflow you actually intend to ship, and don't count on the vendor's sample, which proves little.

1. **Kill the process halfway through a run.** Restart it and see whether it resumes from the last completed step, and whether you can open the saved state and read it. Check whether any tool call before the failure runs twice.
2. **Put a named step behind a person.** Make the agent wait before it sends, pays or changes a record, then confirm the approval is logged with who approved, when and what they saw. The explainer on [approval gates](https://lowob.com/research/what-is-an-approval-gate/) lists what that log should hold.
3. **Swap the model.** Change providers and count the lines of code that change. If the answer is "the whole agent", what you've really chosen is a model vendor, and the framework choice went with it.

If cost matters, which it does, add a fourth test where you run the same task in a single-agent and a multi-agent pattern and compare the number of model calls. The difference is usually larger than the team expects. An observability tool makes this visible, and the [ranking of LLM observability platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) covers the options.

## What lowob would do

- **Rank on state handling. Feature lists mislead.** LangGraph leads because its checkpointer can save state at every step, as long as you set the durability mode for it, and `interrupt()` can pause any node for a person.
- **Microsoft is more neutral than it looks.** Agent Framework 1.0 ships seven first-party connectors, including ones for Claude and Gemini.
- **The Claude Agent SDK trades model choice for depth.** You only get Claude, but you can reach it through Anthropic, AWS, Google Cloud or Microsoft Foundry, with MCP and approval permissions built in.
- **Approval is not durability.** The OpenAI SDK handles pausing for approval well, but crash recovery mid-run is still your job.

### Buyer's checklist for an agent framework

- A run killed halfway resumes from the last step, and the saved state is readable
- Code before a pause or a crash does not repeat a consequential action
- At least one named step waits for a person, with who, when and what they saw logged
- Swapping the model changes configuration and leaves the agent intact
- Checkpoint storage is access-controlled and treated as a trust boundary
- Model calls per task are measured in both single-agent and multi-agent patterns

## Common questions

### What is the best AI agent framework for production in a regulated industry?

LangGraph ranks first on this list, because its checkpointer can save state at every step, so runs can recover from failures and pause for human approval at any node. Set durability to `sync` if every step has to survive a crash. If your firm is standardized on Azure, Microsoft Agent Framework is the stronger fit.

### Does the OpenAI Agents SDK support human-in-the-loop and state persistence?

Partly. Tools can require approval, you can save a paused run's state to a database and resume it later, and sessions keep conversation history. Checkpointing every step of a long workflow and recovering mid-run after a crash are largely yours to build.

### Can the Claude Agent SDK use models other than Claude?

No. It runs Claude models only, but it can reach them through Anthropic's API, Claude Platform on AWS, Amazon Bedrock, Google Cloud or Microsoft Foundry, so it is portable across clouds even though it is tied to one model family.

### How do I test an agent framework before choosing it?

Kill the process mid-run and check that it resumes with readable state, make a named step wait for a logged human approval, and then swap the model and count how much code changes.

LISTED HERE, OR SHOULD BE?

## Tell lowob what is new.

Building a product or service that belongs here? Running a raise, a program or a deadline founders should know about? Changed your pricing, terms or dates? Send a brief and it will be reviewed for the next update. Every claim is checked at the source.

## Sources and notes

- [LangChain documentation, LangGraph durable execution and persistence](https://docs.langchain.com/oss/python/langgraph/durable-execution), accessed November 2026. Vendor documentation.
- [LangChain documentation, LangGraph interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts), accessed November 2026. Vendor documentation.
- [LangChain documentation, Checkpointers](https://docs.langchain.com/oss/python/langgraph/checkpointers), as of October 2026. Vendor documentation.
- [LangChain, LangSmith pricing](https://www.langchain.com/pricing-langsmith), checked December 23, 2026. Vendor pricing page; extra traces were listed at $5 per 1,000 in November 2026.
- [Visual Studio Magazine, Microsoft ships production-ready Agent Framework 1.0 for .NET and Python](https://visualstudiomagazine.com/articles/2026/04/06/microsoft-ships-production-ready-agent-framework-1-0-for-net-and-python.aspx), April 6, 2026. Trade press reporting a vendor release.
- [Microsoft Learn, Agent Framework checkpointing and resuming](https://learn.microsoft.com/en-us/agent-framework/tutorials/workflows/checkpointing-and-resuming), accessed November 2026. Vendor documentation.
- [Anthropic, Agent SDK overview](https://code.claude.com/docs/en/agent-sdk.md), accessed November 2026. Vendor documentation.
- [Anthropic, Claude Code feature availability by provider](https://code.claude.com/docs/en/feature-availability.md), accessed November 2026. Vendor documentation; provider differences change often.
- [Google, ADK with the Agent2Agent protocol](https://adk.dev/a2a/intro/), accessed November 2026. Vendor documentation.
- [Google Cloud, Overview of Agent Development Kit](https://docs.cloud.google.com/agent-builder/agent-development-kit/overview), accessed November 2026. Vendor documentation.
- [Google, ADK: resume stopped agents](https://adk.dev/runtime/resume/), [tool confirmation](https://adk.dev/tools-custom/confirmation/) and [models](https://adk.dev/agents/models/), accessed December 2026. Vendor documentation.
- [OpenAI Agents SDK, Human-in-the-loop](https://openai.github.io/openai-agents-python/human_in_the_loop/), accessed November 2026. Vendor documentation.
- [OpenAI Agents SDK, Sessions](https://openai.github.io/openai-agents-python/sessions/), accessed November 2026. Vendor documentation.
- [Agentic AI Foundation, A2A joins AAIF](https://aaif.io/blog/a2a-joins-aaif?hsLang=en), August 17, 2026. Foundation announcement; supporter count is the foundation's own.
- [Axios, Google-backed agentic A2A protocol gets a new home](https://axios.com/2026/08/17/a2a-agentic-ai-foundation-open-ai-standards), August 17, 2026. Independent press report.
- The ranking criteria, weights and tests are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Top 5 Agent Frameworks for Production, by State Model and Cloud. **lowob**. Published October 19, 2026, updated December 23, 2026. [https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/](https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/)

BibTeX

```
@online{lowob2026top5agentframeworksforpr,
  author  = {{lowob RESEARCH}},
  title   = {Top 5 Agent Frameworks for Production, by State Model and Cloud},
  organization = {lowob},
  date    = {2026-10-19},
  urldate = {2026-10-19},
  url     = {https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Made clear that LangGraph only keeps every step in the right durability mode, and added Claude Platform on AWS to the ways of running the Claude Agent SDK.
- December 23, 2026: Added how Google ADK handles resuming, approval and models, added LangGraph's durability modes, rechecked LangSmith prices, and corrected the wording on Microsoft's connectors and where the Claude Agent SDK runs.
- Oct 19, 2026: First published.

## Next move

Pick the one workflow you intend to ship first and run the kill test on your top two frameworks this week. Stop each run halfway, restart it, and write down whether it resumed, what state you could read and whether any action ran twice.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
