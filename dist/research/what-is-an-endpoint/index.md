# What Is an Endpoint?

Source: https://lowob.com/research/what-is-an-endpoint/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: An endpoint is the URL where an API accepts requests. Plain examples, a dated history from URIs to OpenAPI, and the single endpoint MCP uses.

**An endpoint is the specific URL where an API accepts requests, such as https://api.example.com/v1/contacts.** An API usually has many endpoints, one for each kind of thing it offers, and each accepts certain methods such as GET (read) or POST (create). An endpoint is the address; the API is the whole set of endpoints plus the rules for using them. In MCP's Streamable HTTP, every message goes to a single MCP endpoint.

**IN SHORT:** An endpoint is the web address where an API listens, like the door number of one counter inside a large building. This page is about that meaning. In IT security, "endpoint" means a laptop or phone, which is a different thing.

## Key facts

| Field | Value |
| --- | --- |
| Term | Endpoint (API endpoint) |
| Also called | API endpoint, route, URL, address. "Endpoint" also means a device (laptop, phone) in security: a different term |
| Created by | No creator. Built on URIs (RFC 3986, by Berners-Lee, Fielding and Masinter) and HTTP |
| First released | Not a product. URI syntax standardized Jan 2005 ([RFC 3986](https://www.rfc-editor.org/info/rfc3986)) |
| Current version | Not versioned. APIs put a version in the path (/v1/) or a header |
| Standard body | IETF for URIs and HTTP; OpenAPI Initiative for describing endpoints |
| Related terms | API, URL, method, path, base URL, REST, OpenAPI, webhook receiver |
| Checked | December 20, 2026, with the MCP details checked December 23, 2026 |

## What is an endpoint?

An endpoint is one address inside an API where requests are accepted, and most APIs have several. In a weather service's API, https://api.example.com/v1/forecast returns a forecast and https://api.example.com/v1/alerts returns warnings. Both belong to the same API and use the same key, but each covers one kind of thing.

Every endpoint is a URL, but not every URL is an endpoint. To test one, ask whether an API accepts requests there.

## What does an endpoint look like?

It's made up of a base URL, a version, a path and a method. Copy this into onboarding notes:

```
GET https://api.example.com/v1/contacts/123
    ^method  ^base URL        ^version ^path ^id
```

![An endpoint is a base URL plus a versioned path plus a method; with headers for identity and format, the service finds the item and replies with a status code and JSON.](https://lowob.com/assets/research/visuals/what-is-an-endpoint-2.svg)

Reading an endpoint: base URL, path and method

Text version of this visual

1. Input: Base URL: https://api.example.com
2. Input: Version and path: /v1/contacts/123
3. Input: Method: GET reads, POST creates, PUT or PATCH updates, DELETE removes.
4. Tool call: Headers: Who you are, what format you want.
5. Data: The service finds the thing: Contact 123.
6. Output: Reply: Status code and JSON.

Notice the method. The same address can do different things depending on whether you GET it (read), POST to it (create), PUT or PATCH it (update) or DELETE it (remove). The base URL is the shared start of all an API's addresses, such as https://api.example.com. A version such as /v1 usually follows it, and changing the version there is a common way APIs release breaking changes.

## Endpoint vs API: what is the difference?

An API is the whole interface a service offers, and the endpoint is one address inside it. One API usually has many endpoints, each with its own path and allowed methods. See [what is an API?](https://lowob.com/research/what-is-an-api/) for the bigger picture.

## How it came about

No one invented the API endpoint, which grew out of web addresses (URIs) and HTTP. Roy Fielding's 2000 dissertation made "resource at an address" the core of REST, and OpenAPI later gave endpoints a standard way to be described. If a service offers many functions to outside programs, it needs a clear, predictable address for each one, so a caller can find and use it without human help.

| Date | Milestone | Source |
| --- | --- | --- |
| 2000 | Fielding's dissertation treats web resources, each reachable at an address, as the core of REST | [Fielding dissertation](https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm) |
| Jan 2005 | IETF publishes RFC 3986, the generic syntax for URIs, the addresses endpoints use | [RFC 3986](https://www.rfc-editor.org/info/rfc3986) |
| Jul 26, 2017 | OpenAPI 3.0.0 published: endpoints are listed as paths in a machine-readable description | [OpenAPI Specification repository](https://github.com/OAI/OpenAPI-Specification), tag 3.0.0 |
| Jun 2022 | IETF publishes HTTP Semantics, RFC 9110, defining the methods endpoints accept | [RFC 9110](https://www.rfc-editor.org/info/rfc9110) |
| Jul 28, 2026 | MCP 2026-07-28: each message is an HTTP POST to a single MCP endpoint, with an Mcp-Method header on every request and Mcp-Name on calls that use a tool, resource or prompt | [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http), 2026-07-28 transports page |

Where things stand today, many business APIs publish a base URL and a list of endpoints, often in an OpenAPI file. MCP changed the pattern, as the next section explains.

## What is the one endpoint in MCP?

A remote MCP server has a single endpoint. In the Streamable HTTP transport, each message is an HTTP POST to that one address, and the method and tool name travel in the Mcp-Method and Mcp-Name headers, so gateways can route and inspect requests without reading the body. A local stdio server has no address at all. See [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/), [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) and [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

This matters if you control access by address. With an ordinary API you can let an agent GET /v1/contacts and block DELETE on the same path, because the method and the path tell your gateway what's being asked. With MCP, reading a contact and deleting one both arrive as a POST to the same address, so a rule based on the URL lets both through or stops both.

The rule has to look at the tool name in the Mcp-Name header instead. The [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) makes that workable, because a server has to reject a request whose headers don't match its body. That check came with the 2026-07-28 version, and the spec says a gateway that sets policy on these headers should turn away older versions. So before you put an agent behind a gateway, list the tools it may call, block the rest by name, and ask the vendor which MCP version the server runs.

## How do you find an API's endpoints?

You'll find them in its documentation, or in its OpenAPI file if it publishes one. For each endpoint you plan to use, ask:

- What method does it take?
- What goes in the path and what in the body?
- What does it return?
- Is it rate limited?
- Does it change data, and can I call it again safely?

## What else does "endpoint" mean?

The word gets used in other ways too. In IT security, an endpoint is a device such as a laptop, phone or server being protected (endpoint security, endpoint detection), which has nothing to do with APIs. Vendors also use "endpoint" for a single URL path, a base URL, or a model deployment ("inference endpoint"), and those are all close to the API meaning. When you route traffic to AI models through a gateway, you're sending it to model endpoints. See [what is an LLM gateway?](https://lowob.com/research/what-is-an-llm-gateway/) and [best LLM gateways.](https://lowob.com/research/best-llm-gateways/)

A webhook is related too, since the URL that receives one is an endpoint you provide to the sender. Endpoints can also be private, and many are reachable only inside a company network or with a key.

## What lowob would do

Pick one system your team uses and list its three most-used endpoints, with the method and what each returns. It's a short job with the vendor's docs open, and it turns a vague "we have an API integration" into something you can actually review.

## Common questions

### What does an endpoint look like?

A web address, for example https://api.example.com/v1/contacts.

### What is the difference between an API and an endpoint?

An API is the whole interface a service offers. An endpoint is one address inside it.

### Does MCP have endpoints?

A remote MCP server has one, and each message is an HTTP POST to that single address. A local stdio server has no address.

### What is an endpoint in security?

A device such as a laptop, phone or server that connects to a network. That's a different meaning from an API endpoint.

### How do I find an API's endpoints?

In its documentation, or in its OpenAPI file if it publishes one.

### Can an endpoint be private?

Yes. Many endpoints are reachable only inside a company network or with a key.

### Is a webhook an endpoint?

The URL that receives a webhook is an endpoint you provide.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Take the three endpoints you listed and the job you'd like an AI tool to do with them, and bring both to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-an-endpoint) Starts with a free one-hour consultation.

## Sources

- [Fielding, Architectural Styles and the Design of Network-based Software Architectures (2000)](https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm)
- [RFC 3986, URI generic syntax, rfc-editor.org](https://www.rfc-editor.org/info/rfc3986)
- [RFC 9110, HTTP Semantics, rfc-editor.org](https://www.rfc-editor.org/info/rfc9110)
- [OpenAPI Specification repository, tag 3.0.0](https://github.com/OAI/OpenAPI-Specification)
- [Model Context Protocol specification, 2026-07-28 Streamable HTTP transport page](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http)
- Related on **lowob**: [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/), [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

Checked December 20, 2026, with the MCP details checked December 23, 2026. By **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an Endpoint?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-an-endpoint/](https://lowob.com/research/what-is-an-endpoint/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Corrected the definition, since one endpoint can accept more than one method.
- December 23, 2026: Added what MCP's single endpoint means for access rules, and corrected which MCP requests carry which headers.
- December 20, 2026: First published.
