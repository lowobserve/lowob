# What Is AI Hallucination?

Source: https://lowob.com/research/what-is-ai-hallucination/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-15
Updated: 2026-12-20
Function: Strategy

> Summary: An AI hallucination is a fluent but false statement from a language model. Dated history from 2022, why it happens, and what reduces it.

<section id="answer">

**AI hallucination is when a language model produces a statement that sounds plausible but is false, such as an invented figure, policy or citation.** NIST calls it confabulation. It happens because models generate likely text rather than checking facts, and because standard training and testing reward a confident guess over saying "I don't know." It can be reduced but not eliminated, so anything that reaches a client needs a person to check it.

</section>

**IN SHORT:** A hallucination is when an AI states something false in a confident, believable way. The model has no intent to deceive. It writes what is likely to come next, and sometimes that is wrong. Sources, tests and a human check reduce the problem without removing it.

## Key facts

| Fact | Detail |
|---|---|
| Survey of the field | Ji et al. published a survey of hallucination in natural language generation on February 8, 2022 ([arXiv:2202.03629](https://arxiv.org/abs/2202.03629)) |
| Main cause, per one 2025 paper | Kalai et al. (September 4, 2025) argue that training and evaluation procedures reward guessing over acknowledging uncertainty ([arXiv:2509.04664](https://arxiv.org/abs/2509.04664)) |
| Best-known method of reducing it | Retrieval-augmented generation (RAG), proposed May 22, 2020 ([Lewis et al., arXiv:2005.11401](https://arxiv.org/abs/2005.11401)) |
| Search grounding as a product | Google bills $14 per 1,000 search requests after 5,000 free a month, on Gemini 3 and newer ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search)) |
| NIST usage | NIST uses "confabulation" in its generative AI profile (July 2024), as carried on **lowob**'s earlier version of this page ([lowob](https://lowob.com/research/what-is-ai-hallucination/)); not re-read on December 20, 2026 |

Visual: Hallucination is fluent text that is not backed by a source, and grounding is the main defense

- The term: AI hallucination
- Related: Grounding: ties answers to sources
- Related: RAG: retrieves text to ground answers
- Related: Knowledge cutoff: a source of missing facts
- Related: Temperature: higher means more varied, not truer
- Related: Benchmark: can reward guessing
- Related: Guardrails: check outputs before use
- Related: Human review: the backstop

## What is an AI hallucination?

It's a false statement delivered with the same confidence as a true one. The sentence reads well, which is the problem. An assistant asked about a contract clause cites a court case that doesn't exist, in a perfectly formatted citation. A grounded system would instead quote the clause from the contract and name the page.

Researchers often say hallucination, while NIST uses confabulation for the same behavior.

## Why do models hallucinate?

A language model writes the most likely next piece of text, and nothing in that process checks a source. Two things make this worse.

The first is incentives. Kalai and colleagues (September 4, 2025) argue that models hallucinate because training and evaluation reward guessing over acknowledging uncertainty. A test that scores a wrong answer and a blank the same way teaches a model to guess. See [what an AI benchmark is](https://lowob.com/research/what-is-an-ai-benchmark/) for how those tests get built.

The second is missing or stale information. A model has a date after which it knows nothing reliable (see [what a knowledge cutoff is](https://lowob.com/research/what-is-a-knowledge-cutoff/)). Ask about something after that date, without giving it a source, and it may guess.

## Where did the term come from?

**lowob** couldn't verify its first use. The word was borrowed from earlier machine translation and image research, and Ji et al. surveyed it for language generation in 2022. The dated milestones are in the table below.

## How common is it?

**lowob** can't give you a rate. No source read on December 20, 2026 measures how often current models hallucinate, and any single percentage would depend on the model, the task and the test. That's why **lowob** doesn't trust a universal number, and why the check on your own tasks matters more than any quoted figure.

## What reduces hallucinations?

Four things help, and none of them is a cure.

- **Grounding.** Give the model a source and make it answer from that source. See [what grounding is](https://lowob.com/research/what-is-grounding-in-ai/).
- **Better evals.** Test on your own tasks, and give credit for "not found." See [what AI evals are](https://lowob.com/research/what-are-ai-evals/).
- **Guardrails.** Automatic checks on output before anyone uses it. See [what AI guardrails are](https://lowob.com/research/what-are-ai-guardrails/).
- **Human review.** The backstop. Anything client-facing gets a person's eyes.

One thing does not help the way people expect: a lower temperature. It makes output more repeatable, not more true. See [what temperature is](https://lowob.com/research/what-is-temperature-in-ai/).

Do reasoning models hallucinate less? Not confirmed. No source **lowob** read measures it, so test on your own tasks.

## Does RAG stop hallucinations?

It reduces them and doesn't remove them. RAG hands the model source text to answer from. The model can still misread or ignore the passage, and retrieval can fetch the wrong passage. For the method itself, see [what retrieval-augmented generation is](https://lowob.com/research/what-is-retrieval-augmented-generation/).

## Hallucination vs error vs bias

They overlap but they aren't the same.

| Term | What it is |
|---|---|
| Hallucination | An unsupported statement, delivered as fact |
| Bias | A systematic skew in outputs. Both can occur together |
| Outdated answer | True before the model's knowledge cutoff, wrong today |
| Lie | Needs intent. The model has none, it generates likely text |

## How should a business handle it?

Assume it will happen and build the check into the process. Quillmoor, an example company, uses an assistant to draft customer emails. Before anything is sent, the drafter checks every figure against a named source, every quote against the source text, and every name, date and citation by looking it up. Anything the assistant couldn't source says "not found."

For plain-language background, see [why AI makes things up](https://lowob.com/research/learn/ai/why-ai-makes-things-up/).

## How it came about

| Date | Milestone | Source |
|---|---|---|
| May 22, 2020 | Lewis et al. propose retrieval-augmented generation, a way to tie answers to retrieved text. | [arXiv:2005.11401](https://arxiv.org/abs/2005.11401) |
| Feb 8, 2022 | Ji et al. publish a survey of hallucination in natural language generation. | [arXiv:2202.03629](https://arxiv.org/abs/2202.03629) |
| Jul 2024 | NIST's generative AI profile uses the term confabulation, as carried on **lowob**'s earlier page; not re-read on December 20, 2026. | [Earlier version of this page](https://lowob.com/research/what-is-ai-hallucination/) |
| Sep 4, 2025 | Kalai et al. argue models hallucinate because training and evaluation reward guessing. | [arXiv:2509.04664](https://arxiv.org/abs/2509.04664) |
| Dec 2026 | Grounding with search is sold as a feature: Google bills $14 per 1,000 search requests after 5,000 free a month on Gemini 3 and newer. | [Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search) |

Hallucination is reduced by grounding, better evals and abstention, not removed.

## What we'd do

This is general information, not professional advice. For any output that reaches a client:

1. Make sure every figure has a named source.
2. Check that every quote matches the source text.
3. Have a person look up every name, date and citation.
4. Make "not found" an acceptable answer, in your instructions and in your tests.
5. Keep a list of the 20 questions that tripped the system, and rerun it whenever the model version changes.

## Common questions

### What is an AI hallucination?

It is a confident statement from a language model that is false or unsupported.

### Can hallucinations be eliminated?

Not currently. They can be reduced with grounding, better evaluation and human checks.

### Does a lower temperature stop hallucinations?

No. It makes output more repeatable, not more true.

### Is hallucination the same as confabulation?

NIST uses confabulation for the same behavior. Researchers often use hallucination.

### How do I check an AI answer?

Ask for the source, open it, and compare the quote and the figure. Anything without a source gets a person's check before it goes to a client.

## Sources

- [Ji et al., Survey of Hallucination in Natural Language Generation, arXiv:2202.03629](https://arxiv.org/abs/2202.03629)
- [Kalai et al., Why Language Models Hallucinate, arXiv:2509.04664](https://arxiv.org/abs/2509.04664)
- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, arXiv:2005.11401](https://arxiv.org/abs/2005.11401)
- [Google AI for Developers, Grounding with Google Search](https://ai.google.dev/gemini-api/docs/google-search)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.

## Related research

- [What Is Retrieval-Augmented Generation (RAG)?](https://lowob.com/research/what-is-retrieval-augmented-generation/)
- [What Are AI Guardrails?](https://lowob.com/research/what-are-ai-guardrails/)
- [Module 3: Why AI makes things up, and how to catch it](https://lowob.com/research/learn/ai/why-ai-makes-things-up/)
- [What Are AI Evals?](https://lowob.com/research/what-are-ai-evals/)
