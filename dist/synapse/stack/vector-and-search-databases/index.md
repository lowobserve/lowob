# The Best Vector Databases for 2027

Source: https://lowob.com/synapse/stack/vector-and-search-databases/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: pgvector is the top vector database pick for 2027 if you run Postgres, and Qdrant is the open-source pick. 12 compared, with costs at 1 million vectors.

Start with pgvector if you already run Postgres, because it's a free extension and it's **lowob**'s top pick. Qdrant is the open-source pick when you need a dedicated database, with a free cloud node or free self-hosting. If you'd rather not run anything, Pinecone is free up to 2 GB and then $20 a month on Builder. Prices were checked December 13 and 14, 2026.

**12 tools compared.** **lowob** picks: pgvector (top pick) and Qdrant (open-source pick).

## lowob picks

- [**pgvector**](https://lowob.com/synapse/tools/pgvector/) (top pick). Vectors in the Postgres you already run. [Read the review](https://lowob.com/synapse/tools/pgvector/).
- [**Qdrant**](https://lowob.com/synapse/tools/qdrant/) (open-source pick). Fast vector search you can host. [Read the review](https://lowob.com/synapse/tools/qdrant/).

## How to choose

- Start with the database you already run. pgvector adds vectors to Postgres, MongoDB Atlas Vector Search does the same for MongoDB, and Elasticsearch covers teams already on Elastic.
- The next call is managed or self-hosted. Pinecone is fully managed with minimal operations, while Qdrant, Weaviate and Milvus (Zilliz) are open source if you'd rather host.
- Scale and cost pull in different directions. Chroma suits prototypes and small apps, turbopuffer keeps large workloads cheap on object storage, and Vespa handles large-scale ranking at the price of complexity.
- One entry is a different kind of product. Voyage AI, which MongoDB owns, makes embeddings and rerankers that you use alongside a database.

**What to check:** Load a real sample of your documents, run twenty real queries and judge the top five results by hand before you look at any speed numbers.

**Who can skip it:** If you have a few hundred documents that a keyword search or a model's context window can handle, a vector database is extra work for no gain.

**When free stops being free:** pgvector costs nothing as long as your Postgres server has memory to spare, and vectors use a lot of it. At 1 million vectors of 1,536 dimensions, a new Supabase server sized for them runs about $426 a month, while Pinecone Standard lists at about $109 to $122 for the same vectors with 1 million queries. So the order flips depending on where you start. If the server is already there with room on it, use pgvector, and if you'd be buying one just to hold vectors, price Pinecone first. Qdrant doesn't publish its cloud rates, so you'd size a node in its calculator. The arithmetic is in [Pinecone vs Qdrant vs pgvector](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/).

## All 12 vector and search databases

| Tool | What it is | Best for |
| --- | --- | --- |
| **[Pinecone](https://lowob.com/synapse/tools/pinecone/)** Free tier  [pinecone.io](https://pinecone.io) | Managed vector database | A fully managed vector database with minimal operations. Easy start. |
| **[Weaviate](https://lowob.com/synapse/tools/weaviate/)** Free tier, Open source  [weaviate.io](https://weaviate.io) | Open-source vector DB with hybrid search | Open-source vector search with hybrid search built in. Self-host or cloud. |
| **[Qdrant](https://lowob.com/synapse/tools/qdrant/)** Free tier, Open source  [qdrant.tech](https://qdrant.tech) | Open-source vector search in Rust | Fast open-source vector search. Efficient and popular. |
| **Chroma** Free tier, Open source  [trychroma.com](https://trychroma.com) | Open-source embedding store | Simple embedding storage for prototypes and small apps. Open source. |
| **Milvus (Zilliz)** Free tier, Open source  [zilliz.com](https://zilliz.com) | Open-source vector DB at scale | Very large vector workloads. Open source with a managed cloud. |
| **[pgvector](https://lowob.com/synapse/tools/pgvector/)** Open source  [github.com/pgvector/pgvector](https://github.com/pgvector/pgvector) | Vectors inside Postgres | Adding vectors to Postgres you already run. Simplest path for most teams. |
| **turbopuffer** [turbopuffer.com](https://turbopuffer.com) | Low-cost vector search on object storage | Cheap vector search at large scale on object storage. Cost-efficient. |
| **LanceDB** Free tier, Open source  [lancedb.com](https://lancedb.com) | Embedded multimodal vector DB | Embedded, multimodal vector storage. Open source. |
| **Elasticsearch** Free tier, Open source  [elastic.co](https://elastic.co) | Search with vectors; bought Jina AI (2025) | Teams already on Elastic adding vector and hybrid search. Mature search engine. |
| **Vespa** Free tier, Open source  [vespa.ai](https://vespa.ai) | Search and ranking engine | Large-scale search and ranking with custom logic. Powerful, complex. |
| **MongoDB Atlas Vector Search** Free tier  [mongodb.com](https://mongodb.com) | Vectors in MongoDB | Teams on MongoDB adding vectors without a new database. Convenient. |
| **Voyage AI** Changed hands: MongoDB (2025)  Free tier  [voyageai.com](https://voyageai.com) | Embeddings and rerankers | High-quality embeddings and rerankers. Owned by MongoDB. |

- [**Pinecone vs Qdrant vs pgvector**](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/): Go with pgvector if Postgres already runs with memory to spare, move to Qdrant when you outgrow it or if you must self-host with heavy filters, and pick Pinecone when nobody should run a database.

## More of the 2027 stack

Also in data, memory and context: [warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/), [semantic and context layer](https://lowob.com/synapse/stack/semantic-and-context-layer/), [agent memory](https://lowob.com/synapse/stack/agent-memory/), [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/), [enterprise search and brain products](https://lowob.com/synapse/stack/enterprise-search-and-brain-products/). Or answer ten questions in the [stack builder](https://lowob.com/synapse/builder/).

Every pick here also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Vector%20Databases). Reviews are editorial. Prices are checked on the vendor's own page and dated.

## Common questions

**Where should I start with vector and search databases?** If you already run Postgres, add pgvector and see how far it goes, since that is the simplest path for most teams. Move to a dedicated engine such as Qdrant when search quality or volume outgrows it.

**Which vector and search databases have a free tier?** Pinecone, Weaviate, Qdrant, Chroma, Milvus (Zilliz), LanceDB, Elasticsearch, Vespa, MongoDB Atlas Vector Search and Voyage AI have a free tier. pgvector has no plans at all, since it's a free extension and you only pay for the Postgres it runs on.

**Which vector and search databases are open source?** The open source options are Weaviate, Qdrant, Chroma, Milvus (Zilliz), pgvector, LanceDB, Elasticsearch and Vespa.

**How does lowob choose its picks?** **lowob** only picks a database that has a named owner, full export in an open format, respect for your permissions, a log of what it did, support for open standards such as MCP, and a cost you can cap. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want help choosing and connecting these? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=stack-vector-and-search-databases). It starts with a free one-hour consultation.

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
