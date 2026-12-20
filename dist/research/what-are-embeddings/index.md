# What Are Embeddings?

Source: https://lowob.com/research/what-are-embeddings/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-23
Updated: 2026-12-20
Function: Strategy

> Summary: An embedding is a list of numbers that represents the meaning of text so that similar items sit close together. Dated history from word2vec to today.

<section id="answer">

**An embedding is a list of numbers that represents the meaning of a piece of text, an image or other data, so that items with similar meaning end up close together and software can compare them.** Embeddings are what make search by meaning, retrieval for AI answers and recommendations work. A model turns each item into a vector; a database finds the nearest vectors to a question. They are not the words themselves, and two different embedding models are not interchangeable.

</section>

**IN SHORT:** Embeddings turn text into numbers so a computer can tell which things mean something similar. It measures closeness of meaning, not whether something is true.

## Key facts

| Field | Value |
|---|---|
| Term | Embedding (vector embedding) |
| Also called | Vector, vector representation, text embedding, dense vector |
| Created by | No single creator. word2vec: Tomas Mikolov and colleagues, arXiv, January 16, 2013 ([arXiv](https://arxiv.org/abs/1301.3781)). Sentence-BERT: Nils Reimers and Iryna Gurevych, arXiv, August 27, 2019 ([arXiv](https://arxiv.org/abs/1908.10084)) |
| First released | Neural-network word embeddings predate 2013; **lowob** has not read the earlier work, so **lowob** gives no earlier date |
| Current version | Not versioned. Each embedding model has its own version, dimensions and limits |
| Standard body | None |
| Key property | Vectors from different models cannot be compared with each other |
| Related terms | Vector database, semantic search, RAG, cosine similarity, tokenization, reranking |
| Checked | December 20, 2026 |

## What is an embedding?

Put simply, it's how software represents meaning as numbers. Computers compare numbers easily and meaning poorly, and an embedding model bridges the gap. It reads an input, such as a sentence, an email or a product description, and outputs a fixed-length list of numbers. Each list is a point in a space, and the model is trained so that position carries meaning.

The word gets used three ways: for the vector, for the process, and for the model that makes it (the embedding model). Context usually tells you which.

## What does an embedding look like?

Take "How do I get my money back?" and "Refund policy." They share no words. An embedding model turns both into lists of numbers that land close together. A search by meaning then finds the refund policy where a keyword search would not.

The numbers themselves aren't readable. A real embedding has hundreds or thousands of values, and no single one means "refund." What matters is the distance between two lists.

| Embeddings are | Embeddings are not |
|---|---|
| Numeric representations of meaning | A summary a person can read |
| A way to measure similarity between items | A check on whether content is true |
| Produced by a separate model | The language model that writes answers |
| Comparable only within the same embedding model | Portable between providers without re-embedding |

Visual: From text to a nearest match

1. Source: Your documents: Policies, tickets, pages.
2. Agent step: Split into chunks: A few paragraphs each.
3. Tool call: An embedding model makes vectors: One list of numbers per chunk.
4. Data: A vector store keeps them: With the source text.
5. Input: A question becomes a vector too: Same model.
6. Output: The nearest chunks come back: Passed to the model or shown.
Notice that the question goes through the same model as the documents. That isn't optional.

## How did embeddings come about?

No single person created them. Keyword search misses meaning: "refund" and "money back" look unrelated to a keyword index. Embeddings let software compare meaning by the distance between lists of numbers, and a handful of papers show how the idea became practical.

| Date | Milestone | Source |
|---|---|---|
| Jan 16, 2013 | Mikolov et al. post "Efficient Estimation of Word Representations in Vector Space" (word2vec) on arXiv | [arXiv](https://arxiv.org/abs/1301.3781) |
| Aug 27, 2019 | Reimers and Gurevych post "Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks", which made sentence-level embeddings practical for search | [arXiv](https://arxiv.org/abs/1908.10084) |
| Apr 10, 2020 | Karpukhin et al. post "Dense Passage Retrieval for Open-Domain Question Answering" | [arXiv](https://arxiv.org/abs/2004.04906) |
| May 22, 2020 | Lewis et al. post the RAG paper, which retrieves passages by embedding similarity | [arXiv](https://arxiv.org/abs/2005.11401) |

Earlier neural work on word representations exists, and **lowob** has left it out because **lowob** hasn't read a primary source for it. Where it stands today: embedding models come from AI providers and open-source projects, and they're the base of vector search and RAG. Choose one model per index, record its version, and re-embed everything if you change it.

## How are embeddings used?

Three jobs cover most of it.

- **Search by meaning.** Find the page that answers the question even when the wording differs. See [what is semantic search?](https://lowob.com/research/what-is-semantic-search/)
- **Retrieval for AI answers.** Fetch the right passages before a model writes a reply. See [what is retrieval-augmented generation?](https://lowob.com/research/what-is-retrieval-augmented-generation/)
- **Recommendations and matching.** Find the closest existing accounts to an inbound lead, or group win-loss notes by theme without a fixed tag list.

The usual workflow has three steps. Each document, record or passage is converted to an embedding and stored, normally in a [vector database](https://lowob.com/research/what-is-a-vector-database/). A query is converted with the same model. The system then returns the stored items whose vectors sit closest to the query. Closeness is often measured with cosine similarity, which compares the angle between two vectors.

## What are the limits?

The main ones are model lock-in, chunking and trust.

- **Model lock-in.** Each model produces its own vector space, so vectors from two models can't be compared. Change the model and you re-embed everything. Vendors differ on vector length and on the maximum text per embedding, so check the model card.
- **Chunking.** Whole documents blur meaning, and very short passages lose context. Split long documents into chunks of a few paragraphs.
- **Similarity isn't truth.** An embedding finds related content. It doesn't check that the content is right.
- **Privacy.** Embeddings can leak information about the text they came from, so treat them as sensitive as the source.

Embeddings also reflect the task they were trained for, so test on your own questions. A public ranking averages many tasks that may not match yours.

## How do embeddings differ from tokens?

A token is a piece of text a model reads, while the vector that represents meaning is the embedding. They're easy to confuse, and unrelated to weights, which are the numbers inside a model. See [what is a token?](https://lowob.com/research/what-is-a-token-in-ai/)

Two other mix-ups. The embedding is the data, and a vector database is where it's stored and searched. And embeddings help find content, while fine-tuning changes the model itself; see [RAG vs fine-tuning](https://lowob.com/research/rag-vs-fine-tuning/).

## Copy this

Embedding checklist (copy into your build notes):

1. Pick one embedding model per index and write down its name and version.
2. Embed documents and questions with the same model.
3. Split long documents into chunks before embedding.
4. Keep the source text and a link next to every vector.
5. If you change the model, re-embed everything.

## What we'd do

Choose the 100 questions your team answers most, and write down the right document for each. Then test whether a search by meaning finds that document in its top five. Do it before you buy anything. If it does, you have a case for building on embeddings. If it doesn't, the problem is usually the content or the chunking, not the model. For the content side, see [what is a knowledge base for AI?](https://lowob.com/research/what-is-a-knowledge-base-for-ai/)

## Common questions

### What is an embedding in AI?

A list of numbers that stands for the meaning of a piece of text, an image or other data. Similar meanings get similar numbers, so software can find related items by measuring distance.

### Who invented embeddings?

No one person. Tomas Mikolov and colleagues published word2vec on arXiv on January 16, 2013, and Reimers and Gurevych published Sentence-BERT on August 27, 2019. Earlier neural work exists.

### Can I mix embeddings from different models?

No. Each model produces its own vector space. Use one model for documents and questions, record its version, and re-embed everything if you switch.

### What is the difference between embeddings and RAG?

Embeddings represent meaning as numbers. RAG is a method that retrieves relevant content, often using embeddings, and gives it to a model to write an answer.

### Are embeddings private?

They can leak information about the text. Treat them as sensitive as the source.

### How long is an embedding?

It depends on the model. Check the model card.

### Do I need embeddings for AI?

Only for search by meaning and RAG.

### Can images be embedded?

Yes, with multimodal embedding models.

## Sources

- [Mikolov et al., Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781), January 16, 2013
- [Reimers and Gurevych, Sentence-BERT](https://arxiv.org/abs/1908.10084), August 27, 2019
- [Karpukhin et al., Dense Passage Retrieval for Open-Domain Question Answering](https://arxiv.org/abs/2004.04906), April 10, 2020
- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401), May 22, 2020
- Related on **lowob**: [What is a vector database?](https://lowob.com/research/what-is-a-vector-database/), [What is a knowledge graph?](https://lowob.com/research/what-is-a-knowledge-graph/)

Next move: book **lowob** SYNAPSE to connect your tools: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.

## Related research

- [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/)
- [What Is Retrieval-Augmented Generation (RAG)?](https://lowob.com/research/what-is-retrieval-augmented-generation/)
- [RAG vs Fine-Tuning: Which One Your Use Case Needs](https://lowob.com/research/rag-vs-fine-tuning/)
- [What Is a Token in AI, and Why Does It Drive Cost?](https://lowob.com/research/what-is-a-token-in-ai/)
- [What Is a Knowledge Graph (for AI)?](https://lowob.com/research/what-is-a-knowledge-graph/)
