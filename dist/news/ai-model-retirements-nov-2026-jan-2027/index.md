# Model Retirements Hit Between Nov 30 and Jan 22: OpenAI, Anthropic and Inception

Source: https://lowob.com/news/ai-model-retirements-nov-2026-jan-2027/
Publisher: lowob (https://lowob.com/)
Published: 2026-11-29
Updated: 2026-12-23

> Summary: OpenAI retires Agent Builder Nov 30 and GPT-5 and o3 Dec 11; Anthropic retires Claude Sonnet 4.5 Nov 30 and Opus 4.5 Jan 22; Inception stops Dec 28.

**IN SHORT:** OpenAI retired Agent Builder on Nov 30 and GPT-5 and o3 on Dec 11, and stopped new self-serve fine-tuning jobs on Dec 15. Anthropic retired Claude Sonnet 4.5 on its own platforms on Nov 30. After those come Inception's API on Dec 28, OpenAI's tts-1 voice models on Jan 6, its gpt-4o and gpt-4.1 text models on Jan 14 and its older realtime and audio models on Jan 20, then Anthropic's Opus 4.5 on Jan 22, a date Anthropic calls tentative.

![Steps: Search code and configs for each model ID this week.; Run your own prompts on the replacement; newer models change length, tone and price.; Export Inception logs and invoices before December 28.; Put a gateway in front of your models so the next retirement is a config change.](https://lowob.com/assets/news/visuals/ai-model-retirements-nov-2026-jan-2027-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

These retirements land between November 30, 2026 and January 22, 2027, and once a model is retired, calls to that model ID stop working. The dates through December 15 have already passed, so if anything still calls one of those models, fix it first.

| Date | Vendor | What goes | Named replacement |
| --- | --- | --- | --- |
| Nov 30 | OpenAI | Agent Builder, reusable prompts; hosted Evals shuts down | Agents SDK or Workspace Agents for Agent Builder; prompts kept in your code; Promptfoo suggested for evals |
| Nov 30 | Anthropic | claude-sonnet-4-5, on Anthropic's own platforms. It stays available on Amazon Bedrock as a deprecated model | Sonnet 5.6 |
| Dec 1 | OpenAI | gpt-image-1-mini, gpt-image-1.5, chatgpt-image-latest | gpt-image-2.6-sunburst or gpt-image-2.6-flare |
| Dec 11 | OpenAI | GPT-5, 5 mini, 5 nano, 5 pro, o3, o3-pro | gpt-6.2-sol for GPT-5, 5 pro, o3 and o3-pro; gpt-6.1-terra for 5 mini; gpt-6-luna for 5 nano |
| Dec 15 | OpenAI | Self-serve fine-tuning: no new jobs, and the dashboard Fine-tuning tab is removed (moved up from Jan 6, 2027) | none; existing fine-tuned models keep working until their base model retires |
| Dec 28 | Inception | Mercury API and dashboard | none named |
| Jan 6 | OpenAI | tts-1, tts-1-hd, gpt-4o-mini-tts | gpt-realtime-2.1-mini |
| Jan 11 | OpenAI | GPT-5.2, GPT-5.4 and GPT-5.4 mini, only for EU data residency on the fast or priority tier | the same models on the standard tier, or the GPT-6.2 family |
| Jan 14 | OpenAI | gpt-4o, gpt-4o-mini, gpt-4.1 and gpt-4.1-mini text models, including dated versions | gpt-6-luna |
| Jan 20 | OpenAI | gpt-realtime, gpt-realtime-mini, gpt-audio, gpt-audio-mini, the gpt-4o and gpt-4o-mini realtime and audio models, gpt-4o-mini-transcribe-2025-03-20 | gpt-realtime-2.1 or gpt-realtime-2.1-mini for realtime; gpt-audio-1.5 for audio; gpt-4o-mini-transcribe-2025-12-15 for transcription |
| Jan 22 (Anthropic calls this date tentative) | Anthropic | Claude Opus 4.5 | Opus 5.6, or Opus 5.5 if you can't meet Opus 5.6's data retention requirement |

## Why it matters

Every model you use will be retired at some point, usually with weeks of notice, and if your team hard-codes model names, you find out when production breaks. The [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) tracks the dates.

Two of these swaps need more than a new name. The tts-1 voice models are replaced by a model that only runs on OpenAI's Realtime API, so code that calls `/v1/audio/speech` has to change. The transcription model OpenAI names for Jan 20, gpt-4o-mini-transcribe-2025-12-15, is itself due to go on February 26, 2027, so it makes sense to test gpt-transcribe or gpt-live-transcribe now and move once. The same goes for images: gpt-image-2 retires on February 10, 2027, so go straight to one of the 2.6 models.

## What lowob would do

1. Search code and configs for each model ID this week.
2. Run your own prompts on the replacement, and expect newer models to change length, tone and price.
3. Export Inception logs and invoices before December 28.
4. Put a gateway in front of your models so the next retirement is a config change.

## Go deeper

- [What Is a Model Deprecation, and How Do You Plan for One?](https://lowob.com/research/what-is-model-deprecation/)
- [Anthropic review](https://lowob.com/synapse/tools/anthropic/) on **lowob** SYNAPSE

## Sources

- [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations)
- [Anthropic model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [Inception wind-down notice](https://docs.inceptionlabs.ai/support/wind-down)

*Updated December 13, 2026: added OpenAI's December 15 shutdown of new self-serve fine-tuning jobs, moved up from January 6, 2027, and corrected the GPT-5, GPT-5 pro and o3 replacement to gpt-6.2-sol, as OpenAI's deprecations page states.*

*Checked November 28, 2026. Written by **lowob** NEWSDESK.*
