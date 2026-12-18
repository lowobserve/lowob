# Module 4: Tokens and context windows: why the AI "forgets"

Source: https://lowob.com/research/learn/ai/tokens-and-context-windows/
Publisher: lowob (https://lowob.com)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14

> Summary: AI forgets because every chat has a working-memory limit measured in tokens. See the December 2026 limits by plan and seven habits that stop the drift.

Two hours into a chat, the AI forgets the brief, reverts to an old price or contradicts a decision made earlier. That is not a bug or bad luck. It comes from how much text a model can hold at once, and how well it uses it.

**IN SHORT:** AI models read and write text in small chunks called tokens, roughly three-quarters of an English word each. The context window is the most tokens a model can consider at once: instructions, the whole chat, files and its reply. When a chat gets long, early material gets summarized, dropped or simply recalled less accurately.

## What is a token?

A token is the unit of text a model actually reads and writes: a word, a piece of a word, or a single character. Common words are usually one token. Rare words, names and numbers get split into several.

The rules of thumb for English, from OpenAI's help center:

- "1 token ~= 4 chars in English"
- "100 tokens ~= 75 words"
- "1 paragraph ~= 100 tokens"

Every provider counts differently, so the same text gives different totals; Anthropic's newer Claude models count about 30 percent more tokens for the same text than its earlier ones. Treat the rules of thumb as estimates.

More in [What is a token in AI?](https://lowob.com/research/what-is-a-token-in-ai/)

## A worked token count

These two lines were counted on December 14, 2026 with the o200k_base encoding from tiktoken, OpenAI's open-source tokenizer. Other tokenizers will give somewhat different totals.

| Text | Words | Characters | Tokens |
|---|---|---|---|
| Please summarize this invoice from Brightwater Plumbing and flag anything unusual. | 11 | 82 | 13 |
| Invoice #48213, due 03/15/2027, total $1,284.50 | 6 | 47 | 21 |

The first line splits as: Please / summarize / this / invoice / from / Bright / water / Plumbing / and / flag / anything / unusual / . Every common word is one token. The unusual business name "Brightwater" becomes two, and the period is its own token.

The second line is shorter but costs more: 21 tokens for six "words." Numbers, dates, slashes and currency symbols get chopped into small pieces (the date 03/15/2027 alone becomes six: 03, /, 15, /, 202 and 7). Spreadsheets, invoices and code use up tokens far faster than prose.

Tokens matter for two reasons. They are how usage limits and API bills are counted, which [Module 6](https://lowob.com/research/learn/ai/credits-tokens-and-plans/) covers. And they are how the context window is measured.

## What is a context window?

The context window is the model's working memory for one conversation: all the text it can refer to while writing a reply, including the reply itself. It is separate from what the model learned in training.

Everything competes for the same space: the app's standing instructions, every message so far, every file, image and tool result, the reply and any hidden "thinking." And a chat grows with every turn.

That last point surprises people. The model does not remember the chat between messages. Each time you hit send, the app hands the model the whole conversation so far, and the model reads it all again.

More in [What is a context window?](https://lowob.com/research/what-is-a-context-window/)

## How big are context windows today?

Checked on vendor pages on December 14, 2026. Word estimates use OpenAI's ratio of about 75 words per 100 tokens.

| Model or plan | Context window | Roughly |
|---|---|---|
| Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 (API) | 1M tokens | 750,000 words |
| GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra, GPT-6 Luna (API) | 1.05M tokens | 790,000 words |
| Gemini 4 Argon (API) | 1,048,576 tokens | 790,000 words |
| Claude paid plans, most current models (app) | 1M tokens; some models 500K | 375,000–750,000 words |
| ChatGPT Plus or Go, Instant / Reasoning (app) | 54K / 256K tokens | 40,000 / 190,000 words |
| ChatGPT Pro, Instant / Reasoning (app) | 128K / 400K tokens | 96,000 / 300,000 words |
| ChatGPT Free, Instant (app) | 27K tokens | 20,000 words |

Two things stand out. First, the app you use may give a smaller window than the model behind it supports: a ChatGPT Plus chat in Instant mode holds about a twentieth of what OpenAI's API models list. Second, even the smallest figure here is a novella. Size is rarely the real problem; how well the model uses a full window is.

![Horizontal bar chart, log scale, of context window sizes in tokens as listed on vendor pages on December 14, 2026, with a word estimate at the end of each bar. From shortest to longest: ChatGPT Free Instant 27K (about 20,000 words); ChatGPT Plus Instant 54K (about 40,000); ChatGPT Pro Instant 128K (about 96,000); ChatGPT Plus Reasoning 256K (about 190,000); ChatGPT Pro Reasoning 400K (about 300,000); Claude paid apps, most current models 1M (about 750,000); Claude API current models 1M; OpenAI API GPT-6 family 1.05M; Gemini 4 Argon API 1,048,576. Chat-app bars in one color, API bars in another, with a label: "Apps can give you less than the model supports."](https://lowob.com/assets/research/learn-ai/tokens-and-context-windows-1.svg)

## What happens when a chat gets long?

One of three things, depending on the app.

**It stops.** If the input alone is bigger than the window, the request fails; Anthropic's API returns "prompt is too long."

**It summarizes.** The app quietly replaces earlier messages with a summary to make room; Claude does this on paid plans with code execution enabled. The conversation continues, but the early detail now lives in a summary the model wrote, and summaries drop things.

**It keeps going, but worse.** Long before any limit, quality slips: the more text in the window, the less accurately the model recalls any one part of it. Anthropic's documentation calls this *context rot*. Chroma's July 14, 2025 report tested 18 models, including GPT-4.1, Claude 4 and Gemini 2.5, and found that models do not use their context evenly and grow less reliable as input gets longer.

So "forgetting" usually means one of two things: the early part of the chat was compressed or cut, or it is still there but buried under everything since.

## Habits for long work

| Habit | How |
|---|---|
| **One task, one chat** | Start fresh for each new piece of work instead of one endless thread |
| **Write a handoff note** | Before leaving a long chat, ask: "Summarize the decisions, key facts and open questions in under 150 words." Paste it at the top of the next chat |
| **Put standing material in a project** | Brand guides, price lists and briefs go into a project or saved files, not re-pasted every time. A project loads only the relevant parts into the window when they are needed |
| **Paste the relevant part** | The three emails that matter, not the whole inbox; the pricing section, not the 80-page deck |
| **Put long documents first** | Paste the document, then ask the question underneath it. Anthropic's prompting guide recommends this order |
| **Restate what matters** | When a decision is critical, repeat it in the message that needs it |
| **Watch for warning signs** | Old prices, renamed people, re-asked questions: time for a handoff note |

For choosing between loading whole documents and searching them, see [Long context vs RAG](https://lowob.com/research/long-context-vs-rag/).

> **Worked example, good vs bad: a three-week website rewrite**
>
> *Illustrative.* You are rewriting your own small-business website with AI help.
>
> **Bad:** One chat called "Website" runs for three weeks. The full brand guide is pasted on day one, prices change on day four, and by day ten the AI writes the services page with the old prices and a tagline that was rejected a week ago. You blame the model and start over with nothing saved.
>
> **Good:** The brand guide and current price list live in a project. Each page gets its own chat. Each chat ends with a 150-word handoff note: decisions, final prices, rejected ideas. The next chat opens with that note. When prices change, the project file is updated once, and every new chat sees the new version.

## Hand over, check, keep

- **Hand over:** the handoff note. Ask the model to summarize decisions, key facts and open questions before you leave a long chat.
- **Check yourself:** that the note carries the current prices, names and decisions, not the ones you rejected. Read it before you paste it into the next chat.
- **Keep by hand:** the source of truth. The price list, the brief and the brand guide live in your files or a project, never only inside a chat.

**Practice: add to your list.** Open the longest chat you have with an AI tool. Ask it: "List the five most important decisions or facts from the start of this conversation." Check its answer against what actually happened. Then ask for a handoff note under 150 words, open a fresh chat, paste it in and continue the work there. On your list, find any job that runs longer than one sitting and write "one chat per task, handoff note" beside it. Ten minutes.

## Common questions

### How many words is a token?
In English, about three-quarters of a word. OpenAI's rule of thumb is that 100 tokens is roughly 75 words, or about four characters per token. Names, numbers, symbols and other languages usually take more tokens per word, and each provider's tokenizer counts slightly differently.

### Why does ChatGPT or Claude forget what I said earlier?
Either the conversation has outgrown the context window, so older parts are dropped or summarized, or the window is so full that the model recalls early details less accurately. Anthropic calls the second effect context rot. Fresh chats with a short summary fix most cases.

### How big is the context window in ChatGPT, Claude and Gemini?
On vendor pages checked December 14, 2026, current Claude and OpenAI API models list about 1 million tokens. Chat apps can be smaller: ChatGPT's pricing page lists 54K tokens for Plus in Instant mode and 256K in Reasoning mode, while Claude's paid plans list 1M for most current models.

### Does a bigger context window mean better answers?
Not by itself. Anthropic's documentation says accuracy and recall degrade as token count grows, and Chroma's 2025 tests of 18 models found performance grows less reliable as input gets longer. Sending the relevant material beats sending everything.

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
- [ChatGPT pricing (OpenAI)](https://chatgpt.com/pricing), accessed December 14, 2026
- [How large is the context window on paid Claude plans? (Claude Help Center)](https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans), accessed December 14, 2026
- [Context Rot: How increasing input tokens impacts LLM performance (Chroma, July 14, 2025)](https://www.trychroma.com/research/context-rot), accessed December 14, 2026
- [Prompt caching (Claude Platform Docs)](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), accessed December 14, 2026
- [Prompting best practices (Claude Platform Docs)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), accessed December 14, 2026

## Next move
Course home: [AI Without the Pitch](https://lowob.com/research/learn/ai/) · Previous: [Module 3: Why AI makes things up, and how to catch it](https://lowob.com/research/learn/ai/why-ai-makes-things-up/) · Next: [Module 5: What to never paste into an AI](https://lowob.com/research/learn/ai/what-never-to-paste-into-ai/)

Going deeper: [What is a token in AI?](https://lowob.com/research/what-is-a-token-in-ai/) · [What is a context window?](https://lowob.com/research/what-is-a-context-window/) · [Long context vs RAG](https://lowob.com/research/long-context-vs-rag/)

Want your own AI setup built around how you work? **lowob** CORTEX, starting from $500, set by scope on a free one-hour consultation. [Book **lowob** CORTEX →](https://lowob.com/cortex/)

Rolling AI out across a team? **lowob** SYNAPSE audit, starting from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/synapse/)
