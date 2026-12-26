# What Is AI Inference?

Source: https://lowob.com/research/what-is-ai-inference/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Revenue

> Summary: AI inference is running a trained model to get an output. How it differs from training, the prefill and decode steps, and why it drives per-token bills.

**Inference is the process of running a trained AI model on new input to produce an output, as opposed to training, which creates the model.** Every chat reply, classification and image from a trained model is an inference. With a language model it happens in two stages, where the model reads the prompt and then generates the answer one token at a time. Makers bill inference per million tokens, which is why inference cost is the line on an AI invoice.

**IN SHORT:** Training is teaching the AI, and inference is using what it learned to answer your question. Training happens once at the maker, while inference happens every time you use the model, and that's what you pay for.

## Key facts

| Field | Value |
| --- | --- |
| Term | Inference (AI) |
| Also called | Model serving, running a model, generation, prediction (the older machine learning word) |
| Created by | No single creator; the term comes from statistics and machine learning |
| Current state* | December 2026: billed per million tokens. Claude Sonnet 5.6 is $2 input and $10 output, and specialist providers such as Groq sell inference as a service ([Anthropic pricing docs](https://platform.claude.com/docs/en/about-claude/pricing), [groundcontrol by **lowob**](https://lowob.com/research/ground-control/prices/)) |
| Standard body | None |
| Typical billing unit | Per million tokens, with input and output priced separately |
| Example prices* | Claude Sonnet 5.6 $2 / $10 and GPT-6.2 Sol $2 / $10 (up to 272K input tokens); Claude Haiku 5.5 $0.10 / $0.50 for prompts up to 100K tokens ([Anthropic pricing docs](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing), confirmed December 23, 2026) |
| Related terms | Training, token, latency, batch processing, prompt caching, model host |
| Checked | December 20, 2026 |

*Rows marked with an asterisk change fastest. Recheck those first.

## How it came about

These are the milestones **lowob** could source:

| Date | Milestone | Source |
| --- | --- | --- |
| Jun 12, 2017 | The Transformer is introduced. Modern language-model inference generates one token at a time on top of it. | [Vaswani et al., Attention Is All You Need, arXiv:1706.03762](https://arxiv.org/abs/1706.03762) |
| Nov 30, 2022 | A speculative decoding paper notes that decoding K tokens takes K serial runs of the model, and speeds that up. | [Leviathan et al., arXiv:2211.17192](https://arxiv.org/abs/2211.17192) |
| Sep 12, 2023 | PagedAttention and the vLLM serving system improve memory use when serving language models. | [Kwon et al., arXiv:2309.06180](https://arxiv.org/abs/2309.06180) |
| Dec 13, 2026 | **lowob**'s cost page records list prices from $0.10 / $0.50 to $8 / $40 per million tokens. | [What is AI inference cost?](https://lowob.com/research/what-is-ai-inference-cost/) |

**Where it stands today (December 20, 2026):** Most companies are paying for inference and not for training. It's priced per token, and caching, batching and smaller tiers can make it faster or cheaper.

![Term map: inference in the center, linked to training, token, latency, prompt caching, batch processing, model host and inference cost.](https://lowob.com/assets/research/visuals/what-is-ai-inference-1.svg)

Inference is the part of AI you pay for every time you use it

Text version of this visual

- The term: Inference (AI)
- Related: Training: creates the model; one-off, costly
- Related: Token: unit of inference billing
- Related: Latency: how long inference takes
- Related: Prompt caching: skips repeated input work
- Related: Batch processing: cheaper, slower inference
- Related: Model host: runs inference for you
- Related: Inference cost: what you pay for inference

## What is AI inference?

It's the act of using a trained model. When you ask an assistant to summarize a contract, the model reads the contract and writes the summary, and that reading and writing is inference. The teaching happened months earlier, on the maker's computers.

## How is inference different from training?

The maker does training once, building the model from data. Inference uses the finished model each time, and that's what customers pay for. Fine-tuning is more training on your own examples, so it changes the model. Reasoning isn't a separate process. It's what a model may do during inference, when it thinks before it answers.

|  | Training | Inference |
| --- | --- | --- |
| What it does | Creates the model | Runs the model |
| How often | Once per model, by the maker | Every request |
| Who pays | The maker | You, per token |

## What happens in an inference request?

There are two stages. First the model reads the whole prompt at once, which is called prefill. Then it writes the answer one token at a time, which is called decoding. A speculative decoding paper puts the serial part plainly: decoding K tokens takes K serial runs of the model.

![Flow of one inference request: prompt, reading the input, generating tokens one by one, reply and bill.](https://lowob.com/assets/research/visuals/what-is-ai-inference-2.svg)

One inference request, step by step

Text version of this visual

1. Trigger: You send a prompt
2. Agent step: Prompt is read: All input tokens at once.
3. Agent step: Answer is written: One token at a time.
4. Output: Reply returned
5. Data: Bill: input plus output tokens

## Why is inference billed per token?

It's because the work grows with the number of tokens read and written. Makers bill per million tokens, with input and output priced separately, and output costs several times more. Claude Sonnet 5.6, for example, is $2 for input and $10 for output, so output is five times the input price. For what a token is, see [what is a token in AI?](https://lowob.com/research/what-is-a-token-in-ai/)

## What makes inference faster or cheaper?

There are four levers, and each one affects price differently.

| Lever | What it does | Example price effect |
| --- | --- | --- |
| Smaller tier | Use the smallest tier that passes your test | Haiku 5.5 is $0.10 input vs Fable 5.2 at $8, for prompts up to 100K tokens |
| Prompt caching | Skips repeated input work | Opus 5.6 reads cached input at $0.20 per million, against $4 for fresh input |
| Batch processing | Cheaper, slower runs for work that can wait | Sonnet 5.6 in the Batch API is $1 input and $5 output, half the standard rate |
| Faster serving | Better memory use and decoding | vLLM's PagedAttention is one published example |

Prices are from the [Anthropic pricing docs](https://platform.claude.com/docs/en/about-claude/pricing), confirmed December 23, 2026. Caching has its own write fees, and for Opus 5.6 they're $5 for a 5-minute cache and $8 for a 1-hour cache per million tokens. See [what is prompt caching?](https://lowob.com/research/what-is-prompt-caching/)

## Where does inference run?

It runs on the maker's servers, on a cloud host's servers, or on your own hardware if you run an open-weight model. Groq is one host that specializes in it, and groundcontrol lists it as a low-latency inference platform. The [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/) page in **lowob**'s stack covers the options.

## What is the difference between inference cost and inference latency?

Cost is money per token, and latency is how long you wait. A cheaper tier is often faster too, but not always, and a batch discount trades speed for price on purpose, so check both. The full cost story is in [what is AI inference cost?](https://lowob.com/research/what-is-ai-inference-cost/)

## How do you estimate inference spend?

Multiply tasks by tokens by price. Here's a back-of-envelope formula you can use:

```
Back-of-envelope inference bill:
tasks per month x (input tokens x input price + output tokens x output price) / 1,000,000
Example: 1,100 briefs x (20,000 x $2 + 1,000 x $10) / 1,000,000 = $55 on Sonnet 5.5.
```

To check the example, do each part per brief. Input is 20,000 tokens x $2 / 1,000,000, which is $0.04. Output is 1,000 x $10 / 1,000,000, which is $0.01. That's $0.05 a brief, and at 1,100 briefs it's $55. The formula names Sonnet 5.5, and Sonnet 5.6 costs the same. The token counts are assumed, not measured. For a full budget, see [AI inference budget 2027](https://lowob.com/research/ai-inference-budget-2027/).

The same example shows which lever to try first. Input is $0.04 of the $0.05, so 80% of the bill is reading. If the briefs can wait, the Batch API takes the $55 down to $27.50. If Haiku 5.5 passes your test, a brief costs $0.002 for input and $0.0005 for output, so all 1,100 come to $2.75, and 20,000 tokens is well inside its 100K limit. Caching only helps if a good part of those 20,000 tokens is the same every time. That's why it makes sense to test the smaller tier first and then batch whatever still needs the bigger model.

## What lowob would do

1. Pick one task you run often with AI.
2. Count its typical input and output tokens from a few real runs.
3. Look up the model's current input and output price.
4. Run the formula and compare it with your last invoice line.
5. Test a smaller tier on the same task, and keep it if it passes.
6. Recheck prices by January 20, 2027.

## Common questions

### What is inference in AI?

It's running a trained model to get an answer, which is different from training it.

### Is inference more expensive than training?

For a company that's using a model, inference is the ongoing cost, because the maker already paid for training. **lowob** didn't read what makers spend on training, so it can't compare the two totals.

### What is the difference between inference and prediction?

In everyday AI use they're close, and prediction is just the older machine learning word.

### Where does inference run?

On the maker's servers, a cloud host's servers, or your own hardware if you run an open-weight model.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pull five real runs of one task your team does often and price them with the formula above. Then put the same five through a smaller tier and see whether the answers still pass.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-ai-inference) Starts with a free one-hour consultation.

## Sources

- [Vaswani et al., Attention Is All You Need, arXiv:1706.03762](https://arxiv.org/abs/1706.03762), June 12, 2017
- [Leviathan et al., Fast Inference from Transformers via Speculative Decoding, arXiv:2211.17192](https://arxiv.org/abs/2211.17192), November 30, 2022
- [Kwon et al., Efficient Memory Management for LLM Serving with PagedAttention, arXiv:2309.06180](https://arxiv.org/abs/2309.06180), September 12, 2023
- [Anthropic pricing docs](https://platform.claude.com/docs/en/about-claude/pricing), confirmed December 23, 2026, and [Claude pricing](https://claude.com/pricing), confirmed December 20, 2026
- [OpenAI pricing](https://developers.openai.com/api/docs/pricing), confirmed December 23, 2026
- [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026
- Related on **lowob**: [What is AI inference cost?](https://lowob.com/research/what-is-ai-inference-cost/)

Next move: book **lowob** SYNAPSE to cost your first AI task: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

Checked December 20, 2026. Model prices rechecked December 23, 2026. By **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is AI Inference?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-ai-inference/](https://lowob.com/research/what-is-ai-inference/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added what the worked example costs in batch and on a smaller model.
- December 23, 2026: Moved the Claude examples to Sonnet 5.6 and Opus 5.6, rechecked prices on December 23, 2026 and set out the worked example line by line.
- December 20, 2026: First published.
