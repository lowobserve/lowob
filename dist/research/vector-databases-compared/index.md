# Vector Databases Compared: Pinecone, Weaviate, Qdrant and pgvector

Source: https://lowob.com/research/vector-databases-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Strategy

> Summary: Pinecone, Weaviate, Qdrant and pgvector compared on scale, filtering, hybrid search and price, with a decision tree. Start in the database you already run.

**Pinecone is the most hands-off vector database, Weaviate the strongest at built-in hybrid search, Qdrant the strongest at heavy filtering and self-hosting, and pgvector the right start if you already run Postgres.** Most teams under about 10 million vectors should start in the database they already have, and move only when tests on their own data say so.

**IN SHORT:** A vector database stores embeddings (lists of numbers that capture meaning) and finds the nearest ones fast. All four here do that well enough for most products, and where they differ is who runs it, how filtering and keyword search work, and how you pay. This comparison is based on vendor documentation, GitHub pages and public pricing, with prices and licenses checked December 14, 2026. The tools weren't tested hands-on.

## Key facts

|  |  |
| --- | --- |
| Compared | Pinecone, Weaviate, Qdrant, pgvector |
| Open source | Weaviate (BSD-3-Clause core, written in Go; its repository notes one folder under a commercial license), Qdrant (Apache 2.0, Rust), pgvector (PostgreSQL License, v1.0.0) |
| Managed only | Pinecone |
| Free tiers | Pinecone Starter (2 GB); Weaviate Free (100,000 objects); Qdrant free cluster (1 GB RAM, 4 GB disk) |
| Entry paid plans | Pinecone Builder $20 a month flat, Standard $50 a month minimum, Enterprise $500 a month minimum; Weaviate Flex $45 a month minimum, Premium by prepaid contract |
| pgvector index limit | 2,000 dimensions (vector), 4,000 (halfvec) |
| GitHub stars (November 2026) | Qdrant about 35.4k; pgvector about 23.5k; Weaviate about 16.8k |
| Basis | Vendor pricing pages and licenses checked December 14, 2026; docs and GitHub stars November 28, 2026 |

## Why start in the database you already run?

Because the hard part of retrieval is rarely the vector math. It's keeping embeddings in sync with the source data, applying permissions and filters, and joining results back to the rest of your records. If your product data already lives in Postgres, pgvector lets you handle all of that in one place, so you have one backup, one access model, plain SQL joins and no second vendor.

