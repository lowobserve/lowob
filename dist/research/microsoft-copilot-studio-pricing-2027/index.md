# Microsoft Copilot Studio pricing in 2027: what a credit buys

Source: https://lowob.com/research/microsoft-copilot-studio-pricing-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Copilot Studio costs $0.01 a credit pay-as-you-go or $200 for 25,000 credits a month. What a chat, an action and a call cost, with break-even.

<section id="answer">

**Microsoft Copilot Studio costs $0.01 per credit pay-as-you-go, or $200 a month for a pack of 25,000 credits, which works out to $0.008 a credit. What you pay depends on what your agent does: a simple answer burns 1 credit, a generative answer 2, an agent action 5. A 1,000-conversation month can cost from $10 to $170 on pay-as-you-go, depending on how many actions each conversation takes.**

</section>

**IN SHORT:** Copilot Studio is Microsoft's tool for building AI agents, and you pay for it in credits. Builders don't need a paid license, so the bill is all usage. Above about 20,000 credits a month the pack is cheaper than pay-as-you-go, as long as you use what you buy, because unused credits don't roll over.

## Key facts

| Fact | Detail |
|---|---|
| Credit pack | $200 per pack per month, 25,000 credits, billed annually; unused credits do not roll over ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |
| Pay-as-you-go | $0.01 per credit, billed in arrears, no commitment ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |
| Pay-as-you-go prerequisite | An active Azure subscription linked to the environment ([Microsoft](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio)) |
| Pre-purchase plan | Units at $1 per 100 credits: 3,000 units for $2,850 (5% off) up to 3,000,000 units for $2.4M (20% off) ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |
| Agent Pre-Purchase Plan | 20,000 units for $19,000 up to 500,000 units for $425,000; also covers Foundry ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |
| Builders | Author role $0; User License $0 ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |
| Credit rates | Classic answer 1; generative answer 2; agent action 5; tenant graph grounding 10; agent flow actions 13 per 100 ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)) |
| Voice, per minute | Classic 10; generative AI 35; premium generative AI 75 credits ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)) |
| Premium text tools and reasoning | 10 credits per 1,000 tokens ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)) |
| Free for Microsoft 365 Copilot users | Classic and generative answers and graph grounding "aren't charged" when the agent runs with the user's own identity ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing)) |
| Effective date of pricing | None given; Microsoft marks it subject to change ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |

Some pages were read from stored copies dated September to December 2026. Check Microsoft's live page before you sign.

## What are Copilot Credits?

A Copilot Credit is Microsoft's unit for metering what an agent does. Every answer, action or voice minute deducts a set number of credits from your pool. The price per credit is the easy number. The burn rate, meaning credits per action, is what decides your bill. For the general idea, see [AI credits explained](https://lowob.com/research/ai-credits-explained/).

Microsoft used to call this product Power Virtual Agents. It announced on November 15, 2023 that the Power Virtual Agents name would no longer be used ([Microsoft](https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/microsoft-power-virtual-agents-now-part-of-microsoft-copilot-studio/)). If your older docs say PVA, this is the same product line.

## What do packs, pay-as-you-go and pre-purchase cost?

There are three ways to buy, and they trade flexibility for a lower rate.

| Option | Price | Effective price per credit | Catch |
|---|---|---|---|
| Pay-as-you-go | $0.01 per credit | $0.010 | Needs an Azure subscription; billed in arrears |
| Credit pack | $200 a month for 25,000 | $0.008 | Billed annually; unused credits don't roll over |
| Pre-purchase plan | $2,850 for 300,000 credits up to $2.4M for 300 million | $0.0095 down to $0.008 | Commit up front |

The pre-purchase row is **lowob**'s arithmetic: 3,000 units at $100 per 100 credits is 300,000 credits for $2,850, and 3,000,000 units is 300 million credits for $2.4 million. Microsoft's guide says the discount ranges from 5% to 20%.

## How many credits does an answer, action or voice call use?

Most text answers cost 1 to 5 credits. A classic scripted answer is 1, a generative answer is 2 and an agent action is 5. Grounding on your tenant's data (Microsoft's term for letting the agent search your own Microsoft 365 content) adds 10 per message. Voice is priced by the minute: 10 for classic, 35 for generative and 75 for premium generative.

## What does 1,000 conversations cost?

Between $10 and $170 for text, and about $1,750 for five-minute generative voice calls, at pay-as-you-go. Here are four cases, with **lowob**'s arithmetic shown.

| Scenario | Credits per conversation | Per 1,000 at $0.01 | Per 1,000 at the $0.008 pack rate |
|---|---|---|---|
| Classic FAQ bot, one answer | 1 | $10 | $8 |
| Generative-answer agent, one answer | 2 | $20 | $16 |
| Agent with one generative answer and three actions (2 + 15) | 17 | $170 | $136 |
| Generative voice call, 5 minutes (35 × 5) | 175 | $1,750 | $1,400 |

A pack of 25,000 credits covers about 12,500 generative answers, or about 1,470 conversations of the 17-credit kind. Rates can change without notice, so rerun these numbers on the day you buy.

