# Who keeps your company brain running, and how?

Source: https://lowob.com/research/company-brain/24-running-it/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: AI operations for small teams: the owner's role, a 15-minute weekly triage, a monthly review, a runbook, handovers and a yearly re-audit of the company brain.

One named owner with about two protected hours a week, a 15-minute weekly check and a monthly review is the routine that gets you through retired models and people leaving.

*Updated December 23, 2026 · Next review: June 2027*

The 60-second version

AI operations for a small team means one named owner, a 15-minute weekly triage, a one-hour monthly review and a runbook anyone could follow. Models get retired, integrations break, prompts drift, people leave and habits fade. Add a backup with protected hours, a handover routine for when people change and a re-audit once a year, and the system has a good chance of surviving all of it. Most of this is small and all of it is easy to skip, which is how a system built in a burst of enthusiasm can quietly decay within a couple of quarters. Think of this chapter as the operating manual.

**Do this first:** **Name the owner and backup,** with protected hours in their calendars.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027, citing escalating costs, unclear value and inadequate risk controls | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| 46.9% of 1,636 technology decision makers said their organization's AI spend was over budget | Sep 2026 | [Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/) |
| 18% of software engineering teams used AI evaluation and observability platforms in 2025, and Gartner projects 60% by 2028 | Feb 2026 | [Comet, quoting Gartner's Market Guide](https://www.comet.com/site/blog/gartner-market-guide-february2026/) |

![The operating rhythm: daily, weekly, monthly, quarterly and yearly.](https://lowob.com/assets/research/company-brain/24-running-it-1.svg)

Chart: **lowob** RESEARCH.

## Who should own the company brain?

Every company brain needs one named owner, which means an actual person and not a committee or "operations."

| The owner... | Time |
| --- | --- |
| Knows what every agent does and what it touches |  |
| Runs the weekly triage and monthly review | 15 minutes a week, plus an hour a month |
| Watches alerts, costs and logs | A few minutes a day |
| Approves changes to prompts, tools and models after scored tasks run | As needed |
| Keeps the runbook current | As things change |
| Is the person called when something breaks | Always |
| **Total** | **About two hours a week for a team of 10 to 50 people** |

On top of that you want a **backup** who could take over for a month, and an **outside support arrangement** for the fixes and upgrades the owner can't do alone.

Who should it be? Usually someone in operations, revenue operations or the founder's office, who's close to the work, organized and trusted by the team. They don't have to be technical. If nobody can give it two protected hours a week, stop building until someone can, because every routine in this chapter depends on that person having the time.

## What happens in the weekly triage?

![The six items of the 15-minute Friday triage.](https://lowob.com/assets/research/company-brain/24-running-it-2.svg)

Chart: **lowob** RESEARCH.

Hold it at the same time every week (Friday works well), with the owner and one or two regular users.

| Item | Question | Source |
| --- | --- | --- |
| **Health** | Did every scheduled job run and produce output? | Run logs and alerts ([Chapter 23](https://lowob.com/research/company-brain/23-failure-modes/)) |
| **Use** | Were the morning priorities acted on? Which were dismissed, and why? | Acted-on and dismissal rates ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)) |
| **Quality** | Which drafts needed heavy edits? Any trends? | Edit rates ([Chapter 20](https://lowob.com/research/company-brain/20-human-gates/)) |
| **Data** | Is the conflict queue under control? | Weekly routine ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)) |
| **Decisions** | Which decision records are due an outcome check? | Decision log ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)) |
| **Broken** | Anything that went wrong, and is it fixed? | Incident notes |

Afterward, write three lines on what's working, what broke and what changes next week. It should take fifteen minutes, and if it regularly runs longer, something upstream needs fixing.

## What happens in the monthly review?

This one is the owner plus whoever approves spending.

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

The "unused parts" rule matters more than it looks. Systems pile up agents, automations and dashboards that seemed useful once, and each one costs attention and money and gives failures somewhere to hide.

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

Once a year, run the seven-pass audit again ([The 2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/)) and re-score every tool ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)). A year is long enough for vendors to change hands, models to be retired and your business to change shape, so treat the result as next year's plan.

## The runbook

