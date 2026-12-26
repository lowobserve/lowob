# What Is Retrieval-Augmented Generation (RAG)?

Source: https://lowob.com/research/what-is-retrieval-augmented-generation/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-19
Updated: 2026-12-24
Function: Strategy

> Summary: RAG retrieves relevant content and gives it to a model before it answers. Dated history from the 2020 Lewis et al. paper, and what RAG does not fix.

**Retrieval-augmented generation (RAG) is a method in which a system first retrieves relevant content from a chosen source and then gives it to a language model, so the answer is written from that content instead of from memory alone.** The term comes from a May 2020 paper by Lewis and colleagues. In most business uses the source is a set of documents, searched by meaning with embeddings. RAG can ground answers and let a team cite sources, but it does not guarantee truth: poor retrieval gives poor answers.

**IN SHORT:** RAG looks up the relevant documents first and then lets the AI write its answer from them. It's a pattern that many products implement rather than a product you buy, and it's only as good as the content and search behind it.

## Key facts

| Field | Value |
| --- | --- |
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

A language model knows what was in its training data, up to a cut-off date. It doesn't know your price list, last quarter's proposals or the terms in a client's contract, and you can't see where an answer came from. RAG fixes that by looking things up at the moment you ask.

Say an employee asks, "How many vacation days do new hires get?" A plain model might guess. A RAG system searches the HR handbook, finds the paragraph on leave and asks the model to answer from it, with a link to the page so the employee can check.

## How does RAG work, step by step?

