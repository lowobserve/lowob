# Should you keep, buy, configure or build each AI tool?

Source: https://lowob.com/research/company-brain/03-keep-buy-configure-build/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-24

> Summary: Build vs buy for AI tools in 2027: what to keep, buy, configure or build, with a component table, worked examples at three sizes and the traps.

Keep what already works, buy what's a commodity, configure the platforms you pay for, and build only the thin layer that holds your own definitions, rules and tests. In short, own the core and rent the parts.

*Updated December 24, 2026 · Next review: June 2027*

Where this series is headed is a company that runs its routine work on its own judgment. Nobody's there yet, and the chapters show how to build toward it.

Read this first

Paying for three AI tools that each want to be the one that knows your business?

**In this chapter:** what to keep, what to buy, what to set up and what to own outright.

**You'll leave with:** a decision for every tool you pay for.

New here? You don't need the earlier chapters. A company brain is what your company knows and how it decides, written down somewhere you own, so any AI tool can read it.

The 60-second version

To decide whether to build or buy AI tools in 2027, start with what your company should own and what it can rent. Own the core, which is your definitions, ranking and judgment rules, reasoning, permissions, prompts, scored tasks and records, kept as plain files and exportable data any vendor's tools can read. Rent the parts, meaning the platforms, models, agents and apps, and plug each one into the core through a connector, ideally the open Model Context Protocol, so any one of them can be swapped. Component by component, that comes down to four boxes: keep what you already own that works, buy what's a commodity, configure platforms to read your core, and build only the core itself. There are also three levels of build, from configuring one platform to composing several to building your own connectors and gateway. Building software has become cheap but looking after it hasn't, so pick the level whose upkeep you'll actually do.

