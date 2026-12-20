# What Is Grounding in AI?

Source: https://lowob.com/research/what-is-grounding-in-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Grounding ties a model's answer to a trusted source, such as retrieved documents or live search. History from the 2020 RAG paper and how makers sell it.

<section id="answer">

**Grounding is connecting a model's answer to a trusted source, such as retrieved documents or a live web search, so the answer can be checked against that source.** Grounding is the goal, and retrieval-augmented generation (RAG) is one method of reaching it. Google's documentation describes Grounding with Google Search as connecting the Gemini model to real-time web content, and its responses include inline URL citations. Grounding reduces hallucination but does not remove it.

</section>

**IN SHORT:** Grounding means making the AI answer from real sources you can check, not from memory. RAG and live search are two ways to do it. If an answer can't point to a source you can open, treat it as ungrounded.

## Key facts

| Fact | Detail |
|---|---|
| RAG introduced | Lewis et al., May 22, 2020: a general-purpose fine-tuning recipe for retrieval-augmented generation ([arXiv:2005.11401](https://arxiv.org/abs/2005.11401)) |
| What Google's feature does | Grounding with Google Search connects Gemini to real-time web content ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search)) |
| Google's price | $14 per 1,000 search requests after 5,000 free a month, on Gemini 3 and newer ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search)) |
| Response shape | Inline `url_citation` annotations with a url and title ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search)) |
| Google docs last updated | October 28, 2026; **lowob**'s copy is from November 2, 2026 ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search)) |
| Other makers' grounding products | Not read on December 20, 2026, so not covered here |

Visual: Grounding is the goal; RAG and search are two ways to get there

- The term: Grounding (AI)
- Related: RAG: one method of grounding
- Related: Search grounding: live web as the source
- Related: Citation: shows which source backs a claim
- Related: Hallucination: what grounding reduces
- Related: Knowledge cutoff: what grounding works around
- Related: Vector database: often stores the sources
- Related: Permission-aware retrieval: only sources the user may see

## What is grounding in AI?

It's tying an answer to a source so a person can check it. Instead of answering a question about your refund policy from memory, an assistant fetches the policy page, quotes the 30-day line and links to it. You click the link and see for yourself.

The word is used three ways, which causes confusion. It's a vendor feature (Google's Grounding with Google Search), a loose synonym for RAG, and, in philosophy of mind, the symbol grounding problem, which is about how words get meaning. This page is about the first two. It has nothing to do with the third.

## How is grounding different from RAG?

RAG is a technique. Grounding is the outcome: answers tied to sources. RAG retrieves documents and gives them to a model, and live search is another way to supply sources. Lewis et al. introduced RAG on May 22, 2020. **lowob**'s page on [what retrieval-augmented generation is](https://lowob.com/research/what-is-retrieval-augmented-generation/) covers the how, and this one covers the what and why.

Grounding also isn't fine-tuning. Fine-tuning changes the model, while grounding supplies sources at request time (see [RAG vs fine-tuning](https://lowob.com/research/rag-vs-fine-tuning/)).

## What are the kinds of grounding?

Three, by where the source comes from.

