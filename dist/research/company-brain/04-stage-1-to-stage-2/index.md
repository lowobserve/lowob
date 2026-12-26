# When does your company brain need to scale?

Source: https://lowob.com/research/company-brain/04-stage-1-to-stage-2/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: Scale AI infrastructure when people need data privacy, data outgrows its database, or a contract asks for an audit trail. Plus six migration steps.

Move to a bigger setup when people need privacy from each other's data, when the data outgrows your dashboard's database, or when a contract asks for a data location or an audit trail. Until one of those happens, stay on the tools you already have.

*Updated December 23, 2026 · Next review: June 2027*

The goal is a company that runs its routine work on its own judgment. Nobody has got there yet, and this is about how to build toward it.

Read this first

Are you trying to figure out whether you need a big system, or whether a shared folder will do for now?

**In this chapter:** how to start small, and how to tell when it's time to move up.

**You'll leave with:** the three signs that you're ready for the next step.

If you're new here, you don't need the earlier chapters. A company brain is what your company knows and how it decides, written down somewhere you own, so any AI tool can read it.

The 60-second version

Scale your AI infrastructure in 2027 when a written trigger fires, and don't treat a good vendor demo as a reason to move. Start your company brain on the lightest setup that works (stage 1 in this series), which means your current tools, a dashboard's built-in database, scheduled assistant tasks, one model called directly and a weekly export of everything. Before you start, write down the specific events that will move you to stage 2: people needing privacy from each other's data, data outgrowing a single page's database, or a customer contract demanding a set data location or an audit trail. When one of them fires, move, and until then stay where you are. The parts that matter most (your definitions, prompts, ranking rules and scored tasks) carry across unchanged, so moving up is a migration of plumbing with no rebuild. That way growing is a decision you make on evidence.

**Do this first:** **Write your stage 1** using the stage 1 table below. If it needs any new vendor, ask why.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027, citing escalating costs, unclear value and weak risk controls | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| 46.9% of 1,636 technology decision makers said their organization's AI spend was over budget | Sep 2026 | [Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/) |
| EU AI Act high-risk obligations, including logging and human oversight, apply to stand-alone (Annex III) systems from December 2, 2027, under an amendment in force since July 27, 2026 | Jul 2026 | [White & Case](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) |
| Gartner advised data leaders to treat a context layer as core infrastructure for agentic AI | May 2026 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending) |

![Stage 1 and stage 2, layer by layer: what changes and what carries across.](https://lowob.com/assets/research/company-brain/04-stage-1-to-stage-2-1.svg)

*Chart: **lowob** RESEARCH.*

## Two first years

Picture two 12-person companies that start building a company brain in the same month. Both have the same goal: stop losing deals because follow-ups slipped.

The first one bought big, with an annual contract for an enterprise agent platform, a cloud database, a contractor hired to build a custom dashboard, and everything it could find connected up. By March it had a monthly bill, a contractor invoice and an impressive demo. By June it had one workflow that sort of worked, a permissions question nobody could answer (could the junior team see the partners' notes?), and a contractor who had moved on to another client. In September the founder turned most of it off.

The second one started light. It wrote a one-page glossary and a permission table, used the workspace and CRM it already paid for, ran a scheduled assistant task each morning that drafted follow-ups from yesterday's meetings, and exported everything weekly. Before it started, it also wrote down three things that would make it move to something heavier. One of them fired in July, when a new enterprise client's contract required an audit trail. The company moved up in three weeks, and only the plumbing moved, because its glossary, prompts, rules and test tasks came across unchanged.

Budget and ambition weren't what separated them. The second company had decided in advance what would make it grow, and it grew when that happened, which is what this chapter is about.

## Why start light at all?

With a company brain the expensive part is running it, more than building it, and a heavy setup costs a lot to run from day one.

Gartner's forecast that over 40% of agentic AI projects will be canceled by the end of 2027 names three causes, which are escalating costs, unclear business value and inadequate risk controls. All three get worse when you start big. A platform with a minimum contract, a cloud database, a custom app and an orchestration framework is sending you a monthly bill before it has proved a single workflow. There's also more that can break, more access to govern and more for the one person who owns it to understand.

Starting light turns that around. You prove one workflow on tools you already have, measure it against your scored tasks ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)), and only pay for more when a specific need shows up. Most of what the light version costs is the owner's time, which you'd need anyway.

