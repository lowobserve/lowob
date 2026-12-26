# What Is an API Gateway?

Source: https://lowob.com/research/what-is-an-api-gateway/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: An API gateway is a single front door for API requests that handles sign-in, limits and routing. Dated history from 2014 to MCP and LLM gateways.

**An API gateway is a server that sits in front of one or more APIs as a single entry point, receiving every request and handling sign-in, rate limits, routing and logging before passing it on.** Companies use one to keep those chores out of each service. In AI, the same idea appears as an LLM gateway, which routes model calls and enforces budgets, and as gateways in front of MCP servers. An API gateway is not the API itself and not an iPaaS.

**IN SHORT:** An API gateway is the front desk for your APIs, where every request checks in before it goes anywhere. It does the repeated chores once, at the door, so each service doesn't have to. An LLM gateway is the same idea tuned for AI model calls.

## Key facts

| Field | Value |
| --- | --- |
| Term | API gateway |
| Also called | Gateway, edge gateway, reverse proxy (related), API management (broader) |
| Created by | No creator. Kong's open-source repository started November 17, 2014, and Amazon API Gateway launched July 9, 2015 |
| First released | Kong first commit November 17, 2014 ([Kong on GitHub](https://github.com/Kong/kong)); Kong 0.3.0 tagged June 4, 2015; Amazon API Gateway announced July 9, 2015 ([AWS](https://aws.amazon.com/about-aws/whats-new/2015/07/introducing-amazon-api-gateway/)) |
| Current version | Not versioned. MCP 2026-07-28 requires an Mcp-Method header on every Streamable HTTP POST request, and an Mcp-Name header on calls that use a tool, resource or prompt ([MCP specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http)) |
| Standard body | None |
| Typical jobs | Authentication, rate limiting, routing, logging, caching, request transformation |
| Related terms | Reverse proxy, API management, LLM gateway, service mesh, rate limit, API key, OAuth |
| Checked | December 20, 2026, with the MCP rows checked December 23, 2026 |

## What is an API gateway?

It's the one door into a group of services, and every request, whether it comes from a staff tool or an AI agent, goes through it. The gateway decides whether the caller may come in, whether they've asked too often, and which service should get the request.

Say a company runs ten internal services, each with its own API. Instead of building sign-in and limits ten times, it puts a gateway in front. Staff tools and AI agents all call the gateway, which checks their key, caps their calls and logs each one before passing it on.

![A request arrives; the gateway checks sign-in, applies limits, routes the request to the right service, logs the call, and returns the reply through the same door.](https://lowob.com/assets/research/visuals/what-is-an-api-gateway-2.svg)

Every request checks in at the gateway

Text version of this visual

1. Input: A request arrives: From an app or an agent.
2. Tool call: The gateway checks sign-in: Key or token.
3. Tool call: It applies limits: Per caller, per window.
4. Agent step: It routes the request: To the right service.
5. Data: It logs the call: Who, what, when.
6. Output: The reply goes back: Through the same door.

The picture to notice: the reply goes back through the same door, so the gateway sees both directions.

## What does it do?

Four jobs cover most of it:

| Job | What it means in plain words |
| --- | --- |
| Sign-in | Check the caller's key or token before anything else |
| Limits | Cap how many calls each caller can make in a window of time (a [rate limit](https://lowob.com/research/what-is-a-rate-limit/)) |
| Routing | Send each request to the right service |
| Logging | Record who called what, and when |

Gateways also commonly cache answers and reshape requests. With all of it in one place, you can change a rule once instead of in every service.

## What's the difference between an API gateway, a reverse proxy and API management?

People say "API gateway" to mean a product category (Kong, Amazon API Gateway), a pattern, and loosely API management. It helps to keep these terms apart:

| Term | What it is |
| --- | --- |
| Reverse proxy | Forwards traffic to servers behind it. Doesn't need to understand APIs. Many gateways are built on one |
| API gateway | A reverse proxy that is API-aware: keys, tokens, per-caller limits, versioning |
| API management | Broader: the gateway plus a developer portal, analytics and billing |
| iPaaS | A different tool. It builds workflows that connect apps, where a gateway guards and routes API requests. See [what is iPaaS?](https://lowob.com/research/what-is-ipaas/) |

## How did it come about?

No single person created it, and the idea of a single front door was around before 2014. What **lowob** can date from primary sources is Kong's open-source software and Amazon's managed service, and other products may be older.

| Date | Milestone | Source (read December 20, 2026) |
| --- | --- | --- |
| Nov 17, 2014 | First commit in the Kong repository | [Kong git log](https://github.com/Kong/kong) |
| Jun 4, 2015 | Kong 0.3.0 tagged | [Kong tags](https://github.com/Kong/kong) |
| Jul 9, 2015 | Amazon announces Amazon API Gateway | [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2015/07/introducing-amazon-api-gateway/) |
| Jul 28, 2026 | MCP 2026-07-28 requires an Mcp-Method header on every Streamable HTTP POST request, and an Mcp-Name header on calls that use a tool, resource or prompt | [MCP changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) |

The problem it solved is that when you have many services, having each one repeat sign-in, limits and logging is slow and inconsistent. The [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) says its headers are there so that load balancers, gateways and monitoring tools can route and inspect requests without parsing the body.

## How is an API gateway different from an LLM gateway?

An LLM gateway is a gateway specialized for AI model calls, so it routes between model providers, enforces spend caps and retention rules, and logs prompts. An API gateway is the general pattern for any API. If you're choosing one for model calls, see [what is an LLM gateway?](https://lowob.com/research/what-is-an-llm-gateway/), the [best LLM gateways](https://lowob.com/research/best-llm-gateways/) and [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/).

## Do you need a gateway in front of MCP servers?

It isn't required. Teams add one so that sign-in, limits and logs for many MCP servers sit in one place. MCP 2026-07-28 requires an Mcp-Method header on every Streamable HTTP POST request, and an Mcp-Name header on calls that use a tool, resource or prompt, so a gateway can see which tool is being called without opening the request. If your gateway makes decisions on those headers, the spec says it should turn away requests from older MCP versions, where nothing checks that the header matches the body. For the server side, see [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/) and [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/).

## When do you not need one?

If you're a small team with one or two services and a handful of callers, you usually don't. A gateway adds a moving part, and it can become a single point of failure if you don't run it redundantly. Add one when you have several services or callers and you're repeating the same sign-in, limit and logging code in each.

Copy this into your architecture notes:

```
Gateway checklist
1. List what must happen to every request: sign-in, limit, log, route.
2. Put those in the gateway, not in each service.
3. Give each caller (including each agent) its own key and limit.
4. Log every call with caller, route and result.
5. Keep a way to bypass or disable one route fast.
```

## What lowob would do

1. List every service your agents can call.
2. Next to each, write where sign-in and limits are checked today.
3. If the same checks live in several places, that's a pretty good sign you need a gateway.
4. Give each agent its own key and limit, so one runaway agent can't use up everyone's budget.
5. Measure the added delay before you roll it out widely.

If you want help setting this up while you connect your tools, [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) does that.

## Common questions

### What does an API gateway do?

It's the single entry point to one or more APIs. It checks who is calling, applies rate limits, routes each request to the right service and logs the call, which keeps those jobs out of every individual service.

### What is the difference between an API gateway and an LLM gateway?

An LLM gateway is a gateway specialized for AI model calls. It routes between providers, enforces spend caps and retention rules, and logs prompts. An API gateway is the general pattern for any API.

### Do I need an API gateway for MCP servers?

No, it isn't required. Teams add one to centralize sign-in, limits and logs across many MCP servers. MCP 2026-07-28 requires an Mcp-Method header on every Streamable HTTP POST request, and an Mcp-Name header on calls that use a tool, resource or prompt, and gateways can read both without opening the request.

### What is the difference between an API gateway and a reverse proxy?

A reverse proxy forwards traffic to servers behind it. A gateway adds API-aware features: keys, tokens, per-caller limits and versioning. Many gateways are built on reverse proxies.

### Does a small team need a gateway?

Usually not until there are several services or callers.

### Is it a single point of failure?

It can be. Run it redundantly.

### Can it slow requests?

A little. Measure it.

### Is API gateway the same as API management?

No. Management is broader: gateway plus portal, analytics and billing.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

List the services your agents call and where sign-in is checked for each one, and bring that list to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-an-api-gateway) Starts with a free one-hour consultation.

## Sources

- [Kong repository (git log and tags)](https://github.com/Kong/kong)
- [AWS: Introducing Amazon API Gateway (July 9, 2015)](https://aws.amazon.com/about-aws/whats-new/2015/07/introducing-amazon-api-gateway/)
- [Model Context Protocol, 2026-07-28 changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) and [Streamable HTTP transport](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http)

Checked December 20, 2026, with the MCP rows checked December 23, 2026. By **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an API Gateway?. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-an-api-gateway/](https://lowob.com/research/what-is-an-api-gateway/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected which MCP requests need which headers, and cited the specification for why they exist.
- December 20, 2026: First published.
