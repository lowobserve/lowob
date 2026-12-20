# What Is an AI Benchmark, and Why Do Scores Mislead?

Source: https://lowob.com/research/what-is-an-ai-benchmark/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: An AI benchmark is a fixed test used to compare models. Learn the history from MMLU to SWE-bench, and six reasons a score may not predict your results.

<section id="answer">

**An AI benchmark is a fixed set of tasks with a scoring rule, used to compare how well different models perform.** Public benchmarks let anyone check a vendor's claim against the same test. A score only tells you how a model did on that test, under that setup, on that date, so it doesn't predict how the model will do on your documents. **lowob** treats benchmark numbers as a shortlist filter and your own evals as the decision.

</section>

**IN SHORT:** A benchmark is a standard exam for AI models. It compares models, but it isn't your exam. Use it to decide which models to try, then test those on your own work.

## Key facts

| Fact | Detail |
|---|---|
| MMLU | A test spanning 57 subjects, proposed September 7, 2020 by Hendrycks and colleagues ([arXiv:2009.03300](https://arxiv.org/abs/2009.03300)) |
| Chatbot Arena | An open platform for evaluating language models on human preferences, described March 7, 2024 ([arXiv:2403.04132](https://arxiv.org/abs/2403.04132)) |
| SWE-bench | Tests models on real GitHub issues, described October 10, 2023; its abstract says models have outpaced **lowob**'s ability to evaluate them ([arXiv:2310.06770](https://arxiv.org/abs/2310.06770)) |
| MTEB | Covers 8 embedding tasks, 58 datasets and 112 languages, described October 13, 2022 ([arXiv:2210.07316](https://arxiv.org/abs/2210.07316)) |
| Codex paper | Evaluates code generation with a GPT model fine-tuned on public GitHub code, July 7, 2021 ([arXiv:2107.03374](https://arxiv.org/abs/2107.03374)) |
| Current scores | Not quoted here. **lowob** didn't read individual model scores on December 20, 2026 |

Visual: A benchmark compares models; an eval decides whether a model works for you

- The term: AI benchmark
- Related: Eval: your own test on your tasks
- Related: Leaderboard: ranked scores
- Related: Contamination: test leaked into training data
- Related: Saturation: models score near the top
- Related: Human preference: what Arena measures
- Related: Model card: where a maker reports results
- Related: SWE-bench: coding benchmark

## What is an AI benchmark?

It's a test that stays the same so that results can be compared. Every benchmark has two parts: the tasks (questions, coding problems, conversations) and a scoring rule that turns answers into a number. Run two models through the same tasks with the same rule and you can put the numbers side by side.

Related words are easy to mix up. A leaderboard ranks models using one or more benchmark scores. An eval is a test you design, usually on your own data. A model card is where a maker reports results and limits, and it often cites benchmarks. For a deeper look at your own tests, see [what AI evals are](https://lowob.com/research/what-are-ai-evals/).

## Where did the main benchmarks come from?

Most arrived as research papers, one at a time, each aimed at a gap the last ones left. The dated list is in the table further down. The pattern is that a test appears, models improve, and a harder test follows. The SWE-bench abstract says as much: language models have outpaced **lowob**'s ability to evaluate them effectively.

## What do MMLU, SWE-bench and Arena measure?

Each one measures something narrow.

- **MMLU** measures multitask accuracy across 57 subjects. The paper proposed it as a new test of a text model's multitask accuracy.
- **SWE-bench** measures whether a model can resolve real GitHub issues in software projects. It's a coding agent test, not a general intelligence test.
- **Chatbot Arena** measures human preference. People vote between two anonymous answers and the votes produce a ranking. **lowob**'s reading is that this can reward style as well as correctness.
- **MTEB** measures text embeddings, the numbers that let software compare the meaning of passages. It's not a chat benchmark at all. See [what embeddings are](https://lowob.com/research/what-are-embeddings/).

## Why do benchmark scores mislead?

Benchmarks are reliable for what they measure and silent about everything else. Here are six reasons it can mislead, and to be plain, this list is **lowob**'s reading of the field rather than something one source proves.

1. **One test, one setup.** The same model can score differently with different settings, effort levels, tools or number of tries.
2. **Leaked tests.** If test questions ended up in the training data, the model has seen the answers.
3. **Saturation.** When top models all score near the ceiling, the test can't tell them apart.
4. **Style over substance.** Preference votes can reward a confident tone.
5. **Different work.** A coding test in one language says little about your code in another.
6. **Old numbers.** Each number belongs to one model version on one date. Versions change often (see [model versions and snapshots](https://lowob.com/research/model-versions-and-snapshots/)).

## Who ran the test, and on which version?

Ask this first, because it decides how much weight a number deserves. What a maker reports in its own launch post is a claim. A result someone independent ran, and others can repeat, is stronger evidence. If you want independent comparison across models, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/), and check its method before leaning on it.

Visual: How much weight to give a benchmark claim

- Answer: undefined

## How does a benchmark differ from an eval?

A benchmark is public and fixed, and anyone can run it. An eval is built for your own tasks. A benchmark answers "which models are worth a look?" An eval answers "does this model work for us?" They're two different questions, and only the second one gets you a decision. For how to run one, see [how to compare two AI models on your own tasks](https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/), and for the scoring side, [LLM evaluation metrics](https://lowob.com/research/llm-evaluation-metrics/).

## How should a buyer read a launch claim?

Treat it as a question, not an answer. Suppose Quillmoor, an example company, reads a launch post saying a model scored 80 percent on a coding test. Quillmoor's code is in a different language and framework. The score tells them little until they run their own 30 tasks.

Use the six questions below on any claim. If you can't answer the first three, the number isn't ready to use.

## How it came about

**lowob** doesn't know when benchmarks began, since they predate deep learning. These are the dated milestones that could be confirmed.

| Date | Milestone | Source |
|---|---|---|
| Sep 7, 2020 | MMLU proposes a multitask test across 57 subjects. | [Hendrycks et al., arXiv:2009.03300](https://arxiv.org/abs/2009.03300) |
| Jul 7, 2021 | The Codex paper evaluates a model fine-tuned on public code. | [Chen et al., arXiv:2107.03374](https://arxiv.org/abs/2107.03374) |
| Oct 13, 2022 | MTEB benchmarks text embeddings across 58 datasets. | [Muennighoff et al., arXiv:2210.07316](https://arxiv.org/abs/2210.07316) |
| Oct 10, 2023 | SWE-bench tests models on real GitHub issues. | [Jimenez et al., arXiv:2310.06770](https://arxiv.org/abs/2310.06770) |
| Mar 7, 2024 | Chatbot Arena ranks models by human preference votes. | [Chiang et al., arXiv:2403.04132](https://arxiv.org/abs/2403.04132) |

Benchmarks are the common language of model launches, and the first thing to doubt. Ask who ran it, on which version and settings, and whether the test leaked into training.

## What we'd do

Use public scores to build a short list, and nothing more. Then:

1. Ask six questions of every claim: Who ran it, and can the run be repeated? Which exact model ID, version and date? Which settings (effort, tools, number of tries)? Could the test have leaked into training data? Is the benchmark close to saturated? Does it resemble my tasks?
2. Pick the two or three models that survive.
3. Write 30 real tasks from your own work, with an answer key.
4. Run each model on all 30 and compare cost as well as accuracy.
5. Rerun the set whenever the model version changes.

## Common questions

### What is a benchmark in AI?

It's a fixed test with a scoring rule, used to compare models.

### What is MMLU?

A test of multitask accuracy across 57 subjects, proposed by Hendrycks and colleagues in 2020.

### Are benchmark scores reliable?

They're reliable for what they measure. They don't predict your results, because of setup differences, leaks and saturation.

### What is Chatbot Arena?

A platform that ranks models using human preference votes, described in a 2024 paper.

## Sources

- [Hendrycks et al., Measuring Massive Multitask Language Understanding, arXiv:2009.03300](https://arxiv.org/abs/2009.03300)
- [Chen et al., Evaluating Large Language Models Trained on Code, arXiv:2107.03374](https://arxiv.org/abs/2107.03374)
- [Muennighoff et al., MTEB: Massive Text Embedding Benchmark, arXiv:2210.07316](https://arxiv.org/abs/2210.07316)
- [Jimenez et al., SWE-bench, arXiv:2310.06770](https://arxiv.org/abs/2310.06770)
- [Chiang et al., Chatbot Arena, arXiv:2403.04132](https://arxiv.org/abs/2403.04132)
- [Artificial Analysis](https://artificialanalysis.ai/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Are AI Evals?](https://lowob.com/research/what-are-ai-evals/)
- [How to compare two AI models on your own tasks in an afternoon](https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/)
- [LLM Evaluation Metrics: Which Predict Production Quality](https://lowob.com/research/llm-evaluation-metrics/)
- [What Is a Model Card?](https://lowob.com/research/what-is-a-model-card/)
- [What Are Embeddings?](https://lowob.com/research/what-are-embeddings/)
