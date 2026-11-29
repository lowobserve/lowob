# What Is a Context Graph? Definition, Diagram and How It Differs From a Knowledge Graph

Source: https://lowob.com/research/what-is-a-context-graph/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-16
Function: Strategy
Research checked: 2026-11-28

> Summary: A context graph links decision traces (rules, exceptions, approvals, precedent) to the people and records involved. Diagram and knowledge graph comparison.

<section id="answer">

**A context graph is a connected record of decision traces: the rules applied, exceptions granted, approvals given and precedents used, each linked to the people, accounts and documents involved.** A system of record shows what's true now. A context graph shows how and why it got that way, so an AI agent can follow how your company actually decides.

</section>

**IN SHORT:** A knowledge graph maps things. A context graph maps decisions about those things, in order, with the approver and the policy attached. Vendors use the term differently, so ask what a product captures (approvals and exceptions, or just activity) before you buy, and remember that the reasons and the expected outcome still need a person to write them down.

## Key facts

| | |
| --- | --- |
| What it is | A graph of decision traces linked to entities (people, accounts, tickets, policies) and time |
| Popularized by | Jaya Gupta and Ashu Garg, Foundation Capital, essay published December 22, 2025 |
| Core unit | A decision trace: policy, exception, approver, precedent, resulting change |
| Built on | Usually a knowledge graph (Glean and Neo4j both describe it this way) |
| Closest research design | Zep's Graphiti, a temporal knowledge graph for agent memory (arXiv, January 20, 2025) |
| What it rarely captures | The argument behind a decision, the expected outcome, the check date |
| Who it's for | Teams with frequent, exception-heavy decisions across many tools |
| Last checked | November 28, 2026 |

## What is a context graph, in plain terms?

It's the record of how decisions got made, stored so a machine can follow it. Your CRM, ERP and HR system are systems of record. They hold the current state: this renewal closed at a 20% discount. What they usually don't hold is the path: policy capped renewals at 10%, the account had a service outage, finance approved an exception, and the rep cited a similar deal from last quarter.

Foundation Capital's essay uses almost exactly that example. In its telling, an agent gathers the incident history, an open escalation and a past exception a VP approved, then routes the request to finance. The CRM keeps only the final 20% and loses the reasoning and the approval trail. The authors call each of those case histories a decision trace. Link enough traces across accounts, approvers, policies and time, and precedent becomes searchable. That linked structure is the context graph.

The essay is careful on one point worth keeping: a context graph is not the model's chain of thought. It's a record of real decisions connected by "why" links, not a transcript of what an AI was thinking.

**If you already know this:** the essay's commercial argument is that agent orchestration tools sit in the execution path, where a decision is committed, so they can capture the trace at the moment it happens. Data warehouses receive data after the fact, through ETL (the batch jobs that copy data between systems), by which point the context is gone.

## What does a context graph look like?

Here's one decision trace and the entities it links to. Nodes are things (an account, a person, a policy). Edges are what happened between them, with a time attached.


```text
                    [Policy: renewal discount cap 10%]
                                 ^
                                 | applied, exception granted
                                 |
 [Account: Acme] --renewal--> [Decision: 20% discount, 2026-03-14] --approved by--> [Person: VP Finance]
        |                         |            |
        | had                     | cites      | changed
        v                         v            v
 [Incident: outage, Feb]   [Precedent: Beta Co   [CRM field: discount = 20%]
                            renewal, Q4 2025]
```

*Illustrative example. Acme, Beta Co and the dates are made up.*

A knowledge graph would hold the bottom row: Acme, the incident, the CRM field. The context graph adds the middle: the decision node, which policy it broke, who signed off and which earlier case it leaned on. Six months later, when an agent drafts the next renewal for a similar account, it can find this trace and see both the precedent and the conditions that justified it.

## Context graph vs knowledge graph: what's the difference?

A knowledge graph answers "what exists and how is it related?" A context graph answers "what happened, in what order, and why?" Google made knowledge graphs mainstream in May 2012, when it launched its Knowledge Graph with more than 500 million objects and 3.5 billion facts, under the slogan "things, not strings." Context graphs are the next layer: decisions, not just things.

| | Knowledge graph | Context graph |
| --- | --- | --- |
| Question it answers | What exists, and how is it related? | What happened, why, and what did we decide last time? |
| Nodes | Entities: people, products, accounts, documents | Entities plus actions and decisions |
| Edges | Stable relationships ("works at", "bought") | Events in time ("approved", "cited", "overrode") |
| Time | Often a snapshot; may be versioned | Central: order and timing are the point |
| Typical source | Master data, documents, schemas, ontologies | App activity, approvals, tickets, agent run logs |
| Who writes it | Data teams, curated or extracted | Mostly captured as work happens |
| Main risk | Stale or wrong facts | Superseded precedent treated as current |
| Example query | Which accounts use product X? | Which discounts over 10% were approved, by whom, and why? |

