# How the Model Context Protocol came about, and how it spread

Source: https://lowob.com/research/how-mcp-came-about/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Who created MCP, why, and how it spread: every spec revision from 2024-11-05 to 2026-07-28 and the Linux Foundation move. Sourced.

**The Model Context Protocol (MCP) started at Anthropic in November 2024 and became a shared industry standard in about a year. OpenAI added it in March 2025, Microsoft, Google Cloud and GitHub had backed it by November 2025, and on December 9, 2025 it moved to a Linux Foundation fund.** MCP is an open standard that lets AI apps connect to outside tools and data in one common way. An MCP server describes what it offers, and an MCP client inside an AI app reads that list and uses it. The current revision is 2026-07-28.

**IN SHORT:** MCP is a shared plug, so one AI app can use lots of tools without custom wiring for each one. David Soria Parra and Justin Spahr-Summers created it at Anthropic. The newest revision, 2026-07-28, dropped sessions, so servers written for the 2025 revisions need updates to use it.

## Key facts

| Fact | Detail |
| --- | --- |
| Created by | David Soria Parra and Justin Spahr-Summers, at Anthropic ([MCP README](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/README.md)) |
| First released | Announced November 25, 2024; the first specification revision is dated 2024-11-05 ([Anthropic](https://www.anthropic.com/news/model-context-protocol), [MCP docs.json](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/docs.json)) |
| Current version | Revision 2026-07-28, final, released July 28, 2026 ([changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/changelog.mdx)) |
| Governance | Agentic AI Foundation, Linux Foundation, since December 9, 2025 ([MCP blog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md)) |
| Scale cited by the project | 97 million monthly SDK downloads and 10,000 active servers, as of December 9, 2025; close to half a billion downloads a month by July 2026 ([MCP blog](https://blog.modelcontextprotocol.io/posts/2026-07-28/)) ([MCP blog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md)) |
| License | Moving from MIT to Apache 2.0. New code and spec contributions are Apache 2.0, and older ones stay MIT until their authors agree to relicense ([LICENSE file](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/LICENSE), read December 23, 2026) |

![MCP was announced in November 2024, revised four times, adopted across the major AI platforms in 2025, and moved to the Linux Foundation in December 2025.](https://lowob.com/assets/research/visuals/how-mcp-came-about-1.svg)

MCP went from an Anthropic release to a Linux Foundation standard in about a year

Text version of this visual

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

Going from one company's release to neutral ownership took a little over a year, and this table has every specification revision along with the main adoption dates.

| Date | Milestone | Source |
| --- | --- | --- |
| November 5, 2024 | First specification revision. Revisions are named by date. | [MCP docs.json](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/docs.json) |
| November 25, 2024 | Anthropic announces MCP with the spec, developer kits and ready-made servers for Google Drive, Slack, GitHub, Git, Postgres and Puppeteer. Block and Apollo are named as early users. | [Anthropic](https://www.anthropic.com/news/model-context-protocol) |
| March 26, 2025 | Revision 2025-03-26 adds sign-in rules based on OAuth 2.1, a new way to reach remote servers (Streamable HTTP, which replaces HTTP+SSE), and labels that mark a tool as read-only or destructive. | [Changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-03-26/changelog.mdx) |
| March 26, 2025 | OpenAI adds MCP support to its Agents SDK (release v0.0.7). | [openai-agents-python releases](https://github.com/openai/openai-agents-python/releases/tag/v0.0.7) |
| May 22, 2025 | Anthropic's API adds an MCP connector, so the Messages API can call remote MCP servers. | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) |
| June 18, 2025 | Revision 2025-06-18 adds structured tool output and elicitation (a server can ask the user for input), tightens sign-in, and removes JSON-RPC batching. | [Changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-06-18/changelog.mdx) |
| September 8, 2025 | The MCP Registry launches in preview: an open catalog of public servers. | [MCP blog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-09-08-mcp-registry-preview.md) |
| November 25, 2025 | Revision 2025-11-25 adds experimental tasks for long jobs and formal governance. The same day's anniversary post carries support statements from OpenAI, Microsoft, Google Cloud and GitHub, and counts 58 maintainers. | [Changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-11-25/changelog.mdx), [anniversary post](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-11-25-first-mcp-anniversary.md) |
| December 9, 2025 | Anthropic donates MCP to the Agentic AI Foundation (AAIF), a fund under the Linux Foundation co-founded by Anthropic, Block and OpenAI. Block's goose and OpenAI's AGENTS.md join it as founding projects. | [MCP blog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md) |
| July 28, 2026 | Revision 2026-07-28 makes the protocol stateless: each request stands alone, with no session to open first. Tasks move to an official extension. | [Changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/changelog.mdx) |
| September 22, 2026 | Anthropic's API adds MCP tool-list pinning in beta. | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) |
| December 17, 2026 | The TypeScript SDK ships version 2.6.0. The older 1.x line gets an update the same day (1.32.3). | [typescript-sdk releases](https://github.com/modelcontextprotocol/typescript-sdk/releases) |

![How MCP connects to the terms around it. The term MCP sits in the middle, linked to MCP server, MCP client, MCP host, tool call, API, A2A, OAuth 2.1, JSON-RPC.](https://lowob.com/assets/research/visuals/how-mcp-came-about-2.svg)

How MCP connects to the terms around it

Text version of this visual

- The term: MCP
- Related: MCP server
- Related: MCP client
- Related: MCP host
- Related: tool call
- Related: API
- Related: A2A
- Related: OAuth 2.1
- Related: JSON-RPC
- Related: MCP Registry

## Why did MCP happen?

1. **Too many custom connections.** Every AI app needed its own code for every tool, so five apps and 20 tools meant 100 connections. With a shared standard it's 25, since each app and each tool only gets built once.
2. **Models were ready, the wiring wasn't.** Function calling (June 2023) let models ask for an action, but each vendor had its own format for it. MCP set one format between the app and the tool, and it borrowed from JSON-RPC, a simple way to send commands as text, and from the Language Server Protocol that code editors use.
3. **It was open from day one.** It came with an MIT license and a public spec, so rivals could adopt it without asking anyone.
4. **Security forced fast revisions.** Remote servers that act on your data needed real sign-in, so each 2025 revision tightened how it uses OAuth, the standard behind "allow this app to access your account". See [how OAuth came to be](https://lowob.com/research/how-oauth-came-to-be/).
5. **It got a neutral home.** Once it moved to the Linux Foundation in December 2025, it was harder for competitors and enterprises to turn it down as "Anthropic's protocol".

If you want the bigger arc that MCP sits in, see [from chatbots to agents](https://lowob.com/research/from-chatbots-to-agents-timeline/).

## Where does MCP stand in December 2026?

The current revision is 2026-07-28, and it's the biggest change since launch. MCP doesn't open a session before work starts anymore, and you can't resume a dropped connection the old way. In spec terms, `initialize`, sessions and SSE resumability are gone, so servers written for 2025 revisions need updates to support it.

It's worth planning for the next one too. Going by the dates above, the gaps between revisions were about five, three, five and eight months, so there were four updates in under 21 months. If you run your own MCP server, set time aside for an update about twice a year. If you only use other companies' servers, ask which revision they support when you sign and again at renewal. A vendor still on 2025-06-18 is already two revisions behind.

The project sits with the AAIF, under the Linux Foundation, and its lead and core maintainers set the technical direction through public proposals. On December 9, 2025 the project named these apps among its clients: ChatGPT, Claude, Cursor, Gemini, Microsoft Copilot and Visual Studio Code.

Billing for MCP use is starting to show up too. Zapier's MCP tool calls are free until noon ET on January 5, 2027, and after that each successful call counts as one task, per [**lowob**'s price records](https://lowob.com/research/ground-control/prices/).

## What does it look like in practice?

Say a sales team's CRM publishes one MCP server. Claude, ChatGPT and an in-house agent can all search its deals and add notes through that one server, so there's no need for three separate integrations.

## What gets mixed up?

- **MCP vs API.** The API is the system's own interface, while MCP is a layer that AI apps can discover and call. An MCP server usually wraps a product's existing API. See [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/).
- **MCP vs A2A.** MCP connects an agent to tools. A2A connects agents to agents. See [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/).
- **MCP vs plugins.** The earlier chat plugins were tied to one vendor, and MCP works across vendors.

## What lowob would do

1. **If you sell software, publish an MCP server.** More buyers are going to expect their AI assistants to be able to use your product. List the server in the MCP Registry too.
2. **If you run agents, plan a move to 2026-07-28.** Ask each vendor which revision they support and when they'll switch.
3. **Treat every MCP server as code with access to your data.** Review its scopes and work through the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/).
4. **Ask five questions of any vendor's MCP server.**
5. Which revision does it implement: 2025-06-18, 2025-11-25 or 2026-07-28?
6. Is it remote (Streamable HTTP) or local (stdio)?
7. Does it use OAuth with per-user consent, or a shared token?
8. Which tools are marked read-only and which destructive?
9. Is it listed in the official MCP Registry?

For the basics, start with [what the Model Context Protocol is](https://lowob.com/research/what-is-the-model-context-protocol/). For servers worth trying, see [best MCP servers for GTM](https://lowob.com/research/best-mcp-servers-for-gtm/).

## Common questions

### Who created MCP?

David Soria Parra and Justin Spahr-Summers at Anthropic. Anthropic announced it on November 25, 2024.

### Who owns MCP now?

Since December 9, 2025, it has been a project of the Agentic AI Foundation under the Linux Foundation. Maintainers keep technical control.

### What is the latest MCP version?

Revision 2026-07-28, which made the protocol stateless.

### What changed in MCP 2026-07-28?

There are no sessions or opening handshake anymore, so each request stands alone. Servers describe themselves through `server/discover`, and change notices use `subscriptions/listen`.

### Does OpenAI support MCP?

Yes. OpenAI added MCP to its Agents SDK on March 26, 2025, and it's a co-founder of the AAIF. The project's November 2025 anniversary post also carries a support statement from OpenAI.

### Is MCP an API?

No. MCP is a protocol for how AI apps find and call tools. A server usually wraps a product's existing API.

### Is MCP open source?

Yes. The project started under the MIT license and is moving to Apache 2.0. New code and spec contributions are Apache 2.0, and older ones stay MIT until their authors agree to the change ([LICENSE file](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/LICENSE)). It has been under the Agentic AI Foundation since December 9, 2025.

### Do I need an API key for MCP?

Not for the protocol itself. Authorization is optional in MCP, and when a remote server does ask you to sign in, the spec bases that on OAuth 2.1 instead of a pasted key. Local stdio servers use whatever credentials you configure on your machine.

### How many MCP servers exist?

The project cited 10,000 active servers on December 9, 2025, but that's its own count and it's a year old.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Start by listing the tools your AI apps connect to, and ask each vendor which MCP revision its server runs. If you want it wired into the tools you already use, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-mcp-came-about) Starts with a free one-hour consultation.

## Sources

- [Anthropic, introducing MCP](https://www.anthropic.com/news/model-context-protocol)
- [MCP repository README](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/README.md) and [docs.json](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/docs.json)
- MCP changelogs: [2025-03-26](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-03-26/changelog.mdx), [2025-06-18](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-06-18/changelog.mdx), [2025-11-25](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-11-25/changelog.mdx), [2026-07-28](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/changelog.mdx)
- MCP blog: [Registry preview](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-09-08-mcp-registry-preview.md), [first anniversary](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-11-25-first-mcp-anniversary.md), [joining the Agentic AI Foundation](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md)
- [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) and [typescript-sdk releases](https://github.com/modelcontextprotocol/typescript-sdk/releases)
- [**lowob** prices page](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How the Model Context Protocol came about, and how it spread. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/how-mcp-came-about/](https://lowob.com/research/how-mcp-came-about/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added how often MCP has been revised and what that means if you run or buy a server.
- December 23, 2026: Corrected the license, which is moving from MIT to Apache 2.0, the time from launch to the Linux Foundation, and the answer on API keys.
- December 20, 2026: First published.
