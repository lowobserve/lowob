# What are the four layers of a company brain?

Source: https://lowob.com/research/company-brain/02-the-four-layers/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: Enterprise brain architecture in four layers: record, reasoning, connections and actions, plus the governance wrapper. Examples, owners and tests.

Record, reasoning, connections and actions: what any AI assistant needs to know about your company before you can trust its answers.

*Updated December 23, 2026 · Next review: June 2027*

Where this is all heading is a company that runs its routine work on its own judgment, and while no company is there yet, this series shows how to build toward it.

Read this first

Have you ever asked an AI tool about a client and got an answer that was confident and wrong?

**In this chapter:** the four things any assistant needs to know about your company, and the one no tool can supply for you.

**You'll leave with:** a score for each of the four, so you know your weakest spot.

You can start here without the earlier chapters. A company brain is what your company knows and how it decides, written down somewhere you own, so any AI tool can read it.

The 60-second version

Enterprise brain architecture comes down to four layers that every company brain needs, whatever the vendor calls them. The record answers "what happened?", the reasoning answers "why?", the connections answer "how does it relate?" and the actions answer "what happens next?" Around them sits a governance wrapper of definitions, permissions, scored tasks and logs that answers "can we trust it?" Many companies have a decent record, almost no reasoning, scattered connections and actions that depend on memory. Vendors sell the record and the actions well, and those are likely to get better and cheaper through 2027. You can't buy your own reasoning or your own governance off the shelf, so those are the core you own. For each layer, this chapter explains what goes in it, where it lives today, who owns it, how it fails, and how to tell whether yours is working.

**Do this first:** **Score each layer from 0 to 3** for your company today (0 = missing, 3 = working and owned). An illustrative result: 2, 0, 1, 1, 0 (the four layers, then governance).

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner said a lack of shared semantics causes inaccurate AI agents and wasted spending, and advised a context layer as core infrastructure | May 2026 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending) |
| Atlassian said its Teamwork Graph of over 200 billion objects and connections can make agents' answers up to 44% more accurate with 48% fewer tokens (vendor-reported) | Aug 2026 | [Nasdaq, Atlassian Q4 call](https://www.nasdaq.com/articles/atlassian-q4-earnings-call-highlights) |
| 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context; 25% run a governed semantic layer (self-selected survey) | Jun 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| EU AI Act high-risk obligations, including logging and human oversight, apply to stand-alone (Annex III) systems from December 2, 2027, under an amendment in force since July 27, 2026 | Jul 2026 | [White & Case](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) |