If you add a dedicated vector database, you're also adding a sync pipeline, a second set of permissions and a second bill. That's worth it once Postgres stops meeting your needs. The rule of thumb here is about 10 million vectors, but treat that as a prompt to test and not a hard line, since the real signal is your own recall and latency numbers with your real filters. For the basics, see [what a vector database is](https://lowob.com/research/what-is-a-vector-database/) and [what embeddings are](https://lowob.com/research/what-are-embeddings/).

If you already know this: the line moves with dimensions and filters more than with row count. A 3,000-dimension model, multi-tenant filters and frequent re-embedding will hit Postgres limits well before a 768-dimension model on a static corpus does.

## Side-by-side comparison

This page doesn't publish speed benchmarks, since vendor benchmarks are run by the vendors and results swing with hardware, dimensions and filters. What the table compares is what each product documents on the four things that decide fit.

|  | Pinecone | Weaviate | Qdrant | pgvector |
| --- | --- | --- | --- | --- |
| **Scale model** | Managed serverless; storage billed per GB; Dedicated Read Nodes for steady high read loads | Open source or managed; up to 1,000 collections on Flex; built-in multi-tenancy | Open source or managed; horizontal sharding and replication; resize without downtime | Scales with your Postgres instance; HNSW or IVFFlat indexes |
| **Filtering** | Metadata or text-match filters narrow candidates before ranking, in one request | Filtering combined with vector and keyword search | Rich JSON payload filters: keyword, full-text, numeric range, geo, with must, should and must_not | SQL `WHERE`; since v0.8.0, iterative index scans stop filtered queries returning too few rows |
| **Hybrid search** | Full-text plus dense in one index on all plans; or client-side fusion with RRF | BM25 keyword plus vector, natively | Sparse plus dense vectors, fused with RRF or DBSF | Postgres full-text search plus pgvector, merged with RRF or a cross-encoder |
| **Built-in embedding** | Yes (integrated embedding) | Yes (vectorizer modules for OpenAI, Cohere, Hugging Face, Google); $0.025 to $0.065 per million tokens on cloud | Free cloud inference on selected models | No; bring your own vectors |
| **Cost** | Free Starter; Builder $20/month; Standard $50/month minimum, $0.33/GB/month storage, $16 to $18 per million read units | Free tier; Flex from $45/month, from $0.00465 per million vector dimensions and $0.12/GiB storage; Premium by prepaid contract, from $0.003875 per million dimensions on shared cloud | Free 1 GB cluster; Standard billed hourly on vCPU, memory and storage (rates via calculator); Premium has an unstated minimum | Free extension; you pay for the Postgres instance |
| **License** | Proprietary | BSD-3-Clause core; one folder under a commercial license, and enterprise features need a license key | Apache 2.0 | PostgreSQL License |

If you've worked with these before, there are two details you'll care about. First, pgvector's approximate indexes apply `WHERE` filters after the index scan, so a narrow filter used to return fewer results than you asked for. Iterative index scans, added in 0.8.0, fix that, and from version 1.0 they're on by default for HNSW indexes. On an older version, or with IVFFlat, you have to turn them on. Second, Pinecone's docs note that a legacy index converted to its document search can't run a combined dense and sparse query in one request, because a document search ranks by one scoring type per request. So check which index type you're on before you plan hybrid search.

## Which one should you pick?

Start with Postgres, and move only for a reason you can name. The decision tree and the table under it give the reasons that count.

![Decision tree for choosing between pgvector, Pinecone, Weaviate and Qdrant](https://lowob.com/research/vector-databases-compared/lowob-vector-database-decision-tree.svg)

| If this is you | Pick | Why |
| --- | --- | --- |
| You run Postgres, under about 10 million vectors, recall and latency fine | **pgvector** | One database, SQL joins and filters, no new vendor |
| No one on the team wants to run a database | **Pinecone** | Fully managed, usage-priced, free and $20 tiers to start |
| Search mixes keywords (product codes, names) with meaning | **Weaviate** | Native BM25 plus vector hybrid, built-in embedding modules |
| Heavy filtering by tenant, region, permissions or price | **Qdrant** | Rich payload filters, sparse plus dense fusion, Apache 2.0 for self-hosting |
| Strict data residency or you must self-host | **Qdrant or Weaviate** | Both open source with managed and private options. If you already run Postgres, pgvector can be self-hosted too |

The deeper question is whether you need vectors at all, or a graph of how your entities relate. See [vector database vs knowledge graph](https://lowob.com/research/vector-database-vs-knowledge-graph/).

## What does it cost at 1 million and 10 million vectors?

**Worked example (illustrative numbers, storage and minimums only):** 1,536-dimension embeddings stored as 32-bit floats take 6,144 bytes each, so 1 million vectors are about 6 GB of raw vectors and 10 million about 61 GB, before indexes and metadata.

|  | 1 million vectors (about 6 GB) | 10 million vectors (about 61 GB) |
| --- | --- | --- |
| Pinecone Standard | Storage about $2 a month at $0.33/GB. The $50 minimum sets the bill below roughly 400,000 to 450,000 queries a month; at 1 million queries and about 6.7 read units each, the list cost is about $109 to $122 | Storage about $20 a month; reads at $16 to $18 per million read units decide the bill. At 1 million queries a month, about $1,086 to $1,219 in total |
| Weaviate Flex | 1,536 million dimensions at a "from" rate of $0.00465 per million is about $7, so the $45 minimum applies | 15,360 million dimensions is about $71 at the "from" rate, plus storage |
| Qdrant Standard | Size a cluster in the calculator; the free 1 GB RAM tier won't hold it uncompressed | Size in the calculator; quantization reduces memory |
| pgvector | No added license cost on a Postgres server with memory to spare. On a new instance, Supabase's sizing table puts this on a 2XL (32 GB), about $426 a month | A bigger instance, or `halfvec` to roughly halve vector storage. On a new Supabase server with `halfvec`, about $2,822 a month by **lowob**'s estimate |

At 1 million vectors, storage is close to free on the managed services, so minimums decide the bill until queries pass a few hundred thousand a month. If you have five users or fewer, Pinecone Builder is the cheapest paid plan here with a published price, at $20 a month flat, and its 2 million read units cover about 300,000 queries at this size. pgvector is the cheapest only where you've already paid for the Postgres memory. At 10 million, query volume and memory decide it, and the gap gets wide enough to matter. The arithmetic behind the 10 million figures is in [Pinecone vs Qdrant vs pgvector](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/). Whichever way it comes out, add the engineering time it takes to keep a second database in sync, because none of these prices include it.

## How they compare

Each tool was judged on five things, which are fit for a team under 10 million vectors, filtering, hybrid search, operational effort and pricing clarity. The judgments are based on vendor documentation, GitHub pages and public pricing as of December 14, 2026.

| Tool | Best for | Why |
| --- | --- | --- |
| pgvector | Teams already on Postgres | No new system, SQL filters and joins, iterative scans fixed the filtering gap; you tune it yourself |
| Pinecone | Teams that want no database ops | Fully managed with clear published rates; proprietary, and reads add up at scale |
| Weaviate | Hybrid keyword and semantic search | Native BM25 hybrid, embedding modules, open source; rates are "from" prices that vary by region and compression |
| Qdrant | Filter-heavy and self-hosted workloads | Rich filters, Apache 2.0, strong quantization; cloud unit rates not published on the pricing page |

## How to test it

These haven't been benchmarked here. This is the test to run before moving off Postgres:

1. Take 100 real queries from your logs, with the filters users actually apply.
2. Label the right answers for each, or use an exact (brute-force) search as the reference.
3. Measure recall at 10 and p95 latency in pgvector with an HNSW index and iterative scans on.
4. Run the same queries in one dedicated database on a free or trial tier.
5. Add your heaviest filter (one tenant, one region) and measure again. This is where differences show.
6. Price both at your expected query volume for a year, including the sync pipeline's engineering time.

## What lowob would do

1. Count your vectors and dimensions today, and estimate them in 12 months.
2. If you run Postgres, install pgvector, build an HNSW index and, on versions before 1.0, turn on iterative scans.
3. Run the six-step test above with your real filters.
4. Only if recall, latency or memory fail, trial the dedicated database the decision tree points to.
5. Keep embeddings reproducible: store the model name and version next to every vector, so you can re-embed and switch later.

## Common questions

### Pinecone vs Weaviate: which is better?

Go with Pinecone if you want a fully managed service with no clusters to run and pricing that starts at $20 a month flat on Builder or a $50 monthly minimum on Standard. Go with Weaviate if you want an open-source core (BSD-3-Clause) with a managed option, built-in BM25 plus vector hybrid search and embedding modules, from $45 a month on Flex.

### pgvector vs Pinecone: when should I switch?

Stay on pgvector while your queries return the right results fast enough on your own data, which for many teams covers millions of vectors. Consider Pinecone or another dedicated database when index builds, memory or filtered-query recall start to hurt, or when you don't want to tune Postgres.

### What is the best vector database?

There isn't one best. If you already run Postgres, pgvector is the best start, while Pinecone is the least operational work, Weaviate is strong for hybrid search with built-in embedding, and Qdrant is strong for heavy filtering and self-hosting.

### Is pgvector good enough for production?

For many teams, yes. It supports HNSW and IVFFlat indexes, and since version 0.8.0 its iterative index scans fix the problem of filtered queries returning too few rows. Test recall and latency with your real filters before you commit.

### Which vector databases are open source?

Qdrant (Apache 2.0) and pgvector (PostgreSQL License) are open source. Weaviate's core is BSD-3-Clause, and its repository notes one folder under a commercial license with enterprise features behind a license key. Pinecone is a proprietary managed service.

### Do vector databases support hybrid search?

All four can. Weaviate combines BM25 keyword and vector search natively. Qdrant fuses sparse and dense results with RRF or DBSF. Pinecone supports full-text plus dense search on all plans. pgvector pairs with Postgres full-text search, merged with reciprocal rank fusion.

### How much does a vector database cost?

At 1 million vectors, roughly $20 to $120 a month on Pinecone or Weaviate, depending on query volume. Pinecone Builder is $20 flat, with 10 GB and 2 million read units. Pinecone and Weaviate both have free tiers; Pinecone Standard has a $50 monthly minimum with storage at $0.33 per GB, and Weaviate Flex starts at $45 a month. Qdrant prices by cluster size through its calculator. pgvector adds no license cost, but a new 32 GB Postgres instance for 1 million 1,536-dimension vectors runs about $426 a month on Supabase.

### What's the maximum dimension pgvector can index?

2,000 dimensions for the standard vector type, 4,000 for halfvec, 64,000 for bit and 1,000 non-zero elements for sparsevec. If your embedding model outputs between 2,000 and 4,000 dimensions, index it as halfvec. Above 4,000, [pgvector's documentation](https://github.com/pgvector/pgvector) points to binary quantization, which indexes up to 64,000 dimensions, or to indexing part of the vector if your model supports it.

## Next move

This week, run 100 real queries with their filters against pgvector and write down recall and p95 latency. If both are fine, you're done. For the wider picture, read [what a vector database is](https://lowob.com/research/what-is-a-vector-database/) and [vector database vs knowledge graph](https://lowob.com/research/vector-database-vs-knowledge-graph/). Costs with the arithmetic are in [Pinecone vs Qdrant vs pgvector](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/), and the full reviews cover [Pinecone](https://lowob.com/synapse/tools/pinecone/), [Weaviate](https://lowob.com/synapse/tools/weaviate/), [Qdrant](https://lowob.com/synapse/tools/qdrant/) and [pgvector](https://lowob.com/synapse/tools/pgvector/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Pinecone: pricing](https://www.pinecone.io/pricing/)
- [Pinecone docs: hybrid search](https://docs.pinecone.io/guides/search/hybrid-search)
- [Weaviate: pricing](https://weaviate.io/pricing)
- [Weaviate on GitHub](https://github.com/weaviate/weaviate)
- [Qdrant: pricing](https://qdrant.tech/pricing/)
- [Qdrant on GitHub](https://github.com/qdrant/qdrant)
- [pgvector on GitHub](https://github.com/pgvector/pgvector)
- [Supabase docs: choosing your compute add-on for vector workloads (checked December 14, 2026)](https://supabase.com/docs/guides/ai/choosing-compute-addon)

*Prices and licenses checked December 14, 2026; other details November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Vector Databases Compared: Pinecone, Weaviate, Qdrant and pgvector. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/vector-databases-compared/](https://lowob.com/research/vector-databases-compared/)

BibTeX

```
@online{lowob2026vectordatabasescompared,
  author  = {{lowob RESEARCH}},
  title   = {Vector Databases Compared: Pinecone, Weaviate, Qdrant and pgvector},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-28},
  url     = {https://lowob.com/research/vector-databases-compared/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

Dec 14, 2026: Weaviate Premium, licenses and the 1 million vector cost rows corrected; prices rechecked.

- December 23, 2026: Added monthly costs at 10 million vectors and where Pinecone's $20 Builder plan is the cheaper option.
- December 23, 2026: Updated pgvector to version 1.0.0, which turns on iterative scans by default for HNSW indexes.
- December 23, 2026: Corrected the pgvector advice for embeddings above 4,000 dimensions.
- Nov 29, 2026: First published.
