# Prep for a meeting in five minutes

groundcontrol by **lowob** BETA · Skills library · Personal productivity · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Pulls the invite, past notes and shared docs into a one-page brief: why the meeting exists, what each person wants, what you need to decide, and the questions to ask.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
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

```text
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

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `meeting-prep-brief`; Claude packages it for you to add. Or make a folder named `meeting-prep-brief`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/meeting-prep-brief/` (for you) or `.claude/skills/meeting-prep-brief/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/meeting-prep-brief` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Prep me for this meeting.

Invite: "Demo for COO" Thu Jan 7, 2027, 3:00-4:30. Attendees: Priya (Head of Ops), Dan (IT), the COO.
Past notes (Dec 18): Priya losing ~30 hours a week to manual approvals. Dan worried about SSO. Budget should be under the current system's cost, amount unknown. I owed SSO docs by Monday Dec 21 (sent Dec 21).
Email (Dec 22) from Dan: "SSO docs look good. We use Okta, need to confirm SCIM provisioning."
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Invite: Demo for COO, Thu Jan 7, 2027, 3:00-4:30. Priya (Ops), Dan (IT), COO.
Dec 18 notes: ~30 h/week manual approvals; SSO concern; budget under current system, unknown.
SSO docs sent Dec 21. Dec 22 Dan: docs look good; Okta; need to confirm SCIM provisioning.
```

**After (the skill's output)**

```text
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

- Connect your calendar, email and notes so it gathers sources itself; keep 'cite the source' on.
- Add a 'personal goal for this meeting' line you fill in yourself.
- Run it as a scheduled task 30 minutes before external meetings.

## When it goes wrong

| What you see | What to do |
|---|---|
| It guesses what people want. | Guesses must be marked [inferred]. Delete any without a source. |
| Too long to read in five minutes. | Hard cap: 250 words. |
| It pulls in personal details about attendees. | Business context only. Remove them. |

## Tools this skill uses

- **Google Calendar**: listed in the groundcontrol tool directory; [vendor site](https://calendar.google.com)
- **Gmail with AI Inbox**: [groundcontrol entry](https://lowob.com/cortex/tools/gmail-with-ai-inbox/)
- **Granola**: [groundcontrol entry](https://lowob.com/synapse/tools/granola/)
- **Notion**: [groundcontrol entry](https://lowob.com/cortex/tools/notion/)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Triage an inbox (drafts only, never sends)](/research/ground-control/skills/triage-an-inbox/): Sorts your inbox into reply today, this week, waiting, read later and suspicious, writes draft replies for the urgent ones, and never sends, archives or deletes anything without you.
- [Plan a week from your calendar](/research/ground-control/skills/plan-week-from-calendar/): Reads your calendar and task list, works out how much free time you really have, and fits your priorities into focus blocks, flagging what won't fit before the week starts.
- [Draft a meeting follow-up](/research/ground-control/skills/meeting-follow-up-email/): Writes the follow-up email after a meeting: what was decided, who does what by when, and the next meeting, as a draft for you to check and send.

## Record

| Field | Value |
|---|---|
| id | lowob/meeting-prep-brief |
| job | personal-productivity |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
