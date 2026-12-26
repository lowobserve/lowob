# pgvector Review (2027)

Source: https://lowob.com/synapse/tools/pgvector/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: pgvector is free and open source under the PostgreSQL License; the only cost is the Postgres it runs on. Worked hosting cost at 1M vectors, limits and rivals.

pgvector is a free, open-source Postgres extension for vector search, released under the PostgreSQL License, so its only cost is the Postgres instance it runs on.

**Verdict:** Use it if your team already runs Postgres and is adding vector search for the first time. Move to a dedicated vector database only when your measurements show that one Postgres instance can no longer hold the index or meet the latency target. It is **lowob**'s top pick for vector search.

**lowob take:** There's no pgvector bill, but there is a Postgres bill, and vectors are hungry. On Supabase's sizing, 1 million 1,536-dimension vectors lands on a 2XL instance at $410 a month, or about $426 with the Pro plan and disk. If you'd be buying that instance only for vectors, a managed store can cost less, and **lowob**'s [Pinecone vs Qdrant vs pgvector](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/) comparison puts Pinecone at about $109 to $122 a month at this size and 1 million queries. So use pgvector when your Postgres server already has memory to spare, and price Pinecone first if you'd be buying a server just to hold vectors.

## Key facts

| Category | Vector search |
| --- | --- |
| **lowob** verdict | Top pick for vector search |
| Best for | Most teams adding vector search for the first time. |
| Not for | Very large or latency-critical vector workloads that justify a dedicated database. |
| Pricing | $0. Open source; the cost is Postgres hosting. Checked Dec 23, 2026. |
| The bill is set by | The Postgres instance: memory, CPU and disk. |
| Ownership | Open-source project under the PostgreSQL License. No vendor sells it and there is no SLA. |
| Watch out for | At very large scale, a dedicated vector database may perform better. |
| Website | [github.com/pgvector/pgvector](https://github.com/pgvector/pgvector) |
| Last reviewed | Dec 14, 2026 |

## pgvector pricing in 2027

pgvector has no price list. The license and limits below come from [pgvector's GitHub repository](https://github.com/pgvector/pgvector), checked December 23, 2026; hosting prices come from [Supabase's pricing page](https://supabase.com/pricing), checked December 14, 2026.

| Plan | Price | Unit that sets the bill | What it includes |
| --- | --- | --- | --- |
| Open source | $0 | Postgres compute, memory and disk | HNSW and IVFFlat indexes; vectors up to 2,000 dimensions indexed, 4,000 as half-precision, 64,000 as binary |

**Free option:** The extension is free, and you can self-host it or switch it on at a hosted Postgres provider.

**Worked cost:** On [Supabase](https://lowob.com/synapse/tools/supabase/), a small project runs pgvector inside the $25 a month Pro plan. At 1 million 1,536-dimension vectors, Supabase's sizing points to a 2XL instance (32 GB of memory) at $410 a month. With the $25 plan, its $10 compute credit and about $0.50 of extra disk, the bill comes to about $426. That size has all 32 GB in use, so if you expect to grow, the next one up (4XL, 64 GB) comes to about $976. Pinecone charges for every query and a server doesn't, so the 2XL server only becomes the cheaper of the two at roughly 3.5 to 4 million queries a month.

**Costs to watch:** Memory is what drives the cost, as an HNSW index has to fit in RAM to stay fast.

## Watch-outs for pgvector

- Indexed vectors are capped at 2,000 dimensions for the standard type, so 3,072-dimension embeddings need half-precision (up to 4,000), binary quantization or fewer dimensions.
- There's no vendor behind it, so there's no SLA and no support contract beyond what your Postgres host provides.
- At 1 million 1,536-dimension vectors it isn't close to free unless your server already has the memory, so plan for an instance in the hundreds of dollars a month.
- At very large scale a dedicated vector database may perform better.

## What pgvector is

pgvector is an open-source Postgres extension that stores embeddings and runs similarity search inside an existing Postgres database. Version 1.0.0 came out on December 8, 2026. It turns on iterative index scans by default for HNSW, which the project warns can slow some queries that filter by distance, and it drops Postgres 13 and 14, so check your Postgres version before you upgrade.

In **lowob**'s stack map it sits under [vector and search databases](https://lowob.com/synapse/stack/vector-and-search-databases/), part of the plumbing layer. That's retrieval infrastructure, and the advice there is to use a managed service unless your team has engineers.

## Where it sits in lowob's picks

It's the top pick for vector search in [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/).

## Alternatives to pgvector

- [**Qdrant**](https://lowob.com/synapse/tools/qdrant/): open-source pick for self-hosted vector search. Teams that have outgrown vector search in Postgres.
- [**Pinecone**](https://lowob.com/synapse/tools/pinecone/): Best for a fully managed vector database with minimal operations. Easy start.
- [**Weaviate**](https://lowob.com/synapse/tools/weaviate/): Best for open-source vector search with hybrid search built in. Self-host or cloud.

Side by side: [Pinecone vs Qdrant vs pgvector](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/).

Also in the category, without a **lowob** review yet: Chroma, Milvus (Zilliz) and turbopuffer.

See every option in [vector and search databases](https://lowob.com/synapse/stack/vector-and-search-databases/).

## Where lowob RESEARCH covers pgvector

- [Vector Databases Compared: Pinecone, Weaviate, Qdrant and pgvector](https://lowob.com/research/vector-databases-compared/)
- [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/)
- [Vector Database vs Knowledge Graph](https://lowob.com/research/vector-database-vs-knowledge-graph/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [How to build your own AI personal assistant](https://lowob.com/research/how-to-build-your-own-ai-personal-assistant/)

## Common questions

**What does pgvector cost?** Nothing for the extension, which is open source under the PostgreSQL License. The cost is the Postgres instance: from $25 a month on a small managed plan to about $426 a month for 1 million 1,536-dimension vectors on Supabase, of which $410 is the instance.

**Does a team need a separate vector database?** Usually not at first. pgvector stores embeddings and runs similarity search inside the Postgres database already in use, which removes a second system to sync.

**When does pgvector stop being enough?** When the index no longer fits in one instance's memory or misses the latency target. Qdrant is **lowob**'s open-source pick for teams at that point.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-pgvector-synapse). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20pgvector).

Connecting pgvector to the rest of the stack is **lowob** SYNAPSE work. The SYNAPSE audit starts from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-pgvector)

## Sources

- [pgvector's GitHub repository](https://github.com/pgvector/pgvector), checked December 23, 2026
- [Supabase's pricing page](https://supabase.com/pricing), checked December 14, 2026
- [**lowob** SYNAPSE: Pinecone vs Qdrant vs pgvector](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/)
- [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
