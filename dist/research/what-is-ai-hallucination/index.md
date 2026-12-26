# What Is AI Hallucination?

Source: https://lowob.com/research/what-is-ai-hallucination/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-20
Updated: 2026-12-24
Function: Strategy

> Summary: An AI hallucination is a fluent but false statement from a language model. Why it happens, what reduces it and how to check an answer before it goes out.

**AI hallucination is when a language model produces a statement that sounds plausible but is false, such as an invented figure, policy or citation.** NIST calls it confabulation. It happens because models generate likely text and don't check facts, and a 2025 paper by Kalai and colleagues argues that standard training and testing make it worse by rewarding a confident guess over saying "I don't know." You can reduce it but you can't get rid of it, so anything that reaches a client needs a person to check it.

**IN SHORT:** A hallucination is when an AI states something false in a confident, believable way. The model isn't trying to deceive you. It writes what's likely to come next, and sometimes that's wrong. Sources, tests and a human check reduce the problem without removing it.

## Key facts

| Fact | Detail |
| --- | --- |
| Survey of the field | Ji et al. published a survey of hallucination in natural language generation on February 8, 2022 ([arXiv:2202.03629](https://arxiv.org/abs/2202.03629)) |
| Main cause, per one 2025 paper | Kalai et al. (September 4, 2025) argue that training and evaluation procedures reward guessing over acknowledging uncertainty ([arXiv:2509.04664](https://arxiv.org/abs/2509.04664)) |
| Best-known method of reducing it | Retrieval-augmented generation (RAG), proposed May 22, 2020 ([Lewis et al., arXiv:2005.11401](https://arxiv.org/abs/2005.11401)) |
| Search grounding as a product | Google bills $14 per 1,000 search queries after 5,000 free a month (one prompt can run several queries), on Gemini 3 and newer ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search)) |
| NIST usage | NIST uses "confabulation" in its Generative AI Profile, July 2024 ([NIST AI 600-1](https://www.nist.gov/node/1855536)) |

![Term map: AI hallucination in the center, linked to grounding, RAG, knowledge cutoff, temperature, benchmark, guardrails and human review.](https://lowob.com/assets/research/visuals/what-is-ai-hallucination-1.svg)

Hallucination is fluent text that is not backed by a source, and grounding is the main defense

Text version of this visual

- The term: AI hallucination
- Related: Grounding: ties answers to sources
- Related: RAG: retrieves text to ground answers
- Related: Knowledge cutoff: a source of missing facts
- Related: Temperature: higher means more varied, not truer
- Related: Benchmark: can reward guessing
- Related: Guardrails: check outputs before use
- Related: Human review: the backstop

## What is an AI hallucination?

It's a false statement delivered with the same confidence as a true one, and the trouble is that the sentence reads well. Say you ask an assistant about a contract clause and it cites a court case that doesn't exist, in a perfectly formatted citation. A grounded system would quote the clause from the contract and name the page instead.

Researchers often say hallucination, while NIST uses confabulation for the same behavior.

## Why do models hallucinate?

A language model writes the most likely next piece of text, and nothing in that process checks a source. Two things make this worse:

The first is incentives. Kalai and colleagues (September 4, 2025) argue that models hallucinate because training and evaluation reward guessing over acknowledging uncertainty. If a test scores a wrong answer and a blank the same way, it teaches a model to guess. See [what an AI benchmark is](https://lowob.com/research/what-is-an-ai-benchmark/) for how those tests get built.

Here's the arithmetic on a made-up test. Say it has 100 questions with five possible answers each, the model knows 70 of them, and a wrong answer scores zero, the same as a blank. Leaving 30 blank scores 70. Guessing on all 30 gets about 6 right, so it scores 76 and looks like the better model, even though it also gave you 24 false answers. Take a point off for every wrong answer and the guesser drops to 52, while the one that left blanks stays at 70. So in your own tests, make a wrong answer cost more than a "not found."

The second is information that's missing or out of date. A model has a date after which it knows nothing reliable (see [what a knowledge cutoff is](https://lowob.com/research/what-is-a-knowledge-cutoff/)), so if you ask about something after that date without giving it a source, it may guess.

## Where did the term come from?

**lowob** couldn't verify its first use, so it doesn't name one. What it can date is the research, starting with the survey of hallucination in language generation that Ji et al. published in 2022. The dated milestones are in the table below.

## How common is it?

**lowob** can't give you a rate. No source read on December 20, 2026 measures how often current models hallucinate, and any single percentage would depend on the model, the task and the test. So **lowob** doesn't trust a universal number, and checking it on your own tasks matters more than any quoted figure.

## What reduces hallucinations?

Four things help, and none of them is a cure.

- **Grounding.** Give the model a source and make it answer from that source. See [what grounding is](https://lowob.com/research/what-is-grounding-in-ai/).
- **Better evals.** Test on your own tasks, and give credit for "not found." See [what AI evals are](https://lowob.com/research/what-are-ai-evals/).
- **Guardrails.** Automatic checks on output before anyone uses it. See [what AI guardrails are](https://lowob.com/research/what-are-ai-guardrails/).
- **Human review.** The backstop. Anything client-facing gets a person's eyes.

One thing that doesn't help the way people expect is a lower temperature. It makes output more repeatable, not more true. See [what temperature is](https://lowob.com/research/what-is-temperature-in-ai/).

Do reasoning models hallucinate less? That's not confirmed. No source **lowob** read measures it, so test them on your own tasks.

## Does RAG stop hallucinations?

It reduces them and doesn't remove them. RAG hands the model source text to answer from, but retrieval can fetch the wrong passage, and the model can still misread or ignore the one it gets. For the method itself, see [what retrieval-augmented generation is](https://lowob.com/research/what-is-retrieval-augmented-generation/).

## Hallucination vs error vs bias

They overlap, but they aren't the same thing.

| Term | What it is |
| --- | --- |
| Hallucination | An unsupported statement, delivered as fact |
| Bias | A systematic skew in outputs. An answer can be biased and hallucinated at once |
| Error | Any wrong answer, whatever the cause. A hallucination is one kind, and a correct reading of a source that is itself wrong is another |
| Outdated answer | True before the model's knowledge cutoff, wrong today |
| Lie | Needs intent. The model has none, it generates likely text |

## How should a business handle it?

Assume it'll happen and build the check into your process. Quillmoor, an example company, uses an assistant to draft customer emails. Before anything is sent, the drafter checks every figure against a named source, every quote against the source text, and every name, date and citation by looking it up. Anything the assistant couldn't source says "not found."

If you want the background in plain language, see [why AI makes things up](https://lowob.com/research/learn/ai/why-ai-makes-things-up/).

## How it came about

| Date | Milestone | Source |
| --- | --- | --- |
| May 22, 2020 | Lewis et al. propose retrieval-augmented generation, a way to tie answers to retrieved text. | [arXiv:2005.11401](https://arxiv.org/abs/2005.11401) |
| Feb 8, 2022 | Ji et al. publish a survey of hallucination in natural language generation. | [arXiv:2202.03629](https://arxiv.org/abs/2202.03629) |
| Jul 26, 2024 | NIST's Generative AI Profile uses the term confabulation | [NIST AI 600-1](https://www.nist.gov/node/1855536) |
| Sep 4, 2025 | Kalai et al. argue models hallucinate because training and evaluation reward guessing. | [arXiv:2509.04664](https://arxiv.org/abs/2509.04664) |
| Dec 2026 | Grounding with search is sold as a feature: Google bills $14 per 1,000 search queries after 5,000 free a month (one prompt can run several queries) on Gemini 3 and newer. | [Google AI for Developers](https://ai.google.dev/gemini-api/docs/google-search) |

## What lowob would do

This is general information, not professional advice. For any output that reaches a client, do the following:

1. Make sure every figure has a named source.
2. Check that every quote matches the source text.
3. Have a person look up every name, date and citation.
4. Make "not found" an acceptable answer, in your instructions and in your tests.
5. Keep a list of the 20 questions that tripped the system up, and run them again whenever the model version changes.

## Common questions

### What is an AI hallucination?

It's a confident statement from a language model that is false or unsupported.

### Can hallucinations be eliminated?

Not currently. You can reduce them with grounding, better evaluation and human checks.

### Does a lower temperature stop hallucinations?

No. It makes output more repeatable, not more true.

### Is hallucination the same as confabulation?

Yes, NIST uses confabulation for the same behavior, while researchers often say hallucination.

### How do I check an AI answer?

Ask for the source, open it, and compare the quote and the figure. If something doesn't have a source, have a person check it before it goes to a client.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Take one AI draft your team sent this week and check every figure, quote, name and citation in it against a source. Anything you can't source is the first entry on your list of 20.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-ai-hallucination) Starts with a free one-hour consultation.

## Sources

- [Ji et al., Survey of Hallucination in Natural Language Generation, arXiv:2202.03629](https://arxiv.org/abs/2202.03629)
- [Kalai et al., Why Language Models Hallucinate, arXiv:2509.04664](https://arxiv.org/abs/2509.04664)
- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, arXiv:2005.11401](https://arxiv.org/abs/2005.11401)
- [Google AI for Developers, Grounding with Google Search](https://ai.google.dev/gemini-api/docs/google-search)
- [NIST AI 600-1, Generative AI Profile](https://www.nist.gov/node/1855536), July 2024

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is AI Hallucination?. **lowob**. Published August 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-ai-hallucination/](https://lowob.com/research/what-is-ai-hallucination/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added a worked example of why test scoring rewards guessing.
- December 23, 2026: Credited the training and testing explanation to the 2025 paper behind it and removed an unsourced line on the origin of the term.
- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.
- [Gateway 1: Nothing Sends Without a Person](https://lowob.com/research/nothing-sends-without-a-person/)
- [What Is Retrieval-Augmented Generation (RAG)?](https://lowob.com/research/what-is-retrieval-augmented-generation/)
- [What Is Human-in-the-Loop AI?](https://lowob.com/research/what-is-human-in-the-loop-ai/)
- [The RFP Nobody Can Answer Yet](https://lowob.com/research/the-rfp-nobody-can-answer-yet/)
- [Module 3: Why AI makes things up, and how to catch it](https://lowob.com/research/learn/ai/why-ai-makes-things-up/)
