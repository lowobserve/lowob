# How to plan your week from your calendar with an AI agent

Source: https://lowob.com/research/agents/how-to-plan-your-week-from-your-calendar-with-an-ai-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Copy a skill that turns your calendar and three priorities into a one-page weekly plan with focus time and conflicts. Read-only: it never moves an event.

<section id="answer">

**To plan your week from your calendar with an AI agent, give it read-only access to your calendar and your three priorities, and ask for a one-page plan with meeting load, protected focus time and conflicts for you to fix. The agent drafts the plan and lists proposed calendar holds. You add or move every event yourself.**

</section>

**IN SHORT:** The agent reads your week, counts the hours you really have, and puts your top priorities in the biggest gaps. It proposes. You decide. Nothing on your calendar changes unless you change it.

## Key facts

| Fact | Detail |
|---|---|
| A skill is a folder with a SKILL.md file | YAML front matter followed by Markdown ([Agent Skills spec](https://agentskills.io/specification)) |
| Where it goes in Claude Code | `~/.claude/skills/<name>/SKILL.md` or `.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)) |
| Where it goes on claude.ai | ZIP the folder and upload at Customize > Skills > + > "Upload a skill"; code execution must be on ([Claude help](https://support.claude.com/en/articles/12512180)) |
| Making it read-only | Allow Read only for a calendar export, and deny write tools. `allowed_tools` alone does not remove the others ([Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Claude | $20 a month or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Notion | $10 a seat a month, billed monthly ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Reclaim.ai | $10 a seat a month billed annually ($12 monthly) ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Motion | $19 a seat a month ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Reclaim.ai and Motion features | Not checked by **lowob** as of December 20, 2026 |

## The opening five

### Want this? Copy this skill

Want your calendar and your three priorities turned into a one-page weekly plan, with meeting load, protected focus time and conflicts to fix? Copy this skill. It is groundcontrol skill #56, set up as an agent that reads your calendar but never changes it. It's part of **lowob** CORTEX, **lowob**'s personal AI system.

````markdown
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

## Running as an agent
- Read your calendar only. Never accept, decline, move, create or delete an event; only suggest changes in the draft.
- Write the plan to a draft note. If you want a block on the calendar, list it as "to add" and a person adds it.
- Do not send email or messages to attendees. If a conflict needs a message, draft it for the person to send.
- Work from the person's own priorities list, not guesses. If none is given, ask for three.
- Run on Sunday evening or Monday morning (see M7-05), and keep last week's plan so unfinished items carry over.
````

The skill is groundcontrol skill #56 (`plan-week-from-calendar`), unchanged except for the last section, **Running as an agent**, which this piece adds.

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `plan-week-from-calendar`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/plan-week-from-calendar/SKILL.md` in a project, or `~/.claude/skills/plan-week-from-calendar/SKILL.md` for every project, then type `/plan-week-from-calendar` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:**

```text
Plan my week of Jan 4, 2027. Work hours 9 to 5.

Meetings: Mon 10-11 team, 2-3 client call; Tue 9-12 workshop; Wed 1-2 one-to-one; Thu 10-11 team, 3-4:30 demo; Fri none.
Tasks: Q1 plan draft (6 h, due Thu); proposal for a prospect (3 h, due Wed); prep the Thursday demo (1.5 h); send 1099 documents to the accountant (1 h, due Jan 15); email and admin (30 min a day).
Top priority: the Q1 plan.
```

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. Your wording will differ; the shape should not.

Before:

```text
Week of Jan 4, 2027, 9-5. Mon 10-11, 2-3. Tue 9-12. Wed 1-2. Thu 10-11, 3-4:30. Fri free.
Tasks: Q1 plan 6 h (Thu); prospect proposal 3 h (Wed); demo prep 1.5 h; 1099s 1 h (Jan 15); email/admin 30 min a day. Priority: Q1 plan.
```

After:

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

January 4, 2027 is a Monday. The Q1 plan gets the first big blocks and finishes Wednesday, a day before it's due, which leaves Thursday for the demo.

Visual: The library's real run

1. Before (Calendar): Mon 10-11 and 2-3, Tue 9-12, Wed 1-2, Thu 10-11 and 3-4:30. Fri free.
2. After (Plan): 8.5 hours of meetings, 31.5 free. Q1 plan finishes Wednesday, a day early; every hold is proposed, not created.
### Make it yours

- Add your energy pattern ("deep work before noon") so focus blocks land in the right hours.
- Add your meeting rules ("no meetings Friday", "decline anything without an agenda").
- With a calendar connector, let it create the holds only after you say yes to each one.
- Pair it with the **lowob** CORTEX morning routine: plan the week on Sunday, check it each morning.
- **As an agent:** connect a read-only calendar and have it run on Sunday evening. Keep the plan in one note so the next run can see what carried over.

### When it goes wrong

| What you see | What to do |
|---|---|
| It overfills the week. | Step 3 keeps a 20% buffer. Ask it to show the load check. |
| It moves or declines meetings. | It must never do that without your approval. It only proposes. |
| Estimates are wildly off. | Give your own. It marks its guesses [est]. |

Agent-only failure: it moves or declines a meeting. The fix is to give it read-only calendar access, and if the tool allows writes, deny them.

## Why read-only on purpose?

Because an agent that edits your calendar can do real damage quickly: it can decline a client or double-book a call before you notice. Some scheduling products move your meetings for you (**lowob** hasn't tested them). This skill doesn't. It sees the calendar, suggests where focus blocks go and which meetings to question, and never touches an event. A read-only export, or a calendar connection that can't write, is enough.

Picture Quillmoor, a made-up 12-person company. Its ops lead runs the plan on Sunday evening. Say it shows 19 hours of meetings and two clashing calls. She moves one herself.

Visual: From a calendar to a weekly plan

1. Trigger: Sunday 6 pm
2. Input: Calendar and three priorities
3. Agent step: Count meeting load and find focus time
4. Agent step: List conflicts and carry-overs
5. Person approves: You add or move events
6. Output: One-page plan

## Why three priorities, not thirty?

The skill places priorities first, in the largest free blocks, and only before their due dates. With thirty, nothing is first. If you can't name three, that's the first thing to fix, and the agent should ask you rather than guess.

Visual: This agent's five parts

1. Model, used. Any capable chat model
2. Instructions, used. Read-only; draft only
3. Skills, used. plan-week-from-calendar
4. Tools, used. Read-only calendar
5. Memory, used. Last week's plan

## What does the one-page plan contain?

Per day, working hours minus meetings gives free time, and gaps under 30 minutes count as unusable. Then it keeps 20% of free time as buffer, batches email and admin into one daily slot and puts prep right before the meeting it's for. The test week had 8.5 hours of meetings and 31.5 free, with 14 hours of tasks against about 25 usable. If the tasks had been over, the load check says by how much and what to move, shorten, decline or delegate.

## Which meetings are worth questioning?

The agent can see which ones eat your largest gaps. It can't know which ones matter. So it lists meetings to question and clashes to fix, and leaves the choice to you. If a conflict needs a message to attendees, it drafts it for you to send.

## How do unfinished items carry over?

Keep last week's plan in the same note. The skill reads it first, so anything unfinished moves to the top of the new week instead of vanishing. Without that, every Sunday starts from zero.

## Why run it every Sunday?

A regular slot is what makes it a habit instead of an experiment: Sunday evening or Monday morning, five minutes to read, two to add the holds you agree with. One short run a week. **lowob** hasn't measured the cost of running it yet.

## What comes next in **lowob** CORTEX?

The task layer. See [**lowob** CORTEX tasks and planning](https://lowob.com/cortex/stack/tasks-and-planning/) and the [personal OS series](https://lowob.com/research/personal-os/) for the one-person system, and [bills and spending](https://lowob.com/research/personal-os/17-bills-and-spending/) for the monthly rhythm. If you want a product that schedules for you, [Reclaim.ai](https://lowob.com/cortex/tools/reclaim-ai/) lists $10 a seat a month billed annually and [Motion](https://lowob.com/cortex/tools/motion/) $19 a seat a month. **lowob** hasn't checked their features.

## What we'd do

1. Pick your three priorities for next week and write them down.
2. Export next week's calendar, or paste the meetings, and list your tasks with time estimates.
3. Run the skill and read the load check first.
4. Add only the holds you agree with, yourself.
5. Save the plan in one note. Next Sunday, paste it back in.
6. Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Will it change my calendar?

No. It reads and drafts. You add or move events.

### What if I have no priorities?

Give it three. If you can't, that's the first thing to fix.

### Does it work with Outlook?

Yes, with an export or a read-only connection. Check your tool's own settings.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Claude Agent SDK: permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best Task and Planning Apps for 2027](https://lowob.com/cortex/stack/tasks-and-planning/)
- [Build your personal OS in 2027, in 25 chapters](https://lowob.com/research/personal-os/)
- [Everyday money with AI: bills and spending](https://lowob.com/research/personal-os/17-bills-and-spending/)
- [Reclaim.ai review 2027: is it worth it?](https://lowob.com/cortex/tools/reclaim-ai/)
- [Motion review 2027: is it worth it?](https://lowob.com/cortex/tools/motion/)
