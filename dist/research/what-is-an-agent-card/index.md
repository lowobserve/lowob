# What Is an Agent Card?

Source: https://lowob.com/research/what-is-an-agent-card/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: An Agent Card is a JSON file in which an A2A agent describes itself: identity, endpoint, skills and sign-in. Definition, dated history and where it lives.

<section id="answer">

**An Agent Card is a JSON document, defined by the Agent2Agent (A2A) protocol, in which an AI agent describes itself: its identity, the URL of its endpoint, what it can do, and how to authenticate to it.** Other agents read the card to decide whether and how to call it. A2A suggests publishing it at /.well-known/agent-card.json on the agent's domain. An Agent Card is not an MCP server manifest and is not a security guarantee; a client must still check who issued it.

</section>

**IN SHORT:** An Agent Card is an AI agent's business card: a file saying who it is, what it can do and where to call it. It's how one agent finds out whether another is worth sending work to. Anyone can publish one, so reading a card and trusting it are two separate steps.

## Key facts

| Field | Value |
|---|---|
| Term | Agent Card |
| Also called | A2A Agent Card, agent-card.json, agent manifest (loosely) |
| Created by | The A2A project. Announced by Google in April 2025 and later moved to the Linux Foundation, per [lowob's A2A page](https://lowob.com/research/what-is-the-agent2agent-protocol/) (not re-verified against a primary announcement) |
| First released | A2A repository first commit March 25, 2025; v0.1.0 tagged May 19, 2025 ([A2A on GitHub](https://github.com/a2aproject/A2A)) |
| Current version | A2A v1.0.1 (May 28, 2026) is the latest stable tag **lowob** read; a v1.1.0 release candidate was tagged October 29, 2026 ([A2A on GitHub](https://github.com/a2aproject/A2A)) |
| Standard body | The A2A project (Linux Foundation). The well-known path follows [RFC 8615](https://www.rfc-editor.org/rfc/rfc8615) |
| Default location | /.well-known/agent-card.json, changed from agent.json on July 29, 2025 ([A2A git log](https://github.com/a2aproject/A2A)) |
| Contents | Identity, endpoint URL, capabilities (such as streaming), authentication, skills; an extended card for signed-in users ([A2A specification](https://github.com/a2aproject/A2A)) |
| Related terms | A2A, MCP, well-known URI, agent registry, skills, OAuth, JSON |
| Checked | December 20, 2026 |

## What is an Agent Card?

It's the file an agent publishes about itself. For one agent to hand work to another, it has to find out three things: what the other agent does, where it is, and how to sign in. The Agent Card is a standard answer to all three.

A plain example: a travel-booking agent needs a visa check. It fetches a visa-service agent's card from its domain and sees a skill called "check entry requirements", an endpoint URL and a sign-in method. It signs in, sends the question and gets the answer back, without a developer wiring the two together by hand.

Visual: One agent reads another's card before it calls

1. Agent: Agent A needs help: From another agent.
2. Tool call: It fetches the card: /.well-known/agent-card.json
3. Data: It reads skills and auth: What the agent does; how to sign in.
4. Person approves: It checks the card is trusted: Who published it.
5. Agent step: It sends a task: To the endpoint in the card.
6. Output: It gets results back: Possibly streamed.
The picture to notice: the trust check sits between reading the card and sending the task.

## What is in it?

The A2A specification describes the card as a self-describing manifest with five kinds of content:

- **Identity.** Who the agent is and who publishes it.
- **Endpoint.** The URL where it takes tasks.
- **Capabilities.** Optional features, such as streaming results.
- **Authentication.** How a caller signs in.
- **Skills.** What the agent can do, in terms other agents can read.

There's also an extended card, shown only to signed-in users. **lowob** hasn't read how the card format changed between v0.3 and v1.0 beyond its file path, so if you're building against an older version, check that version's spec.

## Where does it live?

The recommended place is /.well-known/agent-card.json on the agent's own domain. "Well-known" is a web convention (RFC 8615) that reserves a set of predictable paths, so a client always knows where to look.

The file name has changed once. On July 29, 2025, the default moved from agent.json to agent-card.json, and v0.3.0 was tagged two days later. If you meet an old guide that says agent.json, that's why.

## How did it come about?

The A2A project introduced the Agent Card. The repository's first commit is March 25, 2025. The project was launched in April 2025, with Google as the launcher and a later move to the Linux Foundation, according to **lowob**'s own A2A page. That hasn't been confirmed against a primary announcement.

| Date | Milestone | Source (read December 20, 2026) |
|---|---|---|
| Mar 25, 2025 | First commit in the A2A repository | [A2A git log](https://github.com/a2aproject/A2A) |
| May 19, 2025 | A2A v0.1.0 tagged | [A2A tags](https://github.com/a2aproject/A2A) |
| Jul 29, 2025 | Default Agent Card path changes from agent.json to agent-card.json (v0.3.0 tagged July 31, 2025) | [A2A git log and tags](https://github.com/a2aproject/A2A) |
| Mar 12, 2026 | A2A v1.0.0 tagged | [A2A tags](https://github.com/a2aproject/A2A) |
| May 28, 2026 | A2A v1.0.1 tagged. The specification describes the Agent Card as a manifest with identity, endpoint, capabilities, authentication and skills | [A2A tag v1.0.1, docs/specification.md](https://github.com/a2aproject/A2A) |
| Oct 29, 2026 | A2A v1.1.0 release candidate tagged | [A2A tags](https://github.com/a2aproject/A2A) |

Where it stands today: the Agent Card is a core part of A2A. A2A moves fast, so always name the version you're working with.

## Agent Card vs MCP server vs model card

These get mixed up because all three describe something AI-related. They describe different things.

| Term | What it describes | Where it fits |
|---|---|---|
| Agent Card | An agent other agents can call, in machine-readable form | A2A. See [what is the Agent2Agent protocol?](https://lowob.com/research/what-is-the-agent2agent-protocol/) |
| MCP server | Tools and data an AI app can use. There is no card: client and server exchange capabilities when they connect | MCP. See [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/) |
| Model card | How a model was built and tested | Documentation for people |
| System card | A safety report on a model | Documentation for people |
| llms.txt | A pointer that helps AI tools find a site's content | See [what is llms.txt?](https://lowob.com/research/what-is-llms-txt/) |

"Agent Card" with capitals means the A2A document. Other agent protocols may use similar words, and this page covers A2A only.

## How are cards trusted and signed in to?

A card tells you how to sign in. It doesn't prove the card is honest. Anyone can publish a card at a domain they control, so a client must check who issued it before it sends anything sensitive. The specification supports signing options. Check the version you use, because **lowob** didn't verify how signing works across versions.

Copy this checklist into your notes before you let one agent call another:

```text
Agent Card review checklist
1. Does the card sit on the domain you expect, over HTTPS?
2. Do the skills match what you intend to let this agent do?
3. Which sign-in method does it require, and who issues the credentials?
4. Is there an extended card for signed-in users, and what does it add?
5. Who is the named owner, and when was the card last updated?
```

For how sign-in works in the neighboring protocol, see [how MCP sign-in works](https://lowob.com/research/how-mcp-sign-in-works/).

## How do agents find cards?

If an agent already knows the domain, it fetches the well-known URL. For agents it doesn't know, curated registries can list cards. The A2A specification doesn't prescribe a registry API, so each registry works its own way. For the MCP side of the same idea, see [what is an MCP registry?](https://lowob.com/research/what-is-an-mcp-registry/).

## What we'd do

1. Before any agent calls another, fetch its card and read it yourself.
2. Write down the owner, the skills and the sign-in method.
3. Allow only the skills you need, and nothing else.
4. Put an approval step in front of anything that spends money or sends messages.
5. Re-read the card when the A2A version changes. A v1.1.0 release candidate was tagged on October 29, 2026.

To connect your tools with this in mind, book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### What is an Agent Card?

It's a JSON document, defined by the A2A protocol, in which an AI agent describes itself: identity, endpoint URL, capabilities, authentication and skills. Other agents read it to decide whether and how to call that agent.

### Where is an Agent Card published?

A2A recommends the well-known path /.well-known/agent-card.json on the agent's domain, following the well-known URI convention of RFC 8615. The path was changed from agent.json to agent-card.json on July 29, 2025.

### What is the difference between an Agent Card and MCP?

MCP connects an AI app to tools and data through servers. An Agent Card belongs to A2A and describes an agent that other agents can send tasks to. MCP has no card; clients and servers exchange capabilities when they connect.

### How do agents find Agent Cards?

If they know the domain, they fetch the well-known URL. For unknown agents, curated registries can list cards. The A2A specification doesn't prescribe a registry API, so each registry works its own way.

### Is an Agent Card signed?

The specification supports signing options. Check the version you use.

### Who writes the card?

The agent's publisher.

### Can I trust any card?

No. Verify who published it.

### Is A2A widely used?

It's a Linux Foundation project. **lowob** hasn't measured adoption.

## Sources

- [A2A project repository (git log, tags v0.1.0 to v1.1.0-rc, docs/specification.md)](https://github.com/a2aproject/A2A)
- [RFC 8615: Well-Known URIs](https://www.rfc-editor.org/rfc/rfc8615)
- [lowob: What is the Agent2Agent (A2A) protocol?](https://lowob.com/research/what-is-the-agent2agent-protocol/)
- [lowob: MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is the Agent2Agent (A2A) Protocol?](https://lowob.com/research/what-is-the-agent2agent-protocol/)
- [MCP vs A2A: How the Two Agent Protocols Fit Together](https://lowob.com/research/mcp-vs-a2a/)
- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [What Is llms.txt? A Plain Guide With a Working Example](https://lowob.com/research/what-is-llms-txt/)
