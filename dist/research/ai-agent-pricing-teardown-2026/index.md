# How 20 AI Companies Price Their Agents Going Into 2027 (Teardown)

Source: https://lowob.com/research/ai-agent-pricing-teardown-2026/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Revenue

> Summary: lowob read 20 public AI agent pricing pages. 14 pair a recurring fee with metered usage; one is pure outcome pricing. Model, unit, price and overage for each.

**Most AI companies price agents with a recurring fee plus metered usage.** A read of 20 public pricing pages in November 2026 found that 14 pair a subscription, seat or plan fee with an allowance of credits, minutes or resolutions, 4 charge mainly per unit, 1 (Fin, at $0.99) uses pure outcome pricing, and 1 (Relevance AI) publishes neither a model nor a price. About half give an explicit rate for going over the limit.

![Of 20 AI agent pricing pages checked in November 2026, 14 pair a recurring fee with metered usage, 4 charge mainly per unit, 1 uses pure outcome pricing and 1 publishes no pricing model.](https://lowob.com/research/ai-agent-pricing-teardown-2026/ai-agent-pricing-teardown-2026-models.svg)

**IN SHORT:** A hybrid price is the norm in this sample, which means a fee to get in, an allowance to show value, and a meter for the rest. Pure outcome pricing is rare, at one page in 20. What separates a good pricing page from a bad one is a unit a buyer can understand and a published overage rate.

## Key facts

|  |  |
| --- | --- |
| Pricing pages reviewed | 20, checked November 28, 2026 (Salesforce rechecked December 13, Retell AI December 14, Fin and Grok Build prices December 23) |
| Recurring fee plus metered usage | 14 of 20 |
| Mainly pay per unit (credits or minutes) | 4 of 20 |
| Pure outcome pricing | 1 of 20 (Fin, $0.99 per outcome) |
| Priced directly per resolution or outcome | 3 of 20 (Fin, Zendesk, Gorgias), plus HubSpot, which bills resolutions in credits |
| Price not published | 2 of 20 (Relevance AI and Gorgias), plus several enterprise tiers |
| Free plan, credits or allowance offered | 11 of 20 |
| Lowest published per-unit voice rate | $0.05 per minute hosting fee (Vapi), plus provider costs |
| Method | Vendor pricing pages and docs only; no hands-on testing |

## How this was done

The sample is 20 products from companies selling AI agents or agent-like products across sales and CRM, customer support, automation, coding and app building, general assistants and voice. Each one's own pricing page or docs was read on November 28, 2026, to record the pricing model, the billing unit, the list price, what happens beyond the included amount, and any free tier. Salesforce and Fin have separate rows because they're priced separately, although Salesforce [completed its purchase of Fin](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/) on September 10, 2026. Nobody tested the products or negotiated prices, and large customers may not pay list price. Where a page didn't say something, the table says "not stated." This page is refreshed monthly, and each row is also a record in the statistics dataset with the value, unit, date and source URL.

## The 20-row table

| # | Company and product | Model | Billing unit | List price | Beyond the allowance | Free tier | Checked |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Salesforce Agentforce | Usage (credits) | Flex Credit; 20 per agent action | $500 per 100,000 credits ($0.005 each; $0.10 per action), or $2 per conversation for customer-facing agents | Billed at contracted rate, monthly in arrears; "no overage penalty" | Not stated; Agentforce 1 Editions (Max Edition) include 2.75M Flex Credits per org per year | 2026-12-13 |
| 2 | Microsoft Copilot Studio | Usage (credits) | Copilot Credit; 5 per agent action, 2 per generative answer | $200 per 25,000-credit pack per month; pay as you go also offered | Agents blocked at 125% of prepaid capacity unless a pay-as-you-go meter is set | $200 Azure credit for 30 days with a free Azure account (not counted as a free tier) | 2026-11-28 |
| 3 | HubSpot Agent Hub (formerly Breeze agents) | Fee plus credits | HubSpot Credit; 50 per Customer Agent resolution | $0.010 per credit; packs of 1,000 for $10 | Billed per credit at the pay-as-you-go rate above the monthly limit; features can be paused; unused credits expire monthly | Free CRM at $0; paid plans include 500 (Starter), 5,000 (Professional), 10,000 (Enterprise) credits | 2026-11-28 |
| 4 | Fin (formerly Intercom, owned by Salesforce) | Outcome | Outcome (resolution or configured handoff) | $0.99 per outcome; $1.99 per voice outcome; $49 monthly minimum with 50 outcomes included when used with an existing help desk | At most one outcome per conversation; spending limits and alerts available | 14-day free trial (not counted as a free tier) | 2026-11-28; prices 2026-12-23 |
| 5 | Zendesk AI agents | Fee plus outcome | Automated resolution | Plans from $19 per agent per month (annual); $1.50 committed or $2.00 pay-as-you-go per resolution | Usage beyond allowance billed on consumption | 5 resolutions per agent per month (Team plans), 10 (Suite Professional) | 2026-11-28 |
| 6 | Gorgias AI Agent | Fee plus outcome | Resolved conversation | Not stated on the page | Not stated | Not stated | 2026-11-28 |
| 7 | Freshworks Freddy AI Agent | Fee plus usage | Session | $49 per 100 extra sessions; Copilot $29 per agent per month | Additional sessions at $49 per 100 | First 500 sessions on Growth, Pro and Enterprise, once and not monthly | 2026-11-28 |
| 8 | Lindy | Seat plus credits | Credit; 2 to 2,500 per task | Team $49.99 a month for 5,000 credits, billed per active user (the page's meta description still says $29.99) | Actions pause until the next cycle, or top up at $10 per 1,000 credits | $50 in credits for 7 days | 2026-11-28 |
| 9 | Relevance AI | Custom | Actions and vendor credits (custom) | Not published; talk to sales | Not stated | Not described | 2026-11-28 |
| 10 | Zapier Agents | Tier plus allowance | Activity | Pro: $400 billed annually ($33.33 a month) for 1,500 activities a month | Not stated for Agents | 400 activities a month | 2026-11-28 |
| 11 | Clay | Tier plus credits | Action and data credit | Launch $167 a month on annual billing ($185 monthly); data credits from $0.05 each | Extra data credits at a 30% premium (Launch, Growth) | 500 actions and 100 data credits a month | 2026-11-28 |
| 12 | Devin | Tier plus quota | Usage quota (unit not named) | Pro $20, Teams $80, Max $200 a month | Extra usage at API pricing (Pro, Max) | Free plan with a light quota | 2026-11-28 |
| 13 | Grok Build (formerly Cursor) | Tier plus usage pool | Shared AI usage pool, refreshed weekly | Plus $8 (Grok models only), Premium $30, Super $100, Ultra $200 a month; Teams from $30 per user in xAI's docs (the pricing page shows no Teams price); pool is shared with Grok | Top-offs, or wait for the weekly refresh | Free plan, limited | 2026-11-28; prices 2026-12-23 |
| 14 | GitHub Copilot | Seat plus credits | GitHub AI Credit | Pro $10 (1,500 credits), Pro+ $39 (7,000), Max $100 (20,000); Business $19 and Enterprise $39 per seat | $0.01 per extra AI credit (Business, Enterprise) | Copilot Free | 2026-11-28 |
| 15 | Replit Agent | Tier plus credits | Usage credits (effort-based) | Core $20 a month ($18 annual) with $20 of credits; Pro $100 with $100 | Not stated on the pricing page | Free Mode limits on Core | 2026-11-28 |
| 16 | Lovable | Tier plus credits | Credit | Pro $25 and Business $50 a month, each listing 100 monthly credits | On-demand top-ups; rollovers | Free plan | 2026-11-28 |
| 17 | Anthropic Claude | Seat plus usage | Seat, then usage at API rates | Pro $20; Max $100; Team $25 standard or $125 premium per seat monthly; Enterprise $20 per seat annual, 20-seat minimum | Usage credits at standard API rates; Enterprise usage billed at API rates | Free plan | 2026-11-28 |
| 18 | Retell AI | Usage | Minute | About $0.07 per minute on the cheapest published mix to about $0.12 on Retell's own stack; voice infrastructure $0.055 per minute | Pay as you go; first 20 concurrent calls free, then $8 each a month | $10 in free credits | 2026-12-14 |
| 19 | Vapi | Usage | Minute | $0.05 per minute hosting, providers at cost; Core plan $29 a month | Pay as you go | $5 in free credits | 2026-11-28 |
| 20 | ElevenLabs ElevenAgents | Tier plus minutes | Call minute | Starter $6 (75 min), Creator $22 (275), Pro $99 (1,238), Scale $299 (3,738), Business $990 (12,375) a month, standard monthly rates (first-month and Black Friday promotions also shown) | Extra-minute rate not clearly labeled on the page; LLM costs extra | 15 minutes a month | 2026-11-28 |

Some of the fine print is worth knowing about. Clay's plan cards show $167 for Launch and $446 for Growth, but those are the annual billing rates, and it's $185 and $495 if you pay monthly. Lindy's page says it never sends a surprise bill but its meta description quotes an old price, and ElevenLabs lists hosting rates whose column labels don't line up. When a vendor's page contradicts itself, ask for the order form.

## What patterns show up?

**The hybrid is the default.** Fourteen of twenty charge a recurring fee and include an allowance, then meter what's beyond it, so a buyer can see value before the meter starts. Pure usage pricing shows up mainly in infrastructure-like products (voice minutes at Retell and Vapi) and in enterprise platforms that sell prepaid capacity (Salesforce, Microsoft).

**Outcome pricing is rare.** Only Fin charges purely per outcome, while Zendesk and Gorgias charge per resolution but alongside a helpdesk plan. HubSpot bills its Customer Agent per resolution too, in credits. Outcome pricing needs an outcome both sides can count, and support resolution is one of the few that qualifies. Fin's terms show the work involved, with no charge if Fin can't answer or the customer asks for a human, and at most one outcome per conversation. A handoff you've set up as part of a workflow does count, so read the definition before you compare rates.

**Credits are everywhere, and they don't compare.** Salesforce, Microsoft, HubSpot, Lindy, Clay, GitHub, Replit and Lovable all sell credits, and each credit means something different. A HubSpot credit is $0.010, a Salesforce credit $0.005, a GitHub AI credit $0.01 on overage. What you want to know is cost per task, and the explainer on [AI credits](https://lowob.com/research/ai-credits-explained/) shows how to convert.

**Overage terms are the weak spot.** About half of the pages give an explicit overage rate, and the rest either say extra usage is billed or don't say. Microsoft's docs are unusually clear about enforcement, since agents are blocked at 125% of prepaid capacity unless you set a pay-as-you-go meter.

**Free tiers are small.** Eleven offer a free plan or free credits (time-limited trials and allowances inside paid plans don't count). It's usually enough to see the product work but not enough to run a workflow, like 15 call minutes at ElevenLabs, $5 of credit at Vapi or $10 of credit at Retell.

**Coding tools moved from flat to metered.** GitHub moved Copilot to usage-based billing with GitHub AI Credits from June 1, 2026 (annual Pro and Pro+ subscribers move when their plan ends), and Devin, Grok Build (formerly Cursor), Replit and Claude all describe usage allowances that reset daily, weekly or monthly rather than unlimited use.

## Worked example: one task, three pricing models

These numbers are illustrative. Say a support team gets 4,000 conversations a month and an AI agent resolves 2,000 of them.

| Model | Example vendor | How they were counted | Monthly AI cost |
| --- | --- | --- | --- |
| Pure outcome | Fin | 2,000 outcomes × $0.99 | $1,980 |
| Fee plus outcome | Zendesk, 10 agents on Suite Professional | 100 included resolutions; 1,900 × $2.00, assuming the pay-as-you-go rate applies (Zendesk's page doesn't say which rate covers usage above the allowance) | $3,800 in resolutions, plus seats |
| Fee plus credits | HubSpot | 2,000 × 50 credits = 100,000 credits × $0.010 | $1,000, less included credits, plus seats |

Unit prices alone don't tell you the bill, and the seat fees sit outside this table, so always price your own volume. On Zendesk's committed rate of $1.50, the same 1,900 resolutions would come to $2,850. Fin also bills configured handoffs, so its line would be higher if some of the other 2,000 conversations end that way.

Salesforce shows how much the unit matters, because it sells the same agent two ways. At $2 a conversation you'd pay for all 4,000 conversations, resolved or not, which is $8,000. On Flex Credits at $0.10 an action, the same 4,000 come to $1,600 if each one takes four actions. The two cost the same at 20 actions a conversation, and you can't mix them in one org, so count the actions in a pilot before you pick ([Agentforce pricing](https://lowob.com/research/salesforce-agentforce-pricing/)).

## What should you copy?

If you're pricing your own AI product, here's what the better pages do. For more depth, see the guide to [pricing an AI product](https://lowob.com/research/how-to-price-an-ai-product/).

- [ ] **Name a unit the buyer understands.** Resolutions, minutes and sessions beat abstract credits. If you must use credits, publish credits per action, as HubSpot and Microsoft do.
- [ ] **Publish the overage rate.** GitHub's $0.01 per AI credit and Lindy's $10 per 1,000 extra credits remove a reason not to buy.
- [ ] **Offer a commit discount.** Zendesk shows $1.50 committed against $2.00 pay as you go. That's a reason to sign a bigger deal.
- [ ] **Give a stop switch.** Lindy pauses actions at the limit, and Zapier pauses Zaps if pay-per-task is off. Buyers who fear runaway bills will pay for control.
- [ ] **Define the outcome in writing.** If you charge per outcome, say what isn't billed, as Fin does.
- [ ] **Keep the free tier honest.** It should be enough to see one task work end to end.

What you shouldn't copy are headline prices that differ from the plan table, units with no published conversion to tasks, and enterprise-only pages for products sold to small teams.

## How to test it

This teardown is based on vendor documentation and public pricing as of November 2026. The next step would be to run the same three tasks (answer a support question, enrich a lead, draft and send an email) through each relevant product for a month, record units burned per task, and compare the invoice to the list price. The same test would also ask each vendor what its order form says about overage and what happens by default at 100% and 125% of allowance.

## Verdict by use case

| Use case | Preferred model for a buyer | Why |
| --- | --- | --- |
| Customer support agents | Outcome, with a written definition | Ties cost to the result you want; Fin's terms show how to limit disputes |
| Sales and CRM agents | Fee plus credits, with a cap | Tasks vary too much for one outcome; caps protect the budget |
| Coding agents | Seat plus allowance, with a budget | Predictable per developer; budgets stop heavy users draining a pool |
| Voice agents | Per minute | Minutes track cost and value closely; watch add-ons and concurrency fees |
| Automation platforms | Tier plus allowance, pause at limit | Background workflows can run unattended; pausing beats surprise bills |

For the trade-offs between models in more depth, see [seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/).

## What lowob would do

1. Pick the three competitors closest to you from this table and write down their unit, allowance and overage rate.
2. Convert each to cost per task for your buyer's typical month.
3. Decide your unit: a task outcome if you can count it cleanly, otherwise a credit with a published per-action rate.
4. Publish your overage rate and a stop switch on your pricing page.
5. Add a committed rate below pay as you go to reward bigger contracts.
6. Put a monthly reminder on the calendar to recheck competitors' pages.

The [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/) is free, and it works out cost per task and gross margin under four pricing models. There are also [more free tools](https://lowob.com/tools/).

## Common questions

### How do most AI companies price their agents?

With a recurring fee plus metered usage. In the 20-page sample, 14 pair a subscription, seat or plan fee with an allowance of credits, minutes or resolutions, and charge for usage beyond it.

### Who uses pure outcome pricing for AI agents?

In the sample, only Fin (formerly Intercom, now owned by Salesforce), at $0.99 per outcome. If you run it on an existing help desk there's a $49 monthly minimum that includes 50 outcomes ([Fin pricing](https://fin.ai/pricing), checked December 23, 2026). Zendesk and Gorgias also charge per resolution, but on top of a helpdesk plan.

### What is a typical price per AI agent action?

There isn't one, because units differ. A Salesforce agent action is 20 Flex Credits, or $0.10, while a Microsoft Copilot Studio agent action is 5 credits, about $0.04 at pack rates, and a HubSpot Customer Agent resolution is 50 credits, or $0.50.

### How are AI voice agents priced?

Per minute. Retell itemizes its price, with $0.055 per minute for voice infrastructure plus model, voice and telephony, which comes to about $0.12 per minute on its own stack. Vapi charges a $0.05 per minute hosting fee plus provider costs at cost, and ElevenLabs bundles minutes into monthly plans.

### Do AI agent vendors publish overage rates?

About half of the sample did. GitHub charges $0.01 per extra AI credit on Business and Enterprise, Freshworks charges $49 per 100 extra sessions, and Lindy sells top-ups at $10 per 1,000 credits. Others say only that extra usage is billed.

### Do AI agent companies offer free tiers?

Most do. 11 of the 20 offer a free plan, free credits or a free allowance, though it's often small. ElevenLabs gives 15 call minutes, Retell $10 in credits and Vapi $5.

### What should I copy for my own AI pricing?

Copy a clear unit, a published overage rate, an included allowance that shows value, and controls such as pausing or caps. Stay away from units buyers can't relate to a task.

### How often is this teardown updated?

It's updated monthly. Every row carries the date the vendor's own page was checked, and vendors change prices often, so their pages win if they differ.

In this series · AI pricing

- [Seat vs Usage Pricing (and Outcomes): How to Choose for an AI Product](https://lowob.com/research/seats-usage-or-outcomes/) Choosing a model: hub
- [How to Price an AI Product](https://lowob.com/research/how-to-price-an-ai-product/) How-to
- [Usage-Based Pricing for AI](https://lowob.com/research/what-is-usage-based-pricing-for-ai/) Usage-based
- [Seat-Based Pricing for AI](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) Seat-based
- [What Is Outcome-Based Pricing for AI?](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/) Outcome-based
- [What Is Hybrid Pricing for AI Products?](https://lowob.com/research/what-is-hybrid-pricing-for-ai/) Hybrid
- [What Is a Value Metric in Pricing? Examples, Tests and AI Metrics](https://lowob.com/research/what-is-a-value-metric/) Value metric
- [Per-Resolution vs Per-Outcome Pricing: What Changed and What to Check](https://lowob.com/research/per-resolution-vs-per-outcome-pricing/) Per-resolution vs per-outcome
- [AI Credits Explained: What One Costs, How They Burn, and How to Budget](https://lowob.com/research/ai-credits-explained/) Credits
- [AI Credit Cost Calculator: Credits Used, Monthly Cost and Overage Risk](https://lowob.com/research/ai-credit-cost-calculator/) Calculator
- [What Are AI Credit Overages? What Happens When Credits Run Out](https://lowob.com/research/what-are-ai-credit-overages/) Overages
- [AI Pricing Statistics for 2027 Planning: 42% of AI Builders Now Charge by Usage](https://lowob.com/research/ai-pricing-statistics-2026/) Statistics

In the **groundcontrol** directory

[Fin](https://lowob.com/research/ground-control/directory/#fin)

## Next move

A good exercise this week is to put your own pricing page in row 21 of this table and see where it's vague. Then compare against the wider market numbers in [AI Pricing Statistics for 2027 Planning: 42% of AI Builders Now Charge by Usage](https://lowob.com/research/ai-pricing-statistics-2026/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Microsoft: Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio)
- [Microsoft Learn: Copilot Studio billing rates and management](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management)
- [HubSpot Credits](https://www.hubspot.com/products/artificial-intelligence/credits)
- [HubSpot pricing: suite](https://www.hubspot.com/pricing/suite)
- [Intercom: pricing (Fin AI Agent)](https://www.intercom.com/pricing)
- [Zendesk: pricing](https://www.zendesk.com/pricing/)
- [Gorgias: pricing](https://www.gorgias.com/pricing)
- [Freshworks: Freshdesk pricing](https://www.freshworks.com/freshdesk/pricing/)
- [Lindy: pricing](https://www.lindy.ai/pricing)
- [Relevance AI: pricing](https://relevanceai.com/pricing)
- [Zapier: pricing](https://zapier.com/pricing)
- [Clay: pricing](https://www.clay.com/pricing)
- [Devin: pricing](https://devin.ai/pricing)
- [Grok: pricing](https://grok.com/pricing) (cursor.com/pricing redirects here)
- [GitHub Docs: Copilot plans](https://docs.github.com/en/copilot/get-started/plans)
- [Replit: pricing](https://replit.com/pricing)
- [Lovable: pricing](https://lovable.dev/pricing)
- [GitHub Changelog: Copilot is moving to usage-based billing (Apr 27, 2026)](https://github.blog/changelog/2026/04/27/github-copilot-is-moving-to-usage-based-billing/)
- [Claude: pricing](https://claude.com/pricing)
- [Retell AI: pricing](https://www.retellai.com/pricing)
- [Vapi: pricing](https://vapi.ai/pricing)
- [ElevenLabs: ElevenAgents pricing](https://elevenlabs.io/pricing/agents)

Salesforce checked December 13, 2026, Retell AI December 14, Fin and Grok Build prices December 23, and other rows November 28, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How 20 AI Companies Price Their Agents Going Into 2027 (Teardown). **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/ai-agent-pricing-teardown-2026/](https://lowob.com/research/ai-agent-pricing-teardown-2026/)

BibTeX

```
@online{lowob2026aiagentpricingteardown20,
  author  = {{lowob RESEARCH}},
  title   = {How 20 AI Companies Price Their Agents Going Into 2027 (Teardown)},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/ai-agent-pricing-teardown-2026/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the note on Clay's prices, which differ by annual or monthly billing, made clear that Freshworks' 500 free sessions are given once, and added Salesforce's $2 per conversation option with a worked comparison.
- December 23, 2026: Rechecked Fin and Grok Build prices, added Fin's $49 minimum to the table, and corrected the count of products with no published price to two.
- Dec 14, 2026: Retell AI per-minute price corrected to its itemized list.
- December 13, 2026: Salesforce row: Agentforce 1 Editions (Max Edition) include 2.75M Flex Credits a year, per Salesforce's pricing page checked December 13, 2026.
- Dec 9, 2026: Refocused for 2027 planning. Figures are unchanged and keep their original dates.
- Nov 29, 2026: First published.
