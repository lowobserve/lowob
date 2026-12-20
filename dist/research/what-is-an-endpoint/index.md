# What Is an Endpoint?

Source: https://lowob.com/research/what-is-an-endpoint/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: An endpoint is the URL where an API accepts requests. Plain examples, a dated history from URIs to OpenAPI, and the single endpoint MCP uses.

<section id="answer">

**An endpoint is the specific URL where an API accepts requests, such as https://api.example.com/v1/contacts.** An API usually has many endpoints, one for each kind of thing it offers, and each accepts certain methods such as GET (read) or POST (create). An endpoint is the address; the API is the whole set of endpoints plus the rules for using them. In MCP's Streamable HTTP, every message goes to a single MCP endpoint.

</section>

**IN SHORT:** An endpoint is the web address where an API listens, like the door number of one counter inside a large building. This page is about that meaning. In IT security, "endpoint" means a laptop or phone, which is a different thing.

## Key facts

| Field | Value |
|---|---|
| Term | Endpoint (API endpoint) |
| Also called | API endpoint, route, URL, address. "Endpoint" also means a device (laptop, phone) in security: a different term |
| Created by | No creator. Built on URIs (RFC 3986, by Berners-Lee, Fielding and Masinter) and HTTP |
| First released | Not a product. URI syntax standardized Jan 2005 ([RFC 3986](https://www.rfc-editor.org/info/rfc3986)) |
| Current version | Not versioned. APIs put a version in the path (https://lowob.com/v1/) or a header |
| Standard body | IETF for URIs and HTTP; OpenAPI Initiative for describing endpoints |
| Related terms | API, URL, method, path, base URL, REST, OpenAPI, webhook receiver |
| Checked | December 20, 2026 |

## What is an endpoint?

This is one address inside an API where one kind of request is accepted. A weather service's API has several. One address, https://api.example.com/v1/forecast, returns a forecast. Another, https://api.example.com/v1/alerts, returns warnings. Both belong to the same API, and both use the same key, but each does one job.

Every endpoint is a URL, but not every URL is an endpoint. The test: does an API accept requests there?

## What does an endpoint look like?

A base URL, a version, a path and a method. Copy this into onboarding notes:

```
GET https://api.example.com/v1/contacts/123
    ^method  ^base URL        ^version ^path ^id
```

Visual: Reading an endpoint: base URL, path and method

1. Input: Base URL: https://api.example.com
2. Input: Version and path: /v1/contacts/123
3. Input: Method: GET reads, POST creates, PUT or PATCH updates, DELETE removes.
4. Tool call: Headers: Who you are, what format you want.
5. Data: The service finds the thing: Contact 123.
6. Output: Reply: Status code and JSON.
Notice the method. The same address can do different things depending on whether you GET it (read), POST to it (create), PUT or PATCH it (update) or DELETE it (remove). The base URL is the shared start of all an API's addresses, such as https://api.example.com/v1, and changing the version there is a common way APIs release breaking changes.

## Endpoint vs API: what is the difference?

An API is the whole interface a service offers. The endpoint is one address inside it. One API usually has many endpoints, each with its own path and allowed methods. See [what is an API?](https://lowob.com/research/what-is-an-api/) for the bigger picture.

## How it came about

No one invented the API endpoint. It grew out of web addresses (URIs) and HTTP. Roy Fielding's 2000 dissertation made "resource at an address" the core of REST, and OpenAPI later gave endpoints a standard way to be described. A service that offers many functions to outside programs needs a clear, predictable address for each one, so a caller can find and use it without human help.

| Date | Milestone | Source |
|---|---|---|
| 2000 | Fielding's dissertation treats web resources, each reachable at an address, as the core of REST | [Fielding dissertation](https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm) |
| Jan 2005 | IETF publishes RFC 3986, the generic syntax for URIs, the addresses endpoints use | [RFC 3986](https://www.rfc-editor.org/info/rfc3986) |
| Jul 26, 2017 | OpenAPI 3.0.0 published: endpoints are listed as paths in a machine-readable description | [OpenAPI Specification repository](https://github.com/OAI/OpenAPI-Specification), tag 3.0.0 |
| Jun 2022 | IETF publishes HTTP Semantics, RFC 9110, defining the methods endpoints accept | [RFC 9110](https://www.rfc-editor.org/info/rfc9110) |
| Jul 28, 2026 | MCP 2026-07-28: each message is an HTTP POST to a single MCP endpoint, with Mcp-Method and Mcp-Name headers for routing | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2026-07-28 transports page |

Where it stands today: most business APIs publish a base URL and a list of endpoints in OpenAPI. MCP changed the pattern, as the next section explains.

## What is the one endpoint in MCP?

A remote MCP server has a single endpoint. In the Streamable HTTP transport, each message is an HTTP POST to that one address, and the method and tool name travel in the Mcp-Method and Mcp-Name headers, so gateways can route and authorize without reading the body. A local stdio server has no address at all. See [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/), [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) and [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

## How do you find an API's endpoints?

In its documentation, or in its OpenAPI file if it publishes one. For each endpoint you plan to use, ask:

- What method does it take?
- What goes in the path and what in the body?
- What does it return?
- Is it rate limited?
- Does it change data, and can I call it again safely?

## What else does "endpoint" mean?

Two unrelated meanings share the word. In IT security, an endpoint is a device such as a laptop, phone or server being protected (endpoint security, endpoint detection). That's what most people searching the word are after. Vendors also use "endpoint" for a single URL path, a base URL, or a model deployment ("inference endpoint"). When you route traffic to AI models through a gateway, you're sending it to model endpoints. See [what is an LLM gateway?](https://lowob.com/research/what-is-an-llm-gateway/) and [best LLM gateways](https://lowob.com/research/best-llm-gateways/)

A webhook is related too. The URL that receives a webhook is an endpoint you provide to the sender. Endpoints can be private: many are reachable only inside a company network or with a key.

## What we'd do

Pick one system your team uses and list its three most-used endpoints, with the method and what each returns. It takes twenty minutes with the vendor's docs open, and it turns a vague "we have an API integration" into something you can review.

## Common questions

### What does an endpoint look like?

A web address, for example https://api.example.com/v1/contacts.

### What is the difference between an API and an endpoint?

An API is the whole interface a service offers. An endpoint is one address inside it.

### Does MCP have endpoints?

A remote MCP server has one. Each message is an HTTP POST to that single address. A local stdio server has no address.

### What is an endpoint in security?

A device such as a laptop, phone or server that connects to a network. That's a different meaning from an API endpoint.

### How do I find an API's endpoints?

In its documentation, or in its OpenAPI file if it publishes one.

### Can an endpoint be private?

Yes. Many endpoints are reachable only inside a company network or with a key.

### Is a webhook an endpoint?

The URL that receives a webhook is an endpoint you provide.

## Sources

- [Fielding, Architectural Styles and the Design of Network-based Software Architectures (2000)](https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm)
- [RFC 3986, URI generic syntax, rfc-editor.org](https://www.rfc-editor.org/info/rfc3986)
- [RFC 9110, HTTP Semantics, rfc-editor.org](https://www.rfc-editor.org/info/rfc9110)
- [OpenAPI Specification repository, tag 3.0.0](https://github.com/OAI/OpenAPI-Specification)
- [Model Context Protocol specification repository, 2026-07-28 transports page](https://github.com/modelcontextprotocol/modelcontextprotocol)
- Related on **lowob**: [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/), [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [MCP vs API Integrations: What Changes and What Does Not](https://lowob.com/research/mcp-vs-api-integrations/)
- [Remote vs local MCP servers: which to use, with a table](https://lowob.com/research/remote-vs-local-mcp-servers/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
