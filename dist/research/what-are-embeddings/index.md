# What Are Embeddings?

Source: https://lowob.com/research/what-are-embeddings/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-23
Updated: 2026-12-23
Function: Strategy

> Summary: An embedding is a list of numbers that represents the meaning of text so that similar items sit close together. Dated history from word2vec to today.

**An embedding is a list of numbers that represents the meaning of a piece of text, an image or other data, so that items with similar meaning end up close together and software can compare them.** Embeddings are what make search by meaning, retrieval for AI answers and recommendations work. A model turns each item into a vector, and a database finds the vectors nearest to a question. The vector isn't the words themselves, and you can't swap vectors between two different embedding models.

**IN SHORT:** Embeddings turn text into numbers so a computer can tell which things mean something similar. What they measure is how close two meanings are, which doesn't tell you whether something is true.

## Key facts

| Field | Value |
| --- | --- |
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

An embedding is how software represents meaning as numbers. Computers are good at comparing numbers and bad at comparing meaning, and an embedding model bridges that gap. It reads an input, such as a sentence, an email or a product description, and outputs a fixed-length list of numbers. Each list is a point in a space, and the model is trained so that where the point sits carries meaning.

People use the word three ways, for the vector, for the process and for the model that makes it (the embedding model). You can usually tell which from context.

## What does an embedding look like?

Take "How do I get my money back?" and "Refund policy." They don't share any words, but an embedding model turns both into lists of numbers that land close together. So a search by meaning finds the refund policy where a keyword search wouldn't.

You can't read the numbers themselves. A real embedding has hundreds or thousands of values, and no single one means "refund." What matters is the distance between two lists.

| Embeddings are | Embeddings are not |
| --- | --- |
| Numeric representations of meaning | A summary a person can read |
| A way to measure similarity between items | A check on whether content is true |
| Produced by a separate model | The language model that writes answers |
| Comparable only within the same embedding model | Portable between providers without re-embedding |

