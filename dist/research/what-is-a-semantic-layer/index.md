# What Is a Semantic Layer? Examples, Tools and AI Use

Source: https://lowob.com/research/what-is-a-semantic-layer/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-05-21
Updated: 2026-12-24
Function: Intelligence

> Summary: A semantic layer defines each metric once for every dashboard and AI agent. dbt and Cube examples, MCP access for agents, Apache Ossie, and where to start.

**A semantic layer is one agreed set of business definitions and metric calculations that sits between your data and everything that asks it questions: dashboards, spreadsheets and AI agents. Each tool asks for "revenue" by name instead of writing its own SQL, so the same question gets the same answer. One piece of evidence for why this matters to AI is a benchmark submitted November 13, 2023, in which GPT-4 answered 16% of enterprise questions correctly against raw SQL tables and 54% when the same data carried its business meaning in a knowledge graph.**

**IN SHORT:** In **lowob**'s view, most wrong numbers in a pipeline meeting are definition errors. Two people, or two agents, mean different things by "won" or "active," and the arithmetic underneath is fine. A semantic layer writes the meaning down once and makes every tool read it. Five written definitions with owners will carry a small team a long way, and software such as the dbt Semantic Layer or Cube makes sense once several tools and agents query the same warehouse. Both of those now let agents reach their definitions through MCP servers.

## Key facts

