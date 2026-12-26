# A short history of APIs, from code libraries to the web to AI agents

Source: https://lowob.com/research/history-of-apis/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: How APIs went from shared code libraries to web services, REST, OpenAPI and MCP. A dated, sourced timeline, checked December 20, 2026.

**An API (application programming interface) is a published set of rules that lets one piece of software ask another for data or actions without knowing how it works inside.** It started as the documented entry points of shared code libraries, moved onto networks as remote calls, and became the web's main way for companies to connect systems after Roy Fielding described REST in his 2000 dissertation. Today the same idea also lets AI models call tools.

**IN SHORT:** An API is a menu that one program reads so it can order things from another program. The idea of reusing code through fixed entry points is old, and what's changed is where the menu lives, which has gone from a shelf of code to a network, then the web, and now AI agents.

## Key facts

| Field | Detail |
| --- | --- |
| Term | API |
| Also called | Application programming interface, web API |
| Created by | No single creator. Library entry points date to the 1950s (not confirmed as of December 20, 2026); the web style was named by Roy Fielding in 2000 ([Fielding, chapter 5](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)) |
| First released | Not applicable; it's a concept |
| Current versions | [OpenAPI 3.2.1](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.1.md), dated September 10, 2026. MCP revision 2026-07-28 (MCP specification changelog on GitHub, read December 20, 2026) |
| Standard bodies | The OpenAPI Initiative, a Linux Foundation project ([OpenAPI README](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/README.md)). IETF (HTTP and JSON); W3C (SOAP) |
| Related terms | REST, endpoint, API key, OAuth, webhook, SDK, OpenAPI, MCP |

## What is an API?

It's the contract between two programs, where one side publishes what it will do and what it needs, and the other side follows the rules and never looks inside. When a store's checkout shows live shipping prices, the store's website is calling a shipping company's API, which means it sends the parcel weight and address and gets prices back.

The history runs in a fairly straight line, and you can follow it in five steps.

1. **Reuse.** Early programmers kept copying the same routines (square roots, input and output), and a library with fixed entry points let people reuse code without reading it. That contract is the first API.
2. **Networks.** Once programs ran on different machines, the contract had to travel, and remote procedure calls, then XML over HTTP (SOAP), carried it.
3. **The web won.** HTTP was already everywhere and passed through firewalls, and Fielding's REST described the web's own rules, so APIs built on them scaled with it. JSON was also lighter than XML and native to browsers.
4. **Description formats.** As companies published hundreds of APIs, they needed machine-readable descriptions. Swagger, then OpenAPI, let tools generate documentation, client code and tests.
5. **AI callers.** Language models can now read descriptions and call APIs themselves, and MCP (November 2024) is an API contract written for models as well as people.

