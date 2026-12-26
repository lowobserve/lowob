# REST vs GraphQL vs gRPC: How the Three API Styles Differ

Source: https://lowob.com/research/rest-vs-graphql-vs-grpc/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: REST exposes resources at URLs, GraphQL lets the caller pick fields and gRPC calls typed functions. How they differ, how to choose, and where MCP fits.

**REST, GraphQL and gRPC are three styles for designing an API: REST exposes resources at URLs, GraphQL lets the caller ask for exactly the fields it wants through one endpoint, and gRPC calls named remote functions with compact binary messages.** Each style trades simplicity, flexibility and speed differently. REST is the most widely used for public web APIs. GraphQL suits clients that need different slices of the same data. gRPC suits fast calls between a company's own services. MCP, the standard for AI tool access, uses none of the three; it uses JSON-RPC 2.0.

**IN SHORT:** REST, GraphQL and gRPC are three ways to build an API, where you ask for things by address, ask for exact fields, or call named functions. None is better in general, so pick by who's going to call it and how much their needs vary.

## Key facts

| Field | Value |
| --- | --- |
| Terms | REST; GraphQL; gRPC |
| Also called | REST: "RESTful API" (loose). GraphQL: none. gRPC: the official expansion has changed over time, so use "gRPC" |
| Created by | REST: Roy Fielding ([UC Irvine dissertation, 2000](https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm)). GraphQL: first public specification draft committed by Lee Byron, June 30, 2015 ([GraphQL spec repository](https://github.com/graphql/graphql-spec)). gRPC: repository created Nov 21, 2014 ([gRPC repository](https://github.com/grpc/grpc)); Google created it (grpc.io) |
| First released | REST: 2000 (dissertation). GraphQL: working draft June 30, 2015. gRPC: v1.0.0 on Aug 18, 2016 |
| Current version | REST: none (it's a style). GraphQL: latest edition "September 2026", dated Nov 12, 2026 ([GraphQL specification](https://spec.graphql.org/)). gRPC: v1.x |
| Standard body | REST: none (a dissertation). GraphQL: the GraphQL Foundation (announced November 2018). gRPC: a CNCF project |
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

Early web APIs each made up their own rules, and REST described a uniform style for HTTP. GraphQL came along for apps that had to call many REST endpoints to fill one screen, or got far more data than they needed. gRPC was built for fast, typed calls between internal services.

| Date | Milestone | Source |
| --- | --- | --- |
| 2000 | Fielding's dissertation "Architectural Styles and the Design of Network-based Software Architectures" defines REST (Chapter 5) | [Fielding dissertation](https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm) |
| Nov 21, 2014 | First commit in the gRPC repository | [gRPC repository](https://github.com/grpc/grpc), git log |
| Jun 30, 2015 | GraphQL specification repository begins with "GraphQL Specification, Working Draft" | [GraphQL spec repository](https://github.com/graphql/graphql-spec), git log and tag July2015 |
| Aug 18, 2016 | gRPC v1.0.0 tagged | [gRPC repository](https://github.com/grpc/grpc), tag v1.0.0 |
| Jun 10, 2018 | GraphQL June 2018 specification edition tagged | [GraphQL spec repository](https://github.com/graphql/graphql-spec), tag June2018 |
| Mar 12, 2026 | A2A v1.0.0 tagged; the repository ships a gRPC definition, so gRPC is one of A2A's bindings, alongside JSON-RPC and HTTP+JSON | [A2A repository](https://github.com/a2aproject/A2A), tag v1.0.0 |

Where things stand today, REST-style HTTP and JSON is the default for public APIs and is described with OpenAPI. GraphQL is common for client-driven apps, and gRPC is common between internal services.

## What does a call look like in each?

Here's the same request three ways (illustrative, not tied to a real service):

```
REST     GET  /products/9/reviews?limit=3
GraphQL  POST /graphql   {"query":"{ product(id:9){ name price reviews(first:3){ text } } }"}
gRPC     rpc GetProductPage(ProductRequest) returns (ProductPage)
```

Picture a shop's mobile app that needs a customer's name and their last order. With REST it may call `/customers/123`, then `/customers/123/orders`. With GraphQL it sends one query asking for exactly those fields. With gRPC, two of the shop's own back-end services would call each other with one typed function, `GetCustomerWithLastOrder`, and get a compact binary reply.

![One need, three requests: REST makes two address-based calls, GraphQL makes one query for exact fields, and gRPC makes one named function call.](https://lowob.com/assets/research/visuals/rest-vs-graphql-vs-grpc-2.svg)

The same question, asked three ways

Text version of this visual

1. Trigger: App needs a customer and their last order: The same need in each style.
2. Agent step: REST: two calls: GET /customers/123 then GET /customers/123/orders.
3. Agent step: GraphQL: one query: Ask for name and last order in one request.
4. Agent step: gRPC: one typed call: GetCustomerWithLastOrder, binary reply.
5. Output: App has the data: Same result, different cost in calls and bytes.

Notice that the need is identical in all three, and the cost differs in number of calls and bytes.

## What are the trade-offs?

You're trading off simplicity, flexibility and speed, and they pull in different directions.

|  | REST | GraphQL | gRPC |
| --- | --- | --- | --- |
| Addresses | Many, each a fixed shape | One | Named functions |
| Strength | Simplest to run, cache and debug; widest tool support | Caller picks the fields | Typed, compact, fast between services |
| Cost | May need several calls per screen | More work on the server side | Binary messages are harder to read by eye |
| Described by | OpenAPI | A GraphQL schema | A .proto file |

Is GraphQL better than REST? Neither is better in general. GraphQL helps when different clients need different slices of the same data, and many companies run both. Is gRPC faster than REST? Often, for calls between a company's own services, because it uses compact binary messages and HTTP/2, though speed depends on the workload. For public APIs, REST's wider support usually matters more than raw speed.

The shop app from earlier shows where the line sits. If one screen needs the name and the last order together, you don't need GraphQL for that, because you can add a single REST address that returns both and you're down to one call. The case for GraphQL starts when a second screen or a partner wants a different mix, because then you're either adding an address for each one or sending everybody more than they asked for. So count the different mixes you have today. If there's one, stay with REST, and if there are two or more that are far apart, GraphQL's extra server work starts to make sense.

## Which one should you choose?

Start from who's going to call it. If that's outside developers, choose between REST and GraphQL by how much their needs vary. If it's only your own services, choose between gRPC and REST by whether speed is the priority. If it's an AI tool, the style matters less, because the tool will usually reach your API through an MCP server or a wrapper.

As a checklist, go in this order: who calls it, how much their needs vary, whether speed between your own services is something you've measured, and which file the tools on the other end have to read (an OpenAPI file, a GraphQL schema or a .proto file).

There are three mix-ups worth clearing up. "RESTful" just means "follows the REST style", and many so-called RESTful APIs follow only part of it. GraphQL isn't SQL and doesn't talk to a database by itself. It's a contract between an app and an API server, and the server decides how to fetch the data. And gRPC and JSON-RPC both call named functions, but gRPC uses Protocol Buffers and HTTP/2 while JSON-RPC 2.0 uses plain JSON.

## What do AI tools use?

AI tools mostly use none of the three directly. MCP uses JSON-RPC 2.0 messages over two standard transports: stdio and Streamable HTTP. An MCP server often calls a REST, GraphQL or gRPC API underneath, but the AI app talks to the MCP server, not to that API. A2A offers gRPC as one of its bindings.

Can an AI agent use a GraphQL or gRPC API? Yes, but usually through a wrapper. Function calling and MCP tools take JSON Schema inputs, so a developer or an MCP server turns each GraphQL query or gRPC method into a tool the model can call. For more, see [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) and [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/).

## How does OpenAPI fit in?

OpenAPI is a machine-readable way to describe REST-style HTTP APIs. GraphQL has its own schema and gRPC has .proto files, so OpenAPI mostly matters for the first of the three. **lowob**'s [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) page covers how it relates to MCP.

## What lowob would do

1. Write down who will call your API: outside developers, AI tools, or only your own services.
2. If you're not sure, REST is a good place to start, because it has the widest tool support. Describe it with OpenAPI.
3. Reach for GraphQL only when you can name two callers who need very different slices of the same data.
4. Reach for gRPC only between your own services where speed is measured, not assumed.
5. If an AI tool needs access, don't expose the style to it directly. Put an MCP server in front.

## Common questions

### What is the main difference between REST and GraphQL?

REST has many addresses, each returning a fixed shape. GraphQL has one address, and the caller picks the fields.

### Who created REST?

Roy Fielding, in his 2000 doctoral dissertation at UC Irvine.

### When did GraphQL start?

The public specification repository began on June 30, 2015 with a working draft.

### Is gRPC only for Google?

No. Google created it, but it's open source and now a CNCF project. The repository reached v1.0.0 on August 18, 2016.

### Does MCP use REST, GraphQL or gRPC?

No. It uses JSON-RPC 2.0 over stdio or Streamable HTTP.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Write down everyone who calls your API today and which fields each of them needs back, then bring the list to a call. It's usually enough to tell which style fits.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-rest-vs-graphql-vs-grpc) Starts with a free one-hour consultation.

## Sources

- [Fielding dissertation, UC Irvine, 2000](https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm)
- [GraphQL specification repository](https://github.com/graphql/graphql-spec)
- [gRPC repository](https://github.com/grpc/grpc)
- [A2A repository](https://github.com/a2aproject/A2A)
- Related on **lowob**: [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/), [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/), [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/), [What is the Agent2Agent protocol?](https://lowob.com/research/what-is-the-agent2agent-protocol/), [What is function calling?](https://lowob.com/research/what-is-function-calling/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). REST vs GraphQL vs gRPC: How the Three API Styles Differ. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/rest-vs-graphql-vs-grpc/](https://lowob.com/research/rest-vs-graphql-vs-grpc/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a way to tell when REST is enough and when GraphQL starts to make sense, and separated the advice for AI tools.
- December 20, 2026: First published.
