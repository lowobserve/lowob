# dbt Review (2027)

Source: https://lowob.com/synapse/tools/dbt/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: dbt transforms warehouse data with version-controlled SQL, is free for one developer and $100 a user a month on Starter for up to 5 developer seats, and is now part of Fivetran, checked December 14, 2026.

**Verdict:** Buy dbt if you have a warehouse and want one written, tested definition of each metric; skip it if nobody on the team is comfortable with SQL and Git, or if you need more than 5 developers without an Enterprise contract.

**lowob take:** dbt is **lowob**'s top pick for definitions because version-controlled SQL with tests is still the cleanest way to say what a number means. Starter stops at 5 developer seats, so a growing team reaches an Enterprise quote quickly. dbt Labs is now part of Fivetran, so ask how plans and prices carry through your term.

## Key facts

|  |  |
| --- | --- |
| Category | Transformations and metric definitions |
| **lowob** verdict | Top pick for definitions |
| Best for | Teams with a warehouse who want one written definition of each metric. |
| Not for | Teams with nobody comfortable in SQL and Git. |
| Pricing | Developer free (1 seat, 3,000 models built a month); Starter $100 a user a month (up to 5 developer seats, 15,000 models); Enterprise and Enterprise+ on quote. Checked Dec 14, 2026. |
| What sets the bill | Developer seats, then models built a month and add-on consumption. |
| Ownership | Fivetran. dbt's pricing page states that Fivetran and dbt Labs are now Fivetran. |
| Watch out for | Needs someone comfortable with SQL and Git. |
| Notes | Free tier, Open source |
| Website | [www.getdbt.com](https://www.getdbt.com) |
| Last reviewed | Dec 14, 2026 |

## dbt pricing in 2027

Prices below come from [dbt's pricing page](https://www.getdbt.com/pricing), checked December 14, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Developer | $0 | Free | 1 developer seat, 3,000 models built a month, 1 project |
| Starter | $100 per user per month | Monthly | 5 developer seats, 15,000 models built a month, 5,000 queried metrics, 1 project; Semantic Layer and API |
| Enterprise | Custom | Annual | 100,000 models built a month, 20,000 queried metrics, 30 projects, SSO and SCIM |
| Enterprise+ | Custom | Annual | Adds PrivateLink, IP restrictions and hybrid projects |

**Worked cost:** 5 developers on Starter: 5 x $100 = $500 a month, or $6,000 a year, with 15,000 models built a month. The sixth developer moves the whole team to Enterprise, which is quoted.

**Free option:** Developer: free, 1 seat, 3,000 models built a month, 1 project. The open-source dbt Core is free to run yourself.

**Costs to watch:** dbt State is $0.094 per Daily Active Target Table on pay-as-you-go. dbt Wizard is priced per token by model. Extra models and metrics are billed as a consumption add-on, at rates kept off the pricing page.

**From the vendor's terms:** Starter and Developer get a $100 Wizard credit for a 30-day trial, then pay-as-you-go. dbt State has a 30-day trial and a free monthly allowance. Enterprise includes $100 a month in Wizard credits and Enterprise+ $200.

**Ownership:** dbt's pricing page states that Fivetran and dbt Labs are now Fivetran, and that the dbt brand, products and open-source community remain central. Ask for current plan terms to be held through your contract.

## What dbt is

dbt transforms data in your warehouse with version-controlled SQL models and tests, and defines metrics once in its semantic layer.

In **lowob**'s stack map it sits under [warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/), part of the record layer. Where customer and business data is collected, cleaned and moved.

## Where it sits in **lowob**'s picks

It's the top pick for definitions in [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/).

## Alternatives to dbt

* [**Supabase**](https://lowob.com/synapse/tools/supabase/): top pick for database and memory store. Teams that need a database and memory store for apps and agents without running servers.
* [**Cube**](https://lowob.com/synapse/tools/cube/): top pick for semantic layer and metrics. Serves metric definitions to BI tools and agents through APIs.
* **Snowflake**: Best for enterprises centralizing data with built-in AI services. Usage-based costs.
* **Databricks**: Best for data and AI teams on a lakehouse with ML and agents. Engineering-heavy.
* **BigQuery**: Best for Google Cloud teams that want serverless analytics. Free tier for small use.

See every option in [warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/).

## Where **lowob** RESEARCH covers dbt

* [Semantic Layer Tools Compared: dbt, Cube, AtScale and More](https://lowob.com/research/semantic-layer-tools-compared/)
* [What Is a Semantic Layer? Definition, Diagram, dbt and Cube Examples, and AI Agents](https://lowob.com/research/what-is-a-semantic-layer/)
* [Semantic Layer vs Knowledge Graph](https://lowob.com/research/semantic-layer-vs-knowledge-graph/)
* [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
* [Commercial KPIs a Board Will Trust](https://lowob.com/research/commercial-kpis-a-board-will-trust/)

## Common questions

**How much does dbt cost?** The Developer plan is free for one seat. Starter is $100 a user a month for up to 5 developer seats and 15,000 models built a month, so 5 developers pay $500 a month. Enterprise is quoted.

**Is dbt free?** The open-source dbt Core is free, and so is the hosted Developer plan for one seat and 3,000 models a month.

**Who owns dbt?** Fivetran. dbt's pricing page states that Fivetran and dbt Labs are now Fivetran, as seen on December 14, 2026.

**What skills does a team need to run dbt?** Someone comfortable with SQL and Git. dbt models are version-controlled SQL with tests.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-dbt-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=dbt&source=synapse-review). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this tool connected to the rest of your stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-dbt) It starts with a free one-hour consultation.

## Sources

* [Dbt's pricing page](https://www.getdbt.com/pricing), checked December 14, 2026
* [dbt official site](https://www.getdbt.com)
* [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)
