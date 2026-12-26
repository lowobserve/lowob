# Qdrant Review (2027)

Source: https://lowob.com/synapse/tools/qdrant/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: Qdrant Cloud has a free-forever 1 GB node; paid clusters bill hourly on vCPU, memory and storage, with rates in a calculator. Who needs it, limits and rivals.

Qdrant is an open-source vector database with a free-forever cloud node (0.5 vCPU, 1 GB RAM, 4 GB disk) and managed clusters billed hourly on vCPU, memory and storage, on pricing checked December 14, 2026.

**Verdict:** Use it when vector search has outgrown Postgres and your team wants open source it can self-host or run managed. Skip it while [pgvector](https://lowob.com/synapse/tools/pgvector/) still meets the latency target, because Qdrant is a second system to run and keep in sync. It is **lowob**'s open-source pick for self-hosted vector search.

**lowob take:** With Qdrant you pay for resources and not for seats or queries, so the bill is the cluster's vCPU, memory and disk, by the hour. The pricing page prints no rates, only a calculator, which means sizing the cluster first and reading the number there. SSO and private VPC links sit in a Premium tier with a minimum spend that isn't published.

## Key facts

| Category | Self-hosted vector search |
| --- | --- |
| **lowob** verdict | Open-source pick for self-hosted vector search |
| Best for | Teams that have outgrown vector search in Postgres. |
| Not for | Teams whose vectors still fit comfortably in the Postgres they already run. |
| Pricing | Free forever: one node with 0.5 vCPU, 1 GB RAM, 4 GB disk. Standard is usage-based, billed hourly; per-unit rates are in Qdrant's calculator, not on the page. Self-hosting is free. Checked Dec 14, 2026. |
| The bill is set by | Cluster resources by the hour: vCPU, memory (GB) and storage (GB), plus backup storage. |
| Watch out for | A separate system to run and keep in sync with the source data. |
| Website | [qdrant.tech](https://qdrant.tech) |
| Last reviewed | Dec 14, 2026 |

## Qdrant pricing in 2027

Tiers and billing basis come from [Qdrant's pricing page](https://qdrant.tech/pricing/), checked December 14, 2026. Per-unit rates aren't published on that page, and Qdrant points you to a pricing calculator.

| Plan | Price | Unit that sets the bill | What it includes |
| --- | --- | --- | --- |
| Self-hosted (open source) | $0 | own infrastructure | The full open-source database |
| Free tier | $0 | none | One node: 0.5 vCPU, 1 GB RAM, 4 GB disk; no high availability |
| Standard | Usage-based, rates not published | vCPU, memory and storage, hourly | Dedicated resources, scaling, high availability, backups, 99.5% uptime SLA |
| Premium | Minimum spend required, amount not published | usage plus a minimum | SSO, private VPC links, 99.9% uptime SLA, 24x7 support |
| Hybrid Cloud and Private Cloud | On request | contract | Managed clusters on the buyer's own infrastructure; custom SLAs |

**Free option:** There's a free-forever single node on Qdrant Cloud, and you can also self-host the open-source database.

**Worked cost:** No dollar figure is published, so the worked number is the size to enter in the calculator. One million 1,536-dimension vectors is 1,000,000 × 1,536 × 4 bytes, about 6 GB of raw vectors before index overhead, so the 1 GB free node won't hold it. Price a node with at least 8 GB of RAM, then multiply by replicas for high availability.

**What brings that down:** Qdrant can compress vectors in memory, which it calls quantization. At 1 byte a dimension the same million vectors need about 1.5 GB of RAM, and at 4-bit about 0.77 GB, with the originals kept on disk. So price a compressed node in the calculator next to the 8 GB one, and test that search quality holds up on your own queries. Then compare the number with Pinecone, at about $109 to $122 a month for this size and 1 million queries, and with a new Supabase server for pgvector at about $426 (list prices checked December 14, 2026, worked through in [Pinecone vs Qdrant vs pgvector](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/)).

**Costs to watch:** Backups are billed as storage, and high availability multiplies the cluster by its replica count.

## Watch-outs for Qdrant

- The pricing page shows no per-unit rates; the calculator is the only published source of a number.
- Premium carries "Minimum spend required" with no amount stated.
- The free tier has no high availability and is a single node.
- Standard support is business hours (10x5); 24x7 response starts at Premium.
- It's a separate system that you have to run and keep in sync with the source data.

The [renewal checker](https://lowob.com/synapse/renewal-checker/) turns these into questions to settle in writing before signing.

## What Qdrant is

Qdrant is an open-source vector database built for fast similarity search and filtering, available self-hosted or as a managed cloud.

**lowob**'s stack map files Qdrant under [vector and search databases](https://lowob.com/synapse/stack/vector-and-search-databases/), in the plumbing layer. This is the retrieval side of your infrastructure, and the category's advice is to use a managed service unless your team has engineers.

## Where it sits in lowob's picks

It's the open-source pick for self-hosted vector search in [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/).

## Alternatives to Qdrant

- [**pgvector**](https://lowob.com/synapse/tools/pgvector/): top pick for vector search. Most teams adding vector search for the first time.
- [**Pinecone**](https://lowob.com/synapse/tools/pinecone/): Best for a fully managed vector database with minimal operations. Easy start.
- [**Weaviate**](https://lowob.com/synapse/tools/weaviate/): Best for open-source vector search with hybrid search built in. Self-host or cloud.

Side by side: [Pinecone vs Qdrant vs pgvector](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/).

Also in the category, without a **lowob** review yet: Chroma, Milvus (Zilliz) and turbopuffer.

See every option in [vector and search databases](https://lowob.com/synapse/stack/vector-and-search-databases/).

## Where lowob RESEARCH covers Qdrant

- [Vector Databases Compared: Pinecone, Weaviate, Qdrant and pgvector](https://lowob.com/research/vector-databases-compared/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [How to build your own AI personal assistant](https://lowob.com/research/how-to-build-your-own-ai-personal-assistant/)
- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Portkey, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)

## Common questions

**How is Qdrant Cloud priced?** It's priced on the resources you use and billed hourly, meaning vCPU, memory and storage for clusters, plus storage for backups. Qdrant's pricing page, checked December 14, 2026, gives no per-unit rates and points to a calculator.

**Is Qdrant free?** The open-source database is free to self-host, and Qdrant Cloud has a free-forever node with 0.5 vCPU, 1 GB of RAM and 4 GB of disk.

**When should a team move to Qdrant?** When vector search has outgrown Postgres on latency or memory. pgvector remains **lowob**'s top pick for teams adding vector search for the first time.

**What is the overhead of running Qdrant?** It's a second system, so it has to be sized, monitored and kept in sync with the source database.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-qdrant-synapse). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Qdrant).

Connecting Qdrant to the rest of the stack is **lowob** SYNAPSE work. The SYNAPSE audit starts from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-qdrant)

## Sources

- [Qdrant's pricing page](https://qdrant.tech/pricing/), checked December 14, 2026
- [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
