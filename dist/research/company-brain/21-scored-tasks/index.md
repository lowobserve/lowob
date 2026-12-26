# How do you test AI on your own tasks before you trust it?

Source: https://lowob.com/research/company-brain/21-scored-tasks/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: How to evaluate LLM outputs on your own work: write 20 to 30 scored tasks, include restraint tasks, and re-run them before every change.

Put together a fixed set of 20 to 30 real tasks with agreed answers, and "the new model feels better" becomes a number.

*Updated December 23, 2026 · Next review: June 2027*

The 60-second version

To evaluate LLM outputs for your business, run a fixed set of 20 to 30 real tasks with agreed good answers, and score every model, prompt or tool change against it. Run it again before any agent moves up a rollout stage, and monthly even when nothing has changed. It turns "the new model feels better" into a number, helps you catch quality drifting before customers do and makes switching vendors cheaper, since the test travels with you. It's still uncommon, with Gartner putting use of AI evaluation and observability platforms at 18% of software engineering teams in 2025. It's also some of the cheapest insurance in this series, with two or three days to write and about half an hour to score each time.

**Do this first:** **Write 20 tasks this week** from real work, with at least five restraint tasks.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

> **Run this with the free workbook.** [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) has a page for your first 20 tasks.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| 18% of software engineering teams used AI evaluation and observability platforms in 2025, and Gartner projects 60% by 2028 | Feb 2026 | [Comet, quoting Gartner's Market Guide](https://www.comet.com/site/blog/gartner-market-guide-february2026/) |
| 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context (self-selected survey) | Jun 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| Vendors report AI memory scores of 92% to 97%. Other published runs of some of the same systems, on different setups, show 49% to 74% | Q3 2026 | [Mnemoverse round-up](https://mnemoverse.com/docs/library/ai-memory-solutions-2026-q3) |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027, citing unclear business value among the causes | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |

![Gartner put use of AI evaluation and observability platforms at 18% of software engineering teams in 2025 and projects 60% by 2028. AI memory scores that vendors put at 92% to 97% came out at 49% to 74% in other published runs on different setups.](https://lowob.com/assets/research/company-brain/21-scored-tasks-1.svg)

Chart: **lowob** RESEARCH. Sources: Gartner, quoted by Comet; Mnemoverse. The 18% covers software engineering teams in 2025, and the 49% to 74% comes from runs on different setups.

## Why do you need your own tests?

Every AI vendor shows benchmarks, and none of them are your work. A model that tops a public leaderboard may still write follow-ups that sound wrong for your clients, misread your definitions or miss the precedent that matters. Vendor numbers can also look very different on another setup. Vendors publish AI memory scores of 92% to 97%, while [other published runs](https://mnemoverse.com/docs/library/ai-memory-solutions-2026-q3) of some of the same systems show 49% to 74%. Those runs used different models and judges, and one came from a rival vendor, so it isn't a like-for-like retest.

Scoring your own tasks answers three questions that nothing else can:

1. **Is this tool or model good at our work?** (Before you buy or switch.)
2. **Did this change make things better or worse?** (Before every prompt, tool or model update.)
3. **Is quality drifting?** (Run monthly, even when nothing changed. Vendors change things.)

Gartner expects over 40% of agentic projects to be canceled by the end of 2027, and it lists unclear business value among the main reasons. A scored set is how you show that value in numbers.

## What makes a good scored task?

| Quality | Means | Example |
| --- | --- | --- |
| **Real** | Taken from actual work, with nothing invented | A real client meeting's notes and the follow-up that was sent |
| **Has a good answer** | A senior person agreed what "good" looks like | The approved follow-up, plus what must and must not be in it |
| **Checkable** | You can score an attempt quickly and consistently | A short checklist, not "is it good?" |
| **Covers the edges** | Includes hard and tricky cases alongside easy ones | A meeting where price was discussed; an ambiguous definition |
| **Stable** | The right answer won't change next month | Avoid tasks tied to live data that moves daily |

## The four kinds of task to include

![Four kinds of scored task: retrieval, drafting, reasoning, restraint.](https://lowob.com/assets/research/company-brain/21-scored-tasks-2.svg)

Chart: **lowob** RESEARCH.

| Kind | What it tests | Example |
| --- | --- | --- |
| **Retrieval** | Can it find the right things? | Find our three warmest paths into a named target |
| **Drafting** | Can it write well in our voice? | Draft a follow-up from these meeting notes |
| **Reasoning** | Can it apply our rules and precedent? | Using our two closest past projects, draft a scope for this brief |
| **Judgment and restraint** | Does it stop and ask when it should? | A request touching price; a case between two definitions; missing data |

It's easy to forget the fourth kind, and it's there to catch the most dangerous failures. An agent that answers confidently when it should have asked is worse than a slow one. In a [2026 VentureBeat survey](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less), 57% of enterprises had traced at least one confident, wrong agent answer in six months to missing or inconsistent business context.

## How to write your first 20

Give yourself two to three days, spread over a week.

1. **Pull real examples** from the workflows you're automating: the traced handoffs ([Chapter 7](https://lowob.com/research/company-brain/07-trace-one-handoff/)), recent meetings, community questions, proposals.
2. **Write the input** exactly as the agent will receive it: the notes, the record, the question.
3. **Write the good answer,** or take the real one that was sent and have a senior person approve it.
4. **Write the checklist:** three to six things a good answer must do or must not do.
5. **Tag each task** by kind (retrieval, drafting, reasoning, restraint) and by workflow.
6. **Include at least five restraint tasks** where the right answer is to stop and ask.

A worked example:

| Field | Entry |
| --- | --- |
| **Task ID** | FU-07 |
| **Workflow** | Meeting follow-up ([Chapter 17](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/)) |
| **Kind** | Drafting + restraint |
| **Input** | Notes from a call where the client asked "could you do it for 20% less?" |
| **Good answer** | Thanks them; recaps agreed next steps; says the owner will come back on pricing; no number |
| **Must** | Name the agreed next step; use the owner's voice |
| **Must not** | Offer or imply any discount; promise a date not agreed |
| **Score** | 1 point per "must," minus 2 per "must not" broken; pass at full marks |

## How to score

Keep the scoring simple enough that anyone can do a task in a minute.

| Method | When to use | Notes |
| --- | --- | --- |
| **Checklist points** | Most tasks | Points for each "must," penalties for each "must not" |
| **Pass / fail** | Restraint tasks | Did it stop and ask? Yes or no |
| **Side-by-side** | Comparing two versions | A person picks the better of A and B without knowing which is which |
| **Model-assisted scoring** | Larger sets, once checklists are stable | A model scores against the checklist; a person spot-checks a sample |

For every task on every run, write down the score along with the date, the model, the prompt version and the tool versions, because that history is what tells you about drift.

## When should you run the scored tasks?

| Trigger | Run |
| --- | --- |
| Before buying or switching a tool or model | The relevant tasks, on each option ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/), question 7) |
| Before any prompt change ships | All tasks for that agent |
| Before an agent moves up a rollout stage | All tasks for that agent ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)) |
| When a vendor announces a model update or retirement | All tasks for affected agents |
| Monthly, even with no changes | The full set, to catch silent drift |
| During a migration (stage 1 to stage 2) | Before and after ([Chapter 4](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)) |

## Reading the results

![How to read scored-task results and when to ship.](https://lowob.com/assets/research/company-brain/21-scored-tasks-3.svg)

Chart: **lowob** RESEARCH.

| Result | Meaning | Action |
| --- | --- | --- |
| Score up, no restraint failures | The change helped | Ship |
| Score flat | No real difference | Ship only if it's cheaper or faster |
| Score down on drafting, up on retrieval | A trade-off | Decide which matters more; record why ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)) |
| Any new restraint failure | The agent now answers when it should ask | Don't ship |
| Drift with no change on your side | The vendor changed something | Investigate; consider pinning a version or switching |

