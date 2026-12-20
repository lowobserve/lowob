# What Is AI Inference?

Source: https://lowob.com/research/what-is-ai-inference/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: AI inference is running a trained model to get an output. How it differs from training, the prefill and decode steps, and why it drives per-token bills.

<section id="answer">

**Inference is the process of running a trained AI model on new input to produce an output, as opposed to training, which creates the model.** Every chat reply, classification and image from a trained model is an inference. Inference of a language model has two stages: reading the prompt, then generating the answer one token at a time. Makers bill inference per million tokens, which is why inference cost is the line on an AI invoice.

</section>

**IN SHORT:** Training is teaching the AI. Inference is using what it learned to answer your question. Training happens once at the maker; inference happens every time you use the model, and it's what you pay for.

## Key facts

| Field | Value |
|---|---|
| Term | Inference (AI) |
| Also called | Model serving, running a model, generation, prediction (the older machine learning word) |
| Created by | No single creator; the term comes from statistics and machine learning |
| First released | Not confirmed |
| Current state* | December 2026: billed per million tokens. Claude Sonnet 5.5 is $2 input and $10 output; specialist providers such as Groq sell inference as a service ([Claude pricing](https://claude.com/pricing), [groundcontrol by **lowob**](https://lowob.com/research/ground-control/prices/)) |
| Standard body | None |
| Typical billing unit | Per million tokens, with input and output priced separately |
| Example prices* | Claude Sonnet 5.5 $2 / $10 and GPT-6.2 Sol $2 / $10; Claude Haiku 5.5 $0.10 / $0.50 for prompts up to 100K tokens ([Claude pricing](https://claude.com/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing), confirmed December 20, 2026) |
| Related terms | Training, token, latency, batch processing, prompt caching, model host |
| Checked | December 20, 2026 |

*Rows marked with an asterisk change fastest. Recheck those first.

## How it came about

Inference only became a line on a budget once models were big enough to rent. The sourced milestones:

| Date | Milestone | Source |
|---|---|---|
| Jun 12, 2017 | The Transformer is introduced. Modern language-model inference generates one token at a time on top of it. | [Vaswani et al., Attention Is All You Need, arXiv:1706.03762](https://arxiv.org/abs/1706.03762) |
| Nov 30, 2022 | A speculative decoding paper notes that decoding K tokens takes K serial runs of the model, and speeds that up. | [Leviathan et al., arXiv:2211.17192](https://arxiv.org/abs/2211.17192) |
| Sep 12, 2023 | PagedAttention and the vLLM serving system improve memory use when serving language models. | [Kwon et al., arXiv:2309.06180](https://arxiv.org/abs/2309.06180) |
| Dec 13, 2026 | **lowob**'s cost page records list prices from $0.10 / $0.50 to $8 / $40 per million tokens. | [What is AI inference cost?](https://lowob.com/research/what-is-ai-inference-cost/) |

When per-token pricing, cache discounts and batch discounts first appeared at the major makers is not confirmed here, because **lowob** didn't read the maker pages for dates.

**Where it stands today (December 20, 2026):** Inference, not training, is what most companies pay for. It's priced per token and sped up or cheapened by caching, batching and smaller tiers.

Visual: Inference is the part of AI you pay for every time you use it

- The term: Inference (AI)
- Related: Training: creates the model; one-off, costly
- Related: Token: unit of inference billing
- Related: Latency: how long inference takes
- Related: Prompt caching: skips repeated input work
- Related: Batch processing: cheaper, slower inference
- Related: Model host: runs inference for you
- Related: Inference cost: what you pay for inference

## What is AI inference?

It's the act of using a trained model. When you ask an assistant to summarize a contract, the model reads the contract and writes the summary. That reading and writing is inference. Teaching the model happened months earlier, on the maker's computers.

## How is inference different from training?

Training builds the model once, from data, and the maker does it. Inference uses the finished model each time, and customers pay for it. Fine-tuning is more training on your own examples, so it changes the model. Reasoning isn't a separate process: it's what a model may do during inference, when it thinks before it answers.

| | Training | Inference |
|---|---|---|
| What it does | Creates the model | Runs the model |
| How often | Once per model, by the maker | Every request |
| Who pays | The maker | You, per token |

## What happens in an inference request?

Two stages. First the model reads the whole prompt at once, a stage called prefill. Then it writes the answer one token at a time, a stage called decoding. A speculative decoding paper puts the serial part plainly: decoding K tokens takes K serial runs of the model.

The prefill and decoding names are a standard description, not something **lowob** took from a maker's page.

Visual: One inference request, step by step

1. Trigger: You send a prompt
2. Agent step: Prompt is read: All input tokens at once.
3. Agent step: Answer is written: One token at a time.
4. Output: Reply returned
5. Data: Bill: input plus output tokens

## Why is inference billed per token?

Because the work grows with the number of tokens read and written. Makers bill per million tokens, with input and output priced separately, and output costs several times more. At Claude Sonnet 5.5 it's $2 for input and $10 for output, so output is five times the input price. For what a token is, see [what is a token in AI?](https://lowob.com/research/what-is-a-token-in-ai/)

## What makes inference faster or cheaper?

Four levers, each with its own price effect.

| Lever | What it does | Example price effect |
|---|---|---|
| Smaller tier | Use the smallest tier that passes your test | Haiku 5.5 is $0.10 input vs Fable 5.2 at $8, for prompts up to 100K tokens |
| Prompt caching | Skips repeated input work | Opus 5.5 reads cached input at $0.20 per million, against $4 for fresh input |
| Batch processing | Cheaper, slower runs for work that can wait | Sonnet 5.5 in the Batch API is $1 input and $5 output, half the standard rate |
| Faster serving | Better memory use and decoding | vLLM's PagedAttention is one published example |

Prices are from [Claude pricing](https://claude.com/pricing) and the [Anthropic pricing docs](https://platform.claude.com/docs/en/about-claude/pricing), confirmed December 20, 2026. Caching has its own write fees, and for Opus 5.5 they're $5 for a 5-minute cache and $8 for a 1-hour cache per million tokens. See [what is prompt caching?](https://lowob.com/research/what-is-prompt-caching/)

## Where does inference run?

On the maker's servers, on a cloud host's servers, or on your own hardware if you run an open-weight model. A host that specializes in it is Groq, which groundcontrol lists as a low-latency inference platform. The [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/) page in **lowob**'s stack covers the options.

## What is the difference between inference cost and inference latency?

Cost is money per token. Latency is time: how long you wait. A cheaper tier is often faster too, but not always, and a batch discount trades speed for price on purpose. Check both. The full cost story is in [what is AI inference cost?](https://lowob.com/research/what-is-ai-inference-cost/)

## How do you estimate inference spend?

Multiply tasks by tokens by price. Use this back-of-envelope formula:

```text
Back-of-envelope inference bill:
tasks per month x (input tokens x input price + output tokens x output price) / 1,000,000
Example: 1,100 briefs x (20,000 x $2 + 1,000 x $10) / 1,000,000 = $55 on Sonnet 5.5.
```

Check the example. Each brief costs 20,000 x $2 = $40,000, plus 1,000 x $10 = $10,000, so $50,000 divided by a million is $0.05. At 1,100 briefs, that's $55. The token counts are assumed, not measured. For a full budget, see [AI inference budget 2027](https://lowob.com/research/ai-inference-budget-2027/).

## What we'd do

1. Pick one task you run often with AI.
2. Count its typical input and output tokens from a few real runs.
3. Look up the model's current input and output price.
4. Run the formula and compare it with your last invoice line.
5. Test a smaller tier on the same task. Keep it if it passes.
6. Recheck prices by January 20, 2027.

## Common questions

### What is inference in AI?

It's running a trained model to get an answer, as opposed to training it.

### Is inference more expensive than training?

For one company using a model, inference is the ongoing cost, because the maker already paid for training. **lowob** didn't read what makers spend on training, so **lowob** can't compare the two totals.

### What is the difference between inference and prediction?

In everyday AI use they're close. Prediction is the older machine learning word.

### Where does inference run?

On the maker's servers, a cloud host's servers, or your own hardware if you run an open-weight model.

## Sources

- [Vaswani et al., Attention Is All You Need, arXiv:1706.03762](https://arxiv.org/abs/1706.03762), June 12, 2017
- [Leviathan et al., Fast Inference from Transformers via Speculative Decoding, arXiv:2211.17192](https://arxiv.org/abs/2211.17192), November 30, 2022
- [Kwon et al., Efficient Memory Management for LLM Serving with PagedAttention, arXiv:2309.06180](https://arxiv.org/abs/2309.06180), September 12, 2023
- [Claude pricing](https://claude.com/pricing) and [Anthropic pricing docs](https://platform.claude.com/docs/en/about-claude/pricing), confirmed December 20, 2026
- [OpenAI pricing](https://developers.openai.com/api/docs/pricing), confirmed December 20, 2026
- [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026
- Related on **lowob**: [What is AI inference cost?](https://lowob.com/research/what-is-ai-inference-cost/)

Next move: book **lowob** SYNAPSE to cost your first AI task: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [AI Inference Cost: Price per Token by Model (Dec 2026)](https://lowob.com/research/what-is-ai-inference-cost/)
- [What Is a Token in AI, and Why Does It Drive Cost?](https://lowob.com/research/what-is-a-token-in-ai/)
- [What Is Prompt Caching?](https://lowob.com/research/what-is-prompt-caching/)
- [The Best LLM Gateways and Inference Platforms for 2027](https://lowob.com/synapse/stack/model-gateways-and-inference/)
- [How AI Companies Should Budget for Inference in 2027](https://lowob.com/research/ai-inference-budget-2027/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
