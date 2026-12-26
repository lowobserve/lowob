# n8n vs Zapier vs Make for teams: which should you use in 2027?

Source: https://lowob.com/synapse/compare/n8n-vs-zapier-vs-make/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: n8n vs Zapier vs Make for teams in 2027: cost at 10,000 and 100,000 tasks a month with the arithmetic, how each counts usage, seats and self-hosting options.

For a team of 20 running 10,000 tasks a month, Make costs about $14 to $15 on Core or $46 to $48 on Teams, n8n Cloud is €20 on Starter or €50 on Pro, and Zapier Team is $169, all on annual billing. This looks at what all three cost at 10,000 and 100,000 tasks, how each one counts usage, and where they stand on seats and self-hosting, drawing on **lowob** SYNAPSE reviews.

## The short answer

Zapier is best for non-technical teams that need to connect many SaaS tools quickly and want the fewest moving parts, as long as they budget for task volume. If your team is technical and wants to host its own automations and AI agent steps, n8n is best, and it prices per workflow run rather than per step. Make is best for teams building visual, branching scenarios on a budget, with unlimited users on every plan.

All three are in the **lowob** guide to [the best workflow automation tools for 2027](https://lowob.com/synapse/stack/workflow-automation/). n8n is the **lowob** top pick for self-hostable automation; Zapier is the **lowob** top pick for non-technical teams; Make is reviewed but is not a 2027 pick.

**IN SHORT:** The three bill different units, since Zapier counts every action, Make counts every module including the trigger, and n8n counts one execution per run whatever its length. So n8n's price looks better the longer your workflows are and the more often they run, while Make is the cheapest cloud option for short ones and at low volume. Zapier is usually the most expensive at volume, and it's also the only one of the three that caps users, at 25 on Team.

For personal use, see the **lowob** CORTEX version: [Zapier vs n8n](https://lowob.com/cortex/compare/zapier-vs-n8n/).

## n8n vs Zapier vs Make: side by side

|  | n8n | Zapier | Make |
| --- | --- | --- | --- |
| Category | Self-hostable automation | Automation for non-technical teams | Visual scenario automation |
| **lowob** verdict | Top pick for self-hostable automation | Top pick for non-technical teams | Not a pick: SSO and audit logs are Enterprise only; the budget option for visual, branching automations |
| Best for | Technical teams that want powerful workflows and AI agent steps they can host themselves. | Non-technical teams that need to connect many tools quickly. | Teams building visual, branching automations at lower cost than Zapier. |
| Pricing | Cloud Starter €20 a month (2,500 executions), Pro €50 (10,000), both billed annually; Business €667 a month, self-hosted, 40,000 executions; Enterprise custom; Community edition self-hosted. Unlimited users. Checked Dec 14, 2026. | Free: 100 tasks, 1 user. Professional from $19.99 a month billed annually ($29.99 monthly), 750 tasks, 1 user. Team from $69 billed annually ($103.50 monthly), 2,000 tasks, 25 users. Enterprise custom. Checked Dec 14, 2026. | Free: 1,000 credits, 2 active scenarios. At 10,000 credits a month, billed annually: Core $12, Pro $21 and Teams $38 ($16, $28 and $51 billed monthly). Enterprise custom. Unlimited users. Checked Dec 14, 2026. |
| Watch out for | Prices in euros and shown for annual billing only. Pro tops out at 10,000 executions; Cloud Business is waitlisted. Self-hosting needs someone to maintain it. | Task pricing adds up at volume. Overage is 1.25x the base rate on annual plans and 2.5x on monthly, and stops at 3x the plan. MCP calls cost 1 task each from January 5, 2027. | Triggers use a credit on every check, even with no new data. AI modules on Make's provider add token-based credits. Higher-tier prices sit behind an interactive selector. |
| Notes | Free self-hosted edition, fair-code (Sustainable Use License) | Free tier, MCP | Free tier, MCP server, owned by Celonis |
| Website | [n8n.io](https://n8n.io) | [zapier.com](https://zapier.com) | [make.com](https://www.make.com) |
| Last reviewed | Dec 14, 2026 | Dec 14, 2026 | Dec 14, 2026 |

## What decides it: units, seats, hosting and controls

|  | n8n | Zapier | Make |
| --- | --- | --- | --- |
| Billing unit | Execution: "a single run of your entire workflow," however many steps | Task: each successful action; triggers, filters, paths, formatter and delay steps are free | Credit: 1 per module run, including triggers, searches and each bundle an action processes; routers, filters and error handlers are free |
| Users | Unlimited on all plans | Free and Professional 1, Team 25, Enterprise unlimited | Unlimited on all plans |
| Hosting | Cloud, or self-hosted (Community, Business, Enterprise) | Cloud only | Cloud only |
| SSO | Business (SSO and LDAP) and Enterprise | SAML SSO on Team | Enterprise only |
| When you run out | Starter and Pro overage listed as "Capped"; Business may be charged if you don't move up a tier | Pay-per-task if switched on, else Zaps pause until the next period | Scenarios stop until you add credits, in bundles of 1,000 or 10,000 |
| Fastest schedule | Not stated on the pricing page | Not stated on the pricing page | 15 minutes on Free; 1 minute on paid plans |

Sources: n8n, Zapier and Make pricing pages and help centers, checked December 14, 2026.

## Choose n8n, Zapier or Make

Choose n8n if:

- Someone technical on your side will build and maintain the workflows, and your data may need to stay on your own servers.
- Your workflows are long (many steps per run), since n8n charges one execution per run.
- You want AI agent nodes inside the same tool, and code where you need it.

Choose Zapier if:

- The people building automations aren't engineers and need the largest catalog of app connections.
- You run modest volume, or the work is valuable enough that a task bill near $600 a month at 100,000 tasks is fine.
- You want SAML SSO without an enterprise contract, and 25 users is enough for you.

Choose Make if:

- You want visual, branching scenarios and a lower bill than Zapier for the same work.
- Your team is larger than 25 and you want unlimited users without an enterprise plan.
- You can live without SSO and audit logs below Enterprise.

## What each one is

n8n. n8n is a workflow automation tool with AI agent nodes and hundreds of integrations, and you can run it on n8n's cloud or on your own servers. Its README calls it "fair-code," under the Sustainable Use License and the n8n Enterprise License, which makes it source-available rather than open source in the OSI sense. Cloud plans are priced in euros by monthly executions, with unlimited users and workflows. Business is self-hosted only for now, with a waitlist for a cloud version. It's for companies under 100 employees and adds SSO, environments and Git version control. Read the [n8n review](https://lowob.com/synapse/tools/n8n/).

Zapier. Zapier connects thousands of apps with no-code Zaps, and it now offers AI agents, an SDK and an MCP server so assistants can take actions in your connected apps. Every successful action is a task, whether it runs in a Zap or through the SDK, and some steps, such as AI by Zapier, can use more than one. MCP calls are free until January 5, 2027, when they start using a task each. The annual discount is 33% off the monthly rate. Read the [Zapier review](https://lowob.com/synapse/tools/zapier/).

Make. In Make you build automations as visual scenarios with routers, iterators and error handlers, and every plan now has AI agents (beta), an AI toolkit and an MCP server. It bills in credits, which replaced operations in 2025. Make says it "is part of Celonis," the process mining company. Read the [Make review](https://lowob.com/synapse/tools/make/).

## Cost at 10,000 and 100,000 tasks a month, compared

These are list prices only, checked December 14, 2026, before tax, and n8n's are left in euros.

Assumptions: a team of 20, and a workflow with one trigger and five actions. "10,000 tasks a month" means 10,000 Zapier tasks, which is 2,000 runs; "100,000 tasks" is 20,000 runs. The same work counts differently on each tool:

- Zapier: 5 tasks a run (the trigger is free). 10,000 and 100,000 tasks.
- Make: 6 credits a run (the trigger uses 1). 12,000 and 120,000 credits.
- n8n: 1 execution a run. 2,000 and 20,000 executions.

Zapier Team (Professional allows 1 user, so 20 people need Team). Tier prices from Zapier's pricing page:

- 10,000 tasks: $169 a month billed annually ($2,028 a year), or $253.50 billed monthly.
- 100,000 tasks: $599 a month billed annually ($7,188 a year), or $898.50 billed monthly.
- For comparison, one builder on Professional pays $129 (annual) or $193.50 (monthly) at 10,000 tasks, and $489 or $733.50 at 100,000.

Make Teams (team roles; every plan has unlimited users). Unless you use its selector, the pricing page only shows the 10,000-credit tier, which is $38 a month, or $3.80 per 1,000 credits. Extra credits come in bundles of 1,000 or 10,000, and Make's help center says purchased credits cost 25% more than plan credits.

- 12,000 credits: $38 + 2 bundles x $3.80 = $45.60, or $47.50 with the 25% premium (2 x $4.75). About $46 to $48 a month.
- 120,000 credits: the higher tier's price wasn't readable. As a ceiling, take the 10,000 tier plus 110 bundles, which is $38 + 110 x $3.80 = $456, or $38 + 110 x $4.75 = $560.50. Bigger tiers cost less per credit, and Make's November 2025 pricing note gives $338.13 a month for 500,000 credits, about $0.68 per 1,000. Check the selector before you budget.
- Make Core, without team roles: $12 + 2 x $1.20 = $14.40 (to $15) at 12,000 credits; a ceiling of $144 to $177 at 120,000.

n8n (unlimited users on every plan; annual billing):

- 2,000 executions: Pro at €50 a month (€600 a year) covers it with 10,000 executions and 3 shared projects. Starter at €20 (2,500 executions) also covers it, with 5 concurrent runs and 1 shared project.
- 20,000 executions: this is more than Pro's 10,000, and the page lists no bigger Pro tier. Your options are Enterprise (custom), self-hosted Business at €667 a month (40,000 executions, under 100 employees) or the self-hosted Community edition with no license fee, where you pay for the server and upkeep.

| Team of 20, one trigger + five actions | 10,000 tasks (2,000 runs) | 100,000 tasks (20,000 runs) |
| --- | --- | --- |
| Zapier Team | $169 a month (annual); $253.50 (monthly) | $599 a month (annual); $898.50 (monthly) |
| Make Teams | about $46 to $48 a month | at most $456 to $561 a month (ceiling) |
| Make Core | about $14 to $15 a month | at most $144 to $177 a month (ceiling) |
| n8n Cloud | €20 a month on Starter or €50 on Pro (annual) | Enterprise (custom), or €667 a month self-hosted Business |
| n8n Community, self-hosted | No license fee; server and upkeep | No license fee; server and upkeep |

Table: **lowob** SYNAPSE. Source: n8n, Zapier and Make pricing pages and help centers, December 14, 2026. Illustrative list prices before tax.

What the table shows. Step count and volume decide the winner together. With five actions a run, n8n bills a fifth of Zapier's units, which is why it's cheap for long workflows. Make is still the lowest at 2,000 runs, but 10,000 runs of the same workflow would be 60,000 credits, or up to $72 to $87 on Make Core, against €50 on n8n Pro. With one action a run, the units line up (10,000 runs is 10,000 Zapier tasks, about 20,000 Make credits and 10,000 n8n executions), and Make Core is the cheapest cloud option at about $24 to $27. At 10,000 tasks Zapier costs the most. At 100,000, self-hosted n8n Business at €667 costs more than Zapier Team at $599, while the Community edition has no license fee.

Costs no plan page shows. AI steps have their own price, since AI by Zapier can use more than one task and Make's AI provider adds token-based credits. Polling triggers in Make use a credit every check, so a scenario that checks every minute burns about 43,200 credits a month (60 x 24 x 30) before it does any work, and it's worth using instant webhooks where the app supports them. If you self-host n8n, the bill moves to servers, backups, upgrades and someone's time.

Before you sign or renew, run the tool through the [renewal checker](https://lowob.com/synapse/renewal-checker/) and ask for a renewal cap, the overage rate and the next tier's price in writing.

## Read the full reviews

- [n8n review 2027](https://lowob.com/synapse/tools/n8n/)
- [Zapier review 2027](https://lowob.com/synapse/tools/zapier/)
- [Make review 2027](https://lowob.com/synapse/tools/make/)
- [Airtable review 2027](https://lowob.com/synapse/tools/airtable/), the data store many of these automations read and write
- [The best workflow automation tools for 2027](https://lowob.com/synapse/stack/workflow-automation/)
- For personal use: [Zapier vs n8n](https://lowob.com/cortex/compare/zapier-vs-n8n/) (**lowob** CORTEX)
- [Zapier alternatives](https://lowob.com/synapse/compare/zapier-alternatives/): six tools priced at 10,000 and 100,000 tasks

## Where lowob RESEARCH covers this

- [Workflow Automation vs AI Agents: Which Do You Need?](https://lowob.com/research/workflow-automation-vs-ai-agents/)
- [**lowob** Top Picks for 2027: AI Agent Platforms, Frameworks and Coding Agents](https://lowob.com/research/lowob-top-picks-2027-ai-agents/)
- [The Top 100 AI Tools for Go-to-Market Teams in 2027](https://lowob.com/research/top-100-ai-gtm-tools-2027/)

## Common questions

### Which is cheapest at 10,000 tasks a month?

Make is the cheapest cloud option at 10,000 tasks a month on list prices. For 2,000 runs of a workflow with a trigger and five actions (10,000 Zapier tasks), Make Teams is about $46 to $48 a month and Make Core about $14 to $15. n8n Cloud is €20 a month on Starter or €50 on Pro, billed annually, and Zapier Team is $169 a month billed annually, or $253.50 billed monthly. If you'd rather run your own server, n8n's Community edition has no license fee.

### Which is cheapest at 100,000 tasks a month?

n8n's self-hosted Community edition is the cheapest at that volume, with no license fee, though you pay for the server and upkeep. On cloud plans Make is the lowest, at no more than $144 to $177 a month on Core or $456 to $561 on Teams (its higher tier prices weren't readable, so those are ceilings), and Zapier Team is $599 a month billed annually. n8n Cloud Pro stops at 10,000 executions, so 20,000 runs means Enterprise or self-hosted Business at €667 a month.

### How does each one count usage?

Zapier counts each successful action as a task, and triggers, filters and paths are free. Make counts credits, at 1 per module run, including the trigger even when it finds no new data. n8n counts one execution for each run of the whole workflow, however many steps it has.

### What does a team of 20 need?

A team that size needs Zapier's Team plan, since Professional allows 1 user and Team allows 25. n8n and Make include unlimited users on every plan, so there you choose the plan by usage and features, such as Make Teams for team roles.

### Can you self-host them?

You can self-host n8n, but not Zapier or Make, which are cloud only. n8n's Community edition is self-hosted and fair-code, under the Sustainable Use License, and n8n Business is self-hosted only for now, with a waitlist for a cloud version.

### What changes for Zapier MCP in 2027?

Zapier MCP tool calls stop being free at noon Eastern time on January 5, 2027. After that, each successful call uses 1 task from your plan.

Reviews are editorial. Prices are checked on the vendor's own page and dated. List prices before tax, checked December 14, 2026. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this comparison run on your own shortlist and usage? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-compare-n8n-vs-zapier-vs-make) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [n8n: pricing](https://n8n.io/pricing/), checked December 23, 2026
- [n8n on GitHub](https://github.com/n8n-io/n8n), checked December 14, 2026
- [Zapier: pricing](https://zapier.com/pricing), checked December 14, 2026
- [Zapier: pricing, markdown version](https://zapier.com/pricing.md), checked December 14, 2026
- [Zapier help: how task usage is measured](https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier), checked December 14, 2026
- [Make: pricing](https://www.make.com/en/pricing), checked December 14, 2026
- [Make help: how features use credits](https://help.make.com/how-features-use-credits), checked December 14, 2026
- [Make help: adjustments to plans and pricing](https://help.make.com/adjustments-to-plans-and-pricing), checked December 14, 2026
- [**lowob** CORTEX: Zapier vs n8n](https://lowob.com/cortex/compare/zapier-vs-n8n/)
