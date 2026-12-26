# What Is Context Engineering?

Source: https://lowob.com/research/what-is-context-engineering/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-06-14
Updated: 2026-12-23
Function: Strategy

> Summary: Context engineering is choosing what an AI model sees at each step: instructions, data, tools and history. Why it beats prompt tweaking, and how to start.

Context engineering is the practice of choosing and maintaining the information an AI model sees at each step of a task: its instructions, the documents and records retrieved for it, the results of tools it calls and the history of the conversation. It extends prompt engineering from the wording of a request to everything around it. The discipline exists because models get worse when they're given too much, and you're better off with the right few facts than a full data dump.

## What context engineering means

The term spread in mid-2025. Shopify's chief executive Tobi Lütke called it a core skill, and Andrej Karpathy, formerly of OpenAI, described it as the "delicate art and science of filling the context window with just the right information for the next step." In September 2025 Anthropic published engineering guidance defining it as the set of strategies for curating and maintaining the optimal set of tokens during inference.

It differs from prompt engineering in scope. Prompt engineering is about how you write the instructions, while context engineering covers the whole state the model works from, including system instructions, tool definitions, retrieved data and message history. An agent that runs many steps has a different state at every one of them, so you're curating continuously and not as a one-off.

| Prompt engineering | Context engineering |
| --- | --- |
| Wording one request well | Choosing everything the model sees |
| Mostly a writing task | A data and systems task |
| Done once per template | Done at every step of a task |
| Fixes tone and format | Fixes accuracy and relevance |

## Why it matters for a commercial team

It comes down to one finding, which is that larger context windows don't solve the problem. Chroma's research team tested 18 models in 2025 and found that performance "grows increasingly unreliable as input length grows." Distractors in the input made it worse. Earlier, Liu and colleagues showed in "Lost in the Middle" that models recall information best when it sits at the beginning or end of a long input.

Anthropic's guidance also uses the term "context rot", which was the title of Chroma's report two months earlier, and describes a model's attention as a finite budget. Every extra token draws on it.

What this means in practice is that an assistant preparing you for a renewal call doesn't need the whole CRM history, every email and every document in the account folder. It needs the current contract terms, open issues, the last three interactions, decisions already made about this account, and the stakeholders. If you give it everything, the brief gets longer and tends to be less accurate.

In **lowob**'s model of the enterprise brain, this is the wiring stage. The store holds the data, and the context layer decides which slice of it reaches the model for a given task. Decision records with a reason, owner and status are some of the most valuable context you can give it, because they tell the model what's already been agreed and why.

## How to start: four techniques

Anthropic's guidance describes several techniques for agents working on long tasks, and each one has a direct commercial equivalent.

| Technique | What it does | Commercial example |
| --- | --- | --- |
| Just-in-time retrieval | Keeps references, such as record IDs or links, and loads data only when needed | An assistant fetches the contract only when asked about terms |
| Compaction | Summarizes a long session and restarts with the summary | A multi-day deal review carries forward a short summary in place of every message |
| Structured notes | The agent writes notes to a file outside its context and reads them later | A running account note of decisions and open questions |
| Sub-agents | Focused agents work in clean context and return condensed results | One agent reads support tickets and returns a five-line summary for the brief |

There are three common mistakes. One is connecting every system and letting the model sort it out, and another is relying on a larger context window when what you need is better selection. The third is letting stale data in. A CRM field last updated a year ago can be worse than an empty one, because the model is likely to treat it as true.

A good place to start is to take one recurring task and write down the fields and documents a skilled person would actually look at. That list is your first version of the task's context.

## What lowob would do

- **Give it less, and choose it well.** As irrelevant context grows, the model gets less accurate.
- **Design per task.** A renewal brief and a pipeline review need different slices of the same data.
- **Put decisions in the context.** When the model can see what was agreed and why, it's less likely to reopen settled questions.
- **Clean before you connect.** A model can repeat a stale field as a confident error.

## Common questions

### What is the difference between context engineering and prompt engineering?

Prompt engineering is about wording instructions. Context engineering covers everything the model sees, including retrieved data, tool results and history, and manages it at every step. There's a longer comparison in [prompt engineering vs context engineering](https://lowob.com/research/prompt-engineering-vs-context-engineering/).

### Does a bigger context window remove the need for context engineering?

No. Studies including Chroma's 2025 test of 18 models show that accuracy degrades as input length grows, so you still have to select the right information.

### What is context rot?

Context rot is the decline in a model's ability to recall information accurately as its context fills with more tokens. Chroma used the term as the title of its July 2025 report, and Anthropic's September 2025 guidance uses it too.

### How do I start with context engineering?

Pick one recurring task, list the records and documents a skilled person uses for it, and give the assistant only those. Then measure accuracy before you add more.

## Sources and notes

- [Anthropic, Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), September 29, 2025. Vendor engineering guidance.
- [Chroma, Context rot: how increasing input tokens impacts LLM performance](https://www.trychroma.com/research/context-rot), July 14, 2025. Vendor research; Chroma sells retrieval infrastructure.
- [Liu et al., Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/abs/2307.03172v3), arXiv, July 2023 (revised November 2023). Academic paper; tested models of that period.
- Karpathy and Lütke remarks, June 2025, as reported by [The Decoder](https://the-decoder.com/shopify-ceo-and-ex-openai-researcher-agree-that-context-engineering-beats-prompt-engineering/). Social media posts reported by trade press.
- The commercial mappings are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Context Engineering?. **lowob**. Published June 14, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-context-engineering/](https://lowob.com/research/what-is-context-engineering/)

BibTeX

```
@online{lowob2026whatiscontextengineering,
  author  = {{lowob RESEARCH}},
  title   = {What Is Context Engineering?},
  organization = {lowob},
  date    = {2026-06-14},
  urldate = {2026-06-14},
  url     = {https://lowob.com/research/what-is-context-engineering/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected where the term context rot comes from and fixed the link to Anthropic's guidance.
- Jun 14, 2026: First published.

## Next move

Choose one recurring task, such as preparing for a renewal call, and write down the fields and documents a senior person actually checks. Give your assistant only that list and compare the result with an unrestricted run.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
