# What Is an SDK?

Source: https://lowob.com/research/what-is-an-sdk/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: An SDK is a bundle of code and tools that makes it easier to build with a service. How it differs from an API, with dated examples from AI.

<section id="answer">

**An SDK (software development kit) is a bundle of code, tools and documentation that lets developers build software for a particular platform or service.** A service SDK usually wraps the service's API in one programming language, so developers call ordinary functions instead of building web requests by hand. It may also handle sign-in, retries and data types. An SDK is a convenience: most services can be used without one.

</section>

**IN SHORT:** An SDK is a toolbox from a company that makes it easier to build software that works with its product. It's code that follows the service's API rules for you. You can use an API without an SDK, but not an SDK without an API.

## Key facts

| Field | Value |
|---|---|
| Term | SDK (software development kit) |
| Also called | Client library, devkit; "agent SDK" for AI toolkits that include an agent loop |
| Created by | No creator; a long-standing industry term. Origin not confirmed |
| First released | Not confirmed |
| Current version | Examples read Dec 20, 2026: Claude Agent SDK, Python 0.2.200 and TypeScript 0.3.353 (Dec 18, 2026); OpenAI Agents SDK, Python 0.28.0 and JS/TS 0.24.0 (Dec 18, 2026); MCP SDKs, Python `mcp` 2.4.0 and TypeScript 1.32.3 |
| Standard body | None |
| Related terms | API, library, framework, CLI, package, agent framework, MCP |
| Checked | December 20, 2026 |

Version numbers change several times a week, so treat that row as a snapshot.

## What is an SDK?

It's the ready-made code that saves you from writing the plumbing yourself. Calling a web API means building requests, handling sign-in, parsing replies and retrying failures. An SDK packages that work once, so every developer doesn't repeat it.

Here's a plain example. Instead of writing the web request to send an email through a mail service, you install the service's SDK and write one line, `send(to, subject, body)`. The SDK adds your key, formats the request, retries if the network blips, and gives you back a clear error if something is wrong.

Visual: An SDK turns web requests into ordinary function calls

1. Trigger: You install the SDK: One command, for example pip install.
2. Agent step: You call a function: client.messages.create(...)
3. Tool call: The SDK builds the web request: Adds your key, retries, sets types.
4. Tool call: The service answers: Through its API.
5. Agent step: The SDK parses the reply: Hands you a typed object.
6. Output: Your code uses the result: No hand-written HTTP.
Notice that you never touch the web request. That's the whole value.

## SDK vs API: what is the difference?

The API is the service's rules. The SDK is code that follows them for you in one language. One API can have many SDKs, one per language. For the API side, see [what is an API?](https://lowob.com/research/what-is-an-api/).

