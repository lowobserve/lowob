# Module 4: Tokens and context windows: why the AI "forgets"

Source: https://lowob.com/research/learn/ai/tokens-and-context-windows/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23

> Summary: AI forgets because every chat has a working-memory limit measured in tokens. See the December 2026 limits by plan and seven habits that stop the drift.

Two hours into a chat, the AI forgets the brief, goes back to an old price or contradicts a decision you made earlier. That isn't a bug or bad luck. It comes down to how much text a model can hold at once, which runs from about 20,000 words in free ChatGPT to about 555,000 in most models on a paid Claude plan, and how well it uses it.

**IN SHORT:** AI models read and write text in small chunks called tokens, roughly three-quarters of an English word each. The context window is the most tokens a model can consider at once: instructions, the whole chat, files and its reply. When a chat gets long, early material gets summarized, dropped or simply recalled less accurately.

## What is a token?

A token is the unit of text a model actually reads and writes, which can be a word, a piece of a word, or a single character. Common words are usually one token, while rare words, names and numbers get split into several.

The rules of thumb for English, from OpenAI's help center:

- "1 token ~= 4 chars in English"
- "100 tokens ~= 75 words"
- "1 paragraph ~= 100 tokens"

Every provider counts differently, so you'll get different totals for the same text. Anthropic's newer Claude models count about 30 percent more tokens for the same text than its earlier ones, so treat the rules of thumb as estimates.