There's a second reason too. In a September 2026 Futurum Group survey, 46.9% of technology decision makers said their AI spend was over budget, and most small teams can't absorb that kind of surprise. A light stage 1 with hard caps keeps the downside small while you learn what the system is actually worth.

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

That's the whole list, with no servers, no new vendor and no custom code beyond a few prompts. For the four-partner consultancy **lowob** built a company brain for in 2026 (details changed), stage 1 was a private dashboard with a built-in database, six scheduled agents and the firm's existing workspace and CRM. It ran the relationship-intelligence module ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)) on that setup alone for several weeks, with the plan for something heavier written down but not started.

**What stage 1 is good at:** proving value, fast changes, low cost, and teaching the team the habits (the morning triage, the reasoning ritual, the Friday review) that matter more than the technology.

**What stage 1 is bad at:** privacy between people, large data volumes, strict data location, detailed audit trails, and anything that has to react the moment something happens.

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

Stage 2 is still small, and it's a long way from an enterprise platform. For most teams of 10 to 50 people it's a managed database, a handful of scheduled jobs, a gateway and a simple app, maintained by one owner with outside support.

## When should you move to stage 2?

Before you start, write these down and agree them with whoever signs off spending. Move to stage 2 when **any one** is true.

### Trigger 1: people need privacy from each other's data

In stage 1, everyone who can open the dashboard can usually see everything in it. That's fine for a founding team, but it stops being fine when:

- Partners or salespeople each bring their own networks and want to choose what others see.
- A new hire shouldn't see compensation-related notes, board discussions or another team's pipeline.
- A client's confidential material must be visible only to the people on that engagement.

The app in stage 2 sits behind single sign-on and enforces permissions per person and per row. This was the first trigger written for the consultancy, where four partners had overlapping networks and a rule that each partner chooses how much of their network the others can see.

### Trigger 2: the data outgrows a single page's database

A built-in dashboard database is convenient, but it has limits. You've probably hit them if:

- Pages get slow to load or to update.
- A sweep that used to take minutes now times out.
- You need to keep years of history.
- You want to search across documents by meaning (vector search) as well as by keyword.

### Trigger 3: a contract requires a data location or an audit trail

Customer contracts and security reviews can ask where data is stored, who can access it, and whether you can show what an AI system did. When a contract names a region, or asks for logs of actions and approvals, the convenience tools in stage 1 may not be able to promise it. Most small-company uses won't be classed as high-risk under the EU AI Act, whose logging and oversight duties for stand-alone high-risk systems apply from December 2, 2027, but a customer can ask the same questions regardless.

### Optional triggers to consider

Some teams add their own, and these are good candidates:

| Trigger | Why it might apply |
| --- | --- |
| A second team starts using the agents | Different permissions, different definitions, more load |
| Something has to react the moment it happens | Real-time routing, alerts, inbound handling |
| Monthly model usage passes a set amount | Time for a gateway to cap, log and route cheaper models |
| The owner spends more than a set number of hours a week patching | The light setup has become the expensive one |

Write each optional trigger as a number or a yes/no, and never as "when it feels right."

## What carries across when you move up?

Starting light isn't wasted work, and this is why. Everything that records how your company thinks travels from stage 1 to stage 2 as it is:

- **Definitions:** the glossary ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)).
- **Prompts:** the instructions each agent follows.
- **Ranking rules:** fit, heat, who to call first ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)).
- **Permission table:** now enforced by software instead of habit.
- **Scored tasks:** re-run on stage 2 to prove nothing got worse ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)).
- **Decision log:** the reasoning entries ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)).
- **The data itself:** exported weekly as plain files, so the migration is a simple import.

What changes is the plumbing, meaning where the tables live, how agents are scheduled, how models are called and how people log in.