Two other comparisons come up. A library is any reusable code, and an SDK is a library plus tools and documentation for one platform or service, though many people use the words interchangeably. And you call an SDK or library, while a framework calls your code and sets the overall structure of the program. For frameworks, see [what is an agent framework?](https://lowob.com/research/what-is-an-agent-framework/)

## What is inside an SDK?

Usually code, tools and documentation. The code wraps the API's calls as functions. The tools may include a command-line program (a CLI). The documentation shows examples. Good ones also handle sign-in, retries and data types. You install them with a package manager such as pip or npm.

## What kinds of SDK are there?

Three: platform, service and agent.

| Kind | What it is | Example |
|---|---|---|
| Platform toolkit | Compilers, debuggers and libraries for building on one platform | Windows SDK, Android SDK |
| Service client library | A thin wrapper over one service's API | The OpenAI or Stripe SDK |
| Agent toolkit | Carries an agent loop and often built-in tools | Claude Agent SDK, OpenAI Agents SDK |

This page defines SDK by the first sentence above and then names the three kinds. The Claude Agent SDK, for example, bundles the same agent loop and tools as Claude Code, so it's a toolkit for building agents, not only for calling one service. See **lowob**'s [Claude Agent SDK page](https://lowob.com/synapse/tools/claude-agent-sdk/) and [agent SDKs compared](https://lowob.com/research/agent-sdks-compared/).

## How it came about

No one created the SDK as a concept; the term has been used across the software industry for decades. **lowob** could not find a primary source for its origin, and Wikipedia gives no dated history, so none is given here. What can be dated is the modern kind: service SDKs that wrap a web API in one language, which grew with web APIs from the 2000s.

| Date | Milestone | Source |
|---|---|---|
| Oct 25, 2020 | First commit in the openai-python repository, an example of a modern API-wrapping SDK | [openai-python repository](https://github.com/openai/openai-python), git log |
| Nov 25, 2024 | MCP Python and TypeScript SDKs tagged v1.0.0 on the day MCP was announced | [Python SDK](https://github.com/modelcontextprotocol/python-sdk), [TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk), tags |
| Nov 25, 2025 | MCP revision 2025-11-25 introduces SDK tiering with feature and maintenance requirements | [MCP specification repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2025-11-25 changelog |
| Jul 28, 2026 | MCP Python SDK v2.0.0 tagged with the 2026-07-28 spec; in 2.x FastMCP is renamed MCPServer | [Python SDK](https://github.com/modelcontextprotocol/python-sdk), tag v2.0.0 |
| Dec 18, 2026 | Claude Agent SDK 0.2.200 (Python) and OpenAI Agents SDK 0.28.0 (Python) published | [PyPI](https://pypi.org/) package pages, read Dec 20, 2026 |

Where it stands today: most AI services ship SDKs in Python and TypeScript.

## When should you use the SDK and when raw HTTP?

Use an official SDK in your language if it's actively maintained. Otherwise call the API directly, or generate a client from the service's OpenAPI file. A stale SDK adds risk.


Do you need an SDK to use an API? No. Any API can be called directly with web requests. An SDK saves time by handling sign-in, retries and data types in your language. Skip it when no maintained SDK exists in your language, or when you want fewer dependencies.

## What do AI SDKs add?

An agent SDK adds the agent loop, and often built-in tools, on top of what a plain API wrapper gives you. The Claude Agent SDK gives you the same tools, agent loop and context management as Claude Code, in Python and TypeScript. MCP SDKs are different: they help you build MCP servers and clients, not agents.

Are SDKs free? Most are free to download, and many are open source. The service behind them may charge for use. The Claude Agent SDK costs $0, and you pay for model use at API token rates ([groundcontrol tools data](https://lowob.com/research/ground-control/data/), December 20, 2026).

## How do you check an SDK is safe and current?

Check who publishes it, when it last released, and whether it sends your data anywhere extra. Copy this into your checklist:

1. Who publishes it: the vendor or a stranger? Check the package name carefully.
2. Last release date and open issues. A year of silence is a warning.
3. Version pinned in your lockfile. Read the changelog before upgrading.
4. Does it send your data anywhere besides the service?
5. Can you still call the API directly if the SDK breaks?

```
pip install claude-agent-sdk      # example only; check the vendor's docs for the current name
```

## What we'd do

List the SDKs your developers already use, with their pinned versions and last-release dates. Flag anything unpinned or silent for a year. Then check each one against the five questions above.

## Common questions

### What does SDK stand for?

Software development kit.

### Is an SDK the same as a library?

Close. A library is reusable code; an SDK adds tools and documentation for one platform or service.

### Which languages do AI SDKs support?

Python and TypeScript are the most common for AI services. Check each vendor.

### Is the MCP SDK different from the Claude SDK?

Yes. MCP SDKs help you build MCP servers and clients. The Claude Agent SDK helps you build agents.

### What is an agent SDK?

A toolkit for building AI agents. Unlike a plain API wrapper, it includes the agent loop and often built-in tools.

## Sources

- [Wikipedia: Software development kit](https://en.wikipedia.org/wiki/Software_development_kit) (secondary source; gives no dated history)
- [openai-python repository](https://github.com/openai/openai-python)
- [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk) and [TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [MCP specification repository](https://github.com/modelcontextprotocol/modelcontextprotocol)
- [groundcontrol data](https://lowob.com/research/ground-control/data/)
- Related on **lowob**: [Claude Agent SDK review](https://lowob.com/research/claude-agent-sdk-review/), [Agent frameworks, SDKs and standards](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/), [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Claude Agent SDK Review (2027)](https://lowob.com/synapse/tools/claude-agent-sdk/)
- [Agent SDKs for small teams: what to pick when one developer builds](https://lowob.com/research/agent-sdks-compared/)
- [Claude Agent SDK Review: What It Is Good For in Commercial Teams](https://lowob.com/research/claude-agent-sdk-review/)
- [The Best AI Agent Frameworks and SDKs for 2027](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/)
- [What Is an Agent Framework?](https://lowob.com/research/what-is-an-agent-framework/)
- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
