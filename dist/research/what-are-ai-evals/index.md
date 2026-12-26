# What Are AI Evals?

Source: https://lowob.com/research/what-are-ai-evals/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-27
Updated: 2026-12-23
Function: Strategy

> Summary: AI evals are structured tests that measure whether an AI system does a task well, using real examples and agreed scoring. How they work and how to build one.

AI evals, short for evaluations, are structured tests that measure whether an AI system does a specific task well. Each eval pairs a set of realistic inputs with a way of scoring the outputs, by exact match, by a person or by another model. They turn "it seems to work" into a number you can track across prompt changes, model upgrades and vendors, and they're the basis for deciding how much autonomy an AI tool gets.

## What AI evals mean

A traditional software test checks that a function returns the right value. AI outputs vary from run to run and are often prose, so a single pass or fail rarely captures quality. That's why an eval runs many examples and reports a score.

There are two broad kinds. Public benchmarks compare models on shared datasets, such as general knowledge or coding tests, while custom evals measure your own application on your own tasks. OpenAI's evaluation guide focuses on the second kind, and a commercial team should too, because a model's benchmark rank says little about how well it drafts your renewal emails.

The UK AI Security Institute's Inspect framework shows the standard structure. A dataset holds samples, each with an input and a target answer or grading guidance. A solver produces the output, which can be anything from a single model call to a full agent using tools over many turns, and a scorer grades it by text comparison, model grading or a custom scheme.

| An eval is | An eval is not |
| --- | --- |
| A fixed set of real examples with agreed scoring | A demo on a few hand-picked prompts |
| Repeated on every prompt, model or vendor change | A one-off acceptance test |
| Specific to one task and its failure modes | A general measure of model intelligence |
| A source of evidence for autonomy decisions | A guarantee of behavior on unseen inputs |

## How evals work, and why they matter for a commercial team

Anthropic's documentation starts with success criteria, and says good ones are specific and measurable. Its example of a weak one is "the model should classify sentiments well". Its strong version names a held-out test set of 10,000 posts, an F1 score of at least 0.85 and a 5% improvement on the current baseline. Criteria commonly cover task fidelity, consistency, tone, privacy, latency and price.

OpenAI's guide lays out five stages, which are to set an objective, collect a dataset, define metrics, run and compare, then keep evaluating. It recommends logging during development so you can mine real cases for the eval set, and running evals on every change.

Then you have to decide how to grade the outputs, and each method has a trade-off.

| Method | Strengths | Weaknesses | Commercial example |
| --- | --- | --- | --- |
| Code-based | Fast, reliable, cheap at scale | Misses nuance | Did the lead get the right segment label? |
| Model-based | Fast, flexible, handles judgment | Must be validated; position and length bias | Does the brief cite only facts in the CRM record? |
| Human | Highest quality, most flexible | Slow and expensive | Would you send this proposal section? |

Anthropic advises choosing the fastest reliable method, and notes that more questions with slightly noisier automated grading usually beat fewer hand-graded ones. Model graders need a detailed rubric and a constrained output, such as pass or fail. OpenAI adds that they tend to favor the first answer shown and longer answers, so check them against human judgments before you use them.

If you're on a revenue or operations team, evals do two jobs for you. They show whether a tool is good enough to adopt at all, and they show when it's good enough to move up **lowob**'s autonomy dial, from draft to act with approval, for example. Approval rate alone is a weak signal, because reviewers get tired and approve more over time, but an eval set gives you a stable baseline that doesn't drift as they do.

## How to build a first eval

An illustrative example: a mid-size services firm wants an assistant to draft pre-meeting account briefs.

1. **Pick one task and define success.** "The brief states the correct open opportunity, the last contact date and the next step, with no facts absent from the CRM."
2. **Collect 30 to 50 real cases.** Use past meetings, including awkward ones: empty records, conflicting notes, a recent change of contact.
3. **Write the expected answer or rubric** for each case. Have the person who owns the process sign off on it.
4. **Choose scoring.** Code checks for the date and opportunity name; a model grader with a pass-or-fail rubric for invented facts; a human spot-check of 10%.
5. **Run and record a baseline.** Rerun on every prompt change, model upgrade or vendor switch.

Keep the eval set in your own records, since a vendor tool can disappear. OpenAI's hosted Evals platform did just that on November 30, 2026, and there's a guide to [the alternatives](https://lowob.com/research/openai-evals-alternatives/) if you were using it. That set is what lets you switch models without starting over.

Be careful about how much you read into a score from a set that size. With 40 cases, each one is worth 2.5 points, so going from 32 right to 34 takes you from 80% to 85%. But at 80%, the 95% range on 40 cases is about plus or minus 12 points, so that gain could easily be chance (the arithmetic is in the guide to [LLM evaluation metrics](https://lowob.com/research/llm-evaluation-metrics/)). A small set is good at catching breakage, but it can't pick between two versions that score a few points apart.

When two scores are close, run both versions on the same cases and read the ones where the result changed. Say the new prompt fixes three briefs and starts inventing a fact in a fourth. The score still goes up to 85%, but the invented fact is a good reason to hold it back, and you'd miss it if you only looked at the total.

## What lowob would do

- **Evals replace impressions with scores.** With a fixed set of real cases you can actually measure quality.
- **Build custom evals. Public benchmarks miss your work.** Your tasks and failure modes are what matter.
- **Validate model graders.** Check them against people before trusting them at scale.
- **Own the eval set.** It is what lets you change model or vendor safely.

## Common questions

### What are evals in AI?

Evals are structured tests that run an AI system on a set of example inputs and score the outputs against agreed criteria, so quality can be measured and compared over time.

### What is the difference between an AI benchmark and an eval?

A benchmark is a public, shared test used to compare models, while an eval in practice usually means a custom test built on your own tasks and data.

### What is LLM-as-a-judge?

It means using one language model to grade another's output against a rubric. It scales well, but OpenAI notes that these graders tend to favor the first answer shown and longer answers, so validate yours against human grading.

### How many examples does an AI eval need?

Enough to cover the real variety of inputs, including edge cases. **lowob** suggests starting with 30 to 50 cases and growing the set as new failures appear in production.

## Sources and notes

- [OpenAI, Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices), accessed November 2026. Vendor guidance.
- [Anthropic, Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests), accessed November 2026. Vendor guidance; the sentiment example is Anthropic's own.
- [UK AI Security Institute, Inspect](https://inspect.aisi.org.uk), accessed November 2026. Government-backed open-source framework.
- The account brief example and the link to autonomy levels are **lowob**'s illustration and working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Are AI Evals?. **lowob**. Published September 27, 2026, updated December 23, 2026. [https://lowob.com/research/what-are-ai-evals/](https://lowob.com/research/what-are-ai-evals/)

BibTeX

```
@online{lowob2026whatareaievals,
  author  = {{lowob RESEARCH}},
  title   = {What Are AI Evals?},
  organization = {lowob},
  date    = {2026-09-27},
  urldate = {2026-09-27},
  url     = {https://lowob.com/research/what-are-ai-evals/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of what a 40-case score can and can't tell you.
- December 23, 2026: Added the November 30, 2026 shutdown of OpenAI's hosted Evals, and made clear that starting with 30 to 50 cases is lowob's suggestion.
- Sep 27, 2026: First published.

## Next move

Choose the one AI task your team relies on most and write down 30 past cases with the output you'd have accepted. Then score your current setup against them and keep the result as a baseline.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