This is the own-the-core stance from [Chapter 3](https://lowob.com/research/company-brain/03-keep-buy-configure-build/) in practice, where what carries across is the core you own and what you migrate is a rented part. Stages describe how heavy the infrastructure is, and build levels describe how much of it you make. Levels 1 and 2 run comfortably on stage 1, while level 3 usually means stage 2.

## How to migrate without breaking anything

The migration has six steps:

![Six migration steps: freeze, baseline, build alongside, shadow run, switch, keep rollback.](https://lowob.com/assets/research/company-brain/04-stage-1-to-stage-2-2.svg)

*Chart: **lowob** RESEARCH.*

1. **Freeze the definitions.** No changes to glossary, prompts or ranking rules during the move.
2. **Run the scored tasks on stage 1** and record the results. This is your baseline.
3. **Build stage 2 alongside stage 1,** one layer at a time, starting with the memory store. Import the latest weekly export into it, and don't switch anything off.
4. **Shadow run for two cycles.** Both setups run the same sweeps and drafts; compare outputs and scored-task results side by side.
5. **Switch when stage 2 matches or beats the baseline** on the scored tasks and the outputs agree. Move people over, then switch off stage 1 agents.
6. **Keep stage 1's last export for 90 days.** It's your rollback.

For a team of 10 to 50 people, plan on two to four weeks of part-time work, with most of that going into the shadow run.

## What mistakes do teams make?

**Starting at stage 2.** This is the most expensive one. A team buys a platform, a database and an agent framework before proving one workflow, then spends months configuring while nobody uses it. If you can't name the workflow that's working in stage 1, you're not ready for stage 2.

**Never moving.** This is the opposite problem, where a stage 1 setup that's outgrown its limits limps along with an owner patching it every week, because nobody wrote down when to move. The triggers are there to stop that.

**Moving everything at once.** Migrating the memory store, agents, gateway and app in one weekend means that when something breaks, you don't know which part. Move one layer at a time, memory store first.

**Losing the governance in the move.** Teams rebuild the plumbing and forget that the permission table was enforced by habit in stage 1. If the new app doesn't enforce it in software, you've moved backward.

**Skipping the shadow run.** Without it, you can't tell whether a change in output comes from the migration or from a real problem.

## A worked example: the consultancy's triggers

These come from the 2026 build, with details changed.

![The consultancy's four stage 2 triggers written as testable statements: privacy, data size, contract and owner time.](https://lowob.com/assets/research/company-brain/04-stage-1-to-stage-2-3.svg)

*Chart: **lowob** RESEARCH.*

| Trigger | Written as | Status after the first months |
| --- | --- | --- |
| Privacy between partners | "Any partner asks to keep part of their network private from the others" | Expected first; drove the stage 2 design |
| Data size | "The contacts table passes the dashboard database's comfortable limit, or a sweep times out twice in a month" | Not yet |
| Contract | "Any client contract specifies data location or an audit trail of AI actions" | Being checked as new contracts arrive |
| Owner time | "The owner spends more than four hours a week keeping stage 1 running" | Monitored at the Friday review |

The stage 2 design (managed Postgres with vector search in an allowed region, scheduled cloud jobs, a gateway, a small app behind single sign-on) was written in advance, so when the first trigger fires there's already a plan for the move.

## Does this look different in your kind of business?

| Business | Stage 1 setup | Most likely first trigger |
| --- | --- | --- |
| **Consultancy or agency** | Dashboard with built-in database, scheduled sweeps, workspace and CRM | Privacy between partners |
| **B2B software (10 to 50 people)** | CRM plus product data export, scheduled agents, one model | A second team using agents; product data volume |
| **Community-led product or exchange** | Shared inbox, approved-answer library, scheduled triage | Real-time routing in incidents; data location in contracts |
| **Service business** | Field-service or booking tool, missed-call text-back, one assistant | Rarely needs stage 2; stays light |
| **Ecommerce** | Store platform, help desk, scheduled reports | Order volume and real-time replies |

Some businesses never need stage 2. If you're a five-person service business with one workflow running well, stay light and spend the money on the next workflow instead.

## What does stage 2 cost?

Moving up adds five kinds of cost, so write your own numbers next to each one before a trigger fires:

| Cost | What | Typical shape |
| --- | --- | --- |
| **Database** | Managed Postgres with vector search, backups | A modest monthly fee that grows with data |
| **Compute** | Scheduled cloud jobs | Small; usage-based |
| **Gateway** | Managed or self-hosted | A fee or hosting cost; pays for itself in caps and logs |
| **App and sign-on** | A small internal app behind single sign-on | Build time once, then upkeep |
| **People** | The owner's hours rise during migration | Two to four weeks of extra part-time work |

People are still the biggest cost. If the owner can't take on the migration, bring in outside help for the move and keep the owner on the shadow run.

## Questions to ask before you move

1. Which trigger fired, and is the evidence written down?
2. Is the weekly export current, and has it been tested as a restore?
3. Have the scored tasks been run on stage 1 for a baseline?
4. Who owns stage 2, and do they have the hours?
5. What's the rollback if stage 2 underperforms in the shadow run?
6. Which customer contracts does the new data location need to satisfy?

If the answer to any of these is "not yet," fix it before you start the move.

## Which chapters does staging touch?

You can write your stage plan now, before the audit in Part II, then check it against what the audit turns up.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 3: Keep, buy, configure or build](https://lowob.com/research/company-brain/03-keep-buy-configure-build/) | What's configured versus built |
| Needs | [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) | Scored tasks for the baseline |
| Feeds | [Chapter 22: Gateway and open standards](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) | The gateway arrives at stage 2 |
| Feeds | [Chapter 24: Running it](https://lowob.com/research/company-brain/24-running-it/) | Triggers reviewed at the monthly check |

## What does good look like at 30, 60 and 90 days?

![What good looks like for staging at 30, 60 and 90 days: Day 30: Stage 1 written, triggers written as testable statements, weekly export running; Day 60: First module live on stage 1; triggers reviewed once; Day 90: A clear stay-or-move decision, recorded with evidence.](https://lowob.com/assets/research/company-brain/04-stage-1-to-stage-2-4.svg)

*Chart: **lowob** RESEARCH.*

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Stage 1 written, triggers written as testable statements, weekly export running | No export yet: set it up first |
| 60 | First module live on stage 1; triggers reviewed once | Owner patching weekly: check the owner-time trigger |
| 90 | A clear stay-or-move decision, recorded with evidence | Drifting toward stage 2 without a trigger: stop and write one |

## What objections come up about starting light?

**"Starting light means rebuilding later."** You only move the plumbing. Your definitions, prompts, rules, tests and data all come with you.

**"Our investors expect a real platform."** What they expect is results, and a working module on stage 1 is a better story than a platform nobody uses.

**"The dashboard database won't scale."** It doesn't need to yet, and the data-size trigger is there to tell you when it does.

**"We'll lose time migrating."** Plan on two to four weeks of part-time work, and you do it once, when a trigger proves you need it.

## What should you do in the first two weeks?

Use these ten working days to get the stage plan written before you build anything.

| Day | Do | Output |
| --- | --- | --- |
| 1 | List current tools by layer | Stage 1 draft |
| 2 | Mark anything that needs a new vendor; justify it | Lean stage 1 |
| 3 | Write three triggers as testable statements | Triggers |
| 4 | Add optional triggers | Full list |
| 5 | Agree triggers with whoever approves spending | Sign-off |
| 6 | Set up the weekly export to plain files | Export running |
| 7 | Test a restore from the export | Restore works |
| 8 | Sketch stage 2 on one page | One-page stage 2 plan |
| 9 | Put trigger review in the monthly meeting | Calendar |
| 10 | Record the stage decision and why | Decision record |

## Who should set up stage 1?

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Warehouses and pipelines](https://lowob.com/synapse/stack/#dir-data), [Vector search](https://lowob.com/synapse/stack/#dir-vec), [Model gateways](https://lowob.com/synapse/stack/#dir-gate) in the **lowob** SYNAPSE directory, and the [2027 picks](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/) |
| **With lowob** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch04-ways) |

If you're not sure which tools you need at all, the [2027 stack builder](https://lowob.com/synapse/builder/) asks ten questions and gives you a starting stack by layer.

## More from lowob RESEARCH

- [The scale ladder](https://lowob.com/research/the-scale-ladder/)
- [What is a vector database?](https://lowob.com/research/what-is-a-vector-database/)
- [Vector database vs knowledge graph](https://lowob.com/research/vector-database-vs-knowledge-graph/)
- [The pilot that survives security review](https://lowob.com/research/the-pilot-that-survives-security-review/)

## What the research says, in plain English

Three findings help explain why it works better to start small, and to move up only when you have a reason, than to launch big.

**1. New technology can look weak before it pays off.** Economists found that measured productivity can look weak early in a big technology shift, because learning and reorganizing are investments that pay off later. They call it a J-curve. [1]

For you, that's a reason to expect the first month to feel slower and to judge the system after a quarter, because a week is too soon.

**2. The payoff depends on changing how work gets done, and not only on the tool.** A study of large US firms found that computers, a reorganized workplace and skilled workers go together, with each one worth more alongside the others. [2]

So pair every new tool with one change to how the team works, such as who checks drafts or where decisions get written down.

**3. Small, visible wins build momentum.** A well-known paper argued that big problems feel overwhelming and stall people, while a series of small, concrete wins keeps them moving and makes the next step easier. [3]

In practice, pick one workflow, get it working, show the team, and then pick the next one.

**What isn't known yet.** The J-curve research looks at whole economies and large companies over years, so it doesn't tell you how a small firm adopting AI assistants will do. The shape may be similar, but how long the dip lasts is a guess.

## If you already know this:

The triggers are the deliverable, and the architecture follows from them. Write them as testable statements, agree them with whoever approves spending, and review them at the monthly check ([Chapter 24](https://lowob.com/research/company-brain/24-running-it/)). Keep every "build" artifact as plain files from day one so stage 2 is an import, and when you do migrate, move the memory store first, on its own, with a shadow run.

## What lowob would do

1. **Write your stage 1** using the stage 1 table above. If it needs any new vendor, ask why.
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

**When should a small company move to a bigger AI setup?** When a written trigger fires, which means people need privacy from each other's data, the data outgrows the dashboard's database, or a contract requires a data location or audit trail. Not before.

**Isn't starting light just building twice?**
No. Definitions, prompts, ranking rules, permissions, scored tasks and data all carry across unchanged. Only the plumbing moves.

**What's the minimum stage 1?**
Your current tools, a dashboard with a built-in database, scheduled assistant tasks, one model, a weekly export, and your governance files.

**Do we need engineers for stage 2?** Not full-time. A team of 10 to 50 people can run stage 2 with one owner who has protected hours and an outside support arrangement.

**What should we migrate first?**
The memory store, alone, with a two-cycle shadow run comparing outputs and scored-task results.

## Next move

This week, write your three triggers as testable statements, then read [Chapter 5: the tool inventory](https://lowob.com/research/company-brain/05-tool-inventory/). You can also try the free [2027 stack builder](https://lowob.com/synapse/builder/) for a stage 1 stack by layer and the triggers that fit your answers, or [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch04).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

*Previous: [Chapter 3: Keep, buy, configure or build](https://lowob.com/research/company-brain/03-keep-buy-configure-build/) · Next: [Chapter 5: Inventory every tool](https://lowob.com/research/company-brain/05-tool-inventory/)*

## References

1. Brynjolfsson, E., Rock, D., & Syverson, C. (2021). The productivity J-curve: How intangibles complement general purpose technologies. *American Economic Journal: Macroeconomics, 13*(1), 333-372.
2. Bresnahan, T. F., Brynjolfsson, E., & Hitt, L. M. (2002). Information technology, workplace organization, and the demand for skilled labor: Firm-level evidence. *The Quarterly Journal of Economics, 117*(1), 339-376.
3. Weick, K. E. (1984). Small wins: Redefining the scale of social problems. *American Psychologist, 39*(1), 40-49.

## Sources

- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (Jun 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- [Futurum: 46.9% of enterprises report AI spend over budget in 2H 2026](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)
- [White & Case: EU AI Omnibus enters into force, amending the AI Act (Jul 2026)](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act)
- [Gartner: Lack of semantics causes inaccurate AI agents (May 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Start small, then scale: when your company brain needs more. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/04-stage-1-to-stage-2/](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)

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

## Changelog

- December 23, 2026: The migration steps now say to move one layer at a time, starting with the memory store, and the budget figure names who was surveyed.
- December 23, 2026: Updated the EU AI Act dates to the amendment now in force, added who was surveyed for the AI budget figure, and narrowed two research summaries.
- **Dec 4, 2026:** Reframed for Build Your Company Brain in 2027: opening story (two first years), destination line, link between stages and build levels.
- **Dec 2, 2026:** First published as Chapter 4 of The Company Brain.
