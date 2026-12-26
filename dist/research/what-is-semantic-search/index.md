# What Is Semantic Search?

Source: https://lowob.com/research/what-is-semantic-search/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: Semantic search finds results by meaning, not exact words, usually with embeddings. Plain definition, history and how it differs from keyword search.

**Semantic search is a way of searching that finds results by meaning instead of by exact matching words, usually by comparing embeddings of the query and the content.** A keyword search for "money back" misses a page titled "Refund policy." Semantic search finds it because the two phrases have similar embeddings. Most business tools combine both methods, called hybrid search, because exact terms such as product codes still need keyword matching.

**IN SHORT:** Semantic search finds what you mean, not just the words you typed. It's strongest on questions in plain language and weakest on exact codes and names, which is why most tools mix it with keyword search.

## Key facts

| Field | Value |
| --- | --- |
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

It's search that matches on meaning. Say your help center has a page called "Refund policy" and a customer searches "how do I get my money back." If none of those words are on the page, a keyword search misses it, while semantic search matches the meaning and can put the refund page first.

![A person types 'money back'; keyword search finds nothing; semantic search embeds the query and finds the closest page vector, 'Refund policy', and shows it.](https://lowob.com/assets/research/visuals/what-is-semantic-search-2.svg)

Keyword search misses; semantic search matches

Text version of this visual

1. Input: A person types 'money back': No word matches the page title.
2. Tool call: Keyword search checks words: Finds nothing.
3. Tool call: Semantic search embeds the query: Compares to every page vector.
4. Data: The closest page is 'Refund policy': Similar meaning.
5. Output: The result is shown: With a snippet and link.

Notice that nothing in the middle steps depends on shared words. The match happens between two lists of numbers.

## How does it differ from keyword search?

Keyword search finds pages that contain the words you typed, using an index of words. The semantic kind uses embeddings to find pages with a similar meaning, even when no words match.

People use different words for the same thing, so keyword search misses relevant pages, and that's the problem semantic search solves. It creates a new one, though, because it can drift on exact terms, and part numbers, names and error codes are what you want matched letter for letter.

There are two mix-ups to clear up. "Semantic web" is an older idea about linked, structured data on the internet, and it isn't what this page means. Semantic search also isn't the same as "AI search," a loose label that can mean semantic search, an answer written by a model, or both.

## How does it work?

It works in three steps. First, an embedding model turns each page of content into an embedding, which is a list of numbers that stands for its meaning. The same model then turns the query into an embedding, and the system returns the content whose vectors sit nearest to it. Those vectors are usually stored in a [vector database](https://lowob.com/research/what-is-a-vector-database/), though you don't strictly need one, since many ordinary databases and search engines now offer vector search too. If embeddings are new to you, see [what are embeddings?](https://lowob.com/research/what-are-embeddings/)

"Vector search" is the narrower name for the technique, while semantic search is the goal.

## What is hybrid search?

Hybrid search combines keyword and semantic results, usually by merging their scores or rankings, so it keeps exact matches for names and codes while still finding pages by meaning. Many teams add reranking on top, which is a second pass that reorders the top results.

## Where did it come from?

**lowob** can't tell you when the phrase "semantic search" came into use, because **lowob** hasn't read a dated primary source for it. So what follows is just the research behind the modern method and not a full history of search.

| Date | Milestone | Source |
| --- | --- | --- |
| Aug 27, 2019 | Reimers and Gurevych post Sentence-BERT, enabling efficient comparison of sentence embeddings | [arXiv](https://arxiv.org/abs/1908.10084) |
| Apr 10, 2020 | Karpukhin et al. post "Dense Passage Retrieval for Open-Domain Question Answering" | [arXiv](https://arxiv.org/abs/2004.04906) |
| May 22, 2020 | Lewis et al. combine dense retrieval with a generator in RAG | [arXiv](https://arxiv.org/abs/2005.11401) |

Where things stand today, semantic search is built into most vector databases and many search products, and hybrid search is a common choice for business content, often followed by reranking. RAG then uses the search results to write an answer, which is covered in [what is retrieval-augmented generation?](https://lowob.com/research/what-is-retrieval-augmented-generation/)

## Where does it fail?

- **Exact terms.** Product codes and names favor keyword matching, so use hybrid search.
- **Weak content.** If the page that answers the question doesn't exist, or is out of date, no search method finds it. See [what is a knowledge base for AI?](https://lowob.com/research/what-is-a-knowledge-base-for-ai/)
- **A mismatch of models.** The query and the content must be embedded with the same model.
- **Privacy.** Whether it's private depends on where embeddings are made and stored.

It doesn't need training on your data, since you embed your content with an existing model. It can also search images, with multimodal embeddings.

## How do you test it?

Don't judge it by a demo. Run your own searches and score them, which you can do in an afternoon with the plan below.

## Copy this

Search test plan (copy into your notes):

1. Collect 50 real searches from your site or support inbox.
2. For each, write the page that should come first.
3. Run keyword, semantic and hybrid search and score the top 3 results.
4. Add exact-match handling for product codes and names.
5. Re-run after any content or model change.

## What lowob would do

Run the 50 searches with keyword, semantic and hybrid side by side, and score whether the right page lands in the top three. **lowob** would expect hybrid to win on most business content, but that's an expectation and not a finding, and your content may differ.

Then read the misses, because they tell you what to fix. If the right page is out of the top three with all three methods, it's probably missing or out of date, and no search setting will help with that. If keyword finds it and semantic doesn't, look for an exact term such as a product code and add exact matching. If semantic finds it and keyword doesn't, your customers are using different words from your pages, so it's worth adding their words to the page as well. Related: [long context vs RAG](https://lowob.com/research/long-context-vs-rag/) and [what is llms.txt?](https://lowob.com/research/what-is-llms-txt/)

## Common questions

### What is the difference between semantic search and keyword search?

Keyword search finds pages that contain the words you typed, while the semantic kind finds pages with a similar meaning, even if no words match. Most business tools use both.

### What is hybrid search?

It combines keyword and semantic results, usually by merging their scores or rankings, then often reranks. It keeps exact matches for names and codes while still finding pages by meaning.

### Does semantic search need a vector database?

Not strictly, but it needs somewhere to store and search embeddings. Vector databases are built for it, and many ordinary databases and search engines now offer vector search too.

### Is semantic search the same as AI search?

No. "AI search" is a loose label, and the semantic kind is the narrower method of matching by meaning with embeddings.

### Is semantic search always better?

No. Exact terms such as part numbers favor keyword search, which is why you'd use hybrid.

### Is it private?

It depends on where embeddings are made and stored.

### Can it search images?

Yes, with multimodal embeddings.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pull 50 real searches from your site or support inbox and write down the page that should come first for each one. You can hold any search tool up against that list, and if you'd like help reading the results, bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-semantic-search) Starts with a free one-hour consultation.

## Sources

- [Reimers and Gurevych, Sentence-BERT](https://arxiv.org/abs/1908.10084), August 27, 2019
- [Karpukhin et al., Dense Passage Retrieval for Open-Domain Question Answering](https://arxiv.org/abs/2004.04906), April 10, 2020
- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401), May 22, 2020
- Related on **lowob**: [What is a knowledge graph?](https://lowob.com/research/what-is-a-knowledge-graph/), [What is a vector database?](https://lowob.com/research/what-is-a-vector-database/)

Next move: book **lowob** SYNAPSE to connect your tools: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Semantic Search?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-semantic-search/](https://lowob.com/research/what-is-semantic-search/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added how to read the misses in the search test.
- December 20, 2026: First published.
