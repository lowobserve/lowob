# Plan a week from your calendar

groundcontrol by **lowob** BETA · Skills library · Personal productivity · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Reads your calendar and task list, works out how much free time you really have, and fits your priorities into focus blocks, flagging what won't fit before the week starts.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** A person approves before any calendar hold is created and before anything is moved, declined or sent to others.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: plan-week-from-calendar
description: "Plans a work week from a calendar and task list: totals meeting time and free time per day, estimates task hours, places focus blocks for the top priorities before their deadlines, adds buffers, flags overload and suggests what to move, decline or delegate. Proposes calendar holds only; a person approves before any event is created, moved or declined. Use for Sunday or Monday planning, time blocking and workload checks."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/plan-week-from-calendar/
---
# Plan a week from your calendar

## Step 1: Inputs
Working hours, calendar events for the week, tasks with time estimates and due dates, and the top one to three priorities. If tasks have no estimates, ask or estimate and mark them `[est]`.

## Step 2: Free time
Per day: working hours minus meetings = free time. Treat gaps under 30 minutes as unusable. Show the math.

## Step 3: Fit the work
- Place the top priorities first, in the largest free blocks, before their due dates.
- Keep 20% of free time unplanned as buffer.
- Batch small tasks (email, admin) into one daily slot.
- Put prep right before the meeting it's for, with a gap.

## Step 4: Check the load
Total task hours vs usable free time minus buffer. If over, say by how much and suggest what to move, shorten, decline or delegate.

## Output
1. Day-by-day plan (time, block).
2. Load check.
3. Proposed calendar holds, listed. "A person approves before any hold is created or any meeting is moved or declined." Don't create, move or decline events yourself.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Plan a week from your calendar

## Step 1: Inputs
Working hours, calendar events for the week, tasks with time estimates and due dates, and the top one to three priorities. If tasks have no estimates, ask or estimate and mark them `[est]`.

## Step 2: Free time
Per day: working hours minus meetings = free time. Treat gaps under 30 minutes as unusable. Show the math.

## Step 3: Fit the work
- Place the top priorities first, in the largest free blocks, before their due dates.
- Keep 20% of free time unplanned as buffer.
- Batch small tasks (email, admin) into one daily slot.
- Put prep right before the meeting it's for, with a gap.

## Step 4: Check the load
Total task hours vs usable free time minus buffer. If over, say by how much and suggest what to move, shorten, decline or delegate.

## Output
1. Day-by-day plan (time, block).
2. Load check.
3. Proposed calendar holds, listed. "A person approves before any hold is created or any meeting is moved or declined." Don't create, move or decline events yourself.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `plan-week-from-calendar`; Claude packages it for you to add. Or make a folder named `plan-week-from-calendar`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/plan-week-from-calendar/` (for you) or `.claude/skills/plan-week-from-calendar/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/plan-week-from-calendar` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Plan my week of Jan 4, 2027. Work hours 9 to 5.

Meetings: Mon 10-11 team, 2-3 client call; Tue 9-12 workshop; Wed 1-2 one-to-one; Thu 10-11 team, 3-4:30 demo; Fri none.
Tasks: Q1 plan draft (6 h, due Thu); proposal for a prospect (3 h, due Wed); prep the Thursday demo (1.5 h); send 1099 documents to the accountant (1 h, due Jan 15); email and admin (30 min a day).
Top priority: the Q1 plan.
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Week of Jan 4, 2027, 9-5. Mon 10-11, 2-3. Tue 9-12. Wed 1-2. Thu 10-11, 3-4:30. Fri free.
Tasks: Q1 plan 6 h (Thu); prospect proposal 3 h (Wed); demo prep 1.5 h; 1099s 1 h (Jan 15); email/admin 30 min a day. Priority: Q1 plan.
```

**After (the skill's output)**

```text
Free time
| Day | Work hours | Meetings | Free |
|---|---|---|---|
| Mon Jan 4 | 8 | 2 | 6 |
| Tue Jan 5 | 8 | 3 | 5 |
| Wed Jan 6 | 8 | 1 | 7 |
| Thu Jan 7 | 8 | 2.5 | 5.5 |
| Fri Jan 8 | 8 | 0 | 8 |
| Total | 40 | 8.5 | 31.5 |

