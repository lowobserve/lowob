# Mistral Large 4 and Mistral Small 4

Source: https://lowob.com/research/mistral-large-4-and-small-4/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Mistral Large 4 (v26.10, 1M context, $0.70 in, $2.10 out) and Small 4 (Apache 2.0, $0.15 / $0.60) are open-weight models. History and fit.

<section id="answer">

**Mistral Large 4 is Mistral AI's most capable model, an open-weight mixture-of-experts model (version 26.10) for agentic coding and cybersecurity. Mistral Small 4 (version 26.03) is its efficient hybrid model, released under Apache 2.0.** Large 4 has about 1,050 billion total and 52 billion active parameters and a 1 million token context window. It costs $0.70 in and $2.10 out per million tokens, under the Mistral Ecosystem Open Weight License. Small 4 has 119 billion total and 6.5 billion active parameters and a 256K context window. It costs $0.15 in and $0.60 out, and it unifies Mistral's instruct, reasoning (Magistral) and coding (Devstral) models.

</section>

**IN SHORT:** These are AI models from France that you can also download and run yourself. The big one, Large 4, is cheap on output tokens. Small 4 is the efficient one, with the more permissive license. One catch on the family: Codestral 25.08 retires on December 31, 2026.

## Key facts

| Fact | Detail |
|---|---|
| Version and license, Large 4 | v26.10; Mistral Ecosystem Open Weight License ([Mistral docs](https://docs.mistral.ai/models/mistral-large-4-0)) |
| Size, Large 4 | About 1,050B total parameters, 52B active, plus a 1.6B vision encoder ([Mistral docs](https://docs.mistral.ai/models/mistral-large-4-0)) |
| Price, Large 4 | $0.70 in / $2.10 out per 1M tokens; cached input $0.07 ([Mistral docs](https://docs.mistral.ai/models/mistral-large-4-0), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Context, Large 4 | 1M tokens ([Mistral docs](https://docs.mistral.ai/models/mistral-large-4-0)) |
| Version and license, Small 4 | v26.03; weights on Hugging Face under Apache 2.0 ([Mistral model card](https://docs.mistral.ai/models/model-cards/mistral-small-4-0-26-03)) |
| Size and context, Small 4 | 119B total, 6.5B active; 256K context ([Mistral model card](https://docs.mistral.ai/models/model-cards/mistral-small-4-0-26-03)) |
| Price, Small 4 | $0.15 in / $0.60 out per 1M tokens ([Mistral model card](https://docs.mistral.ai/models/model-cards/mistral-small-4-0-26-03), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| API model IDs | mistral-large-4-0 (mistral-large); mistral-small-4-0-26-03 (mistral-small-latest) |
| Input types | Text, image, audio and file in, per Mistral's cards. The output list on the cards is worded unusually, so **lowob** treats it as unconfirmed |
| Release dates | Small 4: March 2026. Large 4: October 2026, exact date not confirmed |
| Max output, knowledge cutoff, data retention, Batch | Not stated or not read as of December 20, 2026 |
| Codestral | Codestral 25.08 deprecated November 30, 2026; retires December 31, 2026 ([Mistral models overview](https://docs.mistral.ai/getting-started/models/models_overview/)) |

## What are Mistral Large 4 and Small 4?

Mistral AI is a French company that publishes open-weight models, meaning you can download the model files and run them yourself. Both of these are that. The bigger model is a mixture-of-experts model: a design where only part of the network, 52 billion of its 1,050 billion parameters here, works on each token. The smaller one uses the same idea at a smaller scale, with 6.5 billion of 119 billion active.

The smaller model folds Mistral's separate instruct, reasoning (Magistral) and coding (Devstral) models into one. Its bigger sibling is aimed at agentic coding and cybersecurity.

Two clarifications. "Open weights" isn't "open source": Large 4's license is Mistral's own, not Apache 2.0 or another OSI license, while Small 4's weights are Apache 2.0. **lowob**'s [open-weight explainer](https://lowob.com/research/what-is-an-open-weight-model/) covers the difference. And Ministral 3, Mistral's small edge models at 3B, 8B and 14B, is a different line. Mistral's docs also list newer open-weight Mistral 5 Nano, Mistral 5 Flash and Clipstral, which this page doesn't profile.

A plain example: a healthcare startup in Germany runs Small 4 on its own GPUs, about 60 GB at fp4 per Mistral's card, to keep patient notes on its own premises.

Visual: Mistral Large 4 and Small 4 are open-weight models with Codestral retiring

- The term: Mistral Large 4 and Mistral Small 4
- Related: Open-weight model: both are
- Related: Mixture of experts: architecture
- Related: Ministral 3: edge tier
- Related: Codestral: retiring Dec 31, 2026
- Related: Mistral 5 Flash and Nano: newer open models

## How did Mistral come about?

Mistral offers open-weight European models that companies can self-host, which matters when data residency (where your data physically sits) is a requirement. **lowob** couldn't verify Mistral's founding or its first model in this pass, so the history below starts where **lowob**'s sources start.

| Date | Milestone | Source |
|---|---|---|
| March 2026 | Mistral Small 4 (26.03) unifies instruct, reasoning and coding | [Mistral Small 4 card](https://docs.mistral.ai/models/model-cards/mistral-small-4-0-26-03) |
| July 31, 2026 | Devstral 2 and Magistral 1.2 retire | [Mistral models overview](https://docs.mistral.ai/getting-started/models/models_overview/) |
| October 2026 | Mistral Large 4 (26.10) | [Mistral Large 4 card](https://docs.mistral.ai/models/mistral-large-4-0) |
| October 31, 2026 | Mistral Medium 3.5 deprecated (retires April 30, 2027) | [Mistral models overview](https://docs.mistral.ai/getting-started/models/models_overview/) |
| December 31, 2026 | Codestral 25.08 retires | [Mistral models overview](https://docs.mistral.ai/getting-started/models/models_overview/) |

Both models are current. If you still call Codestral, plan the move now, and track other dates on **lowob**'s [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/).

## What do they cost?

Mistral Large 4 costs $0.70 per million input tokens and $2.10 per million output tokens, with cached input at $0.07. Small 4 costs $0.15 in and $0.60 out. Batch pricing isn't stated for Large 4.

Standard **lowob** task: 20,000 input and 2,000 output tokens, standard rates, no caching, thinking tokens not counted. List-price arithmetic, not a measurement. OpenAI prices confirmed December 20, 2026.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Mistral Large 4 | $0.70 / $2.10 | $0.018 |
| Mistral Small 4 | $0.15 / $0.60 | $0.0042 |
| DeepSeek V4 Pro (peak) | $1.32 / $3.96 | $0.034 |
| GPT-6 Luna | $0.10 / $0.50 | $0.0030 |

Visual: One standard task costs $0.018 on Large 4 and $0.0042 on Small 4

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Mistral Large 4: $0.0182 [highlighted]
3. Mistral Small 4: $0.0042 [highlighted]
4. DeepSeek V4 Pro (peak): $0.0343
5. GPT-6 Luna: $0.0030
The $2.10 output price of Large 4 is the lowest output price among flagship-class models on the groundcontrol list. That helps on long generations. At $0.15 / $0.60, Small 4 sits near Luna on price, so if you don't need self-hosting, compare Small 4 against Luna on your own tasks before choosing.

## Can you self-host them, and under what license?

Yes for both, with different strings attached. The weights of Small 4 are on Hugging Face under Apache 2.0, a permissive license. Large 4 is open-weight under the Mistral Ecosystem Open Weight License, so read the terms before commercial use. **lowob** hasn't reviewed that license in detail; this is general information, not legal advice.

Hardware, from Mistral's card: Small 4 needs about 238 GB of GPU memory at bf16 and about 60 GB at fp4. Large 4 has about 1,050 billion parameters in total, so plan for multiple GPUs. **lowob** hasn't tested either on hardware.

## What are they best and worst at?

**Strongest at**

- **Open-weight leader in some fields (Mistral's claim).** Mistral calls Large 4 "state-of-the-art among open-weight models on cybersecurity, finance, and manufacturing", and cites support for 160+ languages.
- **Output price (fact).** See above.

**Weakest at**

- **Independent rank.** Neither model is in the visible top 15 on Arena's boards ([Arena](https://arena.ai/leaderboard)). For a third-party capability view, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't republish its figures. Mistral's claim above is about open-weight models, not about all models.

**lowob**'s planned tests are **not yet run**: summarize-contract-key-terms (European languages), triage-support-tickets, fact-check-against-sources, extract-numbers-from-a-report and write-in-brand-voice (multilingual voice). Same input, same skill text, default effort, three runs, median reported.


| Pick them when | Skip them when |
|---|---|
| You need open weights you can self-host | You need frontier-level reasoning: test against closed models first |
| EU data residency matters | You call Codestral, which retires December 31, 2026 |
| You want a low output price on long generations | |

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| Mistral Large 4; Mistral Small 4 | mistral-large-4-0; mistral-small-4-0-26-03 | Mistral AI | Small 4: March 2026; Large 4: October 2026 | 26.10; 26.03 | open-weight model, mixture of experts, Ministral 3, Codestral, Mistral 5 |

## What we'd do

1. If you call Codestral, pick a replacement and test it before December 31, 2026.
2. If data must stay on your premises, size Small 4 first: about 60 GB of GPU memory at fp4.
3. Run 20 real prompts on Small 4 and on a closed small model like Luna. Mark outputs accept or edit.
4. Read the Large 4 license with whoever signs your contracts.
5. Get Mistral's data-retention terms in writing, since **lowob** couldn't read them.

## Common questions

### What license is Mistral Small 4 under?

Apache 2.0, per Mistral's model card.

### Is Mistral Large 4 open source?

It's open-weight under the Mistral Ecosystem Open Weight License. That license isn't Apache 2.0, and it isn't an OSI license, so "open source" isn't the right label.

### How big is Mistral Large 4?

About 1,050 billion total parameters with 52 billion active, plus a 1.6 billion parameter vision encoder, per Mistral.

### Is Codestral still available?

Mistral lists Codestral 25.08 as deprecated on November 30, 2026, with retirement on December 31, 2026.

## Sources

- [Mistral Large 4 model card](https://docs.mistral.ai/models/mistral-large-4-0)
- [Mistral Small 4 model card](https://docs.mistral.ai/models/model-cards/mistral-small-4-0-26-03)
- [Mistral models overview](https://docs.mistral.ai/getting-started/models/models_overview/)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Arena leaderboard](https://arena.ai/leaderboard)
- [Artificial Analysis](https://artificialanalysis.ai/) (linked, figures not republished)
- Related on **lowob**: [Mistral tool profile](https://lowob.com/synapse/tools/mistral/), [what is an open-weight model](https://lowob.com/research/what-is-an-open-weight-model/), [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Mistral Review (2027)](https://lowob.com/synapse/tools/mistral/)
- [Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
