# What Is an MCP Registry?

Source: https://lowob.com/research/what-is-an-mcp-registry/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: An MCP registry is a catalog of MCP servers. How the official registry works, what it holds and does not, and its dated history since 2025.

**An MCP registry is a catalog that lists MCP servers and records where each one lives and how to install or reach it.** The official MCP Registry at registry.modelcontextprotocol.io stores only metadata (a server.json file per server), not code. It is aimed at downstream marketplaces and clients, not at end users, and it was still in preview on December 20, 2026. Other registries, public or private, can follow the same API.

**IN SHORT:** An MCP registry is a directory of MCP servers that tells apps where to find each one and how to connect. A listing says who published a server. It doesn't say the server is safe.

## Key facts

| Field | Value |
| --- | --- |
| Term | MCP registry |
| Also called | Server registry, server catalog. "MCP marketplace" is a downstream product built on registry data |
| Created by | Community project started Feb 2025 at the request of MCP creators David Soria Parra and Justin Spahr-Summers. The launch post names maintainers Tadas Antanavicius (PulseMCP), Toby Padilla (GitHub) and Adam Jones (Anthropic) ([MCP blog, Sep 8, 2025](https://blog.modelcontextprotocol.io/posts/2025-09-08-mcp-registry-preview/)) |
| First released | Preview launched Sep 8, 2025 ([MCP blog](https://blog.modelcontextprotocol.io/posts/2025-09-08-mcp-registry-preview/)) |
| Current status | In preview ([registry docs](https://modelcontextprotocol.io/registry/about), read Dec 20, 2026). API v0.1 frozen since Oct 24, 2025. Software tag v1.8.41 on Dec 19, 2026 ([registry repository](https://github.com/modelcontextprotocol/registry)) |
| What it holds | Metadata only, as server.json. Names in reverse-DNS form such as io.github.user/server. Public servers only |
| Standard body | MCP project (Agentic AI Foundation); registry working group |
| Related terms | MCP server, server.json, namespace, aggregator, marketplace, package registry (npm, PyPI) |
| Checked | December 20, 2026 |

## What is an MCP registry?

Think of a listing page in a phone's app store, which says what the app is, who publishes it and where to get it, while the app's code lives somewhere else. The official MCP Registry does that job for MCP servers. It tells an app that a server named io.github.someone/weather exists, that the name belongs to a verified GitHub account, and that it installs as an npm package.

![A maintainer publishes a server and its metadata; the registry stores only metadata; marketplaces pull it; a person or admin picks the server in their app and approves access.](https://lowob.com/assets/research/visuals/what-is-an-mcp-registry-2.svg)

From a server maintainer to a user: the registry is one link in the chain

Text version of this visual

1. Source: A maintainer publishes a server: Code on npm, PyPI or a public URL.
2. Publish: They add server.json to the registry: Name proven by a GitHub account or domain.
3. Data: The registry stores metadata only: No code, no private servers.
4. Tool call: A marketplace or aggregator pulls it: Adds curation and ratings.
5. Person: You pick a server in your host app: Or an admin approves it.
6. Person approves: You sign in and approve access: Per server.

Notice that this is one link in the chain. A person or admin still makes the call at the end.

## What does the official registry hold, and what does it not?

It holds metadata and nothing else. Each server gets a server.json record that says where its code or URL is, and the code itself lives on package registries such as npm, PyPI or Docker Hub, or at the server's own web address.

What it leaves out matters just as much.

- **No private servers.** The docs say the registry does not support private servers, meaning those reachable by a narrow set of users, such as servers on an internal network. It accepts open and closed source servers if the install method or the server is public.
- **No self-hosting.** The registry's own codebase isn't designed to be self-hosted.
- **No vouching.** Security scanning is left to the package registries, and moderation relies on community reports. A listing doesn't vouch for how a server behaves.

## How did the registry come about?

By mid-2025, MCP servers were scattered across a lot of lists and repositories, with no common format or way to check who had published one. The registry had begun in February 2025 as a grassroots project, when David Soria Parra and Justin Spahr-Summers asked the PulseMCP and Goose teams to help build a central community registry. People from PulseMCP, Block, GitHub and Anthropic carried it through to the launch.

| Date | Milestone | Source |
| --- | --- | --- |
| Feb 5, 2025 | First commit in the registry repository (Justin Spahr-Summers); the project began as a community effort | [registry repository](https://github.com/modelcontextprotocol/registry), git log |
| Sep 8, 2025 | Official MCP Registry launched in preview at registry.modelcontextprotocol.io. Registry software tagged v1.0.0 the same day | [MCP blog post, Sep 8, 2025](https://blog.modelcontextprotocol.io/posts/2025-09-08-mcp-registry-preview/), registry repository tag v1.0.0 |
| Oct 24, 2025 | Registry README announces the API v0.1 freeze | [registry repository](https://github.com/modelcontextprotocol/registry), commit 12b5b0f |
| Nov 25, 2025 | Close to two thousand entries, up 407% from the September launch batch (project-reported) | [MCP blog, first-anniversary post](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/blog/content/posts/2025-11-25-first-mcp-anniversary.md) |
| Dec 19, 2026 | Latest registry software tag read: v1.8.41 | [registry repository](https://github.com/modelcontextprotocol/registry), tags |
| Dec 20, 2026 | Registry docs still say "currently in preview", and host apps are told not to read it directly | [MCP docs, registry about page](https://modelcontextprotocol.io/registry/about) |

The software carries a v1.x version tag, but the docs still call the service a preview, so it's best treated as one. They warn that breaking changes or data resets may happen, and **lowob** hasn't found an announced date for general availability.

## Registry vs marketplace vs package registry vs vendor directory: what is the difference?

Several different things get called a registry.

| Thing | What it is |
| --- | --- |
| The official MCP Registry | Vendor-neutral metadata for public servers |
| A marketplace or aggregator | A product that reads registry data and adds curation, ratings and an interface |
| A package registry (npm, PyPI) | Stores the code. The MCP Registry points to those packages |
| A vendor directory, such as the connectors directory in Claude | The vendor's curated list for its own app, with its own review |

There's a fifth use of the word: A2A "curated registries" for agent cards, which the A2A spec doesn't standardize. **lowob** covers the connector vocabulary in [connectors vs integrations vs connections](https://lowob.com/research/connectors-vs-integrations-vs-connections/).

## How are server names verified?

Names are written in reverse-DNS form, such as io.github.user/server, and tied to a verified GitHub account or domain. That tells you who published a server, but it doesn't tell you what the server does once it's running.

That gap has already been used in an attack. In February 2026, a group known as SmartLoader copied a working Oura Ring server, backed it with fake GitHub accounts and got the copy into an MCP registry, where it installed software that takes passwords, tokens and SSH keys ([Straiker](https://www.straiker.ai/blog/smartloader-clones-oura-ring-mcp-to-deploy-supply-chain-attack)). A verified account only proves that somebody controls that account, so start from the vendor's own site or docs and follow its link to the server, and don't go by the name in a search result.

## Who should read the registry: users, hosts or aggregators?

The registry is meant mainly for aggregators, which pull its data on a regular schedule, and the docs give once an hour as an example. They say host applications aren't meant to consume it directly and should read downstream marketplaces or other registries that follow the registry's OpenAPI spec. As for private servers, the official registry doesn't take them, so the docs recommend hosting your own private registry. It can follow the same API, but you'd need other software for it, since the official codebase isn't designed to be self-hosted.

## How do you vet a server you found in a registry?

Copy this into your checklist:

1. Is the name tied to the vendor you expect (reverse-DNS namespace or verified domain)?
2. Is it from the system's own vendor, or a third party?
3. Does it need a key or OAuth, and what scopes?
4. What tools does it expose? Any that write or send?
5. When was it last updated? Pin the version.
6. Remember: the registry delegates security scanning to package registries and doesn't vouch for a server's behavior.

It makes sense to vet servers the way you'd vet any software supplier. **lowob**'s [MCP security checklist](https://lowob.com/research/mcp-security-checklist/) goes deeper, and if you want hand-picked places to start, see [best MCP servers for GTM](https://lowob.com/research/best-mcp-servers-for-gtm/) and [best MCP servers for small business](https://lowob.com/research/best-mcp-servers-for-small-business/).

## What lowob would do

Before anyone installs an MCP server, require a named owner and a one-line reason, and keep a list of approved servers with the version pinned. A server you find in a registry is a lead to check out, and the listing isn't a green light.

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

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one system you'd like your AI tools to reach, check whether its own vendor publishes an MCP server, and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-an-mcp-registry) Starts with a free one-hour consultation.

## Sources

- Model Context Protocol: [registry about page](https://modelcontextprotocol.io/registry/about), [launch post of Sep 8, 2025](https://blog.modelcontextprotocol.io/posts/2025-09-08-mcp-registry-preview/) and [first-anniversary post of Nov 25, 2025](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/blog/content/posts/2025-11-25-first-mcp-anniversary.md)
- [MCP registry repository](https://github.com/modelcontextprotocol/registry): git log, tags v1.0.0 and v1.8.41, README
- Related on **lowob**: [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/), [MCP security checklist](https://lowob.com/research/mcp-security-checklist/), [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an MCP Registry?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-an-mcp-registry/](https://lowob.com/research/what-is-an-mcp-registry/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added a 2026 attack that used a copied server in an MCP registry, and explained how private registries fit in.
- December 23, 2026: Links to the MCP blog and registry docs now go to the exact pages.
- December 20, 2026: First published.