## When does a pack beat pay-as-you-go?

At 20,000 credits a month, because that is where $0.01 per credit equals the $200 pack price. Use 20,000 to 25,000 credits and the pack is cheaper. Use fewer than 20,000 and pay-as-you-go wins. Use more than 25,000 and you're buying a second pack or paying pay-as-you-go rates for the rest.

The pack is also a bet that you'll use what you buy. A $200 pack that you only burn through to 10,000 credits costs $0.02 per credit you actually used. Start on pay-as-you-go for a month or two to learn your real burn, then buy a pack sized just under it.

## What is free if you already have Microsoft 365 Copilot?

Some answers cost nothing when your own staff use the agent. Microsoft's billing page says classic answers, generative answers and tenant graph grounding aren't charged when the agent runs with the user's own identity, in places like Copilot Chat, Teams and SharePoint. That applies to people who hold a Microsoft 365 Copilot license.

Two licenses are easy to confuse. Microsoft's enterprise page lists Microsoft 365 Copilot at $30 per user per month, paid yearly (the copy **lowob** read was undated). Copilot Business is a separate, smaller plan listed at $21, shown as starting from $18 on an undated copy of the pricing page. Agents that talk to customers or run on their own don't get the free treatment in what **lowob** read, so budget those at metered rates.

## What happened to Power Virtual Agents?

It was renamed. Microsoft folded it into Copilot Studio and announced on November 15, 2023 that the old name would no longer be used. Nothing in the pricing **lowob** read suggests a separate PVA price still applies.

## What should you check before buying?

1. Whether your users hold Microsoft 365 Copilot licenses, because that can zero out the internal-use meters.
2. Whether you have an Azure subscription, which pay-as-you-go needs.
3. Your agents' real burn, in credits per conversation, from a pay-as-you-go trial.
4. What happens at the limit. **lowob** hasn't read a statement in this check, so ask Microsoft.
5. The renewal terms of a pack, since it's billed annually and doesn't roll over.

## What we'd do

1. Pull last month's conversation counts for each agent and multiply by the credits in the rate table.
2. Run on pay-as-you-go for one month. Keep a running tally of credits.
3. If you land between 20,000 and 25,000 credits a month, buy one pack. If you land above 50,000, price a second pack against pre-purchase.
4. Ask Microsoft in writing for 30 days' notice before any change to credit rates.
5. Set a calendar reminder for the end of February 2027 to recheck this page, because rates move.

Need a second opinion on the numbers? Book a **lowob** SYNAPSE call at [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is Copilot Studio free?

No for use, yes for building. Microsoft lists the Author role and the User License at $0, and charges for credits when agents run. Azure also lists a $200 free trial credit, which **lowob** hasn't verified how it applies.

### What was Power Virtual Agents?

Microsoft's earlier name for the chatbot builder that became Copilot Studio. The name was retired on November 15, 2023.

### Do unused credits roll over?

No. Microsoft's licensing page says unused credits in a pack do not roll over.

### Do builders need a license?

Not a paid one. The Author role and User License are both listed at $0 on Microsoft's licensing guidance.

### Is Copilot Studio included in Microsoft 365 Copilot?

Partly. Some agent answers are free for licensed users running the agent under their own identity. Other usage is metered in credits. See [Microsoft Copilot pricing](https://lowob.com/research/microsoft-copilot-pricing-2026/) for the seat side.

## Sources

- [Microsoft licensing guidance for Copilot Studio](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)
- [Microsoft Copilot Studio pricing page](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio)
- [Microsoft Learn: requirements and message management](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)
- [Microsoft Learn: billing and licensing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing)
- [Microsoft: Power Virtual Agents now part of Copilot Studio](https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/microsoft-power-virtual-agents-now-part-of-microsoft-copilot-studio/)
- Related on **lowob**: [Copilot Studio and Agent 365](https://lowob.com/synapse/tools/copilot-studio-and-agent-365/), [Salesforce vs Microsoft vs HubSpot credits](https://lowob.com/research/salesforce-vs-microsoft-vs-hubspot-credits/), [AI credit overages](https://lowob.com/research/what-are-ai-credit-overages/), [Enterprise agent platforms](https://lowob.com/synapse/stack/enterprise-agent-platforms/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Copilot Studio and Agent 365 Review (2027)](https://lowob.com/synapse/tools/copilot-studio-and-agent-365/)
- [Microsoft 365 Copilot Pricing for 2027: Business, Enterprise, Bundles and Copilot Credits](https://lowob.com/research/microsoft-copilot-pricing-2026/)
- [Salesforce vs Microsoft vs HubSpot AI credits, priced (2027)](https://lowob.com/research/salesforce-vs-microsoft-vs-hubspot-credits/)
- [AI Credits Explained: What One Costs, How They Burn, and How to Budget](https://lowob.com/research/ai-credits-explained/)
- [AI Credit Overages Explained: What Happens When You Run Out](https://lowob.com/research/what-are-ai-credit-overages/)
- [The Best Enterprise AI Agent Platforms for 2027](https://lowob.com/synapse/stack/enterprise-agent-platforms/)
