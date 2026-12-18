# What are the four layers of a company brain?

Source: https://lowob.com/research/company-brain/02-the-four-layers/
Publisher: lowob (https://lowob.com)
Published: 2026-12-02 · Updated: 2026-12-08

> Summary: Enterprise brain architecture in four layers: record, reasoning, connections and actions, plus the governance wrapper. Examples, owners and tests.

*Updated 8 December 2026 · Next review: June 2027*

*Destination: a company that runs its routine work on its own judgment. We're not there yet. Here's how to build toward it.*

Read this first

Ever asked an AI tool about a client and got an answer that was confident and wrong?

**In this chapter:** the four things any assistant needs to know about your company, and the one no tool can supply for you.

**You'll leave with:** a score for each of the four, so you know your weakest spot.

New here? You don't need the earlier chapters. A company brain is what your company knows and how it decides, written down somewhere you own, so any AI tool can read it.

The 60-second version

Enterprise brain architecture comes down to four layers that every company brain needs, whatever the vendor calls them. The record answers "what happened?" The reasoning answers "why?" The connections answer "how does it relate?" The actions answer "what happens next?" A governance wrapper of definitions, permissions, scored tasks and logs answers "can we trust it?" Most companies have a decent record, almost no reasoning, scattered connections and actions that depend on memory. Vendors sell the record and the actions well, and they'll get better and cheaper through 2027. Nobody sells the reasoning, and nobody can sell your governance: those are the core you own. This chapter explains each layer: what goes in it, where it lives today, who owns it, how it fails, and how to tell whether yours is working.

**Do this first:** **Score each layer from 0 to 3** for your company today (0 = missing, 3 = working and owned). Most teams land around 2, 0, 1, 1, 0.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner said a lack of shared semantics causes inaccurate AI agents and wasted spending, and advised a context layer as core infrastructure | May 2026 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending) |
| Atlassian said its Teamwork Graph of over 200 billion objects makes agents up to 44% more accurate with 48% fewer tokens (vendor-reported) | Aug 2026 | [Nasdaq, Atlassian Q4 call](https://www.nasdaq.com/articles/atlassian-q4-earnings-call-highlights) |
| 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context; 25% run a governed semantic layer | 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| EU AI Act high-risk obligations, including logging and human oversight, apply to stand-alone systems from 2 December 2027 | May 2026 | [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) |

*Chart: **lowob** RESEARCH.* [Link to this chart](#figure-1)

## Why four layers?

Ana started as an account manager at Fieldline, a 30-person B2B software company, on a Monday in September. By Wednesday she was due on a renewal call with one of its larger customers.

Fieldline was well equipped. It had a CRM, a notetaker, a help desk, a shared drive and an AI assistant in its workspace that could search all of them. Ana asked the assistant to brief her on the account. It gave her a confident page: contract value, open tickets, the last three call summaries, a note that the customer was "highly engaged."

What it didn't give her was what she actually needed. It didn't know that the customer had been promised a feature by the end of the quarter, because that was said on a call and agreed in a hallway. It didn't know that sales and customer success disagreed about whether this account counted as "expansion-ready," because the two teams defined the term differently. It didn't know that the customer's new head of operations used to be a customer of Fieldline's at her previous company. And it didn't know that Ana wasn't allowed to offer a discount above 10% without the head of sales signing off.

So it filled the gaps. Its "highly engaged" came from ticket volume, which was high because the customer was unhappy.

Those four gaps are the four layers. Anyone, person or agent, needs to know what has happened with this customer (the record) and why things were done the way they were (the reasoning). They need to know who else is involved, on both sides, and which past account is most like this one (the connections). They need to know what they're expected to do next (the actions). And they need to know which numbers they can trust, and what they're allowed to promise (the governance).

The difference between Ana and the assistant is that Ana asked a colleague when something was missing. An agent fills the gap with a confident guess. In one 2026 survey, 57% of enterprises traced at least one confident, wrong agent answer in six months to exactly this: missing or inconsistent business context.

The layers aren't a product architecture. They're a checklist for what your company has to know, in a form someone new could use. It's the same structure as [a personal OS's four layers](https://lowob.com/research/personal-os/02-the-four-layers/), scaled to a company.

## Layer 1: the record. What happened?

**What goes in it:** everything that happened, with a date and a source. Emails, meeting notes and transcripts, deals and their stages, proposals sent, invoices, support tickets, community messages, contracts, delivered work.

**Where it lives today:** spread across the inbox, the calendar, the notetaker, the CRM, the drive, the help desk and the billing system. Each holds a slice, and the slices rarely agree.

**Who should own it:** whoever owns the CRM or the main system of record, usually an operations or revenue lead, with each tool having a named owner ([Chapter 6](https://lowob.com/research/company-brain/06-owners-and-permissions/)).

**What good looks like:**

* One record per person and per organization, with duplicates merged ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)).
* Meeting notes land against the right contact and deal within a day, without anyone copying them.
* Every record carries a source and a date, so anyone can check it.
* Nothing is silently overwritten. When two sources disagree, the conflict is flagged and a person decides ([supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/)).

**How it fails:**

| Failure | What you see | Fix |
| --- | --- | --- |
| Notes never reach the CRM | Follow-ups depend on memory; the pipeline is always out of date | Connect the notetaker to the CRM, with a person confirming the match ([Chapter 17](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/)) |
| Duplicates | Two people email the same contact in the same week | Merge, and set one owner per contact |
| Stale records | An agent cites a price from last year | Date every record; let old signals decay |
| Missing channels | DMs, WhatsApp or Discord never reach any system | Bring them into one inbox ([Chapter 18](https://lowob.com/research/company-brain/18-community-queue/)) |

**The test:** pick a client at random. Can someone who has never worked on the account tell, in five minutes, what happened in the last 90 days? If not, the record isn't there yet. [Chapter 10](https://lowob.com/research/company-brain/10-the-record-layer/) covers the record layer in full.

## Layer 2: the reasoning. Why did it happen?

**Contents:** the judgment behind decisions. Why you priced a deal at that number. Why you declined a client. Why you changed the offer, dropped a channel, or chose one vendor over another. What you expected to happen, and what would have changed your mind.

**Today it sits in:** people's heads, in meetings, and occasionally in a debrief someone wrote and nobody can find.

**Owner:** whoever makes the decision writes the reason. The system's owner makes sure the ritual happens.

**Why it matters most:** for a services business, the reasoning is the product. Clients pay for the judgment behind a recommendation. The document it arrives in is packaging. For a product company it's the difference between repeating a good decision and repeating a lucky one. And it's the layer that leaves when people leave. When the person who knew why moves on, the reason goes with them ([the transitions that break the brain](https://lowob.com/research/company-brain/01-what-a-company-brain-is/)).

**Why nobody sells it:** most tools capture the record well and the reasoning not at all. A brain that only stores documents can tell you what a policy says, but not how it was applied last time. That's the gap we described in [the enterprise brain is a record, not a mind](https://lowob.com/research/company-brain/13-capturing-reasoning/).

**What a reasoning entry looks like:** short, structured and written the same day. We use five fields:

| Field | Example |
| --- | --- |
| **Decision** | Propose a smaller first phase to the university client |
| **Evidence** | CFO mentioned a budget freeze on the 12 Nov call (link to notes) |
| **Alternatives considered** | Full program at a discount; delaying to Q2 |
| **What would change this** | Budget confirmed for next fiscal year |
| **Outcome** (added later) | Phase one signed 3 Dec; phase two discussion booked for March |

The fourth field, what would change this, is the one that separates a decision record from a justification. [Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/) gives the ten-minute ritual for capturing these without turning it into paperwork.

**Quick check:** pick your last three significant decisions. Could someone find out why each was made, without asking the person who made it?

## Layer 3: the connections. How does it relate?

**What it holds:** the links between things. Which person works at which organization. Who in your firm knows them, and how well. Which deal they're on, and which past project is most like it. Which customer referred which. Which outcome followed which decision.

**Where you'll find it now:** partly in the CRM (contact to company to deal), partly on LinkedIn, mostly in people's heads ("oh, I know their CFO from a previous job").

**Who owns it:** each person owns their own contacts. The system owns the merge and the rules.

**Why it matters:** connections turn a list into a map. "We have 4,000 contacts" is a record. "Three of us know someone at this target, and the warmest path is through a former client who moved there in June" is a connection, and it's the thing that wins work. It's also why large platforms invest in graphs. Atlassian says its Teamwork Graph of over 200 billion objects makes agents up to 44% more accurate with 48% fewer tokens. Treat vendor numbers with care, but the direction is right: an agent that knows how things relate wastes less effort guessing.

**Two rules once more than one person shares the map:**

1. **One owner per contact,** so no target hears from two of your people in the same week.
2. **Each person chooses how much of their network others can see.** Visibility needs consent.

**How to test it:** name a target organization. Can the system tell you, in under a minute, who in your firm has the warmest path in, and why? [Chapter 14](https://lowob.com/research/company-brain/14-connections/) covers how to build this.

## Layer 4: the actions. What happens next?

**What fills it:** the work that follows from the other three layers. Follow-ups due. Drafts waiting for review. Risk flags (a renewal coming up with no recent contact; a client who mentioned a competitor). Briefs before meetings. Morning priorities.

**Usually found in:** calendars, to-do apps, CRM tasks nobody updates, and memory.

**Ownership:** each action has a person. Agents can prepare actions; people take the ones that matter.

**What agents should and shouldn't do here:** this is where agents earn their keep and where they cause the most damage. The default permission table we recommend for small firms:

| Action | Agent alone | Person approves | Person only |
| --- | --- | --- | --- |
| Search memory, prepare a brief | Yes |  |  |
| Draft a message or deliverable | Yes |  |  |
| Send any message |  |  | Yes |
| Set price or scope |  |  | Yes |
| Write a correction or outcome to memory |  | Yes |  |
| Share customer data across accounts |  | Yes |  |

Every agent also gets a stop-and-ask rule: when confidence is low, when sources conflict, or when the request touches price or a relationship, it hands the decision to a named person. [Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/) goes through the actions layer in detail, and [Chapter 20](https://lowob.com/research/company-brain/20-human-gates/) covers how to keep human approval meaningful rather than a rubber stamp.

**A test you can run:** what fraction of last week's follow-ups happened on time? If you don't know, the actions layer isn't there.

## The wrapper: governance. Can we trust it?

The four layers hold knowledge. The wrapper decides whether anyone should act on it. It has six parts:

| Part | What it is | Chapter |
| --- | --- | --- |
| **Shared definitions** | One meaning for customer, contact, deal, pipeline, outcome, in a form every tool and agent reads | [11](https://lowob.com/research/company-brain/11-shared-definitions/) |
| **Permissions** | What each person and agent can see and do, and when it must stop and ask | [6](https://lowob.com/research/company-brain/06-owners-and-permissions/), [20](https://lowob.com/research/company-brain/20-human-gates/) |
| **Reasoning capture** | The light ritual that fills layer 2 | [13](https://lowob.com/research/company-brain/13-capturing-reasoning/) |
| **Scored tasks** | 20 to 30 real tasks with agreed good answers, re-run before every change | [21](https://lowob.com/research/company-brain/21-scored-tasks/) |
| **Reviewed write-back** | A person approves corrections and outcomes before they enter memory | [20](https://lowob.com/research/company-brain/20-human-gates/) |
| **A model gateway** | Models sit behind one switch, so changing one means re-running tests with no rebuild | [22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) |

Governance is where small teams can get ahead cheaply. Only about a quarter of enterprises ran a governed semantic layer in 2026. A one-page glossary, a one-page permission table and 25 test tasks put a 20-person company ahead of most of them.

It also has a deadline. The EU AI Act's logging and human-oversight obligations for stand-alone high-risk systems apply from 2 December 2027. Most small-company uses won't be classed as high-risk, but customers and partners are already asking the same questions in security reviews: what did the agent do, who approved it, and can you show me?

## How the layers work together: one example

*Chart: **lowob** RESEARCH.* [Link to this chart](#figure-2)

A worked example from a consultancy build (details changed).

1. **Record:** a target university announces a new chief people officer. The sweep picks it up from a public source, with a link.
2. **Connections:** the system finds that one partner worked with her at a previous institution, and that the firm delivered a similar program for a comparable university last year.
3. **Reasoning:** the record of that past project includes why the firm proposed a phased start (budget timing at public universities) and what happened (phase two signed six months later).
4. **Actions:** the agent drafts a short congratulatory note in the partner's voice that mentions her published remarks on the topic, and a one-page brief with the comparable project. It scores the signal high on fit and heat and puts it in that partner's morning top three.
5. **Governance:** the draft waits for the partner; the partner edits and sends from their own inbox; the send is logged; the contact's owner is set so no other partner reaches out that week.

Remove any one layer and the result gets worse in a predictable way. Without the record, the signal is missed. Without connections, the note comes from the wrong partner. Without reasoning, the proposal repeats a full-program pitch that failed before. Without actions, it sits in a dashboard. Without governance, an agent emails a new executive on her first day without anyone checking.

## Where does each layer live? A map by company size

*Chart: **lowob** RESEARCH.* [Link to this chart](#figure-3)

| Layer | 5 to 15 people | 15 to 50 people | 50+ people |
| --- | --- | --- | --- |
| Record | Workspace + CRM + notetaker | Same, with webhooks between them | Same, plus a warehouse |
| Reasoning | A shared decisions doc, five fields | A decisions table in the memory store | Decision records linked to deals and projects |
| Connections | The CRM's contact-company-deal links | Merged contacts with owners and visibility rules | A graph layer or the platform's own |
| Actions | Scheduled assistant tasks, a private dashboard | Scheduled cloud jobs, a small app with sign-on | An agent platform under your permission table |
| Governance | One glossary, one permission table, 20 tasks | Same, plus a model gateway and cost caps | Same, plus a semantic layer and audit logs |

[Chapter 4](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/) covers when to move from one column to the next.

## The layers in different businesses

The four questions are the same everywhere. What fills each layer changes.

| Business | Record | Reasoning | Connections | Actions |
| --- | --- | --- | --- | --- |
| **Consultancy or agency** | Meetings, proposals, delivered work | Why we scoped and priced each engagement | Partners' networks; similar past projects | Follow-ups, proposal drafts, relationship flags |
| **B2B software** | Deals, usage, tickets | Why we discounted, why we lost | Champions, users, partners | Renewal risk, expansion signals, follow-ups |
| **Community-led product or exchange** | Member questions, incidents, announcements | Why we answered an incident the way we did | Moderators, ambassadors, key members | Triage, drafted replies, incident updates |
| **Service business** | Calls, bookings, invoices, reviews | Why we priced a job; why we declined one | Repeat customers, referrers, suppliers | Missed-call text-backs, reminders, review replies |
| **Ecommerce** | Orders, returns, DMs, reviews | Why we changed a product, price or policy | Repeat buyers, creators, wholesale partners | Order replies, return routing, review responses |

## How to tell which layer is your bottleneck

Answer five questions honestly. The first "no" is where to start.

| # | Question | If no, start with |
| --- | --- | --- |
| 1 | Could someone new tell what happened with any customer in five minutes? | Record ([Chapter 10](https://lowob.com/research/company-brain/10-the-record-layer/)) |
| 2 | Would three people give the same number for last quarter's new business? | Definitions ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)) |
| 3 | Could you find why your last three big decisions were made, without asking? | Reasoning ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)) |
| 4 | Could you name your warmest path into a target organization in a minute? | Connections ([Chapter 14](https://lowob.com/research/company-brain/14-connections/)) |
| 5 | Did every follow-up last week happen on time? | Actions ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)) |

Most teams fail question 1 or 2 first. That's normal, and it's why the record and definitions come before agents.

## Which chapters go deeper on each layer?

Each layer has its own chapter. Governance runs through Part V.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 1: What a company brain is](https://lowob.com/research/company-brain/01-what-a-company-brain-is/) | The overall map |
| Feeds | [Chapter 10: The record layer](https://lowob.com/research/company-brain/10-the-record-layer/) | Record, in depth |
| Feeds | [Chapter 13: Capturing reasoning](https://lowob.com/research/company-brain/13-capturing-reasoning/) | Reasoning, in depth |
| Feeds | [Chapter 14: Connections](https://lowob.com/research/company-brain/14-connections/) | Connections, in depth |
| Feeds | [Chapter 15: The actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/) | Actions, in depth |
| Feeds | [Chapter 20: Human gates](https://lowob.com/research/company-brain/20-human-gates/) | Governance: human gates |

## How will you know the layers are getting stronger?

*Chart: **lowob** RESEARCH.* [Link to this chart](#figure-4)

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Every layer scored 0 to 3 with an owner | Scores are guesses: run the five bottleneck questions with real examples |
| 60 | The weakest layer up by at least one point | You fixed a layer above the bottleneck: go back down |
| 90 | Record and governance at 2 or better | Pause new agents until they are |

## Which approach fits your team?

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [CRM](https://lowob.com/synapse/stack/#dir-crm), [Agent memory](https://lowob.com/synapse/stack/#dir-mem), [Semantic layer](https://lowob.com/synapse/stack/#dir-sem), [Security and governance](https://lowob.com/synapse/stack/#dir-gov) in the **lowob** SYNAPSE directory, and our [2027 picks](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/) |
| **With us** | We run it with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch02-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks seven questions and gives you a starting stack by layer.

## More from **lowob** RESEARCH

* [What is a context graph?](https://lowob.com/research/what-is-a-context-graph/)
* [Semantic layer vs knowledge graph](https://lowob.com/research/semantic-layer-vs-knowledge-graph/)
* [What is a decision record?](https://lowob.com/research/what-is-a-decision-record/)
* [A loop with good context](https://lowob.com/research/a-loop-with-good-context/)

## What the research says, in plain English

Four findings back up the idea that an assistant needs your record, your reasons and your rules. A clever model isn't enough.

**1. AI gives better answers when it can look things up in your own documents.** Researchers found that a model which first searches a set of documents, then answers, is more accurate and more specific than one answering from memory alone. That's the record layer at work. [1]

*What it means for you:* give your assistant a tidy record to search before you worry about which model is smartest.

**2. AI still makes things up, and sounds sure when it does.** A large review of the research found that models regularly produce confident statements that aren't supported by their sources. It's a known, measured problem that shows up often. [2]

*What it means for you:* ask for answers that point back to the email, file or note they came from, so anyone can check them.

**3. The reasons behind decisions are the first thing to go missing.** Studies of how teams record their decisions found that people readily write down *what* was decided and rarely *why*. Capturing the why takes effort at the moment you least have time for it. [3]

*What it means for you:* keep the decision log short enough that someone will actually fill it in. Five fields is plenty.

**4. Know-how travels best when it's built into tools and routines.** Research on how companies pass knowledge from one team to another found it moves most easily when it's part of a tool, a checklist or a routine, and least easily when it lives only in people's heads. [4]

*What it means for you:* turn your best people's habits into written rules and templates the whole team, and the assistant, can follow.

**What we don't know yet.** Most of this research looked at large organizations or lab tests. There's little on how a 10-person firm's record and rules hold up over years. We'll update this chapter as that evidence appears.

## If you already know this:

The layers you can buy (record, actions) are the ones vendors compete on, so their prices fall and their features converge. The layers you can't buy (reasoning, governance) are where your advantage sits, and they're cheap to start: a five-field decision record, a glossary, a permission table and a test set. Keep all four as plain files outside any one vendor. The record and actions layers are the parts you rent; the reasoning layer and the governance wrapper are the core you own ([Chapter 3](https://lowob.com/research/company-brain/03-keep-buy-configure-build/)).

## What we'd do

1. **Score each layer from 0 to 3** for your company today (0 = missing, 3 = working and owned). Most teams land around 2, 0, 1, 1, 0.
2. **Fix the record first** if it's below 2. Nothing above it works without it.
3. **Start the reasoning ritual next week.** Pick your three biggest decisions each week and write the five fields.
4. **Write the permission table** before any agent touches a customer.
5. **Write 10 scored tasks** now, even before you build anything, so you can measure the change.

## Worksheet: the layer scorecard

| Layer | Score (0 to 3) | Where it lives | Owner | One fix this month |
| --- | --- | --- | --- | --- |
| Record |  |  |  |  |
| Reasoning |  |  |  |  |
| Connections |  |  |  |  |
| Actions |  |  |  |  |
| Governance |  |  |  |  |

## Common questions

**What are the layers of an enterprise brain?**
Four layers and a wrapper: record (what happened), reasoning (why), connections (how it relates), actions (what happens next), and governance (definitions, permissions, tests and logs).

**Which layer should we build first?**
The record, because every other layer reads from it. The first module most teams build on top is relationship intelligence, which uses the record and connections ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)).

**What is a context layer?**
The term Gartner and many vendors use for shared, governed meaning that agents can read. In this series it covers the record and connections plus the definitions in the governance wrapper.

**Is the reasoning layer just meeting notes?**
No. Meeting notes are record. Reasoning is the short entry, written by the decision-maker, that says what was decided, on what evidence, what else was considered and what would change it.

**Do we need a knowledge graph?**
Not at first. The CRM's links between contacts, companies and deals are enough for most teams under 50 people. Add a graph when questions about relationships become slow or impossible to answer.

## Next move

Score your five layers with the worksheet above. Then read [Chapter 3: keep, buy, configure or build](https://lowob.com/research/company-brain/03-keep-buy-configure-build/). If you want a second pair of eyes, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch02). It starts with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)Starts with a free one-hour consultation.[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

*Previous: [Chapter 1: What a company brain is](https://lowob.com/research/company-brain/01-what-a-company-brain-is/) · Next: [Chapter 3: Keep, buy, configure or build](https://lowob.com/research/company-brain/03-keep-buy-configure-build/)*

## References

1. Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., Küttler, H., Lewis, M., Yih, W., Rocktäschel, T., Riedel, S., & Kiela, D. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. *Advances in Neural Information Processing Systems, 33*, 9459-9474.
2. Ji, Z., Lee, N., Frieske, R., Yu, T., Su, D., Xu, Y., Ishii, E., Bang, Y. J., Madotto, A., & Fung, P. (2023). Survey of hallucination in natural language generation. *ACM Computing Surveys, 55*(12), Article 248. <https://doi.org/10.1145/3571730>
3. Lee, J. (1997). Design rationale systems: Understanding the issues. *IEEE Expert, 12*(3), 78-85.
4. Argote, L., & Ingram, P. (2000). Knowledge transfer: A basis for competitive advantage in firms. *Organizational Behavior and Human Decision Processes, 82*(1), 150-169.

## Sources

* [Gartner: Lack of semantics causes inaccurate AI agents (May 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)
* [Nasdaq: Atlassian Q4 earnings call highlights (Aug 2026)](https://www.nasdaq.com/articles/atlassian-q4-earnings-call-highlights)
* [VentureBeat: enterprise agent survey (2026)](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
* [Gibson Dunn: EU AI Act Omnibus agreement (May 2026)](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). The four layers of a company brain. **lowob** RESEARCH. Published 2 December 2026, updated 2 December 2026. [https://lowob.com/research/company-brain/02-the-four-layers/](https://lowob.com/research/company-brain/02-the-four-layers/)

BibTeX

```
@online{lowob202602thefourlayers,
  author  = {{lowob SYNAPSE}},
  title   = {The four layers of a company brain: record, reasoning, connections, actions},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/02-the-four-layers/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/02-the-four-layers/#figure-1](https://lowob.com/research/company-brain/02-the-four-layers/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* **4 Dec 2026:** Reframed for Build Your Company Brain in 2027: opening story (Ana's first week), destination line, own-the-core framing.
* **2 Dec 2026:** First published as Chapter 2 of The Company Brain.

[All Research](https://lowob.com/research/#all)

## Content List

1. [Key facts](#key-facts)
2. [Why four layers?](#why-four-layers)
3. [Layer 1: the record. What happened?](#layer-1-the-record-what-happened)
4. [Layer 2: the reasoning. Why did it happen?](#layer-2-the-reasoning-why-did-it-happen)
5. [Layer 3: the connections. How does it relate?](#layer-3-the-connections-how-does-it-relate)
6. [Layer 4: the actions. What happens next?](#layer-4-the-actions-what-happens-next)
7. [The wrapper: governance. Can we trust it?](#the-wrapper-governance-can-we-trust-it)
8. [How the layers work together: one example](#how-the-layers-work-together-one-example)
9. [Where does each layer live? A map by company size](#where-does-each-layer-live-a-map-by-company-size)
10. [The layers in different businesses](#the-layers-in-different-businesses)
11. [How to tell which layer is your bottleneck](#how-to-tell-which-layer-is-your-bottleneck)
12. [Which chapters go deeper on each layer?](#which-chapters-go-deeper-on-each-layer)
13. [How will you know the layers are getting stronger?](#how-will-you-know-the-layers-are-getting-stronger)
14. [Which approach fits your team?](#which-approach-fits-your-team)
15. [More from lowob RESEARCH](#more-from-lowob-research)
16. [What the research says, in plain English](#what-the-research-says-in-plain-english)
17. [If you already know this:](#if-you-already-know-this)
18. [What we'd do](#what-wed-do)
19. [Worksheet: the layer scorecard](#worksheet-the-layer-scorecard)
20. [Common questions](#common-questions)
21. [Next move](#next-move)
22. [References](#references)
23. [Sources](#sources)
24. [How to cite this](#cite-this-heading)
