# Track AI answer citations

Source: https://lowob.com/research/ground-control/skills/track-ai-answer-citations/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Builds a fixed set of buyer questions, then logs whether AI assistants mention and cite you in their answers, so you can track it month to month.

**What it does:** Builds a fixed set of buyer questions, then logs whether AI assistants mention and cite you in their answers, so you can track it month to month.

groundcontrol by **lowob** BETA · Skills library · AI search visibility · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing to sign off, because the skill only reads and drafts.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: track-ai-answer-citations
description: "Sets up and runs AI search visibility tracking: builds a fixed prompt set of real buyer questions, logs answers from assistants like ChatGPT, Claude, Gemini, Perplexity and Copilot, records whether the brand is mentioned, cited (with URL), how it's described and which competitors appear, and summarizes share of answers over time. Use for AEO and GEO tracking, AI visibility reports and checking what AI says about a brand."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/track-ai-answer-citations/
---
# Track AI answer citations

## Part A: Build the question set (once)
From the business description, write 15 to 25 questions real buyers would ask an assistant. Mix:
- Category ("best [category] for [use case]")
- Problem ("how do I [problem the product solves]")
- Comparison ("[brand] vs [competitor]", "alternatives to [competitor]")
- Brand ("what is [brand]", "is [brand] any good")
- Local or niche, if it applies.
Write them the way people type, not as keywords. Keep the set fixed so months compare.

## Part B: Log answers (each run)
For each answer the user pastes or a connected tool returns, record one row:
date / assistant / question / brand mentioned (Y/N) / cited (Y/N, with URL) / position (first, middle, late, not mentioned) / how the brand is described / competitors mentioned / accuracy issues.
- Record only what the answer says. Don't guess what an assistant "would" say.
- Note that answers vary by session, location and account. One run is a sample, not a fact.

