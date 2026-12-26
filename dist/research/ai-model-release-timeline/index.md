# Major AI model releases since 2022: 20 milestones, dated and sourced

Source: https://lowob.com/research/ai-model-release-timeline/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Twenty milestone AI model releases, from ChatGPT on November 30, 2022 to GPT-6.3 Astra on December 11, 2026, each dated and graded, plus yearly counts.

**An AI model release timeline is a dated list of when each major AI model became available, with a link to the maker's own record of the release.** This page lists 20 milestone releases, from ChatGPT on November 30, 2022 to GPT-6.3 Astra on December 11, 2026. The yearly counts come from a longer **lowob** list of 119 releases across 13 makers, which stops at December 14, 2026. Each date has a confidence grade, so you can see which ones were read from an announcement and which come from software or version records.

**IN SHORT:** Major AI models now come out about once a week, and **lowob** counted 12 releases in 2023 against 50 in 2026, up to December 14. Below you'll find 20 milestones, how each one was dated and the current flagships.

## Key facts

| Fact | Detail |
| --- | --- |
| Releases counted | 119, from 2022-11-30 to 2026-12-14 (**lowob** count, December 20, 2026). 20 are listed on this page |
| Makers | 13: OpenAI, Anthropic, Google, Meta, Mistral AI, DeepSeek, Alibaba (Qwen), SpaceX Super Intelligence (formerly xAI), Moonshot AI, Zhipu AI (Z.ai), MiniMax, Cohere and Microsoft ([SpaceX Super Intelligence news](https://spacexsi.com/news) for the naming) |
| Confidence | Across all 119: 48 high, 65 medium, 6 low. The 20 listed here are all high or medium |
| Releases by year | 2022: 1. 2023: 12. 2024: 23. 2025: 33. 2026: 50 (**lowob** count) |
| Newest OpenAI flagship | GPT-6.3 Astra, added to OpenAI's SDK on December 11, 2026 ([openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md)) |
| Newest Anthropic top tier | Claude Fable 5.2, added to Anthropic's SDK on November 9, 2026 ([anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md)) |
| Mirror image | Retirements are on the [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) |

## How do we date each release?

Four rules decide what goes in and how far you can trust each date.

1. **Primary records only.** Every row links to the maker: an announcement page, a model card, the maker's API changelog, or its official code library on GitHub (its SDK). No press articles.
2. **Confidence grades.** **High** means the date was read on the maker's announcement, model card, release notes or dated news page. **Medium** means it comes from a record that usually matches launch day: the maker's SDK or API changelog, a dated model ID such as `gpt-4o-2024-05-13`, a version tag, or the month in an arXiv paper's number. **Low** means the maker's page is known but the date wasn't read, so treat it as unverified. No low-grade date is listed here.
3. **"Major" means** a new flagship, a new tier, a new open-weight family, or a change that made news for buyers (context, price, modality). Minor snapshots are left out.
4. **Checked monthly,** along with the prices page. **lowob** adds rows, and it never edits a published date without a changelog note.

![How model release connects to the terms around it. The term model release sits in the middle, linked to snapshot, alias, preview, GA, deprecation, retirement, model card, open weights.](https://lowob.com/assets/research/visuals/ai-model-release-timeline-3.svg)

How model release connects to the terms around it

Text version of this visual

- The term: model release
- Related: snapshot
- Related: alias
- Related: preview
- Related: GA
- Related: deprecation
- Related: retirement
- Related: model card
- Related: open weights

## The 20 milestone releases

"Conf." is the confidence grade explained above. For what each current model costs, see the [prices page](https://lowob.com/research/ground-control/prices/).

| Date | Maker | Model | What was new | Source | Conf. |
| --- | --- | --- | --- | --- | --- |
| 2022-11-30 | OpenAI | ChatGPT | Public conversational model (GPT-3.5 series) | [OpenAI](https://openai.com/index/chatgpt/) | High |
| 2023-02-24 | Meta | LLaMA | Research-license weights; started the open-weight wave | [Meta](https://ai.meta.com/blog/large-language-model-llama-meta-ai/) | High |
| 2023-03 | OpenAI | GPT-4 | Image input; 8K and 32K variants | [openai-python model IDs](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/shared/chat_model.py) | Medium |
| 2023-05-11 | Anthropic | Claude 100K | Context window from 9K to 100K | [Anthropic](https://www.anthropic.com/news/100k-context-windows) | High |
| 2023-07-18 | Meta | Llama 2 | Commercial-use open weights | [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md) | High |
| 2023-09-27 | Mistral AI | Mistral 7B | Apache 2.0 open model | [Mistral](https://mistral.ai/news/announcing-mistral-7b) | High |
| 2023-11-06 | OpenAI | GPT-4 Turbo | 128K context; lower prices | [OpenAI DevDay](https://openai.com/index/new-models-and-developer-products-announced-at-devday/) | High |
| 2024-02-15 | Google | Gemini 1.5 Pro | 1M-token context (preview) | [Google](https://blog.google/technology/ai/google-gemini-next-generation-model-february-2024/) | High |
| 2024-03-04 | Anthropic | Claude 3 | New family with vision | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) | Medium |
| 2024-05-13 | OpenAI | GPT-4o | Text, image and audio in one model | [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md) | Medium |
| 2024-09-12 | OpenAI | o1-preview | First reasoning models | [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md) | Medium |
| 2025-01-20 | DeepSeek | DeepSeek-R1 | Open (MIT) reasoning model | [DeepSeek updates](https://api-docs.deepseek.com/updates) | High |
| 2025-04-05 | Meta | Llama 4 | 10M-token context (Scout) | [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md) | High |
| 2025-08-07 | OpenAI | GPT-5 | New flagship family | [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md) | Medium |
| 2025-08 | OpenAI | gpt-oss | Apache 2.0 open weights | [gpt-oss README](https://raw.githubusercontent.com/openai/gpt-oss/main/README.md) | Medium |
| 2026-08-12 | Alibaba | Qwen3.8-2.4T-A95B | 2.4T open-weight mixture-of-experts | [Qwen3.5 README](https://raw.githubusercontent.com/QwenLM/Qwen3.5/main/README.md) | High |
| 2026-10-12 | Meta | Muse Wonder | Meta's most capable models, for agentic tasks | [Meta](https://about.fb.com/news/2026/10/introducing-muse-wonder-models/) | High |
| 2026-11-09 | Anthropic | Claude Fable 5.2 | Current Anthropic top tier, 1M context | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) | Medium |
| 2026-11-18 | Google | Gemini 4 Neon | 1M context, $3 / $15 per million tokens | [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) | High |
| 2026-12-11 | OpenAI | GPT-6.3 Astra | Current OpenAI flagship, 1.05M context | [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md) | Medium |

## Why do models come out so fast?

1. **ChatGPT reset the race.** After November 2022, releases started landing months apart. In the table above, OpenAI's milestones from ChatGPT to o1-preview come roughly three to eight months after one another.
2. **Tiers multiplied.** Each maker now sells several tiers at once, so there are more releases. OpenAI has Astra, Sol, Terra and Luna, Anthropic has Fable, Opus, Sonnet and Haiku, and Google has Carbon, Neon, Hydrogen and Flash.
3. **Open weights became competitive.** Meta, Mistral, DeepSeek, Alibaba, Moonshot and Zhipu release on their own fast cycles. See [open-weight models, how we got here](https://lowob.com/research/open-weight-models-how-we-got-here/).
4. **Snapshots and retirements.** Makers now ship dated snapshots and retire old ones on a schedule, which keeps buyers moving. If you want the detail, see the [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) and [what model deprecation is](https://lowob.com/research/what-is-model-deprecation/).

## Where do releases stand on December 20, 2026?

Current flagships, by each maker's own record:

- GPT-6.3 Astra (2026-12-11)
- Claude Fable 5.2 (2026-11-09)
- Gemini 4 Neon (2026-11-18) and Gemini 4 Carbon (2026-11-10)
- Grok 4.7 (2026-09-21)
- Muse Wonder (2026-10-12)
- DeepSeek-V4-Pro (2026-08-13)
- Qwen4-Max (2026-11-16)

For current prices, see the [prices page](https://lowob.com/research/ground-control/prices/). As one headline figure, Claude Fable 5.2 and GPT-6.3 Astra both list at $8 input and $40 output per million tokens.

By **lowob**'s count there were 12 releases in 2023, 23 in 2024, 33 in 2025 and 50 in 2026. That's about four times as many in 2026 as in 2023, or roughly one a week.

There's also a naming note, because it affects search. xAI's site now redirects to SpaceX Super Intelligence (spacexsi.com, read December 20, 2026), so rows use "SpaceX Super Intelligence (formerly xAI)".

## What does it mean in practice?

Say a vendor's contract says "powered by GPT-5". This timeline shows GPT-5 arrived August 7, 2025, and the [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) shows it retired December 11, 2026, about 16 months later. The contract text is already out of date.

## What gets mixed up?

- **Release vs availability.** A model can be announced, in preview, generally available, or limited to approved organizations. Claude Mythos 5.2 and GPT-6 Rosalind are examples of the last kind.
- **Model vs snapshot.** `gpt-4o` is an alias. `gpt-4o-2024-05-13` is a fixed snapshot. See [what a model card is](https://lowob.com/research/what-is-a-model-card/).
- **Release date vs SDK date.** SDK dates (medium confidence) usually match launch day but can lag.

## What lowob would do

As a planning rule, **lowob** would expect a newer model to replace your main one within 6 to 12 months, and the old one to be switched off some time after that (GPT-5 lasted about 16 months). Build so that it doesn't hurt when it happens.

1. **Find your model ID** in code and contracts.
2. **Look it up twice.** Check its release row here and its retirement row on the calendar.
3. **Name the replacement** and test it on 20 real prompts.
4. **Change one setting, not ten call sites.** Keep the model ID in one place. If you're forced to move, [how to migrate off a deprecated AI model](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/) has the steps.

"Newest" isn't the same as "best for you", so test before you switch.

## Common questions

### When was ChatGPT released?

November 30, 2022, according to OpenAI's announcement.

### What is the newest OpenAI model?

GPT-6.3 Astra, added to OpenAI's SDK on December 11, 2026.

### What is the newest Claude model?

The newest are Claude Opus 5.6 and Claude Sonnet 5.6, released December 21, 2026, after **lowob**'s count of 119 stopped on December 14. The top tier is still Claude Fable 5.2 and Claude Mythos 5.2, added to Anthropic's SDK on November 9, 2026. Mythos is limited to approved organizations.

### What is the newest Gemini model?

Gemini 4 Neon, announced November 18, 2026. Gemini 4 Hydrogen (November 12) and Carbon (November 10) are also current.

### When was GPT-4 released?

March 2023. OpenAI's SDK lists the snapshot `gpt-4-0314`. GPT-4 Turbo followed on November 6, 2023 with a 128K context.

### When was Claude 3 released?

March 2024. Anthropic's SDK added image inputs on March 4, 2024 and Claude 3 Haiku on March 13, 2024. The Opus snapshot ID is `claude-3-opus-20240229`.

### When was Llama 4 released?

April 5, 2025, per Meta's llama-models repository, with Scout (10M context) and Maverick (1M).

### When was DeepSeek-R1 released?

January 20, 2025, per DeepSeek's API updates page.

### Who makes Grok now?

Grok's release page is operated by SpaceX Super Intelligence LLC (formerly xAI), per spacexsi.com on December 20, 2026.

### How often do new models come out?

**lowob** counted 50 major releases in 2026 up to December 14, which is about one a week.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

List the AI tools your team relies on, ask each vendor which model it runs on and look that model up on the [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/). Anything retiring in the next three months goes to the top of your test list.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-ai-model-release-timeline) Starts with a free one-hour consultation.

## Sources

- OpenAI: [ChatGPT](https://openai.com/index/chatgpt/), [DevDay](https://openai.com/index/new-models-and-developer-products-announced-at-devday/), [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md), [model IDs](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/shared/chat_model.py), [gpt-oss README](https://raw.githubusercontent.com/openai/gpt-oss/main/README.md)
- Anthropic: [100K context windows](https://www.anthropic.com/news/100k-context-windows), [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md)
- Google: [Gemini 1.5](https://blog.google/technology/ai/google-gemini-next-generation-model-february-2024/), [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/), [python-genai changelog](https://raw.githubusercontent.com/googleapis/python-genai/main/CHANGELOG.md)
- Meta: [LLaMA](https://ai.meta.com/blog/large-language-model-llama-meta-ai/), [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md), [Muse Wonder](https://about.fb.com/news/2026/10/introducing-muse-wonder-models/)
- [Mistral 7B](https://mistral.ai/news/announcing-mistral-7b)
- [DeepSeek API updates](https://api-docs.deepseek.com/updates)
- [Qwen3.5 README](https://raw.githubusercontent.com/QwenLM/Qwen3.5/main/README.md)
- [SpaceX Super Intelligence news](https://spacexsi.com/news)
- **lowob** pages: [prices](https://lowob.com/research/ground-control/prices/) and [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Major AI model releases since 2022: 20 milestones, dated and sourced. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/ai-model-release-timeline/](https://lowob.com/research/ai-model-release-timeline/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Noted that Claude Opus 5.6 and Sonnet 5.6 came out after the December 14 count, and labeled the 6 to 12 month replacement window as lowob's planning rule.
- December 20, 2026: First published.
