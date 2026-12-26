# What Are Voice and Realtime Models?

Source: https://lowob.com/research/what-are-voice-and-realtime-models/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: A realtime voice model listens and speaks fast enough for live conversation. Speech-to-speech vs pipelines, with current OpenAI and Google model names.

**A realtime voice model is an AI model that listens to speech and replies with speech fast enough to hold a live conversation.** Voice systems come in two designs. A pipeline chains speech-to-text, a language model and text-to-speech, while a speech-to-speech model handles audio in and out inside one model. OpenAI lists realtime models such as gpt-realtime-2.1, and Google lists Gemini 3.8 Live. It's total delay, and not voice quality alone, that decides whether it feels like a conversation.

**IN SHORT:** A realtime voice model lets you talk to an AI and hear it answer back almost at once. A voice agent is the product built on top of it, such as the thing that answers a phone line, and delay is the number to watch.

## Key facts

| Field | Detail |
| --- | --- |
| Term | Voice and realtime models |
| Also called | Speech-to-speech model, live API, voice agent model, audio model; text-to-speech (TTS) and speech-to-text (STT) are the parts (**lowob**'s list of the usual names) |
| Created by | No single creator. Landmarks: WaveNet (September 12, 2016, [arXiv:1609.03499](https://arxiv.org/abs/1609.03499)) and Whisper (December 6, 2022, [arXiv:2212.04356](https://arxiv.org/abs/2212.04356)) |
| State on December 20, 2026* | OpenAI lists gpt-realtime-2.1, gpt-realtime-2.1-mini, gpt-live-1.2 and gpt-realtime-translate ([OpenAI docs](https://developers.openai.com/api/docs/models)). Google's models page, in a copy dated November 2, 2026, lists Gemini 3.8 Live, Gemini 3.8 Live Extended Thinking and Gemini 3.5 Live Translate (Preview) ([Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)) |
| OpenAI transcription IDs | gpt-transcribe, gpt-live-transcribe, gpt-realtime-whisper ([OpenAI docs](https://developers.openai.com/api/docs/models)) |
| Google voice models | Gemini 3.8 Live; Gemini 3.5 Transcribe; Gemini 3.8 Flash TTS (copy dated November 2, 2026; [Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)) |
| Voice agent platforms | Vapi $0.05 a minute hosting; Retell AI $0.055 a minute plus model, voice and telephony; Bland $0.14 a minute ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/), December 15, 2026) |
| Related terms | Speech-to-text, text-to-speech, latency, multimodal AI, voice agent, telephony |

*Fast-changing row.

## How it came about

Voice AI started with synthesizing sound, moved on to transcribing it and now does both inside a live conversation.

| Date | Milestone | Source |
| --- | --- | --- |
| September 12, 2016 | WaveNet shows a fully probabilistic, autoregressive model of raw audio | [van den Oord et al., arXiv:1609.03499](https://arxiv.org/abs/1609.03499) |
| December 6, 2022 | Whisper trains speech recognition on large-scale transcripts of audio from the internet | [Radford et al., arXiv:2212.04356](https://arxiv.org/abs/2212.04356) |
| December 20, 2026 | Google's models page copy (dated November 2, 2026) lists Live, Live Extended Thinking, Live Translate, Transcribe and TTS models | [Google AI for Developers](https://ai.google.dev/gemini-api/docs/models) |
| December 20, 2026 | OpenAI's models page lists realtime, live, translate and transcription models as separate IDs | [OpenAI docs, Models](https://developers.openai.com/api/docs/models) |

Where things stand today, voice has split into live models, transcription models and speech synthesis. Pick by delay, accents and languages, interruption handling and per-minute cost, and test with your own call recordings.

## What is a realtime voice model?

It's a model built for conversation, where a long pause before the reply feels wrong. It hears you, works out an answer and speaks it, ideally while you can still interrupt. The model is only one part of a voice agent. The agent is the product that answers calls, and it also handles the phone line, the scripts and the handoff to a person.

## Pipeline vs speech-to-speech: what is the difference?

A pipeline uses three models in a row, and a speech-to-speech model uses one.

![Flow of a voice pipeline: caller speaks, speech to text, language model, text to speech, reply; each stage adds delay.](https://lowob.com/assets/research/visuals/what-are-voice-and-realtime-models-2.svg)

Pipeline design: three models, three delays

Text version of this visual

1. Input: Caller speaks
2. Tool call: Speech to text: Delay 1.
3. Agent step: Language model: Delay 2.
4. Tool call: Text to speech: Delay 3.
5. Output: Caller hears the reply: A speech-to-speech model replaces steps 2 to 4.

In a pipeline, speech-to-text turns audio into words, a language model writes the reply and text-to-speech turns it back into audio. Each stage adds delay. A speech-to-speech model takes audio in and gives audio out without a separate text step. **lowob** hasn't tested either design.

## What are the main model types: STT, TTS and live?

There are three types, and each one has a different job.

| Type | Does | Example IDs listed on December 20, 2026 |
| --- | --- | --- |
| Speech-to-text (STT) | Audio to words | OpenAI gpt-transcribe; Google Gemini 3.5 Transcribe |
| Text-to-speech (TTS) | Words to audio | Google Gemini 3.8 Flash TTS |
| Live or realtime | Speech in, speech out, as one conversation | OpenAI gpt-realtime-2.1, gpt-live-1.2; Google Gemini 3.8 Live |

Whisper, the speech recognition model from the 2022 paper, is an OpenAI model. Current OpenAI transcription IDs are on its models page.

## Which current models exist?

OpenAI lists gpt-live-1.2, gpt-realtime-2.1, gpt-realtime-2.1-mini and gpt-realtime-translate, plus the transcription IDs gpt-transcribe, gpt-live-transcribe and gpt-realtime-whisper. Google lists Gemini 3.8 Live, Gemini 3.8 Live Extended Thinking, Gemini 3.5 Live Translate (Preview), Gemini 3.5 Transcribe and Gemini 3.8 Flash TTS, in a copy of its page dated November 2, 2026. Names change often and Google's copy is older than OpenAI's, so recheck before you build. **lowob** hasn't ranked or tested these models.

Check the end dates before you copy an older tutorial, because OpenAI is retiring several of its earlier voice models this winter. The text-to-speech models tts-1, tts-1-hd and gpt-4o-mini-tts go on January 6, 2027, gpt-realtime and gpt-realtime-mini on January 20, and whisper-1 with the gpt-4o transcription models on February 26 ([retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)). The first date is the awkward one if you run a pipeline. OpenAI names gpt-realtime-2.1-mini as the replacement, but it only works on the Realtime API, so you either change your code or move that one step to another voice supplier. gpt-realtime-2.1 and gpt-live-1.2 aren't on the list.

## What makes a voice agent feel fast?

Short total delay and clean interruptions. Say a dental office uses a voice agent to answer calls. If the reply is slow, callers start talking over it, so delay and interruptions matter more than how pleasant the voice sounds. In a pipeline, each stage adds its own delay, and the caller hears the sum of them.

## What does it cost?

Vapi and Retell AI charge per minute on top of model, voice and phone fees, and Bland charges one rate for the AI side with phone lines extra. Prices are from **lowob**'s reviews, checked December 14, 2026:

| Platform | Listed price | What's included |
| --- | --- | --- |
| Vapi | $0.05 a minute | Hosting only. Vapi's calculator puts it at $0.08 to $0.13 a minute with transcription, model and voice |
| Retell AI | $0.055 a minute | Voice infrastructure only. About $0.12 a minute on Retell's own model, voice and phone line |
| Bland | $0.14 a minute | The AI side of the call, with no platform fee. Phone lines and time spent transferring to a person are extra |

The base rates make Bland look nearly three times the price of Vapi, but the full bills are much closer. For 1,000 minutes a month, that's $82 to $129 on Vapi before phone charges, about $120 on Retell AI's own stack plus $2 for a number, and $140 on Bland plus phone costs. So compare the total and not the headline rate. There are tool pages for each of these: [Vapi](https://lowob.com/synapse/tools/vapi/), [Retell AI](https://lowob.com/synapse/tools/retell-ai/), [Bland](https://lowob.com/synapse/tools/bland/) and [ElevenLabs](https://lowob.com/synapse/tools/elevenlabs/).

If you're building your own agent, you can also price the live model by itself. On December 23, 2026, OpenAI listed gpt-live-1.2 at $0.05 a minute of active audio and $0.02 on standby ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)), and Google listed Gemini 3.8 Live at $0.005 a minute of audio in and $0.018 a minute out ([Google pricing](https://aistudio.google.com/docs/pricing)). For 1,000 minutes that's $50 on OpenAI, and at most $23 on Google even if audio ran in both directions the whole time. Neither figure includes any separate text-model fees, the phone line, hosting or the work of building it. A platform makes sense until your call volume is high enough for that gap to pay for an engineer's time.

## What are the risks?

The risks are delay, errors and consent. Long pauses feel like a broken call, and accents and background noise can raise errors. Voice cloning, which copies one person's voice, needs consent. In the US, the [FCC has ruled](https://www.fcc.gov/document/fcc-makes-ai-generated-voices-robocalls-illegal) that AI-generated voices count as "artificial" under the federal robocall law, the Telephone Consumer Protection Act. Rules elsewhere differ by country and platform, and **lowob** didn't research them. Check with counsel before you place calls with an AI voice. General information, not legal advice; check each vendor's policy.

## How do you test one?

Use your own calls, since a demo won't tell you how it handles them.

1. Record 20 real calls with noise, accents and interruptions, and get whatever consent to record your local law asks for.
2. Replay them through each candidate model.
3. Log time to first audio, errors and handoffs to a person.
4. Compare cost per minute including model, voice and phone fees.

## What lowob would do

1. Decide whether you need a live model or a pipeline. If you've already got a good transcription step, a pipeline may be enough.
2. Build the 20-call test set from your own recordings.
3. Run two or three candidates and log the four numbers above.
4. Price a month of your real minutes with all the fees counted.
5. Write down the model ID and the date, because names change often. For help on the agent side, see [**lowob** VOICE](https://lowob.com/voice/).

## Common questions

### What is a realtime voice model?

A realtime voice model is an AI model that listens and answers in speech fast enough for live conversation.

### What is speech-to-speech?

Speech-to-speech is one model that takes audio in and gives audio out, without a separate text step.

### Which voice models are current?

OpenAI lists gpt-realtime-2.1 and gpt-live-1.2; Google lists Gemini 3.8 Live. Names change often.

### How much does a voice agent cost?

Expect roughly $0.08 to $0.14 a minute for the AI side, on prices checked December 14, 2026. Vapi's calculator gives $0.08 to $0.13 with its $0.05 hosting fee included, Retell AI's own stack is about $0.12 with the phone line, and Bland is $0.14 plus phone costs.

### What is Whisper?

Whisper is an OpenAI speech recognition model, trained to predict transcripts of audio from the internet. The paper describing it was first posted December 6, 2022.

### Why does delay matter in voice AI?

Pauses in speech start to feel awkward quickly, so a long delay feels like a broken call. Each stage in a pipeline adds some, so test on real calls.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one kind of call you'd like answered for you, such as bookings or opening hours, and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-are-voice-and-realtime-models) Starts with a free one-hour consultation.

## Sources

- [van den Oord et al., WaveNet, arXiv:1609.03499](https://arxiv.org/abs/1609.03499)
- [Radford et al., Robust Speech Recognition via Large-Scale Weak Supervision, arXiv:2212.04356](https://arxiv.org/abs/2212.04356)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- [Google AI for Developers, Gemini models](https://ai.google.dev/gemini-api/docs/models) (copy dated November 2, 2026)
- [groundcontrol AI prices (**lowob**), checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing) and [Google, Gemini API pricing](https://aistudio.google.com/docs/pricing), read December 23, 2026
- [FCC, AI-generated voices in robocalls](https://www.fcc.gov/document/fcc-makes-ai-generated-voices-robocalls-illegal)
- Related on **lowob**: [**lowob** VOICE](https://lowob.com/voice/), [ElevenLabs](https://lowob.com/synapse/tools/elevenlabs/), [Vapi](https://lowob.com/synapse/tools/vapi/), [Retell AI](https://lowob.com/synapse/tools/retell-ai/), [Bland](https://lowob.com/synapse/tools/bland/)

Checked December 20, 2026, with live model prices and the OpenAI model list rechecked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Are Voice and Realtime Models?. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/what-are-voice-and-realtime-models/](https://lowob.com/research/what-are-voice-and-realtime-models/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the January and February 2027 retirement dates for OpenAI's older voice models and what they mean for a pipeline.
- December 23, 2026: Added full per-minute costs for Vapi, Retell AI and Bland, live model prices from OpenAI and Google, and the FCC ruling on AI voices in calls.
- December 20, 2026: First published.