Neo4j frames the three layers as a progression: a graph tells you what's connected, a knowledge graph tells you what the connections mean, and a context graph tells you what matters right now for a given task. Glean puts it more sharply: in its design, the nodes of a context graph are actions, and it sits on a knowledge graph because raw activity is too noisy to interpret on its own. For more on the base layer, see our guide to [what a knowledge graph is](https://lowob.com/research/what-is-a-knowledge-graph/).

## How do vendors define a context graph?

Differently, and the differences matter when you're buying. Here's how each source uses the term.

| Source and date | Type | How it defines a context graph | What it emphasizes |
| --- | --- | --- | --- |
| Foundation Capital (Gupta and Garg), December 22, 2025 | Investor essay | Decision traces accumulated and linked across entities and time, so precedent is searchable | Exceptions, approvals, precedent |
| Arize, January 8, 2026 | Vendor (observability) | Adopts Foundation Capital's framing; treats agent traces as durable business records, not throwaway debug logs | Keeping and analyzing agent run logs |
| Glean, February 5, 2026 | Vendor (enterprise search) | Entities (people, documents, tickets, systems) linked to timed sequences of actions, built on its knowledge graph | How work actually gets done: common paths and next steps |
| IBM Think, May 6, 2026 | Vendor explainer | A form of knowledge graph that selects and arranges what goes into an LLM's prompt at inference time | Assembling context for one model call |
| Neo4j, September 15, 2026 | Vendor (graph database) | The relevant context for a task, drawing on knowledge, conversation history and decision traces | Three kinds of agent memory |
| Zep paper, January 20, 2025 | Vendor research | Does not use the term; describes a temporally aware knowledge graph for agent memory | Facts that change over time, with history kept |

Two things stand out. First, IBM's version is much narrower: a prompt-assembly structure, not a company-wide decision record. Second, Glean's version is about aggregated behavior (who did what, in which apps, in what order), which is useful but is not the same as recording why an exception was approved. None of these claims has been independently tested that we know of, and most products capture actions more reliably than outcomes.

## Is a context graph the same as a decision record?

No. A context graph captures part of a decision automatically. A decision record holds the parts only a person can supply. Here's the split, field by field.

| Decision record field | What a typical context graph trace captures |
| --- | --- |
| Decision | Captured, as the action taken |
| Reason | Partly: the policy and precedent cited, not the argument |
| Owner and approver | Captured where the approval happened in a connected tool |
| Status (current or superseded) | Rarely; traces are events, not states |
| Expected outcome | Not captured |
| Falsifier (the measure, threshold, date and observer that would prove it wrong) | Not captured |
| Check date | Not captured |
| Supersedes | Sometimes, in temporal designs such as Zep's |
| Outcome written back | Possible, where results flow back from the CRM |