Load check: tasks total 14 hours (6 + 3 + 1.5 + 1 + 2.5 for email). Usable after a 20% buffer: about 25 hours. It fits, with room.

Plan
- Mon: 9:00-9:30 email. 11:00-1:00 Q1 plan (2 h). 3:00-5:00 proposal (2 h).
- Tue: 12:00-12:30 email. 1:00-4:00 Q1 plan (3 h). 4:00-5:00 proposal (1 h, finishes it).
- Wed: 9:00-9:30 email. 9:30-10:30 Q1 plan (1 h, finishes the draft a day early). Send the proposal by end of day. Afternoon after 2:00 open (buffer).
- Thu: 9:00-9:30 email. 11:00-12:30 demo prep (1.5 h, done before the 3:00 demo).
- Fri: 9:00-9:30 email. 10:00-11:00 1099 documents (1 h). Rest open.

Proposed calendar holds (not created)
- Mon 11:00-1:00, Tue 1:00-4:00, Wed 9:30-10:30: "Q1 plan"
- Mon 3:00-5:00, Tue 4:00-5:00: "Proposal"
- Thu 11:00-12:30: "Demo prep"
- Fri 10:00-11:00: "1099s"
A person approves before any hold is created or any meeting is moved or declined.
```

**What changed and why:** January 4, 2027 is a Monday. The Q1 plan gets the first big blocks and finishes Wednesday, a day before it's due, leaving Thursday for the demo.

## Make it yours

- Add your energy pattern ('deep work before noon') so focus blocks land in the right hours.
- Add your meeting rules ('no meetings Friday', 'decline anything without an agenda').
- With a calendar connector, let it create the holds after you say yes to each one.
- Pair with the **lowob** CORTEX morning routine: plan the week Sunday, check it each morning.

## When it goes wrong

| What you see | What to do |
|---|---|
| It overfills the week. | Step 3 keeps a 20% buffer; ask it to show the load check. |
| It moves or declines meetings. | Never without your approval. It only proposes. |
| Estimates are wildly off. | Give your own; it marks its guesses [est]. |

## Tools this skill uses

- **Google Calendar**: listed in the groundcontrol tool directory; [vendor site](https://calendar.google.com)
- **Fantastical**: [groundcontrol entry](https://lowob.com/cortex/tools/fantastical/)
- **Reclaim.ai**: [groundcontrol entry](https://lowob.com/cortex/tools/reclaim-ai/)
- **Notion**: [groundcontrol entry](https://lowob.com/cortex/tools/notion/)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves calendar invites. Before any of that happens, a person approves before any calendar hold is created and before anything is moved, declined or sent to others.

## Related skills

- [Prep for a meeting in five minutes](/research/ground-control/skills/meeting-prep-brief/): Pulls the invite, past notes and shared docs into a one-page brief: why the meeting exists, what each person wants, what you need to decide, and the questions to ask.
- [Triage an inbox (drafts only, never sends)](/research/ground-control/skills/triage-an-inbox/): Sorts your inbox into reply today, this week, waiting, read later and suspicious, writes draft replies for the urgent ones, and never sends, archives or deletes anything without you.
- [Run a monthly subscription audit](/research/ground-control/skills/monthly-subscription-audit/): Finds every recurring charge in a bank or card statement, totals what you really spend a month and a year, flags price rises, overlaps and trial conversions, and gives you a keep-or-cancel list. You do the canceling.

## Record

| Field | Value |
|---|---|
| id | lowob/plan-week-from-calendar |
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
