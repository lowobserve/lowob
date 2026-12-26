# What Is Grounding in AI?

Source: https://lowob.com/research/what-is-grounding-in-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: Grounding ties a model's answer to a trusted source, such as retrieved documents or live search. History from the 2020 RAG paper and how makers sell it.

**Grounding is connecting a model's answer to a trusted source, such as retrieved documents or a live web search, so the answer can be checked against that source.** Grounding is the goal, and retrieval-augmented generation (RAG) is one method of reaching it. Google's documentation describes Grounding with Google Search as connecting the Gemini model to real-time web content, and its responses include inline URL citations. Grounding reduces hallucination but does not remove it.

**IN SHORT:** Grounding means making the AI answer from real sources you can check, not from memory. RAG and live search are two ways to do it. If an answer can't point to a source you can open, treat it as ungrounded.

## Key facts

| Fact | Detail |
| --- | --- |
| RAG introduced | Lewis et al., May 22, 2020: a general-purpose fine-tuning recipe for retrieval-augmented generation ([arXiv:2005.11401](https://arxiv.org/abs/2005.11401)) |
| What Google's feature does | Grounding with Google Search connects Gemini to real-time web content ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search)) |
| Google's price | $14 per 1,000 search queries after 5,000 free a month, on Gemini 3 and newer ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search)) |
| Response shape | Inline `url_citation` annotations with a url and title ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search)) |
| Google docs last updated | October 28, 2026; **lowob**'s copy is from November 2, 2026 ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search)) |
| Web search at other makers | Anthropic charges $10 per 1,000 searches plus tokens. OpenAI charges $10 per 1,000 calls plus content tokens ([What is function calling?](https://lowob.com/research/what-is-function-calling/)) |

![Term map: grounding in the center, linked to RAG, search grounding, citation, hallucination, knowledge cutoff, vector database and permission-aware retrieval.](https://lowob.com/assets/research/visuals/what-is-grounding-in-ai-1.svg)

Grounding is the goal; RAG and search are two ways to get there

Text version of this visual

- The term: Grounding (AI)
- Related: RAG: one method of grounding
- Related: Search grounding: live web as the source
- Related: Citation: shows which source backs a claim
- Related: Hallucination: what grounding reduces
- Related: Knowledge cutoff: what grounding works around
- Related: Vector database: often stores the sources
- Related: Permission-aware retrieval: only sources the user may see

## What is grounding in AI?

It's tying an answer to a source so a person can check it. Say someone asks an assistant about your refund policy. Instead of answering from memory, it fetches the policy page, quotes the 30-day line and links to it, so you can click through and see for yourself.

Part of the confusion is that people use the word three ways. It's a vendor feature (Google's Grounding with Google Search), it's a loose synonym for RAG, and in philosophy of mind there's the symbol grounding problem, which is about how words get meaning. This page is about the first two and has nothing to do with the third.

## How is grounding different from RAG?

RAG is a technique, and grounding is the outcome you're after, meaning answers tied to sources. RAG retrieves documents and gives them to a model, while live search is another way to supply sources. Lewis et al. introduced RAG on May 22, 2020. **lowob**'s page on [what retrieval-augmented generation is](https://lowob.com/research/what-is-retrieval-augmented-generation/) covers the how, and this one covers the what and why.

Grounding also isn't fine-tuning. Fine-tuning changes the model, while grounding supplies sources at request time (see [RAG vs fine-tuning](https://lowob.com/research/rag-vs-fine-tuning/)).

## What are the kinds of grounding?

There are three, and they differ by where the source comes from.

- **Your documents.** These are things like policies, contracts and help articles, which are usually found with RAG and often stored in a [vector database](https://lowob.com/research/what-is-a-vector-database/).
- **Live web search.** The model searches the web and answers from what it finds. Google, Anthropic and OpenAI all charge for it.
- **Permission-aware sources.** Only documents the asking user is allowed to see. See [what permission-aware retrieval is](https://lowob.com/research/what-is-permission-aware-retrieval/).

## What is a citation in a grounded answer?

It's a pointer from a claim to its source. In Google's responses these are inline url_citation annotations, each with a url and title. A citation lets a person check a claim in seconds, but it only shows where the claim came from and doesn't prove it's right.

For how AI systems pick which pages to cite, see [how LLMs choose sources](https://lowob.com/research/how-llms-choose-sources/).

![Flow: question, find sources, model answers from them, answer with citations, person checks a source.](https://lowob.com/assets/research/visuals/what-is-grounding-in-ai-2.svg)

A grounded answer, step by step

Text version of this visual

1. Trigger: Question
2. Tool call: Find sources: Documents or web search.
3. Agent step: Model answers from the sources
4. Output: Answer with citations
5. Person approves: Person checks the source

## What does grounding cost?

It depends on the maker. Google bills Grounding with Google Search for each search query the model runs, on Gemini 3 and newer. The first 5,000 a month are free, shared across those models, then it's $14 per 1,000. That's $0.014 a search query, and one request can run more than one. Gemini 2.5 and older models are billed per prompt instead.

Take Quillmoor, an example company. If it runs 20,000 search queries in a month, the first 5,000 are free and 15,000 are billed, so 15 × $14 = $210, before model token costs. One request can run several queries, and each is billed. That's an illustration from Google's published rate, which its [pricing page](https://ai.google.dev/gemini-api/docs/pricing) still showed on December 24, 2026.

At that volume the makers land close together. Anthropic and OpenAI both charge $10 per 1,000 searches, and **lowob** hasn't seen a free allowance listed for either, so 20,000 searches come to $200 at either one, against $210 at Google. Google's free 5,000 makes it the cheapest below 17,500 searches a month, where 12,500 billed at $14 and 17,500 billed at $10 both come to $175. Above that, the $10 rate wins. Those are search fees only. Token costs come on top, and a model that runs three searches to answer one question costs three times as much in fees as one that runs a single search, so count the searches in a test run before you compare prices. The $10 rates are on **lowob**'s page about [function calling](https://lowob.com/research/what-is-function-calling/).

**lowob** didn't price grounding with your own documents here.

## Does grounding stop hallucination?

No, it reduces it. The model can still misread or ignore a source, and the search can fetch a wrong one, so a person should check the sources on anything a client will see. For more, see [what AI hallucination is](https://lowob.com/research/what-is-ai-hallucination/).

## How do you check a grounded answer?

Each claim should point to a named source that you can open. If the sources are missing, or they don't support the claim, the answer isn't grounded.

## When is grounding not enough?

It isn't enough when the source is wrong, old or incomplete, because a grounded answer is only as good as what it was grounded in. It also doesn't help when there's no source at all, and that's why a good system says "not found" instead of filling the gap. For answers about recent events, see [what a knowledge cutoff is](https://lowob.com/research/what-is-a-knowledge-cutoff/), which is the gap that grounding works around.

## How it came about

| Date | Milestone | Source |
| --- | --- | --- |
| May 22, 2020 | Lewis et al. propose retrieval-augmented generation, combining a model with retrieved documents. | [arXiv:2005.11401](https://arxiv.org/abs/2005.11401) |
| Oct 28, 2026 | Google's grounding page is last updated. Billing is per search query on Gemini 3 and newer. | [Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search) |
| Dec 20, 2026 | Grounding is a priced product feature at Google, and Anthropic and OpenAI charge for web search too. | [Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search), [What is function calling?](https://lowob.com/research/what-is-function-calling/) |

## What lowob would do

Here's a checklist you can use this week.

1. Pick one question your team often asks an AI, and make it answer from a named source.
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

Yes. On Gemini 3 and newer it's $14 per 1,000 search queries after 5,000 free a month, according to Google's pricing page, read December 24, 2026.

### Does grounding make answers always correct?

No. The model can misread a source, or the search can fetch a wrong one.

### What does Grounding with Google Search do?

Google's docs say it connects the Gemini model to real-time web content, and responses carry inline URL citations.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Ask your AI tool one question your team gets often, and check whether every claim in the answer points to a source you can open. If it doesn't, bring that question to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-grounding-in-ai) Starts with a free one-hour consultation.

## Sources

- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, arXiv:2005.11401](https://arxiv.org/abs/2005.11401)
- [Google AI for Developers, Grounding with Google Search](https://ai.google.dev/gemini-api/docs/google-search)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Grounding in AI?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-grounding-in-ai/](https://lowob.com/research/what-is-grounding-in-ai/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added how older Gemini models are billed for grounding.
- December 23, 2026: Clarified that Google bills by search query, and added a cost comparison with Anthropic and OpenAI.
- December 20, 2026: First published.
