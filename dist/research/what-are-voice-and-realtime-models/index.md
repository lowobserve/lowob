# What Are Voice and Realtime Models?

Source: https://lowob.com/research/what-are-voice-and-realtime-models/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A realtime voice model listens and speaks fast enough for live conversation. Speech-to-speech vs pipelines, with current OpenAI and Google model names.

<section id="answer">

**A realtime voice model is an AI model that listens to speech and replies with speech fast enough to hold a live conversation.** Voice systems come in two designs. A pipeline chains speech-to-text, a language model and text-to-speech. A speech-to-speech model handles audio in and out inside one model. OpenAI lists realtime models such as gpt-realtime-2.1, and Google lists Gemini 3.8 Live. Total delay, not voice quality alone, decides whether it feels like a conversation.

</section>

**IN SHORT:** A realtime voice model lets you talk to an AI and hear it answer back almost at once. A voice agent is the product built on top of it, such as the thing that answers a phone line. Delay is the number to watch.

## Key facts

| Field | Detail |
|---|---|
| Term | Voice and realtime models |
| Also called | Speech-to-speech model, live API, voice agent model, audio model; text-to-speech (TTS) and speech-to-text (STT) are the parts (**lowob**'s list of the usual names) |
| Created by | No single creator. Landmarks: WaveNet (September 12, 2016, [arXiv:1609.03499](https://arxiv.org/abs/1609.03499)) and Whisper (December 6, 2022, [arXiv:2212.04356](https://arxiv.org/abs/2212.04356)) |
| First released | Not confirmed as of December 20, 2026. **lowob** did not verify when the first realtime voice API launched |
| State on December 20, 2026* | OpenAI lists gpt-realtime-2.1, gpt-realtime-2.1-mini, gpt-live-1.2 and gpt-realtime-translate ([OpenAI docs](https://developers.openai.com/api/docs/models)). Google's models page, in a copy dated November 2, 2026, lists Gemini 3.8 Live, Gemini 3.8 Live Extended Thinking and Gemini 3.5 Live Translate (Preview) ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)) |
| OpenAI transcription IDs | gpt-transcribe, gpt-live-transcribe, gpt-realtime-whisper ([OpenAI docs](https://developers.openai.com/api/docs/models)) |
| Google voice models | Gemini 3.8 Live; Gemini 3.5 Transcribe; Gemini 3.8 Flash TTS (copy dated November 2, 2026; [Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)) |
| Voice agent platforms | Vapi $0.05 a minute hosting; Retell AI $0.055 a minute plus model, voice and telephony; Bland $0.14 a minute ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/), December 15, 2026) |
| Related terms | Speech-to-text, text-to-speech, latency, multimodal AI, voice agent, telephony |

*Fast-changing row.

## How it came about

Voice AI moved from synthesizing sound, to transcribing it, to doing both inside a live conversation.

| Date | Milestone | Source |
|---|---|---|
| September 12, 2016 | WaveNet shows a fully probabilistic, autoregressive model of raw audio | [van den Oord et al., arXiv:1609.03499](https://arxiv.org/abs/1609.03499) |
| December 6, 2022 | Whisper trains speech recognition on large-scale transcripts of audio from the internet | [Radford et al., arXiv:2212.04356](https://arxiv.org/abs/2212.04356) |
| December 20, 2026 | Google's models page copy (dated November 2, 2026) lists Live, Live Extended Thinking, Live Translate, Transcribe and TTS models | [Google AI for Developers](https://ai.google.dev/gemini-api/docs/models) |
| December 20, 2026 | OpenAI's models page lists realtime, live, translate and transcription models as separate IDs | [OpenAI docs, Models](https://developers.openai.com/api/docs/models) |

OpenAI's Realtime API launch date is not confirmed as of December 20, 2026, so it's not in the table. Where it stands today: voice has split into live models, transcription models and speech synthesis. Pick by delay, accents and languages, interruption handling and per-minute cost, and test with your own call recordings.

## What is a realtime voice model?

It's a model built for conversation, where a long pause before the reply feels wrong. It hears you, works out an answer and speaks it, ideally while you can still interrupt. The model is one part of a voice agent. The agent is the product that answers calls and also handles the phone line, the scripts and the handoff to a person.

## Pipeline vs speech-to-speech: what is the difference?

A pipeline uses three models in a row, and a speech-to-speech model uses one.

Visual: Pipeline design: three models, three delays

1. Input: Caller speaks
2. Tool call: Speech to text: Delay 1.
3. Agent step: Language model: Delay 2.
4. Tool call: Text to speech: Delay 3.
5. Output: Caller hears the reply: A speech-to-speech model replaces steps 2 to 4.
In a pipeline, speech-to-text turns audio into words, a language model writes the reply and text-to-speech turns it back into audio. Each stage adds delay. A speech-to-speech model takes audio in and gives audio out without a separate text step. **lowob** hasn't tested either design.

## What are the main model types: STT, TTS and live?

Three types, each with a different job.

| Type | Does | Example IDs listed on December 20, 2026 |
|---|---|---|
| Speech-to-text (STT) | Audio to words | OpenAI gpt-transcribe; Google Gemini 3.5 Transcribe |
| Text-to-speech (TTS) | Words to audio | Google Gemini 3.8 Flash TTS |
| Live or realtime | Speech in, speech out, as one conversation | OpenAI gpt-realtime-2.1, gpt-live-1.2; Google Gemini 3.8 Live |

Whisper, the speech recognition model from the 2022 paper, is an OpenAI model. Current OpenAI transcription IDs are on its models page.

## Which current models exist?

OpenAI lists gpt-live-1.2, gpt-realtime-2.1, gpt-realtime-2.1-mini and gpt-realtime-translate, plus transcription IDs gpt-transcribe, gpt-live-transcribe and gpt-realtime-whisper. Google lists Gemini 3.8 Live, Gemini 3.8 Live Extended Thinking, Gemini 3.5 Live Translate (Preview), Gemini 3.5 Transcribe and Gemini 3.8 Flash TTS, in a copy of its page dated November 2, 2026. Names change often, and Google's copy is older than OpenAI's, so recheck before you build. **lowob** hasn't ranked or tested these models.

## What makes a voice agent feel fast?

Short total delay and clean interruptions. Think of a dental office using a voice agent to answer calls. If it takes more than about a second to reply, callers start talking over it. Delay and interruptions matter more than how pleasant the voice sounds. In a pipeline, each stage adds its own delay, so the sum is what the caller hears.

## What does it cost?

Platforms charge per minute, on top of model fees. groundcontrol lists these as of December 15, 2026:

| Platform | Listed price | What's included |
|---|---|---|
| Vapi | $0.05 a minute | Hosting |
| Retell AI | $0.055 a minute | Plus model, voice and telephony fees |
| Bland | $0.14 a minute | As listed on groundcontrol |

For 1,000 minutes a month, that's $50 on Vapi's hosting line, $55 on Retell AI's base line and $140 on Bland, before any extras. **lowob** did not read what each platform's price includes beyond those notes, so compare cost per minute with model, voice and phone fees all counted. The tool pages cover each: [Vapi](https://lowob.com/synapse/tools/vapi/), [Retell AI](https://lowob.com/synapse/tools/retell-ai/), [Bland](https://lowob.com/synapse/tools/bland/) and [ElevenLabs](https://lowob.com/synapse/tools/elevenlabs/).

## What are the risks?

Delay, errors and consent. Long pauses feel like a broken call. Accents and background noise can raise errors. And voice cloning, which copies one person's voice, needs consent. Rules differ by country and platform, and **lowob** didn't research them. General information, not legal advice; check each vendor's policy.

## How do you test one?

Use your own calls, not a demo.

1. Record 20 real calls with noise, accents and interruptions.
2. Replay them through each candidate model.
3. Log time to first audio, errors and handoffs to a person.
4. Compare cost per minute including model, voice and phone fees.

## What we'd do

1. Decide whether you need a live model or a pipeline. If you already have a good transcription step, a pipeline may be enough.
2. Build the 20-call test set from your own recordings.
3. Run two or three candidates and log the four numbers above.
4. Price a month of your real minutes, all fees counted.
5. Write down the model ID and the date, because names change often. For help on the agent side, see [lowob VOICE](https://lowob.com/voice/).

## Common questions

### What is a realtime voice model?

An AI model that listens and answers in speech fast enough for live conversation.

### What is speech-to-speech?

One model that takes audio in and gives audio out, without a separate text step.

### Which voice models are current?

OpenAI lists gpt-realtime-2.1 and gpt-live-1.2; Google lists Gemini 3.8 Live. Names change often.

### How much does a voice agent cost?

Platforms charge per minute on top of model fees. groundcontrol lists Vapi from $0.05 a minute for hosting.

### What is Whisper?

An OpenAI speech recognition model, described in a paper first posted December 6, 2022, trained to predict transcripts of audio from the internet.

### Why does delay matter in voice AI?

Pauses in speech feel awkward quickly, so long delays feel like a broken call. Each stage in a pipeline adds delay. Test on real calls.

## Sources

- [van den Oord et al., WaveNet, arXiv:1609.03499](https://arxiv.org/abs/1609.03499)
- [Radford et al., Robust Speech Recognition via Large-Scale Weak Supervision, arXiv:2212.04356](https://arxiv.org/abs/2212.04356)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- [Google AI for Developers, Gemini models](https://ai.google.dev/gemini-api/docs/models) (copy dated November 2, 2026)
- [groundcontrol AI prices (**lowob**), checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- Related on **lowob**: [lowob VOICE](https://lowob.com/voice/), [ElevenLabs](https://lowob.com/synapse/tools/elevenlabs/), [Vapi](https://lowob.com/synapse/tools/vapi/), [Retell AI](https://lowob.com/synapse/tools/retell-ai/), [Bland](https://lowob.com/synapse/tools/bland/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Be the name they trust.](https://lowob.com/voice/)
- [ElevenLabs Review (2027)](https://lowob.com/synapse/tools/elevenlabs/)
- [Vapi Review (2027)](https://lowob.com/synapse/tools/vapi/)
- [Retell AI Review (2027)](https://lowob.com/synapse/tools/retell-ai/)
- [Bland Review (2027)](https://lowob.com/synapse/tools/bland/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
