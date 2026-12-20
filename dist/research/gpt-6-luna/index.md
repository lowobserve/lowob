# GPT-6 Luna

Source: https://lowob.com/research/gpt-6-luna/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: GPT-6 Luna is OpenAI's cheapest current model (Sept 22, 2026): $0.10 in, $0.50 out per 1M tokens, 1.05M context. Dated facts and fit.

<section id="answer">

**GPT-6 Luna is OpenAI's most efficient large language model, released on September 22, 2026, for focused, high-volume tasks at $0.10 per million input tokens and $0.50 per million output tokens.** It has a 1.05 million token context window and 128,000 output tokens, and it reads text and images. Its price was cut 50% from GPT-5.6 Luna's promotional rate, and cached input gets a 90% discount.

</section>

**IN SHORT:** Luna is the cheapest model OpenAI currently sells. It's built for millions of small, repetitive jobs like tagging, sorting and short rewrites, not for hard reasoning. OpenAI also names it as the replacement for older GPT-4o, GPT-4.1 and nano snapshots that retire in 2027.

## Key facts

| Fact | Detail |
|---|---|
| Maker and ID | OpenAI; API model ID gpt-6-luna ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Release date | September 22, 2026, a press date. OpenAI's own page carries none ([TechCrunch](https://techcrunch.com/2026/09/22/openai-launches-gpt-6-sol-and-luna/)) |
| Price | $0.10 in / $0.50 out per 1M tokens up to 272K input; $0.20 / $0.75 above ([OpenAI pricing](https://developers.openai.com/api/docs/pricing), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Cached and batch | Cached input $0.01; Batch $0.05 / $0.25 ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Context and output | 1.05M tokens in, 128K out; text and image in, text out ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Knowledge cutoff | May 18, 2026 ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| OpenAI's description | "Our most efficient model for focused, high-volume tasks" ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Where to run it | OpenAI API, ChatGPT and Codex; OpenAI's launch page says Free and Go users get Luna in the desktop app ([OpenAI launch page](https://openai.com/index/introducing-gpt-6-sol-and-luna)). Azure is not confirmed as of December 20, 2026 |
| Maker benchmark | DeepSWE v1.1: 66.6% at max effort ([OpenAI launch page](https://openai.com/index/introducing-gpt-6-sol-and-luna)) |

## What is GPT-6 Luna?

Luna is OpenAI's budget tier. It's meant for work where each call is small and simple but you make an enormous number of them: sorting support tickets, tagging listings, writing short product descriptions, pulling a field out of a form.

It's the latest in a line. GPT-5.6 Luna came before it, and GPT-6 Luna costs less. It also sits one step below GPT-6.1 Terra, which costs ten times as much per token and adds stronger visual reasoning. There's no 6.x Luna as of December 20, 2026.

A plain example: an online store writes 5,000 meta descriptions with Luna, then spot-checks 50 of them. Assume each call uses 500 input tokens and 100 output tokens (**lowob**'s assumption, not a measurement). That's 2.5 million input tokens and 0.5 million output tokens, or $0.25 plus $0.25. Fifty cents of tokens for the lot.

## How did Luna come about?

OpenAI released GPT-6 Luna together with its Sol model on September 22, 2026, about three weeks after GPT-6 Astra. The problem it solves is cost: Luna is the cheap tier for focused, repetitive work, and OpenAI points it at the jobs older mini and nano-class models used to do.

| Date | Milestone | Source |
|---|---|---|
| Before September 2026 (date not confirmed) | GPT-5.6 Luna, the predecessor | [OpenAI launch page](https://openai.com/index/introducing-gpt-6-sol-and-luna) |
| September 22, 2026 | GPT-6 Luna launches at $0.10 / $0.50 | [OpenAI launch page](https://openai.com/index/introducing-gpt-6-sol-and-luna); [TechCrunch](https://techcrunch.com/2026/09/22/openai-launches-gpt-6-sol-and-luna/) (date) |
| January 14, 2027 (scheduled) | Dated GPT-4o and GPT-4.1 versions retire; GPT-6 Luna is the named replacement | OpenAI deprecations, via the **lowob** [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) |
| April 1, 2027 (scheduled) | gpt-5.4-nano retires; gpt-6-luna replaces it | OpenAI deprecations, via the **lowob** [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) |

Today it's OpenAI's recommended model for cost-sensitive, high-volume work. The launch date comes from press coverage, because OpenAI's own page doesn't print one.

## What does GPT-6 Luna cost?

Luna costs $0.10 per million input tokens and $0.50 per million output tokens, for prompts up to 272,000 tokens. Past that, it's $0.20 in and $0.75 out. Cached input is $0.01, and Batch is $0.05 in and $0.25 out.

Same standard task as **lowob**'s other model pages: 20,000 input and 2,000 output tokens, standard rates, no caching, thinking tokens not counted. List-price arithmetic only.

| Model | In / out per 1M | One standard task |
|---|---|---|
| GPT-6 Luna | $0.10 / $0.50 | $0.0030 |
| Claude Haiku 5.5 | $0.10 / $0.50 (prompts up to 100K tokens) | $0.0030 |
| Gemini 3.1 Flash-Lite | $0.25 / $1.50 | $0.0080 |
| DeepSeek Flash (peak) | $0.30 / $1.20 | $0.0084 |

Visual: One standard task costs $0.0030 on Luna, the same as Claude Haiku 5.5

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. GPT-6 Luna: $0.0030 [highlighted]
3. Claude Haiku 5.5: $0.0030
4. Gemini 3.1 Flash-Lite: $0.0080
5. DeepSeek Flash (peak): $0.0084
Luna ties Claude Haiku 5.5's short-prompt tier for the lowest standard price on the groundcontrol list. Haiku's rate holds up to 100,000-token prompts, while Luna's holds to 272,000, so a long-document job favors Luna on price alone. Prices confirmed December 20, 2026 on [Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing).

## What is it best and worst at?

**Strongest at**

- **Cheap, focused work (OpenAI's claim).** OpenAI reports 66.6% on DeepSWE v1.1 at max effort. It says that's comparable to its Opus 5 and Fable 5 comparison points at medium effort, at 93% and 96% less cost per task.
- **Price (fact).** It's tied for the lowest standard token price on the groundcontrol list.

**Weakest at**

- **Overall capability.** Independent indexes put it below larger models. See the current ranking on [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't republish its figures.
- **Chat preference.** It wasn't in the visible top 15 of Arena's text board on December 17, 2026 ([Arena](https://arena.ai/leaderboard/text)).

**Not yet tested by lowob.** The planned five tasks, none run yet: triage-support-tickets, code-open-text-responses, clean-crm-records, fact-check-against-sources and write-meta-titles-descriptions. Each gets the same input, the same skill text, default effort and no extra system prompt. Results will be reported as accepted-without-edits, minutes of human fixing and dollars per accepted output, median of three runs.

## Luna vs Haiku 5.5 vs Flash-Lite: which cheap model?

On price, Luna and Haiku 5.5 are identical for short prompts, and Gemini 3.1 Flash-Lite costs about two and a half times as much. On quality for your task, nobody knows until you test, and that includes **lowob**.

| Pick Luna when | Skip Luna when |
|---|---|
| You make millions of short, focused calls | The work needs complex reasoning or long agent runs |
| You're replacing GPT-4o, GPT-4.1 or nano-class models before they retire | Your prompts run past 272K tokens, where the rate rises |

If you're on a retiring snapshot, don't just swap the name. Take 100 real prompts, run them on `gpt-6-luna`, and compare accepted outputs, not tokens. The step-by-step is in [how to migrate off a deprecated AI model](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/).

Visual: GPT-6 Luna is the budget tier and the named replacement for retiring snapshots

- The term: GPT-6 Luna
- Related: Small language model: budget tier
- Related: Batch API: half price
- Related: Claude Haiku 5.5: rival
- Related: GPT-6.1 Terra: next tier up
- Related: Model deprecation: replaces GPT-4o and 4.1 snapshots

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| GPT-6 Luna | gpt-6-luna; Luna | OpenAI | September 22, 2026 | 6 | small language model, Claude Haiku 5.5, Batch API, GPT-6.1 Terra |

Not to be confused with GPT-5.6 Luna, its predecessor.

## What we'd do

1. List every place you call gpt-4o, gpt-4.1 or gpt-5.4-nano. Retirement dates are January 14, 2027 and April 1, 2027.
2. Pull 100 real prompts from each place.
3. Run them on Luna and on Haiku 5.5, and mark each output accept or edit.
4. Price the accepted outputs from your own bill. A model that costs less per token but needs more fixing can cost more per accepted answer.
5. Put the model name in a setting, so the next swap takes minutes.

## Common questions

### What is GPT-6 Luna's knowledge cutoff?

May 18, 2026, according to OpenAI's models page.

### Does GPT-6 Luna read images?

Yes. OpenAI lists text and image input and text output.

### How much does GPT-6 Luna cost?

$0.10 per million input tokens, $0.01 cached and $0.50 per million output tokens, up to 272K input. Batch costs $0.05 / $0.25.

### Is GPT-6 Luna free in ChatGPT?

OpenAI's launch page says Free and Go users get Luna in the desktop app. API use is paid.

### What did GPT-6 Luna replace?

GPT-5.6 Luna. OpenAI also names it as the replacement for dated GPT-4o and GPT-4.1 versions (retiring January 14, 2027) and gpt-5.4-nano (April 1, 2027).

## Sources

- [OpenAI: Introducing GPT-6 Sol and Luna](https://openai.com/index/introducing-gpt-6-sol-and-luna)
- [TechCrunch: OpenAI launches GPT-6 Sol and Luna](https://techcrunch.com/2026/09/22/openai-launches-gpt-6-sol-and-luna/)
- [OpenAI API models](https://developers.openai.com/api/docs/models)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/) (linked, figures not republished)
- Related on **lowob**: [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/), [what is a small language model](https://lowob.com/research/what-is-a-small-language-model/), [OpenAI tool profile](https://lowob.com/synapse/tools/openai/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [OpenAI Review (2027)](https://lowob.com/synapse/tools/openai/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [How to migrate off a deprecated AI model without breaking production](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/)
- [What Is a Small Language Model?](https://lowob.com/research/what-is-a-small-language-model/)
- [What Is Prompt Caching?](https://lowob.com/research/what-is-prompt-caching/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
