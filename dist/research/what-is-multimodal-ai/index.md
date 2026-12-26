# What Is Multimodal AI?

Source: https://lowob.com/research/what-is-multimodal-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: Multimodal AI handles more than one type of data, such as text, images, audio and video. Plain definition, dated history and Dec 2026 examples.

**A multimodal model is an AI model that can take in, produce or do both with more than one type of data, such as text, images, audio and video.** Each type of data is called a modality. Some products feel multimodal because they chain separate models, for example speech to text, then a language model, then text to speech, while a natively multimodal model handles several modalities inside one model. The distinction matters for latency, cost and what the system can notice, such as tone of voice.

**IN SHORT:** Multimodal AI works with more than words, which means pictures, sound and video as well as text. When a product claims it, ask whether one model does the work or a chain of models does.

## Key facts

| Field | Value |
| --- | --- |
| Term | Multimodal AI |
| Also called | Multi-modal AI, vision-language model (image plus text), any-to-any model |
| Created by | No single creator. CLIP (OpenAI, February 26, 2021) was a landmark model trained on images and text together ([arXiv:2103.00020](https://arxiv.org/abs/2103.00020)) |
| First released | Not confirmed; the concept predates deep learning |
| Current state* | December 2026: makers list text, image, voice and video models separately. Google's Gemini models page lists Gemini Omni Flash for video and Gemini 3.8 Live for voice ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/models), copy dated November 2, 2026) |
| Standard body | None |
| OpenAI image models* | gpt-image-2.6-sunburst, gpt-image-2.6-flare, gpt-image-2.5-sunburst, gpt-image-2.5-flare ([OpenAI docs](https://developers.openai.com/api/docs/models), December 20, 2026) |
| Google image models* | Nano Banana 3, Nano Banana 2.1, Nano Banana 2, Nano Banana 2 Lite, Nano Banana Pro ([Google pricing](https://aistudio.google.com/docs/pricing), December 24, 2026) |
| Google video model listed* | Gemini Omni Flash ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)) |
| Related terms | Modality, vision-language model, speech-to-speech, image model, video model, embedding model |
| Checked | December 20, 2026 |

*Rows marked with an asterisk change fastest. Recheck those first.

## How it came about

Researchers had mixed data types for decades. The modern line runs through three papers and a product list.

| Date | Milestone | Source |
| --- | --- | --- |
| Feb 26, 2021 | OpenAI's CLIP paper trains image and text together, learning from raw text about images. | [Radford et al., arXiv:2103.00020](https://arxiv.org/abs/2103.00020) |
| Dec 6, 2022 | Whisper trains speech recognition on large amounts of audio transcripts. | [Radford et al., arXiv:2212.04356](https://arxiv.org/abs/2212.04356) |
| Feb 15, 2024 | OpenAI describes video generation with patches in a latent space. | [OpenAI, Video generation models as world simulators](https://openai.com/index/video-generation-models-as-world-simulators/) |
| Dec 2026 | OpenAI lists GPT-6.1 Terra for visual reasoning, plus separate image, realtime and transcription models. | [OpenAI docs, Models](https://developers.openai.com/api/docs/models) |

**Where it stands today (December 20, 2026):** Most makers sell a mix: text-and-image reasoning models plus dedicated image, voice and video models. Check each model's page for which inputs and outputs it accepts.

![Term map: multimodal AI in the center, linked to modality, vision-language model, image, voice, video and embedding models, and context window.](https://lowob.com/assets/research/visuals/what-is-multimodal-ai-1.svg)

Multimodal means several kinds of data in one model, not several apps stitched together

Text version of this visual

- The term: Multimodal AI
- Related: Modality: one type of data: text, image, audio, video
- Related: Vision-language model: text plus images
- Related: Image model: outputs pictures
- Related: Voice model: speech in and out
- Related: Video model: outputs clips
- Related: Embedding model: can map several modalities to numbers
- Related: Context window: images and audio also consume tokens

## What is multimodal AI?

It's AI that handles more than one kind of data. Say you photograph a broken dishwasher panel and ask what the error code means. A multimodal model reads the picture and the question together and answers in text, while a text-only model can't see the photo.

## What is a modality?

A modality is one type of data: text, images, audio or video. A multimodal model works with more than one. Some take one modality in and give another out, such as text in and an image out.

Multimodal also isn't the same as multilingual, which covers many languages, or generative, which means making new content. A model can be any combination of those.

## What is the difference between multimodal and chained models?

A chained system joins separate models, each handling one modality, while a native multimodal model does it all in one. Take a voice assistant built as a chain.

![Flow of a chained voice pipeline: audio, speech to text, language model, text to speech. A single multimodal model would replace the middle three steps.](https://lowob.com/assets/research/visuals/what-is-multimodal-ai-2.svg)

Chained pipeline versus one multimodal model

Text version of this visual

1. Input: Speech in: Audio from the user.
2. Tool call: Speech to text: Separate model.
3. Agent step: Language model: Reads text only.
4. Tool call: Text to speech: Separate model.
5. Output: Speech out: Tone of voice is lost on the way.

Speech comes in, a speech-to-text model writes it down, a language model reads only that text, and a text-to-speech model speaks the reply. The middle model never hears your tone, so tone is lost on the way. A single multimodal model could replace the middle three steps and keep it.

That doesn't make a chain worse. It lets you swap one part without touching the others, and it may be cheaper. **lowob** hasn't measured either option, so treat both of those as claims to test.

## What can multimodal models do today?

Most of the current ones can read an image alongside your question, and a few also take audio and video, so it depends on the model. OpenAI describes GPT-6.1 Terra as a fast, efficient model for visual reasoning and lists its image, realtime and transcription models separately. Google's Gemini models page does the same with image, video, live-audio and embedding models.

## Which inputs and outputs do current models accept?

| Model | Takes in | Gives back |
| --- | --- | --- |
| Claude [Fable 5.2](https://lowob.com/research/claude-fable-5-2/), Opus 5.6, Sonnet 5.6, [Opus 5.5](https://lowob.com/research/claude-opus-5-5/), [Sonnet 5.5](https://lowob.com/research/claude-sonnet-5-5/) and [Haiku 5.5](https://lowob.com/research/claude-haiku-5-5/) | Text, images | Text |
| [GPT-6.2 Sol](https://lowob.com/research/gpt-6-2-sol/) and [GPT-6.1 Terra](https://lowob.com/research/gpt-6-1-terra/) | Text, images | Text |
| [GPT-6.3 Astra](https://lowob.com/research/gpt-6-3-astra/) | Text, images; audio and video through the Responses and Agents APIs | Text |
| [Gemini 3.5 and 3.1 Flash-Lite](https://lowob.com/research/gemini-flash-lite/) | Text, images, video, audio | Text |
| [Grok 4.7](https://lowob.com/research/grok-4-7/) | Text, images | Text |

From **lowob**'s model pages, checked December 20, 2026. Claude Opus 5.6 and Sonnet 5.6 came out on December 21 and are from **lowob**'s [guide to model strengths and weaknesses](https://lowob.com/research/ai-models-strengths-and-weaknesses-2027/). That guide lists text, images, audio and video for the Gemini 4 models too, but **lowob** hadn't confirmed their input types on a Google page as of December 20, so they're not in the table.

On the model's own page, check which inputs it accepts, which outputs it makes, and whether it's one model or a chain.

```
Before you buy "multimodal":
- Which inputs does it accept (text, image, audio, video)?
- Which outputs does it make?
- Is it one model or a chain of models?
- How are images and audio billed?
```

## Why does it matter for cost and latency?

It matters because a chain adds steps and a native model may replace them, and each step in a chain adds time before the first sound or word. Billing is the other half, and the rules differ by maker. OpenAI bills [GPT Image 2.6](https://lowob.com/research/gpt-image-2-6/) by the token, for example, while some other image makers charge a fixed price per image. Before you estimate a bill, ask each vendor how images and audio are counted. The units are covered in **lowob**'s pieces on [tokens](https://lowob.com/research/what-is-a-token-in-ai/) and the [context window](https://lowob.com/research/what-is-a-context-window/).

## What are the risks?

More inputs mean more places for things to go wrong. A photo or a recording can carry instructions or personal data that a text prompt wouldn't, a chain has more handoffs where an error can creep in, and a multimodal claim on a sales page may describe a chain. These are cautions and not findings from **lowob**'s own testing. For a plain-language list of controls, see [what are AI guardrails?](https://lowob.com/research/what-are-ai-guardrails/)

## How do image, voice, video and embedding models fit?

Image, voice and video models are the narrower cases, each built around one kind of output. An image model outputs pictures, a voice model works with speech in and out, and a video model outputs clips. An embedding model turns content into numbers, and some embedding models are multimodal themselves because they can take in images as well as text (see [what are embeddings?](https://lowob.com/research/what-are-embeddings/)). Text-to-image models span two modalities, text in and images out, though many people save "multimodal" for models that accept several kinds of input, so say which sense you mean. A vision-language model is multimodal, because it handles images and text, which are two modalities.

## What was the first multimodal AI model?

There isn't a single first one. CLIP, first posted February 26, 2021, is an influential early model trained on images and text together, and there's earlier research that **lowob** hasn't reviewed.

## What lowob would do

1. Write down the inputs your task needs: only text, or also photos, audio or video.
2. For each vendor, read the model page and note the inputs and outputs it accepts.
3. Ask whether the product is one model or a chain.
4. Ask how images and audio are billed.
5. Test with 20 real examples that include the non-text input, such as real photos your staff would send.
6. Write down the model ID and the date, and recheck by February 2027.

## Common questions

### What does multimodal mean in AI?

It means the model handles more than one kind of data, such as text and images.

### Is ChatGPT multimodal?

Yes, in the sense that GPT models offered in it, such as [GPT-6.3 Astra](https://lowob.com/research/gpt-6-3-astra/), read images as well as text. Whether one chat runs on a single model or several depends on what you've selected, so check that model's page.

### Do images cost tokens?

Often, yes, but billing rules differ by maker. OpenAI's [GPT Image 2.6](https://lowob.com/research/gpt-image-2-6/) models charge $8 per million image input tokens and $30 per million image output tokens, while some other image makers charge a fixed price per image. How many tokens one image uses depends on its size and quality, and one example in OpenAI's guide comes to 824 output tokens, about 2.5 cents.

### Is a multimodal model better than a chain?

Not always. It can keep details a chain drops, such as tone, but a chain lets you swap parts and may be cheaper.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one task where someone on your team has to describe a photo, a scan or a recording in words before an AI tool can use it, and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-multimodal-ai) Starts with a free one-hour consultation.

## Sources

- [Radford et al., Learning Transferable Visual Models From Natural Language Supervision, arXiv:2103.00020](https://arxiv.org/abs/2103.00020), February 26, 2021
- [Radford et al., Robust Speech Recognition via Large-Scale Weak Supervision, arXiv:2212.04356](https://arxiv.org/abs/2212.04356), December 6, 2022
- [OpenAI, Video generation models as world simulators](https://openai.com/index/video-generation-models-as-world-simulators/), February 15, 2024
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models), read December 20, 2026
- [Google AI for Developers, Gemini models](https://ai.google.dev/gemini-api/docs/models), stored copy dated November 2, 2026
- Related on **lowob**: [What is a large language model?](https://lowob.com/research/what-is-a-large-language-model/)

Next move: book **lowob** SYNAPSE to map which of your tasks need more than text: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Multimodal AI?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-multimodal-ai/](https://lowob.com/research/what-is-multimodal-ai/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added OpenAI's own example of what one image costs in tokens, and a note on Gemini 4's input types.
- December 23, 2026: Added Claude Opus 5.6 and Sonnet 5.6, corrected how embedding models fit in and added an example of how images are billed.
- December 20, 2026: First published.
