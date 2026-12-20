# MCP Tools, Resources and Prompts: What a Server Offers

Source: https://lowob.com/research/mcp-tools-resources-and-prompts/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: An MCP server offers tools the model can call, resources the app can read, and prompts the user can pick. Spec definitions and a dated history.

<section id="answer">

**MCP tools, resources and prompts are the three things an MCP server can offer: tools are functions the model can call, resources are data the application can read, and prompts are templates the user can choose.** The specification says who is in control of each. Tools are model-controlled, so the model finds and calls them. Resources are application-driven, so the host decides how to use the data. Prompts are user-controlled, so a person picks them, for example from a slash-command menu.

</section>

**IN SHORT:** A server can offer three things: actions the AI can take, data the app can read, and ready-made prompts a person can pick. The useful question for each is who gets to say go.

## Key facts

| Field | Value |
|---|---|
| Terms | MCP tool; MCP resource; MCP prompt |
| Also called | Tool: function, action, tool call. Resource: context, data source. Prompt: prompt template, slash command |
| Created by | MCP creators David Soria Parra and Justin Spahr-Summers (Anthropic), per the **lowob** fact base; **lowob** hasn't linked a page naming them |
| First released | All three are in spec revision 2024-11-05; announced Nov 25, 2024 ([MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), tag 2024-11-05) |
| Current version | Spec revision 2026-07-28 ([MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Who controls each | Tools: the model. Resources: the application. Prompts: the user (the spec's wording, [2026-07-28 server pages](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Schema format | Tool inputs and outputs use JSON Schema; 2020-12 has been the default dialect since the 2025-11-25 revision ([changelog](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Standard body | MCP project, Agentic AI Foundation (Linux Foundation) |
| Related terms | Function calling, JSON Schema, structured output, elicitation, host, client, server |
| Checked | December 20, 2026 |

## What can an MCP server offer?

Three kinds of thing, each aimed at a different party. A plain example makes it concrete. A CRM's MCP server offers a tool, `find_account`, that the model can call when you ask about a customer. It offers a resource, the schema of the deals table, that the app can attach so the model knows the field names. And it offers a prompt, "Prepare a renewal brief", that you pick from a menu and fill in with an account name.

Visual: Three offers, three different people in control

1. Source: The MCP server publishes its lists: tools/list, resources/list, prompts/list.
2. Agent: The model picks a tool: Tools are model-controlled.
3. Agent step: The app attaches a resource: Resources are application-driven.
4. Person: You pick a prompt: Prompts are user-controlled.
5. Person approves: A person approves risky tools: Anything that writes or sends.
6. Output: The host assembles the answer: From what came back.
Look at who acts at each step: the model, the app, you. That split is the point. It lets a host apply different approval rules to each.

A server can offer any of the three, and many offer only tools. **lowob** hasn't measured how many servers offer each, so **lowob** won't put a number on it. Hosts and servers declare what they support when they connect, and the 2026-07-28 revision adds a discovery call, `server/discover`, that returns a server's capabilities.

## What is an MCP tool?

An MCP tool is a function that an MCP server exposes so that a language model can call it, identified by a unique name and described by a JSON Schema for its inputs. This is what most people mean when they say an assistant "can use" a system: it can look up an account, create a task, send a note.

"Tool" is also used loosely for any capability in an AI product, such as web search that a vendor runs itself. In MCP, a tool is specifically a function a server exposes. Function calling is how the model asks for the call, and the tool is how a server publishes the function so many apps can use it. See [what is function calling?](https://lowob.com/research/what-is-function-calling/) for the asking side.

## What is an MCP resource?

An MCP resource is a piece of data, such as a file or a database schema, that an MCP server exposes at a URI to give a language model context. A URI is just an address for the data. The application decides whether and how to attach it.

It isn't a cloud resource such as a virtual machine, and it isn't an action. Reading and acting are controlled by different parties, which is why the spec keeps them apart.

## What is an MCP prompt?

An MCP prompt is a reusable prompt template that an MCP server offers for a user to pick, with arguments the user can fill in. The server defines the template's content, and the user decides when to use it. It isn't the text you type in a chat box, and it isn't a system prompt, which the app's developer writes and hides from the user. Some products show all three offers as "tools" in the interface, so don't be surprised if the menu doesn't match the spec.

## Who controls each: the model, the app or the user?

| Offer | Who controls it | What happens |
|---|---|---|
| Tool | The model | The model finds the tool and calls it, within what the host allows |
| Resource | The application | The host decides how to use the data |
| Prompt | The user | A person picks it, for example from a slash-command menu |

The model decides when a tool is called, but a host can require approval for risky ones. Here's **lowob**'s rule of thumb for what may run alone.


Start read-only, then move to draft-only, and log every call. Tool annotations, added in the 2025-03-26 revision, hint that a tool is read-only or destructive. Treat them as hints, not guarantees. **lowob**'s [MCP security checklist](https://lowob.com/research/mcp-security-checklist/) and [what is an approval gate?](https://lowob.com/research/what-is-an-approval-gate/) go further.

## How it came about

All three server features were in the first MCP specification, revision 2024-11-05, written by MCP's creators at Anthropic. A model needs three different things from outside: actions to take, background data to read and ready-made starting prompts. Naming who controls each keeps responsibility clear.

| Date | Milestone | Source |
|---|---|---|
| Nov 25, 2024 | MCP announced. The first spec revision (2024-11-05) defines server features for tools, resources and prompts | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), tag 2024-11-05, server docs |
| Mar 26, 2025 | Tool annotations added to describe whether a tool is read-only or destructive | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2025-03-26 changelog |
| Jun 18, 2025 | Structured tool output, resource links in tool results and a title field for display names | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2025-06-18 changelog |
| Nov 25, 2025 | JSON Schema 2020-12 becomes the default dialect; guidance on tool names; icons for tools, resources and prompts | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2025-11-25 changelog |
| Jul 28, 2026 | inputSchema and outputSchema may use any JSON Schema 2020-12 keywords; list results carry cache hints; servers should list tools in a deterministic order | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2026-07-28 changelog |
| Dec 20, 2026 | The spec's own wording: tools are model-controlled, resources application-driven, prompts user-controlled | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2026-07-28 server docs |

Smaller 2026-07-28 changes you may trip over: list results require `ttlMs` and `cacheScope` fields, and the "resource not found" error code changes from -32002 to -32602. A resource link, added in 2025-06-18, is a pointer to a resource that a tool can return in its result. And since 2025-06-18 a tool can return structured data. The 2026-07-28 revision allows any JSON value in `structuredContent`.

Where it stands today: tools get the most attention, and **lowob** hasn't measured how usage splits. Resources and prompts are useful too: resources for files and schemas the app can attach, prompts for repeatable workflows a person starts from a menu.

## How do you design good tools?

Keep each tool small and plainly described. Here's what a tool definition looks like (illustrative; fields follow the spec's tools page):

```
{
  "name": "find_account",
  "description": "Find a customer account by name or domain. Read-only.",
  "inputSchema": {
    "type": "object",
    "properties": { "query": { "type": "string" } },
    "required": ["query"]
  }
}
```

The design checklist: one clear job per tool; a plain-English description that says what it does and does not do; narrow inputs; read-only unless it must write; fewer than 20 tools at a time.

Why so few? Every tool definition is sent to the model and uses context. OpenAI's function calling guide suggests fewer than 20 tools at the start of a turn as a soft guideline. Group related actions and drop the ones your team doesn't use. For how this compares with a plain API, see [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) and [what is structured output?](https://lowob.com/research/what-is-structured-output/)

## What we'd do

Pick one system and write its first three tools as plain sentences, such as "find an account", "list open deals" and "draft a note". Mark each read-only or write. Build the read-only ones first, and keep the draft step before anything that sends.

## Common questions

### What is the difference between an MCP tool and an MCP resource?

A tool is an action the model chooses to take, such as creating a task. A resource is data the application reads, such as a file, identified by a URI.

### Are MCP prompts the same as chat prompts?

No. An MCP prompt is a template that a server publishes and a user selects, often from a menu, with arguments to fill in. A chat prompt is whatever you type.

### Do all MCP servers offer tools, resources and prompts?

No. A server can offer any of the three, and many offer only tools.

### How many tools should an MCP server expose?

Few. Every tool definition uses context. OpenAI's guide suggests fewer than 20 as a soft guideline.

### Who decides when a tool is called?

The model decides, within what the host allows. A host can require approval for risky tools.

### What are tool annotations?

Hints that a tool is read-only or destructive, added in 2025-03-26. Treat them as hints, not guarantees.

## Sources

- [Model Context Protocol specification repository](https://github.com/modelcontextprotocol/modelcontextprotocol): server docs at tag 2024-11-05 and in 2026-07-28; changelogs for 2025-03-26, 2025-06-18, 2025-11-25 and 2026-07-28
- [Introducing the Model Context Protocol, Anthropic, Nov 25, 2024](https://www.anthropic.com/news/model-context-protocol)
- OpenAI function calling guide (tool-count guideline), as read
- Related on **lowob**: [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/), [What is function calling?](https://lowob.com/research/what-is-function-calling/), [MCP security checklist](https://lowob.com/research/mcp-security-checklist/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [Function Calling (Tool Calling): OpenAI, Claude, Gemini, MCP](https://lowob.com/research/what-is-function-calling/)
- [What Is Structured Output in AI?](https://lowob.com/research/what-is-structured-output/)
- [MCP vs API Integrations: What Changes and What Does Not](https://lowob.com/research/mcp-vs-api-integrations/)
- [What Is an Approval Gate for AI Agents?](https://lowob.com/research/what-is-an-approval-gate/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