There are two phases. To get ready, you split documents into chunks and index them, commonly as embeddings in a [vector database](https://lowob.com/research/what-is-a-vector-database/), sometimes alongside a keyword index. Then when someone asks a question, the system finds the chunks closest to it and adds them to the model's input with an instruction to answer from them.

![A person asks a question; the system searches your content; the best passages are selected; the model writes from them; the answer shows its sources; a person checks risky answers.](https://lowob.com/assets/research/visuals/what-is-retrieval-augmented-generation-2.svg)

RAG: look up first, then answer

Text version of this visual

1. Input: A person asks a question: In plain words.
2. Tool call: The system searches your content: By meaning and keywords.
3. Data: It picks the best passages: A few, with their sources.
4. Agent: The model writes from them: Told to use only that content.
5. Output: The answer shows its sources: Links to the documents.
6. Person approves: A person checks risky answers: Before they go out.

Notice the last step. The answer shows its sources, and a person checks the risky ones before they go out.

Each step can fail. Chunking can cut a sentence off from the context that gives it meaning, search can return near-matches instead of the right passage, and the model can ignore what it was handed. That's why **lowob** would test retrieval on its own before judging the model.

## How did RAG come about?

Lewis and colleagues posted "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" on arXiv on May 22, 2020. Their model combined a retriever with a text generator, and it was published at NeurIPS 2020. It built on dense passage retrieval work from the month before.

| Date | Milestone | Source |
| --- | --- | --- |
| Apr 10, 2020 | Karpukhin et al. post "Dense Passage Retrieval for Open-Domain Question Answering", the retrieval method Lewis et al. build on | [arXiv](https://arxiv.org/abs/2004.04906) |
| May 22, 2020 | Lewis et al. post the RAG paper on arXiv | [arXiv](https://arxiv.org/abs/2005.11401) |
| 2020 | The RAG paper appears at NeurIPS 2020 | [arXiv listing](https://arxiv.org/abs/2005.11401) |
| May 2024 | Stanford HAI work on legal research tools tests RAG-based products for hallucinations | [Stanford HAI](https://hai.stanford.edu/news/ai-trial-legal-models-hallucinate-1-out-6-or-more-benchmarking-queries) |
| Sep 19, 2024 | Anthropic publishes "Contextual Retrieval" | [Anthropic](https://anthropic.com/research/contextual-retrieval) |

Where it stands today: RAG is a common way to let an assistant answer from a company's documents. Longer context windows mean you need retrieval less, but they don't remove the need for it.

## What is the original meaning vs today's?

In the 2020 paper, RAG meant a specific trained model that joined a retriever and a generator. In industry it usually means any system that retrieves text and puts it in a prompt, and that's the meaning this page uses.

Vendors stretch the word further with "agentic RAG," "graph RAG" and "hybrid RAG." Treat those as variants of the pattern, and ask what each one changes in practice.

## What does RAG not fix?

It doesn't guarantee correct answers. Vendors have described RAG as a cure for hallucination, and Stanford put that to the test on legal research tools in a 2024 study. In it, Lexis+ AI and Ask Practical Law AI produced incorrect information more than 17% of the time, and Westlaw AI-Assisted Research more than 34% of the time. These were specialist tools built on curated sources, and part of the cause was [retrieved sources that didn't apply](https://lowob.com/research/retrieval-is-not-the-bottleneck/) to the question's jurisdiction or time period. The figures are from 2024, so they may not describe the current versions.

Retrieval itself can improve. Anthropic's Contextual Retrieval work reported, on its own test sets, 35% fewer failed retrievals from adding chunk context, 49% with keyword search added, and 67% with reranking. Those are vendor figures, but in them, adding keyword search did better than searching by meaning alone. See [what are embeddings?](https://lowob.com/research/what-are-embeddings/) and [what is semantic search?](https://lowob.com/research/what-is-semantic-search/)

The other thing RAG won't fix is what you've got stored. Duplicate proposals and out-of-date price sheets produce confident wrong answers, so keep a managed [knowledge base for AI](https://lowob.com/research/what-is-a-knowledge-base-for-ai/) behind it. For the AI-wide issue, see [what is AI hallucination?](https://lowob.com/research/what-is-ai-hallucination/)

## RAG vs fine-tuning vs long context

| Method | What it does | Suits |
| --- | --- | --- |
| RAG | Fetches content at question time and supplies it in the prompt | Changing facts, answers that must cite sources |
| Fine-tuning | Trains the model on examples to change its behavior or style | Consistent behavior |
| Long context | Pastes content into the prompt without selecting | Smaller sets of documents |

RAG isn't plain search either, since search returns documents and RAG writes an answer from them. If you're weighing the options, see [RAG vs fine-tuning](https://lowob.com/research/rag-vs-fine-tuning/) and [long context vs RAG](https://lowob.com/research/long-context-vs-rag/).

## How do you test a RAG system?

Test retrieval first, then the answer. Here's **lowob**'s test plan:

1. Write 30 real questions with the correct source page for each.
2. Check that retrieval finds the right page for each, before judging the model.
3. Check that answers cite the page and say "not found" when the content is missing.
4. Re-run the test after every content or model change.
5. Name the owner of each source document.

## What lowob would do

Build that list of 30 questions before you choose a model, because it also works as your acceptance test for every change you make later. If retrieval misses a page, look at the page first, meaning its title, its length and whether a newer version contradicts it. Those are cheaper to fix than swapping the model.

## Common questions

### What does RAG stand for?

Retrieval-augmented generation. A system retrieves relevant content from a chosen source and gives it to a language model so the answer is written from that content.

### Who invented RAG?

Patrick Lewis and colleagues, from Facebook AI Research, University College London and New York University, in a paper posted May 22, 2020 and published at NeurIPS 2020. It built on dense passage retrieval work from April 2020.

### Does RAG stop hallucinations?

No. It helps, but retrieval can miss the right passage and the model can still misstate it. So test retrieval separately, require citations and keep a person in the loop for risky answers.

### What is the difference between RAG and fine-tuning?

RAG fetches content at question time and can use current documents, while fine-tuning trains the model to change behavior or style. If your facts change, RAG is the one that suits.

### Do I need a vector database for RAG?

Often you do, but not always. Keyword search can work for small sets, and [Anthropic's 2024 post](https://anthropic.com/research/contextual-retrieval) says a knowledge base under 200,000 tokens, about 500 pages, may not need retrieval at all, because the whole thing can go in the prompt.

### Does long context replace RAG?

Not entirely. Long context can be more accurate when all the documents fit in the window, but retrieval costs less per question and copes with collections too big for any window. See [long context vs RAG](https://lowob.com/research/long-context-vs-rag/).

### Is RAG private?

Only if the tools and data flows you use are. Check the retention terms, and check that the search respects who's allowed to open each document, which is what [permission-aware retrieval](https://lowob.com/research/what-is-permission-aware-retrieval/) does.

### Is RAG a product?

No. It's a pattern many products implement.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one set of documents your team keeps getting asked about, and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-retrieval-augmented-generation) Starts with a free one-hour consultation.

## Sources

- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401), May 22, 2020
- [Karpukhin et al., Dense Passage Retrieval](https://arxiv.org/abs/2004.04906), April 10, 2020
- [Anthropic, Introducing Contextual Retrieval](https://anthropic.com/research/contextual-retrieval), September 19, 2024. Vendor research on its own test sets
- [Stanford HAI, AI on Trial: Legal Models Hallucinate in 1 out of 6 (or More) Benchmarking Queries](https://hai.stanford.edu/news/ai-trial-legal-models-hallucinate-1-out-6-or-more-benchmarking-queries), May 2024
- Related on **lowob**: [What is a vector database?](https://lowob.com/research/what-is-a-vector-database/), [What is a knowledge graph?](https://lowob.com/research/what-is-a-knowledge-graph/)

Next move: book **lowob** SYNAPSE to connect your tools: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

Checked December 20, 2026. By **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Retrieval-Augmented Generation (RAG)?. **lowob**. Published July 19, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-retrieval-augmented-generation/](https://lowob.com/research/what-is-retrieval-augmented-generation/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the size below which you may not need retrieval, and why some legal research tools gave wrong answers.
- December 23, 2026: Corrected the answer on whether long context replaces RAG, and confirmed the Contextual Retrieval date and figures.
- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.
- [Why AI Memory Fails When the Data Is There](https://lowob.com/research/retrieval-is-not-the-bottleneck/)
- [Your CRM Is the Company's Memory](https://lowob.com/research/company-brain/12-clean-data/)
- [Supersede, Never Overwrite](https://lowob.com/research/supersede-never-overwrite/)
- [The Context Layer, Followed Through One Account](https://lowob.com/research/the-context-layer-followed-through-one-account/)
