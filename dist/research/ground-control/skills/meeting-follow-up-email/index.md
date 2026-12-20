# Draft a meeting follow-up

groundcontrol by **lowob** BETA · Skills library · Sales and CRM · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Writes the follow-up email after a meeting: what was decided, who does what by when, and the next meeting, as a draft for you to check and send.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** A person checks the recap and approves and sends the email themselves.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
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

```text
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

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `meeting-follow-up-email`; Claude packages it for you to add. Or make a folder named `meeting-follow-up-email`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/meeting-follow-up-email/` (for you) or `.claude/skills/meeting-follow-up-email/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/meeting-follow-up-email` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Draft the follow-up from these notes. To: Priya and Dan. From: Jamie.

Dec 18 call. Priya losing ~30 hrs/week on manual approvals. Dan needs SSO docs: I send by Monday. Demo for the COO early January, Priya to suggest dates. Budget: under current system's cost. Dan to check which SSO provider they use.
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Dec 18 call. Priya losing ~30 hrs/week on manual approvals. Dan needs SSO docs: I send by Monday. Demo for the COO early January, Priya to suggest dates. Budget: under current system's cost. Dan to check which SSO provider they use.
```

**After (the skill's output)**

```text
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
- Pair with the CRM update skill (38) so the email and the CRM say the same thing.

## When it goes wrong

| What you see | What to do |
|---|---|
| It makes up dates for other people's tasks. | Unknown dates stay [date?]. Fill them or ask in the email. |
| Too formal or too chummy. | Tell it the relationship: new client, long-time customer, teammate. |
| Includes something said off the record. | Remove it before sending; add 'skip anything marked private' to the notes habit. |

## Tools this skill uses

- **Gmail with AI Inbox**: [groundcontrol entry](https://lowob.com/cortex/tools/gmail-with-ai-inbox/)
- **Superhuman Mail**: [groundcontrol entry](https://lowob.com/cortex/tools/superhuman-mail/)
- **Granola**: [groundcontrol entry](https://lowob.com/synapse/tools/granola/)
- **Fathom**: [groundcontrol entry](https://lowob.com/synapse/tools/fathom/)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves email. Before any of that happens, a person checks the recap and approves and sends the email themselves.

## Related skills

- [Turn call notes into a CRM update](/research/ground-control/skills/call-notes-to-crm-update/): Reads sales call notes or a transcript and writes the CRM update: stage, next step with a date, people, budget, timeline, risks, as a list a person approves before it's saved.
- [Research a prospect](/research/ground-control/skills/research-a-prospect/): Builds a one-page account brief on a target company, with every fact dated and sourced, likely priorities, fit, and three honest opening angles.
- [Clean CRM records](/research/ground-control/skills/clean-crm-records/): Finds duplicates, inconsistent fields and broken values in a CRM export and produces a change list for a person to approve. It never merges or deletes on its own.

## Record

| Field | Value |
|---|---|
| id | lowob/meeting-follow-up-email |
| job | sales-and-crm |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
