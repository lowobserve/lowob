# What Is a Token in AI, and Why Does It Drive Cost?

Source: https://lowob.com/research/what-is-a-token-in-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-24
Function: Revenue

> Summary: A token is the unit of text an AI model reads and writes, roughly three-quarters of a word. Tokens set price and limits. How to estimate and control the cost.

A token is the unit of text a language model reads and writes, usually a word or part of a word. In English, one token is roughly four characters, or about three-quarters of a word. Providers charge per million tokens, with separate prices for input and output, so token count is what turns an AI task into a bill. Agents use far more tokens than chat does, since every step re-reads its context.

## What a token means

A model doesn't read letters or whole words. Instead, a component called a tokenizer splits text into pieces from a fixed vocabulary, where common words are often one token and rare words, names and numbers get split into several. Spaces and punctuation count too.

OpenAI's help documentation gives the working ratios for English: one token is about four characters, one to two sentences is about 30 tokens, and a paragraph is about 100. It also notes that tokenization varies by language. Its example is the Spanish phrase "Cómo estás", which is 5 tokens for 10 characters. Each model family has its own tokenizer, so the same text can produce different counts on different providers.

Tokens also cover more than the prompt and reply you can see. Anthropic's documentation states that the system prompt, every message, tool results, documents and tool definitions all count, and when a model "thinks" before answering, those thinking tokens are billed as output.

| Counts as tokens | Often overlooked |
| --- | --- |
| Your question or instruction | The system prompt sent with every request |
| The model's reply | Hidden reasoning ("thinking") tokens, billed as output |
| Documents and records you attach | Tool definitions an agent carries on every call |
| Earlier turns in the conversation | Tool results, such as a full CRM record returned by a search |

## Why tokens drive cost for a commercial team

Most API providers price per million tokens, with input and output separate. [Anthropic's published prices](https://platform.claude.com/docs/en/about-claude/pricing), read on December 23, 2026, show you the shape of it. Claude Sonnet 5.6 and 5.5 are both $2 per million input tokens and $10 per million output, Claude Opus 5.6 and 5.5 are $4 and $20, and Claude Haiku 5.5 is $0.10 and $0.50 for prompts up to 100,000 tokens, rising to $0.50 and $2.50 above that. The ratio matters more than the level, and writing costs several times more than reading.

Here's a worked example, for illustration. A meeting-brief assistant reads 20,000 tokens of CRM notes and email, then writes a 1,000-token brief on Sonnet 5.5. Input costs $0.04 and output $0.01, so each brief is about $0.05. Fifty briefs a working day for 22 days is 1,100 briefs, or about $55 a month.

Agents change the math. If an agent takes ten steps and re-reads the same 20,000 tokens of context each time, it consumes 200,000 input tokens for one task, which on the same prices is $0.40 before it writes anything. Prompt caching, covered in the table below, brings that down a lot. At Claude Sonnet 5.6's five-minute cache rates of $2.50 per million tokens to store and $0.10 to re-read, the first step costs $0.05 and the other nine cost under $0.02 together, so the same reading comes to about $0.07. Either way, token use grows with the number of steps as well as the size of the answer, which is one reason a flat per-seat chat plan and a usage-based API bill can come out so differently for similar work.

Prices have also fallen fast. Stanford's 2025 AI Index found that querying a model at GPT-3.5's level dropped from $20 to $0.07 per million tokens in about 18 months. A budget built on today's per-token price could easily be out of date within a year, so recheck it, and watch your volume too, since that tends to rise.

## How to estimate and control token cost

| Lever | What it does | Typical effect |
| --- | --- | --- |
| Batch processing | Runs non-urgent jobs asynchronously | Anthropic lists a 50% discount on input and output |
| Prompt caching | Reuses a fixed prefix, such as instructions or a policy document | Cache hits billed at 0.025x to 0.1x the input price, depending on the Anthropic model |
| Smaller model for simple steps | Routes classification or extraction to a cheaper model | Haiku 5.5 input is one-twentieth of Sonnet 5.5's |
| Trimmed context | Sends only the relevant records, leaving out the rest of the account history | Cuts input tokens on every step |
| Shorter outputs | Asks for structured fields rather than prose | Cuts the most expensive token type |

Start by measuring, and log input and output tokens per task for two weeks, since per-user totals hide the expensive tasks. Then put a cost-per-task figure next to what the task is worth to you, whether that's a qualified meeting, a completed renewal brief or an answered questionnaire. A $0.05 brief that saves a seller 20 minutes doesn't need optimizing, but an agent loop that costs $2 per attempt and succeeds half the time does.

## What lowob would do

- **Tokens are the billing unit.** One is about three-quarters of an English word, and other languages usually need more tokens for the same text.
- **Output costs more than input.** It's five times more on Anthropic's main models, so ask for less prose.
- **Agents multiply tokens.** Each step re-reads context, so cost scales with steps.
- **Measure cost per task.** Compare it with what the task is worth, and ignore the seat price.

## Common questions

### How many words is 1,000 tokens?

In English, about 750 words, using OpenAI's rule of thumb that 100 tokens is roughly 75 words. Other languages and technical text usually produce more tokens per word.

### Why are output tokens more expensive than input tokens?

Providers set output prices higher and rarely publish the full reasoning. What matters for your budget is the ratio, and on Anthropic's main models in December 2026, output was five times the input price.

### Do AI chat subscriptions charge by token?

Seat-based plans usually charge a flat fee with usage limits. API access and many agent products charge per token, so if your use is heavy or automated, you're billed by volume.

### How can I reduce AI token costs?

Send only the relevant context, cache fixed instructions, batch non-urgent jobs, use a smaller model for simple steps and ask for short, structured outputs.

## Sources and notes

- [OpenAI, What are tokens and how to count them](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), accessed November 2026. Vendor help article; ratios are approximate.
- [Anthropic, Pricing (Claude API documentation)](https://platform.claude.com/docs/en/about-claude/pricing), accessed December 23, 2026. Vendor list prices; subject to change.
- [Anthropic, Understanding the context window](https://platform.claude.com/docs/en/build-with-claude/context-windows), accessed November 2026. Vendor documentation on what counts toward token use.
- [Stanford HAI, AI Index 2025: State of AI in 10 Charts](https://hai.stanford.edu/news/ai-index-2025-state-of-ai-in-10-charts), April 2025. Independent academic index; based on list prices.
- The worked example and cost-per-task method are **lowob**'s illustration, using the list prices above.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Token in AI, and Why Does It Drive Cost?. **lowob**. Published November 16, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-token-in-ai/](https://lowob.com/research/what-is-a-token-in-ai/)

BibTeX

```
@online{lowob2026whatisatokeninai,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Token in AI, and Why Does It Drive Cost?},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/what-is-a-token-in-ai/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added what prompt caching does to the cost of the ten-step agent example.
- December 23, 2026: Rechecked Anthropic's prices, added the 5.6 models and Haiku 5.5's long-prompt price, and fixed the pricing link.
- Nov 16, 2026: First published.

## Next move

Pick one AI task your team runs every day and log its input and output tokens for a week. Then divide the cost by the number of useful results, which gives you a cost per task.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