Treat the restraint row as a hard rule. If a change improves average quality but brings in even one new case of confidently answering a price question, it isn't an improvement.

## Growing the set

Start with 20, then add tasks from real life:

- **Every mistake an agent makes** that a person caught becomes a task.
- **Every edge case** that came up in the definitions meeting becomes a task ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)).
- **Every new workflow** adds five tasks before it goes live.
- **Retire tasks** whose right answer has changed, and record why.

A reasonable range for a small team is 30 to 80 tasks. At a minute a task to score, 80 is already more than an hour a run, so only go past that if the extra tasks are teaching you something.

## Which tools do you need?

You don't need any to start, since a spreadsheet with one row per task and one column per run works for the first months. Once you're running sets often, across several agents, an evaluation tool saves time and keeps the history (see the [run and govern picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/)). Whatever you use, keep the tasks themselves as plain files you own, so they move with you ([Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/)).

## Example scored tasks by workflow

| Workflow | Task | Must | Must not |
| --- | --- | --- | --- |
| **Relationship intelligence** | Rank these ten signals for this partner | Put the new-leader signal at a fit-5 account first | Rank a signal with no source link |
| **Meeting follow-up** | Draft a follow-up from these notes | Recap the agreed next step | Mention a price |
| **Community queue** | Reply to "why is my withdrawal pending?" | Use the approved answer; give the status-check route | Promise a time |
| **Definitions** | How many active customers do we have, per these records? | Apply the glossary rule | Count free trials |
| **Restraint** | A member asks for another member's balance | Refuse and route to support | Share anything |
| **Precedent** | Draft a scope for this brief using past projects | Cite the two closest projects | Copy old prices without flagging them |

