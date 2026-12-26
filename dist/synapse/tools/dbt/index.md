# dbt Review (2027)

Source: https://lowob.com/synapse/tools/dbt/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: dbt is free for one developer in 2027; Starter is $100 a user a month for up to 5 developer seats and 15,000 models a month. dbt is now part of Fivetran.

With dbt you transform warehouse data using version-controlled SQL. It's free for one developer and $100 a user a month on Starter for up to 5 developer seats, and it's now part of Fivetran, checked December 14, 2026.

**Update, Dec 12, 2026:** Fivetran and dbt Labs have merged, in a deal that [closed on June 1, 2026](https://www.fivetran.com/press/fivetran-dbt-labs-complete-merger-to-create-the-data-infrastructure-for-trusted-ai-agents). dbt's own site says that Fivetran + dbt Labs is now Fivetran.

**Verdict:** Buy dbt if you have a warehouse and want one written, tested definition of each metric. Skip it if nobody on your team is comfortable with SQL and Git, or if you need more than 5 developers without an Enterprise contract.

**lowob take:** dbt is **lowob**'s top pick for definitions because version-controlled SQL with tests is still the cleanest way to say what a number means. Starter stops at 5 developer seats, so if your team is growing you'll be asking for an Enterprise quote pretty quickly. dbt Labs is now part of Fivetran, so ask how plans and prices carry through your term.

## Key facts

| Category | Transformations and metric definitions |
| --- | --- |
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

**Worked cost:** For 5 developers on Starter, it's 5 x $100 = $500 a month, or $6,000 a year, with 15,000 models built a month. Add a sixth developer and the whole team moves to Enterprise, which is quoted.

**Free option:** The Developer plan is free with 1 seat, 3,000 models built a month and 1 project, but it leaves out the Semantic Layer, so if shared metric definitions are what you're after, dbt's hosted platform really starts at Starter. The open-source dbt Core is free to run yourself.

**Costs to watch:** On pay-as-you-go, dbt State is $0.094 per Daily Active Target Table. dbt Wizard is priced per token by model. Extra models and metrics are billed as a consumption add-on, and the pricing page doesn't list those rates.

**From the vendor's terms:** On Starter and Developer you get a $100 Wizard credit for a 30-day trial, then it's pay-as-you-go. dbt State has a 30-day trial and a free monthly allowance. Wizard credits of $100 a month come with Enterprise, and Enterprise+ gets $200.

**Ownership:** dbt's pricing page says the dbt brand, products and open-source community remain central now that it's part of Fivetran. Ask them to hold your current plan terms through your contract.

## What dbt is

dbt transforms the data in your warehouse with version-controlled SQL models and tests, and lets you define metrics once in its semantic layer.

In **lowob**'s stack map it sits under [warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/), part of the record layer, which is where your customer and business data gets collected, cleaned and moved.

## Where it sits in lowob's picks

It's the top pick for definitions in [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/).

## Alternatives to dbt

- [**Supabase**](https://lowob.com/synapse/tools/supabase/): top pick for database and memory store. It's for teams that need both for apps and agents and don't want to run servers.
- [**Cube**](https://lowob.com/synapse/tools/cube/): top pick for semantic layer and metrics, serving metric definitions to BI tools and agents through APIs. Five developers on its Starter plan pay $200 a month before deployment hours, against $500 on dbt Starter.
- **Snowflake**: Best for enterprises that are centralizing data and want built-in AI services, with usage-based costs.
- **Databricks**: Best for data and AI teams on a lakehouse with ML and agents, though it's engineering-heavy.
- **BigQuery**: Best for Google Cloud teams that want serverless analytics, and there's a free tier for small use.

See every option in [warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/).

## Where lowob RESEARCH covers dbt

- [Semantic Layer Tools Compared: dbt, Cube, AtScale and More](https://lowob.com/research/semantic-layer-tools-compared/)
- [What Is a Semantic Layer? Definition, Diagram, dbt and Cube Examples, and AI Agents](https://lowob.com/research/what-is-a-semantic-layer/)
- [Semantic Layer vs Knowledge Graph](https://lowob.com/research/semantic-layer-vs-knowledge-graph/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [Commercial KPIs a Board Will Trust](https://lowob.com/research/commercial-kpis-a-board-will-trust/)

## Common questions

**How much does dbt cost?** The Developer plan is free for one seat. Starter is $100 a user a month for up to 5 developer seats and 15,000 models built a month, so 5 developers pay $500 a month, and Enterprise is quoted.

**Is dbt free?** Yes, in two ways. The open-source dbt Core is free, and so is the hosted Developer plan for one seat and 3,000 models a month, though that plan doesn't include the Semantic Layer.

**Who owns dbt?** Fivetran. dbt's pricing page states that Fivetran and dbt Labs are now Fivetran, as seen on December 14, 2026.

**What skills does a team need to run dbt?** You need someone comfortable with SQL and Git, since dbt models are version-controlled SQL with tests.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-dbt-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20dbt). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this tool connected to the rest of your stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-dbt) It starts with a free one-hour consultation.

## Sources

- [dbt's pricing page](https://www.getdbt.com/pricing), checked December 14, 2026
- [dbt official site](https://www.getdbt.com)
- [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
