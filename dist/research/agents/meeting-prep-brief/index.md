# How to get a meeting prep brief before every call

Source: https://lowob.com/research/agents/meeting-prep-brief/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Get a 250-word brief before every meeting: who is there, open items, decisions needed and three questions. Read-only calendar access. Free skill.

<section id="answer">

**To prep for a meeting with an agent, give it the invite, your last notes with these people and any recent emails, and have it build a one-page brief under 250 words: why the meeting matters, who is there and what they want, open items, decisions needed, three questions, risks and what to bring. It marks anything it inferred, it reads your calendar and changes nothing, and the time it was built sits at the top so a stale brief is easy to spot.**

</section>

**IN SHORT:** A prep brief is a page you can read in two minutes before a call. The skill builds it from sources you hand it, labels every guess `[inferred]`, and says so when a source is missing instead of filling the gap. It never accepts, declines, moves or creates an event.

## Want this? Copy this skill

This skill builds a one-page brief before a meeting: why it matters, who is there and what they want, open items from last time, decisions needed, three questions, risks and what to bring. It marks anything inferred. It reads your calendar and notes, and changes nothing. It's the groundcontrol meeting-prep skill with four added rules.

```markdown
---
name: meeting-prep-brief
description: "Builds a one-page meeting prep brief from the invite, attendee roles, past meeting notes, email threads and shared documents: the meeting's purpose, what each attendee likely wants (from the sources), open items from last time, decisions needed, three questions to ask, risks and what to bring. Cites where each point came from. Use before client calls, interviews, board meetings, one-to-ones and sales meetings."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.1"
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

## Added rules for this piece
- Read only. If you are given calendar access, use a read-only scope. Never accept, decline, move or create an event.
- Keep the brief under 250 words. If a source is missing (no past notes), say so in one line instead of filling the gap.
- Do not include personal information about attendees beyond their role and what they said in earlier meetings.
- Put the time the brief was built at the top, so a stale brief is easy to spot.
```

## Try it in 5 minutes

