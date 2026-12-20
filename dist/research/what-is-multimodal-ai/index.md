# What Is Multimodal AI?

Source: https://lowob.com/research/what-is-multimodal-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Multimodal AI handles more than one type of data, such as text, images, audio and video. Plain definition, dated history and Dec 2026 examples.

<section id="answer">

**A multimodal model is an AI model that can take in, produce or do both with more than one type of data, such as text, images, audio and video.** Each type of data is called a modality. Some products feel multimodal because they chain separate models, for example speech to text, then a language model, then text to speech. A natively multimodal model handles several modalities inside one model. The distinction matters for latency, cost and what the system can notice, such as tone of voice.

</section>

**IN SHORT:** Multimodal AI works with more than words: pictures, sound and video as well as text. When a product claims it, ask whether one model does the work or a chain of models does.

## Key facts

| Field | Value |
|---|---|
| Term | Multimodal AI |
| Also called | Multi-modal AI, vision-language model (image plus text), any-to-any model |
| Created by | No single creator. CLIP (OpenAI, February 26, 2021) was a landmark model trained on images and text together ([arXiv:2103.00020](https://arxiv.org/abs/2103.00020)) |
| First released | Not confirmed; the concept predates deep learning |
| Current state* | December 2026: makers list text, image, voice and video models separately. Google's Gemini models page lists Gemini Omni Flash for video and Gemini 3.8 Live for voice ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/models), copy dated November 2, 2026) |
| Standard body | None |
| OpenAI image models* | gpt-image-2.6-sunburst, gpt-image-2.6-flare, gpt-image-2.5-sunburst, gpt-image-2.5-flare ([OpenAI docs](https://developers.openai.com/api/docs/models), December 20, 2026) |
| Google image models* | Nano Banana 2.1, Nano Banana 2, Nano Banana 2 Lite, Nano Banana Pro ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)) |
| Google video model listed* | Gemini Omni Flash ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)) |
| Related terms | Modality, vision-language model, speech-to-speech, image model, video model, embedding model |
| Checked | December 20, 2026 |

*Rows marked with an asterisk change fastest. Recheck those first.

## How it came about

Researchers had mixed data types for decades. The modern line runs through three papers and a product list.

