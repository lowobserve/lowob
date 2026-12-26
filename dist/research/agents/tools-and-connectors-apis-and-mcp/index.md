# Tools and connectors: how agents use APIs and MCP

Source: https://lowob.com/research/agents/tools-and-connectors-apis-and-mcp/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: How an AI agent reaches email, files and your CRM: built-in tools, functions and MCP servers. Plain English, and current to the July 2026 MCP spec.

**An agent acts through tools: small, named functions such as "search email" or "create draft", which it calls with inputs and gets results back from. A tool is either built into the agent, written by you, or supplied by an MCP server (a program that offers tools over the Model Context Protocol) that connects the agent to another app. This lesson is current to the MCP spec dated July 28, 2026.**

**IN SHORT:** A tool is a named action the agent can ask for. An API is how software talks to an app, and MCP is a standard way to describe and call tools, often on top of an API. Give the agent as few tools as the job needs, and mark each one read or can-change.

*Lesson 5 of 10 in Agents 101.*

## Key facts

| Fact | Detail |
| --- | --- |
| Current MCP spec | Version 2026-07-28; the one before it is 2025-11-25 ([MCP specification](https://modelcontextprotocol.io/specification/2026-07-28)) |
| What changed | MCP is now stateless: the `initialize` handshake is gone, protocol-level sessions and the `Mcp-Session-Id` header are removed, and servers must implement `server/discover` ([MCP changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog)) |
| Transports | Two standard ones: stdio (a subprocess the client launches) and Streamable HTTP (a POST to one endpoint) ([MCP transports](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports)) |
| Message format | JSON-RPC 2.0, encoded as UTF-8 ([MCP specification](https://modelcontextprotocol.io/specification/2026-07-28)) |
| Sign-in | Authorization is optional. HTTP servers should follow the OAuth 2.1 flow; stdio servers should take credentials from the environment ([MCP authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)) |
| Official registry | Still in preview, metadata only, no private servers, and not meant to be read directly by host apps ([MCP Registry](https://modelcontextprotocol.io/registry/about)) |
| Custom tools in Claude | In Claude's SDK, custom tools are Python functions served as an in-process MCP server ([Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview)) |
| Price of MCP | Free, open protocol with no license fee (groundcontrol by **lowob**, read December 20, 2026: [Model Context Protocol](https://lowob.com/synapse/tools/model-context-protocol/)) |

## What a tool is, exactly

A tool is a named function with defined inputs and a defined result. "Search email" takes a query and returns messages. "Create draft" takes a recipient and body and returns a draft ID.

The model never touches Gmail itself. It asks for a tool by name, the agent's software runs it, and the result goes back to the model, usually as text. That one detail explains a lot of tool problems, because if the tool's name or description is vague, the model can easily pick the wrong one.

## Three ways an agent gets a tool

| Way | Who writes it | Example | Runs where |
| --- | --- | --- | --- |
| Built in | The agent's maker | Read file, search the web | Inside the agent |
| A function you write | You | A Python function that looks up an invoice | Your code |
| An MCP server | Anyone, including the app's vendor | Gmail, HubSpot, Drive | A local process or a remote server |

![Three ways an agent gets a tool. An architecture map joining the parts left to right.](https://lowob.com/assets/agents/tools-and-connectors-apis-and-mcp-1.svg)

Tools come from three places.

Text version of this visual

1. Built in: Read file; Search web
2. You write it: Python function
3. MCP server: Gmail; HubSpot; Drive

In OpenAI's SDK a function tool is a Python function turned into a tool, with its schema built from the type hints. In n8n, tools are sub-nodes you attach to the agent, and an MCP Client Tool node connects outside MCP servers. Make's AI Agent app can take modules, scenarios and MCP tools.

## What is an API, and why don't agents call raw APIs well?

An API is a way for software to talk to an app: you send a request in a set format and get data back. Every app has a different one, with different sign-in, different names and different quirks.

Agents struggle with raw APIs because each one describes itself differently, if it does at all, so the model gets little consistent guidance on what to call and when. MCP wraps the API in a shared format where each tool says what it does and what inputs it needs, so the model can choose well. **lowob**'s deeper comparison is [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/).

## What is MCP, in one paragraph?

MCP, the Model Context Protocol, is a standard way for an app to offer tools to an agent. It has three roles: hosts (the AI apps), clients (connectors inside the host) and servers (which provide the tools). Messages use JSON-RPC 2.0, and because the format is shared, one Gmail server can work with many different agents. It isn't an API itself, and it's also different from agent-to-agent protocols, which is a split [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/) covers.

![One tool call, end to end. Steps: Model picks "search_email"; MCP client sends request; Gmail server runs it; Results come back; Model reads and decides.](https://lowob.com/assets/agents/tools-and-connectors-apis-and-mcp-2.svg)

What actually happens when an agent "uses Gmail".

Text version of this visual

1. Agent step: Model picks "search_email"
2. Tool call: MCP client sends request
3. Source: Gmail server runs it
4. Data: Results come back
5. Agent step: Model reads and decides

## Local (stdio) or remote (HTTP) servers?

A local server runs as a process on your machine, and the agent talks to it through stdio. A remote server runs elsewhere and the agent reaches it over Streamable HTTP.

If it's just you, local is simpler and keeps the server and its credentials on your machine, though whatever a tool returns still goes to the model. Remote suits a team because you set it up once. Cloudflare recommends Streamable HTTP and OAuth for remote servers. **lowob** tested the local route on December 20, 2026: a 20-line Python server ran over stdio and answered tool-list and tool-call requests from the official Python client, using sample data. The fuller comparison is [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/).

## How does sign-in and permission work?

Remote servers should use OAuth, a standard sign-in that grants limited access without sharing your password. A protected MCP server acts as an OAuth 2.1 resource server. Local stdio servers should take credentials from the environment instead.

The scopes you grant at sign-in limit what the agent can reach, so when the job only reads, grant read-only scopes. They don't decide which actions should wait for your yes, and [lesson 7](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/) takes that up.

## Where do you find servers, and what do you trust?

Start with curated lists. **lowob** keeps [best MCP servers for small business](https://lowob.com/research/best-mcp-servers-for-small-business/) and [best MCP servers for GTM](https://lowob.com/research/best-mcp-servers-for-gtm/). Directories such as Composio (free for up to 3 members and 10,000 tool calls a month, with an $18 a seat plan marked coming soon) and Smithery (free plan, paid price not published) are listed in groundcontrol. If you'd rather not run servers, a connector layer such as Zapier (free for 100 tasks a month, or from $19.99 a month billed annually) or Pipedream ($99 a month billed yearly on Startup, $150 monthly, with a free plan for development only) is another route.

If you go with Zapier, count your tool calls first. From noon Eastern on January 5, 2027, each successful MCP tool call uses one task ([Zapier](https://lowob.com/synapse/tools/zapier/)). An agent that makes 10 calls a run, once every working day, goes through about 220 tasks a month, which is past the free 100 but well inside the 750 that come with the $19.99 plan.

The official MCP Registry is not an app store. It's a metadata list, still in preview, with breaking changes and data resets possible. Treat any server like software you're about to install, and use the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/) first. Running one has its own bill too, covered in [what it costs to run an MCP server](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/).

## What changed in the July 2026 spec?

The July 2026 spec made MCP stateless, so the opening handshake and the session ID are gone and every request carries its own version. A lot of 2025 tutorials still teach both, so check a guide's date before you follow it.

|  | 2025 spec | 2026-07-28 spec |
| --- | --- | --- |
| Handshake | `initialize` first | Removed; each request carries its own version and capabilities |
| Sessions | Session ID on calls | Protocol-level sessions and `Mcp-Session-Id` removed |
| Discovery | Not required | Servers must implement `server/discover` |
| Deprecated | None named here | Roots, Sampling and Logging, which still work for now |

If you write a server in Python, note that in `mcp` 2.x `FastMCP` was renamed `MCPServer`, so older code samples fail on import. The [SDK's migration guide](https://py.sdk.modelcontextprotocol.io/migration/) shows the old and new import lines.

![MCP before and after the 2026-07-28 spec. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/tools-and-connectors-apis-and-mcp-3.svg)

Why older tutorials break.

Text version of this visual

1. Before (2025 spec): Handshake first, then a session ID on every call.
2. After (2026-07-28 spec): No handshake, no sessions. Every request carries its version. Servers must answer server/discover.

## What we'd do

1. Copy the inventory below into a doc and list every tool the agent needs, one per row.
2. Mark each row read or change, and say how it connects: built in, your function, or MCP server.
3. If a row says change and "who approves" is blank, the agent isn't ready.
4. Trim the list. Tool definitions are normally sent to the model along with your request, so each one costs tokens and adds a chance to pick wrong. Cloudflare's own MCP guidance warns about tool definitions crowding the context window.

Quillmoor, **lowob**'s made-up 12-person company, lists Gmail (read and draft), HubSpot (read), Drive (read) and Slack (post). That inventory feeds the build in Module 1. The **lowob** price recheck agent uses one tool, fetch a page, and no write tools at all. Writes happen in a separate reviewed step.

```
TOOL INVENTORY: one row per tool your agent needs.
| Tool / app | What it must do (verbs) | Read or change? | How it connects (built-in / my function / MCP server) | Who approves changes |
|---|---|---|---|---|
| | | | | |
Rule: if a row says "change" and "Who approves" is blank, the agent is not ready.
```

Want help building your first agent? [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) engagements start from a fixed scope.

## Common questions

### Is MCP an API?

No. It's a standard way to describe and call tools, and the tools often sit on top of an API.

### Is the MCP Registry an app store?

No. It's a metadata list in preview, meant for other directories to read.

### Does MCP cost money?

The protocol is free, though the apps behind servers may not be.

## Check your understanding

1. What are the two standard MCP transports? *Answer: stdio (a local process) and Streamable HTTP (a remote server).*
2. Why should an agent have fewer tools, not more? *Answer: every tool definition takes context and tokens, and more choices mean more wrong picks.*
3. Is the official MCP Registry safe to install from blindly? *Answer: no. It's in preview and lists metadata. Check each server like any software.*

## Glossary

- **API:** a way for software to talk to an app.
- **Tool:** a named function an agent can call.
- **MCP:** Model Context Protocol, a standard for offering tools to agents.
- **MCP server:** a program that offers tools over MCP.
- **stdio:** local connection through a running process.
- **OAuth:** a standard sign-in that grants limited access without sharing a password.

**Next:** lesson 6, [memory explained](https://lowob.com/research/agents/memory-explained/).

In this series · **lowob** AGENTS · Module 0: Agents 101

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [What an AI agent is, in one page](https://lowob.com/research/agents/what-an-agent-is/) Agents 101
- [The five parts of an AI agent: model, instructions, skills, tools and memory](https://lowob.com/research/agents/the-five-parts-of-an-agent/) Agents 101
- [How the agent loop works: one example task traced step by step](https://lowob.com/research/agents/how-the-loop-works/) Agents 101
- [Agent, workflow, chatbot or skill: how to pick the right one](https://lowob.com/research/agents/agent-vs-workflow-vs-chatbot-vs-skill/) Agents 101
- [Agent memory explained: what an agent remembers, and what it should forget](https://lowob.com/research/agents/memory-explained/) Agents 101
- [Agent guardrails: permissions, approvals and what to do when it fails](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/) Agents 101
- [How to tell if an agent is working: tests and logs](https://lowob.com/research/agents/how-to-tell-if-an-agent-is-working/) Agents 101
- [What AI agents cost to run, and why](https://lowob.com/research/agents/what-agents-cost-to-run/) Agents 101
- [Your first agent build: a one-hour exercise with a template](https://lowob.com/research/agents/your-first-build-in-one-hour/) Agents 101

## Next move

List every tool your agent can reach and mark each one as read or change. Wherever it says change and nobody's named to approve it, hold that tool back for now and bring the list to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-tools-and-connectors-apis-and-mcp) Starts with a free one-hour consultation.

## Sources

- [MCP specification 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28), including the [changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog), [transports](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports) and [authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)
- [MCP Registry: about](https://modelcontextprotocol.io/registry/about)
- [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- [OpenAI Agents SDK: tools](https://openai.github.io/openai-agents-python/tools/) and [MCP](https://openai.github.io/openai-agents-python/mcp/)
- [n8n MCP Client Tool](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp/) and [Make AI Agent app](https://help.make.com/make-ai-agent-new-app)
- [Cloudflare Agents: MCP](https://developers.cloudflare.com/agents/model-context-protocol/)
- groundcontrol by **lowob**, read December 20, 2026: [Model Context Protocol](https://lowob.com/synapse/tools/model-context-protocol/), [Composio](https://lowob.com/synapse/tools/composio/), [Zapier](https://lowob.com/synapse/tools/zapier/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Tools and connectors: how agents use APIs and MCP. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/tools-and-connectors-apis-and-mcp/](https://lowob.com/research/agents/tools-and-connectors-apis-and-mcp/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected what OAuth scopes decide, added the free connector plans and noted that Zapier counts MCP calls as tasks from January 5, 2027.
- December 23, 2026: Added a source for the Python SDK rename, clarified what stays on your machine with a local server, and noted that the deprecated MCP features still work for now.
- December 20, 2026: First published.
