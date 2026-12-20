# What Is an MCP Registry?

Source: https://lowob.com/research/what-is-an-mcp-registry/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: An MCP registry is a catalog of MCP servers. How the official registry works, what it holds and does not, and its dated history since 2025.

<section id="answer">

**An MCP registry is a catalog that lists MCP servers and records where each one lives and how to install or reach it.** The official MCP Registry at registry.modelcontextprotocol.io stores only metadata (a server.json file per server), not code. It is aimed at downstream marketplaces and clients, not at end users, and it was still in preview on December 20, 2026. Other registries, public or private, can follow the same API.

</section>

**IN SHORT:** An MCP registry is a directory of MCP servers that tells apps where to find each one and how to connect. A listing says who published a server. It doesn't say the server is safe.

## Key facts

| Field | Value |
|---|---|
| Term | MCP registry |
| Also called | Server registry, server catalog. "MCP marketplace" is a downstream product built on registry data |
| Created by | Community project started Feb 2025 at the request of MCP creators David Soria Parra and Justin Spahr-Summers. The launch post names maintainers Tadas Antanavicius (PulseMCP), Toby Padilla (GitHub) and Adam Jones (Anthropic) ([MCP blog, Sep 8, 2025](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| First released | Preview launched Sep 8, 2025 ([MCP blog](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Current status | In preview ([registry docs](https://github.com/modelcontextprotocol/modelcontextprotocol), read Dec 20, 2026). API v0.1 frozen since Oct 24, 2025. Software tag v1.8.41 on Dec 19, 2026 ([registry repository](https://github.com/modelcontextprotocol/registry)) |
| What it holds | Metadata only, as server.json. Names in reverse-DNS form such as io.github.user/server. Public servers only |
| Standard body | MCP project (Agentic AI Foundation); registry working group |
| Related terms | MCP server, server.json, namespace, aggregator, marketplace, package registry (npm, PyPI) |
| Checked | December 20, 2026 |

## What is an MCP registry?

Think of a phone app store's listing page. The listing says what the app is, who publishes it and where to get it, but the app's code lives elsewhere. The official MCP Registry works like that listing for MCP servers. It tells an app that a server named io.github.someone/weather exists, who verified the name, and that it installs as an npm package.

Visual: From a server maintainer to a user: the registry is one link in the chain

1. Source: A maintainer publishes a server: Code on npm, PyPI or a public URL.
2. Publish: They add server.json to the registry: Name proven by a GitHub account or domain.
3. Data: The registry stores metadata only: No code, no private servers.
4. Tool call: A marketplace or aggregator pulls it: Adds curation and ratings.
5. Person: You pick a server in your host app: Or an admin approves it.
6. Person approves: You sign in and approve access: Per server.
Notice that this is one link in the chain. A person or admin still makes the call at the end.

## What does the official registry hold, and what does it not?

It holds metadata, and only that. Each server gets a server.json record that says where its code or URL is. The code itself lives on package registries such as npm, PyPI or Docker Hub, or at the server's own web address.

What it leaves out matters just as much:

- **No private servers.** The docs say the registry does not support private servers, meaning those reachable by a narrow set of users, such as servers on an internal network. It accepts open and closed source servers if the install method or the server is public.
- **No self-hosting.** It isn't designed for it.
- **No vouching.** It delegates security scanning to package registries and relies on community reports for moderation. A listing doesn't vouch for a server's behavior.

## How did the registry come about?

By mid-2025, MCP servers were scattered across many lists and repositories, with no common format or way to check who published a server. The registry began in February 2025 as a grassroots project: David Soria Parra and Justin Spahr-Summers asked the PulseMCP and Goose teams to help build a central community registry. Maintainers from PulseMCP, Block, GitHub and Anthropic ran it to the launch.

| Date | Milestone | Source |
|---|---|---|
| Feb 5, 2025 | First commit in the registry repository (Justin Spahr-Summers); the project began as a community effort | [registry repository](https://github.com/modelcontextprotocol/registry), git log |
| Sep 8, 2025 | Official MCP Registry launched in preview at registry.modelcontextprotocol.io. Registry software tagged v1.0.0 the same day | [MCP blog post, Sep 8, 2025](https://github.com/modelcontextprotocol/modelcontextprotocol); registry repository tag v1.0.0 |
| Oct 24, 2025 | Registry README announces the API v0.1 freeze | [registry repository](https://github.com/modelcontextprotocol/registry), commit 12b5b0f |
| Nov 25, 2025 | Close to two thousand entries, up 407% from the September launch batch (project-reported) | [MCP blog](https://github.com/modelcontextprotocol/modelcontextprotocol), first-anniversary post |
| Dec 19, 2026 | Latest registry software tag read: v1.8.41 | [registry repository](https://github.com/modelcontextprotocol/registry), tags |
| Dec 20, 2026 | Registry docs still say "currently in preview"; host apps are told not to read it directly | [MCP docs](https://github.com/modelcontextprotocol/modelcontextprotocol), registry about page |

Yes, the software has a v1.x tag and the docs still say preview. Both are true. **lowob** uses "preview" for product status until the docs change, and the docs warn that breaking changes or data resets may happen. No general availability date announcement has been seen.

## Registry vs marketplace vs package registry vs vendor directory: what is the difference?

Several different things get called a registry.

| Thing | What it is |
|---|---|
| The official MCP Registry | Vendor-neutral metadata for public servers |
| A marketplace or aggregator | A product that reads registry data and adds curation, ratings and an interface |
| A package registry (npm, PyPI) | Stores the code. The MCP Registry points to those packages |
| A vendor directory, such as the connectors directory in Claude | The vendor's curated list for its own app, with its own review |

There's a fifth use of the word: A2A "curated registries" for agent cards, which the A2A spec doesn't standardize. **lowob** covers the connector vocabulary in [connectors vs integrations vs connections](https://lowob.com/research/connectors-vs-integrations-vs-connections/).

## How are server names verified?

Names are reverse-DNS, such as io.github.user/server, and tied to a verified GitHub account or domain. That tells you who published a server. It doesn't tell you what the server does once it's running.

## Who should read the registry: users, hosts or aggregators?

Aggregators. The docs say host applications aren't meant to consume the registry directly. They should read downstream marketplaces or other registries that follow the registry's OpenAPI spec. It is meant mainly for aggregators that pull data about once an hour. And can you run a private one? Not inside the official registry. Companies build private registries that follow the same API instead.

## How do you vet a server you found in a registry?

Copy this into your checklist:

1. Is the name tied to the vendor you expect (reverse-DNS namespace or verified domain)?
2. Is it from the system's own vendor, or a third party?
3. Does it need a key or OAuth, and what scopes?
4. What tools does it expose? Any that write or send?
5. When was it last updated? Pin the version.
6. Remember: the registry delegates security scanning to package registries and doesn't vouch for a server's behavior.

Vet servers like software suppliers. **lowob**'s [MCP security checklist](https://lowob.com/research/mcp-security-checklist/) goes deeper, and for hand-picked starting points see [best MCP servers for GTM](https://lowob.com/research/best-mcp-servers-for-gtm/) and [best MCP servers for small business](https://lowob.com/research/best-mcp-servers-for-small-business/).

## What we'd do

Before anyone installs an MCP server, require a named owner and a one-line reason. Keep a list of approved servers, with the version pinned. If you find a server in a registry, treat the listing as a lead, not a green light.

## Common questions

### Is the MCP Registry official?

Yes. The Model Context Protocol project launched it in preview on September 8, 2025. The docs still call it a preview as of December 20, 2026.

### Does the MCP Registry host server code?

No. It holds only metadata, a server.json record that says where the server's code or URL is.

### Can I put a private server in the MCP Registry?

No. The registry does not support private servers.

### Should my AI app read the registry directly?

The docs say host applications are not meant to consume it directly. Read a marketplace or aggregator instead.

### Who runs the MCP Registry?

The registry working group, an official MCP project, with maintainers from several companies.

### Does the registry scan servers for security problems?

It delegates scanning to the package registries and relies on community reports for moderation.

### Is a listed server safe?

Not necessarily. A listing says who published it, not that it's safe.

## Sources

- [Model Context Protocol specification and docs repository](https://github.com/modelcontextprotocol/modelcontextprotocol): registry about page; MCP blog posts of Sep 8, 2025 and Nov 25, 2025
- [MCP registry repository](https://github.com/modelcontextprotocol/registry): git log, tags v1.0.0 and v1.8.41, README
- Related on **lowob**: [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/), [MCP security checklist](https://lowob.com/research/mcp-security-checklist/), [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
- [The Best MCP Servers for Sales and Marketing Teams](https://lowob.com/research/best-mcp-servers-for-gtm/)
- [The best MCP servers for small business (2027), by job](https://lowob.com/research/best-mcp-servers-for-small-business/)
- [Remote vs local MCP servers: which to use, with a table](https://lowob.com/research/remote-vs-local-mcp-servers/)
- [What Is an AI Connector?](https://lowob.com/research/what-is-an-ai-connector/)
