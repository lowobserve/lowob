# Make Review (2027)

Source: https://lowob.com/synapse/tools/make/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: Visual, branching automations, now with AI agents.

**Verdict:** Make suits teams building visual, branching automations that want unlimited users at a low price. Non-technical teams that want the simplest builder should look at Zapier, and teams that must self-host need n8n.

**lowob take:** It's cheaper than Zapier for the same work and includes unlimited users on every plan. Every module run costs a credit, triggers included, so polling schedules and long scenarios add up.

## Key facts

| | |
|---|---|
| Category | [Visual scenario automation](https://lowob.com/synapse/stack/workflow-automation/) |
| **lowob** verdict | Not a pick; the budget option for visual, branching automations |
| Best for | Teams that want visual, multi-step automations at lower cost than Zapier. |
| Pricing | Free: 1,000 credits a month, 2 active scenarios; at 10,000 credits, Core $12, Pro $21, Teams $38 a month; Enterprise custom. Checked Dec 14, 2026. |
| What sets the bill | Credits: every module run counts, triggers included. Users are unlimited |
| Watch out for | Triggers use a credit on every check, even with no new data, and AI modules on Make's provider add token credits. SSO and audit logs are Enterprise only. |
| Notes | Free tier, MCP server, owned by Celonis |
| Website | [make.com](https://www.make.com) |
| Last reviewed | Dec 14, 2026 |

## Make pricing in 2027

Prices below come from [Make's pricing page](https://www.make.com/en/pricing), checked December 14, 2026. Prices exclude tax unless noted. The page shows the 10,000-credit tier by default; prices for larger tiers sit behind an interactive selector and weren't readable, so only the 10,000-credit prices are listed. The page doesn't say which billing period the card prices assume; annual billing is marked "Save 25%".

| Plan | Price | Billing | What it includes |
|---|---|---|---|
| Free | $0 | Not stated | 1,000 credits a month, 2 active scenarios, 15-minute minimum interval, 5 MB files, 7-day logs |
| Core | $12 per month at 10,000 credits | Monthly or annual (annual saves 25%) | Unlimited active scenarios, 1-minute interval, 100 MB files, 30-day logs |
| Pro | $21 per month at 10,000 credits | Monthly or annual (annual saves 25%) | Adds custom variables, full-text log search, high-priority execution, 250 MB files |
| Teams | $38 per month at 10,000 credits | Monthly or annual (annual saves 25%) | Adds teams and team roles, priority execution, 500 MB files |
| Enterprise | Custom | Through sales | SSO, audit logs, credit overage protection, 60-day logs, 1 GB files |

**Free option:** Free: 1,000 credits a month, 2 active scenarios and a 15-minute minimum interval, with AI agents (beta) and the MCP server included.

**Worked cost (10,000 credits a month):** About $38 a month on Teams at 10,000 credits. Make includes unlimited users on every plan, so 20 people cost the same as one; usage sets the bill. A team that doesn't need team roles could run on Core at $12.

**Minimum:** None published beyond the plan price. Enterprise is through sales.

**Costs to watch:** Extra credits come in bundles of 1,000 or 10,000, and Make's help center says purchased credits cost 25% more than credits in the plan; unused extras expire after a month on monthly plans. Triggers cost 1 credit per check, so a scenario polling every minute uses about 43,200 credits a month (60 x 24 x 30) before it does anything. The Make Code app costs 2 credits per second of run time. Make's AI provider adds token-based credits on AI Toolkit and AI Agents modules; your own LLM key avoids that, at 1 credit per operation.

**Who it fits:** Fits teams building visual, branching automations who want unlimited users at a low price; non-technical teams wanting the simplest builder may prefer Zapier, and teams that must self-host need n8n.

**Before signing, ask** for a renewal cap, the price of the next credit tier and the extra-credit rate, in writing.

## What Make is

Make builds automations as scenarios: a trigger module followed by modules that read, search, create, update or transform data in other apps, with routers for branches, iterators and aggregators for lists, and error handlers for failures. Make says it connects 3,000 or more apps. Every plan now includes Make AI Agents (beta), the AI Toolkit and an MCP server, and you can use Make's AI provider or your own LLM key.

Credits are the billing unit. Make's help center sets the rules: triggers and searches use 1 credit per run, actions use 1 per bundle processed, aggregators 1 per aggregation, and iterators 1 to split the array plus 1 for each bundle downstream. Routers, filters, error handlers and Make Functions are free. Make says it "is part of Celonis," and it is headquartered in Prague.

## Where it sits in **lowob**'s picks

It isn't one of the two picks for workflow automation: [n8n](https://lowob.com/synapse/tools/n8n/) is the top pick for self-hostable automation and [Zapier](https://lowob.com/synapse/tools/zapier/) the top pick for non-technical teams. Make passes most of the pick tests: a named owner in Celonis, MCP support and logs of every run. It falls short on two. SSO and audit logs are Enterprise only, and the cost is hard to cap below Enterprise, which is the only plan with credit overage protection.

In the [n8n vs Zapier vs Make comparison](https://lowob.com/synapse/compare/n8n-vs-zapier-vs-make/), Make is the cheapest cloud option for short workflows: about $46 to $48 a month on Teams for 2,000 runs of a trigger plus five actions, against $169 on Zapier Team billed annually.

## Alternatives to Make

- [n8n](https://lowob.com/synapse/tools/n8n/): top pick for self-hostable automation. Technical teams that want powerful automations they can host themselves.
- [Zapier](https://lowob.com/synapse/tools/zapier/): top pick for non-technical teams. Non-technical teams that need to connect many tools quickly.
- Pipedream: Best for developers who want code-level workflows and a managed way to connect agents to APIs. Owned by Workday.
- Activepieces: Best for teams that want an open-source Zapier alternative. Self-host or cloud.
- Workato: Best for enterprise integration and automation with governance. Enterprise pricing.
- Power Automate: Best for Microsoft 365 organizations automating within Microsoft tools. Microsoft-native.

Pricing a move off Zapier? Read [Zapier alternatives](https://lowob.com/synapse/compare/zapier-alternatives/).

See every option in [workflow automation](https://lowob.com/synapse/stack/workflow-automation/).

## Where **lowob** RESEARCH covers Make

- [Workflow Automation vs AI Agents: Which Do You Need?](https://lowob.com/research/workflow-automation-vs-ai-agents/)
- [n8n vs Zapier vs Make for teams](https://lowob.com/synapse/compare/n8n-vs-zapier-vs-make/) (**lowob** SYNAPSE)

## Common questions

**How much does Make cost?** Free includes 1,000 credits a month. At 10,000 credits a month, the plan cards show Core at $12, Pro at $21 and Teams at $38, with annual billing marked 'Save 25%'. Enterprise is priced by sales. Checked December 14, 2026.

**What counts as a credit in Make?** Most module runs use 1 credit. Triggers use 1 credit per check even when they find no new data, searches use 1 per run, and actions use 1 per bundle processed. Routers, filters and error handlers are free. AI modules on Make's own AI provider add token-based credits.

**What does a team of 20 pay for Make?** Make doesn't charge per seat; every plan includes unlimited users. Teams, which adds team roles, is $38 a month at 10,000 credits, so the bill is set by credits, not people.

**Does Make have a free plan?** Yes. Free includes 1,000 credits a month, 2 active scenarios, a 15-minute minimum interval between scheduled runs and 7 days of execution logs.

**Who owns Make?** Make says it is part of Celonis, the process mining company. It is headquartered in Prague.

**Make or Zapier?** Make for visual, branching scenarios at lower cost and unlimited users. Zapier for non-technical teams that want the simplest builder and the largest catalog of app connections.

## Sources

- [Make: pricing](https://www.make.com/en/pricing), checked December 14, 2026
- [Make help: how features use credits](https://help.make.com/how-features-use-credits), checked December 14, 2026
- [Make help: adjustments to plans and pricing](https://help.make.com/adjustments-to-plans-and-pricing), checked December 14, 2026
- [Make: about](https://www.make.com/en/about), checked December 14, 2026

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Make also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/). [Suggest a tool for review](https://lowob.com/contact/?offer=review&category=Make&source=synapse-review). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-make) Starting from $1,000, set by scope on a free one-hour consultation.
