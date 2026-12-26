# Which AI providers give the most notice before retiring a model?

Source: https://lowob.com/research/which-ai-providers-give-the-most-notice-before-retiring-a-model/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Across 19 retirements lowob measured, OpenAI gave a median of 92 days' notice and Anthropic 62. See what each promises in writing and the shortest windows.

**In lowob's pilot of 19 retirements, OpenAI gave the most notice, with a median of 92 days against 62 for Anthropic. The longest promise in writing is AWS Bedrock's 6 months for most models, though some get 45 days, while Anthropic and Microsoft state a 60-day minimum. This is a pilot, not the full dataset: it covers two providers that print a notice or announcement date, and Google's can't be computed at all because its page prints neither. Plan around 60 days, and check your own provider, since a few windows are shorter.**

**IN SHORT:** Most of the notices **lowob** measured ran from about two to six months, and what providers promise in writing is usually the minimum. Across the 19 events, the shortest was 54 days, for a change to a service tier, and the longest was 189. It's a small sample and not a representative one, so read it as an early sign and not a verdict.

Disclosure: Anthropic makes Claude. **lowob** uses several providers and writes about them, and this page shows every provider **lowob** could read, with no editorial lean.

## Key facts

| Fact | Detail |
| --- | --- |
| Anthropic policy | "at least 60 days' notice before retirement" for publicly released models ([Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations)) |
| Anthropic pilot | 10 events, notice 60 to 189 days, median 62 ([Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations)) |
| OpenAI pilot | 9 events, notice 54 to 184 days, median 92; the page's "notice date" is used as the announce date ([OpenAI](https://developers.openai.com/api/docs/deprecations)) |
| Microsoft Azure OpenAI and Foundry | "All GA models provide a 60-day notification before retirement." Retirement dates at launch are at least 6 or 12 months out ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements)) |
| Microsoft Foundry, Fireworks pay-per-token models | A 15-day notice period ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/model-lifecycle-retirement)) |
| AWS Bedrock | "There are two Legacy periods: 6 months and 45 days." No automatic migration ([AWS](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html)) |
| Google Gemini API | Promises "advance notice" with no number. The page prints release and shutdown dates but no announcement date ([Google](https://ai.google.dev/gemini-api/docs/deprecations)) |
| OpenAI policy text | Not read in this pilot; the page read was the table ([OpenAI](https://developers.openai.com/api/docs/deprecations)) |
| Mistral | Policy not confirmed. Its models page lists Codestral 25.08 as deprecated November 30, 2026 and retiring December 31, which is 31 days ([Mistral](https://docs.mistral.ai/getting-started/models/models_overview/)) |

## What is the typical notice before an AI model is retired?

In the 19 events **lowob** measured, about two months is the floor and the middle value is 88 days, with a long tail out to six months. OpenAI's median was 92 days and Anthropic's was 62. Anthropic's recent retirements cluster right at its 60-day promise, while OpenAI's range is wider.

|  | OpenAI | Anthropic |
| --- | --- | --- |
| Events | 9 | 10 |
| Shortest notice | 54 days (a tier change, not a whole model) | 60 days |
| Longest notice | 184 days | 189 days |
| Median | 92 days | 62 days |
| Share with 90 days or more | 7 of 9 | 2 of 10 |

Here's how to read it. The 54-day OpenAI item is the EU residency and fast tier for three GPT-5 models, which is a change to a tier, so in a full run **lowob** would class it separately. Without it, OpenAI's shortest is 88 days, and that's a preview model.

## What does each provider promise in writing?

| Provider | Stated policy | Pilot practice |
| --- | --- | --- |
| Anthropic | At least 60 days for publicly released models | 60 to 189 days, median 62 |
| Microsoft Azure OpenAI and Foundry | 60-day notice for GA models; retirement date at launch at least 6 or 12 months out | Not measured |
| AWS Bedrock | Legacy period of 6 months (most models) or 45 days | Not measured |
| Google Gemini API | "Advance notice", no number | Can't be computed |
| OpenAI | Policy text not read | 54 to 184 days, median 92 |
| Mistral | Not confirmed | Not in the pilot, though one listing shows 31 days |

There's one caveat to carry around. Azure says GA models have 60-day notice, but the same product line hosts Fireworks models on a 15-day notice, so a headline of "Azure gives 60 days" needs that footnote.

## What notice did each provider actually give?

These are the events **lowob** measured. Days means the shutdown date minus the announce date, counted in calendar days, using the dates printed on each provider's page.

**OpenAI** ([deprecations page](https://developers.openai.com/api/docs/deprecations)):

| Model | Notice | Shutdown | Days |
| --- | --- | --- | --- |
| gpt-realtime-2 | 2026-12-01 | 2027-06-01 | 182 |
| GPT-5.2, 5.4 and 5.4 mini (EU residency, fast tier) | 2026-11-18 | 2027-01-11 | 54 |
| gpt-image-2 | 2026-11-10 | 2027-02-10 | 92 |
| gpt-5.5-cyber-preview | 2026-11-05 | 2027-02-01 | 88 (preview) |
| gpt-4o and dated snapshots | 2026-10-14 | 2027-01-14 | 92 |
| gpt-4.1 | 2026-10-14 | 2027-01-14 | 92 |
| tts-1 | 2026-10-01 | 2027-01-06 | 97 |
| gpt-5.3-codex | 2026-10-01 | 2027-04-01 | 182 |
| whisper-1 | 2026-08-26 | 2027-02-26 | 184 |

**Anthropic** ([model deprecations page](https://platform.claude.com/docs/en/about-claude/model-deprecations)):

| Model | Announced | Retirement | Days |
| --- | --- | --- | --- |
| claude-opus-4-5 | 2026-11-23 | 2027-01-22 | 60 |
| claude-sonnet-4-5 | 2026-09-30 | 2026-11-30 (retired) | 61 |
| claude-opus-4-1 | 2026-06-05 | 2026-08-05 (retired) | 61 |
| claude-opus-4 | 2026-04-14 | 2026-06-15 (retired) | 62 |
| claude-sonnet-4 | 2026-04-14 | 2026-06-15 (retired) | 62 |
| claude-3-haiku | 2026-02-19 | 2026-04-20 (retired) | 60 |
| claude-3-5-haiku | 2025-12-19 | 2026-02-19 (retired) | 62 |
| claude-3-7-sonnet | 2025-10-28 | 2026-02-19 (retired) | 114 |
| claude-3-opus | 2025-06-30 | 2026-01-05 (retired) | 189 |
| claude-3-5-sonnet | 2025-08-13 | 2025-10-28 (retired) | 76 |

On method, the OpenAI sample covers shutdowns that were still ahead in 2027, while the Anthropic sample also includes retired models back to 2025. A notice or announcement date has to be printed on a provider page, and **lowob** doesn't back-fill it from news. A full run would track preview models separately from GA. The date also means different things by provider, since OpenAI's page prints a notice date and Anthropic's prints an announced date. **lowob** reports calendar days, not business days.

The pilot leaves out some retirements that would change how you plan. OpenAI shut down GPT-5 and o3 on December 11, 2026 after giving notice on June 11, which is 183 days, and it isn't in the table because the sample only looks ahead to 2027. The other way, Mistral lists Codestral 25.08 as deprecated on November 30 and retiring on December 31, 2026, so anyone who waited for the listing had 31 days.

Put those next to the table and a fair rule is to plan by provider. On OpenAI's main models you've probably got three to six months, and on Claude you should count on 60 days and no more. For Mistral, Bedrock's 45-day models and the Fireworks models on Azure, check the lifecycle page every month and keep a replacement already tested, because a full migration may not fit in the window you get. The rest of the dates are on the [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/).

## Which models got the shortest notice?

In the pilot, OpenAI's shortest were the EU residency and fast tier change (54 days) and the preview model gpt-5.5-cyber-preview (88 days). Anthropic's shortest were claude-opus-4-5 and claude-3-haiku (60 days each). Of those four, only claude-3-haiku is already gone, and Opus 4.5 retires on January 22, 2027. All ten Anthropic notices met its 60-day promise. **lowob** didn't read OpenAI's policy text, so it can't say the same there, and it reports the dates as printed.

## Do providers name a replacement, and is it the same price?

**lowob** hasn't collected that yet. The full run adds two fields, which are whether a replacement is named and whether it's priced the same. Until then, check each provider's deprecation page for the named replacement before you assume you can drop it straight in. See [how to migrate off a deprecated model](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/).

## Why can't you compare Google's notice?

Google's deprecations page prints release and shutdown dates but no announcement date, so there's no start date to count from. Announcements sit in release notes, and **lowob** doesn't back-fill dates from news. Google's page does say it will "communicate the exact shutdown date to users with advance notice", but it doesn't give a number. **lowob**'s copy of the page was dated November 2, 2026.

## How much notice do you need to migrate a production system?

Allow at least 60 days, and more if you have evals to rerun, prompts to retune and sign-off to collect. Since 60 days may be all the notice you get, a heavier migration has to start before the notice does, with a replacement picked and an eval set ready. **lowob** hasn't measured migration times, so that's a judgment and not a finding, and nothing in the data supports saying how long a migration takes.

## How should you plan around a 60-day window?

Treat 60 days as your whole budget and start on day one.

1. **Days 1 to 7:** inventory every place the model is called and pick the replacement.
2. **Days 8 to 30:** run your evals on the replacement and fix regressions.
3. **Days 31 to 50:** shadow traffic, then roll out in stages.
4. **Days 51 to 60:** cut over, keep a rollback, and confirm the old model has no callers.

Upcoming dates from the pages above: tts-1 on January 6, 2027; the EU fast tier for GPT-5.2, 5.4 and 5.4 mini on January 11; GPT-4o and GPT-4.1 on January 14; Claude Opus 4.5 on January 22; gpt-5.5-cyber-preview on February 1. See the [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) for the full list.

## What lowob would do

1. Subscribe to the deprecation pages of every provider you call.
2. Put each retirement date in a calendar with a start-work date 60 days earlier.
3. Pin your model versions so a silent upgrade doesn't surprise you.
4. Keep a small eval set ready to rerun on any replacement.
5. Use the [model retirement playbook](https://lowob.com/research/model-retirement-playbook/) when a notice lands.

## Common questions

### How long before a model is retired will I be told?

It depends on the provider. Anthropic and Microsoft (for GA models) state at least 60 days, AWS Bedrock states 6 months or 45 days, and Google doesn't give a number. **lowob** hasn't read OpenAI's policy text, but its median in the pilot was 92 days.

### What is the minimum notice for Claude models?

Anthropic says at least 60 days for publicly released models, and its recent retirements cluster at 60 to 62 days.

### What happens when an Azure OpenAI model is retired?

Microsoft says GA models get a 60-day notification before retirement, but Fireworks pay-per-token models on Foundry have a 15-day notice. Check the model's own lifecycle page.

### Does AWS Bedrock give more notice than OpenAI?

On paper it does, for most models. AWS states 6 months, though some models get 45 days, while OpenAI's median in **lowob**'s pilot was 92 days. One is a promise and the other is what happened, and **lowob** didn't measure what AWS actually does, so the comparison stops there.

### Are preview models retired faster?

In the pilot, one OpenAI preview had 88 days' notice. One example isn't a trend, though, and a full run would track previews separately.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

List every model ID your tools call and check each one against the [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) this week. If one of yours is on it, pick the replacement and start your evals now, because 60 days is the most you should count on.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-which-ai-providers-give-the-most-notice-) Starts with a free one-hour consultation.

## Sources

- [Anthropic model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations)
- [Microsoft Foundry OpenAI model retirements](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements)
- [Microsoft Foundry model lifecycle and retirement](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/model-lifecycle-retirement)
- [AWS Bedrock model lifecycle](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html)
- [Google Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations)
- Related on **lowob**: [AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/), [model retirement playbook](https://lowob.com/research/model-retirement-playbook/), [what is model deprecation](https://lowob.com/research/what-is-model-deprecation/), [how to migrate off a deprecated AI model](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/), [model retirements, Nov 2026 to Jan 2027](https://lowob.com/news/ai-model-retirements-nov-2026-jan-2027/), [model providers](https://lowob.com/synapse/stack/model-providers/), [**lowob** SYNAPSE](https://lowob.com/synapse/)

Want help planning a migration before the next notice lands? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Which AI providers give the most notice before retiring a model?. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/which-ai-providers-give-the-most-notice-before-retiring-a-model/](https://lowob.com/research/which-ai-providers-give-the-most-notice-before-retiring-a-model/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected which notices are still running and what counts as typical notice, and added a 31-day Mistral window and OpenAI's six months for GPT-5.
- December 20, 2026: First published.
