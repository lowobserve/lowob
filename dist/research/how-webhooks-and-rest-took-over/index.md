# How REST and webhooks became the way apps talk to each other

Source: https://lowob.com/research/how-webhooks-and-rest-took-over/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: REST came from a 2000 dissertation; webhooks from a 2007 blog post. How both became the default way apps talk, with primary sources. Checked Dec 2026.

**REST (representational state transfer) is an architectural style for networked software, defined by Roy Fielding in 2000, in which clients act on resources named by URLs through a small, uniform set of operations. A webhook is an HTTP request that one system sends to a URL you choose when an event happens, so you are told about changes instead of asking for them. Jeff Lindsay named the webhook idea in a May 3, 2007 blog post. With REST you ask an app for news, and with a webhook the app calls you when there is news.**

**IN SHORT:** REST is how apps ask each other for things, and webhooks are how they tell each other something just happened. One came from a 2000 dissertation and the other from a 2007 blog post, and both became defaults because they were simple enough to try in a minute. If your automation checks for news on a timer, a webhook is usually the better tool.

## Key facts

| Fact | REST | Webhook |
| --- | --- | --- |
| Created by | Roy Fielding, 2000 dissertation ([Fielding, chapter 5](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)) | Named by Jeff Lindsay in a May 3, 2007 post ([Lindsay](https://progrium.github.io/blog/2007/05/03/web-hooks-to-revolutionize-the-web)) |
| What it is | An architectural style, not a standard. HTTP and JSON are the standards underneath ([Fielding](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)) | "User defined callbacks made with HTTP POST" ([Lindsay](https://progrium.github.io/blog/2007/05/03/web-hooks-to-revolutionize-the-web)) |
| Current description format or spec | OpenAPI 3.2.1, dated September 10, 2026, describes REST APIs ([OpenAPI](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.1.md)) | Standard Webhooks, Apache 2.0 licensed: the spec text says version 1.0.0, and the latest repository tag is v1.3.0, November 17, 2026 ([Standard Webhooks](https://raw.githubusercontent.com/standard-webhooks/standard-webhooks/main/spec/standard-webhooks.md)); CloudEvents 1.0.2, released February 5, 2022, for event format ([CloudEvents](https://raw.githubusercontent.com/cloudevents/spec/main/cloudevents/RELEASE_NOTES.md)) |
| Standards body | None for REST. IETF owns HTTP, which REST is applied to | No single body. CNCF hosts CloudEvents; W3C published WebSub ([W3C](https://www.w3.org/TR/2018/REC-websub-20180123/)) |

![REST (2000) and webhooks (2007) began as a dissertation and a blog post, and standards for describing and formatting them followed from 2014 on.](https://lowob.com/assets/research/visuals/how-webhooks-and-rest-took-over-1.svg)

REST gave apps a shared way to ask; webhooks gave them a way to tell

Text version of this visual

1. 2000 (origin): Fielding defines REST. Source: dissertation ch. 5.
2. May 3, 2007 (origin): 'Web hooks' named. Source: progrium blog.
3. Sep 8, 2014 (standard): Swagger 2.0. Source: OpenAPI Appendix A.
4. Jul 26, 2017 (standard): OpenAPI 3.0. Source: OpenAPI Appendix A.
5. Jan 23, 2018 (standard): WebSub W3C Recommendation. Source: w3.org.
6. Oct 24, 2019 (standard): CloudEvents 1.0. Source: cloudevents/spec.
7. Feb 15, 2021 (standard): OpenAPI 3.1 adds webhooks. Source: OpenAPI 3.1.0.
8. Jul 28, 2026 (shift): MCP adds subscriptions/listen. Source: MCP changelog.
9. Now, Dec 2026: Where it stands: REST + webhooks default; no single webhook standard

## How it came about

The milestones below run from 2000 to 2026. "Read" means the primary record was read on December 20, 2026. Some older rows have not been checked against the original documents.

| Date | Milestone | Source | Evidence |
| --- | --- | --- | --- |
| 2000 | Fielding's dissertation, chapter 5, defines REST and its constraints: client-server, stateless, cache, uniform interface, layered system, code-on-demand. | [Fielding](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm) | Read |
| July 2006 | JSON is specified in RFC 4627. | RFC 4627 | Read |
| May 3, 2007 | Jeff Lindsay's post "Web hooks to revolutionize the web" describes them as user-defined HTTP POST callbacks. | [Lindsay](https://progrium.github.io/blog/2007/05/03/web-hooks-to-revolutionize-the-web) | Read |
| 2009 | PubSubHubbub, a hub protocol that pushes feed updates to subscribers' callback URLs, is published. It was later standardized as WebSub. | Not read | Not confirmed as of December 20, 2026 |
| September 8, 2014 | Swagger 2.0, the REST API description format, is released. | [OpenAPI 3.2.0, Appendix A](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.0.md) | Read |
| July 26, 2017 | OpenAPI 3.0.0 is released. | [OpenAPI 3.2.0, Appendix A](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.0.md) | Date read. Whether 3.0.0 first added `callbacks` is not confirmed |
| January 23, 2018 | WebSub becomes a W3C Recommendation. | [W3C](https://www.w3.org/TR/2018/REC-websub-20180123/) | Date read from the page URL and title |
| October 24, 2019 | CloudEvents v1.0, a common format for event data, is released as a CNCF project. | [CloudEvents release notes](https://raw.githubusercontent.com/cloudevents/spec/main/cloudevents/RELEASE_NOTES.md) | Read |
| February 15, 2021 | OpenAPI 3.1.0 adds a top-level `webhooks` field for incoming events "initiated other than by an API call". | [OpenAPI 3.1.0](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.1.0.md) | Read |
| June 2022 | HTTP semantics are consolidated in RFC 9110. | RFC 9110 | Read |
| December 10, 2025 | Standard Webhooks v1.0.0, guidelines for signing and sending webhooks, is tagged. The latest tag is v1.3.0, from November 17, 2026. | [Standard Webhooks repository](https://github.com/standard-webhooks/standard-webhooks), [specification](https://raw.githubusercontent.com/standard-webhooks/standard-webhooks/main/spec/standard-webhooks.md) | Tags read |
| July 28, 2026 | MCP revision 2026-07-28 adds a `subscriptions/listen` stream, a push inside MCP over a stream the client holds open. | [MCP changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/changelog.mdx) | Read |

![How webhook connects to the terms around it. The term webhook sits in the middle, linked to REST API, event, endpoint, signature, polling, WebSocket, CloudEvents, OpenAPI.](https://lowob.com/assets/research/visuals/how-webhooks-and-rest-took-over-2.svg)

How webhook connects to the terms around it

Text version of this visual

- The term: webhook
- Related: REST API
- Related: event
- Related: endpoint
- Related: signature
- Related: polling
- Related: WebSocket
- Related: CloudEvents
- Related: OpenAPI

## Why did REST and webhooks win?

Both won because they were easy to try and cheap to run. Five things pushed them along.

1. **The web's own rules scaled.** Fielding described why the web worked, with stateless requests, caching and uniform verbs, and APIs that followed those rules inherited the web's reach, proxies and tooling.
2. **Polling is wasteful.** Asking "anything new?" every minute costs both sides, and Lindsay's point in 2007 was that if you register a URL, the other side can tell you, once, when something changes.
3. **Simple beat complete.** SOAP had formal contracts but heavy XML, while REST with JSON needed only a browser or `curl` to try. Developers chose what they could test in a minute.
4. **SaaS needed events.** Payments, commerce and code hosting all have to tell customers "this just happened". Webhooks were the cheapest way to do it on top of the REST APIs they already had.
5. **Standards caught up late.** Description (OpenAPI `webhooks`, 2021), event envelopes (CloudEvents, 2019) and signing (Standard Webhooks) wrote down practice that was already common.

## Where does it stand in December 2026?

REST plus JSON is still the default for public APIs, and OpenAPI 3.2 (latest release 3.2.1) is the current description format. Webhooks have no single IETF standard. In practice, each provider's docs set the rules, with Standard Webhooks 1.0.0 (signing with an HMAC, a timestamp and an ID header) and CloudEvents 1.0.2 filling in the common parts.

AI agents add a twist, since they usually call REST APIs, often through MCP servers, and are usually started by webhooks. MCP's July 2026 revision gave the protocol its own push channel, `subscriptions/listen`. It delivers news the way a webhook does, but over a stream the client holds open, so nothing gets sent to a public URL. For the longer MCP story, see [how MCP came about](https://lowob.com/research/how-mcp-came-about/).

## What does it look like in practice?

When Shopify tells your email tool that someone just bought something, that's a webhook, which is the store calling you. When your email tool then asks Shopify for that customer's past orders, that's a REST API call, and now you're calling the store.

## What gets mixed up?

- **Webhook vs API.** An API waits for your request, while a webhook is a request the provider sends you. Webhooks are usually listed as part of a provider's API.
- **Webhook vs WebSocket.** A WebSocket is a long-lived two-way connection, but a webhook is one HTTP request per event.
- **REST vs HTTP.** HTTP is the protocol and REST is a style of using it. Many "REST APIs" break REST's own rules, hypermedia for example.

For plain definitions, see [what is a webhook](https://lowob.com/research/what-is-a-webhook/). For the history that comes before this one, see [the history of APIs](https://lowob.com/research/history-of-apis/).

## What lowob would do

Start with what you already run.

1. **Find your timers.** List every automation that runs on a schedule to "check for new orders" or "look for new leads". For each one, ask whether the tool offers a webhook, which is faster and cheaper than polling.
2. **Treat every webhook endpoint as a public door.** An unsigned endpoint accepts anything, so use this receiver checklist:
3. Use HTTPS only.
4. Verify the signature header against your shared secret.
5. Reject events with a timestamp older than five minutes, which stops replays.
6. Store the event ID and ignore duplicates, because providers retry.
7. Reply 2xx fast and do the slow work in a queue.
8. **Document both halves for agents.** If an AI agent works in your stack, the webhook is usually its trigger and the REST API is usually its toolbox, so write down which is which. For the tool side, see [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) and [what an agent loop is](https://lowob.com/research/what-is-an-agent-loop/).

## Common questions

### Who invented webhooks?

The pattern existed earlier, but Jeff Lindsay named and promoted "web hooks" in a May 3, 2007 post, which called them user-defined callbacks made with HTTP POST.

### Is REST dead?

No. GraphQL and gRPC are popular for some uses, but REST over HTTP with JSON is still the default for public APIs in 2026.

### Is REST a protocol?

No. REST is an architectural style Fielding described in 2000. HTTP is the protocol it is usually applied to.

### Is there a webhook standard?

No single one. Standard Webhooks 1.0.0 covers signing and delivery, CloudEvents covers the event format, and WebSub (W3C, 2018) covers feed-style subscriptions.

### How do I secure a webhook?

Verify a signature on every request, check its timestamp, reject duplicates by event ID and accept HTTPS only. Standard Webhooks 1.0.0 describes one common scheme.

### Do AI agents use webhooks?

Yes, usually as triggers. An event arrives, the agent runs, and it calls APIs or MCP tools to act. See [what an AI agent is](https://lowob.com/research/what-is-an-ai-agent/).

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Go through your automations for any that check for something on a timer, and look up whether the tool behind each one offers a webhook. If one does and you're not sure how to receive it safely, bring that one to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-webhooks-and-rest-took-over) Starts with a free one-hour consultation.

## Sources

- [Fielding, dissertation chapter 5](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)
- [Lindsay, "Web hooks to revolutionize the web"](https://progrium.github.io/blog/2007/05/03/web-hooks-to-revolutionize-the-web)
- [OpenAPI 3.2.1](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.1.md), [OpenAPI 3.2.0](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.2.0.md) and [OpenAPI 3.1.0](https://raw.githubusercontent.com/OAI/OpenAPI-Specification/main/versions/3.1.0.md)
- [W3C WebSub Recommendation](https://www.w3.org/TR/2018/REC-websub-20180123/)
- [CloudEvents release notes](https://raw.githubusercontent.com/cloudevents/spec/main/cloudevents/RELEASE_NOTES.md)
- [Standard Webhooks 1.0.0](https://raw.githubusercontent.com/standard-webhooks/standard-webhooks/main/spec/standard-webhooks.md)
- [MCP 2026-07-28 changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/changelog.mdx)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How REST and webhooks became the way apps talk to each other. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/how-webhooks-and-rest-took-over/](https://lowob.com/research/how-webhooks-and-rest-took-over/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the release dates for Standard Webhooks and corrected how the MCP push stream differs from a webhook.
- December 23, 2026: Linked the current OpenAPI 3.2.1 specification.
- December 20, 2026: First published.
