# What Are Video Models?

Source: https://lowob.com/research/what-are-video-models/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: A video model generates or edits clips from text, images or video. How patches and latent space work, with OpenAI's 2024 report and current tools.

**A video model is an AI model that makes or edits short video clips from text, images or other video.** The ones you can use now include Google's Veo and Omni Flash, both inside Google Flow, and Runway's Gen-4.5. The clips are short, from 4 to 15 seconds in Flow. Paid plans start at $4.99 a month for Google AI Plus and $15 for Runway, and an 8-second clip works out at about $0.20 to $0.25 on Veo 3.1 Lite, depending on the plan, and $2.30 on Runway Gen-4.5. OpenAI's Sora isn't an option anymore, since OpenAI discontinued it in 2026.

**IN SHORT:** A video model makes a short clip from your words or pictures. Most tools sell it as a monthly plan with credits, and each clip uses some up. It often takes several tries to get one good clip, so compare tools on what a clip you'd publish costs you.

## Key facts

| Field | Detail |
| --- | --- |
| Term | Video model |
| Also called | Text-to-video model, video generation model; "world model" is a related and contested term (**lowob**'s list of the usual names) |
| Created by | No single creator. Patch-based diffusion transformers are described in OpenAI's technical report of February 15, 2024 ([OpenAI](https://openai.com/index/video-generation-models-as-world-simulators/)) |
| Current Google models* | Omni Flash and Veo, both in Google Flow ([Veo in Google Flow](https://lowob.com/synapse/tools/veo-google-flow/), checked December 14, 2026) |
| OpenAI | No video model on its [models page](https://developers.openai.com/api/docs/models), read December 20, 2026. [Sora](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation) was discontinued in 2026 |
| Product prices | Veo in Google Flow from $4.99 a month (Google AI Plus) or $19.99 (Google AI Pro); Runway from $15 a month; HeyGen $29 a month; Synthesia from $19 a month ([Veo in Google Flow](https://lowob.com/synapse/tools/veo-google-flow/) and [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/), December 2026) |
| Related terms | Diffusion model, latent space, patches, image model, multimodal AI, avatar video |

*Fast-changing row.

## How it came about

Video generation grew out of image generation, so the first two milestones are image papers, and the 2024 OpenAI report is where the method gets described for video.

| Date | Milestone | Source |
| --- | --- | --- |
| June 19, 2020 | Diffusion for images shown to work (DDPM), the base for later video methods | [Ho et al., arXiv:2006.11239](https://arxiv.org/abs/2006.11239) |
| December 20, 2021 | Latent diffusion makes generation practical on limited compute | [Rombach et al., arXiv:2112.10752](https://arxiv.org/abs/2112.10752) |
| February 15, 2024 | OpenAI publishes its video generation technical report, describing patches in a latent space | [OpenAI, Video generation models as world simulators](https://openai.com/index/video-generation-models-as-world-simulators/) |

Video models are mostly sold through products with monthly plans now, and the models inside them change fast. So check which model a tool is running before you compare its clips or prices.

## What is a video model?

It's the AI that creates the footage, whereas a video editor cuts footage you already have. An avatar tool, such as HeyGen or Synthesia, sits in between, since it animates a presenter who reads your script. You may also see the term "world model", which some makers use for video models. People disagree on what it means, so don't treat the two as the same.

## How do video models work?

Many compress the video, cut it into patches and learn to remove noise across frames. OpenAI's 2024 report says it turns videos into patches by first compressing them into a lower-dimensional latent space, and with fewer numbers to model, the work is manageable. Removing the noise across frames is what keeps motion consistent from one frame to the next.

![Flow: prompt, video turned into latent patches, noise removed across frames, a short clip, a person reviews and labels it.](https://lowob.com/assets/research/visuals/what-are-video-models-2.svg)

From prompt to clip

Text version of this visual

1. Input: Prompt or start image
2. Agent step: Video compressed to latent patches: Fewer numbers to model.
3. Agent step: Noise removed across frames: Keeps motion consistent.
4. Output: Short clip
5. Person approves: Person reviews and labels it

If you've read [what an image model is](https://lowob.com/research/what-are-image-models/), this is the same idea across time, which is why the paper trail starts with image diffusion.

## Which models and tools are current?

If you want generated scenes, the main choices **lowob** covers are Google Flow, which runs both Veo and Omni Flash, and Runway, whose main model is Gen-4.5. If you want a presenter reading a script, they're HeyGen and Synthesia. OpenAI discontinued Sora in 2026, with the app closing on April 26 and the API on September 24.

Each has its own page: [Veo in Google Flow](https://lowob.com/synapse/tools/veo-google-flow/), [Runway](https://lowob.com/synapse/tools/runway/), [HeyGen](https://lowob.com/synapse/tools/heygen/) and [Synthesia](https://lowob.com/synapse/tools/synthesia/). **lowob** hasn't tested them side by side. For a current ranking of the models, see [Artificial Analysis](https://artificialanalysis.ai/).

## What are the limits?

Clip length is the first one to check. In Google Flow, a Veo 3.1 Lite clip runs 4, 6 or 8 seconds, and Omni Flash goes up to 15 seconds on a paid plan. So a 30-second ad is several clips edited together, which brings up the second limit: a face, product or logo can change from one clip to the next. The third is motion, such as hands, liquids and things that touch each other. Check those three before you judge how good a clip looks.

## What does it cost?

Most tools charge by the month, and the plan sets how much video you can make:

| Tool | Listed price | What the plan covers | Rough cost of video |
| --- | --- | --- | --- |
| Veo in Google Flow, Google AI Pro | $19.99 a month | 1,000 credits; a Veo 3.1 Lite clip uses 10 | About $0.20 per clip of up to 8 seconds |
| Veo in Google Flow, Google AI Plus | $4.99 a month | 200 credits, and a Veo 3.1 Lite clip uses 10 | About $0.25 per clip of up to 8 seconds |
| Omni Flash in Google Flow, Google AI Pro | $19.99 a month | 1,000 credits, and Omni Flash 1.2 uses 1 a second at 360p or 3 at 720p for the first 10 seconds, then double | About $0.16 for 8 seconds at 360p, or $0.48 at 720p |
| Runway | From $15 a month | 625 credits; Gen-4.5 uses 12 a second | About $0.29 a second, or $2.30 for 8 seconds |
| HeyGen | $29 a month (Creator) | 600 credits; videos up to 30 minutes | About $0.97 a finished minute on Avatar 6 Turbo to $2.32 on Avatar V ([credit table](https://help.heygen.com/en/articles/15126059-how-to-use-credits-on-heygen)) |
| Synthesia | From $19 a month | Up to about 12 minutes of video a month | About $1.60 a finished minute |

Prices are from **lowob**'s tool pages, checked December 14, 2026, with HeyGen's credits and the Google AI Plus plan added December 23. The last column is the plan price divided by what the plan covers. Google's paid plans also get 50 credits a day on top of the monthly ones, which would bring the Flow figures down.

What matters is what you pay for a clip you'd publish. If one good 8-second clip takes three tries, it costs about $0.60 on Veo 3.1 Lite with Google AI Pro and $6.90 on Runway Gen-4.5. That gap doesn't make Veo the better tool, though. If Runway gets the shot right the first time and Veo needs a dozen tries, they cost about the same, and the test below is how you find out.

## What are the rights and disclosure risks?

In the EU, whoever publishes a realistic deepfake has had to label it since August 2, 2026, and the maker of the tool has to put a machine-readable mark in the file. [What Is AI Watermarking?](https://lowob.com/research/what-is-ai-watermarking/) explains who does what. Elsewhere, the rules vary by country and platform. A safe habit is to label any clip that could make someone believe something happened when it didn't.

On rights, read the terms for your plan. Runway's, for example, say it doesn't claim ownership of what you make and doesn't restrict commercial use ([**lowob**'s Runway page](https://lowob.com/synapse/tools/runway/)). Don't generate a real person or someone else's brand without permission. This is general information, not legal advice.

## How do you test one?

Write five scenes from your real work, including one with your logo and one with a person. Run the same five through every tool you're considering, with three tries each, which works out to 15 clips per tool.

- Check that the clip is long enough for the shot you need.
- Compare people, products and logos across the clips, which should look the same from one to the next.
- Watch for motion errors: hands, liquids and objects passing through each other.
- Count the clips you would publish and divide what you spent by that number.

Check the plan size before you start. Fifteen 8-second clips use 150 credits with Veo 3.1 Lite, which fits inside the 200 on Google AI Plus or the 1,000 on Google AI Pro. On Runway Gen-4.5 they use 1,440 credits, which is more than the 625 in the $15 plan, so you'd need the $35 plan with 2,250.

## What lowob would do

1. Start with Veo in Google Flow for product shots and short scenes, because a failed try doesn't cost much. People without a subscription get 50 credits a day, enough for five Veo 3.1 Lite clips, and paid plans get the same 50 on top of their monthly credits.
2. Use an avatar tool if you need a presenter or training video. It can read a whole script in one take, but a scene generator stops after a few seconds.
3. Pay for one month before you commit to a year, since models and prices change fast.
4. Have a person watch every clip to the end, and add the AI label where it could mislead.
5. Write down the tool, the model, the plan price and the date next to each result.

## Common questions

### What is a video model?

A video model is an AI model that creates or edits video from text, images or other video.

### Is OpenAI's Sora current?

No. OpenAI announced on March 24, 2026 that it was discontinuing Sora. The app shut down April 26, 2026, and the API followed on September 24, 2026 ([OpenAI](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation)).

### Which Google model makes video?

Two of them do, Veo and Omni Flash. Both run inside Google Flow, and they have different clip lengths and credit costs, so check which one a project is using.

### How long are the clips?

It depends on the tool. In Google Flow, a Veo 3.1 Lite clip runs 4, 6 or 8 seconds, and Omni Flash goes up to 15 seconds on a paid plan. HeyGen's Creator plan allows videos up to 30 minutes.

### How do AI video models work?

Many compress video into a smaller latent space, cut it into patches and learn to remove noise across frames. OpenAI described this in its February 15, 2024 report.

### What does AI video cost?

Paid plans run from $4.99 a month for Google AI Plus, which includes Veo in Google Flow, to $15 for Runway, $19 for Synthesia and $29 for HeyGen. Per clip, a Veo 3.1 Lite clip works out at about $0.20 on the $19.99 Google AI Pro plan, and 8 seconds of Runway Gen-4.5 at about $2.30 (prices checked December 2026).

### Do I have to label AI video?

In the EU, yes, if it is a realistic deepfake that you publish. Elsewhere it depends on the country and the platform. Label it anyway when it could mislead.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Run the five-scene test on two tools this week and work out what each usable clip costs you. If you then want clips to move from script to review to your ad account without anyone copying files, **lowob** SYNAPSE connects those tools. It starts with a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-are-video-models) Starts with a free one-hour consultation.

## Sources

- [Ho et al., Denoising Diffusion Probabilistic Models, arXiv:2006.11239](https://arxiv.org/abs/2006.11239)
- [Rombach et al., High-Resolution Image Synthesis with Latent Diffusion Models, arXiv:2112.10752](https://arxiv.org/abs/2112.10752)
- [OpenAI, Video generation models as world simulators](https://openai.com/index/video-generation-models-as-world-simulators/)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- [groundcontrol AI prices (**lowob**), checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [OpenAI Help Center, Sora discontinuation](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation), for the shutdown dates
- [HeyGen Help Center, How to use credits](https://help.heygen.com/en/articles/15126059-how-to-use-credits-on-heygen) and [Google Flow Help, credits](https://support.google.com/flow/answer/16526234), read December 23, 2026
- **lowob** tool pages, checked December 14, 2026: [Veo in Google Flow](https://lowob.com/synapse/tools/veo-google-flow/), [Runway](https://lowob.com/synapse/tools/runway/), [HeyGen](https://lowob.com/synapse/tools/heygen/), [Synthesia](https://lowob.com/synapse/tools/synthesia/)
- Related on **lowob**: [What Are Image Models?](https://lowob.com/research/what-are-image-models/), [What Is AI Watermarking?](https://lowob.com/research/what-is-ai-watermarking/), [What Is Multimodal AI?](https://lowob.com/research/what-is-multimodal-ai/)

Checked December 20, 2026, with HeyGen and Google Flow credits rechecked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Are Video Models?. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/what-are-video-models/](https://lowob.com/research/what-are-video-models/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added what Omni Flash costs per clip, and corrected the Veo clip cost in the opening to cover both Google plans.
- December 23, 2026: Added the $4.99 Google AI Plus plan, HeyGen's cost per finished minute, and the 50 daily credits that Google's paid plans also get.
- December 20, 2026: First published.
