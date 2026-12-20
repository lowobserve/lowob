# Write an FAQ from real customer questions

groundcontrol by **lowob** BETA · Skills library · Content writing · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Groups messy customer questions from email, chat or calls into a clean FAQ with short, direct answers drawn only from your own docs.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: faq-from-real-questions
description: "Builds an FAQ section from real customer questions (support tickets, sales calls, chat logs, community threads): groups duplicates, phrases each question the way customers ask it, writes a direct 40-to-80-word answer from supplied docs only, and flags questions the docs can't answer. Output suits FAQ pages, help centers and FAQPage schema. Use when building or refreshing FAQs."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/faq-from-real-questions/
---
# Write an FAQ from real customer questions

## Step 1: Group the questions
Read every question. Merge ones that ask the same thing. Count how many times each came up. Keep the customer's own words for the question; tidy grammar only.

## Step 2: Answer from the docs
For each question, find the answer in the docs, policies or notes the user provided.
- Start with the direct answer (yes, no, the number, the step). Then one or two sentences of detail.
- 40 to 80 words.
- If the docs don't answer it, write `NO ANSWER IN DOCS` and say what's missing. Don't guess policies, prices or timelines.

## Step 3: Order and output
Sort by how often each was asked. Output:
1. The FAQ (question, answer).
2. A list of unanswered questions for the team.
3. Optional: say "Want FAQPage schema?" and offer to run the schema skill (14).
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write an FAQ from real customer questions

## Step 1: Group the questions
Read every question. Merge ones that ask the same thing. Count how many times each came up. Keep the customer's own words for the question; tidy grammar only.

## Step 2: Answer from the docs
For each question, find the answer in the docs, policies or notes the user provided.
- Start with the direct answer (yes, no, the number, the step). Then one or two sentences of detail.
- 40 to 80 words.
- If the docs don't answer it, write `NO ANSWER IN DOCS` and say what's missing. Don't guess policies, prices or timelines.

## Step 3: Order and output
Sort by how often each was asked. Output:
1. The FAQ (question, answer).
2. A list of unanswered questions for the team.
3. Optional: say "Want FAQPage schema?" and offer to run the schema skill (14).
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `faq-from-real-questions`; Claude packages it for you to add. Or make a folder named `faq-from-real-questions`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/faq-from-real-questions/` (for you) or `.claude/skills/faq-from-real-questions/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/faq-from-real-questions` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Make an FAQ from these customer questions, using our policy notes.

QUESTIONS
- can i change my delivery date??
- how do I move my delivery
- do you deliver on sundays
- whats the return window
- can I return a sale item
- is there a fee to return

POLICY NOTES
Delivery: Mon-Sat. Customers can change the delivery date up to 48 hours before, in My Orders. Returns: 30 days from delivery, full refund to original payment. Sale items: final sale.
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
- can i change my delivery date??
- how do I move my delivery
- do you deliver on sundays
- whats the return window
- can I return a sale item
- is there a fee to return
```

**After (the skill's output)**

```text
FAQ

Can I change my delivery date? (asked 2 times)
Yes, up to 48 hours before your delivery. Go to My Orders, pick the order and choose a new date. Inside 48 hours, the date can't be changed.

Do you deliver on Sundays? (asked 1 time)
No. We deliver Monday through Saturday.

What's the return window? (asked 1 time)
30 days from the day your order is delivered. Returns get a full refund to your original payment method.

Can I return a sale item? (asked 1 time)
No. Sale items are final sale and can't be returned.

Unanswered (not in the policy notes)
- Is there a fee to return? NO ANSWER IN DOCS. The notes say "full refund" but don't say who pays return shipping or whether there's a fee.
- Changing a date inside 48 hours: the notes say "up to 48 hours before" but not whether support can make exceptions.
```

## Make it yours

- Paste a month of ticket subjects; the counts tell you what goes at the top.
- Add your support tone from the brand voice card (02).
- Re-run monthly and compare: new questions are product or copy problems worth fixing upstream.

## When it goes wrong

| What you see | What to do |
|---|---|
| It answers a question the docs don't cover. | Point to Step 2: unanswered goes to the team list. |
| Answers are too long for an FAQ. | Cap at 60 words and ask for the direct answer in the first five words. |
| Questions are rewritten into marketing language. | Keep customer wording: 'tidy grammar only'. |

## Tools this skill uses

- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)
- **ChatGPT**: [groundcontrol entry](https://lowob.com/cortex/tools/chatgpt/)
- **Help Scout**: [groundcontrol entry](https://lowob.com/synapse/tools/help-scout/)
- **Zendesk AI Agents**: [groundcontrol entry](https://lowob.com/synapse/tools/zendesk-ai-agents/)
- **Fin**: [groundcontrol entry](https://lowob.com/synapse/tools/fin/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Write a content brief](/research/ground-control/skills/write-a-content-brief/): Turns a topic and a target reader into a one-page brief a writer (or an agent) can execute: angle, questions to answer, outline, sources, and how you'll know it worked.
- [Turn one article into five posts](/research/ground-control/skills/one-article-to-five-posts/): Breaks one article into five different social posts, each built around a different idea from the piece, ready for a person to review and schedule.
- [Write a newsletter from rough notes](/research/ground-control/skills/newsletter-from-notes/): Turns a pile of links, bullet notes and half-thoughts into a readable newsletter issue with a subject line, a lead story and short items, ready for a person to review and send.

## Record

| Field | Value |
|---|---|
| id | lowob/faq-from-real-questions |
| job | content-writing |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
