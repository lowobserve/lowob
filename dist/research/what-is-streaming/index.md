# What Is Streaming (in AI and APIs)?

Source: https://lowob.com/research/what-is-streaming/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: Streaming sends a response in pieces as it is produced. How AI answers stream word by word, what Server-Sent Events are, and how MCP and A2A stream.

**Streaming is sending a response in small pieces as it is produced, instead of waiting until the whole response is ready.** In AI, streaming lets an answer appear word by word while the model is still writing it. On the web it is usually done with Server-Sent Events, a one-way stream from server to browser. MCP's Streamable HTTP transport can reply with a stream, and the A2A protocol offers a streaming message call.

**IN SHORT:** Streaming sends an answer a piece at a time as it is made, so you see it start right away instead of waiting. Here it means response streaming in software, not video or music streaming.

## Key facts

| Field | Value |
| --- | --- |
| Term | Streaming (streaming response) |
| Also called | Token streaming (for AI), server push, SSE (one method) |
| Created by | No creator. Server-Sent Events is specified in the WHATWG HTML Standard, section 9.2, media type text/event-stream ([WHATWG](https://html.spec.whatwg.org/multipage/server-sent-events.html)) |
| First released | No single date. The MCP and A2A milestones are dated below |
| Current version | HTML Living Standard (the page showed Dec 18, 2026 as last updated) ([WHATWG](https://html.spec.whatwg.org/multipage/server-sent-events.html)). MCP: Streamable HTTP since revision 2025-03-26 ([MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Standard body | WHATWG (Server-Sent Events); the MCP project (Streamable HTTP); the A2A project |
| Related terms | Server-Sent Events, WebSocket, chunked transfer, latency, time to first token, Streamable HTTP, polling |
| Checked | December 20, 2026 |

## What is streaming?

The word means three different things, so here's the one this page uses. Media streaming is video and music. Data streaming is event pipelines such as Kafka. Response streaming, this page's subject, is a server sending the reply to a single request in pieces.

A plain example: you ask an AI assistant for a long summary. Instead of a blank screen for fifteen seconds, the first sentence appears after about a second and the rest follows as it's written. The assistant's server sent the answer as a series of small events, and your screen added each one.

## Why do AI apps stream answers?

AI apps stream answers so they don't feel frozen while a model takes many seconds to write a long one. You see the start immediately, you can stop a wrong answer early, and the app can act on the early pieces.

![The app asks for a streamed answer; the model starts writing; the server sends small events; the app displays each piece; a final event ends the stream; the app must also handle a stream that stops early.](https://lowob.com/assets/research/visuals/what-is-streaming-2.svg)

A streamed answer arrives in pieces

Text version of this visual

1. Trigger: App asks for a streamed answer: stream: true or the vendor's flag.
2. Agent: The model starts writing: First words in about a second.
3. Tool call: The server sends events: One small piece at a time.
4. Agent step: The app shows each piece: The text grows on screen.
5. Output: A final event ends the stream: Usage and finish reason.
6. Stop: Cut-offs and errors: Handle a stream that ends early.

Look at the last node. A stream can end early, through a dropped connection or a hit limit, and your code has to cope with that.

## How does streaming work?

There are three common ways to get updates from a server, and they differ in who does the asking.

| Method | Direction | How it works |
| --- | --- | --- |
| Polling | Client asks again and again | Simple, but wasteful and always a little late |
| Server-Sent Events (SSE) | One way, server to client | One open HTTP connection; the server pushes small messages. Media type text/event-stream |
| WebSocket | Two way | One open connection both sides can write to |

Many AI APIs use SSE to stream answers. It sits on plain HTTP, which is why it works through most infrastructure. A webhook is a different thing: a message a service sends to your URL when an event happens. A webhook announces an event, while a stream delivers one long reply. See [what is a webhook?](https://lowob.com/research/what-is-a-webhook/)

## How did streaming come about?

No one invented streaming responses. They come from HTTP and web standards, and the main thing AI changed is that model APIs let a caller ask for a streamed answer. The dated milestones below cover MCP and A2A.

| Date | Milestone | Source |
| --- | --- | --- |
| Nov 25, 2024 | MCP 2024-11-05 defines a remote transport as HTTP with Server-Sent Events | [MCP repository, tag 2024-11-05](https://github.com/modelcontextprotocol/modelcontextprotocol) |
| Mar 26, 2025 | MCP 2025-03-26 replaces HTTP+SSE with Streamable HTTP | [MCP changelog](https://github.com/modelcontextprotocol/modelcontextprotocol) |
| Nov 25, 2025 | MCP 2025-11-25 lets servers disconnect SSE streams at will so clients can poll | [MCP changelog](https://github.com/modelcontextprotocol/modelcontextprotocol) |
| May 28, 2026 | A2A v1.0.1 is tagged; its specification lists a "Send Streaming Message" operation | [A2A repository](https://github.com/a2aproject/A2A) |
| Jul 28, 2026 | MCP 2026-07-28 removes SSE resumability and replaces the HTTP GET stream with subscriptions/listen | [MCP changelog](https://github.com/modelcontextprotocol/modelcontextprotocol) |

Where it stands today: streaming is standard in AI APIs and chat apps. In MCP, the July 2026 revision moved toward plain request and response, with streams only where needed.

## How does MCP stream (Streamable HTTP)?

In Streamable HTTP, every message is an HTTP POST to one endpoint. The server answers with a normal JSON response or with a stream scoped to that request. It's MCP's standard transport for remote servers, and **lowob**'s [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/) page explains where it fits.

The 2026-07-28 revision added subscriptions/listen, a long-lived stream for change notices, and removed SSE resumability. One consequence matters for builders: a broken response stream loses the in-flight request, and the client must re-issue it as a new request. For the protocol as a whole, see [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

MCP's local transport, stdio, also moves text line by line, over standard input and output. It's covered in [what is a CLI?](https://lowob.com/research/what-is-a-cli/)

## How does A2A stream?

The Agent2Agent protocol (A2A), which lets agents message each other, lists "Send Streaming Message" among its operations in version 1.0.1. That lets one agent receive another's partial work as it's produced instead of waiting. **lowob** covers the protocol in [what is the Agent2Agent protocol?](https://lowob.com/research/what-is-the-agent2agent-protocol/)

## What are the trade-offs?

Streaming makes an app feel faster, and it moves work onto you.

- **Early endings.** Networks drop and limits get hit. Handle a stream that stops partway.
- **Structured output.** Partial JSON isn't valid until it ends, so many apps parse at the end. See [what is structured output?](https://lowob.com/research/what-is-structured-output/)
- **Gateways.** Proxies and gateways may buffer a stream and deliver it all at once. Test through them.
- **Cost.** Billing usually follows tokens, not streaming, but check each vendor.

## Copy this

Streaming checklist for builders (copy into your notes):

1. Show the first piece immediately; keep a stop button.
2. Handle a stream that ends early (network drop, limit hit).
3. Parse JSON only after the stream ends, or use a streaming parser.
4. Log the final event, which usually carries usage counts.
5. Remember that proxies and gateways may buffer streams; test through them.

## What lowob would do

Test one of your AI features end to end, through your real gateway or proxy, and watch whether the answer streams or lands all at once. It takes ten minutes. If it all shows up together, something between the model and the screen is buffering, and that's usually down to a setting rather than the model. Then pull the network cable halfway through an answer and see what your app shows.

Stream when a person is reading along, because that's who benefits from seeing the first words early. If software is reading the answer, waiting for the whole thing is usually simpler, since partial JSON isn't valid until it ends. And hold off on streaming anything that has to pass a check first, such as a reply going to a customer, because by the time the check runs, part of the answer has already been seen.

## Common questions

### What are Server-Sent Events?

They let a server push a stream of small messages to a web client over a normal HTTP connection, one way only. They use the media type text/event-stream and are defined in the WHATWG HTML Standard.

### How does MCP stream?

Every message is an HTTP POST to one endpoint, and the server replies with a normal JSON response or a request-scoped SSE stream. Revision 2026-07-28 added subscriptions/listen and removed SSE resumability.

### Why does streaming matter for AI?

A long answer can take many seconds. Streaming shows the first words quickly and lets a person stop a wrong answer early. It also means your code must handle streams that end early.

### Is streaming the same as a webhook?

No. A webhook is a message sent to your URL when an event happens. Streaming is one open connection over which a response arrives in pieces.

### Can I stream structured output?

You can, but partial JSON isn't valid until it ends, so many apps parse at the end.

### Does streaming cost more?

Usually not, since billing follows tokens. Check each vendor.

### Is a stream reliable?

Streams can break. MCP 2026-07-28 says a broken stream loses the in-flight request, which the client must re-issue.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Take the checklist above to whoever runs your AI features and ask which of the five points they've tested. If nobody has cut a stream off partway through, start there.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-streaming) Starts with a free one-hour consultation.

## Sources

- [WHATWG HTML Standard, Server-sent events](https://html.spec.whatwg.org/multipage/server-sent-events.html)
- [Model Context Protocol specification repository, transports (tag 2024-11-05) and changelogs for 2025-03-26, 2025-11-25 and 2026-07-28](https://github.com/modelcontextprotocol/modelcontextprotocol)
- [A2A project repository, specification at tag v1.0.1](https://github.com/a2aproject/A2A)
- Related on **lowob**: [Remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/), [What is a context window?](https://lowob.com/research/what-is-a-context-window/), [What is function calling?](https://lowob.com/research/what-is-function-calling/), [What is an API?](https://lowob.com/research/what-is-an-api/)

Next move: book **lowob** SYNAPSE to connect your tools: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Streaming (in AI and APIs)?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-streaming/](https://lowob.com/research/what-is-streaming/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added when to stream an answer and when to wait for the whole thing.
- December 20, 2026: First published.
