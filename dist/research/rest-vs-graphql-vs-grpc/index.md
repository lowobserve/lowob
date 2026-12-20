# REST vs GraphQL vs gRPC: How the Three API Styles Differ

Source: https://lowob.com/research/rest-vs-graphql-vs-grpc/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: REST, GraphQL and gRPC are three ways to design an API. Definitions, dated history, a decision tree, and where MCP and A2A fit.

<section id="answer">

**REST, GraphQL and gRPC are three styles for designing an API: REST exposes resources at URLs, GraphQL lets the caller ask for exactly the fields it wants through one endpoint, and gRPC calls named remote functions with compact binary messages.** Each style trades simplicity, flexibility and speed differently. REST is the most widely used for public web APIs. GraphQL suits clients that need different slices of the same data. gRPC suits fast calls between a company's own services. MCP, the standard for AI tool access, uses none of the three; it uses JSON-RPC 2.0.

</section>

**IN SHORT:** REST, GraphQL and gRPC are three ways to build an API: ask for things by address, ask for exact fields, or call named functions. None is better in general. Pick by who calls it and how much their needs vary.

## Key facts

| Field | Value |
|---|---|
| Terms | REST; GraphQL; gRPC |
| Also called | REST: "RESTful API" (loose). GraphQL: none. gRPC: the official expansion has changed over time, so use "gRPC" |
| Created by | REST: Roy Fielding ([UC Irvine dissertation, 2000](https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm)). GraphQL: first public specification draft committed by Lee Byron, June 30, 2015 ([GraphQL spec repository](https://github.com/graphql/graphql-spec)). gRPC: repository created Nov 21, 2014 ([gRPC repository](https://github.com/grpc/grpc)); **lowob** hasn't confirmed from a primary source who made it |
| First released | REST: 2000 (dissertation). GraphQL: working draft June 30, 2015. gRPC: v1.0.0 on Aug 18, 2016 |
| Current version | REST: none (it's a style). GraphQL: latest tagged edition "September2026", tag created Nov 12, 2026 ([GraphQL spec repository](https://github.com/graphql/graphql-spec); confirm at spec.graphql.org). gRPC: v1.x; **lowob** hasn't checked the latest release |
| Standard body | REST: none (a dissertation). GraphQL: the GraphQL Foundation (founding date not confirmed). gRPC: described as a CNCF project (not confirmed as of December 20, 2026) |
| Message format | REST: usually JSON over HTTP. GraphQL: JSON over HTTP, one endpoint. gRPC: Protocol Buffers over HTTP/2 |
| Related terms | API, endpoint, OpenAPI, JSON-RPC, MCP, A2A |
| Checked | December 20, 2026 |

## What are REST, GraphQL and gRPC?

Each is a way to answer the question "how should a program ask for data?"

**REST** (Representational State Transfer) is an architectural style for networked software, defined by Roy Fielding in his 2000 doctoral dissertation, in which a server exposes resources at addresses and clients act on them through a small, uniform set of operations.

**GraphQL** is a query language and runtime for APIs in which the client sends one query describing exactly the data it wants and the server returns data in that shape.

**gRPC** is an open-source framework for calling functions on a remote server as if they were local, using Protocol Buffers for messages and HTTP/2 for transport.

A word on "REST", because it has two meanings. In Fielding's dissertation it's a set of constraints, such as a uniform interface and statelessness. In everyday use, "REST API" means "HTTP with JSON and resource URLs", which often skips some of those constraints. This page uses the everyday meaning. For the general idea behind all three, see [what is an API?](https://lowob.com/research/what-is-an-api/).

## How it came about

Early web APIs each invented their own rules. REST described a uniform style for HTTP. GraphQL addressed apps that had to call many REST endpoints to fill one screen, or got far more data than they needed. gRPC addressed fast, typed calls between internal services.

| Date | Milestone | Source |
|---|---|---|
| 2000 | Fielding's dissertation "Architectural Styles and the Design of Network-based Software Architectures" defines REST (Chapter 5) | [Fielding dissertation](https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm) |
| Nov 21, 2014 | First commit in the gRPC repository | [gRPC repository](https://github.com/grpc/grpc), git log |
| Jun 30, 2015 | GraphQL specification repository begins with "GraphQL Specification, Working Draft" | [GraphQL spec repository](https://github.com/graphql/graphql-spec), git log and tag July2015 |
| Aug 18, 2016 | gRPC v1.0.0 tagged | [gRPC repository](https://github.com/grpc/grpc), tag v1.0.0 |
| Jun 10, 2018 | GraphQL June 2018 specification edition tagged | [GraphQL spec repository](https://github.com/graphql/graphql-spec), tag June2018 |
| Mar 12, 2026 | A2A v1.0.0 tagged; the repository ships a gRPC definition, so gRPC is one of A2A's bindings, alongside JSON-RPC and HTTP+JSON | [A2A repository](https://github.com/a2aproject/A2A), tag v1.0.0 |

Where it stands today: REST-style HTTP and JSON is the default for public APIs and is described with OpenAPI. GraphQL is common for client-driven apps. gRPC is common between internal services. **lowob** left out where GraphQL was first built and who moved it to the foundation, because **lowob** didn't read a primary source for either.

## What does a call look like in each?

Here's the same request three ways (illustrative, not tied to a real service):

```
REST     GET  /products/9/reviews?limit=3
GraphQL  POST /graphql   {"query":"{ product(id:9){ name price reviews(first:3){ text } } }"}
gRPC     rpc GetProductPage(ProductRequest) returns (ProductPage)
```

Picture a shop's mobile app that needs a product page: name, price, photos and the three latest reviews. With REST it may call `/products/9`, then `/products/9/reviews`. With GraphQL it sends one query listing exactly those fields. With gRPC, two of the shop's own back-end services would call each other with one typed function, `GetProductPage`, and get a compact binary reply.

Visual: The same question, asked three ways

1. Trigger: App needs a customer and their last order: The same need in each style.
2. Agent step: REST: two calls: GET /customers/123 then GET /customers/123/orders.
3. Agent step: GraphQL: one query: Ask for name and last order in one request.
4. Agent step: gRPC: one typed call: GetCustomerWithLastOrder, binary reply.
5. Output: App has the data: Same result, different cost in calls and bytes.
Notice that the need is identical in all three, and the cost differs in number of calls and bytes.

## What are the trade-offs?

Simplicity, flexibility and speed pull in different directions.

| | REST | GraphQL | gRPC |
|---|---|---|---|
| Addresses | Many, each a fixed shape | One | Named functions |
| Strength | Simplest to run, cache and debug; widest tool support | Caller picks the fields | Typed, compact, fast between services |
| Cost | May need several calls per screen | More work on the server side | Binary messages are harder to read by eye |
| Described by | OpenAPI | A GraphQL schema | A .proto file |

Is GraphQL better than REST? Neither is better in general. GraphQL helps when different clients need different slices of the same data. Many companies run both. Is gRPC faster than REST? Often, for calls between a company's own services, because it uses compact binary messages and HTTP/2. Speed depends on the workload. For public APIs, REST's wider support usually matters more than raw speed.

## Which one should you choose?

Start from who calls it. If outside developers or AI tools will call it, choose between REST and GraphQL by how much their needs vary. If only your own services call it, choose between gRPC and REST by whether speed is the priority.


Checklist, in order: Who calls it? How much do their needs vary? Do you need streaming? Which tools must read it (an OpenAPI file, a GraphQL schema or a .proto file)?

Three mix-ups to clear up. "RESTful" just means "follows the REST style", and many so-called RESTful APIs follow only part of it. GraphQL is not SQL and doesn't talk to a database by itself; it's a contract between an app and an API server, and the server decides how to fetch the data. And gRPC and JSON-RPC both call named functions, but gRPC uses Protocol Buffers and HTTP/2 while JSON-RPC 2.0 uses plain JSON.

## What do AI tools use?

AI tools mostly use none of the three directly. MCP uses JSON-RPC 2.0 messages over two standard transports: stdio and Streamable HTTP. An MCP server often calls a REST, GraphQL or gRPC API underneath, but the AI app talks to the MCP server, not to that API. A2A offers gRPC as one of its bindings.

Can an AI agent use a GraphQL or gRPC API? Yes, but usually through a wrapper. Function calling and MCP tools take JSON Schema inputs, so a developer or an MCP server turns each GraphQL query or gRPC method into a tool the model can call. For more, see [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) and [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/).

## How does OpenAPI fit in?

OpenAPI is a machine-readable way to describe REST-style HTTP APIs. GraphQL has its own schema, and gRPC has .proto files, so OpenAPI mostly matters for the first of the three. **lowob**'s [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) page covers how it relates to MCP.

## What we'd do

1. Write down who will call your API: outside developers, AI tools, or only your own services.
2. If you're unsure, start with REST and describe it with OpenAPI. It has the widest tool support.
3. Reach for GraphQL only when you can name two callers who need very different slices of the same data.
4. Reach for gRPC only between your own services where speed is measured, not assumed.
5. If an AI tool needs access, put an MCP server in front rather than exposing the style directly.

## Common questions

### What is the main difference between REST and GraphQL?

REST has many addresses, each returning a fixed shape. GraphQL has one address, and the caller picks the fields.

### Who created REST?

Roy Fielding, in his 2000 doctoral dissertation at UC Irvine.

### When did GraphQL start?

The public specification repository began on June 30, 2015 with a working draft.

### Is gRPC only for Google?

No. It's open source. The repository reached v1.0.0 on August 18, 2016.

### Does MCP use REST, GraphQL or gRPC?

No. It uses JSON-RPC 2.0 over stdio or Streamable HTTP.

## Sources

- [Fielding dissertation, UC Irvine, 2000](https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm)
- [GraphQL specification repository](https://github.com/graphql/graphql-spec)
- [gRPC repository](https://github.com/grpc/grpc)
- [A2A repository](https://github.com/a2aproject/A2A)
- Related on **lowob**: [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/), [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/), [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/), [What is the Agent2Agent protocol?](https://lowob.com/research/what-is-the-agent2agent-protocol/), [What is function calling?](https://lowob.com/research/what-is-function-calling/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [MCP vs API Integrations: What Changes and What Does Not](https://lowob.com/research/mcp-vs-api-integrations/)
- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [MCP vs A2A: How the Two Agent Protocols Fit Together](https://lowob.com/research/mcp-vs-a2a/)
- [What Is the Agent2Agent (A2A) Protocol?](https://lowob.com/research/what-is-the-agent2agent-protocol/)
- [Function Calling (Tool Calling): OpenAI, Claude, Gemini, MCP](https://lowob.com/research/what-is-function-calling/)
