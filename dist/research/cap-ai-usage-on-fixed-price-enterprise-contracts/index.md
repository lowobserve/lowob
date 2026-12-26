# How to cap AI usage on fixed-price enterprise contracts

Source: https://lowob.com/research/cap-ai-usage-on-fixed-price-enterprise-contracts/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: A vendor-side plan to cap AI usage on fixed-price enterprise deals: entitlement checks, hard vs soft limits, notice and rollout, with sourced examples.

**To cap AI usage on a fixed-price enterprise contract, check the customer's remaining allowance before every model call, warn at a soft limit, and stop or throttle at a hard one. This page is for the vendor who sells the contract and pays the model bill. If you are the buyer writing a cap into a contract, read lowob's [buyer-side cap clause guide](https://lowob.com/research/ai-usage-cap-contract-clause/) instead.**

**IN SHORT:** If you sell unlimited AI use at a fixed price, you're the one holding the risk. A cap turns that risk into a product rule, where a set amount of AI is included, the customer gets a warning near the limit, and there's a clear choice at the limit (stop, slow down or bill for extra). Measure real usage first, set the cap above normal use, and give existing customers notice.

## Key facts

| Fact | Detail |
| --- | --- |
| Anthropic spend limits by tier | Monthly caps: Start $500, Build $1,000, Scale $200,000; Custom has no cap; you can set your own limit below the tier cap ([Anthropic docs](https://platform.claude.com/docs/en/api/rate-limits)) |
| Anthropic at the cap | Requests return HTTP 429 until 00:00 UTC on the 1st, with error code `enforced_spend_limit_reached` and no `retry-after` header ([Anthropic docs](https://platform.claude.com/docs/en/api/rate-limits)) |
| Anthropic self-set limit | Reaching a limit you set returns HTTP 400 `invalid_request_error`, not 429 ([Anthropic docs](https://platform.claude.com/docs/en/api/rate-limits)) |
| Anthropic workspaces | Spend and rate limits can be set per workspace; they can't raise the organization's limits ([Anthropic docs](https://platform.claude.com/docs/en/api/rate-limits)) |
| GitHub Copilot budgets | Three levels: universal user-level, per-user override, enterprise or cost-center. User-level budgets always hard stop; enterprise and cost-center limits only notify unless "Stop usage when budget limit is reached" is on ([GitHub Docs](https://docs.github.com/en/copilot/tutorials/budgets/getting-started-with-budget-controls)) |
| LiteLLM budgets | `max_budget` and `budget_duration` per key, team or user; over-budget requests are refused before reaching the provider, default HTTP 422 `budget_exceeded`; router-enforced budgets return 429; unreadable spend returns 503 ([LiteLLM docs](https://docs.litellm.ai/docs/proxy/budgets)) |
| Chargebee entitlements | Metered limits per feature; the product calls the entitlement layer before an action; hard stops; upgrade prompt before 100% of quota; automatic overage billing ([Chargebee](https://www.chargebee.com/billing/entitlements/)) |
| HubSpot credits | $0.010 per credit; included monthly credits 500 on Starter, 3,000 on Professional, 5,000 on Enterprise; once you buy extra credits, the account limit is set by default at up to 50% above your monthly total and admins can change it; alerts at 75%, 85% and 90% and at the limit ([HubSpot](https://www.hubspot.com/pricing/service), [HubSpot Knowledge Base](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)) |
| Notion AI credits | Allotted per seat (1,500 Standard plus 500 Select a month on Business and Enterprise); admins can buy workspace-wide credits; owners get alerts at 80% and 100% ([Notion](https://www.notion.com/pricing)) |
| Zendesk | $1.50 committed or $2.00 pay-as-you-go per automated resolution; 5 or 10 included per agent per month; accounts on resolution allowances pay for overage by default or can choose to pause AI agents at the limit (Zendesk help center) ([Zendesk](https://www.zendesk.com/pricing/)) |

The GitHub terms come from a copy of its docs dated November 26, 2026.

## Why do fixed-price AI contracts need a usage cap?

The model costs you money on every request while the customer pays a flat fee, so one heavy account can cost more than it brings in. A cap lets you keep the price fixed for the customer without leaving your own cost open-ended.

It helps your customers too. A surprise bill hurts the relationship, and an allowance with a visible meter, presented as a product feature, lands better than a penalty they find in a footnote.

## What are AI credit overages?

An overage is usage beyond the credits a customer bought or was given. Vendors handle it by billing the extra at a set rate, blocking further use or letting the customer upgrade, and HubSpot, for example, lists $0.010 per credit beyond the included allowance. If you want the buyer's view, see [what are AI credit overages](https://lowob.com/research/what-are-ai-credit-overages/).

## How do the main platforms behave at the cap?

Some stop hard, some only warn and some bill automatically. The table shows what each one's documentation says, which **lowob** hasn't tested.

| System | Level | Hard or soft | What happens at the cap |
| --- | --- | --- | --- |
| Anthropic API | Organization or workspace | Hard | HTTP 429 until 00:00 UTC on the 1st; `enforced_spend_limit_reached` |
| Anthropic, self-set limit | Organization or workspace | Hard | HTTP 400 `invalid_request_error` |
| GitHub Copilot, user budget | User | Hard | Hard stop, always |
| GitHub Copilot, enterprise or cost center | Enterprise | Soft by default | Notifies, unless "Stop usage when budget limit is reached" is enabled |
| LiteLLM | Key, team or user | Hard | Refused before the provider; default 422 `budget_exceeded` |
| Chargebee entitlements | Feature | Either | Hard stop, upgrade prompt before 100%, or automatic overage billing |
| HubSpot credits | Account | Soft, then hard | Alerts at 75%, 85%, 90%; at the account limit, features that use credits pause until the next reset |

The Anthropic detail is worth a look. Hitting the tier cap returns a 429 with no `retry-after` header, while hitting a limit you set yourself returns a 400. A client that retries every 429 will keep failing until the cap resets, unless it reads the error code and stops. Document the error you return so your customers' developers don't have to guess.

## What is an entitlement check, and where does it sit?

It's a check that runs before every model call, asks "does this customer have allowance left?" and answers allow or deny. Chargebee describes the pattern as the product calling the entitlement layer before executing an action, then metering the use and billing any overage. LiteLLM does it at a gateway, refusing over-budget requests before they reach the model provider.

So the order is check, allow or deny, meter, then bill overage, and you can put it in your own code or in a gateway. **lowob**'s pages on [LLM gateways](https://lowob.com/research/what-is-an-llm-gateway/) and the [best gateways](https://lowob.com/research/best-llm-gateways/) cover the options.

## Hard stop, throttle or overage: which should you choose?

It depends on who the customer is and what a stop would cost them. A hard stop protects you fully but can break their workflow, a throttle slows them down but keeps things running, and overage billing keeps everyone working but moves the surprise to an invoice.

| Option | Protects your margin | Risk to the customer |
| --- | --- | --- |
| Hard stop | Fully | Work stops mid-task |
| Throttle | Partly | Slower responses |
| Overage billing | Fully, if the rate covers cost | Bill surprise |

For enterprise customers, **lowob** would use a soft warning, then overage billing at a rate you agreed up front, and only keep a hard stop as a backstop at a multiple of the cap.

## How do you set the cap number?

Measure first. Track AI cost per account for 30 days and look at the median (p50), the 95th percentile (p95, the level 95% of accounts stay under) and the 99th (p99), then set the cap at a multiple of p95. As an illustration, if p95 is $120 a month per account, a cap of 2 × p95 is $240. Those figures are invented, so use your own.

Then check that number against what the contract pays, because p95 only tells you how much customers use and says nothing about what you can afford. Say an account pays $1,000 a month and you've decided AI can cost at most 20% of that. Your ceiling is $200, so a $240 cap puts you $40 over on any account that reaches it. Set the included amount at $200 instead and bill overage above it. At a p95 of $120, that's still well above what 95% of accounts use, so few customers would ever notice. If the affordable number comes out below p95, a cap won't fix it on its own, and you need a higher price at renewal or a cheaper model behind the feature.

## How do you roll it out to existing customers?

Do it slowly, give notice and don't change the price. Here's **lowob**'s six-step plan:

1. Measure p50, p95 and p99 AI cost per account for 30 days.
2. Set the cap at a multiple of p95, or at what the contract can afford if that's lower.
3. Add the entitlement check before the model call.
4. Warn softly at 80% of the cap.
5. At 100%, bill overage at the agreed rate. Keep a hard stop as a backstop at a multiple of the cap.
6. Grandfather existing contracts for one term, with 90 days' notice.

The 80% and the 90 days are **lowob**'s suggestions and aren't published standards. The sources read here don't say how much notice enterprise customers expect, so check each contract's change clause.

## What should the contract say?

Keep it short. This is the clause skeleton **lowob** would start from, for your counsel to review:

- What is included (the allowance, per period, per account or per seat).
- How usage is measured and where the customer can see it.
- What happens at the soft limit and at the hard limit.
- The overage rate, if any, and when it is billed.
- How and when you can change the allowance, and how much notice you give.

This is general information, not legal advice. Have counsel review any contract language.

## What lowob would do

1. Start logging AI cost per account this week.
2. Pick one enterprise account and run the p95 exercise by hand.
3. Draft the in-product message a customer sees at 80% and at 100%.
4. Choose your default: stop, throttle or bill.
5. Write the notice letter before the code, so sales and legal can see the plan.

Want your AI pricing and caps reviewed? Book a **lowob** READ at [lowob.com/contact/?offer=read](https://lowob.com/contact/?offer=read).

## Common questions

### What is an AI credit overage?

It's usage beyond the credits a customer has bought or been given, and it can be billed at a set rate, blocked, or covered by an upgrade.

### Can you cap usage on a fixed-price contract after signing?

Only as far as the contract lets you. Many contracts need notice or consent to change what's included, so read the change clause and ask counsel. It's safer to grandfather existing customers for a term.

### What error does a customer see at the cap?

It depends on your system. Anthropic returns 429 with `enforced_spend_limit_reached` at its tier cap and 400 for a limit you set, and LiteLLM defaults to 422 `budget_exceeded`. Pick one and document it.

### How much notice do enterprise customers need?

**lowob**'s sources don't publish a number. The working assumption is 90 days, deferring to what each contract says.

### Can AI credits be negotiated as well as seat price?

Often, yes, on a business contract, and caps are one of the terms you can ask about. Small self-serve plans usually have fixed terms. The buyer's list is in [can you negotiate AI credits](https://lowob.com/research/ai-credits-explained/).

## Next move

Pick the one decision here that costs you the most, and bring it to a call.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=p5-cap-ai-usage-on-fixed-price-enterprise-c) Starts with a free one-hour consultation. [Or book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-cap-ai-usage-on-fixed-price-enterprise-c)

## Sources

- [Anthropic API rate limits](https://platform.claude.com/docs/en/api/rate-limits)
- [GitHub Docs: budget controls](https://docs.github.com/en/copilot/tutorials/budgets/getting-started-with-budget-controls)
- [LiteLLM budgets](https://docs.litellm.ai/docs/proxy/budgets)
- [Chargebee entitlements](https://www.chargebee.com/billing/entitlements/)
- [HubSpot Service Hub pricing](https://www.hubspot.com/pricing/service)
- [HubSpot Knowledge Base: credits and billing](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)
- [Notion pricing](https://www.notion.com/pricing)
- [Zendesk pricing](https://www.zendesk.com/pricing/)
- Related on **lowob**: [Credit-based pricing](https://lowob.com/research/credit-based-pricing/), [Budget predictability](https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/), [AI budgets 2027](https://lowob.com/research/ai-budgets-2027/)

Checked December 20, 2026, except the GitHub terms. By **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to cap AI usage on fixed-price enterprise contracts. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/cap-ai-usage-on-fixed-price-enterprise-contracts/](https://lowob.com/research/cap-ai-usage-on-fixed-price-enterprise-contracts/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a check of the cap against what the contract pays, with a worked example.
- December 23, 2026: Corrected how HubSpot's account limit works and what Anthropic's error tells a client at the cap.
- December 20, 2026: First published.
