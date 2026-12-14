# AI Model Retirement Calendar: Every Announced Deprecation Date in One Place

Source: https://lowob.com/research/ai-model-retirement-calendar/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-13
Function: Revenue

> Summary: Announced retirement dates for OpenAI, Anthropic and other model APIs, with the named replacement and the source for each. Updated weekly.

<section id="answer">

**This calendar lists every announced AI model retirement tracked here, the replacement the vendor names, and the source.** After a retirement date, API calls to that model ID fail. Next up: OpenAI's self-serve fine-tuning API on December 15, 2026 and Inception's Mercury API on December 28, 2026.

</section>

![Steps: Put every date above in your team calendar today, or subscribe to /data/model-retirements.ics.; Run the model retirement playbook for anything due before February.; Export logs and invoices from any vendor that's shutting down entirely, before the date.](https://lowob.com/assets/research/visuals/ai-model-retirement-calendar-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the steps in this piece.* [Link to this chart](#figure-1)

**IN SHORT:** Eighteen retirement dates run from November 30, 2026 to May 14, 2028 across OpenAI, Anthropic, Google and Inception; three have passed. Search your code for these model IDs now and test the replacements on real prompts before the date.

## Past and upcoming retirements

| Date | Vendor | What's retired | Named replacement | Source |
|---|---|---|---|---|
| 2026-11-30 | OpenAI | Retired November 30, 2026: Agent Builder; reusable prompts (/v1/prompts); hosted Evals | Agents SDK or Workspace Agents; prompts in code; Promptfoo for evals | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2026-11-30 | Anthropic | claude-sonnet-4-5 (retired November 30, 2026; still on Amazon Bedrock) | Claude Sonnet 5.5 | [Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| 2026-12-01 | OpenAI | Retired December 1, 2026: gpt-image-1-mini, gpt-image-1.5, chatgpt-image-latest | gpt-image-2.6-sunburst or gpt-image-2.6-flare | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2026-12-11 | OpenAI | Retired December 11, 2026: GPT-5, GPT-5 mini, GPT-5 nano, GPT-5 pro, o3, o3-pro | GPT-6.2 Sol, GPT-6.1 Terra, GPT-6 Luna | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2026-12-15 | OpenAI | Self-serve fine-tuning API (/v1/fine_tuning) and the dashboard Fine-tuning tab; existing fine-tuned models keep serving until their base model retires | None named | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2026-12-28 | Inception | Mercury API and dashboard (whole service) | None named | [Inception](https://docs.inceptionlabs.ai/support/wind-down) |
| 2027-01-06 | OpenAI | tts-1, tts-1-hd, gpt-4o-mini-tts | gpt-realtime-2.1-mini | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-01-11 | OpenAI | GPT-5.2, GPT-5.4 and GPT-5.4 mini with EU residency on the fast or priority tier | Standard tier, or the GPT-6.2 model family | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-01-14 | OpenAI | Dated GPT-4o and GPT-4.1 versions | GPT-6 Luna | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-01-20 | OpenAI | gpt-realtime, gpt-realtime-mini, gpt-audio, gpt-audio-mini; gpt-4o realtime and audio versions; gpt-4o-mini-transcribe-2025-03-20 | gpt-realtime-2.1, gpt-realtime-2.1-mini, gpt-audio-1.5, gpt-4o-mini-transcribe-2025-12-15 | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-01-22 | Anthropic | Claude Opus 4.5 (deprecated Nov 23, 2026) | Claude Opus 5.5 | [Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| 2027-02-01 | OpenAI | gpt-5.5-cyber-preview | Most capable cyber model available to you | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-02-10 | OpenAI | gpt-image-2, gpt-image-2-2026-04-21 | gpt-image-2.6-sunburst or gpt-image-2.6-flare | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-02-26 | OpenAI | whisper-1, gpt-4o-transcribe, gpt-4o-mini-transcribe, gpt-4o-transcribe-diarize; /v1/audio/translations | gpt-live-transcribe or gpt-transcribe; /v1/realtime/translations | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-03-15 | Google | gemini-2.5-flash-image (earliest possible shutdown date) | gemini-3.1-flash-lite-image | [Google](https://ai.google.dev/gemini-api/docs/deprecations) |
| 2027-04-01 | OpenAI | gpt-5.1, gpt-5.3-codex, gpt-5.4-nano | gpt-6.2-sol (gpt-5.1, gpt-5.3-codex); gpt-6-luna (gpt-5.4-nano) | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-05-07 | Google | gemini-3.1-flash-lite (earliest possible shutdown date) | gemini-3.5-flash-lite | [Google](https://ai.google.dev/gemini-api/docs/deprecations) |
| 2027-06-01 | OpenAI | gpt-realtime-2, gpt-live-1 | gpt-realtime-2.1, gpt-live-1.1 | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2028-05-14 | Google | gemini-embedding-001 (earliest possible shutdown date) | gemini-embedding-2 | [Google](https://ai.google.dev/gemini-api/docs/deprecations) |

All rows checked December 13, 2026. Vendors can change dates; their page wins.

## How to use this page

- **Engineers:** search configs for each model ID; test replacements on your own prompts.
- **Product and finance:** reprice tasks on the replacement model; cost per task can move either way.
- **Agents:** read `/data/model-retirements.json`. Each record has `vendor`, `model_id`, `deprecated`, `retires`, `replacement`, `source_url` and `last_checked`.

## What **lowob** would do

1. Put every date above in your team calendar today, or subscribe to `/data/model-retirements.ics`.
2. Run the [model retirement playbook](https://lowob.com/research/model-retirement-playbook/) for anything due before January.
3. Export logs and invoices from any vendor that's shutting down entirely, before the date.

## Common questions

### How often is this calendar updated?

Weekly, and the same day a major vendor announces a retirement. Each row shows its source and the date it was checked.

### Can I subscribe to it?

Yes. The same data is published as JSON at /data/model-retirements.json and as a calendar feed at /data/model-retirements.ics.

### Why isn't my vendor listed?

Vendors are listed when their deprecation pages can be read and verified. Suggest one through the groundcontrol by **lowob** BETA form to have it added.

### What does 'read-only' mean for hosted Evals?

You can still view past results but can't create or run new evals.

## In the news

- November 28, 2026 · developers.openai.com [Model Retirements Hit Between Nov 30 and Jan 22: OpenAI, Anthropic and Inception](https://lowob.com/news/ai-model-retirements-nov-2026-jan-2027/) OpenAI retires Agent Builder Nov 30 and GPT-5 and o3 Dec 11; Anthropic retires Claude Sonnet 4.5 Nov 30 and Opus 4.5 Jan 22; Inception's API stops Dec 28.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources

- [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations)
- [Anthropic model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [Inception wind-down notice](https://docs.inceptionlabs.ai/support/wind-down)
- [Google Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations)

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*

## Next move

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Changelog

- Nov 28, 2026: Page created with seven entries.
- [Model retirement data (JSON)](https://lowob.com/data/model-retirements.json) [Model retirement calendar (.ics)](https://lowob.com/data/model-retirements.ics)