![The four layers of a company brain and the governance wrapper: record, reasoning, connections, actions.](https://lowob.com/assets/research/company-brain/02-the-four-layers-1.svg)

*Chart: **lowob** RESEARCH.*

## Why four layers?

Here's an illustrative case. Ana starts as an account manager at Fieldline, a 30-person B2B software company, and by Wednesday she's due on a renewal call with one of its larger customers.

Fieldline was well equipped, with a CRM, a notetaker, a help desk, a shared drive and an AI assistant in its workspace that could search all of them. Ana asked the assistant to brief her on the account. It gave her a confident page with the contract value, open tickets, the last three call summaries and a note that the customer was "highly engaged."

What it didn't give her was what she actually needed. It didn't know the customer had been promised a feature by the end of the quarter, because that was said on a call and agreed in a hallway, or that sales and customer success disagreed about whether this account counted as "expansion-ready," because the two teams defined the term differently. It didn't know the customer's new head of operations had been a customer of Fieldline's at her previous company. And it didn't know that Ana wasn't allowed to offer a discount above 10% without the head of sales signing off.

So it filled the gaps. Its "highly engaged" came from ticket volume, which was high because the customer was unhappy.

Those gaps show what the four layers and the wrapper are for. Anyone, person or agent, needs to know what has happened with this customer (the record) and why things were done the way they were (the reasoning), along with who else is involved on both sides and which past account is most like this one (the connections). They also need to know what they're expected to do next (the actions), which numbers they can trust and what they're allowed to promise (the governance).

The difference between Ana and the assistant is that Ana asked a colleague when something was missing, while an agent can fill the gap with a confident guess. In one June 2026 survey, which was self-selected, 57% of enterprises traced at least one confident, wrong agent answer in six months to exactly this: missing or inconsistent business context.

Don't read the layers as a product architecture. They're a checklist for what your company has to know, in a form someone new could use, and it's the same structure as [a personal OS's four layers](https://lowob.com/research/personal-os/02-the-four-layers/), scaled up to a company.

## Layer 1: the record. What happened?

**What goes in it:** everything that happened, with a date and a source, so emails, meeting notes and transcripts, deals and their stages, proposals sent, invoices, support tickets, community messages, contracts and delivered work.

**Where it lives today:** it's spread across the inbox, the calendar, the notetaker, the CRM, the drive, the help desk and the billing system, and each one holds a slice that rarely agrees with the others.

**Who should own it:** whoever owns the CRM or the main system of record, usually an operations or revenue lead, with each tool having a named owner ([Chapter 6](https://lowob.com/research/company-brain/06-owners-and-permissions/)).

**What good looks like:**

- One record per person and per organization, with duplicates merged ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)).
- Meeting notes land against the right contact and deal within a day, without anyone copying them.
- Every record carries a source and a date, so anyone can check it.
- Nothing is silently overwritten. When two sources disagree, the conflict is flagged and a person decides ([supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/)).

**How it fails:**

| Failure | What you see | Fix |
| --- | --- | --- |
| Notes never reach the CRM | Follow-ups depend on memory; the pipeline is always out of date | Connect the notetaker to the CRM, with a person confirming the match ([Chapter 17](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/)) |
| Duplicates | Two people email the same contact in the same week | Merge, and set one owner per contact |
| Stale records | An agent cites a price from last year | Date every record; let old signals decay |
| Missing channels | DMs, WhatsApp or Discord never reach any system | Bring them into one inbox ([Chapter 18](https://lowob.com/research/company-brain/18-community-queue/)) |

**The test:** pick a client at random. Can someone who has never worked on the account tell, in five minutes, what happened in the last 90 days? If not, the record isn't there yet. [Chapter 10](https://lowob.com/research/company-brain/10-the-record-layer/) covers the record layer in full.

## Layer 2: the reasoning. Why did it happen?

**Contents:** the judgment behind your decisions, such as why you priced a deal at that number, why you turned a client down, or why you changed the offer, dropped a channel or chose one vendor over another. It also covers what you expected to happen and what would have changed your mind.

**Today it sits in:** people's heads and meetings, and now and then a debrief that someone wrote and nobody can find.

**Owner:** whoever makes the decision writes the reason. The system's owner makes sure the ritual happens.

**Why it matters most:** if you run a services business, the reasoning is the product, because clients pay for the judgment behind a recommendation and the document it arrives in is packaging. For a product company it's the difference between repeating a good decision and repeating a lucky one. It's also the layer that walks out when people do, since the reason goes with the person who knew it ([what a company brain is](https://lowob.com/research/company-brain/01-what-a-company-brain-is/)).

**Why you can't just buy it:** most tools capture the record well and don't capture the reasoning at all. Some vendors now sell [context graphs](https://lowob.com/research/what-is-a-context-graph/) that log approvals and exceptions, but somebody still has to write down the reason. A brain that only stores documents can tell you what a policy says, but it can't tell you how it was applied last time. That's the gap described in [the enterprise brain is a record, not a mind](https://lowob.com/research/company-brain/13-capturing-reasoning/).

**What a reasoning entry looks like:** it's short, structured and written the same day, using a template with five fields.

| Field | Example |
| --- | --- |
| **Decision** | Propose a smaller first phase to the university client |
| **Evidence** | CFO mentioned a budget freeze on the Nov 12 call (link to notes) |
| **Alternatives considered** | Full program at a discount; delaying to Q2 |
| **What would change this** | Budget confirmed for next fiscal year |
| **Outcome** (added later) | Phase one signed Dec 3; phase two discussion booked for March |

The fourth field, what would change this, is what makes it a decision record and not just a justification. [Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/) gives you a ten-minute ritual for capturing these without turning it into paperwork.

**Quick check:** pick your last three big decisions. Could someone find out why you made each one without having to ask whoever made it?

## Layer 3: the connections. How does it relate?

**What it holds:** the links between things, like which person works at which organization, who in your firm knows them and how well, which deal they're on and which past project is most like it, which customer referred which, and which outcome followed which decision.

**Where you'll find it now:** some of it is in the CRM (contact to company to deal) and some on LinkedIn, but most of it is in people's heads ("oh, I know their CFO from a previous job").

**Who owns it:** each person owns their own contacts. The system owns the merge and the rules.

**Why it matters:** connections turn a list into a map. "We have 4,000 contacts" is a record, whereas "Three of us know someone at this target, and the warmest path is through a former client who moved there in June" is a connection, and that's what helps you win work. It's also why large platforms invest in graphs. Atlassian says its Teamwork Graph of over 200 billion objects and connections can make agents' answers up to 44% more accurate with 48% fewer tokens. Treat vendor numbers with care, especially when the report doesn't say what they were compared with, but the idea makes sense, because an agent that knows how things relate has less to guess.

**Once more than one person shares the map, there are two rules:**

1. **One owner per contact,** so no target hears from two of your people in the same week.
2. **Each person chooses how much of their network others can see.** Visibility needs consent.

**How to test it:** name a target organization and see whether the system can tell you, in under a minute, who in your firm has the warmest path in, and why. [Chapter 14](https://lowob.com/research/company-brain/14-connections/) covers how to build this.

## Layer 4: the actions. What happens next?

**What fills it:** the work that follows from the other three layers, including follow-ups that are due, drafts waiting for review, risk flags (a renewal coming up with no recent contact, or a client who mentioned a competitor), briefs before meetings and your morning priorities.

**Usually found in:** calendars, to-do apps, memory, and CRM tasks that nobody updates.

**Ownership:** each action has a person. Agents can prepare actions; people take the ones that matter.

**What agents should and shouldn't do here:** this is the layer where agents earn their keep, and it's also where they can do the most damage. Here's the recommended default permission table for a small firm.

| Action | Agent alone | Person approves | Person only |
| --- | --- | --- | --- |
| Search memory, prepare a brief | Yes |  |  |
| Draft a message or deliverable | Yes |  |  |
| Send any message |  |  | Yes |
| Set price or scope |  |  | Yes |
| Write a correction or outcome to memory |  | Yes |  |
| Share customer data across accounts |  | Yes |  |

Every agent also gets a stop-and-ask rule: when confidence is low, when sources conflict, or when the request touches price or a relationship, it hands the decision to a named person. [Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/) goes through the actions layer in detail, and [Chapter 20](https://lowob.com/research/company-brain/20-human-gates/) covers how to keep human approval meaningful rather than a rubber stamp.

**A test you can run:** how many of last week's follow-ups happened on time, as a share of the total? If you don't know, the actions layer isn't there.

## The wrapper: governance. Can we trust it?

The four layers hold the knowledge, and the wrapper decides whether anyone should act on it. It has six parts:

| Part | What it is | Chapter |
| --- | --- | --- |
| **Shared definitions** | One meaning for customer, contact, deal, pipeline, outcome, in a form every tool and agent reads | [11](https://lowob.com/research/company-brain/11-shared-definitions/) |
| **Permissions** | What each person and agent can see and do, and when it must stop and ask | [6](https://lowob.com/research/company-brain/06-owners-and-permissions/), [20](https://lowob.com/research/company-brain/20-human-gates/) |
| **Reasoning capture** | The light ritual that fills layer 2 | [13](https://lowob.com/research/company-brain/13-capturing-reasoning/) |
| **Scored tasks** | 20 to 30 real tasks with agreed good answers, re-run before every change | [21](https://lowob.com/research/company-brain/21-scored-tasks/) |
| **Reviewed write-back** | A person approves corrections and outcomes before they enter memory | [20](https://lowob.com/research/company-brain/20-human-gates/) |
| **A model gateway** | Models sit behind one switch, so changing one means re-running tests with no rebuild | [22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) |

Governance is where a small team can get ahead without spending much. Only about a quarter of enterprises in a 2026 survey ran a governed semantic layer, so most of them were running agents without one. A 20-person company can do its own version with a one-page glossary, a one-page permission table and 25 test tasks.

For some companies there's a deadline too, since the EU AI Act's logging and human-oversight obligations for stand-alone high-risk systems apply from December 2, 2027. Most small-company uses won't be classed as high-risk, but customers and partners can ask the same questions in a security review, which are what the agent did, who approved it, and whether you can show them.

## How the layers work together: one example

![One signal traced through record, connections, reasoning, actions and governance.](https://lowob.com/assets/research/company-brain/02-the-four-layers-2.svg)

*Chart: **lowob** RESEARCH.*

Here's an example from a consultancy build, with the details changed.

1. **Record:** a target university announces a new chief people officer. The sweep picks it up from a public source, with a link.
2. **Connections:** the system finds that one partner worked with her at a previous institution, and that the firm delivered a similar program for a comparable university last year.
3. **Reasoning:** the record of that past project includes why the firm proposed a phased start (budget timing at public universities) and what happened (phase two signed six months later).
4. **Actions:** the agent drafts a short congratulatory note in the partner's voice that mentions her published remarks on the topic, and a one-page brief with the comparable project. It scores the signal high on fit and heat and puts it in that partner's morning top three.
5. **Governance:** the draft waits for the partner; the partner edits and sends from their own inbox; the send is logged; the contact's owner is set so no other partner reaches out that week.

Take any one layer away and the result gets worse in a predictable way. Without the record, the signal is missed, and without connections, the note comes from the wrong partner. Without reasoning, the proposal pitches the full program and ignores the budget timing that led to a phased start last time. Without actions, it just sits in a dashboard. And without governance, an agent emails a new executive on her first day with nobody checking.

## Where does each layer live? A map by company size

![Where each layer lives for teams of 5 to 15, 15 to 50 and 50 or more people.](https://lowob.com/assets/research/company-brain/02-the-four-layers-3.svg)

*Chart: **lowob** RESEARCH.*

| Layer | 5 to 15 people | 15 to 50 people | 50+ people |
| --- | --- | --- | --- |
| Record | Workspace + CRM + notetaker | Same, with webhooks between them | Same, plus a warehouse |
| Reasoning | A shared decisions doc, five fields | A decisions table in the memory store | Decision records linked to deals and projects |
| Connections | The CRM's contact-company-deal links | Merged contacts with owners and visibility rules | A graph layer or the platform's own |
| Actions | Scheduled assistant tasks, a private dashboard | Scheduled cloud jobs, a small app with sign-on | An agent platform under your permission table |
| Governance | One glossary, one permission table, 20 tasks | Same, plus a model gateway and cost caps | Same, plus a semantic layer and audit logs |

Treat the head counts as a rough guide, because what should move you to the next column is a specific need, like people needing privacy from each other's data or a contract that asks for an audit trail. [Chapter 4](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/) covers those triggers, and some small teams never need to leave the first column.

## The layers in different businesses

The four questions are the same everywhere, but what fills each layer changes.

| Business | Record | Reasoning | Connections | Actions |
| --- | --- | --- | --- | --- |
| **Consultancy or agency** | Meetings, proposals, delivered work | Why each engagement was scoped and priced | Partners' networks; similar past projects | Follow-ups, proposal drafts, relationship flags |
| **B2B software** | Deals, usage, tickets | Why a deal was discounted, why it was lost | Champions, users, partners | Renewal risk, expansion signals, follow-ups |
| **Community-led product or exchange** | Member questions, incidents, announcements | Why an incident was handled the way it was | Moderators, ambassadors, key members | Triage, drafted replies, incident updates |
| **Service business** | Calls, bookings, invoices, reviews | Why a job was priced; why one was declined | Repeat customers, referrers, suppliers | Missed-call text-backs, reminders, review replies |
| **Ecommerce** | Orders, returns, DMs, reviews | Why a product, price or policy changed | Repeat buyers, creators, wholesale partners | Order replies, return routing, review responses |

## How to tell which layer is your bottleneck

Answer these five questions honestly, and start with the first one you answer "no" to.

| # | Question | If no, start with |
| --- | --- | --- |
| 1 | Could someone new tell what happened with any customer in five minutes? | Record ([Chapter 10](https://lowob.com/research/company-brain/10-the-record-layer/)) |
| 2 | Would three people give the same number for last quarter's new business? | Definitions ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)) |
| 3 | Could you find why your last three big decisions were made, without asking? | Reasoning ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)) |
| 4 | Could you name your warmest path into a target organization in a minute? | Connections ([Chapter 14](https://lowob.com/research/company-brain/14-connections/)) |
| 5 | Did every follow-up last week happen on time? | Actions ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)) |

It's common to get a "no" at question 1 or 2. That's normal, and it's why the record and definitions come before any agents.

## Which chapters go deeper on each layer?

Each layer has a chapter of its own, and governance runs through Part V.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 1: What a company brain is](https://lowob.com/research/company-brain/01-what-a-company-brain-is/) | The overall map |
| Feeds | [Chapter 10: The record layer](https://lowob.com/research/company-brain/10-the-record-layer/) | Record, in depth |
| Feeds | [Chapter 13: Capturing reasoning](https://lowob.com/research/company-brain/13-capturing-reasoning/) | Reasoning, in depth |
| Feeds | [Chapter 14: Connections](https://lowob.com/research/company-brain/14-connections/) | Connections, in depth |
| Feeds | [Chapter 15: The actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/) | Actions, in depth |
| Feeds | [Chapter 20: Human gates](https://lowob.com/research/company-brain/20-human-gates/) | Governance: human gates |

## How will you know the layers are getting stronger?

![What good looks like for the four layers at 30, 60 and 90 days: Day 30: Every layer scored 0 to 3 with an owner; Day 60: The weakest layer up by at least one point; Day 90: Record and governance at 2 or better.](https://lowob.com/assets/research/company-brain/02-the-four-layers-4.svg)

*Chart: **lowob** RESEARCH.*

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Every layer scored 0 to 3 with an owner | Scores are guesses: run the five bottleneck questions with real examples |
| 60 | The weakest layer up by at least one point | You fixed a layer above the bottleneck: go back down |
| 90 | Record and governance at 2 or better | Pause new agents until they are |

## Which approach fits your team?

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [CRM](https://lowob.com/synapse/stack/#dir-crm), [Agent memory](https://lowob.com/synapse/stack/#dir-mem), [Semantic layer](https://lowob.com/synapse/stack/#dir-sem), [Security and governance](https://lowob.com/synapse/stack/#dir-gov) in the **lowob** SYNAPSE directory, and the matching [2027 picks](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch02-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/builder/) asks ten questions and gives you a starting stack by layer.

## More from lowob RESEARCH

- [What is a context graph?](https://lowob.com/research/what-is-a-context-graph/)
- [Semantic layer vs knowledge graph](https://lowob.com/research/semantic-layer-vs-knowledge-graph/)
- [What is a decision record?](https://lowob.com/research/what-is-a-decision-record/)
- [A loop with good context](https://lowob.com/research/a-loop-with-good-context/)

## What the research says, in plain English

There are four findings behind the idea that an assistant needs your record, your reasons and your rules, and that a clever model isn't enough on its own.

**1. AI gives better answers when it can look things up in your own documents.** Researchers found that a model that searches a set of documents first and then answers is more accurate and more specific than one answering from memory alone, which is the record layer at work. [1]

So give your assistant a tidy record to search before you worry about which model is smartest.

**2. AI still makes things up, and sounds sure when it does.** A large review of the research found that models can produce fluent statements that their sources don't support, and that it's a known problem across many kinds of task. [2]

In practice, ask for answers that point back to the email, file or note they came from, so anyone can check them.

**3. The reasons behind decisions often go missing.** Recording why takes effort at the moment you least have time for it, so it often gets skipped. [3]

To get round that, keep the decision log short enough that someone will actually fill it in, and five fields is plenty.

**4. Know-how sits in tools and routines as well as in people.** Research on how companies pass knowledge from one team to another looks at what's held in people, in tools and in the way tasks are done, and at why some of it is hard to move. [4]

For your team, that's a reason to turn your best people's habits into written rules and templates that everyone, the assistant included, can follow.

**What isn't known yet.** Most of this research looked at large organizations or lab tests, and there's little on how a 10-person firm's record and rules hold up over years. This chapter will be updated as that evidence appears.

## If you already know this:

Vendors compete on the layers you can buy (record, actions), so those are likely to get cheaper and more alike. Your advantage sits in the layers you can't buy (reasoning, governance), and they're cheap to start with a five-field decision record, a glossary, a permission table and a test set. Keep those four as plain files outside any one vendor. You rent the tools that hold the record, the connections and the actions, though the data in them stays yours to export, and you own the reasoning layer and the governance wrapper ([Chapter 3](https://lowob.com/research/company-brain/03-keep-buy-configure-build/)).

## What lowob would do

1. **Score each layer from 0 to 3** for your company today (0 = missing, 3 = working and owned). An illustrative result: 2, 0, 1, 1, 0 (the four layers, then governance).
2. **Fix the record first** if it's below 2. Nothing above it works without it.
3. **Start the reasoning ritual next week.** Pick your three biggest decisions each week and write the five fields.
4. **Write the permission table** before any agent touches a customer.
5. **Write your first 10 scored tasks** now, even before you build anything, so you can measure the change. You can build up to the full 20 to 30 later ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)).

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

**Which layer should we build first?** Start with the record, because every other layer reads from it. A good first module on top of it is relationship intelligence, which uses the record and connections ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)).

**What is a context layer?** It's the term Gartner uses for shared, governed meaning that agents can read, and **lowob**'s guide to [the enterprise context layer](https://lowob.com/research/enterprise-context-layer-2027/) covers what goes into one. In this series it covers the record and connections plus the definitions in the governance wrapper.

**Is the reasoning layer just meeting notes?**
No. Meeting notes are record. Reasoning is the short entry, written by the decision-maker, that says what was decided, on what evidence, what else was considered and what would change it.

**Do we need a knowledge graph?** Not at first. For most teams under 50 people, the CRM's links between contacts, companies and deals are enough. Add a graph when questions about relationships get slow or impossible to answer.

## Next move

Score your four layers and the wrapper with the worksheet above, then read [Chapter 3: keep, buy, configure or build](https://lowob.com/research/company-brain/03-keep-buy-configure-build/). If you'd like a second pair of eyes, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch02). It starts with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

*Previous: [Chapter 1: What a company brain is](https://lowob.com/research/company-brain/01-what-a-company-brain-is/) · Next: [Chapter 3: Keep, buy, configure or build](https://lowob.com/research/company-brain/03-keep-buy-configure-build/)*

## References

1. Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., Küttler, H., Lewis, M., Yih, W., Rocktäschel, T., Riedel, S., & Kiela, D. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. *Advances in Neural Information Processing Systems, 33*, 9459-9474.
2. Ji, Z., Lee, N., Frieske, R., Yu, T., Su, D., Xu, Y., Ishii, E., Bang, Y. J., Madotto, A., & Fung, P. (2023). Survey of hallucination in natural language generation. *ACM Computing Surveys, 55*(12), Article 248. [https://doi.org/10.1145/3571730](https://doi.org/10.1145/3571730)
3. Lee, J. (1997). Design rationale systems: Understanding the issues. *IEEE Expert, 12*(3), 78-85.
4. Argote, L., & Ingram, P. (2000). Knowledge transfer: A basis for competitive advantage in firms. *Organizational Behavior and Human Decision Processes, 82*(1), 150-169.

## Sources

- [Gartner: Lack of semantics causes inaccurate AI agents (May 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)
- [Nasdaq: Atlassian Q4 earnings call highlights (Aug 2026)](https://www.nasdaq.com/articles/atlassian-q4-earnings-call-highlights)
- [VentureBeat: enterprise agent survey (2026)](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
- [White & Case: EU AI Omnibus enters into force, amending the AI Act (Jul 2026)](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). The four layers of a company brain. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/02-the-four-layers/](https://lowob.com/research/company-brain/02-the-four-layers/)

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

## Changelog

- December 23, 2026: Marked the enterprise agent survey as self-selected and dated it to June 2026.
- December 23, 2026: Updated the EU AI Act dates to the amendment now in force, matched the Atlassian figures to the earnings call, and narrowed three claims that went further than their sources.
- **Dec 4, 2026:** Reframed for Build Your Company Brain in 2027: new opening story (Ana's first week) and a clearer point on what to own.
- **Dec 2, 2026:** First published as Chapter 2 of The Company Brain.
