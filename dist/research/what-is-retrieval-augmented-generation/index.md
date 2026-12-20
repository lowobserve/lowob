# What Is Retrieval-Augmented Generation (RAG)?

Source: https://lowob.com/research/what-is-retrieval-augmented-generation/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-19
Updated: 2026-12-20
Function: Strategy

> Summary: RAG retrieves relevant content and gives it to a model before it answers. Dated history from the 2020 Lewis et al. paper, and what RAG does not fix.

<section id="answer">

**Retrieval-augmented generation (RAG) is a method in which a system first retrieves relevant content from a chosen source and then gives it to a language model, so the answer is written from that content instead of from memory alone.** The term comes from a May 2020 paper by Lewis and colleagues. In most business uses the source is a set of documents, searched by meaning with embeddings. RAG can ground answers and let a team cite sources, but it does not guarantee truth: poor retrieval gives poor answers.

</section>

**IN SHORT:** RAG looks up the relevant documents first, then lets the AI write its answer from them. It's a pattern many products implement, not a product, and it's only as good as the content and search behind it.

## Key facts

| Field | Value |
|---|---|
| Term | Retrieval-augmented generation (RAG) |
| Also called | Retrieval-based generation; grounding (loosely) |
| Created by | Patrick Lewis and colleagues, from Facebook AI Research, University College London and New York University ([arXiv](https://arxiv.org/abs/2005.11401)) |
| First released | arXiv, May 22, 2020; published at NeurIPS 2020 ([arXiv](https://arxiv.org/abs/2005.11401)) |
| Current version | Not versioned. A pattern with many variants: hybrid search, reranking, contextual retrieval, agentic RAG |
| Standard body | None |
| Typical parts | Chunking, embeddings, an index, retrieval, optional reranking, a prompt, a model |
| Related terms | Embeddings, vector database, semantic search, fine-tuning, long context, grounding, citations, knowledge base |
| Checked | December 20, 2026 |

## What is RAG?

Language models know what was in their training data, up to a cut-off date. They don't know your price list, last quarter's proposals or the terms in a client's contract, and you can't see where an answer came from. RAG fixes that by looking things up at the moment of the question.

Here's a case. An employee asks, "How many vacation days do new hires get?" A plain model might guess. A RAG system searches the HR handbook, finds the paragraph on leave, and asks the model to answer from it, with a link to the page, so the employee can check.

## How does RAG work, step by step?

There are two phases. In preparation, documents are split into chunks and indexed, commonly as embeddings in a [vector database](https://lowob.com/research/what-is-a-vector-database/), sometimes alongside a keyword index. At question time, the system finds the chunks closest to the question and adds them to the model's input with an instruction to answer from them.

Visual: RAG: look up first, then answer

1. Input: A person asks a question: In plain words.
2. Tool call: The system searches your content: By meaning and keywords.
3. Data: It picks the best passages: A few, with their sources.
4. Agent: The model writes from them: Told to use only that content.
5. Output: The answer shows its sources: Links to the documents.
6. Person approves: A person checks risky answers: Before they go out.
Notice the last step. The answer shows its sources, and a person checks the risky ones before they go out.

Each step can fail. Chunking can cut a sentence from the context that gives it meaning. Search can return near-matches instead of the right passage. The model can ignore what it was handed. That's why **lowob** would test retrieval on its own before judging the model.

## How did RAG come about?

Lewis and colleagues posted "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" on arXiv on May 22, 2020. Their model combined a retriever with a text generator, and it was published at NeurIPS 2020. It built on dense passage retrieval work from the month before.

| Date | Milestone | Source |
|---|---|---|
| Apr 10, 2020 | Karpukhin et al. post "Dense Passage Retrieval for Open-Domain Question Answering", the retrieval method Lewis et al. build on | [arXiv](https://arxiv.org/abs/2004.04906) |
| May 22, 2020 | Lewis et al. post the RAG paper on arXiv | [arXiv](https://arxiv.org/abs/2005.11401) |
| 2020 | The RAG paper appears at NeurIPS 2020 (month not confirmed) | [arXiv listing](https://arxiv.org/abs/2005.11401) |
| May 2024 | Stanford HAI work on legal research tools tests RAG-based products for hallucinations | [Stanford HAI](https://hai.stanford.edu/news/ai-trial-legal-models-hallucinate-1-out-6-or-more-benchmarking-queries) (cited on **lowob**'s earlier page; not re-fetched) |
| Sep 19, 2024 | Anthropic publishes "Contextual Retrieval" | [Anthropic](https://anthropic.com/research/contextual-retrieval) (cited on **lowob**'s earlier page; not re-fetched) |

Where it stands today: RAG is the standard way to let an assistant answer from a company's documents. Longer context windows reduce, but don't remove, the need for retrieval. Quality depends on content, chunking, retrieval and checks more than on the model.

## What is the original meaning vs today's?

In the 2020 paper, RAG meant a specific trained model that joined a retriever and a generator. In industry it usually means any system that retrieves text and puts it in a prompt. This page uses the industry meaning.

Vendors stretch the word further with "agentic RAG," "graph RAG" and "hybrid RAG." Treat those as variants of the pattern and ask what each one changes in practice.

## What does RAG not fix?

It doesn't guarantee correct answers. Vendors have described RAG as a cure for hallucination, and Stanford's 2024 study tested that on legal research tools. On **lowob**'s earlier page's reading, Lexis+ AI and Ask Practical Law AI produced incorrect information more than 17% of the time, and Westlaw AI-Assisted Research more than 34% of the time. These were specialist tools built on curated sources, and they have been updated since.

Retrieval itself can improve. Anthropic's Contextual Retrieval work reported, on its own test sets, 35% fewer failed retrievals from adding chunk context, 49% with keyword search added, and 67% with reranking. Those are vendor figures, but they point the same way as wider practice: hybrid search beats meaning-based search alone. See [what are embeddings?](https://lowob.com/research/what-are-embeddings/) and [what is semantic search?](https://lowob.com/research/what-is-semantic-search/)

The other thing RAG won't fix is the store. Duplicate proposals and out-of-date price sheets produce confident wrong answers. Keep a managed [knowledge base for AI](https://lowob.com/research/what-is-a-knowledge-base-for-ai/) behind it. For the AI-wide issue, see [what is AI hallucination?](https://lowob.com/research/what-is-ai-hallucination/)

## RAG vs fine-tuning vs long context

| Method | What it does | Suits |
|---|---|---|
| RAG | Fetches content at question time and supplies it in the prompt | Changing facts, answers that must cite sources |
| Fine-tuning | Trains the model on examples to change its behavior or style | Consistent behavior |
| Long context | Pastes content into the prompt without selecting | Smaller sets of documents |

RAG also isn't plain search: search returns documents, and RAG writes an answer from them. Comparisons live in [RAG vs fine-tuning](https://lowob.com/research/rag-vs-fine-tuning/) and [long context vs RAG](https://lowob.com/research/long-context-vs-rag/).

## How do you test a RAG system?

Test retrieval first, then the answer. **lowob**'s test plan:

1. Write 30 real questions with the correct source page for each.
2. Check that retrieval finds the right page for each, before judging the model.
3. Check that answers cite the page and say "not found" when the content is missing.
4. Re-run the test after every content or model change.
5. Name the owner of each source document.

## What we'd do

Write the 30 questions your team asks every week, with the right source page for each, and test retrieval before you choose a model. That one list is also your acceptance test for every future change. If retrieval misses a page, look at the page first: its title, its length and whether a newer version contradicts it. The model is rarely where the problem starts.

## Common questions

### What does RAG stand for?

Retrieval-augmented generation. A system retrieves relevant content from a chosen source and gives it to a language model so the answer is written from that content.

### Who invented RAG?

Patrick Lewis and colleagues, from Facebook AI Research, University College London and New York University, in a paper posted May 22, 2020 and published at NeurIPS 2020. It built on dense passage retrieval work from April 2020.

### Does RAG stop hallucinations?

No. It helps, but retrieval can miss the right passage and the model can still misstate it. Test retrieval separately, require citations, and keep a person in the loop for risky answers.

### What is the difference between RAG and fine-tuning?

RAG fetches content at question time and can use current documents. Fine-tuning trains the model to change behavior or style. RAG suits changing facts.

### Do I need a vector database for RAG?

Often, not always. Keyword search can work for small sets.

### Does long context replace RAG?

Not entirely. Cost, speed and accuracy still favor retrieval for large sets.

### Is RAG private?

Only if the tools and data flows you use are. Check retention terms.

### Is RAG a product?

No. It's a pattern many products implement.

## Sources

- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401), May 22, 2020
- [Karpukhin et al., Dense Passage Retrieval](https://arxiv.org/abs/2004.04906), April 10, 2020
- [Anthropic, Introducing Contextual Retrieval](https://anthropic.com/research/contextual-retrieval), September 19, 2024. Vendor research on its own test sets
- [Stanford HAI, AI on Trial: Legal Models Hallucinate in 1 out of 6 (or More) Benchmarking Queries](https://hai.stanford.edu/news/ai-trial-legal-models-hallucinate-1-out-6-or-more-benchmarking-queries), May 2024
- Related on **lowob**: [What is a vector database?](https://lowob.com/research/what-is-a-vector-database/), [What is a knowledge graph?](https://lowob.com/research/what-is-a-knowledge-graph/)

Next move: book **lowob** SYNAPSE to connect your tools: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.

## Related research

- [What Are Embeddings?](https://lowob.com/research/what-are-embeddings/)
- [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/)
- [Long Context Windows vs RAG](https://lowob.com/research/long-context-vs-rag/)
- [RAG vs Fine-Tuning: Which One Your Use Case Needs](https://lowob.com/research/rag-vs-fine-tuning/)
- [What Is AI Hallucination?](https://lowob.com/research/what-is-ai-hallucination/)
- [What Is a Knowledge Graph (for AI)?](https://lowob.com/research/what-is-a-knowledge-graph/)
