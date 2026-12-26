# Plugins vs Extensions vs Apps: What Each Word Means in AI

Source: https://lowob.com/research/plugins-vs-extensions-vs-apps/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Plugin, extension and app mean different things in ChatGPT, Claude, MCP and browsers. Plain definitions, dated history from 2023, and what to check.

**A plugin or extension adds features to a product you already use, and an app is a product of its own that can also run inside another one. No standard fixes these words, so each vendor uses them its own way.** ChatGPT shows the problem. Its first plugins launched on March 23, 2023 and ended on April 9, 2024, and OpenAI now uses "plugins" again for add-ons that connect ChatGPT to apps and systems. In MCP, the open standard for connecting AI to tools, an extension is an optional feature of the protocol, and an MCP App is a small screen a server shows inside your assistant.

**IN SHORT:** Don't choose by the word. Whatever it's called, ask what it can read, what it can change and whose sign-in it uses.

## Key facts

| Field | Value |
| --- | --- |
| Terms | Plugin; extension; app |
| Also called | Add-on, add-in, integration, skill (in agent products) |
| Created by | No creator; vendor vocabulary |
| First released | ChatGPT plugins announced Mar 23, 2023 ([OpenAI](https://openai.com/index/chatgpt-plugins/)). MCP Apps proposed Nov 21, 2025. MCP extensions framework, Jul 28, 2026 ([MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Current use | Varies by vendor. OpenAI marks its 2023 plugin post as outdated, and its developer site now lists "Plugins and connections" ([OpenAI developers](https://developers.openai.com/apps-sdk)) |
| Standard body | None for the words. MCP defines "extensions" in its spec. The Agent Skills format is an open standard that Anthropic started ([Agent Skills repository](https://github.com/agentskills/agentskills)) |
| Related terms | Connector, skill, MCP server, MCP extension, browser extension, agent skill |
| Checked | December 20, 2026 |

## What is the difference between a plugin, an extension and an app?

In practice, the words mean this:

- **Plugin:** an add-on, usually built by a third party, that plugs into a host product to give it new features or let it reach other services.
- **Extension:** an add-on for a host product, such as a browser or code editor. In MCP it also means an optional feature that goes beyond the core protocol.
- **App:** in AI products, a third-party service made available inside an assistant, often with its own interface. In MCP, an MCP App is an interactive user interface that a server delivers to the host.

Say you add a calendar tool to your AI assistant. One product calls it a plugin, another calls it an app and a third calls it a connector, but the question that matters is the same in all three: what can it read, what can it change, and whose sign-in does it use?

![An add-on is built, listed, reviewed by a person or admin who checks its permissions, approved and signed in, used by the assistant, and removed when no longer needed.](https://lowob.com/assets/research/visuals/plugins-vs-extensions-vs-apps-2.svg)

How an add-on reaches an assistant, and where a person decides

Text version of this visual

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
| --- | --- | --- |
| Mar 23, 2023 | OpenAI announces ChatGPT plugins, "tools designed specifically for language models". The launch post now says it is outdated | [OpenAI](https://openai.com/index/chatgpt-plugins/) |
| Nov 25, 2024 | MCP announced: a shared way for any assistant to reach tools and data, and the base for many connectors and apps | [Anthropic](https://www.anthropic.com/news/model-context-protocol) |
| 2025 | OpenAI launches apps in ChatGPT, with Expedia and Booking.com among the first partners | PhocusWire, via [**lowob**](https://lowob.com/research/personal-os/15-time-travel-errands/) |
| Nov 21, 2025 | MCP maintainers propose MCP Apps: servers can send an interactive screen to the assistant. It builds on MCP-UI and the OpenAI Apps SDK | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), blog post 2025-11-21 |
| Jul 28, 2026 | The MCP 2026-07-28 revision sets formal rules for extensions. Tasks, MCP Apps and Enterprise Managed Authorization are named extensions | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2026-07-28 spec release post |

ChatGPT has changed its words the most. The 2023 plugins let the assistant call outside services. The plugin store and new plugin chats closed on March 19, 2024, and the remaining chats ended on April 9, 2024, according to [a user post on OpenAI's developer forum](https://community.openai.com/t/plugin-store-and-new-chats-with-plugins-closed-march-19-2024/689877). Custom GPTs took their place. Apps arrived in 2025. Today OpenAI uses "plugins" for the add-ons that connect ChatGPT to apps and systems, so an old article about ChatGPT plugins describes a different product.

Elsewhere the words are steadier. In browsers and code editors, "extension" still means an add-on. Claude Code and the Claude Agent SDK support plugins, alongside Agent Skills (see the [Claude Agent SDK page](https://lowob.com/synapse/tools/claude-agent-sdk/)).

## What do they mean in ChatGPT, Claude and MCP?

Here's how each one uses the three words, as of December 20, 2026.

| Where | "Plugin" | "Extension" | "App" |
| --- | --- | --- | --- |
| ChatGPT | The 2023 version ended April 9, 2024. Now the word for add-ons that connect ChatGPT to apps and systems | Not a main term | The apps and systems that plugins connect to; developers build them with the Apps SDK |
| MCP | Not used | An optional feature outside the core spec | An MCP App: an interactive UI a server delivers to a host |
| Claude products | Plugin folders and a plugins option exist in Claude Code and the Agent SDK | Not a main term | Directory connectors and custom connectors are the main words |
| Browsers and editors | Older word | Normal word for add-ons | Standalone program |

Read the vendor's own definition before you buy or approve anything. For the connector side of this, see [connectors vs integrations vs connections](https://lowob.com/research/connectors-vs-integrations-vs-connections/) and [what is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/)

## What is an MCP extension? What is an MCP App?

An MCP extension is an optional feature on top of the core Model Context Protocol. The assistant and the server each declare which extensions they support, so neither has to guess. Tasks, for long-running jobs, became an official extension in the 2026-07-28 revision.

An MCP App is one specific extension: a small interactive screen that a server sends to your assistant. For example, a server returns a form so you can pick a date instead of typing it. It isn't a phone app, and it isn't the MCP server itself, which supplies the tools behind the screen. For the protocol, see [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

## How do plugins and extensions differ from connectors and skills?

A connector links an assistant to one system. A plugin may do that, or add a whole feature, and some vendors use the two words for the same thing.

A skill is a different thing. It's a folder with a SKILL.md file of instructions, scripts and references that an agent loads when needed. Anthropic started the format and released it as an open standard, and a plugin can bundle skills with other parts.

## What should you check before installing one?

Copy this into your checklist:

1. Who built it, and where is it listed (official directory or a link)?
2. What does it read? What can it change or send?
3. Does it run in the vendor's cloud or on your computer?
4. Whose sign-in does it use: yours only, or a shared account?
5. How do you remove it, and who gets notified?
6. Is the vendor's word for it a plugin, app or connector? Read their definition.

Extensions are only as safe as their permissions and publisher. For the risks, see the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/), [what is excessive agency?](https://lowob.com/research/what-is-excessive-agency/) and [what is shadow AI?](https://lowob.com/research/what-is-shadow-ai/)

## What lowob would do

List the add-ons your team has installed in AI tools, and note the owner and the permissions for each one. Then remove anything unused, along with anything whose owner has left.

## Common questions

### Are plugins, extensions and apps the same thing?

They often overlap, but there's no standard meaning. A plugin or extension adds features to a product you already use, while an app is a self-contained product that may also run inside a host.

### What happened to ChatGPT plugins?

OpenAI announced them on March 23, 2023 and ended them on April 9, 2024. OpenAI now uses the word again for a newer kind of plugin, which connects ChatGPT to apps and systems. The two aren't the same product.

### Did apps replace plugins in ChatGPT?

Not directly. Custom GPTs took over when the 2023 plugins ended in April 2024, and apps came in 2025. OpenAI now uses the word plugins again, for add-ons that connect ChatGPT to apps and systems.

### Is a skill a plugin?

No. A skill is a folder with a SKILL.md file that an agent loads when needed. A plugin can package skills with other parts.

### Are extensions safe?

They're only as safe as their permissions and publisher, so review what each one can read and send.

### Do I need MCP to build a plugin?

No, but MCP is now the common standard for exposing tools to assistants.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Open the add-on settings in the AI tool your team uses most, and run each item through the checklist above. If you want it wired into the tools you already use, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-plugins-vs-extensions-vs-apps) Starts with a free one-hour consultation.

## Sources

- [ChatGPT plugins, OpenAI, Mar 23, 2023](https://openai.com/index/chatgpt-plugins/)
- [OpenAI developers, Apps SDK](https://developers.openai.com/apps-sdk)
- [Introducing the Model Context Protocol, Anthropic](https://www.anthropic.com/news/model-context-protocol)
- [Model Context Protocol specification repository](https://github.com/modelcontextprotocol/modelcontextprotocol), including the MCP Apps blog post (Nov 21, 2025), the 2026-07-28 spec release post and changelog
- [Agent Skills repository](https://github.com/agentskills/agentskills)
- Related on **lowob**: [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/), [Claude Agent SDK](https://lowob.com/synapse/tools/claude-agent-sdk/), [MCP security checklist](https://lowob.com/research/mcp-security-checklist/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Plugins vs Extensions vs Apps: What Each Word Means in AI. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/plugins-vs-extensions-vs-apps/](https://lowob.com/research/plugins-vs-extensions-vs-apps/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the March 19, 2024 date when new ChatGPT plugin chats closed, ahead of the April 9 end date.
- December 20, 2026: First published.
