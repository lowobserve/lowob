# Building the stack in 2027: own the core, rent the parts

Source: https://lowob.com/research/building-the-stack-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-05
Updated: 2026-12-23
Function: Strategy

> Summary: How to audit your AI stack for 2027 in seven passes, which parts your company should own and which to rent. Allow about three weeks for 10 to 50 people.

Every platform now says it's your company's brain. A seven-pass audit to decide what to own and what to rent.

*Updated December 23, 2026 · Next review: June 2027*

**IN SHORT:** The 2027 stack question is which parts of what your company knows you own, and which parts you rent. Every big platform now sells itself as your company's brain, a long list of independent AI tools changed owners in 2026, and agents have started doing things someone will later ask about. So audit before you buy, in seven passes: inventory, where memory lives, ownership and exit, definitions, permissions, scored tasks and the cost of running it. Then own the core (your definitions, judgment rules, decision records, permissions and tests, kept as plain files) and rent everything else as parts you can swap. For a team of 10 to 50 the audit takes about three weeks, part-time.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| 57% of enterprises running agents traced at least one confident, wrong answer to missing or inconsistent business context; 25% ran a governed semantic layer | 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| 46.9% of enterprises reported AI spend over budget in the second half of 2026 | 2026 | [Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/) |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027 | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| 18% of software engineering teams used AI evaluation platforms in 2025; Gartner projects 60% by 2028 | Feb 2026 | [Sayari, citing Gartner](https://sayari.com/blog/gartner-ai-tprm-category/) |
| Microsoft's Work IQ APIs, a "workplace intelligence layer" for agents, became generally available on June 16, 2026 | Jun 2026 | [Microsoft](https://microsoft.com/en-us/microsoft-365/blog/2026/06/02/announcing-the-new-work-iq-apis) |
| Writer launched a product named Enterprise Brain, in early access, on September 9, 2026 | Sep 2026 | [CMSWire](https://www.cmswire.com/customer-experience/writer-launches-enterprise-brain-to-unify-ai-agent-context/) |
| Dynatrace closed its $915 million purchase of Arize, an AI evaluation platform, on October 1, 2026 | Oct 2026 | [The New Stack](https://thenewstack.io/?p=22839306) |
| EU AI Act high-risk obligations, including logging and human oversight, apply to stand-alone systems from December 2, 2027 | May 2026 | [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) |

![What the 2027 stack is up against: 57% of enterprises traced a confident, wrong agent answer to missing context; 46.9% were over AI budget in the second half of 2026; Gartner expects 40% of agentic projects to be canceled by end of 2027; 25% run a governed layer of shared definitions; 18% use AI evaluation tools.](https://lowob.com/assets/research/charts/building-the-stack-2027-1.svg)

*Chart: **lowob** RESEARCH. Sources: VentureBeat 2026; Futurum 2H 2026; Gartner Jun 2025; Gartner via Sayari Feb 2026.*

## The renewal folder

Nadia, an illustrative example, runs operations at a 30-person logistics software company. Every November she opens the same folder: next year's renewals. This year it had 61 line items.

Three of them were pitching the same thing. The workspace suite's renewal deck said its assistant now understood "everything happening across your business." The CRM's said its agent should be the company's ground truth. A specialist tool she'd trialed in the summer had a new name for its product, and the name had "brain" in it. Each wanted a bigger contract to do it.

Two other lines had changed hands. The tool her engineers used to watch their AI features had been bought by a much larger company and moved to maintenance mode, and the billing tool now belonged to their payment processor. Nobody at Nadia's company had decided anything about either one, it had just happened to them.

And finance had flagged AI spend as the line that grew fastest, with nobody able to say what it bought.

So Nadia asked her leadership team a question none of them could answer: if we canceled every one of these tomorrow, what would we still know? Which customers matter most, why we priced the big renewal the way we did, what we never let an agent send. Where does that live?

The honest answer was: in people's heads, in a few documents nobody had opened since spring, and in the memory of tools they were about to renew. That answer is why 2027 is an audit year.

## Why is 2027 an audit year?

Three things changed in 2026, and together they make most stack plans out of date.

**Every platform now says it's the brain.** Microsoft calls its version Work IQ, a "workplace intelligence layer" that reaches beyond Microsoft 365 into other business systems; its APIs went generally available in June ([Microsoft Learn](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/)). Google built a Knowledge Catalog so every agent reads the same business definitions, announced it in April and put it at the center of its October Gemini at Work event ([Google Cloud](https://cloud.google.com/blog/products/data-analytics/introducing-the-google-cloud-knowledge-catalog); [Futurum](https://futurumgroup.com/insights/google-collapses-enterprise-ai-into-a-single-gemini-agent-at-gemini-at-work-2026/)). Writer sells a product called Enterprise Brain. Constellation Research noted in May that ServiceNow, Salesforce, Microsoft, Workday and AWS were chasing the same goal, and asked whether customers want to be tied to one core platform at all ([Constellation Research](https://www.constellationr.com/insights/news/sap-sapphire-2026-sap-makes-its-case-it-should-your-autonomous-enterprise-platform)). When five vendors each say their system is the ground truth, at most one of them can be right for you, and possibly none.

**The independent tools got bought.** In AI observability alone: ClickHouse bought Langfuse in January, Mintlify bought Helicone in March and put it in maintenance mode before it was sold on to Experiential Labs on December 6, 2026 (reported), ServiceNow announced its purchase of Traceloop in March and completed it by May, and Dynatrace closed its Arize deal on October 1 ([ClickHouse](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability); [Mintlify](https://mintlify.com/blog/mintlify-acquires-helicone); [Dealroom](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/); [Traceloop](https://www.traceloop.com/blog/traceloop-is-joining-servicenow); [Dynatrace](https://www.dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize/)). Billing went the same way: Stripe bought Metronome, Adyen bought Orb and Salesforce bought m3ter ([MGI Research](https://mgiresearch.com/the-margin/special-edition-monetization-deal-deep-dives/); more in [AI pricing and billing tools](https://lowob.com/research/ai-pricing-and-billing-tools/)). So a tool you picked in 2025 for being independent may now belong to your CRM, your payment processor or your monitoring vendor, and your exit costs have changed even if the product hasn't.

**Agents act now, and someone will ask why.** An agent that drafts is a productivity tool, but once it sends, prices or routes, it's making decisions on your behalf. The EU AI Act's logging and oversight rules for high-risk systems arrive in December 2027, and customers' security reviews are already asking the same questions. Meanwhile nearly half of enterprises went over their AI budget in the second half of 2026 ([Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)).

Where the 2025 audit asked "which AI tool should we add?", the 2027 audit asks "what does our company know, who holds it, and can we prove the system works?"

## What does "own the core, rent the parts" mean for a stack?

Strip out the branding and every company brain has the same four layers ([Chapter 2 of the Company Brain series](https://lowob.com/research/company-brain/02-the-four-layers/) covers them in depth):

| Layer | The question it answers | Where it usually lives today |
| --- | --- | --- |
| **Record** | What happened? | Email, meeting transcripts, CRM, proposals, files |
| **Reasoning** | Why did it happen? | People's heads, meeting rooms, the odd debrief |
| **Connections** | How does it relate? | Who knows whom; person to company to deal to outcome |
| **Actions** | What happens next? | Follow-ups, risk flags, drafts, stop-and-ask prompts |

Vendors are good at the record and the actions, and they'll keep getting better and cheaper through 2027. What nobody can sell you is the reasoning layer, meaning the judgment behind your decisions and your rules for what an agent may do.

That's the split this article is built on.

![Own the core, rent the parts: the company owns its definitions, ranking rules, decision records, permissions, scored tasks, prompts, connector map and exportable records. Platforms, models and agents plug in through connectors and stay replaceable.](https://lowob.com/assets/research/charts/building-the-stack-2027-2.svg)

*Chart: **lowob** RESEARCH.*

**The core is what you own.** It's small, and most of it is writing: one meaning for customer, qualified lead and active client; your rules for ranking opportunities and who owns each contact; short decision records saying why you priced, declined or changed something; a permission table; a set of real tasks with agreed good answers; the prompts your agents run; and a map of what's connected to what. Plus your records, in systems you can export from.

**The parts are what you rent.** The workspace assistant, the CRM's agent, the notetaker, the help desk, the models, the automation tools. Each plugs into the core through a connector, ideally one that speaks an open standard such as the [Model Context Protocol](https://lowob.com/research/what-is-the-model-context-protocol/), so any of them can be replaced without starting over.

There's a simple test for this, which is that if your main platform vanished tomorrow, you'd lose convenience but not your knowledge. Nadia's company would have failed it.

## The audit, in seven passes

Run these in order. Each pass produces one table, and the seven tables are the audit.

![The audit in seven passes over about three weeks: inventory, where memory lives, ownership and exit, definitions, permissions and gates, scored tasks (the longest), and pricing the run.](https://lowob.com/assets/research/charts/building-the-stack-2027-3.svg)

*Chart: **lowob** RESEARCH.*

### Pass 1: what are you already paying for?

List every tool, who owns it, what it costs a year, and what data it holds, including the AI features inside software you already pay for, which are the ones nobody counts. Send every team lead one question: "What tools and AI features does your team use, including ones inside software we already have?" Then check it against billing, expenses and single sign-on, because the answers you get back will be incomplete ([Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/) has the five sources).

When **lowob** ran this for a four-partner consultancy, the first version of the table had nine rows of open questions before a single tool was named. Which workspace? Where do contacts live? Which notetaker? Where do 25 years of client files sit? Who drafts proposals, and how is work priced? You can't choose tools until those are answered.

### Pass 2: where does each layer live?

For each of the four layers, write down where that knowledge sits today. Expect the reasoning row to say "in people's heads" for most decisions that matter. It's your biggest risk and your best opportunity: when the person who knew why leaves, the reason leaves with them ([what a company brain is](https://lowob.com/research/company-brain/01-what-a-company-brain-is/)).

### Pass 3: who owns the vendor, and can you leave?

For every tool that holds memory, answer five questions:

1. **Who owns the vendor now?** Check for 2026 deals. The list above is not complete.
2. **Can you export everything,** history included, in an open format such as CSV, JSON or Markdown?
3. **What's the license,** if it's open source? MIT and Apache 2.0 are very different from Elastic License 2.0.
4. **Does it accept open standards,** such as OpenTelemetry for traces or MCP for agent access?
5. **What breaks if it disappears next quarter?**

If you can't export from a tool and losing it would stop work, it's a lock-in risk, whatever its feature list says. [Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/) turns this into a one-page exit plan per tool.

### Pass 4: do your teams agree on what words mean?

Ask three teams the same question: "How much new pipeline did we create last quarter?" If you get three different numbers, your definitions disagree, and every agent reading your systems inherits the disagreement. Write one definition for each core term and put it where every tool and agent can read it, which means a [semantic layer](https://lowob.com/research/what-is-a-semantic-layer/) for metrics and a short glossary for everything else ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)). Clean the duplicates while you're in there ([how to deduplicate CRM records](https://lowob.com/research/how-to-deduplicate-crm-records/)).

### Pass 5: who may do what?

Write one table of actions and who may take them. This is the one used at the consultancy:

| Action | Agent alone | Person approves | Person only |
| --- | --- | --- | --- |
| Search memory, prepare briefs | Yes |  |  |
| Draft outreach, emails, deliverables | Yes |  |  |
| Send any message |  |  | Yes |
| Share customer data across accounts |  | Yes |  |
| See a colleague's contacts |  | Owner consents |  |
| Set price or scope |  |  | Yes |
| Write corrections or outcomes to memory |  | Yes |  |
| Use customer data in a third-party model |  | Yes, per contract |  |

Every agent also gets a stop-and-ask rule: when confidence is low, when the request touches price or a relationship, or when sources conflict, it hands the decision to a named person. Log every approval with who and when. That log is the start of the [decision traces](https://lowob.com/research/what-are-decision-traces/) regulators will expect, and the evidence you'll need later when a workflow asks to be trusted with more ([human gates](https://lowob.com/research/company-brain/20-human-gates/)).

### Pass 6: can you prove a change helped?

This is the pass most audits skip, and the one that matters most for 2027. Write down 20 to 30 real tasks your team does, each with an answer a senior person agrees is good. From the consultancy build:

- Find our three warmest paths into a named target organization.
- Draft a scope for a new engagement using our two closest past projects.
- Turn ten stakeholder interviews into themes, with the quotes that support them.
- Brief someone on a contact before a first meeting.

Re-run the set after every change to a prompt, tool or model. It turns "the new model feels better" into a score, and it makes switching vendors cheap, because the test comes with you. Fewer than one software engineering team in five used evaluation platforms in 2025 ([Sayari, citing Gartner](https://sayari.com/blog/gartner-ai-tprm-category/)). A 20-person company with its own scored set can check changes that many teams can't. [Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/) shows how to write one, and [how to evaluate an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/) covers the method.

### Pass 7: what will it cost to run?

Building has got cheap, but owning what you build hasn't. Models get retired, integrations break and prompts drift, so every component needs:

- **A named owner** with protected hours each week, and a backup.
- **An outside support arrangement** for fixes and upgrades.
- **A yearly run budget** covering licenses, model usage and support, agreed before go-live.
- **A monthly cap** per tool and for model usage, with an alert at 80%.

Check the model retirement calendar while you're here, because vendors retire models on their own schedule, whether or not it suits yours ([AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)).

## Keep, buy, configure or build?

Once you have the seven tables, sort every component into one of four boxes, where keep, buy and configure are the rented parts and build is the core.

| Component | Default | Why |
| --- | --- | --- |
| Workspace, email, files | Keep | Already owned; the core connects to it |
| Meeting capture | Buy | A commodity; pick one that exports transcripts |
| CRM and contacts | Configure | Holds the merged, de-duplicated records |
| Memory and retrieval | Configure a managed platform | Saves you owning infrastructure |
| Definitions, prompts, decision records, scored tasks | Build | This is your judgment, and the part no vendor sells |
| Ranking and judgment rules (who to call first, what counts as a good fit) | Build on standard plumbing | Import and matching are standard; the ranking is yours |

The build row is small on purpose, and it's also what makes switching vendors survivable, so everything in it should export as plain files. [Chapter 3](https://lowob.com/research/company-brain/03-keep-buy-configure-build/) has the full component table, and [buy context, own judgment](https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/) sizes it by company stage.

## How much should you build yourself?

There are three levels, and the right one for you is whichever one you'll actually keep up.

|  | **Level 1: Configure** | **Level 2: Compose** | **Level 3: Build** |
| --- | --- | --- | --- |
| **What it is** | Your core files plus the platform where most of your records already live, set up to read them | The core plus a store you control and several tools wired in through connectors, with a second model you could switch to | Level 2 plus your own connectors, a model gateway, scheduled agents and an evaluation tool |
| **Setup** | Two to four weeks, mostly writing | One to two months | Ongoing |
| **Owner time** | Two hours a week | Two to four hours a week | A named owner and a backup |
| **Good for** | Most teams of 5 to 15 | Teams of 10 to 50 with more than one system that matters | Teams with an engineer |

Start at Level 1 even if you're aiming for Level 3. The core files are the same at every level, and you'll write better rules after a month of living with them.

## Start light, and write down when to grow

Most companies don't need a platform on day one. Start on the lightest setup that works (your current tools, a dashboard's built-in database, scheduled assistant tasks, one model called directly, and a weekly export of everything), and write down in advance what would make you move to something heavier. Three triggers cover most teams:

- People need privacy from each other's data.
- The data outgrows a single dashboard's database.
- A customer contract requires a set data location or an audit trail.

When one of those happens, move up, and until then stay where you are. Your definitions, prompts, rules and scored tasks carry across unchanged, so you're migrating the plumbing and you don't have to rebuild ([Chapter 4](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)).

The question of a small server in the office comes up often enough to answer it here. It puts updates, power, backups and remote access on a company with no engineers, it's a single point of failure, and it's harder to defend in a customer's security review. Keep one for prototyping, or for running a local model on material that's too sensitive for the cloud.

## What breaks, and the safeguard for each

| Failure | Safeguard |
| --- | --- |
| Duplicate or wrong records | One record per person and organization; conflicts flagged, never silently overwritten ([supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/)) |
| Invented or stale signals | No source link, no row; old signals decay weekly so they sink |
| A scheduled job fails quietly | Every run writes a log line; an alert fires on zero rows or no run |
| Quality drifts after a change | Re-run the scored tasks before any prompt, tool or model change ships |
| Something goes out that shouldn't | Nothing sends automatically; every approval logged; every agent has an off switch |
| Lock-in to one model or vendor | The core exports weekly as CSV, JSON and Markdown; models sit behind a gateway |
| Costs creep | Monthly caps with an 80% alert |
| The builder moves on | Named owner and backup, a runbook, an outside support agreement |
| People stop using it | A 15-minute weekly triage; anything unused for a month gets fixed or removed |

## Where should you start building?

Start with relationship intelligence, which you can judge within weeks and which runs on data people already hold, meaning their contacts and their sense of who matters. It was built first for an AI company's outreach, then for the consultancy ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)).

1. **Import** everyone's contacts, merged and tagged by sector and owner.
2. **Sweep** weekly for moments that matter at target organizations: a new leader, a reorganization, a funding round, someone saying in public that they have the exact problem you solve.
3. **Score** each signal as fit times heat. Heat 5 is a named leader saying this week that they face your problem; heat 1 is an old, indirect mention.
4. **Triage** each morning. Each person acts on their top three before anything else.
5. **Draft** a short note in that person's voice, opening on what the contact said or went through.
6. **Send by hand.** A person sends every message.

Once more than one person shares it, two rules keep it civil: each contact has one owner, so no target hears from two of you in a week, and each person decides how much of their network the others can see.

## How does pricing change once the stack works?

If you bill by the hour, every hour the system saves is revenue you lose, so pricing has to change with the stack. Fixed fees keep the efficiency as margin. Retainers with tracked outcomes fit ongoing work. Productized offers come later, once your playbooks have proved themselves. Research from Stanford's Digital Economy Lab expects hybrid contracts to win out over pure outcome pricing where it's hard to prove which results the work caused ([Stanford Digital Economy Lab](https://digitaleconomy.stanford.edu/app/uploads/2026/08/AI_Agents_and_Consulting_Service_Pricing.pdf)).

## The 2027 tool scorecard

Score every tool that holds or acts on company memory, with one point for each yes. Anything under 6 goes on the review list ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/) goes through each question).

| # | Question |
| --- | --- |
| 1 | Does a named person own it, with time to maintain it? |
| 2 | Do we know who owns the vendor today, after the 2026 deals? |
| 3 | Can we export all of its data and history in an open format? |
| 4 | Does it use our definitions, or impose its own? |
| 5 | Does it respect our permission table, including stop-and-ask? |
| 6 | Does it log what it did and who approved it? |
| 7 | Has it been run against our scored task set? |
| 8 | Does it accept open standards (OpenTelemetry, MCP) so we can swap it? |
| 9 | Is it under a monthly cost cap with an alert? |
| 10 | Would anyone notice within a week if it stopped working? |

## Does this apply to your own life too?

Yes, and the logic is the same. Your email, money, health and family logistics are being split across a dozen assistants and apps, each with its own memory of you. The answer is a small core you own (a profile, standing rules, a decision journal, a permission table) with assistants plugged in as parts. Keep it on the other side of a wall from your company's brain. [Build Your Personal OS in 2027](https://lowob.com/research/personal-os/) walks through it.

## What lowob would do

1. **This month:** send the inventory question to every team lead and build the Pass 1 table.
2. **Within three weeks:** finish Passes 2 to 7 and score every tool that holds memory.
3. **Write 20 scored tasks** with good answers before you change any tool. They're the cheapest insurance you'll buy in 2027.
4. **Create the core folder** and write the glossary and the permission table first.
5. **Pick one first module,** usually relationship intelligence, and run it in shadow mode for two cycles: the agent and a person both do the work, then you compare.
6. **Set the run budget, owner and caps** before go-live, and review failures monthly.
7. **Revisit pricing** if you bill by the hour.

Want the same sort for your own stack? The [SaaS renewal checker](https://lowob.com/synapse/renewal-checker/) takes about ten minutes. [More free tools](https://lowob.com/tools/).

## Common questions

**What is an enterprise brain?**
A shared, governed memory under all of a company's tools and agents. It holds what happened, why, how things relate and what's next, with shared definitions, permissions and tests on top. Small teams usually call it a company brain. See [what is an enterprise brain](https://lowob.com/research/company-brain/01-what-a-company-brain-is/).

**How do you audit your AI tools?**
In seven passes: inventory what you pay for, map where memory lives, test ownership and exit, test definitions, set permissions and human gates, build a scored task set, and price the run. Then score each tool on ownership, export, definitions, permissions, logging, testing, standards and cost.

**Should we build or buy an enterprise brain in 2027?** Neither one entirely. Own the core (definitions, judgment rules, decision records, permissions and scored tasks) and rent the rest. In practice that means keeping the systems you have, buying commodities like meeting capture, configuring a managed memory platform, and building only the core.

**Which platform should be our brain: Microsoft, Google, Salesforce or a specialist?**
Usually the one where most of your records already live, configured to read your definitions and governed by your permission table. Keep your definitions, prompts and tests outside it as exportable files, so you can move if its direction changes.

**What changed in 2026 that affects 2027 stack decisions?**
The major platforms all launched brain-like products, many independent AI tools were bought, and agents moved from drafting to acting. The EU AI Act's high-risk logging and oversight rules also arrive in December 2027.

**How long does an AI stack audit take?**
About three weeks of part-time work for a company of 10 to 50 people. The scored task set takes longest and is worth the most.

## Next move

Write down five tasks your team did last week that you'd want an agent to help with, and what a good answer looked like for each. If you can't describe the good answer, no tool will find it for you. If you can, you've started your scored task set. To go deeper, read [Build Your Company Brain in 2027](https://lowob.com/research/company-brain/), starting with [Chapter 1](https://lowob.com/research/company-brain/01-what-a-company-brain-is/). If you want an outside view of your stack against these seven passes, that's what [**lowob** READ](https://lowob.com/contact/?offer=read&source=building-the-stack) is for, and if you want help building the core, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=building-the-stack). SYNAPSE starts with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Changelog

- December 23, 2026: Narrowed the Stanford finding on hybrid contracts to work where results are hard to attribute.
- December 23, 2026: Narrowed the claim about how quickly relationship intelligence shows results.
- **Dec 13, 2026:** Helicone: added that it was sold on to Experiential Labs on December 6, 2026 (reported by Dealroom) after Mintlify put it in maintenance mode.
- **Dec 5, 2026:** Rewritten around owning the core and renting the parts, to match Build Your Company Brain in 2027. Added the opening story, the 2026 observability and billing deals with sources, Microsoft's Work IQ release date, the date of Google's Knowledge Catalog announcement (April, not October), the three build levels, the personal side, and two new charts.
- **Dec 1, 2026:** First drafted, drawing on **lowob**'s 2026 company-brain builds and the 2026 platform launches and acquisitions.
- **Next review, Jun 2027:** vendor ownership, EU AI Act dates and evaluation adoption figures.

## Sources

- [VentureBeat: enterprise agent survey (2026)](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
- [Futurum: 46.9% of enterprises report AI spend over budget (2H 2026)](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)
- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (Jun 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- [Sayari: Gartner names AI evaluation a category (Feb 2026)](https://sayari.com/blog/gartner-ai-tprm-category/)
- [Microsoft: Announcing the new Work IQ APIs (Jun 2026)](https://microsoft.com/en-us/microsoft-365/blog/2026/06/02/announcing-the-new-work-iq-apis)
- [Microsoft Learn: Work IQ overview](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/)
- [Google Cloud: Introducing the Knowledge Catalog (Apr 2026)](https://cloud.google.com/blog/products/data-analytics/introducing-the-google-cloud-knowledge-catalog)
- [Futurum: Google at Gemini at Work 2026 (Oct 2026)](https://futurumgroup.com/insights/google-collapses-enterprise-ai-into-a-single-gemini-agent-at-gemini-at-work-2026/)
- [CMSWire: Writer launches Enterprise Brain (Sep 2026)](https://www.cmswire.com/customer-experience/writer-launches-enterprise-brain-to-unify-ai-agent-context/)
- [Constellation Research: SAP Sapphire 2026 (May 2026)](https://www.constellationr.com/insights/news/sap-sapphire-2026-sap-makes-its-case-it-should-your-autonomous-enterprise-platform)
- [ClickHouse: ClickHouse welcomes Langfuse (Jan 2026)](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability)
- [Mintlify: Mintlify acquires Helicone (Mar 2026)](https://mintlify.com/blog/mintlify-acquires-helicone)
- [Dealroom: Experiential Labs acquires LLM observability startup Helicone (Dec 2026)](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/)
- [Traceloop: Traceloop is joining ServiceNow (Mar 2026)](https://www.traceloop.com/blog/traceloop-is-joining-servicenow)
- [Dynatrace: Dynatrace completes acquisition of Arize (Oct 2026)](https://www.dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize/)
- [The New Stack: Dynatrace's $915M Arize deal (Oct 2026)](https://thenewstack.io/?p=22839306)
- [MGI Research: monetization deal deep dives (Metronome, Orb, m3ter)](https://mgiresearch.com/the-margin/special-edition-monetization-deal-deep-dives/)
- [Gibson Dunn: EU AI Act Omnibus agreement (May 2026)](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- [Stanford Digital Economy Lab: AI agents and consulting service pricing (Aug 2026)](https://digitaleconomy.stanford.edu/app/uploads/2026/08/AI_Agents_and_Consulting_Service_Pricing.pdf)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Building the stack in 2027: own the core, rent the parts. **lowob**. Published December 5, 2026, updated December 23, 2026. [https://lowob.com/research/building-the-stack-2027/](https://lowob.com/research/building-the-stack-2027/)

BibTeX

```
@online{lowob2026buildingthestackin2027ow,
  author = {{lowob RESEARCH}},
  title = {Building the stack in 2027: own the core, rent the parts},
  organization = {lowob},
  date = {2026-12-05},
  url = {https://lowob.com/research/building-the-stack-2027/}
}
```

Using a chart? Each chart has its own link (for example https://lowob.com/research/building-the-stack-2027/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
