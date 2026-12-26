# How to get a meeting prep brief before every call

Source: https://lowob.com/research/agents/meeting-prep-brief/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Get a 250-word brief before every meeting: who is there, open items, decisions needed and three questions. Read-only calendar access. Free skill.

**To prep for a meeting with an agent, give it the invite, your last notes with these people and any recent emails, and have it build a one-page brief under 250 words: why the meeting matters, who is there and what they want, open items, decisions needed, three questions, risks and what to bring. It marks anything it inferred, it reads your calendar and changes nothing, and the time it was built sits at the top so a stale brief is easy to spot.**

**IN SHORT:** A prep brief is a page you can read in two minutes before a call. The skill builds it from the sources you hand it and labels every guess `[inferred]`, and when a source is missing it tells you instead of filling the gap. It never accepts, declines, moves or creates an event.

## Want this? Copy this skill

This skill builds you a one-page brief before a meeting, covering why it matters, who's there and what they want, open items from last time, decisions needed, three questions, risks and what to bring. It marks anything it inferred, and it reads your calendar and notes without changing them. It's the groundcontrol meeting-prep skill with four added rules.

```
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

**Install it once.** In the Claude app, save the block as `SKILL.md` inside a folder named `meeting-prep-brief`, ZIP the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills are available on every Claude plan, including Free, once code execution is turned on, though a Team or Enterprise owner can switch them off ([Anthropic's skills article](https://support.claude.com/en/articles/12512180)). In Claude Code, save it to `.claude/skills/meeting-prep-brief/SKILL.md` for one project or `~/.claude/skills/meeting-prep-brief/SKILL.md` for all projects, then type `/meeting-prep-brief` ([Claude Code docs](https://code.claude.com/docs/en/skills)). In ChatGPT, paste the block with your input, or ask it to build you a skill from the text ([OpenAI](https://openai.com/academy/skills)). **lowob** hasn't confirmed which ChatGPT plans include skills, so check yours.

Start a new chat and send the prompt below. The dates in the sample are invented, so don't worry about the calendar.

```
Prep me for this meeting.

