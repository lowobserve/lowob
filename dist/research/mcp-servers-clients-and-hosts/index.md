# MCP Servers, Clients and Hosts: Who Does What

Source: https://lowob.com/research/mcp-servers-clients-and-hosts/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Function: Strategy

> Summary: In MCP, the host is the AI app, the client is the connector inside it, and the server provides tools and data. Dated history and the spec definitions.

**An MCP host is the AI application that starts connections, an MCP client is the connector inside it that holds one connection to one server, and an MCP server is the program or service that provides context and capabilities to the client.** The Model Context Protocol specification names these three roles. A host can run many clients, one per server, and each client has a 1:1 relationship with its server. Local servers run as a program on the user's computer over stdio; remote servers run at a web address over Streamable HTTP.

**IN SHORT:** In MCP, the host is the AI app, the client is the app's plug for one server, and the server offers tools and data. Vendors often call the whole app "the client", which is shorthand, but the three words are worth keeping straight when you vet what an assistant is connected to.

## Key facts

| Field | Value |
| --- | --- |
| Terms | MCP host; MCP client; MCP server |
| Also called | Host: MCP app, AI app. Client: MCP connector. Server: MCP tool server. Vendor docs often call the whole app "the MCP client"; the spec separates host and client |
| Created by | David Soria Parra and Justin Spahr-Summers (Anthropic), per the MCP README |
| First released | Spec revision 2024-11-05; announced Nov 25, 2024 ([Anthropic](https://www.anthropic.com/news/model-context-protocol)) |
| Current version | Spec revision 2026-07-28 ([MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Standard body | The MCP project, under the Agentic AI Foundation (Linux Foundation) since Dec 9, 2025 ([MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), blog post 2025-12-09) |
| Transports | stdio (local, subprocess) and Streamable HTTP (remote); custom transports allowed |
| Official SDK tiers | Tier 1: TypeScript, Python, Go, C# (per the Jul 28, 2026 post, [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Related terms | Tool, resource, prompt, transport, connector, JSON-RPC, registry, OAuth |
| Checked | December 20, 2026 |

## What are an MCP host, client and server?

There are three roles, and each does one job.

- **MCP host:** an LLM application, such as an AI assistant or a code editor, that initiates connections to MCP servers and creates one client for each.
- **MCP client:** a connector inside the host that maintains one connection to one MCP server.
- **MCP server:** a program or service that provides context and capabilities to MCP clients by exposing tools, resources and prompts.

Here's a plain example. Say you use an AI assistant app and add your company's CRM to it. The app is the host, and when you connect the CRM, it creates a client for that connection. The CRM vendor's MCP server, running at a web address, offers tools such as "find account" and "list open deals", and the client calls those tools when you ask about a customer.

![A person asks the host app a question; the host picks a tool from its servers' lists; the right client calls its server, which runs it; risky actions wait for approval; the result returns to the host.](https://lowob.com/assets/research/visuals/mcp-servers-clients-and-hosts-2.svg)

One host, one client per server, many tools

Text version of this visual

1. Person: You ask the assistant a question: Inside the host app.
2. Agent: The host decides it needs a tool: Reads the tool lists it has.
3. Tool call: A client calls its server: One client per server.
4. Data: The server runs the tool: In its own system, with its permissions.
5. Person approves: You approve risky actions: Writes and sends need a person.
6. Output: The answer comes back: Through client and host.

Notice the approval step. Reading is one thing; writes and sends need a person.

## How do the three roles connect?

One host runs many clients, and each client links to exactly one server. In the 2026-07-28 spec, a host application creates and manages multiple clients, each with a 1:1 relationship with a particular server. The model then sees the combined list of tools, so keep that list short, because each tool definition uses part of the model's context.

"Server" doesn't mean a big computer, since an MCP server can be a small program on a laptop. It also isn't a web server, which serves pages to browsers, while an MCP server serves tools, resources and prompts to AI apps. If you want to know what a server offers, see [MCP tools, resources and prompts](https://lowob.com/research/mcp-tools-resources-and-prompts/).

## Local vs remote servers: what is the difference?

A local server runs as a program on your computer and the host talks to it over stdio (standard input and output), while a remote server runs at a web address and the client reaches it over Streamable HTTP. Local servers are still common for files and developer tools, but many business tools now offer a remote one.

**lowob**'s fuller comparison is [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/). For cost, see [what it costs to run an MCP server](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/).

## Who is the host in Claude, ChatGPT, Cursor and VS Code?

In Claude, ChatGPT, Grok Build (formerly Cursor) and VS Code, the host is the assistant app or editor itself, and it creates a client for each server you connect.

Vendors blur host and client, and many docs say "Claude is an MCP client" or "the MCP client" for the whole app. In the specification, the app is the host and the client is the connector inside it, one per server. The OpenAI Agents SDK, for example, lists servers in an `mcp_servers` setting on an agent, which is that SDK's own wording. This page uses the specification's three words.

## How did the roles come about?

The three roles were in the first specification, revision 2024-11-05, written by MCP's creators at Anthropic. Before MCP, each AI app needed a custom integration for each data source. Because every client and server speaks the same protocol, an app only has to write one client implementation, and any server that follows the protocol can plug into it, whichever vendor it comes from.

| Date | Milestone | Source |
| --- | --- | --- |
| Nov 19, 2024 | First commit in the reference servers repository ("Port over Slack server") | [servers repository](https://github.com/modelcontextprotocol/servers), git log |
| Nov 25, 2024 | MCP announced. Claude Desktop supports local MCP servers, with pre-built servers for Google Drive, Slack, GitHub, Git, Postgres and Puppeteer | [Anthropic](https://www.anthropic.com/news/model-context-protocol) |
| Mar 26, 2025 | Streamable HTTP replaces HTTP+SSE, making remote servers simpler to host | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2025-03-26 changelog |
| May 1, 2025 | Anthropic Integrations extends MCP from local servers on Claude Desktop to remote servers on web and desktop | [Claude resources](https://claude.com/resources/articles/integrations) |
| Dec 9, 2025 | The MCP project reports "10,000 active servers" and 97 million monthly SDK downloads (project-reported figures) | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), blog post 2025-12-09 |
| Jul 28, 2026 | Stateless revision: each request carries its own version and capabilities, so any request can reach any server instance behind a plain load balancer | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2026-07-28 GA post |

Where things stand today, the three-role model hasn't changed since the first revision. What has changed is how hosts reach servers, and the 2026-07-28 revision makes remote servers easier to run at scale.

## How do you choose and vet a server?

Ask these five questions before you connect any MCP server, and copy them into your checklist:

1. Who publishes it: the system's own vendor, or a third party?
2. Local (a program on the computer) or remote (a web address)?
3. What tools does it offer? Which only read, and which write or send?
4. How does it sign in: OAuth for you, or a shared key?
5. Which host apps support it, and who can switch it off?

You usually don't need to run your own server, because many business tools publish an official remote server you connect to by signing in. You only run your own when your data sits on your own machine or your vendor doesn't offer one. If you're after lists, see [best MCP servers for GTM](https://lowob.com/research/best-mcp-servers-for-gtm/) and [best MCP servers for small business](https://lowob.com/research/best-mcp-servers-for-small-business/), and for the risks there's the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/).

## What lowob would do

List the MCP servers your team's assistants already use, and mark each one local or remote, and read-only or write. Anything that writes or sends and signs in with a shared key goes to the top of the review pile.

## Common questions

### What is the difference between an MCP client and an MCP host?

The host is the AI application. The client is a connector inside it that holds one connection to one server. A host can run many clients.

### Who is the host in Claude or ChatGPT?

It's the assistant app itself, which creates clients for the servers you connect.

### Is an MCP server a real server?

It's a program that speaks MCP, and it isn't necessarily a big computer. A local one runs on your machine as a subprocess, and a remote one runs at a web address.

### Can a server also be a client?

One program can do both jobs, because the spec's roles describe each connection. A program that offers tools on one connection can open its own connection to another server, and there it's acting as the host and client. So check what a program does on each connection.

### Are MCP servers free?

The protocol is free. A given server may be free, bundled with a paid plan, or priced by use, so check the vendor.

### Where do I find servers?

In vendor docs, directories, and the official MCP Registry, which is in preview. See [what is an MCP registry?](https://lowob.com/research/what-is-an-mcp-registry/)

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Open the connector settings in the assistant your team uses most and answer the five questions above for each server on the list. If you can't tell who publishes one or what it can write to, switch it off until you can.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-mcp-servers-clients-and-hosts) Starts with a free one-hour consultation.

## Sources

- [Introducing the Model Context Protocol, Anthropic, Nov 25, 2024](https://www.anthropic.com/news/model-context-protocol)
- [Model Context Protocol specification repository](https://github.com/modelcontextprotocol/modelcontextprotocol): architecture page (2026-07-28), 2025-03-26 changelog, blog posts of Dec 9, 2025 and Jul 28, 2026
- [MCP reference servers repository](https://github.com/modelcontextprotocol/servers)
- [Integrations, Claude resources, May 1, 2025](https://claude.com/resources/articles/integrations)
- Related on **lowob**: [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/), [Remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/), [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). MCP Servers, Clients and Hosts: Who Does What. **lowob**. Published December 20, 2026, updated December 20, 2026. [https://lowob.com/research/mcp-servers-clients-and-hosts/](https://lowob.com/research/mcp-servers-clients-and-hosts/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 20, 2026: First published.
