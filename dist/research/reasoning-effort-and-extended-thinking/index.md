# Reasoning Effort and Extended Thinking: The Dial Behind Slower, Better Answers

Source: https://lowob.com/research/reasoning-effort-and-extended-thinking/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Reasoning effort tells a reasoning model how much to think before answering. Extended and adaptive thinking and the effort levels, per Dec 2026 docs.

<section id="answer">

**Reasoning effort is a setting that tells a reasoning model how much thinking to do before it answers, trading answer quality against speed and cost.** Extended thinking is Anthropic's name for letting Claude reason in steps before answering. It launched with Claude 3.7 Sonnet on February 24, 2025, with a developer-set thinking budget. Anthropic's current docs describe adaptive thinking, where the model decides whether and how much to think, guided by an effort level of max, xhigh, high, medium or low.

</section>

**IN SHORT:** Effort is a dial that tells an AI how long to think before it answers. More thinking usually means a better answer on hard tasks, a longer wait and a bigger bill. Start low or medium and raise it only where your own tests show a gain.

## Key facts

| Fact | Detail |
|---|---|
| Anthropic effort levels | From most to least thinking: max, xhigh, high, medium, low. Effort is soft guidance, and max and xhigh depend on the model ([Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking)) |
| How thinking works now | The model evaluates each request and determines whether to think and how much ([Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking)) |
| Default on Opus 5.5 | medium ([Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking)). Other models default to high or medium by model |
| Where it's set | `output_config.effort`, not inside the thinking object ([Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking)) |
| Legacy control | `budget_tokens`, a manual thinking budget, which Anthropic's docs call the older approach ([Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking)) |
| Extended thinking launched | February 24, 2025, with Claude 3.7 Sonnet ([Anthropic](https://www.anthropic.com/news/claude-3-7-sonnet)) |
| Reasoning models, first release | OpenAI's o1, September 12, 2024: performance improves with more time spent thinking ([OpenAI](https://openai.com/index/learning-to-reason-with-llms/)) |
| Prompting idea behind it | Chain-of-thought prompting, January 28, 2022 ([Wei et al., arXiv:2201.11903](https://arxiv.org/abs/2201.11903)) |

Visual: Effort sets how much a model thinks, and thinking costs time and money

- The term: Reasoning effort and extended thinking
- Related: Reasoning model: the kind of model with this dial
- Related: Chain of thought: the intermediate steps
- Related: Thinking tokens: billed as output
- Related: Latency: rises with effort
- Related: Inference cost: rises with effort
- Related: Model tier: small tiers think less
- Related: Evals: find the right level

## What is reasoning effort?

It's a dial for how much a reasoning model thinks before it writes the answer. A reasoning model produces intermediate steps first (see [what a reasoning model is](https://lowob.com/research/what-is-a-reasoning-model/)). Effort sets how many. Low effort gives quick, short thinking, and high effort gives longer thinking and a slower answer.

A model sorting support emails needs no deep thought, so effort is low and answers are fast. A model finding the error in a long spreadsheet formula benefits from high effort and takes longer.

## What is extended thinking?

It's Anthropic's term for letting Claude reason step by step before answering. It arrived with Claude 3.7 Sonnet on February 24, 2025, and a developer set a thinking budget, a cap on how many tokens the model could spend thinking. The idea has a longer history: the chain-of-thought paper (Wei et al., January 28, 2022) showed that prompting a model to write out steps improves its reasoning, and OpenAI's o1 (September 12, 2024) built it into a product.

## What is adaptive thinking?

It's the current Anthropic approach: no fixed budget. The model evaluates each request and determines whether to think and how much. Anthropic's docs call the manual budget (`budget_tokens`) legacy. You steer adaptive thinking with effort, and effort is soft guidance, not a fixed token count.

## What are the effort levels?

Five, from most thinking to least:

| Level | Note |
|---|---|
| max | Depends on the model |
| xhigh | Depends on the model |
| high | The default on some models |
| medium | The default on Opus 5.5 |
| low | Anthropic's latency guide pairs it with Haiku 5.5 for speed |

The setting lives in `output_config.effort`, not in the thinking object. Which level is the default depends on the model, so read the docs for the one you call. OpenAI's API has its own reasoning effort field, which **lowob**'s reasoning-model page lists as `reasoning.effort`. OpenAI's docs weren't re-read on December 20, 2026, so confirm the field and levels there.

## How do effort and thinking tokens affect cost and speed?

Both go up with effort. More thinking means more time before the first word (see [latency and time to first token](https://lowob.com/research/latency-and-time-to-first-token/)) and more tokens. **lowob**'s reasoning-model page says thinking tokens are billed as output, citing the vendors' docs, and **lowob** didn't re-read the billing pages today. Check your maker's billing page before you budget. For the cost side generally, see [what AI inference cost is](https://lowob.com/research/what-is-ai-inference-cost/).

## When should you raise effort?

Only where it pays. On simple tasks the gain is small and the cost is real. On multi-step work such as math, code and planning, higher effort may help, but your own test set decides. Higher effort doesn't always give better answers.

Visual: Choose an effort level

- Answer: undefined

## How do OpenAI and Anthropic differ?

Both let you dial thinking, in different ways. Anthropic's docs describe adaptive thinking guided by five effort levels. OpenAI's o1 post describes performance rising with more reinforcement learning and more time spent thinking, which it calls test-time compute. **lowob** hasn't compared the two on current models or tested which gives better value, so it won't name a winner.

## How do you test the right level?

Take 30 tasks, including 10 hard ones. Run each at low, medium and high effort. Record accuracy, time to last token and tokens used. Pick the lowest effort that passes, and rerun after any model change.

Quillmoor, an example company, runs its contract-review prompts this way. If medium passes the same 30 tasks as high, they pay for medium.

## How it came about

| Date | Milestone | Source |
|---|---|---|
| Jan 28, 2022 | Wei et al. show chain-of-thought prompting improves complex reasoning in large language models. | [arXiv:2201.11903](https://arxiv.org/abs/2201.11903) |
| Sep 12, 2024 | OpenAI's o1 post says performance improves with more reinforcement learning and more time spent thinking (test-time compute). | [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/) |
| Feb 24, 2025 | Anthropic releases Claude 3.7 Sonnet with extended thinking and a developer-set thinking budget. | [Anthropic](https://www.anthropic.com/news/claude-3-7-sonnet) |
| Dec 20, 2026 | Anthropic's docs: thinking is adaptive, effort levels guide how much, and no thinking token budget is set. | [Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking) |

Effort is now the main reasoning control. **lowob** left out DeepSeek-R1's January 2025 release, which **lowob** didn't re-verify.

## What we'd do

1. Take 30 tasks from your own work, 10 of them hard.
2. Run each at low, medium and high effort.
3. Record accuracy, time to last token and tokens used.
4. Choose the lowest effort that passes.
5. Set it per task type, not one level for everything.
6. Re-test after any model change.

Shown reasoning may not be a full account of why the model answered, so don't treat it as an audit trail.

## Common questions

### What is reasoning effort?

A setting for how much thinking a reasoning model does before answering.

### What is extended thinking?

Anthropic's term for letting Claude reason step by step before answering, introduced February 24, 2025.

### What does effort cost?

Thinking tokens are extra output. Higher effort usually costs more and takes longer.

### Which effort level is the default?

It depends on the model. Anthropic says the default is medium on Opus 5.5.

### Does higher effort always give better answers?

No. On simple tasks the gain is small and the cost is real. Raise effort only where your own test set improves.

### How does effort differ from temperature?

Effort sets how much the model thinks. Temperature sets how random its word choices are (see [what temperature is](https://lowob.com/research/what-is-temperature-in-ai/)).

## Sources

- [Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking)
- [Anthropic, Claude 3.7 Sonnet and Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet)
- [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)
- [Wei et al., Chain-of-Thought Prompting Elicits Reasoning in Large Language Models, arXiv:2201.11903](https://arxiv.org/abs/2201.11903)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is a Reasoning Model?](https://lowob.com/research/what-is-a-reasoning-model/)
- [What Is a Token in AI, and Why Does It Drive Cost?](https://lowob.com/research/what-is-a-token-in-ai/)
- [AI Inference Cost: Price per Token by Model (Dec 2026)](https://lowob.com/research/what-is-ai-inference-cost/)
- [What Are AI Evals?](https://lowob.com/research/what-are-ai-evals/)
- [What Is an Agent Loop?](https://lowob.com/research/what-is-an-agent-loop/)