**Install it once.** In the Claude app, save the block as `SKILL.md` inside a folder named `meeting-prep-brief`, ZIP the folder and upload it at Customize > Skills > + > "Upload a skill" (code execution needs to be on; see [Anthropic's skills article](https://support.claude.com/en/articles/12512180)). In Claude Code, save it to `.claude/skills/meeting-prep-brief/SKILL.md` for one project or `~/.claude/skills/meeting-prep-brief/SKILL.md` for all projects, then type `/meeting-prep-brief` ([Claude Code docs](https://code.claude.com/docs/en/skills)). In ChatGPT, paste the block with your input, or ask it to build you a skill from the text ([OpenAI](https://openai.com/academy/skills)). Which plans can add custom skills isn't confirmed for every app, so check yours.

Start a new chat and send the prompt below. The dates in the sample are invented, so don't worry about the calendar.

```text
Prep me for this meeting.

Invite: "Demo for COO" Thu Jan 7, 2027, 3:00-4:30. Attendees: Priya (Head of Ops), Dan (IT), the COO.
Past notes (Dec 18): Priya losing ~30 hours a week to manual approvals. Dan worried about SSO. Budget should be under the current system's cost, amount unknown. I owed SSO docs by Monday Dec 21 (sent Dec 21).
Email (Dec 22) from Dan: "SSO docs look good. We use Okta, need to confirm SCIM provisioning."
```

## What you should see

Tested by **lowob** on December 20, 2026. This is what came back when the skill was followed on the sample. Your wording will differ. The shape shouldn't. The run used the library version, before the four added rules. With them you should also see the time the brief was built at the top, and a one-line note for any missing source.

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

Look at the labels. The COO's motives and the hourly cost of Priya's time are marked `[inferred]`, because nobody said them. Everything else points back to a dated source.

## Make it yours

- Choose your sources: the invite, last notes, last emails, a shared document, the CRM record.
- Connect your calendar, email and notes so it gathers sources itself. Keep "cite the source" on, and keep calendar access read-only.
- Add a "personal goal for this meeting" line that you fill in yourself.
- Decide when it runs: 30 minutes before, or the evening before. A scheduled task can do either.

## When it goes wrong

| What you see | What to do |
|---|---|
| It guesses what people want. | Guesses must be marked `[inferred]`. Delete any without a source. |
| Too long to read in five minutes. | Hard cap: 250 words. |
| It pulls in personal details about attendees. | Business context only. Remove them. |
| The brief is a copy of the invite. | The skill needs past notes and open items. Give it the last meeting's notes. |

## Key facts

| Fact | Detail |
|---|---|
| Calendar read access | Google Calendar `events.list` takes `timeMin`, `timeMax`, `singleEvents` and `orderBy`; `calendar.readonly` and `calendar.events.readonly` are accepted scopes, so a prep agent can be read-only ([Google](https://developers.google.com/workspace/calendar/api/v3/reference/events/list)) |
| Note-taker prices | Fathom $19 a user a month ($15 annual); Granola $14 a user a month billed monthly; Fireflies from $10 a seat a month annual ($18 monthly); Otter $8.33 a month billed annually; Avoma $29 a recorder seat a month ($19 annual); Gong not published ([groundcontrol](https://lowob.com/research/ground-control/prices/)) |
| Locking the tool list | In the Claude Agent SDK, pair `allowed_tools` with `permission_mode="dontAsk"` ([Claude docs](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Claude pricing | Claude is $20 a month, or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/prices/)) |

## What goes into the brief?

Seven parts, in this order: why this meeting (one sentence), who's there and what they want (one line each, with the source), open items from last time with owner and status, decisions needed, three questions, risks, and what to bring. Anything inferred is labeled. The output stays under 250 words, which is the point. A brief you can't read before the call isn't a brief.

Visual: A brief is built from your calendar and notes before each meeting

1. Trigger: 30 minutes before
2. Input: Invite and past notes
3. Agent step: Gather open items
4. Agent step: Write the one-page brief
5. Person approves: You read it
6. Output: Brief in your hand

## What should you feed it?

Only what you have. The invite (title, time, attendees, agenda), notes from past meetings with these people, recent emails, and shared documents. Use business context only. If a source is missing, say so in one line rather than letting the agent fill the gap. In the sample, Dan's email about Okta and SCIM provisioning (a standard for syncing user accounts) turned into an open item and a risk, because the sources said it wasn't confirmed.

## How do you keep it read-only?

Give it a read-only calendar scope. Google's Calendar API lists `calendar.readonly` and `calendar.events.readonly` as accepted scopes for listing events, so a prep agent doesn't need write access. The skill's first added rule backs that up: never accept, decline, move or create an event. If you build this as an agent rather than pasting into a chat, pair `allowed_tools` with `permission_mode="dontAsk"` in the Claude Agent SDK, so unlisted tools aren't approved.

Visual: The prep agent reads your calendar and notes and writes one page

1. Model, used. Claude writes the brief.
2. Instructions, used. Library skill plus 4 added rules.
3. Skills, used. meeting-prep-brief v1.1.
4. Tools, used. Read-only calendar, notes, CRM.
5. Memory, used. Last meeting's notes.

## How do you spot a stale brief?

By the timestamp. The fourth added rule puts the time the brief was built at the top. A brief from Monday morning shouldn't be trusted at Thursday's call if Dan sent an email on Wednesday. If the thread has moved on, rerun it.

## Where do the notes come from?

From a note-taker, or from your own notes. A note-taker records and transcribes the call, and the notes feed the next brief. The prices from groundcontrol on December 20, 2026 are in the table above, and **lowob**'s comparison is in [meeting capture and note-takers](https://lowob.com/synapse/stack/meeting-capture-and-notetakers/). For the personal side, see [meeting notes and voice](https://lowob.com/cortex/stack/meeting-notes-and-voice/). For what to do with the notes afterward, see [how to turn call notes into CRM updates](https://lowob.com/research/agents/call-notes-to-crm-updates/).

**lowob**'s view: the skill is only as good as last time's notes. Without them, you get a polished page that says little. That's why the prep brief is the second half of a loop, with note-taking as the first.

## What does it look like in a team?

At Quillmoor, a made-up 12-person firm, each salesperson runs it 30 minutes before an external call, and the output goes to them alone. The ops lead gets one before the weekly leadership meeting. Nothing touches anyone's calendar.

Visual: Reading is automatic; scheduling and sending are a person

1. Runs alone: Read the invite and notes: Read only
2. Runs alone: Write the brief: Text
3. Needs a person: Change the meeting: You
4. Needs a person: Send anything to attendees: You
5. Never: Accept, decline or move events: Out of scope
6. Rule: Read-only calendar scope.

## What we'd do

1. Pick your next external meeting and gather the invite, last notes and last emails.
2. Run the skill and cross out anything without a source.
3. Send the brief to nobody. It's for you.
4. Add the notes from this meeting to your folder, so the next brief has material.
5. If you like it, schedule it for 30 minutes before external calls, with read-only calendar access.

If you plan your whole week from your calendar, that's a [**lowob** CORTEX](https://lowob.com/cortex/stack/email-and-calendar/) job.

## Common questions

### Does it need my calendar?

No. Paste the invite. Connecting a calendar is optional, and if you do, use a read-only scope.

### What does `[inferred]` mean?

The agent worked it out and no source said it. Check it or delete it.

### How long should the brief be?

Under 250 words. If it's longer, tell it to cut.

## Sources

- [Google, Calendar API events.list](https://developers.google.com/workspace/calendar/api/v3/reference/events/list)
- [Claude Agent SDK, permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/)
- Related on **lowob**: [meeting capture and note-takers](https://lowob.com/synapse/stack/meeting-capture-and-notetakers/), [meeting notes and voice](https://lowob.com/cortex/stack/meeting-notes-and-voice/), [Fathom](https://lowob.com/synapse/tools/fathom/), [meeting notes to CRM](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/), [weekly account review from CRM call notes](https://lowob.com/research/weekly-account-review-crm-call-notes/)

Want a prep routine for your sales team? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best AI Meeting Notetakers for 2027](https://lowob.com/synapse/stack/meeting-capture-and-notetakers/)
- [The Best AI Meeting Notes Apps and Voice Recorders for 2027](https://lowob.com/cortex/stack/meeting-notes-and-voice/)
- [How do you get meeting notes into the CRM automatically?](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/)
- [How to Run a Weekly Account Review From CRM and Call Notes](https://lowob.com/research/weekly-account-review-crm-call-notes/)
- [Fathom Review (2027)](https://lowob.com/synapse/tools/fathom/)
