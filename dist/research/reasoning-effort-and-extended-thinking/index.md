# Reasoning Effort and Extended Thinking: The Dial Behind Slower, Better Answers

Source: https://lowob.com/research/reasoning-effort-and-extended-thinking/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Reasoning effort tells a reasoning model how much to think before answering. Extended and adaptive thinking and the effort levels, per Dec 2026 docs.

**Reasoning effort is a setting that tells a reasoning model how much thinking to do before it answers, trading answer quality against speed and cost.** Extended thinking is Anthropic's name for letting Claude reason in steps before answering. It launched with Claude 3.7 Sonnet on February 24, 2025, with a developer-set thinking budget. Anthropic's current docs describe adaptive thinking, where the model decides whether and how much to think, guided by an effort level of max, xhigh, high, medium or low.

**IN SHORT:** Effort is a dial that tells an AI how long to think before it answers. More thinking usually means a better answer on hard tasks, but also a longer wait and a bigger bill, so start low or medium and raise it only where your own tests show a gain.

## Key facts

| Fact | Detail |
| --- | --- |
| Anthropic effort levels | From most to least thinking: max, xhigh, high, medium, low. Effort is a signal and not a strict token budget, and max and xhigh depend on the model ([Anthropic docs, Effort](https://platform.claude.com/docs/en/build-with-claude/effort)) |
| How thinking works now | The model evaluates each request and determines whether to think and how much ([Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking)) |
| Default effort | medium on Opus 5.6, Opus 5.5, Sonnet 5.6 and Haiku 5.5, and high on Fable 5.2 and most older models ([Anthropic docs, Effort](https://platform.claude.com/docs/en/build-with-claude/effort)) |
| Where it's set | `output_config.effort`, not inside the thinking object ([Anthropic docs, Effort](https://platform.claude.com/docs/en/build-with-claude/effort)) |
| Older control | `budget_tokens`, a manual thinking budget. Adaptive thinking doesn't take one ([Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking)) |
| Extended thinking launched | February 24, 2025, with Claude 3.7 Sonnet ([Anthropic](https://www.anthropic.com/news/claude-3-7-sonnet)) |
| Reasoning models, first release | OpenAI's o1, September 12, 2024: performance improves with more time spent thinking ([OpenAI](https://openai.com/index/learning-to-reason-with-llms/)) |
| Prompting idea behind it | Chain-of-thought prompting, January 28, 2022 ([Wei et al., arXiv:2201.11903](https://arxiv.org/abs/2201.11903)) |

![Term map: reasoning effort in the center, linked to reasoning model, chain of thought, thinking tokens, latency, inference cost, model tier and evals.](https://lowob.com/assets/research/visuals/reasoning-effort-and-extended-thinking-1.svg)

Effort sets how much a model thinks, and thinking costs time and money

Text version of this visual

- The term: Reasoning effort and extended thinking
- Related: Reasoning model: the kind of model with this dial
- Related: Chain of thought: the intermediate steps
- Related: Thinking tokens: billed as output
- Related: Latency: rises with effort
- Related: Inference cost: rises with effort
- Related: Model tier: small tiers think less
- Related: Evals: find the right level

## What is reasoning effort?

It's a dial for how much a reasoning model thinks before it writes the answer. A reasoning model produces intermediate steps first (see [what a reasoning model is](https://lowob.com/research/what-is-a-reasoning-model/)), and effort sets how many. At low effort you get quick, short thinking, while high effort means longer thinking and a slower answer.

If a model is sorting support emails, it doesn't need deep thought, so you keep effort low and get fast answers. If it's finding the error in a long spreadsheet formula, high effort helps and it takes longer.

## What is extended thinking?

It's Anthropic's term for letting Claude reason step by step before answering. It arrived with Claude 3.7 Sonnet on February 24, 2025, and a developer set a thinking budget, a cap on how many tokens the model could spend thinking. The idea has a longer history: the chain-of-thought paper (Wei et al., January 28, 2022) showed that prompting a model to write out steps improves its reasoning, and OpenAI's o1 (September 12, 2024) built it into a product.

## What is adaptive thinking?

It's Anthropic's current approach, with no fixed budget, where the model evaluates each request and determines whether to think and how much. It doesn't take the older manual budget (`budget_tokens`). You steer adaptive thinking with effort, which Anthropic calls a behavioral signal and not a strict token budget.

## What are the effort levels?

There are five, listed here from most thinking to least:

| Level | Note |
| --- | --- |
| max | Claude 4.7 and later, plus Opus 4.6 and Sonnet 4.6 |
| xhigh | Claude 4.7 and later |
| high | The default on Fable 5.2 and most older models |
| medium | The default on Opus 5.6, Opus 5.5, Sonnet 5.6 and Haiku 5.5 |
| low | Anthropic suggests it for chat and high-volume requests on Haiku 5.5 |

The setting lives in `output_config.effort`, not in the thinking object. If you leave it out you get the model's default, and [Anthropic's effort guide](https://platform.claude.com/docs/en/build-with-claude/effort) suggests starting there, at medium on Opus 5.6 and high on Fable 5.2. OpenAI's API has its own reasoning effort field, `reasoning.effort`, which **lowob** covers in [what a reasoning model is](https://lowob.com/research/what-is-a-reasoning-model/). Check OpenAI's API reference for its levels.

## How do effort and thinking tokens affect cost and speed?

Both go up with effort, since more thinking means more tokens and more time before the first word (see [latency and time to first token](https://lowob.com/research/latency-and-time-to-first-token/)). Thinking tokens are billed as output, so check your maker's billing page before you budget. For the cost side generally, see [what AI inference cost is](https://lowob.com/research/what-is-ai-inference-cost/).

For a sense of scale, Claude Opus 5.6 [lists at $4 per million tokens in and $20 out](https://lowob.com/research/ground-control/prices/), so a task with 20,000 tokens in and 2,000 out costs $0.12 before any thinking. Every 1,000 thinking tokens adds 2 cents. If a higher effort level spends 3,000 more of them, that task costs $0.18, which is 50% more for an answer of the same length.

## When should you raise effort?

Raise effort only where it pays. On simple tasks you pay a real cost for a small gain. Higher effort may help on multi-step work like math, code and planning, but it doesn't always give better answers, so let your own test set decide.

[Anthropic's launch figures](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) from December 21, 2026 show how much the gain can vary. On FrontierCode 2.0, a coding test, Claude Sonnet 5.6 scores 42% at low effort for $0.48 a run and 47% at medium for $0.59, so you pay 23% more for five points. Opus 5.6 scores 56% at medium and 57.6% at xhigh, which is 1.6 points for going two levels up. And on the earlier [Sonnet 5.5](https://lowob.com/research/claude-sonnet-5-5/), max scored lower than xhigh, because some runs made edits nobody asked for or ran out of time. These are the maker's own numbers on one coding test, but they're a good reason to start at the default and only pay for a higher level once your own test shows it helps.

![Decision tree: low effort for simple tasks; for multi-step tasks use high effort only if your own test set improves.](https://lowob.com/assets/research/visuals/reasoning-effort-and-extended-thinking-2.svg)

Choose an effort level

Text version of this visual

- Start low or medium. Raise effort only if your test set improves.

## How do OpenAI and Anthropic differ?

Both let you dial thinking, but in different ways. Anthropic's docs describe adaptive thinking guided by five effort levels, and OpenAI's o1 post describes performance rising with more reinforcement learning and more time spent thinking, which it calls test-time compute. **lowob** hasn't compared the two on current models or tested which gives better value, so it won't name a winner.

## How do you test the right level?

Run the same set of your own tasks at low, medium and high effort, and pick the lowest level that passes. Thirty tasks is a good place to start, as long as about 10 of them are hard, because easy ones tend to pass at any level and won't tell you much. The full steps are in the checklist below.

Quillmoor, an example company, runs its contract-review prompts this way, and if medium passes the same 30 tasks as high, they pay for medium.

## How it came about

| Date | Milestone | Source |
| --- | --- | --- |
| Jan 28, 2022 | Wei et al. show chain-of-thought prompting improves complex reasoning in large language models. | [arXiv:2201.11903](https://arxiv.org/abs/2201.11903) |
| Sep 12, 2024 | OpenAI's o1 post says performance improves with more reinforcement learning and more time spent thinking (test-time compute). | [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/) |
| Feb 24, 2025 | Anthropic releases Claude 3.7 Sonnet with extended thinking and a developer-set thinking budget. | [Anthropic](https://www.anthropic.com/news/claude-3-7-sonnet) |
| Dec 20, 2026 | Anthropic's docs: thinking is adaptive, effort levels guide how much, and no thinking token budget is set. | [Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking) |

## What lowob would do

1. Take 30 tasks from your own work, 10 of them hard.
2. Run each at low, medium and high effort.
3. Record accuracy, time to last token and tokens used.
4. Choose the lowest effort that passes.
5. Set it for each task type instead of using one level for everything.
6. Re-test after any model change.

Shown reasoning may not be a full account of why the model answered, so don't treat it as an audit trail.

## Common questions

### What is reasoning effort?

It's a setting for how much thinking a reasoning model does before answering.

### What is extended thinking?

Extended thinking is Anthropic's term for letting Claude reason step by step before answering, and it was introduced on February 24, 2025.

### What does effort cost?

Thinking tokens are extra output, so higher effort usually costs more and takes longer.

### Which effort level is the default?

It depends on the model. Anthropic's docs list medium for Opus 5.6, Opus 5.5, Sonnet 5.6 and Haiku 5.5, and high for Fable 5.2 and most older models.

### Does higher effort always give better answers?

No. You pay a real cost for a small gain on simple tasks, so raise effort only where your own test set improves.

### How does effort differ from temperature?

Effort sets how much the model thinks. Temperature sets how random its word choices are (see [what temperature is](https://lowob.com/research/what-is-temperature-in-ai/)).

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one job your team already gives to an AI tool, find out which effort level it runs at, and try it one level lower.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-reasoning-effort-and-extended-thinking) Starts with a free one-hour consultation.

## Sources

- [Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking)
- [Anthropic, Claude 3.7 Sonnet and Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet)
- [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)
- [Wei et al., Chain-of-Thought Prompting Elicits Reasoning in Large Language Models, arXiv:2201.11903](https://arxiv.org/abs/2201.11903)

[Anthropic docs, Effort](https://platform.claude.com/docs/en/build-with-claude/effort), read December 23, 2026

Checked December 20, 2026, with effort levels and defaults rechecked December 23, 2026. By **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Reasoning Effort and Extended Thinking: The Dial Behind Slower, Better Answers. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/reasoning-effort-and-extended-thinking/](https://lowob.com/research/reasoning-effort-and-extended-thinking/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added what extra thinking tokens cost on Claude Opus 5.6, and Anthropic's own test scores at different effort levels.
- December 23, 2026: Updated the default effort level for each current Claude model and which models support max and xhigh.
- December 20, 2026: First published.
