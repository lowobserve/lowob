# Microsoft Copilot Studio pricing in 2027: what a credit buys

Source: https://lowob.com/research/microsoft-copilot-studio-pricing-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Copilot Studio costs $0.01 a credit pay-as-you-go or $200 for 25,000 credits a month. What a chat, an action and a call cost, with break-even.

**Microsoft Copilot Studio costs $0.01 per credit pay-as-you-go, or $200 a month for a pack of 25,000 credits, which works out to $0.008 a credit. What you pay depends on what your agent does: a simple answer burns 1 credit, a generative answer 2, an agent action 5. A 1,000-conversation month can cost from $10 to $170 on pay-as-you-go, depending on how many actions each conversation takes.**

**IN SHORT:** Copilot Studio is Microsoft's tool for building AI agents, and you pay for it in credits. Builders don't need a paid license, so the whole bill is usage. Once you're above about 20,000 credits a month the pack is cheaper than pay-as-you-go, as long as you use what you buy, because unused credits don't roll over.

## Key facts

| Fact | Detail |
| --- | --- |
| Credit pack | $200 per pack per month, 25,000 credits, billed annually; unused credits do not roll over ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |
| Pay-as-you-go | $0.01 per credit, billed in arrears, no commitment ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |
| Pay-as-you-go prerequisite | An active Azure subscription linked to the environment ([Microsoft](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio)) |
| Pre-purchase plan | Units at $1 per 100 credits: 3,000 units for $2,850 (5% off) up to 3,000,000 units for $2.4M (20% off) ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |
| Agent Pre-Purchase Plan | 20,000 units for $19,000 up to 500,000 units for $425,000; also covers Foundry ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |
| Builders | Author role $0; User License $0 ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |
| Credit rates | Classic answer 1; generative answer 2; agent action 5; tenant graph grounding 10; agent flow actions 13 per 100 ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)) |
| Voice, per minute | Classic 10; generative AI 35; premium generative AI 75 credits ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)) |
| Premium text tools and reasoning | 10 credits per 1,000 tokens ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)) |
| Free for Microsoft 365 Copilot users | Classic and generative answers and graph grounding "aren't charged" when the agent runs with the user's own identity ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing)). The rate table also marks agent actions and flow actions as no charge for licensed users ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)) |
| Effective date of pricing | None given; Microsoft marks it subject to change ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |

Some pages were read from stored copies dated September to December 2026. Check Microsoft's live page before you sign.

## What are Copilot Credits?

A Copilot Credit is Microsoft's unit for metering what an agent does, so every answer, action or voice minute takes a set number of credits out of your pool. The price per credit is the easy part to find, but your bill really depends on the burn rate, meaning credits per action. For the general idea, see [AI credits explained](https://lowob.com/research/ai-credits-explained/).

Microsoft used to call this product Power Virtual Agents. It announced on November 15, 2023 that the Power Virtual Agents name would no longer be used ([Microsoft](https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/microsoft-power-virtual-agents-now-part-of-microsoft-copilot-studio/)). If your older docs say PVA, this is the same product line.

## What do packs, pay-as-you-go and pre-purchase cost?

There are three ways to buy, and you get a lower rate by giving up some flexibility.

| Option | Price | Effective price per credit | Catch |
| --- | --- | --- | --- |
| Pay-as-you-go | $0.01 per credit | $0.010 | Needs an Azure subscription; billed in arrears |
| Credit pack | $200 a month for 25,000 | $0.008 | Billed annually; unused credits don't roll over |
| Pre-purchase plan | $2,850 for 300,000 credits up to $2.4M for 300 million | $0.0095 down to $0.008 | Commit up front |

The credit totals in the pre-purchase row are **lowob**'s arithmetic. One unit is $1 and buys 100 credits, so 3,000 units is 300,000 credits for $2,850, and 3,000,000 units is 300 million credits for $2.4 million. Microsoft's guide says the discount ranges from 5% to 20%.

## How many credits does an answer, action or voice call use?

Most text answers cost 1 to 5 credits, with a classic scripted answer at 1, a generative answer at 2 and an agent action at 5. Grounding on your tenant's data (Microsoft's term for letting the agent search your own Microsoft 365 content) adds 10 per message. Voice is priced by the minute, at 10 for classic, 35 for generative and 75 for premium generative.

## What does 1,000 conversations cost?

Between $10 and $170 for text, and about $1,750 for five-minute generative voice calls, at pay-as-you-go. Here are four cases, with **lowob**'s arithmetic shown.

| Scenario | Credits per conversation | Per 1,000 at $0.01 | Per 1,000 at the $0.008 pack rate |
| --- | --- | --- | --- |
| Classic FAQ bot, one answer | 1 | $10 | $8 |
| Generative-answer agent, one answer | 2 | $20 | $16 |
| Agent with one generative answer and three actions (2 + 15) | 17 | $170 | $136 |
| Generative voice call, 5 minutes (35 × 5) | 175 | $1,750 | $1,400 |

A pack of 25,000 credits covers about 12,500 generative answers, or about 1,470 conversations of the 17-credit kind. Rates can change without notice, so rerun these numbers on the day you buy.

## When does a pack beat pay-as-you-go?

A pack beats pay-as-you-go above 20,000 credits a month, which is where $0.01 per credit adds up to the $200 pack price. If you use 20,000 to 25,000 credits the pack is cheaper, and if you use fewer than 20,000, pay-as-you-go wins. Go over 25,000 and you're either buying a second pack or paying pay-as-you-go rates for the rest.

