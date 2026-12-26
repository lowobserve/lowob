# What Is Batch Processing for AI?

Source: https://lowob.com/research/what-is-batch-processing-for-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Revenue

> Summary: AI batch processing sends many requests to a model API to finish later at about half price. Anthropic and OpenAI limits and a worked cost example.

**Batch processing for AI is a way of sending many model requests at once, to be completed later within a set window, in return for a lower price.** Anthropic's Message Batches API charges 50 percent of standard prices, and OpenAI's Batch API gives a 50 percent discount. Both trade speed for price: results arrive later, within up to 24 hours. It fits work nobody is waiting on, such as tagging a backlog of documents.

**IN SHORT:** Batch means handing the AI a big pile of work to finish later, at about half price. If a person is waiting for the answer, don't use it. If the work can finish tomorrow, it's an easy saving.

## Key facts

| Fact | Detail |
| --- | --- |
| Anthropic discount | All usage is charged at 50 percent of standard API prices ([Anthropic docs, Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)) |
| Anthropic timing | Most batches finish in less than 1 hour; a batch that isn't done in 24 hours expires ([Anthropic docs, Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)) |
| Anthropic limits | 100,000 requests or 256 MB per batch ([Anthropic docs, Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)) |
| OpenAI discount | 50% cost discount compared to synchronous APIs ([OpenAI docs, Batch API](https://developers.openai.com/api/docs/guides/batch)) |
| OpenAI limits | Up to 50,000 requests and a 200 MB input file per batch, a 24-hour window, and up to 2,000 batches per hour ([OpenAI docs, Batch API](https://developers.openai.com/api/docs/guides/batch)) |
| Sonnet 5.6 and 5.5 standard price | $2 input / $10 output per million tokens. Batch API $1 / $5 ([Claude pricing](https://claude.com/pricing), [Claude API pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Google and Alibaba | Batch prices listed at 50% of standard for many models ([cheapest AI model per task](https://lowob.com/research/cheapest-ai-model-per-task/)) |

![Term map: batch processing in the center, linked to synchronous API, prompt caching, rate limit, latency, inference cost and background mode.](https://lowob.com/assets/research/visuals/what-is-batch-processing-for-ai-1.svg)

Batch trades waiting time for a lower price

Text version of this visual

- The term: Batch processing (AI batch API)
- Related: Synchronous API: answer now, full price
- Related: Batch: answer later, half price
- Related: Prompt caching: separate discount on repeated input
- Related: Rate limit: batches have their own queues
- Related: Latency: batch gives up speed
- Related: Inference cost: what batch reduces
- Related: Background mode: OpenAI's 2-hour and 8-hour windows

## What is batch processing for AI?

Normally you send a request and wait for the answer, which is called a synchronous call, and you pay full price for it. With batch, you send a whole file of requests, go away, and collect the results later, so you wait longer and pay less. You'll also see it called a batch API, asynchronous inference or offline inference.

It's also different from streaming, which hands you one answer piece by piece, right now, while batch returns many answers later.

## How much cheaper is it?

It's half price at the two makers whose batch docs **lowob** read. Anthropic says all usage is charged at 50 percent of standard API prices, and OpenAI lists a 50% discount compared to synchronous APIs. **lowob** didn't confirm that every model qualifies, so check each maker's page for model exclusions.

Batch also isn't prompt caching. Caching discounts repeated input in live requests, while batch discounts all usage but delays the results (see [what prompt caching is](https://lowob.com/research/what-is-prompt-caching/)). Anthropic says the two discounts can stack, and you'd need to check OpenAI's docs for its rule.

## How long do batches take?

Anthropic says most batches finish in less than 1 hour, and any batch not done in 24 hours expires. OpenAI uses a 24-hour window. It's best to plan for the full 24 hours and treat anything faster as a bonus.

OpenAI's batch page also mentions a Background mode with 2-hour and 8-hour windows that share queue limits. Check OpenAI's page for the current terms before you build on it.

## What are the limits at Anthropic and OpenAI?

|  | Anthropic | OpenAI |
| --- | --- | --- |
| Discount | 50% of standard prices | 50% vs synchronous APIs |
| Requests per batch | 100,000 | 50,000 |
| Size cap | 256 MB per batch | 200 MB input file |
| Window | Expires if not done in 24 hours; most finish in under 1 hour | 24 hours |
| Other |  | Up to 2,000 batches per hour; queued input tokens are limited per model |

Whichever limit you hit first decides the batch size, so split large jobs into several files. For the broader cost picture, see [what AI inference cost is](https://lowob.com/research/what-is-ai-inference-cost/).

## What work fits a batch?

Work nobody is waiting on is what fits. Say a team has 10,000 old support tickets to tag by topic and doesn't need the answers today, so they send them as one batch, collect the results the next day and pay half. It also suits backlog tagging, summarizing an archive, scoring a long list, and any report that's read tomorrow.

## What work does not?

Anything a person is waiting for, like chat, doesn't fit, because batch is for work that can wait. A live support chat or a form that has to answer on the page needs a normal request. If you're not sure, ask whether it can finish tomorrow.

## A worked cost example

This prices 10,000 documents on Claude Sonnet 5.5, assuming 2,000 input tokens and 500 output tokens per document, and a 50% batch discount on all usage. Sonnet 5.6 costs the same, so the totals hold for both.

|  | Input | Output | Total |
| --- | --- | --- | --- |
| Live requests ($2 in, $10 out per million tokens) | 20M tokens, $40 | 5M tokens, $50 | $90 |
| Batch ($1 in, $5 out per million tokens) | 20M tokens, $20 | 5M tokens, $25 | $45 |

![Cost bars: 10,000 documents cost $90 as live requests and $45 as a batch on Claude Sonnet 5.5, a 50 percent saving for waiting.](https://lowob.com/assets/research/visuals/what-is-batch-processing-for-ai-2.svg)

Same 10,000 documents on Sonnet 5.5: $90 live, $45 as a batch

Text version of this visual

1. Basis: Assumes 2,000 input and 500 output tokens per document at $2 in and $10 out per 1M tokens (groundcontrol, Dec 15, 2026), and a 50% batch discount on all usage.
2. Live requests: $90 ($40 input plus $50 output)
3. Batch: $45 (50% of standard prices) [highlighted]

Quillmoor, an example company, has exactly this job: 10,000 documents to tag. The saving for waiting is $45. The listed Batch API prices for Sonnet 5.5 ($1 in, $5 out) give the same total.

Whether that's worth the setup depends on how often you do it. Live, this job costs $9 per 1,000 documents, and batch takes it to $4.50, so on a one-off pile of 500 documents you'd save about $2.25 and may as well run it live. If 10,000 documents come in every day, it's $45 a day, or $1,350 over 30 days, and that's worth building for.

## What the docs say now

| Date | Milestone | Source |
| --- | --- | --- |
| Dec 20, 2026 | Anthropic's docs list 50 percent pricing, a 24-hour expiry and a 100,000-request limit. | [Anthropic docs, Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing) |
| Dec 20, 2026 | OpenAI's docs list a 50 percent discount, a 24-hour window and a 50,000-request limit. | [OpenAI docs, Batch API](https://developers.openai.com/api/docs/guides/batch) |

Each maker runs its own batch API, so there's no single creator. **lowob** couldn't confirm launch dates for Anthropic's or OpenAI's, so they're left out. Both take 50 percent off, and Google and Alibaba list batch prices at half of standard for many models too, which you can see on [cheapest AI model per task](https://lowob.com/research/cheapest-ai-model-per-task/).

## What lowob would do

1. List the jobs where nobody's waiting, starting with backlogs and overnight reports.
2. Run 20 items live first to make sure the prompt works.
3. Send the rest as a batch, split so each file stays under the request and size limits.
4. Compare cost per document against the live run.
5. Both makers' limits change, so read them again each quarter.

## Common questions

### What is a batch API?

An API that accepts many requests together and returns results later at a lower price.

### How much does batch save?

50 percent at Anthropic and OpenAI, according to the docs **lowob** read on December 20, 2026.

### How long does a batch take?

Anthropic says most finish in under 1 hour, and any batch that isn't done in 24 hours expires. OpenAI uses a 24-hour window.

### Can I use batch for chat?

No. Batch is for work that can wait.

### Can I combine batch and prompt caching?

At Anthropic, yes: the caching and batch discounts can stack. Check OpenAI's docs for its rule.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one job where nobody is waiting for the answer, count how many items it has and how often it comes up, and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-batch-processing-for-ai) Starts with a free one-hour consultation.

## Sources

- [Anthropic docs, Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
- [OpenAI docs, Batch API](https://developers.openai.com/api/docs/guides/batch)
- [Claude pricing](https://claude.com/pricing)
- [Claude API pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Batch Processing for AI?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-batch-processing-for-ai/](https://lowob.com/research/what-is-batch-processing-for-ai/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Filled in the batch input and output costs in the worked example, added when the saving is worth the setup, and corrected a line about when batches expire.
- December 23, 2026: Clarified that Claude Sonnet 5.6 and 5.5 share the same price, and that Google and Alibaba also list batch discounts.
- December 20, 2026: First published.
