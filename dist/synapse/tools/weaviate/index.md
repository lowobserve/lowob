# Weaviate Review (2027)

Source: https://lowob.com/synapse/tools/weaviate/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Weaviate review for 2027: free tier, Flex from a $45 monthly minimum, Premium by contract, per-dimension and storage rates, hybrid search and who it fits.

Weaviate Cloud is free for up to 100,000 objects and then costs from $45 a month on Flex, checked December 23, 2026. It's an open-source vector database with keyword and vector hybrid search built in, and you can host it yourself for free.

**Verdict:** If your search has to match exact keywords and meaning together, Weaviate is the open-source vector database to choose. If you're already on Postgres, test pgvector first, and know that SSO means paying for Premium.

**lowob take:** When your search needs hybrid matching, this is the open-source option **lowob** points to, even though it isn't one of the two category picks. Flex starts at $45 a month, and with a million 1,536-dimension vectors at the "from" rates it's that minimum that sets your bill and not your usage.

## Key facts

| Category | [Open-source vector database with hybrid search](https://lowob.com/synapse/stack/vector-and-search-databases/) |
| --- | --- |
| **lowob** verdict | Not a pick; the hybrid-search option when queries mix product codes or names with meaning |
| Best for | Teams whose search mixes keywords with meaning and who want a self-host exit. |
| Pricing | Free: 100,000 objects, 1 collection; Flex from $45 a month; Premium by prepaid contract. Checked Dec 23, 2026. |
| What sets the bill | Vector dimensions and storage, against a $45 monthly minimum on Flex |
| Watch out for | Unit rates are "from" prices that vary by index type, compression and region, and backups bill on top of the minimum. |
| Notes | Free tier, Open source |
| Website | [weaviate.io](https://weaviate.io) |
| Last reviewed | Dec 14, 2026 |

## Weaviate pricing in 2027

Prices below come from [Weaviate's pricing page](https://weaviate.io/pricing), checked December 23, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Free | $0 | Not stated | 100,000 objects, 1 GB memory, 10 GB disk, 1 collection, up to 3 tenants; shared AWS, 2 regions; best effort, no backups |
| Flex | From $45 per month | Monthly, pay as you go, no commitment | From $0.00465 per 1M vector dimensions and $0.12/GiB storage; backups from $0.03036/GiB; 1,000 collections; 99.5% availability |
| Premium (Shared) | Contact sales | Prepaid contract | From $0.003875 per 1M dimensions and $0.10/GiB; 30-day backups; 99.9%; SSO/SAML; phone and Slack support |
| Premium (Dedicated) | Contact sales | Prepaid contract | From $0.002718 per 1M dimensions and $0.33/GiB; 99.95%; HIPAA (on AWS), AWS PrivateLink, AWS, GCP and Azure in about 40 regions |

**Free option:** Free: 100,000 objects, 1 GB of memory, 10 GB of disk and one collection, with no credit card. The open-source database is free to self-host.

**Worked cost (1 million vectors):** You'd start at about $45 a month, which is the Flex minimum, and seats don't add to it. At the "from" rates, 1 million 1,536-dimension vectors are 1,536 million dimensions, or about $7.14 at $0.00465 per million, plus about 5.7 GiB of raw vectors at $0.12, or about $0.69. That's well under $45, so you pay the minimum, plus backups. At those rates you'd need about 5.7 million vectors that size before usage passes $45.

**Minimum:** Flex $45 a month, covering vector dimensions and storage. Premium is a prepaid contract; its minimum isn't published.

**Costs to watch:** Backups are billed on top of the Flex minimum, and vector-dimension rates vary by index type, compression and region. Data transfer is free "for a limited promotional period" and may be charged later with advance notice. The Query Agent's paid plan is $30 per organization a month with 4,000 requests, then usage, and Weaviate Embeddings cost $0.025 to $0.065 per million tokens depending on the model.

**Who it fits:** It's for teams that need native keyword plus vector search and want an open-source exit. Teams already on Postgres should try pgvector before this, and you'll need Premium if you need SSO.

**Before signing, ask** for a renewal cap, the exact dimension rate for your region and compression, and the data-transfer terms, in writing.

## What Weaviate is

Weaviate is an open-source vector database that stores objects, metadata and vectors together. Its hybrid search runs a vector search and a BM25F keyword search and then fuses the two result sets, with an alpha setting that tilts the balance, and relative score fusion has been the default since version 1.24. It can also create vectors for you through built-in vector generation, including Weaviate's own Embeddings service, and the Query Agent answers natural-language questions over your collections.

The core repository is BSD-3-Clause, but its README notes that one folder is under a commercial license and that enterprise features need a license key, so check which features you plan to self-host. Weaviate Cloud comes in shared and dedicated forms, and the company says Enterprise can "run securely in our cloud or yours."

## Where it sits in lowob's picks

It isn't one of the two picks for vector and search databases, where [pgvector](https://lowob.com/synapse/tools/pgvector/) is the top pick and [Qdrant](https://lowob.com/synapse/tools/qdrant/) the open-source pick. The [vector databases comparison](https://lowob.com/research/vector-databases-compared/) does recommend it when search mixes keywords with meaning, though its rates are harder to compare since they're "from" prices that vary by region and compression. And because the core is open source, you can run it yourself if you leave the cloud, which you can't do with Pinecone.

## Alternatives to Weaviate

- [**pgvector**](https://lowob.com/synapse/tools/pgvector/): The top pick for vector search, and a good place to start if you're adding it for the first time.
- [**Qdrant**](https://lowob.com/synapse/tools/qdrant/): The open-source pick for self-hosted vector search, for teams that have outgrown it in Postgres.
- [**Pinecone**](https://lowob.com/synapse/tools/pinecone/): Best for a fully managed vector database with minimal operations, and it's easy to start with.
- Milvus (Zilliz): Best for very large vector workloads. It's open source, with a managed cloud.
- Elasticsearch: Best for teams already on Elastic adding vector and hybrid search. It's a mature search engine.
- Vespa: Best for large-scale search and ranking with custom logic. It's powerful, and complex to run.

Weighing the alternatives side by side? Read [Pinecone vs Qdrant vs pgvector](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/).

See every option in [vector and search databases](https://lowob.com/synapse/stack/vector-and-search-databases/).

## Where lowob RESEARCH covers Weaviate

- [Vector Databases Compared: Pinecone, Weaviate, Qdrant and pgvector](https://lowob.com/research/vector-databases-compared/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/)
- [Vector Database vs Knowledge Graph](https://lowob.com/research/vector-database-vs-knowledge-graph/)
- [What Are Embeddings?](https://lowob.com/research/what-are-embeddings/)

## Common questions

**How much does Weaviate cost?** The cloud Free plan is $0. Flex is pay as you go and starts at $45 a month, from $0.00465 per million vector dimensions and $0.12 per GiB of storage, with backups billed on top. Premium is a prepaid contract through sales. Checked December 23, 2026.

**Is Weaviate open source?** Yes. The core database on GitHub is BSD-3-Clause and written in Go. The repository notes that one folder is under a commercial license and enterprise features need a license key.

**What does the Weaviate free plan include?** 100,000 objects, 1 GB of memory, 10 GB of disk, one collection and up to three tenants, on shared AWS infrastructure in two regions, with best-effort availability and no backups.

**How does Weaviate hybrid search work?** It runs a vector search and a BM25F keyword search and fuses the two result sets. An alpha setting balances them, from 1 for pure vector to 0 for pure keyword, and relative score fusion is the default since version 1.24.

**What does a team of 20 pay for Weaviate?** Weaviate doesn't price by seat, so Flex starts at $45 a month whatever your team size. The bill grows with vector dimensions, storage and backups.

**Weaviate or Pinecone?** Weaviate if you want open source, a self-host exit and native keyword plus vector hybrid search. Pinecone if you want a fully managed service and would rather not run anything.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Weaviate also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/). [Suggest a tool for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Weaviate). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want Weaviate connected to the rest of the stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-weaviate) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [Weaviate: pricing](https://weaviate.io/pricing), checked December 23, 2026
- [Weaviate: home page](https://weaviate.io/), checked December 14, 2026
- [Weaviate docs: hybrid search](https://docs.weaviate.io/weaviate/search/hybrid), checked December 14, 2026
- [Weaviate on GitHub](https://github.com/weaviate/weaviate), checked December 14, 2026
- [**lowob** RESEARCH: Vector Databases Compared](https://lowob.com/research/vector-databases-compared/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/stack/)
