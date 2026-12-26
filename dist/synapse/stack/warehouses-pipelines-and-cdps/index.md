# The Best Data Warehouses, Pipelines and CDPs for 2027

Source: https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: Compare 14 data warehouses, pipelines and CDPs for 2027, from Supabase to Snowflake and dbt, with advice on which layer you need first and what it will cost.

Supabase is the **lowob** top pick if you need one place to keep application and customer data, with a free plan and Pro from $25 a month per organization. dbt is the pick once people need to agree on how a metric is defined, and it's free for one developer seat, then $100 a user a month (checked December 14, 2026). The rest of the list covers where your data gets collected, cleaned and moved around.

**14 tools compared.** **lowob** picks: Supabase (top pick); dbt (top pick for definitions).

## lowob picks

- [**Supabase**](https://lowob.com/synapse/tools/supabase/) (top pick). Postgres, auth and vectors in one managed service. [Read the review](https://lowob.com/synapse/tools/supabase/).
- [**dbt**](https://lowob.com/synapse/tools/dbt/) (top pick for definitions). Version-controlled transforms and a shared metrics layer. [Read the review](https://lowob.com/synapse/tools/dbt/).

## How to choose

- Work out which layer you're missing. Snowflake, BigQuery and Databricks store and query, Fivetran and Airbyte move data in, dbt transforms it, and Hightouch syncs it back out to your business tools.
- A small team can start with Postgres, and Supabase is the top pick here because it bundles Postgres with auth, storage and vector search in one managed service.
- The common trap is usage-based billing. Snowflake costs follow usage and Fivetran bills can climb quickly as volumes grow, so watch the meter from the first month.
- A lot of these have changed hands. Fivetran merged with dbt Labs and sells the former Census as Fivetran Activations, Neon belongs to Databricks, and Segment and mParticle sit under Twilio and Rokt. Airbyte is still a pipeline you can host yourself, under the source-available [Elastic License 2.0](https://docs.airbyte.com/community/licenses/).

**What to check:** In the first week, load one real source end to end. Check the row counts against the source system and look at what that week cost you.

**Who can skip it:** If your reporting still fits in your CRM and a spreadsheet, you don't need a warehouse yet.

**What a small setup costs:** You can cover most of these layers for about $25 a month. That's Supabase Pro, because free projects pause after a week without activity, plus the free plans at dbt (one developer seat), Segment (1,000 tracked users) or RudderStack (250,000 events), and Hightouch (2 active syncs). What matters is which limit you hit first. A second dbt developer moves you to Starter at 2 x $100 = $200 a month, going past Segment's free limit starts at $120, RudderStack's next plan starts at $265, and a third Hightouch sync means asking for a quote. So count developers, tracked users and syncs before you build, because any one of those can cost more than the database. Prices are from the **lowob** reviews, checked in December 2026.

**Read next:** [Hightouch vs Segment vs RudderStack](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/): architecture, pricing and a verdict per use case.

## All 14 warehouses, pipelines and CDPs

| Tool | What it is | Best for |
| --- | --- | --- |
| **Snowflake** Sales-led  [snowflake.com](https://snowflake.com) | Cloud data warehouse with Cortex AI | Enterprises centralizing data with built-in AI services. Usage-based costs. |
| **Databricks** Sales-led  [databricks.com](https://databricks.com) | Lakehouse; bought Neon (2025) | Data and AI teams on a lakehouse with ML and agents. Engineering-heavy. |
| **BigQuery** Free tier  [cloud.google.com/bigquery](https://cloud.google.com/bigquery) | Google's serverless warehouse | Google Cloud teams that want serverless analytics. Free tier for small use. |
| **ClickHouse** Free tier, Open source  [clickhouse.com](https://clickhouse.com) | Fast analytics database; bought Langfuse (2026) | Very fast analytics on large event data. Open source; now owns Langfuse. |
| **[Supabase](https://lowob.com/synapse/tools/supabase/)** Free tier, Open source  [supabase.com](https://supabase.com) | Postgres with auth, storage and pgvector | Postgres with auth, storage and vector search in one managed service. |
| **Neon** Changed hands: Databricks (2025)  Free tier  [neon.com](https://neon.com) | Serverless Postgres | Serverless Postgres with branching. Now owned by Databricks. |
| **Fivetran** Changed hands: Merged with dbt Labs (Jun 2026)  Free tier  [fivetran.com](https://fivetran.com) | Managed data pipelines into your warehouse; merged with dbt Labs in 2026 | Teams that want managed pipelines from many sources into a warehouse. Usage-based billing can climb quickly as volumes grow. |
| **[dbt](https://lowob.com/synapse/tools/dbt/)** Changed hands: Merged with Fivetran (Jun 2026)  Free tier, Open source  [getdbt.com](https://getdbt.com) | Transformations and the dbt Semantic Layer | Transforming warehouse data with version control, plus a semantic layer for shared metrics. The analytics standard. |
| **Airbyte** Free tier, Source-available  [airbyte.com](https://airbyte.com) | Source-available data pipelines | Data pipelines you can host yourself. Many connectors. |
| **[Segment](https://lowob.com/synapse/tools/segment/)** Changed hands: Twilio  Free tier  [segment.com](https://segment.com) | Customer data platform (Twilio) | Collecting customer events once and sending them everywhere. Owned by Twilio. |
| **[RudderStack](https://lowob.com/synapse/tools/rudderstack/)** Free tier, Source-available  [rudderstack.com](https://rudderstack.com) | Warehouse-native CDP | A warehouse-native customer data platform. Source-available under the Elastic License 2.0. |
| **[Hightouch](https://lowob.com/synapse/tools/hightouch/)** Free tier  [hightouch.com](https://hightouch.com) | Reverse ETL and AI decisioning | Syncing warehouse data into business tools. Strong for activation. |
| **Fivetran Activations (formerly Census)** Changed hands: Fivetran (2025)  Free tier  [fivetran.com/docs/activations](https://fivetran.com/docs/activations) | Reverse ETL from warehouse to business tools, now Fivetran Activations | Fivetran customers who want warehouse data pushed into sales and marketing tools. No longer a standalone product, so it is bought through Fivetran. |
| **mParticle** Changed hands: Rokt  Sales-led  [mparticle.com](https://mparticle.com) | Customer data platform (Rokt) | Enterprise mobile and app customer data. Owned by Rokt. |

## More of the 2027 stack

Also in data, memory and context: [semantic and context layer](https://lowob.com/synapse/stack/semantic-and-context-layer/), [vector and search databases](https://lowob.com/synapse/stack/vector-and-search-databases/), [agent memory](https://lowob.com/synapse/stack/agent-memory/), [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/), [enterprise search and brain products](https://lowob.com/synapse/stack/enterprise-search-and-brain-products/). Or answer ten questions in the [stack builder](https://lowob.com/synapse/builder/).

Every pick here also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Data%20Warehouses%2C%20Pipelines%20and%20CDPs). Reviews are editorial. Prices are checked on the vendor's own page and dated.

## Common questions

**Where should I start with data warehouses, pipelines and CDPs?** Start by listing the questions you can't answer today and the systems that hold the data. If you need one place to keep application and customer data, begin with Supabase. Once two people disagree about how a metric is defined, add dbt, since it keeps transforms under version control with a shared metrics layer.

**Which warehouses, pipelines and CDPs have a free tier?** BigQuery, ClickHouse, Supabase, Neon, Fivetran, dbt, Airbyte, Segment, RudderStack, Hightouch, Fivetran Activations.

**Which warehouses, pipelines and CDPs are open source?** ClickHouse, Supabase, dbt. Airbyte and RudderStack are source-available under the Elastic License 2.0.

**How does lowob choose its picks?** Every pick needs a named owner, full export in an open format, respect for your permissions, a log of what it did, support for open standards such as MCP, and a cost you can cap. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want help choosing and connecting these? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=stack-warehouses-pipelines-and-cdps). It starts with a free one-hour consultation.

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
