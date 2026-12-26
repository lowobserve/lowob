# What Is a Webhook?

Source: https://lowob.com/research/what-is-a-webhook/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: A webhook is a message a service sends to your URL when something happens. Dated history from 2007, a plain example and how AI agents use them.

**A webhook is an HTTP request that one system sends automatically to a URL you provide when a specific event happens, so you learn about the event without asking.** The sender is the provider and your URL is the receiver. A webhook is push, where an API call is pull, so you get told when something changes and don't have to check every few minutes. Providers usually sign each request so the receiver can check it came from them.

**IN SHORT:** A webhook is a message a service sends to your web address the moment something happens, so you don't have to keep checking. It works the reverse way round from an API call, and it's often what starts an AI agent.

## Key facts

| Field | Value |
| --- | --- |
| Term | Webhook |
| Also called | Web callback, HTTP callback, push notification between servers; sometimes "reverse API" |
| Created by | The idea is documented in a May 3, 2007 post titled "Web hooks to revolutionize the web" ([progrium blog](https://progrium.github.io/blog/2007/05/03/web-hooks-to-revolutionize-the-web)). Jeff Lindsay wrote the post |
| First released | May 3, 2007 (that post). Not a product |
| Current version | No single standard. Community spec: Standard Webhooks, tag v1.3.0, Nov 17, 2026 ([Standard Webhooks repository](https://github.com/standard-webhooks/standard-webhooks)) |
| Standard body | None (no IETF or W3C standard). CloudEvents, a CNCF project, defines an event envelope some webhooks use ([CloudEvents repository](https://github.com/cloudevents/spec)) |
| Related terms | API, endpoint, event, polling, signature, retry, MCP, trigger |
| Checked | December 20, 2026 |

## What is a webhook?

Think of it as a callback made over the web. You give a service a URL once. From then on, whenever the event you picked happens, the service sends one message to that URL.

When Shopify tells your email tool that someone just bought something, that's a webhook. You gave Shopify a URL once, and every new order makes it send one message there. Your email tool then sends the thank-you note without anyone checking the shop.

Be careful with the word, though. In some chat tools, an "incoming webhook" is a URL you post to in order to send a message in, which is the opposite direction (check each vendor's docs). Automation tools such as Zapier and n8n also give you a URL they call a webhook so other systems can start a workflow. This page means the first sense, a push from a service to your URL, and not any event notification, such as push over WebSockets.

## How does a webhook work, step by step?

Something happens, the service sends a signed message to your URL, and you verify it before you act on it.

![An event in the provider's system becomes a signed HTTP POST to your URL. You verify it, reply quickly, and then process it, for example by starting an agent.](https://lowob.com/assets/research/visuals/what-is-a-webhook-2.svg)

A webhook turns an event into a message to your URL

Text version of this visual

1. Trigger: Something happens: An order is placed.
2. Agent step: Provider builds the message: Event type, data, signature.
3. Tool call: Provider POSTs to your URL: One HTTP request.
4. Agent step: You check the signature: Reject anything unsigned or old.
5. Data: You reply 200 fast, then do the work: Queue the job; do not keep the sender waiting.
6. Output: Your system acts: Update a record or start an agent.

Notice step five. You reply "200" (the code for "got it") fast, and do the slow work afterward in a queue. Keeping the sender waiting is how messages get retried and duplicated.

## What is the difference between a webhook, an API call and polling?

An API call is you asking, a webhook is the service telling you, and polling is asking on a timer.

- **Webhook vs API.** With an API call, your software asks a service for data, and with a webhook, the service sends your software a message when an event happens. Webhooks are push and API calls are pull. Most systems use both, where the webhook says an order changed and an API call goes and fetches the order.
- **Webhook vs polling.** Polling is asking again and again. It's simple, but it's always a little late and it wastes calls, whereas a webhook is sent when the event happens.
- **Webhook vs MCP notification.** MCP servers can tell a client that a tool list changed, over an open stream. That's not a webhook, because nothing is sent to a public URL.

A quick sum shows the difference. If you check a shop for new orders every five minutes, that's 288 calls a day, and you hear about each order about two and a half minutes late on average. If the shop takes 40 orders that day, at least 248 of those calls come back with nothing new. A webhook would send 40 messages, one per order, close to the moment each one happens. Polling can still make sense when the service has no webhook, when a delay doesn't matter or when you can't host a public URL. It's also a good backup, because senders stop retrying after a while. One check a day against the source system will show you any orders the webhook missed. The numbers here are an illustration.

## How it came about

The term and idea trace to a May 3, 2007 post by Jeff Lindsay, "Web hooks to revolutionize the web", on the progrium blog. Its summary line says web hooks are user-defined callbacks made with HTTP POST. Without one, a program that wants to know about a change has to poll. A webhook flips that around, so the source makes one HTTP POST to your URL when the event happens.

| Date | Milestone | Source |
| --- | --- | --- |
| May 3, 2007 | Post "Web hooks to revolutionize the web" describes web hooks | [progrium blog](https://progrium.github.io/blog/2007/05/03/web-hooks-to-revolutionize-the-web) |
| Dec 9, 2017 | First commit in the CloudEvents specification repository, a common format for describing events | [CloudEvents repository](https://github.com/cloudevents/spec), git log |
| Aug 27, 2023 | First commit in the Standard Webhooks repository | [Standard Webhooks repository](https://github.com/standard-webhooks/standard-webhooks), git log |
| Dec 10, 2025 | Standard Webhooks v1.0.0 tagged | same repository, tag v1.0.0 |
| Jul 28, 2026 | MCP revision 2026-07-28 replaces its HTTP GET stream with a long-lived POST-response stream for server-to-client notices. MCP uses a held-open stream, not webhooks | MCP specification repository, 2026-07-28 changelog |
| Nov 17, 2026 | Standard Webhooks v1.3.0 tagged | [Standard Webhooks repository](https://github.com/standard-webhooks/standard-webhooks), tag v1.3.0 |

Where it stands today, webhooks are the standard way services announce events to other software, but each provider picks its own headers and signing scheme. Standard Webhooks is a community attempt to unify them.

## How do you receive a webhook safely?

Check the signature, reject old messages, answer fast and ignore repeats. Most providers sign each request with a shared secret, and the receiver recomputes the signature and compares the two. Here's a checklist you can put in your build ticket:

1. Accept POST only, over HTTPS.
2. Check the signature against the raw request body before you parse it or act on it.
3. Reject messages older than a few minutes (replay protection).
4. Reply 200 within seconds; do the slow work in a queue.
5. Store each event ID and ignore repeats, because senders retry.
6. Log every message you receive, and every one you reject.

What if your server is down when a webhook is sent? Most providers retry for a while and then give up, so design your receiver to accept repeats safely. For wider security advice on AI tools, see **lowob**'s [MCP security checklist](https://lowob.com/research/mcp-security-checklist/).

## How do AI agents use webhooks?

A webhook can be the trigger that starts an agent. An event, typically something like a new support ticket or a new signup, arrives at your URL, and your system starts an agent run with that event as input.

Keep a person in the loop for anything that sends messages or changes records. For tool-level detail on automation platforms, see [n8n vs Zapier vs Make](https://lowob.com/synapse/compare/n8n-vs-zapier-vs-make/), and for what an agent is, [what is an AI agent?](https://lowob.com/research/what-is-an-ai-agent/)

## What is Standard Webhooks, and is there a standard?

There's no official standard, either from the IETF or the W3C. Standard Webhooks is a community specification with tagged releases on GitHub, starting with v1.0.0, and CloudEvents standardizes the event format. Providers still choose their own headers and signing, so read each one's documentation.

## What lowob would do

Pick one process your team checks by hand, such as new orders or new signups, and see whether the source system can send a webhook instead. If it can, point it at a test URL first, log what arrives for a week, and only then connect it to anything that acts.

## Common questions

### Who invented webhooks?

The idea is described in a May 3, 2007 post titled "Web hooks to revolutionize the web", which Jeff Lindsay wrote.

### Do webhooks cost money?

Receiving them usually costs you only your own hosting. Some providers limit or charge for volume, so check each plan.

### What happens if my server is down when a webhook is sent?

Most providers retry for a while and then give up. Build your receiver to handle repeats.

### Does MCP use webhooks?

No. MCP uses a held-open stream for server-to-client notices in the 2026-07-28 revision.

### How do I know a webhook is real?

Check the signature, reject old messages and ignore repeated event IDs.

### Can a webhook start an AI agent?

Yes. Keep a person in the loop for anything that sends messages or changes records.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Open the settings of the tool you check by hand most often and look for its webhooks page. Write down which events it can send and whether it signs them, because those two answers tell you if the week-long test above is worth setting up.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-a-webhook) Starts with a free one-hour consultation.

## Sources

- [Web hooks to revolutionize the web, progrium blog, May 3, 2007](https://progrium.github.io/blog/2007/05/03/web-hooks-to-revolutionize-the-web)
- [Standard Webhooks repository](https://github.com/standard-webhooks/standard-webhooks)
- [CloudEvents specification repository](https://github.com/cloudevents/spec)
- Model Context Protocol specification repository, 2026-07-28 changelog, read Dec 20, 2026
- Related on **lowob**: [What is an AI agent?](https://lowob.com/research/what-is-an-ai-agent/), [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/), [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Webhook?. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-a-webhook/](https://lowob.com/research/what-is-a-webhook/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the signature step: check it against the raw request body before parsing.
- December 20, 2026: First published.