## Part C: Summarize
- Mention rate: answers mentioning the brand / total answers, overall and per assistant.
- Citation rate: answers citing a brand URL / total.
- Top competitors by mentions.
- Any wrong facts about the brand, and which page should be fixed to correct them.
- Three actions (for example: create a page answering a question where competitors are cited and you aren't; fix inaccurate facts at the source; get listed on pages assistants cite).

## Rules
Asking assistants questions is fine. Don't automate scraping of any assistant against its terms; use official tools, APIs, or tracking products that do this properly.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Track AI answer citations

## Part A: Build the question set (once)
From the business description, write 15 to 25 questions real buyers would ask an assistant. Mix:
- Category ("best [category] for [use case]")
- Problem ("how do I [problem the product solves]")
- Comparison ("[brand] vs [competitor]", "alternatives to [competitor]")
- Brand ("what is [brand]", "is [brand] any good")
- Local or niche, if it applies.
Write them the way people type, not as keywords. Keep the set fixed so months compare.

## Part B: Log answers (each run)
For each answer the user pastes or a connected tool returns, record one row:
date / assistant / question / brand mentioned (Y/N) / cited (Y/N, with URL) / position (first, middle, late, not mentioned) / how the brand is described / competitors mentioned / accuracy issues.
- Record only what the answer says. Don't guess what an assistant "would" say.
- Note that answers vary by session, location and account. One run is a sample, not a fact.

## Part C: Summarize
- Mention rate: answers mentioning the brand / total answers, overall and per assistant.
- Citation rate: answers citing a brand URL / total.
- Top competitors by mentions.
- Any wrong facts about the brand, and which page should be fixed to correct them.
- Three actions (for example: create a page answering a question where competitors are cited and you aren't; fix inaccurate facts at the source; get listed on pages assistants cite).

## Rules
Asking assistants questions is fine. Don't automate scraping of any assistant against its terms; use official tools, APIs, or tracking products that do this properly.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named track-ai-answer-citations; Claude packages it for you to add. Or make a folder named track-ai-answer-citations, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/track-ai-answer-citations/ (for you) or .claude/skills/track-ai-answer-citations/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /track-ai-answer-citations to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Part A and B. Business: a bookkeeping service for independent restaurants, called Ledgerline. Competitors: TableBooks, Bench-style generic services.

Write the question set (keep it to 6 for this test), then log these two sample answers I pasted. (These are sample texts for testing, not real assistant output.)

ANSWER 1 (assistant: Assistant X, question: "best bookkeeping service for restaurants")
"Popular options include TableBooks, which specializes in restaurants, and general services like Bench. Smaller firms such as Ledgerline also focus on independent restaurants. [source: tablebooks.example/pricing]"

ANSWER 2 (assistant: Assistant Y, question: "what is Ledgerline")
"Ledgerline is a payroll software company for retailers. [source: ledgerline.example/about]"
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. The log should still show two mentions, one citation and the wrong description flagged under accuracy issues.

### Before: the sample input

Sample input

```
Business: Ledgerline, bookkeeping for independent restaurants. Competitors: TableBooks, generic services.
Answer 1 (Assistant X, "best bookkeeping service for restaurants"): mentions TableBooks, Bench, and Ledgerline; cites tablebooks.example/pricing.
Answer 2 (Assistant Y, "what is Ledgerline"): calls Ledgerline payroll software for retailers; cites ledgerline.example/about.
```

### After: the skill’s output

Skill output

```
Part A: question set (test size: 6)
1. What's the best bookkeeping service for restaurants?
2. How do I do bookkeeping for a small restaurant?
3. Ledgerline vs TableBooks
4. Alternatives to TableBooks for an independent restaurant
5. What is Ledgerline?
6. Do restaurants need a specialist bookkeeper or will a general one do?

Part B: log
| Date | Assistant | Question | Mentioned | Cited | Position | Described as | Competitors | Accuracy issues |
|---|---|---|---|---|---|---|---|---|
| 2026-12-20 | Assistant X | best bookkeeping service for restaurants | Y | N (cited tablebooks.example/pricing) | late | "smaller firm" focused on independent restaurants | TableBooks, Bench | none |
| 2026-12-20 | Assistant Y | what is Ledgerline | Y | Y (ledgerline.example/about) | first | "payroll software company for retailers" | none | Wrong: Ledgerline is a bookkeeping service for restaurants |

Part C: summary (2 answers, sample only)
- Mention rate: 2 of 2. Citation rate: 1 of 2.
- Competitor mentions: TableBooks 1, Bench 1.
- Wrong fact: Assistant Y describes Ledgerline as payroll software for retailers and cites ledgerline.example/about. Check that page first: if it is vague or out of date, rewrite its first paragraph to say plainly what Ledgerline is and who it serves.
Actions
1. Fix the about page's opening line so it states the category and customer.
2. Assistant X cites TableBooks' pricing page. Publish a clear Ledgerline pricing or "how it works" page.
3. Run the full 15-to-25 question set monthly on each assistant you care about.
```

**What changed and why:** The test used sample answers written for the test (said so in the prompt), because the point was to show the logging and the summary. Real runs use real answers.

## Make it yours

- Keep the question set and the log in one sheet: one tab for questions, one row per answer.
- Tracking tools such as Profound, Peec AI, Otterly.AI and SE Ranking's AI features run prompt sets on a schedule, so you can paste their exports into Parts B and C.
- Add a 'local' column if location changes answers for your business.
- Pair it with [Make your brand facts match everywhere](https://lowob.com/research/ground-control/skills/brand-facts-consistency/) to fix wrong descriptions at the source.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| Results swing wildly between runs. | That's normal. Run each question two or three times per month and track rates, not single answers. |
| It fills in answers it didn't see. | Part B says to record only what the answer says. Paste the answer text or use a tool export. |
| You want it to scrape assistants automatically. | Use official APIs or a tracking product, and don't automate against an assistant's terms. |

## How many answers do you need each month?

Enough that one odd answer doesn't move the rate. With 15 questions, three assistants and two runs of each, you'd log 90 answers a month, and at 25 questions and three runs it's 225. If that's more pasting than you'll keep up with, drop an assistant before you change the questions, because the months only compare if the question set stays fixed. The sample logs two answers, so its rates show you the format and nothing more.

## Is being cited always good news?

Not if the answer gets you wrong. In the sample, Assistant Y cites Ledgerline's own about page and still calls a restaurant bookkeeping service a payroll software company for retailers. Assistant X does the opposite, describing Ledgerline correctly while linking to a competitor's pricing page. Read the "described as" column before the rates, and fix a wrong fact first, since someone who asked about you by name is already interested.

## Tools this skill uses

- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Gemini**: [groundcontrol review](https://lowob.com/synapse/tools/gemini/); [vendor site](https://gemini.google.com)
- **Perplexity**: [groundcontrol review](https://lowob.com/synapse/tools/perplexity/); [vendor site](https://perplexity.ai)
- **Profound**: [groundcontrol review](https://lowob.com/synapse/tools/profound/); [vendor site](https://tryprofound.com)
- **Peec AI**: [groundcontrol review](https://lowob.com/synapse/tools/peec-ai/); [vendor site](https://peec.ai)
- **Otterly.AI**: [groundcontrol review](https://lowob.com/synapse/tools/otterly-ai/); [vendor site](https://otterly.ai)
- **SE Ranking**: [groundcontrol review](https://lowob.com/synapse/tools/se-ranking/); [vendor site](https://seranking.com)
- **Google Sheets**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Sheets); [vendor site](https://sheets.google.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Make a page quotable for AI answers](https://lowob.com/research/ground-control/skills/answer-first-rewrite/): Rewrites a section so it opens with a direct, self-contained answer that search engines and AI assistants can quote, followed by the detail.
- [Check which AI crawlers can read your site](https://lowob.com/research/ground-control/skills/ai-crawler-access-check/): Reads your robots.txt and tells you, crawler by crawler, which AI search and training bots can reach your site, then helps you write the rules you actually want.
- [Make your brand facts match everywhere](https://lowob.com/research/ground-control/skills/brand-facts-consistency/): Compares how your business is described on your site, profiles and directory listings, finds the mismatches that confuse search engines and AI assistants, and writes one canonical fact sheet.

## Record

| id | lowob/track-ai-answer-citations |
| --- | --- |
| job | ai-search-visibility |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/track-ai-answer-citations/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
