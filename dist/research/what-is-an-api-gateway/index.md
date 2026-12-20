# What Is an API Gateway?

Source: https://lowob.com/research/what-is-an-api-gateway/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: An API gateway is a single front door for API requests that handles sign-in, limits and routing. Dated history from 2014 to MCP and LLM gateways.

<section id="answer">

**An API gateway is a server that sits in front of one or more APIs as a single entry point, receiving every request and handling sign-in, rate limits, routing and logging before passing it on.** Companies use one to keep those chores out of each service. In AI, the same idea appears as an LLM gateway, which routes model calls and enforces budgets, and as gateways in front of MCP servers. An API gateway is not the API itself and not an iPaaS.

</section>

**IN SHORT:** An API gateway is the front desk for your APIs: every request checks in there before it goes anywhere. It does the repeated chores once, at the door, so each service doesn't have to. An LLM gateway is the same idea tuned for AI model calls.

## Key facts

| Field | Value |
|---|---|
| Term | API gateway |
| Also called | Gateway, edge gateway, reverse proxy (related), API management (broader) |
| Created by | No creator. Kong's open-source repository started November 17, 2014, and Amazon API Gateway launched July 9, 2015 |
| First released | Kong first commit November 17, 2014 ([Kong on GitHub](https://github.com/Kong/kong)); Kong 0.3.0 tagged June 4, 2015; Amazon API Gateway announced July 9, 2015 ([AWS](https://aws.amazon.com/about-aws/whats-new/2015/07/introducing-amazon-api-gateway/)) |
| Current version | Not versioned. MCP 2026-07-28 requires Mcp-Method and Mcp-Name request headers on Streamable HTTP POST requests ([MCP changelog](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Standard body | None |
| Typical jobs | Authentication, rate limiting, routing, logging, caching, request transformation |
| Related terms | Reverse proxy, API management, LLM gateway, service mesh, rate limit, API key, OAuth |
| Checked | December 20, 2026 |

## What is an API gateway?

It's the one door into a group of services. Every request, from a staff tool or an AI agent, goes through it. The gateway decides whether the caller may come in, whether they've asked too often, and which service should get the request.

A plain example: a company runs ten internal services, each with its own API. Instead of building sign-in and limits ten times, it puts a gateway in front. Staff tools and AI agents all call the gateway, which checks their key, caps their calls and logs each one before passing it on.

Visual: Every request checks in at the gateway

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
|---|---|
| Sign-in | Check the caller's key or token before anything else |
| Limits | Cap how many calls each caller can make in a window of time (a [rate limit](https://lowob.com/research/what-is-a-rate-limit/)) |
| Routing | Send each request to the right service |
| Logging | Record who called what, and when |

Gateways also commonly cache answers and reshape requests. The point of all of it is the same: a gateway does these chores once, at the door, and gives you one place to change a rule.

## What's the difference between an API gateway, a reverse proxy and API management?

"API gateway" gets used for a product category (Kong, Amazon API Gateway), for a pattern, and loosely for API management. Keep them apart:

| Term | What it is |
|---|---|
| Reverse proxy | Forwards traffic to servers behind it. Doesn't need to understand APIs. Many gateways are built on one |
| API gateway | A reverse proxy that is API-aware: keys, tokens, per-caller limits, versioning |
| API management | Broader: the gateway plus a developer portal, analytics and billing |
| iPaaS | A different tool. It builds workflows that connect apps, where a gateway guards and routes API requests. See [what is iPaaS?](https://lowob.com/research/what-is-ipaas/) |

## How did it come about?

No single creator, and **lowob** couldn't find where the pattern was first named. The idea of a single front door existed before 2014. What **lowob** can date is the first widely used software and the first managed service.

| Date | Milestone | Source (read December 20, 2026) |
|---|---|---|
| Nov 17, 2014 | First commit in the Kong repository | [Kong git log](https://github.com/Kong/kong) |
| Jun 4, 2015 | Kong 0.3.0 tagged | [Kong tags](https://github.com/Kong/kong) |
| Jul 9, 2015 | Amazon announces Amazon API Gateway | [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2015/07/introducing-amazon-api-gateway/) |
| Jul 28, 2026 | MCP 2026-07-28 requires Mcp-Method and Mcp-Name headers on Streamable HTTP POST requests | [MCP changelog](https://github.com/modelcontextprotocol/modelcontextprotocol) |

The problem it solved: with many services, each one repeating sign-in, limits and logging is slow and inconsistent. In **lowob**'s reading, the MCP headers help intermediaries such as gateways see which call is being made without parsing the request body. That's an inference, not the spec's stated purpose.

Where it stands today: API gateways are standard in company infrastructure. The history here is thin, two repository dates and one product announcement, and **lowob** didn't re-read the Amazon announcement text for this page.

## How is an API gateway different from an LLM gateway?

An LLM gateway is a gateway specialized for AI model calls. It routes between model providers, enforces spend caps and retention rules, and logs prompts. An API gateway is the general pattern for any API. If you're choosing one for model calls, see [what is an LLM gateway?](https://lowob.com/research/what-is-an-llm-gateway/), the [best LLM gateways](https://lowob.com/research/best-llm-gateways/) and [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/).

## Do you need a gateway in front of MCP servers?

Not required. Teams add one to centralize sign-in, limits and logs across many MCP servers. MCP 2026-07-28 requires Mcp-Method and Mcp-Name headers on HTTP POST requests, which intermediaries can read. For the server side, see [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/) and [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/).

## When do you not need one?

A small team with one or two services and a handful of callers usually doesn't. A gateway adds a moving part, and it can become a single point of failure if you don't run it redundantly. Add one when you have several services or callers and you're repeating the same sign-in, limit and logging code in each.

Copy this into your architecture notes:

```text
Gateway checklist
1. List what must happen to every request: sign-in, limit, log, route.
2. Put those in the gateway, not in each service.
3. Give each caller (including each agent) its own key and limit.
4. Log every call with caller, route and result.
5. Keep a way to bypass or disable one route fast.
```

## What we'd do

1. List every service your agents can call.
2. Next to each, write where sign-in and limits are checked today.
3. If the same checks live in several places, that's your case for a gateway.
4. Give each agent its own key and limit, so one runaway agent can't use up everyone's budget.
5. Measure the added delay before you roll it out widely.

To connect your tools with this in place, book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### What does an API gateway do?

It's the single entry point to one or more APIs. It checks who is calling, applies rate limits, routes each request to the right service and logs the call. That keeps those jobs out of every individual service.

### What is the difference between an API gateway and an LLM gateway?

An LLM gateway is a gateway specialized for AI model calls. It routes between providers, enforces spend caps and retention rules, and logs prompts. An API gateway is the general pattern for any API.

### Do I need an API gateway for MCP servers?

Not required. Teams add one to centralize sign-in, limits and logs across many MCP servers. MCP 2026-07-28 requires Mcp-Method and Mcp-Name headers on HTTP POST requests, which intermediaries can read.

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

## Sources

- [Kong repository (git log and tags)](https://github.com/Kong/kong)
- [AWS: Introducing Amazon API Gateway (July 9, 2015)](https://aws.amazon.com/about-aws/whats-new/2015/07/introducing-amazon-api-gateway/)
- [Model Context Protocol, 2026-07-28 changelog](https://github.com/modelcontextprotocol/modelcontextprotocol)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [The Best LLM Gateways and Inference Platforms for 2027](https://lowob.com/synapse/stack/model-gateways-and-inference/)
- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [Remote vs local MCP servers: which to use, with a table](https://lowob.com/research/remote-vs-local-mcp-servers/)
