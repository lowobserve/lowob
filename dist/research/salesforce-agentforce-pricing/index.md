# Agentforce Pricing Explained: Flex Credits, Per-Conversation and Per-User Add-Ons (2027 Guide)

Source: https://lowob.com/research/salesforce-agentforce-pricing/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-13
Function: Revenue

> Summary: Agentforce costs $0.10 per action on Flex Credits ($500 per 100,000), $2 per conversation, or $150 per user a month. How to pick, with worked costs.

*Next review: February 2027*

<section id="answer">

**IN SHORT:** Salesforce sells Agentforce three ways. Flex Credits cost $500 per 100,000, which is $0.10 for a standard action. Conversations cost $2 each, for customer-facing agents. Per-user add-ons cost $150 a month (Sales, Service, Field Service) and include unmetered employee use, while Agentforce 1 Editions (Max Edition) start at $550 per user a month with 2.75 million Flex Credits a year. For most customer service volumes, Flex Credits come out cheaper than $2 conversations if a conversation takes fewer than 20 actions.

</section>

## Key facts

| Fact | As of | Source |
|---|---|---|
| Flex Credits cost $500 per 100,000 credits; a standard action uses 20 credits, or $0.10 | Nov 2026 | [Salesforce](https://www.salesforce.com/agentforce/pricing/) |
| Conversations cost $2 each and are built for external, customer-facing agents | Nov 2026 | [Salesforce](https://www.salesforce.com/agentforce/pricing/) |
| Agentforce add-ons for Sales, Service and Field Service cost $150 per user per month with unmetered employee usage | Dec 2026 | [Salesforce](https://www.salesforce.com/agentforce/pricing/) |
| Agentforce 1 Editions (Max Edition) start at $550 per user per month and include 2.75M Flex Credits per org per year | Dec 2026 | [Salesforce](https://www.salesforce.com/agentforce/pricing/) |
| The Agentforce User License costs $5 per user per month and requires Flex Credits | Nov 2026 | [Salesforce](https://www.salesforce.com/agentforce/pricing/) |
| Flex Credits and Conversations can't be used in the same org | Nov 2026 | [Salesforce](https://www.salesforce.com/agentforce/pricing/) |

## What are all the Agentforce pricing options?

Every list price on Salesforce's Agentforce pricing page as of November 30, 2026 ([Salesforce](https://www.salesforce.com/agentforce/pricing/)):

| Model | List price | What you get |
|---|---|---|
| Flex Credits | $500 per 100,000 credits (about $0.005 per credit) | A standard action uses 20 credits ($0.10). Voice differs: Salesforce's example is 120 credits for 4 actions, about $0.15 per action |
| Conversations | $2 per conversation | Pricing for external, customer-facing agents |
| Agentforce add-ons (Sales, Service, Field Service) | $150 per user per month | Unmetered employee usage |
| Agentforce Industries add-ons | $175 per user per month | Unmetered employee usage plus everything in the Sales and Service add-ons |
| Agentforce 1 Editions (Max Edition) | From $550 per user per month | 2.75M Flex Credits per org per year |
| Agentforce User License | $5 per user per month | Metered (needs Flex Credits), limited CRM objects |
| Help Agent Resolutions | $2 | Unit not stated on the page |

In plain words: **Flex Credits** charge for each thing the agent does (look up an order, update a case, send a message). **Conversations** charge a flat fee per customer chat, however many steps it takes. **Per-user add-ons** charge for each employee who uses Agentforce, with no meter.

## How do Flex Credits work?

You buy credits and the agent spends them as it acts. A standard action costs 20 credits. At $500 per 100,000 credits, that's $0.10 per action.

The rules that matter ([Salesforce](https://www.salesforce.com/agentforce/pricing/)):

- **No rollover.** Unused Flex Credits don't carry into the next subscription term.
- **No overage penalty.** Usage above your entitlement is billed at your contracted rate, monthly in arrears.
- **Pick one model per org.** Flex Credits and Conversations can't run in the same org. Switching to Flex Credits means swapping out all your Conversation SKUs.
- **Contract types.** Flex Credits are available with pay-as-you-go and pre-commit. Conversations, add-ons and Agentforce 1 Editions aren't available on those models.
- **Other meters still apply.** Salesforce's usage examples exclude Data 360 credits and other consumption services.

Plan around the no-rollover rule. If you pre-commit to more credits than you use in the term, you lose the difference.

## Flex Credits or $2 conversations: which is cheaper?

It depends on how many actions a typical conversation takes. At $0.10 per action, the break-even with a $2 conversation is 20 actions. Below 20, Flex Credits win. Above 20, conversations win.

In practice, most service conversations (check an order, answer a policy question, update an address, hand off) take a handful of actions, well short of 20. This **lowob** RESEARCH model assumes four actions per conversation:

*Chart: **lowob** RESEARCH model using list prices from the [Salesforce Agentforce pricing page](https://www.salesforce.com/agentforce/pricing/). Assumes 4 standard actions per conversation.*

![Monthly Agentforce list cost in US dollars at four actions per conversation: 1,000 chats cost $2,000 on Conversations and $400 on Flex Credits; 10,000 chats cost $20,000 and $4,000; 50,000 chats cost $100,000 and $20,000.](https://lowob.com/assets/research/charts/salesforce-agentforce-pricing-1.svg)

Chart: **lowob** RESEARCH. [Link to this chart](#figure-1)

| Actions per conversation | Flex Credits cost per conversation | vs $2 conversation |
|---|---|---|
| 2 | $0.20 | 90% cheaper |
| 4 | $0.40 | 80% cheaper |
| 10 | $1.00 | 50% cheaper |
| 20 | $2.00 | Same |
| 30 | $3.00 | 50% more expensive |

Voice actions cost more (about $0.15 each in Salesforce's example), so the break-even for voice agents is closer to 13 actions.

You only know your actions per conversation once the agent is running. Before you commit, run a pilot on a slice of traffic and pull the action count from the logs.

## When do per-user add-ons make sense?

Per-user pricing fits employee-facing agents: a sales rep asking Agentforce to summarize an account, draft an email or prep for a call. The $150 add-on includes unmetered employee usage, so heavy users don't run up a bill ([Salesforce](https://www.salesforce.com/agentforce/pricing/)).

A quick comparison for one sales rep:

| Option | Monthly cost | Notes |
|---|---|---|
| Agentforce Sales add-on | $150 | Unmetered |
| Agentforce User License + Flex Credits | $5 + usage | At $0.10 per action, $145 of usage buys 1,450 actions a month |

So the break-even is about 1,450 actions a month per user, or roughly 70 per working day. A rep who uses Agentforce all day should be on the add-on. A manager who checks in a few times a week is cheaper on the $5 license plus credits, though the $5 license gives access to limited CRM objects only.

These are **lowob** RESEARCH calculations from list prices.

## What does Agentforce 1 Edition include?

Agentforce 1 Editions, listed as Max Edition on Salesforce's pricing page, start at $550 per user a month and include 2.75 million Flex Credits per org per year ([Salesforce](https://www.salesforce.com/agentforce/pricing/)). At list price, 2.75 million Flex Credits are worth $13,750 ($500 × 27.5), or 137,500 standard actions a year. That's a **lowob** RESEARCH calculation.

For a 20-seat team, Agentforce 1 at $550 is $11,000 a month. The add-on route is 20 × $150 = USD 3,000 a month plus whatever you spend on credits for customer-facing agents. The edition makes sense if you also need what's in the higher CRM edition itself; it's a poor way to buy Flex Credits.

## Worked examples

All **lowob** RESEARCH calculations at list price. Negotiated prices are usually lower.

**A support team handling 10,000 customer chats a month with an AI agent:**

| Option | Assumption | Monthly cost |
|---|---|---|
| Conversations | $2 × 10,000 | $20,000 |
| Flex Credits | 4 actions × $0.10 × 10,000 | $4,000 |
| Flex Credits, heavy flows | 12 actions × $0.10 × 10,000 | $12,000 |

**A 25-person sales team using Agentforce daily, plus a website agent for 2,000 inbound chats:**

| Line | Monthly cost |
|---|---|
| Agentforce Sales add-on, 25 × $150 | $3,750 |
| Website agent on Flex Credits, 2,000 × 5 actions × $0.10 | $1,000 |
| Total | $4,750 |

Keep in mind the website agent and any Conversations-based agents can't share an org with Flex Credits, so you choose one consumption model for the org.

## How does this compare with other AI agent pricing?

The $2 conversation is in the same range as other customer service vendors' per-resolution prices. Zendesk charges $1.50 to $2.00 per automated resolution. Fin, which Salesforce now owns (the acquisition completed on September 10, 2026, and Fin sits in Salesforce's AI Labs, per [Salesforce](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/)), still lists $0.99 per outcome on its own pricing page, covering resolutions, procedure handoffs, disqualifications and self-serve routing ($9.99 per qualification and $1.99 per Voice outcome are priced separately). So Salesforce currently sells two very different prices for AI customer service. They are compared in [per-resolution pricing benchmarks](https://lowob.com/research/per-resolution-pricing-benchmarks/). The difference that matters: Salesforce's $2 is per conversation, charged whether or not the agent resolves it, while resolution pricing only charges for successful outcomes. For the wider market, see [how much an AI agent costs](https://lowob.com/research/how-much-does-an-ai-agent-cost/).

## What **lowob** would do

1. **Pilot before you pick.** Run the agent on 5 to 10% of traffic and log actions per conversation.
2. **Default to Flex Credits** for customer service if your flows take fewer than 20 actions. Most do.
3. **Use per-user add-ons for employees** who use Agentforce more than about 60 actions a day.
4. **Don't overbuy credits.** They don't roll over. Start pay-as-you-go, then pre-commit once you know your run rate.
5. **Ask about Data 360 and other meters.** The list prices above exclude them.

## Common questions

**How much does Agentforce cost?** Salesforce lists Flex Credits at $500 per 100,000 (about $0.10 per standard action), Conversations at $2 each, Agentforce add-ons at $150 per user per month, and Agentforce 1 Editions (Max Edition on Salesforce's page) from $550 per user per month. The Agentforce User License is $5 per user per month plus Flex Credits.

**What is a Flex Credit in Agentforce?** A Flex Credit is Salesforce's usage unit for Agentforce. Credits cost $500 per 100,000, and a standard action uses 20 credits, so each action costs about $0.10. Voice actions use more.

**Is Agentforce still $2 per conversation?** Yes. Salesforce's pricing page still lists Conversations at $2 each for external, customer-facing agents. You can't run Conversations and Flex Credits in the same org.

**Which is cheaper, Flex Credits or per-conversation pricing?** Flex Credits, if a conversation takes fewer than 20 standard actions. At 4 actions, a conversation costs about $0.40 on Flex Credits against $2 on per-conversation pricing.

**Do unused Flex Credits roll over?** No. Salesforce says unused Flex Credits don't roll over to later subscription terms. Overages are billed at your contracted rate, monthly in arrears, with no penalty.

**What does the Agentforce add-on include?** The Agentforce add-ons for Sales, Service and Field Service cost $150 per user per month and include unmetered employee usage. The Industries add-on is $175 and includes everything in the Sales and Service add-ons.

**What does Agentforce 1 Edition include?** Agentforce 1 Editions, listed as Max Edition on Salesforce's pricing page, start at $550 per user per month and include 2.75 million Flex Credits per org per year.

## Next move

Pull 100 recent support conversations, count the steps an agent would need for each (lookups, updates, messages), and take the average. If it's under 20, price Flex Credits first.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Fin: Pricing](https://fin.ai/pricing)
- [Salesforce: Salesforce completes acquisition of Fin](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/)
- [Zendesk: Pricing](https://www.zendesk.com/pricing/)

## Changelog

- December 13, 2026: Rechecked Salesforce's pricing page: per-user add-ons are $150 (Industries $175), and Agentforce 1 Editions (Max Edition) include 2.75 million Flex Credits a year. Worked examples and break-even recalculated. Fin outcome pricing now lists what $0.99 covers.
- Dec 9, 2026: Refocused for 2027 planning. Figures are unchanged and keep their original dates.
- Nov 30, 2026: First published.
- **Next review, Feb 2027:** re-check list prices, any new consumption units, and changes to the one-model-per-org rule.
