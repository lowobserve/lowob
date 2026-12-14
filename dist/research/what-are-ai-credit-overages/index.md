# AI Credit Overages Explained: What Happens When You Run Out

Source: https://lowob.com/research/what-are-ai-credit-overages/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-13
Function: Revenue

> Summary: AI credit overage is usage past your included or prepaid credits. Vendors bill it at the contract rate, at a 20-43% premium, or block the agent.

<section id="answer">

**AI credit overage is any usage past the credits, resolutions or units you bought or were given. Vendors handle it in three ways: bill it at your contract rate, bill it at a pay-as-you-go premium (20% to 43% at the vendors below), or stop the feature at a hard limit. Unused credits rarely roll over, so overage risk runs both ways.**

</section>

**IN SHORT:** Overage is the price of being wrong about your usage. Be wrong on the high side and you pay a premium or hit a wall. Be wrong on the low side and you lose credits that expire. Know your vendor's rule for each case before you sign, and forecast weekly once you go live.

How do other AI products charge? The [AI Pricing Index](https://lowob.com/research/ai-pricing-index/) tracks 26 of them, including where the meter price is missing.

## Key facts

| Fact | Detail |
|---|---|
| Salesforce | "No overage penalty": extra Flex Credits billed at your contracted rate, monthly in arrears; no rollover ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Microsoft | Agents blocked at 125% of prepaid capacity unless overage bills to pay-as-you-go ([Microsoft Learn](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management)) |
| Microsoft rates | $200 per 25,000-credit pack (~$0.008); $0.01 pay-as-you-go; unused pack credits don't roll over ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |
| HubSpot | $0.010 per credit; $10 per 1,000-credit pack; limit set automatically to 50% above monthly credits once packs are bought; features pause at the limit ([HubSpot](https://www.hubspot.com/products/artificial-intelligence/credits), [HubSpot KB](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)) |
| Zendesk | Automated resolutions $1.50 committed, $2.00 pay-as-you-go; at the limit an account either allows overage or pauses the AI agent ([Zendesk](https://www.zendesk.com/pricing/), [Zendesk help center](https://support.zendesk.com/hc/en-us/articles/5352026794010-About-automated-resolutions-for-AI-agents)) |
| Datadog Agent Observability | Extra spans per 10,000: $3.50 annual, $4.20 monthly, $5 on-demand ([Datadog](https://www.datadoghq.com/pricing/?product=llm-observability)) |
| Braintrust and Langfuse | Braintrust overage credits $1 each; Langfuse $8 per 100,000 units ([Braintrust](https://www.braintrust.dev/pricing), [Langfuse](https://langfuse.com/pricing)) |

## What is AI credit overage?

**Overage** is usage beyond your allowance. The allowance can be credits included in a plan, credits you prepaid, or a commitment you signed. Three related terms:

- **Included credits:** what comes with the plan at no extra charge.
- **Committed usage:** what you agreed to buy, usually at a discount, whether you use it or not.
- **Pay-as-you-go (PAYG):** usage billed after the fact with no commitment, often at a higher unit price.

Overage usually means one of two things. You run past included credits and start paying per unit. Or you run past a commitment and start paying the PAYG rate, which is where the premiums hide.

The **overage rate** is the price of each unit past the allowance. Find that number first, because it can equal the committed rate, exceed it, or not exist at all if the vendor stops the feature instead.

## What happens when AI credits run out?

Each vendor publishes a different rule. Here is what their own pages said on December 12, 2026.

**What happens when the credits run out.** Published behavior as of Dec 12, 2026; Zendesk hard stop and expiry are from its help center.

| Vendor | Past the allowance | Hard stop | Unused credits roll over |
|---|---|---|---|
| Salesforce Flex | Billed at contract rate | None stated | No |
| Microsoft Copilot | PAYG meter, if set up | Agents blocked at 125% | No |
| HubSpot Credits | Billed per credit | Pause at limit (+50%) | No, monthly reset |
| Zendesk ARs | $2.00 pay-as-you-go | Optional: pause AI agent | No, expires at term end |

*Table: **lowob** RESEARCH. Source: Salesforce, Microsoft, HubSpot and Zendesk pricing and help pages (Dec 12, 2026)*

**Salesforce Agentforce.** Flex Credits cost $500 per 100,000. Salesforce states there is no overage penalty: usage above your entitlement is billed at your contracted rate, monthly in arrears. It recommends Digital Wallet alerts to stay ahead of it. Unused Flex Credits do not roll over into later subscription terms. Customers on the $2 per conversation option buy conversations instead, and Salesforce's [rate card](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/assets/pdf/agentforce/Rate-Card-Agentforce.pdf) says those do not roll over either.

**Microsoft Copilot Studio.** Credit packs are 25,000 credits for $200 a month. If an environment bills overage to a pay-as-you-go plan, agents keep running and the extra is billed at $0.01 per credit. If not, enforcement starts when the tenant reaches 125% of prepaid capacity: the environment's agents are blocked, including in a conversation already in progress. Microsoft notes that users with a Microsoft 365 Copilot license might not be blocked. Unused pack credits do not roll over to the next month.

**HubSpot Credits.** Usage beyond your monthly credits is charged per credit at $0.010. Once packs are bought, HubSpot sets the account-level limit automatically to 50% above your total monthly credits, sends notices at 75%, 85% and 90% of credits used, and pauses features that use credits once the limit is hit, until the next reset. Unused credits expire at the end of each month.

**Zendesk.** The priced plans include 5 or 10 automated resolutions (ARs) per agent per month. Beyond that you buy committed ARs at $1.50 or pay $2.00 each as you go. Zendesk's help center says you choose how the account responds at the limit: allow overage, which is billed monthly whatever your subscription term, or pause the AI agent ([Zendesk help center](https://support.zendesk.com/hc/en-us/articles/5352026794010-About-automated-resolutions-for-AI-agents)). There is no setting in between. A third-party guide from eesel puts it this way: "the only kill switch is pausing AI entirely" ([eesel](https://www.eesel.ai/blog/zendesk-ai-pricing)).

**Developer tools work the same way.** Datadog bills extra LLM spans at $3.50 per 10,000 on an annual plan, $4.20 monthly and $5 on-demand. Braintrust charges $1 per credit past the plan's allowance on both Starter and Pro. Langfuse bills $8 per 100,000 units past the plan, "lower with volume."

## How much more does overage cost?

The premium is the gap between the committed rate and the rate you pay without a commitment.

![Skipping the commitment costs up to 43% more per unit. The premium for not committing: HubSpot 0%, Datadog monthly +20%, Microsoft pay-as-you-go +25%, Zendesk pay-as-you-go +33%, Datadog on-demand +43%](https://lowob.com/assets/research/batch-a/ai-credit-overages-explained-1.svg)

*Chart: **lowob** RESEARCH. Source: HubSpot Credits, Microsoft Copilot Studio licensing guidance, Zendesk pricing, Datadog pricing (Dec 12, 2026)* [Link to this chart](#figure-1)

The math, from published prices:

- **HubSpot:** $10 per 1,000-credit pack vs $0.010 per credit PAYG. **0%.** A pack buys you a fixed budget line and no discount.
- **Datadog spans, monthly vs annual:** $4.20 vs $3.50 per 10,000. **+20%.**
- **Microsoft:** $0.01 PAYG vs $200 / 25,000 = $0.008 in a pack. **+25%.**
- **Zendesk ARs:** $2.00 PAYG vs $1.50 committed. **+33.3%.**
- **Datadog spans, on-demand vs annual:** $5.00 vs $3.50 per 10,000. **+42.9%.**

Salesforce's page says overage is billed at the contracted rate, so it carries no premium once you have a contract. The same page says upfront Pre-Purchase saves the most, without publishing the gap.

Here is what that does to a busy month.

![At 160% usage a $1,000 commitment costs up to $1,857. Illustrative cost of a busy month at three overage rates on a $1,000 monthly commitment, reaching $1,600, $1,800 and $1,857 at 160% usage](https://lowob.com/assets/research/batch-a/ai-credit-overages-explained-2.svg)

*Chart: **lowob** RESEARCH. Source: **lowob** worked example* [Link to this chart](#figure-2)

In this illustrative case, a team commits $1,000 a month. At 160% of planned usage it pays $1,600 if overage bills at the committed rate, $1,800 at a 33% premium and $1,857 at 43%. The flat left side of the chart costs money too. At 60% usage the team still pays $1,000.

## Do AI credits roll over?

Rarely, by default. Salesforce, Microsoft and HubSpot all state that unused credits expire at the end of the term or month. Zendesk's pricing page does not say, but its help center says the allocation of automated resolutions expires annually or at the end of the subscription term.

No rollover turns an overcommitment into a straight loss. A team that commits 100,000 credits a month and uses 70,000 throws away 30% of the spend, every month. So negotiate commit level and rollover together. A quarter of rollover makes a higher commitment much safer.

## Can you cap AI credit overages?

Sometimes, and the cap has a cost.

- **Hard stop.** Microsoft without PAYG, and HubSpot at its account limit, stop the feature. That protects the budget and breaks the customer experience. Microsoft notes a blocked agent stops responding mid-conversation.
- **Soft cap with alerts.** Salesforce's Digital Wallet alerts and HubSpot's 75%, 85% and 90% notices warn you but do not stop spend.
- **All or nothing.** Zendesk offers two settings: allow overage and pay for every extra resolution, or pause the AI agent at the limit. Neither is a dollar cap.

For a customer-facing agent, a hard stop is usually worse than paying overage, so allow overage and rely on alerts. For an internal agent or a batch job, a hard stop is often the right default.

## How do you forecast AI credit use?

A run-rate check tells you where the month will end while there's still time to act.

**Projected month-end use = credits used so far ÷ days elapsed × days in the month.**

Worked example: 62,000 credits used by day 12 of a 30-day month projects to 155,000. Against a 120,000 allowance, that is 35,000 credits over, with 18 days to act.

The formula is only as good as what you feed it.

1. **Forecast by feature.** An account total hides the one scheduled workflow that can burn more than every chat combined.
2. **Watch the slope.** A 5% weekly rise in usage can cross a quarterly pool weeks before anyone sees a big monthly number.
3. **Recheck burn rates every quarter.** Vendors can change how many credits an action costs. Ask for 90 days' notice in the contract.

## What **lowob** would do

1. Write down each vendor's three rules: overage rate, hard stop or not, rollover or not.
2. Run one month on pay-as-you-go to learn real usage, with alerts at 75% and 90%.
3. Commit to about 70% of that month, so normal growth lands in overage rather than in expired credits.
4. Negotiate overage at the committed rate, a monthly cap, and at least one quarter of rollover.
5. Put the run-rate formula in a weekly report for the first quarter.

## Common questions

### What is AI credit overage?

Usage past the credits, resolutions or units included in your plan or covered by your commitment. It's billed per unit or, at some vendors, blocked.

### What happens when AI credits run out?

Salesforce bills at your contracted rate. Microsoft blocks agents at 125% of prepaid capacity unless pay-as-you-go is on. HubSpot pauses features at the account limit. Zendesk bills $2.00 per extra resolution or pauses the AI agent, whichever you set.

### Is overage more expensive than committed usage?

Often. Pay-as-you-go costs 25% more than packs at Microsoft, 33% more at Zendesk and 20% to 43% more at Datadog. HubSpot packs and pay-as-you-go cost the same, and Salesforce bills overage at your contracted rate.

### What is a typical AI credit overage rate?

From published prices: $0.005 per Flex Credit at Salesforce list price (overage bills at your contracted rate), $0.01 per Copilot Credit at Microsoft, $0.010 per credit at HubSpot and $2.00 per automated resolution at Zendesk. Against the committed or pack rate, that is a premium of 0% at Salesforce and HubSpot, 25% at Microsoft and 33% at Zendesk.

### Do unused AI credits roll over?

Usually not. Salesforce, Microsoft and HubSpot all say unused credits expire.

### Can you set a hard cap on AI spending?

At Microsoft (by not enabling pay-as-you-go), HubSpot (account credit limit) and Zendesk (pause the AI agent at the limit), yes. A hard cap stops the feature, which can cut off customers mid-conversation.

### Can overage terms be negotiated?

Yes. Ask for overage at the committed rate, a monthly cap, rollover and notice before burn-rate changes.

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
- [AI Pricing Statistics for 2027 Planning: 42% of AI Companies Now Charge by Usage](https://lowob.com/research/ai-pricing-statistics-2026/) Statistics
- [How 20 AI Companies Price Their Agents Going Into 2027 (Teardown)](https://lowob.com/research/ai-agent-pricing-teardown-2026/) Teardown of 20 companies

## Next move

Pull last month's AI usage, apply the run-rate formula to this month, and check which of the three overage rules each vendor uses.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batcha-ba-n09)

[Or book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n09)

[Book **lowob** READ](https://lowob.com/contact/?offer=read&source=batcha-ba-n09) for a look at your AI contracts and usage, or [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n09) to wire usage alerts into your stack. Planning tools for 2027? Try the free [stack builder](https://lowob.com/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](https://lowob.com/contact/?offer=review&source=batcha-ba-n09).

## Sources

- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Salesforce: Agentforce rate card](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/assets/pdf/agentforce/Rate-Card-Agentforce.pdf)
- [Microsoft Learn: Copilot Studio billing rates and management](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management)
- [Microsoft: Copilot Studio licensing guidance](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)
- [HubSpot: HubSpot Credits](https://www.hubspot.com/products/artificial-intelligence/credits)
- [HubSpot Knowledge Base: Understand HubSpot Credits and billing](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)
- [Zendesk: Pricing](https://www.zendesk.com/pricing/)
- [Zendesk help center: About the automated resolutions platform (prior to resolution tiers)](https://support.zendesk.com/hc/en-us/articles/5352026794010-About-automated-resolutions-for-AI-agents)
- [eesel: Zendesk AI pricing (third-party)](https://www.eesel.ai/blog/zendesk-ai-pricing)
- [Datadog: Agent Observability pricing](https://www.datadoghq.com/pricing/?product=llm-observability)
- [Braintrust: Pricing](https://www.braintrust.dev/pricing)
- [Langfuse: Pricing](https://langfuse.com/pricing)

*Last checked December 12, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- December 13, 2026: HubSpot credit limit: set automatically to 50% above monthly credits once packs are bought. Microsoft's no-rollover line rechecked against its Copilot Studio licensing guidance.
- December 12, 2026: Rewritten with vendor-by-vendor rules for running out (Salesforce, Microsoft, HubSpot, Zendesk, Datadog, Braintrust, Langfuse), the premium for not committing, rollover and forecasting. Prices checked December 12.
- November 29, 2026: First published.

## Related research

- [AI credits explained: what one costs, how they burn, and how to budget](https://lowob.com/research/ai-credits-explained/)
- [How much does an AI credit cost? 2027 benchmarks](https://lowob.com/research/ai-credit-cost-benchmarks-2027/)
- [Seat vs consumption pricing and budget predictability](https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/)
- [Per-resolution vs per-seat AI support pricing](https://lowob.com/research/per-resolution-vs-per-seat-ai-support-pricing/)
- [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/)
