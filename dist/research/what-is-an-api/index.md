# What Is an API?

Source: https://lowob.com/research/what-is-an-api/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Function: Strategy

> Summary: An API is a set of rules that lets one program ask another for data or actions. Dated history, a plain example, and how AI tools use APIs.

**An API (application programming interface) is a defined set of rules that lets one piece of software ask another piece of software for data or to do something.** The caller sends a request in an agreed format and gets a reply in an agreed format, without seeing how the other system works inside. Most business APIs today are web APIs: requests travel over HTTP and the data is usually JSON. This page covers web APIs; the same word also covers the interfaces inside operating systems and code libraries.

**IN SHORT:** An API is a menu of requests one program can send to another, plus the answers it will get back. You don't need to know how the kitchen works to order from the menu. AI tools use APIs all the time, usually through function calling or an MCP server.

## Key facts

| Field | Value |
| --- | --- |
| Term | API (application programming interface) |
| Also called | Web API, HTTP API. "REST API" is a common, looser label ([see the comparison of API styles](https://lowob.com/research/rest-vs-graphql-vs-grpc/)) |
| Created by | No single creator. Earliest documented use of the phrase "application program interface": Ira Cotton and Frank Greatorex, December 1968 ([Wikipedia, a secondary source](https://en.wikipedia.org/wiki/Application_programming_interface)) |
| First released | Not a product. Web APIs came into wide commercial use from about 2000 ([Wikipedia, secondary source](https://en.wikipedia.org/wiki/Application_programming_interface)) |
| Current version | Not versioned; each API has its own version. The usual description format is OpenAPI, where the latest release is 3.2.1 (Sept 10, 2026) and 3.2.0 came out Sept 19, 2025 ([OpenAPI Specification repository](https://github.com/OAI/OpenAPI-Specification)) |
| Standard body | None for "API" as a whole. Related standards: HTTP Semantics ([IETF RFC 9110](https://www.rfc-editor.org/info/rfc9110), June 2022), JSON ([RFC 8259](https://www.rfc-editor.org/info/rfc8259), Dec 2017), OpenAPI (OpenAPI Initiative, a Linux Foundation project) |
| Related terms | Endpoint, API key, OAuth, rate limit, SDK, webhook, REST, MCP |
| Checked | December 20, 2026 |

## What is an API?

Think of it as the agreement between two programs about how they'll talk. One side offers a list of things you can ask for, and the other side asks in the agreed format and gets a reply back in the agreed format.

When a travel app shows today's weather, it doesn't run weather stations. It sends a request to a weather service's API ("forecast for Denver, today"), and the service sends back a short JSON reply that the app turns into a picture. The two companies never share code, only the API's rules.

That's the whole point of the contract. As long as the requests allowed and the replies returned stay the same, either side can change its insides without breaking the other.

It's worth knowing that "API" names at least three things: the functions a code library offers, the calls an operating system offers, and a service reached over a network. This page means the third. And when vendors say "the Claude API" or "the Stripe API" they often mean a whole product, but on this page "API" means the interface and "service" means the product behind it.

## What does an API request and reply look like?

A request has an address, a method and proof of who you are. A reply has a status code and usually some JSON. Here is a first call you can read line by line (placeholder values only):

```
curl https://api.example.com/v1/contacts/123 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

The first line is the address, the second is your proof of identity, and the third says you want JSON back. The reply starts with a status code:

| Code | Meaning |
| --- | --- |
| 200 | It worked |
| 401 | You are not signed in |
| 404 | No such thing |
| 429 | Slow down (defined in RFC 6585) |

![A request travels from your app to the API, which checks the caller and the rate limit, runs the work inside its own system and returns a status code and JSON that your app uses.](https://lowob.com/assets/research/visuals/what-is-an-api-2.svg)

A web API call is a request, a check and a reply

Text version of this visual

1. Trigger: Your app needs data: For example a customer record.
2. Agent step: Build the request: Address, method, and proof of who you are.
3. Tool call: The API checks the request: Key or token valid? Under the rate limit?
4. Data: The service finds or changes the data: Inside its own system.
5. Output: Reply comes back: A status code and JSON.
6. Agent step: Your app uses the reply: Shows it, stores it, or acts on it.

Notice that the API checks who you are and how often you've asked before it does any work.

## How it came about

No one person created the API. Wikipedia, a secondary source, traces the phrase "application program interface" to a December 1968 paper by Ira Cotton and Frank Greatorex. Web APIs, where a company offers its data to outside programs over the internet, came into wide use around 2000, according to the same article.

| Date | Milestone | Source |
| --- | --- | --- |
| Dec 1968 | Earliest documented use of "application program interface": Cotton and Greatorex, AFIPS Fall Joint Computer Conference | [Wikipedia, History section](https://en.wikipedia.org/wiki/Application_programming_interface) (secondary source) |
| 2000 | Roy Fielding's doctoral dissertation at UC Irvine defines REST in Chapter 5, the style most web APIs borrow from | [Fielding dissertation](https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm) |
| 2000 onward | XML and JSON web APIs see widespread commercial adoption | [Wikipedia, History section](https://en.wikipedia.org/wiki/Application_programming_interface) (secondary source) |
| Jul 26, 2017 | OpenAPI 3.0.0 published, a machine-readable way to describe an HTTP API | [OpenAPI Specification repository](https://github.com/OAI/OpenAPI-Specification), tag 3.0.0 |
| Jun 2022 | IETF publishes HTTP Semantics (RFC 9110), the shared rules every HTTP API follows | [RFC 9110](https://www.rfc-editor.org/info/rfc9110) |
| Nov 25, 2024 | MCP announced, a layer that lets AI apps discover and call a system's tools, usually on top of its API | [Anthropic](https://www.anthropic.com/news/model-context-protocol) |

Where things stand today, web APIs are how most business software connects, and OpenAPI is the usual way to describe one. Its latest version is 3.2.1, though the description you're handed may use an older one. AI apps reach APIs through function calling and through MCP servers, which wrap an existing API so a model can find and use it.

## What are the parts of a web API?

You'll see four parts in nearly every web API, and each one comes with its own question to ask.

- **Endpoint.** One address inside the API. The API is the whole set of endpoints plus the rules for using them.
- **Method.** What you want done: read, create, change or delete.
- **Key or token.** Proof of who is calling. An API key identifies an app. OAuth lets a person approve limited access.
- **Rate limit.** A cap on how often you may call.

Before you use any API, figure out what it costs per call, what the rate limit is, how you sign in, whether there's an SDK and what changes between versions.

## What is the difference between an API, an SDK and a webhook?

The rules are the API, an SDK is code that follows them for you, and a webhook is the API in reverse.

- **API vs SDK.** The API is the set of rules. An SDK is code that follows those rules for you, in one programming language.
- **API vs webhook.** With an API call, you ask the service for data when you want it, and with a webhook, the service sends you a message when something happens. Many systems use both, where a webhook says something changed and an API call fetches the details.
- **API vs endpoint.** An endpoint is one address, and the API is the whole set of them plus the rules.

## How do AI tools use APIs?

AI tools use APIs in two ways: function calling and MCP. With function calling, the model asks your code to make an API call. With MCP (the Model Context Protocol), a server wraps an existing API so any compatible AI app can find the system's tools and use them the same way every time.

MCP isn't an API. The API is a system's own interface, while MCP is a shared layer on top of APIs, and an MCP server is usually a thin wrapper around an existing one. For the difference in practice, see [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/), and for the model side, [what is function calling?](https://lowob.com/research/what-is-function-calling/)

## How do you read API documentation?

Start with sign-in, then limits, then one working example. You can skip the rest until you need it.

1. Find how you sign in (key or OAuth).
2. Find the rate limit and the price per call.
3. Copy the simplest example and run it with your own placeholder values.
4. Check what the error codes mean.
5. Check whether there's an SDK in your language, and whether it's maintained.

## What lowob would do

Pick the five systems your team uses most and note whether each one offers an API, an MCP server, or neither. That list tells you what an AI tool can reach today and what needs a connector built. Then pick one that has an API and a clear sign-in method, and try one read-only call before you automate anything.

## Common questions

### What does API stand for?

Application programming interface.

### What is a web API?

An API reached over a network, usually with HTTP requests and JSON replies.

### Who invented the API?

No one person did. A secondary source traces the phrase "application program interface" to a 1968 paper by Cotton and Greatorex, and web APIs spread from about 2000.

### How do AI tools use APIs?

Through function calling, where the model asks your code to make an API call, and through MCP servers, which wrap an API so any compatible AI app can use it.

### Is a REST API the same as an API?

Not exactly. The word covers any interface one program offers to another, while a REST API is one design style, usually HTTP with resource addresses and JSON. Many APIs called REST follow only part of the style in Fielding's 2000 dissertation.

### Do all APIs need a key?

No. Some public APIs need none. Most business APIs require a key or an OAuth token so the service knows who is calling and can apply limits. The key proves which app is calling, not which person.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one job where someone retypes data from one system into another, check whether both systems have an API, and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-an-api) Starts with a free one-hour consultation.

## Sources

- [Wikipedia: Application programming interface](https://en.wikipedia.org/wiki/Application_programming_interface) (secondary source), read Dec 20, 2026
- [Fielding, Architectural Styles and the Design of Network-based Software Architectures](https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm)
- [OpenAPI Specification repository](https://github.com/OAI/OpenAPI-Specification)
- [RFC 9110, HTTP Semantics](https://www.rfc-editor.org/info/rfc9110)
- [RFC 8259, JSON](https://www.rfc-editor.org/info/rfc8259)
- [Anthropic, Introducing the Model Context Protocol](https://www.anthropic.com/news/model-context-protocol)
- Related on **lowob**: [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/), [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an API?. **lowob**. Published December 20, 2026, updated December 20, 2026. [https://lowob.com/research/what-is-an-api/](https://lowob.com/research/what-is-an-api/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 20, 2026: First published.
