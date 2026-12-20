# How to cap AI usage on fixed-price enterprise contracts

Source: https://lowob.com/research/cap-ai-usage-on-fixed-price-enterprise-contracts/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: A vendor-side plan to cap AI usage on fixed-price enterprise deals: entitlement checks, hard vs soft limits, notice and rollout, with sourced examples.

<section id="answer">

**To cap AI usage on a fixed-price enterprise contract, check the customer's remaining allowance before every model call, warn at a soft limit, and stop or throttle at a hard one. This page is for the vendor who sells the contract and pays the model bill. If you are the buyer writing a cap into a contract, read **lowob**'s [buyer-side cap clause guide](/research/ai-usage-cap-contract-clause/) instead.**

</section>

**IN SHORT:** A fixed price with unlimited AI use leaves you holding the risk. A cap turns that risk into a product rule: so much AI included, a warning near the limit, and a clear choice at the limit (stop, slow down or bill for extra). Measure real usage first, set the cap above normal use, and give existing customers notice.

## Key facts

| Fact | Detail |
|---|---|
| Anthropic spend limits by tier | Monthly caps: Start $500, Build $1,000, Scale $200,000; Custom has no cap; you can set your own limit below the tier cap ([Anthropic docs](https://platform.claude.com/docs/en/api/rate-limits)) |
| Anthropic at the cap | Requests return HTTP 429 until 00:00 UTC on the 1st, with error code `enforced_spend_limit_reached` and no `retry-after` header ([Anthropic docs](https://platform.claude.com/docs/en/api/rate-limits)) |
| Anthropic self-set limit | Reaching a limit you set returns HTTP 400 `invalid_request_error`, not 429 ([Anthropic docs](https://platform.claude.com/docs/en/api/rate-limits)) |
| Anthropic workspaces | Spend and rate limits can be set per workspace; they can't raise the organization's limits ([Anthropic docs](https://platform.claude.com/docs/en/api/rate-limits)) |
| GitHub Copilot budgets | Three levels: universal user-level, per-user override, enterprise or cost-center. User-level budgets always hard stop; enterprise and cost-center limits only notify unless "Stop usage when budget limit is reached" is on ([GitHub Docs](https://docs.github.com/en/copilot/tutorials/budgets/getting-started-with-budget-controls)) |
| LiteLLM budgets | `max_budget` and `budget_duration` per key, team or user; over-budget requests are refused before reaching the provider, default HTTP 422 `budget_exceeded`; router-enforced budgets return 429; unreadable spend returns 503 ([LiteLLM docs](https://docs.litellm.ai/docs/proxy/budgets)) |
| Chargebee entitlements | Metered limits per feature; the product calls the entitlement layer before an action; hard stops; upgrade prompt before 100% of quota; automatic overage billing ([Chargebee](https://www.chargebee.com/billing/entitlements/)) |
| HubSpot credits | $0.010 per credit; included monthly credits 500 on Starter, 3,000 on Professional, 5,000 on Enterprise; limit up to 50% above allocation; alerts at 75%, 85% and 90% and at the limit ([HubSpot](https://www.hubspot.com/pricing/service), [HubSpot Knowledge Base](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)) |
| Notion AI credits | Allotted per seat (1,500 Standard plus 500 Select a month on Business and Enterprise); admins can buy workspace-wide credits; 80% and 100% alerts not published on the source page ([Notion](https://www.notion.com/pricing)) |
| Zendesk | $1.50 committed or $2.00 pay-as-you-go per automated resolution; 5 or 10 included per agent per month; behavior at the limit and notice terms not published on the pricing page ([Zendesk](https://www.zendesk.com/pricing/)) |

The GitHub row comes from a copy stored on November 26, 2026.

## Why do fixed-price AI contracts need a usage cap?

Because the model costs you money per request while the customer pays a flat fee. One heavy account can cost more than it brings in. A cap is how you keep the price fixed for the customer without leaving cost open-ended for you.

It also helps customers. A hard bill surprise hurts a relationship. Framing the cap as a product feature, an allowance with a visible meter, lands better than a penalty found in a footnote.

## What are AI credit overages?

An overage is usage beyond the credits a customer bought or was given. Vendors handle it in one of three ways: bill the extra at a set rate, block further use, or let the customer upgrade. HubSpot, for example, lists $0.010 per credit beyond the included allowance. The buyer's view is in [what are AI credit overages](https://lowob.com/research/what-are-ai-credit-overages/).

## How do the main platforms behave at the cap?

They split into hard stops, soft warnings and automatic billing. The table shows what the documentation says, not what **lowob** tested.

| System | Level | Hard or soft | What happens at the cap |
|---|---|---|---|
| Anthropic API | Organization or workspace | Hard | HTTP 429 until 00:00 UTC on the 1st; `enforced_spend_limit_reached` |
| Anthropic, self-set limit | Organization or workspace | Hard | HTTP 400 `invalid_request_error` |
| GitHub Copilot, user budget | User | Hard | Hard stop, always |
| GitHub Copilot, enterprise or cost center | Enterprise | Soft by default | Notifies, unless "Stop usage when budget limit is reached" is enabled |
| LiteLLM | Key, team or user | Hard | Refused before the provider; default 422 `budget_exceeded` |
| Chargebee entitlements | Feature | Either | Hard stop, upgrade prompt before 100%, or automatic overage billing |
| HubSpot credits | Account | Soft, then limit | Alerts at 75%, 85%, 90%; limit up to 50% above allocation |


Notice the Anthropic detail. Hitting the tier cap returns a 429, hitting a limit you set yourself returns a 400, and the 429 carries no `retry-after` header. A client that retries on 429 has no signal for when to stop. Document the error you return so your customers' developers don't have to guess.

## What is an entitlement check, and where does it sit?

It's a check, run before every model call, that asks "does this customer have allowance left?" and answers allow or deny. Chargebee describes the pattern: the product calls the entitlement layer before executing an action, then meters the use and bills any overage. LiteLLM does it at a gateway, refusing over-budget requests before they reach the model provider.

The pattern is check, allow or deny, meter, then bill overage. Put it in your own code or in a gateway. **lowob**'s pages on [LLM gateways](https://lowob.com/research/what-is-an-llm-gateway/) and the [best gateways](https://lowob.com/research/best-llm-gateways/) cover the options.

## Hard stop, throttle or overage: which should you choose?

Choose by who the customer is and what a stop costs them. A hard stop protects you fully and can break their workflow. A throttle slows them but keeps things running. Overage billing keeps everyone working and moves the surprise to an invoice.

| Option | Protects your margin | Risk to the customer |
|---|---|---|
| Hard stop | Fully | Work stops mid-task |
| Throttle | Partly | Slower responses |
| Overage billing | Fully, if the rate covers cost | Bill surprise |

For enterprise customers, **lowob** would use a soft warning, then overage billing at a pre-agreed rate, with a hard stop only as a backstop at a multiple of the cap.

## How do you set the cap number?

Measure first. Track AI cost per account for 30 days and look at the median (p50), the 95th percentile (p95, the level 95% of accounts stay under) and the 99th (p99). Set the cap at a multiple of p95. As an illustration, if p95 is $120 a month per account, a cap of 2 × p95 is $240. The figures are invented; use your own.

## How do you roll it out to existing customers?

Slowly, with notice, and without changing the price. **lowob**'s six-step plan:

1. Measure p50, p95 and p99 AI cost per account for 30 days.
2. Set the cap at a multiple of p95.
3. Add the entitlement check before the model call.
4. Warn softly at 80% of the cap.
5. Hard stop or throttle at 100%.
6. Grandfather existing contracts for one term, with 90 days' notice.

The 80% and the 90 days are **lowob**'s suggestions, not published standards. How much notice enterprise customers expect isn't stated in the sources read here, so check each contract's change clause.

## What should the contract say?

Keep it short. The clause skeleton **lowob** would start from, for your counsel to review:

- What is included (the allowance, per period, per account or per seat).
- How usage is measured and where the customer can see it.
- What happens at the soft limit and at the hard limit.
- The overage rate, if any, and when it is billed.
- How and when you can change the allowance, and how much notice you give.

This is general information, not legal advice. Have counsel review any contract language.

## What we'd do

1. Start logging AI cost per account this week.
2. Pick one enterprise account and run the p95 exercise by hand.
3. Draft the in-product message a customer sees at 80% and at 100%.
4. Choose your default: stop, throttle or bill.
5. Write the notice letter before the code, so sales and legal see the plan.

Want your AI pricing and caps reviewed? Book a **lowob** READ at [lowob.com/contact/?offer=read](https://lowob.com/contact/?offer=read).

## Common questions

### What is an AI credit overage?

Usage beyond the credits a customer has bought or been given. It can be billed at a set rate, blocked, or covered by an upgrade.

### Can you cap usage on a fixed-price contract after signing?

Only as far as the contract lets you. Many contracts need notice or consent to change what is included, so read the change clause and ask counsel. Grandfathering existing customers for a term is the safer path.

### What error does a customer see at the cap?

It depends on your system. Anthropic returns 429 with `enforced_spend_limit_reached` at its tier cap and 400 for a limit you set. LiteLLM defaults to 422 `budget_exceeded`. Pick one and document it.

### How much notice do enterprise customers need?

Not published in **lowob**'s sources. The working assumption is 90 days, deferring to what each contract says.

### Can AI credits be negotiated as well as seat price?

Yes, and caps are one of the terms buyers ask about. See [can you negotiate AI credits](https://lowob.com/research/can-you-negotiate-ai-credits/) for the buyer's list.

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

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [How to Write a Usage Cap Into an AI Contract: Six Clauses, With the Terms Vendors Already Publish](https://lowob.com/research/ai-usage-cap-contract-clause/)
- [Credit-Based Pricing: How to Design AI Credits That Sell](https://lowob.com/research/credit-based-pricing/)
- [Flat seat vs consumption pricing for AI tools: which is easier to budget?](https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [AI in 2027: The Money Moves From Building to Proving](https://lowob.com/research/ai-budgets-2027/)
- [What Changed in AI Pricing: December 2026](https://lowob.com/research/ai-pricing-changes-december-2026/)
- [The Best LLM Gateways and Inference Platforms for 2027](https://lowob.com/synapse/stack/model-gateways-and-inference/)
