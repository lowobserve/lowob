# Where does work get lost between people and tools?

Source: https://lowob.com/research/company-brain/07-trace-one-handoff/
Publisher: lowob (https://lowob.com)
Published: 2026-12-02 · Updated: 2026-12-08

> Summary: A workflow audit you can run in two days: trace one handoff end to end, mark where it leaks, price the worst leak and turn it into a pilot.

*Updated 8 December 2026 · Next review: June 2027*

Read this first

Has a handoff between two people ever gone wrong, and nobody could say where it broke?

**In this chapter:** how to follow one piece of work from start to finish and spot where it leaks.

**You'll leave with:** a map of one workflow with the weak points marked.

New here? You don't need the earlier chapters. A company brain is what your company knows and how it decides, written down somewhere you own, so any AI tool can read it.

The 60-second version

A workflow audit traces one real handoff from first input to final action and marks every place work is retyped, delayed or lost. Tool lists tell you what you own; a traced handoff tells you where work actually breaks. Pick one frequent, checkable workflow (an inbound lead becoming a booked call, a client call becoming a follow-up, a support question becoming an answer), follow three recent examples all the way through, and log every step: who did it, in which tool, how long it waited, and whether anything was retyped, guessed or lost. The map almost always shows the same four leaks: copying between tools, waiting for one person, definitions that change between steps, and actions that depend on memory. The worst leak on the map becomes your first pilot. Done properly, this takes a day or two and turns "we should use AI" into "this step, in this tool, costs us this much."

**Do this first:** **Pick one workflow** using the five qualities above.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

> **Run this pass with the free workbook.** [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) has a blank handoff map.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Sales reps spend about 40% of their week selling and 60% on other work | 2026 | [Cirrus Insight, citing Salesforce State of Sales](https://www.cirrusinsight.com/blog/sales-productivity-statistics) |
| 82% of sales and revenue leaders said their teams spend 21% or more of their time on non-selling work such as CRM updates, data entry, follow-ups and approvals; 62% reported only partial CRM-to-back-office integration | Oct 2026 | [Velosio CRM Modernization Report](https://www.velosio.com/research/crm-modernization-report-revenue-friction-to-revenue-flow/) |
| B2B sellers estimated 32% of their CRM records are inaccurate, incomplete or outdated | Sep 2026 | [PPC Land, on Firmable](https://ppc.land/b2b-sales-teams-estimate-32-of-their-crm-data-is-flawed-firmable-finds/) |

Chart: **lowob** RESEARCH. [Link to this chart](#figure-1)

## Why trace a handoff instead of listing problems?

Ask a team where time goes and you get opinions. Trace one piece of work through the business and you get evidence.

The difference matters because the obvious fix is often wrong. Teams think they need a better CRM when the real leak is that call notes never reach it. They think they need an AI SDR when the real problem is that inbound leads wait two days for one person to triage them. A traced handoff shows the actual step that costs the most, and that's the step worth connecting first.

The numbers say the leaks are big. Salesforce's 2026 State of Sales found reps spend about 40% of their week selling and the rest on other work. In a separate 2026 survey, 82% of sales and revenue leaders said their teams spend more than a fifth of their time on CRM updates, data entry, follow-ups and approvals, and 62% said their CRM was only partly connected to the rest of the business. Most of that time lives inside handoffs.

## What makes a good workflow to trace?

Pick one that is:

| Quality | Why | Example |
| --- | --- | --- |
| **Frequent** | Happens weekly or more, so improvements add up | Inbound inquiries; client calls |
| **Checkable** | You can tell whether it went well | The lead was booked; the follow-up went out within a day |
| **Crosses tools** | Leaks live at the joins | Form → inbox → CRM → calendar |
| **Crosses people** | Waiting lives between people | Marketing to sales; sales to delivery |
| **Matters to revenue or customers** | So the fix is worth doing | Not internal expense reports |

Good first choices by business type:

| Business | Workflow to trace |
| --- | --- |
| B2B software | Inbound demo request → qualified → booked call → follow-up |
| Agency or consultancy | Client call → notes → follow-up → proposal |
| Community-led product | Member question in Discord or Telegram → answered → resolved |
| Service business | Missed call → callback → booked job |
| Ecommerce | Customer DM about an order → lookup → reply |

Don't pick the workflow you most want to automate. Pick the one that happens most and crosses the most joins. They're often the same; when they aren't, the traced one usually teaches more.

## How to trace it: the method

### 1. Pick three real, recent examples

The real process, as it runs today. Diagrams and ideals come later. Three actual leads, calls or questions from the last two weeks. Choose one that went well, one that went badly and one typical. Three is enough to see the pattern without turning it into a project.

### 2. Walk each one, step by step

Sit with the people who did the work and reconstruct what happened, using timestamps from email, the CRM, the calendar and chat. For each step, record eight things:

| Field | Example |
| --- | --- |
| Step | Inquiry arrives |
| Who | Website form → shared inbox |
| Tool | Form tool, email |
| Arrived at | Mon 9:14 |
| Acted on at | Tue 15:40 |
| Wait | 30 hours |
| Retyped, copied or guessed? | Copied name, company and message into the CRM by hand |
| Lost or changed? | Company name typed differently from the existing record → duplicate |

### 3. Mark the four leaks

Every step that has one of these gets a mark on the map:

| Leak | What it looks like | Where it's fixed |
| --- | --- | --- |
| **Copy** | Information retyped or pasted from one tool to another | Connect the tools ([Chapter 10](https://lowob.com/research/company-brain/10-the-record-layer/)) |
| **Wait** | Work sits until one specific person is free | Routing and drafts ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)) |
| **Drift** | A term means something different at the next step ("qualified," "hot," "closed") | Shared definitions ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)) |
| **Memory** | The next action depends on someone remembering | Actions layer and reminders ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)) |

Chart: **lowob** RESEARCH. [Link to this chart](#figure-2)

### 4. Price the worst leak

For the leak that appears most across the three examples, estimate what it costs per month: hours spent copying, deals lost to waiting, follow-ups missed. Rough is fine. "About 6 hours a week retyping notes" or "roughly 1 in 5 inquiries waits more than a day" is enough to decide.

### 5. Write the one-line fix

"Connect the notetaker to the CRM so notes land against the right deal, with a drafted follow-up for the owner to approve." That line becomes your pilot ([Chapter 17](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/)).

## A worked example: inbound inquiry to booked call

An illustrative 20-person B2B services firm, drawn from patterns in our 2026 audits; the figures are illustrative.

| # | Step | Who / tool | Wait | Leak |
| --- | --- | --- | --- | --- |
| 1 | Inquiry submitted on website | Prospect / form |  |  |
| 2 | Lands in shared inbox | Form → email | 0 |  |
| 3 | Someone notices it | Ops lead / email | 1 to 30 hours | **Wait** |
| 4 | Checks if company is already a contact | Ops lead / CRM search |  | **Copy**: name searched by hand |
| 5 | Creates contact and deal | Ops lead / CRM |  | **Copy**: typed from email; **Drift**: company name mismatch → duplicate |
| 6 | Decides if it's a fit | Ops lead |  | **Drift**: no written definition of a fit |
| 7 | Forwards to a partner | Email | 0 to 48 hours | **Wait** |
| 8 | Partner replies with times | Partner / email |  |  |
| 9 | Call booked | Calendar |  | **Copy**: not linked to the CRM deal |
| 10 | Call happens | Video / notetaker |  |  |
| 11 | Follow-up sent | Partner / email | 0 to 5 days | **Memory**: no reminder; some never sent |

Chart: **lowob** RESEARCH. [Link to this chart](#figure-3)

**What the three examples showed:**

* The fastest inquiry was booked in 4 hours; the slowest in 6 days.
* Every inquiry was typed into the CRM by hand; one in three created a duplicate.
* Nobody could say what made an inquiry a "fit," so the ops lead forwarded nearly everything.
* One of the three follow-ups was never sent.

**The worst leak:** waiting at steps 3 and 7. **The one-line fix:** route every inquiry into the CRM automatically, match it to existing records, score it against a written fit definition, and put a drafted reply with booking link in the right partner's queue the same hour. A person still sends it.

## Which leaks will you almost always find?

Across the handoffs we've traced in sales, client service and support, the same patterns repeat:

* **The inbox is the CRM.** Real work happens in email and chat; the CRM is updated afterward, partly.
* **One person is the router.** Everything waits for the founder, the ops lead or the community manager.
* **Notes don't travel.** Meeting notes sit in the notetaker; the CRM gets a one-line summary or nothing.
* **"Qualified" means three things.** Marketing, sales and leadership each use it differently.
* **Follow-ups live in heads.** Nobody is reminded, and nobody notices the ones that don't happen.
* **New channels are invisible.** DMs, WhatsApp and community messages never reach any system ([Chapter 18](https://lowob.com/research/company-brain/18-community-queue/)).

## How the traced handoff feeds the rest of the series

| What the trace found | Where it goes next |
| --- | --- |
| Copy leaks | The record layer: connect tools so information moves once ([Chapter 10](https://lowob.com/research/company-brain/10-the-record-layer/)) |
| Drift leaks | Shared definitions ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)) |
| Duplicates | Clean data ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)) |
| Wait and memory leaks | The actions layer and your first pilot ([Chapters 15](https://lowob.com/research/company-brain/15-the-actions-layer/) and [17](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/)) |
| The good outcome you're aiming for | Scored tasks: the traced examples become test cases ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)) |

That last row is worth doing straight away. Each traced example, with what a good outcome looked like, is a ready-made scored task.

## Re-tracing after the fix: what to measure

Two weeks after the fix goes live, trace three new examples of the same workflow and compare against the originals.

| Measure | Before | After | Target |
| --- | --- | --- | --- |
| Median time from first input to final action |  |  | Halved |
| Slowest example |  |  | Under one working day |
| Steps with a copy leak |  |  | Zero |
| Duplicates created |  |  | Zero |
| Follow-ups not sent |  |  | Zero |
| Hours a week spent on the workflow |  |  | Down, and recorded |

If the numbers didn't move, the fix addressed the wrong leak, or people are working around it. Talk to whoever did the work before changing the tooling again.

## Which handoffs should you trace next?

Once the first workflow is fixed, trace the next handoff that touches it. The usual order:

1. Inquiry to booked call
2. Call to follow-up and proposal ([Chapter 17](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/))
3. Signed deal to delivery kickoff
4. Customer question to answer ([Chapter 18](https://lowob.com/research/company-brain/18-community-queue/))
5. Renewal date to renewal conversation

Each one feeds the record, the definitions and the scored tasks, so the company brain gets better with every trace.

## Common mistakes

**Tracing the ideal process.** You'll map how it should work and miss the leaks. Use real examples and timestamps.

**Tracing too much.** One workflow, three examples. Tracing everything turns the audit into a consulting project and delays the first fix by months.

**Skipping the people.** The tools' timestamps show waits; only the people involved know why. Ten minutes each is enough.

**Fixing before pricing.** Without a rough cost on the worst leak, you'll fix the most annoying one, which is rarely the most expensive.

## A second worked example: client call to proposal

An illustrative 15-person agency, drawn from patterns in our 2026 audits.

| # | Step | Leak |
| --- | --- | --- |
| 1 | Discovery call held |  |
| 2 | Notes in the account lead's personal notetaker | **Copy**: not in the CRM |
| 3 | Account lead writes a summary in chat for the team | **Copy** |
| 4 | Team discusses scope over two days | **Wait** |
| 5 | Someone searches the drive for a similar past proposal | **Memory**: depends on who remembers |
| 6 | Proposal drafted from the old one | **Drift**: old prices and terms carried over |
| 7 | Founder reviews | **Wait**: 1 to 4 days |
| 8 | Sent |  |

**Worst leak:** finding the right precedent and waiting for review. **One-line fix:** meeting notes on the CRM with the two closest past projects and their decision records attached automatically, and a draft proposal built from them for the account lead to edit ([Chapters 14](https://lowob.com/research/company-brain/14-connections/) and [17](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/)).

## Tracing interview: the questions to ask

Ten minutes with each person who touched the work:

1. When did you first see it, and how did it reach you?
2. What did you need to know before acting, and where did you find it?
3. Did you copy or retype anything? From where to where?
4. Were you waiting on anyone? For how long?
5. Was any term ambiguous ("qualified," "ready," "approved")?
6. What would have made this step faster or safer?

Record answers in the map's notes column. The answers to questions 2 and 5 usually point at definitions and the record. Tools are rarely the cause.

## Which chapters use the traced handoff?

The trace turns the audit into a specific first fix.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 5: The tool inventory](https://lowob.com/research/company-brain/05-tool-inventory/) | The tools the workflow passes through |
| Feeds | [Chapter 10: The record layer](https://lowob.com/research/company-brain/10-the-record-layer/) | Copy leaks |
| Feeds | [Chapter 11: Shared definitions](https://lowob.com/research/company-brain/11-shared-definitions/) | Drift leaks |
| Feeds | [Chapter 15: The actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/) | Wait and memory leaks |
| Feeds | [Chapter 17: Meeting notes to CRM](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/) | The pilot |
| Feeds | [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) | Traced examples become scored tasks |

## What does good look like at 30, 60 and 90 days?

Chart: **lowob** RESEARCH. [Link to this chart](#figure-4)

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | One workflow traced with timestamps; worst leak priced | Map is the ideal process: redo with real examples |
| 60 | The fix running as a pilot | Fix chosen was the most annoying leak, when a costlier one went untouched |
| 90 | Re-trace shows median time halved and copy leaks gone | Numbers didn't move: talk to the people doing the work |

## What gets in the way of tracing a handoff?

**"We know where the problems are."** Everyone does, and they disagree. Timestamps settle it.

**"Tracing takes too long."** One workflow, three examples, one or two days.

**"Our process is documented."** Documented processes describe the ideal. The trace shows what actually happens.

**"We'll just buy a tool for it."** Price the worst leak first. The fix is often a connection or a definition. A new tool is rarely needed.

## How do you trace your first handoff this month?

One workflow, traced over ten working days.

| Day | Do | Output |
| --- | --- | --- |
| 1 | Pick the workflow | Choice |
| 2 | Pull three examples: good, bad, typical | Examples |
| 3 | Gather timestamps from email, CRM, calendar, chat | Raw timeline |
| 4 | Interview the people involved, ten minutes each | Answers |
| 5 | Fill in the handoff map | Map |
| 6 | Mark copy, wait, drift and memory leaks | Leaks marked |
| 7 | Price the worst leak | Cost estimate |
| 8 | Write the one-line fix | Pilot brief |
| 9 | Turn the three examples into scored tasks | Tests |
| 10 | Book the re-trace | Calendar |

## Three ways to trace a handoff

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Automation](https://lowob.com/synapse/stack/#dir-auto), [CRM](https://lowob.com/synapse/stack/#dir-crm), [Meeting capture](https://lowob.com/synapse/stack/#dir-meet) in the **lowob** SYNAPSE directory, and our [2027 picks](https://lowob.com/research/lowob-top-picks-2027-sales/) |
| **With us** | We run it with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch07-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks seven questions and gives you a starting stack by layer.

## More from **lowob** RESEARCH

* [Workflow automation vs AI agents](https://lowob.com/research/workflow-automation-vs-ai-agents/)
* [What are pipeline stage definitions?](https://lowob.com/research/what-are-pipeline-stage-definitions/)
* [Agent, account record and exception handoff](https://lowob.com/research/agent-account-record-exception-handoff/)

## If you already know this:

Trace with timestamps, not interviews alone, and price the worst leak before choosing a fix. The traced examples double as your first scored tasks, and the one-line fix becomes your pilot brief. Two weeks after the fix, trace three new examples of the same workflow and compare.

## What we'd do

1. **Pick one workflow** using the five qualities above.
2. **Pull three real examples** from the last two weeks: good, bad and typical.
3. **Walk each one** with the people involved, using timestamps.
4. **Mark copy, wait, drift and memory leaks.**
5. **Price the worst one** and write the one-line fix.
6. **Turn the three examples into scored tasks.**
7. **Re-trace** two weeks after the fix.

## Worksheet: the handoff map

| # | Step | Who | Tool | Arrived | Acted on | Wait | Copy / wait / drift / memory | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |

**Worst leak:** \_\_\_\_\_\_ **Rough monthly cost:** \_\_\_\_\_\_ **One-line fix:** \_\_\_\_\_\_

## Common questions

**What is a workflow audit?**
Following real examples of one piece of work from first input to final action, logging who did each step, in which tool, how long it waited and where information was retyped or lost.

**Which workflow should we automate first?**
The one that's frequent, checkable, crosses tools and people, and matters to revenue or customers, and whose worst leak costs the most. Trace before choosing.

**How long does it take?**
One to two days for one workflow and three examples, including short conversations with the people involved.

**Do we need process-mapping software?**
No. A table with eight columns is enough. The value is in the real examples. The diagram only summarizes them.

**What do we do with the map?**
Fix the worst leak as a pilot, turn the examples into scored tasks, and re-trace after the fix to measure the change. Our [two-week AI pilot](https://lowob.com/research/two-week-ai-pilot/) guide covers running the fix.

## Next move

Pick your workflow and pull three examples today. Then read [Chapter 8: ownership and exit](https://lowob.com/research/company-brain/08-ownership-and-exit/). The [workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) has a blank handoff map. If you want help, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch07)Starts with a free one-hour consultation.. Every **lowob** SYNAPSE audit traces one workflow end to end.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)Starts with a free one-hour consultation.[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 6: Owners and permissions](https://lowob.com/research/company-brain/06-owners-and-permissions/) · Next: [Chapter 8: Ownership and exit](https://lowob.com/research/company-brain/08-ownership-and-exit/)

## Sources

* [Cirrus Insight: Sales productivity statistics (citing Salesforce State of Sales 2026)](https://www.cirrusinsight.com/blog/sales-productivity-statistics)
* [Velosio: From Revenue Friction to Revenue Flow with CRM Modernization (Oct 2026)](https://www.velosio.com/research/crm-modernization-report-revenue-friction-to-revenue-flow/)
* [PPC Land: B2B sales teams estimate 32% of their CRM data is flawed (Firmable, Sep 2026)](https://ppc.land/b2b-sales-teams-estimate-32-of-their-crm-data-is-flawed-firmable-finds/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Find where work gets lost: trace one handoff. **lowob** RESEARCH. Published 2 December 2026, updated 2 December 2026. [https://lowob.com/research/company-brain/07-trace-one-handoff/](https://lowob.com/research/company-brain/07-trace-one-handoff/)

BibTeX

```
@online{lowob202607traceonehandoff,
  author  = {{lowob SYNAPSE}},
  title   = {Trace one handoff end to end: the workflow audit},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/07-trace-one-handoff/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/07-trace-one-handoff/#figure-1](https://lowob.com/research/company-brain/07-trace-one-handoff/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 2 Dec 2026: First published.

[All Research](https://lowob.com/research/#all)

## Content List

1. [Key facts](#key-facts)
2. [Why trace a handoff instead of listing problems?](#why-trace-a-handoff-instead-of-listing-problems)
3. [What makes a good workflow to trace?](#what-makes-a-good-workflow-to-trace)
4. [How to trace it: the method](#how-to-trace-it-the-method)
5. [A worked example: inbound inquiry to booked call](#a-worked-example-inbound-inquiry-to-booked-call)
6. [Which leaks will you almost always find?](#which-leaks-will-you-almost-always-find)
7. [How the traced handoff feeds the rest of the series](#how-the-traced-handoff-feeds-the-rest-of-the-series)
8. [Re-tracing after the fix: what to measure](#re-tracing-after-the-fix-what-to-measure)
9. [Which handoffs should you trace next?](#which-handoffs-should-you-trace-next)
10. [Common mistakes](#common-mistakes)
11. [A second worked example: client call to proposal](#a-second-worked-example-client-call-to-proposal)
12. [Tracing interview: the questions to ask](#tracing-interview-the-questions-to-ask)
13. [Which chapters use the traced handoff?](#which-chapters-use-the-traced-handoff)
14. [What does good look like at 30, 60 and 90 days?](#what-does-good-look-like-at-30-60-and-90-days)
15. [What gets in the way of tracing a handoff?](#what-gets-in-the-way-of-tracing-a-handoff)
16. [How do you trace your first handoff this month?](#how-do-you-trace-your-first-handoff-this-month)
17. [Three ways to trace a handoff](#three-ways-to-trace-a-handoff)
18. [More from lowob RESEARCH](#more-from-lowob-research)
19. [If you already know this:](#if-you-already-know-this)
20. [What we'd do](#what-wed-do)
21. [Worksheet: the handoff map](#worksheet-the-handoff-map)
22. [Common questions](#common-questions)
23. [Next move](#next-move)
24. [Sources](#sources)
25. [How to cite this](#cite-this-heading)
