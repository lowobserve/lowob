# What Is Batch Processing for AI?

Source: https://lowob.com/research/what-is-batch-processing-for-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: AI batch processing sends many requests to a model API to finish later at about half price. Anthropic and OpenAI limits and a worked cost example.

<section id="answer">

**Batch processing for AI is a way of sending many model requests at once, to be completed later within a set window, in return for a lower price.** Anthropic's Message Batches API charges 50 percent of standard prices, and OpenAI's Batch API gives a 50 percent discount. Both trade speed for price: results arrive later, within up to 24 hours. It fits work nobody is waiting on, such as tagging a backlog of documents.

</section>

**IN SHORT:** Batch means handing the AI a big pile of work to finish later, at about half price. If a person is waiting for the answer, don't use it. If the work can finish tomorrow, it's the easiest saving in this part of AI.

## Key facts

| Fact | Detail |
|---|---|
| Anthropic discount | All usage is charged at 50 percent of standard API prices ([Anthropic docs, Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)) |
| Anthropic timing | Most batches finish in less than 1 hour; a batch that isn't done in 24 hours expires ([Anthropic docs, Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)) |
| Anthropic limits | 100,000 requests or 256 MB per batch ([Anthropic docs, Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)) |
| OpenAI discount | 50% cost discount compared to synchronous APIs ([OpenAI docs, Batch API](https://developers.openai.com/api/docs/guides/batch)) |
| OpenAI limits | Up to 50,000 requests and a 200 MB input file per batch, a 24-hour window, and up to 2,000 batches per hour ([OpenAI docs, Batch API](https://developers.openai.com/api/docs/guides/batch)) |
| Sonnet 5.5 standard price | $2 input / $10 output per million tokens; Batch API $1 / $5 ([Claude pricing](https://claude.com/pricing), [Claude API pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Other makers | Not checked on December 20, 2026 |

Visual: Batch trades waiting time for a lower price

- The term: Batch processing (AI batch API)
- Related: Synchronous API: answer now, full price
- Related: Batch: answer later, half price
- Related: Prompt caching: separate discount on repeated input
- Related: Rate limit: batches have their own queues
- Related: Latency: batch gives up speed
- Related: Inference cost: what batch reduces
- Related: Background mode: OpenAI's 2-hour and 8-hour windows

## What is batch processing for AI?

Normally you send a request and wait for the answer. That's a synchronous call: answer now, full price. With batch, you send a whole file of requests, go away, and collect the results later. The price is lower and the wait is longer. Other names for it: batch API, asynchronous inference, offline inference.

It isn't streaming, which returns one answer piece by piece, right now. Batch returns many answers later.

## How much cheaper is it?

Half price at the two makers **lowob** read. Anthropic says all usage is charged at 50 percent of standard API prices, and OpenAI lists a 50% discount compared to synchronous APIs. Check each maker's page for model exclusions, because **lowob** didn't confirm that every model qualifies.

Batch also isn't prompt caching. Caching discounts repeated input in live requests, and batch discounts all usage but delays the results (see [what prompt caching is](https://lowob.com/research/what-is-prompt-caching/)). Whether the two discounts stack wasn't confirmed in the pages **lowob** read, so check each maker's docs before you assume they do.

## How long do batches take?

Anthropic says most batches finish in less than 1 hour, and any batch not done in 24 hours expires. OpenAI uses a 24-hour window. Plan for the 24-hour worst case, and treat anything faster as a bonus.

OpenAI's batch page also mentions a Background mode with 2-hour and 8-hour windows that share queue limits. **lowob** read that in a summary of the page, so read the page itself before you build on it.

## What are the limits at Anthropic and OpenAI?

| | Anthropic | OpenAI |
|---|---|---|
| Discount | 50% of standard prices | 50% vs synchronous APIs |
| Requests per batch | 100,000 | 50,000 |
| Size cap | 256 MB per batch | 200 MB input file |
| Window | Expires if not done in 24 hours; most finish in under 1 hour | 24 hours |
| Other | | Up to 2,000 batches per hour; queued input tokens are limited per model |

The first limit you hit decides the batch size, so split large jobs into several files. For the broader cost picture, see [what AI inference cost is](https://lowob.com/research/what-is-ai-inference-cost/).

## What work fits a batch?

Work nobody is waiting on. A team has 10,000 old support tickets to tag by topic and doesn't need the answers today. They send them as one batch overnight and pay half. Other fits: backlog tagging, summarizing an archive, scoring a long list, and any report that's read tomorrow.

## What work does not?

Anything a person waits for, like chat. Batch is for work that can wait. A live support chat or a form that must answer on the page needs a normal request. If you're unsure, ask whether it can finish tomorrow.

## A worked cost example

Same 10,000 documents on Claude Sonnet 5.5, assuming 2,000 input tokens and 500 output tokens per document, and a 50% batch discount on all usage.

| | Input | Output | Total |
|---|---|---|---|
| Live requests ($2 in, $10 out per million tokens) | 20M tokens, $40 | 5M tokens, $50 | $90 |
| Batch (half price) | | | $45 |

Visual: Same 10,000 documents on Sonnet 5.5: $90 live, $45 as a batch

1. Basis: Assumes 2,000 input and 500 output tokens per document at $2 in and $10 out per 1M tokens (groundcontrol, Dec 15, 2026), and a 50% batch discount on all usage.
2. Live requests: $90 ($40 input plus $50 output)
3. Batch: $45 (50% of standard prices) [highlighted]
Quillmoor, an example company, has exactly this job: 10,000 documents to tag. The saving for waiting is $45. The listed Batch API prices for Sonnet 5.5 ($1 in, $5 out) give the same total.

## How it came about

| Date | Milestone | Source |
|---|---|---|
| Dec 20, 2026 | Anthropic's docs list 50 percent pricing, a 24-hour expiry and a 100,000-request limit. | [Anthropic docs, Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing) |
| Dec 20, 2026 | OpenAI's docs list a 50 percent discount, a 24-hour window and a 50,000-request limit. | [OpenAI docs, Batch API](https://developers.openai.com/api/docs/guides/batch) |

There's no single creator, because each maker runs its own batch API. **lowob** left out launch dates for both, since they couldn't be confirmed. Batch is a standard 50 percent lever at the two makers whose pages were read. Whether other makers offer it wasn't checked.

## What we'd do

1. List the jobs where nobody is waiting. Backlogs and overnight reports come first.
2. Run 20 items live first to check the prompt.
3. Send the rest as a batch, split to stay under the request and size limits.
4. Compare cost per document against the live run.
5. Re-read both makers' limits each quarter, since they change.

The rule of thumb: if a person waits for the answer, go live. If it can finish tomorrow, batch.

## Common questions

### What is a batch API?

An API that accepts many requests together and returns results later at a lower price.

### How much does batch save?

50 percent at Anthropic and OpenAI, per their docs **lowob** read on December 20, 2026.

### How long does a batch take?

Anthropic says most finish in under 1 hour and expire after 24 hours. OpenAI uses a 24-hour window.

### Can I use batch for chat?

No. Batch is for work that can wait.

### Can I combine batch and prompt caching?

Both are discounts, but **lowob** didn't confirm the combining rules. Check each maker's docs before assuming they stack.

## Sources

- [Anthropic docs, Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
- [OpenAI docs, Batch API](https://developers.openai.com/api/docs/guides/batch)
- [Claude pricing](https://claude.com/pricing)
- [Claude API pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [AI Inference Cost: Price per Token by Model (Dec 2026)](https://lowob.com/research/what-is-ai-inference-cost/)
- [What Is Prompt Caching?](https://lowob.com/research/what-is-prompt-caching/)
- [What Is a Token in AI, and Why Does It Drive Cost?](https://lowob.com/research/what-is-a-token-in-ai/)
- [How AI Companies Should Budget for Inference in 2027](https://lowob.com/research/ai-inference-budget-2027/)
- [AI Credit Cost Index, Q1 2027: What One AI Credit and One AI Action Cost](https://lowob.com/research/ai-credit-cost-benchmarks-2027/)
