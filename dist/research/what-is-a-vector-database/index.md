# What Is a Vector Database?

Source: https://lowob.com/research/what-is-a-vector-database/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-06-18
Updated: 2026-12-23
Function: Strategy

> Summary: A vector database stores data as embeddings and finds items by similarity of meaning. How it works, whether you need one and how to evaluate the options.

A vector database stores data as embeddings, lists of numbers that capture meaning, and finds the items whose meaning is closest to a query. This lets an AI system find a proposal about "customer churn" when the user asked about "clients leaving", even though the words differ. It is the usual index behind retrieval-augmented generation. Vector search is now a feature in many standard databases, so if you're a mid-size firm you'll rarely need a new product, and the question is usually which of your existing systems to switch it on in.

## What a vector database means

Traditional databases find records by exact values, like a customer ID, a date or a word, and that fails when people describe the same thing in different words. An embedding model solves this by converting a piece of text into a vector, a long list of numbers, so that texts with similar meaning have vectors close together.

A vector database stores those vectors and answers one main question quickly: which stored items are nearest to this query vector. Common distance measures include cosine distance, Euclidean distance and inner product. The results are then passed to a language model, as in retrieval-augmented generation, or shown directly as search results.

| A vector database is | A vector database is not |
| --- | --- |
| An index for finding items by similarity of meaning | A system of record for customers or deals |
| Usually the retrieval layer behind RAG | The AI model that writes answers |
| Usually approximate, trading some recall for speed | A guarantee that the best match is returned |
| Often a feature of an existing database | Necessarily a separate product to buy |

## How it works

Comparing a query against every stored vector is exact, but it's slow at scale, so most systems use approximate nearest neighbor (ANN) indexes. The best known is HNSW, Hierarchical Navigable Small World graphs, introduced by Malkov and Yashunin in 2016. It builds layered graphs of connected points, so a search starts with long jumps across the top layer and narrows down through the lower ones.

You can see the trade-offs plainly in pgvector, an extension for Postgres. By default it performs exact search, with perfect recall. If you add an HNSW index you get a better balance of speed and recall, but it takes longer to build and uses more memory, while an IVFFlat index builds faster and uses less memory but queries less efficiently. Its documentation warns that results may change after an approximate index is added.

The market has two camps. Forrester's 2024 Wave distinguished native vector databases, purpose-built for vector workloads, from multi-model databases adding vector capabilities to existing engines. Native products had the head start and established vendors were catching up. By late 2025, commentary in VentureBeat described vector search as a "checkbox feature" in cloud data platforms rather than a standalone advantage.

## Do you need one: how to evaluate

You probably don't need a separate vector database if your firm has 20 to 500 people. You may well want vector search, once you have more documents than fit in a prompt, and that's usually a feature you can turn on. When your documents already live in Postgres or a cloud platform that offers vector search, start there.

| Situation | Sensible choice |
| --- | --- |
| Under about 200,000 tokens (roughly 500 pages) of reference material | Possibly no index at all; place it in the prompt |
| Documents already in Postgres or a cloud data platform | Turn on its vector feature, such as pgvector |
| Your AI assistant or CRM offers built-in document search | Use the vendor's own index before you build one |
| Millions of items, strict latency needs, dedicated team | Evaluate a native vector database |

Before you turn on pgvector, check two numbers. The first is how long your embedding model's vectors are. pgvector can index a standard vector of up to 2,000 dimensions, and a half-precision one (halfvec) of up to 4,000, so a 3,072-dimension model needs halfvec if you want an index. The second is size. A standard vector takes 4 bytes per dimension plus 8 ([pgvector](https://pgxn.org/dist/vector)), so at 1,536 dimensions 100,000 chunks come to about 0.6 GB and a million to about 6.2 GB, before the index. The 100,000 fit on many servers you already run. For the million, **lowob**'s [December 2026 price comparison](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/) puts a new Supabase instance at about $426 a month, against about $109 to $122 for Pinecone Standard with a million queries. So "turn on the feature you have" is good advice while the server has memory to spare, and worth pricing again once you'd have to buy a bigger one.

Three mistakes come up again and again. The first is relying on similarity alone, because similarity search returns near-misses, so a query for one error code can return a neighboring one. Practitioners now pair vectors with keyword search, metadata filters and reranking, an approach Anthropic's retrieval research also supports. The second is indexing everything, where duplicate and outdated documents sit close together in vector space and crowd out the current version. The third is treating the index as memory. A vector database finds similar text, but it doesn't know which proposal was approved, who owns the account or what was decided.

In **lowob**'s model, the vector index sits in the wiring stage, where it helps the right material reach the model. Your record of decisions, with reason, owner and status, belongs in a system you own, and the index should point to it rather than replace it.

## What lowob would do

- **Use it where the wording varies.** Embeddings let search match "clients leaving" to "customer churn".
- **Expect the odd miss.** Fast indexes such as HNSW trade some recall for speed.
- **Check what you already have.** Vector search is usually a feature now, so look at your existing database before buying a new one.
- **Pair it with keywords and filters.** Hybrid search avoids near-miss answers.

## Common questions

### What is a vector database used for?

Mainly for finding items by similarity of meaning, most often as the retrieval layer that supplies an AI model with relevant documents in retrieval-augmented generation.

### Do I need a vector database for RAG?

Not always a separate one, since many existing databases, including Postgres with pgvector, offer vector search. And if your knowledge base is small, you can sometimes skip retrieval entirely.

### What is the difference between a vector database and a traditional database?

A traditional database matches exact values. A vector database stores embeddings and returns the items nearest in meaning, usually by approximate search.

### What is HNSW?

Hierarchical Navigable Small World, a graph-based index for fast approximate nearest neighbor search, introduced in 2016 and used by many vector databases.

## Sources and notes

- [Malkov and Yashunin, HNSW paper, arXiv 1603.09320](https://arxiv.org/abs/1603.09320v2), March 2016. Academic paper.
- [pgvector on PGXN](https://pgxn.org/dist/vector), open-source extension documentation, version 1.0.0 (December 8, 2026), checked December 23, 2026.
- [Forrester, Unleashing the first Forrester Wave for vector databases](https://www.forrester.com/blogs/unleashing-the-first-forrester-wave-for-vector-databases), October 1, 2024. Analyst evaluation; full report is paywalled.
- [VentureBeat, From shiny object to sober reality: the vector database story, two years later](https://venturebeat.com/infrastructure/from-shiny-object-to-sober-reality-the-vector-database-story-two-years-later), November 16, 2025. Opinion piece by a practitioner.
- [Anthropic, Introducing Contextual Retrieval](https://anthropic.com/research/contextual-retrieval), September 19, 2024. Vendor research; source of the 200,000-token threshold.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Vector Database?. **lowob**. Published June 18, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-a-vector-database/](https://lowob.com/research/what-is-a-vector-database/)

BibTeX

```
@online{lowob2026whatisavectordatabase,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Vector Database?},
  organization = {lowob},
  date    = {2026-06-18},
  urldate = {2026-06-18},
  url     = {https://lowob.com/research/what-is-a-vector-database/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Updated the pgvector version, narrowed the advice on who needs vector search, and added index limits, storage sizes and a cost comparison.
- Jun 18, 2026: First published.

## Next move

Check whether the database or platform that already holds your documents offers vector search, and if it does, run a pilot there on one set of documents before you evaluate any new product.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
