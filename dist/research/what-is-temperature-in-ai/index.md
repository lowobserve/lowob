# What Is Temperature in AI?

Source: https://lowob.com/research/what-is-temperature-in-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: Temperature is a setting that controls how random a language model's word choices are. Learn what low and high values do and what it does not fix.

**Temperature is a setting that controls how random a language model's choices of the next token are: low values make output more predictable and high values make it more varied.** A token is a small chunk of text. Check that your model still accepts the setting before you plan around it. Claude 4.7 and later return an error if you change it, OpenAI tells developers to remove it from GPT-6 requests that use reasoning, and Google's Gemini 3.6 Flash ignores it. Where it does work, it changes variety and has no effect on whether an answer is true.

**IN SHORT:** Temperature is a dial for how adventurous an AI's word choices are. Low is steady, high is surprising. Many of the newest models have taken the dial away. On those, you steer with clear instructions, examples and a setting called reasoning effort.

## Key facts

| Fact | Detail |
| --- | --- |
| Origin of the idea | Borrowed from statistical physics. Hinton, Vinyals and Dean's distillation paper (March 9, 2015) uses a softmax setting of this kind ([arXiv:1503.02531](https://arxiv.org/abs/1503.02531)) |
| Where next-token sampling comes from | The Transformer, introduced June 12, 2017, underlies the language models that pick tokens this way. A step called softmax turns the model's scores into odds, and one token is drawn from them ([arXiv:1706.03762](https://arxiv.org/abs/1706.03762)) |
| Claude | Claude 4.7 and later accept only the default, which is 1. Any other value returns an error. API version 2026-10-21 doesn't accept the setting on any Claude model ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration)) |
| OpenAI | For GPT-6 models, remove temperature and top-p whenever reasoning effort is set to anything but "none". GPT-6 Astra and GPT-6.1 Sol don't offer "none" ([OpenAI docs](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6-astra)) |
| Google | Gemini 3.6 Flash and 3.5 Flash-Lite ignore temperature, top-p and top-k. Google calls all three deprecated and says future models will return an error ([Google docs](https://ai.google.dev/gemini-api/docs/generate-content/whats-new-gemini-3.6)). Gemini 4 Argon ignores them too ([Google docs](https://ai.google.dev/gemini-api/docs/latest-model)) |
| The dial that replaces it | Reasoning effort, which sets how much a model thinks before it answers. On current Claude models, the model decides whether and how much to think, guided by the effort level ([Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking)) |

![Term map: temperature in the center, linked to token, top-p, top-k, hallucination, reasoning effort, evals and distillation.](https://lowob.com/assets/research/visuals/what-is-temperature-in-ai-1.svg)

Temperature changes how varied an answer is, not how correct it is

Text version of this visual

- The term: Temperature (AI sampling setting)
- Related: Token: what temperature chooses between
- Related: Top-p: limits the pool of choices
- Related: Top-k: limits to the k likeliest tokens
- Related: Hallucination: not fixed by low temperature
- Related: Reasoning effort: a different dial
- Related: Evals: check variation across runs
- Related: Distillation: where the softmax temperature appears

## What is temperature in AI?

When a language model writes, it picks one token at a time (see [what a token is](https://lowob.com/research/what-is-a-token-in-ai/)). For each spot, it gives every candidate a score. Temperature decides how strictly the model follows that ranking. Near zero, the top choice almost always wins. Higher up, lower-ranked tokens get a better chance.

Related settings work alongside it: top-p and top-k, covered below. Together they are called sampling settings.

## What does a low temperature do?

It makes the top-ranked token win almost every time. Output becomes steady and repeatable. Pulling a renewal date from a contract is the textbook case: you want the same date on every run.

Low doesn't mean correct. The likeliest token can still be false.

## What does a high temperature do?

It gives lower-ranked tokens a better chance, so the same prompt can produce different answers. That suits work where you want options, such as ten ideas for a product name.

A higher setting adds variety, but it doesn't add good ideas, so getting ten different names doesn't mean you've got ten good ones.

## What is top-p, and how is it different?

Temperature reshapes the probabilities of all possible next tokens. Top-p cuts the list to the smallest set whose probabilities add up to p. Top-k keeps only the k likeliest tokens. All three control variety, so change one at a time or you won't know which one made the difference. Claude enforces part of this, and a request that sends both temperature and top-p returns an error.

## Does temperature 0 give the same answer every time?

No, it makes output more repeatable, but identical output isn't guaranteed. That means one run proves little, so run the same prompt 20 times and compare.

## Does temperature affect hallucinations or cost?

It doesn't fix hallucinations. At a low temperature the likeliest token wins, and that token can still be false. What does reduce hallucination is grounding and review (see [what AI hallucination is](https://lowob.com/research/what-is-ai-hallucination/)).

It doesn't change the price either. You pay for the number of tokens, whatever the temperature.

![Decision tree: low temperature for repeatable tasks, higher for creative variety, otherwise keep the maker's default and test.](https://lowob.com/assets/research/visuals/what-is-temperature-in-ai-2.svg)

Choose temperature by the job

Text version of this visual

- Extraction: lowest allowed. Drafting: default. Brainstorming: one step above, where the model allows it.

## What should a business set it to?

First check whether your model accepts temperature at all. Then pick by the job:

| Job | If your model accepts temperature | If it doesn't |
| --- | --- | --- |
| Extraction or classification | The lowest allowed value | State the exact output format and what to do when the answer is missing |
| Drafting | The maker's default | Give one or two examples of the tone you want |
| Brainstorming | One small step above the default | Ask for more options in one go, and say how they should differ |

Then check it on real examples. Say Quillmoor, an example company, pulls renewal dates from vendor contracts. It runs the same 10 contracts 20 times each and compares the dates. If they differ between runs, it rewrites the instructions first, for example by saying which date counts when a contract lists two. A lower temperature won't fix an unclear question.

## Why might a model ignore temperature?

Because the maker has removed or restricted it. Newer models think through a problem before they answer, and makers now want you to steer them with [reasoning effort](https://lowob.com/research/reasoning-effort-and-extended-thinking/) instead. What happens when you send a temperature anyway depends on the maker:

- **Claude 4.7 and later:** the request fails with an error unless temperature is left at its default of 1. If you've moved to API version 2026-10-21, leave the setting out altogether, because that version doesn't accept temperature, top-p or top-k on any Claude model ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration)).
- **GPT-6 models:** OpenAI lists temperature as something to remove whenever the model is reasoning. GPT-6 Sol, GPT-6 Luna and GPT-6.1 Terra let you turn reasoning off, and the rule doesn't apply then.
- **Gemini 4 Argon, Gemini 3.6 Flash and 3.5 Flash-Lite:** the setting is ignored without an error. This is the easy one to miss, because your code runs and the dial does nothing.

If you're moving old code to a newer model, search it for temperature, top-p and top-k before you switch.

## How it came about

| Date | Milestone | Source |
| --- | --- | --- |
| Mar 9, 2015 | Hinton, Vinyals and Dean use a softened softmax in the distillation paper. | [arXiv:1503.02531](https://arxiv.org/abs/1503.02531) |
| Jun 12, 2017 | The Transformer is introduced. Later language models pick tokens by sampling from a softmax. | [Vaswani et al., arXiv:1706.03762](https://arxiv.org/abs/1706.03762) |
| May 28, 2020 | The GPT-3 paper shows a model following a few examples in its prompt. Sampling settings such as temperature later became a standard API control. | [Brown et al., arXiv:2005.14165](https://arxiv.org/abs/2005.14165) |
| Sep 12, 2024 | OpenAI's o1 post describes models that think before answering, an early step toward effort settings. | [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/) |
| Dec 2026 | As checked this month, Claude 4.7 and later reject a changed temperature, and Google lists the setting as deprecated. | [Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration), [Google docs](https://ai.google.dev/gemini-api/docs/generate-content/whats-new-gemini-3.6) |

Temperature still matters on models that accept it. For new work on the largest makers' models, learn reasoning effort first.

## What lowob would do

1. Look up temperature in the docs for the exact model you use. If the model rejects or ignores it, take it out of your code.
2. For extraction and classification, set the lowest value your model allows. On Claude 4.7 and later, leave temperature out and tighten the instructions.
3. For drafting, keep the maker's default.
4. For brainstorming, go one step above the default.
5. Run each setting 20 times and compare. One run proves little.
6. Change temperature or top-p, but not both at once. Claude returns an error if you send both.

## Common questions

### What does temperature do in AI?

It sets how random the model's word choices are.

### Is temperature 0 deterministic?

No. It makes output more repeatable, but identical output isn't guaranteed, and many newer models don't let you set it to 0 at all.

### What temperature should I use?

If your model accepts it: low for extraction and classification, the default for drafting, a little higher for brainstorming. If it doesn't, use clearer instructions and examples. Either way, test on your own work.

### Does temperature change price?

No. You pay for the number of tokens, whatever the temperature.

### Why does the same prompt give different answers?

The model draws each token from a set of odds, so choices can differ from run to run. A lower temperature narrows the variation where the model allows it. Judge quality over many runs.

### Do reasoning models use temperature?

Mostly no. Claude 4.7 and later return an error if you change it, OpenAI says to remove it from GPT-6 requests that use reasoning, and Gemini 3.6 Flash ignores it. Use reasoning effort instead.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Take one prompt your team runs every week, run it 20 times and count how many answers you would accept. If you want that check running inside the tools you already use, **lowob** SYNAPSE can set it up. It starts with a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-temperature-in-ai) Starts with a free one-hour consultation.

## Sources

- [Hinton, Vinyals, Dean, Distilling the Knowledge in a Neural Network, arXiv:1503.02531](https://arxiv.org/abs/1503.02531)
- [Vaswani et al., Attention Is All You Need, arXiv:1706.03762](https://arxiv.org/abs/1706.03762)
- [Brown et al., Language Models are Few-Shot Learners, arXiv:2005.14165](https://arxiv.org/abs/2005.14165)
- [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)
- [Anthropic docs, Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking)
- [Anthropic docs, Thinking configuration](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration)
- [OpenAI docs, GPT-6 model guide](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6-astra)
- [Google AI for Developers, Latest Gemini models](https://ai.google.dev/gemini-api/docs/latest-model)
- [Google AI for Developers, What's new in Gemini 3.6 Flash and 3.5 Flash-Lite](https://ai.google.dev/gemini-api/docs/generate-content/whats-new-gemini-3.6)
- [Anthropic docs, Messages API](https://platform.claude.com/docs/en/api/messages)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Temperature in AI?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-temperature-in-ai/](https://lowob.com/research/what-is-temperature-in-ai/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added that Gemini 4 Argon ignores temperature, top-p and top-k, and updated the link to where Google calls them deprecated.
- December 23, 2026: Added that Anthropic's 2026-10-21 API version doesn't accept temperature, top-p or top-k on any Claude model.
- December 20, 2026: First published.
