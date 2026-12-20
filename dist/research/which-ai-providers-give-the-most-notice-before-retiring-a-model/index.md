# Which AI providers give the most notice before retiring a model?

Source: https://lowob.com/research/which-ai-providers-give-the-most-notice-before-retiring-a-model/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: We compared announce and shutdown dates for 19 AI model retirements to see which provider gives the most notice. Medians, minimums and policies, Dec 2026.

<section id="answer">

**In **lowob**'s pilot of 19 retirements, OpenAI gave a median of 92 days' notice and Anthropic a median of 62, while Anthropic and Microsoft state a 60-day minimum and AWS Bedrock states 6 months or 45 days. This is a pilot, not the full dataset: it covers two providers with printed announcement dates, and Google's can't be computed at all because its page prints no announcement date. Plan for 60 days as the floor, and treat anything longer as a bonus.**

</section>

**IN SHORT:** Providers retire models on a notice window of roughly two to six months, and the promise in writing is usually the minimum. In the 19 events **lowob** measured, the shortest was 54 days and the longest was 189. The numbers below are small and not representative, so read them as a method check, not a verdict.

## Key facts

| Fact | Detail |
|---|---|
| Anthropic policy | "at least 60 days' notice before retirement" for publicly released models ([Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations)) |
| Anthropic pilot | 10 events, notice 60 to 189 days, median 62 ([Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations)) |
| OpenAI pilot | 9 events, notice 54 to 184 days, median 92; the page's "notice date" is used as the announce date ([OpenAI](https://developers.openai.com/api/docs/deprecations)) |
| Microsoft Azure OpenAI and Foundry | "All GA models provide a 60-day notification before retirement." Retirement dates at launch are at least 6 or 12 months out ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements)) |
| Microsoft Foundry, Fireworks pay-per-token models | A 15-day notice period ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/model-lifecycle-retirement)) |
| AWS Bedrock | "There are two Legacy periods: 6 months and 45 days." No automatic migration ([AWS](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html)) |
| Google Gemini API | Promises "advance notice" with no number. The page prints release and shutdown dates but no announcement date ([Google](https://ai.google.dev/gemini-api/docs/deprecations)) |
| OpenAI policy text | Not read in this pilot; the page read was the table ([OpenAI](https://developers.openai.com/api/docs/deprecations)) |
| Mistral | Not confirmed; page not reached |

## What is the typical notice before an AI model is retired?

In the 19 events **lowob** measured, two months is the floor and three months is typical, with a long tail to six. OpenAI's median was 92 days and Anthropic's was 62. Anthropic's recent retirements cluster right at its 60-day promise, while OpenAI's range is wider.

| | OpenAI | Anthropic |
|---|---|---|
| Events | 9 | 10 |
| Shortest notice | 54 days (a tier change, not a whole model) | 60 days |
| Longest notice | 184 days | 189 days |
| Median | 92 days | 62 days |
| Share with 90 days or more | 7 of 9 | 2 of 10 |


How to read it: the 54-day OpenAI item is the EU residency and fast tier for three GPT-5 models, which is a change to a tier. In a full run **lowob** would class it separately. Without it, OpenAI's shortest is 88 days, and that's a preview model.

## What does each provider promise in writing?

| Provider | Stated policy | Pilot practice |
|---|---|---|
| Anthropic | At least 60 days for publicly released models | 60 to 189 days, median 62 |
| Microsoft Azure OpenAI and Foundry | 60-day notice for GA models; retirement date at launch at least 6 or 12 months out | Not measured |
| AWS Bedrock | Legacy period of 6 months (most models) or 45 days | Not measured |
| Google Gemini API | "Advance notice", no number | Can't be computed |
| OpenAI | Policy text not read | 54 to 184 days, median 92 |
| Mistral | Not confirmed | Not measured |

One caveat to carry around: Azure says GA models have 60-day notice, but the same product line hosts Fireworks models on a 15-day notice. A headline of "Azure gives 60 days" needs that footnote.

## What notice did each provider actually give?

These are the events **lowob** measured. Days are the shutdown date minus the announce date, in calendar days, as printed on each provider's page.

**OpenAI** ([deprecations page](https://developers.openai.com/api/docs/deprecations)):

| Model | Notice | Shutdown | Days |
|---|---|---|---|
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
|---|---|---|---|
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

Method: an announce date must be printed on a provider page. **lowob** doesn't back-fill from news. Preview models get tracked separately from GA in a full run. "Notice date" means different things by provider: OpenAI's page prints a notice date and Anthropic's prints an announced date. **lowob** reports calendar days, not business days.

## Which models got the shortest notice?

In the pilot, the shortest were the OpenAI EU residency and fast tier change (54 days), the OpenAI preview gpt-5.5-cyber-preview (88 days), and Anthropic's claude-opus-4-5 and claude-3-haiku (60 days each). The Opus 4.5 notice is the one still running: retirement is January 22, 2027. Nothing here suggests any provider broke its stated policy. **lowob** reports the dates as printed.

## Do providers name a replacement, and is it the same price?

**lowob** hasn't collected that yet. The full run adds two fields, whether a replacement is named and whether it's priced the same. Until then, check each provider's deprecation page for the named replacement before you assume a drop-in swap. See [how to migrate off a deprecated model](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/).

## Why can't you compare Google's notice?

Because Google's deprecations page prints release and shutdown dates but no announcement date. Those sit in release notes, and **lowob** doesn't back-fill dates from news. Google's page does say it will "communicate the exact shutdown date to users with advance notice", but gives no number. **lowob**'s copy of the page was dated November 2, 2026.

## How much notice do you need to migrate a production system?

More than 60 days if you have evals to rerun, prompts to retune and sign-off to collect. **lowob** hasn't measured migration times, so that's a judgment, not a finding. Nothing in the data supports saying how long a migration takes.

## How should you plan around a 60-day window?

Treat 60 days as the budget and start on day one.

1. **Days 1 to 7:** inventory every place the model is called and pick the replacement.
2. **Days 8 to 30:** run your evals on the replacement and fix regressions.
3. **Days 31 to 50:** shadow traffic, then roll out in stages.
4. **Days 51 to 60:** cut over, keep a rollback, and confirm the old model has no callers.

Upcoming dates from the pages above: tts-1 on January 6, 2027; GPT-4o and GPT-4.1 on January 14; Claude Opus 4.5 on January 22; gpt-5.5-cyber-preview on February 1. See the [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) for the full list.

## What we'd do

1. Subscribe to the deprecation pages of every provider you call.
2. Put each retirement date in a calendar with a start-work date 60 days earlier.
3. Pin your model versions so a silent upgrade doesn't surprise you.
4. Keep a small eval set ready to rerun on any replacement.
5. Use the [model retirement playbook](https://lowob.com/research/model-retirement-playbook/) when a notice lands.

## Common questions

### How long before a model is retired will I be told?

It depends on the provider. Anthropic and Microsoft (GA models) state at least 60 days, AWS Bedrock states 6 months or 45 days, and Google gives no number.

### What is the minimum notice for Claude models?

Anthropic says at least 60 days for publicly released models. Its recent retirements cluster at 60 to 62 days.

### What happens when an Azure OpenAI model is retired?

Microsoft says GA models get a 60-day notification before retirement. Fireworks pay-per-token models on Foundry have a 15-day notice. Check the model's own lifecycle page.

### Does AWS Bedrock give more notice than OpenAI?

AWS states 6 months for most models, or 45 days. OpenAI's median in **lowob**'s pilot was 92 days. AWS's actual practice wasn't measured, so the two can't be compared.

### Are preview models retired faster?

In the pilot, one OpenAI preview had 88 days' notice. One example isn't a trend, and a full run would track previews separately.

## Sources

- [Anthropic model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations)
- [Microsoft Foundry OpenAI model retirements](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements)
- [Microsoft Foundry model lifecycle and retirement](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/model-lifecycle-retirement)
- [AWS Bedrock model lifecycle](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html)
- [Google Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations)
- Related on **lowob**: [AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/), [model retirement playbook](https://lowob.com/research/model-retirement-playbook/), [what is model deprecation](https://lowob.com/research/what-is-model-deprecation/), [how to migrate off a deprecated AI model](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/), [model retirements, Nov 2026 to Jan 2027](https://lowob.com/news/ai-model-retirements-nov-2026-jan-2027/), [model providers](https://lowob.com/synapse/stack/model-providers/), [**lowob** SYNAPSE](https://lowob.com/synapse/)

Want help planning a migration before the next notice lands? [Book **lowob** SYNAPSE](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [The Model Retirement Playbook: Switch Models Without Breaking Production](https://lowob.com/research/model-retirement-playbook/)
- [What Is a Model Deprecation, and How Do You Plan for One?](https://lowob.com/research/what-is-model-deprecation/)
- [How to migrate off a deprecated AI model without breaking production](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/)
- [Model Retirements Hit Between Nov 30 and Jan 22: OpenAI, Anthropic and Inception](https://lowob.com/news/ai-model-retirements-nov-2026-jan-2027/)
- [The Best AI Model Providers for 2027](https://lowob.com/synapse/stack/model-providers/)
- [Make your tools work together.](https://lowob.com/synapse/)