![How API connects to the terms around it. The term API sits in the middle, linked to endpoint, API key, OAuth, rate limit, SDK, webhook, OpenAPI, REST.](https://lowob.com/assets/research/visuals/history-of-apis-2.svg)

How API connects to the terms around it

Text version of this visual

- The term: API
- Related: endpoint
- Related: API key
- Related: OAuth
- Related: rate limit
- Related: SDK
- Related: webhook
- Related: OpenAPI
- Related: REST
- Related: MCP

## What are the dated milestones?

There are nine here, each with its source.

| Date | Milestone | Source |
| --- | --- | --- |
| 2000 | Roy Fielding's dissertation, chapter 5, defines REST: client-server, stateless, cacheable, uniform interface, layered, with optional code-on-demand | [Fielding dissertation, chapter 5](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm) |
| August 10, 2011 | First release of the Swagger Specification, the API description format that became OpenAPI | [OpenAPI 3.2.0 spec, revision history](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.0.md) |
| September 8, 2014 | Swagger 2.0 released | [OpenAPI 3.2.0 spec, revision history](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.0.md) |
| December 31, 2015 | Swagger 2.0 donated to the OpenAPI Initiative, a Linux Foundation project | [OpenAPI 3.2.0 spec, revision history](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.0.md), [OpenAPI README](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/README.md) |
| July 26, 2017 | OpenAPI 3.0.0 released | [OpenAPI 3.2.0 spec, revision history](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.0.md) |
| June 11, 2020 | OpenAI opens a "text in, text out" API to GPT-3 models: a model sold as an API | [OpenAI](https://openai.com/index/openai-api/) |
| February 15, 2021 | OpenAPI 3.1.0 released, aligned with JSON Schema 2020-12 and adding a top-level `webhooks` field | [OpenAPI 3.1.0 spec](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.1.0.md) |
| November 25, 2024 | Anthropic releases the Model Context Protocol (MCP), a standard for connecting AI assistants to data and tools | [Anthropic](https://www.anthropic.com/news/model-context-protocol) |
| September 19, 2025 | OpenAPI 3.2.0 released | [OpenAPI 3.2.0 spec, revision history](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.0.md) |

These earlier milestones are widely cited. **lowob** has not checked them against the original documents:

- 1951: a book on a subroutine library for the EDSAC computer, by Wilkes, Wheeler and Gill.
- 1968: the phrase "application program interface" in a paper on remote graphics.
- May 2000: SOAP 1.1 as a W3C Note.
- July 2006: JSON in RFC 4627.
- 2015: gRPC and GraphQL made public.

## Where does it stand now?

REST over HTTP with JSON is still the usual choice for public web APIs. [OpenAPI 3.2.1](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.1.md), dated September 10, 2026, is the current OpenAPI release, and 3.1.2 and 3.0.4 are maintained patch lines. gRPC and GraphQL are common for internal and data-heavy uses. MCP's current listed revision is 2026-07-28, which removes protocol-level sessions and makes the protocol stateless. AI agents can now reach APIs through MCP servers as well as by calling them directly.

An MCP server usually wraps existing APIs, so it sits on top of everything this history describes. If you're figuring out when to use which, see [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/), [What Is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/) and [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/).

## What does it mean for you?

In practice it comes down to three things.

- If your product has no documented API, AI agents will have a hard time using it. Some can click through the screen instead, but [computer-use agents](https://lowob.com/research/what-is-a-computer-use-agent/) are slower, less reliable and easier to trick. An OpenAPI description is the cheapest first step, and an MCP server is the second.
- When you buy software, ask for the API docs before the demo, because a tool without an API is very hard to automate.
- A vendor saying "API" in a pitch can mean anything from a webhook to a full platform, so ask which actions, which data, what rate limits and what auth.

Also see [What Is an AI Agent?](https://lowob.com/research/what-is-an-ai-agent/).

## Which five questions should you ask about any API?

1. Is there a public OpenAPI (or similar) description?
2. How do I authenticate: API key or OAuth?
3. What are the rate limits and what happens when I hit them?
4. Does it send webhooks for changes, or must I poll?
5. Is there an official MCP server, and who maintains it?

## What gets mixed up with APIs?

- **API vs SDK.** The API is the contract; an SDK is a code package that makes calling it easier in one language.
- **API vs MCP.** MCP is one standard way to expose tools and data to AI applications. It usually sits on top of existing APIs.
- **API vs integration.** An integration is a finished connection between two products, built on APIs.

For more, see [what is an API](https://lowob.com/research/what-is-an-api/), [what is a webhook](https://lowob.com/research/what-is-a-webhook/), [how webhooks and REST took over](https://lowob.com/research/how-webhooks-and-rest-took-over/), [how OAuth came to be](https://lowob.com/research/how-oauth-came-to-be/) and [how MCP came about](https://lowob.com/research/how-mcp-came-about/).

## What we'd do

1. Find out whether each tool you pay for has a public API, and read its docs before you rely on it.
2. If you ship a product, publish an OpenAPI description first, since it's the cheapest step and it makes later steps easier.
3. Put the five questions above in your next vendor call.
4. Decide whether an AI agent needs to call the tool. If it does, look for an official MCP server before you build your own.
5. Recheck the versions every quarter, as OpenAPI and MCP both move.

## Common questions

### Who invented the API?

No one person did. Shared subroutine libraries in the early 1950s had the idea, though **lowob** hasn't confirmed that against the original book. Roy Fielding named the web style, REST, in 2000.

### What was the first web API?

There is no agreed first one. Early commercial web APIs from around 2000 are often cited.

### Is REST a standard?

No. It is an architectural style from Fielding's 2000 dissertation. HTTP and JSON are the standards underneath.

### What is OpenAPI?

A machine-readable format for describing HTTP APIs. It began as Swagger in 2011 and has been run by the OpenAPI Initiative since December 31, 2015.

### Are AI models APIs?

Most commercial models are sold through APIs. OpenAI opened its GPT-3 API on June 11, 2020.

### Is MCP an API?

Not exactly. MCP is a protocol that standardizes how AI applications discover and call tools and data, and an MCP server usually wraps existing APIs. Anthropic released it on November 25, 2024.

### Who coined REST?

Roy Fielding, in chapter 5 of his 2000 doctoral dissertation at the University of California, Irvine.

### When did Swagger become OpenAPI?

Swagger 2.0 was donated to the OpenAPI Initiative on December 31, 2015, according to the OpenAPI specification's own revision history.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick the tool your team retypes the most data into and look up whether it has a public API, how you sign in to it and what the rate limits are. That tells you whether the job can be automated, and you can bring what you find to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-history-of-apis) Starts with a free one-hour consultation.

## Sources

- [Fielding, Architectural Styles and the Design of Network-based Software Architectures, chapter 5](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)
- OpenAPI Specification [3.2.1](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.1.md) and [3.2.0](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.0.md), including revision history
- [OpenAPI Specification 3.1.0](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.1.0.md)
- [OpenAPI Initiative README](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/README.md)
- [OpenAI, OpenAI API](https://openai.com/index/openai-api/)
- [Anthropic, Introducing the Model Context Protocol](https://www.anthropic.com/news/model-context-protocol)
- MCP specification changelog, GitHub, read December 20, 2026
- Related on **lowob**: [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/), [What Is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/), [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/), [What Is an AI Agent?](https://lowob.com/research/what-is-an-ai-agent/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). A short history of APIs, from code libraries to the web to AI agents. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/history-of-apis/](https://lowob.com/research/history-of-apis/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Linked the OpenAPI 3.2.1 file with its exact date, and corrected the claim that AI agents can't use a product without an API.
- December 20, 2026: First published.