**Do this first:** **Create the `Company Brain/` folder** in storage the company controls, and write the glossary and the permission table first.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| 46.9% of 1,636 technology decision makers said their organization's AI spend was over budget | Sep 2026 | [Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/) |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027, citing cost, unclear value and weak risk controls | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| Gartner: 18% of software engineering teams used AI evaluation and observability platforms in 2025; 60% projected by 2028 | Feb 2026 | [Comet, quoting Gartner's Market Guide](https://www.comet.com/site/blog/gartner-market-guide-february2026/) |
| ServiceNow completed its purchase of Moveworks, announced at $2.85 billion, in December 2025; Workday completed its purchase of Sana in November 2025; AWS no longer takes new customers for Amazon Q Business | 2025 to 2026 | [ServiceNow](https://newsroom.servicenow.com/press-releases/details/2025/ServiceNow-completes-acquisition-of-Moveworks/default.aspx); [Salesforce Ben](https://www.salesforceben.com/servicenow-complete-record-breaking-deal-to-buy-ai-platform-moveworks-for-2-85b/); [Workday](https://newsroom.workday.com/2025-11-04-Workday-Completes-Acquisition-of-Sana); [AWS](https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/qbusiness-availability-change.html) |

![Keep, buy, configure or build: what goes in each box.](https://lowob.com/assets/research/company-brain/03-keep-buy-configure-build-1.svg)

*Chart: **lowob** RESEARCH.*

## Two firms, one month

Here's an illustrative case. In the spring of 2026, two 15-person consultancies in the same city decided to change CRM in the same month. Both had used the same platform for three years and switched on its AI assistant the year before, and both were moving because a newer platform was clearly better at the work they cared about and the old one's price had gone up.

The first firm, call it North, found out what it had rented. Three years of client history came across in an export. What didn't come across was everything the platform's assistant had learned along the way: which clients were price-sensitive, which partner owned which relationship, what the firm meant by a "strategic account," the drafting rules people had typed into it one correction at a time. That lived inside the old product, in a form only the old product understood. North spent the summer rebuilding it, and some of it was never rebuilt.

The second firm, call it Weir, moved in two weeks. Its assistant had always read from a folder in the firm's own drive: a one-page glossary, a list of ranking rules, a permission table, a style guide with examples, a log of pricing decisions and 25 test tasks with agreed good answers. Weir exported its records, pointed the new platform at the folder, ran the 25 tasks on the old system and the new one, and switched when the new one scored as well.

That's the whole argument of this chapter. North rented everything, while Weir owned the core and rented the parts.

## What do the four boxes mean?

The four boxes are how you sort each component into core or part. **Keep**, **buy** and **configure** are the rented parts: you pay for them, you set them up, and you should be able to replace them. **Build** is the core: the small set of things no vendor can sell you because they encode how your company thinks.

| Box | Meaning | You pay with | You own |
| --- | --- | --- | --- |
| **Keep** | You already have it, it works, and the brain connects to it | Nothing new | The data inside it |
| **Buy** | A commodity: many good options, little difference between them for you | License fees | Your exported data |
| **Configure** | A platform you set up to use your definitions, permissions and workflows, without writing much code | License fees plus setup time | Your configuration, if you document it |
| **Build** | Something no vendor can sell you because it encodes how your company thinks | Time, and an owner forever | All of it |

The boxes aren't a quality ranking. Buying isn't lazy and building isn't ambitious, and each one is right for some components and expensive for others.

## Why own only the core, and rent everything else?

There are three reasons to do it this way, and they compound.

**Building got cheap, and owning didn't.** With coding agents, a capable person can build a working tool in days. That tool then needs updates when models are retired, fixes when an integration breaks, and someone who understands it when the builder moves on. In Futurum's September 2026 survey, 46.9% of technology decision makers said their AI spend was over budget. The survey doesn't say how much of that is upkeep, but **lowob** would plan for the running cost to be the bigger surprise, meaning usage, seats and the people keeping it alive.

**Some of the independent tools got bought.** In late 2025 ServiceNow completed its purchase of Moveworks and Workday completed its purchase of Sana, two assistants that used to sit independently between the platforms. A tool you chose because it was neutral may now belong to a company with its own agenda. That's an argument for configuring the platform where your records already live, and keeping the parts you'd hate to lose outside any one vendor.

**Agents made your definitions valuable.** The part of the stack an agent can't get anywhere else is your meaning: what you call a qualified lead, which customers you'd want more of, what a good proposal looks like. That's the part worth building, and it's small.

## What's in the core?

Keep it in a shared folder the company controls, called something like `Company Brain/`, in plain documents or Markdown, so any platform or agent can read them and a new owner can read them in five years.

| File | What it holds | Chapter |
| --- | --- | --- |
| **Glossary** | One meaning for customer, qualified lead, active client, deal and outcome | [11](https://lowob.com/research/company-brain/11-shared-definitions/) |
| **Rules** | How you rank opportunities, what's never discounted, who owns each contact | [16](https://lowob.com/research/company-brain/16-relationship-intelligence/) |
| **Voice** | How the company writes, with three real examples per kind of message | [17](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/) |
| **Decisions** | Decision records: what, evidence, alternatives, what would change it, outcome | [13](https://lowob.com/research/company-brain/13-capturing-reasoning/) |
| **Systems of record** | Which tool is the authority for which fact | [10](https://lowob.com/research/company-brain/10-the-record-layer/) |
| **Connectors** | What's connected to what, with what access, since when, and who owns it | [22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) |
| **Permissions** | What each person and agent may read, draft or do; the human gates | [15](https://lowob.com/research/company-brain/15-the-actions-layer/), [20](https://lowob.com/research/company-brain/20-human-gates/) |
| **Scored tasks** | Real tasks with agreed good answers, re-run before every change | [21](https://lowob.com/research/company-brain/21-scored-tasks/) |
| **Prompts** | The instructions your agents run, versioned | [22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) |

And alongside the files, **your records**: email, meetings, CRM and documents in systems you can export from, tested at least once a year ([Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/)).

Here's the test of a good core. If your main platform disappeared tomorrow, you'd lose convenience but not knowledge.

## What are the three levels of build?

![Three build levels compared on setup time, owner hours, swappability and reach.](https://lowob.com/assets/research/company-brain/03-keep-buy-configure-build-5.svg)

*Chart: **lowob** RESEARCH.*

|  | **Level 1: Configure** | **Level 2: Compose** | **Level 3: Build** |
| --- | --- | --- | --- |
| **What it is** | The core files plus the platform where most of your records already live, configured to read them | The core plus a store you control, several tools wired through connectors (MCP where possible), and a second model you could switch to tomorrow | Level 2 plus your own connectors, a model gateway, scheduled agents and an evaluation tool |
| **Code** | None | Little to none | Some, or a coding agent and someone to own what it writes |
| **Setup** | Two to four weeks, mostly writing | One to two months | An ongoing project |
| **Owner time** | Two hours a week | Two to four hours a week, plus a monthly connector check | A named owner with protected time, and a backup |
| **Swap a platform or model** | Weeks | Days | Days, often hours for a model |
| **Infrastructure** | Stage 1 | Stage 1 | Usually stage 2 ([Chapter 4](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)) |
| **Good for** | Most teams of 5 to 15, and anyone starting out | Teams of 10 to 50 with more than one system that matters | Teams with an engineer, or whose work needs parts no vendor sells |

Start at Level 1, even if you plan to reach Level 3, because the core files are the same at every level and you'll write better rules after a month of living with them. Move up when a specific workflow is costing you time and Level 1 can't reach it.

Take the owner-time row seriously, since every connector you add is something that can break, change its terms or be bought. A Level 3 build nobody maintains is worse than a Level 1 setup someone checks every Friday.

## How to decide, component by component

![Five questions in order decide the box: have it already, a commodity, a platform does it, encodes our judgment, none of these.](https://lowob.com/assets/research/company-brain/03-keep-buy-configure-build-2.svg)

*Chart: **lowob** RESEARCH.*

Ask five questions of every component, in order. The first "yes" decides the box.

1. **Do we already have something that does this well enough, and does the brain only need to read from it?** → **Keep.**
2. **Is this a commodity, where a dozen vendors do it about the same and switching costs are low?** → **Buy.** Pick one that exports in an open format.
3. **Does a platform we already pay for, or a managed service, do this once we set it up with our definitions and rules?** → **Configure.**
4. **Does this encode our judgment, our terms or our tests, so that no vendor could sell it to us?** → **Build.** Keep it as plain files.
5. **None of the above?** → You probably don't need it yet. Write it down and revisit at the next stage.

Then apply two overrides:

- **The owner override:** if nobody can own a "build" for at least two hours a week, move it to "configure" or "buy," even if it's worse.
- **The exit override:** if a "buy" or "configure" option fails the export test (you can't get all your data and history out in an open format), treat it as a lock-in risk and look for an alternative ([Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/)).

## The component table

![The default keep, buy, configure or build box for eleven components; definitions, ranking rules, decision records and scored tasks are build.](https://lowob.com/assets/research/company-brain/03-keep-buy-configure-build-3.svg)

*Chart: **lowob** RESEARCH.*

This is the starting default for a company of 10 to 50 people without in-house engineers. Your audit will move some rows.

| Layer | Component | Default box | Why | What to check |
| --- | --- | --- | --- | --- |
| Record | Workspace: email, calendar, documents | **Keep** | Already owned; most of the record lives here | Admin access and export rights |
| Record | CRM | **Configure** | Holds the merged contacts, companies and deals; the defaults are the vendor's until you change them | Custom fields match your definitions |
| Record | Meeting capture | **Buy** | A commodity; quality is close across vendors | Exports transcripts; respects consent |
| Record | Help desk or community inbox | **Buy** or **Configure** | Depends on volume and channels | Covers the channels your customers actually use |
| Record | Billing and invoicing | **Keep** | Source of truth for revenue | Feeds the CRM, in that direction only |
| Reasoning | Decision records | **Build** (simple) | Five fields in a table; no vendor sells your reasoning | Lives where agents can read it |
| Connections | Contact merge and ownership rules | **Configure** | The CRM does the merge; you write the rules | One owner per contact |
| Connections | Ranking rules (fit, heat, who to call first) | **Build** on standard plumbing | Import and matching are standard; the ranking is yours | Written down, versioned |
| Actions | Scheduled sweeps and drafts | **Configure** | Assistant tasks or a no-code automation tool | Logs every run |
| Actions | Agent platform | **Configure** later | Only once you have more than a few agents | Respects your permission table |
| Memory | Memory store and retrieval | **Configure** your dashboard's built-in database at stage 1, a managed service at stage 2 | Avoids owning infrastructure | Data location, export |
| Memory | Vector search | **Configure** inside the store you already use | Rarely worth a separate product at this size |  |
| Governance | Definitions glossary | **Build** | Your meaning | Readable by every tool |
| Governance | Permission table | **Build** | Your rules | Enforced by the tools as well as written down |
| Governance | Scored tasks | **Build** | Your tests | Re-run before every change |
| Governance | Model gateway | **Configure** at stage 2 | Lets you swap models and cap costs | Logs calls; enforces caps |
| Governance | Observability and evals | **Buy** at stage 2 | A commodity once you have volume | Accepts open standards |
| Governance | Security and compliance | **Buy** | Specialist work | Helps with customer security reviews |

The "build" rows are small on purpose. Together with your prompts, they're a glossary, a permission table, a set of ranking rules, a decisions table and 20 to 30 test tasks, and a capable person can write all of them in a few weeks. They're also what makes a vendor switch survivable. If your CRM, model or platform changes, these move with you unchanged.

The [2027 tool directory](https://lowob.com/synapse/stack/#directory) tags each of its 45 categories with a default box, so you can see where your current tools sit.

## Worked examples at three sizes

### A 6-person design studio (Level 1)

Their core is a one-page glossary, a permission rule and 15 test tasks. Everything else is kept, bought or configured.

- Keep the workspace and the invoicing tool.
- Buy a notetaker and a simple shared inbox for email and DMs.
- Configure a lightweight CRM, set up with five fields that match how they talk about clients.
- Build a one-page glossary ("active client," "proposal sent," "repeat client"), a permission rule ("drafts only; we send"), and 15 test tasks such as "draft a proposal for a brand refresh using our two closest past projects."
- Skip for now: agent platforms, vector databases, model gateways.

### A 25-person B2B software company (Level 2)

Their core is shared definitions, a ranking rule, decision records and 30 scored tasks, read by several configured tools through connectors.

- Keep workspace, billing, product analytics.
- Buy notetaker, help desk, a prospect data provider.
- Configure the CRM (after a dedupe), a memory store, scheduled agents for account research and follow-up drafts, an automation tool connecting them.
- Build definitions shared between sales and marketing, a fit-and-heat ranking for accounts, a permission table, decision records for pricing and discount calls, 30 scored tasks.
- Plan for stage 2: a model gateway and an evaluation tool, triggered when a second team starts using agents.

### A four-partner consultancy (a lowob 2026 build, anonymized; Level 2 on stage 1)

Their core is the firm's ranking rules, the reasoning ritual, the permission rules between partners and a scored task set the partners approved.

- Keep the workspace the partners already used, and 25 years of client files.
- Buy a notetaker that exports transcripts.
- Configure the CRM, holding merged contacts from four partners' networks, along with the dashboard's built-in database as the memory store and scheduled sweeps of target organizations.
- Build the firm's ranking rules for which organizations and moments matter, the reasoning ritual after client meetings, the permission rules between partners (one owner per contact, consented visibility), and a scored task set approved by the partners.
- They deliberately didn't build a custom app. Stage 1 ran as a private dashboard with scheduled tasks, with written triggers for moving up ([Chapter 4](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)).

## What are the common traps?

**Building what you should configure.** A team builds its own retrieval pipeline or agent framework because it's fun and fast, then spends the next year maintaining it while the platforms ship the same thing. You'll know it's happened if the thing you built has a name and only one person knows how it works.

**Buying what you should build.** This is the opposite mistake. A team buys a platform that promises to "learn how your business works" and skips writing definitions or tests, so what it runs on is the vendor's defaults. A sign of it is that you can't say, in one sentence, how the tool decides what's a good lead.

**Configuring without documenting.** Configuration is real work, and it's invisible. If your CRM's custom fields, automation rules and permission settings exist only inside the tool, you've built something you can't move. The warning here is that nobody can list the automations that run every day. Write the configuration down as you go, in the same place as your glossary.

**Buying the brain from whichever vendor shouted loudest.** In 2026 a lot of platforms announced they should be your ground truth. At most one is right for you, and it's usually the one where most of your records already live. Who had the best launch event is a poor guide.

**Skipping the run cost.** Gartner expects over 40% of agentic projects to be canceled by the end of 2027, and the reasons it gives (cost, unclear value, weak risk controls) are all run-time problems. Price the run before you pick the box ([Chapter 25](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/)).

## How to tell if you've chosen the wrong box

| Symptom | Likely mistake | Move it to |
| --- | --- | --- |
| A tool you built breaks every time a model changes | Built what should be configured | Configure a platform; keep only the prompts and tests |
| An agent gives confident answers that use the vendor's definitions | Bought without building definitions | Build the glossary; configure the tool to read it |
| You can't leave a vendor without losing history | Bought without the export test | Find an exporting alternative, or negotiate export terms now |
| Nobody can say what an automation touches | Configured without documenting | Document every rule, with an owner |
| A tool sits unused for a month | Bought too early | Cancel; revisit at the next stage |

## What about open source?

Open source moves a component from "buy" toward "configure" or "build": you avoid license fees and gain control, and you take on hosting, updates and security. For a team without engineers that usually isn't a saving, though there are two cases where it can make sense. One is when a component holds sensitive data you'd rather not send to a vendor, and the other is when the open-source option is the standard others build on. Check the license carefully. Permissive and source-available licenses differ a lot, and a project's license or pace of work can change after it's acquired ([Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/)).

## The cost of each box over three years

Teams usually compare boxes on the first-year price. Over three years the picture often flips:

| Box | Year 1 | Years 2 and 3 | Hidden cost |
| --- | --- | --- | --- |
| **Keep** | Nothing new | Nothing new | Overlap you never cut |
| **Buy** | License | License, usually rising | Lock-in if export is weak |
| **Configure** | License plus setup time | License plus a little upkeep | Undocumented settings nobody can move |
| **Build** | Build time | Owner time every week, fixes, model changes | The builder leaving |

The build row is why the default is to build little. The work that goes in that box (definitions, rules, prompts, tests) is small enough to maintain in a couple of hours a week, which isn't true of a custom app or pipeline.

## How to document configuration so it stays yours

Configuration is invisible lock-in unless you write it down. Keep a configuration register in the same place as your glossary:

| Field | Example |
| --- | --- |
| Tool | CRM |
| Setting | Deal stages renamed to match glossary; "Qualified" split into two stages |
| Why | Definitions meeting, Nov 14 ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)) |
| Owner | Head of operations |
| How to recreate elsewhere | Stage list and rules in glossary section 2 |
| Last checked | After the vendor's last major update |

If you could rebuild your setup in a different tool from the register alone, your configuration is yours. If not, it belongs to the vendor.

## Decision examples you can copy

| Situation | Box | Reasoning |
| --- | --- | --- |
| "We want an AI assistant for writing." | **Buy** one, approve it, retire the rest | Commodity; pick one that respects your data settings |
| "Our CRM's lead score is useless." | **Configure** a score that follows your fit definition | The ranking is yours; the field is the CRM's |
| "We want to answer Discord questions faster." | **Buy** or **configure** an inbox; **build** the approved-answer library | The library is your judgment ([Chapter 18](https://lowob.com/research/company-brain/18-community-queue/)) |
| "We want our own chatbot over our files." | Usually **configure** your workspace's assistant first | Building retrieval is rarely worth owning at this size |
| "We want to know which past project is closest to a new brief." | **Build** project tags and ranking rules on standard plumbing | Your similarity judgment is the asset ([Chapter 14](https://lowob.com/research/company-brain/14-connections/)) |

## Where does the box sort fit in the series?

The box sort turns the audit into a plan.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 2: The four layers](https://lowob.com/research/company-brain/02-the-four-layers/) | The layers being sorted |
| Needs | [Chapter 5: The tool inventory](https://lowob.com/research/company-brain/05-tool-inventory/) | The list of components |
| Feeds | [Chapter 4: Stage 1 to stage 2](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/) | How big the setup should be |
| Feeds | [Chapter 8: Ownership and exit](https://lowob.com/research/company-brain/08-ownership-and-exit/) | Exit risk for bought and configured tools |
| Feeds | [Chapter 9: The tool scorecard](https://lowob.com/research/company-brain/09-tool-scorecard/) | Scoring each bought or configured tool |

## How do you know the box sort is working?

![What good looks like for the box sort at 30, 60 and 90 days: Day 30: Every component in a box, with an owner and a configuration register started; Day 60: Overlapping tools cut; definitions and permissions written; Day 90: The first module running on configured tools plus your thin layer.](https://lowob.com/assets/research/company-brain/03-keep-buy-configure-build-4.svg)

*Chart: **lowob** RESEARCH.*

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Every component in a box, with an owner and a configuration register started | More than eight build rows: move some to configure |
| 60 | Overlapping tools cut; definitions and permissions written | Builds stalled: apply the owner override |
| 90 | The first module running on configured tools plus your thin layer | You built infrastructure: stop and configure instead |

## Should you sort it yourself, with tools, or with lowob?

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Automation](https://lowob.com/synapse/stack/#dir-auto), [Enterprise agent platforms](https://lowob.com/synapse/stack/#dir-entag), [No-code agents](https://lowob.com/synapse/stack/#dir-nocode) in the **lowob** SYNAPSE directory, and the [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-agents/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch03-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/builder/) asks ten questions and gives you a starting stack by layer.

## More from lowob RESEARCH

- [Build vs buy AI agents](https://lowob.com/research/build-vs-buy-ai-agents/)
- [Building the commercial system at every size](https://lowob.com/research/building-the-commercial-system-at-every-size/)
- [Build it to run without you](https://lowob.com/research/build-it-to-run-without-you/)

More on the method in [Building the Stack in 2027](https://lowob.com/research/building-the-stack-2027/).

## What the research says, in plain English

Four findings explain why owning the core and renting the parts is the safer bet.

**1. The cost of leaving keeps you paying.** Economists have long studied switching costs: the time, money and hassle of moving from one supplier to another. Once those costs are high, suppliers can raise prices or let quality slip, because customers stay anyway. [1]

*What it means for you:* before you commit to a tool, ask what it would cost to leave in two years, and keep the expensive-to-move parts in files you own.

**2. Own what's specific to you, buy what's generic.** A classic idea in economics says firms should make the things that are unique to how they work and buy the things anyone could supply. Your definitions, rules and decision history are unique. Email and storage aren't. [2]

*What it means for you:* spend your effort on writing down how your company works. Rent everything else.

**3. Software you build costs far more to keep than to write.** Engineers at Google described how systems built around machine learning pile up hidden upkeep: connections that break, data that changes, code nobody remembers. The first version is the cheap part. [3]

*What it means for you:* build only the thin layer that's truly yours, and be honest about who will look after it next year.

**4. The same AI model can change under you.** Researchers tested the same two ChatGPT models a few months apart. On one task, a model went from 84% to 51% accuracy between March and June 2023, and the authors call it opaque when and how the models get updated. [4]

*What it means for you:* keep your own set of test tasks and rerun them whenever a vendor updates its model.

**What isn't known yet.** The economics here is well established, but it was written about factories and software contracts. AI assistants are newer ground. How quickly AI vendors raise switching costs is still playing out.

## If you already know this:

The core is the asset, and platforms come and go. That core is a handful of short files (glossary, rules, voice, decisions, systems of record, connectors, permissions, scored tasks, prompts) and records you can export, written once and kept current by one owner. Everything else is a part with a door, a scope and an owner, and you should be able to replace it in weeks at Level 1 and days at Level 2. MCP makes that realistic in 2027, as long as someone keeps the core current.

## What lowob would do

1. **Create the `Company Brain/` folder** in storage the company controls, and write the glossary and the permission table first.
2. **Choose your level** honestly, by the owner time you can protect.
3. **List every component** from your inventory ([Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/)) in the table above.
4. **Run the five questions** on each, then apply the owner and exit overrides.
5. **Count your "build" rows.** If there are more than eight, you're probably building what you should configure.
6. **Write down your configuration** for every "configure" row, in the same place as your glossary.
7. **Score every "buy" and "configure" tool** on the ten-question scorecard ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)).

## Worksheet: the box sort

| Component | Layer | Keep / Buy / Configure / Build | Owner | Exports? | Monthly cost | Revisit at stage |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

## Common questions

**Should a small company build its own AI tools?**
Mostly no. Configure tools you already pay for and build only your definitions, ranking rules, prompts and tests. Those are small, and no vendor can sell them to you.

**What's the difference between configure and build?**
Configuring sets up a platform with your definitions and rules without writing much code. Building means you write and own the software. Configuration is cheaper to run, but write it down or it becomes invisible lock-in.

**When does building make sense?**
When the component encodes your judgment or terms, when an owner has protected time for it, and when it exports as plain files. Ranking rules and test sets are the usual examples.

**Is buying a platform "brain" a mistake?**
Not if it's the platform where most of your records already live, configured to read your definitions and governed by your permission table. Keep definitions, prompts and tests outside it so you can move later.

**How do I avoid vendor lock-in?**
Test export before you buy, prefer tools that accept open standards like the Model Context Protocol, and keep everything you build as files outside the vendor.

**Should we build our own company brain or use our platform's?** Both. Use the platform where your records already live as the engine, and own the core it reads from: definitions, rules, reasoning, permissions, scored tasks and exportable records. Then the platform is replaceable and you aren't locked in.

## Next move

Sort your current tools into the four boxes using the worksheet. Then read [Chapter 4: stage 1 to stage 2](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/). Try the free [2027 stack builder](https://lowob.com/synapse/builder/) for a starting stack by layer, or [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch03) and sort it together.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

*Previous: [Chapter 2: The four layers](https://lowob.com/research/company-brain/02-the-four-layers/) · Next: [Chapter 4: Stage 1 to stage 2](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)*

## References

1. Farrell, J., & Klemperer, P. (2007). Coordination and lock-in: Competition with switching costs and network effects. In M. Armstrong & R. Porter (Eds.), *Handbook of Industrial Organization* (Vol. 3, pp. 1967-2072). Elsevier.
2. Williamson, O. E. (1985). *The economic institutions of capitalism*. Free Press.
3. Sculley, D., Holt, G., Golovin, D., Davydov, E., Phillips, T., Ebner, D., Chaudhary, V., Young, M., Crespo, J.-F., & Dennison, D. (2015). Hidden technical debt in machine learning systems. *Advances in Neural Information Processing Systems, 28*, 2503-2511.
4. Chen, L., Zaharia, M., & Zou, J. (2024). How is ChatGPT's behavior changing over time? *Harvard Data Science Review, 6*(2). [https://doi.org/10.1162/99608f92.5317da47](https://doi.org/10.1162/99608f92.5317da47)

## Sources

- [Futurum: 46.9% of enterprises report AI spend over budget in 2H 2026](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)
- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (Jun 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- [Comet: Gartner's Market Guide for AI evaluation and observability (Feb 2026)](https://www.comet.com/site/blog/gartner-market-guide-february2026/)
- [Salesforce Ben: ServiceNow completes Moveworks deal](https://www.salesforceben.com/servicenow-complete-record-breaking-deal-to-buy-ai-platform-moveworks-for-2-85b/)
- [AWS: Amazon Q Business availability change](https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/qbusiness-availability-change.html)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Keep, buy, configure or build: every part of your AI stack. **lowob**. Published December 2, 2026, updated December 24, 2026. [https://lowob.com/research/company-brain/03-keep-buy-configure-build/](https://lowob.com/research/company-brain/03-keep-buy-configure-build/)

BibTeX

```
@online{lowob202603keepbuyconfigurebuild,
  author  = {{lowob SYNAPSE}},
  title   = {Keep, buy, configure or build: deciding every part of your AI stack},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/03-keep-buy-configure-build/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/03-keep-buy-configure-build/#figure-1](https://lowob.com/research/company-brain/03-keep-buy-configure-build/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Corrected a line on the ChatGPT model study, which calls updates opaque and doesn't say the change went unannounced.
- December 23, 2026: Corrected the memory store in the component table and the consultancy example, so both match Chapter 4.
- December 23, 2026: Updated the Moveworks and Sana deals to completed, added who was surveyed for the AI budget figure, and replaced the source for Gartner's evaluation figure.
- **Dec 4, 2026:** Reframed as own the core, rent the parts for Build Your Company Brain in 2027: opening story (two firms switching), what's in the core, three build levels, and level labels on the worked examples. The keep, buy, configure and build boxes are unchanged.
- **Dec 2, 2026:** First published as Chapter 3 of The Company Brain.
