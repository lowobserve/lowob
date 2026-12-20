# What Is Semantic Search?

Source: https://lowob.com/research/what-is-semantic-search/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Semantic search finds results by meaning, not exact words, usually with embeddings. Plain definition, history and how it differs from keyword search.

<section id="answer">

**Semantic search is a way of searching that finds results by meaning instead of by exact matching words, usually by comparing embeddings of the query and the content.** A keyword search for "money back" misses a page titled "Refund policy." Semantic search finds it because the two phrases have similar embeddings. Most business tools combine both methods, called hybrid search, because exact terms such as product codes still need keyword matching.

</section>

**IN SHORT:** Semantic search finds what you mean, not just the words you typed. It's strongest on questions in plain language and weakest on exact codes and names, which is why most tools mix it with keyword search.

## Key facts

| Field | Value |
|---|---|
| Term | Semantic search |
| Also called | Vector search, neural search, search by meaning (loosely; vendors vary) |
| Created by | No creator. Related research: Sentence-BERT, Reimers and Gurevych, August 27, 2019 ([arXiv](https://arxiv.org/abs/1908.10084)); Dense Passage Retrieval, Karpukhin et al., April 10, 2020 ([arXiv](https://arxiv.org/abs/2004.04906)) |
| First released | The origin of the phrase "semantic search" is not confirmed as of December 20, 2026 |
| Current version | Not versioned |
| Standard body | None |
| Opposite | Keyword (lexical) search |
| Related terms | Embeddings, vector database, hybrid search, reranking, RAG, full-text search |
| Checked | December 20, 2026 |

## What is semantic search?

It's search that matches on meaning. Your help center has a page called "Refund policy." A customer searches "how do I get my money back." No words match, so a keyword search returns nothing. Semantic search matches the meaning and puts the refund page first.

Visual: Keyword search misses; semantic search matches

1. Input: A person types 'money back': No word matches the page title.
2. Tool call: Keyword search checks words: Finds nothing.
3. Tool call: Semantic search embeds the query: Compares to every page vector.
4. Data: The closest page is 'Refund policy': Similar meaning.
5. Output: The result is shown: With a snippet and link.
Notice that nothing in the middle steps depends on shared words. The match happens between two lists of numbers.

## How does it differ from keyword search?

Keyword search finds pages that contain the words you typed. The semantic kind finds pages with a similar meaning, even when no words match. One uses an index of words, the other uses embeddings.

People use different words for the same thing, so keyword search misses relevant pages. That's the problem semantic search solves. It creates a new one: it can drift on exact terms. Part numbers, names and error codes are what you want matched letter for letter.

Two mix-ups to clear. "Semantic web" is an older idea about linked, structured data on the internet, and it isn't what this page means. And semantic search isn't the same as "AI search," a loose label that can mean semantic search, an answer written by a model, or both.

## How does it work?

In three steps. Each page of content is turned into an embedding, a list of numbers that stands for its meaning, using an embedding model. The query is turned into an embedding with the same model. The system returns the content whose vectors sit nearest the query's. Those vectors are usually stored in a [vector database](https://lowob.com/research/what-is-a-vector-database/), though you don't strictly need one: many ordinary databases and search engines now offer vector search too. For what an embedding is, see [what are embeddings?](https://lowob.com/research/what-are-embeddings/)

"Vector search" is the narrower name for the technique, and semantic search is the goal.

## What is hybrid search?

Hybrid search combines keyword and semantic results, usually by merging their scores. It keeps exact matches for names and codes while still finding pages by meaning. Many teams add reranking on top, a second pass that reorders the top results.

## Where did it come from?

**lowob** can't tell you when the phrase "semantic search" entered use, because **lowob** hasn't read a dated primary source for it. So here's the research behind the modern method, and nothing more. This is not a full history of search.

| Date | Milestone | Source |
|---|---|---|
| Aug 27, 2019 | Reimers and Gurevych post Sentence-BERT, enabling efficient comparison of sentence embeddings | [arXiv](https://arxiv.org/abs/1908.10084) |
| Apr 10, 2020 | Karpukhin et al. post "Dense Passage Retrieval for Open-Domain Question Answering" | [arXiv](https://arxiv.org/abs/2004.04906) |
| May 22, 2020 | Lewis et al. combine dense retrieval with a generator in RAG | [arXiv](https://arxiv.org/abs/2005.11401) |

Where it stands today: semantic search is built into most vector databases and many search products. Hybrid search is the common default for business content, often followed by reranking. RAG then uses the search results to write an answer; see [what is retrieval-augmented generation?](https://lowob.com/research/what-is-retrieval-augmented-generation/)

## Where does it fail?

- **Exact terms.** Product codes and names favor keyword matching. Use hybrid search.
- **Weak content.** If the page that answers the question doesn't exist, or is out of date, no search method finds it. See [what is a knowledge base for AI?](https://lowob.com/research/what-is-a-knowledge-base-for-ai/)
- **A mismatch of models.** The query and the content must be embedded with the same model.
- **Privacy.** Whether it's private depends on where embeddings are made and stored.

It doesn't need training on your data. You embed it with an existing model. And it can search images, with multimodal embeddings.

## How do you test it?

Don't judge it by a demo. Run your own searches, and score them. The plan below does it in an afternoon.

## Copy this

Search test plan (copy into your notes):

1. Collect 50 real searches from your site or support inbox.
2. For each, write the page that should come first.
3. Run keyword, semantic and hybrid search and score the top 3 results.
4. Add exact-match handling for product codes and names.
5. Re-run after any content or model change.

## What we'd do

Run your 50 most common searches and score whether the right page comes first, with keyword, semantic and hybrid side by side. **lowob** would expect hybrid to win on most business content, but that's an expectation, not a finding, and your content may differ. The scores tell you whether to spend the next hour on search settings or on fixing pages. Related: [long context vs RAG](https://lowob.com/research/long-context-vs-rag/) and [what is llms.txt?](https://lowob.com/research/what-is-llms-txt/)

## Common questions

### What is the difference between semantic search and keyword search?

Keyword search finds pages that contain the words you typed. The semantic kind finds pages with a similar meaning, even if no words match. Most business tools use both.

### What is hybrid search?

It combines keyword and semantic results, usually by merging their scores, then often reranks. It keeps exact matches for names and codes while still finding pages by meaning.

### Does semantic search need a vector database?

Not strictly, but it needs somewhere to store and search embeddings. Vector databases are built for it, and many ordinary databases and search engines now offer vector search too.

### Is semantic search the same as AI search?

No. "AI search" is a loose label. The semantic kind is the narrower method of matching by meaning with embeddings.

### Is semantic search always better?

No. Exact terms such as part numbers favor keyword search, so use hybrid.

### Is it private?

It depends on where embeddings are made and stored.

### Can it search images?

Yes, with multimodal embeddings.

## Sources

- [Reimers and Gurevych, Sentence-BERT](https://arxiv.org/abs/1908.10084), August 27, 2019
- [Karpukhin et al., Dense Passage Retrieval for Open-Domain Question Answering](https://arxiv.org/abs/2004.04906), April 10, 2020
- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401), May 22, 2020
- Related on **lowob**: [What is a knowledge graph?](https://lowob.com/research/what-is-a-knowledge-graph/), [What is a vector database?](https://lowob.com/research/what-is-a-vector-database/)

Next move: book **lowob** SYNAPSE to connect your tools: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Are Embeddings?](https://lowob.com/research/what-are-embeddings/)
- [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/)
- [What Is Retrieval-Augmented Generation (RAG)?](https://lowob.com/research/what-is-retrieval-augmented-generation/)
- [What Is a Knowledge Graph (for AI)?](https://lowob.com/research/what-is-a-knowledge-graph/)
- [Long Context Windows vs RAG](https://lowob.com/research/long-context-vs-rag/)
- [What Is llms.txt? A Plain Guide With a Working Example](https://lowob.com/research/what-is-llms-txt/)
