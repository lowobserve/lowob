# Model Retirements Hit Between Nov 30 and Jan 22: OpenAI, Anthropic and Inception

Source: https://lowob.com/news/ai-model-retirements-nov-2026-jan-2027/
Publisher: lowob (https://lowob.com)
Published: 2026-11-29 · Updated: 2026-12-13

> Summary: OpenAI retires Agent Builder Nov 30 and GPT-5 and o3 Dec 11 and stops new self-serve fine-tuning jobs Dec 15; Anthropic retires Claude Sonnet 4.5 Nov 30 and Opus 4.5 Jan 22; Inception's API stops Dec 28.

**IN SHORT:** OpenAI retires Agent Builder Nov 30 and GPT-5 and o3 Dec 11 and stops new self-serve fine-tuning jobs Dec 15; Anthropic retires Claude Sonnet 4.5 Nov 30 and Opus 4.5 Jan 22; Inception's API stops Dec 28.

![Steps: Search code and configs for each model ID this week.; Run your own prompts on the replacement; newer models change length, tone and price.; Export Inception logs and invoices before December 28.; Put a gateway in front of your models so the next retirement is a config change.](https://lowob.com/assets/news/visuals/ai-model-retirements-nov-2026-jan-2027-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the steps in this piece.* [Link to this chart](#figure-1)

## What happened

Several retirements land over the next eight weeks. Retired means calls to that model ID stop working.

| Date | Vendor | What goes | Named replacement |
|---|---|---|---|
| Nov 30 | OpenAI | Agent Builder, reusable prompts; hosted Evals goes read-only | Promptfoo suggested for evals |
| Nov 30 | Anthropic | claude-sonnet-4-5 | Sonnet 5.5 |
| Dec 1 | OpenAI | gpt-image-1-mini, gpt-image-1.5, chatgpt-image-latest | |
| Dec 11 | OpenAI | GPT-5, 5 mini, 5 nano, 5 pro, o3 | gpt-6.2-sol for GPT-5, 5 pro and o3; gpt-6.1-terra for 5 mini; gpt-6-luna for 5 nano |
| Dec 15 | OpenAI | Self-serve fine-tuning: no new jobs, and the dashboard Fine-tuning tab is removed (moved up from Jan 6, 2027) | none; existing fine-tuned models keep working until their base model retires |
| Dec 28 | Inception | Mercury API and dashboard | none named |
| Jan 14 | OpenAI | dated GPT-4o and GPT-4.1 versions | |
| Jan 22 | Anthropic | Claude Opus 4.5 | Opus 5.5 |

## Why it matters

Every model you use will be retired, usually with weeks of notice. The [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) tracks the dates. Teams that hard-code model names find out when production breaks.

## What **lowob** would do

1. Search code and configs for each model ID this week.
2. Run your own prompts on the replacement; newer models change length, tone and price.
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

*Checked November 28, 2026. Written by Chris Wells for **lowob** NEWSDESK.*

[All News](https://lowob.com/news/)

## Content List

1. [What happened](#what-happened)
2. [Why it matters](#why-it-matters)
3. [What **lowob** would do](#what-wed-do)
4. [Sources](#sources)
