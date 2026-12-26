# Long Context Windows vs RAG

Source: https://lowob.com/research/long-context-vs-rag/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-04
Updated: 2026-12-23
Function: Strategy

> Summary: Use long context for a few documents you can load whole, and RAG for large, changing or permissioned collections. With costs worked out on one contract.

Long context means putting whole documents directly into the model's prompt and letting it read everything, while retrieval-augmented generation (RAG) means searching a store first and giving the model only the passages that look relevant. Long context is simpler and often more accurate on a bounded set of documents. RAG is cheaper, scales to large and changing collections, and is the natural place to enforce who may see what. On a single contract the cost gap is small. Asking 20 questions about a 60,000-token one costs about $0.26 in input with caching against $0.12 with RAG, on Claude Sonnet 5.6 list prices from December 23, 2026.

## What the two approaches mean

A context window is the amount of text a model can take in one request, and **lowob**'s explainer on [context engineering](https://lowob.com/research/what-is-context-engineering/) covers how teams decide what goes into it. With long context, your application loads the source material straight in, such as a full contract, a year of account emails or a product manual, and the model reads all of it for each question.

RAG adds a retrieval step, where documents are split into passages, indexed (usually as embeddings in a vector store) and searched at question time. The model only sees the top results, so quality depends on whether retrieval found the right passages and whether the model used them.

|  | Long context | RAG |
| --- | --- | --- |
| What the model sees | Everything loaded, every time | The passages retrieval selects |
| Setup effort | Low: load and ask | Higher: chunking, indexing, search tuning |
| Cost per question | High, scales with document size | Low, scales with passages returned |
| Corpus size | Bounded by the window | Effectively unbounded |
| Fresh content | Reload each time | Re-index changed documents |
| Typical failure | Misses facts buried in the middle | Retrieves the wrong passage, or none |
| Permissions | All-or-nothing per request | Can filter by user before the model sees anything |
| Traceability | Hard to say which part was used | Each answer can cite retrieved passages |

## What the research says

The best direct comparison is Li and colleagues' Retrieval Augmented Generation or Long-Context LLMs?, accepted to the EMNLP 2024 industry track. They found that with enough resources, long-context models outperformed RAG on average, but RAG's much lower cost remained its distinct advantage. Their hybrid, Self-Route, lets the model decide for each query whether the retrieved passages are enough, and it falls back to long context only when they aren't.

The advertised window size overstates what you can use. RULER, a 2024 benchmark, found that almost all 17 models tested scored near-perfectly on the basic needle-in-a-haystack test, yet almost all showed large drops on harder tasks as inputs grew, and only half stayed satisfactory at 32,000 tokens. Liu and colleagues' Lost in the Middle showed the position effect, with performance highest when the relevant fact sat at the start or end of the input. Both studies tested 2023 and 2024 models, so measure current models on your own documents and don't just trust a headline window.

Cost has moved too. Anthropic's documentation prices a five-minute cache write at 1.25 times the base input rate and a cache read at 0.1 times or less. So if you're asking about one document repeatedly in a short period, such as a contract under negotiation, caching makes long context much cheaper than the list price suggests. It doesn't help with a question that spans thousands of documents.