More in [What is a token in AI?](https://lowob.com/research/what-is-a-token-in-ai/)

## A worked token count

These two lines were counted on December 14, 2026 with the o200k_base encoding from tiktoken, OpenAI's open-source tokenizer. Other tokenizers will give somewhat different totals.

| Text | Words | Characters | Tokens |
| --- | --- | --- | --- |
| Please summarize this invoice from Brightwater Plumbing and flag anything unusual. | 11 | 82 | 13 |
| Invoice #48213, due 03/15/2027, total $1,284.50 | 6 | 47 | 21 |

The first line splits as: Please / summarize / this / invoice / from / Bright / water / Plumbing / and / flag / anything / unusual / . Every common word is one token. The unusual business name "Brightwater" becomes two, and the period is its own token.

The second line is shorter but costs more, at 21 tokens for six "words." Numbers, dates, slashes and currency symbols get chopped into small pieces (the date 03/15/2027 alone becomes six: 03, /, 15, /, 202 and 7). Spreadsheets, invoices and code use up tokens far faster than prose.

Tokens matter for two reasons. Usage limits and API bills are counted in them, which [Module 6](https://lowob.com/research/learn/ai/credits-tokens-and-plans/) covers, and the context window is measured in them too.

## What is a context window?

The context window is the model's working memory for one conversation: all the text it can refer to while writing a reply, including the reply itself. It is separate from what the model learned in training.

Everything competes for the same space, including the app's standing instructions, every message so far, every file, image and tool result, the reply and any hidden "thinking." And a chat grows with every turn.

That last point surprises people. The model doesn't remember the chat between messages, so each time you hit send, the app hands it the whole conversation so far and it reads it all again.

More in [What is a context window?](https://lowob.com/research/what-is-a-context-window/)

## How big are context windows today?

Checked on vendor pages on December 14, 2026, with two updates since. The Claude names now include Opus 5.6 and Sonnet 5.6, which came out on December 21, and the Google row is [Gemini 4 Carbon](https://lowob.com/research/gemini-4-carbon/), because Google retired Gemini 4 Argon on its API on December 15 and sends those requests to Carbon. Word estimates use OpenAI's ratio of about 75 words per 100 tokens, except for Claude, where Anthropic's own figure is about 555,000 words per 1M tokens.

| Model or plan | Context window | Roughly |
| --- | --- | --- |
| Claude Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5 (API) | 1M tokens | 555,000 words |
| GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra, GPT-6 Luna (API) | 1.05M tokens | 790,000 words |
| Gemini 4 Carbon (API) | 1M tokens | 750,000 words |
| Claude paid plans, most current models (app) | 1M tokens; some models 500K | about 280,000 to 555,000 words |
| ChatGPT Plus or Go, Instant / Reasoning (app) | 54K / 256K tokens | 40,000 / 190,000 words |
| ChatGPT Pro, Instant / Reasoning (app) | 128K / 400K tokens | 96,000 / 300,000 words |
| ChatGPT Free, Instant (app) | 27K tokens | 20,000 words |

Two things stand out. The app you're using may give you a smaller window than the model behind it supports, since a ChatGPT Plus chat in Instant mode holds about a twentieth of what OpenAI's API models list. But even the smallest figure here is a novella, so size is rarely the real problem. What matters more is how well the model uses a full window.

## What happens when a chat gets long?

One of three things happens, depending on the app.

**It stops.** If the input alone is bigger than the window, the request fails; Anthropic's API returns "prompt is too long."

**It summarizes.** The app quietly swaps earlier messages for a summary to make room, which Claude does on paid plans with code execution enabled. The conversation carries on, but the early detail now lives in a summary the model wrote, and summaries drop things.

**It keeps going, but worse.** Long before any limit, quality slips, because the more text there is in the window, the less accurately the model recalls any one part of it. Anthropic's documentation calls this context rot. Chroma's July 14, 2025 report tested 18 models, including GPT-4.1, Claude 4 and Gemini 2.5, and found that models don't use their context evenly and grow less reliable as input gets longer.

So when a model "forgets," it usually means that the early part of the chat was compressed or cut, or that it's still there but buried under everything since.

## Habits for long work

| Habit | How |
| --- | --- |
| **One task, one chat** | Start fresh for each new piece of work instead of one endless thread |
| **Write a handoff note** | Before leaving a long chat, ask: "Summarize the decisions, key facts and open questions in under 150 words." Paste it at the top of the next chat |
| **Put standing material in a project** | Brand guides, price lists and briefs go into a project or saved files, not re-pasted every time. A large Claude project loads only the relevant parts when its files near the window limit; a small one loads everything |
| **Paste the relevant part** | The three emails that matter, not the whole inbox; the pricing section, not the 80-page deck |
| **Put long documents first** | Paste the document, then ask the question underneath it. Anthropic's prompting guide recommends this order |
| **Restate what matters** | When a decision is critical, repeat it in the message that needs it |
| **Watch for warning signs** | Old prices, renamed people, re-asked questions: time for a handoff note |

If you're choosing between loading whole documents and searching them, see [Long context vs RAG](https://lowob.com/research/long-context-vs-rag/).

> **Worked example, good vs bad: a three-week website rewrite**
>
> Imagine, purely as an illustration, that you're rewriting your own small-business website with AI help.
>
> **Bad:** One chat called "Website" runs for three weeks. You paste the full brand guide on day one, prices change on day four, and by day ten the AI is writing the services page with the old prices and a tagline you rejected a week ago. You blame the model and start over with nothing saved.
>
> **Good:** The brand guide and current price list live in a project, and each page gets its own chat. Every chat ends with a 150-word handoff note covering decisions, final prices and rejected ideas, and the next chat opens with that note. When prices change, you update the project file once, and every new chat sees the new version.

## Hand over, check, keep

- **Hand over:** the handoff note. Ask the model to summarize decisions, key facts and open questions before you leave a long chat.
- **Check yourself:** that the note carries the current prices, names and decisions, not the ones you rejected. Read it before you paste it into your next chat.
- **Keep by hand:** the source of truth. The price list, the brief and the brand guide live in your files or a project, never only inside a chat.

**Practice: add to your list.** Open the longest chat you have with an AI tool and ask it: "List the five most important decisions or facts from the start of this conversation." Check its answer against what actually happened. Then ask for a handoff note under 150 words, open a fresh chat, paste it in and keep working there. On your list, find any job that runs longer than one sitting and write "one chat per task, handoff note" beside it. Ten minutes.

Check your result against the [workbook answer key for Module 4](https://lowob.com/research/learn/ai/workbook/#module-4-the-handoff-note).

## Common questions

### How many words is a token?

In English, about three-quarters of a word. OpenAI's rule of thumb is that 100 tokens is roughly 75 words, or about four characters per token. Names, numbers, symbols and other languages usually take more tokens per word, and each provider's tokenizer counts slightly differently.

### Why does ChatGPT or Claude forget what I said earlier?

Either the conversation has outgrown the context window, so older parts get dropped or summarized, or the window is so full that the model recalls early details less accurately. Anthropic calls that second effect context rot. Starting a fresh chat with a short summary fixes most cases.

### How big is the context window in ChatGPT, Claude and Gemini?

About 1 million tokens on the current API models from all three: 1M on Claude and Gemini 4 Carbon, and 1.05M on OpenAI's GPT-6 models. Chat apps can be smaller. On vendor pages checked December 14, 2026, ChatGPT's pricing page lists 54K tokens for Plus in Instant mode and 256K in Reasoning mode, while Claude's paid plans list 1M for most current models.

### Does a bigger context window mean better answers?

Not by itself. Anthropic's documentation says accuracy and recall degrade as token count grows, and Chroma's 2025 tests of 18 models found performance grows less reliable as input gets longer. You're better off sending the relevant material than sending everything.

### Should I start a new chat or keep going?

Start a new chat for each new task, and when a long chat starts contradicting earlier decisions. Before leaving, ask the AI for a short summary of decisions, facts and open questions, then paste that summary into the new chat.

## Sources

- [What are tokens and how to count them? (OpenAI Help Center)](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), accessed December 14, 2026
- [tiktoken (OpenAI, GitHub)](https://github.com/openai/tiktoken), accessed December 14, 2026
- [Glossary: tokens (Claude Platform Docs)](https://platform.claude.com/docs/en/about-claude/glossary), accessed December 14, 2026
- [Token counting (Claude Platform Docs)](https://platform.claude.com/docs/en/build-with-claude/token-counting), accessed December 14, 2026
- [Context windows (Claude Platform Docs)](https://platform.claude.com/docs/en/build-with-claude/context-windows), accessed December 14, 2026
- [Models overview (Claude Platform Docs)](https://platform.claude.com/docs/en/about-claude/models/overview), accessed December 14, 2026
- [Models (OpenAI API docs)](https://developers.openai.com/api/docs/models), accessed December 14, 2026
- [Gemini 4 Argon (Gemini API docs), last updated October 30, 2026](https://ai.google.dev/gemini-api/docs/models/gemini-4-argon), accessed December 14, 2026
- [Gemini 4 Carbon is now available (Google)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/), as cited in **lowob**'s [Gemini 4 Carbon](https://lowob.com/research/gemini-4-carbon/)
- [ChatGPT pricing (OpenAI)](https://chatgpt.com/pricing), accessed December 14, 2026
- [How large is the context window on paid Claude plans? (Claude Help Center)](https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans), accessed December 14, 2026
- [Context Rot: How increasing input tokens impacts LLM performance (Chroma, July 14, 2025)](https://www.trychroma.com/research/context-rot), accessed December 14, 2026
- [Prompt caching (Claude Platform Docs)](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), accessed December 14, 2026
- [Prompting best practices (Claude Platform Docs)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), accessed December 14, 2026

Going deeper: [What is a token in AI?](https://lowob.com/research/what-is-a-token-in-ai/) · [What is a context window?](https://lowob.com/research/what-is-a-context-window/) · [Long context vs RAG](https://lowob.com/research/long-context-vs-rag/)

## Next move

Want your own AI setup built around how you work? **lowob** CORTEX, starting from $500, set by scope on a free one-hour consultation.

[Book **lowob** CORTEX →](https://lowob.com/cortex/)

Rolling AI out across a team? **lowob** SYNAPSE audit, starting from $1,000, set by scope on a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)
