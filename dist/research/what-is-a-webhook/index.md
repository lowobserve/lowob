# What Is a Webhook?

Source: https://lowob.com/research/what-is-a-webhook/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A webhook is a message a service sends to your URL when something happens. Dated history from 2007, a plain example and how AI agents use them.

<section id="answer">

**A webhook is an HTTP request that one system sends automatically to a URL you provide when a specific event happens, so you learn about the event without asking.** The sender is the provider and your URL is the receiver. A webhook is push, where an API call is pull: instead of checking every few minutes whether something changed, you are told. Providers usually sign each request so the receiver can check it came from them.

</section>

**IN SHORT:** A webhook is a message a service sends to your web address the moment something happens, so you don't have to keep checking. It's the reverse of an API call. AI agents are often started by one.

## Key facts

| Field | Value |
|---|---|
| Term | Webhook |
| Also called | Web callback, HTTP callback, push notification between servers; sometimes "reverse API" |
| Created by | The idea is documented in a May 3, 2007 post titled "Web hooks to revolutionize the web" ([progrium blog](https://progrium.github.io/blog/2007/05/03/web-hooks-to-revolutionize-the-web)). The page **lowob** read shows no author, so **lowob** doesn't name one |
| First released | May 3, 2007 (that post). Not a product |
| Current version | No single standard. Community spec: Standard Webhooks, tag v1.3.0, Nov 17, 2026 ([Standard Webhooks repository](https://github.com/standard-webhooks/standard-webhooks)) |
| Standard body | None (no IETF or W3C standard). CloudEvents, a CNCF project, defines an event envelope some webhooks use ([CloudEvents repository](https://github.com/cloudevents/spec)) |
| Related terms | API, endpoint, event, polling, signature, retry, MCP, trigger |
| Checked | December 20, 2026 |

## What is a webhook?

Think of it as a callback made over the web. You give a service a URL once. From then on, whenever the event you picked happens, the service sends one message to that URL.

When Shopify tells your email tool that someone just bought something, that is a webhook. You gave Shopify a URL once. Every new order makes Shopify send one message to that URL, and your email tool sends the thank-you note without anyone checking the shop.

A caution on the word. In some chat tools, an "incoming webhook" is a URL you post to in order to send a message in, which is the opposite direction (check each vendor's docs). Automation tools such as Zapier and n8n expose a URL they call a webhook so other systems can start a workflow. This page means the first sense: a push from a service to your URL, not any event notification, such as push over WebSockets.

## How does a webhook work, step by step?

An event becomes a signed message to your URL, you verify it, and then you act on it.

Visual: A webhook turns an event into a message to your URL

1. Trigger: Something happens: An order is placed.
2. Agent step: Provider builds the message: Event type, data, signature.
3. Tool call: Provider POSTs to your URL: One HTTP request.
4. Agent step: You check the signature: Reject anything unsigned or old.
5. Data: You reply 200 fast, then do the work: Queue the job; do not keep the sender waiting.
6. Output: Your system acts: Update a record or start an agent.
Notice step five. You reply "200" (the code for "got it") fast, and do the slow work afterward in a queue. Keeping the sender waiting is how messages get retried and duplicated.

## What is the difference between a webhook, an API call and polling?

An API call is you asking, a webhook is the service telling you, and polling is asking on a timer.

- **Webhook vs API.** With an API call, your software asks a service for data. With a webhook, the service sends your software a message when an event happens. Webhooks are push; API calls are pull. Most systems use both: the webhook says an order changed, and an API call fetches the order.
- **Webhook vs polling.** Polling is asking again and again. It's simple, but always a little late, and it wastes calls. A webhook is sent when the event happens.
- **Webhook vs MCP notification.** MCP servers can tell a client that a tool list changed, over an open stream. That's not a webhook, because nothing is sent to a public URL.

## How it came about

The term and idea trace to a May 3, 2007 post, "Web hooks to revolutionize the web", on the progrium blog. Its summary line says web hooks are user-defined callbacks made with HTTP POST. A program that wants to know about a change otherwise has to poll. A webhook flips that: the source makes one HTTP POST to your URL when the event happens.

Some people credit a specific person for that 2007 post. The page **lowob** read doesn't show an author, so **lowob** doesn't name one.

| Date | Milestone | Source |
|---|---|---|
| May 3, 2007 | Post "Web hooks to revolutionize the web" describes web hooks | [progrium blog](https://progrium.github.io/blog/2007/05/03/web-hooks-to-revolutionize-the-web) |
| Dec 9, 2017 | First commit in the CloudEvents specification repository, a common format for describing events | [CloudEvents repository](https://github.com/cloudevents/spec), git log |
| Aug 27, 2023 | First commit in the Standard Webhooks repository | [Standard Webhooks repository](https://github.com/standard-webhooks/standard-webhooks), git log |
| Dec 10, 2025 | Standard Webhooks v1.0.0 tagged | same repository, tag v1.0.0 |
| Jul 28, 2026 | MCP revision 2026-07-28 replaces its HTTP GET stream with a long-lived POST-response stream for server-to-client notices. MCP uses a held-open stream, not webhooks | MCP specification repository, 2026-07-28 changelog |
| Nov 17, 2026 | Standard Webhooks v1.3.0 tagged | [Standard Webhooks repository](https://github.com/standard-webhooks/standard-webhooks), tag v1.3.0 |

Where it stands today: webhooks are the standard way services announce events to other software, but each provider picks its own headers and signing scheme. Standard Webhooks is a community attempt to unify them.

## How do you receive a webhook safely?

Check the signature, reject old messages, answer fast and ignore repeats. Most providers sign each request with a shared secret. The receiver recomputes the signature and compares. Here's a checklist to put in your build ticket:

1. Accept POST only, over HTTPS.
2. Check the signature header before reading the body.
3. Reject messages older than a few minutes (replay protection).
4. Reply 200 within seconds; do the slow work in a queue.
5. Store each event ID and ignore repeats, because senders retry.
6. Log every message you receive, and every one you reject.

What if your server is down when a webhook is sent? Most providers retry for a while, then give up. Design the receiver to accept repeats safely. For wider security advice on AI tools, see **lowob**'s [MCP security checklist](https://lowob.com/research/mcp-security-checklist/).

## How do AI agents use webhooks?

One can be the trigger that starts an agent. An event arrives at your URL, and your system starts an agent run with the event as input. A new support ticket or a new signup are typical events.

Keep a person in the loop for anything that sends messages or changes records. For tool-level detail on automation platforms, see [n8n vs Zapier vs Make](https://lowob.com/synapse/compare/n8n-vs-zapier-vs-make/), and for what an agent is, [what is an AI agent?](https://lowob.com/research/what-is-an-ai-agent/)

## What is Standard Webhooks, and is there a standard?

There's no official standard. No IETF or W3C standard exists. Standard Webhooks, a community specification, reached v1.0.0 on December 10, 2025 and v1.3.0 on November 17, 2026. CloudEvents standardizes the event format. Providers still choose their own headers and signing, so read each one's documentation.

## What we'd do

Pick one process your team checks by hand, such as new orders or new signups. See whether the source system can send a webhook instead. If it can, point it at a test URL first, log what arrives for a week, and only then connect it to anything that acts.

## Common questions

### Who invented webhooks?

The idea is described in a May 3, 2007 post titled "Web hooks to revolutionize the web". The author isn't shown on the page **lowob** read, so **lowob** doesn't name one.

### Do webhooks cost money?

Receiving them usually costs only your own hosting. Some providers limit or charge for volume, so check each plan.

### What happens if my server is down when a webhook is sent?

Most providers retry for a while, then give up. Build your receiver to handle repeats.

### Does MCP use webhooks?

No. MCP uses a held-open stream for server-to-client notices in the 2026-07-28 revision.

### How do I know a webhook is real?

Check the signature, reject old messages and ignore repeated event IDs.

### Can a webhook start an AI agent?

Yes. Keep a person in the loop for anything that sends messages or changes records.

## Sources

- [Web hooks to revolutionize the web, progrium blog, May 3, 2007](https://progrium.github.io/blog/2007/05/03/web-hooks-to-revolutionize-the-web)
- [Standard Webhooks repository](https://github.com/standard-webhooks/standard-webhooks)
- [CloudEvents specification repository](https://github.com/cloudevents/spec)
- Model Context Protocol specification repository, 2026-07-28 changelog, read Dec 20, 2026
- Related on **lowob**: [What is an AI agent?](https://lowob.com/research/what-is-an-ai-agent/), [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/), [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is an AI Agent, and Where Does It Fit in the Brain?](https://lowob.com/research/what-is-an-ai-agent/)
- [n8n vs Zapier vs Make for teams: which should you use in 2027?](https://lowob.com/synapse/compare/n8n-vs-zapier-vs-make/)
- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
- [What Is an AI Connector?](https://lowob.com/research/what-is-an-ai-connector/)
