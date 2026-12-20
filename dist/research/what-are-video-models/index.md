# What Are Video Models?

Source: https://lowob.com/research/what-are-video-models/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A video model generates or edits clips from text, images or video. How patches and latent space work, with OpenAI's 2024 report and current tools.

<section id="answer">

**A video model is an AI model that generates or edits video clips from text, images or other video.** OpenAI's February 15, 2024 technical report described turning videos into patches by compressing them into a lower-dimensional latent space, the approach many video models build on. In December 2026 Google lists Gemini Omni Flash as a video model in its docs, and groundcontrol lists Veo in Google Flow and Runway as products. OpenAI's models page, read today, lists no video model.

</section>

**IN SHORT:** A video model makes a short film clip from your words or pictures. Most work like image models stretched across time. They're sold mainly through products priced by the month.

## Key facts

| Field | Detail |
|---|---|
| Term | Video model |
| Also called | Text-to-video model, video generation model; "world model" is a related and contested term (**lowob**'s list of the usual names) |
| Created by | No single creator. Patch-based diffusion transformers are described in OpenAI's technical report of February 15, 2024 ([OpenAI](https://openai.com/index/video-generation-models-as-world-simulators/)) |
| First released | Not confirmed as of December 20, 2026. **lowob** did not read the earliest text-to-video systems |
| State on December 20, 2026* | Google's models page, in a copy dated November 2, 2026, lists Gemini Omni Flash (gemini-omni-1.1-flash) as a video model ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)). Model Garden lists Veo among first-party Google models ([Google Cloud docs](https://docs.cloud.google.com/gemini/platform/models/model-garden)) |
| OpenAI video model listed | None on its models page, read December 20, 2026 ([OpenAI docs](https://developers.openai.com/api/docs/models)) |
| Product prices | Veo in Google Flow $19.99 a month; Runway from $15 a month; HeyGen $29; Synthesia from $19 ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/), December 15, 2026) |
| Related terms | Diffusion model, latent space, patches, image model, multimodal AI, avatar video |

*Fast-changing row.

## How it came about

Video generation builds on image generation, so its early milestones are image papers.

| Date | Milestone | Source |
|---|---|---|
| June 19, 2020 | Diffusion for images shown to work (DDPM), the base for later video methods | [Ho et al., arXiv:2006.11239](https://arxiv.org/abs/2006.11239) |
| December 20, 2021 | Latent diffusion makes generation practical on limited compute | [Rombach et al., arXiv:2112.10752](https://arxiv.org/abs/2112.10752) |
| February 15, 2024 | OpenAI publishes its video generation technical report, describing patches in a latent space | [OpenAI, Video generation models as world simulators](https://openai.com/index/video-generation-models-as-world-simulators/) |

**lowob** left out the text-to-video research systems of 2022 and 2023 and Google's announcement of Veo, because names and dates weren't confirmed as of December 20, 2026. Where it stands today: video models are sold mostly through products, priced per month or per clip, and models change fast. Use a short test brief and check clip length, consistency and rights.

## What is a video model?

It's the AI that creates footage, as opposed to a tool that cuts footage you already have. A video editor cuts existing footage. An avatar tool animates a presenter from a script and may use different models underneath. And "world model" is a contested term, so don't treat it as a synonym.

## How do video models work?

Many compress the video, cut it into patches and learn to remove noise across frames. OpenAI's 2024 report says it turns videos into patches by first compressing them into a lower-dimensional latent space. Fewer numbers to model means the work is manageable. The noise removal across frames is what keeps motion consistent from one frame to the next.

Visual: From prompt to clip

1. Input: Prompt or start image
2. Agent step: Video compressed to latent patches: Fewer numbers to model.
3. Agent step: Noise removed across frames: Keeps motion consistent.
4. Output: Short clip
5. Person approves: Person reviews and labels it
If you've read [what an image model is](https://lowob.com/research/what-are-image-models/), this is the same idea across time, which is why the paper trail starts with image diffusion.

## Where did they come from?

From image diffusion, then latent diffusion, then OpenAI's 2024 report, as the table above shows. The 2020 and 2021 papers aren't about video. They're the base the later work built on.

## Which models and tools are current?

Google's page copy, dated November 2, 2026, lists Gemini Omni Flash (gemini-omni-1.1-flash) as a video model, with no Veo model in its tables. Veo is available in Google Flow, and Google's Model Garden lists Veo among its first-party models. Runway and HeyGen are products priced on groundcontrol. OpenAI's models page lists no video model, so don't assume an OpenAI video tool exists without checking its current product pages. For a current ranking of video models, see [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't republish its scores, and **lowob** hasn't tested these tools.

**lowob**'s tool pages cover [Veo in Google Flow](https://lowob.com/synapse/tools/veo-google-flow/), [Runway](https://lowob.com/synapse/tools/runway/) and [HeyGen](https://lowob.com/synapse/tools/heygen/).

## What are the limits?

Clip length is the first one to check, and **lowob** didn't read it for any tool today. The others on the test list are whether people and logos stay consistent from shot to shot and whether motion errors creep in. Check each tool's own limits.

## What does it cost?

Mostly monthly plans. groundcontrol lists these as of December 15, 2026:

| Tool | Listed price |
|---|---|
| Veo in Google Flow | $19.99 a month |
| Runway | From $15 a month |
| HeyGen | $29 |
| Synthesia | From $19 |

Per-clip rules vary by tool, and **lowob** didn't read them. What matters is cost per usable clip, not per attempt. If a tool takes three tries to give you one clip you'd publish, you're paying for three.

## What are the rights and disclosure risks?

Rules on labeling AI video vary by platform and country, and **lowob** didn't research them. General information, not legal advice. Label the clip anyway when it could mislead. A small shop that describes a 6-second product shot, gets three versions back and picks one should check that the logo looks right and add a note that it is AI-made.

## How do you test one?

Same five scenes across every tool you consider.

- Check clip length.
- Check whether people and logos stay consistent.
- Check for motion errors.
- Note cost per usable clip, not per attempt.

## What we'd do

1. Write five scenes from your real work, including one with your logo.
2. Run them through two tools.
3. Count the usable clips and divide the monthly price by them.
4. Add the AI label and have a person review every clip before it goes out.
5. Write down the tool, the plan price and the date. Models change fast.

## Common questions

### What is a video model?

An AI model that creates or edits video from text, images or other video.

### Is OpenAI's Sora current?

Not confirmed. OpenAI's models page read December 20, 2026 lists no video model. Only its 2024 report is cited here.

### Which Google model makes video?

Google's models page copy lists Gemini Omni Flash; Veo is available in Google Flow.

### How long are the clips?

Not read today. Check each tool's limits.

### How do AI video models work?

Many compress video into a smaller latent space, cut it into patches and learn to remove noise across frames. OpenAI described this in its February 15, 2024 report.

### What does AI video cost?

Mostly monthly tool plans on groundcontrol: Veo in Google Flow $19.99 a month and Runway from $15 a month as of December 15, 2026.

### Do I have to label AI video?

Rules vary by platform and country and weren't researched. Label it anyway when it could mislead.

## Sources

- [Ho et al., Denoising Diffusion Probabilistic Models, arXiv:2006.11239](https://arxiv.org/abs/2006.11239)
- [Rombach et al., High-Resolution Image Synthesis with Latent Diffusion Models, arXiv:2112.10752](https://arxiv.org/abs/2112.10752)
- [OpenAI, Video generation models as world simulators](https://openai.com/index/video-generation-models-as-world-simulators/)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- [Google AI for Developers, Gemini models](https://ai.google.dev/gemini-api/docs/models) (copy dated November 2, 2026)
- [Google Cloud docs, Model Garden](https://docs.cloud.google.com/gemini/platform/models/model-garden)
- [groundcontrol AI prices (**lowob**), checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Artificial Analysis](https://artificialanalysis.ai/)
- Related on **lowob**: [Veo in Google Flow](https://lowob.com/synapse/tools/veo-google-flow/), [Runway](https://lowob.com/synapse/tools/runway/), [HeyGen](https://lowob.com/synapse/tools/heygen/), [What Are Image Models?](https://lowob.com/research/what-are-image-models/), [What Is Multimodal AI?](https://lowob.com/research/what-is-multimodal-ai/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Veo (Google Flow) Review (2027)](https://lowob.com/synapse/tools/veo-google-flow/)
- [Runway Review (2027)](https://lowob.com/synapse/tools/runway/)
- [HeyGen Review (2027)](https://lowob.com/synapse/tools/heygen/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
