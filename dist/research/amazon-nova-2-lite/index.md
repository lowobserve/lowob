# Amazon Nova 2 Lite

Source: https://lowob.com/research/amazon-nova-2-lite/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Amazon Nova 2 Lite is AWS's 1M-context reasoning model on Bedrock. $0.30 in, $2.50 out per 1M tokens on global routing, 10% more in US regions.

**Amazon Nova 2 Lite is Amazon's low-cost reasoning model on Amazon Bedrock, with a 1 million token context window, built-in code interpreter and web grounding tools, and remote MCP tool support.** It costs $0.30 in and $2.50 out per million tokens on Bedrock's global routing, and $0.33 and $2.75 if you keep it in a US region such as us-east-1. Those prices come from AWS's price list as recorded by a third party, because the model tables on Amazon's own Nova pricing page were empty. Amazon recommends the model for everyday tasks such as customer service chatbots, document processing and business automation, and for use with Nova Forge.

**IN SHORT:** Nova 2 Lite is Amazon's own cheap model, and Amazon only sells it through AWS Bedrock, so it suits you if you already run on AWS and don't want to add another vendor. Claude Haiku 5.5 is on AWS too and costs less on short prompts, so compare the two before you settle. The price here comes from a third party, so confirm it in the Bedrock console.

## Key facts

