# Qdrant Review (2027)

Source: https://lowob.com/synapse/tools/qdrant/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: Qdrant is an open-source vector database with a free-forever cloud node (0.5 vCPU, 1 GB RAM, 4 GB disk) and managed clusters billed hourly on vCPU, memory and storage, on pricing checked December 14, 2026.

**Verdict:** Use it when vector search has outgrown Postgres and the team wants open source it can self-host or run managed; skip it while [pgvector](https://lowob.com/synapse/tools/pgvector/) still meets the latency target, because Qdrant is a second system to run and keep in sync. It is **lowob**'s open-source pick for self-hosted vector search.

**lowob take:** Qdrant charges for resources, not seats or queries: the cluster's vCPU, memory and disk, by the hour. The pricing page prints no rates, only a calculator, so size the cluster first and read the number there. SSO and private VPC links sit in a Premium tier with a minimum spend that is not published.

## Key facts

|   |   |
| --- | --- |
| Category | Self-hosted vector search |
| **lowob** verdict | Open-source pick for self-hosted vector search |
| Best for | Teams that have outgrown vector search in Postgres. |
| Not for | Teams whose vectors still fit comfortably in the Postgres they already run. |
| Pricing | Free forever: one node with 0.5 vCPU, 1 GB RAM, 4 GB disk. Standard is usage-based, billed hourly; per-unit rates are in Qdrant's calculator, not on the page. Self-hosting is free. Checked Dec 14, 2026. |
| The bill is set by | Cluster resources by the hour: vCPU, memory (GB) and storage (GB), plus backup storage. |
| Watch out for | A separate system to run and keep in sync with the source data. |
| Website | [qdrant.tech](https://qdrant.tech) |
| Last reviewed | Dec 14, 2026 |

## Qdrant pricing in 2027

Tiers and billing basis come from [Qdrant's pricing page](https://qdrant.tech/pricing/), checked December 14, 2026. Per-unit rates are Not published on that page; Qdrant points to a pricing calculator.

| Plan | Price | Unit that sets the bill | What it includes |
| --- | --- | --- | --- |
| Self-hosted (open source) | $0 | own infrastructure | The full open-source database |
| Free tier | $0 | none | One node: 0.5 vCPU, 1 GB RAM, 4 GB disk; no high availability |
| Standard | Usage-based; rates Not published | vCPU, memory and storage, hourly | Dedicated resources, scaling, high availability, backups, 99.5% uptime SLA |
| Premium | Minimum spend required; amount Not published | usage plus a minimum | SSO, private VPC links, 99.9% uptime SLA, 24x7 support |
| Hybrid Cloud and Private Cloud | On request | contract | Managed clusters on the buyer's own infrastructure; custom SLAs |

**Free option:** A free-forever single node on Qdrant Cloud, and the open-source database to self-host.

**Worked cost:** No dollar figure is published, so the worked number is the size to enter in the calculator. One million 1,536-dimension vectors is 1,000,000 × 1,536 × 4 bytes, about 6 GB of raw vectors before index overhead, so the 1 GB free node will not hold it; price a node with at least 8 GB of RAM, then multiply by replicas for high availability.

**Costs to watch:** Backups are billed as storage. High availability multiplies the cluster by its replica count.

## Watch-outs from Qdrant's own terms

* The pricing page shows no per-unit rates; the calculator is the only published source of a number.
* Premium carries "Minimum spend required" with no amount stated.
* The free tier has no high availability and is a single node.
* Standard support is business hours (10x5); 24x7 response starts at Premium.
* It is a separate system to run and to keep in sync with the source data.

The [renewal checker](https://lowob.com/synapse/renewal-checker/) turns these into questions to settle in writing before signing.

## What Qdrant is

Qdrant is an open-source vector database built for fast similarity search and filtering, available self-hosted or as a managed cloud.

In **lowob**'s stack map it sits under [vector and search databases](https://lowob.com/synapse/stack/vector-and-search-databases/), part of the plumbing layer. Retrieval infrastructure. Use a managed service unless the team has engineers.

## Where it sits in **lowob**'s picks

It's the open-source pick for self-hosted vector search in [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/).

## Alternatives to Qdrant

* [**pgvector**](https://lowob.com/synapse/tools/pgvector/): top pick for vector search. Most teams adding vector search for the first time.
* [**Pinecone**](https://lowob.com/synapse/tools/pinecone/): Best for a fully managed vector database with minimal operations. Easy start.
* [**Weaviate**](https://lowob.com/synapse/tools/weaviate/): Best for open-source vector search with hybrid search built in. Self-host or cloud.

Side by side: [Pinecone vs Qdrant vs pgvector](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/).

Also in the category, without a **lowob** review yet: Chroma, Milvus (Zilliz) and turbopuffer.

See every option in [vector and search databases](https://lowob.com/synapse/stack/vector-and-search-databases/).

## Where **lowob** RESEARCH covers Qdrant

* [Vector Databases Compared: Pinecone, Weaviate, Qdrant and pgvector](https://lowob.com/research/vector-databases-compared/)
* [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
* [How to build your own AI personal assistant](https://lowob.com/research/how-to-build-your-own-ai-personal-assistant/)
* [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Portkey, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)

## Common questions

**How is Qdrant Cloud priced?** By resources used, billed hourly: vCPU, memory and storage for clusters, plus storage for backups. Qdrant's pricing page, checked December 14, 2026, gives no per-unit rates and points to a calculator.

**Is Qdrant free?** The open-source database is free to self-host, and Qdrant Cloud has a free-forever node with 0.5 vCPU, 1 GB of RAM and 4 GB of disk.

**When should a team move to Qdrant?** When vector search has outgrown Postgres on latency or memory. pgvector remains **lowob**'s top pick for teams adding vector search for the first time.

**What is the overhead of running Qdrant?** It is a second system: it has to be sized, monitored and kept in sync with the source database.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-qdrant-synapse). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=Qdrant&source=synapse-review).

Connecting Qdrant to the rest of the stack is **lowob** SYNAPSE work. The SYNAPSE audit is starting from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-qdrant)

## Sources

* [Qdrant's pricing page](https://qdrant.tech/pricing/), checked December 14, 2026
* [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)