| Fact | Detail |
| --- | --- |
| What it is | Shared business definitions and metric logic between your data and the tools that query it |
| Core parts | Entities, dimensions, metrics, written definitions, owners |
| Two tools covered here | dbt Semantic Layer, powered by MetricFlow (Apache 2.0) ([dbt](https://docs.getdbt.com/docs/build/about-metricflow)); Cube ([Cube](https://docs.cube.dev/docs/data-modeling/overview.md)) |
| AI accuracy evidence | GPT-4, zero-shot: 16% correct on direct SQL vs 54% over a knowledge graph of the same insurance-domain database, November 2023 ([arXiv](https://arxiv.org/abs/2311.07509v1)) |
| Agent access | dbt MCP server with Semantic Layer tools on local and remote servers ([dbt](https://docs.getdbt.com/docs/dbt-ai/mcp-available-tools)); Cube hosted MCP server on all plans ([Cube](https://docs.cube.dev/docs/integrations/mcp-server)), both checked December 13, 2026 |
| Open standard | Open Semantic Interchange (OSI), launched September 2025, v0.1 spec January 2026, renamed Apache Ossie ([Apache proposal](https://cwiki.apache.org/confluence/spaces/INCUBATOR/pages/430408796/OssieProposal)) |
| dbt and Ossie | dbt v1.12+ can define semantic models with Ossie documents as an alternative to dbt YAML ([dbt](https://docs.getdbt.com/docs/build/about-metricflow)) |
| Ownership | Fivetran and dbt Labs completed their merger on June 1, 2026 ([Fivetran](https://www.fivetran.com/press/fivetran-dbt-labs-complete-merger-to-create-the-data-infrastructure-for-trusted-ai-agents)) |
| Where to start | Five written definitions, each with an owner |

Choosing software already? The side-by-side is in [semantic layer tools compared](https://lowob.com/research/semantic-layer-tools-compared/).

## What is a semantic layer, in simple terms?

It's the place where each business term gets one meaning that every report and agent shares. "Net revenue retention" gets one formula, "Active customer" gets one test with a date window, and "Region" gets one fixed list. Dashboards, spreadsheets and AI assistants all read from that one place instead of each carrying its own version.

The word "semantic" just means "about meaning." Your data warehouse (the central database where a company copies its CRM, billing and product data for analysis, such as Snowflake or BigQuery) stores rows and columns. It doesn't know that a row in `orders` with a status of 4 is a won deal, or that revenue should exclude refunds. Someone has to write that down. Without a semantic layer, every analyst and every tool writes it down separately, in its own SQL (the query language most databases speak), and the versions drift.

The layer itself can be as plain as a shared document or as formal as code that a query engine compiles into SQL, and both count. What makes it a semantic layer is that there's one copy and everything uses it.

If you're a ten-person firm with one CRM and no warehouse, you don't need this software and it would be overkill. The five written definitions further down this page are enough, and you can stop there.

## What are the parts of a semantic layer?

A semantic layer has five parts, whether you write them in a document or in YAML:

| Part | What it fixes | Commercial example |
| --- | --- | --- |
| Entity | What a thing is, and how its records join to other records | An account is the parent company, with subsidiaries rolled up |
| Dimension | How results are sliced and filtered | Region, segment, source, quarter |
| Metric | How a number is calculated | Net revenue retention, on a stated formula |
| Definition | What a term means in words | "Qualified" means budget, owner and timeline confirmed |
| Owner | Who can change it | Head of revenue operations |

The first three map directly onto software. In dbt's MetricFlow, entities are the join keys, dimensions are the attributes you group by, and metrics are the calculations ([dbt](https://docs.getdbt.com/docs/build/about-metricflow)). In Cube, the same ideas appear as cubes, dimensions and measures ([Cube](https://docs.cube.dev/docs/data-modeling/overview.md)). Software can't supply the definitions and owners, though, and your people have to agree on those.

If you already work with this stuff, the distinction that matters is between the **semantic model** (the files that describe entities, dimensions and metrics over a table) and the **query engine** that turns a request for a metric into SQL. MetricFlow is the engine behind the dbt Semantic Layer. It builds a semantic graph from your models and generates SQL, constructing joins from entity key types so that it avoids fan-out and chasm joins, the two classic ways a join double-counts rows ([dbt](https://docs.getdbt.com/docs/build/about-metricflow)). Cube runs its own engine. Two tools can share a model and still give you different answers if their engines differ, so the engine is part of the decision.

## How does a semantic layer work?

A tool asks the layer for a metric by name, the layer works out the SQL, and the warehouse runs it. The tool never writes SQL against the raw tables.

![Data sources (CRM, billing, product data, support) flow through a semantic layer that defines entities, dimensions, metrics and owners, out to BI dashboards, spreadsheets, AI agents over MCP and embedded apps. Revenue is defined once in the middle.](https://lowob.com/research/what-is-a-semantic-layer/lowob-semantic-layer.svg)

*Diagram:* ***lowob*** *RESEARCH*

Step by step, a request moves like this:

1. A dashboard or agent asks for a metric, such as `order_total`, grouped by a dimension such as order date, with any filters.
2. The engine looks up how that metric is defined and which entities connect the tables involved.
3. It generates SQL, with the joins it has worked out, and sends it to the warehouse.
4. The result comes back to the tool, calculated the same way it would be for any other tool.

Without the middle box, each consumer on the right writes its own SQL against the warehouse, and that's where "the dashboard says $4.1 million and the agent says $3.8 million" comes from (illustrative figures). Neither query is wrong as SQL. They're just following different rules.

MetricFlow works with dbt 1.6 and later and supports Snowflake, BigQuery, Databricks, Redshift and Postgres (Postgres on dbt v1 only), per dbt's docs checked December 13, 2026 ([dbt](https://docs.getdbt.com/docs/build/about-metricflow)).

## Why do AI agents need a semantic layer?

AI agents need a semantic layer because they translate words into queries, and business words are ambiguous. Ask an agent for "revenue last quarter" and it has to choose between booked and recognized, gross and net, with the subsidiary or without. If there's no written definition, it makes that choice without telling you, and two agents can choose differently and both answer with full confidence.

The evidence most often cited is a benchmark by Juan Sequeda, Dean Allemang and Bryon Jacob, submitted to arXiv on November 13, 2023 ([arXiv](https://arxiv.org/abs/2311.07509v1)). They asked GPT-4, with zero-shot prompts (no worked examples in the prompt), to answer business questions over an enterprise SQL database in the insurance domain. Querying the SQL tables directly, it answered 16% correctly. Querying a knowledge graph representation of the same database, built from an ontology (a formal description of the business concepts) and mappings to the tables, it answered 54% correctly.

![GPT-4 scored 54% over a knowledge graph and 16% on raw SQL tables. Bar chart of enterprise insurance questions answered correctly in a November 2023 benchmark, zero-shot GPT-4: direct SQL 16%, knowledge graph of the same data 54%.](https://lowob.com/assets/research/batch-c/what-is-a-semantic-layer-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Sequeda, Allemang, Jacob, arXiv:2311.07509v1, November 13, 2023*

At a hundred questions, that would be 16 correct answers against raw tables and 54 with business meaning attached (illustrative arithmetic on the paper's rates). You'd get 38 more correct answers per hundred, and 54 ÷ 16 = 3.4 times the accuracy.

There are two limits to keep in mind. It tested a 2023 model, and it tested a knowledge graph rather than a metrics layer like dbt's or Cube's, so the percentages don't tell you what a current model scores against your warehouse. What does carry over is the direction. When the meaning of the data sits in the data layer, the model has far less to guess, and that's the same job a semantic layer does for metrics. Both dbt and Cube now offer agent access to theirs, covered below.

## What does a dbt semantic layer example look like?

In dbt, you describe a semantic model on top of an existing dbt model in YAML. This is a shortened version of the example in dbt's MetricFlow docs, checked December 13, 2026:

```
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
- **Dimensions** (`ordered_at`, at day granularity) are how you slice the metric, which here means by order date.
- **Metrics** are the numbers. `order_total` is a sum and `total_customers` is a distinct count.

dbt supports five metric types in v1.12 and later: simple, ratio, derived, cumulative and conversion ([dbt](https://docs.getdbt.com/docs/build/about-metricflow)). A ratio metric is defined once on top of simple ones. In dbt's full example, a ratio called `food_revenue_per_customer` sits at the top level of the file, outside the model, so any model's metrics can feed it.

Two things have changed if you're planning for 2027. From dbt v1.12, you can define semantic models with Apache Ossie documents instead of dbt YAML, which matters if you want definitions that another vendor's tools can read. And dbt Labs completed its merger with Fivetran on June 1, 2026. The combined company is initially called "Fivetran + dbt Labs," with George Fraser as CEO and Tristan Handy as President ([Fivetran](https://www.fivetran.com/press/fivetran-dbt-labs-complete-merger-to-create-the-data-infrastructure-for-trusted-ai-agents)). MetricFlow remains Apache 2.0 and is developed and maintained by dbt Labs, per dbt's docs. The same announcement says the dbt Fusion engine is being open-sourced as dbt Core v2.0, in alpha, under Apache 2.0.

## What does a Cube example look like?

Cube organizes the model around "cubes," each usually mapped to one table, holding measures and dimensions. Views sit on top and choose what people and tools can query. This follows the current example in Cube's data modeling docs, checked December 13, 2026:

```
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

|  | dbt Semantic Layer | Cube |
| --- | --- | --- |
| Where definitions live | YAML in your dbt project, or Ossie documents (v1.12+) | YAML or JavaScript model files |
| Building blocks | Semantic models, entities, dimensions, metrics | Cubes, measures, dimensions, joins, views |
| Query engine | MetricFlow (Apache 2.0) | Cube's own engine |
| Agent access | dbt MCP server, local and remote; Semantic Layer on Starter and above, not the free Developer plan | Hosted MCP server, OAuth or API key, all plans |
| **lowob**'s read on fit | Teams that already model in dbt | Teams that embed analytics or serve many apps and agents from one model |

That last row is **lowob**'s judgment. If your transformations already live in dbt, adding semantic models there keeps definitions next to the code that builds the tables. If you're serving many front ends, Cube's views give you one place to scope what each consumer sees. For more vendors and pricing, see [semantic layer tools compared](https://lowob.com/research/semantic-layer-tools-compared/).

## How do AI agents query a semantic layer through MCP?

AI agents query a semantic layer through an MCP server, which the vendor hosts or you run yourself. MCP, the [Model Context Protocol](https://lowob.com/research/what-is-the-model-context-protocol/), is a standard way for AI assistants to discover and call outside tools. With one in place, an agent can ask "what metrics exist?" and "give me order total by month" and get the governed answer without writing SQL.

**dbt.** dbt's MCP server exposes Semantic Layer tools on both its local and remote servers ([dbt](https://docs.getdbt.com/docs/dbt-ai/mcp-available-tools), checked December 13, 2026):

| Tool | What it does |
| --- | --- |
| `list_metrics` | Lists all defined metrics |
| `list_saved_queries` | Lists saved queries |
| `get_dimensions` | Shows what a metric can be sliced by |
| `get_entities` | Shows what a metric can be joined by |
| `get_dimension_values` | Returns the allowed values of a dimension |
| `query_metrics` | Runs a metric query with filters and grouping |
| `get_metrics_compiled_sql` | Shows the SQL without running it |

dbt's docs say access to the Semantic Layer API depends on your plan. [dbt's pricing page](https://www.getdbt.com/pricing), checked December 23, 2026, lists the Semantic Layer on Starter ($100 per user a month), Enterprise and Enterprise+, not the free Developer plan. Starter includes 5,000 queried metrics a month and the Enterprise plans 20,000. The server's other tool groups split by location: dbt commands and Codegen run on the local server only, while SQL, Discovery, Admin API, dbt LSP, Product Docs and server metadata tools are on both.

**Cube.** Cube runs a hosted MCP endpoint at `https://cubecloud.dev/mcp` ([Cube](https://docs.cube.dev/docs/integrations/mcp-server), checked December 13, 2026). People sign in with OAuth (Authorization Code with PKCE), and backends can use an API key. Cube's docs list Claude, ChatGPT, Codex and Cursor (through mcp-remote), plus Microsoft 365 Copilot in preview, where you contact Cube support. It's available on all plans for users with the Viewer role or higher. Workbooks need Explorer, and the tools that edit the data model are limited to Admin and Developer roles by default.

The tool list goes well beyond reading. Alongside `search_data_model` and `run_query`, it includes a `chat` tool, tools for workbooks, reports, folders and dashboards (such as `create_report`, `create_folder` and `publish_dashboard`), data model edit and commit tools, and pre-aggregation tools. Admins can switch tools off under Admin, then MCP Server. Cube says a change reaches each client with its next access token, within 24 hours.

Cube's docs describe a `chat` turn as read-only. Its agent can query your data and read reports and dashboards, but it can't save reports, change folders or edit the data model ([Cube](https://docs.cube.dev/docs/integrations/mcp-server/tools), checked December 24, 2026). It can still reach the data, though, so if you're switching off `run_query` to keep agents away from it, switch off `chat` as well. The tools to be careful with are the ones that write. The docs mark updating a report or publishing a dashboard as actions that prompt first, while creating a report or a folder is marked as a plain write. They also warn that `commit_data_model_changes` can publish to production without a prompt when it's called with `confirmPublishToDefaultBranch`. Give agents the narrowest role that answers their questions, and leave write tools off until someone needs them.

## What is Apache Ossie (the Open Semantic Interchange)?

Apache Ossie is an open, YAML-based specification for describing semantic models, so a metric defined once can be read by tools from different vendors. It started as the Open Semantic Interchange (OSI) in September 2025 and was renamed when it moved toward the Apache Software Foundation ([Apache proposal](https://cwiki.apache.org/confluence/spaces/INCUBATOR/pages/430408796/OssieProposal)).

![OSI shipped a v0.1 spec in January 2026, four months after launch. Timeline: OSI launched September 2025, repository opened November 2025, v0.1 spec January 2026, proposal updated June 16, 2026, Apache Ossie reported July 15, 2026.](https://lowob.com/assets/research/batch-c/what-is-a-semantic-layer-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Apache Ossie proposal; TechTarget, September 23, 2025; IT Brief, July 15, 2026; dbt MetricFlow docs*

The Apache proposal page, last updated June 16, 2026, sets out the history: OSI launched in September 2025, the project repository opened in November 2025, and OSI v0.1 was released in January 2026 under the Apache 2.0 license. The project was renamed Ossie because the OSI name is already used elsewhere, for example by the Open Source Initiative. The proposal names JB Onofré as champion and an initial project committee (PPMC) drawn from Snowflake, Salesforce, dbt Labs and Dremio.

The names behind it come from press reports. TechTarget reported on September 23, 2025 that a consortium including Snowflake, as a co-leader, and Salesforce was launching OSI, naming Snowflake, Salesforce, Alation, Atlan, Cube, dbt Labs, Mistral AI, Sigma and ThoughtSpot among participants ([TechTarget](https://www.techtarget.com/searchdatamanagement/news/366631576/New-consortium-to-aid-AI-by-standardizing-semantic-modeling)). IT Brief then reported on July 15, 2026 that OSI is now Apache Ossie (Incubating), that the specification itself didn't change with the name, and that it counted 17 founding partners and more than 50 organizations. It named backers including Databricks, Salesforce, Oracle, dbt Labs, Informatica, Collibra, Qlik and BlackRock, and code contributors from Snowflake, Salesforce, Databricks, dbt Labs, RelationalAI, GoodData and Honeydew ([IT Brief](https://itbrief.co.uk/story/apache-ossie-joins-incubator-to-standardise-metrics)). Neither source read for this page gives the exact date Ossie entered the Apache Incubator.

In **lowob**'s view, Ossie doesn't change what a team should do this quarter, and it's best thought of as insurance. If you write definitions in a format that more than one vendor reads, switching tools later costs less, and dbt v1.12+ already accepts Ossie documents. A team that has no definitions yet gains nothing from a standard format for them.

## Do you need semantic layer software, or will written definitions do?

Start with written definitions, because a document can settle the terms people argue about faster than a software project can:

| Term | Typical disagreement | Write down |
| --- | --- | --- |
| Active client | Bought this year, or engaged this quarter? | One test, with a date window |
| Qualified | Any meeting, or budget and owner confirmed? | The criteria, in order |
| Won and lost | Signed, invoiced or paid? Lost, or stalled? | The event that changes the stage |
| Owner | Who sourced it, or who manages it now? | One named person per account |
| Source | Free text, or a fixed list? | The list, and who can add to it |

Put them in one document, give each one an owner, and point every agent and every report at that document in its instructions or description. In **lowob**'s view, for a firm of 20 to 500 people that covers most commercial questions before you buy anything.

**Worked example (illustrative).** A 60-person firm has a CRM, a billing tool and two AI assistants that answer pipeline questions. One assistant counts a deal as won at contract signature, the other at first invoice. In a quarter where 12 deals are signed and 9 are invoiced, one reports 12 wins and the other reports 9. The gap is 12 - 9 = 3 deals, a quarter of the signed total. Writing "won = contract countersigned, dated at countersignature" and pasting it into both assistants' instructions fixes it the same afternoon, with no software needed.

Software becomes worth it when three things are true at once: your data sits in a warehouse, more than one tool or agent queries it, and the same metrics show up in more than one place. Past that point, definitions kept in prose drift away from the SQL that actually runs, and you want them in code that every tool reads. That's the job of the dbt Semantic Layer, Cube and the others in [semantic layer tools compared](https://lowob.com/research/semantic-layer-tools-compared/). If the same customer appears three times across your systems, fix that first with a [golden record](https://lowob.com/research/what-is-a-golden-record/), because a clean metric definition won't help while the records it counts are wrong.

## Is a semantic layer the same as a knowledge graph?

A semantic layer and a knowledge graph overlap, but they solve different problems. A semantic layer fixes how metrics are calculated from tables: what "revenue" sums and how tables join. A [knowledge graph](https://lowob.com/research/what-is-a-knowledge-graph/) models entities and the relationships between them more broadly, such as which company owns which subsidiary, who reports to whom, or which product replaced which. The 2023 benchmark above tested a knowledge graph, which is why its numbers shouldn't be read as a metrics-layer result.

Many teams end up with both, a semantic layer for numbers and a graph for relationships and context, and the longer comparison is in [semantic layer vs knowledge graph](https://lowob.com/research/semantic-layer-vs-knowledge-graph/). If you're weighing retrieval options for agents, see [vector database vs knowledge graph](https://lowob.com/research/vector-database-vs-knowledge-graph/), and for the record of decisions and events that agents also need, [what is a context graph](https://lowob.com/research/what-is-a-context-graph/). The [semantic and context layer](https://lowob.com/synapse/stack/semantic-and-context-layer/) page of the **lowob** SYNAPSE stack builder shows where each piece sits.

## What lowob would do

1. List the five terms people argue about most in your pipeline and revenue meetings.
2. Write one definition for each, with a date window and a named owner.
3. Paste the definitions into every AI assistant's instructions and every dashboard's description.
4. Ask two assistants the same question and check that they now agree. If they don't, the definition is still ambiguous.
5. If you have a warehouse and dbt, define your top three metrics in MetricFlow and connect the dbt MCP server to one assistant. Confirm your plan includes Semantic Layer API access first.
6. If you embed analytics or serve many apps, trial Cube with views scoped to what agents should see, and decide on day one whether `chat` stays on.
7. Write new definitions in a format that more than one tool reads, such as Ossie documents in dbt v1.12+, if switching vendors later is a real possibility.

## Common questions

### What is a semantic layer in simple terms?

A semantic layer is a single agreed set of business definitions and metric calculations that every report, dashboard and AI agent uses, so the same question returns the same answer no matter who or what asks it.

### How does a semantic layer work?

A tool asks for a metric by name, with dimensions and filters. The layer's engine looks up the definition, works out the joins from the entities, generates SQL and runs it on the warehouse. The tool never writes its own SQL against the raw tables.

### What is the best tool for building a semantic layer?

The best tool depends on where your data work already lives. The dbt Semantic Layer fits teams already modeling in dbt, and Cube fits teams serving many apps and agents through views. The full comparison is in [semantic layer tools compared](https://lowob.com/research/semantic-layer-tools-compared/).

### What is a semantic layer for AI and BI?

It's one semantic layer that serves both. BI dashboards and AI agents query the same metric definitions, so a chart and an agent's answer to "revenue last quarter" match. Agents usually connect through an MCP server.

### Why do AI agents need a semantic layer?

AI agents turn words into queries, and without fixed definitions an agent silently picks one meaning of a term like revenue or active customer. Two agents can end up reporting different numbers for the same question.

### Does a semantic layer improve AI accuracy?

One benchmark suggests business context helps. GPT-4 answered enterprise questions correctly 16% of the time against raw SQL tables and 54% of the time when the data carried its meaning in a knowledge graph. That was a 2023 model and a knowledge graph, so take the numbers as a direction and not a score to expect.

### How do AI agents access a semantic layer?

AI agents access a semantic layer through MCP servers, where the vendor offers one. dbt's MCP server offers tools such as `list_metrics` and `query_metrics` on local and remote servers. Cube's hosted MCP server connects assistants such as Claude and ChatGPT over OAuth on all Cube plans, as of December 13, 2026.

### What is the Open Semantic Interchange (OSI)?

The Open Semantic Interchange is an initiative launched in September 2025 to standardize how semantic models are defined, which TechTarget reported as a consortium including Snowflake, Salesforce, dbt Labs, Cube and others. It released a v0.1 spec in January 2026 and was renamed Apache Ossie. IT Brief reported more than 50 supporting organizations in July 2026.

### Do small companies need semantic layer software?

Small companies usually don't need it at first. Five written definitions, each with an owner and read by every agent and report, cover most commercial questions. Add software when you have a warehouse and several tools asking the same questions.

### Is a semantic layer the same as a knowledge graph?

They overlap but do different jobs. A semantic layer fixes how metrics are calculated from tables, while a knowledge graph models things and the relationships between them more broadly. Many teams end up with both.

## Next move

Write your five definitions this week and paste them into every assistant your team uses. When you're ready for software, start with [semantic layer tools compared](https://lowob.com/research/semantic-layer-tools-compared/), and read [semantic layer vs knowledge graph](https://lowob.com/research/semantic-layer-vs-knowledge-graph/) before you buy either.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batchc-bc-07) · [Or book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batchc-bc-07)

[Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batchc-bc-07) to connect your warehouse, definitions and AI assistants so they give one answer, or [book](https://lowob.com/contact/?offer=read&source=batchc-bc-07) a free one-hour consultation to talk through which metrics to define first. Mapping the rest of your stack? Try the free [stack builder](https://lowob.com/synapse/stack/).

## Sources

- [Sequeda, Allemang, Jacob: A Benchmark to Understand the Role of Knowledge Graphs on Large Language Model's Accuracy for Question Answering on Enterprise SQL Databases, arXiv:2311.07509v1, November 13, 2023](https://arxiv.org/abs/2311.07509v1)
- [dbt Labs: About MetricFlow (checked December 13, 2026)](https://docs.getdbt.com/docs/build/about-metricflow)
- [dbt Labs: dbt MCP server, available tools (checked December 13, 2026)](https://docs.getdbt.com/docs/dbt-ai/mcp-available-tools)
- [dbt: pricing (checked December 23, 2026)](https://www.getdbt.com/pricing)
- [Fivetran: Fivetran and dbt Labs complete merger, June 1, 2026](https://www.fivetran.com/press/fivetran-dbt-labs-complete-merger-to-create-the-data-infrastructure-for-trusted-ai-agents)
- [Cube: Data modeling overview (checked December 13, 2026)](https://docs.cube.dev/docs/data-modeling/overview.md)
- [Cube: MCP server (checked December 13, 2026)](https://docs.cube.dev/docs/integrations/mcp-server)
- [Cube: MCP server tools (checked December 24, 2026)](https://docs.cube.dev/docs/integrations/mcp-server/tools)
- [Apache Incubator: Ossie proposal (page last updated June 16, 2026)](https://cwiki.apache.org/confluence/spaces/INCUBATOR/pages/430408796/OssieProposal)
- [TechTarget: New consortium to aid AI by standardizing semantic modeling, September 23, 2025](https://www.techtarget.com/searchdatamanagement/news/366631576/New-consortium-to-aid-AI-by-standardizing-semantic-modeling)
- [IT Brief UK: Apache Ossie joins the Apache Incubator, July 15, 2026](https://itbrief.co.uk/story/apache-ossie-joins-incubator-to-standardise-metrics)

Last checked December 13, 2026, with dbt's pricing read again on December 23 and Cube's MCP tools on December 24. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Semantic Layer? Examples, Tools and AI Use. **lowob**. Published May 21, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-semantic-layer/](https://lowob.com/research/what-is-a-semantic-layer/)

BibTeX

```
@online{lowob2026whatisasemanticlayer,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Semantic Layer? Examples, Tools and AI Use},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/what-is-a-semantic-layer/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Corrected what Cube's chat tool can do: it's read-only, and separate tools create reports and folders or publish dashboards.
- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- December 23, 2026: Rechecked dbt's Semantic Layer pricing and corrected who runs the MCP server.
- December 13, 2026: Rebuilt. Replaced the outdated Cube example with the current one from Cube's docs. Added the Fivetran and dbt Labs merger (June 1, 2026), dbt v1.12+ support for Ossie documents, Cube MCP sign-in, role and tool details, and the note that Ossie's exact incubator entry date isn't published. Added sections on the parts of a semantic layer, how a query works, and Apache Ossie, a benchmark chart, an OSI to Ossie timeline, and links to semantic layer tools compared.
- November 28, 2026: Previous update.
- May 21, 2026: First published.
