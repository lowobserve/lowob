# How the Model Context Protocol came about, and how it spread

Source: https://lowob.com/research/how-mcp-came-about/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Who created MCP, why, and how it spread: every spec revision from 2024-11-05 to 2026-07-28 and the Linux Foundation move. Sourced.

<section id="answer">

**The Model Context Protocol (MCP) is an open standard that lets AI applications connect to external tools and data through one common interface.** Anthropic announced it on November 25, 2024, and donated it to the Agentic AI Foundation, a Linux Foundation fund, on December 9, 2025. An MCP server describes what it offers (tools, resources and prompts); an MCP client inside an AI app reads that list and calls it. The current specification revision is 2026-07-28.

</section>

**IN SHORT:** MCP is a shared plug standard, so one AI app can use many different tools and data sources without custom wiring for each. It was created at Anthropic by David Soria Parra and Justin Spahr-Summers, and it moved to neutral Linux Foundation governance a little over a year after launch. The newest revision, 2026-07-28, made the protocol stateless, so servers written for 2025 revisions need updates.

## Key facts

| Fact | Detail |
|---|---|
| Created by | David Soria Parra and Justin Spahr-Summers, at Anthropic ([MCP README](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/README.md)) |
| First released | Announced November 25, 2024; the first specification revision is dated 2024-11-05 ([Anthropic](https://www.anthropic.com/news/model-context-protocol), [MCP docs.json](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/docs.json)) |
| Current version | Revision 2026-07-28 ([changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/changelog.mdx)). Whether it is final or a release candidate is not stated in the spec index, so not confirmed as of December 20, 2026 |
| Revisions so far | 2024-11-05, 2025-03-26, 2025-06-18, 2025-11-25, 2026-07-28 ([changelogs](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-11-25/changelog.mdx)) |
| Governance | Agentic AI Foundation, Linux Foundation, since December 9, 2025 ([MCP blog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md)) |
| Scale cited by the project | 97 million monthly SDK downloads and 10,000 active servers on December 9, 2025. No newer primary count was found ([MCP blog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md)) |
| License | MIT |

Visual: MCP went from an Anthropic release to a Linux Foundation standard in about a year

1. Nov 25, 2024 (origin): Anthropic announces MCP. Source: anthropic.com/news.
2. Mar 26, 2025 (standard): OAuth 2.1 + Streamable HTTP. Source: spec changelog.
3. May 22, 2025 (adoption): MCP connector in Claude API. Source: anthropic-sdk changelog.
4. Jun 18, 2025 (standard): Elicitation, structured output. Source: spec changelog.
5. Sep 8, 2025 (release): MCP Registry preview. Source: MCP blog.
6. Nov 25, 2025 (standard): Tasks; formal governance. Source: spec changelog.
7. Dec 9, 2025 (shift): Donated to Agentic AI Foundation. Source: MCP blog.
8. Jul 28, 2026 (standard): Stateless revision. Source: spec changelog.
9. Now, Dec 2026: Where it stands: revision 2026-07-28; Linux Foundation governance

## How it came about

MCP was created at Anthropic, announced on November 25, 2024, backed by support statements from OpenAI, Microsoft, Google Cloud and GitHub by November 2025, and handed to the Linux Foundation's Agentic AI Foundation on December 9, 2025. "Read" below means **lowob** read the primary record on December 20, 2026.

| Date | Milestone | Source | Evidence |
|---|---|---|---|
| November 5, 2024 | First specification revision (revisions are named by date). | [MCP docs.json](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/docs.json) | Read |
| November 25, 2024 | Anthropic announces MCP with the spec, SDKs and pre-built servers (Google Drive, Slack, GitHub, Git, Postgres, Puppeteer). Block and Apollo are named as integrators. | [Anthropic](https://www.anthropic.com/news/model-context-protocol) | Read |
| March 26, 2025 | Revision 2025-03-26: an OAuth 2.1 authorization framework, a Streamable HTTP transport that replaces HTTP+SSE, and tool annotations (read-only, destructive). | [Changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-03-26/changelog.mdx) | Read |
| March 2025 | OpenAI adds MCP support to its Agents SDK. | Secondary reports only | Not confirmed from OpenAI's own page as of December 20, 2026 |
| May 22, 2025 | Anthropic's API adds an MCP connector, so the Messages API can call remote MCP servers. | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) | Read |
| June 18, 2025 | Revision 2025-06-18: structured tool output, elicitation (servers can ask users for input), servers become OAuth resource servers, JSON-RPC batching removed. | [Changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-06-18/changelog.mdx) | Read |
| September 8, 2025 | The MCP Registry launches in preview: an open catalog and API of public servers. | [MCP blog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-09-08-mcp-registry-preview.md) | Read |
| November 25, 2025 | Revision 2025-11-25: experimental tasks, URL-mode elicitation, tool calling inside sampling, Client ID Metadata Documents, formal governance. The first anniversary post went out the same day. | [Changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-11-25/changelog.mdx), [anniversary post](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-11-25-first-mcp-anniversary.md) | Read |
| November 2025 | The anniversary post carries support statements from OpenAI, Microsoft, Google Cloud and GitHub, and counts 58 maintainers. | [Anniversary post](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-11-25-first-mcp-anniversary.md) | Read |
| December 9, 2025 | Anthropic donates MCP to the Agentic AI Foundation (AAIF), a directed fund under the Linux Foundation co-founded by Anthropic, Block and OpenAI. The other founding projects are Block's goose and OpenAI's AGENTS.md. | [MCP blog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md) | Read |
| July 28, 2026 | Revision 2026-07-28: a stateless protocol (no sessions, no initialize handshake), `server/discover`, `subscriptions/listen`, tasks moved to an official extension, multi round-trip requests, `iss` validation. | [Changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/changelog.mdx) | Read |
| September 22, 2026 | Anthropic's API adds MCP tool-list pinning in beta. | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) | Read |
| December 2026 | The TypeScript SDK's main branch is at 2.0.0-alpha.0. | [typescript-sdk package.json](https://raw.githubusercontent.com/modelcontextprotocol/typescript-sdk/main/package.json) | Read |

## Why did MCP happen?

1. **The N-by-M problem.** Every AI app needed custom code for every tool. With N apps and M tools that is N times M integrations. A shared protocol makes it N plus M.
2. **Models were ready, plumbing wasn't.** Function calling (June 2023) let models request actions, but each vendor's tool format differed. MCP standardized the layer between app and tool, borrowing JSON-RPC and ideas from the Language Server Protocol used by code editors.
3. **It was open from day one.** An MIT license, a public spec and public SDKs meant rivals could adopt it without asking.
4. **Security forced fast revisions.** Remote servers acting on user data needed real authorization, so each 2025 revision tightened OAuth. See [how OAuth came to be](https://lowob.com/research/how-oauth-came-to-be/).
5. **It got a neutral home.** Moving to the Linux Foundation in December 2025 removed the "Anthropic's protocol" objection for competitors and enterprises.

For the bigger arc that MCP sits in, see [from chatbots to agents](https://lowob.com/research/from-chatbots-to-agents-timeline/).

## Where does MCP stand in December 2026?

The current listed revision is 2026-07-28, the biggest change since launch. MCP is now stateless and drops `initialize`, sessions and SSE resumability. Servers written for 2025 revisions need updates.

Governance sits with the AAIF under the Linux Foundation. Lead and core maintainers set technical direction through Specification Enhancement Proposals (SEPs). The project's December 9, 2025 post named these clients: ChatGPT, Claude, Gemini, Microsoft Copilot and Visual Studio Code. Treat that list as dated; it describes December 2025.

Pricing is starting to move onto MCP too. Zapier will count each successful MCP tool call as one task from January 5, 2027, per **lowob**'s [prices page](https://lowob.com/research/ground-control/prices/).

## What does it look like in practice?

A sales team's CRM publishes one MCP server. Claude, ChatGPT and an in-house agent can all search its deals and add notes through that one server, instead of three separate integrations.

## What gets mixed up?

- **MCP vs API.** The API is the system's own interface. MCP is a layer AI apps can discover and call, and an MCP server usually wraps a product's existing API. See [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/).
- **MCP vs A2A.** MCP connects an agent to tools. A2A connects agents to agents. See [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/).
- **MCP vs plugins.** Earlier chat plugins were vendor-specific. MCP works across vendors.

## What we'd do

1. **If you sell software, publish an MCP server.** It is close to table stakes for being usable by AI assistants. List it in the MCP Registry.
2. **If you run agents, plan a migration to 2026-07-28.** Ask each vendor which revision they support.
3. **Treat every MCP server as code with access to your data.** Review scopes and work through the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/).
4. **Ask five questions of any vendor's MCP server.**
   1. Which revision does it implement: 2025-06-18, 2025-11-25 or 2026-07-28?
   2. Is it remote (Streamable HTTP) or local (stdio)?
   3. Does it use OAuth with per-user consent, or a shared token?
   4. Which tools are marked read-only and which destructive?
   5. Is it listed in the official MCP Registry?

For the basics, start with [what the Model Context Protocol is](https://lowob.com/research/what-is-the-model-context-protocol/). For servers worth trying, see [best MCP servers for GTM](https://lowob.com/research/best-mcp-servers-for-gtm/).

## Common questions

### Who created MCP?

David Soria Parra and Justin Spahr-Summers at Anthropic. Anthropic announced it on November 25, 2024.

### Who owns MCP now?

Since December 9, 2025, it has been a project of the Agentic AI Foundation under the Linux Foundation. Maintainers keep technical control.

### What is the latest MCP version?

Revision 2026-07-28, which made the protocol stateless.

### What changed in MCP 2026-07-28?

There are no sessions and no initialize handshake. Servers advertise themselves through `server/discover`, and change notifications use `subscriptions/listen`.

### Does OpenAI support MCP?

OpenAI is an AAIF co-founder, and the project's November 2025 anniversary post carries a support statement from OpenAI. **lowob** hasn't confirmed the date OpenAI added it to its Agents SDK.

### Is MCP an API?

No. MCP is a protocol for how AI apps find and call tools. A server usually wraps a product's existing API.

### Is MCP open source?

Yes. The specification and SDKs are MIT licensed, and the project has been under the Agentic AI Foundation since December 9, 2025.

### Do I need an API key for MCP?

For remote servers, MCP specifies OAuth 2.1-based authorization rather than pasted keys. Local stdio servers use whatever credentials you configure on your machine.

### How many MCP servers exist?

The project cited 10,000 active servers on December 9, 2025. No newer primary count was found.

## Sources

- [Anthropic, introducing MCP](https://www.anthropic.com/news/model-context-protocol)
- [MCP repository README](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/README.md) and [docs.json](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/docs.json)
- MCP changelogs: [2025-03-26](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-03-26/changelog.mdx), [2025-06-18](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-06-18/changelog.mdx), [2025-11-25](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-11-25/changelog.mdx), [2026-07-28](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/changelog.mdx)
- MCP blog: [Registry preview](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-09-08-mcp-registry-preview.md), [first anniversary](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-11-25-first-mcp-anniversary.md), [joining the Agentic AI Foundation](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md)
- [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) and [typescript-sdk package.json](https://raw.githubusercontent.com/modelcontextprotocol/typescript-sdk/main/package.json)
- [**lowob** prices page](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [MCP vs A2A: How the Two Agent Protocols Fit Together](https://lowob.com/research/mcp-vs-a2a/)
- [MCP vs API Integrations: What Changes and What Does Not](https://lowob.com/research/mcp-vs-api-integrations/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
- [The Best MCP Servers for Sales and Marketing Teams](https://lowob.com/research/best-mcp-servers-for-gtm/)
- [What Is the Agent2Agent (A2A) Protocol?](https://lowob.com/research/what-is-the-agent2agent-protocol/)
