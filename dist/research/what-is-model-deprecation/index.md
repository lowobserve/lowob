# What Is a Model Deprecation, and How Do You Plan for One?

Source: https://lowob.com/research/what-is-model-deprecation/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Revenue

> Summary: A deprecation is the notice; retirement is the day calls fail. What the terms mean, how much notice vendors are giving, and a routine to make the switch boring.

<section id="answer">

**A model deprecation is a vendor's notice that an AI model will stop being served on a set date; retirement is that date, after which API calls to the model fail.** Every hosted model you use will be retired, so the useful question is how quickly you can switch.

</section>

**IN SHORT:** Vendors are retiring models every few months, sometimes with only weeks of notice. Teams that hard-code model names find out when production breaks. Keep model names in one place, keep a test set, and treat each retirement as a routine release.

## Key facts

| | |
|---|---|
| Deprecation | Announcement of an end date; the model still works |
| Retirement (or shutdown) | Requests to that model ID fail |
| Recent notice periods | About 2 months (Claude Opus 4.5), about 5 weeks (Inception Mercury API) |
| Upcoming dates | OpenAI GPT-5 family and o3: Dec 11, 2026. Claude Opus 4.5: Jan 22, 2027 |
| Main risks | Broken calls, changed output, changed price |
| Main defense | One place for model names, a test set, a gateway |

![Key numbers: Announcement of an end date; the model still works; Requests to that model ID fail; About 2 months (Claude Opus 4.5), about 5 weeks (Inception Mercury API); OpenAI GPT-5 family and o3: Dec 11, 2026. Claude Opus 4.5: Jan 22, 2027](https://lowob.com/assets/research/visuals/what-is-model-deprecation-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## Why do vendors retire models?

Serving a model costs money in hardware and attention. When a newer model does the job better or cheaper, vendors move customers on so they can free that capacity. Sometimes a whole company changes course: Inception is shutting down its Mercury API on December 28, 2026, with no named replacement.

## What actually breaks?

- **Calls fail** when the model ID is gone.
- **Output shifts** when you swap in the replacement: longer or shorter answers, different formatting, a different tone. If anything downstream parses that output, it can break quietly.
- **Costs move.** The replacement may be priced differently per token, and may use more or fewer tokens for the same task.
- **Evals go stale.** Thresholds you set on the old model may not hold.

See the dated list in the [AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/).

## What **lowob** would do

1. Keep every model name in one config file or behind a gateway. Never in scattered code.
2. Keep a golden dataset: 50 to 200 real inputs with known-good outputs.
3. Subscribe to each vendor's deprecation page and put retirement dates in a calendar the day they're announced.
4. On notice, run the test set on the replacement, compare quality, length, latency and cost per task.
5. Switch behind a flag, watch for a week, then remove the old name.

The full routine is in [the model retirement playbook](https://lowob.com/research/model-retirement-playbook/).

## Common questions

### What's the difference between deprecated and retired?

Deprecated means the vendor has announced an end date and you should move. Retired means the date has passed and requests to that model ID fail.

### How much notice do vendors give?

It varies. Anthropic deprecated Claude Opus 4.5 on November 23, 2026 with retirement on January 22, 2027, about two months. Inception gave about five weeks before its API shut down entirely.

### Will the replacement model behave the same?

Rarely exactly. Newer models often change output length, tone, formatting and price. Test on your own prompts before switching.

### Can I keep using a model after it's retired?

Not through the vendor's API. Some models stay available through cloud marketplaces for longer, and open-weight models you host yourself never retire, but you take on the hosting.

### What's the cheapest protection?

A gateway or a single config file that holds model names, plus a small test set you can run in an afternoon.

In this series · Model retirement

- [AI Model Retirement Calendar](https://lowob.com/research/ai-model-retirement-calendar/) Calendar hub
- [The Model Retirement Playbook](https://lowob.com/research/model-retirement-playbook/) Migration playbook

## Next move

Search your code for every model ID you call today. If you find more than one place, consolidate this week.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations)
- [Anthropic model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [Inception wind-down notice](https://docs.inceptionlabs.ai/support/wind-down)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
