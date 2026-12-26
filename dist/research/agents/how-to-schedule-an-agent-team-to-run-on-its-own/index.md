# How to schedule an agent team to run on its own (without losing control)

Source: https://lowob.com/research/agents/how-to-schedule-an-agent-team-to-run-on-its-own/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Copy a skill that turns your agent jobs into a schedule with UTC cron lines, spend caps, alerts, owners and approvals, and flags jobs not to automate yet.

**To schedule an agent team, give each job the slowest schedule that still keeps its result fresh, write the time in UTC, add a spend cap, an alert and an owner, and keep a person approving anything that sends, posts, pays or deletes. Think of a schedule as a plan with limits as well as a timer. The skill below builds that plan from a list of jobs.**

**IN SHORT:** A scheduled agent runs without you watching, so every run needs a cap on cost, a way to tell you it failed and a named owner. Write cron lines (the five-field timing codes schedulers use) in UTC, spread the minutes, and let the agent draft but never send.

## Key facts

| Fact | Detail |
| --- | --- |
| Cron time zone | Cloudflare Cron Triggers run on UTC time. Cloudflare numbers the days of the week 1 (Sunday) to 7 (Saturday), so a copied `1-5` does not mean Monday to Friday there ([Cloudflare docs](https://developers.cloudflare.com/workers/configuration/cron-triggers/)) |
| Railway cron | Schedules are based on UTC. Runs must be at least 5 minutes apart. If a previous run is still going when the next is due, Railway skips the new one ([Railway docs](https://docs.railway.com/cron-jobs)) |
| Spend cap | `max_budget_usd` is a spend cap you can set on a Claude Agent SDK run ([claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python)) |
| Cost log | The SDK's `ResultMessage` returns `total_cost_usd`, so each run can log what it cost ([claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python)) |
| Scheduler prices | Cloudflare is free for up to 5 cron triggers ([where to run an agent](https://lowob.com/research/agents/where-to-run-an-agent/)), then $5 a month minimum; Railway $5 a month; n8n €20 a month billed annually, with a free self-hosted Community Edition; Zapier from $19.99 a month billed annually; Make $12 a month billed annually at 10,000 credits ([groundcontrol](https://lowob.com/research/ground-control/tools/)). Zapier and Make also have free plans, with 100 tasks and 1,000 credits a month |
| Claude Code | $20 a month ($17 annual) ([groundcontrol](https://lowob.com/synapse/tools/claude-code/)) |
| Real per-run cost | Not measured. Set caps first and read the first month's log |

## Want this? Copy this skill

Give this skill your list of agent jobs and your time zone. It returns a run schedule with a cron line in UTC, a spend cap, a time limit, an alert, an output location and the person who approves. It also tells you which jobs not to schedule yet.

![From a job list to a schedule. Steps: List of agent jobs and time zone; Pick the slowest cadence; Write UTC cron, cap, alert, owner; Scheduler runs the job; Draft plus a log line; Person approves sends.](https://lowob.com/assets/agents/how-to-schedule-an-agent-team-to-run-on-its-own-1.svg)

The agent flow.

Text version of this visual

1. Input: List of agent jobs and time zone
2. Agent step: Pick the slowest cadence
3. Agent step: Write UTC cron, cap, alert, owner
4. Trigger: Scheduler runs the job
5. Output: Draft plus a log line
6. Person approves: Person approves sends

```
---
name: agent-schedule-planner
description: Turns a list of agent jobs into a run schedule with a cron line in UTC, a spend cap, a time limit, a failure alert, an owner, an output location and a person who approves, and flags jobs that should not run on their own. Use when someone wants agents to run on a timer, wants a weekly schedule for a team of agents, or asks how often an agent should run.
---

# Agent schedule planner

## Input
For each job: name, what it does, what it reads, what it writes or sends, and how fresh the result must be. Also the user's time zone and who owns each job.

## Steps
1. Choose a cadence: the slowest one that still meets "how fresh". Prefer weekly over daily and daily over hourly.
2. Write the time in the user's zone and the cron line in UTC (minute hour day-of-month month day-of-week). Don't use minute 0 for several jobs at once; spread them.
3. Put dependent jobs in order, at least 30 minutes apart, so one finishes before the next reads its output.
4. For each job set: a spend cap per run, a turn or time limit, who gets the output, and who is alerted when it fails or hits a cap.
5. Mark each job: **Runs alone** only if it reads and writes drafts or files. If it sends, posts, pays, deletes or changes a live record, mark **Needs approval** and name the person; the schedule only makes the draft.
6. Add a skip rule: what happens on a holiday, if the input is empty, or if the last run has not finished.

## Output
`| Job | Runs (local) | Cron (UTC) | Cap | Alert | Output goes to | Gate |`
then "Order of runs", "Skip rules", and "Jobs I would not schedule yet" with one reason each.

## Rules
- Never schedule a job that sends, posts, pays or deletes without an approval step.
- Every scheduled job writes a one-line log entry: when it ran, what it cost, what it produced.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-schedule-planner`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills need code execution turned on, which is in Settings > Capabilities on a personal plan and in Organization settings on Team and Enterprise ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-schedule-planner/SKILL.md` in a project, or `~/.claude/skills/agent-schedule-planner/SKILL.md` for every project. Then type `/agent-schedule-planner` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```
My time zone is US Pacific. Plan a schedule for these five jobs. Owner for each is in brackets.
1. Inbox triage: reads the shared inbox, drafts replies, hourly in work hours, weekdays (ops lead)
2. News roundup: reads the web, writes a doc, every weekday morning before 6:30 am (marketing lead)
3. Weekly report: reads analytics, drafts a report, Monday before 8 am (ops lead)
4. Subscription audit: reads card exports, writes a sheet, 1st of the month (finance)
5. Price recheck: reads vendor pages, proposes data changes, 1st and 15th (ops lead)
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above and the five jobs in the sample. You'll see different wording and probably different minutes, but the columns should be the same, and each cron line should land on the local time beside it when you convert it.

| Job | Runs (local, Pacific) | Cron (UTC) | Cap | Alert | Output goes to | Gate |
| --- | --- | --- | --- | --- | --- | --- |
| Inbox triage | Weekdays hourly, 8:23 am to 6:23 pm | `23 16-23 * * 1-5` and `23 0-2 * * 2-6` | $0.50 a run, 20 turns | Ops lead | Drafts folder | Needs approval: person sends |
| News roundup | Weekdays 6:07 am | `7 14 * * 1-5` | $1 a run | Marketing lead | News doc | Runs alone |
| Weekly report | Mondays 7:41 am | `41 15 * * 1` | $2 a run | Ops lead | Draft in docs | Needs approval: ops lead posts |
| Subscription audit | 1st of month 9:17 am | `17 17 1 * *` | $1 a run | Finance | Audit sheet | Runs alone |
| Price recheck | 1st and 15th, 10:37 am | `37 18 1,15 * *` | $3 a run | Ops lead | Review file | Needs approval: person approves each change |

The skill also printed these three notes under the table:

```
Order of runs: news roundup (6:07) then weekly report (7:41); 1st of month: audit (9:17) then price recheck (10:37).
Skip rules: skip the inbox job on company holidays; skip the report if the news doc is empty; skip any job whose last run has not finished.
Jobs I would not schedule yet: none of the five send on their own, but the inbox job should stay a draft job until two weeks of logs show few wrong drafts.
```

**lowob** checked the cron lines by hand for standard cron, where 1 is Monday. On Cloudflare, use day names, so the inbox lines become `23 16-23 * * MON-FRI` and `23 0-2 * * TUE-SAT`, and the Monday report becomes `41 15 * * MON`. Pacific standard time is UTC-8 in winter, so 8:23 am is 16:23 UTC. 6:23 pm is 02:23 UTC the next day, which is why the inbox job needs two lines.

There are two more things to know if you pick Cloudflare. Its free plan allows 5 cron triggers per account and this sample needs 6 lines, since the inbox job takes two, so you'd either drop a line or pay the $5 a month minimum. The Claude Agent SDK also can't run inside a Worker, by **lowob**'s reading, so the `max_budget_usd` cap below needs a scheduled server or a CI job instead. [Where to run an agent](https://lowob.com/research/agents/where-to-run-an-agent/) compares the options.

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/how-to-schedule-an-agent-team-to-run-on-its-own-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Mid-tier model
2. Instructions, used. Slowest cadence
3. Skills, used. agent-schedule-planner (new)
4. Tools, used. A scheduler
5. Memory, used. Run log

## Make it yours

- Change the "slowest cadence that still meets how fresh" rule if you need fresher results.
- Add your holidays to the skip rules.
- Add a monthly spend cap for the whole team.
- Write the times in your own zone and ask for a summer version.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| Runs land at the wrong hour. | Check whether your scheduler runs in UTC, then check one line by hand. Daylight saving shifts your local time but not a UTC cron line. |
| Jobs overlap. | Keep dependent jobs 30 minutes apart. |
| A job sends on its own. | Mark every sending job "Needs approval". The schedule only makes the draft. |
| Every job fires at minute 0. | Spread the minutes, as the sample does (23, 7, 41, 17, 37). |

![Unplanned versus planned. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/how-to-schedule-an-agent-team-to-run-on-its-own-3.svg)

The real test run.

Text version of this visual

1. Before (No plan): Five jobs, all at minute 0, no caps, no alerts.
2. After (Planned): Spread minutes, UTC lines, caps, alerts, and the inbox job stays draft-only.

## What is the slowest schedule that works?

Pick the slowest schedule that still meets how fresh the result must be. Weekly beats daily, and daily beats hourly, because every extra run costs money and gives you one more result to check.

At Quillmoor, a 12-person company with two founders, three in sales, two in marketing, two in client delivery, one ops lead, one in finance and one in support, the news roundup has to land before 6:30 am on weekdays, so it runs daily. The subscription audit reads card exports, and monthly is plenty for that. The inbox job is the exception and runs hourly in work hours, because a reply that waits a day is a bad reply.

## Why write cron in UTC when you think in Pacific?

You write cron in UTC because the scheduler probably runs on it. Cloudflare and Railway both do, as their docs linked above say, so your local times have to be converted first. In winter, Pacific is UTC-8, which is where `16:23` comes from for an 8:23 am run. If your scheduler lets you set a time zone, you can use that instead.

The thing to watch is daylight saving. In summer Pacific is UTC-7, so a line that fires at 16:23 UTC lands at 9:23 am local, an hour later than you meant, and you'll need to either change the lines twice a year or ask the skill for a summer version. A job that spans UTC midnight, like the inbox job's evening runs, also needs two lines, because 6:23 pm Pacific is already the next day in UTC.

## What caps, limits and alerts should a scheduled agent have?

Every job gets a cost cap per run, a turn or time limit, and an alert that goes to one named person. The cap is the most a run is meant to spend, so don't read it as a forecast. In the Claude Agent SDK you set it with `max_budget_usd`, which stops the run once the budget is exceeded, so a run can end slightly over.

Here is the ceiling for Quillmoor's five jobs in a month with 21 weekdays and 4 Mondays:

| Job | Runs a month | Cap per run | Most it can cost |
| --- | --- | --- | --- |
| Inbox triage | 11 × 21 = 231 | $0.50 | $115.50 |
| News roundup | 21 | $1 | $21 |
| Weekly report | 4 | $2 | $8 |
| Subscription audit | 1 | $1 | $1 |
| Price recheck | 2 | $3 | $6 |

That adds up to $151.50, plus a small overshoot on any run that hits its cap, and the inbox job is about three quarters of it. Run that job every two hours instead and it's 6 runs a day, 126 a month and $63 at most, which brings the total down to $99. **lowob** hasn't measured real per-run costs yet, so read the first month's log before you trust either number.

![Where each part of the schedule lives. An architecture map joining the parts left to right.](https://lowob.com/assets/agents/how-to-schedule-an-agent-team-to-run-on-its-own-4.svg)

Where each part of the schedule lives

Text version of this visual

1. Scheduler: Cron in UTC
2. Agent job: Job with a cap and a turn limit
3. Output: Draft and a log line
4. Person: Owner approves sends
5. Link 1: Cron in UTC to Job with a cap and a turn limit, Wakes the job at its time.
6. Link 2: Job with a cap and a turn limit to Draft and a log line, Writes a draft and logs cost.
7. Link 3: Draft and a log line to Owner approves sends, A person approves before anything sends.

## How far apart should dependent jobs run?

Leave at least 30 minutes, so the first finishes before the second reads its output. In the sample, the news roundup runs at 6:07 and the report at 7:41, so the news doc is ready if the report draws on it. Railway enforces a floor of 5 minutes between runs of the same schedule and says start times can vary by a few minutes, so 30 is safer for agents, whose run time varies too.

## What happens on a holiday or an empty input?

The job skips, and it's worth writing three skip rules for each one, which are a holiday, an empty input, and a previous run still going. Railway already skips a run when the last one is active, and if your scheduler doesn't, the skill's rule does the same job.

## Which jobs should not run alone yet?

Anything that sends, posts, pays, deletes or changes a live record needs a named approver, and the schedule only produces the draft. In the sample, three of the five jobs are gated. The skill also says to keep the inbox job as a draft job until two weeks of logs show few wrong drafts, and even after that a person should still press send.

## How do you log every run?

Write one line per run with when it ran, what it cost and what it produced. The SDK's `total_cost_usd` gives you the cost, and a plain sheet is enough for the ops lead to read weekly.

## What we'd do

1. List your agent jobs. Write down for each what it reads, what it writes and who owns it.
2. Paste the list and your time zone into the skill.
3. Check one cron line by hand against UTC before you schedule anything.
4. Start every job as a draft job. Add a spend cap and an alert to a named person.
5. Keep a one-line log for the first month, then compare the log with the caps.
6. Ease up on how closely you check a job only after two weeks of logs look clean, and write down who approved that. Anything that sends, posts, pays or deletes keeps its approver.

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### How often should an agent run?

As rarely as you can while the result stays fresh enough, so try weekly before daily and daily before hourly.

### Why UTC?

Because common cron services, Cloudflare and Railway among them, run in UTC. Daylight saving changes your local time but not the cron line, so check your lines twice a year.

### Can a scheduled agent send emails?

It can draft them, but a person does the sending. Any step that sends, posts, pays or deletes needs a named approver.

In this series · **lowob** AGENTS · Module 7: Agent teams and orchestration

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [From one agent to a team: the five patterns, and which one you need](https://lowob.com/research/agents/from-one-agent-to-a-team-the-patterns/) Agent teams and orchestration
- [The chief-of-staff agent: one agent that briefs five specialists](https://lowob.com/research/agents/chief-of-staff-agent/) Agent teams and orchestration
- [Handoffs between agents: write the note the next agent needs](https://lowob.com/research/agents/handoffs-between-agents/) Agent teams and orchestration
- [Shared memory for an agent team: one file, one owner per section](https://lowob.com/research/agents/shared-memory-for-an-agent-team/) Agent teams and orchestration
- [How to review agent work at scale: grade by rule, spot-check by hand](https://lowob.com/research/agents/how-to-review-agent-work-at-scale/) Agent teams and orchestration
- [Security and governance for agent teams: one policy table, one approver per action](https://lowob.com/research/agents/security-and-governance-for-agent-teams/) Agent teams and orchestration
- [What we learned running **lowob** on agents](https://lowob.com/research/agents/what-we-learned-running-lowob-on-agents/) Agent teams and orchestration

## Next move

List the agent jobs you'd want on a timer, with what each one reads and who owns it, and bring the list to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-schedule-an-agent-team-to-run-on-) Starts with a free one-hour consultation.

## Sources

- [Cloudflare Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/)
- [Railway cron jobs](https://docs.railway.com/cron-jobs)
- [claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python)
- [Claude Help Center: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code skills docs](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [groundcontrol](https://lowob.com/research/ground-control/)
- [Claude Code on **lowob** SYNAPSE](https://lowob.com/synapse/tools/claude-code/)
- [What is a multi-agent system?](https://lowob.com/research/what-is-a-multi-agent-system/)
- [Agent SDKs compared](https://lowob.com/research/agent-sdks-compared/)
- [Tasks and planning, **lowob** CORTEX](https://lowob.com/cortex/stack/tasks-and-planning/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to schedule an agent team to run on its own (without losing control). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-schedule-an-agent-team-to-run-on-its-own/](https://lowob.com/research/agents/how-to-schedule-an-agent-team-to-run-on-its-own/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added Cloudflare's free cron limit and where the Claude Agent SDK can run, showed what a slower inbox schedule saves, and made clear that a person always approves sends.
- December 23, 2026: Added the cron lines to use on Cloudflare, and corrected how firm the spend cap is and which schedulers are known to run in UTC.
- December 20, 2026: First published.
