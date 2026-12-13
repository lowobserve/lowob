---
title: 'Per-Resolution Pricing in AI Customer Service: What Fin, Zendesk, Salesforce,
  Sierra and Decagon Charge (2026)'
seoTitle: AI Customer Service Price per Resolution: 2027 Guide
slug: per-resolution-pricing-benchmarks
description: Public per-resolution prices run from $0.99 (Fin) to $2.00 (Zendesk pay-as-you-go).
  How the vendors compare and how to test a quote.
pillar: Revenue
type: comparison
primary_query: ai customer service price per resolution
author: Chris Wells
status: published
dataAsOf: '2026-11-30'
nextReview: 2027-02
related:
- /research/ai-customer-service-2027/
- /research/per-resolution-vs-per-outcome-pricing/
- /research/top-5-ai-customer-service-agents-by-pricing-model/
- /research/what-is-outcome-based-pricing-for-ai/
- /research/salesforce-agentforce-pricing/
- /research/how-much-does-an-ai-agent-cost/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# Per-Resolution Pricing in AI Customer Service: What Fin, Zendesk, Salesforce, Sierra and Decagon Charge (2027 Guide)

*Updated 30 November 2026 · Next review: February 2027 · By Chris Wells*

**IN SHORT:** Among vendors that publish prices, Fin charges $0.99 per resolved conversation (it calls them outcomes), Zendesk $1.50 committed or $2.00 pay-as-you-go per automated resolution, and Salesforce $2 per conversation, resolved or not. Sierra and Decagon don't publish rates. The headline number matters less than two details: what counts as a "resolution," and whether you pay for conversations that fail.

## Key facts