| Date | Milestone | Source |
|---|---|---|
| Feb 26, 2021 | OpenAI's CLIP paper trains image and text together, learning from raw text about images. | [Radford et al., arXiv:2103.00020](https://arxiv.org/abs/2103.00020) |
| Dec 6, 2022 | Whisper trains speech recognition on large amounts of audio transcripts. | [Radford et al., arXiv:2212.04356](https://arxiv.org/abs/2212.04356) |
| Feb 15, 2024 | OpenAI describes video generation with patches in a latent space. | [OpenAI, Video generation models as world simulators](https://openai.com/index/video-generation-models-as-world-simulators/) |
| Dec 2026 | OpenAI lists GPT-6.1 Terra for visual reasoning, plus separate image, realtime and transcription models. | [OpenAI docs, Models](https://developers.openai.com/api/docs/models) |

When major makers first shipped chat models that accept images is not confirmed here; **lowob** didn't read those launch posts. Earlier multimodal research than CLIP exists too, and it hasn't been reviewed here.

**Where it stands today (December 20, 2026):** Most makers sell a mix: text-and-image reasoning models plus dedicated image, voice and video models. Check each model's page for which inputs and outputs it accepts.

Visual: Multimodal means several kinds of data in one model, not several apps stitched together

- The term: Multimodal AI
- Related: Modality: one type of data: text, image, audio, video
- Related: Vision-language model: text plus images
- Related: Image model: outputs pictures
- Related: Voice model: speech in and out
- Related: Video model: outputs clips
- Related: Embedding model: can map several modalities to numbers
- Related: Context window: images and audio also consume tokens

## What is multimodal AI?

It's AI that handles more than one kind of data. The plain example: you photograph a broken dishwasher panel and ask what the error code means. A multimodal model reads the picture and the question together and answers in text. A text-only model can't see the photo.

## What is a modality?

A modality is one type of data: text, images, audio or video. A multimodal model works with more than one. Some take one modality in and give another out, such as text in and an image out.

Multimodal also isn't the same as multilingual, which covers many languages, or generative, which means making new content. A model can be any combination of those.

## What is the difference between multimodal and chained models?

A chained system joins separate models, each handling one modality. A native multimodal model does it in one. Take a voice assistant built as a chain.

Visual: Chained pipeline versus one multimodal model

1. Input: Speech in: Audio from the user.
2. Tool call: Speech to text: Separate model.
3. Agent step: Language model: Reads text only.
4. Tool call: Text to speech: Separate model.
5. Output: Speech out: Tone of voice is lost on the way.
Speech comes in, a speech-to-text model writes it down, a language model reads only that text, and a text-to-speech model speaks the reply. The middle model never hears your tone, so tone is lost on the way. A single multimodal model could replace the middle three steps and keep it.

A chain isn't worse. It lets you swap one part without touching the others and is often cheaper. **lowob** hasn't measured either, so treat both as claims to test.

## What can multimodal models do today?

It depends on the model, so read its page. What **lowob** can confirm is the shape of the market. OpenAI describes GPT-6.1 Terra as a fast, efficient model for visual reasoning, and lists image, realtime and transcription models as separate model IDs. Google's Gemini models page lists image, video, live-audio and embedding models. **lowob** hasn't confirmed which inputs and outputs Claude or Gemini text models accept beyond what was read, so they aren't claimed here.

## Which inputs and outputs do current models accept?

Check three things on the model's own page: which inputs it accepts, which outputs it makes, and whether it's one model or a chain.

```text
Before you buy "multimodal":
- Which inputs does it accept (text, image, audio, video)?
- Which outputs does it make?
- Is it one model or a chain of models?
- How are images and audio billed?
```

## Why does it matter for cost and latency?

Because a chain adds steps and a native model may replace them. Each step in a chain adds time before the first sound or word. Billing is the other half. Image and audio rules differ by maker, and **lowob** didn't read them on December 20, 2026, so no rule is given here. Ask each vendor how images and audio are counted before you estimate a bill. **lowob**'s pieces on [tokens](https://lowob.com/research/what-is-a-token-in-ai/) and the [context window](https://lowob.com/research/what-is-a-context-window/) cover the units.

## What are the risks?

More inputs mean more places for things to go wrong. A photo or a recording can carry instructions or personal data that a text prompt wouldn't. A chain has more handoffs where an error can creep in. And a multimodal claim on a sales page may describe a chain. These are cautions, not findings from **lowob**'s own testing. For a plain-language list of controls, see [what are AI guardrails?](https://lowob.com/research/what-are-ai-guardrails/)

## How do image, voice, video and embedding models fit?

They're the single-modality cases that multimodal models combine. An image model outputs pictures, a voice model works with speech in and out, a video model outputs clips, and an embedding model turns content into numbers; see [what are embeddings?](https://lowob.com/research/what-are-embeddings/) Text-to-image models span two modalities, text in and images out, though many people save "multimodal" for models that accept several kinds of input. Say which sense you mean. Is a vision-language model multimodal? Yes: it handles images and text, which are two modalities.

## What was the first multimodal AI model?

There isn't a single first. CLIP, first posted February 26, 2021, is an influential early model trained on images and text together. Earlier research exists that **lowob** hasn't reviewed.

## What we'd do

1. Write down the inputs your task needs: only text, or also photos, audio or video.
2. For each vendor, read the model page and note the inputs and outputs it accepts.
3. Ask whether the product is one model or a chain.
4. Ask how images and audio are billed.
5. Test with 20 real examples that include the non-text input, such as real photos your staff would send.
6. Write down the model ID and the date. Recheck by February 2027.

## Common questions

### What does multimodal mean in AI?

It means the model handles more than one kind of data, such as text and images.

### Is ChatGPT multimodal?

ChatGPT is a product. Whether a chat uses one multimodal model or several depends on the model selected, so check the model's page.

### Do images cost tokens?

Image and audio billing rules differ by maker. **lowob** didn't read them on December 20, 2026, so check each vendor's pricing page.

### Is a multimodal model better than a chain?

Not always. It can keep details a chain drops, such as tone, but a chain lets you swap parts and is often cheaper.

## Sources

- [Radford et al., Learning Transferable Visual Models From Natural Language Supervision, arXiv:2103.00020](https://arxiv.org/abs/2103.00020), February 26, 2021
- [Radford et al., Robust Speech Recognition via Large-Scale Weak Supervision, arXiv:2212.04356](https://arxiv.org/abs/2212.04356), December 6, 2022
- [OpenAI, Video generation models as world simulators](https://openai.com/index/video-generation-models-as-world-simulators/), February 15, 2024
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models), read December 20, 2026
- [Google AI for Developers, Gemini models](https://ai.google.dev/gemini-api/docs/models), stored copy dated November 2, 2026
- Related on **lowob**: [What is a large language model?](https://lowob.com/research/what-is-a-large-language-model/)

Next move: book **lowob** SYNAPSE to map which of your tasks need more than text: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Are Embeddings?](https://lowob.com/research/what-are-embeddings/)
- [What Is a Large Language Model (LLM)?](https://lowob.com/research/what-is-a-large-language-model/)
- [What Is a Token in AI, and Why Does It Drive Cost?](https://lowob.com/research/what-is-a-token-in-ai/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
