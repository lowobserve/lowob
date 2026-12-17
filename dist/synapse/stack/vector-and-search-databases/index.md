# The Best Vector Databases for 2027

Source: https://lowob.com/synapse/stack/vector-and-search-databases/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: Compare 12 vector and search databases for 2027, including pgvector and Qdrant. See when Postgres is enough, which are open source and how to test retrieval.

**12 tools compared.** **lowob** picks: pgvector (top pick); Qdrant (open-source pick).

## lowob picks

* [**pgvector**](https://lowob.com/synapse/tools/pgvector/) (top pick). Vectors in the Postgres you already run. [Read the review](https://lowob.com/synapse/tools/pgvector/).
* [**Qdrant**](https://lowob.com/synapse/tools/qdrant/) (open-source pick). Fast vector search you can host. [Read the review](https://lowob.com/synapse/tools/qdrant/).

## How to choose

* Look at the database you already run. pgvector adds vectors to Postgres, MongoDB Atlas Vector Search does the same for MongoDB, and Elasticsearch covers teams already on Elastic.
* Managed or self-hosted is the next call. Pinecone is fully managed with minimal operations, and Qdrant, Weaviate and Milvus (Zilliz) are open source if you would rather host.
* Scale and cost pull in different directions. Chroma suits prototypes and small apps, turbopuffer keeps large workloads cheap on object storage, and Vespa handles large-scale ranking at the price of complexity.
* One entry is a different kind of product. Voyage AI makes embeddings and rerankers, which you use alongside a database, and it is owned by MongoDB.

**What to check:** Load a real sample of your documents, run twenty real queries, and judge the top five results by hand before looking at any speed numbers.

**Who can skip it:** With a few hundred documents that a keyword search or a model's context window can handle, a vector database is extra work for no gain.

## All 12 vector and search databases

| Tool | What it is | Best for |
| --- | --- | --- |
| **[Pinecone](https://lowob.com/synapse/tools/pinecone/)** Free tier [pinecone.io](https://pinecone.io) | Managed vector database | A fully managed vector database with minimal operations. Easy start. |
| **[Weaviate](https://lowob.com/synapse/tools/weaviate/)** Free tier, Open source [weaviate.io](https://weaviate.io) | Open-source vector DB with hybrid search | Open-source vector search with hybrid search built in. Self-host or cloud. |
| **[Qdrant](https://lowob.com/synapse/tools/qdrant/)** Free tier, Open source [qdrant.tech](https://qdrant.tech) | Open-source vector search in Rust | Fast open-source vector search. Efficient and popular. |
| **Chroma** Free tier, Open source [trychroma.com](https://trychroma.com) | Open-source embedding store | Simple embedding storage for prototypes and small apps. Open source. |
| **Milvus (Zilliz)** Free tier, Open source [zilliz.com](https://zilliz.com) | Open-source vector DB at scale | Very large vector workloads. Open source with a managed cloud. |
| **[pgvector](https://lowob.com/synapse/tools/pgvector/)** Open source [github.com/pgvector/pgvector](https://github.com/pgvector/pgvector) | Vectors inside Postgres | Adding vectors to Postgres you already run. Simplest path for most teams. |
| **turbopuffer** [turbopuffer.com](https://turbopuffer.com) | Low-cost vector search on object storage | Cheap vector search at large scale on object storage. Cost-efficient. |
| **LanceDB** Free tier, Open source [lancedb.com](https://lancedb.com) | Embedded multimodal vector DB | Embedded, multimodal vector storage. Open source. |
| **Elasticsearch** Free tier, Open source [elastic.co](https://elastic.co) | Search with vectors; bought Jina AI (2025) | Teams already on Elastic adding vector and hybrid search. Mature search engine. |
| **Vespa** Free tier, Open source [vespa.ai](https://vespa.ai) | Search and ranking engine | Large-scale search and ranking with custom logic. Powerful, complex. |
| **MongoDB Atlas Vector Search** Free tier [mongodb.com](https://mongodb.com) | Vectors in MongoDB | Teams on MongoDB adding vectors without a new database. Convenient. |
| **Voyage AI** Changed hands: MongoDB (2025) Free tier [voyageai.com](https://voyageai.com) | Embeddings and rerankers | High-quality embeddings and rerankers. Owned by MongoDB. |

* [**Pinecone vs Qdrant vs pgvector**](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/): pgvector if Postgres already runs with memory to spare; Qdrant when you outgrow it or must self-host with heavy filters; Pinecone when nobody should run a database.

## More of the 2027 stack

Also in data, memory and context: [warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/), [semantic and context layer](https://lowob.com/synapse/stack/semantic-and-context-layer/), [agent memory](https://lowob.com/synapse/stack/agent-memory/), [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/), [enterprise search and brain products](https://lowob.com/synapse/stack/enterprise-search-and-brain-products/). Or answer ten questions in the [stack builder](https://lowob.com/synapse/builder/).

Every pick here also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=Vector%20Databases&source=synapse-directory). Reviews are editorial. Prices are checked on the vendor's own page and dated.

## Common questions

**Where should I start with vector and search databases?** If you already run Postgres, add pgvector and see how far it goes, since that is the simplest path for most teams. Move to a dedicated engine such as Qdrant when search quality or volume outgrows it.

**Which vector and search databases have a free tier?** Pinecone, Weaviate, Qdrant, Chroma, Milvus (Zilliz), LanceDB, Elasticsearch, Vespa, MongoDB Atlas Vector Search, Voyage AI.

**Which vector and search databases are open source?** Weaviate, Qdrant, Chroma, Milvus (Zilliz), pgvector, LanceDB, Elasticsearch, Vespa.

**How does lowob choose its picks?** Every pick needs a named owner, full export in an open format, respect for your permissions, a log of what it did, support for open standards such as MCP, and a cost you can cap. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want help choosing and connecting these? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=stack-vector-and-search-databases). It starts with a free one-hour consultation.

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser.

[Build my stack →](https://lowob.com/synapse/stack/)

[The 2027 stack](https://lowob.com/synapse/stack/)

## Content List

1. [lowob picks](#our-picks)
2. [How to choose](#how-to-choose)
3. [All tools](#all-tools)
4. [More of the stack](#related)
5. [Common questions](#common-questions)
