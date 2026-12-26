# What Is a Model Deprecation, and How Do You Plan for One?

Source: https://lowob.com/research/what-is-model-deprecation/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-24
Function: Revenue

> Summary: A deprecation is the notice; retirement is the day calls fail. What the terms mean, how much notice vendors are giving, and a routine to make the switch boring.

**A model deprecation is a vendor's notice that an AI model will stop being served on a set date; retirement is that date, after which API calls to the model fail.** Every hosted model you use will be retired, so the useful question is how quickly you can switch.

**IN SHORT:** **lowob**'s calendar has eight retirement dates in January and February 2027 alone, and some models go with only weeks of notice, and teams that hard-code model names find out when production breaks. Keep model names in one place, keep a test set, and treat each retirement as a routine release.

## Key facts

|  |  |
| --- | --- |
| Deprecation | Announcement of an end date; the model still works |
| Retirement (or shutdown) | Requests to that model ID fail |
| Recent notice periods | 6 months (OpenAI o3), 3 months (GPT-4o and GPT-4.1), 60 days (Claude Opus 4.5), about a month (Inception Mercury API, Mistral Codestral 25.08) |
| Upcoming dates | Inception Mercury API: Dec 28, 2026. Mistral Codestral 25.08: Dec 31, 2026. OpenAI tts-1: Jan 6, 2027. GPT-4o and GPT-4.1: Jan 14, 2027. OpenAI gpt-realtime and gpt-audio: Jan 20, 2027. Claude Opus 4.5: Jan 22, 2027 |
| Main risks | Broken calls, changed output, changed price |
| Main defense | One place for model names, a test set, a gateway |

![Deprecation is the notice, when the model still works, and retirement is when requests to it fail. Recent notice ran from 6 months for OpenAI o3 to about a month for Inception's Mercury API, and the next dates are Mercury on Dec 28, 2026, OpenAI tts-1 on Jan 6, GPT-4o and GPT-4.1 on Jan 14 and Claude Opus 4.5 on Jan 22, 2027.](https://lowob.com/assets/research/visuals/what-is-model-deprecation-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## Why do vendors retire models?

Serving a model costs money in hardware and attention, so when a newer model does the job better or cheaper, vendors move customers on to free that capacity. Sometimes a whole company changes course, as with Inception, which is shutting down its Mercury API on December 28, 2026, with no named replacement.

## What actually breaks?

- **Calls fail** when the model ID is gone. Now and then a vendor sends them to another model instead, the way Gemini API requests for Gemini 4 Argon have gone to Gemini 4 Carbon since December 15, 2026, at $4 input and $20 output per million tokens. Nothing breaks, so the bill may be where you notice.
- **Output shifts** when you swap in the replacement, with longer or shorter answers, different formatting or a different tone. If anything downstream parses that output, it can break quietly.
- **Costs move.** The replacement may have a different price per token, and it may use more or fewer tokens for the same task.
- **Evals go stale.** Thresholds you set on the old model may not hold.

See the dated list in the [AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/).

It also helps to read a vendor's notice policy before you build on a model, because the promise changes with the type of model. This is what OpenAI and Anthropic promised as of December 23, 2026, next to a recent example of each.

| Model type | Notice promised | A recent example |
| --- | --- | --- |
| OpenAI, generally available | At least 6 months | o3: June 11 to December 11, 2026 |
| OpenAI, specialized variants and image models | At least 3 months | gpt-image-2: November 10, 2026 to February 10, 2027 |
| OpenAI, preview models | Can be about 2 weeks | gpt-5.5-cyber-preview: November 5, 2026 to February 1, 2027 |
| Anthropic, publicly released | At least 60 days | Claude Opus 4.5: November 23, 2026 to January 22, 2027 |

Sources: [OpenAI](https://developers.openai.com/api/docs/deprecations) and [Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations).

GPT-4o and GPT-4.1 got three months, from October 14, 2026 to January 14, 2027, so plan on the shorter figure. Time one model switch from start to finish, including the test set. If it takes you six weeks, a 60-day notice leaves about 18 days of slack, and a preview model that can go in two weeks shouldn't be running anything your customers depend on.

## What lowob would do

1. Keep every model name in one config file or behind a gateway, instead of scattering them through the code.
2. Keep a golden dataset: 50 to 200 real inputs with known-good outputs.
3. Subscribe to each vendor's deprecation page and put retirement dates in a calendar the day they're announced.
4. When a notice arrives, run the test set on the replacement and compare quality, length, latency and cost per task.
5. Switch behind a flag, watch for a week, then remove the old name.

The full routine is in [the model retirement playbook](https://lowob.com/research/model-retirement-playbook/).

## Common questions

### What's the difference between deprecated and retired?

Deprecated means the vendor has announced an end date and you should move. Retired means the date has passed and requests to that model ID fail.

### How much notice do vendors give?

It varies. OpenAI promises at least 6 months for generally available models and 3 for specialized ones, though preview models can go on about two weeks' notice, and Anthropic promises at least 60 days. Anthropic deprecated Claude Opus 4.5 on November 23, 2026 with retirement on January 22, 2027, which is 60 days. Inception's [wind-down notice](https://docs.inceptionlabs.ai/support/wind-down) doesn't carry a date, but it was up by November 28 for a December 28 shutoff, so count that one as about a month.

### Will the replacement model behave the same?

Rarely exactly, since newer models often change output length, tone, formatting and price. Test on your own prompts before switching.

### Can I keep using a model after it's retired?

Not through the vendor's own API. Some models stay available for longer through cloud marketplaces, the way Claude Sonnet 4.5 is still listed on Amazon Bedrock after Anthropic retired it on November 30, 2026. Open-weight models you host yourself never retire, though you take on the hosting.

### What's the cheapest protection?

A gateway or a single config file that holds model names, plus a small test set you can run in an afternoon.

In this series · Model retirement

- [AI Model Retirement Calendar](https://lowob.com/research/ai-model-retirement-calendar/) Calendar hub
- [The Model Retirement Playbook](https://lowob.com/research/model-retirement-playbook/) Migration playbook

## Next move

Start by searching your code for every model ID you call today, and if you find them in more than one place, consolidate this week.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations)
- [Anthropic model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [Inception wind-down notice](https://docs.inceptionlabs.ai/support/wind-down)

Last checked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Model Deprecation, and How Do You Plan for One? **lowob**. Published November 29, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-model-deprecation/](https://lowob.com/research/what-is-model-deprecation/)

BibTeX

```
@online{lowob2026whatismodeldeprecation,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Model Deprecation, and How Do You Plan for One?},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/what-is-model-deprecation/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added two upcoming retirement dates and an example of a vendor rerouting calls instead of failing them.
- December 23, 2026: Added OpenAI's and Anthropic's notice policies, corrected Inception's notice to about a month and rechecked the retirement dates.
- Nov 29, 2026: First published.
