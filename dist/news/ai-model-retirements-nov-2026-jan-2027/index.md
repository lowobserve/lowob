# Model Retirements Hit Between Nov 30 and Jan 22: OpenAI, Anthropic and Inception

Source: https://lowob.com/news/ai-model-retirements-nov-2026-jan-2027/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Event: 2026-11-28
Research checked: 2026-11-28

> Summary: OpenAI retires Agent Builder Nov 30 and GPT-5 and o3 Dec 11; Anthropic retires Claude Sonnet 4.5 Nov 30 and Opus 4.5 Jan 22; Inception's API stops Dec 28.

**IN SHORT:** OpenAI retires Agent Builder Nov 30 and GPT-5 and o3 Dec 11; Anthropic retires Claude Sonnet 4.5 Nov 30 and Opus 4.5 Jan 22; Inception's API stops Dec 28.

## What happened

Several retirements land over the next eight weeks. Retired means calls to that model ID stop working.

| Date | Vendor | What goes | Named replacement |
| --- | --- | --- | --- |
| Nov 30 | OpenAI | Agent Builder, reusable prompts; hosted Evals goes read-only | Promptfoo suggested for evals |
| Nov 30 | Anthropic | claude-sonnet-4-5 | Sonnet 5.5 |
| Dec 1 | OpenAI | gpt-image-1-mini, gpt-image-1.5, chatgpt-image-latest | |
| Dec 11 | OpenAI | GPT-5, 5 mini, 5 nano, 5 pro, o3 | GPT-6.1 Sol, GPT-6.1 Terra, GPT-6 Luna |
| Dec 28 | Inception | Mercury API and dashboard | none named |
| Jan 14 | OpenAI | dated GPT-4o and GPT-4.1 versions | |
| Jan 22 | Anthropic | Claude Opus 4.5 | Opus 5.5 |

## Why it matters

Every model you use will be retired, usually with weeks of notice. Our [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) tracks the dates. Teams that hard-code model names find out when production breaks.

## What we'd do

1. Search code and configs for each model ID this week.
2. Run your own prompts on the replacement; newer models change length, tone and price.
3. Export Inception logs and invoices before December 28.
4. Put a gateway in front of your models so the next retirement is a config change.

## Sources

- [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations)
- [Anthropic model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [Inception wind-down notice](https://docs.inceptionlabs.ai/support/wind-down)

*Checked November 28, 2026. Written by Chris Wells for **lowob** News Desk.*
