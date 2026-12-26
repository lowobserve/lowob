# Semantic Layer vs Knowledge Graph

Source: https://lowob.com/research/semantic-layer-vs-knowledge-graph/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-11
Updated: 2026-12-23
Function: Strategy

> Summary: A semantic layer fixes how business numbers are calculated. A knowledge graph records how things connect. Where each helps AI and which to build first.

A semantic layer fixes how business terms and numbers are calculated, such as revenue, active client or win rate, so every report and agent gets the same answer. A knowledge graph records how things connect, such as which person signed which contract and which proposal replaced which, so a system can follow those links. The semantic layer answers "how much", and the graph answers "how is this related". Both make business meaning explicit, and most commercial teams need the definitions first.

## What the two terms mean

A [semantic layer](https://lowob.com/research/what-is-a-semantic-layer/) is a set of agreed business definitions mapped onto the data underneath. dbt Labs' documentation describes MetricFlow as "a SQL query generation tool designed to streamline metric creation across different data dimensions." It's made up of semantic models, which point at tables, entities, which are the join keys, dimensions, which slice results, and metrics, which are the calculations. Definitions live in YAML, can be committed to version control, and are approved by data and business teams as the "true and only source of information."

A [knowledge graph](https://lowob.com/research/what-is-a-knowledge-graph/) stores the facts themselves as a network. The W3C's RDF 1.1 standard, a 2014 Recommendation, makes the triple the basic unit, which is a subject, a predicate and an object. It also states that identifiers "have global scope", so the same identifier means the same thing wherever it appears. OWL 2, a W3C ontology language, adds "classes, properties, individuals, and data values" with formally defined meaning. A graph can say that a person works at an account, that the account holds a contract, and that the contract superseded an earlier one.

|  | Semantic layer | Knowledge graph |
| --- | --- | --- |
| Main question | How is this number calculated? | How are these things connected? |
| Unit | Metric, dimension, entity | Triple: subject, predicate, object |
| Holds the data? | No; it sits over a warehouse and generates queries | Often yes; the facts are the graph |
| Typical output | A figure, sliced by dimensions | A path, a set of linked records, an explanation |
| Strength | Consistent aggregates across every tool | Multi-step questions across records |
| Standards | Apache Ossie (incubating); vendor formats such as dbt MetricFlow | W3C RDF 1.1 (2014) and OWL 2 (2012) |
| Typical failure | Two metrics with the same name and different logic | Stale or wrong edges that the model follows with confidence |

## Where they overlap, and where they differ

The line is blurrier than it looks. dbt's own documentation says MetricFlow works through YAML files "where a semantic graph links language to data," and calls entities the "edges between semantic models." In other words, a semantic layer is a small graph of tables and joins.

The Sequeda, Allemang and Jacob benchmark shows the overlap from the other side. Its knowledge graph was "a contextual layer incorporating an ontology and mappings" over an insurance company's SQL database, and the data stayed in the database. What the graph added was explicit meaning, such as what a policy is and how a claim relates to it, which is the job a semantic layer does, written in graph form. GPT-4 accuracy rose from 16% to 54%. The authors work at data.world, a data-catalog vendor, so treat it as one domain and one vendor's test. It does suggest explicit meaning beats raw tables, though it only tried the graph form.

The real difference is the kind of question each one is built to answer.

**Semantic layers aggregate.** They're best at "what was net revenue retention in the enterprise segment last quarter", where the answer is a number and the risk is two tools calculating it differently. They rarely store individual facts about individual accounts.

**Knowledge graphs traverse.** They're best at "which open deals depend on a partner whose contract ends this quarter", where the answer is a set of links that no single table holds. The catch is that someone has to keep every edge current. Graphs also depend on [entity resolution](https://lowob.com/research/what-is-a-golden-record/), and if one account appears under three names, the graph has three accounts.

Semantic definitions are moving toward portability. The Apache Ossie proposal describes "a vendor-neutral format for expressing business metrics, dimensions, and their relationships," begun as the Open Semantic Interchange in September 2025 by a coalition including Snowflake, Salesforce and dbt Labs. It's already usable in one place, since dbt v1.12 and later can [define semantic models with Ossie documents](https://lowob.com/research/what-is-a-semantic-layer/) instead of dbt's own YAML. Graphs already have W3C standards, and definitions in an open format survive a change of tool.

## Which to choose

| If your problem is | Start with | Why |
| --- | --- | --- |
| Two dashboards or agents report different revenue | Semantic layer | The fault is in definitions. Connections are fine |
| Agents answer metric questions from raw tables | Semantic layer | Explicit meaning raised accuracy in one benchmark, though that test used a graph |
| Questions need several hops across records | Knowledge graph | The answer is a path through the data |
| Decisions need to be traced to accounts, owners and outcomes | A small knowledge graph | Supersession and links are relationships |
| The same customer appears under several names | Entity resolution first | Neither works on duplicated entities |
| No data team and fewer than 100 staff | Five written definitions | Software can follow once terms are agreed |

If you're about to buy either one, run through this short checklist first:

- **Write the definitions first.** Active client, qualified, won and lost, owner and source, each with an owner.
- **List ten real questions.** Mark each one as "how much" or "how connected", and the split tells you which you need.
- **Name the maintainer.** Without an owner, a graph or a layer goes out of date as the business changes, and nobody notices until an answer is wrong.
- **Ask about export.** Prefer tools that support an open format, such as RDF or Ossie.

## The lowob view

In **lowob**'s enterprise brain loop of store, wiring, record, reasoning and learning, the semantic layer is part of the wiring, sitting between the store and the models and fixing what words mean. It's a good thing to rent, because the standards are converging and the logic should be portable.

The most useful knowledge graph on the commercial line is narrower, linking decisions to the accounts, owners and outcomes they concern. That's the record stage, where decisions supersede rather than overwrite, and outcomes written back become new edges. That graph is worth owning, because it holds the firm's judgment rather than its arithmetic.

The [vector database vs knowledge graph](https://lowob.com/research/vector-database-vs-knowledge-graph/) comparison covers the retrieval side.

## What lowob would do

- **Semantic layers fix calculations.** Use one when the problem is inconsistent numbers.
- **Knowledge graphs fix connections.** Use one when answers depend on following links across records.
- **Both supply explicit meaning.** One benchmark found that adding meaning to the same data, in graph form, lifted GPT-4 accuracy from 16% to 54%.
- **Rent the definitions layer; own the decision graph.** The record of judgment is the part to keep.

## Common questions

### What is the difference between a semantic layer and a knowledge graph?

A semantic layer defines how business metrics and terms are calculated from underlying data. A knowledge graph stores entities and named relationships, so a system can follow connections between them.

### Is a semantic layer a type of knowledge graph?

They overlap. A semantic layer models tables and joins as a small graph, and a graph with an ontology can act as a semantic layer. Each one is built for different questions, though.

### Do AI agents need a semantic layer or a knowledge graph?

If your agents are answering metric questions, they need consistent definitions, which a semantic layer provides. Agents answering relationship questions across records benefit from a graph. In **lowob**'s view most commercial teams should write the definitions first, because a graph built on terms people don't agree on carries the same confusion.

### What is Apache Ossie?

It's an Apache Incubator project that grew from the Open Semantic Interchange, launched in September 2025. The format is a vendor-neutral YAML one for business metrics, dimensions and their relationships.

## Sources and notes

- [dbt Labs documentation, About MetricFlow](https://docs.getdbt.com/docs/build/about-metricflow), accessed November 2026. Vendor documentation.
- [W3C, RDF 1.1 Concepts and Abstract Syntax](https://w3.org/TR/rdf11-concepts/), February 25, 2014, and [W3C, OWL 2 Web Ontology Language Document Overview](https://www.w3.org/TR/owl2-overview/), December 11, 2012. Standards body Recommendations.
- [Apache Incubator, Ossie proposal](https://cwiki.apache.org/confluence/spaces/INCUBATOR/pages/430408796/OssieProposal), last updated June 16, 2026. Project proposal; the specification is at version 0.1 and still changing.
- [Sequeda, Allemang and Jacob, A Benchmark to Understand the Role of Knowledge Graphs on LLM Accuracy for Question Answering on Enterprise SQL Databases](https://arxiv.org/abs/2311.07509), arXiv, November 2023. Preprint by authors at a data-catalog vendor; one insurance domain, GPT-4 only.
- The decision table, checklist and brain-loop placement are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Semantic Layer vs Knowledge Graph. **lowob**. Published November 11, 2026, updated December 23, 2026. [https://lowob.com/research/semantic-layer-vs-knowledge-graph/](https://lowob.com/research/semantic-layer-vs-knowledge-graph/)

BibTeX

```
@online{lowob2026semanticlayervsknowledge,
  author  = {{lowob RESEARCH}},
  title   = {Semantic Layer vs Knowledge Graph},
  organization = {lowob},
  date    = {2026-11-11},
  urldate = {2026-11-11},
  url     = {https://lowob.com/research/semantic-layer-vs-knowledge-graph/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added that dbt can define semantic models in the Apache Ossie format from v1.12.
- December 23, 2026: Removed an unsupported claim that a layer drifts within a quarter, and made clear the accuracy benchmark tested a knowledge graph.
- Nov 11, 2026: First published.

## Next move

Write down ten questions your team asks an assistant or a dashboard each month and mark each one "how much" or "how connected". If most are "how much", write the five core definitions this week and give them an owner.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