![What the runbook holds.](https://lowob.com/assets/research/company-brain/24-running-it-3.svg)

Chart: **lowob** RESEARCH.

It's one document, kept current by the owner, that would let someone else run the system for a month.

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

To test the runbook, have the backup run the weekly triage alone once a quarter.

## Handovers: when people change

A company brain is at its most exposed when people leave, join or change roles, because that's when context walks out the door ([what a company brain is](https://lowob.com/research/company-brain/01-what-a-company-brain-is/)), so set up three routines:

**When someone leaves:** work through the offboarding checklist in [Chapter 6](https://lowob.com/research/company-brain/06-owners-and-permissions/), which means transferring their tool ownership, contacts, open deals and any agents and automations they set up, removing access and capturing the reasoning behind open decisions.

**When someone joins:** in their first week they read the glossary, the permission table and the decision log for their area. Set up their contacts with strength and visibility, and have them join the Friday triage for a month.

**When the owner changes:** overlap for two weeks. The new owner runs the weekly triage while the old one watches, then runs the monthly review. They update the runbook as they go, and any gap they find is one that could have caused the next failure.

## Change control, lightly

Small teams don't need a change board, just one rule, which is that **no change to a prompt, tool, model or permission ships until the scored tasks for the affected agents have been run and the owner has approved.** Record the change and the results in one line, and you've got enough to see drift and roll things back.

## A worked month

Here's an illustrative first month of running it at a 15-person firm with one module live:

| Week | What happened in the triage | Action |
| --- | --- | --- |
| 1 | Sweep ran; 12 of 15 top-three items acted on; edit rate high on one person's drafts | Added five of that person's real notes as voice examples |
| 2 | Notetaker sync stopped Wednesday; alert caught it Thursday morning | Expired credential renewed; runbook updated with the fix |
| 3 | Conflict queue grew to 60 items | Found an enrichment tool overwriting titles; switched it to propose-only |
| 4 | Monthly review: scored tasks steady; costs at 55% of cap; follow-up time halved against baseline | Chose next month's improvement: add the decision log to briefs |

None of these needed new software, and without the routine they could have quietly degraded the system.

## What does running it cost?

| Item | Typical for a 10 to 50 person team |
| --- | --- |
| Owner time | About two hours a week |
| Backup time | An hour a month, plus cover |
| Weekly triage | 15 minutes, two or three people |
| Monthly review | One hour, two people |
| Outside support | Retainer or as-needed |
| Licenses and usage | Under caps, reviewed monthly |

For a 15-person team, [Chapter 25](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/) puts the owner, backup and check-ins at 154 hours a year, or about $608 a month at $47.39 an hour. People checking 200 drafts a month adds about 10 hours, another $474. That's an illustrative estimate, and there's a planning table there for your own numbers. If you'd rather not staff it yourself, the run step of **lowob** SYNAPSE covers it, scoped to fit.

## How does this change by type of business?

| Business | Owner is usually | Biggest running risk |
| --- | --- | --- |
| **Consultancy or agency** | Operations lead or a partner with protected time | Partners skipping the morning three |
| **B2B software** | Revenue operations | Too many agents added too fast |
| **Community-led product** | Community or support lead | Incident readiness slipping between drills |
| **Service business** | The owner or office manager | Nobody watching when the owner is on site |
| **Ecommerce** | Customer experience lead | Seasonal spikes breaking caps and queues |

## Outside support: what to ask for

If someone from outside helps run the system, agree on these:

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

This is the chapter where the whole series turns into a habit.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 23: Failure modes](https://lowob.com/research/company-brain/23-failure-modes/) | Risk register and safeguards |
| Needs | [Chapter 13: Capturing reasoning](https://lowob.com/research/company-brain/13-capturing-reasoning/) | Decision outcomes |
| Needs | [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) | Monthly scored tasks |
| Feeds | [Chapter 25: Cost and the 90-day plan](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/) | Run costs and the 90-day review |
| Feeds | [Chapter 4: Stage 1 to stage 2](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/) | Stage triggers reviewed monthly |
| Feeds | [Chapter 8: Ownership and exit](https://lowob.com/research/company-brain/08-ownership-and-exit/) | Vendor watch |

## How do you know the routine is working?

![What good looks like for running it at 30, 60 and 90 days: Day 30: Owner and backup named with protected hours; Day 60: First monthly review held; Day 90: Backup has run a week alone.](https://lowob.com/assets/research/company-brain/24-running-it-4.svg)

Chart: **lowob** RESEARCH.

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Owner and backup named with protected hours; Friday triage happening | Triage skipped twice: shorten it, don't drop it |
| 60 | First monthly review held; runbook written | Runbook missing: write it in one sitting |
| 90 | Backup has run a week alone; unused parts removed | Only the owner can run it: schedule the backup week |

## What do people push back on about the routine?

**"Two hours a week is too much."** It should be less time than the system saves you, and the monthly review is where you check that. If it isn't, trim the system before you trim the routine.

**"We'll hire someone to own it later."** Name an interim owner now, since a system without an owner can decay before the hire arrives.

**"The weekly triage will become a status meeting."** Keep it to the six items and 15 minutes, write your three lines and stop.

**"We don't need a runbook for a small setup."** A small setup has one person who understands it, and the runbook is for the day they're not available.

**"We'll re-audit when something breaks."** By then you're busy fixing and there's no time left to audit, whereas doing it once a year keeps the plan current.

## What should you do in the first two weeks?

Use this one if you're new to owning a system that's already running.

| Day | Do | Output |
| --- | --- | --- |
| 1 | Read runbook, configuration register, glossary, permissions | Orientation |
| 2 | Check every job's last run and every cap | Health check |
| 3 | Run the scored tasks | Baseline |
| 4 | Write three things to change | Priorities |
| 5 | Join the Friday triage | Rhythm |
| 6 | Book the monthly review | Calendar |
| 7 | Fix the first runbook gap | Better runbook |
| 8 | Review access and admins | Access tidy |
| 9 | Meet outside support | Contacts confirmed |
| 10 | Run the triage alone | Ownership taken |

## A closer look: removing what nobody uses

Systems grow by addition, because every month someone adds an agent, a dashboard, an automation or a report. Few ever get removed, and each one adds cost, risk and attention. The monthly rule ("anything unused this month is fixed or removed") needs a way to see what's being used:

| Part | Sign of use |
| --- | --- |
| Agent | Outputs acted on or sent |
| Dashboard | Opened by its intended users |
| Automation | Its output read or acted on downstream |
| Report | Referenced in a decision or meeting |
| Signal type | Acted on as well as found |

If a part goes a month without showing its sign of use, ask its owner whether to fix it or remove it. A removal gets a decision record too, covering what it was for, why it's gone and what would bring it back.

## Three ways to run it

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Observability and evals](https://lowob.com/synapse/stack/#dir-eval), [Automation](https://lowob.com/synapse/stack/#dir-auto) in the **lowob** SYNAPSE directory, and the [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch24-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks ten questions and gives you a starting stack by layer.

## More from lowob RESEARCH

- [RevOps vs sales ops](https://lowob.com/research/revops-vs-sales-ops/)
- [AI governance framework template](https://lowob.com/research/ai-governance-framework-template/)
- [AI agents in commercial operations](https://lowob.com/research/ai-agents-in-commercial-operations/)

## If you already know this:

Whether the system survives comes down to two things, the owner's protected time and the weekly 15 minutes. Everything else (monthly review, quarterly checks, the runbook, change control) is there to make those two sustainable. Test the runbook by having the backup run a week alone, and remove anything nobody used last month.

## What lowob would do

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

**Who should own AI in a small company?** One named person with about two protected hours a week who's close to the work and trusted by the team, plus a backup and outside support. They don't need to be technical.

**How do you maintain AI agents?**
Watch run logs and alerts daily, triage use and quality weekly, run scored tasks and review costs monthly, refresh inventory and access quarterly, and re-audit yearly.

**What goes in an AI runbook?**
A map of tools and agents, where access is managed, daily checks, common fixes, off switches, the incident routine, exports and restores, contacts and the change routine.

**How much time does running a company brain take?**
For a team of 10 to 50 people, about two hours a week for the owner, 15 minutes a week for a small group, and an hour a month for a review.

**What happens when the person who built it leaves?** Very little should change if there's a runbook, a backup and the offboarding checklist. Without them, it's a common way for a small company's system to decay, because nobody else knows how to fix it.

## Next move

Put the Friday triage in the calendar today. Then read [Chapter 25: what it costs, and your 90-day plan](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/). If you'd rather hand it off, [book **lowob** SYNAPSE.](https://lowob.com/contact/?offer=synapse&source=brain-ch24) It starts with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 23: What breaks](https://lowob.com/research/company-brain/23-failure-modes/) · Next: [Chapter 25: Cost and your 90-day plan](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/)

## Sources

- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (Jun 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- [Futurum: 46.9% of enterprises report AI spend over budget in 2H 2026](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)
- [Comet: Recognized in the 2026 Gartner Market Guide](https://www.comet.com/site/blog/gartner-market-guide-february2026/), a vendor post quoting the 18% and 60% figures

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Keeping your company brain running. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/24-running-it/](https://lowob.com/research/company-brain/24-running-it/)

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

## Changelog

- December 23, 2026: Added what the running time costs for a 15-person team.
- December 23, 2026: Removed a claim about lowob builds that had no evidence behind it, and said who the AI budget and evaluation figures cover.
- Dec 2, 2026: First published.
