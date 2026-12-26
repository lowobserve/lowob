# What Is a Context Window?

Source: https://lowob.com/research/what-is-a-context-window/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-06
Updated: 2026-12-24
Function: Strategy

> Summary: A context window is the text an AI model can consider in one request, reply included. Why size matters, why long inputs degrade, how to fill it well.

A context window is all the text a language model can consider in a single request, including the response it's writing. It works as the model's working memory, separate from what it learned in training, and it's measured in tokens. As of December 2026, many leading models offer windows of about a million tokens, roughly 750,000 English words, but research shows that accuracy falls as inputs grow, so choosing what goes in matters more than how much fits.

## What a context window means

A language model has two kinds of knowledge. One is what it absorbed in training, which is fixed at a cut-off date, and the other is what you give it in the current request. Anthropic's documentation calls that second one a "working memory" and defines the context window as everything the model can reference while generating, including its own reply.

The window is measured in tokens. If you use OpenAI's English rule of thumb of about 75 words per 100 tokens, a 200,000-token window holds roughly 150,000 words and a million tokens roughly 750,000. These are approximations, since each provider's tokenizer counts differently.

When a request is too large, it either fails or stops. Anthropic's API returns a "prompt is too long" error if the input alone is over the limit, and on newer models, if generation reaches the limit partway through a reply, the output stops with a specific stop reason.

| The context window is | The context window is not |
| --- | --- |
| The model's working memory for one request | Long-term memory across sessions |
| Shared between input and output | Reserved space for your documents only |
| A hard technical limit in tokens | A measure of how much the model will use well |
| Reset for each new request unless history is resent | A record of what was decided |

## How it works, and why it matters for a commercial team

Everything in a request competes for the same space. Anthropic's documentation counts the system prompt, every message, tool results, images, documents and tool definitions as input, and the model's output, including any extended thinking, counts too. Cached prompt prefixes still take up room in the window, so caching changes the price but leaves the space used the same.

With an agent it fills up quickly. A sales assistant getting ready for a renewal might carry instructions, ten tool definitions, three CRM records, the last email thread and a contract, and after several tool calls the window is holding everything returned so far. It resets on the next request, so anything that isn't sent again is gone.

Size isn't the same as attention. Anthropic's own documentation states that "as token count grows, accuracy and recall degrade", a pattern it calls context rot, and independent research supports this. Liu and colleagues' 2023 paper "Lost in the Middle" tested multi-document question answering and found accuracy was highest when the relevant passage was at the start or end of the input. It dropped when the passage sat in the middle, even for models built for long contexts. Chroma's July 2025 report tested 18 models, including GPT-4.1, Claude 4 and Gemini 2.5, and found models don't use their context uniformly.

What this means for a commercial team is that a bigger window doesn't take away the need to choose. You can paste a full account history into a million-token window, but it's slower, costs more per request and can bury the one fact that matters. In **lowob**'s model, deciding what reaches the model is the job of the wiring stage, the context layer, and not something the model decides.

The bill makes the same point. Take the sales assistant above and say your team asks it 20 questions about one account, less than five minutes apart. If every request carries 200,000 tokens of account history, input comes to $8.00 at [Anthropic's list price](https://platform.claude.com/docs/en/about-claude/pricing) for Claude Sonnet 5.6 ($2 per million tokens, read December 23, 2026). Send only the 20,000 tokens that matter and it's $0.80. [Prompt caching](https://lowob.com/research/what-is-prompt-caching/) brings the big version down to about $0.88, but it does the same for the small one, which drops to about $0.09. So the short version still costs a tenth of what the long one does, and the model isn't looking for one fact in ten times as much text. The figures are illustrative and leave out the questions and the answers.

## How to fill a context window well

| Practice | What it means in practice |
| --- | --- |
| Retrieve, do not dump | Send the five relevant records. The whole CRM export drowns the model |
| Put key material at the edges | Instructions and the decisive facts at the start or end |
| Count before you send | Use the provider's token counter to estimate size |
| Compact long conversations | Summarize earlier turns, keeping decisions and open questions |
| Keep tool results short | Return only the fields needed |
| Store the decision outside | Write outcomes to a record; the window forgets them |

A common mistake is treating the window as memory, when yesterday's conversation isn't in today's window unless something sends it again. Another is choosing a model for its window size alone. A smaller window with well-chosen inputs can beat a larger one that's been fed everything, so test both on your own documents before you decide.

## What lowob would do

- **It is working memory.** The window holds one request's inputs and output, and then it resets.
- **Everything counts.** Tool definitions, results and hidden reasoning use the same space.
- **Longer inputs degrade.** Accuracy and recall fall as the window fills, and position matters.
- **Choose what goes in.** Retrieval and a context layer usually do more for you than a bigger window.

## Common questions

### What is a context window in AI?

It's the maximum amount of text, measured in tokens, that a model can consider in one request. That includes the prompt, attached material, conversation history and the model's reply.

### How big is a 1-million-token context window?

Roughly 750,000 English words, using OpenAI's rule of thumb of about 75 words per 100 tokens. The exact figure depends on the tokenizer and the language.

### Does a bigger context window mean better answers?

Not necessarily. Studies show accuracy falls as inputs grow and when relevant facts sit in the middle, so well-chosen inputs usually matter more than size.

### Is the context window the same as AI memory?

No. The window is cleared after each request, and if you want memory across sessions you need a separate store that sends the relevant information back into the window.

## Sources and notes

- [Anthropic, Understanding the context window](https://platform.claude.com/docs/en/build-with-claude/context-windows), accessed November 2026. Vendor documentation; window sizes change with new models.
- [Liu et al., Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/abs/2307.03172v3), July 2023, revised November 2023. Academic preprint; tested models now superseded.
- [Chroma, Context Rot: How Increasing Input Tokens Impacts LLM Performance](https://www.trychroma.com/research/context-rot), July 2025. Technical report by a vector database vendor.
- [OpenAI, What are tokens and how to count them](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), accessed November 2026. Vendor help article; word ratios are approximate.
- [Anthropic, Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing), read December 23, 2026. Vendor list prices behind the worked example, which is **lowob**'s illustration.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Context Window?. **lowob**. Published September 6, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-context-window/](https://lowob.com/research/what-is-a-context-window/)

BibTeX

```
@online{lowob2026whatisacontextwindow,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Context Window?},
  organization = {lowob},
  date    = {2026-09-06},
  urldate = {2026-09-06},
  url     = {https://lowob.com/research/what-is-a-context-window/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Corrected the caching comparison in the cost example, since caching makes the short prompt cheaper too.
- December 23, 2026: Dated the window sizes and added a worked cost example using Anthropic's prices read on December 23, 2026.
- Sep 6, 2026: First published.

## Next move

Take one AI prompt your team reuses and count its tokens with your provider's counter. Then remove anything the model doesn't need and compare the answers side by side.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
