# How does company AI break, and how do you fix it?

Source: https://lowob.com/research/company-brain/23-failure-modes/
Publisher: lowob (https://lowob.com)
Published: 2026-12-02 · Updated: 2026-12-08

> Summary: Nine AI system failure modes, from bad records and invented signals to silent job failures, drift, lock-in and disuse, with a safeguard for each.

*Updated 8 December 2026 · Next review: June 2027*

The 60-second version

AI systems in small companies fail in nine predictable ways, and each failure mode has a cheap, known safeguard. The nine are duplicate or wrong records, invented or stale signals, silent job failures, drift, things going out that shouldn't, lock-in, cost creep, the builder leaving and disuse. The safeguards: match rules and supersede-never-overwrite, a no-source-no-row rule with decay, a log line and alert for every run, scored tasks before every change, nothing sent automatically, weekly exports and a model gateway, caps with alerts, a named owner with a runbook, and a weekly 15-minute triage. Put all nine in place before go-live, keep a one-page risk register, and review it monthly. Most canceled AI projects don't fail on day one. They fail slowly, on the run.

**Do this first:** **Copy the risk register** and fill in what's in place.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027, citing escalating costs, unclear value and inadequate risk controls | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| 46.9% of enterprises reported AI spend over budget in the second half of 2026 | 2026 | [Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/) |
| 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context | 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| Mintlify moved Helicone into maintenance mode after acquiring it, with no open-source or self-hosting commitment | Mar 2026 | [HackerNoon](https://hackernoon.com/two-acquisitions-deep-two-still-standing-whats-really-happening-to-open-source-llm-observability) |

Chart: **lowob** RESEARCH. [Link to this chart](#figure-1)

## What are the nine failure modes?

| # | Failure | What you see | Safeguard | Chapter |
| --- | --- | --- | --- | --- |
| 1 | **Duplicate or wrong records** | Two people contact the same target; agents cite wrong titles | One record per person and organization; match before create; conflicts flagged, never silently overwritten | [12](https://lowob.com/research/company-brain/12-clean-data/) |
| 2 | **Invented or stale signals** | A draft congratulates someone on a job they don't have | No source link, no row; signals decay | [19](https://lowob.com/research/company-brain/19-outside-signals/) |
| 3 | **A scheduled job fails quietly** | The morning list is empty, or last week's | Every run writes a log line; alert on zero rows or no run | [24](https://lowob.com/research/company-brain/24-running-it/) |
| 4 | **Quality drifts after a change** | Drafts need more edits; answers get vaguer | Re-run scored tasks before any prompt, tool or model change; monthly runs | [21](https://lowob.com/research/company-brain/21-scored-tasks/) |
| 5 | **Something goes out that shouldn't** | A message, price or data reaches the wrong place | Nothing sends automatically; approvals logged; every agent has an off switch | [20](https://lowob.com/research/company-brain/20-human-gates/) |
| 6 | **Lock-in to one model or vendor** | A vendor change stops you, or traps your history | Weekly export to plain files; models behind a gateway; open standards | [8](https://lowob.com/research/company-brain/08-ownership-and-exit/), [22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) |
| 7 | **Costs creep** | The invoice is a surprise | Monthly caps per agent and overall, 80% alerts | [22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) |
| 8 | **The builder moves on** | Nobody knows how it works or what it touches | Named owner and backup, a runbook, an outside support agreement | [24](https://lowob.com/research/company-brain/24-running-it/) |
| 9 | **People stop using it** | The dashboard goes unopened; drafts go unread | Weekly 15-minute triage; any part unused for a month is fixed or removed | [24](https://lowob.com/research/company-brain/24-running-it/) |

## Each failure in more depth

### 1. Duplicate or wrong records

Syncs without match rules, manual entry, enrichment overwriting what people set.

| What warns you early | What prevents it |
| --- | --- |
| The duplicate test ([Chapter 10](https://lowob.com/research/company-brain/10-the-record-layer/)) finds more than one record for a customer; the weekly conflict queue grows. | Match rules in every sync; supersede, never overwrite; agents propose corrections, people approve. |

### 2. Invented or stale signals

An agent fills a gap with a plausible guess; old news resurfaces; a namesake is mistaken for a contact.

| What warns you early | What prevents it |
| --- | --- |
| A person spots a signal they can't verify; dismissals for "not true." | No source link, no row. Decay windows. Briefs mark anything unconfirmed. One invented signal reaching a draft is treated as an incident. |

### 3. A scheduled job fails quietly

An expired credential, an API change, a model retired, a timeout. The job stops and nobody's told.

| What warns you early | What prevents it |
| --- | --- |
| None, unless you build it. | Every run writes a log line (start, end, rows in, rows out, errors). Alerts fire on no run, zero output, or errors, and reach the owner directly. A shared inbox nobody reads won't do. |

### 4. Quality drifts after a change

A prompt edit, a tool update, a vendor's model update, a change in the data. Agents usually get worse slowly, not suddenly ([how to detect model drift](https://lowob.com/research/how-to-detect-model-drift/)).

| What warns you early | What prevents it |
| --- | --- |
| Rising edit rates ([Chapter 20](https://lowob.com/research/company-brain/20-human-gates/)); scored task results falling. | Scored tasks before every change ships; monthly runs even when nothing changed; versions recorded with every run. |

### 5. Something goes out that shouldn't

An agent with send permissions, an approval that became a rubber stamp, data shared beyond its contract.

| What warns you early | What prevents it |
| --- | --- |
| Sample audits find errors reviewers missed; approval rates jump. | Agents hold credentials that can't send; the four human gates; evidence shown with every item; logged approvals; an off switch per agent. |

### 6. Lock-in

History in a tool that won't export; prompts written for one model; a vendor acquired. In 2026 at least one acquired observability tool went into maintenance mode soon after the sale.

| What warns you early | What prevents it |
| --- | --- |
| An export test fails; a vendor ownership change without written commitments. | Weekly export of every memory table; definitions, prompts, rules and tests kept as your own files; a gateway; open standards; one-page exit plans. |

### 7. Costs creep

Usage grows with success; prompts grow; retries pile up; a new agent runs on every event. Nearly half of enterprises overshot AI budgets in late 2026.

| What warns you early | What prevents it |
| --- | --- |
| Cost per agent rising faster than volume in gateway logs. | Caps per agent and overall, 80% alerts, hard stops; monthly review of cost per useful output. |

### 8. The builder moves on

One person built it, understood it, and left or moved role. In our experience it's the most common reason small-company systems decay.

| What warns you early | What prevents it |
| --- | --- |
| Only one person can answer "how does this work?" | A named owner and backup with protected hours; a runbook ([Chapter 24](https://lowob.com/research/company-brain/24-running-it/)); an outside support agreement; everything documented as you build. |

### 9. People stop using it

Drafts that need too much editing; a list too long to act on; the habit never formed; the system answers questions nobody asked.

| What warns you early | What prevents it |
| --- | --- |
| Falling acted-on rates; dashboards unopened; the Friday triage skipped. | The weekly 15-minute triage; three priorities at most; any part unused for a month is fixed or removed. |

## The risk register

Chart: **lowob** RESEARCH. [Link to this chart](#figure-2)

Keep one page. Review it at the monthly check.

| # | Failure | Safeguard in place? | Last tested | Owner | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Duplicate or wrong records |  |  |  |  |
| 2 | Invented or stale signals |  |  |  |  |
| 3 | Silent job failure |  |  |  |  |
| 4 | Quality drift |  |  |  |  |
| 5 | Something goes out |  |  |  |  |
| 6 | Lock-in |  |  |  |  |
| 7 | Cost creep |  |  |  |  |
| 8 | Builder moves on |  |  |  |  |
| 9 | Disuse |  |  |  |  |

"Last tested" matters. A safeguard nobody has tested is a hope. Test each one at least twice a year: break a credential on purpose and see if the alert fires; run an export; check the off switch works.

## What do you do when something goes wrong?

Chart: **lowob** RESEARCH. [Link to this chart](#figure-3)

A short incident routine for a small team:

| Step | What |
| --- | --- |
| 1. **Stop** | Pause the agent or job (the off switch) |
| 2. **Contain** | If something reached a customer, the owner contacts them personally |
| 3. **Find out** | Use the logs: what ran, with what input, who approved |
| 4. **Fix** | The cause, not the symptom: data, definition, prompt, permission |
| 5. **Add a test** | The failure becomes a scored task ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)) |
| 6. **Record** | A short decision record of what happened and what changed ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)) |
| 7. **Restart** | After the scored tasks pass |

Most incidents in small-company systems are minor: a bad draft caught at the gate, a stale signal, a job that stopped. The routine keeps them minor.

## Failure modes by stage

| Failure | Most likely at stage 1 | Most likely at stage 2 |
| --- | --- | --- |
| Duplicate or wrong records | Yes: manual syncs | Less, if match rules are enforced |
| Invented or stale signals | Yes | Yes |
| Job fails quietly | Yes: scheduled tasks without alerts | Less, if run logs and alerts exist |
| Quality drift | Yes | Yes: more agents, more changes |
| Something goes out | Less: little automation | More: more agents with more access |
| Lock-in | Low: plain files | Higher: more infrastructure |
| Costs creep | Low | Higher |
| Builder moves on | High: one person built it | High without a runbook |
| Disuse | High in month two | Lower once habits form |

Stage 1 failures are mostly about habits and data. Stage 2 failures are mostly about access, cost and complexity. Plan the safeguards for the stage you're moving into ([Chapter 4](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)).

## How do you test your safeguards?

| Safeguard | How to test | Pass |
| --- | --- | --- |
| Zero-output alert | Pause a sweep; wait for the alert | Owner alerted within a day |
| No-send credentials | Ask the agent to send a test message | It can't |
| Off switch | Pause each agent | Paused in one click; nothing runs |
| Weekly export | Restore one table into a test copy | Data complete and readable |
| Cost cap | Set a temporary low cap on a test agent | Alert at 80%, stop at 100% |
| Conflict flagging | Change a human-set field through a sync | Goes to the queue, with nothing overwritten |
| Runbook | Backup runs the weekly triage alone | Done without asking the owner |

Record results in the risk register's "last tested" column.

## Early-warning dashboard

| Indicator | Warns of |
| --- | --- |
| Runs with zero output | Silent failure |
| Edit rate rising | Drift |
| Approval rate jumping | Rubber-stamping |
| Conflict queue growing | A misconfigured sync |
| Cost per useful output rising | Cost creep or disuse |
| Acted-on rate falling | Disuse |
| Signals dismissed as untrue | Invented signals |

Review it at the Friday triage ([Chapter 24](https://lowob.com/research/company-brain/24-running-it/)).

## What do the safeguards depend on, and what do they feed?

Each failure maps to a safeguard covered in an earlier chapter.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 12: Clean data](https://lowob.com/research/company-brain/12-clean-data/) | Data safeguards |
| Needs | [Chapter 20: Human gates](https://lowob.com/research/company-brain/20-human-gates/) | Approval before anything goes out |
| Needs | [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) | Tests before every change |
| Needs | [Chapter 22: Gateway and open standards](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) | Caps and gateway |
| Feeds | [Chapter 24: Running it](https://lowob.com/research/company-brain/24-running-it/) | The risk register in the monthly review |
| Feeds | [Chapter 13: Capturing reasoning](https://lowob.com/research/company-brain/13-capturing-reasoning/) | Incident decision records |

## How will you know the safeguards are working?

Chart: **lowob** RESEARCH. [Link to this chart](#figure-4)

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Risk register filled; zero-output alerts and no-send credentials in place | Any agent can still send: fix it today |
| 60 | Three safeguards tested; incident routine in the runbook | Untested safeguards: schedule the drill |
| 90 | Early-warning dashboard reviewed weekly | Incidents found by customers first: add alerts |

## What gets in the way of putting safeguards in?

**"We're too small for a risk register."** It's one page and nine rows. Small teams have fewer people to notice when something breaks.

**"Testing safeguards takes time."** An hour twice a year. The first silent failure it catches pays for every hour.

**"Our vendor handles monitoring."** Their monitoring tells them their service is up. Yours tells you your sweep produced the rows you need.

**"Nothing has gone wrong yet."** That's usually because nothing would tell you. Add zero-output alerts and check again.

**"Incidents will make people distrust the system."** Handled well, with a fix and a new test, they build trust. Hidden ones destroy it.

## Which safeguards can you put in this month?

Most of the nine safeguards go in within ten working days.

| Day | Do | Output |
| --- | --- | --- |
| 1 | Fill in the risk register | Register |
| 2 | Add run logs to every scheduled job | Logs |
| 3 | Add zero-output and no-run alerts | Alerts |
| 4 | Check every agent's credentials can't send or delete | Safe access |
| 5 | Test each off switch | Switches work |
| 6 | Set up and test the weekly export | Export restored |
| 7 | Set caps with 80% alerts | Caps |
| 8 | Write the incident routine into the runbook | Routine |
| 9 | Build the early-warning dashboard | Dashboard |
| 10 | Test three safeguards and record results | Register updated |

## A closer look: the invented signal

Of the nine failures, an invented or misattributed signal reaching a draft does the most damage per incident, because it lands on the people you most want to impress. An illustrative sequence:

1. A sweep finds an article about a person with the same name as a target's executive.
2. The agent matches on name alone and records a "new role" signal.
3. The signal scores high and reaches a partner's morning three with a congratulatory draft.
4. The partner, busy, sends it.
5. The executive replies, puzzled. The partner looks careless.

Every safeguard in this series would have stopped it at a different step: match on organization and profile, not name ([Chapter 19](https://lowob.com/research/company-brain/19-outside-signals/)); no source link, no row, and the brief shows the source ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)); the gate checklist's "facts match the evidence" ([Chapter 20](https://lowob.com/research/company-brain/20-human-gates/)); and a scored task built from this exact case afterward ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)).

## Which approach fits your team?

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Observability and evals](https://lowob.com/synapse/stack/#dir-eval), [Security and governance](https://lowob.com/synapse/stack/#dir-gov) in the **lowob** SYNAPSE directory, and our [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) |
| **With us** | We run it with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch23-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks seven questions and gives you a starting stack by layer.

## More from **lowob** RESEARCH

* [AI agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/)
* [What is an AI audit trail?](https://lowob.com/research/what-is-an-ai-audit-trail/)
* [What is model drift?](https://lowob.com/research/what-is-model-drift/)
* [The false premise is the expensive failure](https://lowob.com/research/the-false-premise-is-the-expensive-failure/)

## If you already know this:

The cheapest safeguards prevent the most damage: alerts on zero output (failure 3), credentials that can't send (failure 5), and the weekly export (failure 6). Put those in before go-live. Then keep the risk register on one page and actually test each safeguard twice a year.

## What we'd do

1. **Copy the risk register** and fill in what's in place.
2. **Add run logs and zero-output alerts** to every scheduled job.
3. **Check every agent's credentials** can't send or delete.
4. **Set up the weekly export** if you haven't.
5. **Test three safeguards** this month.
6. **Write the incident routine** into the runbook.

## Common questions

**Why do AI projects fail?**
Usually slowly and on the run: bad data, invented signals, silent job failures, drift, rubber-stamp approvals, lock-in, rising costs, the builder leaving, or people stopping using it. Gartner cites costs, unclear value and weak risk controls.

**What should we monitor in an AI system?**
That every scheduled job ran and produced output, cost against caps, edit rates on drafts, scored-task results over time, and sample audits of approved items.

**How do we stop an agent doing something it shouldn't?**
Give it credentials that can't take the action, put a human gate in front of anything that sends, prices or shares, and give every agent an off switch.

**What is an AI risk register?**
A one-page list of the ways your system can fail, the safeguard for each, when it was last tested and who owns it, reviewed monthly.

**What do we do when an agent makes a mistake?**
Pause it, contain any customer impact personally, find the cause in the logs, fix it, turn the failure into a scored task, record what happened, and restart only when the tests pass.

## Next move

Fill in the risk register today and test one safeguard this week. Then read [Chapter 24: running it](https://lowob.com/research/company-brain/24-running-it/). To review it with us, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch23)Starts with a free one-hour consultation..

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)Starts with a free one-hour consultation.[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 22: Models behind a gateway](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) · Next: [Chapter 24: Running it](https://lowob.com/research/company-brain/24-running-it/)

## Sources

* [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (Jun 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
* [Futurum: 46.9% of enterprises report AI spend over budget in 2H 2026](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)
* [VentureBeat: enterprise agent survey (2026)](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
* [HackerNoon: Two acquisitions deep, two still standing (2026)](https://hackernoon.com/two-acquisitions-deep-two-still-standing-whats-really-happening-to-open-source-llm-observability)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Nine ways company AI breaks, and the fix for each. **lowob** RESEARCH. Published 2 December 2026, updated 2 December 2026. [https://lowob.com/research/company-brain/23-failure-modes/](https://lowob.com/research/company-brain/23-failure-modes/)

BibTeX

```
@online{lowob202623failuremodes,
  author  = {{lowob SYNAPSE}},
  title   = {What breaks, and the safeguard for each},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/23-failure-modes/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/23-failure-modes/#figure-1](https://lowob.com/research/company-brain/23-failure-modes/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 2 Dec 2026: First published.

[All Research](https://lowob.com/research/#all)

## Content List

1. [Key facts](#key-facts)
2. [What are the nine failure modes?](#what-are-the-nine-failure-modes)
3. [Each failure in more depth](#each-failure-in-more-depth)
4. [The risk register](#the-risk-register)
5. [What do you do when something goes wrong?](#what-do-you-do-when-something-goes-wrong)
6. [Failure modes by stage](#failure-modes-by-stage)
7. [How do you test your safeguards?](#how-do-you-test-your-safeguards)
8. [Early-warning dashboard](#early-warning-dashboard)
9. [What do the safeguards depend on, and what do they feed?](#what-do-the-safeguards-depend-on-and-what-do-they-feed)
10. [How will you know the safeguards are working?](#how-will-you-know-the-safeguards-are-working)
11. [What gets in the way of putting safeguards in?](#what-gets-in-the-way-of-putting-safeguards-in)
12. [Which safeguards can you put in this month?](#which-safeguards-can-you-put-in-this-month)
13. [A closer look: the invented signal](#a-closer-look-the-invented-signal)
14. [Which approach fits your team?](#which-approach-fits-your-team)
15. [More from lowob RESEARCH](#more-from-lowob-research)
16. [If you already know this:](#if-you-already-know-this)
17. [What we'd do](#what-wed-do)
18. [Common questions](#common-questions)
19. [Next move](#next-move)
20. [Sources](#sources)
21. [How to cite this](#cite-this-heading)
