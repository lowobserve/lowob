# When does your company brain need to scale?

Source: https://lowob.com/research/company-brain/04-stage-1-to-stage-2/
Publisher: lowob (https://lowob.com)
Published: 2026-12-02 · Updated: 2026-12-08

> Summary: When to scale AI infrastructure: start your company brain light, write testable triggers for moving up, and migrate with a shadow run.

*Updated 8 December 2026 · Next review: June 2027*

*Destination: a company that runs its routine work on its own judgment. We're not there yet. Here's how to build toward it.*

Read this first

Wondering whether you need a big system, or whether a shared folder will do for now?

**In this chapter:** how to start small, and how to tell when it's time to move up.

**You'll leave with:** the three signs that you're ready for the next step.

New here? You don't need the earlier chapters. A company brain is what your company knows and how it decides, written down somewhere you own, so any AI tool can read it.

The 60-second version

Scale your AI infrastructure in 2027 when a written trigger fires. A good vendor demo is no reason to move. Start your company brain on the lightest setup that works (we call it stage 1): your current tools, a dashboard's built-in database, scheduled assistant tasks, one model called directly, and a weekly export of everything. Write down, before you start, the specific events that will move you to stage 2: people needing privacy from each other's data, data outgrowing a single page's database, or a customer contract demanding a set data location or an audit trail. When one fires, move. Until then, don't. The parts that matter most (your definitions, prompts, ranking rules and scored tasks) carry across unchanged, so moving up is a migration of plumbing with no rebuild. Growing becomes a decision you make on evidence, the same way your workflows earn autonomy.

**Do this first:** **Write your stage 1** using the table above. If it needs any new vendor, ask why.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027, citing escalating costs, unclear value and weak risk controls | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| 46.9% of enterprises reported AI spend over budget in the second half of 2026 | 2026 | [Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/) |
| EU AI Act high-risk obligations, including logging and human oversight, apply to stand-alone systems from 2 December 2027 | May 2026 | [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) |
| Gartner advised data leaders to treat a context layer as core infrastructure for agentic AI | May 2026 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending) |

*Chart: **lowob** RESEARCH.* [Link to this chart](#figure-1)

## Two first years

Two 12-person companies started building a company brain in January 2026. Both had the same goal: stop losing deals because follow-ups slipped.

The first bought big. It signed an annual contract for an enterprise agent platform, set up a cloud database, hired a contractor to build a custom dashboard and connected everything it could find. By March it had a monthly bill, a contractor invoice and an impressive demo. By June it had one workflow that sort of worked, a permissions question nobody could answer (could the junior team see the partners' notes?), and a contractor who had moved on to another client. In September the founder turned most of it off.

The second started light. It wrote a one-page glossary and a permission table, used the workspace and CRM it already paid for, ran a scheduled assistant task each morning that drafted follow-ups from yesterday's meetings, and exported everything weekly. It also wrote down, before it started, three things that would make it move to something heavier. In July one of them fired: a new enterprise client's contract required an audit trail. The company moved up in three weeks, because its glossary, prompts, rules and test tasks came across unchanged. Only the plumbing moved.

The difference wasn't budget or ambition. The second company decided in advance what would make it grow, and grew when that happened. That's this chapter.

## Why start light at all?

Because the expensive part of a company brain is the run, more than the build, and a heavy setup runs expensively from day one.

Gartner's forecast that over 40% of agentic AI projects will be canceled by the end of 2027 names three causes: escalating costs, unclear business value and inadequate risk controls. All three get worse when you start big. A platform with a minimum contract, a cloud database, a custom app and an orchestration framework has a monthly bill before it has proved a single workflow. It also has more parts that can break, more access to govern and more for the one person who owns it to understand.

Starting light reverses that. You prove one workflow on tools you already have, measure it against your scored tasks ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)), and only pay for more when a specific need appears. The cost of the light version is mostly owner time, which you'd need anyway.

There's a second reason. In 2026 nearly half of enterprises overshot their AI budgets. Most small teams can't absorb that kind of surprise. A light stage 1 with hard caps keeps the downside small while you learn what the system is actually worth.

