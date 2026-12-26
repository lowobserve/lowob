# MCP vs A2A: How the Two Agent Protocols Fit Together

Source: https://lowob.com/research/mcp-vs-a2a/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-11
Updated: 2026-12-23
Function: Strategy

> Summary: MCP connects an AI agent to tools and data. A2A lets one agent hand a task to another. How the two protocols fit together, and what to ask vendors about each.

The Model Context Protocol (MCP) is a standard for connecting an AI application to tools and data, such as a CRM search or a document store. The Agent2Agent protocol (A2A) is a standard for one agent to hand a task to another agent, often from a different vendor, and follow its progress. MCP is how an agent uses a tool, and A2A is how an agent delegates work. Many multi-agent systems use both, and neither keeps the record of who decided what.

## What the two protocols do

The explainers on the [Model Context Protocol](https://lowob.com/research/what-is-the-model-context-protocol/) and the [Agent2Agent protocol](https://lowob.com/research/what-is-the-agent2agent-protocol/) cover each in full.

**MCP connects a model to capabilities.** The current specification, dated July 28, 2026, describes three roles that exchange JSON-RPC 2.0 messages. Hosts are the AI applications, clients are the connectors inside them, and servers are services that provide context and capabilities. Servers offer resources (data), prompts (templates) and tools ("functions for the AI model to execute"). The model reads a tool's description and decides when to call it, which is [function calling](https://lowob.com/research/what-is-function-calling/), standardized across vendors.

**A2A connects an agent to another agent.** Google's April 2025 launch post describes a client agent that formulates a task and a remote agent that acts on it. Agents advertise what they can do in an Agent Card in JSON, and each task has a lifecycle, with an output called an "artifact". Agents collaborate without sharing memory, tools or context, so the remote agent stays opaque, meaning the caller sees the task and the result and nothing of the internals.

|  | MCP | A2A |
| --- | --- | --- |
| Connects | An AI application to tools and data | One agent to another agent |
| The other side is | A server exposing defined functions | An agent that plans its own work |
| What the caller sees | Tool names, inputs and outputs | An Agent Card, task status and artifacts |
| Unit of work | A tool call, usually short | A task, which may run for hours |
| Discovery | The client lists a server's tools | The client reads an Agent Card |
| Waiting on a person | Elicitation: a server asks the user for input | Task states such as input required and auth required |
| Transport | JSON-RPC 2.0 | JSON-RPC, gRPC or HTTP with JSON bindings |
| Origin and governance | Anthropic, November 2024; Agentic AI Foundation since December 2025 | Google, April 2025; Agentic AI Foundation since August 2026 |
| Main risk | Tool poisoning, over-broad credentials | Delegation that blurs accountability |

## How they fit together

The two work at different layers of one system. Here's a worked example, which is illustrative only. An internal renewal agent is preparing a proposal, and it uses MCP to read the account from the CRM and the contract from the document store. It then uses A2A to ask a finance platform's agent for a payment-risk view, and that agent uses its own MCP servers to reach the billing data. What the renewal agent gets back is an artifact, and it never touches the billing system.

The Agentic AI Foundation's builder's guide to A2A 1.0 notes that in practice the same server does both jobs, and an A2A agent will call MCP servers to get its work done.

The boundary is blurring. MCP now has an optional Tasks extension for "asynchronous execution of long-running operations", which overlaps with what A2A tasks do. The useful test for a buyer is what sits on the other side. If it is a function with predictable behavior, it is a tool, and MCP fits. If it is a system that plans its own steps and may ask for more input, it is an agent, and A2A fits.

The two have also ended up under the same governance. Anthropic donated MCP to the Agentic AI Foundation, a directed fund under the Linux Foundation co-founded with Block and OpenAI, in December 2025. At that point Anthropic reported more than 10,000 active public MCP servers. The foundation [announced that A2A was joining it](https://aaif.io/blog/a2a-joins-aaif) on August 17, 2026, after version 1.0 froze in March. Both protocols are now vendor-neutral, which lowers lock-in risk.

## Which to ask about, and when

If you're at a firm of 20 to 500 people, you'll probably meet both inside products you buy rather than build on them, so the questions here are for procurement.

| Situation | Protocol that matters | Question to ask the vendor |
| --- | --- | --- |
| Your assistant needs to read your CRM or drive | MCP | Is there an official server, scoped to read-only? |
| An assistant should create tasks or notes | MCP | Which tools write, and does the host ask for consent before each call? |
| A vendor's agent will take work from your agents | A2A | Does it publish an Agent Card, and what authentication does it require? |
| Your agent will delegate to a vendor's agent | A2A | Under whose permissions does the delegated task run? |
| A task crosses several agents | Both | Is every tool call and every delegated task logged with its result? |
| Anything reaches a client | Both | Can the final step return a draft for a person to approve? |

The MCP specification is direct about where responsibility sits. It says hosts must obtain explicit user consent before invoking any tool, that tool descriptions "should be considered untrusted" unless they come from a trusted server, and that MCP "cannot enforce these security principles at the protocol level." With A2A, tracing an error across two vendors' agents means joining two sets of logs. Ask for [agent identity](https://lowob.com/research/what-is-agent-identity/) and an [audit trail](https://lowob.com/research/what-is-an-ai-audit-trail/) on both sides before connecting them.

## The lowob view

In **lowob**'s model of how a company stores and uses what it knows, both protocols are plumbing, with MCP connecting an AI model to your data and A2A connecting one agent to another. Both are open and neutrally run, so use them rather than build your own.

Neither protocol carries the record. An A2A artifact says what a remote agent produced, not why a discount was approved or who owned the decision, and an MCP tool call says what was written without recording the expected outcome. That record lives outside the agents, in a store the firm owns, so the learning stage can compare expectation with result.

Start with MCP, read-only, on one system. Add A2A only when there is a real task to hand to another vendor's agent. See [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) for what MCP changes beneath the agent.

## What lowob would do

- **MCP is for tools; A2A is for agents.** One reaches functions and data, and the other hands off whole tasks.
- **They are designed to stack.** A delegated agent often uses MCP to do the work it was given.
- **Both are now neutral infrastructure.** The Agentic AI Foundation hosts both, which reduces lock-in.
- **Neither keeps the record.** Log every tool call and delegated task, and keep decisions in a store you own.

## Common questions

### What is the difference between MCP and A2A?

MCP standardizes how an AI application connects to tools and data. A2A standardizes how one agent delegates a task to another agent and receives status updates and results.

### Are MCP and A2A competitors?

No. Google launched A2A as a complement to MCP, and both are now hosted by the Agentic AI Foundation under the Linux Foundation. Many systems use both.

### Do I need A2A if I already use MCP?

You only need A2A if your agents must hand whole tasks to agents on other platforms. To connect one assistant to your systems, MCP is enough.

### Who governs MCP and A2A?

Both are projects of the Agentic AI Foundation, a directed fund under the Linux Foundation. MCP joined in December 2025 and A2A in August 2026.

## Sources and notes

- [Model Context Protocol, Specification, version 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28), July 2026. Official protocol specification.
- [Google for Developers, Announcing the Agent2Agent Protocol (A2A)](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/), April 9, 2025. Vendor launch post; describes the protocol at launch, before version 1.0.
- [Agentic AI Foundation, A2A v1.0: a builder's guide, part 1](https://aaif.io/blog/a2a-v1-0-a-builder-s-guide-part-1-discovery-tasks-and-clients), August 27, 2026. Foundation blog by an individual contributor; source of the governance move and task states.
- [Anthropic, Donating the Model Context Protocol and establishing the Agentic AI Foundation](https://anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation), December 9, 2025. Vendor announcement; usage figures are self-reported.
- The renewal example and vendor questions are **lowob**'s working method; the example is illustrative.

[Agentic AI Foundation, A2A joins AAIF](https://aaif.io/blog/a2a-joins-aaif), August 17, 2026. Official foundation announcement.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). MCP vs A2A: How the Two Agent Protocols Fit Together. **lowob**. Published October 11, 2026, updated December 23, 2026. [https://lowob.com/research/mcp-vs-a2a/](https://lowob.com/research/mcp-vs-a2a/)

BibTeX

```
@online{lowob2026mcpvsa2a,
  author  = {{lowob RESEARCH}},
  title   = {MCP vs A2A: How the Two Agent Protocols Fit Together},
  organization = {lowob},
  date    = {2026-10-11},
  urldate = {2026-10-11},
  url     = {https://lowob.com/research/mcp-vs-a2a/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the foundation's own announcement of A2A joining and clarified the note on using both protocols.
- Oct 11, 2026: First published.

## Next move

For each AI product your team uses, note whether it supports MCP, A2A or neither, and which systems it can write to. Any product that can write but cannot show a log of its calls goes to the top of the review list.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
