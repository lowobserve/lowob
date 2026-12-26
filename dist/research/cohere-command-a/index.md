# Cohere Command A Plus and Command A

Source: https://lowob.com/research/cohere-command-a/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Cohere's Command A Plus is open under Apache 2.0, with 128K context, at $0.30 in and $1.50 out per 1M tokens on OpenRouter. Command A has 256K. Specs and hosts.

**Command A Plus is Cohere's newest and strongest Command model, and you can download it and run it yourself under the Apache 2.0 license, which allows commercial use.** Cohere released it on May 20, 2026. It reads text and images, takes in up to 128K tokens and writes up to 64K. Through OpenRouter it costs $0.30 per million input tokens and $1.50 per million output tokens. The older Command A is a text model with a bigger 256K context window (how much it can take in at once).

**IN SHORT:** Pick Command A Plus if your documents have to stay on servers you control, and skip it if you need a top-ranked reasoning model. Cohere is also merging with Germany's Aleph Alpha, so ask how that affects any long contract. **lowob** hasn't tested the model.

## Key facts

| Fact | Detail |
| --- | --- |
| Maker | Cohere (Toronto) |
| Plus model | `command-a-plus-05-2026`; 128K context, 64K output; text and images in, text out ([Cohere models](https://docs.cohere.com/docs/models)) |
| Plus license and size | Apache 2.0; 218B parameters in total, 25B active at a time ([Cohere](https://cohere.com/blog/command-a-plus)) |
| Hardware to run Plus yourself | At least one NVIDIA B200 or two H100 chips, using the most compressed version ([Cohere](https://cohere.com/blog/command-a-plus)) |
| Earlier model | `command-a-03-2025`; 256K context, 8K output; text ([Cohere models](https://docs.cohere.com/docs/models)) |
| Price on Cohere's site | No per-token price for the Command A models (stored copy of November 12, 2026) ([Cohere pricing](https://cohere.com/pricing)) |
| Price on OpenRouter | Command A Plus $0.30 in / $1.50 out per 1M tokens; Command A $2.50 / $10 ([OpenRouter](https://openrouter.ai/models/cohere/command-a-plus), read December 23, 2026) |
| Where to run it | Cohere API, Azure and OpenRouter for both; Command A also on Oracle Cloud and SageMaker. Bedrock lists Command A as "Coming Soon" and doesn't have Plus ([Cohere models](https://docs.cohere.com/docs/models)). Azure retires Command A on February 15, 2027 ([Microsoft](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/model-lifecycle-retirement)) |
| Deprecated | The March and April 2024 versions of Command R and R+, on September 15, 2025. The August 2024 versions are still listed as live ([Cohere models](https://docs.cohere.com/docs/models)) |
| Data retention | Not stated on the pages **lowob** read. Ask Cohere |

## What is Command A Plus?

It's one model that replaces four. Cohere says it beats every earlier Command model and folds Command A, Command A Reasoning, Command A Vision and Command A Translate into one ([Cohere](https://cohere.com/blog/command-a-plus)). It's built for searching and answering from your own documents, for agents, and for work in 48 languages, up from 23. What you give up is context, with 128K tokens in, half of Command A's 256K, though you get 64K out instead of 8K.

Don't confuse the model with the product. North is Cohere's agent platform, and it has custom pricing. Cohere also sells Embed v5 and Rerank v5, which find and sort the right documents before Command writes the answer.

## How did Command come about?

Cohere is a Toronto company that was founded in 2019 and builds models for businesses to run privately. The 2025 dates below come from the model IDs, so treat them as approximate.

| Date | Milestone | Source |
| --- | --- | --- |
| March 2025 (from the ID) | Command A | [Cohere models](https://docs.cohere.com/docs/models) |
| July and August 2025 (from the IDs) | Command A Vision, Reasoning and Translate | [Cohere models](https://docs.cohere.com/docs/models) |
| September 15, 2025 | The early 2024 Command R and R+ versions are deprecated | [Cohere models](https://docs.cohere.com/docs/models) |
| May 20, 2026 | Command A Plus, with open weights under Apache 2.0 | [Cohere](https://cohere.com/blog/command-a-plus) |
| September 16, 2026 | Cohere and Aleph Alpha sign a definitive agreement to combine | [The Next Web](https://thenextweb.com/news/cohere-aleph-alpha-definitive-agreement-transatlantic-sovereign-ai) |

Cohere and Aleph Alpha announced the plan on April 24, 2026 and signed on September 16, and the combined company will be called Cohere, with headquarters in Toronto and Berlin. In September it still needed final regulatory approval, and the companies expected to close before the end of 2026 ([The Next Web](https://thenextweb.com/news/cohere-aleph-alpha-definitive-agreement-transatlantic-sovereign-ai)). If you're about to sign a long contract, ask which company you're signing with and which models it will keep supporting.

## What does it cost?

On OpenRouter, Command A Plus is $0.30 per million input tokens and $1.50 per million output tokens, and Cohere is the only company serving it there ([OpenRouter](https://openrouter.ai/models/cohere/command-a-plus)). Cohere's own pricing page didn't show a per-token price in a stored copy from November 12, 2026, so if you're buying direct, confirm the rate. If you run it yourself there's no license fee, but you pay for the hardware.

Here's what one standard **lowob** task (20,000 tokens in, 2,000 out, no caching) costs at those prices. It's list-price arithmetic and not a measurement:

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| Command A Plus (OpenRouter) | $0.30 / $1.50 | $0.009 |
| Command A (OpenRouter) | $2.50 / $10 | $0.070 |
| Claude Sonnet 5.5 | $2 / $10 | $0.060 |
| Mistral Large 4 | $0.70 / $2.10 | $0.018 |

So the newer model costs about an eighth of the old one per task. Sonnet 5.5's price is from [Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing), and Sonnet 5.6 costs the same. Before a pilot, ask Cohere for three things: the direct price, how long it keeps your data, and the terms for a private deployment.

```
Ask Cohere for: per-token price, data retention, and private deployment
terms for command-a-plus-05-2026 before a pilot.
```

![Command A Plus costs about an eighth of Command A on the same task. Bars: Command A (OpenRouter) $0.070; Claude Sonnet 5.5 $0.060; Mistral Large 4 $0.018; Command A Plus (OpenRouter) $0.009.](https://lowob.com/assets/research/visuals/cohere-command-a-3.svg)

Command A Plus costs about an eighth of Command A on the same task

Text version of this visual

- Basis: one task = 20,000 input + 2,000 output tokens, list price, no caching, thinking tokens excluded.
- Command A (OpenRouter): $0.070
- Claude Sonnet 5.5: $0.060
- Mistral Large 4: $0.018
- Command A Plus (OpenRouter): $0.009

## Where can you run it?

You can run Command A Plus on the Cohere API, Azure and OpenRouter, or on your own servers using the weights on Hugging Face. Command A also runs on Oracle Cloud and SageMaker. If you use Command A on Azure, plan ahead, since [Microsoft's retirement schedule](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/model-lifecycle-retirement) lists it for retirement on February 15, 2027 and names Command A Plus as the replacement. If you set up Plus on Azure early, check which listing you're on too, because the same schedule gave the preview version a retirement date of October 16, 2026. As an example of where this fits, a legal team could run Command A Plus on its own servers, with Cohere Rerank, to search its contract library without sending contracts to an outside API.

## Where is it strong, and where is it weak?

**Strongest at** agent work and private deployment, going by Cohere's own numbers. It reports 85% on a telecom customer-service test (τ²-Bench), up from 37% for Command A Reasoning, and up to 63% faster output ([Cohere](https://cohere.com/blog/command-a-plus)), though those are the maker's claims.

**Weakest at** independent standing and context. No Cohere model was in the top 15 of [Arena's text board](https://arena.ai/leaderboard/text) on December 23, 2026, and its 128K context is small next to the roughly 1M that [Claude](https://platform.claude.com/docs/en/about-claude/models/overview), [GPT-6.2 Sol](https://lowob.com/research/gpt-6-2-sol/) and [Gemini 4 Carbon](https://lowob.com/research/gemini-4-carbon/) list. If you want another ranking to check, see [Artificial Analysis](https://artificialanalysis.ai/).

**Pick it when** you need the model on your own servers, or you already use Cohere Embed and Rerank for search. **Skip it when** you need the strongest reasoning, or you want to paste in very long files.

![Command A connects to North, Embed v5, Rerank v5 and the older Command R. The term Cohere Command A Plus and Command A sits in the middle, linked to Cohere North, Embed v5, Rerank v5 and Command R, whose early 2024 versions are deprecated.](https://lowob.com/assets/research/visuals/cohere-command-a-4.svg)

Command A connects to North, Embed v5, Rerank v5 and the older Command R

Text version of this visual

- The term: Cohere Command A Plus and Command A
- Related: Cohere North: agent platform
- Related: Embed v5: embeddings
- Related: Rerank v5: search ranking
- Related: Command R: early 2024 versions deprecated

## What lowob would do

1. Email Cohere for the direct price, data retention and private deployment terms, and ask what the Aleph Alpha merger changes.
2. Run ten of your own support questions through Command A Plus with your documents, and count the answers you'd send unedited.
3. Compare against a model with a published price on the same ten.
4. If you run Command A on Azure, pick its replacement before February 15, 2027. Microsoft names Command A Plus, but that takes 128K tokens where Command A takes 256K, so check your longest prompts first. Anything over 128K has to be cut down or moved to another model.

## Common questions

### How much does Command A Plus cost?

On OpenRouter it's $0.30 per million input tokens and $1.50 per million output tokens, as of December 23, 2026. Cohere's own pricing page (stored copy, November 12, 2026) doesn't list a per-token price. If you download it there's no license fee, but you pay for the hardware.

### Can you use Command A Plus commercially?

Yes. The weights are under Apache 2.0, a standard license that allows commercial use. This is general information, not legal advice.

### Is Command A on Bedrock?

Cohere's models page lists Command A on Bedrock as "Coming Soon" and Command A Plus as not available.

### Did Cohere merge with Aleph Alpha?

They signed a definitive agreement on September 16, 2026, after announcing the plan on April 24. At that point it still needed final regulatory approval, with closing expected before the end of 2026. **lowob** searched on December 23, 2026 and didn't find an announcement that it had closed, so check before you sign anything long.

### What is Command A's context window?

256K tokens, with 8K output. Command A Plus has 128K, with 64K output.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Send Cohere the three questions above, and while you wait for the answer, run ten of your own support questions. If you want it wired into the tools you already use, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-cohere-command-a) Starts with a free one-hour consultation.

## Sources

- [Cohere models](https://docs.cohere.com/docs/models), read December 23, 2026
- [Cohere, Command A Plus announcement](https://cohere.com/blog/command-a-plus), May 20, 2026
- [OpenRouter, Command A Plus](https://openrouter.ai/models/cohere/command-a-plus), read December 23, 2026
- [The Next Web, Cohere and Aleph Alpha agreement](https://thenextweb.com/news/cohere-aleph-alpha-definitive-agreement-transatlantic-sovereign-ai), September 2026
- [Cohere pricing](https://cohere.com/pricing), stored copy dated November 12, 2026
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026 (for Mistral Large 4)
- [Microsoft Foundry, model retirement schedule](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/model-lifecycle-retirement), read December 23, 2026
- Related: [context windows](https://lowob.com/research/what-is-a-context-window/), [AI terms](https://lowob.com/research/ai-terms/)

*Checked December 20, 2026, with Cohere's models page, Azure dates, OpenRouter prices and the Arena board checked again December 23. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Cohere Command A Plus and Command A. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/cohere-command-a/](https://lowob.com/research/cohere-command-a/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added a warning that Azure's named replacement for Command A has half its context window.
- December 23, 2026: Corrected the date Azure retires Command A to February 15, 2027, from Microsoft's own schedule, and rechecked Cohere's specs and the Arena ranking.
- December 20, 2026: First published.