![Documents are split into chunks, an embedding model turns each into a vector, a vector store keeps them, the question is embedded with the same model, and the nearest chunks are returned.](https://lowob.com/assets/research/visuals/what-are-embeddings-2.svg)

From text to a nearest match

Text version of this visual

1. Source: Your documents: Policies, tickets, pages.
2. Agent step: Split into chunks: A few paragraphs each.
3. Tool call: An embedding model makes vectors: One list of numbers per chunk.
4. Data: A vector store keeps them: With the source text.
5. Input: A question becomes a vector too: Same model.
6. Output: The nearest chunks come back: Passed to the model or shown.

Notice that the question goes through the same model as the documents. That isn't optional.

## How did embeddings come about?

No single person created them. The problem is that keyword search misses meaning, so "refund" and "money back" look unrelated to a keyword index. Embeddings let software compare meaning by the distance between lists of numbers, and a handful of papers show how the idea became practical.

| Date | Milestone | Source |
| --- | --- | --- |
| Jan 16, 2013 | Mikolov et al. post "Efficient Estimation of Word Representations in Vector Space" (word2vec) on arXiv | [arXiv](https://arxiv.org/abs/1301.3781) |
| Aug 27, 2019 | Reimers and Gurevych post "Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks", which made sentence-level embeddings practical for search | [arXiv](https://arxiv.org/abs/1908.10084) |
| Apr 10, 2020 | Karpukhin et al. post "Dense Passage Retrieval for Open-Domain Question Answering" | [arXiv](https://arxiv.org/abs/2004.04906) |
| May 22, 2020 | Lewis et al. post the RAG paper, which retrieves passages by embedding similarity | [arXiv](https://arxiv.org/abs/2005.11401) |

There was neural work on word representations before these papers. Where things stand today, embedding models come from AI providers and open-source projects, and they're the base of vector search and RAG. Choose one model per index, record its version and re-embed everything if you change it.

## How are embeddings used?

Three jobs cover most of it.

- **Search by meaning.** Find the page that answers the question even when the wording differs. See [what is semantic search?](https://lowob.com/research/what-is-semantic-search/)
- **Retrieval for AI answers.** Fetch the right passages before a model writes a reply. See [what is retrieval-augmented generation?](https://lowob.com/research/what-is-retrieval-augmented-generation/)
- **Recommendations and matching.** Find the closest existing accounts to an inbound lead, or group win-loss notes by theme without a fixed tag list.

The usual workflow has three steps. First, each document, record or passage is converted to an embedding and stored, normally in a [vector database](https://lowob.com/research/what-is-a-vector-database/). Then a query is converted with the same model. Finally, the system returns the stored items whose vectors sit closest to the query, and closeness is often measured with cosine similarity, which compares the angle between two vectors.

## What are the limits?

The main limits are model lock-in, chunking and trust.

- **Model lock-in.** Each model produces its own vector space, so vectors from two models can't be compared. Change the model and you re-embed everything. Vendors differ on vector length and on the maximum text per embedding, so check the model card.
- **Chunking.** If you embed a whole document, the meaning blurs, but very short passages lose context. Split long documents into chunks of a few paragraphs.
- **Similarity isn't truth.** An embedding finds related content, but it doesn't check that the content is right.
- **Privacy.** Embeddings can leak information about the text they came from, so treat them as just as sensitive as the source. OWASP's 2025 list of top LLM risks has its own entry for [vector and embedding weaknesses](https://lowob.com/research/what-are-ai-guardrails/).

Embeddings also reflect the task they were trained for, so test on your own questions, since a public ranking averages many tasks that may not match yours.

## How do embeddings differ from tokens?

A token is a piece of text a model reads, and an embedding is the vector that represents meaning. They're easy to confuse, and neither one is the same thing as weights, which are the numbers inside a model. See [what is a token?](https://lowob.com/research/what-is-a-token-in-ai/)

There are two other common mix-ups. The embedding is the data, while a vector database is where it's stored and searched. And embeddings help you find content, but fine-tuning changes the model itself (see [RAG vs fine-tuning](https://lowob.com/research/rag-vs-fine-tuning/)).

## Copy this

Embedding checklist (copy into your build notes):

1. Pick one embedding model per index and write down its name and version.
2. Embed documents and questions with the same model.
3. Split long documents into chunks before embedding.
4. Keep the source text and a link next to every vector.
5. If you change the model, re-embed everything.

## What lowob would do

Choose the 100 questions your team answers most and write down the right document for each one. Then, before you buy anything, test whether a search by meaning finds that document in its top five. If it does, you have a case for building on embeddings, and if it doesn't, check the content and the chunking before you blame the model. For the content side, see [what is a knowledge base for AI?](https://lowob.com/research/what-is-a-knowledge-base-for-ai/)

## Common questions

### What is an embedding in AI?

An embedding in AI is a list of numbers that stands for the meaning of a piece of text, an image or other data. Similar meanings get similar numbers, so software can find related items by measuring the distance between them.

### Who invented embeddings?

No one person did. Tomas Mikolov and colleagues published word2vec on arXiv on January 16, 2013, and Reimers and Gurevych published Sentence-BERT on August 27, 2019. There's earlier neural work too.

### Can I mix embeddings from different models?

No, because each model produces its own vector space. Use one model for documents and questions, record its version and re-embed everything if you switch.

### What is the difference between embeddings and RAG?

Embeddings represent meaning as numbers, while RAG is a method that retrieves relevant content, often using embeddings, and gives it to a model to write an answer.

### Are embeddings private?

They can leak information about the text they came from, so treat them as just as sensitive as the source.

### How long is an embedding?

It depends on the model, so check the model card. For example, OpenAI's text-embedding-3-small gives you 1,536 numbers by default and text-embedding-3-large gives you 3,072 ([OpenAI](https://developers.openai.com/api/docs/guides/embeddings)).

### Do I need embeddings for AI?

Only if you want search by meaning, RAG, or recommendations and matching.

### Can images be embedded?

Yes, with multimodal embedding models.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Collect the questions your team answers most, put the right document next to each one, and search for a few of them in words that aren't in the document. If your current search misses them, that's a good reason to look at search by meaning, so [bring the list to a call](https://lowob.com/contact/?offer=synapse).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-are-embeddings) Starts with a free one-hour consultation.

## Sources

- [Mikolov et al., Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781), January 16, 2013
- [Reimers and Gurevych, Sentence-BERT](https://arxiv.org/abs/1908.10084), August 27, 2019
- [Karpukhin et al., Dense Passage Retrieval for Open-Domain Question Answering](https://arxiv.org/abs/2004.04906), April 10, 2020
- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401), May 22, 2020
- [OpenAI docs, Embeddings guide](https://developers.openai.com/api/docs/guides/embeddings), for the default lengths
- Related on **lowob**: [What is a vector database?](https://lowob.com/research/what-is-a-vector-database/), [What is retrieval-augmented generation?](https://lowob.com/research/what-is-retrieval-augmented-generation/), [What is a knowledge graph?](https://lowob.com/research/what-is-a-knowledge-graph/), [Why AI Memory Fails When the Data Is There](https://lowob.com/research/retrieval-is-not-the-bottleneck/), [The Context Layer, Followed Through One Account](https://lowob.com/research/the-context-layer-followed-through-one-account/), [What Is a Customer Data Platform?](https://lowob.com/research/what-is-a-customer-data-platform/)

Checked December 20, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Are Embeddings?. **lowob**. Published August 23, 2026, updated December 23, 2026. [https://lowob.com/research/what-are-embeddings/](https://lowob.com/research/what-are-embeddings/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the default lengths of two OpenAI embedding models and corrected what you need embeddings for.
- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.
- August 23, 2026: First published.
