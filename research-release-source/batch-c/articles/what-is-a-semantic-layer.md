---
id: "BC-07"
title: "What Is a Semantic Layer? Examples, Tools and AI Use"
slug: "what-is-a-semantic-layer"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "rebuild"
datePublished: "2026-05-21"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/what-is-a-semantic-layer/"
primary_section: "Intelligence"
search_query: "semantic layer"
secondary_queries: ["what is a semantic layer", "what is the best tool for building a semantic layer?", "semantic layer for ai & bi", "semantic layer ai", "semantic layer for ai agents", "semantic layer how it works", "best semantic layer tools", "what is semantic layer"]
seo_title: "What Is a Semantic Layer? Examples, Tools and AI Use"
meta_description: "A semantic layer defines each metric once for every dashboard and AI agent. dbt and Cube examples, MCP access for agents, Apache Ossie, and where to start."
aeo_question: "What is a semantic layer and why do AI agents need one?"
ai_summary: "A semantic layer is one agreed set of business definitions and metric calculations between your data and the dashboards, spreadsheets and AI agents that query it, so every tool asks for a metric by name and gets the same answer. In a November 2023 benchmark, GPT-4 answered 16% of enterprise questions correctly against raw SQL tables and 54% over a knowledge graph of the same data. The dbt Semantic Layer (MetricFlow) and Cube are two options, and both offer MCP servers for agents as of December 13, 2026. Start with five written definitions with owners; add software once several tools query the same warehouse."
social_description: "GPT-4 got 16% of enterprise questions right on raw tables and 54% with business meaning attached. What a semantic layer is, dbt and Cube examples, and how agents use one."
visual_alt: "GPT-4 scored 54% over a knowledge graph and 16% on raw SQL tables. Bar chart of enterprise questions answered correctly in a November 2023 benchmark: direct SQL 16%, knowledge graph of the same data 54%."
robots: "index,follow"
language: "en-US"
reading_time: "13-minute read"
pillar: "Intelligence"
charts: ["/assets/research/batch-c/what-is-a-semantic-layer-1.svg", "/assets/research/batch-c/what-is-a-semantic-layer-2.svg"]
related_services: ["lowob SYNAPSE", "lowob READ"]
cta_source: "batchc-bc-07"
---

# What is a semantic layer? Examples, tools and how AI agents use one

