# Write a case study from interview notes

groundcontrol by **lowob** BETA · Skills library · Content writing · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Turns call notes or an interview transcript into a short, honest case study (problem, what changed, results), with every number traced back to the notes and a permission check before publishing.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** The customer approves the final text, quotes and any numbers in writing before it is published.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: case-study-from-notes
description: "Drafts a customer case study from interview notes or a transcript: headline, one-line summary, the before, what they did, results with numbers only from the notes, a pull quote taken word for word, and an approval checklist. Can anonymize the customer. Use for case studies, customer stories, testimonials pages and sales one-pagers."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/case-study-from-notes/
---
# Write a case study from interview notes

## Step 1: Pull the facts
From the notes, list: who the customer is (or how to describe them if anonymous), the problem in their words, what they tried before, what they did, results with numbers, and quotable lines.

## Step 2: Draft (300 to 500 words)
- **Headline:** the result, plainly ("How a 12-person agency cut reporting time in half").
- **Summary:** one sentence.
- **Before:** the problem, using their words.
- **What changed:** what they did, in order.
- **Results:** bullets. Every number must appear in the notes. If the notes give a range or estimate, say so.
- **Pull quote:** copy a line word for word. Don't polish quotes beyond removing filler like "um".
- If the user asked for anonymous: replace names with a description (industry, size, region) and remove details that would identify them.

## Step 3: Approval checklist
List every number and quote with where it came from in the notes. End with: "Send to the customer for written approval before publishing." Never publish or send it yourself.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write a case study from interview notes

## Step 1: Pull the facts
From the notes, list: who the customer is (or how to describe them if anonymous), the problem in their words, what they tried before, what they did, results with numbers, and quotable lines.

## Step 2: Draft (300 to 500 words)
- **Headline:** the result, plainly ("How a 12-person agency cut reporting time in half").
- **Summary:** one sentence.
- **Before:** the problem, using their words.
- **What changed:** what they did, in order.
- **Results:** bullets. Every number must appear in the notes. If the notes give a range or estimate, say so.
- **Pull quote:** copy a line word for word. Don't polish quotes beyond removing filler like "um".
- If the user asked for anonymous: replace names with a description (industry, size, region) and remove details that would identify them.

## Step 3: Approval checklist
List every number and quote with where it came from in the notes. End with: "Send to the customer for written approval before publishing." Never publish or send it yourself.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `case-study-from-notes`; Claude packages it for you to add. Or make a folder named `case-study-from-notes`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/case-study-from-notes/` (for you) or `.claude/skills/case-study-from-notes/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/case-study-from-notes` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Write an anonymous case study from these call notes.

Call notes: regional accounting firm, 12 staff. Before: client onboarding took "about three weeks, lots of back and forth by email." Switched to a shared intake form + checklist in their project tool in March. Now onboarding takes 8 to 10 days. Partner said: "Honestly, the biggest change is I'm not chasing people for documents anymore." Fewer emails, didn't measure how many. Want to try same for tax season.
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Call notes: regional accounting firm, 12 staff. Before: client onboarding took "about three weeks, lots of back and forth by email." Switched to a shared intake form + checklist in their project tool in March. Now onboarding takes 8 to 10 days. Partner said: "Honestly, the biggest change is I'm not chasing people for documents anymore." Fewer emails, didn't measure how many. Want to try same for tax season.
```

**After (the skill's output)**

```text
How a 12-Person Accounting Firm Cut Client Onboarding From Three Weeks to Under Two

Summary: A regional accounting firm replaced email back-and-forth with one intake form and a checklist, and onboarding dropped to 8 to 10 days.

Before
Bringing on a new client took "about three weeks, lots of back and forth by email." Staff spent that time requesting, tracking and re-requesting documents.

What changed
In March, the firm set up a shared intake form and an onboarding checklist inside the project tool it already used. Every new client now gets the same form, and the team works from the same checklist.

Results
- Onboarding now takes 8 to 10 days, down from about three weeks.
- Fewer emails during onboarding (not measured).
- Next: the firm plans to use the same approach for tax season.

"Honestly, the biggest change is I'm not chasing people for documents anymore."
Partner, regional accounting firm

Sources in the notes
- "about three weeks": quoted in notes.
- 8 to 10 days: notes.
- March: notes.
- Fewer emails: notes say not measured; stated that way.
- Pull quote: word for word.
- 12 staff, regional: notes.

Send to the customer for written approval before publishing.
```

## Make it yours

- Add your case study template's fixed sections (industry, size, tools used, CTA).
- For sales use, ask for a 100-word version and a three-bullet version too.
- Keep the approval checklist even for internal decks; customers notice quotes they didn't say.

## When it goes wrong

| What you see | What to do |
|---|---|
| It rounds '8 to 10 days' into 'over 50% faster'. | Ban derived numbers: 'Only numbers as they appear in the notes.' |
| Quotes are polished. | Remind it: word for word, filler words only. |
| Anonymous version is still identifiable. | Ask it to list every detail that could identify the customer, then cut or blur them. |

## Tools this skill uses

- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)
- **ChatGPT**: [groundcontrol entry](https://lowob.com/cortex/tools/chatgpt/)
- **Granola**: [groundcontrol entry](https://lowob.com/synapse/tools/granola/)
- **Fathom**: [groundcontrol entry](https://lowob.com/synapse/tools/fathom/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves posting. Before any of that happens, the customer approves the final text, quotes and any numbers in writing before it is published.

## Related skills

- [Write a content brief](/research/ground-control/skills/write-a-content-brief/): Turns a topic and a target reader into a one-page brief a writer (or an agent) can execute: angle, questions to answer, outline, sources, and how you'll know it worked.
- [Turn one article into five posts](/research/ground-control/skills/one-article-to-five-posts/): Breaks one article into five different social posts, each built around a different idea from the piece, ready for a person to review and schedule.
- [Write a newsletter from rough notes](/research/ground-control/skills/newsletter-from-notes/): Turns a pile of links, bullet notes and half-thoughts into a readable newsletter issue with a subject line, a lead story and short items, ready for a person to review and send.

## Record

| Field | Value |
|---|---|
| id | lowob/case-study-from-notes |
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
