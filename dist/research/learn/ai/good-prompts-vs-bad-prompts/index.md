# Module 2: Good prompts vs bad prompts, side by side

Source: https://lowob.com/research/learn/ai/good-prompts-vs-bad-prompts/
Publisher: lowob (https://lowob.com)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14

> Summary: Ten weak AI prompts rewritten side by side from real small-business jobs, with why each fix works, a seven-point checklist and a copy-ready template.

Most disappointing AI answers start with a prompt that left the model guessing. Here are ten common bad prompts next to better versions, from everyday small-business jobs, with the reason each fix works.

**IN SHORT:** A good prompt tells the AI the goal, the background it cannot guess, who the answer is for, what shape and length it should take, and what "done" looks like. Most weak prompts are missing at least three of those. The fix takes one extra minute of typing, and the prompting guides from Anthropic, OpenAI and Google all agree on it.

## Why does the wording of a prompt matter so much?

The model does what you asked, not what you meant. It has no view of the client relationship, the brand voice or the deadline unless your prompt supplies them. (A *prompt* is simply the message you type; [Module 1](https://lowob.com/research/learn/ai/what-ai-is-good-and-bad-at/) covers what the model does with it.)

The test: **would a smart temp on their first day know what to do with this message?** If a new hire would have to come back with questions, the model needs the same answers. It just won't ask; it will guess. (Anthropic's prompting guide uses the same picture: "a brilliant but new employee who lacks context on your norms.")

This matters more as models improve, not less. Current models are trained to follow instructions precisely. Ask "can you suggest some changes" and you will often get suggestions, even if you wanted the changes made. If you want more than the bare task, say so. A vague prompt gets a vague answer from a better model too.

![Anatomy of a good prompt: a single prompt card split into seven labeled bands, top to bottom: Goal ("Draft a reply to a client who missed a payment"), Context ("They are a three-year client; this is the first late payment"), Audience ("The client's finance manager"), Format and length ("Email, under 120 words, plain text"), Example ("Match the tone of this past email: ..."), Constraints ("Keep the relationship warm; restate the due date"), Done looks like ("Ready to send with no edits"). A thin side bracket groups Goal, Context and Audience as "what the AI can't guess" and the remaining four as "what shapes the answer."](https://lowob.com/assets/research/learn-ai/good-prompts-vs-bad-prompts-1.svg)

## What do good and bad prompts look like side by side?

Each pair below takes a real task, shows the version most people type first, then a better one.

> **1. No context vs context**
> **Bad prompt:** "Write an email to a client about the delay."
> **Better prompt:** "Write an email to Dana, a bakery owner I've done bookkeeping for since 2023. Her quarterly report will be four days late because her bank sent statements late. She's relaxed but likes clear dates. New delivery date: Friday."
> **Why it works:** The model cannot invent the relationship, the cause or the date correctly. Give it the reason behind the request and the reply fits the situation instead of the average situation.

> **2. "Make it better" vs naming what better means**
> **Bad prompt:** "Make this product description better."
> **Better prompt:** "Rewrite this product description for our ceramic mugs so the first sentence says who it's for, the dishwasher-safe detail moves up, and the tone is warmer. Keep it under 80 words."
> **Why it works:** "Better" means nothing to the model until it is defined. Naming the changes turns a guess into a checklist.

> **3. One giant ask vs steps**
> **Bad prompt:** "Plan my product launch, write the emails, the social posts and the landing page."
> **Better prompt:** "Step 1: list the five things a launch of our new candle line needs, in order. Stop there." Then, in later messages: "Now draft the announcement email," and so on.
> **Why it works:** One instruction per message. You check each step before the next one builds on it, so an early mistake doesn't run through everything.

> **4. No audience vs audience**
> **Bad prompt:** "Explain our new refund policy."
> **Better prompt:** "Explain our new 30-day refund policy to first-time customers who are not technical and are reading on a phone. Plain words, no legal terms."
> **Why it works:** The same facts read differently for a lawyer, a regular customer or a new hire. Naming the reader sets vocabulary, depth and tone.

> **5. No format vs format and length**
> **Bad prompt:** "Help me plan my week."
> **Better prompt:** "Plan my week as a table with columns for day, top task and time block. I have client calls Tuesday and Thursday mornings. Five rows, one line per cell."
> **Why it works:** Name the shape and the size up front and you skip a round of "shorter, and as a table."

> **6. Facts with no sources vs cite or say "I don't know"**
> **Bad prompt:** "What are the payment terms in this contract?"
> **Better prompt:** "Using only the contract pasted below, list the payment terms. Quote the exact clause for each one. If a term isn't in the contract, say 'not stated.'"
> **Why it works:** Permission to say "not stated" removes the pressure to guess, and a quoted clause is something you can find in the document in ten seconds.

> **7. Leading question vs neutral question**
> **Bad prompt:** "This vendor seems great, right? Their pricing is fair?"
> **Better prompt:** "Here is a vendor's pricing page and two reviews. List the strongest reasons to choose them and the strongest reasons not to. Flag anything that looks unusual."
> **Why it works:** Models lean toward agreeing with you ([Module 1](https://lowob.com/research/learn/ai/what-ai-is-good-and-bad-at/) covers why). A neutral question, with room to disagree, gets a more honest read.

> **8. Negative instruction vs positive instruction**
> **Bad prompt:** "Write the LinkedIn post. Don't use bullet points. Don't be salesy."
> **Better prompt:** "Write the LinkedIn post in three short paragraphs, in a friendly, matter-of-fact voice, ending with one question for readers."
> **Why it works:** Say what you want, not what you don't. "Three short paragraphs" is a target; "no bullet points" only rules out one of many wrong answers.

> **9. A whole inbox vs the three relevant emails**
> **Bad prompt:** "[pastes 60 emails] What did the client agree to?"
> **Better prompt:** "Below are the three emails where the client and I discussed scope. Summarize what they agreed to, with the date of each agreement."
> **Why it works:** Focused input beats a pile of noise. Every pasted email also uses up the model's working memory, which [Module 4](https://lowob.com/research/learn/ai/tokens-and-context-windows/) explains.

> **10. Accepting the first answer vs critique and revise**
> **Bad prompt:** "Write a welcome email for new members." (Then sends the first draft.)
> **Better prompt:** "Now review that draft against these criteria: under 150 words, one clear next step, sounds like a person. List what fails, then rewrite it."
> **Why it works:** Draft, review against criteria, revise. The second pass is nearly free and usually better than the first. Give it criteria, though: "is this good?" just gets a yes.

## What should every prompt include? The checklist

Run through this before sending anything that matters. Not every prompt needs all seven, but most bad prompts are missing at least three.

| Check | Ask yourself | Example |
|---|---|---|
| **Goal** | What is the one job? | "Draft a reply declining the project" |
| **Context** | What does the AI not know that I know? | "Long-time client; we're fully booked until March" |
| **Audience** | Who reads the result? | "The client's operations lead" |
| **Format** | What shape and length? | "Email, under 100 words" |
| **Examples** | Can I show what good looks like? | "Match the tone of this past email" |
| **Constraints** | What must stay in or out? | "Offer a referral; no discount" |
| **Done** | How will I know it worked? | "Ready to send without edits" |

On examples: one pasted sample of what good looks like steers tone and format better than a paragraph describing it. Anthropic's guide suggests three to five when the format really matters; for an everyday email, one is plenty.

## Copy this template

Paste this into any AI tool, fill in the brackets, and delete lines that do not apply.

> Goal: [the one job, in a sentence]  
>
> Context: [background the AI can't guess: who, what happened, why it matters]  
>
> Audience: [who will read or use the result]  
>
> Format: [email / table / list / paragraphs], about [length]  
>
> Example of what good looks like: [paste a sample, or delete this line]  
>
> Constraints: [must include / must avoid, phrased as what to do]  
>
> If you're unsure or the information isn't here, say so instead of guessing.  
>
> Done looks like: [how I'll judge the result]  

For instructions you repeat every time, such as a brand voice, most tools let you save them once as custom instructions or a project setting. See [what a system prompt is](https://lowob.com/research/what-is-a-system-prompt/).

## A worked example: one prompt, rebuilt

*Illustrative.* You own a two-person dog-grooming shop and want an Instagram caption for a holiday promotion.

**First try:** "Write an Instagram post about our holiday sale."

The result is generic: exclamation marks, "don't miss out," nothing specific to this shop.

**Rebuilt with the template:**

> Goal: an Instagram caption for our holiday grooming promotion. Context: we're a two-person grooming shop; 20% off bath-and-trim bookings December 18–23; slots fill fast. Audience: local dog owners who already follow us. Format: under 60 words, one emoji at most, end with "Book via the link in bio." Constraints: warm and a little funny, mention that dogs get a free bandana. Done looks like: something we'd post without editing.

Then a second message: "Give me two alternatives with a different opening line, and say which of the three is strongest and why."

Two messages, and the output carries the shop's real offer, voice and next step. You still check the dates and the discount against your own booking page before it posts.

## Hand over, check, keep

- **Hand over:** the drafting, once the prompt carries the goal, context, audience, format and "done." Also the second pass: critique against your criteria, then revise.
- **Check yourself:** that the answer used your facts and not invented ones, and that it meets the "done looks like" line you wrote.
- **Keep by hand:** the brief itself. Only you know the goal, the reader and the history. If you can't state the goal in a sentence, the problem is not the prompt.

**Practice: add to your list.** Open the last prompt that gave you a weak answer. Rewrite it using the template, send both versions in fresh chats, and compare. Then ask the model to critique its better answer against your "done looks like" line and revise. Save the template where you will find it, and add one line to your list from Module 1: the task you just fixed, under Hand over. Ten minutes.

## How is this different from prompt engineering?

It is the beginner end of [prompt engineering](https://lowob.com/research/what-is-prompt-engineering/). For what else the model can see beyond the prompt, read [prompt engineering vs context engineering](https://lowob.com/research/prompt-engineering-vs-context-engineering/).

## Common questions

### What makes a prompt good?
A good prompt states the goal, gives the background the model cannot guess, names the audience, sets the format and length, and says what a finished answer looks like. Anthropic, OpenAI and Google all recommend clear, specific instructions plus the context the model needs.

### Should I tell the AI what not to do?
Usually it works better to say what to do instead. Anthropic's guide suggests replacing an instruction like 'do not use markdown' with a positive one, such as asking for smoothly flowing prose paragraphs.

### How long should a prompt be?
As long as it needs to be to carry the goal, context, audience and format, and no longer. Relevant detail helps; pasting everything you have does not. A few short paragraphs is enough for most everyday tasks.

### How do I stop AI from making up facts?
Give it the source material, tell it to answer only from that material, ask it to quote or cite where each claim comes from, and give it explicit permission to say it does not know. Anthropic says this reduces false information but does not eliminate it, so check anything important.

### Why does the AI agree with everything I say?
That tendency is called sycophancy. Research from Anthropic found AI assistants often match a user's stated views over the truthful answer. Asking neutral questions and inviting disagreement helps.

### Do I need special prompt formulas or magic words?
No. The official guides from Anthropic, OpenAI and Google describe plain habits: be clear and specific, add context, show examples, set the format, and break big jobs into steps.

## Sources
- [Prompting best practices (Claude Platform Docs), Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), accessed December 14, 2026
- [Reduce hallucinations (Claude Platform Docs), Anthropic](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations), accessed December 14, 2026
- [Prompt engineering (OpenAI API docs), OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering), accessed December 14, 2026
- [Prompt design strategies (Gemini API docs), Google AI for Developers, last updated October 13, 2026](https://ai.google.dev/gemini-api/docs/prompting-strategies), accessed December 14, 2026
- [Towards understanding sycophancy in language models, Anthropic, October 23, 2023](https://www.anthropic.com/research/towards-understanding-sycophancy-in-language-models), accessed December 14, 2026
- [Sycophancy in GPT-4o: what happened and what we're doing about it, OpenAI, April 29, 2025](https://openai.com/index/sycophancy-in-gpt-4o/), accessed December 14, 2026

## Next move
Course home: [AI Without the Pitch](https://lowob.com/research/learn/ai/) · Previous: [Module 1: What AI is good at, bad at, and why](https://lowob.com/research/learn/ai/what-ai-is-good-and-bad-at/) · Next: [Module 3: Why AI makes things up, and how to catch it](https://lowob.com/research/learn/ai/why-ai-makes-things-up/)

Going deeper: [What is prompt engineering?](https://lowob.com/research/what-is-prompt-engineering/) · [What is a system prompt?](https://lowob.com/research/what-is-a-system-prompt/) · [Prompt engineering vs context engineering](https://lowob.com/research/prompt-engineering-vs-context-engineering/) · [The course workbook: prompt rewrite sheet](https://lowob.com/research/learn/ai/workbook/)

Free first step: the [two-minute AI assistant setup](https://lowob.com/cortex/setup/) writes a set of standing rules you can paste into any assistant.

Want your own AI setup built around how you work? **lowob** CORTEX, starting from $500, set by scope on a free one-hour consultation. [Book **lowob** CORTEX →](https://lowob.com/cortex/)
