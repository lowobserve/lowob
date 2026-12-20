# Amazon Nova 2 Lite

Source: https://lowob.com/research/amazon-nova-2-lite/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Amazon Nova 2 Lite is AWS's 1M-context reasoning model on Bedrock, at about $0.30 in and $2.50 out per 1M tokens (AWS price list via third party). History.

<section id="answer">

**Amazon Nova 2 Lite is Amazon's low-cost reasoning model on Amazon Bedrock, with a 1 million token context window, built-in code interpreter and web grounding tools, and remote MCP tool support.** Amazon recommends it for everyday tasks such as customer service chatbots, document processing and business automation, and for use with Nova Forge. Its Bedrock on-demand price is $0.30 in and $2.50 out per million tokens in us-east-1, per AWS's price list as recorded by a third party. Amazon's own Nova pricing page showed empty tables.

</section>

**IN SHORT:** Nova 2 Lite is Amazon's own cheap model, and it runs only inside AWS Bedrock. That suits you if you already live in AWS and want data to stay in your account. The price here comes from a third party, so confirm it in the Bedrock console.

## Key facts

| Fact | Detail |
|---|---|
| Maker | Amazon (AWS) |
| Model ID | `amazon.nova-2-lite-v1:0` |
| Context window | 1M tokens ([AWS Nova models page](https://aws.amazon.com/nova/models/), stored copy of December 16, 2026) |
| Recommended for | Customer service chatbots, document processing, business automation ([AWS Nova models page](https://aws.amazon.com/nova/models/)) |
| Price | $0.30 in / $2.50 out per 1M tokens, us-east-1, from the AWS price list as recorded by [LiteLLM](https://raw.githubusercontent.com/BerriAI/litellm/main/model_prices_and_context_window.json); Amazon's own page tables were empty |
| Batch and cache | Third party: Batch $0.15 / $1.25; cache read $0.075. Bedrock offers Standard, Priority and Flex tiers |
| Where to run it | Amazon Bedrock only |
| Nova Act | Browser-agent product, $4.75 per agent hour ([AWS Nova pricing](https://aws.amazon.com/nova/pricing/), stored copy of December 19, 2026) |
| Release date, max output, data terms | Not confirmed or not read as of December 20, 2026 |

## What is Amazon Nova 2 Lite?

It's the general text model in Amazon's Nova family, sold through Bedrock, AWS's service for running models. It reasons before answering, has a code interpreter and web grounding built in, and works with remote tools over MCP (the Model Context Protocol, an open standard for connecting models to tools; see [what MCP is](https://lowob.com/research/what-is-the-model-context-protocol/)).

Nova 2 Lite takes text, image, video and documents in and returns text, per a third-party list. A third-party list also gives 64K max output. Amazon's page doesn't. A logistics firm might use it to process shipping documents without leaving its AWS account, which is the real selling point: first-party models that stay inside your own account.

Don't confuse it with Deepgram's unrelated "Nova" speech models, with Nova 2.5 Sonic (speech to speech), or with Nova Act, the browser-agent product.

## How did Nova come about?

Amazon's first-party models give AWS customers low-cost options that stay in their accounts. The record is thin.

| Date | Milestone | Source |
|---|---|---|
| December 2024 | Nova first generation announced (not verified in **lowob**'s read) | Not verified |
| December 2, 2025 | Nova 2 generation, inferred from a model ID date; not confirmed | Third-party list |
| December 16, 2026 | Nova models page lists Nova 2 Lite, Nova 2.5 Sonic and Nova Multimodal Embeddings | [AWS Nova models page](https://aws.amazon.com/nova/models/) |

That December 16 page no longer shows Nova 2 Pro or Premier. A Nova 2 Pro preview ID exists in third-party lists, but Amazon doesn't list it. Today Nova 2 Lite is the general text model, with Nova 2.5 Sonic for voice.

## What does it cost?

About $0.30 in and $2.50 out per million tokens on demand in us-east-1, with Batch at half price. That's from the AWS price list as recorded by LiteLLM, a third-party project. Amazon's Nova pricing page showed empty tables on December 20, 2026, and prices are region-specific, so confirm yours.

One standard **lowob** task is 20,000 tokens in and 2,000 out, no caching. List-price arithmetic only, not a measurement.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Amazon Nova 2 Lite (third-party) | $0.30 / $2.50 | $0.011 |
| Gemini 3.5 Flash-Lite | $0.30 / $2.50 | $0.011 |
| Claude Haiku 5.5 | $0.10 / $0.50 | $0.0030 |

Haiku 5.5's price is from [Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing) and applies to prompts up to 100K tokens; Gemini's is from groundcontrol. On list price Nova 2 Lite costs about 3.7 times Haiku 5.5 for this task, so don't pick it for price alone. Pick it for the AWS fit. To find the current price:

```text
Find the current Nova 2 Lite price: Bedrock console > Pricing, or
aws.amazon.com/bedrock/pricing (region-specific; the Nova page tables were empty).
```

Visual: Nova 2 Lite costs about 3.7 times Claude Haiku 5.5 on the same task

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Amazon Nova 2 Lite (third-party): $0.0110 [highlighted]
3. Gemini 3.5 Flash-Lite: $0.0110
4. Claude Haiku 5.5: $0.0030

## Where is it strong, and where is it weak?

**Strongest at**
- **Everyday business automation inside AWS (maker claim).** Built-in tools: code interpreter, web grounding and remote MCP.

**Weakest at**
- **Not yet tested.** **lowob** found no independent capability scores. Arena doesn't show it; for other rankings see [Artificial Analysis](https://artificialanalysis.ai/).

**Pick it when** you're all-in on AWS and want a first-party, low-cost model. **Skip it when** you need a model outside Bedrock. It isn't on Azure or Google Cloud.


Visual: Nova 2 Lite connects to Bedrock, Nova 2.5 Sonic, Nova Act and MCP

- The term: Amazon Nova 2 Lite
- Related: Amazon Bedrock: where it runs
- Related: Nova 2.5 Sonic: voice model
- Related: Nova Act: browser agents
- Related: MCP: remote tool support

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| Amazon Nova 2 Lite | amazon.nova-2-lite-v1:0 | Amazon | December 2025 (not confirmed) | 2 Lite | Bedrock, Nova 2.5 Sonic, Nova Act, Nova Forge, MCP |

## How does **lowob** plan to test it?

Not yet tested. Five tasks from the groundcontrol skills library: triage-support-tickets, extract-numbers-from-a-report, fact-check-against-sources, support-reply-drafts and categorize-business-expenses. Same input and skill text for every model, default effort, three runs, median reported. Library pages are planned. Try support-reply-drafts and triage-support-tickets first.

## What we'd do

1. Open the Bedrock console pricing for your region and write down the real Nova 2 Lite rate.
2. Run twenty of your own support tickets through it, then count the drafts you'd send unedited.
3. Price the same twenty on Haiku 5.5 to see what the AWS fit costs you.
4. Check data terms for Bedrock yourself; **lowob** didn't read them.

## Common questions

### How much does Nova 2 Lite cost?

About $0.30 in and $2.50 out per million tokens on demand in us-east-1, with Batch at half price. That comes from AWS's price list as recorded by LiteLLM; Amazon's Nova pricing page showed empty tables on December 20, 2026.

### What is Nova 2 Lite good for?

Amazon lists customer service chatbots, document processing and business automation.

### Is Nova 2 Pro available?

Amazon's Nova models page (December 16, 2026) lists only Nova 2 Lite, Nova 2.5 Sonic and Nova Multimodal Embeddings. A Nova 2 Pro preview ID exists in third-party lists.

### Is Nova 2 Lite on Azure or Google Cloud?

No. It's on Amazon Bedrock.

## Sources

- [AWS Nova models](https://aws.amazon.com/nova/models/), stored copy of December 16, 2026
- [AWS Nova pricing](https://aws.amazon.com/nova/pricing/), stored copy of December 19, 2026
- [LiteLLM price list](https://raw.githubusercontent.com/BerriAI/litellm/main/model_prices_and_context_window.json), read December 20, 2026
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026 (for Gemini 3.5 Flash-Lite)
- Related: [Model Context Protocol](https://lowob.com/research/what-is-the-model-context-protocol/), [AI terms](https://lowob.com/research/ai-terms/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
