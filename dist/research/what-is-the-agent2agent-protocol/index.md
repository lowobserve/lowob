# What Is the Agent2Agent (A2A) Protocol?

Source: https://lowob.com/research/what-is-the-agent2agent-protocol/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-11
Updated: 2026-12-23
Function: Strategy

> Summary: A2A is an open protocol that lets AI agents from different vendors find each other, hand off tasks and report status. How it works and how it differs from MCP.

The Agent2Agent (A2A) protocol is an open standard that lets AI agents built by different vendors find each other, hand off tasks and report progress. Google launched it in April 2025 and transferred it to the Linux Foundation two months later. MCP connects one agent to tools and data, while A2A connects agents to other agents. For most mid-size firms it matters first as something to check when you buy, and building on it can wait.

## What A2A means

As companies bring in agents from several vendors, those agents need a way to work together. A CRM vendor's agent, an HR platform's agent and a custom-built internal agent each see only their own system. Without a shared protocol, you're writing custom code to connect every pair.

A2A defines that shared protocol. Google introduced it at Cloud Next in April 2025, describing it as a complement to Anthropic's Model Context Protocol rather than a replacement. In June 2025 Google handed it to the Linux Foundation, which launched the Agent2Agent project as "an open protocol for secure agent-to-agent communication and collaboration." Supporters named in the Linux Foundation's April 2026 update include AWS, Cisco, Google, IBM, Microsoft, Salesforce, SAP and ServiceNow. In August 2026, after version 1.0 was finalized, the project moved into the Agentic AI Foundation, the Linux Foundation fund that has hosted MCP since December 2025.

The April update also reported a first stable version, 1.0, with signed Agent Cards for cryptographic identity checks and SDKs in Python, JavaScript, Java, Go and .NET.

|  | MCP | A2A |
| --- | --- | --- |
| Connects | An agent to tools and data | An agent to other agents |
| Typical exchange | "Run this query", "read this file" | "Handle this task and report back" |
| Unit of work | A tool call, usually short | A task, which may be long-running |
| Originated by | Anthropic, November 2024 | Google, April 2025 |
| Governed by | Agentic AI Foundation (Linux Foundation) | Agentic AI Foundation (Linux Foundation), since August 2026 |

## How it works, and why it matters for a commercial team

A2A has two roles, where a client agent puts together a task and a remote agent receives it and does the work. The remote agent advertises what it can do in an Agent Card, which is a JSON document listing its capabilities, so client agents can find the right one. Tasks can also be long-running, with notifications and status updates while the work is in progress.

Say you run a deal desk and an internal agent is preparing a renewal proposal. It could ask a finance platform's agent for the account's payment history and a contract system's agent for the current terms. Each remote agent works inside its own system's permissions and returns a result, and the internal agent assembles the draft.

That example shows both the value and the risk. The value is that work crosses system boundaries without your staff copying data between screens. The risk is that a decision now passes through several agents from several vendors, so if the proposal has a wrong discount in it, you need to know which agent introduced it, on what information, and who approved it.

That's why **lowob**'s view is that the record matters more than the wiring. A2A, like MCP, is wiring, which moves tasks but doesn't capture the decision, the reason, the owner or the expected outcome. For any multi-agent process on the commercial line, keep that record outside the agents, and have a person approve anything that reaches a client.

## How to evaluate A2A today

Most firms with 20 to 500 people won't build A2A agents themselves any time soon. They'll meet the protocol inside vendor products, which makes it a procurement question.

| Question for a vendor | Why it matters |
| --- | --- |
| Does your agent publish an A2A Agent Card? | Shows it can be called by agents from other platforms |
| Is the Agent Card signed? | Version 1.0 supports signed cards for identity checks |
| What permissions does a remote request run under? | A delegated task should not exceed the caller's rights |
| Is every inbound and outbound task logged with its result? | Needed to trace a multi-agent decision afterwards |
| Can tasks be set to return drafts rather than act? | Keeps client-facing actions behind a person |

It's a common mistake to treat interoperability as a reason to add agents, when more agents mean more hand-offs and more places for an error to get in. Start with one agent on one internal job, add a second only when there's a clear task to delegate, and keep the log.

## What lowob would do

- **A2A connects agents; MCP connects agents to tools.** Most real systems will use both.
- **It is now neutral infrastructure.** The Agentic AI Foundation, under the Linux Foundation, hosts it alongside MCP, and the major clouds support it.
- **Delegation spreads accountability.** Keep the decision record outside the agents.
- **Treat it as a buying criterion.** Ask vendors about Agent Cards, permissions and logs before building anything.

## Common questions

### What is the A2A protocol?

The Agent2Agent protocol is an open standard that lets AI agents from different vendors discover each other, delegate tasks and exchange status updates. It is hosted by the Agentic AI Foundation under the Linux Foundation, alongside MCP.

### What is the difference between A2A and MCP?

MCP connects an AI agent to tools and data sources. A2A connects one agent to another so they can share tasks. Google designed A2A to complement MCP.

### Who supports the Agent2Agent protocol?

More than 150 organizations by April 2026, according to the Linux Foundation, including AWS, Cisco, Google, IBM, Microsoft, Salesforce, SAP and ServiceNow.

### Do small businesses need A2A?

Rarely as something to build. It matters when you're choosing vendors, because it determines whether their agents can work with others you already use.

## Sources and notes

- [Agentic AI Foundation, A2A v1.0: a builder's guide, part 1](https://aaif.io/blog/a2a-v1-0-a-builder-s-guide-part-1-discovery-tasks-and-clients), August 27, 2026. Foundation blog by an individual contributor; source for the August 2026 move into the foundation.
- [The New Stack, Google's Agent2Agent protocol helps AI agents talk to each other](https://thenewstack.io/googles-agent2agent-protocol-helps-ai-agents-talk-to-each-other/), April 2025. Trade press report of Google's launch.
- [SD Times, Google's Agent2Agent protocol finds new home at the Linux Foundation](https://sdtimes.com/ai/googles-agent2agent-protocol-finds-new-home-at-the-linux-foundation/), June 23, 2025, and [Help Net Security](https://www.helpnetsecurity.com/2025/06/24/the-linux-foundation-agent2agent/), June 24, 2025. Trade press.
- [Linux Foundation, A2A protocol surpasses 150 organizations](https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year), April 9, 2026. Project host's press release; supporter counts are self-reported.
- The vendor questions and deal-desk example are **lowob**'s working method; the example is illustrative.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is the Agent2Agent (A2A) Protocol?. **lowob**. Published August 11, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-the-agent2agent-protocol/](https://lowob.com/research/what-is-the-agent2agent-protocol/)

BibTeX

```
@online{lowob2026whatistheagent2agentprot,
  author  = {{lowob RESEARCH}},
  title   = {What Is the Agent2Agent (A2A) Protocol?},
  organization = {lowob},
  date    = {2026-08-11},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/what-is-the-agent2agent-protocol/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- Aug 11, 2026: First published.

## Next move

Add the five A2A questions to your AI vendor checklist. Then at your next renewal or evaluation, ask each vendor whether its agent publishes an Agent Card and how delegated tasks are logged.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
