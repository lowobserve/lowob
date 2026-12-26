# What Is a Knowledge Cutoff? Dates for Current Models

Source: https://lowob.com/research/what-is-a-knowledge-cutoff/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: A knowledge cutoff is the date after which a model has no reliable knowledge. Dec 2026 cutoffs for Claude and GPT-6 models and how makers define it.

**A knowledge cutoff is the date after which a language model has no reliable knowledge of the world, because its training data stops there.** On December 23, 2026, Anthropic lists October 2026 for Claude Opus 5.6 and Sonnet 5.6, and June 2026 for Fable 5.2 and Haiku 5.5. On December 20, OpenAI listed May 18 or June 1, 2026 for its GPT-6 models. Makers define the date differently, and Anthropic's is a reliable knowledge cutoff, which can be earlier than its training data cutoff. Anything after the cutoff has to be supplied by search or retrieval.

**IN SHORT:** A knowledge cutoff is the date when an AI stopped learning, and it knows nothing reliable after that day. For current Claude and GPT-6 models that's about 2 to 7 months back, so for anything recent, give the model a search tool or your documents.

## Key facts

| Fact | Detail |
| --- | --- |
| Claude Opus 5.6, Sonnet 5.6 | Reliable knowledge cutoff October 2026 ([Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview), December 23, 2026) |
| Claude Fable 5.2, Haiku 5.5 | Reliable knowledge cutoff June 2026 ([Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview), December 23, 2026) |
| GPT-6.3 Astra | May 18, 2026 ([OpenAI docs, Models](https://developers.openai.com/api/docs/models)) |
| GPT-6.2 Sol | June 1, 2026 ([OpenAI docs, Models](https://developers.openai.com/api/docs/models)) |
| GPT-6.1 Terra | June 1, 2026 ([OpenAI docs, Models](https://developers.openai.com/api/docs/models)) |
| GPT-6 Luna | May 18, 2026 ([OpenAI docs, Models](https://developers.openai.com/api/docs/models)) |
| Google Gemini | Not listed on the copy of the Gemini models page **lowob** read, dated November 2, 2026 ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)) |
| Anthropic training data cutoff | Not given on the models overview, which points to Anthropic's Transparency Hub ([Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)). **lowob** didn't read that hub |
| Age of the cutoff on December 23, 2026 | About 2 months for Opus 5.6 and Sonnet 5.6, and about 6 to 7 months for the rest (**lowob**'s arithmetic from the dates above) |

![Term map: knowledge cutoff in the center, linked to training data, grounding, RAG, web search, hallucination, model version and context window.](https://lowob.com/assets/research/visuals/what-is-a-knowledge-cutoff-1.svg)

A knowledge cutoff is where the model's own knowledge stops; search and retrieval cover the rest

Text version of this visual

- The term: Knowledge cutoff
- Related: Training data: what the model learned from
- Related: Grounding: adds facts after the cutoff
- Related: RAG: retrieves current documents
- Related: Web search tool: fetches live pages
- Related: Hallucination: likely for post-cutoff facts
- Related: Model version: each version has its own cutoff
- Related: Context window: where fresh facts are placed

## What is a knowledge cutoff?

It's the edge of what a model learned. A model is trained once, on data collected up to a date, and after that its own knowledge doesn't update. You'll also see it called a training cutoff or training data cutoff, and Anthropic's term is reliable knowledge cutoff.

Say you ask a model with a June 2026 cutoff who won a game last month. It can't know, and if it answers anyway, that's a hallucination (see [what AI hallucination is](https://lowob.com/research/what-is-ai-hallucination/)). If it has a search tool, it can look the answer up.

## Why do models have one?

Training happens once, on a fixed pile of data. The GPT-3 paper describes a trained model used at test time without further training, and **lowob**'s reading is that its knowledge is frozen at that point. New facts have to come from somewhere else. For the plain-language version of how a model is built, see [what a large language model is](https://lowob.com/research/what-is-a-large-language-model/).

## How do makers define it?

They don't all define it the same way. Anthropic lists a reliable knowledge cutoff and says its training data cutoff, which can be later, sits in its Transparency Hub. OpenAI lists a knowledge cutoff for each GPT-6 model, and the copy of Google's models page that **lowob** read lists none.

So compare definitions before you compare dates, since a "reliable" cutoff and a "training data" cutoff aren't the same thing, and other makers may use one term for both.

## What are the cutoff dates of current models?

As of December 23, 2026 for Anthropic and December 20, 2026 for OpenAI. The Gemini page copy is dated November 2, 2026.

| Maker | Models | Cutoff |
| --- | --- | --- |
| Anthropic | Opus 5.6, Sonnet 5.6 | October 2026 (reliable knowledge cutoff) |
| Anthropic | Fable 5.2, Haiku 5.5 | June 2026 (reliable knowledge cutoff) |
| OpenAI | GPT-6.3 Astra, GPT-6 Luna | May 18, 2026 |
| OpenAI | GPT-6.2 Sol, GPT-6.1 Terra | June 1, 2026 |
| Google | Gemini models | Not listed on the page **lowob** read |

Every new version brings its own cutoff, so this table goes stale at the next release. It happened to this page within a day. Opus 5.5 and Sonnet 5.5 listed June 2026, and the 5.6 versions that replaced them on December 21, 2026 list October (see [model versions and snapshots](https://lowob.com/research/model-versions-and-snapshots/)).

![Timeline flow: training data ends at the cutoff, the model is finished and released later, and search or documents supply anything after the cutoff.](https://lowob.com/assets/research/visuals/what-is-a-knowledge-cutoff-2.svg)

Cutoff, release, today

Text version of this visual

1. Data: Training data ends: Knowledge cutoff: Jun 2026 (Claude Fable 5.2, Dec 20, 2026).
2. Agent step: Model finished and tested: Release date comes later.
3. Trigger: Model is released
4. Tool call: You ask today (Dec 20, 2026): About 6 months after the cutoff.
5. Output: Search or documents fill the gap

## What happens to questions after the cutoff?

Unless it's given the facts, the model guesses. A model's answer about anything after its cutoff is a guess unless a search or a document supplies it, and when a guess like that comes in a confident tone, it's a hallucination. There's a quieter case too, where a model past its cutoff is right for its training date and wrong today.

## How do search and retrieval fill the gap?

They put current facts into the request. Retrieval-augmented generation gives the model retrieved text, so its answers aren't limited to what's in its parameters, and the RAG paper (Lewis et al., May 22, 2020) proposed this. Google's docs describe Grounding with Google Search as connecting Gemini to real-time web content. For the methods, see [what retrieval-augmented generation is](https://lowob.com/research/what-is-retrieval-augmented-generation/) and [what grounding is](https://lowob.com/research/what-is-grounding-in-ai/).

Does web search remove the cutoff problem? It narrows it. Search can supply recent facts, but the model can still misread the results, so show the sources and their dates.

## Is the cutoff the same as the release date?

No. Models are released after their cutoff, often by months. Claude Fable 5.2 came out on November 9, 2026 with a June cutoff, so it was more than four months behind on its first day, while Opus 5.6 came out on December 21 with an October cutoff. So look up the date even for a model that's just been released. The context window is a different thing again. The cutoff is when learning stopped, and the context window is how much the model can read in one request (see [what a context window is](https://lowob.com/research/what-is-a-context-window/)).

## How should you check a model's cutoff?

Read the maker's models page. Anthropic's lists it in the models overview, and OpenAI's lists it for each GPT-6 model. Check the exact version you're using, because two versions in the same line can have different dates, as Opus 5.5 (June 2026) and Opus 5.6 (October 2026) do.

## How it came about

| Date | Milestone | Source |
| --- | --- | --- |
| May 22, 2020 | The RAG paper proposes giving a model retrieved text so its answers are not limited to what is in its parameters. | [Lewis et al., arXiv:2005.11401](https://arxiv.org/abs/2005.11401) |
| May 28, 2020 | The GPT-3 paper uses a fixed trained model at test time without further training. | [Brown et al., arXiv:2005.14165](https://arxiv.org/abs/2005.14165) |
| Oct 28, 2026 | Google's docs list Grounding with Google Search as a way to connect Gemini to real-time web content (page last updated this day). | [Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search) |
| Dec 20 to 23, 2026 | Anthropic lists a reliable knowledge cutoff of June 2026 for Fable 5.2 and Haiku 5.5, and October 2026 for Opus 5.6 and Sonnet 5.6, released December 21. OpenAI lists May 18 or June 1, 2026. | [Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview), [OpenAI docs](https://developers.openai.com/api/docs/models) |

Cutoffs for current Claude and GPT-6 models now sit roughly 2 to 7 months behind today's date.

## What lowob would do

1. Look up the cutoff for each model you use, on the maker's page, and write it in your change log.
2. Note whether it's a reliable knowledge cutoff or a training data cutoff.
3. For anything recent, give the model search or your own documents.
4. Show the date of the source next to each fact in the answer.
5. Recheck after every model change.

Say Quillmoor, an example company, answers customer questions about its own shipping policy. The model's cutoff is irrelevant there, because the policy page is supplied with each request. It does matter for news and prices, so those answers go through search and show the source date.

## Common questions

### What is a knowledge cutoff?

It's the date after which a model has no reliable knowledge, because its training data stops there.

### What is Claude's knowledge cutoff?

As of December 23, 2026, Anthropic lists a reliable knowledge cutoff of October 2026 for Opus 5.6 and Sonnet 5.6, and June 2026 for Fable 5.2 and Haiku 5.5.

### What is the GPT-6 knowledge cutoff?

As of December 20, 2026, OpenAI lists May 18, 2026 for GPT-6.3 Astra and GPT-6 Luna, and June 1, 2026 for GPT-6.2 Sol and GPT-6.1 Terra.

### Can a model with a cutoff answer recent questions?

Only if it's given search or documents. Without those it may guess.

### Is the cutoff the same as the training data cutoff?

Not always. Anthropic lists a reliable knowledge cutoff and says its training data cutoffs sit in its Transparency Hub.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

List the AI models your team uses, look up the cutoff for each one on its maker's page, and bring the list to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-a-knowledge-cutoff) Starts with a free one-hour consultation.

## Sources

- [Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- [Google AI for Developers, Gemini models](https://ai.google.dev/gemini-api/docs/models)
- [Google AI for Developers, Grounding with Google Search](https://ai.google.dev/gemini-api/docs/google-search)
- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, arXiv:2005.11401](https://arxiv.org/abs/2005.11401)
- [Brown et al., Language Models are Few-Shot Learners, arXiv:2005.14165](https://arxiv.org/abs/2005.14165)

*Checked December 20, 2026, with Anthropic's dates checked again December 23. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Knowledge Cutoff? Dates for Current Models. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-knowledge-cutoff/](https://lowob.com/research/what-is-a-knowledge-cutoff/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added how far behind Claude Fable 5.2 and Opus 5.6 were on the day they came out.
- December 23, 2026: Updated Anthropic's cutoffs. Claude Opus 5.6 and Sonnet 5.6 replaced the 5.5 versions on December 21, 2026 and list October 2026.
- December 20, 2026: First published.
