# What Is a Knowledge Cutoff? Dates for Current Models

Source: https://lowob.com/research/what-is-a-knowledge-cutoff/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A knowledge cutoff is the date after which a model has no reliable knowledge. Dec 2026 cutoffs for Claude and GPT-6 models and how makers define it.

<section id="answer">

**A knowledge cutoff is the date after which a language model has no reliable knowledge of the world, because its training data stops there.** Makers define the date differently. Anthropic's docs list a reliable knowledge cutoff, which can be earlier than its training data cutoff. On December 20, 2026, all four current Claude models list a reliable knowledge cutoff of June 2026, and OpenAI lists May 18 or June 1, 2026 for its GPT-6 models. Anything after the cutoff has to be supplied by search or retrieval.

</section>

**IN SHORT:** A knowledge cutoff is the date when an AI stopped learning. It knows nothing reliable after that day. Today that's about 6 to 7 months back, so for anything recent, give the model a search tool or your documents.

## Key facts

| Fact | Detail |
|---|---|
| Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 | Reliable knowledge cutoff June 2026 ([Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| GPT-6.3 Astra | May 18, 2026 ([OpenAI docs, Models](https://developers.openai.com/api/docs/models)) |
| GPT-6.2 Sol | June 1, 2026 ([OpenAI docs, Models](https://developers.openai.com/api/docs/models)) |
| GPT-6.1 Terra | June 1, 2026 ([OpenAI docs, Models](https://developers.openai.com/api/docs/models)) |
| GPT-6 Luna | May 18, 2026 ([OpenAI docs, Models](https://developers.openai.com/api/docs/models)) |
| Google Gemini | Not listed on the copy of the Gemini models page **lowob** read, dated November 2, 2026 ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)) |
| Anthropic training data cutoff | Not given on the models overview, which points to Anthropic's Transparency Hub ([Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)). **lowob** didn't read that hub |
| Age of the cutoff on December 20, 2026 | About 6 to 7 months (**lowob**'s arithmetic from the dates above) |

Visual: A knowledge cutoff is where the model's own knowledge stops; search and retrieval cover the rest

- The term: Knowledge cutoff
- Related: Training data: what the model learned from
- Related: Grounding: adds facts after the cutoff
- Related: RAG: retrieves current documents
- Related: Web search tool: fetches live pages
- Related: Hallucination: likely for post-cutoff facts
- Related: Model version: each version has its own cutoff
- Related: Context window: where fresh facts are placed

## What is a knowledge cutoff?

It's the edge of what a model learned. A model is trained once, on data collected up to a date. After that its own knowledge doesn't update. Other names: training cutoff, training data cutoff, and Anthropic's term, reliable knowledge cutoff.

You ask a model with a June 2026 cutoff who won a game last month. It can't know. If it answers anyway, that's a hallucination (see [what AI hallucination is](https://lowob.com/research/what-is-ai-hallucination/)). If it has a search tool, it can look the answer up.

## Why do models have one?

Training happens once, on a fixed pile of data. The GPT-3 paper describes a trained model used at test time without further training, and **lowob**'s reading is that its knowledge is frozen at that point. New facts have to come from somewhere else. For the plain-language version of how a model is built, see [what a large language model is](https://lowob.com/research/what-is-a-large-language-model/).

## How do makers define it?

Not the same way. Anthropic lists a reliable knowledge cutoff and says its training data cutoff, which can be later, sits in its Transparency Hub. OpenAI lists a knowledge cutoff for each GPT-6 model. Google's models page copy **lowob** read lists none.

So compare definitions before you compare dates. A "reliable" cutoff and a "training data" cutoff aren't the same thing, and other makers may use one term for both.

## What are the cutoff dates of current models?

As of December 20, 2026:

| Maker | Models | Cutoff |
|---|---|---|
| Anthropic | Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 | June 2026 (reliable knowledge cutoff) |
| OpenAI | GPT-6.3 Astra, GPT-6 Luna | May 18, 2026 |
| OpenAI | GPT-6.2 Sol, GPT-6.1 Terra | June 1, 2026 |
| Google | Gemini models | Not listed on the page **lowob** read |

Every new version brings a new cutoff, so this table goes stale at the next release. Each model version has its own date (see [model versions and snapshots](https://lowob.com/research/model-versions-and-snapshots/)).

Visual: Cutoff, release, today

1. Data: Training data ends: Knowledge cutoff: Jun 2026 (Claude, Dec 20, 2026).
2. Agent step: Model finished and tested: Release date comes later.
3. Trigger: Model is released
4. Tool call: You ask today (Dec 20, 2026): About 6 months after the cutoff.
5. Output: Search or documents fill the gap

## What happens to questions after the cutoff?

The model guesses unless it's given the facts. A model's answer about anything after its cutoff is a guess unless a search or a document supplies it. A guess delivered in a confident tone is a hallucination. There's a quieter case too: a model past its cutoff can be right for its training date and wrong today.

## How do search and retrieval fill the gap?

They put current facts into the request. Retrieval-augmented generation gives the model retrieved text so its answers aren't limited to what's in its parameters. The RAG paper (Lewis et al., May 22, 2020) proposed this. Google's docs describe Grounding with Google Search as connecting Gemini to real-time web content. For the methods, see [what retrieval-augmented generation is](https://lowob.com/research/what-is-retrieval-augmented-generation/) and [what grounding is](https://lowob.com/research/what-is-grounding-in-ai/).

Does web search remove the cutoff problem? It narrows it. Search can supply recent facts, but the model can misread results, so show the sources and their dates.

## Is the cutoff the same as the release date?

No. Models are released after their cutoff, often by months. The context window is a different thing again: the cutoff is when learning stopped, and the context window is how much the model can read in one request (see [what a context window is](https://lowob.com/research/what-is-a-context-window/)).

## How should you check a model's cutoff?

Read the maker's models page. Anthropic's lists it in the models overview, and OpenAI's lists it for each GPT-6 model. Then ask the questions below.

## How it came about

| Date | Milestone | Source |
|---|---|---|
| May 22, 2020 | The RAG paper proposes giving a model retrieved text so its answers are not limited to what is in its parameters. | [Lewis et al., arXiv:2005.11401](https://arxiv.org/abs/2005.11401) |
| May 28, 2020 | The GPT-3 paper uses a fixed trained model at test time without further training. | [Brown et al., arXiv:2005.14165](https://arxiv.org/abs/2005.14165) |
| Oct 28, 2026 | Google's docs list Grounding with Google Search as a way to connect Gemini to real-time web content (page last updated this day). | [Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search) |
| Dec 20, 2026 | Anthropic lists a reliable knowledge cutoff of June 2026 for all four current models. OpenAI lists May 18 or June 1, 2026. | [Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview), [OpenAI docs](https://developers.openai.com/api/docs/models) |

**lowob** doesn't know when chat products first added web search, so that row is left out. Cutoffs now sit roughly 6 to 7 months before today's date.

## What we'd do

1. Look up the cutoff for each model you use, on the maker's page, and write it in your change log.
2. Note whether it's a reliable knowledge cutoff or a training data cutoff.
3. For anything recent, give the model search or your own documents.
4. Show the date of the source next to each fact in the answer.
5. Recheck after every model change.

Quillmoor, an example company, answers customer questions about its own shipping policy. The model's cutoff is irrelevant there, because the policy page is supplied with each request. For news and prices it matters, so those answers go through search and show the source date.

## Common questions

### What is a knowledge cutoff?

The date after which a model has no reliable knowledge, because its training data stops there.

### What is Claude's knowledge cutoff?

As of December 20, 2026, Anthropic lists a reliable knowledge cutoff of June 2026 for Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5.

### What is the GPT-6 knowledge cutoff?

OpenAI lists May 18, 2026 for GPT-6.3 Astra and GPT-6 Luna, and June 1, 2026 for GPT-6.2 Sol and GPT-6.1 Terra.

### Can a model with a cutoff answer recent questions?

Only if it's given search or documents. Otherwise it may guess.

### Is the cutoff the same as the training data cutoff?

Not always. Anthropic lists a reliable knowledge cutoff and says training data cutoffs sit in its Transparency Hub.

## Sources

- [Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- [Google AI for Developers, Gemini models](https://ai.google.dev/gemini-api/docs/models)
- [Google AI for Developers, Grounding with Google Search](https://ai.google.dev/gemini-api/docs/google-search)
- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, arXiv:2005.11401](https://arxiv.org/abs/2005.11401)
- [Brown et al., Language Models are Few-Shot Learners, arXiv:2005.14165](https://arxiv.org/abs/2005.14165)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is a Large Language Model (LLM)?](https://lowob.com/research/what-is-a-large-language-model/)
- [What Is Retrieval-Augmented Generation (RAG)?](https://lowob.com/research/what-is-retrieval-augmented-generation/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [What Is AI Hallucination?](https://lowob.com/research/what-is-ai-hallucination/)
- [How AI Answer Engines Choose Which Sources to Cite](https://lowob.com/research/how-llms-choose-sources/)
