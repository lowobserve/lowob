# What Are Image Models?

Source: https://lowob.com/research/what-are-image-models/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: An image model generates or edits pictures from text, usually with diffusion. History from GANs (2014) to latent diffusion (2021), plus current names.

<section id="answer">

**An image model is an AI model that generates or edits pictures from a text prompt or from other images, most often using a method called diffusion.** Diffusion models learn to remove noise step by step and so build a picture from random noise. Ho et al. (June 19, 2020) showed the method worked well, and Rombach et al. (December 20, 2021) made it practical by working in a compressed latent space. Current API models include OpenAI's gpt-image-2.6 family and Google's Nano Banana models.

</section>

**IN SHORT:** An image model draws a picture from your words, or edits one you give it. Most start from random noise and clean it up in small steps, guided by your prompt. They're usually priced per image, not per token.

## Key facts

| Field | Detail |
|---|---|
| Term | Image model |
| Also called | Text-to-image model, image generation model, diffusion model, image editing model (**lowob**'s list of the usual names) |
| Created by | No single creator. GANs: Goodfellow et al., June 10, 2014 ([arXiv:1406.2661](https://arxiv.org/abs/1406.2661)). Diffusion: Ho et al., June 19, 2020 ([arXiv:2006.11239](https://arxiv.org/abs/2006.11239)). Latent diffusion: Rombach et al., December 20, 2021 ([arXiv:2112.10752](https://arxiv.org/abs/2112.10752)) |
| First released | June 10, 2014 (GANs), for modern neural image generation |
| State on December 20, 2026* | OpenAI lists gpt-image-2.6-sunburst, gpt-image-2.6-flare, gpt-image-2.5-sunburst and gpt-image-2.5-flare ([OpenAI docs](https://developers.openai.com/api/docs/models)). Google's page, in a copy dated November 2, 2026, lists Nano Banana 2.1, Nano Banana 2, Nano Banana 2 Lite and Nano Banana Pro ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)) |
| Nano Banana API price | $0.0336 to $0.24 per image ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/), December 15, 2026) |
| Pricing unit | Per image, not per token (same groundcontrol listing) |
| Related terms | Diffusion model, latent space, text-to-image, image editing, multimodal AI, watermarking |

*Fast-changing row.

## How it came about

Image generation went from two networks competing, to noise removal, to doing the work in a compressed space.

| Date | Milestone | Source |
|---|---|---|
| June 10, 2014 | Goodfellow et al. introduce generative adversarial networks (GANs) | [Goodfellow et al., arXiv:1406.2661](https://arxiv.org/abs/1406.2661) |
| June 19, 2020 | Ho et al. publish denoising diffusion probabilistic models | [Ho et al., arXiv:2006.11239](https://arxiv.org/abs/2006.11239) |
| December 20, 2021 | Rombach et al. publish latent diffusion models | [Rombach et al., arXiv:2112.10752](https://arxiv.org/abs/2112.10752) |

**lowob** left out the first text-to-image systems that reached wide attention in 2021 and the open-weight models released in 2022. Their names and dates were not confirmed as of December 20, 2026. Where it stands today: current image models are sold per image through APIs and inside products. Names change often, so check the maker's page for exact IDs and the license on any output you publish.

## What is an image model?

It's the AI inside an image tool, not the tool itself. An image editor is software; an image model is the AI inside some editors. A multimodal model handles several kinds of data, while an image model's job is pictures.

## How does diffusion work?

It starts with random noise and removes it, step by step, until a picture appears. The prompt guides each step.

Visual: How a diffusion image model builds a picture

1. Input: Text prompt
2. Data: Random noise: The starting canvas.
3. Agent step: Remove noise, step by step: Guided by the prompt.
4. Output: Finished picture
5. Person approves: Person checks rights and facts
The latent part matters for cost. Rombach et al. described doing diffusion in a compressed space instead of on full-size pictures, which lets the work run on limited compute. GANs are the earlier method: they pit two networks against each other, while diffusion removes noise.

## Where did image models come from?

From three papers, in order: GANs in 2014, diffusion in 2020 and latent diffusion in 2021, as the table above shows. Goodfellow et al. showed a solution exists where the generator recovers the training data distribution. Ho et al. built on ideas from nonequilibrium thermodynamics. Rombach et al. aimed to train on limited computational resources while keeping quality and flexibility.

## Which image models are current?

OpenAI's models page lists four: gpt-image-2.6-sunburst, gpt-image-2.6-flare, gpt-image-2.5-sunburst and gpt-image-2.5-flare. Google's page copy, dated November 2, 2026, lists Nano Banana 2.1, Nano Banana 2, Nano Banana 2 Lite and Nano Banana Pro. **lowob**'s tool page on [Nano Banana](https://lowob.com/synapse/tools/nano-banana/) covers the product. These models haven't been tested, so no best one is named. For a current ranking, see [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't republish its scores.

## How are they priced?

Per image, so you can budget from a count of pictures. groundcontrol lists the Nano Banana API at $0.0336 to $0.24 per image as of December 15, 2026. It doesn't tie each price to a model in what **lowob** read, so check which model sits at which end.

An example, using **lowob**'s own arithmetic. A round of testing with 10 prompts and 4 images each is 40 images. At the low end that costs about $1.34, and at the high end $9.60.

## What are the limits?

**lowob** hasn't measured error rates, so the test below is how you find your own. It includes text inside the image and a product with a logo, because those are worth checking, and a person should check every picture. A marketer who types "a red kettle on a wooden table, soft morning light" might get four pictures back. A person picks one and checks it for odd details before using it.

## What about rights and watermarks?

Rights depend on the maker's terms and on local law, and **lowob** hasn't researched either. Read the terms for the model you use, especially the part on commercial use. Who owns an AI-generated image differs by country and by the maker's terms. General information, not legal advice. Watermarks mark AI output; **lowob** didn't survey who uses them.

## How do you test one?

Use prompts from your real work.

- Write 10 prompts from real briefs, including text inside the image and a product with a logo.
- Generate 4 each and count unusable results.
- Note price per image and time per image.
- Read the maker's terms on commercial use.

## What we'd do

1. Collect 10 real briefs from your own work and turn them into prompts.
2. Run them through two models, 4 images each.
3. Count the unusable results and note the price per image.
4. Read each maker's terms on commercial use before you publish anything.
5. Save the model ID and the date next to the results. Names change often.

## Common questions

### What is an AI image model?

A model that generates or edits pictures from text or other images.

### What is diffusion?

A method that builds an image by removing noise step by step. Ho et al. described the approach in a paper first posted June 19, 2020.

### What is latent diffusion?

Diffusion carried out in a compressed space instead of on full pictures, which cuts compute. Rombach et al. introduced it in a paper first posted December 20, 2021.

### How much does an image cost?

groundcontrol lists Nano Banana on the API from $0.0336 to $0.24 per image as of December 15, 2026.

### Can I use the images commercially?

It depends on the maker's terms. Read them for the model you use.

### Who owns an AI-generated image?

It differs by country and by the maker's terms. This is general information, not legal advice, and **lowob** hasn't researched the rules. Check the terms and local law.

## Sources

- [Goodfellow et al., Generative Adversarial Networks, arXiv:1406.2661](https://arxiv.org/abs/1406.2661)
- [Ho et al., Denoising Diffusion Probabilistic Models, arXiv:2006.11239](https://arxiv.org/abs/2006.11239)
- [Rombach et al., High-Resolution Image Synthesis with Latent Diffusion Models, arXiv:2112.10752](https://arxiv.org/abs/2112.10752)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- [Google AI for Developers, Gemini models](https://ai.google.dev/gemini-api/docs/models) (copy dated November 2, 2026)
- [groundcontrol AI prices (**lowob**), checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Artificial Analysis](https://artificialanalysis.ai/)
- Related on **lowob**: [Nano Banana](https://lowob.com/synapse/tools/nano-banana/), [What Is a Model Card?](https://lowob.com/research/what-is-a-model-card/), [What Is an Open-Weight Model?](https://lowob.com/research/what-is-an-open-weight-model/), [What Are Video Models?](https://lowob.com/research/what-are-video-models/), [What Is Multimodal AI?](https://lowob.com/research/what-is-multimodal-ai/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Nano Banana Review (2027)](https://lowob.com/synapse/tools/nano-banana/)
- [What Is a Model Card?](https://lowob.com/research/what-is-a-model-card/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
- [Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)
