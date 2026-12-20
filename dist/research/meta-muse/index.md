# Meta Muse models: Wonder and Spark

Source: https://lowob.com/research/meta-muse/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Meta's Muse models: Muse Wonder ($4 in, $20 out per 1M tokens) and Muse Spark 1.3 ($1.25 / $4.25; $0.10 / $0.20 in Contributor mode). History and terms.

<section id="answer">

**Muse is Meta's family of AI models, offered through the Meta Model API as Muse Wonder (top tier) and Muse Spark (current version 1.3). They also power Meta's Muse personal agent, launched September 8, 2026.** Muse Wonder costs $4 in and $20 out per million tokens. Muse Spark costs $1.25 in and $4.25 out in Standard mode. In Contributor mode it costs $0.10 / $0.20, in exchange for letting Meta train on your prompts and outputs.

</section>

**IN SHORT:** Meta sells its Muse models through an API, with a cheap mode that trades your data for the discount. Standard mode keeps your content out of training, per Meta's pricing page. The prices below come from a stored copy of that page dated October 27, 2026, so confirm them before you budget.

## Key facts

| Fact | Detail |
|---|---|
| Maker | Meta |
| Muse Wonder price | $4 in / $20 out per 1M tokens; cached input $0.20 ([Meta API pricing, stored copy of October 27, 2026](https://dev.meta.ai/docs/pricing-rate-limits)) |
| Muse Spark 1.3 price, Standard | $1.25 in / $4.25 out; cached input $0.15 ([Meta API pricing, stored copy of October 27, 2026](https://dev.meta.ai/docs/pricing-rate-limits)) |
| Muse Spark 1.3 price, Contributor | $0.10 in / $0.20 out ([Meta API pricing, stored copy of October 27, 2026](https://dev.meta.ai/docs/pricing-rate-limits)) |
| Agent launch | September 8, 2026, US ([Meta Newsroom](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)) |
| Arena Text | Muse Wonder #5, 1,513, on December 17, 2026 ([Arena](https://arena.ai/leaderboard/text)) |
| Context window, max output, modalities | Not published on the Meta page **lowob** read; not confirmed as of December 20, 2026 |
| Model release dates | Not confirmed |

## What are Meta's Muse models?

They're the models behind two things: the Muse personal agent that Meta launched in the US on September 8, 2026 (powered by Muse Spark, which Meta called "Meta's most capable model to date"), and a paid API.

On the API you pick by model ID: `muse-wonder-1.0` or `muse-spark-1.3` (earlier 1.2 and 1.1 also exist), plus `-contributor` variants of each. Meta also sells Muse Image, Muse Voice Transcribe and SAM 3.1, and its API docs list Muse Spark Open and Muse Glimmer as open-weight, with no details on the pricing page. **lowob** hasn't read their licenses.

The name is shared with other Meta products, which causes mix-ups. The Muse agent app is a consumer product. Muse Code is a coding command-line tool sold by subscription. Meta One is a social-app subscription and includes no Muse agent allowance. **lowob**'s page on [Muse, Muse Code and Meta One](https://lowob.com/research/muse-vs-muse-code-vs-meta-one/) covers the subscriptions; this page covers the API models.

## How did Muse come about?

Muse is Meta's frontier model line after Llama. It runs the consumer agent and the paid API.

| Date | Milestone | Source |
|---|---|---|
| September 8, 2026 | Muse agent launches in the US, powered by Muse Spark | [Meta Newsroom](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/) |
| September 15, 2026 | Meta One subscription announced (a separate product) | Meta, via **lowob**'s [Muse page](https://lowob.com/research/muse-vs-muse-code-vs-meta-one/) |
| October 27, 2026 | Muse in Singapore | Meta Newsroom, via Meta's Muse post |
| December 7, 2026 | EU launch reported by the press | 9to5Mac, via **lowob**'s Muse page |
| December 17, 2026 | Muse Wonder #5 on Arena Text | [Arena](https://arena.ai/leaderboard/text) |

Meta's newsroom post was modified December 18, 2026. Wonder and Spark 1.3 are the API models today.

## What do they cost, and what is Contributor mode?

Contributor mode is Meta's lower-priced API mode, where you let Meta use "the prompts, code, files, and context you send, plus the model responses" to train future models. In Standard mode, Meta says your content "is not used to train Meta models". The Muse agent's training setting is on by default and can be switched off, per Meta's help pages as summarized on **lowob**'s Muse page.

One standard **lowob** task is 20,000 tokens in and 2,000 out with no caching. This is list-price arithmetic, not a measurement, and thinking tokens aren't counted.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Muse Wonder | $4 / $20 | $0.12 |
| Muse Spark 1.3, Standard | $1.25 / $4.25 | $0.034 |
| Muse Spark 1.3, Contributor | $0.10 / $0.20 | $0.0024 |
| Gemini 4 Carbon | $4 / $20 | $0.12 |

For scale, Claude Sonnet 5.5 at $2 / $10 costs $0.06 for the same task ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)). Muse prices aren't on the groundcontrol models list, and Meta's page showed no Batch price.

Visual: Muse Spark in Contributor mode costs about 14 times less than Standard on the same task

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Muse Wonder: $0.1200 [highlighted]
3. Muse Spark 1.3 (Standard): $0.0335 [highlighted]
4. Muse Spark 1.3 (Contributor): $0.0024
5. Gemini 4 Carbon: $0.1200
The Contributor discount is large, about 14 times cheaper than Standard on this task. It's also a data decision. A developer might prototype on Spark in Contributor mode on public text, then switch to Standard before any customer data goes in. A creator drafting 30 social captions would use Standard so the content isn't used for training. Before using the API on client data, check this:

```text
Before using Meta Model API on client data: confirm the model ID has no
-contributor suffix. Contributor mode grants Meta training use.
```

## How do they rank?

On Arena Text, Muse Wonder was #5 with 1,513 on December 17, 2026 ([Arena](https://arena.ai/leaderboard/text)). That's a crowd vote on which answer people prefer, not a test of accuracy. For other independent rankings see [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't copy its figures.

**Strongest at**
- **Chat preference (independent).** The Arena result above.
- **Low price in Contributor mode (fact).** $0.10 / $0.20, if you accept training use.

**Weakest at**
- **Published specs.** Meta's pricing page lists no context or output limits.
- **Everything else is not yet tested.** **lowob** read no maker benchmarks.

**Pick it when** you want strong chat-style output at mid prices (Spark), or you're prototyping on non-sensitive data in Contributor mode. **Skip it when** confidential data would go through Contributor mode, or you need published context and output limits.


Visual: Muse models connect to Contributor mode, the Muse agent, Muse Code and open-weight siblings

- The term: Meta Muse models (Muse Wonder and Muse Spark)
- Related: Contributor mode: cheaper; trains Meta's models
- Related: Muse agent: consumer product
- Related: Muse Code: coding CLI
- Related: Muse Spark Open: open-weight
- Related: Meta One: social subscription

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| Muse (Meta) | muse-wonder-1.0; muse-spark-1.3 | Meta | September 8, 2026 (agent launch) | Wonder 1.0; Spark 1.3 | Contributor mode, Muse Code, Meta One, open-weight model |

## How does **lowob** plan to test it?

Not yet tested. Five tasks from the groundcontrol skills library: humanize-ai-drafts, one-article-to-five-posts, fact-check-against-sources, social-calendar-month and research-a-prospect. Same input, same skill text, the maker's default effort. **lowob** scores accepted without edits, minutes of fixing and dollars per accepted output, three runs, median reported. Library pages are planned. Good pairings to try first: one-article-to-five-posts and social-calendar-month.

## What we'd do

1. Re-read Meta's API pricing page today. **lowob**'s is a stored copy from October 27, 2026.
2. Decide which of your data can go through Contributor mode, and which can't. Write it down.
3. Prototype in Contributor mode on non-sensitive text, then rerun the same prompts in Standard mode.
4. Ask Meta for context and output limits before you plan anything long.

## Common questions

### Does Meta train on Muse API data?

Not in Standard mode, per Meta's API pricing page. It does in Contributor mode.

### What is Contributor mode?

It's the lower-priced mode where you let Meta train future models on your prompts, files and the model's responses. Standard mode doesn't.

### How do Muse Wonder and Muse Spark rank?

Muse Wonder was #5 on Arena Text on December 17, 2026, with 1,513. **lowob** doesn't quote a second score from the same board.

### Are any Muse models open-weight?

Meta's API docs list Muse Spark Open and Muse Glimmer as open-weight. **lowob** hasn't read their licenses, so check before you use them.

## Sources

- [Meta Model API pricing and rate limits](https://dev.meta.ai/docs/pricing-rate-limits), stored copy dated October 27, 2026
- [Meta Newsroom: Introducing the Muse personal AI agent](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/), read December 20, 2026
- [Arena text leaderboard](https://arena.ai/leaderboard/text), December 17, 2026
- [Artificial Analysis](https://artificialanalysis.ai/)
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026
- Related: [Muse vs Muse Code vs Meta One](https://lowob.com/research/muse-vs-muse-code-vs-meta-one/), [Claude, ChatGPT, Grok and Muse plans](https://lowob.com/research/claude-vs-chatgpt-vs-grok-vs-muse-plans/), [open-weight models](https://lowob.com/research/what-is-an-open-weight-model/), [context windows](https://lowob.com/research/what-is-a-context-window/), [LLM gateways](https://lowob.com/research/what-is-an-llm-gateway/), [AI terms](https://lowob.com/research/ai-terms/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Muse vs Muse Code vs Meta One: Which Plan Is Which? (December 2026)](https://lowob.com/research/muse-vs-muse-code-vs-meta-one/)
- [Claude vs ChatGPT vs Grok vs Muse: What Each Plan Is and Who It's For (December 2026)](https://lowob.com/research/claude-vs-chatgpt-vs-grok-vs-muse-plans/)
- [Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