Here's what that looks like on one contract, using [Anthropic's list prices](https://platform.claude.com/docs/en/about-claude/pricing) for Claude Sonnet 5.6 on December 23, 2026 ($2 per million input tokens, $2.50 for a five-minute cache write and $0.10 for a cache read). Say the contract is 60,000 tokens and you ask 20 questions about it, never more than five minutes apart. Loading the whole thing each time costs $2.40 in input. With caching it's about $0.26. If retrieval sends 3,000 tokens of passages per question, it's $0.12. So on one document the saving from RAG is about 14 cents, and you'd choose on accuracy instead. Across thousands of documents you can't load everything, so retrieval is the only one of the two that works. The example is illustrative and leaves out the questions, the answers and the cost of running a search index.

## Which to choose

| Situation | Better fit | Why |
| --- | --- | --- |
| One contract, RFP or call transcript, many questions | Long context, with caching | Bounded, and the whole document matters |
| Comparing a few long documents side by side | Long context | Cross-references can get lost when text is chunked |
| Thousands of help articles, policies or past proposals | RAG | Too large for any window, and changes often |
| Users with different access rights | RAG with permission filters | Anything loaded into the prompt can show up in the answer |
| Answers that must cite a source | RAG | Retrieved passages give a natural citation |
| Mixed workload, uncertain which applies | Route per query | The Self-Route pattern: try retrieval, fall back to long context |

## The lowob view

**lowob**'s view is that retrieval is rarely the bottleneck, an argument made at length in [Why AI Memory Fails When the Data Is There](https://lowob.com/research/retrieval-is-not-the-bottleneck/). In the brain loop, long context and RAG are both choices about the wiring, meaning how material in the store reaches the reasoning step. Neither one fixes a store that holds the wrong material, and neither replaces the record.

Two rules follow from that. Permissions belong in the wiring, before the model, so if a sales rep shouldn't see a client's credit file, it must not enter the prompt, and a long window makes that easier to get wrong. The most valuable context is also often a past decision with its reason, like why a discount was approved or why a deal was lost. That lives in the record and comes back through retrieval, and a bigger window doesn't supply reasons nobody wrote down.

## What lowob would do

- **Load one contract or transcript whole.** Turn caching on if you'll ask a second question within five minutes. Writing the cache costs 1.25 times the input rate and reading it 0.1 times or less, so two questions cost about 1.35 times one full load instead of twice.
- **Use RAG for large, changing or permissioned collections.** It's cheaper per question and it can cite its sources.
- **Test the window on your own documents.** Benchmarks show performance falling well before the advertised limit.
- **Write down the reasons for past decisions.** Neither approach can supply a reason nobody recorded.

## Common questions

### Do long context windows make RAG obsolete?

No. Research finds long context can score higher on bounded tasks, but RAG costs far less, scales to large collections and lets you filter by permission. You can also combine the two.

### When should I use long context instead of RAG?

Use long context when the material is a handful of documents that fit comfortably in the window, the whole text matters, and the same users are allowed to see all of it.

### Is long context more accurate than RAG?

Often, yes. A 2024 EMNLP study found long-context models beat RAG on average when they had enough resources. Accuracy still drops with length and when key facts sit in the middle of the input.

## Sources and notes

- [Li et al., Retrieval Augmented Generation or Long-Context LLMs? A Comprehensive Study and Hybrid Approach](https://arxiv.org/abs/2407.16833), arXiv, July 2024, revised October 2024. Peer-reviewed industry paper (EMNLP 2024); tested models are now superseded.
- [Hsieh et al., RULER: What's the Real Context Size of Your Long-Context Language Models?](https://arxiv.org/abs/2404.06654v2), arXiv, April 2024. Academic benchmark; results for 2024 models.
- [Liu et al., Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/abs/2307.03172v3), arXiv, July 2023, revised November 2023. Academic preprint; tested models are now superseded.
- [Anthropic, Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), accessed November 2026. Vendor documentation; multipliers vary by model and change over time.
- [Anthropic, Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing), read December 23, 2026. Vendor list prices behind the worked example, which is **lowob**'s illustration.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Long Context Windows vs RAG. **lowob**. Published October 4, 2026, updated December 23, 2026. [https://lowob.com/research/long-context-vs-rag/](https://lowob.com/research/long-context-vs-rag/)

BibTeX

```
@online{lowob2026longcontextvsrag,
  author  = {{lowob RESEARCH}},
  title   = {Long Context Windows vs RAG},
  organization = {lowob},
  date    = {2026-10-04},
  urldate = {2026-10-04},
  url     = {https://lowob.com/research/long-context-vs-rag/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added when caching starts to pay off, and the cost comparison to the summary.
- December 23, 2026: Added a worked cost example comparing long context, caching and RAG on one contract, using Anthropic's prices read on December 23, 2026.
- Oct 4, 2026: First published.

## Next move

Take the AI use case your team relies on most and write down its corpus size, how often it changes and who may see it. If it's small, static and shared, try long context with caching. If not, keep retrieval and check its permission filters.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
