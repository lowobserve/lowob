# GPT Image 2.6 (Sunburst and Flare)

Source: https://lowob.com/research/gpt-image-2-6/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: OpenAI's gpt-image-2.6-sunburst (detail) and -flare (fast) image models: $8 per 1M image input tokens, $30 output. What they do and cost.

**GPT Image 2.6 is OpenAI's current image generation and editing model family, offered as gpt-image-2.6-sunburst for detailed visual work and gpt-image-2.6-flare for fast iteration.** Both bill by tokens: $5 per million text input tokens, $8 per million image input tokens and $30 per million image output tokens, with Batch at half price. OpenAI names both as replacements for retired and retiring image models.

**IN SHORT:** GPT Image 2.6 comes in two flavors with the same price, Flare for quick drafts and Sunburst for the final, detailed version. OpenAI charges by tokens and not per image, so what one picture costs you depends on its size and quality, and OpenAI's own example comes to about 2.5 cents. gpt-image-1-mini, gpt-image-1.5 and chatgpt-image-latest stopped on December 1, 2026, and gpt-image-2 stops February 10, 2027.

## Key facts

| Fact | Detail |
| --- | --- |
| Maker | OpenAI |
| Model IDs | `gpt-image-2.6-sunburst` (detail), `gpt-image-2.6-flare` (fast) ([OpenAI models](https://developers.openai.com/api/docs/models)) |
| Price per 1M tokens | Text input $5, image input $8, image output $30; cached text $1.25, cached image $2 ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Batch per 1M tokens | Text input $2.50, image input $4, image output $15 ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Inputs and outputs | Text and image in, image out ([OpenAI models](https://developers.openai.com/api/docs/models)) |
| Data handling | Images endpoint: 30-day abuse monitoring; zero data retention eligible with limitations (OpenAI's your-data guide) |
| Retirements | December 1, 2026 and February 10, 2027, below ([OpenAI deprecations, via **lowob**'s calendar](https://lowob.com/research/ai-model-retirement-calendar/)) |
| Release date and max output | Not confirmed or not stated as of December 20, 2026 |
| Tokens per image | Varies with size and quality. One example in OpenAI's [image generation guide](https://developers.openai.com/api/docs/guides/image-generation) uses 824 output tokens, about $0.025. The guide also has a cost calculator |

## What is GPT Image 2.6?

It's OpenAI's API model pair for making and editing images from text and from other images. You're paying for image tokens here rather than a long conversation, so a context window doesn't apply.

OpenAI describes Sunburst as "for detailed visual work" and Flare as "for fast iteration", so you're paying the same price for a different job. A shop could generate five lifestyle images per product with Flare, then rerun the favorite with Sunburst at full detail.

Don't confuse 2.6 with gpt-image-2.5, the older pair, which OpenAI described as "our most capable model for image generation and editing". 2.6 is the newer one. This page covers the API models, and **lowob** hasn't confirmed which model ChatGPT's own image tool runs on.

## How did OpenAI's image models come about?

OpenAI's image line began with gpt-image-1, though **lowob** hasn't verified when it launched. With the 2.6 pair, developers choose between detail and speed and get billed by the token. In the table below, dates taken from model IDs are marked.

| Date | Milestone | Source |
| --- | --- | --- |
| April 21, 2026 | gpt-image-2-2026-04-21 snapshot (date from the ID) | OpenAI deprecations, via [**lowob**'s calendar](https://lowob.com/research/ai-model-retirement-calendar/) |
| December 1, 2026 | gpt-image-1-mini, gpt-image-1.5 and chatgpt-image-latest retire; 2.6 Sunburst or Flare named as the replacement | OpenAI deprecations, via [**lowob**'s calendar](https://lowob.com/research/ai-model-retirement-calendar/) |
| February 10, 2027 (scheduled) | gpt-image-2 retires | OpenAI deprecations, via [**lowob**'s calendar](https://lowob.com/research/ai-model-retirement-calendar/) |

The 2.6 pair is current as of OpenAI's models page on December 20, 2026, and the 2.5 pair is still listed.

## What does it cost?

You pay for tokens, not images. Image output is $30 per million tokens, image input is $8 and text input is $5, and Batch halves each to $15, $4 and $2.50. OpenAI's [image generation guide](https://developers.openai.com/api/docs/guides/image-generation) shows one example image at 824 output tokens, which is $0.02472 before input. That's a single example and not a typical cost, because the count moves with size and quality. On the older GPT Image 2, a 1024 by 1024 image ran from $0.006 at low quality to $0.211 at high. The guide has a calculator for estimates, or you can generate a test image and read the token counts on your bill.

Once you have a token count, the math is short. Every 1,000 image output tokens cost 3 cents, or 1.5 cents through Batch. That also gives you a break-even against a fixed price. [Nano Banana 3](https://lowob.com/synapse/tools/nano-banana/) lists at $0.0336 for a 1K image, which buys 1,120 output tokens here, and it's the same 1,120 through Batch because Google halves its price too. OpenAI's 824-token example comes in under that. If your test image uses more than 1,120, the fixed price is cheaper before you even count the input tokens.

The same math works against any vendor with a fixed price per image, as long as you compare similar sizes and quality. A short rule for migrating:

```
Migration: if your code calls gpt-image-2 (retires Feb 10, 2027) or a model
retired Dec 1, 2026, switch to gpt-image-2.6-flare for drafts and
gpt-image-2.6-sunburst for finals. Re-test prompts before switching.
```

## Sunburst vs Flare

|  | Sunburst | Flare |
| --- | --- | --- |
| OpenAI's description | For detailed visual work | For fast iteration |
| Price | Same as Flare | Same as Sunburst |
| **lowob**'s suggested use | Final renders | Drafts and variations |

Those suggested uses are **lowob**'s own, based on OpenAI's descriptions, and **lowob** hasn't tested either model or compared their output. Whichever you use, add alt text to every generated image.

**Pick it when** you make product and marketing images through the API, or you want token billing with Batch discounts. **Skip it when** you need a fixed per-image price. Images of real people or brands raise rights issues, so don't generate them casually. If you want a Google equivalent, look at Nano Banana 3, which lists at $0.0336 an image at 1K size (checked December 13, 2026).

![GPT Image 2.6 replaces older OpenAI image models, follows the gpt-image-2.5 pair and costs half as much through the Batch API. Google's equivalent is Nano Banana 3.](https://lowob.com/assets/research/visuals/gpt-image-2-6-4.svg)

GPT Image 2.6 replaces older OpenAI image models and has a Batch price at half

Text version of this visual

- The term: GPT Image 2.6 (gpt-image-2.6-sunburst and -flare)
- Related: Image generation: its job
- Related: gpt-image-2.5: previous pair
- Related: Batch API: half price
- Related: Model deprecation: replaces retired image models
- Related: Nano Banana 3: Google's current image model

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
| --- | --- | --- | --- | --- | --- |
| GPT Image 2.6 | gpt-image-2.6-sunburst; gpt-image-2.6-flare | OpenAI | Not confirmed | 2.6 | image generation, gpt-image-2.5, Batch API |

## How does lowob plan to test it?

**lowob** hasn't tested these models yet. When it does, it'll follow the protocol on its other model pages, which is the same input and the same skill text for each model at default settings, over three runs. The results to report are how many outputs were accepted without edits, the minutes of human fixing and the dollars per accepted output, with the median given.

## What lowob would do

1. Search your code for `gpt-image-2`, `gpt-image-1-mini`, `gpt-image-1.5` and `chatgpt-image-latest`.
2. Switch drafts to Flare and finals to Sunburst, and re-test your prompts.
3. Generate ten images and read the token counts to get your own per-image cost. OpenAI says you may need to complete API Organization Verification before you can use its image models, so check that first.
4. Add alt text for every image before you publish.

## Common questions

### What's the difference between Sunburst and Flare?

OpenAI describes Sunburst as "for detailed visual work" and Flare as "for fast iteration". They're priced the same.

### How much does a GPT Image 2.6 image cost?

OpenAI's own example comes to about 2.5 cents, at 824 image output tokens. OpenAI bills tokens, not images, at $30 per million image output tokens, or 3 cents per 1,000. The count depends on size and quality, so your cost can be well above or below that, and OpenAI's image generation guide has a calculator.

### Which image models did it replace?

OpenAI named gpt-image-2.6-sunburst or -flare as the replacement for models retired December 1, 2026 (gpt-image-1-mini, gpt-image-1.5, chatgpt-image-latest) and for gpt-image-2, which retires February 10, 2027.

### Is GPT Image 2.6 on Azure?

That's unconfirmed for 2.6. A third-party list shows Azure entries for gpt-image-2.5 only.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Generate ten images at the size and quality you'd publish, read the output tokens on the bill, and see whether they average more or less than 1,120 each.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-gpt-image-2-6) Starts with a free one-hour consultation.

## Sources

- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing), read December 20, 2026
- [OpenAI models](https://developers.openai.com/api/docs/models), read December 20, 2026
- [OpenAI image generation guide](https://developers.openai.com/api/docs/guides/image-generation) and [Google's image prices](https://lowob.com/synapse/tools/nano-banana/), as read December 23, 2026
- [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations), via [**lowob**'s retirement calendar](/research/ai-model-retirement-calendar/), read December 13, 2026
- Related: [OpenAI on **lowob** SYNAPSE](https://lowob.com/synapse/tools/openai/), [ChatGPT plans explained](https://lowob.com/research/chatgpt-plans-explained/), [AI terms](https://lowob.com/research/ai-terms/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). GPT Image 2.6 (Sunburst and Flare). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/gpt-image-2-6/](https://lowob.com/research/gpt-image-2-6/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added OpenAI's own cost example, about 2.5 cents an image, and corrected the Batch break-even against Nano Banana 3.
- December 23, 2026: Added a break-even against fixed per-image pricing and a link to OpenAI's cost calculator.
- December 20, 2026: First published.
