# GPT Image 2.6 (Sunburst and Flare)

Source: https://lowob.com/research/gpt-image-2-6/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: OpenAI's gpt-image-2.6-sunburst (detail) and -flare (fast) image models: $8 per 1M image input tokens, $30 output. What they do and cost.

<section id="answer">

**GPT Image 2.6 is OpenAI's current image generation and editing model family, offered as gpt-image-2.6-sunburst for detailed visual work and gpt-image-2.6-flare for fast iteration.** Both bill by tokens: $5 per million text input tokens, $8 per million image input tokens and $30 per million image output tokens, with Batch at half price. OpenAI names both as replacements for retired and retiring image models.

</section>

**IN SHORT:** GPT Image 2.6 comes in two flavors with the same price: Flare for quick drafts and Sunburst for the final, detailed version. OpenAI charges by tokens, not per image, so the cost of one picture depends on its size and quality. If your code still calls an older OpenAI image model, it needs to move before February 10, 2027.

## Key facts

| Fact | Detail |
|---|---|
| Maker | OpenAI |
| Model IDs | `gpt-image-2.6-sunburst` (detail), `gpt-image-2.6-flare` (fast) ([OpenAI models](https://developers.openai.com/api/docs/models)) |
| Price per 1M tokens | Text input $5, image input $8, image output $30; cached text $1.25, cached image $2 ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Batch per 1M tokens | Text input $2.50, image input $4, image output $15 ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Inputs and outputs | Text and image in, image out ([OpenAI models](https://developers.openai.com/api/docs/models)) |
| Data handling | Images endpoint: 30-day abuse monitoring; zero data retention eligible with limitations (OpenAI's your-data guide) |
| Retirements | December 1, 2026 and February 10, 2027, below ([OpenAI deprecations, via **lowob**'s calendar](https://lowob.com/research/ai-model-retirement-calendar/)) |
| Release date, max output, tokens per image | Not confirmed or not stated as of December 20, 2026 |

## What is GPT Image 2.6?

It's OpenAI's API model pair for making and editing images from text and from other images. A context window doesn't apply here, because you're paying for image tokens rather than a long conversation.

OpenAI describes Sunburst as "for detailed visual work" and Flare as "for fast iteration". Same price, different job. A shop could generate five lifestyle images per product with Flare, then rerun the favorite with Sunburst at full detail.

Don't confuse 2.6 with gpt-image-2.5, the previous pair, which OpenAI described as "our most capable model for image generation and editing". That wording is older, and 2.6 is the newer pair. It's also not ChatGPT's built-in image tool.

## How did OpenAI's image models come about?

OpenAI's image line began with gpt-image-1; **lowob** hasn't verified that date. The point of the 2.6 pair is a detail-or-speed choice with token billing for developers. Dates below from model IDs are marked.

| Date | Milestone | Source |
|---|---|---|
| April 21, 2026 | gpt-image-2-2026-04-21 snapshot (date from the ID) | OpenAI deprecations, via [lowob's calendar](https://lowob.com/research/ai-model-retirement-calendar/) |
| September 8, 2026 | gpt-image-2.5 Sunburst and Flare snapshots (date from the IDs; third-party list, unverified) | Third-party list |
| December 1, 2026 | gpt-image-1-mini, gpt-image-1.5 and chatgpt-image-latest retire; 2.6 Sunburst or Flare named as the replacement | OpenAI deprecations, via [lowob's calendar](https://lowob.com/research/ai-model-retirement-calendar/) |
| February 10, 2027 (scheduled) | gpt-image-2 retires | OpenAI deprecations, via [lowob's calendar](https://lowob.com/research/ai-model-retirement-calendar/) |

The 2.6 pair is current as of OpenAI's models page on December 20, 2026, and the 2.5 pair is still listed.

## What does it cost?

Tokens, not images. Image output is $30 per million tokens, image input is $8 and text input is $5. Batch halves each: $15, $4 and $2.50. How many tokens one image uses depends on its size and quality, and OpenAI's tokens-per-image figure isn't confirmed here. So **lowob** doesn't state a per-image price. Measure one yourself: generate a test image, then read the token counts on your bill.

The cost chart below applies **lowob**'s usual 20,000-in, 2,000-out task to the image rates. That's list-price arithmetic, not a measured image cost, and it's too crude to budget with:

| Model | In / out per 1M | Standard-task arithmetic |
|---|---|---|
| gpt-image-2.6 (image input $8 / image output $30) | $8 / $30 | $0.22 |

Visual: Token pricing for images needs a measured per-image cost before it can be compared

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. gpt-image-2.6 (image input $8 / image output $30): $0.2200 [highlighted]
**lowob** will replace it with the measured cost of one 1024 by 1024 image once tested. Compare vendors carefully: other image makers bill a fixed price per image, so a token price isn't comparable until you know the tokens per image. A short rule for migrating:

```text
Migration: if your code calls gpt-image-2 (retires Feb 10, 2027) or a model
retired Dec 1, 2026, switch to gpt-image-2.6-flare for drafts and
gpt-image-2.6-sunburst for finals. Re-test prompts before switching.
```

## Sunburst vs Flare

| | Sunburst | Flare |
|---|---|---|
| OpenAI's description | For detailed visual work | For fast iteration |
| Price | Same as Flare | Same as Sunburst |
| **lowob**'s suggested use | Final renders | Drafts and variations |

The use line is **lowob**'s suggestion, based on OpenAI's descriptions. Their output hasn't been compared. Both are not yet tested by **lowob**, and no independent image leaderboard was read. Arena's text-to-image board wasn't read. Pair either with accessibility-quick-check, so every generated image gets alt text.

**Pick it when** you make product and marketing images through the API, or you want token billing with Batch discounts. **Skip it when** you need a fixed per-image price. One rights note: images of real people or brands raise rights issues, so don't generate them casually. For a Google equivalent, Nano Banana 2.1 is Google's current image model, though **lowob** hasn't confirmed it on a live Google page.


Visual: GPT Image 2.6 replaces older OpenAI image models and has a Batch price at half

- The term: GPT Image 2.6 (gpt-image-2.6-sunburst and -flare)
- Related: Image generation: its job
- Related: gpt-image-2.5: previous pair
- Related: Batch API: half price
- Related: Model deprecation: replaces retired image models
- Related: Nano Banana 2.1: Google's current image model (not confirmed on a live Google page)

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| GPT Image 2.6 | gpt-image-2.6-sunburst; gpt-image-2.6-flare | OpenAI | Not confirmed | 2.6 | image generation, gpt-image-2.5, Batch API |

## How does **lowob** plan to test it?

Not yet tested. Five tasks from the groundcontrol skills library, each paired with images: ad-copy-variants, social-calendar-month, landing-page-offer-critique, one-article-to-five-posts and accessibility-quick-check. Same inputs and default settings for each model, three runs, median reported. Library pages are planned.

## What we'd do

1. Search your code for `gpt-image-2`, `gpt-image-1-mini`, `gpt-image-1.5` and `chatgpt-image-latest`.
2. Switch drafts to Flare and finals to Sunburst, and re-test your prompts.
3. Generate ten images and read the token counts to get your own per-image cost.
4. Add alt text for every image before you publish.

## Common questions

### What's the difference between Sunburst and Flare?

OpenAI describes Sunburst as "for detailed visual work" and Flare as "for fast iteration". They're priced the same.

### How much does a GPT Image 2.6 image cost?

OpenAI bills tokens, not images: $30 per million image output tokens. The tokens per image depend on size and quality, so this page doesn't state a per-image price.

### Which image models did it replace?

OpenAI named gpt-image-2.6-sunburst or -flare as the replacement for models retired December 1, 2026 (gpt-image-1-mini, gpt-image-1.5, chatgpt-image-latest) and for gpt-image-2, which retires February 10, 2027.

### Is GPT Image 2.6 on Azure?

A third-party list shows Azure entries for gpt-image-2.5 only. Unconfirmed for 2.6.

## Sources

- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing), read December 20, 2026
- [OpenAI models](https://developers.openai.com/api/docs/models), read December 20, 2026
- [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations), via [lowob's retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/), read December 13, 2026
- Related: [OpenAI on **lowob** SYNAPSE](https://lowob.com/synapse/tools/openai/), [ChatGPT plans explained](https://lowob.com/research/chatgpt-plans-explained/), [AI terms](https://lowob.com/research/ai-terms/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [OpenAI Review (2027)](https://lowob.com/synapse/tools/openai/)
- [ChatGPT Plans Explained: Free, Go, Plus and Three Pros (December 2026)](https://lowob.com/research/chatgpt-plans-explained/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
