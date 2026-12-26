# What Is a Context Graph? vs Knowledge Graph, Defined

Source: https://lowob.com/research/what-is-a-context-graph/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Strategy

> Summary: A context graph links decision traces (exceptions, approvals, precedent) to the records involved. How it differs from a knowledge graph and when to build one.

**A context graph is a connected record of decision traces: the policy applied, the exception granted, who approved it and which earlier case it leaned on, each linked to the people, accounts and documents involved. Foundation Capital popularized the term in a [December 22, 2025 essay](https://foundationcapital.com/context-graphs-ais-trillion-dollar-opportunity/) built on one example, a 20% renewal discount granted against a 10% cap. A system of record shows that the discount is 20%. A context graph shows how it got there, so an AI agent can follow how your company actually decides.**

**IN SHORT:** A knowledge graph maps things and how they relate, while a context graph maps the decisions made about those things, in order, with the approver and the policy attached. By September 15, 2026, Glean, Arize, Workato, IBM, Neo4j and Gartner had all published on the idea, and the vendors' definitions differ. Before you buy, ask what a product captures (approvals and exceptions, or only activity). You'll still need a person to write down the reason behind a decision, the outcome you expect and the date you'll check.

## Key facts

| Fact | Detail |
| --- | --- |
| What it is | A graph of decision traces linked to entities (people, accounts, tickets, policies) and to time |
| Popularized by | Jaya Gupta and Ashu Garg, Foundation Capital, essay posted December 22, 2025 ([Foundation Capital](https://foundationcapital.com/context-graphs-ais-trillion-dollar-opportunity/)) |
| Core unit | A decision trace: the exceptions, overrides, precedents and cross-system context behind one decision |
| Built on | Usually a knowledge graph: Glean builds it on one, and Neo4j presents it as the layer after one ([Glean](https://www.glean.com/blog/how-do-you-build-a-context-graph), [Neo4j](https://neo4j.com/blog/agentic-ai/context-graph-vs-knowledge-graph/)) |
| Analyst coverage | Gartner research note, September 15, 2026; its public summary gives no definition and no figures ([Gartner](https://www.gartner.com/en/documents/8384981)) |
| Skeptic view | Verdantix calls the step from knowledge graphs "incremental rather than transformational" and says enterprise implementations "remain immature" ([Verdantix](https://www.verdantix.com/expertise/blog/context-graphs--transformational-architecture-or-familiar-ai-hype)) |
| Closest research design | Zep's Graphiti, a temporally aware knowledge graph for agent memory (arXiv, January 20, 2025); the paper doesn't use the term ([arXiv](https://arxiv.org/abs/2501.13956)) |
| What a typical trace leaves out | The argument behind a decision, the expected outcome, the check date |
| Who it's for | Teams with frequent, exception-heavy decisions spread across many tools and people |
| Last checked | December 13, 2026 |

## What is a context graph?

A context graph is the record of how decisions got made, stored so a machine can follow it. Your CRM, ERP and HR system are systems of record, which means they hold the current state. A [system of record](https://lowob.com/research/what-is-a-system-of-record/) can tell you a renewal closed at a 20% discount, but it usually can't tell you the path that got it there. In this case, policy capped renewal discounts at 10%, the account had a run of outages, Finance approved an exception, and the request leaned on a similar deal a VP signed off earlier.

Foundation Capital's essay, by Jaya Gupta and Ashu Garg, calls each of those case histories a **decision trace**: the exceptions, overrides, precedents and cross-system context behind one decision ([Foundation Capital, December 22, 2025](https://foundationcapital.com/context-graphs-ais-trillion-dollar-opportunity/)). The authors separate two kinds of company knowledge. Rules say what should happen in general, and traces record what happened in a specific case. Stitch enough traces together across entities and time and precedent becomes searchable, and that accumulated structure is the context graph.

The essay is careful on one point that's easy to lose. In the authors' words, a context graph is "not 'the model's chain-of-thought.'" It records real decisions and the links between them, while a transcript of what an AI was thinking would be a different artifact, and much less useful as precedent.

If you already know the basics, the commercial argument is the interesting part. The essay says systems of record such as Salesforce store current state and can't replay the state of the world at the moment a decision was made. Data warehouses receive data after the fact, through ETL (extract, transform, load: the batch jobs that copy data between systems), so they sit in the read path. Orchestration-layer startups sit in the execution path, where a decision is committed, and can capture the context at that moment. That's the authors' investment thesis, and it's worth reading as one.

## What does a context graph look like?

Drawn out, a context graph is boxes for things (a policy, a person, a ticket) and arrows for what happened between them. This is Foundation Capital's own example, laid out as a single decision trace.

![The CRM records only the 20% discount; the trace records the path. Diagram of Foundation Capital's renewal example: a 20% discount against a 10% cap, three SEV-1 incidents, a Zendesk escalation, a VP-approved precedent and Finance's approval.](https://lowob.com/assets/research/batch-c/what-is-a-context-graph-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Foundation Capital, "AI's trillion-dollar opportunity: context graphs," December 22, 2025; layout by* ***lowob***.

In the essay, a renewal agent proposes a 20% discount. Policy caps renewal discounts at 10% unless a service-impact exception is approved. The agent pulls three SEV-1 incidents from PagerDuty, an open escalation in Zendesk and a past renewal thread where a VP approved a similar exception, then routes the request to Finance, which approves. The CRM ends up holding one fact: "20% discount" ([Foundation Capital](https://foundationcapital.com/context-graphs-ais-trillion-dollar-opportunity/)).

**Worked example (illustrative).** The essay gives percentages, not a deal size, so assume a $100,000 renewal. At the 10% cap, the discount is $10,000 and the customer pays $90,000. At 20%, the discount is $20,000, double what policy allows, and the customer pays $80,000. The exception is worth $20,000 − $10,000 = $10,000. The CRM shows $80,000 and 20%. Six months later, when an agent drafts the next renewal for a similar account, the CRM alone would tell it that 20% is a price this company gives, while the trace tells it that 20% was an exception, tied to three SEV-1 incidents, with Finance's approval on file. Those are very different instructions for a $10,000 decision.

A knowledge graph would already hold most of the bottom row, which is the account, the incidents, the ticket and the CRM field. What the context graph adds is the decision node and its links to the policy it broke, the person who signed off, and the earlier case it leaned on.

## Context graph vs knowledge graph: what's the difference?

A [knowledge graph](https://lowob.com/research/what-is-a-knowledge-graph/) answers "what exists, and how is it related?" while a context graph answers "what happened, in what order, and why?" Google launched its Knowledge Graph on May 16, 2012, when Amit Singhal announced it with more than 500 million objects and more than 3.5 billion facts and relationships, under the line "things, not strings" ([Google](https://blog.google/products/search/introducing-knowledge-graph-things-not/)). Context graphs put decisions on top of those things.

|  | Knowledge graph | Context graph |
| --- | --- | --- |
| Question it answers | What exists, and how is it related? | What happened, why, and what did the company decide last time? |
| Nodes | Entities: people, products, accounts, documents | Entities plus actions and decisions |
| Edges | Stable relationships ("works at", "bought") | Events in time ("approved", "cited", "overrode") |
| Time | Often a snapshot; may be versioned | Central: order and timing are the point |
| Typical source | Master data, documents, schemas, ontologies | App activity, approvals, tickets, agent run logs |
| Who writes it | Data teams, curated or extracted | Mostly captured as work happens |
| Main risk | Stale or wrong facts | Superseded precedent treated as current |
| Example query | Which accounts use product X? | Which discounts over 10% were approved, by whom, and why? |

Neo4j frames the layers as a progression ([Neo4j, September 15, 2026](https://neo4j.com/blog/agentic-ai/context-graph-vs-knowledge-graph/)). A graph shows what's connected, and a knowledge graph adds meaning through taxonomies and ontologies (formal vocabularies of types and relationships). A context graph then supplies the right information for a task or decision at the right moment.

Glean is more specific about the build ([Glean, February 5, 2026](https://www.glean.com/blog/how-do-you-build-a-context-graph)). In its design, the nodes of a context graph are actions, and edges carry causality or correlation with a probability attached. It sits on a unified knowledge graph because raw activity is too noisy to read on its own. That base layer depends on knowing that two records are the same thing, and Glean describes resolving "ACME Inc" and "ACME" as one customer as a step in building its knowledge graph. That's entity resolution, covered in [what is a golden record](https://lowob.com/research/what-is-a-golden-record/). If your customer records don't agree, a context graph built on them will link decisions to the wrong account.

If you're choosing between a knowledge graph and a semantic layer for the base, see [semantic layer vs knowledge graph](https://lowob.com/research/semantic-layer-vs-knowledge-graph/) and [what is a semantic layer](https://lowob.com/research/what-is-a-semantic-layer/).

## What is an enterprise context graph?

An enterprise context graph is one scoped to a whole company's tools and decisions, as opposed to one agent's working memory. Workato uses the phrase directly, and in an April 13, 2026 post Miles Buckley writes that Workato "functions as an enterprise context graph" for its customers ([Workato](https://www.workato.com/the-connector/enterprise-context-graph-explained/)). Workato describes it as a capability of its integration platform, with no separate product and no copy of the content stored inside Workato. It maps three things: knowledge sources (documents, tickets, email, Slack, wikis), activity and relationships, and approval structures.

The same post relays a Publicis Sapient case to show why this is hard, where one customer definition was held in 27 places and updated by 36 programs, with four true systems of record. That's third-party data as Workato tells it, and this page couldn't check it at Publicis Sapient's own source. A context graph that links decisions to whichever copy it found first inherits that mess.

Glean's version is enterprise-wide too, built from activity across apps. Gartner's September 15, 2026 note, "Context Graphs Ground AI Agents With Enterprise Knowledge," by Afraz Jaffri and Andrés García-Rodeja, is aimed at data and analytics leaders. Its public summary says they can use context graphs to improve agents' decisions and reduce risk ([Gartner](https://www.gartner.com/en/documents/8384981)). The summary gives no definition and no figures, and the full note wasn't read for this page.

## What is a relational knowledge graph, and how does it relate?

A relational knowledge graph is a different term from a different vendor, and it isn't a context graph. RelationalAI's documentation defines it as a database that stores knowledge as base relations (the facts you load) and derived relations (facts computed from rules) ([RelationalAI legacy docs](https://rel.relational.ai/rel/concepts/relational-knowledge-graphs)). The emphasis is on modeling and reasoning over the knowledge layer with relational tables, and nothing in that definition is about decision traces.

The page that defines it carries a legacy notice pointing to newer documentation, and its footer reads © 2020-2025. This page didn't confirm whether RelationalAI still uses "relational knowledge graph" as its product term. If you came here searching for it, think of it as one way to build the knowledge layer that a context graph would sit on.

## How do vendors and analysts define a context graph?

Vendors and analysts define it differently, and the differences matter when you're buying. Within nine months of the Foundation Capital essay, an observability vendor, an enterprise search vendor, an integration platform, IBM, a graph database company and two analyst firms had all published their own take.

![The term spread in the nine months after Foundation Capital's essay. Timeline from Google's 2012 Knowledge Graph and Zep's 2025 paper to Foundation Capital in December 2025, then Arize, Verdantix, Glean, Workato, IBM, Neo4j and Gartner in 2026.](https://lowob.com/assets/research/batch-c/what-is-a-context-graph-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: publishers' own pages and arXiv 2501.13956, read December 13, 2026*

| Source and date | Type | What it centers on | Scope |
| --- | --- | --- | --- |
| [Foundation Capital](https://foundationcapital.com/context-graphs-ais-trillion-dollar-opportunity/) (Gupta and Garg), December 22, 2025 | Investor essay | Decision traces: exceptions, approvals, precedent | Company-wide decision record |
| [Arize](https://arize.com/blog/how-context-graphs-turn-agent-traces-into-durable-business-assets/) (Jason Lopatecki), January 8, 2026 | Vendor, observability | Agent run traces | Durable records of agent work |
| [Verdantix](https://www.verdantix.com/expertise/blog/context-graphs--transformational-architecture-or-familiar-ai-hype) (Aleksander Milligan), January 13, 2026 | Analyst firm | Knowledge graph plus provenance, time, authorizations and exceptions | Incremental extension |
| [Glean](https://www.glean.com/blog/how-do-you-build-a-context-graph) (David Huynh, Pradeep Vaghela, with Julie Mills), February 5, 2026 | Vendor, enterprise search | Actions across apps | Aggregated work patterns |
| [Workato](https://www.workato.com/the-connector/enterprise-context-graph-explained/) (Miles Buckley), April 13, 2026 | Vendor, integration | Connections across systems and approvals | Integration-layer map |
| [IBM Think](https://www.ibm.com/think/topics/context-graph) (Joshua Noble), May 6, 2026 | Vendor explainer | Context nodes for one model call | Prompt assembly |
| [Neo4j](https://neo4j.com/blog/agentic-ai/context-graph-vs-knowledge-graph/) (Nathan Barney), September 15, 2026 | Vendor, graph database | Knowledge, conversation history and decision traces | Agent memory |
| [Gartner](https://www.gartner.com/en/documents/8384981) (Afraz Jaffri, Andrés García-Rodeja), September 15, 2026 | Analyst firm | Grounding agents in enterprise knowledge | Public summary gives no definition |

It helps to read the table by scope. Arize adopts Foundation Capital's thesis and treats agent traces as durable business records instead of throwaway telemetry, and it says customers want those traces written back to their own data lakes in standard, interoperable formats. If you already collect agent traces, [LLM observability for multi-step agents](https://lowob.com/research/llm-observability-multi-step-agents/) covers what goes in one.

IBM's version is much narrower. It calls a context graph a form of knowledge graph that structures information for an LLM's context window, as a pre-processing and orchestration layer that decides what the model sees at inference time. Its nodes include documents, chunks, entities, tool results and past interactions, and it supports multi-hop retrieval (following several links to reach an answer) and ranking by recency and source reliability. IBM names GraphRAG as the related approach. What IBM describes is prompt assembly for one call, while Foundation Capital is describing a company-wide decision record.

Glean's version is about aggregated behavior, meaning who did what, in which apps, in what order. It captures actions such as view, edit, comment, approve, escalate and resolve, and counts a pattern only if it appears across at least k users and n traces, though Glean doesn't publish the values of k or n. Behavior patterns are useful, but knowing the common path through an approval is a different thing from knowing why one exception was granted.

**What the research shows.** The only measured results found near this topic come from Zep's January 20, 2025 paper on Graphiti, a "temporally-aware knowledge graph engine" for agent memory that keeps historical relationships ([arXiv 2501.13956](https://arxiv.org/abs/2501.13956)). On the Deep Memory Retrieval (DMR) benchmark it scored 94.8% against MemGPT's 93.4%, a gap of 1.4 points. The abstract also reports LongMemEval accuracy improvements of up to 18.5% and response latency down 90% against baselines. The paper doesn't use the term "context graph", and those are the authors' own results. No independent test of any vendor's context graph claims turned up for this page.

## Is a context graph the same as a decision record or agent memory?

It's not the same as a decision record, and it's partly the same as agent memory. A context graph captures part of a decision automatically, while a [decision record](https://lowob.com/research/what-is-a-decision-record/) holds the parts only a person can supply. Here's the split, field by field, as **lowob** assesses it from the vendor descriptions above.

![Traces miss 3 of 9 decision-record fields in this assessment. Two fields are captured, four partly or sometimes, and three not at all: expected outcome, falsifier and check date.](https://lowob.com/assets/research/batch-c/what-is-a-context-graph-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *analysis of Foundation Capital, Glean, Neo4j and Zep descriptions, December 13, 2026*

| Decision record field | What a typical context-graph trace captures |
| --- | --- |
| Decision | Captured, as the action taken |
| Reason | Partly: the policy and precedent cited, without the argument |
| Owner and approver | Captured where the approval happened in a connected tool |
| Status (current or superseded) | Rarely; traces are events, with no states |
| Expected outcome | Not captured |
| Falsifier (the measure, threshold, date and observer that would prove it wrong) | Not captured |
| Check date | Not captured |
| Supersedes | Sometimes, in temporal designs such as Zep's |
| Outcome written back | Possible, where results flow back from the CRM |

The gap that causes trouble is status. Say last year's pricing exception was later reversed, but the trace still sits in the graph unmarked. An agent may cite it as precedent. Temporal designs help, and Zep's paper describes a graph that keeps historical relationships, while Verdantix lists temporal validity among the things context graphs add. Someone still has to mark the old precedent as superseded, though, which is the rule set out in [supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/). If you want to get the reasoning itself onto the record, start with [capturing reasoning](https://lowob.com/research/company-brain/13-capturing-reasoning/).

On agent memory, Neo4j describes a context graph as memory for an agent that combines enterprise knowledge, conversation history and decision traces ([Neo4j](https://neo4j.com/blog/agentic-ai/context-graph-vs-knowledge-graph/)), which makes it one form of agent memory. The decision traces, who approved what under which rule, are the part a plain memory store of past chats doesn't have.

## Is the context graph new, or a rebrand?

The context graph is partly new and partly a rebrand, and the answer depends on which definition you're holding. Verdantix's Aleksander Milligan, writing January 13, 2026, says context graphs build on knowledge graphs by adding a contextual dimension, often as quadruples or reified relationships (a fourth field, or a relationship turned into a node, so a fact can carry its own metadata). That dimension holds provenance, temporal validity, authorizations and exceptions. The firm calls the difference from knowledge graphs incremental rather than transformational, describes context graphs as a transitional technology, and says enterprise implementations "remain immature", mostly pilots ([Verdantix](https://www.verdantix.com/expertise/blog/context-graphs--transformational-architecture-or-familiar-ai-hype)). It names Neo4j, Precisely, TigerGraph and the open-source TrustGraph as exploring the idea, but gives no statistics.

Foundation Capital's case is that the new part is commercial. Its essay puts capture at commit time, in the execution path, which is a place most data tools don't sit. Much of the storage side already existed: Google's Knowledge Graph is from 2012, and Zep's temporal graph for agent memory came out eleven months before the essay.

**lowob**'s view sits closer to Verdantix on the technology and closer to Foundation Capital on the problem. The graph structure is familiar, but systematically keeping the exception, the approver and the precedent at the moment of decision is a job that, as the essay argues, systems of record weren't built to do. Gartner's summary describes the use (grounding agents and reducing risk) without settling the definition.

## When is a context graph worth building?

A context graph is worth building when decisions are frequent, exception-heavy and spread across many tools and people, because that's where precedent gets lost and where agents most need it. If you're a small team that makes a handful of exceptions a quarter and can ask the person who approved them, it's a poor fit. Here's **lowob**'s checklist:

- [ ] You make the same kind of decision (discounts, refunds, credit limits, escalations) at least weekly.
- [ ] Exceptions are common, and the reasons live in calls, chat or people's heads.
- [ ] More than one team or tool is involved in each decision.
- [ ] You plan to let agents draft or make these decisions.
- [ ] Someone will own marking precedent as superseded.

If you tick four or fewer, start with a structured decision log in a shared table. It captures the same fields, adds no software cost and tells you whether the traces are worth automating. If you tick all five, a context graph product is worth a pilot, and a graph database makes sense once the volume of linked decisions makes a table hard to query.

## How do you evaluate a context graph vendor?

Ask what it captures. Seven published definitions disagree on scope, so the name alone tells you little, and these six questions cover what matters.

1. Does it capture approvals and exceptions, or only activity? "Who edited which doc" is activity. "Who approved a 20% discount against a 10% policy" is a decision.
2. Can it record why? Look for a place to attach the reason next to the event.
3. How does it handle superseded precedent? Ask to see a reversed decision and how an agent sees it.
4. Where do the traces live, and can you export them? Arize says customers want traces written back to their data lakes in standard formats, and it's worth asking every vendor the same question.
5. What permissions apply? A trace that cites a confidential deal is itself confidential. Verdantix lists authorizations as part of what a context graph has to carry.
6. Which entities does it resolve, and how? If "ACME Inc" and "ACME" stay separate, precedent splits across two accounts.

For a full question set to send vendors, use the [enterprise brain RFP guide](https://lowob.com/research/enterprise-brain-rfp-guide/).

## What lowob would do

1. List the three decisions your team makes most often that involve an exception or an approval.
2. For one of them, write down the last five cases: what was decided, who approved it, which policy, which precedent, and why.
3. Count how many of those reasons you could only get by asking a person. That count is the gap a written decision log would close, because a trace on its own won't hold the argument.
4. Start a shared decision log with those fields, plus status, expected outcome and check date.
5. Give it a month, then decide. If the log is busy and agents need it, pilot a context graph product against the six questions above.

## Common questions

### What is a context graph?

A context graph is a connected record of decision traces (the policy applied, the exception granted, the approver and the precedent used) linked to the people, accounts and documents involved. It lets an AI agent see how your company handled similar cases before, as well as what your records say today.

### What is a context graph in AI?

In AI, a context graph is the same idea applied to agents. Foundation Capital describes it as the record agents need to follow precedent, while IBM uses the term more narrowly, for the structure that decides what goes into a model's prompt at inference time.

### What is the difference between a context graph and a knowledge graph?

A knowledge graph stores things and how they relate, such as this customer bought this product. A context graph adds what happened and why, so you can see who approved the exception, under which policy, citing which earlier case. Glean builds its context graph on a knowledge graph, and Neo4j presents the context graph as the layer after one.

### What is an enterprise context graph?

It's a context graph that spans a whole company's tools and approvals. Workato says its integration platform "functions as an enterprise context graph" by mapping knowledge sources, activity and approval structures, without storing the content itself.

### What is a relational knowledge graph?

It's RelationalAI's term for a database that stores knowledge as base relations and derived relations. It describes a way to build the knowledge layer and has nothing to do with decision traces, and the page that defines it is marked legacy.

### What are decision traces?

Decision traces are records of how one specific case was handled, meaning the exceptions, overrides, precedents and cross-system context behind it. Foundation Capital's essay describes the context graph as what you get when those traces accumulate and get linked across entities and time.

### Who coined the term context graph?

No source this page found says who coined it. Jaya Gupta and Ashu Garg of Foundation Capital popularized it in their December 22, 2025 essay, and Arize and Workato both cite them.

### Is a context graph the same as a decision record?

No. Traces capture part of a decision record automatically, usually the action, policy, approver and precedent. A full decision record also holds the reason, the expected outcome, the test that would prove it wrong and a check date, which exist only if a person writes them down.

### Is a context graph the same as agent memory?

It's one form of it. Neo4j describes a context graph as agent memory that combines enterprise knowledge, conversation history and decision traces, and it's the decision traces that set it apart from a store of past conversations.

### Do you need a graph database to build a context graph?

You don't need one to start. The value is in capturing approvals and exceptions with links to the records involved, and a small team can do that in a structured table. Look at a graph database when the volume of linked decisions makes tables hard to query.

## Next move

This week, write down your last five discount or refund exceptions with the approver, the policy and the reason. If you're heading to vendors, take the [enterprise brain RFP guide](https://lowob.com/research/enterprise-brain-rfp-guide/) with you.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batchc-bc-04) · [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batchc-bc-04)

[Book a free one-hour consultation](https://lowob.com/contact/?offer=read&source=batchc-bc-04) to talk through where your decisions live and whether a context graph is worth it yet.

## Sources

- [Foundation Capital (Jaya Gupta, Ashu Garg): AI's trillion-dollar opportunity: context graphs, December 22, 2025](https://foundationcapital.com/context-graphs-ais-trillion-dollar-opportunity/)
- [Arize (Jason Lopatecki): How context graphs turn agent traces into durable business assets, January 8, 2026](https://arize.com/blog/how-context-graphs-turn-agent-traces-into-durable-business-assets/)
- [Verdantix (Aleksander Milligan): Context graphs, transformational architecture or familiar AI hype?, January 13, 2026](https://www.verdantix.com/expertise/blog/context-graphs--transformational-architecture-or-familiar-ai-hype)
- [Glean (David Huynh, Pradeep Vaghela, with Julie Mills): How do you build a context graph?, February 5, 2026](https://www.glean.com/blog/how-do-you-build-a-context-graph)
- [Workato (Miles Buckley): Enterprise context graph explained, April 13, 2026](https://www.workato.com/the-connector/enterprise-context-graph-explained/)
- [IBM Think (Joshua Noble): What is a context graph?, May 6, 2026](https://www.ibm.com/think/topics/context-graph)
- [Neo4j (Nathan Barney): Graphs, knowledge graphs, and context graphs: which one do you need?, September 15, 2026](https://neo4j.com/blog/agentic-ai/context-graph-vs-knowledge-graph/)
- [Gartner (Afraz Jaffri, Andrés García-Rodeja): Context Graphs Ground AI Agents With Enterprise Knowledge, September 15, 2026 (summary)](https://www.gartner.com/en/documents/8384981)
- [Rasmussen et al.: Zep, a temporal knowledge graph architecture for agent memory, arXiv 2501.13956, January 20, 2025](https://arxiv.org/abs/2501.13956)
- [RelationalAI: Relational knowledge graphs (legacy documentation)](https://rel.relational.ai/rel/concepts/relational-knowledge-graphs)
- [Google (Amit Singhal): Introducing the Knowledge Graph, May 16, 2012](https://blog.google/products/search/introducing-knowledge-graph-things-not/)

*Last checked December 13, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Context Graph? vs Knowledge Graph, Defined. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-a-context-graph/](https://lowob.com/research/what-is-a-context-graph/)

BibTeX

```
@online{lowob2026whatisacontextgraph,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Context Graph? vs Knowledge Graph, Defined},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/what-is-a-context-graph/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the last step of the exercise, which credited a context graph with capturing reasons it leaves out, and removed a sum built on third-party figures that couldn't be checked.
- December 13, 2026: Rebuilt around the questions people search. Added sections on enterprise context graphs (Workato), relational knowledge graphs (RelationalAI), Gartner's September 15, 2026 note and Verdantix's skeptical view, and a section on whether the idea is new. Replaced the made-up diagram with Foundation Capital's own renewal example, including the three SEV-1 incidents and the Zendesk escalation. Added a timeline chart, a field-coverage chart, a worked example, Zep's benchmark results and authors for every source. Softened the Zep claim to what the abstract states. Changed the "who coined" answer to "popularized". Added a sixth vendor question on entity resolution and two FAQs. Re-checked every source on December 13, 2026.
- November 28, 2026: Added a decision-trace diagram, a context graph vs knowledge graph table, IBM's May 2026 and Neo4j's September 2026 definitions, an evaluation checklist and vendor questions; expanded the FAQ; linked the hub and RFP guide. (Corrected December 13, 2026: this entry originally dated both definitions September 2026.)
- November 28, 2026: Edited and fact-checked before launch: corrected the Foundation Capital essay date to December 22, 2025 and its example to match the essay; added an FAQ on agent memory.
- November 16, 2026: First published.
