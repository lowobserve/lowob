# Plugins vs Extensions vs Apps: What Each Word Means in AI

Source: https://lowob.com/research/plugins-vs-extensions-vs-apps/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Plugin, extension and app mean different things in ChatGPT, Claude, MCP and browsers. Plain definitions, dated history from 2023, and what to check.

<section id="answer">

**A plugin or extension is an add-on that gives a host product new features, and an app is a self-contained product that can also run inside a host; no standard fixes these meanings, so each vendor defines them in its own way.** In AI products the words moved fast. OpenAI launched ChatGPT plugins on March 23, 2023, and its developer site now lists "Plugins and connections" and an Apps SDK. In MCP, an extension is an optional feature beyond the core protocol, and an MCP App is an interactive interface that a server shows inside the host.

</section>

**IN SHORT:** Plugins and extensions add features to a product you already use. Apps stand alone, but the words overlap by vendor. Whatever it's called, ask what it can read, what it can change and whose sign-in it uses.

## Key facts

| Field | Value |
|---|---|
| Terms | Plugin; extension; app |
| Also called | Add-on, add-in, integration, skill (in agent products) |
| Created by | No creator; vendor vocabulary |
| First released | ChatGPT plugins announced Mar 23, 2023 ([OpenAI](https://openai.com/index/chatgpt-plugins/)). MCP Apps proposal Nov 21, 2025. MCP formal extensions framework Jul 28, 2026 ([MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Current version | Vendor-specific. OpenAI marks its plugin launch post as outdated, and its developer site lists "Plugins and connections" ([OpenAI developers](https://developers.openai.com/apps-sdk)) |
| Standard body | None for the words. MCP defines "extensions" in its spec. The Agent Skills format is an open standard that Anthropic started ([Agent Skills repository](https://github.com/agentskills/agentskills)) |
| Related terms | Connector, skill, MCP server, MCP extension, browser extension, agent skill |
| Checked | December 20, 2026 |

## What is the difference between a plugin, an extension and an app?

There's no standard, but here's the working picture.

- **Plugin:** an add-on, usually built by a third party, that plugs into a host product to give it new features or let it reach other services.
- **Extension:** an add-on for a host product, such as a browser or code editor. In MCP it also means an optional feature that goes beyond the core protocol.
- **App:** in AI products, a third-party service made available inside an assistant, often with its own interface. In MCP, an MCP App is an interactive user interface that a server delivers to the host.

A plain example. You add a calendar tool to your AI assistant. In one product it's called a plugin, in another an app, in a third a connector. The question that matters is the same in all three: what can it read, what can it change, and whose sign-in does it use?

Visual: How an add-on reaches an assistant, and where a person decides

1. Source: A developer builds the add-on: Plugin, extension, app or connector.
2. Publish: It is listed in a directory: Or shared by a link.
3. Person: A person or admin reviews it: What can it read? What can it send?
4. Person approves: They approve and sign in: Per person where possible.
5. Agent: The assistant can now use it: Within the approved permissions.
6. Stop: Remove it when unused: Or when its owner leaves.
Notice the review step. The name matters less than who looked at the permissions.

## How did the words come about?

Assistants needed a way to gain abilities from outside developers, and each vendor named its own mechanism. That's why the same word means different things in different products.

| Date | Milestone | Source |
|---|---|---|
| Mar 23, 2023 | OpenAI announces ChatGPT plugins, "tools designed specifically for language models". The launch post now says it is outdated | [OpenAI](https://openai.com/index/chatgpt-plugins/) |
| Nov 25, 2024 | MCP announced: a shared way for any assistant to reach tools and data, the base for many connectors and apps | [Anthropic](https://www.anthropic.com/news/model-context-protocol) |
| Nov 21, 2025 | MCP maintainers propose the MCP Apps Extension (SEP-1865): servers deliver interactive interfaces to hosts, building on MCP-UI and the OpenAI Apps SDK | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), blog post 2025-11-21 |
| Jan 26, 2026 | MCP blog publishes a further MCP Apps post (**lowob** has the title and date only, not the content) | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), blog posts |
| Jul 28, 2026 | MCP 2026-07-28 formalizes an extensions framework. Tasks, MCP Apps and Enterprise Managed Authorization are named extensions | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2026-07-28 spec release post |
| Dec 20, 2026 | OpenAI's developer site lists "Plugins and connections" and does not say that apps replace plugins | [OpenAI developers](https://developers.openai.com/apps-sdk) |

Where it stands today: no single meaning exists. In ChatGPT, the surface has moved toward apps and connections, though **lowob** couldn't confirm a retirement date for plugins. In MCP, "extension" is a protocol term and "MCP App" is a UI feature. In browsers and editors, "extension" still means an add-on. Claude Code and the Claude Agent SDK also support plugins, alongside Agent Skills (see the [Claude Agent SDK page](https://lowob.com/synapse/tools/claude-agent-sdk/)).

## What do they mean in ChatGPT, Claude and MCP?

Three overlapping systems of words, as of December 20, 2026.

| Where | "Plugin" | "Extension" | "App" |
|---|---|---|---|
| ChatGPT | Launched Mar 23, 2023; launch post now outdated | Not a main term | Current word; OpenAI's developer site shows an Apps SDK (**lowob** hasn't read it in full) |
| MCP | Not used | An optional feature outside the core spec | An MCP App: an interactive UI a server delivers to a host |
| Claude products | Plugin folders and a plugins option exist in Claude Code and the Agent SDK | Not a main term | Directory connectors and custom connectors are the main words |
| Browsers and editors | Older word | Normal word for add-ons | Standalone program |

Read the vendor's own definition before you buy or approve anything. For the connector side of this, see [connectors vs integrations vs connections](https://lowob.com/research/connectors-vs-integrations-vs-connections/) and [what is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/)

## What is an MCP extension? What is an MCP App?

An MCP extension is an optional feature that goes beyond the core Model Context Protocol. The 2026-07-28 revision added an extensions field to client and server capabilities, so each side declares what it supports. MCP's tasks feature became an official extension in that revision.

An MCP App is one specific extension: an interactive user interface that a server delivers to the host. Example: a server returns a small form that the assistant displays so you can pick a date. It isn't a phone app, and it isn't an MCP server, which supplies tools without any screen. For the protocol, see [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

## How do plugins and extensions differ from connectors and skills?

A connector links an assistant to one system. A plugin may do that, or add a whole feature, and some vendors use the two words for the same thing.

A skill is different. It's a folder with a SKILL.md file of instructions, scripts and references that an agent loads when needed. The format was started by Anthropic and released as an open standard. A plugin can bundle skills with other parts.

## What should you check before installing one?

Copy this into your checklist:

1. Who built it, and where is it listed (official directory or a link)?
2. What does it read? What can it change or send?
3. Does it run in the vendor's cloud or on your computer?
4. Whose sign-in does it use: yours only, or a shared account?
5. How do you remove it, and who gets notified?
6. Is the vendor's word for it a plugin, app or connector? Read their definition.

Extensions are only as safe as their permissions and publisher. For the risks, see the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/), [what is excessive agency?](https://lowob.com/research/what-is-excessive-agency/) and [what is shadow AI?](https://lowob.com/research/what-is-shadow-ai/)

## What we'd do

List the add-ons your team has installed in AI tools. For each one, note the owner and the permissions. Remove anything unused, and anything whose owner has left. One afternoon is enough for a small team.

## Common questions

### Are plugins, extensions and apps the same thing?

Often they overlap, but there's no standard meaning. A plugin or extension adds features to a product you already use. An app is a self-contained product that may also run inside a host.

### What happened to ChatGPT plugins?

OpenAI announced them on March 23, 2023. The launch post now says it's outdated, and OpenAI's developer site lists "Plugins and connections" and an Apps SDK. The retirement date wasn't confirmed.

### Did apps replace plugins in ChatGPT?

OpenAI's page doesn't say so. Treat the change as unconfirmed.

### Is a skill a plugin?

No. A skill is a folder with a SKILL.md file that an agent loads when needed. A plugin can package skills with other parts.

### Are extensions safe?

Only as safe as their permissions and publisher. Review what each can read and send.

### Do I need MCP to build a plugin?

No. But MCP is now the common standard for exposing tools to assistants.

## Sources

- [ChatGPT plugins, OpenAI, Mar 23, 2023](https://openai.com/index/chatgpt-plugins/)
- [OpenAI developers, Apps SDK](https://developers.openai.com/apps-sdk)
- [Introducing the Model Context Protocol, Anthropic](https://www.anthropic.com/news/model-context-protocol)
- [Model Context Protocol specification repository](https://github.com/modelcontextprotocol/modelcontextprotocol), including the MCP Apps blog post (Nov 21, 2025), the 2026-07-28 spec release post and changelog
- [Agent Skills repository](https://github.com/agentskills/agentskills)
- Related on **lowob**: [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/), [Claude Agent SDK](https://lowob.com/synapse/tools/claude-agent-sdk/), [MCP security checklist](https://lowob.com/research/mcp-security-checklist/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is an AI Connector?](https://lowob.com/research/what-is-an-ai-connector/)
- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
- [Claude Agent SDK Review (2027)](https://lowob.com/synapse/tools/claude-agent-sdk/)
- [What Is Excessive Agency in AI?](https://lowob.com/research/what-is-excessive-agency/)
- [What Is Shadow AI?](https://lowob.com/research/what-is-shadow-ai/)
