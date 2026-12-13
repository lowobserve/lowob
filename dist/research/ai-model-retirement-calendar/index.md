# AI Model Retirement Calendar: Every Announced Deprecation Date in One Place

Source: https://lowob.com/research/ai-model-retirement-calendar/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Revenue
Research checked: 2026-11-28

> Summary: Announced retirement dates for OpenAI, Anthropic and other model APIs, with the named replacement and the source for each. Updated weekly.

<section id="answer">

**This calendar lists every announced AI model retirement we track, the replacement the vendor names, and the source.** After a retirement date, API calls to that model ID fail. Next up: OpenAI's first wave on November 30, 2026 and the GPT-5 family and o3 on December 11.

</section>

**IN SHORT:** Six retirement dates fall between November 30, 2026 and January 22, 2027 across OpenAI, Anthropic and Inception. Search your code for these model IDs now and test the replacements on real prompts before the date.

## Upcoming retirements

| Date | Vendor | What's retired | Named replacement | Source |
| --- | --- | --- | --- | --- |
| 2026-11-30 | OpenAI | Agent Builder; reusable prompts (/v1/prompts); hosted Evals goes read-only | Promptfoo suggested for evals | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2026-11-30 | Anthropic | claude-sonnet-4-5 | Claude Sonnet 5.5 | [Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| 2026-12-01 | OpenAI | gpt-image-1-mini, gpt-image-1.5, chatgpt-image-latest | Not stated in our source | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2026-12-11 | OpenAI | GPT-5, GPT-5 mini, GPT-5 nano, GPT-5 pro, o3 | GPT-6.1 Sol, GPT-6.1 Terra, GPT-6 Luna | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2026-12-28 | Inception | Mercury API and dashboard (whole service) | None named | [Inception](https://docs.inceptionlabs.ai/support/wind-down) |
| 2027-01-14 | OpenAI | Dated GPT-4o and GPT-4.1 versions | Not stated in our source | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 2027-01-22 | Anthropic | Claude Opus 4.5 (deprecated Nov 23, 2026) | Claude Opus 5.5 | [Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations) |

All rows checked November 28, 2026. Vendors can change dates; their page wins.

## How to use this page

- **Engineers:** search configs for each model ID; test replacements on your own prompts.
- **Product and finance:** reprice tasks on the replacement model; cost per task can move either way.
- **Agents:** read `/data/model-retirements.json`. Each record has `vendor`, `model_id`, `deprecated`, `retires`, `replacement`, `source_url` and `last_checked`.

## What we'd do

1. Put every date above in your team calendar today, or subscribe to `/data/model-retirements.ics`.
2. Run the [model retirement playbook](https://lowob.com/research/model-retirement-playbook/) for anything due before January.
3. Export logs and invoices from any vendor that's shutting down entirely, before the date.

## Common questions

**How often is this calendar updated?**
Weekly, and the same day a major vendor announces a retirement. Each row shows its source and the date we checked it.

**Can I subscribe to it?**
Yes. The same data is published as JSON at /data/model-retirements.json and as a calendar feed at /data/model-retirements.ics.

**Why isn't my vendor listed?**
We list vendors whose deprecation pages we can read and verify. Tell us through the Ground Control form and we'll add it.

**What does 'read-only' mean for hosted Evals?**
You can still view past results but can't create or run new evals.

## Changelog

- 2026-11-28: Page created with seven entries.

## Sources

- [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations)
- [Anthropic model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [Inception wind-down notice](https://docs.inceptionlabs.ai/support/wind-down)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Files

- [Model retirement data (JSON)](https://lowob.com/data/model-retirements.json)
- [Model retirement calendar (.ics)](https://lowob.com/data/model-retirements.ics)