| Fact | As of | Source |
|---|---|---|
| Fin AI Agent costs $0.99 per outcome; Fin Voice $1.99 per voice outcome | Nov 2026 | [Fin](https://fin.ai/pricing) |
| Salesforce completed its acquisition of Fin (formerly Intercom) | Sep 2026 | [Salesforce](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/) |
| Zendesk charges $1.50 per committed automated resolution and $2.00 pay-as-you-go | Nov 2026 | [Zendesk](https://www.zendesk.com/pricing/) |
| Zendesk includes 5 automated resolutions per agent per month on Suite Team and 10 on Suite Professional | Nov 2026 | [Zendesk](https://www.zendesk.com/pricing/) |
| Salesforce Agentforce charges $2 per conversation, or $0.10 per action on Flex Credits | Nov 2026 | [Salesforce](https://www.salesforce.com/agentforce/pricing/) |
| Decagon offers per-conversation and per-resolution pricing; most customers choose per-conversation | Dec 2024 | [Decagon](https://decagon.ai/resources/pricing-ai-agent) |

## What does each vendor charge per resolution?

Public list prices on 30 November 2026:

| Vendor | Pricing unit | List price | Charged when the AI fails? | Minimum or platform fee |
|---|---|---|---|---|
| Fin (owned by Salesforce) | Per outcome | $0.99; voice $1.99 | No | $49/month including 50 outcomes on an existing helpdesk; Intercom helpdesk seats $19 each |
| Zendesk | Per automated resolution | $1.50 committed, $2.00 pay-as-you-go | No | Agent seats from $19 (Support Team, annual) |
| Salesforce Agentforce | Per conversation | $2.00 | Yes, per conversation | Salesforce licenses |
| Salesforce Agentforce | Per action (Flex Credits) | $0.10 | Yes, per action | Salesforce licenses |
| Sierra | Per outcome | Not published | Typically not | Custom contract |
| Decagon | Per conversation or per resolution | Not published | Depends on model | Custom contract |
| Gorgias | Per resolved conversation | Not shown on the pricing page we loaded | No | Helpdesk plan |

Sources: [Fin](https://fin.ai/pricing), [Zendesk](https://www.zendesk.com/pricing/), [Salesforce](https://www.salesforce.com/agentforce/pricing/), [CloudTalk on Sierra](https://www.cloudtalk.io/blog/sierra-ai-pricing/), [Decagon](https://decagon.ai/resources/pricing-ai-agent), [Gorgias](https://www.gorgias.com/pricing).

![Public list price per resolved conversation or outcome in US dollars: Fin AI Agent $0.99, Zendesk committed $1.50, Fin Voice $1.99, Zendesk pay-as-you-go $2.00, Salesforce Agentforce per conversation $2.00.](/assets/research/charts/per-resolution-pricing-benchmarks-1.svg)
*Chart: **lowob** RESEARCH. Sources: [Fin](https://fin.ai/pricing), [Zendesk](https://www.zendesk.com/pricing/), [Salesforce](https://www.salesforce.com/agentforce/pricing/) pricing pages, 30 Nov 2026. Agentforce is per conversation, not per resolution.*

One quirk of the market right now: Salesforce owns Fin. The acquisition completed on 10 September 2026, and Salesforce says Fin "will continue to serve its customers" as part of Salesforce's AI Labs ([Salesforce](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/)). So the same parent company sells AI customer service at $0.99 per successful outcome (Fin) and $2 per conversation (Agentforce). Salesforce hasn't said whether those will converge. We'd expect some change in 2027 and would avoid multi-year commitments that assume either price holds.

## What counts as a "resolution"?

This is where quotes that look alike stop being alike.

**Fin** counts an outcome when ([Fin](https://fin.ai/pricing)):
- the customer confirms the issue is resolved, or
- the customer doesn't ask for more help after Fin responds, or
- Fin completes a workflow (a Procedure), including handoffs.

Each conversation is charged at most once. You pay nothing if Fin can't answer, fails an action, or the customer asks for a human, and reopened conversations are refunded.

Note the second and third conditions. "Didn't ask for more help" includes customers who gave up. And a completed workflow that ends in a handoff still counts. That's a broader definition than "the AI solved it."

**Zendesk** says you pay only for requests the AI agent resolved "without any escalation to a human agent" ([Zendesk](https://www.zendesk.com/pricing/)). That reads narrower than Fin's.

**Salesforce Agentforce** on Conversations doesn't define a resolution at all, because it charges per conversation.

**Sierra** charges for successful results such as a resolved conversation, a saved cancellation or an upsell, according to CloudTalk's summary. Routing and greeting interactions may be billed at a flat per-conversation fee ([CloudTalk](https://www.cloudtalk.io/blog/sierra-ai-pricing/)).

If you already know this: ask every vendor for the exact event in their logs that triggers a bill, then ask for a sample of 50 billed conversations from a pilot. Read them. That tells you more than the rate.

## What about Sierra and Decagon?

Neither publishes rates, so anything you read is secondhand.

**Sierra.** CloudTalk, a competitor, reports a per-resolution charge of about $1 to $2.50, annual platform contracts from about $150,000, and one-time implementation fees of $50,000 to $200,000. It also notes Sierra has never confirmed the per-resolution figure ([CloudTalk](https://www.cloudtalk.io/blog/sierra-ai-pricing/)). Treat these as unconfirmed.

**Decagon.** Decagon's own post describes two models: a fixed rate per incoming conversation, or "a higher fixed rate for each fully resolved conversation, with no charge for escalations," with larger commitments lowering the rate. It says "the vast majority of our customers choose per-conversation pricing" ([Decagon](https://decagon.ai/resources/pricing-ai-agent)). Metronome's pricing index adds volume discounts of up to 30% at 1 million-plus conversations and cites a $400,000 median annual contract without a source ([Metronome](https://metronome.com/pricing-index/decagon)).

We find the Decagon detail telling. A vendor offering both models says most buyers pick per-conversation, which suggests that once you know your resolution rate, the predictable bill wins.

## How do you compare a per-resolution quote with a per-conversation quote?

Convert everything to cost per conversation handled. You need one number you don't have yet: your AI resolution rate.

Here's a **lowob** RESEARCH model for 10,000 conversations a month at a 60% resolution rate, using list prices:

| Vendor and model | Billable units | Monthly AI cost | Effective cost per conversation |
|---|---|---|---|
| Fin, per outcome | 6,000 outcomes × $0.99 | $5,940 | $0.59 |
| Zendesk, committed | 6,000 × $1.50 | $9,000 | $0.90 |
| Zendesk, pay-as-you-go | 6,000 × $2.00 | $12,000 | $1.20 |
| Agentforce, Conversations | 10,000 × $2.00 | $20,000 | $2.00 |
| Agentforce, Flex Credits (4 actions per chat) | 40,000 actions × $0.10 | $4,000 | $0.40 |

This leaves out seat licenses, platform fees and Zendesk's included resolutions, so it's the AI usage line only.

At list price, Agentforce lands at both ends of the table. Its Conversations option is the most expensive way to buy the same work, and Flex Credits is the cheapest, if your flows are short.

The other thing to see: per-resolution pricing gets more expensive as your AI gets better. At a 60% resolution rate Fin costs $5,940; at 80% it's $7,920. Paying for success is the whole idea, so put the higher number in the budget.

## Per-resolution or per-conversation: which should you choose?

| Situation | Better fit | Why |
|---|---|---|
| You don't know your resolution rate yet | Per-resolution | You don't pay for failures while you learn |
| Resolution rate is high and stable | Per-conversation or per-action | Predictable bill, often cheaper per conversation |
| Lots of simple, short questions | Per-action (Flex Credits) | Few actions per conversation keep cost low |
| Complex, multi-step requests | Per-resolution | Per-action costs climb with steps |
| Finance needs a fixed budget | Per-conversation with a commitment | Volume is easier to forecast than outcomes |

Our view: start on per-resolution while you tune the agent, then renegotiate onto per-conversation or committed volume once your resolution rate settles. For the theory behind the two models, see [per-resolution vs per-outcome pricing](/research/per-resolution-vs-per-outcome-pricing/).

## What we'd do

1. **Measure your baseline.** Monthly conversation volume, and what share are simple enough for an AI today.
2. **Pilot two vendors on the same traffic** for 30 days. Use list pricing; don't negotiate yet.
3. **Audit 50 billed resolutions from each.** Count how many you'd call genuinely resolved.
4. **Convert to cost per conversation handled** with the table above, using your audited resolution rate.
5. **Negotiate with the data.** Ask for a committed rate below list once you can forecast volume, and avoid long terms while Salesforce's two price points (Fin and Agentforce) are still separate.

## Common questions

**How much does AI customer service cost per resolution?**
Public list prices in November 2026 run from $0.99 per outcome (Fin) to $1.50 committed and $2.00 pay-as-you-go per automated resolution (Zendesk). Salesforce Agentforce charges $2 per conversation whether or not it resolves. Sierra and Decagon don't publish rates.

**How much does Fin charge per resolution?**
Fin charges $0.99 per outcome for its AI agent and $1.99 per voice outcome, with a $49 monthly minimum that includes 50 outcomes when used with an existing helpdesk. Salesforce completed its acquisition of Fin on 10 September 2026.

**What is Zendesk's price per automated resolution?**
Zendesk charges $1.50 per committed automated resolution and $2.00 pay-as-you-go. Suite Team plans include 5 automated resolutions per agent per month and Suite Professional includes 10.

**Does Salesforce own Fin?**
Yes. Salesforce completed its acquisition of Fin, formerly Intercom, on 10 September 2026. Salesforce says Fin will continue to serve its customers as part of Salesforce's AI Labs, and Fin's pricing page still lists $0.99 per outcome.

**How much does Sierra AI cost?**
Sierra doesn't publish prices. Third-party estimates put its per-resolution charge at about $1 to $2.50 and annual platform contracts from about $150,000, but Sierra hasn't confirmed these.

**Is per-resolution pricing cheaper than per-conversation pricing?**
Not always. Per-resolution is cheaper when your AI resolves a low share of conversations, because you don't pay for failures. As the resolution rate rises, per-conversation or per-action pricing often becomes cheaper.

**What counts as a resolution in AI customer service pricing?**
It varies by vendor. Fin counts an outcome when the customer confirms resolution, doesn't ask for more help, or Fin completes a workflow. Zendesk counts requests resolved without escalation to a human. Always ask for the exact billing event.

## Next move

Export one month of support conversations and tag a random 200 as "an AI could fully handle this" or not. That share is your expected resolution rate, and it's the number every quote above depends on.

## Changelog

- **30 Nov 2026:** First published. Public per-resolution and per-conversation prices for Fin, Zendesk and Salesforce Agentforce; secondhand data on Sierra and Decagon; resolution definitions; 10,000-conversation comparison model. Fin shown as owned by Salesforce (completed 10 Sep 2026).
- **Next review, Feb 2027:** check whether Salesforce aligns Fin and Agentforce pricing, re-check Zendesk rates, and look for published Gorgias, Ada, Sierra or Decagon prices.

## Sources

- [Fin: Pricing](https://fin.ai/pricing)
- [Salesforce: Salesforce completes acquisition of Fin](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/)
- [Zendesk: Pricing](https://www.zendesk.com/pricing/)
- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Decagon: Pricing an AI agent](https://decagon.ai/resources/pricing-ai-agent)
- [Metronome: Pricing index, Decagon](https://metronome.com/pricing-index/decagon)
- [CloudTalk: Sierra AI pricing guide](https://www.cloudtalk.io/blog/sierra-ai-pricing/)
- [Gorgias: Pricing](https://www.gorgias.com/pricing)
