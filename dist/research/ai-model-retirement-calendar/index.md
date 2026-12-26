# AI Model Retirement Calendar: Every Announced Deprecation Date in One Place

Source: https://lowob.com/research/ai-model-retirement-calendar/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Revenue

> Summary: Announced retirement dates for OpenAI, Anthropic, Google, Mistral and Inception models, with the named replacement and a link to each vendor notice.

**This calendar lists the announced AI model retirements lowob tracks at OpenAI, Anthropic, Google, Mistral and Inception, with the replacement the vendor names and the source for each.** After a retirement date, API calls to that model ID fail unless the row says otherwise. Next up are Inception's Mercury API on December 28, 2026 and Mistral's Codestral 25.08 on December 31.

![Steps: Put every date above in your team calendar today, or subscribe to /data/model-retirements.ics.; Run the model retirement playbook for anything due before February.; Export logs and invoices from any vendor that's shutting down entirely, before the date.](https://lowob.com/assets/research/visuals/ai-model-retirement-calendar-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

**IN SHORT:** There are twenty retirement dates across OpenAI, Anthropic, Google, Mistral and Inception, running from November 30, 2026 to May 14, 2028, and four had passed by December 23, 2026. Search your code for these model IDs now, and test the replacements on real prompts before the date.

## Past and upcoming retirements

| Date | Vendor | What's retired | Named replacement | Source |
| --- | --- | --- | --- | --- |
| 2026-11-30 | OpenAI | Retired November 30, 2026: Agent Builder; reusable prompts (/v1/prompts); hosted Evals | Agents SDK or Workspace Agents; prompts in code; Promptfoo for evals | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2026-11-30 | Anthropic | claude-sonnet-4-5 (retired November 30, 2026; still on Amazon Bedrock) | Claude Sonnet 5.6 | [Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| 2026-12-01 | OpenAI | Retired December 1, 2026: gpt-image-1-mini, gpt-image-1.5, chatgpt-image-latest | gpt-image-2.6-sunburst or gpt-image-2.6-flare | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2026-12-11 | OpenAI | Retired December 11, 2026: GPT-5, GPT-5 mini, GPT-5 nano, GPT-5 pro, o3, o3-pro | GPT-6.2 Sol, GPT-6.1 Terra, GPT-6 Luna | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2026-12-15 | OpenAI | Retired December 15, 2026: self-serve fine-tuning API (/v1/fine_tuning) and the dashboard Fine-tuning tab; existing fine-tuned models keep serving until their base model retires | None named | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2026-12-15 | Google | Gemini 4 Argon; requests now route to Gemini 4 Carbon at $4 / $20. Announced in Google's December 1 release notes, per Impress Watch. This covers the Gemini API, and Google's enterprise agent platform still lists Argon until October 13, 2027 | [Gemini 4 Carbon](https://lowob.com/research/gemini-4-carbon/) | [Impress Watch](https://forest.watch.impress.co.jp/docs/news/2161875.html) |
| 2026-12-28 | Inception | Mercury API and dashboard (whole service) | None named | [Inception](https://docs.inceptionlabs.ai/support/wind-down) |
| 2026-12-31 | Mistral | Codestral 25.08 (deprecated Nov 30, 2026) | None named | [Mistral](https://docs.mistral.ai/getting-started/models/models_overview/) |
| 2027-01-06 | OpenAI | tts-1, tts-1-hd, gpt-4o-mini-tts | gpt-realtime-2.1-mini (Realtime API only, not /v1/audio/speech) | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-01-11 | OpenAI | GPT-5.2, GPT-5.4 and GPT-5.4 mini with EU residency on the fast or priority tier | Standard tier, or the GPT-6.2 model family | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-01-14 | OpenAI | gpt-4o, gpt-4o-mini, gpt-4.1 and gpt-4.1-mini text models, including dated versions | GPT-6 Luna | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-01-20 | OpenAI | gpt-realtime, gpt-realtime-mini, gpt-audio, gpt-audio-mini; gpt-4o realtime and audio versions; gpt-4o-mini-transcribe-2025-03-20 | gpt-realtime-2.1, gpt-realtime-2.1-mini, gpt-audio-1.5, gpt-4o-mini-transcribe-2025-12-15 (which itself retires February 26, 2027) | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-01-22 | Anthropic | Claude Opus 4.5 (deprecated Nov 23, 2026) | Claude Opus 5.6 (or 5.5) | [Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| 2027-02-01 | OpenAI | gpt-5.5-cyber-preview | Most capable cyber model available to you | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-02-10 | OpenAI | gpt-image-2, gpt-image-2-2026-04-21 | gpt-image-2.6-sunburst or gpt-image-2.6-flare | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-02-26 | OpenAI | whisper-1, gpt-4o-transcribe, gpt-4o-mini-transcribe (including the 2025-12-15 version), gpt-4o-transcribe-diarize; /v1/audio/translations | gpt-live-transcribe or gpt-transcribe; /v1/realtime/translations | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-03-15 | Google | gemini-2.5-flash-image (earliest possible shutdown date) | gemini-3.1-flash-lite-image | [Google](https://ai.google.dev/gemini-api/docs/deprecations) |
| 2027-04-01 | OpenAI | gpt-5.1, gpt-5.3-codex, gpt-5.4-nano | gpt-6.2-sol (gpt-5.1, gpt-5.3-codex); gpt-6-luna (gpt-5.4-nano) | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-04-30 | Mistral | Mistral Medium 3.5 (26.04) (deprecated Oct 31, 2026) | [Mistral Large 4](https://lowob.com/research/mistral-large-4-and-small-4/) | [Mistral](https://docs.mistral.ai/getting-started/models/models_overview/) |
| 2027-05-07 | Google | gemini-3.1-flash-lite (earliest possible shutdown date) | gemini-3.5-flash-lite | [Google](https://ai.google.dev/gemini-api/docs/deprecations) |
| 2027-06-01 | OpenAI | gpt-realtime-2, gpt-live-1 | gpt-realtime-2.1, gpt-live-1.1 | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2028-05-14 | Google | gemini-embedding-001 (earliest possible shutdown date) | gemini-embedding-2 | [Google](https://ai.google.dev/gemini-api/docs/deprecations) |

The OpenAI, Anthropic and Inception rows were checked again on December 23, 2026. Mistral's rows were checked December 20 and Google's December 13, except Gemini 4 Argon, which was confirmed December 23 from a press report citing Google's release notes. Vendors can change dates, so go by their page if it differs from this one.

**Rows that need more than a new model name.** Most of these come down to changing a model ID and testing, but a few take more work, so look at them first.

- **OpenAI's text-to-speech models, January 6.** The named replacement runs on the Realtime API and not on /v1/audio/speech, so your code has to change.
- **gpt-4o-mini-transcribe-2025-03-20, January 20.** The named replacement retires itself on February 26, only 37 days later. Test gpt-live-transcribe or gpt-transcribe now and you only have to move once.
- **Mercury and Codestral 25.08, December 28 and 31.** Neither vendor names a replacement, so you're picking a new model yourself with days to go.
- **Gemini 4 Argon, December 15.** Requests on the Gemini API don't fail, because they go to Gemini 4 Carbon, so check your bill at $4 / $20.

## How to use this page

- **Engineers:** search your configs for each model ID, then test the replacements on your own prompts.
- **Product and finance:** reprice your tasks on the replacement model, since cost per task can move either way.
- **Agents:** read `/data/model-retirements.json`. Each record has `vendor`, `model_id`, `deprecated`, `retires`, `replacement`, `source_url` and `last_checked`.

## What lowob would do

1. Put every date above in your team calendar today, or subscribe to `/data/model-retirements.ics`.
2. Run the [model retirement playbook](https://lowob.com/research/model-retirement-playbook/) for anything due before February. That covers Mercury, Codestral 25.08, OpenAI's older text-to-speech, realtime and audio models, one dated version of gpt-4o-mini-transcribe, the EU fast and priority tiers for GPT-5.2, GPT-5.4 and GPT-5.4 mini, the gpt-4o and gpt-4.1 text models, and Claude Opus 4.5.
3. If a vendor's shutting down entirely, export your logs and invoices from them before the date.

## Common questions

### How often is this calendar updated?

The aim is weekly, and also the same day a major vendor announces a retirement. Each row links to its source, and the note under the table says when each vendor's rows were last checked.

### Can I subscribe to it?

Yes. The same data is published as JSON at /data/model-retirements.json and as a calendar feed at /data/model-retirements.ics.

### Why isn't my vendor listed?

Vendors are listed when their deprecation pages can be read and verified. Suggest one through the groundcontrol by **lowob** BETA form to have it added.

### What happened to OpenAI's hosted Evals?

OpenAI shut them down on November 30, 2026, along with Agent Builder and reusable prompts. It suggests Promptfoo as the replacement for evals.

## In the news

- November 28, 2026 · developers.openai.com [Model Retirements Hit Between Nov 30 and Jan 22: OpenAI, Anthropic and Inception](https://lowob.com/news/ai-model-retirements-nov-2026-jan-2027/) OpenAI retires Agent Builder Nov 30 and GPT-5 and o3 Dec 11; Anthropic retires Claude Sonnet 4.5 Nov 30 and Opus 4.5 Jan 22; Inception's API stops Dec 28.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources

- [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations)
- [Anthropic model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [Inception wind-down notice](https://docs.inceptionlabs.ai/support/wind-down)
- [Mistral models overview](https://docs.mistral.ai/getting-started/models/models_overview/)
- [Google Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations)
- [Impress Watch on Gemini 4 Argon](https://forest.watch.impress.co.jp/docs/news/2161875.html)

Last checked December 23, 2026 for OpenAI, Anthropic and Inception, December 20 for Mistral and December 13 for Google. Written by **lowob** RESEARCH.

## Next move

Start by searching your code, configs and vendor settings for the model IDs due before February. For each one you find, name an owner, pick the replacement and test it on 20 of your own prompts.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). AI Model Retirement Calendar: Every Announced Deprecation Date in One Place. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/ai-model-retirement-calendar/](https://lowob.com/research/ai-model-retirement-calendar/)

BibTeX

```
@online{lowob2026aimodelretirementcalenda,
  author  = {{lowob RESEARCH}},
  title   = {AI Model Retirement Calendar: Every Announced Deprecation Date in One Place},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/ai-model-retirement-calendar/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added Mistral Medium 3.5, which retires April 30, 2027, and a note on the retirements that need more than a new model name.
- December 23, 2026: Confirmed the Gemini 4 Argon retirement from a press report citing Google's release notes, and noted that it covers the Gemini API only.
- December 23, 2026: Rechecked the OpenAI, Anthropic and Inception dates and added Mistral's Codestral 25.08, which retires December 31, 2026.
- Nov 28, 2026: Page created with seven entries.

[Model retirement data (JSON)](https://lowob.com/data/model-retirements.json) [Model retirement calendar (.ics)](https://lowob.com/data/model-retirements.ics)
