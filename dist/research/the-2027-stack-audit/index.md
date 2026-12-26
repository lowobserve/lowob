# The 2027 Stack Audit: How to Audit Your Tools and Own Your Company's Memory

Source: https://lowob.com/research/the-2027-stack-audit/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-01
Updated: 2026-12-23

> Summary: A vendor-neutral, seven-pass audit for 2027: what to keep, buy, configure or build, and how to own what your company knows. Free worksheets to download.

*Published December 1, 2026 · Next review: June 2027 · By **lowob** RESEARCH*

**lowob** RESEARCH · Free workbook

## The 2027 Stack Audit workbook

The seven audit tables, the scorecard and a 90-day plan. Fill it in online and the scores add up for you. Or download the PDF, type into it and save.

[Fill it in online](https://lowob.com/research/the-2027-stack-audit/workbook/)
[Download the PDF (15 pages)](https://lowob.com/downloads/lowob-2027-stack-audit.pdf)

Free, and no sign-up. Your answers stay in your browser unless you choose to send them to **lowob**.

**IN SHORT:** In 2027 the question is who owns what your company knows, and whether you can prove your tools work. Which tools you buy matters less. In 2026 workspace suites, CRMs and specialist vendors all started selling the "company brain." Many independent AI tools changed owners, and agents began taking actions that someone will later ask about. Audit in seven passes: inventory, where memory lives, ownership and exit, definitions, permissions, scored tasks and run cost. Then keep what you have, buy what's commodity, configure platforms, and build only the thin layer that's yours, meaning your definitions, your judgment and the tests that prove the system works. This guide recommends no vendors, and it works with any stack.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner advised data leaders to set up a "context layer" as core infrastructure for agentic AI | May 2026 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending) |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027 | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| 46.9% of enterprises reported AI spend over budget in the second half of 2026 | 2026 | [Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/) |
| 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context; 25% run a governed semantic layer | 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| Gartner expects 60% of software engineering teams to use AI evaluation and observability platforms by 2028, up from 18% in 2025 | Feb 2026 | [Sayari, citing Gartner](https://sayari.com/blog/gartner-ai-tprm-category/) |
| 19.8% of US businesses used AI in some business function in early May 2026 | May 2026 | [US Census Bureau](https://census.gov/library/stories/2026/05/ai-use-businesses.html) |
| EU AI Act high-risk obligations, including logging and human oversight, apply to stand-alone systems from December 2, 2027, under Regulation (EU) 2026/1744 | Jul 2026 | [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=en) and [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) |

*Chart: **lowob** RESEARCH. Source: VentureBeat; Futurum; Gartner; Gartner via Sayari. The 18% covers software engineering teams in 2025, and the 40% is Gartner's June 2025 prediction.*

![Bar chart. 57% of enterprises traced a confident, wrong agent answer to missing context, 46.9% went over AI budget in the second half of 2026 and 25% run a governed semantic layer. Gartner expects over 40% of agentic AI projects to be canceled by the end of 2027, and puts software engineering teams using AI evaluation tools at 18% in 2025.](https://lowob.com/assets/research/charts/the-2027-stack-audit-1.svg)

Chart: **lowob** RESEARCH.

## Why is 2027 an audit year?

Three things changed in 2026, and together they put most stack plans out of date.

**Every platform now claims to be the brain.** Workspace suites, CRMs, data clouds and specialist vendors all launched products in 2026 that promise one shared memory for your people and agents. Each says its system should be the ground truth, but at most one of them can be right for you, and the answer depends on where your records already live. The launch event is a poor guide to that.

**The independent tools got bought.** In 2026 the best-known independent tools for usage billing and AI observability changed owners, mostly to payment processors, CRMs and monitoring platforms (see [AI pricing and billing tools](https://lowob.com/research/ai-pricing-and-billing-tools/) and [open-source LLM observability tools](https://lowob.com/research/open-source-llm-observability-tools/)). A tool you picked for its independence may now belong to a company with its own agenda. Your exit costs changed even if the product didn't.

**Agents now act, and someone will ask why.** An agent that only drafts is a productivity tool, but one that sends, prices or routes is making decisions, and the EU AI Act's logging and oversight rules for stand-alone high-risk systems arrive in December 2027. Meanwhile, nearly half of enterprises went over their AI budget in the second half of 2026 ([Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)).

So the 2027 audit asks a different question from the 2025 one. It used to be "which AI tool should we add?" Now it's "who owns what our company knows, and can we prove the system works?"

## What is a company brain?

Strip out the branding and every version has the same parts, which are four layers plus a governance wrapper.

| Layer | The question it answers | Where it usually lives today |
| --- | --- | --- |
| **Record** | What happened? | Email, meeting notes, CRM, proposals, files |
| **Reasoning** | Why did it happen? | Owners' and managers' heads, meetings, the occasional debrief |
| **Connections** | How does it relate? | Who knows whom; person to organization to deal to outcome |
| **Actions** | What happens next? | Follow-ups, risk flags, drafts, stop-and-ask prompts |

The **reasoning** layer matters most, and nobody sells it. For a services firm it's the product itself: the judgment behind a recommendation. Most tools capture the record well and the reasoning not at all, which is why a brain that only stores documents can tell you what a policy says but not how it was applied (see [the enterprise brain is a record, not a mind](https://lowob.com/research/company-brain/13-capturing-reasoning/)).

The governance wrapper makes the layers trustworthy:

- **Shared definitions:** one meaning for customer, contact, deal, outcome and playbook across every tool.
- **Permissions:** what each person and agent can see and do, and when it must stop and ask.
- **Reasoning capture:** a light ritual after key meetings that records why a decision was made.
- **Scored tasks:** a fixed set of real tasks, used to test whether any change helps.
- **Reviewed write-back:** a person approves corrections and outcomes before they enter memory.
- **A model gateway:** models are swappable; switching one means re-running the tests, with no context to rebuild.

## The audit, in seven passes

Run them in order. Each pass produces one table, and the [workbook](https://lowob.com/research/the-2027-stack-audit/workbook/) has a version of every table you can fill in online or in the PDF. If you're a company of 10 to 50 people, this is two to three weeks of part-time work, and a five-person team can do it in a week.

### Pass 1: Inventory what you already pay for

List every tool, who owns it, what it costs a year, and what data it holds. Include AI features inside software you already pay for too, since nobody counts those. Ask each team lead one question: "What tools and AI features does your team use, including ones inside software we already have?"

Before you name a single tool, answer the basics about which workspace you run on, where contacts live, which notetaker records meetings, where past client files sit and roughly how many there are, who drafts proposals, how you price, what your AI policy says, and where each person's time leaks. You can't choose tools until you've answered those.

Go deeper: [How to inventory every tool, seat and hidden AI feature](https://lowob.com/research/company-brain/05-tool-inventory/) (Chapter 5 of The Company Brain).

### Pass 2: Map where memory lives

For each of the four layers, write down where that knowledge sits today. For most of your important decisions, expect the reasoning row to say "in people's heads." That row is your biggest risk and your biggest opportunity. When the person who knows why leaves, the reason leaves with them (see [what a company brain is](https://lowob.com/research/company-brain/01-what-a-company-brain-is/)).

Go deeper: [Trace one handoff end to end](https://lowob.com/research/company-brain/07-trace-one-handoff/) (Chapter 7).

### Pass 3: Test ownership and exit

For every tool that holds memory, answer five questions:

1. **Who owns the vendor now?** Check for acquisitions in the last 18 months.
2. **Can you export everything,** history included, in an open format (CSV, JSON, Markdown)?
3. **What's the license,** if it's open source? Permissive and source-available licenses differ a lot.
4. **Does it accept open standards,** such as OpenTelemetry for traces or the [Model Context Protocol](https://lowob.com/research/what-is-the-model-context-protocol/) for agent access?
5. **What breaks if it disappears next quarter?**

Any tool that fails questions 2 and 5 together is a lock-in risk, whatever its feature list says.

Go deeper: [Ownership and exit: the vendor test for every AI tool](https://lowob.com/research/company-brain/08-ownership-and-exit/) (Chapter 8).

### Pass 4: Test your definitions

Ask three people the same question, for example "how much new business did we win last quarter?" If you get three numbers, your definitions disagree, and any agent reading your systems will inherit the disagreement. Write one definition for each core term and put it where every tool and agent can read it, which means a [semantic layer](https://lowob.com/research/what-is-a-semantic-layer/) for metrics and a short glossary for everything else. Clean up duplicate records while you're at it ([how to deduplicate CRM records](https://lowob.com/research/how-to-deduplicate-crm-records/)).

### Pass 5: Set permissions and human gates

Write one table of actions and who may take them. A version that works for most small firms:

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

Every agent also gets a stop-and-ask rule, where it hands the decision to a named person when confidence is low, when the request touches price or a relationship, or when sources conflict. Log each approval with who and when. That log is the start of a [decision trace](https://lowob.com/research/what-are-decision-traces/), and regulators are starting to describe the same thing. FINRA's [2027 oversight report](https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai) lists logging agent actions "with sufficient detail to reconstruct what happened and why" among its effective practices for broker-dealers.

Go deeper: [Owners and permissions: who owns each tool, and who can see what](https://lowob.com/research/company-brain/06-owners-and-permissions/) (Chapter 6).

### Pass 6: Build the scored task set

Most audits skip this step, and it's the one that matters most for 2027. Write down 20 to 30 real tasks your team does, each with an answer a senior person agrees is good. For example:

- Find our three warmest paths into a named target organization.
- Draft a scope for a new engagement, using our two closest past projects.
- Summarize ten customer conversations into themes with supporting quotes.
- Brief someone on a contact before a first meeting.

Re-run the set after every change to a prompt, tool or model. It turns "the new model feels better" into a score, and it makes switching vendors cheap, because the test travels with you. Fewer than one in five software engineering teams used evaluation platforms in 2025 ([Sayari, citing Gartner](https://sayari.com/blog/gartner-ai-tprm-category/)), so a company with its own scored set can check changes that many teams can't. More on method in [how to evaluate an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/).

### Pass 7: Price the run as well as the build

Building is cheap now, but owning isn't. Models get retired, integrations break and prompts drift, so every component needs:

- **A named owner** with protected hours each week, plus a backup.
- **An outside support arrangement** for fixes and upgrades.
- **A yearly run budget** covering licenses, model usage and support, set before go-live.
- **A monthly cap per tool and for model usage,** with an alert at 80%.

Check model retirement dates while you're here. Vendors retire models on their own schedule ([AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)).

## Keep, buy, configure or build?

With the seven tables in hand, sort every component into one of four boxes. If your company doesn't have engineers, the default is to configure what you already pay for and build only the thin layer that's yours.

| Component | Default | Why |
| --- | --- | --- |
| Workspace, email, files | Keep | Already owned; the brain connects to it |
| Meeting capture | Buy | A commodity; pick one that exports transcripts |
| CRM and contacts | Configure | Holds the merged, de-duplicated records |
| Memory and retrieval | Configure a managed platform | Avoids owning infrastructure |
| Definitions, prompts, frameworks, scored tasks | Build | Your IP and your edge |
| Ranking and judgment rules (who to call first, what counts as a good fit) | Build on standard plumbing | Import and matching are standard; the ranking is yours |

To see the options in each box, the [**lowob** SYNAPSE tool directory](https://lowob.com/synapse/stack/#directory) lists tools by function and shows who owns each one now.

The "build" row is small on purpose. No vendor can sell you that part, and it's what makes switching vendors survivable. Everything you build there should export as plain files. The [buy context, own judgment](https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/) piece sizes it by company stage.

## Start light, and write down when to grow

Most companies don't need a platform on day one. Start on the lightest setup that works and name the triggers for moving up, so that when you do grow, it's a decision you made on purpose.

| Layer | Stage 1: light | Stage 2: when you outgrow it |
| --- | --- | --- |
| Systems of record | Current tools: workspace, CRM, website | Same, plus webhooks from CRM and website |
| Memory store | A dashboard's built-in database plus shared files | Managed Postgres with vector search, in a region your contracts allow |
| Agents | Scheduled assistant tasks for weekly sweeps | Small scheduled cloud jobs calling a model API |
| Model gateway | One model, called directly | A thin gateway that logs calls, enforces caps and allows swaps |
| Front end | A private dashboard page | A small web app behind single sign-on, with per-person permissions |
| Safety net | Weekly export of every table | Automatic backups and a run log with alerts |

**Move to stage 2 when any one of these is true:**

- People need row-level privacy on each other's data.
- The data outgrows a single page's database.
- A customer contract requires a set data location or an audit trail.

Tables, prompts and scored tasks carry across unchanged.

A common question is whether to keep a small self-hosted machine in the office. It puts updates, power, backups and remote access on a firm with no engineers, it's harder to defend in a customer's security review, and it's a single point of failure. Keep one for prototyping, or for running a local model on material too sensitive for the cloud.

## What breaks, and the safeguard for each

| Failure | Safeguard |
| --- | --- |
| Duplicate or wrong records | One record per person and organization; conflicts flagged, never silently overwritten ([supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/)) |
| Invented or stale signals | No source link, no row; old signals decay weekly so they sink |
| A scheduled job fails quietly | Every run writes a log line; an alert fires on zero rows or no run |
| Quality drifts after a change | Re-run the scored tasks before any prompt, tool or model change ships |
| Something goes out that shouldn't | Nothing sends automatically; every approval logged; every agent has an off switch |
| Lock-in to one model or vendor | Memory exports as CSV, JSON and Markdown weekly; models sit behind a gateway |
| Costs creep | Monthly caps with an 80% alert |
| The builder moves on | A named owner and backup, a runbook, an outside support agreement |
| People stop using it | A 15-minute triage every Friday of what nobody acted on; any part unused for a month is fixed or removed |

## Where to start: the module you can judge within weeks

Start with relationship intelligence, because it uses data people already hold, meaning their contacts and their sense of who matters. The sweep is weekly and the triage is daily, so within weeks you can tell whether it is starting conversations.

1. **Import** everyone's contacts, merged and tagged by sector and by owner.
2. **Sweep** weekly for moments that matter at target organizations: a new leader, a reorganization, a funding round, a public statement of the exact problem you solve.
3. **Score** each signal as fit × heat. Heat 5 means a named leader said this week they face your problem. Heat 1 is an old, indirect mention.
4. **Triage** each morning: each person acts on their top three before anything else.
5. **Draft** a short note in that person's voice, opening on what the contact said or went through.
6. **Send by hand.** A person sends every message. Nothing goes out automatically.

Once more than one person shares the system, two rules matter. Each contact has one owner, so no target hears from two people in the same week. And each person chooses how much of their network the others can see.

## How does pricing change once the stack works?

If you bill by the hour, every hour the system saves is revenue lost, so the pricing model has to change alongside the stack. Fixed fees keep the efficiency as margin. Retainers with tracked outcomes fit ongoing work. Productized offers come later, once your playbooks have proved themselves. Stanford's Digital Economy Lab expects hybrid contracts to win out over pure outcome pricing where it's hard to tell what caused a result ([Stanford Digital Economy Lab](https://digitaleconomy.stanford.edu/app/uploads/2026/08/AI_Agents_and_Consulting_Service_Pricing.pdf)).

## The 2027 tool audit scorecard

Score every tool that holds or acts on company memory. One point per yes. Anything under 6 goes on the review list. [Chapter 9 of The Company Brain](https://lowob.com/research/company-brain/09-tool-scorecard/) walks through each question.

| # | Question |
| --- | --- |
| 1 | Does a named person own it, with time to maintain it? |
| 2 | Do we know who owns the vendor today? |
| 3 | Can we export all of its data and history in an open format? |
| 4 | Does it use our definitions, or impose its own? |
| 5 | Does it respect our permission table, including stop-and-ask? |
| 6 | Does it log what it did and who approved it? |
| 7 | Has it been run against our scored task set? |
| 8 | Does it accept open standards so we could swap it? |
| 9 | Is it under a monthly cost cap with an alert? |
| 10 | Would anyone notice within a week if it stopped working? |

## What lowob would do

1. **This month:** send the inventory question to every team lead and fill in Pass 1.
2. **Within three weeks:** finish Passes 2 to 7 and score every memory-holding tool.
3. **Write 20 scored tasks** with good answers before you change any tool. They're the cheapest insurance you'll buy in 2027.
4. **Pick one first module,** usually relationship intelligence. Run it in shadow mode for two cycles: the agent and a person both do the work, then compare.
5. **Set the run budget, owner and caps** before go-live, and review failures monthly.
6. **Revisit pricing** if you bill by the hour.

> **The series.** This guide is the short version, and [The Company Brain, in 25 chapters](https://lowob.com/research/company-brain/) takes each pass further, from the first inventory to running it month to month.

Want the same sort for your own stack? The [SaaS renewal checker](https://lowob.com/synapse/renewal-checker/) takes about ten minutes. [More free tools](https://lowob.com/tools/).

## Common questions

**What is a company brain, or enterprise brain?**
A shared, governed memory under all of a company's tools and agents. It holds what happened, why, how things relate and what comes next, with shared definitions, permissions and tests on top. See [what is an enterprise brain](https://lowob.com/research/company-brain/01-what-a-company-brain-is/).

**How do you audit your AI tools?**
In seven passes: inventory what you pay for, map where memory lives, test ownership and exit, test definitions, set permissions and human gates, build a scored task set, and price the run. Then score each tool on ownership, export, definitions, permissions, logging, testing, standards and cost.

**Should we build or buy in 2027?**
Mostly configure. Keep the systems you have, buy commodities, configure a managed memory platform, and build only your definitions, judgment rules and scored tasks. No vendor can sell you those.

**Which platform should be our brain?**
Usually the one where most of your records already live, configured to read your definitions and governed by your permission table. Keep definitions, prompts and tests outside it as exportable files, so you can move if the platform changes direction.

**Is this only for large companies?**
No. A five-person firm can run all seven passes in a week, and small teams benefit most because one person's knowledge is a larger share of the whole. See [the connected stack for service businesses](https://lowob.com/research/connected-stack-for-service-businesses/).

**How long does an AI stack audit take?**
Two to three weeks of part-time work for a company of 10 to 50 people. The scored task set takes longest and is worth the most.

## Next move

Write down five tasks your team did last week that you'd want an agent to help with, and what a good answer looked like for each. If you can't describe the good answer, no tool will find it for you, and if you can, you've started your scored task set. The [online workbook](https://lowob.com/research/the-2027-stack-audit/workbook/) has the page for it, and scores it for you.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

For a starting stack and a 30-day plan in two minutes, [build your 2027 stack](https://lowob.com/synapse/stack/). For an outside view, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=the-2027-stack-audit) and start with a free one-hour consultation. To go deeper on every part, read [The Company Brain, in 25 chapters](https://lowob.com/research/company-brain/).

## Sources

- [Gartner: Lack of semantics causes inaccurate AI agents (May 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)
- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- [Futurum: 46.9% of enterprises report AI spend over budget](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)
- [VentureBeat: enterprise agent survey 2026](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
- [Sayari: Gartner names AI evaluation a category](https://sayari.com/blog/gartner-ai-tprm-category/)
- [US Census Bureau: AI use by businesses (May 2026)](https://census.gov/library/stories/2026/05/ai-use-businesses.html)
- [Gibson Dunn: EU AI Act Omnibus agreement](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- [EUR-Lex: Regulation (EU) 2026/1744 (Digital Omnibus on AI)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=en)
- [FINRA: 2027 Annual Regulatory Oversight Report, Artificial Intelligence](https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai) (December 7, 2026)
- [Stanford Digital Economy Lab: AI agents and consulting service pricing (Aug 2026)](https://digitaleconomy.stanford.edu/app/uploads/2026/08/AI_Agents_and_Consulting_Service_Pricing.pdf)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The 2027 Stack Audit: How to Audit Your Tools and Own Your Company's Memory. **lowob**. Published December 1, 2026, updated December 23, 2026. [https://lowob.com/research/the-2027-stack-audit/](https://lowob.com/research/the-2027-stack-audit/)

BibTeX

```
@online{lowob2026the2027stackaudit,
  author  = {{lowob RESEARCH}},
  title   = {The 2027 Stack Audit: How to Audit Your Tools and Own Your Company's Memory},
  organization = {lowob},
  date    = {2026-12-01},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/the-2027-stack-audit/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/the-2027-stack-audit/#figure-1](https://lowob.com/research/the-2027-stack-audit/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected how the Stanford paper on consulting prices is described.
- December 23, 2026: Updated the EU AI Act entry to the adopted regulation, labeled the 18% testing figure, and removed a claim that the first module pays for itself in weeks.
- **Dec 2, 2026:**  Workbook made fillable, online and as a PDF. VentureBeat figure reworded to match the source exactly. Links to The Company Brain series added.
- Dec 1, 2026: First published.

## Related research

- [What Is an Enterprise Brain?](https://lowob.com/research/company-brain/01-what-a-company-brain-is/)
- [The Enterprise Brain Is a Record](https://lowob.com/research/company-brain/13-capturing-reasoning/)
- [The Enterprise Brain in 2027: Buyers Start Paying for Context](https://lowob.com/research/enterprise-context-layer-2027/)
- [How to Write an RFP for an Enterprise Brain or Context Layer](https://lowob.com/research/enterprise-brain-rfp-guide/)
- [Buy Context. Own Judgment. What Enterprise AI Teams Should Build](https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/)
- [AI for service businesses in 2027: why a connected stack wins](https://lowob.com/research/connected-stack-for-service-businesses/)

**lowob** RESEARCH · Free workbook

## The 2027 Stack Audit workbook

The seven audit tables, the scorecard and a 90-day plan. Fill it in online and the scores add up for you. Or download the PDF, type into it and save.

[Fill it in online](https://lowob.com/research/the-2027-stack-audit/workbook/)
[Download the PDF (15 pages)](https://lowob.com/downloads/lowob-2027-stack-audit.pdf)

Free, and no sign-up. Your answers stay in your browser unless you choose to send them to **lowob**.

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
