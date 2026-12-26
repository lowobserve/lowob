# What Is Fine-Tuning, and When Is It Worth It?

Source: https://lowob.com/research/what-is-fine-tuning/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-13
Updated: 2026-12-24
Function: Strategy

> Summary: Fine-tuning trains an AI model further on your examples to change how it behaves. When it beats prompting or retrieval, and why to test first.

Fine-tuning is further training of an existing AI model on a set of your own examples, so it behaves more consistently on a specific task. It changes how a model responds, such as its format, tone or classification choices, more reliably than it adds new facts. Vendor guidance is to write evaluations and try prompting first, use retrieval for knowledge, and fine-tune only when those fall short. For most commercial teams it comes later, and OpenAI shut its self-serve fine-tuning on December 15, 2026, so a tuned model now means another provider or an open-weight model you tune yourself.

## What fine-tuning means

A provider trains a general model once on a broad body of text. Fine-tuning takes that trained model and keeps training it on a much smaller dataset built around your task, and what you get back is a variant that has absorbed patterns from your examples.

OpenAI's model optimization guide describes the main methods, though OpenAI no longer offers self-serve fine-tuning. Supervised fine-tuning provides examples of correct responses to prompts and suits classification, nuanced translation and fixed output formats. Direct preference optimization provides a better and a worse response for each prompt and suits tone and summary focus. Vision fine-tuning applies the same idea to image inputs.

Full fine-tuning updates every parameter, which is expensive at scale. The LoRA method, published by Hu and colleagues in 2021, trains a small set of added parameters instead. Its authors reported 10,000 times fewer trainable parameters and a third of the GPU memory compared with full fine-tuning of the 175-billion-parameter GPT-3.

| Fine-tuning is | Fine-tuning is not |
| --- | --- |
| Training on examples to change behavior | A reliable way to load changing facts |
| Useful for format, tone and narrow classification | A substitute for retrieval from current records |
| A new model version you must test and maintain | A one-off setting that stays correct |
| Worth it at volume on a stable task | The first step for a new use case |

## Why it matters for a commercial team

People usually frame the question as fine-tune versus prompt versus retrieve, but OpenAI's accuracy guide splits it into two separate problems. If the model is missing knowledge, because the information is recent or proprietary, the fix is context, usually through retrieval. If it behaves inconsistently, with the wrong format or style, fine-tuning may be the fix. A lot of commercial problems are the first kind. A model drafting a renewal email needs the current contract and usage, and one that was retrained on last year's accounts is out of date.

The 2020 GPT-3 paper explains why prompting goes so far, having shown that a large model could perform tasks from a few examples in the prompt, with no gradient updates. For summaries, translation and drafting, OpenAI's guide notes that prompting is often the only method you need.

There are three situations where fine-tuning is worth the effort. One is a high-volume, narrow task, such as classifying thousands of inbound inquiries a month, and OpenAI notes that fine-tuning can produce a smaller, cheaper model for a specific task. Another is a strict output format that prompting can't hold consistently. The third is shorter prompts, since OpenAI notes that a tuned model can need fewer instructions per call, which cuts token cost.

There's also a supplier question. A fine-tuned model is tied to the provider and base model it was built on, so when the base model is retired or the platform changes, you have to rebuild the tuned version. OpenAI closed fine-tuning to new users in May 2026 and shut its self-serve fine-tuning API on December 15, 2026 ([OpenAI deprecations](https://developers.openai.com/api/docs/deprecations)). Models already tuned there only run until their base models are retired. If you still need a tuned model, you're looking at another provider or an [open-weight model](https://lowob.com/research/what-is-an-open-weight-model/) that you tune yourself. In **lowob**'s terms, a fine-tuned model is rented reasoning, and what's worth owning is your examples, labels and evaluations.

## When fine-tuning is worth it

| Signal | Fine-tune | Use prompting or retrieval |
| --- | --- | --- |
| Problem type | Inconsistent format, tone or labels | Missing or out-of-date facts |
| Volume | Thousands of calls a month on one task | Occasional or varied tasks |
| Data | Hundreds of reviewed, labeled examples | A few examples or none |
| Stability | Task definition unlikely to change | Rules or products change often |
| Measurement | An evaluation set with a baseline score | No agreed way to score outputs |

Start with the evaluation. OpenAI's loop begins by writing evals that measure output and set a baseline, and without one there's no way to show that a tuned model is better. From there, improve the prompt and add retrieval, scoring each change, and fine-tune only if the score plateaus below the level the task needs.

The common mistake is fine-tuning to teach facts, such as product catalogs, pricing or account histories. Those change, and a model trained on last quarter's prices can confidently repeat them, so keep facts in the record and retrieve them at run time.

## What lowob would do

- **Fine-tuning changes behavior.** Use it for format, tone and narrow labels. Facts belong in retrieval.
- **Evals come first.** Without a baseline score, a tuned model cannot be shown to be better.
- **Prompting and retrieval usually win.** Vendor guidance treats them as the starting point.
- **Own the examples.** A tuned model is tied to one provider, but your labeled data goes wherever you do.

## Common questions

### What is fine-tuning in AI?

It is further training of an existing model on a smaller set of task-specific examples, so it responds more consistently on that task, for example in a set format or tone.

### Is fine-tuning better than RAG?

They solve different problems. Retrieval supplies current or proprietary facts at run time, while fine-tuning changes behavior. A lot of teams need retrieval first and never need fine-tuning at all.

### How many examples do you need to fine-tune a model?

It depends on the task and the provider. In practice, you need enough reviewed examples to cover the variety of real inputs, plus a separate evaluation set to measure the result.

### Does fine-tuning stop hallucinations?

No. It can make outputs more consistent, but it does not make a model check facts. Grounding in supplied sources and human review remain necessary.

## Sources and notes

- [OpenAI, Model optimization guide](https://developers.openai.com/api/docs/guides/model-optimization), accessed November 2026. Vendor documentation; platform availability is subject to change.
- [OpenAI, Optimizing LLM accuracy](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy), accessed November 2026. Vendor guidance.
- [Hu et al., LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685), June 2021, revised October 2021. Academic paper; figures are the authors' own.
- [Brown et al., Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165), May 2020. OpenAI's GPT-3 paper.

[OpenAI, Deprecations](https://developers.openai.com/api/docs/deprecations), read December 23, 2026. Source of the shutdown dates.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Fine-Tuning, and When Is It Worth It?. **lowob**. Published August 13, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-fine-tuning/](https://lowob.com/research/what-is-fine-tuning/)

BibTeX

```
@online{lowob2026whatisfinetuning,
  author  = {{lowob RESEARCH}},
  title   = {What Is Fine-Tuning, and When Is It Worth It?},
  organization = {lowob},
  date    = {2026-08-13},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/what-is-fine-tuning/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Moved OpenAI's fine-tuning shutdown into the opening and added what happens to models already tuned there.
- December 23, 2026: Confirmed and sourced the December 15, 2026 shutdown of OpenAI's self-serve fine-tuning, and added what is left if you still need it.
- Aug 13, 2026: First published.

## Next move

Before you talk about fine-tuning with any vendor, write 50 test cases for the task along with the answers you'd accept, and score your current prompt against them to set a baseline.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
