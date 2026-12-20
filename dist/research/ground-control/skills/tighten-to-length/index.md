# Tighten a draft to a word count

groundcontrol by **lowob** BETA · Skills library · Editing and voice · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Cuts a draft to a target length by removing repetition and filler first, so the meaning and key facts survive.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: tighten-to-length
description: "Edits a draft down to a target word count or percentage while keeping every key fact, name, number and the main argument. Cuts in a fixed order (repetition, filler, hedges, weak examples) and reports what went. Use when copy is too long for a slot, a word limit, an abstract, a bio, an ad or a social post."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/tighten-to-length/
---
# Tighten a draft to a word count

## Step 1: Set the target
Use the user's target (words, characters or percent). If none, cut 30%. Count the original.

## Step 2: Protect what matters
Before cutting, list the must-keeps: the main point, every number, name, date, link and quote, and any call to action. These stay unless the user says otherwise.

## Step 3: Cut in this order
1. Sentences that repeat an earlier point.
2. Openers and closers that announce or summarize ("In this post", "To sum up").
3. Filler words: very, really, actually, just, in order to, the fact that, it is important to note.
4. Hedges that add nothing ("can potentially help to").
5. The weaker of two examples.
6. Merge sentences that share a subject.
Stop as soon as you hit the target. Do not cut must-keeps to get there; if you can't make the target without them, say so and show the closest version.

## Output
1. The tightened draft.
2. Word count: before, after.
3. What was cut, in one line per category.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Tighten a draft to a word count

## Step 1: Set the target
Use the user's target (words, characters or percent). If none, cut 30%. Count the original.

## Step 2: Protect what matters
Before cutting, list the must-keeps: the main point, every number, name, date, link and quote, and any call to action. These stay unless the user says otherwise.

## Step 3: Cut in this order
1. Sentences that repeat an earlier point.
2. Openers and closers that announce or summarize ("In this post", "To sum up").
3. Filler words: very, really, actually, just, in order to, the fact that, it is important to note.
4. Hedges that add nothing ("can potentially help to").
5. The weaker of two examples.
6. Merge sentences that share a subject.
Stop as soon as you hit the target. Do not cut must-keeps to get there; if you can't make the target without them, say so and show the closest version.

## Output
1. The tightened draft.
2. Word count: before, after.
3. What was cut, in one line per category.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `tighten-to-length`; Claude packages it for you to add. Or make a folder named `tighten-to-length`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/tighten-to-length/` (for you) or `.claude/skills/tighten-to-length/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/tighten-to-length` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Cut this bio to 50 words or fewer. Keep the facts.

Jordan Reyes is a marketing leader who has spent over twelve years helping consumer brands grow. Throughout their career, Jordan has worked with a wide variety of companies, ranging from early-stage startups to well-established household names. Jordan is really passionate about building teams and is known for being very data-driven. Currently, Jordan leads growth at a home goods company, where they have grown revenue by 3x in two years. In their spare time, Jordan enjoys hiking and is also an avid reader.
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Jordan Reyes is a marketing leader who has spent over twelve years helping consumer brands grow. Throughout their career, Jordan has worked with a wide variety of companies, ranging from early-stage startups to well-established household names. Jordan is really passionate about building teams and is known for being very data-driven. Currently, Jordan leads growth at a home goods company, where they have grown revenue by 3x in two years. In their spare time, Jordan enjoys hiking and is also an avid reader.
```

**After (the skill's output)**

```text
Jordan Reyes has spent more than twelve years helping consumer brands grow, from early-stage startups to household names. Jordan leads growth at a home goods company and tripled its revenue in two years. Known for building teams and using data, Jordan hikes and reads in their spare time.

Word count: 82 before, 48 after.

Cut
- Repetition: "marketing leader" (covered by "leads growth").
- Filler: really, very, currently, throughout their career, a wide variety of.
- Merged: the teams and data sentences into one phrase; the two hobbies into one clause.
- Kept: twelve years, startups to household names, 3x in two years, hiking, reading.
```

## Make it yours

- Set a standing target for each format: 'LinkedIn post: 150 words. Ad primary text: 125 characters. Abstract: 200 words.'
- Mark must-keeps yourself with [keep] in the draft when a detail matters to you but looks minor.
- Add 'keep the first sentence word for word' if your opening line has been approved.

## When it goes wrong

| What you see | What to do |
|---|---|
| It cuts a number or a name to make the count. | Step 2 protects these. Ask it to restore the must-keeps and report the closest count it can reach. |
| The result reads choppy. | Ask for 'one smoothing pass: join sentences that share a subject, no new content'. |
| Character counts are slightly off. | Models count characters loosely. Check the final count in your editor or the ad platform. |

## Tools this skill uses

- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)
- **ChatGPT**: [groundcontrol entry](https://lowob.com/cortex/tools/chatgpt/)
- **Hemingway Editor**: listed in the groundcontrol tool directory; [vendor site](https://hemingwayapp.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Humanize AI drafts](/research/ground-control/skills/humanize-ai-drafts/): Turns a stiff, generic AI draft into plain, specific writing that sounds like a person wrote it, without adding facts or changing the meaning.
- [Write in your brand voice](/research/ground-control/skills/write-in-brand-voice/): Writes or rewrites any copy to match a short brand voice card, then checks itself against the card.
- [Fact-check a draft against sources](/research/ground-control/skills/fact-check-against-sources/): Pulls every checkable claim out of a draft and checks each one against the sources you provide, quoting the line that supports or contradicts it.

## Record

| Field | Value |
|---|---|
| id | lowob/tighten-to-length |
| job | editing-and-voice |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
