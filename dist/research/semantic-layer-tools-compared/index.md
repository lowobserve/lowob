# Semantic Layer Tools Compared: dbt, Cube, AtScale and More

Source: https://lowob.com/research/semantic-layer-tools-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Strategy

> Summary: dbt, Cube, AtScale, Snowflake, Databricks and Looker compared: where metric definitions live, how you query them, MCP access for agents, hosting and price.

**Semantic layer tools define each business metric once, so every dashboard, spreadsheet and AI agent gets the same answer.** The main options in November 2026 are dbt Semantic Layer, Cube, AtScale, Snowflake semantic views, Databricks metric views and Looker. They differ in where definitions live, which APIs can query them, whether agents can reach them through MCP, and price.

**IN SHORT:** If your models live in dbt, start with dbt, and if you build apps or need an open-source core, start with Cube. If you run one warehouse and want nothing extra, use the semantic objects it already has. AtScale suits large Excel and Power BI estates. Whatever you pick, give agents metric names to ask for, not raw tables, which invite errors.

> **How this comparison was made:** it comes from each vendor's documentation and public pricing pages as of November 2026, with the Databricks and Cube MCP pages read again on December 23, 2026. **lowob** didn't run any benchmarks here, and How to test it has the checks to run yourself.

## Key facts

|  |  |
| --- | --- |
| What a semantic layer does | Stores metric, dimension and join definitions once; serves them to every tool |
| Tools compared | 6 (dbt, Cube, AtScale, Snowflake, Databricks, Looker) |
| Open definition formats | MetricFlow (Apache 2.0), Cube Core (Apache 2.0 backend, MIT client), AtScale SML (Apache) |
| Lowest public paid price | Cube Starter, $40 per developer per month plus compute |
| dbt Semantic Layer entry plan | Starter, $100 per user per month, 5,000 queried metrics a month |
| Tools with a documented MCP server | 6 of 6 (Databricks through Genie, in preview) |
| Last checked | November 28, 2026 |

