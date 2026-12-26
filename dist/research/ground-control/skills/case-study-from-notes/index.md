# Write a case study from interview notes

Source: https://lowob.com/research/ground-control/skills/case-study-from-notes/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Turns call notes into a short case study with every number traced to the notes and a customer approval step. Free AI skill with a tested sample.

**What it does:** Turns call notes or an interview transcript into a short, honest case study (problem, what changed, results), with every number traced back to the notes and a permission check before publishing.

groundcontrol by **lowob** BETA · Skills library · Content writing · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** The customer approves the final text, the quotes and any numbers in writing before it's published.

## What the notes need to have

Ask for a starting number and an ending number on the call, along with when the change happened, because the skill won't fill those in for you. A result with nothing to compare it to is hard for a buyer to believe. Get at least one sentence in the customer's own words too, since the pull quote is copied exactly. If the notes are thin on any of those, a short follow-up call will do more for you than a second draft. [How to write a B2B case study people believe](https://lowob.com/research/what-makes-a-case-study-believable/) has a checklist and an example.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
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

Paste-in version

```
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

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named case-study-from-notes; Claude packages it for you to add. Or make a folder named case-study-from-notes, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills need code execution turned on, which is in Settings > Capabilities on a personal plan and in Organization settings on Team and Enterprise. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/case-study-from-notes/ (for you) or .claude/skills/case-study-from-notes/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /case-study-from-notes to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. They don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Write an anonymous case study from these call notes.

Call notes: regional accounting firm, 12 staff. Before: client onboarding took "about three weeks, lots of back and forth by email." Switched to a shared intake form + checklist in their project tool in March. Now onboarding takes 8 to 10 days. Partner said: "Honestly, the biggest change is I'm not chasing people for documents anymore." Fewer emails, didn't measure how many. Want to try same for tax season.
```

## What you should see

Tested by **lowob** on December 20, 2026.

Here's what the skill wrote from the accounting firm's call notes. Yours will be worded differently, but it should run from the problem to what changed to the results, with a list of sources at the end.

The story comes to about 150 words, half the 300 the skill aims for, because the notes were one paragraph long. Two sentences also go past the notes, the one about staff "requesting, tracking and re-requesting documents" and the one saying every new client gets the same form. Neither shows up in the source list at the end, so compare the draft with that list and cut or confirm anything it doesn't cover. And ask whether 8 to 10 days means working days, since the headline says "under two" weeks.

### Before: the sample input

Sample input

```
Call notes: regional accounting firm, 12 staff. Before: client onboarding took "about three weeks, lots of back and forth by email." Switched to a shared intake form + checklist in their project tool in March. Now onboarding takes 8 to 10 days. Partner said: "Honestly, the biggest change is I'm not chasing people for documents anymore." Fewer emails, didn't measure how many. Want to try same for tax season.
```

### After: the skill’s output

Skill output

```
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

- Add the fixed sections from your own template, like industry, size, tools used and the call to action.
- For sales use, ask for a 100-word version and a three-bullet version as well.
- Keep the approval checklist for internal decks too, because customers notice quotes they didn't say.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It turns '8 to 10 days' into 'over 50% faster'. | Rule out worked-out numbers with 'Only numbers as they appear in the notes.' |
| Quotes are polished. | Remind it that quotes are word for word, and only filler like "um" can go. |
| The anonymous version still gives the customer away. | Ask it to list every detail that could identify them, then cut or blur those. |

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)
- **Granola**: [groundcontrol review](https://lowob.com/synapse/tools/granola/); [vendor site](https://granola.ai)
- **Fathom**: [groundcontrol review](https://lowob.com/synapse/tools/fathom/); [vendor site](https://fathom.video)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It never publishes or sends the case study. The customer approves the final text, quotes and any numbers in writing before it goes out.

## Related skills

- [Write a content brief](https://lowob.com/research/ground-control/skills/write-a-content-brief/): Turns a topic and a target reader into a one-page brief a writer (or an agent) can execute: angle, questions to answer, outline, sources, and how you'll know it worked.
- [Turn one article into five posts](https://lowob.com/research/ground-control/skills/one-article-to-five-posts/): Breaks one article into five different social posts, each built around a different idea from the piece, ready for a person to review and schedule.
- [Write a newsletter from rough notes](https://lowob.com/research/ground-control/skills/newsletter-from-notes/): Turns a pile of links, bullet notes and half-thoughts into a readable newsletter issue with a subject line, a lead story and short items, ready for a person to review and send.

## Record

| id | lowob/case-study-from-notes |
| --- | --- |
| job | content-writing |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/case-study-from-notes/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
