# Pinecone vs Qdrant vs pgvector: which should you use in 2027?

Source: https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Pinecone vs Qdrant vs pgvector for 2027: cost at 1M and 10M vectors with the arithmetic, memory sizing, filtering, licenses and who each fits. Checked Dec 14.

At 1 million vectors and 1 million queries a month, Pinecone Standard lists at about $109 to $122 a month and pgvector on a new Supabase server at about $426, while Qdrant doesn't publish cloud rates. This compares the three on cost at 1 million and 10 million vectors, memory, filtering, licenses and who each one fits, drawing on **lowob** SYNAPSE reviews.

## The short answer

pgvector is best for most teams adding vector search for the first time, since it keeps vectors in the Postgres database that already holds your data, with SQL filters and joins and no new vendor. Qdrant is best if you've outgrown Postgres, filter heavily by tenant, region or permission, or must self-host. Pinecone is best for teams where nobody should be running a database at all, as long as you accept a proprietary service and a read bill that grows with your data.

All three are in the **lowob** guide to [the best vector databases for 2027](https://lowob.com/synapse/stack/vector-and-search-databases/). pgvector is the **lowob** top pick for vector search; Qdrant is the **lowob** open-source pick for self-hosted vector search; Pinecone is reviewed but is not a 2027 pick.

**IN SHORT:** "Free" pgvector isn't free at 1,536 dimensions. Supabase's own sizing puts 1 million of those vectors on a 32 GB instance, so at 1 million queries a month pgvector is only the cheapest where that memory is already paid for. Pinecone's bill is mostly reads, and every query costs more as the namespace grows. Qdrant doesn't publish cloud rates, which means you can only price it through its calculator or on your own servers.

## Pinecone vs Qdrant vs pgvector: side by side

|  | Pinecone | Qdrant | pgvector |
| --- | --- | --- | --- |
| Category | Managed vector database | Self-hosted vector search | Vector search in Postgres |
| **lowob** verdict | Not a pick; the hands-off option when no one wants to run a database | Open-source pick for self-hosted vector search | Top pick for vector search |
| Best for | Teams that want vector search with no clusters, tuning or upgrades to manage. | Teams that have outgrown vector search in Postgres, or filter heavily and must self-host. | Most teams adding vector search for the first time, already on Postgres. |
| Pricing | Starter free (2 GB, 2 users); Builder $20 a month flat (5 users); Standard from a $50 monthly minimum with unlimited users, $0.33 per GB a month, $16 to $18 per million read units; Enterprise from a $500 minimum. Checked Dec 14, 2026. | Free cluster: 0.5 vCPU, 1 GB RAM, 4 GB disk. Standard billed hourly on vCPU, memory and storage; no rates published, sized in a calculator. Premium has an unstated minimum spend. Checked Dec 14, 2026. | Free extension. You pay for Postgres: on Supabase, Pro is from $25 a month per organization with $10 of compute credit; compute from $10 (Micro, 1 GB) to $3,730 (16XL, 256 GB) a month. Checked Dec 14, 2026. |
| Watch out for | Each query uses 1 read unit per GB of namespace, so reads, not storage, set the bill at scale. Proprietary: keep source data and embeddings reproducible. | A separate system to run and keep in sync with your source data. Cloud costs can't be modeled from public rates. | The HNSW index wants memory; the vector type indexes only up to 2,000 dimensions (halfvec up to 4,000). Before version 1.0, iterative scans for filtered queries must be turned on. |
| Notes | Free tier, Managed only, Proprietary | Free tier, Open source (Apache 2.0, Rust) | Open source (PostgreSQL License), v1.0.0 |
| Website | [pinecone.io](https://www.pinecone.io) | [qdrant.tech](https://qdrant.tech) | [github.com/pgvector/pgvector](https://github.com/pgvector/pgvector) |
| Last reviewed | Dec 14, 2026 | Dec 14, 2026 | Dec 14, 2026 |

## What decides it: who runs it, filters, exit and license

|  | Pinecone | Qdrant | pgvector |
| --- | --- | --- | --- |
| Who runs it | Pinecone, always | You (open source) or Qdrant Cloud: managed, Hybrid Cloud on your infrastructure, or Private Cloud | You, or any hosted Postgres provider |
| Billing unit | Storage GB, read units, write units | Hourly vCPU, memory, storage and backup storage | Your Postgres instance |
| Filtering | Metadata or text filters narrow candidates before ranking, in one request | JSON payload filters: keyword, full-text, numeric range, geo | SQL WHERE; iterative index scans (added in 0.8.0, on by default for HNSW since 1.0) keep filtered queries from returning too few rows |
| Hybrid search | Dense, sparse or full-text ranking, or client-side fusion | Sparse plus dense vectors, fused | Postgres full-text search plus pgvector, merged in SQL |
| Memory savers | Managed for you | Built-in quantization; Qdrant says it "cuts RAM usage by up to 97%" | halfvec (2 bytes a dimension) roughly halves vector storage |
| Exit | Export through the API and re-index; keep embeddings outside Pinecone | Same open-source database on your own servers | Plain Postgres tables; dump and restore anywhere |
| Users | Starter 2, Builder 5, Standard and Enterprise unlimited | Not priced by seat | Not priced by seat |

Sources: Pinecone, Qdrant, pgvector and Supabase pricing pages, docs and GitHub, checked December 14, 2026.

## Choose Pinecone, Qdrant or pgvector

Choose pgvector if:

- Your product data already lives in Postgres and the server has memory to spare for the index.
- You want one backup, one permission model and SQL joins between vectors and records.
- You're under about 10 million vectors, and recall and p95 latency hold up on your real queries.

Choose Qdrant if:

- Your queries filter hard by tenant, region, permission or price, and Postgres recall drops under those filters.
- Your data has to stay on your own servers or in your own cloud account.
- You have someone who can run and upgrade another database, and you'll size memory with quantization.

Choose Pinecone if:

- Nobody on the team should run, tune or upgrade a database.
- You can split data into namespaces (one per customer, say), which keeps each query's read cost small.
- You accept a proprietary service and keep your source data and embedding pipeline reproducible.

## What each one is

Pinecone. Pinecone is a proprietary, fully managed vector database that you pay for by usage, with built-in embedding, reranking and a hosted Assistant. Standard has unlimited users, a three-week trial with $300 in credits and a $50 monthly minimum. For steady heavy reads there are Dedicated Read Nodes, billed at a fixed hourly rate that the pricing page doesn't publish. Read the [Pinecone review](https://lowob.com/synapse/tools/pinecone/).

Qdrant. Qdrant is an open-source vector database written in Rust under Apache 2.0, built for fast similarity search with rich payload filtering. You can run it on your own servers or on Qdrant Cloud, which bills hourly for vCPU, memory, storage and backups. The pricing page publishes no rates and sends you to a calculator, and Premium adds SSO and private VPC links behind a minimum spend it doesn't state. With Hybrid Cloud, managed clusters run on your infrastructure. Read the [Qdrant review](https://lowob.com/synapse/tools/qdrant/).

pgvector. pgvector is an open-source Postgres extension, under the PostgreSQL License, that stores embeddings and runs exact or approximate (HNSW, IVFFlat) search inside Postgres. Version 1.0.0 came out on December 8, 2026. Filtered queries used to return too few rows, and the iterative index scans added in 0.8.0 fix that. You had to turn them on until 1.0, which made them the default for HNSW indexes, so check which version your Postgres host runs. Managed Postgres services such as [Supabase](https://lowob.com/synapse/tools/supabase/) include it. Read the [pgvector review](https://lowob.com/synapse/tools/pgvector/).

## Cost at 1 million and 10 million vectors, compared

These are list prices only, checked December 14, 2026, before tax and any negotiated discount. The workload is there as an illustration, so swap in your own.

Assumptions: 1,536-dimension embeddings stored as 32-bit floats (6,144 bytes each), plus 500 bytes of metadata and an 8-byte ID per record. One namespace or table. 1 million queries a month, about 0.4 a second on average. The first load is a one-off.

Pinecone Standard. Pinecone's docs size a record as ID + metadata + dimensions x 4 bytes, and charge a query "1 RU for every 1 GB of namespace size," with a 0.25 RU minimum.

- 1 million vectors: 1,000,000 x (8 + 500 + 6,144) bytes = 6.65 GB. Storage: 6.65 x $0.33 = $2.20. Reads: 6.65 RU a query x 1,000,000 queries = 6.65 million RU, x $16 to $18 per million = $106.40 to $119.70. Total about $109 to $122 a month, above the $50 minimum. Loading the data once costs about 6.65 million write units, or $26.60 to $29.90.
- 10 million vectors: 66.5 GB. Storage: 66.5 x $0.33 = $21.95. Reads: 66.5 RU a query x 1,000,000 = 66.5 million RU, x $16 to $18 = $1,064 to $1,197. Total about $1,086 to $1,219 a month. The one-off load is about $266 to $299.
- Where the minimum stops applying: at 1 million vectors, a query costs 6.65 x $16 / 1,000,000 = about $0.000106, which means the $50 minimum covers roughly ($50 - $2.20) / $0.000106 = about 450,000 queries a month (about 400,000 at $18).

Qdrant. There's no list price to show here because Qdrant's pricing page publishes no cloud rates, so get a calculator quote. Its capacity guide sizes memory as points x replicas x dimensions x bytes per dimension, plus index and about 20% headroom.

- 1 million vectors, one replica: 1,000,000 x 1,536 x 4 bytes = 6.1 GB of vectors in RAM. At 1 byte a dimension, 1.5 GB; at the 4-bit quantization Qdrant's guide uses as its example, 0.77 GB, with the originals on disk. The free cluster (1 GB RAM, 4 GB disk) can't hold the 6.1 GB of originals.
- 10 million vectors, one replica: 61.4 GB of vectors at 4 bytes, 15.4 GB at 1 byte, 7.7 GB at 4-bit. A second replica for high availability doubles each figure.
- Self-hosting Qdrant means there's no license fee, but you pay for servers with that much memory and the people who run them.

pgvector on Supabase. Supabase publishes a sizing table for HNSW indexes at 1,536 dimensions.

- 1 million vectors: the smallest size it lists for 1 million vectors is 2XL (8 dedicated vCPUs, 32 GB, $410 a month), with all 32 GB in use; 4XL (64 GB, $960) is the first with headroom. Bill on 2XL: $25 Pro + $410 - $10 compute credit = $425, plus about 4 GB of disk over the 8 GB included at $0.125 = $0.50, if table and index come to about 12 GB (estimate). About $426 a month; about $976 on 4XL.
- 10 million vectors: Supabase publishes no sizing past 1 million at 1,536 dimensions. Scaling the 2XL figure in a straight line suggests about 320 GB of RAM, more than the largest listed size (16XL, 256 GB, $3,730 a month). In practice that means halfvec, a smaller embedding model or splitting collections across projects, which Supabase's scaling guide recommends. A rough budget with halfvec on 12XL (192 GB, $2,800): $25 + $2,800 - $10, plus disk: about 62 GB of halfvec table and index (estimate), 54 GB over the 8 GB included, x $0.125 = $6.75. About $2,822 a month. That's an estimate to test, not a quote.
- On a Postgres server you already run, pgvector adds no license cost, though the same memory math applies to that server.

| 1,536 dims, 1M queries a month | 1 million vectors | 10 million vectors |
| --- | --- | --- |
| Pinecone Standard | about $109 to $122 a month | about $1,086 to $1,219 a month |
| Qdrant Cloud | Not published (calculator); needs 6.1 GB RAM for vectors, 0.77 GB at 4-bit | Not published (calculator); 61.4 GB RAM for vectors, 7.7 GB at 4-bit |
| pgvector on Supabase | about $426 (2XL) to $976 (4XL) a month | about $2,822 a month, estimate (12XL, halfvec) |
| pgvector on Postgres you already run | No license cost; needs the memory | No license cost; needs the memory |

Table: **lowob** SYNAPSE. Source: Pinecone pricing and docs, Qdrant pricing and capacity planning docs, Supabase pricing and compute sizing docs, December 14, 2026. Illustrative list prices before tax.

What the table shows. At 1 million vectors and modest traffic, Pinecone's managed service is cheaper than buying a dedicated Postgres instance big enough to hold a 1,536-dimension index in memory. pgvector wins on cost when you already have that Postgres server and it has room. On a new server, halving the memory with halfvec only narrows the gap, since the next size down on Supabase, XL, is [$210 a month](https://lowob.com/synapse/tools/supabase/), which makes the bill about $225 ($25 + $210 - $10) before extra disk. That's an estimate, because Supabase's table doesn't size halfvec.

Query volume can turn that around, because Pinecone charges for every read and a Postgres server costs the same however busy it is. At 1 million vectors, Pinecone's bill passes the $426 server at roughly 3.5 to 4 million queries a month (($426 - $2.20) ÷ $106.40 to $119.70 per million queries), which is around 1.3 to 1.5 a second. So if you expect steady traffic above that, test whether the 2XL server keeps up before you pick Pinecone on price.

At 10 million vectors, Pinecone's reads are nearly the whole bill, and how you split the data matters more than anything else. Each query reads the whole namespace's size in RU, so with 100 customer namespaces of 100,000 vectors, a query uses about 0.67 RU and 1 million of them cost $11 to $12. Add $21.95 of storage and you're at about $34, which is under Standard's $50 minimum, so you'd pay $50 where one big namespace costs $1,086 to $1,219. It only works if each search stays inside one customer's data. If you're hosting it yourself, Qdrant's quantization brings memory down by roughly eight times at 4-bit, which is why it's the pick for self-hosting at scale.

Costs no plan page shows. Embedding your corpus is a model bill of its own, and you pay it again if you change models and re-embed. If you keep a separate vector store, the sync pipeline that keeps it in step with your records also takes engineering time every month. Neither one appears on these price lists.

What a team of 20 pays. None of the three charges by seat, but Pinecone Starter allows 2 users and Builder 5, so a team of 20 needs Standard, at $50 a month or more. Qdrant and pgvector bill by resources, not people, and Supabase Pro is $25 a month per organization before compute.

Before you sign or renew, run the tool through the [renewal checker](https://lowob.com/synapse/renewal-checker/), then ask in writing for a renewal cap, the read-unit or resource rates and a committed-use discount.

## Read the full reviews

- [pgvector review 2027](https://lowob.com/synapse/tools/pgvector/)
- [Qdrant review 2027](https://lowob.com/synapse/tools/qdrant/)
- [Pinecone review 2027](https://lowob.com/synapse/tools/pinecone/)
- [Weaviate review 2027](https://lowob.com/synapse/tools/weaviate/), for search that mixes keywords with meaning
- [Supabase review 2027](https://lowob.com/synapse/tools/supabase/), managed Postgres with pgvector
- [The best vector databases for 2027](https://lowob.com/synapse/stack/vector-and-search-databases/)
- [Supermemory review 2027](https://lowob.com/synapse/tools/supermemory/): agent memory and retrieval behind one API, when a raw vector store is more than the job needs

## Where lowob RESEARCH covers this

- [Vector Databases Compared: Pinecone, Weaviate, Qdrant and pgvector](https://lowob.com/research/vector-databases-compared/)
- [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/)
- [Vector Database vs Knowledge Graph](https://lowob.com/research/vector-database-vs-knowledge-graph/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [**lowob** Top Picks for 2027: Data, Memory and Context Tools for AI Agents](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)

## Common questions

### Which is cheapest at 1 million vectors?

It depends on whether you're already paying for Postgres. With 1,536-dimension vectors and 1 million queries a month, Pinecone Standard lists at about $109 to $122 a month, while pgvector on a new Supabase instance sized by Supabase's own table (2XL, 32 GB) is about $426 a month. If you already run a Postgres server with memory to spare, pgvector adds no license cost. Qdrant Cloud doesn't publish rates.

### What does 10 million vectors cost?

On Pinecone Standard it's about $1,086 to $1,219 a month at 1 million queries in one namespace, almost all of it read units, and it can drop to the $50 minimum if you can split the data into 100 namespaces. Supabase publishes no sizing past 1 million 1,536-dimension vectors, but a rough estimate with halfvec on a 12XL instance is about $2,822 a month. Qdrant Cloud is priced through its calculator.

### Does Qdrant publish its prices?

No. Its pricing page says usage is billed hourly for vCPU, memory, storage and backups, but it gives no rates, and you size it through a calculator at cloud.qdrant.io. Premium needs a minimum spend it doesn't state, while the free cluster has 1 GB of RAM and 4 GB of disk.

### Are they open source?

Qdrant is Apache 2.0 and written in Rust. pgvector is released under the PostgreSQL License. Pinecone is a proprietary managed service.

### What does a team of 20 pay?

None of the three prices by seat. Pinecone Starter allows 2 users and Builder 5, so 20 people need Standard, which has unlimited users and a $50 monthly minimum. Qdrant bills by resources. pgvector costs whatever your Postgres costs; Supabase Pro is $25 per organization plus compute.

### When should a team move off pgvector?

Move when recall, p95 latency or memory fail on 100 real queries with your real filters. If the trouble is heavy tenant or permission filters, look at Qdrant, and if you don't want any database to run, look at Pinecone.

Reviews are editorial. Prices are checked on the vendor's own page and dated. List prices before tax, checked December 14, 2026. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this comparison run on your own shortlist and usage? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-compare-pinecone-vs-qdrant-vs-pgvector) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [Pinecone: pricing](https://www.pinecone.io/pricing/), checked December 14, 2026
- [Pinecone docs: understanding cost](https://docs.pinecone.io/guides/manage-cost/understanding-cost), checked December 14, 2026
- [Qdrant: pricing](https://qdrant.tech/pricing/), checked December 14, 2026
- [Qdrant docs: capacity planning](https://qdrant.tech/documentation/capacity-planning/), checked December 14, 2026
- [Qdrant on GitHub](https://github.com/qdrant/qdrant), checked December 14, 2026
- [pgvector on GitHub](https://github.com/pgvector/pgvector), checked December 23, 2026
- [Supabase: pricing](https://supabase.com/pricing), checked December 14, 2026
- [Supabase docs: choosing your compute add-on](https://supabase.com/docs/guides/ai/choosing-compute-addon), checked December 14, 2026
- [Supabase docs: engineering for scale](https://supabase.com/docs/guides/ai/engineering-for-scale), checked December 14, 2026
- [**lowob** RESEARCH: Vector Databases Compared](https://lowob.com/research/vector-databases-compared/)