| Fact | Detail |
| --- | --- |
| Maker | Amazon (AWS) |
| Model ID | `amazon.nova-2-lite-v1:0` |
| Context window | 1M tokens ([AWS Nova models page](https://aws.amazon.com/nova/models/), stored copy of December 16, 2026) |
| Recommended for | Customer service chatbots, document processing, business automation ([AWS Nova models page](https://aws.amazon.com/nova/models/)) |
| Price | $0.30 in / $2.50 out per 1M tokens on global routing, or $0.33 / $2.75 in us-east-1, us-east-2 and us-west-2, from the AWS price list as recorded by [LiteLLM](https://raw.githubusercontent.com/BerriAI/litellm/main/model_prices_and_context_window.json). The model tables on Amazon's own page were empty |
| Batch and cache | Third party, at the global rate: Batch $0.15 / $1.25; cache read $0.075. Bedrock offers Standard, Priority and Flex tiers |
| Where to run it | Amazon Bedrock only |
| Nova Act | Browser-agent product, $4.75 per agent hour ([AWS Nova pricing](https://aws.amazon.com/nova/pricing/), stored copy of December 19, 2026) |
| Release date | December 2025 ([AWS](https://aws.amazon.com/about-aws/whats-new/2025/12/nova-2-foundation-models-amazon-bedrock)) |
| Max output, data terms | Not confirmed or not read as of December 20, 2026 |

## What is Amazon Nova 2 Lite?

It's the general text model in Amazon's Nova family, sold through Bedrock, AWS's service for running models. It reasons before answering, has a code interpreter and web grounding built in, and works with remote tools over MCP (the Model Context Protocol, an open standard for connecting models to tools; see [what MCP is](https://lowob.com/research/what-is-the-model-context-protocol/)).

Nova 2 Lite takes in text, image, video and documents and gives you text back, according to a third-party list. The same kind of list gives 64K max output, which Amazon's page doesn't confirm. A logistics firm might use it to process shipping documents through the AWS account it already has, and that's the real selling point, a first-party model you can use without signing up another vendor.

Don't confuse it with Deepgram's unrelated "Nova" speech models, with Nova 2.5 Sonic (speech to speech), or with Nova Act, the browser-agent product.

## How did Nova come about?

Amazon builds its own models so AWS customers have low-cost options inside Bedrock. The public record on how Nova got here is thin.

| Date | Milestone | Source |
| --- | --- | --- |
| December 3, 2024 | Nova first generation announced | [AWS announcement](https://aws.amazon.com/about-aws/whats-new/2024/12/amazon-nova-foundation-models-bedrock) |
| December 2025 | Nova 2 models, including Nova 2 Lite, arrive on Amazon Bedrock | AWS |
| December 16, 2026 | Nova models page lists Nova 2 Lite, Nova 2.5 Sonic and Nova Multimodal Embeddings | [AWS Nova models page](https://aws.amazon.com/nova/models/) |

That December 16 page no longer shows Nova 2 Pro or Premier, and while a Nova 2 Pro preview ID exists in third-party lists, Amazon doesn't list it. Today Nova 2 Lite is the general text model, and Nova 2.5 Sonic handles voice.

## What does it cost?

Nova 2 Lite costs $0.30 in and $2.50 out per million tokens on demand with global routing, and $0.33 and $2.75 in the main US regions, with Batch at half price. That's from the AWS price list as recorded by LiteLLM, a third-party project, read December 23, 2026. The model tables on Amazon's Nova pricing page were empty on December 20, 2026.

**What keeping it in one region costs.** Global routing is the cheapest rate because AWS can send your request to another region. If your data has to stay in one place, you pay more, and how much more depends on where that is. These use the same LiteLLM list and the standard **lowob** task of 20,000 tokens in and 2,000 out.

| Where it runs | In / out per 1M | One standard task |
| --- | --- | --- |
| Global routing | $0.30 / $2.50 | $0.0110 |
| US (N. Virginia, Ohio, Oregon) | $0.33 / $2.75 | $0.0121 |
| Ireland | $0.374 / $3.157 | $0.0138 |
| Tokyo | $0.396 / $3.311 | $0.0145 |
| Frankfurt | $0.429 / $3.597 | $0.0158 |

So Frankfurt costs about 43% more than global routing for the same work. If you have a residency rule, price the model at your own region's rate before you compare it with anything else, and check with whoever owns that rule before you switch global routing on.

The same standard task lets you compare models. It assumes no caching and it's list-price arithmetic only, so don't read it as a measurement.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| Amazon Nova 2 Lite (third-party, global routing) | $0.30 / $2.50 | $0.011 |
| Gemini 3.5 Flash-Lite | $0.30 / $2.50 | $0.011 |
| Claude Haiku 5.5 | $0.10 / $0.50 | $0.0030 |

Haiku 5.5's price is from [Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing) and applies to prompts up to 100K tokens, and Gemini's is from groundcontrol. On list price Nova 2 Lite costs about 3.7 times what Haiku 5.5 does for this task at the global rate, and about 4 times in a US region.

**When the price order flips.** [Haiku 5.5](https://lowob.com/research/claude-haiku-5-5/) goes up to $0.50 in and $2.50 out on prompts over 100K tokens, which is more than Nova 2 Lite's input price and the same on output. So a job with 150,000 tokens in and 2,000 out comes to $0.080 on Haiku and $0.050 on Nova at the global rate, or $0.055 in a US region. Anthropic says Haiku is on AWS as well, so being on AWS doesn't settle it by itself. If your prompts are short, start with Haiku. If you're regularly sending long documents, or you want Amazon's own model with its built-in tools, Nova 2 Lite is worth pricing.

```
Find the current Nova 2 Lite price: Bedrock console > Pricing, or
aws.amazon.com/bedrock/pricing (region-specific; the Nova page tables were empty).
```

![Nova 2 Lite costs about 3.7 times Claude Haiku 5.5 on the same task. Bars: Amazon Nova 2 Lite (third-party) 0.011; Gemini 3.5 Flash-Lite 0.011; Claude Haiku 5.5 0.003.](https://lowob.com/assets/research/visuals/amazon-nova-2-lite-3.svg)

Nova 2 Lite costs about 3.7 times Claude Haiku 5.5 on the same task

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Amazon Nova 2 Lite (third-party): $0.0110 [highlighted]
3. Gemini 3.5 Flash-Lite: $0.0110
4. Claude Haiku 5.5: $0.0030

## Where is it strong, and where is it weak?

**Strongest at**
- **Everyday business automation inside AWS (maker claim).** Built-in tools: code interpreter, web grounding and remote MCP.

**Weakest at**
- **Not yet tested.** **lowob** found no independent capability scores. Arena doesn't show it; for other rankings see [Artificial Analysis](https://artificialanalysis.ai/).

**Pick it when** you're all-in on AWS and want Amazon's own low-cost model, or your prompts often run past 100K tokens. **Skip it when** your prompts are short and price decides it, or you need a model outside Bedrock. Amazon only lists it there, and **lowob** found no Azure or Google Cloud listing.

![Nova 2 Lite connects to Bedrock, Nova 2.5 Sonic, Nova Act and MCP. The term Amazon Nova 2 Lite sits in the middle, linked to Amazon Bedrock, Nova 2.5 Sonic, Nova Act, MCP.](https://lowob.com/assets/research/visuals/amazon-nova-2-lite-4.svg)

Nova 2 Lite connects to Bedrock, Nova 2.5 Sonic, Nova Act and MCP

Text version of this visual

- The term: Amazon Nova 2 Lite
- Related: Amazon Bedrock: where it runs
- Related: Nova 2.5 Sonic: voice model
- Related: Nova Act: browser agents
- Related: MCP: remote tool support

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
| --- | --- | --- | --- | --- | --- |
| Amazon Nova 2 Lite | amazon.nova-2-lite-v1:0 | Amazon | December 2025 | 2 Lite | Bedrock, Nova 2.5 Sonic, Nova Act, Nova Forge, MCP |

## How does lowob plan to test it?

It hasn't been tested yet. The plan is five tasks from the groundcontrol skills library: triage-support-tickets, extract-numbers-from-a-report, fact-check-against-sources, support-reply-drafts and categorize-business-expenses. Every model gets the same input and skill text at default effort, with three runs each and the median reported. Try support-reply-drafts and triage-support-tickets first.

## What we'd do

1. Open the Bedrock console pricing for your region and write down the real Nova 2 Lite rate.
2. Run twenty of your own support tickets through it, then count the drafts you'd send unedited.
3. Price the same twenty on Haiku 5.5, so you can see what choosing Amazon's own model costs you.
4. Check the data terms for Bedrock yourself, since **lowob** didn't read them.

## Common questions

### How much does Nova 2 Lite cost?

Nova 2 Lite costs $0.30 in and $2.50 out per million tokens on demand with global routing, and $0.33 and $2.75 in us-east-1, with Batch at half price. That comes from AWS's price list as recorded by LiteLLM, because the model tables on Amazon's Nova pricing page were empty on December 20, 2026.

### What is Nova 2 Lite good for?

Amazon lists customer service chatbots, document processing and business automation.

### Is Nova 2 Pro available?

Amazon's Nova models page (December 16, 2026) only lists Nova 2 Lite, Nova 2.5 Sonic and Nova Multimodal Embeddings, though a Nova 2 Pro preview ID exists in third-party lists.

### Is Nova 2 Lite on Azure or Google Cloud?

Not that **lowob** could find. Amazon lists it on Amazon Bedrock, and LiteLLM's price list, read December 23, 2026, only has it under Bedrock.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one job you'd give Nova 2 Lite and write down roughly how many tokens go in and come out. If the prompt is under 100K tokens, price it on Haiku 5.5 as well before you build anything.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-amazon-nova-2-lite) Starts with a free one-hour consultation.

## Sources

- [AWS Nova models](https://aws.amazon.com/nova/models/), stored copy of December 16, 2026
- [AWS Nova pricing](https://aws.amazon.com/nova/pricing/), stored copy of December 19, 2026
- [LiteLLM price list](https://raw.githubusercontent.com/BerriAI/litellm/main/model_prices_and_context_window.json), read December 23, 2026
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026 (for Gemini 3.5 Flash-Lite)
- Related: [Model Context Protocol](https://lowob.com/research/what-is-the-model-context-protocol/), [AI terms](https://lowob.com/research/ai-terms/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Amazon Nova 2 Lite. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/amazon-nova-2-lite/](https://lowob.com/research/amazon-nova-2-lite/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added a comparison with Claude Haiku 5.5 on long prompts, where Nova 2 Lite is the cheaper of the two.
- December 23, 2026: Corrected the price: $0.30 in and $2.50 out is the global routing rate, and US regions cost $0.33 and $2.75. Added a table of regional prices.
- December 20, 2026: First published.
