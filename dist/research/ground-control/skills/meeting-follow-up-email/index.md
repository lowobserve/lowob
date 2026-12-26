# Draft a meeting follow-up

Source: https://lowob.com/research/ground-control/skills/meeting-follow-up-email/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Writes the follow-up email after a meeting: what was decided, who does what by when, and the next meeting, as a draft for you to check and send.

**What it does:** Writes the follow-up email after a meeting: what was decided, who does what by when, and the next meeting, as a draft for you to check and send.

groundcontrol by **lowob** BETA · Skills library · Sales and CRM · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** You check the recap, approve the email and send it yourself.

## What should a meeting follow-up email include?

What was decided, who's doing what by when, anything still open, and the next meeting. This skill keeps all of that under 150 words, and the sample email comes in under 100. It only knows what's in your notes, so run it soon after the call, while you'd still notice a wrong name or a promise nobody made.

The dates are the first thing to check. In the sample, "by Monday" became Monday, Dec 21, worked out from the date of the call, while the two tasks with no agreed date stay marked [date?]. Look at what it left out as well. Priya's 30 hours a week on manual approvals didn't make it into the email, and if you're the one selling, you'd probably want it back in, since that's the problem they told you they have.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: meeting-follow-up-email
description: "Drafts post-meeting follow-up emails from notes or a transcript: a one-line thank-you, decisions, action items with owners and dates, open questions, and the next step, in under 150 words. Marks anything uncertain. Drafts only; a person approves and sends. Use after sales calls, client meetings, interviews and internal syncs."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/meeting-follow-up-email/
---
# Draft a meeting follow-up

## Step 1: Pull from the notes
Decisions, action items (owner, task, date), open questions, next meeting. Only what's in the notes. If an owner or date wasn't agreed, write `[owner?]` or `[date?]`.

## Step 2: Write (under 150 words)
- Subject: "[Topic]: recap and next steps".
- One line of thanks, no gushing.
- "Decided:" bullets.
- "Next steps:" bullets, each "Who: what, by when."
- "Open:" questions, if any.
- The next meeting or the ask to set one.
Match the tone of the relationship (formal for a new client, casual for a teammate) if the user says which.

## Step 3: Hand off
"Draft only. Check names, dates and promises, then send it yourself." A person approves the email before it is sent. Don't send.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Draft a meeting follow-up

## Step 1: Pull from the notes
Decisions, action items (owner, task, date), open questions, next meeting. Only what's in the notes. If an owner or date wasn't agreed, write `[owner?]` or `[date?]`.

## Step 2: Write (under 150 words)
- Subject: "[Topic]: recap and next steps".
- One line of thanks, no gushing.
- "Decided:" bullets.
- "Next steps:" bullets, each "Who: what, by when."
- "Open:" questions, if any.
- The next meeting or the ask to set one.
Match the tone of the relationship (formal for a new client, casual for a teammate) if the user says which.

## Step 3: Hand off
"Draft only. Check names, dates and promises, then send it yourself." A person approves the email before it is sent. Don't send.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named meeting-follow-up-email, and Claude packages it for you to add. Or make a folder named meeting-follow-up-email, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin). Keep the folder name the same as the skill name, or the upload can fail. Custom skills need code execution turned on in Settings > Capabilities. On Team and Enterprise plans that's in the organization settings instead. Menu names move, so if yours look different, Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/meeting-follow-up-email/ (for you) or .claude/skills/meeting-follow-up-email/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /meeting-follow-up-email to call it. If you already added it in the Claude apps, Claude Code 2.1.273 or later can load it when you sign in with the same account.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to your requests, with the code execution tool included, because skills run in its container. A skill you've added in the Claude apps doesn't carry over to the API, so upload it there as well.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Draft the follow-up from these notes. To: Priya and Dan. From: Jamie.

Dec 18 call. Priya losing ~30 hrs/week on manual approvals. Dan needs SSO docs: I send by Monday. Demo for the COO early January, Priya to suggest dates. Budget: under current system's cost. Dan to check which SSO provider they use.
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when the skill was followed strictly on the notes from the Dec 18 call. Your email will be worded differently, but it should keep the same order: thanks, decisions, next steps with names, open questions.

### Before: the sample input

Sample input

```
Dec 18 call. Priya losing ~30 hrs/week on manual approvals. Dan needs SSO docs: I send by Monday. Demo for the COO early January, Priya to suggest dates. Budget: under current system's cost. Dan to check which SSO provider they use.
```

### After: the skill’s output

Skill output

```
Subject: Approvals: recap and next steps

Hi Priya and Dan,

Thanks for the time on Friday.

Decided:
- We'll set up a demo for your COO in early January.

Next steps:
- Jamie: send SSO documentation to Dan, by Monday, Dec 21.
- Dan: confirm which SSO provider you use, [date?].
- Priya: suggest a few early-January dates for the COO demo, [date?].

Open:
- Budget: you mentioned it should come in under the current system's cost. When you're ready, the current annual cost would help us put a proposal together.

Talk soon,
Jamie

Draft only. Check names, dates and promises, then send it yourself.
```

## Make it yours

- Add your signature and any standard links (calendar link, docs).
- Add 'always include the meeting recording link' if your notetaker provides one.
- Pair it with the [CRM update skill](https://lowob.com/research/ground-control/skills/call-notes-to-crm-update/) so the email and the CRM say the same thing.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It makes up dates for other people's tasks. | A date nobody agreed should stay as [date?]. Fill it in yourself or ask for it in the email. |
| Too formal or too chummy. | Tell it the relationship: new client, long-time customer, teammate. |
| It includes something said off the record. | Take it out before you send. Next time, mark private points in your notes and add 'skip anything marked private' to the skill. |

## Tools this skill uses

- **Gmail with AI Inbox**: [groundcontrol review](https://lowob.com/cortex/tools/gmail-with-ai-inbox/); [vendor site](https://mail.google.com)
- **Superhuman Mail**: [groundcontrol review](https://lowob.com/cortex/tools/superhuman-mail/); [vendor site](https://superhuman.com)
- **Granola**: [groundcontrol review](https://lowob.com/synapse/tools/granola/); [vendor site](https://granola.ai)
- **Fathom**: [groundcontrol review](https://lowob.com/synapse/tools/fathom/); [vendor site](https://fathom.video)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It writes an email but never sends it. A person checks the recap, approves the email and sends it themselves.

## Related skills

- [Turn call notes into a CRM update](https://lowob.com/research/ground-control/skills/call-notes-to-crm-update/): Reads sales call notes or a transcript and writes the CRM update: stage, next step with a date, people, budget, timeline, risks, as a list a person approves before it's saved.
- [Research a prospect](https://lowob.com/research/ground-control/skills/research-a-prospect/): Builds a one-page account brief on a target company, with every fact dated and sourced, likely priorities, fit, and three honest opening angles.
- [Clean CRM records](https://lowob.com/research/ground-control/skills/clean-crm-records/): Finds duplicates, inconsistent fields and broken values in a CRM export and produces a change list for a person to approve. It never merges or deletes on its own.

## Record

| id | lowob/meeting-follow-up-email |
| --- | --- |
| job | sales-and-crm |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/meeting-follow-up-email/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
