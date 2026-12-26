# Connectors vs Integrations vs Connections: What Each Word Means

Source: https://lowob.com/research/connectors-vs-integrations-vs-connections/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: An integration is any link between two systems, a connector is the packaged link a platform ships, and a connection is one account's signed-in copy.

**Integrations, connectors and connections are three layers of the same idea: an integration is any link between two systems, a connector is a packaged link a platform ships for one system, and a connection is one signed-in instance of a connector for one account.** Vendors use the words differently, so always check the vendor's own definition. In Anthropic's help center a connector is how Claude reaches your apps, and a custom connector is a remote MCP server URL you add. This page uses the three-layer definition above, which is **lowob**'s working definition, and says where vendors differ.

**IN SHORT:** An integration is any link between systems, a connector is the ready-made plug for one system, and a connection is your signed-in copy. Vendors blur the lines, so read their definitions before you approve anything.

## Key facts

| Field | Value |
| --- | --- |
| Terms | Integration; connector; connection |
| Also called | Integration: link, sync, app integration. Connector: plugin or app (some vendors), data source. Connection: linked account, credential, authorization |
| Created by | No creator; vendor vocabulary |
| First released | In the AI sense, connectors arrive with MCP on Nov 25, 2024 ([Anthropic](https://www.anthropic.com/news/model-context-protocol)). Anthropic named its feature "Integrations" on May 1, 2025 ([Claude](https://claude.com/resources/articles/integrations)) |
| Current version | Not versioned. Vendor terms change; check each |
| Standard body | None for the words. MCP defines how a server is reached; the spec itself does not use "connector" |
| Related terms | MCP server, plugin, app, iPaaS, API, OAuth, custom connector |
| Checked | December 20, 2026. Anthropic, OpenAI and Microsoft wording checked again December 23, 2026 |

## What is the difference between an integration, a connector and a connection?

Each word is a step narrower than the one before it.

- **Integration:** any working link between two software systems that lets data or actions move from one to the other. A custom script counts.
- **Connector:** a packaged integration that a platform provides so it can reach one specific system, such as a CRM, a mailbox or a shared drive.
- **Connection:** one saved, signed-in instance of a connector for a particular account. The same connector can have a different connection for each person or workspace.

Here's a worked example. Say your company uses an AI assistant and a CRM. The CRM link that the assistant's vendor built and ships is the connector, and once it's set up, the working link between the assistant and your company's CRM is the integration. When you click Connect and sign in, the saved sign-in is your connection, and a colleague who signs in gets a separate one.

![A platform ships one connector for a system. Each person who signs in creates their own connection, and the assistant acts with that connection's access; removing the connection ends it.](https://lowob.com/assets/research/visuals/connectors-vs-integrations-vs-connections-2.svg)

One connector, many connections

Text version of this visual

1. Source: A system you use: CRM, mail, drive.
2. Tool call: The connector: Packaged by the platform, once.
3. Person: Each person signs in: Their own account.
4. Data: Each sign-in is a connection: With that person's access.
5. Agent: The assistant uses the connection: Sees what that person can see.
6. Output: Remove it to cut access: One connection at a time.

Notice that removing a connection cuts one person's access, while removing the connector removes the capability for everyone.

## How did the words come about?

Nobody sat down and defined them. They come from product marketing, and they shifted when MCP arrived. Before MCP, each AI product built its own links to each system, and once MCP standardized the plug, vendors needed names for the plug (connector), the working link (integration) and one user's linked account (connection).

| Date | Milestone | Source |
| --- | --- | --- |
| Nov 25, 2024 | MCP announced, with local MCP server support in Claude Desktop at launch | [Anthropic](https://www.anthropic.com/news/model-context-protocol) |
| May 1, 2025 | Anthropic announces "Integrations": remote MCP servers across web and desktop, built on MCP | [Claude resources](https://claude.com/resources/articles/integrations) |
| Sep 3, 2026 | **lowob** RESEARCH defines "AI connector" and the synced vs live designs, citing Microsoft and Glean documentation | [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/) (secondary source) |
| Oct 29, 2026 | Make documents its AI Agent (New) app, whose tools can be modules, scenarios and MCP tools | [Make help](https://help.make.com/make-ai-agent-new-app) |
| Dec 20, 2026 | Anthropic's help center says connectors let Claude access your apps and services; custom connectors use a remote MCP server URL | [Claude help center](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities) |

Where things stand today, "connector" is the dominant product word for a packaged link, and MCP is the usual way a connector reaches a live system. "Integration" remains the general word. "Connection" means one account's signed-in link. Vendors still disagree on edge cases.

## How do Anthropic, OpenAI, Microsoft and automation tools use the words?

They each use them differently, and here's what **lowob** could confirm between December 20 and 23, 2026.

| Vendor | Their word | What it means |
| --- | --- | --- |
| Anthropic | Connector | Lets Claude access your apps and services. Directory connectors are pre-built; custom connectors are a remote MCP server URL ([help article](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)) |
| OpenAI | Plugin | Packages capabilities into a workflow for ChatGPT. It can include skills and connected apps such as Slack and Google Drive, and plugins are listed in a directory ([OpenAI help](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt)) |
| Microsoft and Glean | Connector | Microsoft says a Copilot connector "defines a connection to an external data source". Synced ones copy content into its index, and federated ones fetch it live through MCP ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoftsearch/connectors-overview), updated October 6, 2026). Glean documents the same two designs, per **lowob**'s [connector page](https://lowob.com/research/what-is-an-ai-connector/) |
| Make, Zapier, n8n | App, module, node, connection | Their own vocabulary. **lowob** hasn't confirmed how each defines "connection" |

Anthropic launched Integrations in May 2025, and its help center now uses the word connectors for the same idea, though the exact rename date isn't confirmed.

The table comparing synced and live designs is on the page [what is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/)

## What is a custom connector?

In Anthropic's help center, a custom connector is a remote MCP server URL that you add yourself, as opposed to a pre-built directory connector. Anthropic hasn't verified custom services, so only connect to servers you trust. Claude reaches them from Anthropic's cloud, which means the server has to be publicly reachable unless your organization uses an MCP tunnel.

Custom connectors are available on Free (limit of one), Pro, Max, Ultra, Team and Enterprise, per the same help article. A connector isn't always an MCP server, though. Some connectors are synced indexes that copy content into the vendor's search, with no MCP involved. MCP is the usual route for live ones. For the standard itself, see [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/) and [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/).

## Who controls a connection?

The person or admin who signed in does, and that's the catch. A connection acts with the access of whoever created it, so a shared admin sign-in gives every user the admin's access. It's better to have one connection per person.

There are two other mix-ups to avoid. An integration is one link, while iPaaS is a platform that builds and runs many of them. And a connection in this sense isn't a network connection between two computers.

## How do you audit your connections?

Run this short check on your team's AI assistant and write down every answer you get:

1. List every connector your assistant has (Settings, Connectors or Apps).
2. For each: is it a directory connector or a custom one (your own MCP server URL)?
3. Whose sign-in does each connection use: one person's, or a shared admin account?
4. Can it read only, or also write and send?
5. Who removes it when its owner leaves?

For the wider security picture, use **lowob**'s [MCP security checklist](https://lowob.com/research/mcp-security-checklist/). If you'd like to learn the basics first, there are two learning modules, [connectors and MCP](https://lowob.com/research/learn/ai/connectors-and-mcp/) and the [personal OS version](https://lowob.com/research/personal-os/12-connectors-and-mcp/).

## What lowob would do

Run the audit above this week and write down every connection that uses a shared account. Replace those first, because one person leaving or one leaked sign-in exposes everything the account can see. Then decide who's responsible for removing a connection when someone leaves.

## Common questions

### Did Anthropic rename Integrations to Connectors?

Anthropic launched Integrations on May 1, 2025, and its help center now uses the word connectors for the same idea. The exact rename date was not confirmed.

### What is the difference between a connector and an integration?

Every connector is an integration, but it doesn't work the other way round. A custom script, for instance, is an integration with no connector.

### Who owns a connection?

The person or admin who signed in. A shared admin sign-in gives every user the admin's access, so prefer per-person connections.

### Do connectors cost extra?

It depends on the vendor and plan, so check each. Custom connectors are available on all Claude plans, with a limit of one on Free.

### Does a connector need MCP?

No, but MCP is the usual standard for live connectors.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Run the five-question audit above on the AI assistant your team uses most, and list every connection that runs on a shared sign-in. If you want help sorting out that list, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-connectors-vs-integrations-vs-connection) Starts with a free one-hour consultation.

## Sources

- [Introducing the Model Context Protocol, Anthropic, Nov 25, 2024](https://www.anthropic.com/news/model-context-protocol)
- [Integrations, Claude resources, May 1, 2025](https://claude.com/resources/articles/integrations)
- [Use connectors to extend Claude's capabilities, Claude help center, read Dec 23, 2026](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)
- [Make AI Agent (New) app, Make help](https://help.make.com/make-ai-agent-new-app)
- [Plugins in ChatGPT, OpenAI help center](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt)
- [Copilot connectors overview, Microsoft Learn, updated Oct 6, 2026](https://learn.microsoft.com/en-us/microsoftsearch/connectors-overview)
- Related on **lowob**: [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/), [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/), [MCP security checklist](https://lowob.com/research/mcp-security-checklist/)

*Checked December 20, 2026, with vendor wording checked again December 23. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Connectors vs Integrations vs Connections: What Each Word Means. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/connectors-vs-integrations-vs-connections/](https://lowob.com/research/connectors-vs-integrations-vs-connections/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Rewrote the OpenAI and Microsoft rows from their own documentation and added both as sources.
- December 20, 2026: First published.
