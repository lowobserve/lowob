# MCP Servers, Clients and Hosts: Who Does What

Source: https://lowob.com/research/mcp-servers-clients-and-hosts/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: In MCP, the host is the AI app, the client is the connector inside it, and the server provides tools and data. Dated history and the spec definitions.

<section id="answer">

**An MCP host is the AI application that starts connections, an MCP client is the connector inside it that holds one connection to one server, and an MCP server is the program or service that provides context and capabilities to the client.** The Model Context Protocol specification names these three roles. A host can run many clients, one per server, and each client has a 1:1 relationship with its server. Local servers run as a program on the user's computer over stdio; remote servers run at a web address over Streamable HTTP.

</section>

**IN SHORT:** In MCP, the host is the AI app, the client is its plug for one server, and the server offers tools and data. Vendors often call the whole app "the client", which is shorthand. The three words are worth keeping straight when you vet what an assistant is connected to.

## Key facts

| Field | Value |
|---|---|
| Terms | MCP host; MCP client; MCP server |
| Also called | Host: MCP app, AI app. Client: MCP connector. Server: MCP tool server. Vendor docs often call the whole app "the MCP client"; the spec separates host and client |
| Created by | David Soria Parra and Justin Spahr-Summers (Anthropic), per the **lowob** fact base; **lowob** hasn't linked a page naming them |
| First released | Spec revision 2024-11-05; announced Nov 25, 2024 ([Anthropic](https://www.anthropic.com/news/model-context-protocol)) |
| Current version | Spec revision 2026-07-28 ([MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Standard body | The MCP project, under the Agentic AI Foundation (Linux Foundation) since Dec 9, 2025 ([MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), blog post 2025-12-09) |
| Transports | stdio (local, subprocess) and Streamable HTTP (remote); custom transports allowed |
| Official SDK tiers | Tier 1: TypeScript, Python, Go, C# (per the Jul 28, 2026 post, [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Related terms | Tool, resource, prompt, transport, connector, JSON-RPC, registry, OAuth |
| Checked | December 20, 2026 |

## What are an MCP host, client and server?

Three roles, one job each.

- **MCP host:** an LLM application, such as an AI assistant or a code editor, that initiates connections to MCP servers and creates one client for each.
- **MCP client:** a connector inside the host that maintains one connection to one MCP server.
- **MCP server:** a program or service that provides context and capabilities to MCP clients by exposing tools, resources and prompts.

A plain example. You use an AI assistant app and add your company's CRM to it. The app is the host. When you connect the CRM, the app creates a client for that connection. The CRM vendor's MCP server, running at a web address, offers tools such as "find account" and "list open deals". The client calls those tools when you ask about a customer.

Visual: One host, one client per server, many tools

1. Person: You ask the assistant a question: Inside the host app.
2. Agent: The host decides it needs a tool: Reads the tool lists it has.
3. Tool call: A client calls its server: One client per server.
4. Data: The server runs the tool: In its own system, with its permissions.
5. Person approves: You approve risky actions: Writes and sends need a person.
6. Output: The answer comes back: Through client and host.
Notice the approval step. Reading is one thing; writes and sends need a person.

## How do the three roles connect?

One host runs many clients, and each client links to exactly one server. In the 2026-07-28 spec, a host application creates and manages multiple clients, each with a 1:1 relationship with a particular server. The model then sees the combined list of tools. Keep that list short, because each tool definition uses part of the model's context.


"Server" doesn't mean a big computer. An MCP server can be a small program on a laptop. And it isn't a web server: a web server serves pages to browsers, while an MCP server serves tools, resources and prompts to AI apps. For what a server offers, see [MCP tools, resources and prompts](https://lowob.com/research/mcp-tools-resources-and-prompts/).

## Local vs remote servers: what is the difference?

A local server runs as a program on your computer, and the host talks to it over stdio (standard input and output). A remote server runs at a web address, and the client reaches it over Streamable HTTP. Local servers are still common for files and developer tools. Most business software now offers a remote server.

**lowob**'s fuller comparison is [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/). For cost, see [what it costs to run an MCP server](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/).

## Who is the host in Claude, ChatGPT, Cursor and VS Code?

The assistant app or editor itself. It creates clients for the servers you connect. **lowob** hasn't checked how each of those four products words this in its own documentation, so **lowob** doesn't quote them.

Vendors blur host and client. Many docs say "Claude is an MCP client" or "the MCP client" for the whole app. The specification says the app is the host and the client is the connector inside it, one per server. The OpenAI Agents SDK, for example, lists servers in an `mcp_servers` setting on an agent, which is that SDK's own wording. This page uses the specification's three words.

## How did the roles come about?

The three roles were in the first specification, revision 2024-11-05, written by MCP's creators at Anthropic. Before MCP, each AI app needed a custom integration for each data source. Splitting host, client and server means the app writes one client implementation and any server, from any vendor, can plug into it.

| Date | Milestone | Source |
|---|---|---|
| Nov 19, 2024 | First commit in the reference servers repository ("Port over Slack server") | [servers repository](https://github.com/modelcontextprotocol/servers), git log |
| Nov 25, 2024 | MCP announced. Claude Desktop supports local MCP servers, with pre-built servers for Google Drive, Slack, GitHub, Git, Postgres and Puppeteer | [Anthropic](https://www.anthropic.com/news/model-context-protocol) |
| Mar 26, 2025 | Streamable HTTP replaces HTTP+SSE, making remote servers simpler to host | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2025-03-26 changelog |
| May 1, 2025 | Anthropic Integrations extends MCP from local servers on Claude Desktop to remote servers on web and desktop | [Claude resources](https://claude.com/resources/articles/integrations) |
| Dec 9, 2025 | The MCP project reports "10,000 active servers" and 97 million monthly SDK downloads (project-reported figures) | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), blog post 2025-12-09 |
| Jul 28, 2026 | Stateless revision: each request carries its own version and capabilities, so any request can reach any server instance behind a plain load balancer | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2026-07-28 GA post |

Where it stands today: the three-role model hasn't changed since the first revision. What changed is how hosts reach servers. The 2026-07-28 revision makes remote servers easier to run at scale.

## How do you choose and vet a server?

Ask five questions before connecting any MCP server. Copy them into your checklist:

1. Who publishes it: the system's own vendor, or a third party?
2. Local (a program on the computer) or remote (a web address)?
3. What tools does it offer? Which only read, and which write or send?
4. How does it sign in: OAuth for you, or a shared key?
5. Which host apps support it, and who can switch it off?

You usually don't need to run your own server. Many business tools publish an official remote server you connect to by signing in. You run your own only when your data sits on your own machine or your vendor offers none. For lists, see [best MCP servers for GTM](https://lowob.com/research/best-mcp-servers-for-gtm/) and [best MCP servers for small business](https://lowob.com/research/best-mcp-servers-for-small-business/), and for risks the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/).

## What we'd do

List the MCP servers your team's assistants already use. Mark each one local or remote, and read-only or write. Anything that writes or sends and signs in with a shared key goes to the top of the review pile.

## Common questions

### What is the difference between an MCP client and an MCP host?

The host is the AI application. The client is a connector inside it that holds one connection to one server. A host can run many clients.

### Who is the host in Claude or ChatGPT?

The assistant app itself. It creates clients for the servers you connect.

### Is an MCP server a real server?

It's a program that speaks MCP, not necessarily a big computer. A local one runs on your machine as a subprocess. A remote one runs at a web address.

### Can a server also be a client?

The spec's roles describe each connection. The sources **lowob** read don't spell out a server acting as a client, so **lowob** doesn't make a claim either way.

### Are MCP servers free?

The protocol is free. A given server may be free, bundled with a paid plan, or priced by use, so check the vendor.

### Where do I find servers?

In vendor docs, directories, and the official MCP Registry, which is in preview. See [what is an MCP registry?](https://lowob.com/research/what-is-an-mcp-registry/)

## Sources

- [Introducing the Model Context Protocol, Anthropic, Nov 25, 2024](https://www.anthropic.com/news/model-context-protocol)
- [Model Context Protocol specification repository](https://github.com/modelcontextprotocol/modelcontextprotocol): architecture page (2026-07-28), 2025-03-26 changelog, blog posts of Dec 9, 2025 and Jul 28, 2026
- [MCP reference servers repository](https://github.com/modelcontextprotocol/servers)
- [Integrations, Claude resources, May 1, 2025](https://claude.com/resources/articles/integrations)
- Related on **lowob**: [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/), [Remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/), [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [Remote vs local MCP servers: which to use, with a table](https://lowob.com/research/remote-vs-local-mcp-servers/)
- [What it costs to run an MCP server: a worked monthly bill](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/)
- [The Best MCP Servers for Sales and Marketing Teams](https://lowob.com/research/best-mcp-servers-for-gtm/)
- [The best MCP servers for small business (2027), by job](https://lowob.com/research/best-mcp-servers-for-small-business/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
- [What Is an AI Connector?](https://lowob.com/research/what-is-an-ai-connector/)
