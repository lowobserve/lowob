# What Is a Semantic Layer? Definition, Diagram, dbt and Cube Examples, and AI Agents

Source: https://lowob.com/research/what-is-a-semantic-layer/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-05-21
Function: Intelligence
Research checked: 2026-11-28

> Summary: A semantic layer is one agreed set of business definitions and metrics every report and AI agent uses. Diagram, dbt and Cube examples, and MCP access.

<section id="answer">

**A semantic layer is one agreed set of business definitions and metric calculations that sits between your data and everything that asks questions of it: reports, dashboards and AI agents.** Instead of each tool writing its own SQL for "revenue," they all ask the layer for the metric by name, so the same question gets the same answer.

</section>

**IN SHORT:** Most wrong numbers aren't math errors, they're definition errors: two people, or two agents, meaning different things by the same word. A semantic layer writes the meaning down once and makes every tool use it. You can start with five written definitions; you need software like dbt or Cube once several tools query the same warehouse.

## Key facts

| | |
| --- | --- |
| What it is | Shared business definitions and metric logic between data and the tools that query it |
| Core parts | Entities, dimensions, metrics, definitions, owners |
| Common tools | dbt Semantic Layer (powered by MetricFlow, Apache 2.0 license), Cube |
| AI accuracy evidence | GPT-4: 16% correct on raw SQL tables vs 54% with business context in a knowledge graph (benchmark, Nov 2023) |
| Agent access | MCP servers from dbt (both local and remote) and Cube (all Cube plans) |
| Open standard | Open Semantic Interchange, launched Sep 2025; now Apache Ossie (Incubating), 2026 |
| Standard's backers | 17 founding partners, more than 50 organizations by July 2026 |
| Where to start | Five written definitions with owners |

## What does a semantic layer mean?

It means the definition of a business term lives in one place, not in every dashboard. "Net revenue retention" gets one formula. "Active customer" gets one test. "Region" gets one list. Every report and agent reads from that.

A semantic layer has five elements:

| Element | What it fixes | Commercial example |
| --- | --- | --- |
| Entity | What a thing is, and how records join | An account is the parent company, not each subsidiary |
| Dimension | How results are sliced | Region, segment, source, quarter |
| Metric | How a number is calculated | Net revenue retention, on a stated formula |
| Definition | What a term means in words | "Qualified" means budget, owner and timeline confirmed |
| Owner | Who can change it | Head of revenue operations |

If you already know this: the useful distinction is between a semantic model (the files that describe entities, dimensions and measures over a table) and the query engine that turns a metric request into SQL. dbt's MetricFlow is the engine for dbt's layer; Cube has its own.

## What does a semantic layer look like? A diagram

```
   Data sources                Semantic layer                 Consumers
 ┌──────────────┐        ┌───────────────────────────┐     ┌─────────────────┐
 │ CRM          │        │ Entities: account, deal   │     │ BI dashboards   │
 │ Billing      │──────▶ │ Dimensions: region, month │────▶│ Spreadsheets    │
 │ Product data │  (in a │ Metrics: revenue, NRR,    │     │ AI agents (MCP) │
 │ Support      │  ware- │   qualified pipeline      │     │ Embedded apps   │
 └──────────────┘  house)│ Owners and definitions    │     └─────────────────┘
                         └───────────────────────────┘
                     "revenue" is defined once here, and every
                      consumer asks for it by name
```

Without the middle box, each consumer on the right writes its own SQL against the warehouse. That's where "the dashboard says $4.1 million and the agent says $3.8 million" comes from.

## Why does a semantic layer matter for AI?

Because agents translate words into queries, and words are ambiguous. Ask an agent for "revenue last quarter" and it has to pick: booked or recognized, gross or net, including the subsidiary or not. Without a definition, it picks silently. Two agents can pick differently and both sound confident.

The best-known evidence is a 2023 benchmark by Juan Sequeda, Dean Allemang and Bryon Jacob. Using GPT-4 with zero-shot prompts on enterprise questions, they found 16% accuracy when the model queried SQL tables directly and 54% when it queried a knowledge graph that carried the business meaning. That's a 2023 model and a knowledge graph rather than a metrics layer, so don't treat the numbers as current. The direction is the point: business context in the data layer more than tripled accuracy.

The industry has noticed. In September 2025, Snowflake and Salesforce led the launch of the Open Semantic Interchange (OSI), with participants including dbt Labs, Cube, Atlan, Alation, Mistral AI, Sigma and ThoughtSpot, to create a vendor-neutral way to define semantic models. In 2026 it entered the Apache Incubator as Apache Ossie, renamed to avoid clashing with other projects using the OSI acronym. IT Brief reported in July 2026 that support had grown from 17 founding partners to more than 50 organizations.