## What does stage 1 look like?

| Layer | Stage 1: light | What it costs |
| --- | --- | --- |
| **Systems of record** | Your current tools: workspace, CRM, website, notetaker | Nothing new |
| **Memory store** | A dashboard's built-in database, plus shared files for longer documents | Usually included in a tool you have |
| **Agents** | Scheduled assistant tasks that run weekly or daily sweeps | Included in an assistant plan, or small usage |
| **Model** | One model, called directly by the assistant | Usage, under a cap |
| **Front end** | A private dashboard page each person opens in the morning | Included |
| **Integrations** | The native connectors your tools already have, or one no-code automation | Low |
| **Safety net** | A weekly export of every table to plain files (CSV, JSON, Markdown) | Owner time |
| **Governance** | Glossary, permission table, scored tasks, decision log: all as plain files | Owner time |

That's it. No servers, no custom code beyond a few prompts, no new vendor. For the four-partner consultancy we built a company brain for in 2026, stage 1 was a private dashboard with a built-in database, six scheduled agents and the firm's existing workspace and CRM. It ran the relationship-intelligence module ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)) for several weeks before anything heavier was even discussed.

**What stage 1 is good at:** proving value, fast changes, low cost, and teaching the team the habits (the morning triage, the reasoning ritual, the Friday review) that matter more than the technology.

**What stage 1 is bad at:** privacy between people, large data volumes, strict data location, detailed audit trails, and anything that has to run without a person opening a page.

## What does stage 2 look like?

| Layer | Stage 2: when you outgrow stage 1 |
| --- | --- |
| **Systems of record** | Same tools, plus webhooks from the CRM and website so changes arrive as they happen |
| **Memory store** | A managed database (typically Postgres with vector search), in a region your contracts allow |
| **Agents** | Small scheduled cloud jobs that call a model API, each with its own log |
| **Model** | A thin gateway in front of one or more models: logs every call, enforces caps, allows swaps ([Chapter 22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/)) |
| **Front end** | A small web app behind single sign-on, with per-person permissions |
| **Integrations** | Webhooks and an automation tool with documented flows and owners |
| **Safety net** | Automatic backups, a run log, and alerts on failure or zero output |
| **Governance** | The same files, now read by the gateway and the app: software enforces the permissions, so habit no longer has to |

Stage 2 is still small. It's not an enterprise platform. For most teams of 10 to 50 people it's a managed database, a handful of scheduled jobs, a gateway and a simple app, maintained by one owner with outside support.

## When should you move to stage 2?

Write these down before you start, and agree them with whoever signs off spending. Move to stage 2 when **any one** is true.

### Trigger 1: people need privacy from each other's data

In stage 1, everyone who can open the dashboard can usually see everything in it. That's fine for a founding team. It stops being fine when:

* Partners or salespeople each bring their own networks and want to choose what others see.
* A new hire shouldn't see compensation-related notes, board discussions or another team's pipeline.
* A client's confidential material must be visible only to the people on that engagement.

Stage 2's app behind single sign-on enforces per-person, per-row permissions. This was the trigger we wrote first for the consultancy: four partners, overlapping networks, and a rule that each partner chooses how much of their network the others can see.

### Trigger 2: the data outgrows a single page's database

Built-in dashboard databases are convenient and limited. Signs you've hit the limit:

* Pages get slow to load or to update.
* A sweep that used to take minutes now times out.
* You need to keep years of history.
* You want to search across documents by meaning (vector search) as well as by keyword.

### Trigger 3: a contract requires a data location or an audit trail

Customer contracts and security reviews increasingly ask where data is stored, who can access it, and whether you can show what an AI system did. When a contract names a region, or asks for logs of actions and approvals, stage 1's convenience tools may not be able to promise it. The EU AI Act's logging and oversight duties for high-risk systems apply from 2 December 2027; most small-company uses won't be classed as high-risk, but customers are asking the same questions regardless.

### Optional triggers to consider

Some teams add their own. Good candidates:

