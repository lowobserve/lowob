# What Is Temperature in AI?

Source: https://lowob.com/research/what-is-temperature-in-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Temperature is a setting that controls how random a language model's word choices are. Learn what low and high values do and what it does not fix.

<section id="answer">

**Temperature is a setting that controls how random a language model's choices of the next token are: low values make output more predictable and high values make it more varied.** A model scores every possible next token. Temperature rescales those scores before one is picked. Near zero the top choice almost always wins, and higher values give lower-ranked tokens a better chance. It changes variety, not truth, so it doesn't stop hallucinations. Some current models may fix or restrict the setting, so check the maker's API reference.

</section>

**IN SHORT:** Temperature is a dial for how adventurous an AI's word choices are. Low is steady, high is surprising. Use low for jobs that must come out the same way every time and higher for brainstorming.

## Key facts

| Fact | Detail |
|---|---|
| Origin of the idea | Borrowed from statistical physics. Hinton, Vinyals and Dean's distillation paper (March 9, 2015) uses a softmax setting of this kind; **lowob** hasn't confirmed the details from the paper body ([arXiv:1503.02531](https://arxiv.org/abs/1503.02531)) |
| Where next-token sampling comes from | The Transformer, introduced June 12, 2017, underlies the language models that pick tokens by sampling from a softmax ([arXiv:1706.03762](https://arxiv.org/abs/1706.03762)) |
| Current ranges and limits | Not confirmed. The Anthropic API page **lowob** read on December 20, 2026 was cut off before its parameter section ([Anthropic docs, Messages API](https://platform.claude.com/docs/en/api/messages)) |
| A separate dial on Anthropic models | Thinking depth is set by effort, and the model decides whether and how much to think ([Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking)) |
| Reasoning models and sampling controls | Sampling controls on reasoning models are maker-specific, and details are not confirmed ([OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)) |

Visual: Temperature changes how varied an answer is, not how correct it is

- The term: Temperature (AI sampling setting)
- Related: Token: what temperature chooses between
- Related: Top-p: limits the pool of choices
- Related: Top-k: limits to the k likeliest tokens
- Related: Hallucination: not fixed by low temperature
- Related: Reasoning effort: a different dial
- Related: Evals: check variation across runs
- Related: Distillation: where the softmax temperature appears

## What is temperature in AI?

When a language model writes, it doesn't pick a word, it picks a token (a small chunk of text, see [what a token is](https://lowob.com/research/what-is-a-token-in-ai/)). For each spot it ranks every candidate with a score. Temperature decides how strictly the model follows that ranking.

Related settings work alongside it: top-p and top-k, covered below. Together they are called sampling settings.

## What does a low temperature do?

It makes the top-ranked token win almost every time. Output becomes steady and repeatable. Pulling a renewal date from a contract is the textbook case: you want the same date on every run.

Low doesn't mean correct. The likeliest token can still be false.

## What does a high temperature do?

It gives lower-ranked tokens a better chance, so the same prompt can produce different answers. That suits work where you want options. Asking for ten product names, you want variety, so you raise it.

A higher setting adds variety, not good ideas. Ten different names aren't ten good ones.

## What is top-p, and how is it different?

Temperature reshapes the probabilities of all possible next tokens. Top-p cuts the list to the smallest set whose probabilities add up to p. Top-k keeps only the k likeliest tokens. All three control variety. Most makers advise changing one, not several at once.

## Does temperature 0 give the same answer every time?

It makes output more repeatable, and identical output is not guaranteed. Confirm in the maker's docs for your model. That's why one run proves little. Run the same prompt 20 times and compare.

## Does temperature affect hallucinations or cost?

It doesn't fix hallucinations. A low temperature means the likeliest token wins, and a likeliest token can be false. Grounding and review reduce hallucination (see [what AI hallucination is](https://lowob.com/research/what-is-ai-hallucination/)).

On cost, the number of tokens is what's billed, and temperature isn't a billing item. That's a general rule, and **lowob** hasn't confirmed it against each maker's billing page.

Visual: Choose temperature by the job

- Answer: undefined

## What should a business set it to?

Pick by the job:

| Job | Setting to test |
|---|---|
| Extraction or classification | The lowest allowed value |
| Drafting | The maker's default |
| Brainstorming | One step above the default |

Then check it on real examples. Quillmoor, an example company, pulls renewal dates from vendor contracts and tests at the lowest setting across 20 runs of the same 10 contracts. If the dates differ between runs, that's a prompt problem a lower setting won't fully fix.

## Why might a model ignore temperature?

Because the maker may fix or restrict it. Newer reasoning models shift the focus to effort, a different dial that sets how much the model thinks (see [reasoning effort and extended thinking](https://lowob.com/research/reasoning-effort-and-extended-thinking/)). On OpenAI's o1 launch in September 2024, the company described models that think before answering, and sampling controls on such models are maker-specific. **lowob** couldn't confirm per-model rules on December 20, 2026, so read the API reference for the exact model you call.

## How it came about

| Date | Milestone | Source |
|---|---|---|
| Mar 9, 2015 | Hinton, Vinyals and Dean use a softened softmax in the distillation paper. The temperature detail sits in the paper body, which **lowob** hasn't confirmed. | [arXiv:1503.02531](https://arxiv.org/abs/1503.02531) |
| Jun 12, 2017 | The Transformer is introduced. Later language models pick tokens by sampling from a softmax. | [Vaswani et al., arXiv:1706.03762](https://arxiv.org/abs/1706.03762) |
| May 28, 2020 | The GPT-3 paper shows few-shot behavior from prompts. Sampling settings became a standard API control, though **lowob** hasn't confirmed the API dates. | [Brown et al., arXiv:2005.14165](https://arxiv.org/abs/2005.14165) |
| Sep 12, 2024 | OpenAI's o1 post describes reasoning models that think before answering. Their sampling controls are maker-specific. | [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/) |

Temperature is still a common API control. Newer models and effort settings pull attention toward effort, and makers may restrict or ignore temperature.

## What we'd do

1. Open the API reference for the exact model you use and note what it says about temperature, top-p and any limits.
2. For extraction and classification, set the lowest allowed value.
3. For drafting, keep the maker's default.
4. For brainstorming, go one step above the default.
5. Run each setting 20 times and compare. One run proves little.
6. Change temperature or top-p, not both at once. Most makers advise that.

## Common questions

### What does temperature do in AI?

It sets how random the model's word choices are.

### Is temperature 0 deterministic?

It makes output more repeatable, but identical output is not guaranteed. Confirm in the maker's docs for your model.

### What temperature should I use?

Low for extraction and classification, default for drafting, higher for brainstorming. Test on your own examples.

### Does temperature change price?

Not by design, because the number of tokens is what is billed. Confirm for your maker.

### Why does the same prompt give different answers?

The model samples from probabilities, so choices can differ from run to run. A lower temperature narrows the variation, so measure quality over many runs.

### Do reasoning models use temperature?

Their controls often differ and some makers restrict sampling settings. **lowob** couldn't confirm the rules for current models, so read the reference for yours.

## Sources

- [Hinton, Vinyals, Dean, Distilling the Knowledge in a Neural Network, arXiv:1503.02531](https://arxiv.org/abs/1503.02531)
- [Vaswani et al., Attention Is All You Need, arXiv:1706.03762](https://arxiv.org/abs/1706.03762)
- [Brown et al., Language Models are Few-Shot Learners, arXiv:2005.14165](https://arxiv.org/abs/2005.14165)
- [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)
- [Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking)
- [Anthropic docs, Messages API](https://platform.claude.com/docs/en/api/messages)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is AI Hallucination?](https://lowob.com/research/what-is-ai-hallucination/)
- [What Is a Token in AI, and Why Does It Drive Cost?](https://lowob.com/research/what-is-a-token-in-ai/)
- [What Are AI Evals?](https://lowob.com/research/what-are-ai-evals/)
- [What Is a System Prompt?](https://lowob.com/research/what-is-a-system-prompt/)