*By [Chris Wells](https://lowob.com/about/#chris) · Published May 21, 2026 · Updated December 13, 2026 · 13-minute read · Intelligence*

<section id="answer">

**A semantic layer is one agreed set of business definitions and metric calculations that sits between your data and everything that asks it questions: dashboards, spreadsheets and AI agents. Each tool asks for "revenue" by name instead of writing its own SQL, so the same question gets the same answer. One piece of evidence for why this matters to AI is a benchmark submitted November 13, 2023, in which GPT-4 answered 16% of enterprise questions correctly against raw SQL tables and 54% when the same data carried its business meaning in a knowledge graph.**

</section>

**IN SHORT:** In **lowob**'s view, most wrong numbers in a pipeline meeting are definition errors. Two people, or two agents, mean different things by "won" or "active," and the arithmetic underneath is fine. A semantic layer writes the meaning down once and makes every tool read it. Five written definitions with owners will carry a small team a long way. Software such as the dbt Semantic Layer or Cube earns its place once several tools and agents query the same warehouse, and both now let agents reach their definitions through MCP servers.

## Key facts

| Fact | Detail |
|---|---|
| What it is | Shared business definitions and metric logic between your data and the tools that query it |
| Core parts | Entities, dimensions, metrics, written definitions, owners |
| Two tools covered here | dbt Semantic Layer, powered by MetricFlow (Apache 2.0) ([dbt](https://docs.getdbt.com/docs/build/about-metricflow)); Cube ([Cube](https://docs.cube.dev/docs/data-modeling/overview.md)) |
| AI accuracy evidence | GPT-4, zero-shot: 16% correct on direct SQL vs 54% over a knowledge graph of the same insurance-domain database, November 2023 ([arXiv](https://arxiv.org/abs/2311.07509v1)) |
| Agent access | dbt MCP server with Semantic Layer tools on local and remote servers ([dbt](https://docs.getdbt.com/docs/dbt-ai/mcp-available-tools)); Cube hosted MCP server on all plans ([Cube](https://docs.cube.dev/docs/integrations/mcp-server)), both checked December 13, 2026 |
| Open standard | Open Semantic Interchange (OSI), launched September 2025, v0.1 spec January 2026, renamed Apache Ossie ([Apache proposal](https://cwiki.apache.org/confluence/spaces/INCUBATOR/pages/430408796/OssieProposal)) |
| dbt and Ossie | dbt v1.12+ can define semantic models with Ossie documents as an alternative to dbt YAML ([dbt](https://docs.getdbt.com/docs/build/about-metricflow)) |
| Ownership | Fivetran and dbt Labs completed their merger on June 1, 2026 ([Fivetran](https://www.fivetran.com/press/fivetran-dbt-labs-complete-merger-to-create-the-data-infrastructure-for-trusted-ai-agents)) |
| Where to start | Five written definitions, each with an owner |

Choosing software already? The side-by-side is in [semantic layer tools compared](/research/semantic-layer-tools-compared/).

## What is a semantic layer, in simple terms?

It's the place where each business term gets one meaning that every report and agent shares. "Net revenue retention" gets one formula. "Active customer" gets one test with a date window. "Region" gets one fixed list. Dashboards, spreadsheets and AI assistants all read from that one place instead of each carrying its own version.

The word "semantic" just means "about meaning." Your data warehouse (the central database where a company copies its CRM, billing and product data for analysis, such as Snowflake or BigQuery) stores rows and columns. It doesn't know that a row in `orders` with a status of 4 is a won deal, or that revenue should exclude refunds. Someone has to write that down. Without a semantic layer, every analyst and every tool writes it down separately, in its own SQL (the query language most databases speak), and the versions drift.

The layer itself can be as plain as a shared document or as formal as code that a query engine compiles into SQL. Both count. What makes it a semantic layer is that there is one copy and everything uses it.

Who this is NOT for: a ten-person firm with one CRM and no warehouse. Software would be overkill there; the five written definitions further down this page are enough, and the firm can stop there.

## What are the parts of a semantic layer?

Five parts, whether you write them in a document or in YAML:

| Part | What it fixes | Commercial example |
|---|---|---|
| Entity | What a thing is, and how its records join to other records | An account is the parent company, with subsidiaries rolled up |
| Dimension | How results are sliced and filtered | Region, segment, source, quarter |
| Metric | How a number is calculated | Net revenue retention, on a stated formula |
| Definition | What a term means in words | "Qualified" means budget, owner and timeline confirmed |
| Owner | Who can change it | Head of revenue operations |

The first three map directly onto software. In dbt's MetricFlow, entities are the join keys, dimensions are the attributes you group by, and metrics are the calculations ([dbt](https://docs.getdbt.com/docs/build/about-metricflow)). In Cube, the same ideas appear as cubes, dimensions and measures ([Cube](https://docs.cube.dev/docs/data-modeling/overview.md)). Definitions and owners are the parts software can't supply. They come from people agreeing.

For the fluent reader, the distinction that matters is between the **semantic model** (the files that describe entities, dimensions and metrics over a table) and the **query engine** that turns a request for a metric into SQL. MetricFlow is the engine behind the dbt Semantic Layer. It builds a semantic graph from your models and generates SQL, constructing joins from entity key types so that it avoids fan-out and chasm joins, the two classic ways a join double-counts rows ([dbt](https://docs.getdbt.com/docs/build/about-metricflow)). Cube runs its own engine. If two tools share a model but use different engines, you can still get different answers, so the engine is part of the decision.

## How does a semantic layer work?

A tool asks the layer for a metric by name, the layer works out the SQL, and the warehouse runs it. The tool never writes SQL against the raw tables.

![Data sources (CRM, billing, product data, support) flow through a semantic layer that defines entities, dimensions, metrics and owners, out to BI dashboards, spreadsheets, AI agents over MCP and embedded apps. Revenue is defined once in the middle.](/research/what-is-a-semantic-layer/lowob-semantic-layer.svg)
*Diagram: **lowob** RESEARCH*

Step by step, a request moves like this:

1. A dashboard or agent asks for a metric, such as `order_total`, grouped by a dimension such as order date, with any filters.
2. The engine looks up how that metric is defined and which entities connect the tables involved.
3. It generates SQL, with the joins it has worked out, and sends it to the warehouse.
4. The result comes back to the tool, calculated the same way it would be for any other tool.

Without the middle box, each consumer on the right writes its own SQL against the warehouse. That's where "the dashboard says $4.1 million and the agent says $3.8 million" comes from (illustrative figures). Neither query is wrong as SQL. They just encode different rules.

MetricFlow works with dbt 1.6 and later and supports Snowflake, BigQuery, Databricks, Redshift and Postgres (Postgres on dbt v1 only), per dbt's docs checked December 13, 2026 ([dbt](https://docs.getdbt.com/docs/build/about-metricflow)).

## Why do AI agents need a semantic layer?

Because agents translate words into queries, and business words are ambiguous. Ask an agent for "revenue last quarter" and it has to choose: booked or recognized, gross or net, with the subsidiary or without. With no written definition, it chooses silently. Two agents can choose differently and both answer with full confidence.

The evidence most often cited is a benchmark by Juan Sequeda, Dean Allemang and Bryon Jacob, submitted to arXiv on November 13, 2023 ([arXiv](https://arxiv.org/abs/2311.07509v1)). They asked GPT-4, with zero-shot prompts (no worked examples in the prompt), to answer business questions over an enterprise SQL database in the insurance domain. Querying the SQL tables directly, it answered 16% correctly. Querying a knowledge graph representation of the same database, built from an ontology (a formal description of the business concepts) and mappings to the tables, it answered 54% correctly.

![GPT-4 scored 54% over a knowledge graph and 16% on raw SQL tables. Bar chart of enterprise insurance questions answered correctly in a November 2023 benchmark, zero-shot GPT-4: direct SQL 16%, knowledge graph of the same data 54%.](/assets/research/batch-c/what-is-a-semantic-layer-1.svg)
*Chart: **lowob** RESEARCH. Source: Sequeda, Allemang, Jacob, arXiv:2311.07509v1, November 13, 2023*

What that looks like at a hundred questions (illustrative arithmetic on the paper's rates): 16 correct answers against raw tables, 54 with business meaning attached. That's 38 more correct answers per hundred, and 54 ÷ 16 = 3.4 times the accuracy.

Read it with two limits in mind. It tested a 2023 model, and it tested a knowledge graph rather than a metrics layer like dbt's or Cube's. So the percentages don't describe what a current model scores against your warehouse. The direction is the part that carries over: when the meaning of the data sits in the data layer, the model has far less to guess. That's the same job a semantic layer does for metrics, and both dbt and Cube now offer agent access to theirs, covered below.

## What does a dbt semantic layer example look like?

In dbt, you describe a semantic model on top of an existing dbt model in YAML. This is a shortened version of the example in dbt's MetricFlow docs, checked December 13, 2026:

```yaml
models:
  - name: orders
    semantic_model:
      enabled: true
      name: orders_semantic_model
    agg_time_dimension: ordered_at
    columns:
      - name: order_id
        entity:
          type: primary
          name: order_id
      - name: customer_id
        entity:
          type: foreign
          name: customer
      - name: ordered_at
        granularity: day
        dimension:
          type: time
          label: "Order Date"
    metrics:
      - name: order_total
        type: simple
        agg: sum
        expr: order_total
      - name: total_customers
        type: simple
        agg: count_distinct
        expr: customer_id
```

What each part does:

- **Entities** (`order_id` as primary, `customer` as foreign) are join keys. MetricFlow uses them to find the path between tables.
- **Dimensions** (`ordered_at`, at day granularity) are how you slice the metric. Here, by order date.
- **Metrics** are the numbers. `order_total` is a sum and `total_customers` is a distinct count.

dbt supports five metric types in v1.12 and later: simple, ratio, derived, cumulative and conversion ([dbt](https://docs.getdbt.com/docs/build/about-metricflow)). A ratio metric is defined once on top of simple ones. In dbt's full example, a ratio called `food_revenue_per_customer` sits at the top level of the file, outside the model, so any model's metrics can feed it.

Two newer facts change how this looks in 2027 planning. From dbt v1.12, you can define semantic models with Apache Ossie documents instead of dbt YAML, which matters if you want definitions that another vendor's tools can read. And dbt Labs completed its merger with Fivetran on June 1, 2026; the combined company is initially called "Fivetran + dbt Labs," with George Fraser as CEO and Tristan Handy as President ([Fivetran](https://www.fivetran.com/press/fivetran-dbt-labs-complete-merger-to-create-the-data-infrastructure-for-trusted-ai-agents)). MetricFlow remains Apache 2.0 and is developed and maintained by dbt Labs, per dbt's docs. The same announcement says the dbt Fusion engine is being open-sourced as dbt Core v2.0, in alpha, under Apache 2.0.

## What does a Cube example look like?

Cube organizes the model around "cubes," each usually mapped to one table, holding measures and dimensions. Views sit on top and choose what people and tools can query. This follows the current example in Cube's data modeling docs, checked December 13, 2026:

```yaml
cubes:
  - name: users
    sql_table: users

    dimensions:
      - name: id
        sql: id
        type: number
        primary_key: true

      - name: city
        sql: city
        type: string

    measures:
      - name: count
        type: count
```

The pieces, as Cube's docs describe them ([Cube](https://docs.cube.dev/docs/data-modeling/overview.md)):

- **Cubes** map to tables through `sql_table` and hold the business logic.
- **Measures** are aggregations. `count` counts users.
- **Dimensions** are attributes you group and filter by. `id` is the primary key and `city` is a string.
- **Joins**, such as `many_to_one`, are declared between cubes. Cube adds the join to the SQL automatically when a query uses members of both cubes.
- **Views** sit on top of cubes and decide which members are exposed. This is where you control what an agent can see.

You can write the model in YAML or JavaScript. By convention, cubes go in `model/cubes` and views in `model/views`.

Here are the two side by side, from each vendor's docs as checked December 13, 2026:

| | dbt Semantic Layer | Cube |
|---|---|---|
| Where definitions live | YAML in your dbt project, or Ossie documents (v1.12+) | YAML or JavaScript model files |
| Building blocks | Semantic models, entities, dimensions, metrics | Cubes, measures, dimensions, joins, views |
| Query engine | MetricFlow (Apache 2.0) | Cube's own engine |
| Agent access | dbt MCP server, local and remote; Semantic Layer API access depends on plan | Hosted MCP server, OAuth or API key, all plans |
| **lowob**'s read on fit | Teams that already model in dbt | Teams that embed analytics or serve many apps and agents from one model |

The last row is a judgment, and the reason is simple. If your transformations already live in dbt, adding semantic models there keeps definitions next to the code that builds the tables. If you're serving many front ends, Cube's views give you one place to scope what each consumer sees. For more vendors and pricing, see [semantic layer tools compared](/research/semantic-layer-tools-compared/).

## How do AI agents query a semantic layer through MCP?

Through an MCP server that the semantic layer vendor runs. MCP, the [Model Context Protocol](/research/what-is-the-model-context-protocol/), is a standard way for AI assistants to discover and call outside tools. A semantic layer with an MCP server lets an agent ask "what metrics exist?" and "give me order total by month" and get the governed answer, without writing SQL.

**dbt.** dbt's MCP server exposes Semantic Layer tools on both its local and remote servers ([dbt](https://docs.getdbt.com/docs/dbt-ai/mcp-available-tools), checked December 13, 2026):

| Tool | What it does |
|---|---|
| `list_metrics` | Lists all defined metrics |
| `list_saved_queries` | Lists saved queries |
| `get_dimensions` | Shows what a metric can be sliced by |
| `get_entities` | Shows what a metric can be joined by |
| `get_dimension_values` | Returns the allowed values of a dimension |
| `query_metrics` | Runs a metric query with filters and grouping |
| `get_metrics_compiled_sql` | Shows the SQL without running it |

dbt's docs say access to the Semantic Layer API depends on your plan. This page couldn't confirm which plans include it, so check with dbt before you design around it. The server's other tool groups split by location: dbt commands and Codegen run on the local server only, while SQL, Discovery, Admin API, dbt LSP, Product Docs and server metadata tools are on both.

**Cube.** Cube runs a hosted MCP endpoint at `https://cubecloud.dev/mcp` ([Cube](https://docs.cube.dev/docs/integrations/mcp-server), checked December 13, 2026). People sign in with OAuth (Authorization Code with PKCE), and backends can use an API key. Cube's docs list Claude, ChatGPT, Codex and Cursor (through mcp-remote), plus Microsoft 365 Copilot in preview, where you contact Cube support. It's available on all plans for users with the Viewer role or higher. Workbooks need Explorer, and the tools that edit the data model are limited to Admin and Developer roles by default.

The tool list goes well beyond reading. Alongside `searchDataModel` and `runQuery`, it includes a `chat` tool, tools for workbooks, reports, folders and dashboards (including `publishDashboard`), data model edit and commit tools, and pre-aggregation tools. Admins can switch tools off under Admin, then MCP Server. Cube says a change reaches each client with its next access token, within 24 hours.

One detail in Cube's docs deserves a careful read. The `chat` tool is annotated as read-only, but the agent behind it can create reports and organize folders, and those folder actions skip the client's confirmation prompts. Turning off `runQuery` won't stop that agent from querying data. To close that path you have to disable `chat` itself. So give agents the narrowest role that answers their questions, and switch off write tools until someone needs them.

## What is Apache Ossie (the Open Semantic Interchange)?

Apache Ossie is an open, YAML-based specification for describing semantic models, so a metric defined once can be read by tools from different vendors. It started as the Open Semantic Interchange (OSI) in September 2025 and was renamed when it moved toward the Apache Software Foundation ([Apache proposal](https://cwiki.apache.org/confluence/spaces/INCUBATOR/pages/430408796/OssieProposal)).

![OSI shipped a v0.1 spec in January 2026, four months after launch. Timeline: OSI launched September 2025, repository opened November 2025, v0.1 spec January 2026, proposal updated June 16, 2026, Apache Ossie reported July 15, 2026.](/assets/research/batch-c/what-is-a-semantic-layer-2.svg)
*Chart: **lowob** RESEARCH. Source: Apache Ossie proposal; TechTarget, September 23, 2025; IT Brief, July 15, 2026; dbt MetricFlow docs*

The Apache proposal page, last updated June 16, 2026, sets out the history: OSI launched in September 2025, the project repository opened in November 2025, and OSI v0.1 was released in January 2026 under the Apache 2.0 license. The project was renamed Ossie because the OSI name is already used elsewhere, for example by the Open Source Initiative. The proposal names JB Onofré as champion and an initial project committee (PPMC) drawn from Snowflake, Salesforce, dbt Labs and Dremio.

Who is behind it comes from press reports. TechTarget reported on September 23, 2025 that a consortium including Snowflake, as a co-leader, and Salesforce was launching OSI, naming Snowflake, Salesforce, Alation, Atlan, Cube, dbt Labs, Mistral AI, Sigma and ThoughtSpot among participants ([TechTarget](https://www.techtarget.com/searchdatamanagement/news/366631576/New-consortium-to-aid-AI-by-standardizing-semantic-modeling)). IT Brief reported on July 15, 2026 that OSI is now Apache Ossie (Incubating), that the specification itself didn't change with the name, and that it counted 17 founding partners and more than 50 organizations. It named backers including Databricks, Salesforce, Oracle, dbt Labs, Informatica, Collibra, Qlik and BlackRock, and code contributors from Snowflake, Salesforce, Databricks, dbt Labs, RelationalAI, GoodData and Honeydew ([IT Brief](https://itbrief.co.uk/story/apache-ossie-joins-incubator-to-standardise-metrics)). Neither source read for this page gives the exact date Ossie entered the Apache Incubator.

**lowob**'s view: Ossie doesn't change what a team should do this quarter. Its value is insurance. If you write definitions in a format that more than one vendor reads, switching tools later costs less, and dbt v1.12+ already accepts Ossie documents. A team that has no definitions yet gains nothing from a standard format for them.

## Do you need semantic layer software, or will written definitions do?

Start with written definitions. A document can settle the terms people argue about faster than a software project can:

| Term | Typical disagreement | Write down |
|---|---|---|
| Active client | Bought this year, or engaged this quarter? | One test, with a date window |
| Qualified | Any meeting, or budget and owner confirmed? | The criteria, in order |
| Won and lost | Signed, invoiced or paid? Lost, or stalled? | The event that changes the stage |
| Owner | Who sourced it, or who manages it now? | One named person per account |
| Source | Free text, or a fixed list? | The list, and who can add to it |

Put them in one document. Give each one an owner. Point every agent and every report at that document in its instructions or description. In **lowob**'s view, for a firm of 20 to 500 people that covers most commercial questions before you buy anything.

**Worked example (illustrative).** A 60-person firm has a CRM, a billing tool and two AI assistants that answer pipeline questions. One assistant counts a deal as won at contract signature, the other at first invoice. In a quarter where 12 deals are signed and 9 are invoiced, one assistant reports 12 wins and the other reports 9. The gap is 12 - 9 = 3 deals, a quarter of the signed total. Writing "won = contract countersigned, dated at countersignature" and pasting it into both assistants' instructions fixes it the same afternoon. No software needed.

Software becomes worth it when three things are true at once: your data sits in a warehouse, more than one tool or agent queries it, and the same metrics show up in more than one place. Past that point, definitions kept in prose drift away from the SQL that actually runs, and you want them in code that every tool reads. That's the job of the dbt Semantic Layer, Cube and the others in [semantic layer tools compared](/research/semantic-layer-tools-compared/). If your problem is that the same customer appears three times across systems, fix that first with a [golden record](/research/what-is-a-golden-record/), because a metric is only as good as the entity it counts.

## Is a semantic layer the same as a knowledge graph?

They overlap, and they solve different problems. A semantic layer fixes how metrics are calculated from tables: what "revenue" sums and how tables join. A [knowledge graph](/research/what-is-a-knowledge-graph/) models entities and the relationships between them more broadly, such as which company owns which subsidiary, who reports to whom, or which product replaced which. The 2023 benchmark above tested a knowledge graph, which is why its numbers shouldn't be read as a metrics-layer result.

Many teams end up with both: a semantic layer for numbers and a graph for relationships and context. The longer comparison is in [semantic layer vs knowledge graph](/research/semantic-layer-vs-knowledge-graph/). If you're weighing retrieval options for agents, see [vector database vs knowledge graph](/research/vector-database-vs-knowledge-graph/), and for the record of decisions and events that agents also need, [what is a context graph](/research/what-is-a-context-graph/). The [semantic and context layer](/synapse/stack/semantic-and-context-layer/) page of the **lowob** SYNAPSE stack builder shows where each piece sits.

## What **lowob** would do

1. List the five terms people argue about most in your pipeline and revenue meetings.
2. Write one definition for each, with a date window and a named owner.
3. Paste the definitions into every AI assistant's instructions and every dashboard's description.
4. Ask two assistants the same question and check that they now agree. If they don't, the definition is still ambiguous.
5. If you have a warehouse and dbt, define your top three metrics in MetricFlow and connect the dbt MCP server to one assistant. Confirm your plan includes Semantic Layer API access first.
6. If you embed analytics or serve many apps, trial Cube with views scoped to what agents should see, and decide on day one whether `chat` stays on.
7. Write new definitions in a format that more than one tool reads, such as Ossie documents in dbt v1.12+, if switching vendors later is a real possibility.

## Common questions

### What is a semantic layer in simple terms?
A single agreed set of business definitions and metric calculations that every report, dashboard and AI agent uses, so the same question returns the same answer no matter who or what asks it.

### How does a semantic layer work?
A tool asks for a metric by name, with dimensions and filters. The layer's engine looks up the definition, works out the joins from the entities, generates SQL and runs it on the warehouse. The tool never writes its own SQL against the raw tables.

### What is the best tool for building a semantic layer?
It depends on where your data work already lives. The dbt Semantic Layer fits teams already modeling in dbt; Cube fits teams serving many apps and agents through views. The full comparison is in [semantic layer tools compared](/research/semantic-layer-tools-compared/).

### What is a semantic layer for AI and BI?
The same layer serves both. BI dashboards and AI agents query the same metric definitions, so a chart and an agent's answer to "revenue last quarter" match. Agents usually connect through an MCP server.

### Why do AI agents need a semantic layer?
Agents turn words into queries. Without fixed definitions, an agent silently picks one meaning of a term like revenue or active customer, so two agents can report different numbers for the same question.

### Does a semantic layer improve AI accuracy?
One benchmark suggests business context helps. In a 2023 benchmark, GPT-4 answered enterprise questions correctly 16% of the time against raw SQL tables and 54% of the time when the data carried its meaning in a knowledge graph. That was a 2023 model and a knowledge graph, so treat the numbers as direction.

### How do AI agents access a semantic layer?
Through MCP servers, where the vendor offers one. dbt's MCP server offers tools such as `list_metrics` and `query_metrics` on local and remote servers. Cube's hosted MCP server connects assistants such as Claude and ChatGPT over OAuth on all Cube plans, as of December 13, 2026.

### What is the Open Semantic Interchange (OSI)?
An initiative launched in September 2025, which TechTarget reported as a consortium including Snowflake, Salesforce, dbt Labs, Cube and others, to standardize how semantic models are defined. It released a v0.1 spec in January 2026 and was renamed Apache Ossie. IT Brief reported more than 50 supporting organizations in July 2026.

### Do small companies need semantic layer software?
Usually not at first. Five written definitions, each with an owner and read by every agent and report, cover most commercial questions. Add software when you have a warehouse and several tools asking the same questions.

### Is a semantic layer the same as a knowledge graph?
They overlap but do different jobs. A semantic layer fixes how metrics are calculated from tables. A knowledge graph models things and the relationships between them more broadly. Many teams end up with both.

## Next move

Write your five definitions this week and paste them into every assistant your team uses. When you're ready for software, start with [semantic layer tools compared](/research/semantic-layer-tools-compared/), and read [semantic layer vs knowledge graph](/research/semantic-layer-vs-knowledge-graph/) before you buy either.

[Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batchc-bc-07) to connect your warehouse, definitions and AI assistants so they give one answer, or [Book **lowob** READ](/contact/?offer=read&source=batchc-bc-07) for a one-hour look at which metrics to define first. Mapping the rest of your stack? Try the free [stack builder](/synapse/stack/).

## Related research

- [Semantic layer tools compared](/research/semantic-layer-tools-compared/)
- [Semantic layer vs knowledge graph](/research/semantic-layer-vs-knowledge-graph/)
- [What is a knowledge graph?](/research/what-is-a-knowledge-graph/)
- [What is a context graph?](/research/what-is-a-context-graph/)
- [What is the Model Context Protocol?](/research/what-is-the-model-context-protocol/)
- [What is a golden record?](/research/what-is-a-golden-record/)

## Sources

- [Sequeda, Allemang, Jacob: A Benchmark to Understand the Role of Knowledge Graphs on Large Language Model's Accuracy for Question Answering on Enterprise SQL Databases, arXiv:2311.07509v1, November 13, 2023](https://arxiv.org/abs/2311.07509v1)
- [dbt Labs: About MetricFlow (checked December 13, 2026)](https://docs.getdbt.com/docs/build/about-metricflow)
- [dbt Labs: dbt MCP server, available tools (checked December 13, 2026)](https://docs.getdbt.com/docs/dbt-ai/mcp-available-tools)
- [Fivetran: Fivetran and dbt Labs complete merger, June 1, 2026](https://www.fivetran.com/press/fivetran-dbt-labs-complete-merger-to-create-the-data-infrastructure-for-trusted-ai-agents)
- [Cube: Data modeling overview (checked December 13, 2026)](https://docs.cube.dev/docs/data-modeling/overview.md)
- [Cube: MCP server (checked December 13, 2026)](https://docs.cube.dev/docs/integrations/mcp-server)
- [Apache Incubator: Ossie proposal (page last updated June 16, 2026)](https://cwiki.apache.org/confluence/spaces/INCUBATOR/pages/430408796/OssieProposal)
- [TechTarget: New consortium to aid AI by standardizing semantic modeling, September 23, 2025](https://www.techtarget.com/searchdatamanagement/news/366631576/New-consortium-to-aid-AI-by-standardizing-semantic-modeling)
- [IT Brief UK: Apache Ossie joins the Apache Incubator, July 15, 2026](https://itbrief.co.uk/story/apache-ossie-joins-incubator-to-standardise-metrics)

## Changelog

- December 13, 2026: Rebuilt. Replaced the outdated Cube example with the current one from Cube's docs. Added the Fivetran and dbt Labs merger (June 1, 2026), dbt v1.12+ support for Ossie documents, Cube MCP sign-in, role and tool details, and the note that Ossie's exact incubator entry date isn't published. Added sections on the parts of a semantic layer, how a query works, and Apache Ossie, a benchmark chart, an OSI to Ossie timeline, and links to semantic layer tools compared.
- November 28, 2026: Previous update.
- May 21, 2026: First published.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
