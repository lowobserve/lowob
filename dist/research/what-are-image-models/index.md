# What Are Image Models?

Source: https://lowob.com/research/what-are-image-models/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: An image model generates or edits pictures from text, usually with diffusion. History from GANs (2014) to latent diffusion (2021), plus current names.

**An image model is an AI model that makes or edits pictures from your words or from other images.** Most use a method called diffusion, which starts from random noise and removes it in small steps until a picture appears. If you make a picture through the makers' APIs, it usually costs less than 25 cents. Google lists $0.0336 to $0.34 per image for its Nano Banana models, with the top price for an 8K picture, while OpenAI charges by the token (a small unit of data) for GPT Image 2.6, so its price moves with size and quality.

**IN SHORT:** An image model draws a picture from your words, or edits one you give it. The list price per picture is small, but what you're paying for in practice is a picture you can use. So test two models on 10 prompts from your own work and count how many you'd publish.

## Key facts

| Field | Detail |
| --- | --- |
| Term | Image model |
| Also called | Text-to-image model, image generation model, diffusion model, image editing model (**lowob**'s list of the usual names) |
| Created by | No single creator. GANs: Goodfellow et al., June 10, 2014 ([arXiv:1406.2661](https://arxiv.org/abs/1406.2661)). Diffusion: Ho et al., June 19, 2020 ([arXiv:2006.11239](https://arxiv.org/abs/2006.11239)). Latent diffusion: Rombach et al., December 20, 2021 ([arXiv:2112.10752](https://arxiv.org/abs/2112.10752)) |
| First released | June 10, 2014 (GANs), for modern neural image generation |
| Current models* | OpenAI: gpt-image-2.6-sunburst, gpt-image-2.6-flare, gpt-image-2.5-sunburst and gpt-image-2.5-flare ([OpenAI docs](https://developers.openai.com/api/docs/models), December 23, 2026). Google: Nano Banana 3, 2.1, 2, 2 Lite and Pro ([Google pricing](https://aistudio.google.com/docs/pricing), December 23, 2026) |
| Nano Banana API price | $0.0336 to $0.34 per image ([Google pricing](https://aistudio.google.com/docs/pricing), December 23, 2026) |
| Pricing unit | Google publishes a price per image for Nano Banana. OpenAI bills GPT Image 2.6 by the token |
| Related terms | Diffusion model, latent space, text-to-image, image editing, multimodal AI, watermarking |

*Fast-changing row.

## How it came about

Three papers set the path. GANs (generative adversarial networks) came first, in 2014, with two networks competing, one making pictures and the other judging them. Diffusion followed in 2020 and replaced that contest with noise removal. Then in 2021, latent diffusion moved the work into a compressed version of the picture, so it needed far less computing power.

| Date | Milestone | Source |
| --- | --- | --- |
| June 10, 2014 | Goodfellow et al. introduce generative adversarial networks (GANs) | [Goodfellow et al., arXiv:1406.2661](https://arxiv.org/abs/1406.2661) |
| June 19, 2020 | Ho et al. publish denoising diffusion probabilistic models | [Ho et al., arXiv:2006.11239](https://arxiv.org/abs/2006.11239) |
| December 20, 2021 | Rombach et al. publish latent diffusion models | [Rombach et al., arXiv:2112.10752](https://arxiv.org/abs/2112.10752) |

Today image models are sold through APIs, by the image or by the token, and inside design and chat products. Names change often, so check the maker's page for the exact model ID before you build on one.

## What is an image model?

It's the AI inside an image tool. The editor you click around in is software, and the image model is the part that does the drawing. A multimodal model is broader, since it handles several kinds of data such as text, images and audio, and an image model's job is pictures.

## How does diffusion work?

It starts with random noise and removes it, step by step, until a picture appears. The prompt guides each step.

![Flow: a text prompt and random noise go into repeated denoising steps, producing a picture that a person checks.](https://lowob.com/assets/research/visuals/what-are-image-models-2.svg)

How a diffusion image model builds a picture

Text version of this visual

1. Input: Text prompt
2. Data: Random noise: The starting canvas.
3. Agent step: Remove noise, step by step: Guided by the prompt.
4. Output: Finished picture
5. Person approves: Person checks rights and facts

The latent part matters for cost. Rombach et al. described doing diffusion in a compressed space instead of on full-size pictures, which lets the work run on limited compute. GANs are the earlier method: they pit two networks against each other, while diffusion removes noise.

## Which image models are current?

OpenAI lists four, with gpt-image-2.6-sunburst for detailed work, gpt-image-2.6-flare for fast drafts and the older 2.5 pair. Google's price list has Nano Banana 3, 2.1, 2, 2 Lite and Pro, and the price table below compares 3, 2 and Pro. At 1K size, 2.1 and 2 Lite list the same $0.0336 an image as 3, and running any of the three as a batch job halves that. **lowob** covers both families in more depth at [GPT Image 2.6](https://lowob.com/research/gpt-image-2-6/) and [Nano Banana](https://lowob.com/synapse/tools/nano-banana/).

There are two shutdowns coming up soon. OpenAI retires gpt-image-2 on February 10, 2027 ([retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)), and Google's [price list](https://aistudio.google.com/docs/pricing) says Gemini 2.5 Flash Image shuts down on March 15, 2027, with Gemini 3.1 Flash Lite Image as its replacement. If your code calls either one, move it now.

**lowob** hasn't tested these models side by side, so this page doesn't name a winner. For a current ranking, see [Artificial Analysis](https://artificialanalysis.ai/).

## How are they priced?

Google sets a price per image, and it rises with size. OpenAI bills $30 per million image output tokens, plus a smaller charge for what you send in, so bigger and higher-quality images cost more.

| Model | List price | 40 images |
| --- | --- | --- |
| Nano Banana 3, 1K size | $0.0336 per image | $1.34 |
| Nano Banana 3, 8K size | $0.3402 per image | $13.61 |
| Nano Banana 2, 1K size | $0.067 per image | $2.68 |
| Nano Banana Pro, 1K or 2K size | $0.134 per image | $5.36 |
| Nano Banana Pro, 4K size | $0.24 per image | $9.60 |
| GPT Image 2.6, OpenAI's own example of 824 output tokens | $0.02472 per image | $0.99 |

Sources: [Google's price list](https://aistudio.google.com/docs/pricing), read December 23, 2026, and [OpenAI's image guide](https://developers.openai.com/api/docs/guides/image-generation). The OpenAI line leaves out input tokens and is one example, not a typical cost. OpenAI's older GPT Image 2 shows how wide the range can be: a 1024 by 1024 image ran from $0.006 at low quality to $0.211 at high.

Forty images makes a fair test, at 10 prompts with 4 tries each. If only one try in four is good enough to publish, what you pay per usable image is four times the list price, so on Nano Banana 3 that's about $0.13 instead of $0.03.

## What are the limits?

OpenAI's [image guide](https://developers.openai.com/api/docs/guides/image-generation) names four for its own models, and they're a good checklist for any maker:

- **Text in the picture.** It has improved, but exact placement and clear lettering can still go wrong.
- **Consistency.** A character, product or logo may change from one image to the next.
- **Layout.** Putting elements in exact positions is hard.
- **Speed.** A complex prompt can take up to two minutes.

So have a person look at every picture before it goes out, and look hardest at logos, labels, hands and product details.

## What about rights and watermarks?

Being allowed to use an image and owning it are separate questions. Permission to use it comes from the maker's terms, so read the part on commercial use. Ownership comes from local law. In the US, the Copyright Office [said in January 2025](https://copyright.gov/newsnet/2025/1060.html) that a prompt alone isn't enough for copyright. A person has to add enough of their own expression, for example by arranging or changing the result. That means a competitor may be free to copy an image you only prompted for.

On marking, the EU's AI Act has required makers of these systems to put a machine-readable mark in their output since August 2, 2026. Systems already on the market before that date had until December 2, 2026, so the duty now covers both. Whoever publishes a realistic deepfake has to label it. [What Is AI Watermarking?](https://lowob.com/research/what-is-ai-watermarking/) covers who has to do what. This is general information, not legal advice.

## How do you test one?

Use prompts from your real work, and run the same ones through each model.

- Write 10 prompts from real briefs, including text inside the image and a product with a logo.
- Generate 4 images per prompt and count the ones you would publish.
- Divide what you spent by the number of usable images, and that's the figure to compare. Note the time per image too.
- Write down the model ID and the date next to your results, since names change often.

## What lowob would do

1. Start your drafts on a fast, low-cost option (Nano Banana 3, or gpt-image-2.6-flare at low quality), and only move the final version up to a higher-quality setting or model if the draft falls short.
2. Test two makers, so a price change or a retired model can't stop your work.
3. Have a person check every image for wrong text, odd details and logos before it is published.
4. Read each maker's terms on commercial use before the first image goes into an ad.

## Common questions

### What is an AI image model?

An AI image model is a model that generates or edits pictures from text or other images.

### What is diffusion?

Diffusion is a method that builds an image by removing noise step by step. Ho et al. described the approach in a paper first posted June 19, 2020.

### What is latent diffusion?

Latent diffusion is diffusion carried out in a compressed space instead of on full pictures, which cuts compute. Rombach et al. introduced it in a paper first posted December 20, 2021.

### How much does an image cost?

Google lists Nano Banana at $0.0336 to $0.34 per image, depending on model and size (checked December 23, 2026). OpenAI bills GPT Image 2.6 at $30 per million image output tokens, and its guide shows one example image at about $0.025.

### Can I use the images commercially?

That's usually decided by the maker's terms, and they differ by product and plan. Read the commercial-use section for the exact model or tool you use before an image goes into an ad or onto a product.

### Who owns an AI-generated image?

It differs by country. In the US, the Copyright Office says a prompt alone doesn't earn copyright, so an image nobody has reworked may not belong to anyone ([January 2025 report](https://copyright.gov/newsnet/2025/1060.html)). This is general information, not legal advice.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Try running the 10-prompt test on two models this week. If you then want images to land in your store, ad account or design files without anyone copying them over, **lowob** SYNAPSE connects those tools. It starts with a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-are-image-models) Starts with a free one-hour consultation.

## Sources

- [Goodfellow et al., Generative Adversarial Networks, arXiv:1406.2661](https://arxiv.org/abs/1406.2661)
- [Ho et al., Denoising Diffusion Probabilistic Models, arXiv:2006.11239](https://arxiv.org/abs/2006.11239)
- [Rombach et al., High-Resolution Image Synthesis with Latent Diffusion Models, arXiv:2112.10752](https://arxiv.org/abs/2112.10752)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- [OpenAI docs, Image generation guide](https://developers.openai.com/api/docs/guides/image-generation)
- [Google, Gemini API pricing](https://aistudio.google.com/docs/pricing), read December 23, 2026, and [Nano Banana prices and models (**lowob** SYNAPSE)](https://lowob.com/synapse/tools/nano-banana/)
- [groundcontrol AI prices (**lowob**), checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [US Copyright Office, NewsNet 1060: Copyright and Artificial Intelligence, Part 2](https://copyright.gov/newsnet/2025/1060.html)
- Related on **lowob**: [GPT Image 2.6](https://lowob.com/research/gpt-image-2-6/), [What Is AI Watermarking?](https://lowob.com/research/what-is-ai-watermarking/), [What Is a Model Card?](https://lowob.com/research/what-is-a-model-card/), [What Is an Open-Weight Model?](https://lowob.com/research/what-is-an-open-weight-model/), [What Are Video Models?](https://lowob.com/research/what-are-video-models/), [What Is Multimodal AI?](https://lowob.com/research/what-is-multimodal-ai/)

Checked December 20, 2026, with the model lists and prices rechecked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Are Image Models?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-are-image-models/](https://lowob.com/research/what-are-image-models/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the prices of Nano Banana 2.1 and 2 Lite, and the batch discount.
- December 23, 2026: Corrected the test: count the images you would publish, since that is what the cost is divided by.
- December 23, 2026: Added Nano Banana's 8K price, the EU marking grace period that ended December 2, 2026, and Google's own source for the Gemini 2.5 Flash Image shutdown.
- December 20, 2026: First published.