![Key numbers: the lowest public paid price is Cube Starter at $40 per developer per month plus compute, and dbt Semantic Layer Starter is $100 per user per month with 5,000 queried metrics a month](https://lowob.com/assets/research/visuals/semantic-layer-tools-compared-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## What is a semantic layer, in one paragraph?

A semantic layer is a translation layer between your tables and your questions. You write down, once, that "net revenue" means a sum of one column minus refunds, joined to customers on a key, sliced by month. Every tool then asks the layer for "net revenue by month" and the layer writes the SQL. Without one, each dashboard writes its own logic and the numbers drift. If this is all new, the explainer on [what a semantic layer is](https://lowob.com/research/what-is-a-semantic-layer/) goes slower.

This matters more once AI is involved. An agent writing SQL against raw tables is guessing at your business rules, but an agent asking a semantic layer for a named metric can't redefine it.

## Semantic layer tools compared

| Tool | Where definitions live | Query APIs | BI and agent integrations | Hosting | Price (public) | MCP access |
| --- | --- | --- | --- | --- | --- | --- |
| **dbt Semantic Layer** | YAML in your dbt project (MetricFlow); Apache Ossie documents from dbt v1.12 | JDBC, GraphQL, Python SDK; ADBC also listed | Google Sheets, Excel, Power BI, Tableau, Omni, Mode, Hex, Sigma (preview), Klipfolio PowerMetrics, Push.ai, Steep, Dot | dbt platform (multi- or single-tenant) | Starter $100/user/month (5 seats, 5,000 queried metrics/month); Enterprise custom (20,000) | dbt MCP server, self-hosted (`uvx dbt-mcp`) or remote; Semantic Layer tools on both |
| **Cube** | YAML or JavaScript model files | SQL, REST, GraphQL, DAX, MDX | Cube for Excel, Cube for Sheets; generic SQL clients and BI | Cube Cloud, or self-host Cube Core | Free (1,000 daily requests); Starter $40/dev/month; Premium $80/dev/month; compute billed hourly; Enterprise custom | Hosted at `cubecloud.dev/mcp`, all plans, OAuth |
| **AtScale** | SML, a YAML-based open modeling language | SQL and MDX for BI; Python and REST | Power BI, Excel, Tableau, Looker listed on site | Computes on Snowflake, Databricks, BigQuery, Redshift, Azure | Standard and Enterprise; priced per deployed semantic object; no public rates | MCP server with read-only tools, OAuth per agent |
| **Snowflake semantic views** | Schema objects via `CREATE SEMANTIC VIEW` SQL or a YAML spec | SQL `SELECT`; Cortex Analyst REST API; Cortex Agents | Tableau and Power BI ingestion; Marketplace listings | Inside Snowflake | Billed through Snowflake use; no separate list price found | Snowflake-managed MCP server with a Cortex Analyst tool |
| **Databricks metric views** | YAML via SQL DDL or Catalog Explorer, in Unity Catalog | SQL editors, notebooks, dashboards, Genie, alerts | Power BI, Tableau, Sigma | Inside Databricks | Billed through Databricks use; no separate list price found | Databricks-managed Genie Agent MCP server (Public Preview); a Genie Agent can include metric views |
| **Looker (LookML)** | LookML models in Looker | Looker APIs and Explores | Looker; MCP clients and IDEs | Looker-hosted instances | Not verified | Looker-managed MCP server, OAuth 2.1, tools off by default |

Rates and features checked November 28, 2026, except MCP access for Databricks and Cube, checked December 23, 2026. If a vendor's own page says something different, go with the vendor.

## Where do the definitions live, and why does it matter?

Where the definitions live decides who owns the metric, and there are three patterns.

1. **In your transformation project (dbt).** Analytics engineers define metrics next to the models that feed them, in Git, with code review. It's a good setup for teams already in dbt, but awkward if your BI team doesn't use Git.
2. **In a standalone layer (Cube, AtScale).** The layer sits between the warehouse and your tools and serves many protocols, which is good when you have several warehouses or many consumer apps. The trade-off is one more system to run.
3. **In the warehouse (Snowflake, Databricks).** Definitions are database objects with the warehouse's own permissions. This has the fewest moving parts, though the definitions are harder to move if you change warehouses.

**If you already know this:** open formats reduce lock-in. MetricFlow is Apache 2.0, AtScale's SML is Apache-licensed, and dbt's docs say MetricFlow now works with the Apache Ossie format. A definition you can export as YAML is easier to move than one locked in a UI.

## A worked metric example: net revenue by month

Here's the same metric in two of the tools, written in each vendor's documented syntax. The table and column names are illustrative.

**dbt (MetricFlow, v1.12 style):**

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
    metrics:
      - name: net_revenue
        type: simple
        agg: sum
        expr: net_amount
```

**Cube (YAML):**

```
cubes:
  - name: orders
    sql_table: analytics.orders
    measures:
      - name: net_revenue
        sql: net_amount
        type: sum
    dimensions:
      - name: ordered_at
        sql: ordered_at
        type: time
```

Say the orders table has three rows for March: $1,200, $800 and a $300 refund stored as a negative `net_amount` of -$300. Both definitions sum `net_amount`, so both return **$1,700 for March**, while a dashboard that summed a gross `amount` column would show $2,000. That $300 gap is what the layer is there to prevent, because whether refunds count gets decided once in the definition and doesn't depend on who built the dashboard.

MetricFlow also supports ratio, cumulative, derived and conversion metrics, so "revenue per customer" can be built from two simple metrics rather than rewritten in every tool.

## How do agents reach a semantic layer through MCP?

Agents reach a semantic layer through an MCP server that exposes "list metrics" and "run query" tools. The agent asks for a metric by name and never writes raw SQL against your tables. If MCP is new to you, start with [what the Model Context Protocol is](https://lowob.com/research/what-is-the-model-context-protocol/).

| Tool | MCP setup | What agents can do | Limits worth knowing |
| --- | --- | --- | --- |
| dbt | Self-hosted or remote; remote needs no install | Semantic Layer queries, SQL, metadata discovery, lineage | Remote tools depend on your plan; 5,000 requests per minute per IP |
| Cube | Hosted endpoint; OAuth with PKCE or API key | `search_data_model`, `run_query`, chat, dashboard and model editing tools | Admins can disable tools, but only for the whole account; disabling `run_query` alone still leaves `chat` able to reach the data |
| AtScale | Remote MCP; OAuth per agent | `list_models`, `run_query`, `get_outbound_queries` for the SQL behind an answer | Read-only tools; row and column security applies |
| Snowflake | Managed server; Snowflake OAuth, external OAuth or access token | Cortex Analyst over a semantic view, Cortex Search, SQL, custom tools | 50 tools per server; 15-minute call timeout; 250 KB response cap on some tools |
| Databricks | Managed Genie Agent server; an admin has to turn on Managed MCP Servers first | Ask one Genie Agent questions in natural language, and it writes and runs the SQL | Public Preview; read-only; up to 50 tables, views or metric views per Genie Agent |
| Looker | Managed server at your instance's `/mcp` | Query data and work with LookML models | Tools off until an admin enables them; appears to be in preview |

There are two safeguards worth looking for. One is a way to see the SQL behind an answer, which AtScale gives you through `get_outbound_queries`. The other is a way to switch tools off, and [Cube](https://docs.cube.dev/docs/integrations/mcp-server) lets an admin do that for the whole account. Whichever tool you go with, start agents on the read-only options.

## How to test it

Run the same five checks on your top two candidates for two weeks:

1. **Definition parity:** define your three most argued-about metrics and confirm every connected tool returns the same number.
2. **Agent accuracy:** ask 30 real business questions through MCP and count the correct answers against a key finance has approved.
3. **Latency:** time a typical dashboard query, cold and cached.
4. **Change cost:** change one metric definition and count the hours until every consumer reflects it.
5. **Exit cost:** export the definitions and check you could rebuild them elsewhere.

## The verdict, by use case

Each tool can score one point on each of five criteria: open or exportable definitions, breadth of query APIs, documented MCP access, public pricing, and hosting flexibility. It only gets the point where the vendor's own documentation shows it.

| Tool | **lowob** score | Best for | Not for |
| --- | --- | --- | --- |
| dbt Semantic Layer | 4/5 | Teams already modeling in dbt | Teams without dbt; free-tier projects (Developer plan excludes it) |
| Cube | 5/5 | Apps, embedded analytics, self-hosting | Teams that want definitions inside the warehouse |
| AtScale | 3/5 | Large Excel and Power BI estates that need MDX | Small teams; anyone who needs public pricing |
| Snowflake semantic views | 3/5 | Snowflake-only shops using Cortex | Multi-warehouse estates |
| Databricks metric views | 3/5 | Databricks-only shops using Genie | Multi-warehouse estates, or agents that need MCP access outside Genie |
| Looker | 2/5 | Existing Looker customers | New buyers wanting open formats |

The **lowob** read: **for most commercial teams with a modern stack, it's dbt versus Cube.** Pick dbt if your analysts already live in a dbt project, and Cube if you need APIs for products or a self-hosted open core.

## What lowob would do

1. List your five most disputed metrics and who currently defines each.
2. Check where your models live today. If it's dbt, trial the dbt Semantic Layer first.
3. Define the five metrics in one tool and connect one BI tool and one agent through MCP.
4. Ask the agent ten questions finance already knows the answers to.
5. Only then decide whether to retire the metric logic inside your dashboards.

## Common questions

### What are semantic layer tools?

Semantic layer tools are software that stores metric definitions, like revenue or active customers, in one place and serves them to dashboards, spreadsheets and AI agents. Every tool that asks gets the same number, because they all query the same definition.

### dbt Semantic Layer vs Cube: which should I pick?

Pick dbt if your models already live in dbt and your team writes YAML in that project. Pick Cube if you need APIs for apps and embedded analytics, or if you want an open-source core you can self-host. MCP access for agents won't separate them, as both now offer it.

### Is there a free semantic layer?

Yes, there are free semantic layers, with limits. Cube Core is open source, and Cube Cloud has a free tier with 1,000 daily requests. dbt's MetricFlow engine is Apache 2.0, but you need a Starter or Enterprise plan to define and query metrics through the hosted dbt Semantic Layer.

### Do I need a separate semantic layer if I use Snowflake or Databricks?

Not always, as Snowflake semantic views and Databricks metric views already keep definitions inside the warehouse. A separate layer makes sense when you run more than one warehouse, or when you need many BI tools and APIs served the same way.

### How do AI agents use a semantic layer?

AI agents use a semantic layer through an API or an MCP server. The agent asks for a named metric with dimensions and filters, and the layer writes the SQL. That's safer than letting a model write SQL against raw tables, because the business logic is fixed.

### Which semantic layer tools have an MCP server?

The semantic layer tools with an MCP server are dbt (self-hosted and remote), Cube (hosted, all plans), AtScale, Snowflake (managed server with a Cortex Analyst tool), Looker (managed server) and Databricks. For Databricks metric views the route is the [Genie Agent MCP server](https://docs.databricks.com/gcp/en/agents/mcp-tools/genie-agent), which was in Public Preview when checked on December 23, 2026.

### What does a semantic layer cost?

A semantic layer costs $100 per user per month on dbt Starter, which includes 5,000 queried metrics, and Cube Cloud runs from free to $80 per developer per month before compute, with Enterprise priced on request. AtScale prices per deployed semantic object and doesn't publish rates. With the warehouse-native options you pay through warehouse use.

## Next move

Write down your five most disputed metrics this week and define one of them in dbt or Cube. Then read how a semantic layer differs from a [knowledge graph](https://lowob.com/research/semantic-layer-vs-knowledge-graph/) and where both fit in a [context graph](https://lowob.com/research/what-is-a-context-graph/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [dbt docs: About the dbt Semantic Layer](https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl)
- [dbt docs: About MetricFlow](https://docs.getdbt.com/docs/build/about-metricflow)
- [dbt docs: Semantic Layer APIs](https://docs.getdbt.com/docs/dbt-cloud-apis/sl-api-overview)
- [dbt docs: Available Semantic Layer integrations](https://docs.getdbt.com/docs/cloud-integrations/avail-sl-integrations)
- [dbt docs: About the dbt MCP server](https://docs.getdbt.com/docs/dbt-ai/about-mcp)
- [dbt pricing](https://www.getdbt.com/pricing)
- [Cube pricing](https://cube.dev/pricing)
- [Cube docs: Core Data APIs](https://docs.cube.dev/reference/core-data-apis.md)
- [Cube docs: Data model syntax](https://docs.cube.dev/docs/data-modeling/concepts/syntax.md)
- [Cube docs: MCP server](https://docs.cube.dev/docs/integrations/mcp-server)
- [Cube Core on GitHub](https://github.com/cube-js/cube)
- [AtScale pricing](https://www.atscale.com/pricing/)
- [AtScale: semantic context for AI with MCP](https://atscale.com/use-cases/semantic-context-ai-mcp)
- [AtScale blog: MCP integration and the semantic layer](https://www.atscale.com/blog/enterprise-ai-mcp-semantic-layer/)
- [Business Wire: AtScale open-sources SML](https://www.businesswire.com/news/home/20240910415282/en/AtScale-Announces-the-Open-Source-Release-of-SML-A-Standard-Semantic-Modeling-Language)
- [Snowflake docs: Overview of semantic views](https://docs.snowflake.com/en/user-guide/views-semantic/overview)
- [Snowflake docs: Snowflake-managed MCP server](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-mcp)
- [Databricks docs: Metric views](https://docs.databricks.com/aws/en/metric-views/)
- [Databricks docs: Genie Agent MCP server](https://docs.databricks.com/gcp/en/agents/mcp-tools/genie-agent)
- [Google Cloud docs: Looker-managed MCP server](https://docs.cloud.google.com/looker/docs/mcp)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Semantic Layer Tools Compared: dbt, Cube, AtScale and More. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/semantic-layer-tools-compared/](https://lowob.com/research/semantic-layer-tools-compared/)

BibTeX

```
@online{lowob2026semanticlayertoolscompar,
  author  = {{lowob RESEARCH}},
  title   = {Semantic Layer Tools Compared: dbt, Cube, AtScale and More},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/semantic-layer-tools-compared/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected MCP access for Databricks, which is available through Genie in preview, raised its score from 2/5 to 3/5, and corrected how Cube limits MCP tools.
- Nov 29, 2026: First published.