- **Your documents.** Policies, contracts, help articles, usually found with RAG. Often stored in a [vector database](https://lowob.com/research/what-is-a-vector-database/).
- **Live web search.** The model searches the web and answers from what it finds. Google sells this as a feature.
- **Permission-aware sources.** Only documents the asking user is allowed to see. See [what permission-aware retrieval is](https://lowob.com/research/what-is-permission-aware-retrieval/).

## What is a citation in a grounded answer?

A pointer from a claim to its source. In Google's responses these are inline url_citation annotations, each with a url and title. A citation lets a person check a claim in seconds. It doesn't prove the claim is right, only where it came from.

For how AI systems pick which pages to cite, see [how LLMs choose sources](https://lowob.com/research/how-llms-choose-sources/).

Visual: A grounded answer, step by step

1. Trigger: Question
2. Tool call: Find sources: Documents or web search.
3. Agent step: Model answers from the sources
4. Output: Answer with citations
5. Person approves: Person checks the source

## What does grounding cost?

It depends on the maker, and **lowob** only read Google's pricing. Google bills Grounding with Google Search per search query on Gemini 3 and newer: the first 5,000 requests a month are free, then it's $14 per 1,000. That's $0.014 a request.

For Quillmoor, an example company, that works out like this. At 20,000 grounded requests in a month, the first 5,000 are free and 15,000 are billed: 15 × $14 = $210, before model token costs. That's an illustration from Google's published rate. **lowob**'s copy of the docs dates from November 2, 2026, so recheck before you budget.

**lowob** didn't price grounding with your own documents here.

## Does grounding stop hallucination?

No. It reduces it. The model can misread or ignore a source, and the search can fetch a wrong one. A person should check sources for client-facing output. For more, see [what AI hallucination is](https://lowob.com/research/what-is-ai-hallucination/).

## How do you check a grounded answer?

Each claim should point to a named source you can open. If sources are missing, or don't support the claim, the answer isn't grounded.

## When is grounding not enough?

When the source is wrong, old or incomplete. A grounded answer is only as good as what it was grounded in. It also doesn't help when no source exists, which is why a good system says "not found" instead of filling the gap. For answers about recent events, see [what a knowledge cutoff is](https://lowob.com/research/what-is-a-knowledge-cutoff/), the gap that grounding works around.

## How it came about

| Date | Milestone | Source |
|---|---|---|
| May 22, 2020 | Lewis et al. propose retrieval-augmented generation, combining a model with retrieved documents. | [arXiv:2005.11401](https://arxiv.org/abs/2005.11401) |
| Oct 28, 2026 | Google's grounding page is last updated. Billing is per search query on Gemini 3 and newer. | [Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search) |
| Dec 20, 2026 | Grounding is a priced product feature at Google and a standard design pattern elsewhere. | [Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search) |

**lowob** left out the dates of chat products adding cited web search, and the 1990 symbol grounding paper, because **lowob** didn't read them. Grounding is now sold as a feature, built with RAG, and judged on whether each claim in an answer traces to a source.

## What we'd do

A checklist you can use this week:

1. Pick one question your team asks an AI often, and make it answer from a named source.
2. Check that every claim maps to a source.
3. Check that you can open the source from the answer.
4. Check that the source shows a date, and that it's current.
5. Make sure the system says "not found" when no source exists.
6. If you use Google's search grounding, recheck the pricing page before you budget.

## Common questions

### What is grounding in AI?

Tying an answer to a trusted source so it can be checked.

### Is grounding the same as RAG?

No. RAG is a way to ground answers. Search grounding is another.

### Does Google charge for grounding?

Yes, per search query on Gemini 3 and newer after a free monthly allowance, per Google's docs **lowob** read.

### Does grounding make answers always correct?

No. The model can misread a source, or the search can fetch a wrong one.

### What does Grounding with Google Search do?

Google's docs say it connects the Gemini model to real-time web content, and responses carry inline URL citations.

## Sources

- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, arXiv:2005.11401](https://arxiv.org/abs/2005.11401)
- [Google AI for Developers, Grounding with Google Search](https://ai.google.dev/gemini-api/docs/google-search)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is Retrieval-Augmented Generation (RAG)?](https://lowob.com/research/what-is-retrieval-augmented-generation/)
- [What Is AI Hallucination?](https://lowob.com/research/what-is-ai-hallucination/)
- [What Is Permission-Aware Retrieval?](https://lowob.com/research/what-is-permission-aware-retrieval/)
- [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/)
- [RAG vs Fine-Tuning: Which One Your Use Case Needs](https://lowob.com/research/rag-vs-fine-tuning/)
- [How AI Answer Engines Choose Which Sources to Cite](https://lowob.com/research/how-llms-choose-sources/)
