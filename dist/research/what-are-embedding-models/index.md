# Which Embedding Model Do You Need?

Source: https://lowob.com/research/what-are-embedding-models/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: How to choose an embedding model: test candidates on your own documents, read MTEB as a shortlist, and plan for the cost of switching later.

<section id="answer">

**An embedding model is a model that turns text, images or other data into a list of numbers, called an embedding, so that items with similar meaning sit close together.** Software compares those lists to find related content without matching exact words, which powers semantic search and retrieval for AI assistants. Embeddings measure similarity, not truth. The right model depends on the task, the language and the length of what you embed, and changing the model means re-embedding everything.

</section>

**IN SHORT:** An embedding model turns words or pictures into numbers so a computer can tell what means the same. Pick one by testing it on your own documents, not by leaderboard alone. Switch later and you rebuild the whole index.

## Key facts

| Field | Detail |
|---|---|
| Term | Embedding model |
| Also called | Text embedding model, vector model, sentence embedding model, encoder (**lowob**'s list of the usual names) |
| State on December 20, 2026* | Google lists Gemini Embedding 2 (gemini-embedding-2) and Gemini Embedding (gemini-embedding-001), in a copy of its page dated November 2, 2026 ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)). OpenAI's models page lists no embedding model ([OpenAI docs](https://developers.openai.com/api/docs/models)) |
| MTEB | 8 tasks, 58 datasets, 112 languages; first posted October 13, 2022 ([arXiv:2210.07316](https://arxiv.org/abs/2210.07316)) |
| OpenAI embeddings batch cap | 50,000 inputs per batch ([OpenAI Batch API docs](https://developers.openai.com/api/docs/guides/batch)) |
| Standard body | None; MTEB is a de facto benchmark (**lowob**'s description) |
| Related terms | Vector database, semantic search, RAG, MTEB, dimension, re-ranking |

*Fast-changing row.

## What is an embedding model?

It's the model that produces the numbers. An embedding is the list of numbers itself, and the model is what you run to get it. Think of a help center with 5,000 articles. An embedding model turns each into numbers. When a customer asks about "getting my money back," search finds the refund article even though the words differ.

Visual: How embeddings power retrieval

1. Input: Your documents
2. Tool call: Embedding model: Each chunk becomes numbers.
3. Data: Vector database: Stores the numbers.
4. Trigger: Question embedded the same way
5. Output: Closest passages returned

## How do embedding models differ from chat models?

An embedding model outputs numbers, not text. A chat model writes words back to you. Two other mix-ups: a token is a piece of text, while an embedding is a list of numbers for meaning; and embeddings are the data, while a vector database stores and searches them. See [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/).

## Which embedding models are current?

Google lists Gemini Embedding 2 (gemini-embedding-2) and Gemini Embedding (gemini-embedding-001), in a copy of its models page dated November 2, 2026. OpenAI's models page, read December 20, 2026, lists no embedding model, though its batch docs cap embeddings batches at 50,000 inputs. **lowob** names only Google's models because they're the only embedding models **lowob** read from a maker's page today. Other makers have them too; check their pages.

## What is MTEB and how far should you trust it?

MTEB, the Massive Text Embedding Benchmark, spans 8 embedding tasks over 58 datasets and 112 languages, first posted October 13, 2022. Trust it as a shortlist, not a verdict. It can't tell you how a model handles your documents, your language mix or your question style. **lowob** hasn't quoted any model's MTEB score here.

## How do you choose one?

Test on your own data. Embed your documents with two or three candidates and see whether the right document lands in the top 5 for real questions.

1. Take 50 real questions and the document that answers each.
2. Embed documents with each candidate model.
3. For each question, check whether the right document is in the top 5.
4. Pick the model with the best hit rate at an acceptable price. Note the date.

Also compare price, language support and dimension (the length of the list of numbers).

## What does switching cost?

You re-embed all your data and rebuild the index. Numbers from one model can't be compared with numbers from another, so the whole collection has to be done again. That's why choosing carefully up front beats switching later. **lowob**'s [vector databases compared](https://lowob.com/research/vector-databases-compared/) page covers the storage side.

## How do embeddings connect to RAG and vector databases?

Embeddings turn your documents and your question into numbers, a vector database finds the closest matches, and the assistant uses those passages to answer. That's retrieval-augmented generation, or RAG. Embeddings find similar content, not correct content, so a human or a check still has to confirm the answer. For a related comparison, see [vector database vs knowledge graph](https://lowob.com/research/vector-database-vs-knowledge-graph/). Do you need a vector database for a small set? **lowob** didn't research the size at which it starts to matter, so check the vector database page before you commit.

## What we'd do

1. Collect 50 real questions and note which document answers each.
2. Pick two or three embedding models, one of them from a maker you already use.
3. Run the top 5 test and record hit rates, price and the date.
4. Choose the best hit rate at a price you accept.
5. Write down the model name and version in your index settings, so you know what to re-embed if you ever switch.

## Common questions

### What is an embedding model?

A model that converts text or other data into a list of numbers that capture meaning.

### What is MTEB?

A benchmark for text embedding models across 8 task types, 58 datasets and 112 languages. It's a shortlist tool; test on your own documents.

### Can I switch embedding models later?

Yes, but you must re-embed all your data and rebuild the index.

### Do embeddings find the truth?

No. They find similar content, not correct content.

### How do I choose an embedding model?

Embed your own documents with 2 or 3 candidates and check whether the right document lands in the top 5 for 50 real questions. Compare price, language support and dimension.

## Sources

- [Muennighoff et al., MTEB: Massive Text Embedding Benchmark, arXiv:2210.07316](https://arxiv.org/abs/2210.07316)
- [Google AI for Developers, Gemini models](https://ai.google.dev/gemini-api/docs/models) (copy dated November 2, 2026)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- [OpenAI docs, Batch API](https://developers.openai.com/api/docs/guides/batch)
- Related on **lowob**: [What Are Embeddings?](https://lowob.com/research/what-are-embeddings/), [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/), [Vector databases compared](https://lowob.com/research/vector-databases-compared/), [What Is Retrieval-Augmented Generation?](https://lowob.com/research/what-is-retrieval-augmented-generation/), [Vector database vs knowledge graph](https://lowob.com/research/vector-database-vs-knowledge-graph/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Are Embeddings?](https://lowob.com/research/what-are-embeddings/)
- [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/)
- [Vector Databases Compared: Pinecone, Weaviate, Qdrant and pgvector](https://lowob.com/research/vector-databases-compared/)
- [What Is Retrieval-Augmented Generation (RAG)?](https://lowob.com/research/what-is-retrieval-augmented-generation/)
- [Vector Database vs Knowledge Graph](https://lowob.com/research/vector-database-vs-knowledge-graph/)
