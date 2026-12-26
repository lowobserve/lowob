# Which Embedding Model Do You Need?

Source: https://lowob.com/research/what-are-embedding-models/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: An embedding model turns text into numbers for search. OpenAI and Google charge $0.02 to $0.20 per 1M tokens. Test two or three on your own documents.

**An embedding model is a model that turns text, images or other data into a list of numbers, called an embedding, so that items with similar meaning sit close together.** Software compares those lists to find related content without matching exact words, which is what powers semantic search and retrieval for AI assistants. To choose one, test two or three on your own documents and take the one that finds the right document most often. Price rarely settles it, since the OpenAI and Google models priced on this page run from $0.02 to $0.20 per 1M text tokens. If you change models later, you have to re-embed everything.

**IN SHORT:** An embedding model turns words or pictures into numbers so a computer can tell which ones mean the same thing. What it measures is similarity, and that doesn't tell you whether something is true. Don't pick by a leaderboard alone, because switching later means rebuilding the whole index.

This page is about picking one. If you want to know what embeddings are and where the idea came from, read [What Are Embeddings?](https://lowob.com/research/what-are-embeddings/) first.

## Key facts

| Field | Detail |
| --- | --- |
| Term | Embedding model |
| Also called | Text embedding model, vector model, sentence embedding model, encoder (**lowob**'s list of the usual names) |
| State on December 23, 2026* | Google prices Gemini Embedding 2 (gemini-embedding-2) at $0.20 per 1M text tokens and Gemini Embedding (gemini-embedding-001) at $0.15 ([Google pricing](https://aistudio.google.com/docs/pricing)). OpenAI's [embeddings guide](https://developers.openai.com/api/docs/guides/embeddings) lists text-embedding-3-small, at [$0.02 per 1M tokens](https://developers.openai.com/api/docs/models/text-embedding-3-small), and text-embedding-3-large, at [$0.13](https://developers.openai.com/api/docs/models/text-embedding-3-large) |
| MTEB | 8 tasks, 58 datasets, 112 languages; first posted October 13, 2022 ([arXiv:2210.07316](https://arxiv.org/abs/2210.07316)) |
| OpenAI embeddings batch cap | 50,000 inputs per batch ([OpenAI Batch API docs](https://developers.openai.com/api/docs/guides/batch)) |
| Standard body | None; MTEB is a de facto benchmark (**lowob**'s description) |
| Related terms | Vector database, semantic search, RAG, MTEB, dimension, re-ranking |

*Fast-changing row.

## What is an embedding model?

It's the model that produces the numbers, so the embedding is the list of numbers and the model is what you run to get it. Say you have a help center with 5,000 articles. An embedding model turns each one into numbers, and when a customer asks about "getting my money back," search finds the refund article even though the words are different.

![Flow: documents are embedded and stored in a vector database; a question is embedded the same way and the closest passages are returned.](https://lowob.com/assets/research/visuals/what-are-embedding-models-2.svg)

How embeddings power retrieval

Text version of this visual

1. Input: Your documents
2. Tool call: Embedding model: Each chunk becomes numbers.
3. Data: Vector database: Stores the numbers.
4. Trigger: Question embedded the same way
5. Output: Closest passages returned

## How do embedding models differ from chat models?

An embedding model gives you numbers, while a chat model writes words back to you. There are two other common mix-ups. A token is a piece of text, but an embedding is a list of numbers that stands for meaning. And embeddings are the data, which a vector database stores and searches. See [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/).

## Which embedding models are current?

Google offers Gemini Embedding 2 (gemini-embedding-2), which takes text, images, audio, video and PDFs, and Gemini Embedding (gemini-embedding-001), which is text only. OpenAI's embeddings guide lists text-embedding-3-small and text-embedding-3-large, plus the older text-embedding-ada-002, and its batch docs cap embeddings batches at 50,000 inputs. Other makers have embedding models too, so check their pages.

Between Google's two, the older one is $0.05 per 1M tokens cheaper, but it's also the one with an end date. Google gives May 14, 2028 as the earliest day gemini-embedding-001 could shut down and names gemini-embedding-2 as the replacement ([retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)). Since any switch means embedding everything again, it makes sense to start new work on gemini-embedding-2 if it does as well in your test.

## What is MTEB and how far should you trust it?

MTEB, the Massive Text Embedding Benchmark, spans 8 embedding tasks over 58 datasets and 112 languages, and was first posted October 13, 2022. It's good for building a shortlist, but don't treat it as the verdict, since it can't tell you how a model handles your documents, your language mix or your question style. **lowob** hasn't quoted any model's MTEB score here.

## How do you choose one?

Test on your own data. Embed your documents with two or three candidates, then see whether the right document lands in the top 5 for real questions.

1. Take 50 real questions and the document that answers each.
2. Embed documents with each candidate model.
3. For each question, check whether the right document is in the top 5.
4. Pick the model with the best hit rate at an acceptable price. Note the date.

It's also worth comparing price, language support and dimension (the length of the list of numbers). OpenAI's small model gives you 1,536 numbers by default and its large one 3,072, and both can be shortened. Longer lists take more storage.

## What does switching cost?

You have to re-embed all your data and rebuild the index. Numbers from one model can't be compared with numbers from another, so the whole collection gets done again, which is why it pays to choose carefully up front. **lowob**'s [vector databases compared](https://lowob.com/research/vector-databases-compared/) page covers the storage side.

The tokens are usually the cheap part. Say you have 5,000 articles of about 1,000 tokens each, which is an assumption and comes to 5 million tokens. Embedding all of them once costs about $0.10 on OpenAI's text-embedding-3-small and $1.00 on Google's gemini-embedding-2 at standard text prices. At 20 times that size it's still only $2 and $20. What takes the time is rebuilding the index, running your 50 test questions again and keeping the old index live until the new one passes. So don't pick a weaker model to save on tokens, and don't switch for a small gain on a leaderboard. Switch when a new model finds clearly more of your right documents.

## How do embeddings connect to RAG and vector databases?

Embeddings turn your documents and your question into numbers, a vector database finds the closest matches and the assistant uses those passages to answer. That's retrieval-augmented generation, or RAG. Since embeddings find similar content, which isn't always correct content, a person or a check still has to confirm the answer. For a related comparison, see [vector database vs knowledge graph](https://lowob.com/research/vector-database-vs-knowledge-graph/). A small set may not need a vector database at all. Under about 200,000 tokens, or roughly 500 pages, you can often put the material straight in the prompt, as [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/) explains.

## What lowob would do

1. Write down the model name and version in your index settings. If you ever switch, that's how you'll know what to re-embed.

## Common questions

### What is an embedding model?

An embedding model is a model that converts text or other data into a list of numbers that capture meaning.

### What is MTEB?

MTEB is a benchmark for text embedding models across 8 task types, 58 datasets and 112 languages. Use it to shortlist, and then test on your own documents.

### Can I switch embedding models later?

Yes, but you must re-embed all your data and rebuild the index.

### Do embeddings find the truth?

No. They find similar content, not correct content.

### How do I choose an embedding model?

Embed your own documents with 2 or 3 candidates and check whether the right document lands in the top 5 for 50 real questions. Then compare price, language support and dimension.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Write down 50 real questions and the document that answers each one, then run them through two models. If the right document isn't landing in the top 5, bring the misses to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-are-embedding-models) Starts with a free one-hour consultation.

## Sources

- [Muennighoff et al., MTEB: Massive Text Embedding Benchmark, arXiv:2210.07316](https://arxiv.org/abs/2210.07316)
- [Google, Gemini API pricing](https://aistudio.google.com/docs/pricing), read December 23, 2026, and [Gemini models](https://ai.google.dev/gemini-api/docs/models) (copy dated November 2, 2026)
- [OpenAI docs, Embeddings guide](https://developers.openai.com/api/docs/guides/embeddings) and the model pages for [text-embedding-3-small](https://developers.openai.com/api/docs/models/text-embedding-3-small) and [text-embedding-3-large](https://developers.openai.com/api/docs/models/text-embedding-3-large)
- [OpenAI docs, Batch API](https://developers.openai.com/api/docs/guides/batch)
- Related on **lowob**: [What Are Embeddings?](https://lowob.com/research/what-are-embeddings/), [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/), [Vector databases compared](https://lowob.com/research/vector-databases-compared/), [What Is Retrieval-Augmented Generation?](https://lowob.com/research/what-is-retrieval-augmented-generation/), [Vector database vs knowledge graph](https://lowob.com/research/vector-database-vs-knowledge-graph/)

Checked December 20, 2026, with the model names and prices rechecked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Which Embedding Model Do You Need?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-are-embedding-models/](https://lowob.com/research/what-are-embedding-models/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the price of OpenAI's text-embedding-3-large.
- December 23, 2026: Added the earliest shutdown date for Google's older embedding model and which of the two to start new work on.
- December 23, 2026: Added current prices for OpenAI and Google embedding models, what re-embedding costs, and the size below which you may not need a vector database.
- December 20, 2026: First published.