## What does a dbt semantic layer example look like?

In dbt, you describe a semantic model on top of an existing dbt model in YAML. This is a shortened version of the example in dbt's MetricFlow docs:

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

- **Entities** (`order_id`, `customer`) are join keys. MetricFlow uses them to find the path between tables.
- **Dimensions** (`ordered_at`) are how you slice the metric, here by day.
- **Metrics** are the numbers. dbt supports simple, ratio, derived, cumulative and conversion metric types. A ratio metric such as revenue per customer is defined once on top of simple ones (in dbt's example it sits at the top level of the file, not under the model).

MetricFlow is open source under the Apache 2.0 license and is maintained by dbt Labs.

## What does a Cube example look like?

Cube organizes the model around "cubes," usually one per table, with measures and dimensions. From Cube's data modeling docs:

```yaml
cubes:
  - name: users
    sql_table: users

    measures:
      - name: count
        sql: id
        type: count

    dimensions:
      - name: city
        sql: city
        type: string

      - name: company_name
        sql: company_name
        type: string
```

Cube adds **views** on top of cubes: a curated facade that consumers query, which is where you decide what end users and agents can see.

| | dbt Semantic Layer | Cube |
| --- | --- | --- |
| Where definitions live | YAML in your dbt project | YAML data model files |
| Building blocks | Semantic models, entities, dimensions, metrics | Cubes, measures, dimensions, views |
| Query engine | MetricFlow (Apache 2.0) | Cube's own engine |
| Agent access | dbt MCP server (local and remote) | Cube MCP server over OAuth, all plans |
| Best fit | Teams already modeling in dbt | Teams embedding analytics or serving many apps and agents |

For a fuller comparison, see semantic layer tools compared.

## How do AI agents access a semantic layer through MCP?

Through MCP servers. MCP (Model Context Protocol) is a standard way for AI assistants to call outside tools. A semantic layer with an MCP server lets an agent ask "what metrics exist?" and "give me revenue by region for Q3" without writing SQL.

**dbt's MCP server** exposes Semantic Layer tools on both the local and remote servers, including:

- `list_metrics`: all defined metrics
- `get_dimensions` and `get_entities`: what a metric can be sliced and joined by
- `get_dimension_values`: the allowed values of a dimension
- `query_metrics`: run a metric query with filters and grouping
- `get_metrics_compiled_sql`: see the SQL without running it
- `list_saved_queries`: saved queries

Access to dbt's Semantic Layer API depends on your dbt plan.

**Cube's MCP server** connects MCP-compatible clients over HTTPS with OAuth. Cube's docs list Claude, ChatGPT, Cursor, Codex and Microsoft 365 Copilot (in preview), and say it's available on all Cube plans for users with the Viewer role or higher. Tools include `searchDataModel` and `runQuery`, plus tools that edit the data model and publish dashboards. Admins can switch individual tools off, and Cube says changes can take up to 24 hours to reach clients.

The catch for the fluent reader: Cube's docs note that its `chat` tool is marked read-only but the agent behind it can still create reports and folders. Switching off `runQuery` doesn't stop `chat` from querying data; you have to switch off `chat` too. Give agents the narrowest role that answers their questions, and turn off write tools unless someone needs them.

## How do you start without a data team?

Write five definitions. Most commercial confusion comes from the same handful of terms:

| Term | Typical disagreement | Write down |
| --- | --- | --- |
| Active client | Bought this year, or engaged this quarter? | One test, with a date window |
| Qualified | Any meeting, or budget and owner confirmed? | The criteria, in order |
| Won and lost | Signed, invoiced or paid? Lost, or stalled? | The event that changes the stage |
| Owner | Who sourced it, or who manages it now? | One named person per account |
| Source | Free text, or a fixed list? | The list, and who can add to it |

Put them in one document. Give each one an owner. Point every agent and report at that document in its instructions. For a firm of 20 to 500 people, that covers most commercial questions before you buy anything.

**Worked example (illustrative):** a 60-person firm has a CRM, a billing tool and two AI assistants that answer pipeline questions. One assistant counts a deal as "won" at contract signature, the other at first invoice. In a quarter where 12 deals are signed and 9 are invoiced, one says 12 wins and the other says 9. Writing "won = contract countersigned, date of countersignature" and putting it in both assistants' instructions fixes it the same afternoon. No software needed.

## When do you need semantic layer software?

When three things are true: your data sits in a warehouse, more than one tool or agent queries it, and the same metrics show up in more than one place. Before that, written definitions do the job. After that, maintaining definitions in prose drifts, and you want them in code that every tool reads.

It's also not the same thing as a knowledge graph. A semantic layer fixes metrics over tables; a knowledge graph models entities and relationships more broadly. See [semantic layer vs knowledge graph](https://lowob.com/research/semantic-layer-vs-knowledge-graph/).

## What we'd do

1. List the five terms people argue about most in your pipeline and revenue meetings.
2. Write one definition for each, with a date window and an owner.
3. Put the definitions in every AI assistant's instructions and every dashboard's description.
4. If you have a warehouse and dbt, define your top three metrics in MetricFlow and connect the dbt MCP server to one assistant.
5. If you embed analytics or serve many apps, trial Cube with views scoped to what agents should see.
6. Ask two assistants the same question and check they now agree.

## Common questions

**What is a semantic layer in simple terms?**
A single agreed set of business definitions and metric calculations that every report, dashboard and AI agent uses, so the same question returns the same answer no matter who or what asks it.

**Why do AI agents need a semantic layer?**
Agents turn words into queries. Without fixed definitions, an agent silently picks one meaning of a term like revenue or active customer, so two agents can report different numbers for the same question.

**What's an example of a semantic layer?**
dbt's Semantic Layer, powered by MetricFlow, and Cube are two widely used ones. In both, you define entities, dimensions and metrics in YAML files, and tools query the metric by name instead of writing their own SQL.

**How do AI agents access a semantic layer?**
Increasingly through MCP (Model Context Protocol), a standard way for AI assistants to call outside tools. dbt's MCP server offers tools such as list_metrics and query_metrics; Cube's MCP server connects assistants like Claude and ChatGPT over OAuth.

**What is the Open Semantic Interchange (OSI)?**
An industry initiative launched in September 2025 by Snowflake, Salesforce, dbt Labs and others to standardize how semantic models are defined. It entered the Apache Incubator in 2026 as Apache Ossie, with more than 50 supporting organizations.

**Does a semantic layer improve AI accuracy?**
The evidence says business context helps a lot. In a 2023 benchmark, GPT-4 answered enterprise questions correctly 16% of the time straight against SQL tables and 54% of the time when the data carried business meaning in a knowledge graph.

**Do small companies need semantic layer software?**
Usually not at first. Five written definitions, each with an owner and read by every agent and report, cover most commercial questions. Add software when you have a warehouse and several tools asking the same questions.

**Is a semantic layer the same as a knowledge graph?**
No. A semantic layer fixes how metrics are calculated from tables. A knowledge graph models things and relationships more broadly. They overlap, and many teams end up with both.

## Next move

Write your five definitions this week and paste them into every assistant your team uses. When you're ready for software, start with semantic layer tools compared, and read [semantic layer vs knowledge graph](https://lowob.com/research/semantic-layer-vs-knowledge-graph/) before you buy either.

## Changelog

- 2026-11-28: New title and description for "semantic layer"; rewrote the answer block. Added a diagram, dbt MetricFlow and Cube YAML examples with a comparison table, a section on agent access through the dbt and Cube MCP servers, a worked example, a when-to-buy section, and four new common questions. Kept the five-definition starting method and all original sources.
- 2026-11-28: Edited and fact-checked before launch: rechecked the benchmark, MetricFlow, dbt and Cube MCP docs, the OSI launch and the Apache Ossie report (all current); added Cube's 24-hour tool-toggle delay and the chat/runQuery catch; drew an SVG to replace the ASCII diagram; added visual direction.
- 2026-11-17: Figures checked.

## Sources

- [Sequeda, Allemang, Jacob: A benchmark to understand the role of knowledge graphs on LLM accuracy for question answering on enterprise SQL databases, Nov 2023](https://arxiv.org/abs/2311.07509v1)
- [dbt Labs: About MetricFlow](https://docs.getdbt.com/docs/build/about-metricflow)
- [dbt Labs: dbt MCP server, available tools](https://docs.getdbt.com/docs/dbt-ai/mcp-available-tools)
- [Cube: Data modeling overview](https://docs.cube.dev/docs/data-modeling/overview.md)
- [Cube: MCP server](https://docs.cube.dev/docs/integrations/mcp-server)
- [TechTarget: New consortium to aid AI by standardizing semantic modeling, Sep 2025](https://www.techtarget.com/searchdatamanagement/news/366631576/New-consortium-to-aid-AI-by-standardizing-semantic-modeling)
- [IT Brief UK: Apache Ossie joins incubator to standardise metrics, Jul 15, 2026](https://itbrief.co.uk/story/apache-ossie-joins-incubator-to-standardise-metrics)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
