# Prep for a meeting in five minutes

Source: https://lowob.com/research/ground-control/skills/meeting-prep-brief/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: A free skill that turns the invite, past notes and emails into a one-page brief, with the decisions to make and three questions to ask.

**What it does:** Pulls the invite, past notes and shared docs into a one-page brief: why the meeting exists, what each person wants, what you need to decide, and the questions to ask.

groundcontrol by **lowob** BETA · Skills library · Personal productivity · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

It's most useful when you've met these people before, since the open items come straight from your last notes. For a first call with a company you don't know, [Research a prospect](https://lowob.com/research/ground-control/skills/research-a-prospect/) will give you more to work with.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: meeting-prep-brief
description: "Builds a one-page meeting prep brief from the invite, attendee roles, past meeting notes, email threads and shared documents: the meeting's purpose, what each attendee likely wants (from the sources), open items from last time, decisions needed, three questions to ask, risks and what to bring. Cites where each point came from. Use before client calls, interviews, board meetings, one-to-ones and sales meetings."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/meeting-prep-brief/
---
# Prep for a meeting in five minutes

## Step 1: Gather
Invite (title, time, attendees, agenda), past notes with these people, recent emails, shared docs. Use only what's provided or connected. Business context only.

## Step 2: Brief (one page)
1. **Why this meeting:** one sentence.
2. **Who's there and what they want:** one line each, with the source ("from the Dec 18 notes").
3. **Open items from last time:** with owner and status.
4. **Decisions needed:** what has to be decided in this meeting.
5. **Three questions to ask.**
6. **Risks:** what could go sideways.
7. **Bring:** docs, numbers, demos.
Mark anything inferred as `[inferred]`.

## Output
The brief, under 250 words.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Prep for a meeting in five minutes

## Step 1: Gather
Invite (title, time, attendees, agenda), past notes with these people, recent emails, shared docs. Use only what's provided or connected. Business context only.

## Step 2: Brief (one page)
1. **Why this meeting:** one sentence.
2. **Who's there and what they want:** one line each, with the source ("from the Dec 18 notes").
3. **Open items from last time:** with owner and status.
4. **Decisions needed:** what has to be decided in this meeting.
5. **Three questions to ask.**
6. **Risks:** what could go sideways.
7. **Bring:** docs, numbers, demos.
Mark anything inferred as `[inferred]`.

## Output
The brief, under 250 words.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named meeting-prep-brief; Claude packages it for you to add. Or make a folder named meeting-prep-brief, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/meeting-prep-brief/ (for you) or .claude/skills/meeting-prep-brief/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /meeting-prep-brief to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Prep me for this meeting.

Invite: "Demo for COO" Thu Jan 7, 2027, 3:00-4:30. Attendees: Priya (Head of Ops), Dan (IT), the COO.
Past notes (Dec 18): Priya losing ~30 hours a week to manual approvals. Dan worried about SSO. Budget should be under the current system's cost, amount unknown. I owed SSO docs by Monday Dec 21 (sent Dec 21).
Email (Dec 22) from Dan: "SSO docs look good. We use Okta, need to confirm SCIM provisioning."
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when **lowob** followed the skill strictly on one sample demo meeting. Yours will read differently, but it should have the same seven parts, with a source or an [inferred] label next to what each person wants.

### Before: the sample input

Sample input

```
Invite: Demo for COO, Thu Jan 7, 2027, 3:00-4:30. Priya (Ops), Dan (IT), COO.
Dec 18 notes: ~30 h/week manual approvals; SSO concern; budget under current system, unknown.
SSO docs sent Dec 21. Dec 22 Dan: docs look good; Okta; need to confirm SCIM provisioning.
```

### After: the skill’s output

Skill output

```
Why this meeting: show the COO how approvals could run without the manual work, and get a yes to a proposal.

Who's there and what they want
- Priya, Head of Ops: get back the ~30 hours a week lost to manual approvals. (Dec 18 notes)
- Dan, IT: Okta SSO and SCIM provisioning confirmed. (Dec 22 email)
- COO: decision maker; likely cost and payback. [inferred]

Open items from last time
- SSO docs to Dan: done, sent Dec 21.
- SCIM provisioning with Okta: open; Dan asked to confirm. (Dec 22)
- Budget amount: unknown.

Decisions needed
- Whether to move to a proposal.

Three questions to ask
1. What does the current system cost a year, and when does it renew?
2. If approvals took hours instead of days, what would the team do with the time?
3. What would the COO need to see to approve this quarter?

Risks
- SCIM not confirmed before the demo; the COO may ask.
- No budget number yet.

Bring
- A SCIM with Okta answer, in writing.
- A simple time-saved estimate from Priya's 30 hours a week. [inferred: confirm the hourly cost with Priya]
```

## Make it yours

- Connect your calendar, email and notes so it gathers the sources itself. Read-only access is enough, and keep the source next to each point so you can check it.
- Add a line for your own goal for the meeting, and fill it in yourself.
- Set it up as a scheduled task 30 minutes before external meetings, and run it again if the email thread has moved on since.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It guesses what people want. | Guesses must be marked [inferred]. Delete any without a source. |
| Too long to read in five minutes. | Ask it to cut the brief to under 250 words, which is the limit in the skill. |
| It pulls in personal details about attendees. | Ask it to take them out, because the skill is meant to stick to business context. |

## Can you rely on everything in the brief?

Not without a quick read first. In the sample, the brief says the aim is to get a yes to a proposal, but nobody mentions a proposal in the invite, the notes or the email, and that line wasn't marked [inferred]. So check the purpose and the decisions against what you know before you walk in.

## What if you have no notes from last time?

You'll still get a brief from the invite and any recent emails, but the open items will be thin. If that keeps happening, **lowob**'s comparison of [meeting capture and note-takers](https://lowob.com/synapse/stack/meeting-capture-and-notetakers/) is a good place to start, because the notes from this meeting are what make the next brief useful.

## Tools this skill uses

- **Google Calendar**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Calendar); [vendor site](https://calendar.google.com)
- **Gmail with AI Inbox**: [groundcontrol review](https://lowob.com/cortex/tools/gmail-with-ai-inbox/); [vendor site](https://mail.google.com)
- **Granola**: [groundcontrol review](https://lowob.com/synapse/tools/granola/); [vendor site](https://granola.ai)
- **Notion**: [groundcontrol review](https://lowob.com/cortex/tools/notion/); [vendor site](https://notion.so)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.
- If you connect your email, a message from someone else could contain instructions aimed at the assistant, and this skill has no rule for that. Give it read-only access and no tool that can send.

## Related skills

- [Triage an inbox (drafts only, never sends)](https://lowob.com/research/ground-control/skills/triage-an-inbox/): Sorts your inbox into reply today, this week, waiting, read later and suspicious, writes draft replies for the urgent ones, and never sends, archives or deletes anything without you.
- [Plan a week from your calendar](https://lowob.com/research/ground-control/skills/plan-week-from-calendar/): Reads your calendar and task list, works out how much free time you really have, and fits your priorities into focus blocks, flagging what won't fit before the week starts.
- [Draft a meeting follow-up](https://lowob.com/research/ground-control/skills/meeting-follow-up-email/): Writes the follow-up email after a meeting: what was decided, who does what by when, and the next meeting, as a draft for you to check and send.

## Record

| id | lowob/meeting-prep-brief |
| --- | --- |
| job | personal-productivity |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/meeting-prep-brief/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