With a pack you're also betting that you'll use what you buy. If you pay $200 for one and only burn through 10,000 credits, each credit you actually used cost you $0.02. It makes sense to start on pay-as-you-go for a month or two to learn your real burn, then buy only as many 25,000-credit packs as you're sure to use and let pay-as-you-go cover the rest. Microsoft uses up your pack before it bills the pay-as-you-go meter ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)).

## What is free if you already have Microsoft 365 Copilot?

Some answers cost nothing when your own staff use the agent. Microsoft's billing page says classic answers, generative answers and tenant graph grounding aren't charged when the agent runs with the user's own identity, in places like Copilot Chat, Teams and SharePoint, and that applies to people who hold a Microsoft 365 Copilot license. Its rate table goes further and marks agent actions and agent flow actions as no charge for those users too ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management), updated November 24, 2026).

It's easy to confuse two licenses here. Microsoft's enterprise page lists Microsoft 365 Copilot at $30 per user per month, paid yearly (the copy **lowob** read was undated). Copilot Business is a separate, smaller plan listed at $21, with an $18 promotional price that ends December 31, 2026. In what **lowob** read, agents that talk to customers or run on their own don't get the free treatment, so budget those at metered rates.

## What happened to Power Virtual Agents?

It was renamed. Microsoft folded it into Copilot Studio and announced on November 15, 2023 that the old name would no longer be used. There's nothing in the pricing **lowob** read to suggest a separate PVA price still applies.

## What should you check before buying?

1. Whether your users hold Microsoft 365 Copilot licenses, because that can zero out the internal-use meters.
2. Whether you have an Azure subscription, which pay-as-you-go needs.
3. Your agents' real burn, in credits per conversation, from a pay-as-you-go trial.
4. What happens at the limit. Microsoft Learn says agents are blocked at 125% of prepaid capacity, including mid-conversation, unless pay-as-you-go is set up.
5. The renewal terms of a pack, since it's billed annually and doesn't roll over.

## What lowob would do

1. Pull last month's conversation counts for each agent and multiply by the credits in the rate table.
2. Run on pay-as-you-go for one month and keep a running tally of credits.
3. If you land between 20,000 and 25,000 credits a month, buy one pack. Between 25,000 and 45,000, one pack plus pay-as-you-go for the rest is cheapest. Above 45,000, a second pack beats pay-as-you-go. Pre-purchase won't beat that at this size, since the smallest plan works out to $0.0095 a credit and it only gets down to the pack's $0.008 at 300 million credits.
4. Ask Microsoft in writing for 30 days' notice before any change to credit rates.
5. Set a calendar reminder for the end of February 2027 to recheck this page, because rates move.

Need a second opinion on the numbers? Book a **lowob** SYNAPSE call at [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is Copilot Studio free?

Building in Copilot Studio is free, but running agents isn't. Microsoft lists the Author role and the User License at $0, and charges for credits when agents run. Azure also offers a $200 trial credit, though **lowob** hasn't checked whether it covers Copilot Studio.

### What was Power Virtual Agents?

Microsoft's earlier name for the chatbot builder that became Copilot Studio. The name was retired on November 15, 2023.

### Do unused credits roll over?

No. Microsoft's licensing page says unused credits in a pack do not roll over.

### Do builders need a license?

Not a paid one. The Author role and User License are both listed at $0 on Microsoft's licensing guidance.

### Is Copilot Studio included in Microsoft 365 Copilot?

Partly. Some agent answers are free when licensed users run the agent under their own identity, and other usage is metered in credits. For the seat side, see [Microsoft Copilot pricing](https://lowob.com/research/microsoft-copilot-pricing-2026/).

## Next move

Multiply last month's conversations for each agent by the credits one of them uses, so you know which side of 20,000 credits a month you're on. If you're being asked to commit to packs before you have that number, bring the quote to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-microsoft-copilot-studio-pricing-2027) Starts with a free one-hour consultation.

## Sources

- [Microsoft licensing guidance for Copilot Studio](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)
- [Microsoft Copilot Studio pricing page](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio)
- [Microsoft Learn: requirements and message management](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)
- [Microsoft Learn: billing and licensing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing)
- [Microsoft: Power Virtual Agents now part of Copilot Studio](https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/microsoft-power-virtual-agents-now-part-of-microsoft-copilot-studio/)
- Related on **lowob**: [Copilot Studio and Agent 365](https://lowob.com/synapse/tools/copilot-studio-and-agent-365/), [Salesforce vs Microsoft vs HubSpot credits](https://lowob.com/research/salesforce-vs-microsoft-vs-hubspot-credits/), [AI credit overages](https://lowob.com/research/what-are-ai-credit-overages/), [Enterprise agent platforms](https://lowob.com/synapse/stack/enterprise-agent-platforms/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Microsoft Copilot Studio pricing in 2027: what a credit buys. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/microsoft-copilot-studio-pricing-2027/](https://lowob.com/research/microsoft-copilot-studio-pricing-2027/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected the advice on pre-purchase plans, which cost more per credit than a pack at small volumes.
- December 23, 2026: Corrected the pre-purchase arithmetic and the advice on pack sizes, and added which agent actions are free for Microsoft 365 Copilot users.
- December 20, 2026: First published.
