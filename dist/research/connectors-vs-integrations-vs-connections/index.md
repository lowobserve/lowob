# Connectors vs Integrations vs Connections: What Each Word Means

Source: https://lowob.com/research/connectors-vs-integrations-vs-connections/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Integration, connector and connection are used loosely. A clear definition of each, how Anthropic, OpenAI, Microsoft and automation tools use the words.

<section id="answer">

**Integrations, connectors and connections are three layers of the same idea: an integration is any link between two systems, a connector is a packaged link a platform ships for one system, and a connection is one signed-in instance of a connector for one account.** Vendors use the words differently, so always check the vendor's own definition. In Anthropic's help center a connector is how Claude reaches your apps, and a custom connector is a remote MCP server URL you add. This page uses the three-layer definition above, which is **lowob**'s working definition, and says where vendors differ.

</section>

**IN SHORT:** An integration is any link between systems, a connector is the ready-made plug for one system, and a connection is your signed-in copy. Vendors blur the lines, so read their definitions before you approve anything.

## Key facts

| Field | Value |
|---|---|
| Terms | Integration; connector; connection |
| Also called | Integration: link, sync, app integration. Connector: plugin or app (some vendors), data source. Connection: linked account, credential, authorization |
| Created by | No creator; vendor vocabulary |
| First released | In the AI sense, connectors arrive with MCP on Nov 25, 2024 ([Anthropic](https://www.anthropic.com/news/model-context-protocol)). Anthropic named its feature "Integrations" on May 1, 2025 ([Claude](https://claude.com/resources/articles/integrations)) |
| Current version | Not versioned. Vendor terms change; check each |
| Standard body | None for the words. MCP defines how a server is reached; the spec itself does not use "connector" |
| Related terms | MCP server, plugin, app, iPaaS, API, OAuth, custom connector |
| Checked | December 20, 2026 |

## What is the difference between an integration, a connector and a connection?

Each word is a step narrower than the one before.

- **Integration:** any working link between two software systems that lets data or actions move from one to the other. A custom script counts.
- **Connector:** a packaged integration that a platform provides so it can reach one specific system, such as a CRM, a mailbox or a shared drive.
- **Connection:** one saved, signed-in instance of a connector for a particular account. The same connector can have a different connection for each person or workspace.

Here's a worked example. Your company uses an AI assistant and a CRM. The CRM link that the assistant's vendor built is the connector. Setting it up between the assistant and your company's CRM is the integration. When you click Connect and sign in, the saved sign-in is your connection, and a colleague who signs in has a separate one.

Visual: One connector, many connections

1. Source: A system you use: CRM, mail, drive.
2. Tool call: The connector: Packaged by the platform, once.
3. Person: Each person signs in: Their own account.
4. Data: Each sign-in is a connection: With that person's access.
5. Agent: The assistant uses the connection: Sees what that person can see.
6. Output: Remove it to cut access: One connection at a time.
Notice that removing a connection cuts one person's access, while removing the connector removes the capability for everyone.

## How did the words come about?

Nobody defined them. They come from product marketing, and they shifted when MCP arrived. Before MCP, each AI product built its own links to each system. Once MCP standardized the plug, vendors needed names for the plug (connector), the act of linking (integration) and one user's linked account (connection).

| Date | Milestone | Source |
|---|---|---|
| Nov 25, 2024 | MCP announced, with local MCP server support in Claude Desktop at launch | [Anthropic](https://www.anthropic.com/news/model-context-protocol) |
| May 1, 2025 | Anthropic announces "Integrations": remote MCP servers across web and desktop, built on MCP | [Claude resources](https://claude.com/resources/articles/integrations) |
| Sep 3, 2026 | **lowob** RESEARCH defines "AI connector" and the synced vs live designs, citing Microsoft and Glean documentation | [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/) (secondary source) |
| Oct 29, 2026 | Make documents its AI Agent (New) app, whose tools can be modules, scenarios and MCP tools | [Make help](https://help.make.com/make-ai-agent-new-app) |
| Dec 20, 2026 | Anthropic's help center says connectors let Claude access your apps and services; custom connectors use a remote MCP server URL | [Claude help center](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities) |

Where it stands today: "connector" is the dominant product word for a packaged link, and MCP is the usual way a connector reaches a live system. "Integration" remains the general word. "Connection" means one account's signed-in link. Vendors still disagree on edge cases.

## How do Anthropic, OpenAI, Microsoft and automation tools use the words?

Differently. Here's what **lowob** could confirm on December 20, 2026.

| Vendor | Their word | What it means |
|---|---|---|
| Anthropic | Connector | Lets Claude access your apps and services. Directory connectors are pre-built; custom connectors are a remote MCP server URL ([help article](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)) |
| OpenAI | Connector or app | Not confirmed. **lowob** couldn't read OpenAI's help article, so **lowob** doesn't state which word it uses now |
| Microsoft and Glean | Connector | A source that is synced (indexed) or live, per **lowob**'s [connector page](https://lowob.com/research/what-is-an-ai-connector/), which cites Microsoft Learn and Glean docs |
| Make, Zapier, n8n | App, module, node, connection | Their own vocabulary. **lowob** hasn't confirmed how each defines "connection" |

Anthropic launched Integrations in May 2025 and its help center now uses the word connectors for the same idea. The exact rename date isn't confirmed.

For the synced vs live design table, see [what is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/) **lowob** doesn't repeat it here.

## What is a custom connector?

In Anthropic's help center, a custom connector is a remote MCP server URL that you add yourself, as opposed to a pre-built directory connector. Anthropic hasn't verified custom services, so connect only to servers you trust. They're reached from Anthropic's cloud, so the server must be publicly reachable unless an MCP tunnel is used.

Custom connectors are available on Free (limit of one), Pro, Max, Ultra, Team and Enterprise, per the same help article. A connector isn't always an MCP server, though. Some connectors are synced indexes that copy content into the vendor's search, with no MCP involved. MCP is the usual route for live ones. For the standard itself, see [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/) and [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/).

## Who controls a connection?

The person or admin who signed in. That's the catch. A connection acts with the access of whoever created it, so a shared admin sign-in gives every user the admin's access. Prefer one connection per person.

Two other mix-ups to avoid. An integration is one link, and iPaaS is a platform that builds and runs many of them. And a connection in this sense isn't a network connection between two computers.

## How do you audit your connections?

Run this one-minute check on your team's AI assistant and write down every answer:

1. List every connector your assistant has (Settings, Connectors or Apps).
2. For each: is it a directory connector or a custom one (your own MCP server URL)?
3. Whose sign-in does each connection use: one person's, or a shared admin account?
4. Can it read only, or also write and send?
5. Who removes it when its owner leaves?

For the wider security picture, use **lowob**'s [MCP security checklist](https://lowob.com/research/mcp-security-checklist/). If you want to learn the basics first, there are two learning modules: [connectors and MCP](https://lowob.com/research/learn/ai/connectors-and-mcp/) and the [personal OS version](https://lowob.com/research/personal-os/12-connectors-and-mcp/).

## What we'd do

Run the audit above this week, and write down every connection that uses a shared account. Those are the ones to replace first, because one leaver or one leaked sign-in exposes everything the account can see. Then decide who owns removal when someone leaves.

## Common questions

### Did Anthropic rename Integrations to Connectors?

Anthropic launched Integrations on May 1, 2025, and its help center now uses the word connectors for the same idea. The exact rename date was not confirmed.

### What is the difference between a connector and an integration?

Every connector is an integration, but not every integration is a connector. A custom script is an integration with no connector.

### Who owns a connection?

The person or admin who signed in. A shared admin sign-in gives every user the admin's access, so prefer per-person connections.

### Do connectors cost extra?

It depends on the vendor and plan, so check each. Custom connectors are available on all Claude plans, with a limit of one on Free.

### Does a connector need MCP?

No, but MCP is the usual standard for live connectors.

## Sources

- [Introducing the Model Context Protocol, Anthropic, Nov 25, 2024](https://www.anthropic.com/news/model-context-protocol)
- [Integrations, Claude resources, May 1, 2025](https://claude.com/resources/articles/integrations)
- [Use connectors to extend Claude's capabilities, Claude help center, read Dec 20, 2026](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)
- [Make AI Agent (New) app, Make help](https://help.make.com/make-ai-agent-new-app)
- Related on **lowob**: [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/), [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/), [MCP security checklist](https://lowob.com/research/mcp-security-checklist/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is an AI Connector?](https://lowob.com/research/what-is-an-ai-connector/)
- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [MCP vs API Integrations: What Changes and What Does Not](https://lowob.com/research/mcp-vs-api-integrations/)
- [Module 9: What is a connector, and what is an MCP connection?](https://lowob.com/research/learn/ai/connectors-and-mcp/)
- [Connecting your AI assistant to the rest of your life](https://lowob.com/research/personal-os/12-connectors-and-mcp/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