Invite: "Demo for COO" Thu Jan 7, 2027, 3:00-4:30. Attendees: Priya (Head of Ops), Dan (IT), the COO.
Past notes (Dec 18): Priya losing ~30 hours a week to manual approvals. Dan worried about SSO. Budget should be under the current system's cost, amount unknown. I owed SSO docs by Monday Dec 21 (sent Dec 21).
Email (Dec 22) from Dan: "SSO docs look good. We use Okta, need to confirm SCIM provisioning."
```

## What you should see

**lowob** tested this on December 20, 2026, and the brief below is what came back from the sample. Expect different wording in the same layout. The run used the library version, before the four added rules, so with them you should also see the time the brief was built at the top, and a one-line note for any missing source.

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

Look at the labels. The COO's motives and the hourly cost of Priya's time are marked `[inferred]`, because nobody said them. The purpose, the proposal decision and the questions are suggestions too, and the sample sources never mention a proposal, so check them.

## Make it yours

- Choose your sources: the invite, last notes, last emails, a shared document, the CRM record.
- Connect your calendar, email and notes so it gathers sources itself. Keep "cite the source" on, and keep the access read-only. An email from someone else can contain instructions aimed at the assistant, so don't give it any tool that can send.
- Add a "personal goal for this meeting" line that you fill in yourself.
- Decide when it runs: 30 minutes before, or the evening before. A scheduled task can do either.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It guesses what people want. | Guesses must be marked `[inferred]`. Delete any without a source. |
| Too long to read in two minutes. | Hard cap: 250 words. |
| It pulls in personal details about attendees. | Business context only. Remove them. |
| The brief is a copy of the invite. | The skill needs past notes and open items. Give it the last meeting's notes. |

## Key facts

| Fact | Detail |
| --- | --- |
| Calendar read access | Google Calendar `events.list` takes `timeMin`, `timeMax`, `singleEvents` and `orderBy`; `calendar.readonly` and `calendar.events.readonly` are accepted scopes, so a prep agent can be read-only ([Google](https://developers.google.com/workspace/calendar/api/v3/reference/events/list)) |
| Note-taker prices | Fathom, Granola, Fireflies and Otter all have free plans. Paid: Fathom $19 a user a month ($15 annual); Granola $14 a user a month billed monthly; Fireflies from $10 a seat a month annual ($18 monthly); Otter $8.33 a month billed annually; Avoma $29 a recorder seat a month ($19 annual); Gong not published ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Locking the tool list | In the Claude Agent SDK, pair `allowed_tools` with `permission_mode="dontAsk"` ([Claude docs](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Claude pricing | Claude has a free plan with usage limits, and Pro is $20 a month, or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |

## What goes into the brief?

It has seven parts, in this order: why this meeting (one sentence), who's there and what they want (one line each, with the source), open items from last time with owner and status, decisions needed, three questions, risks, and what to bring. Anything inferred is labeled. The output stays under 250 words, which is the point, since a brief you can't read before the call isn't much use.

![A brief is built from your calendar and notes before each meeting. Steps: 30 minutes before; Invite and past notes; Gather open items; Write the one-page brief; You read it; Brief in your hand.](https://lowob.com/assets/agents/meeting-prep-brief-1.svg)

Read only, one page.

Text version of this visual

1. Trigger: 30 minutes before
2. Input: Invite and past notes
3. Agent step: Gather open items
4. Agent step: Write the one-page brief
5. Person approves: You read it
6. Output: Brief in your hand

## What should you feed it?

Only what you have, meaning the invite (title, time, attendees, agenda), notes from past meetings with these people, recent emails and shared documents. Stick to business context. If a source is missing, have the agent say so in one line rather than fill the gap. In the sample, Dan's email about Okta and SCIM provisioning (a standard for syncing user accounts) turned into an open item and a risk, because the sources said it wasn't confirmed.

## How do you keep it read-only?

Give it a read-only calendar scope. Google's Calendar API lists `calendar.readonly` and `calendar.events.readonly` as accepted scopes for listing events, so a prep agent doesn't need write access. The skill's first added rule backs that up: never accept, decline, move or create an event. If you build this as an agent rather than pasting into a chat, pair `allowed_tools` with `permission_mode="dontAsk"` in the Claude Agent SDK, so unlisted tools aren't approved.

![The prep agent reads your calendar and notes and writes one page. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/meeting-prep-brief-2.svg)

The prep agent reads your calendar and notes and writes one page

Text version of this visual

1. Model, used. Claude writes the brief.
2. Instructions, used. Library skill plus 4 added rules.
3. Skills, used. meeting-prep-brief v1.1.
4. Tools, used. Read-only calendar, notes, CRM.
5. Memory, used. Last meeting's notes.

## How do you spot a stale brief?

By the timestamp, which the fourth added rule puts at the top of the brief to show when it was built. You shouldn't trust a brief from Monday morning at Thursday's call if Dan sent an email on Wednesday, so if the thread has moved on, rerun it.

## Where do the notes come from?

From a note-taker, or from your own notes. A note-taker records and transcribes the call, and the notes feed the next brief. If you don't have one yet, start with a free plan, since [Fathom's](https://lowob.com/synapse/tools/fathom/) has unlimited recordings while Granola's only keeps 30 days of history. The prices from groundcontrol on December 20, 2026 are in the table above, and **lowob**'s comparison is in [meeting capture and note-takers](https://lowob.com/synapse/stack/meeting-capture-and-notetakers/). For the personal side, see [meeting notes and voice](https://lowob.com/cortex/stack/meeting-notes-and-voice/). For what to do with the notes afterward, see [how to turn call notes into CRM updates](https://lowob.com/research/agents/call-notes-to-crm-updates/).

**lowob**'s view is that the skill is only as good as last time's notes, and without them you get a polished page that says very little. That's why note-taking is the first half of a loop and the prep brief is the second.

## What does it look like in a team?

At Quillmoor, a made-up 12-person firm, each salesperson runs it 30 minutes before an external call, and the output goes to that person alone. The ops lead gets one before the weekly leadership meeting. Nothing touches anyone's calendar.

![Reading is automatic; scheduling and sending are a person. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/meeting-prep-brief-4.svg)

A brief must not change the calendar.

Text version of this visual

1. Runs alone: Read the invite and notes: Read only
2. Runs alone: Write the brief: Text
3. Needs a person: Change the meeting: You
4. Needs a person: Send anything to attendees: You
5. Never: Accept, decline or move events: Out of scope
6. Rule: Read-only calendar scope.

## What lowob would do

1. Pick your next external meeting and gather the invite, last notes and last emails.
2. Run the skill and cross out anything without a source.
3. Keep the brief to yourself. It's for you, so don't send it to anybody.
4. Add the notes from this meeting to your folder, so the next brief has material.
5. If you like it, schedule it for 30 minutes before external calls, with read-only calendar access.

If you plan your whole week from your calendar, that's a [**lowob** CORTEX](https://lowob.com/cortex/stack/email-and-calendar/) job.

## Common questions

### Does it need my calendar?

No, you can just paste the invite. Connecting a calendar is optional, and if you do, use a read-only scope.

### What does `[inferred]` mean?

It means the agent worked it out and no source said it, so check it or delete it.

### How long should the brief be?

Under 250 words. If it's longer, tell it to cut.

In this series · **lowob** AGENTS · Module 5: Commercial agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to triage your inbox with an agent that drafts but never sends](https://lowob.com/research/agents/inbox-triage/) Commercial agents
- [How to score and route inbound leads with an agent](https://lowob.com/research/agents/lead-scoring-and-routing/) Commercial agents
- [How to research a prospect with an agent](https://lowob.com/research/agents/ai-prospect-research/) Commercial agents
- [How to write outreach emails with an agent while a person approves each one](https://lowob.com/research/agents/outreach-drafts-with-approval/) Commercial agents
- [How to turn call notes into CRM updates without typing them in](https://lowob.com/research/agents/call-notes-to-crm-updates/) Commercial agents
- [How to keep CRM data clean with an agent](https://lowob.com/research/agents/crm-hygiene-agent/) Commercial agents
- [How to watch competitor pricing pages with an agent](https://lowob.com/research/agents/competitor-pricing-watch/) Commercial agents
- [How to get a weekly ad performance summary from an agent](https://lowob.com/research/agents/ad-performance-summary/) Commercial agents
- [How to turn a campaign brief into ad variants that fit each platform](https://lowob.com/research/agents/campaign-brief-to-ad-variants/) Commercial agents
- [How to triage support tickets and draft replies with an agent](https://lowob.com/research/agents/support-triage-and-reply-drafts/) Commercial agents
- [How to moderate a community and keep an FAQ current with an agent](https://lowob.com/research/agents/community-moderation-and-faq/) Commercial agents
- [How to prepare a QBR and a renewal with an agent](https://lowob.com/research/agents/qbr-and-renewal-prep/) Commercial agents

## Next move

Check your calendar for the next external meeting, paste the invite and your last notes into the skill, and go through everything it marked as inferred. If you didn't have any notes to paste, that's the part to fix first, so bring that to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-meeting-prep-brief) Starts with a free one-hour consultation.

## Sources

- [Google, Calendar API events.list](https://developers.google.com/workspace/calendar/api/v3/reference/events/list)
- [Claude Agent SDK, permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- Related on **lowob**: [meeting capture and note-takers](https://lowob.com/synapse/stack/meeting-capture-and-notetakers/), [meeting notes and voice](https://lowob.com/cortex/stack/meeting-notes-and-voice/), [Fathom](https://lowob.com/synapse/tools/fathom/), [meeting notes to CRM](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/), [weekly account review from CRM call notes](https://lowob.com/research/weekly-account-review-crm-call-notes/)

Want a prep routine for your sales team? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

Checked December 20, 2026, with Anthropic's skills article rechecked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to get a meeting prep brief before every call. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/meeting-prep-brief/](https://lowob.com/research/agents/meeting-prep-brief/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the free plans for note-takers and Claude.
- December 23, 2026: Corrected the reading time in the troubleshooting table, added a safety note on connecting email, and updated the steps for adding the skill to Claude.
- December 20, 2026: First published.
