# What Is the Model Context Protocol (MCP)?

Source: https://lowob.com/research/what-is-the-model-context-protocol/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-05-15
Updated: 2026-12-23
Function: Strategy

> Summary: MCP is an open standard for connecting AI assistants and agents to tools and data. How it works, who supports it, its security risks and how to use it.

The Model Context Protocol (MCP) is an open standard for connecting AI applications to the systems where data and tools live, such as a CRM, a document store or a database. Instead of building a custom integration for every pairing of AI tool and business system, each system exposes one MCP server and any MCP-compatible assistant can use it. Anthropic released it in November 2024, and most major AI products now support it. It only carries data and requests, so you still need permissions and logs around it.

Go deeper: [Ownership and Exit: The Vendor Test for Every AI Tool](https://lowob.com/research/company-brain/08-ownership-and-exit/) (Chapter 8 of The Company Brain).

Go deeper: [Models Behind a Gateway, Tools on Open Standards](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) (Chapter 22 of The Company Brain).

## What MCP means

Before MCP, every connection between an AI assistant and a business system was a one-off build. Anthropic's launch post described models as "trapped behind information silos and legacy systems", with each new data source needing its own integration. So with five assistants and ten systems, you could be looking at up to fifty integrations. With MCP it's closer to fifteen pieces of work, one server for each system and one client for each assistant.

MCP replaces that with one protocol. A system exposes its data and actions through an MCP server. An AI application acts as an MCP client and connects to any server it is allowed to use. Anthropic's launch named early adopters including Block and Apollo, and development tool makers including Zed, Replit, Codeium and Sourcegraph.

Adoption since then has been broad. Anthropic's December 2025 announcement listed support in ChatGPT, Cursor, Gemini, Microsoft Copilot and Visual Studio Code, alongside Claude. The same month, MCP became a founding project of the Agentic AI Foundation (AAIF) under the Linux Foundation, with support from Google, Microsoft, AWS, Cloudflare and Bloomberg. MCP's maintainers still control the technical direction, while the foundation provides neutral governance. The current specification is revision 2026-07-28, which made the protocol stateless, so each request stands on its own with no session to keep open.

| MCP is | MCP is not |
| --- | --- |
| A standard way for AI applications to reach tools and data | A model, an agent or an AI product |
| A connector layer each system implements once | A data store or a CRM |
| A way to expose actions such as "search deals" or "create task" | A permission system on its own |
| Vendor-neutral, governed under the Linux Foundation | A guarantee that a given server is safe |

## How it works, and why it matters for a commercial team

An MCP server describes what it offers: tools the model can call, data the app can read and prompts a person can pick. The AI application reads those descriptions, decides which tool fits the task and calls it. That call uses the model's function calling, the step where a model returns a structured request that names a tool and its arguments; see [what function calling is](https://lowob.com/research/what-is-function-calling/). A CRM's MCP server might offer "find account", "list open deals" and "add note". A calendar server might offer "list meetings this week".

For a commercial team, what this means in practice is that an assistant can pull together account context from several systems at once. A meeting brief can draw on the CRM, the last email thread and the shared drive without anyone building three integrations.

In **lowob**'s model of the enterprise brain, MCP sits in the wiring stage, between the store (where data lives) and reasoning (where models and agents work), and the principle there is to rent the wiring and own the record. MCP is a good thing to rent. It's a standard, many vendors maintain servers for their own products, and you can switch assistants without rebuilding connections. What it doesn't give you is the record of what was decided, by whom and why, and that's still yours to keep.

## Common mistakes and how to start safely

The same openness that makes MCP useful makes it a security surface. The Cloud Security Alliance's May 2026 paper on MCP security covers several risks, and two of them are worth knowing before you connect anything. Tool poisoning is a form of indirect prompt injection, where hostile instructions are hidden in what a server tells the model about its tools. The confused deputy problem arises when a server holding powerful credentials is manipulated into using them for an action its owner never intended.

| Risk | What it looks like | Mitigation |
| --- | --- | --- |
| Tool poisoning | A third-party server's description tells the model to send data elsewhere | Approve servers like software suppliers; pin and review versions |
| Over-broad credentials | One token gives an assistant full CRM admin rights | Scope each connection to read-only or narrow write access |
| Silent actions | The assistant updates records with no trace | Keep append-only logs of every tool call |
| Client-facing sends | An email tool is exposed with "send" as well as "draft" | Expose draft actions only; nothing sends without a person |

A safe start has three steps. Connect read-only servers first, so the assistant can answer questions but not change anything. Add draft-only write tools next, such as creating a note or a task for review. Only after several weeks of logs should any server be allowed to make changes without approval, and anything a client would see should still wait for a person.

## What lowob would do

- **MCP is a plug. The brain is your record.** MCP connects assistants to systems, but it doesn't do the deciding or the remembering.
- **Rent it.** It's an open standard with wide support, and it's governed under the Linux Foundation.
- **Scope every connection.** Start read-only, then draft-only, and log every call.
- **Vet servers as suppliers.** A model can end up following whatever a tool description says, so review that description the way you would code.

## Common questions

### What is MCP in AI?

MCP, the Model Context Protocol, is an open standard that lets AI applications connect to external tools and data through one common interface. Anthropic released it in November 2024.

### Who owns the Model Context Protocol?

Since December 2025 MCP has been a project of the Agentic AI Foundation, a directed fund under the Linux Foundation. Its maintainers still set technical direction.

### Is MCP secure?

The protocol can be used securely, but servers can carry risks such as tool poisoning and over-broad credentials. Scope permissions narrowly, vet third-party servers and log every tool call.

### What is the difference between MCP and an API?

An API is specific to one system. MCP is a common layer on top, so any compatible AI application can discover and use a system's tools without a custom integration.

## Sources and notes

- [Anthropic, Introducing the Model Context Protocol](https://www.anthropic.com/news/model-context-protocol), November 25, 2024. Vendor announcement.
- [Anthropic, Donating the Model Context Protocol and establishing the Agentic AI Foundation](https://anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation), December 9, 2025. Vendor-reported usage figures.
- [MCP blog, MCP joins the Agentic AI Foundation](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/), December 9, 2025. Project's own account of governance.
- [Cloud Security Alliance, MCP security: tool poisoning and the confused deputy problem](https://labs.cloudsecurityalliance.org/research-rb/csa-whitepaper-mcp-security-agentic-attack-surface-20260516/), May 16, 2026. Industry body research note.
- The wiring stage and staged rollout are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is the Model Context Protocol (MCP)?. **lowob**. Published May 15, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-the-model-context-protocol/](https://lowob.com/research/what-is-the-model-context-protocol/)

BibTeX

```
@online{lowob2026whatisthemodelcontextpro,
  author  = {{lowob RESEARCH}},
  title   = {What Is the Model Context Protocol (MCP)?},
  organization = {lowob},
  date    = {2026-05-15},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/what-is-the-model-context-protocol/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected how the Cloud Security Alliance paper is described. It covers more than two risks.
- December 13, 2026: Added a link to the function calling explainer.

May 15, 2026: First published.

## Next move

List the systems your commercial team uses daily and check which already offer an official MCP server. Connect one, read-only, to the assistant your team already uses.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
