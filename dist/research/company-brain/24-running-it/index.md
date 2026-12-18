# Who keeps your company brain running, and how?

Source: https://lowob.com/research/company-brain/24-running-it/
Publisher: lowob (https://lowob.com)
Published: 2026-12-02 · Updated: 2026-12-14

> Summary: AI operations for small teams: the owner's role, a 15-minute weekly triage, a monthly review, a runbook, handovers and a yearly re-audit of the company brain.

*Updated 8 December 2026 · Next review: June 2027*

The 60-second version

AI operations for a small team means one named owner, a 15-minute weekly triage, a one-hour monthly review and a runbook anyone could follow. Models get retired, integrations break, prompts drift, people leave and habits fade. Add a backup with protected hours, a handover routine for when people change and a re-audit once a year, and the system survives all of it. Most of this is small, and all of it is easy to skip, which is exactly why systems built in a burst of enthusiasm quietly decay by the second quarter. This chapter is the operating manual.

**Do this first:** **Name the owner and backup,** with protected hours in their calendars.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027, citing escalating costs, unclear value and inadequate risk controls | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| 46.9% of enterprises reported AI spend over budget in the second half of 2026 | 2026 | [Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/) |
| Only 18% of organizations use AI evaluation tools | Feb 2026 | [Sayari, citing Gartner](https://sayari.com/blog/gartner-ai-tprm-category/) |

Chart: **lowob** RESEARCH. [Link to this chart](#figure-1)

## Who should own the company brain?

Every company brain needs one named owner. Not a committee, not "operations," a person.

| The owner... | Time |
| --- | --- |
| Knows what every agent does and what it touches |  |
| Runs the weekly triage and monthly review | 15 minutes a week, plus an hour a month |
| Watches alerts, costs and logs | A few minutes a day |
| Approves changes to prompts, tools and models after scored tasks run | As needed |
| Keeps the runbook current | As things change |
| Is the person called when something breaks | Always |
| **Total** | **About two hours a week for a team of 10 to 50 people** |

Plus a **backup** who could take over for a month, and an **outside support arrangement** for fixes and upgrades the owner can't do alone.

Who should it be? Usually someone in operations, revenue operations or the founder's office: close to the work, organized, and trusted by the team. Not necessarily technical. If nobody can give it two protected hours a week, stop building until someone can. In our builds it's been the most reliable predictor of whether a small company's system survives its first year.

## What happens in the weekly triage?

Chart: **lowob** RESEARCH. [Link to this chart](#figure-2)

Same time every week; Friday works well. The owner and one or two regular users.

| Item | Question | Source |
| --- | --- | --- |
| **Health** | Did every scheduled job run and produce output? | Run logs and alerts ([Chapter 23](https://lowob.com/research/company-brain/23-failure-modes/)) |
| **Use** | Were the morning priorities acted on? Which were dismissed, and why? | Acted-on and dismissal rates ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)) |
| **Quality** | Which drafts needed heavy edits? Any trends? | Edit rates ([Chapter 20](https://lowob.com/research/company-brain/20-human-gates/)) |
| **Data** | Is the conflict queue under control? | Weekly routine ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)) |
| **Decisions** | Which decision records are due an outcome check? | Decision log ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)) |
| **Broken** | Anything that went wrong, and is it fixed? | Incident notes |

Write three lines afterward: what's working, what broke, what changes next week. Fifteen minutes. If it regularly runs longer, something upstream needs fixing.

## What happens in the monthly review?

The owner plus whoever approves spending.

| Item | What |
| --- | --- |
| **Scored tasks** | Run the full set; compare with last month ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)) |
| **Costs** | Spend per agent and total against caps; cost per useful output |
| **Value** | The two or three measures that matter (follow-up time, replies, meetings, response times) against baseline |
| **Risk register** | Review all nine failures; test one safeguard ([Chapter 23](https://lowob.com/research/company-brain/23-failure-modes/)) |
| **Stage triggers** | Has any stage 2 trigger fired? ([Chapter 4](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)) |
| **Vendors** | Any model retirements, price changes or ownership changes announced? ([Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/)) |
| **Unused parts** | Anything nobody used this month gets fixed or removed |
| **Next month** | One improvement, chosen and owned |

The "unused parts" rule matters more than it looks. Systems accumulate agents, automations and dashboards that seemed useful once. Each one costs attention and money and is a place for failures to hide.

## The quarterly check

| Item | What |
| --- | --- |
| **Re-run the record tests** | The six tests from [Chapter 10](https://lowob.com/research/company-brain/10-the-record-layer/) |
| **Refresh the inventory** | New tools, canceled ones, renewals coming up ([Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/)) |
| **Review access** | Connected apps, admins, former staff ([Chapter 6](https://lowob.com/research/company-brain/06-owners-and-permissions/)) |
| **Watchlist review** | Organizations nobody acted on in two quarters come off ([Chapter 19](https://lowob.com/research/company-brain/19-outside-signals/)) |
| **Owner review of relationships** | Each person's top 50 contacts ([Chapter 14](https://lowob.com/research/company-brain/14-connections/)) |
| **Glossary** | Any definitions to add or change ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)) |

## The yearly re-audit

Once a year, run the seven-pass audit again ([The 2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/)) and re-score every tool ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)). A year is long enough for vendors to change hands, models to be retired, and your business to change shape. Treat the result as next year's plan.

## The runbook

Chart: **lowob** RESEARCH. [Link to this chart](#figure-3)

One document, kept current by the owner, that lets someone else run the system for a month.

| Section | Contents |
| --- | --- |
| **Map** | Every tool, agent, automation and scheduled job; what each reads and writes |
| **Access** | Where credentials live (never the credentials themselves), who has admin |
| **Daily and weekly checks** | What to look at and what "normal" looks like |
| **Common fixes** | Expired credentials, failed syncs, stuck queues, how to re-run a job |
| **Off switches** | How to pause each agent |
| **Incident routine** | The seven steps from [Chapter 23](https://lowob.com/research/company-brain/23-failure-modes/) |
| **Exports and restores** | Where the weekly export goes, how to restore |
| **Contacts** | Backup, outside support, vendor support routes |
| **Change routine** | Scored tasks before any change; who approves |

Test the runbook by having the backup run the weekly triage alone once a quarter.

## Handovers: when people change

People leaving, joining or changing roles is where company brains lose the most ([the transitions that break the brain](https://lowob.com/research/company-brain/01-what-a-company-brain-is/)). Three routines:

**When someone leaves:** the offboarding checklist in [Chapter 6](https://lowob.com/research/company-brain/06-owners-and-permissions/): transfer tool ownership, contacts and open deals, agents and automations they set up; remove access; capture reasoning behind open decisions.

**When someone joins:** read the glossary, the permission table and the decision log for their area in the first week; set up their contacts with strength and visibility; join the Friday triage for a month.

**When the owner changes:** a two-week overlap. The new owner runs the weekly triage with the old owner watching, then the monthly review. The runbook is updated by the new owner as they go; gaps they find are the gaps that would have caused the next failure.

## Change control, lightly

Small teams don't need a change board. They need one rule: **no change to a prompt, tool, model or permission ships until the scored tasks for the affected agents have been run and the owner has approved.** Record the change and the results in one line. That's enough to make drift visible and rollbacks possible.

## A worked month

An illustrative first month of running for a 15-person firm with one module live:

| Week | What happened in the triage | Action |
| --- | --- | --- |
| 1 | Sweep ran; 12 of 15 top-three items acted on; edit rate high on one person's drafts | Added five of that person's real notes as voice examples |
| 2 | Notetaker sync stopped Wednesday; alert caught it Thursday morning | Expired credential renewed; runbook updated with the fix |
| 3 | Conflict queue grew to 60 items | Found an enrichment tool overwriting titles; switched it to propose-only |
| 4 | Monthly review: scored tasks steady; costs at 55% of cap; follow-up time halved against baseline | Chose next month's improvement: add the decision log to briefs |

None of these needed new software. All of them would have quietly degraded the system without the routine.

## What does running it cost?

| Item | Typical for a 10 to 50 person team |
| --- | --- |
| Owner time | About two hours a week |
| Backup time | An hour a month, plus cover |
| Weekly triage | 15 minutes, two or three people |
| Monthly review | One hour, two people |
| Outside support | Retainer or as-needed |
| Licenses and usage | Under caps, reviewed monthly |

[Chapter 25](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/) puts numbers around the whole thing. If you'd rather not staff it yourself, the run step of **lowob** SYNAPSE covers it, scoped to fit.

## How does this change by type of business?

| Business | Owner is usually | Biggest running risk |
| --- | --- | --- |
| **Consultancy or agency** | Operations lead or a partner with protected time | Partners skipping the morning three |
| **B2B software** | Revenue operations | Too many agents added too fast |
| **Community-led product** | Community or support lead | Incident readiness slipping between drills |
| **Service business** | The owner or office manager | Nobody watching when the owner is on site |
| **Ecommerce** | Customer experience lead | Seasonal spikes breaking caps and queues |

## Outside support: what to ask for

If someone outside helps run the system, agree:

| Item | Why |
| --- | --- |
| Response times for breaks | So a stopped sweep isn't a week-long gap |
| What they may change without asking | Usually nothing in prompts, permissions or models |
| Scored tasks before any change they make | The same rule as your team |
| Access through their own accounts | Traceable, revocable |
| Monthly written report | What broke, what changed, costs |
| Handover materials if you part ways | Runbook, configuration register, exports |

This is what the run step of **lowob** SYNAPSE covers.

## Where does running it fit in the series?

Running it is where the whole series turns into a habit.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 23: Failure modes](https://lowob.com/research/company-brain/23-failure-modes/) | Risk register and safeguards |
| Needs | [Chapter 13: Capturing reasoning](https://lowob.com/research/company-brain/13-capturing-reasoning/) | Decision outcomes |
| Needs | [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) | Monthly scored tasks |
| Feeds | [Chapter 25: Cost and the 90-day plan](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/) | Run costs and the 90-day review |
| Feeds | [Chapter 4: Stage 1 to stage 2](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/) | Stage triggers reviewed monthly |
| Feeds | [Chapter 8: Ownership and exit](https://lowob.com/research/company-brain/08-ownership-and-exit/) | Vendor watch |

## How do you know the routine is working?

Chart: **lowob** RESEARCH. [Link to this chart](#figure-4)

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Owner and backup named with protected hours; Friday triage happening | Triage skipped twice: shorten it, don't drop it |
| 60 | First monthly review held; runbook written | Runbook missing: write it in one sitting |
| 90 | Backup has run a week alone; unused parts removed | Only the owner can run it: schedule the backup week |

## What do people push back on about the routine?

**"Two hours a week is too much."** It's less than the time the system saves, and it's what keeps it saving time.

**"We'll hire someone to own it later."** Name an interim owner now. Systems without owners decay before the hire arrives.

**"The weekly triage will become a status meeting."** Keep it to the six items and 15 minutes. Write three lines and stop.

**"We don't need a runbook for a small setup."** Small setups have one person who understands them. The runbook is for the day they're unavailable.

**"We'll re-audit when something breaks."** By then you're fixing, with no time left to audit. Once a year keeps the plan current.

## What should you do in the first two weeks?

Use this if you're a new owner taking over a system that's already running.

| Day | Do | Output |
| --- | --- | --- |
| 1 | Read runbook, configuration register, glossary, permissions | Orientation |
| 2 | Check every job's last run and every cap | Health check |
| 3 | Run the scored tasks | Baseline |
| 4 | Join the Friday triage | Rhythm |
| 5 | Write three things to change | Priorities |
| 6 | Book the monthly review | Calendar |
| 7 | Fix the first runbook gap | Better runbook |
| 8 | Review access and admins | Access tidy |
| 9 | Meet outside support | Contacts confirmed |
| 10 | Run the triage alone | Ownership taken |

## A closer look: removing what nobody uses

Systems grow by addition. Every month someone adds an agent, a dashboard, an automation or a report. Few are ever removed, and each one adds cost, risk and attention. The monthly rule ("anything unused this month is fixed or removed") needs a way to see use:

| Part | Sign of use |
| --- | --- |
| Agent | Outputs acted on or sent |
| Dashboard | Opened by its intended users |
| Automation | Its output read or acted on downstream |
| Report | Referenced in a decision or meeting |
| Signal type | Acted on as well as found |

If a part fails its sign of use for a month, ask its owner whether to fix or remove it. Removal is a decision record too: what it was for, why it's gone, what would bring it back.

## Three ways to run it

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Observability and evals](https://lowob.com/synapse/stack/#dir-eval), [Automation](https://lowob.com/synapse/stack/#dir-auto) in the **lowob** SYNAPSE directory, and our [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) |
| **With us** | We run it with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch24-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks seven questions and gives you a starting stack by layer.

## More from **lowob** RESEARCH

* [RevOps vs sales ops](https://lowob.com/research/revops-vs-sales-ops/)
* [AI governance framework template](https://lowob.com/research/ai-governance-framework-template/)
* [AI agents in commercial operations](https://lowob.com/research/ai-agents-in-commercial-operations/)

## If you already know this:

The owner's protected time and the weekly 15 minutes are the two things that decide whether the system survives. Everything else (monthly review, quarterly checks, the runbook, change control) exists to make those two sustainable. Test the runbook by having the backup run a week alone, and remove anything nobody used last month.

## What we'd do

1. **Name the owner and backup,** with protected hours in their calendars.
2. **Book the Friday triage** and the monthly review as recurring meetings.
3. **Write the runbook** in one sitting, then improve it every week.
4. **Adopt the one change-control rule.**
5. **Add the handover routines** to onboarding and offboarding.
6. **Book the yearly re-audit.**

## Worksheet: operating calendar

| Rhythm | What | Who | When |
| --- | --- | --- | --- |
| Daily | Alerts and costs | Owner |  |
| Weekly | 15-minute triage | Owner + users |  |
| Monthly | One-hour review | Owner + approver |  |
| Quarterly | Record tests, inventory, access, watchlist | Owner |  |
| Yearly | Full re-audit | Owner + outside help |  |

## Common questions

**Who should own AI in a small company?**
One named person with about two protected hours a week, close to the work and trusted by the team, plus a backup and outside support. They don't need to be technical.

**How do you maintain AI agents?**
Watch run logs and alerts daily, triage use and quality weekly, run scored tasks and review costs monthly, refresh inventory and access quarterly, and re-audit yearly.

**What goes in an AI runbook?**
A map of tools and agents, where access is managed, daily checks, common fixes, off switches, the incident routine, exports and restores, contacts and the change routine.

**How much time does running a company brain take?**
For a team of 10 to 50 people, about two hours a week for the owner, 15 minutes a week for a small group, and an hour a month for a review.

**What happens when the person who built it leaves?**
If there's a runbook, a backup and the offboarding checklist, very little. Without them, it's how most small-company systems decay.

## Next move

Put the Friday triage in the calendar today. Then read [Chapter 25: what it costs, and your 90-day plan](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/). If you'd rather we ran it, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch24)Starts with a free one-hour consultation..

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)Starts with a free one-hour consultation.[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 23: What breaks](https://lowob.com/research/company-brain/23-failure-modes/) · Next: [Chapter 25: Cost and your 90-day plan](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/)

## Sources

* [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (Jun 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
* [Futurum: 46.9% of enterprises report AI spend over budget in 2H 2026](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)
* [Sayari: Gartner names AI evaluation a category (Feb 2026)](https://sayari.com/blog/gartner-ai-tprm-category/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Keeping your company brain running. **lowob** RESEARCH. Published 2 December 2026, updated 2 December 2026. [https://lowob.com/research/company-brain/24-running-it/](https://lowob.com/research/company-brain/24-running-it/)

BibTeX

```
@online{lowob202624runningit,
  author  = {{lowob SYNAPSE}},
  title   = {Running it: the owner, the rituals and the monthly review},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/24-running-it/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/24-running-it/#figure-1](https://lowob.com/research/company-brain/24-running-it/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 2 Dec 2026: First published.

[All Research](https://lowob.com/research/#all)

## Content List

1. [Key facts](#key-facts)
2. [Who should own the company brain?](#who-should-own-the-company-brain)
3. [What happens in the weekly triage?](#what-happens-in-the-weekly-triage)
4. [What happens in the monthly review?](#what-happens-in-the-monthly-review)
5. [The quarterly check](#the-quarterly-check)
6. [The yearly re-audit](#the-yearly-re-audit)
7. [The runbook](#the-runbook)
8. [Handovers: when people change](#handovers-when-people-change)
9. [Change control, lightly](#change-control-lightly)
10. [A worked month](#a-worked-month)
11. [What does running it cost?](#what-does-running-it-cost)
12. [How does this change by type of business?](#how-does-this-change-by-type-of-business)
13. [Outside support: what to ask for](#outside-support-what-to-ask-for)
14. [Where does running it fit in the series?](#where-does-running-it-fit-in-the-series)
15. [How do you know the routine is working?](#how-do-you-know-the-routine-is-working)
16. [What do people push back on about the routine?](#what-do-people-push-back-on-about-the-routine)
17. [What should you do in the first two weeks?](#what-should-you-do-in-the-first-two-weeks)
18. [A closer look: removing what nobody uses](#a-closer-look-removing-what-nobody-uses)
19. [Three ways to run it](#three-ways-to-run-it)
20. [More from lowob RESEARCH](#more-from-lowob-research)
21. [If you already know this:](#if-you-already-know-this)
22. [What we'd do](#what-wed-do)
23. [Worksheet: operating calendar](#worksheet-operating-calendar)
24. [Common questions](#common-questions)
25. [Next move](#next-move)
26. [Sources](#sources)
27. [How to cite this](#cite-this-heading)