| Trigger | Why it might apply |
| --- | --- |
| A second team starts using the agents | Different permissions, different definitions, more load |
| Something must run without anyone opening a page | Real-time routing, alerts, inbound handling |
| Monthly model usage passes a set amount | Time for a gateway to cap, log and route cheaper models |
| The owner spends more than a set number of hours a week patching | The light setup has become the expensive one |

Write each optional trigger as a number or a yes/no, never as "when it feels right."

## What carries across when you move up?

This is why starting light isn't wasted work. Everything that encodes how your company thinks travels from stage 1 to stage 2 as-is:

* **Definitions:** the glossary ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)).
* **Prompts:** the instructions each agent follows.
* **Ranking rules:** fit, heat, who to call first ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)).
* **Permission table:** now enforced by software instead of habit.
* **Scored tasks:** re-run on stage 2 to prove nothing got worse ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)).
* **Decision log:** the reasoning entries ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)).
* **The data itself:** exported weekly as plain files, so the migration is a simple import.

What changes is plumbing: where the tables live, how agents are scheduled, how models are called, how people log in.

This is the own-the-core stance from [Chapter 3](https://lowob.com/research/company-brain/03-keep-buy-configure-build/) in practice: what carries across is the core you own, and what you migrate is a rented part. Stages describe how heavy the infrastructure is; build levels describe how much of it you make. Levels 1 and 2 run comfortably on stage 1. Level 3 usually means stage 2.

## How to migrate without breaking anything

The migration we use, in six steps:

*Chart: **lowob** RESEARCH.* [Link to this chart](#figure-2)

1. **Freeze the definitions.** No changes to glossary, prompts or ranking rules during the move.
2. **Run the scored tasks on stage 1** and record the results. This is your baseline.
3. **Build stage 2 alongside stage 1.** Import the latest weekly export. Don't switch anything off.
4. **Shadow run for two cycles.** Both setups run the same sweeps and drafts; compare outputs and scored-task results side by side.
5. **Switch when stage 2 matches or beats the baseline** on the scored tasks and the outputs agree. Move people over, then switch off stage 1 agents.
6. **Keep stage 1's last export for 90 days.** It's your rollback.

For a team of 10 to 50 people this usually takes two to four weeks of part-time work, most of it in the shadow run.

## What mistakes do teams make?

**Starting at stage 2.** The most expensive mistake. A team buys a platform, a database and an agent framework before proving one workflow, then spends months configuring while nobody uses it. If you can't name the workflow that's working in stage 1, you're not ready for stage 2.

**Never moving.** The opposite failure. A stage 1 setup that's outgrown its limits limps along with an owner patching it every week, because nobody wrote down when to move. The triggers exist to stop this.

**Moving everything at once.** Migrating the memory store, agents, gateway and app in one weekend means that when something breaks, you don't know which part. Move one layer at a time, memory store first.

**Losing the governance in the move.** Teams rebuild the plumbing and forget that the permission table was enforced by habit in stage 1. If the new app doesn't enforce it in software, you've moved backward.

**Skipping the shadow run.** Without it, you can't tell whether a change in output is the migration or a real problem.

## A worked example: the consultancy's triggers

From our 2026 build, details changed.

*Chart: **lowob** RESEARCH.* [Link to this chart](#figure-3)

| Trigger | Written as | Status after the first months |
| --- | --- | --- |
| Privacy between partners | "Any partner asks to keep part of their network private from the others" | Expected first; drove the stage 2 design |
| Data size | "The contacts table passes the dashboard database's comfortable limit, or a sweep times out twice in a month" | Not yet |
| Contract | "Any client contract specifies data location or an audit trail of AI actions" | Being checked as new contracts arrive |
| Owner time | "The owner spends more than four hours a week keeping stage 1 running" | Monitored at the Friday review |

The stage 2 design (managed Postgres with vector search in an allowed region, scheduled cloud jobs, a gateway, a small app behind single sign-on) was written in advance, so when the first trigger fires the move follows a plan.

## Does this look different in your kind of business?

| Business | Stage 1 setup | Most likely first trigger |
| --- | --- | --- |
| **Consultancy or agency** | Dashboard with built-in database, scheduled sweeps, workspace and CRM | Privacy between partners |
| **B2B software (10 to 50 people)** | CRM plus product data export, scheduled agents, one model | A second team using agents; product data volume |
| **Community-led product or exchange** | Shared inbox, approved-answer library, scheduled triage | Real-time routing in incidents; data location in contracts |
| **Service business** | Field-service or booking tool, missed-call text-back, one assistant | Rarely needs stage 2; stays light |
| **Ecommerce** | Store platform, help desk, scheduled reports | Order volume and real-time replies |

Some businesses never need stage 2. A five-person service business with one workflow running well should stay light and spend the money on the next workflow instead.

## What does stage 2 cost?

The move adds five kinds of cost. Write your own numbers next to each before the trigger fires:

| Cost | What | Typical shape |
| --- | --- | --- |
| **Database** | Managed Postgres with vector search, backups | A modest monthly fee that grows with data |
| **Compute** | Scheduled cloud jobs | Small; usage-based |
| **Gateway** | Managed or self-hosted | A fee or hosting cost; pays for itself in caps and logs |
| **App and sign-on** | A small internal app behind single sign-on | Build time once, then upkeep |
| **People** | The owner's hours rise during migration | Two to four weeks of extra part-time work |

The biggest cost is still people. If the owner can't take on the migration, bring in outside help for the move and keep the owner on the shadow run.

## Questions to ask before you move

1. Which trigger fired, and is the evidence written down?
2. Is the weekly export current, and has it been tested as a restore?
3. Have the scored tasks been run on stage 1 for a baseline?
4. Who owns stage 2, and do they have the hours?
5. What's the rollback if stage 2 underperforms in the shadow run?
6. Which customer contracts does the new data location need to satisfy?

If any answer is "not yet," fix it before starting the move.

## Which chapters does staging touch?

Stage decisions sit between the audit and running it.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 3: Keep, buy, configure or build](https://lowob.com/research/company-brain/03-keep-buy-configure-build/) | What's configured versus built |
| Needs | [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) | Scored tasks for the baseline |
| Feeds | [Chapter 22: Gateway and open standards](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) | The gateway arrives at stage 2 |
| Feeds | [Chapter 24: Running it](https://lowob.com/research/company-brain/24-running-it/) | Triggers reviewed at the monthly check |

## What does good look like at 30, 60 and 90 days?

*Chart: **lowob** RESEARCH.* [Link to this chart](#figure-4)

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Stage 1 written, triggers written as testable statements, weekly export running | No export yet: set it up first |
| 60 | First module live on stage 1; triggers reviewed once | Owner patching weekly: check the owner-time trigger |
| 90 | A clear stay-or-move decision, recorded with evidence | Drifting toward stage 2 without a trigger: stop and write one |

## What objections come up about starting light?

**"Starting light means rebuilding later."** Only the plumbing moves. Definitions, prompts, rules, tests and data carry across.

**"Our investors expect a real platform."** They expect results. A working module on stage 1 is a better story than an unused platform.

**"The dashboard database won't scale."** It doesn't need to yet. That's what the data-size trigger is for.

**"We'll lose time migrating."** Two to four weeks of part-time work, done once, when a trigger proves you need it.

## What should you do in the first two weeks?

Use these ten working days to write the stage plan before you build anything.

| Day | Do | Output |
| --- | --- | --- |
| 1 | List current tools by layer | Stage 1 draft |
| 2 | Mark anything that needs a new vendor; justify it | Lean stage 1 |
| 3 | Write three triggers as testable statements | Triggers |
| 4 | Add optional triggers | Full list |
| 5 | Agree triggers with whoever approves spending | Sign-off |
| 6 | Set up the weekly export to plain files | Export running |
| 7 | Test a restore from the export | Restore works |
| 8 | Sketch stage 2 on one page | Plan B |
| 9 | Put trigger review in the monthly meeting | Calendar |
| 10 | Record the stage decision and why | Decision record |

## Who should set up stage 1?

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Warehouses and pipelines](https://lowob.com/synapse/stack/#dir-data), [Vector search](https://lowob.com/synapse/stack/#dir-vec), [Model gateways](https://lowob.com/synapse/stack/#dir-gate) in the **lowob** SYNAPSE directory, and our [2027 picks](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/) |
| **With us** | We run it with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch04-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks seven questions and gives you a starting stack by layer.

## More from **lowob** RESEARCH

* [The scale ladder](https://lowob.com/research/the-scale-ladder/)
* [What is a vector database?](https://lowob.com/research/what-is-a-vector-database/)
* [Vector database vs knowledge graph](https://lowob.com/research/vector-database-vs-knowledge-graph/)
* [The pilot that survives security review](https://lowob.com/research/the-pilot-that-survives-security-review/)

## What the research says, in plain English

Three findings explain why starting small, and moving up only when you have a reason, works better than a big launch.

**1. New technology often makes things worse before it makes them better.** Economists looking at past waves of technology found a dip: companies spend time and money learning, reorganizing and building new habits before the gains show up. They call it a J-curve. [1]

*What it means for you:* expect the first month to feel slower. Judge the system after a quarter. A week is too soon.

**2. The payoff comes from changing how work gets done. The tool only enables it.** A study of hundreds of large US firms found that computers paid off most in companies that also changed how they organized work and trained people. The same spending did far less in firms that changed nothing else. [2]

*What it means for you:* pair every new tool with one change to how the team works, such as who checks drafts or where decisions get written down.

**3. Small, visible wins build momentum.** A well-known paper argued that big problems feel overwhelming and stall people, while a series of small, concrete wins keeps them moving and makes the next step easier. [3]

*What it means for you:* pick one workflow, get it working, show the team, then pick the next.

**What we don't know yet.** The J-curve research looks at whole economies and large companies over years. Nobody has measured it carefully for small firms adopting AI assistants. The shape is likely similar. The length of the dip is a guess.

## If you already know this:

The triggers are the deliverable. The architecture follows from them. Write them as testable statements, agree them with whoever approves spending, and review them at the monthly check ([Chapter 24](https://lowob.com/research/company-brain/24-running-it/)). Keep every "build" artifact as plain files from day one so stage 2 is an import. And migrate the memory store first, alone, with a shadow run.

## What we'd do

1. **Write your stage 1** using the table above. If it needs any new vendor, ask why.
2. **Write three triggers** as yes/no or numeric statements, plus any optional ones.
3. **Set up the weekly export** on day one, to plain files.
4. **Sketch stage 2** in one page now, so the move is a plan.
5. **Review the triggers monthly.** When one fires, run the six-step migration.

## Worksheet: your stage plan

| Layer | Stage 1 (now) | Stage 2 (when triggered) | Owner |
| --- | --- | --- | --- |
| Systems of record |  |  |  |
| Memory store |  |  |  |
| Agents |  |  |  |
| Model and gateway |  |  |  |
| Front end |  |  |  |
| Safety net |  |  |  |

| Trigger | Written as a testable statement | Checked when | Status |
| --- | --- | --- | --- |
| Privacy between people |  |  |  |
| Data size |  |  |  |
| Contract terms |  |  |  |
| (Optional) |  |  |  |

## Common questions

**When should a small company move to a bigger AI setup?**
When a written trigger fires: people need privacy from each other's data, data outgrows the dashboard's database, or a contract requires a data location or audit trail. Not before.

**Isn't starting light just building twice?**
No. Definitions, prompts, ranking rules, permissions, scored tasks and data all carry across unchanged. Only the plumbing moves.

**What's the minimum stage 1?**
Your current tools, a dashboard with a built-in database, scheduled assistant tasks, one model, a weekly export, and your governance files.

**Do we need engineers for stage 2?**
Not full-time. One owner with protected hours and an outside support arrangement can run a stage 2 for a team of 10 to 50 people.

**What should we migrate first?**
The memory store, alone, with a two-cycle shadow run comparing outputs and scored-task results.

## Next move

Write your three triggers this week, as testable statements. Then read [Chapter 5: the tool inventory](https://lowob.com/research/company-brain/05-tool-inventory/). Try the free [2027 stack builder](https://lowob.com/synapse/stack/) for a stage 1 stack by layer and the triggers that fit your answers, or [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch04).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)Starts with a free one-hour consultation.[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

*Previous: [Chapter 3: Keep, buy, configure or build](https://lowob.com/research/company-brain/03-keep-buy-configure-build/) · Next: [Chapter 5: Inventory every tool](https://lowob.com/research/company-brain/05-tool-inventory/)*

## References

1. Brynjolfsson, E., Rock, D., & Syverson, C. (2021). The productivity J-curve: How intangibles complement general purpose technologies. *American Economic Journal: Macroeconomics, 13*(1), 333-372.
2. Bresnahan, T. F., Brynjolfsson, E., & Hitt, L. M. (2002). Information technology, workplace organization, and the demand for skilled labor: Firm-level evidence. *The Quarterly Journal of Economics, 117*(1), 339-376.
3. Weick, K. E. (1984). Small wins: Redefining the scale of social problems. *American Psychologist, 39*(1), 40-49.

## Sources

* [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (Jun 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
* [Futurum: 46.9% of enterprises report AI spend over budget in 2H 2026](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)
* [Gibson Dunn: EU AI Act Omnibus agreement (May 2026)](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
* [Gartner: Lack of semantics causes inaccurate AI agents (May 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Start small, then scale: when your company brain needs more. **lowob** RESEARCH. Published 2 December 2026, updated 2 December 2026. [https://lowob.com/research/company-brain/04-stage-1-to-stage-2/](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)

BibTeX

```
@online{lowob202604stage1tostage2,
  author  = {{lowob SYNAPSE}},
  title   = {Stage 1 to stage 2: when to move your company brain to a bigger setup},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/04-stage-1-to-stage-2/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/04-stage-1-to-stage-2/#figure-1](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* **4 Dec 2026:** Reframed for Build Your Company Brain in 2027: opening story (two first years), destination line, link between stages and build levels.
* **2 Dec 2026:** First published as Chapter 4 of The Company Brain.

[All Research](https://lowob.com/research/#all)

## Content List

1. [Key facts](#key-facts)
2. [Two first years](#two-first-years)
3. [Why start light at all?](#why-start-light-at-all)
4. [What does stage 1 look like?](#what-does-stage-1-look-like)
5. [What does stage 2 look like?](#what-does-stage-2-look-like)
6. [When should you move to stage 2?](#when-should-you-move-to-stage-2)
7. [What carries across when you move up?](#what-carries-across-when-you-move-up)
8. [How to migrate without breaking anything](#how-to-migrate-without-breaking-anything)
9. [What mistakes do teams make?](#what-mistakes-do-teams-make)
10. [A worked example: the consultancy's triggers](#a-worked-example-the-consultancys-triggers)
11. [Does this look different in your kind of business?](#does-this-look-different-in-your-kind-of-business)
12. [What does stage 2 cost?](#what-does-stage-2-cost)
13. [Questions to ask before you move](#questions-to-ask-before-you-move)
14. [Which chapters does staging touch?](#which-chapters-does-staging-touch)
15. [What does good look like at 30, 60 and 90 days?](#what-does-good-look-like-at-30-60-and-90-days)
16. [What objections come up about starting light?](#what-objections-come-up-about-starting-light)
17. [What should you do in the first two weeks?](#what-should-you-do-in-the-first-two-weeks)
18. [Who should set up stage 1?](#who-should-set-up-stage-1)
19. [More from lowob RESEARCH](#more-from-lowob-research)
20. [What the research says, in plain English](#what-the-research-says-in-plain-english)
21. [If you already know this:](#if-you-already-know-this)
22. [What we'd do](#what-wed-do)
23. [Worksheet: your stage plan](#worksheet-your-stage-plan)
24. [Common questions](#common-questions)
25. [Next move](#next-move)
26. [References](#references)
27. [Sources](#sources)
28. [How to cite this](#cite-this-heading)
