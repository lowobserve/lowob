# Plan a week from your calendar

Source: https://lowob.com/research/ground-control/skills/plan-week-from-calendar/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Counts the free hours left in your calendar, fits your priorities into focus blocks and flags what won't fit. Free AI skill with a tested sample.

**What it does:** Reads your calendar and task list, works out how much free time you really have, and fits your priorities into focus blocks, flagging what won't fit before the week starts.

groundcontrol by **lowob** BETA · Skills library · Personal productivity · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** You say yes before any calendar hold is created and before anything is moved, declined or sent to others.

## What it's good for

It answers one question early, which is whether the work you've promised fits in the hours you have left after meetings. That makes it most useful on a week that already feels full. Put lunch and school runs on the calendar before you start, because the skill counts every working hour without a meeting as free. If your days are set by whatever comes in, plan two or three focus blocks and leave the rest. There's a read-only agent version in [how to plan your week from your calendar](https://lowob.com/research/agents/how-to-plan-your-week-from-your-calendar-with-an-ai-agent/).

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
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

Paste-in version

```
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

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named plan-week-from-calendar; Claude packages it for you to add. Or make a folder named plan-week-from-calendar, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills need code execution turned on, which is in Settings > Capabilities on a personal plan and in Organization settings on Team and Enterprise. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/plan-week-from-calendar/ (for you) or .claude/skills/plan-week-from-calendar/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /plan-week-from-calendar to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Plan my week of Jan 4, 2027. Work hours 9 to 5.

Meetings: Mon 10-11 team, 2-3 client call; Tue 9-12 workshop; Wed 1-2 one-to-one; Thu 10-11 team, 3-4:30 demo; Fri none.
Tasks: Q1 plan draft (6 h, due Thu); proposal for a prospect (3 h, due Wed); prep the Thursday demo (1.5 h); send 1099 documents to the accountant (1 h, due Jan 15); email and admin (30 min a day).
Top priority: the Q1 plan.
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is the plan the skill made for the sample week. Yours will depend on your meetings, but it should show the free time per day, a load check, a plan for each day and a list of holds nobody has created yet.

The week as a whole fits, with 14 hours of tasks against about 25 usable ones. Tuesday is the day to fix. It has five free hours and the plan fills four and a half of them, so there's half an hour left for lunch and anything that runs over, while Friday is nearly empty. The 20% buffer holds across the week but not on that day, so ask for a load check on each day if yours comes back the same way.

### Before: the sample input

Sample input

```
Week of Jan 4, 2027, 9-5. Mon 10-11, 2-3. Tue 9-12. Wed 1-2. Thu 10-11, 3-4:30. Fri free.
Tasks: Q1 plan 6 h (Thu); prospect proposal 3 h (Wed); demo prep 1.5 h; 1099s 1 h (Jan 15); email/admin 30 min a day. Priority: Q1 plan.
```

### After: the skill’s output

Skill output

```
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

**What changed and why:** January 4, 2027 is a Monday. The Q1 plan gets the first big blocks and is finished on Wednesday, a day before it's due, which leaves Thursday for the demo.

## Make it yours

- Tell it when you do your best work, such as 'deep work before noon', so the focus blocks land in the right hours.
- Add your meeting rules, like 'no meetings Friday' or 'decline anything without an agenda'.
- If you've connected your calendar, let it create the holds once you've said yes to each one.
- Plan the week on Sunday, then check it each morning as part of a [**lowob** CORTEX](https://lowob.com/cortex/) routine, because one moved meeting can take out a focus block.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It overfills the week. | Step 3 keeps a 20% buffer, so ask it to show you the load check. |
| It moves or declines meetings. | It should only propose changes, and nothing happens without your approval. |
| Its time estimates are way off. | Give it your own. The ones it guessed are marked [est]. |

## Tools this skill uses

- **Google Calendar**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Calendar); [vendor site](https://calendar.google.com)
- **Fantastical**: [groundcontrol review](https://lowob.com/cortex/tools/fantastical/); [vendor site](https://flexibits.com/fantastical)
- **Reclaim.ai**: [groundcontrol review](https://lowob.com/cortex/tools/reclaim-ai/); [vendor site](https://reclaim.ai)
- **Notion**: [groundcontrol review](https://lowob.com/cortex/tools/notion/); [vendor site](https://notion.so)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It only proposes calendar changes. A person approves before any calendar hold is created and before anything is moved, declined or sent to others.

## Related skills

- [Prep for a meeting in five minutes](https://lowob.com/research/ground-control/skills/meeting-prep-brief/): Pulls the invite, past notes and shared docs into a one-page brief: why the meeting exists, what each person wants, what you need to decide, and the questions to ask.
- [Triage an inbox (drafts only, never sends)](https://lowob.com/research/ground-control/skills/triage-an-inbox/): Sorts your inbox into reply today, this week, waiting, read later and suspicious, writes draft replies for the urgent ones, and never sends, archives or deletes anything without you.
- [Run a monthly subscription audit](https://lowob.com/research/ground-control/skills/monthly-subscription-audit/): Finds every recurring charge in a bank or card statement, totals what you really spend a month and a year, flags price rises, overlaps and trial conversions, and gives you a keep-or-cancel list. You do the canceling.

## Record

| id | lowob/plan-week-from-calendar |
| --- | --- |
| job | personal-productivity |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/plan-week-from-calendar/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