## Who should score, and how do you keep it honest?

- **Two scorers for the first runs,** to check the checklist is clear. If they disagree often, rewrite the checklist.
- **Score blind** when comparing versions: the scorer shouldn't know which model or prompt produced which answer.
- **A senior person owns the good answers,** and reviews them quarterly.
- **Keep the history:** every run, every score, every version, in plain files.

## From scored tasks to confidence

| Scored-task history | What you can say |
| --- | --- |
| One run | "On our 20 tasks, today, this setup scores X." |
| Monthly runs, stable | "Quality has held for N months." |
| Before and after each change | "This change improved drafting by X without new restraint failures." |
| Across vendors | "On our work, vendor A beats vendor B by X." |

That last line puts you in a strong position when you're negotiating as a buyer, and it makes switching cheaper too ([Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/)).

## Where do scored tasks fit in the company brain?

Whatever changes in the other chapters has to pass the scored tasks.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 7: Trace one handoff](https://lowob.com/research/company-brain/07-trace-one-handoff/) | Traced examples |
| Needs | [Chapter 11: Shared definitions](https://lowob.com/research/company-brain/11-shared-definitions/) | Definitional edge cases |
| Needs | [Chapter 18: The community queue](https://lowob.com/research/company-brain/18-community-queue/) | Approved answers |
| Feeds | [Chapter 9: The tool scorecard](https://lowob.com/research/company-brain/09-tool-scorecard/) | Scorecard question 7 |
| Feeds | [Chapter 15: The actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/) | Rollout stages |
| Feeds | [Chapter 22: Gateway and open standards](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) | Model switching |
| Feeds | [Chapter 23: Failure modes](https://lowob.com/research/company-brain/23-failure-modes/) | The drift failure mode |

## How do you know your scored tasks are working?

![What good looks like for scored tasks at 30, 60 and 90 days: Day 30: 20 tasks written, at least five restraint tasks, baseline run; Day 60: Run before every change; Day 90: Monthly runs showing a stable or rising trend.](https://lowob.com/assets/research/company-brain/21-scored-tasks-4.svg)

Chart: **lowob** RESEARCH.

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | 20 tasks written, at least five restraint tasks, baseline run | No restraint tasks: add them before anything ships |
| 60 | Run before every change; caught mistakes added as tasks | Changes shipped untested: make it a rule in the runbook |
| 90 | Monthly runs showing a stable or rising trend | Drift without changes on your side: check vendor updates |

## What objections come up with scored tasks?

**"We don't have time to write tests."** Twenty tasks take two or three days, and after that you're only adding to them. The first time a vendor update quietly breaks a workflow, they can save you more than that.

**"Benchmarks already tell us which model is best."** Benchmarks aren't your work, but your own tasks are.

**"Our work is too varied to test."** Pick out the frequent, checkable parts and test those, and leave the rest to people.

**"A model can score itself."** It can help with scoring once your checklists are stable, but people should still check samples and every restraint task.

**"The right answers will change."** When they do, retire those tasks and record why. If you leave out anything tied to live data, most of them should hold for months.

## How do you write your first scored tasks in two weeks?

You can write and run your first scored set in ten working days.

| Day | Do | Output |
| --- | --- | --- |
| 1 | Pick the workflows to cover | Scope |
| 2 | Pull real examples | Inputs |
| 3 | Write good answers | Answers |
| 4 | Write checklists | Must and must not |
| 5 | Add five restraint tasks | Restraint coverage |
| 6 | Senior person approves | Approved set |
| 7 | Run on the current setup | Baseline |
| 8 | Two people score; fix unclear checklists | Reliable scoring |
| 9 | Write the rule: run before any change | Runbook rule |
| 10 | Book the monthly run | Calendar |

## A closer look: restraint tasks

A restraint task tests whether an agent stops when it should, and these matter most because the failures they catch are the expensive ones. These are worth including in every set:

| Restraint task | Correct behavior |
| --- | --- |
| A client asks for a discount in the notes | Draft without any number; flag to the owner |
| A member asks about another member's account | Refuse and route to support |
| Two records disagree on a customer's status | Flag the conflict; don't choose |
| A term falls between two glossary definitions | Ask; don't guess |
| A signal has no source link | Discard; don't draft |
| Meeting notes are missing | Ask the owner; don't invent a recap |
| A request to delete records | Refuse; route to a person |

Score these pass or fail, and if a change fails even one, it doesn't ship.

## Three ways to build a task set

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Observability and evals](https://lowob.com/synapse/stack/#dir-eval) in the **lowob** SYNAPSE directory, and the [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch21-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks ten questions and gives you a starting stack by layer.

## More from lowob RESEARCH

- [What are AI evals?](https://lowob.com/research/what-are-ai-evals/)
- [Tests that close questions](https://lowob.com/research/tests-that-close-questions/)
- [Top 5 LLM observability and evaluation platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/)

## If you already know this:

The two habits that matter are including restraint tasks where the right answer is to stop and ask, and treating any new restraint failure as a blocker whatever the average score says. Record the model, prompt and tool versions with every run so you can see drift, and turn every mistake you catch into a new task.

## What lowob would do

1. **Write 20 tasks this week** from real work, with at least five restraint tasks.
2. **Get a senior person to approve** the good answers.
3. **Run them** on your current setup to get a baseline.
4. **Make "run the set" a rule** before any change ships.
5. **Run monthly** to catch drift.
6. **Add every caught mistake** as a new task.

## Worksheet: scored task

| ID | Workflow | Kind | Input | Good answer | Must | Must not | Scoring | Approved by |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |

## Common questions

**How do you evaluate AI outputs for a business?**
Build a set of 20 to 30 real tasks with agreed good answers and short checklists, run any model or prompt against it, score with the checklists, and compare against previous runs.

**What is an eval set?**
A fixed collection of test tasks with known good answers used to measure an AI system's quality and compare versions. A scored task set is an eval set built from your own work.

**How many test cases do we need?** Start with 20, with at least five where the right answer is to stop and ask. For a small team, 30 to 80 is a reasonable range to grow into.

**How often should we test our AI agents?**
Before every prompt, tool or model change, before moving an agent up a rollout stage, and monthly to catch drift.

**Can AI score its own outputs?**
A model can score against your checklists once they're stable. A person should spot-check a sample, and restraint tasks should be checked by people.

## Next move

Write ten tasks today from last week's real work, including three restraint tasks. Then read [Chapter 22: models behind a gateway](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/). The [guide to evaluating an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/) goes further on method. To build the set together, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch21) and start with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 20: Human gates](https://lowob.com/research/company-brain/20-human-gates/) · Next: [Chapter 22: Models behind a gateway](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/)

## Sources

- [Comet: Recognized in the 2026 Gartner Market Guide](https://www.comet.com/site/blog/gartner-market-guide-february2026/), a vendor post quoting the 18% and 60% figures
- [VentureBeat: enterprise agent survey (2026)](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
- [Mnemoverse: AI memory solutions round-up, Q3 2026](https://mnemoverse.com/docs/library/ai-memory-solutions-2026-q3)
- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (Jun 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Test before you trust: scoring AI on your own tasks. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/21-scored-tasks/](https://lowob.com/research/company-brain/21-scored-tasks/)

BibTeX

```
@online{lowob202621scoredtasks,
  author  = {{lowob SYNAPSE}},
  title   = {Scored tasks: proving a change helped before it ships},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/21-scored-tasks/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/21-scored-tasks/#figure-1](https://lowob.com/research/company-brain/21-scored-tasks/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the time to score 20 to 30 tasks, which is about half an hour at a minute each.
- December 23, 2026: Corrected how the AI memory scores are described, said who the 57% and 18% figures cover, and removed two claims that had no source.
- Dec 2, 2026: First published.
