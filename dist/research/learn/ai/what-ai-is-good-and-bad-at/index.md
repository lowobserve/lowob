# Module 1: What AI is good at, bad at, and why

Source: https://lowob.com/research/learn/ai/what-ai-is-good-and-bad-at/
Publisher: lowob (https://lowob.com)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14

> Summary: AI is strong at drafting, summarizing and reformatting, and weak at exact facts, math and honest doubt. A 13-task fit table shows what to hand over and check.

Most frustration with AI comes from handing it the wrong job. Once you know what is on the other end of the chat box, it is obvious which tasks to hand over, which to check, and which to keep.

**IN SHORT:** An AI chatbot writes the most likely reply to what you typed, from patterns it learned in training. That makes it strong at drafting, summarizing, reformatting, explaining and brainstorming, and weak at exact facts, recent events, precise math and admitting doubt. Hand over first drafts, check anything with a number or a name in it, and keep the decisions.

## What is actually answering you?
ChatGPT, Claude and Gemini are apps. Inside each sits a model: a very large file of numbers, learned by practicing next-word prediction on an enormous amount of text and then tuned with human feedback to behave like a helpful assistant. Training happens once, before release, and stops at a knowledge cutoff. Every time you hit send, the finished model reads the text in front of it and writes a likely reply, one word at a time. Nothing you type retrains it on the spot.

One example carries the whole idea. Give a model the start of a sentence: "Thanks for your order! Your package should arrive within..." It will finish with "3–5 business days," because that is what shipping emails usually say. It has never seen your shipping times, so it writes that whether it is true for your shop or not.

The rule: **the model knows what text usually says, and has no built-in way to know what is true for you.** Three things follow from it.

- **It is not a database.** There is no record to look up. OpenAI's help center says its models "do not contain or store copies of information that they learn from." Common knowledge comes through well; rare specifics get filled in with plausible guesses.
- **It is not a search engine.** Unless search is switched on, it is not reading the web. Its built-in knowledge stops at the cutoff: June 2026 for Anthropic's current Claude models, as listed in its documentation on December 14, 2026. A model released this fall can be six months behind the news.
- **It is not a person.** The friendly manner is trained in. It has never met you, and its agreement is not judgment.

![Diagram in two lanes. Top lane, labeled "Training: done once, before release": a stack of documents labeled "Training data (public web, licensed and other datasets, some user data where permitted)" feeds an arrow labeled "Practice predicting the next word, billions of times" into a box labeled "Parameters set", then an arrow labeled "Tuned with human feedback" into a box labeled "Finished model, frozen at a knowledge cutoff (June 2026 for current Claude models)". Bottom lane, labeled "Using: every time you hit send": a box labeled "Your message plus the chat so far" feeds the finished model, which loops on itself with the label "pick a likely next word, add it, repeat", producing a box labeled "Reply". A note on the bottom lane reads "Parameters do not change here".](https://lowob.com/assets/research/learn-ai/what-an-ai-model-is-1.svg)

> **Good vs bad: the picture in your head**
>
> **Bad picture:** "It's a super-smart search engine that knows everything and remembers me." With this picture you ask it for today's prices, trust a quoted statistic without opening the source, and assume it knows the client you mentioned last week in a different chat.
>
> **Good picture:** "It's an extremely well-read writer that has never met me, stopped reading the news at its cutoff, and works only from what is in front of it." With this picture you paste in the facts that matter, turn on search for anything recent, check numbers and names, and use it hardest for drafting, summarizing and explaining.

The longer version, with parameters, training data and the kinds of model you will hear about, is in [What is a large language model?](https://lowob.com/research/what-is-a-large-language-model/)

## What is AI good at?

Jobs where the raw material is language, the answer has many acceptable versions, and you can judge the result in a minute or two. Writing is the most common work task people bring to ChatGPT, according to OpenAI's 2025 usage study, and that is where the tools earn their keep:

- **Drafting:** emails, outlines, proposals, job posts, first versions of anything.
- **Summarizing:** meeting notes, long threads, reports you give it.
- **Reformatting:** notes into a table, bullets into prose, a transcript into action items.
- **Explaining:** a contract clause, a technical term, a concept at three levels of difficulty.
- **Brainstorming:** names, angles, objections, questions to ask a client.
- **Translating:** everyday business text between common languages.
- **First-pass code:** scripts, formulas and small fixes that you then test.
- **Working through a long document:** finding sections, pulling quotes, comparing versions.

## What is AI bad at, and why?

Each weakness comes straight from the rule above. The sources are at the foot of the page; the reasons are simple enough to state plainly.

| Weakness | Why it happens | What it looks like at work |
|---|---|---|
| **Exact facts and recent events** | Without search it predicts; it does not look up, and its knowledge stops at the cutoff | A confident price, date or statistic that is slightly or wholly wrong |
| **Arithmetic** | Predicting what a total looks like is not calculating it. It is reliable only when the app actually runs code | An invoice total that is off by a few dollars |
| **Consistency** | Every answer is generated fresh, with some randomness | Two chats, two different answers to the same question |
| **Knowing what it doesn't know** | Training and testing reward a confident guess over "I don't know" (OpenAI, September 2025) | The same calm tone for a fact and a fabrication |
| **Your private context** | It has never seen your prices, your clients or last week's call | Plausible filler where your specifics should be |
| **Agreeing with you** | Models are tuned on human ratings, and people rate agreement higher. Anthropic's 2023 research found this in five leading assistants; OpenAI rolled back a GPT-4o update in April 2025 for being "overly flattering or agreeable" | "Great idea!" about a price you already said you liked |
| **Long, many-step jobs** | Recall slips as a conversation grows, and small errors compound. METR's early-2025 tests found near-perfect success on tasks that take a person under 4 minutes and under 10% on tasks over about 4 hours | Step nine quietly contradicts step two |

Newer models improve on all seven and eliminate none. [Module 3](https://lowob.com/research/learn/ai/why-ai-makes-things-up/) covers made-up answers and a two-minute way to catch them; [Module 4](https://lowob.com/research/learn/ai/tokens-and-context-windows/) covers why long chats drift.

## Which tasks should you hand over? The fit table

| Task | AI fit | What to do |
|---|---|---|
| First draft of an email or post | Hand over | Edit for voice and facts before sending |
| Summarize a document you paste in | Hand over | Spot-check two or three points against the original |
| Reformat notes into a table or list | Hand over | Quick scan for dropped items |
| Explain a concept or term | Hand over | Ask for a source if you will repeat it to a client |
| Brainstorm names, angles, objections | Hand over | Pick and refine; ignore the filler |
| Translate everyday business text | Check | Native-speaker review for anything public or legal |
| Write a formula or short script | Check | Test it on real data before relying on it |
| Answer a factual question (no search) | Check | Turn on search, or verify on the primary source |
| Statistics, quotes or citations | Check | Open every link; confirm the number on the page |
| News or anything recent | Keep | Use a search-connected mode, or read the source |
| Totals, percentages, pricing math | Keep | Spreadsheet or calculator, or confirm code actually ran |
| Feedback on your own idea | Keep | Ask for the strongest case against; get a human view |
| Long, many-step project in one chat | Keep | Break into steps, restate key facts, review each step |

"Keep" does not mean AI never touches the job. It means the result is yours to produce or verify, and the model's version is a suggestion.

![Chart: fit grid of 13 everyday tasks in three bands. Strong (5): drafts, summarizing pasted documents, reformatting, explaining, brainstorming. Check it (4): translation, formulas and scripts, facts without search, statistics and citations. Don't rely on it (4): recent news, pricing math, feedback on your own idea, long multi-step projects. Each row ends with a short "what to do instead" note.](https://lowob.com/assets/research/learn-ai/what-ai-is-good-and-bad-at-1.svg)
*The chart's three bands (Strong, Check it, Don't rely on it) are this module's Hand over, Check and Keep.*

## Worked example: a proposal by tomorrow afternoon

*Illustrative.* You run a one-person consultancy. You had a discovery call this morning and want a proposal draft ready by the end of the day.

**The tempting version:** "What's the average day rate for a marketing consultant in Austin? I want to quote $1,200, is that fair?" The model has no live market data, may invent a figure, and is primed to agree with the $1,200 you already offered.

**The version that works:** "Here are my call notes, the client's website copy, two past proposals and my price list [pasted]. Draft a proposal for a 6-week engagement using my usual structure. Then list the three strongest objections this client might raise to the price."

**What you hand over:** turning messy notes into a problem statement, matching your past structure, drafting the scope, listing likely questions.

**What you check, line by line:**

1. Every fact about the client's business, against their site or your notes.
2. Every number, total and date, recalculated in a spreadsheet.
3. Any industry statistic: opened at the source, or deleted.
4. The tone: does it promise anything you cannot deliver?

**What you keep:** the price, the final scope, and whether this client is a good fit. Asking "What is weak about this proposal?" helps. The model's praise is not a reason to send it.

The draft takes twenty minutes instead of two hours, plus twenty more of checking. That trade, drafting time for checking time, is the real value of these tools, and it is the pattern for the rest of this course.

## Hand over, check, keep

- **Hand over:** first drafts, summaries of material you supply, reformatting, explanations and brainstorms.
- **Check yourself:** every fact, name, number, date and link in the result, plus anything translated or coded.
- **Keep by hand:** prices, totals, the final call on your own ideas, and anything where being wrong costs a client.

**Practice: start your list.** Write down ten tasks from last week. Sort each into Hand over, Check or Keep using the fit table. Then pick one "Check" task, ask the same question in two fresh chats and compare the answers. Where they differ is where your checking belongs. Keep the list: every module in this course adds a line to it. Ten minutes.

## Common questions

### What is an AI model in simple terms?
A very large set of numbers, learned from text, that turns what you type into a likely reply. It practiced next-word prediction on huge amounts of text, then was tuned with human feedback to act as a helpful assistant. It is not a database, a search engine or a person.

### What is AI best at?
Working with language you give it: drafting, summarizing, reformatting, explaining, brainstorming, translating, first-pass code and pulling points out of a long document. These jobs reward fluent, likely-sounding text, and you can check the result in a minute or two.

### Can ChatGPT or Claude do math reliably?
Not on their own for anything precise. Without a tool, the model is predicting what the answer looks like. When it can run code, it calculates instead of guessing. For money or anything that matters, use a spreadsheet or check that the tool actually ran.

### Why does AI agree with everything I say?
That is called sycophancy. Models are tuned partly on human ratings, and people rate agreeable answers higher. Anthropic's 2023 research found the pattern across five leading assistants, and OpenAI rolled back a GPT-4o update in April 2025 for being overly flattering. Ask for the strongest case against your idea instead.

### What is a knowledge cutoff?
The date after which a model learned little or nothing in training. Anthropic lists June 2026 as the reliable knowledge cutoff for Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5. Anything newer reaches the model only through search, connected tools or what you paste in.

### Why does AI give a different answer each time?
Each reply is generated fresh, word by word, with some randomness built in, so the same prompt can produce different wording or even different conclusions. Run a question twice in fresh chats: where the answers disagree is where you need to check.

## Sources
- [Why language models hallucinate (OpenAI, September 5, 2025)](https://openai.com/index/why-language-models-hallucinate/), accessed December 14, 2026
- [Sycophancy in GPT-4o: what happened and what we're doing about it (OpenAI, April 29, 2025)](https://openai.com/index/sycophancy-in-gpt-4o/), accessed December 14, 2026
- [Towards understanding sycophancy in language models (Anthropic, October 23, 2023)](https://www.anthropic.com/research/towards-understanding-sycophancy-in-language-models), accessed December 14, 2026
- [Reduce hallucinations (Claude Developer Platform docs)](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations), accessed December 14, 2026
- [Code execution tool (Claude Developer Platform docs)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool), accessed December 14, 2026
- [Grounding with Google Search (Gemini API docs)](https://ai.google.dev/gemini-api/docs/grounding), accessed December 14, 2026
- [Effective context engineering for AI agents (Anthropic, September 29, 2025)](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), accessed December 14, 2026
- [Measuring AI ability to complete long tasks (METR, March 19, 2025)](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/), accessed December 14, 2026
- [How people are using ChatGPT (OpenAI, September 15, 2025)](https://openai.com/index/how-people-are-using-chatgpt/), accessed December 14, 2026
- [How ChatGPT and our foundation models are developed (OpenAI Help Center)](https://help.openai.com/en/articles/7842364-how-chatgpt-and-our-foundation-models-are-developed), accessed December 14, 2026
- [Models overview (Claude Platform Docs)](https://platform.claude.com/docs/en/about-claude/models/overview), accessed December 14, 2026

## Next move
Course home: [AI Without the Pitch](https://lowob.com/research/learn/ai/) · Next: [Module 2: Good prompts vs bad prompts, side by side](https://lowob.com/research/learn/ai/good-prompts-vs-bad-prompts/)

Going deeper: [What is a large language model?](https://lowob.com/research/what-is-a-large-language-model/) · [What is a reasoning model?](https://lowob.com/research/what-is-a-reasoning-model/) · [What AI agents still cannot do](https://lowob.com/research/what-ai-agents-still-cannot-do/) · [The AI Dictionary](https://lowob.com/research/dictionary/)

Working out where AI fits in the business and what it should cost? **lowob** READ, starting from $2,000, set by scope on a free one-hour consultation. [Book **lowob** READ →](https://lowob.com/the-read/)

Want your own AI setup built around how you work? **lowob** CORTEX, starting from $500, set by scope on a free one-hour consultation. [Book **lowob** CORTEX →](https://lowob.com/cortex/)
