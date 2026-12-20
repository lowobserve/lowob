# Cohere Command A Plus and Command A

Source: https://lowob.com/research/cohere-command-a/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Cohere's Command A Plus (05-2026, 128K context, 64K output) and Command A (256K context) are its enterprise models. Specs, hosts and unconfirmed prices.

<section id="answer">

**Command A Plus is Cohere's newest Command-family large language model (model ID command-a-plus-05-2026), with a 128K token context and 64K token output, taking text and images. Command A (command-a-03-2025) is its earlier 256K-context model.** Cohere's pricing page doesn't list per-token prices for the Command A models. North, Cohere's enterprise agent platform, is custom-priced. The models run on the Cohere API, Azure and OpenRouter. Command A is also on Oracle Cloud.

</section>

**IN SHORT:** Command A is Cohere's family of models for businesses that want private or regulated deployments. The catch is price: Cohere doesn't publish a per-token rate for them on its pricing page, so you'll need a quote. **lowob** hasn't tested it, and **lowob** has no independent results to show.

## Key facts

| Fact | Detail |
|---|---|
| Maker | Cohere (Toronto) |
| Plus model | `command-a-plus-05-2026`; 128K context, 64K output; text and images in, text out ([Cohere models](https://docs.cohere.com/docs/models)) |
| Earlier model | `command-a-03-2025`; 256K context, 8K output; text ([Cohere models](https://docs.cohere.com/docs/models)) |
| Price | Not on Cohere's pricing page (stored copy of November 12, 2026, which lists only legacy and Aya models) ([Cohere pricing](https://cohere.com/pricing)) |
| Third-party price | A third-party list shows Command A at $2.50 in / $10 out per 1M tokens; not confirmed by Cohere |
| Where to run it | Cohere API, Azure, OpenRouter; Command A also on Oracle Cloud and SageMaker. Bedrock lists Command A as "Coming Soon" and Command A Plus as not available |
| Deprecated | Command R family, September 15, 2025 ([Cohere models](https://docs.cohere.com/docs/models)) |
| Release dates, batch and cache, data retention | Not stated or not confirmed as of December 20, 2026 |

## What is Command A Plus?

It's the newest model in Cohere's Command line, built for enterprise search and retrieval work (the model reads your documents to answer questions about them). The earlier model has the bigger 256K context window but a shorter 8K output. Plus trades context for output: 128K in, 64K out, and it adds image input.

Don't confuse the model with the product. North is Cohere's agent platform, custom-priced. Command R is the older family, now deprecated. Cohere also sells Embed v5 and Rerank v5 for search, which pair with Command in typical setups. **lowob**'s read is that Command A suits teams that need a private deployment through Cohere more than teams chasing the highest reasoning score.

## How did Command come about?

Cohere is a Toronto company, founded in 2019 (not confirmed in **lowob**'s read). Its models are designed for private deployment and retrieval. Dates below come from model IDs, so they're approximate.

| Date | Milestone | Source |
|---|---|---|
| March 2025 (from the ID) | Command A | [Cohere models](https://docs.cohere.com/docs/models) |
| July and August 2025 (from the IDs) | Command A Vision, Reasoning and Translate | [Cohere models](https://docs.cohere.com/docs/models) |
| September 15, 2025 | Command R family deprecated | [Cohere models](https://docs.cohere.com/docs/models) |
| May 2026 (from the ID) | Command A Plus | [Cohere models](https://docs.cohere.com/docs/models) |

Press reports in September 2026 described a merger agreement between Cohere and Aleph Alpha. It wasn't confirmed on a Cohere page in **lowob**'s read, so treat it as a rumor until Cohere's newsroom says so.

## What does it cost?

Cohere hasn't published it. Its pricing page (a stored copy dated November 12, 2026) doesn't list per-token prices for Command A models. Check with Cohere, or look at the Azure and OpenRouter listings.

A third-party list shows Command A at $2.50 in and $10 out. That's unconfirmed, and Command A Plus has no confirmed price at all, so no figure is shown for it. On a standard **lowob** task (20,000 tokens in, 2,000 out, no caching), list-price arithmetic only:

| Model | In / out per 1M | One standard task |
|---|---|---|
| Command A (third-party, unconfirmed) | $2.50 / $10 | $0.070 |
| Claude Sonnet 5.5 | $2 / $10 | $0.060 |
| Mistral Large 4 | $0.70 / $2.10 | $0.018 |

Sonnet 5.5's price is from [Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing). Before a pilot, ask Cohere for these three things:

```text
Ask Cohere for: per-token price, data retention, and private deployment
terms for command-a-plus-05-2026 before a pilot.
```

Visual: Command A's unconfirmed third-party price is slightly above Claude Sonnet 5.5 on the same task

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Command A (third-party, unconfirmed): $0.0700 [highlighted]
3. Claude Sonnet 5.5: $0.0600
4. Mistral Large 4: $0.0182

## Where can you run it?

On the Cohere API, Azure and OpenRouter. It is also on Oracle Cloud and SageMaker. Cohere's models page lists Command A on Bedrock as "Coming Soon", and Command A Plus as not available there. A third-party list shows Azure marking Command A for deprecation on February 16, 2027, which is why this page is due for review that day. A legal team might run Command A on Oracle Cloud with Cohere Rerank to search its own contract library.

## Where is it strong, and where is it weak?

**Strongest at**
- Not yet tested. **lowob** didn't read Cohere's maker claims.

**Weakest at**
- **Opaque pricing.** No per-token price on Cohere's page.
- **Independent standing.** Not in the visible top 15 of Arena's board ([Arena](https://arena.ai/leaderboard/text)). For other independent rankings see [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't copy its figures.

**Pick it when** you need a private or VPC deployment through Cohere, or you're pairing with Cohere Embed and Rerank for search. **Skip it when** you need a published per-token price, or frontier reasoning.


Visual: Command A connects to North, Embed v5, Rerank v5 and the deprecated Command R

- The term: Cohere Command A Plus and Command A
- Related: Cohere North: agent platform
- Related: Embed v5: embeddings
- Related: Rerank v5: search ranking
- Related: Command R: deprecated

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| Command A Plus | command-a-plus-05-2026 | Cohere | May 2026 (from the ID) | 05-2026 | Command A, North, Embed v5, Rerank v5 |

## How does **lowob** plan to test it?

Not yet tested. Five tasks from the groundcontrol skills library: support-reply-drafts (grounded answers from docs), research-brief-with-citations, fact-check-against-sources, summarize-contract-key-terms and faq-from-real-questions. Same input and skill text for every model, default effort, three runs, median reported. Library pages are planned. Pair it first with support-reply-drafts and faq-from-real-questions.

## What we'd do

1. Email Cohere for the price, data retention and private deployment terms.
2. Run ten of your own support questions through it with your documents, and count the answers you'd send unedited.
3. Compare against a model with a published price on the same ten.
4. Recheck on February 16, 2027, when Azure's reported deprecation date lands.

## Common questions

### How much does Command A Plus cost?

Cohere's pricing page (stored copy, November 12, 2026) doesn't list per-token prices for Command A models. Check with Cohere or on Azure and OpenRouter. A third-party list shows Command A at $2.50 / $10.

### Is Command A on Bedrock?

Cohere's models page lists Command A on Bedrock as "Coming Soon" and Command A Plus as not available.

### Did Cohere merge with Aleph Alpha?

Press reports in September 2026 described a merger agreement. It wasn't confirmed on a Cohere page in **lowob**'s read.

### What is Command A's context window?

256K tokens, with 8K output.

## Sources

- [Cohere models](https://docs.cohere.com/docs/models), read December 20, 2026
- [Cohere pricing](https://cohere.com/pricing), stored copy dated November 12, 2026
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026 (for Mistral Large 4)
- Related: [context windows](https://lowob.com/research/what-is-a-context-window/), [AI terms](https://lowob.com/research/ai-terms/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [AI prices](https://lowob.com/research/ground-control/prices/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