The gap that bites is status. If last year's pricing exception was later reversed, but the trace still sits in the graph unmarked, an agent may cite it as precedent. Temporal designs help: Zep's paper describes a graph that keeps history and tracks when relationships change, rather than overwriting. But someone still has to mark the old precedent as superseded. See [what a decision record is](https://lowob.com/research/what-is-a-decision-record/) for the full field list.

## When is a context graph worth building?

When decisions are frequent, exception-heavy and spread across many tools and people. That's where precedent gets lost and agents most need it. Use this checklist.

- [ ] You make the same kind of decision (discounts, refunds, credit limits, escalations) at least weekly.
- [ ] Exceptions are common, and the reasons live in calls, chat or people's heads.
- [ ] More than one team or tool is involved in each decision.
- [ ] You plan to let agents draft or make these decisions.
- [ ] Someone will own marking precedent as superseded.

If you tick fewer than three, start with a structured decision log in a shared table. It captures the same fields, costs nothing and tells you whether the traces are worth automating. If you tick all five, a context graph product is worth a pilot.

## How do you evaluate a context graph vendor?

Ask what it captures, not what it's called. Five questions:

1. **Does it capture approvals and exceptions, or only activity?** "Who edited which doc" is activity. "Who approved a 20% discount against a 10% policy" is a decision.
2. **Can it record why?** Look for a place to attach the reason, not just the event.
3. **How does it handle superseded precedent?** Ask to see a reversed decision and how an agent sees it.
4. **Where do the traces live, and can you export them?** Arize argues for open formats in a data lake; ask every vendor.
5. **What permissions apply?** A trace that cites a confidential deal is itself confidential.

For a full question set to send vendors, use our [enterprise brain RFP guide](https://lowob.com/research/enterprise-brain-rfp-guide/).

## What we'd do

1. List the three decisions your team makes most often that involve an exception or an approval.
2. For one of them, write down the last five cases: what was decided, who approved it, which policy, which precedent, and why.
3. Count how many of those reasons you could only get by asking a person. That's the gap a context graph would close.
4. Start a shared decision log with those fields, plus status, expected outcome and check date.
5. After a month, decide: if the log is busy and agents need it, pilot a context graph product against the five questions above.

## Common questions

**What is a context graph in AI?**
A connected record of decision traces (the rules applied, exceptions granted, approvals given and precedents used) linked to the people, accounts and documents involved. It lets an AI agent see how your company has handled similar cases before, not just what your records say today.

**What is the difference between a context graph and a knowledge graph?**
A knowledge graph stores things and how they relate: this customer bought this product. A context graph adds what happened and why: who approved the exception, under which policy, citing which earlier case. Glean and Neo4j both build the context graph on top of a knowledge graph.

**What are decision traces?**
Records of how one specific case was handled: the policy applied, any exception, the precedent relied on, who approved it and what changed as a result. Foundation Capital's essay describes the context graph as what you get when those traces pile up and get linked.

**Who coined the term context graph?**
The term was popularized by Jaya Gupta and Ashu Garg of Foundation Capital in a December 2025 essay. Other vendors now use it in their own ways; IBM, for example, uses it more narrowly for the structure that assembles an LLM's prompt.

**Is a context graph the same as a decision record?**
No. Traces capture part of a decision record automatically, usually the action, policy, approver and precedent. A full decision record also holds the reason, expected outcome, the test that would prove it wrong and a check date, which exist only if a person writes them down.

**Do I need a graph database to build a context graph?**
Not to start. The value is in capturing approvals and exceptions with links to the records involved. A small team can do that in a structured table; a graph database earns its place when the volume of linked decisions makes tables hard to query.

**Is a context graph worth it for a small company?**
Usually not as a first step. It pays off where decisions are frequent, exception-heavy and spread across many tools and people. Under that bar, a decision log in a shared table gets you most of the benefit.

**Is a context graph the same as agent memory?**
It's one form of it. Neo4j describes a context graph as memory for an agent that combines enterprise knowledge, conversation history and decision traces. The decision part, who approved what under which rule, is what sets it apart from a plain memory store.

## Next move

Write down your last five discount or refund exceptions this week, with approver, policy and reason. Then read [the enterprise brain is a record, not a mind](https://lowob.com/research/the-enterprise-brain-is-a-record-not-a-mind/) and, if you're heading to vendors, take the [enterprise brain RFP guide](https://lowob.com/research/enterprise-brain-rfp-guide/) with you.

## Changelog

- 2026-11-28: Added a decision-trace diagram, a context graph vs knowledge graph table, IBM's and Neo4j's September 2026 definitions, an evaluation checklist and vendor questions; expanded the FAQ; linked the hub and RFP guide.
- 2026-11-28: Edited and fact-checked before launch: verified all vendor definitions and dates; corrected the Foundation Capital essay date to December 22, 2025 and its example to match the essay; added an eighth FAQ on agent memory; shortened the description; added an SVG diagram and visual direction.
- 2026-11-16: First published.

## Sources

- [Foundation Capital (Gupta and Garg): AI's trillion-dollar opportunity: context graphs, Dec 22, 2025](https://foundationcapital.com/context-graphs-ais-trillion-dollar-opportunity/)
- [Glean: How do you build a context graph?, Feb 5, 2026](https://www.glean.com/blog/how-do-you-build-a-context-graph)
- [Arize: How context graphs turn agent traces into durable business assets, Jan 8, 2026](https://arize.com/blog/how-context-graphs-turn-agent-traces-into-durable-business-assets/)
- [Neo4j: Graphs, knowledge graphs and context graphs: which one do you need?, Sep 15, 2026](https://neo4j.com/blog/agentic-ai/context-graph-vs-knowledge-graph/)
- [IBM Think: What is a context graph?, May 6, 2026](https://www.ibm.com/think/topics/context-graph)
- [Rasmussen et al.: Zep, a temporal knowledge graph architecture for agent memory (arXiv, Jan 20, 2025)](https://arxiv.org/abs/2501.13956)
- [Google: Introducing the Knowledge Graph: things, not strings, May 16, 2012](https://blog.google/products/search/introducing-knowledge-graph-things-not/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
