---
id: "BA-N11"
title: "Per-resolution vs per-seat pricing for AI customer support at 2,000 tickets a month"
slug: "per-resolution-vs-per-seat-ai-support-pricing"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "new"
datePublished: "2026-12-12"
dateModified: "2026-12-12"
canonical_candidate: "https://lowob.com/research/per-resolution-vs-per-seat-ai-support-pricing/"
primary_section: "Revenue"
search_query: "per-resolution vs per-seat pricing for ai customer service: which costs less at 2,000 tickets a month?"
secondary_queries: ["per resolution pricing ai customer service", "intercom fin vs zendesk automated resolutions cost", "ai support agent cost per ticket", "per seat vs per resolution pricing"]
seo_title: "Per-Resolution vs Per-Seat AI Support at 2,000 Tickets"
meta_description: "At 2,000 tickets a month, per-seat software is cheaper on paper. Once labor counts, every real AI resolution at $0.50-$2 beats a ~$9 human ticket."
aeo_question: "Which costs less for AI customer service at 2,000 tickets a month: per-resolution or per-seat pricing?"
ai_summary: "At 2,000 tickets a month, seats alone cost $340-$460 a month, so per-resolution AI always raises the software bill. But in a worked example with 500 tickets per agent and $4,500 loaded agent cost, a human-handled ticket costs about $9, while an AI resolution costs $0.50 (HubSpot) to $2.00 (Zendesk pay-as-you-go). Salesforce charges $2.00 on every conversation, resolved or not. Total cost falls about $7.70 to $8.50 for every ticket the AI truly resolves, so the resolution rate matters more than the vendor's price."
social_description: "Per-seat looks cheaper until you count labor. A worked example at 2,000 support tickets a month across Intercom, Zendesk, HubSpot and Salesforce."
visual_alt: "At 60% AI resolution monthly cost falls to $7,800 to $11,200. Line chart of monthly total cost at 2,000 tickets as AI resolution rises from 0% to 60%, with a second panel that zooms in on 40% to 60%. Lines end at Salesforce $11,200, Zendesk $9,160, Intercom $8,524 and HubSpot $7,800. Intercom, Zendesk and HubSpot start at about $18,000 and Salesforce at $22,000"
robots: "index,follow"
language: "en-US"
reading_time: "8-minute read"
pillar: "Revenue"
charts: ["/assets/research/batch-a/per-resolution-vs-per-seat-ai-support-pricing-1.svg", "/assets/research/batch-a/per-resolution-vs-per-seat-ai-support-pricing-2.svg"]
related_services: ["lowob SYNAPSE"]
cta_source: "batcha-ba-n11"
---

# Per-resolution vs per-seat pricing for AI customer support: which costs less at 2,000 tickets a month?

*By [Chris Wells](https://lowob.com/about/#chris) · Published December 12, 2026 · 8-minute read · Revenue*

<section id="answer">

**On software alone, per-seat wins: four agent seats at 2,000 tickets cost $340 to $460 a month, and any per-resolution AI charge adds to that. Once labor counts, per-resolution wins whenever the AI truly resolves tickets: in the worked example a human ticket costs about $9, while an AI resolution costs $0.50 to $2.00. The resolution rate you actually get matters more than whose price is lowest.**

</section>

**IN SHORT:** Per-seat pricing charges for each human agent. Per-resolution pricing charges each time the AI closes a ticket without a human. At 2,000 tickets a month, a 40% AI resolution rate takes total monthly cost from $18,000 to between $11,200 and $14,800 in the worked example, depending on vendor. The gap between vendors is a few hundred to a few thousand dollars. The gap between 20% and 60% resolution is $6,160 to $7,200.

## Key facts

| Fact | Detail |
|---|---|
| Intercom Fin price | $0.99 per outcome, at most once per conversation, nothing charged if Fin can't answer or the customer asks for a human ([Intercom](https://www.intercom.com/pricing)) |
| Intercom seats | Advanced $85 per seat a month, billed annually ([Intercom](https://www.intercom.com/pricing)) |
| Zendesk seats | Suite Professional $115 per agent a month, billed annually ([Zendesk](https://www.zendesk.com/pricing/)) |
| Zendesk automated resolutions | 10 included per agent a month on Suite Professional; committed $1.50 each, pay as you go $2.00 ([Zendesk](https://www.zendesk.com/pricing/)) |
| Zendesk billing rule | Since May 18, 2026, only "verified" resolutions count against the allowance ([Zendesk help center](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers)) |
| HubSpot customer agent | 50 credits per resolved conversation at $0.010 per credit, about $0.50 ([HubSpot](https://www.hubspot.com/products/artificial-intelligence/credits)) |
| Salesforce Agentforce | $2 per conversation, or Flex Credits; the two can't be mixed in one org ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Salesforce conversation rule | A conversation is counted when the customer sends a first message; the window ends when the user ends the chat, or 24 hours after it starts for a signed-in user. No exclusion for unresolved or escalated conversations ([Salesforce Help](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_conversations.htm&type=5)) |

## What is the difference between per-seat and per-resolution pricing?

Per-seat pricing charges a fixed fee for each person who logs in. Your bill follows headcount. If four agents work the queue, you pay for four seats.

Per-resolution pricing charges for results. A "resolution" (Intercom calls it an "outcome", Zendesk an "automated resolution") is a ticket the AI closes with no human stepping in. Your bill follows how much work the AI finishes. One ownership note: Intercom, now renamed Fin, has been part of Salesforce since September 10, 2026 ([Salesforce](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/)). Its pricing page still carries the Intercom name and its own price list, so it's treated as a separate product here.

Most support platforms now sell both at once: seats for the humans, a per-resolution fee for the AI. Salesforce is the odd one out here. Its $2 option is charged per conversation, where the others charge per resolution. The pricing page gives only the price. The definition sits in a Salesforce Help article on billable usage: a conversation is consumed when the customer sends a first message, and its window closes when the user ends the chat or, for a signed-in user, 24 hours after it starts ([Salesforce Help](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_conversations.htm&type=5)). Nothing in those terms excludes a conversation the agent fails to resolve or hands to a human. So the $2 is owed on every conversation the AI agent takes part in, and a signed-in customer who comes back the next day starts a second one. For a broader view of the three models, see [Seats, usage or outcomes](/research/seats-usage-or-outcomes/).

## How was the worked example built?

These numbers are a **lowob** worked example. They aren't vendor data, so replace the inputs with your own.

- **Volume:** 2,000 tickets a month, with 500 and 10,000 for comparison.
- **Capacity:** one agent handles 500 tickets a month.
- **Loaded agent cost:** $4,500 a month (salary, benefits, tools, management). This is the number to replace first.
- **AI resolution rate:** 20%, 40% and 60%. The AI sees every ticket first; the rest go to humans.
- **Fractional agents:** headcount is allowed to be 2.4 or 1.6 so the curve is smooth. Real teams hire whole people, so real savings come in steps.
- **Intercom:** Advanced at $85 a seat plus Fin at $0.99 per outcome.
- **Zendesk:** Suite Professional at $115 an agent, 10 included resolutions per agent, then $1.50 committed.
- **HubSpot:** about $0.50 per resolved conversation. Seats are not modeled, because HubSpot seat pricing depends on the hub and tier.
- **Salesforce:** $2 per conversation, billed on all 2,000, because Salesforce's published terms count a conversation from the customer's first message whether or not the agent resolves it. One ticket is treated as one conversation. Service seats are not modeled.

Because HubSpot and Salesforce leave seats out, their software totals understate what you'd pay. Compare only their AI charge.

## Which costs less at 2,000 tickets a month?

With no AI, 2,000 tickets need four agents: $18,000 in labor. Seats add $340 on Intercom Advanced or $460 on Zendesk Suite Professional.

At a 40% resolution rate, the AI closes 800 tickets. Humans handle 1,200, which is 2.4 agents and $10,800 in labor.

**Worked example: 2,000 tickets a month, 40% resolved by AI.**

| Option | Pricing | Software | Labor | Total |
|---|---|---|---|---|
| Intercom Advanced + Fin | $85/seat + $0.99/outcome | $996 | $10,800 | $11,796 |
| Zendesk Suite Professional | $115/agent + $1.50/AR after 10 | $1,440 | $10,800 | $12,240 |
| HubSpot customer agent | ~$0.50/resolution, seats not modeled | $400 | $10,800 | $11,200 |
| Salesforce Agentforce | $2/conversation, seats not modeled | $4,000 | $10,800 | $14,800 |
| No AI (baseline) | 4 agents, no AI charge | $0 | $18,000 | $18,000 |

*Table: **lowob** RESEARCH. Source: **lowob** worked example using Intercom, Zendesk, HubSpot and Salesforce pricing pages, Dec 12, 2026.*

- **Intercom:** 2.4 seats ($204) plus 800 outcomes ($792) is $996 in software. Total $11,796.
- **Zendesk:** 2.4 agents ($276) plus 776 billable resolutions after 24 included ($1,164) is $1,440. Total $12,240.
- **HubSpot:** 800 resolutions at about $0.50 is $400 for the AI. Total $11,200 before seats.
- **Salesforce:** 2,000 conversations at $2 is $4,000. Total $14,800 before seats. Salesforce's published terms offer no lower figure for escalated conversations. Billing only the 800 the agent fully handles would cost $1,600 and bring the total to $12,400, but you'd have to negotiate that term into the order form. It isn't the default.

Every option beats the $18,000 baseline. Intercom and Zendesk, the two with seats included, differ by $444 a month. Moving from 40% to 60% resolution saves $3,080 to $3,600 on any of them.

Salesforce buyers have a second route. On Flex Credits a standard action is 20 credits, or $0.10. If a conversation takes four actions, 2,000 conversations burn 160,000 credits and cost $800, against $4,000 on the per-conversation option. The flat $2 only wins when a conversation needs more than 20 actions. Like the per-conversation price, Flex Credits are charged for activity whether or not it leads to a result, so escalated conversations still cost money. For the credit math, see [AI credits explained](/research/ai-credits-explained/).

**Pick this when.** Choose a per-resolution vendor (Intercom, Zendesk, HubSpot) when you're unsure of the resolution rate, because you pay nothing for the AI's failures. Choose metered credits when conversations are short and the agent rarely escalates. Choose flat per-conversation pricing only when conversations are long and a fixed unit matters more to you than the lowest cost.

## Why does the resolution rate matter more than the price?

Run the math per ticket. In this example a human-handled ticket costs $4,500 / 500 = $9.00 in labor, plus $0.17 to $0.23 of seat cost. An AI resolution costs $0.50 to $2.00. Blended across all 2,000 tickets at 40% resolution, the cost per ticket falls from about $9.20 to $5.90 on Intercom and $6.12 on Zendesk. For the per-resolution vendors, each ticket the AI truly resolves cuts total cost by about $7.70 (Zendesk) to $8.50 (HubSpot).

So price per resolution is the smaller lever. Intercom at 50% resolution ($10,160 total, seats included) beats HubSpot at 40% ($11,200, seats excluded).

![At 60% AI resolution monthly cost falls to $7,800 to $11,200. Line chart of monthly total cost at 2,000 tickets as AI resolution rises from 0% to 60%, with a second panel that zooms in on 40% to 60%. Lines end at Salesforce $11,200, Zendesk $9,160, Intercom $8,524 and HubSpot $7,800. Intercom, Zendesk and HubSpot start at about $18,000 and Salesforce at $22,000](/assets/research/batch-a/per-resolution-vs-per-seat-ai-support-pricing-1.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** worked example using Intercom, Zendesk, HubSpot and Salesforce public pricing, Dec 12, 2026.*

The savings only show up if you staff fewer hours. If the AI takes 40% of tickets and you keep four full agents, you pay for software and labor both.

Also, "resolved" is the vendor's definition. Zendesk counts a resolution as verified only when the customer asks for no further help and an LLM review of the finished conversation confirms the request was resolved. A messaging or email conversation is treated as finished 72 hours after its first message ([Zendesk](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers)). Intercom doesn't charge when the customer asks for a human ([Intercom](https://www.intercom.com/pricing)). Check that the vendor's count matches your own reopen data.

## How does the answer change at 500 or 10,000 tickets?

The ranking holds at both volumes and the dollar gaps get bigger.

![Salesforce's per-conversation bill reaches $20,000 at 10,000 tickets. Grouped bar chart of monthly software cost at 40% AI resolution. At 500 tickets: Intercom $249, Zendesk $360, HubSpot $100, Salesforce $1,000. At 2,000: $996, $1,440, $400, $4,000. At 10,000: $4,980, $7,200, $2,000, $20,000](/assets/research/batch-a/per-resolution-vs-per-seat-ai-support-pricing-2.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** worked example using vendor pricing pages, Dec 12, 2026.*

At 500 tickets, one agent covers the queue. Labor savings only arrive if the AI frees part of a role for other work. That makes small teams the most likely to pay for AI without saving labor.

At 10,000 tickets and 40% resolution, the software bill runs from $2,000 to $20,000 a month, and labor falls from $90,000 to $54,000. At that scale, per-conversation pricing on every ticket gets expensive fast, and a committed rate is worth negotiating.

Zendesk's included resolutions barely matter at any of these volumes: 10 per agent covers 24 of 800 resolutions at 2,000 tickets.

## When is per-seat still the better deal?

- **Low resolution rates.** If your tickets are mostly account-specific or need judgment, the AI may resolve 10% or less. You pay the AI fee and keep almost all your staff.
- **You can't reduce staffing.** Coverage hours, languages or phone duty may fix your headcount. Then per-resolution fees are pure added cost, and a seat-based assistant for agents (Intercom Copilot at $29 a teammate, Zendesk Copilot at $50 an agent) may be the better buy.
- **Unpredictable volume with no cap.** Per-resolution bills rise with every busy week. A third-party guide from eesel says Zendesk overage has "no graceful cap" and that the only kill switch is pausing the AI entirely ([eesel](https://www.eesel.ai/blog/zendesk-ai-pricing)). Zendesk's help center, in an article that covers the platform before the May 2026 tiers, says an account can either allow overage or pause the AI agent at the limit ([Zendesk help center](https://support.zendesk.com/hc/en-us/articles/5352026794010-About-automated-resolutions-for-AI-agents)).

For how these fees behave at renewal, see [Renewal Season, chapter 8: AI support agents](/research/renewal-season/08-ai-support-agents/). For how credits translate into dollars, see [AI credits explained](/research/ai-credits-explained/) and the [2027 AI credit cost benchmarks](/research/ai-credit-cost-benchmarks-2027/).

## What **lowob** would do

1. Pull last quarter's tickets and tag which ones a bot could have closed with no account access. That share is your realistic ceiling.
2. Replace the example inputs: your tickets per agent per month and your real loaded cost. The $9 per ticket figure drives everything.
3. Run one month pay as you go, measure verified resolutions against your own reopen rate, then commit to about 70% of that volume.
4. Plan the staffing change before you sign, because savings only exist if hours move.
5. Get the resolution definition, an overage cap and 90 days' notice of price changes in writing.

## Common questions

### Is per-resolution pricing cheaper than per-seat for AI support?

On software alone, no: it adds a fee on top of seats. Counting labor, yes, whenever the AI resolves enough tickets that you staff fewer hours. In the worked example, each true resolution saves about $7.70 to $8.50.

### What does AI support cost at 2,000 tickets a month?

In the worked example at 40% AI resolution, software runs $400 (HubSpot AI charge) to $4,000 (Salesforce per conversation), and total cost with labor runs $11,200 to $14,800, against $18,000 with no AI.

### What does an AI support agent cost per ticket?

Per ticket the AI resolves: about $0.50 at HubSpot, $0.99 with Intercom Fin and $1.50 to $2.00 at Zendesk. Salesforce charges $2.00 per conversation, resolved or not. A human-handled ticket costs about $9 in the worked example.

### How does Intercom Fin compare with Zendesk automated resolutions on cost?

Fin is $0.99 per outcome. Zendesk is $1.50 committed or $2.00 pay as you go, after 10 included per agent a month on Suite Professional. At 800 AI resolutions a month, that is $792 for Fin and $1,164 for Zendesk at the committed rate ($1,552 pay as you go), before seats.

### What is Intercom Fin's price per resolution?

$0.99 per outcome on all plans, charged at most once per conversation. Nothing is charged if Fin can't answer, fails an action, or the customer asks for a human ([Intercom](https://www.intercom.com/pricing)).

### How much does a Zendesk automated resolution cost?

Suite Professional includes 10 per agent a month. After that, committed resolutions cost $1.50 and pay as you go costs $2.00 ([Zendesk](https://www.zendesk.com/pricing/)). Only verified resolutions count against the allowance.

### Is Salesforce's $2 per conversation the same as per resolution?

No. Salesforce counts a conversation when the customer sends a first message, and its published terms do not exclude unresolved or escalated conversations ([Salesforce Help](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_conversations.htm&type=5)). Model it on every conversation, and ask for any narrower definition in writing.

### What AI resolution rate should I plan for?

Use your own data. A vendor's average says little about your tickets. Tag a sample of recent tickets by whether a bot could close them without a human, then plan below that ceiling.

## Next move

If you want this model run on your real ticket data and vendor quotes, [Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batcha-ba-n11). To see where support fits in the rest of your tools, try the free [stack builder](/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](/contact/?offer=review&source=batcha-ba-n11).

## Related research

- [Renewal Season, chapter 8: AI support agents](/research/renewal-season/08-ai-support-agents/)
- [AI credits explained](/research/ai-credits-explained/)
- [Flat seat vs consumption pricing for AI tools: which is easier to budget?](/research/seat-vs-consumption-pricing-budget-predictability/)
- [How much does an AI credit cost? 2027 benchmarks](/research/ai-credit-cost-benchmarks-2027/)
- [What is outcome-based pricing for AI?](/research/what-is-outcome-based-pricing-for-ai/)
- [AI credit overages explained](/research/what-are-ai-credit-overages/)

## Sources

- [Intercom pricing](https://www.intercom.com/pricing)
- [Zendesk pricing](https://www.zendesk.com/pricing/)
- [Zendesk: About automated resolution tiers](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers)
- [Zendesk: About the automated resolutions platform prior to resolution tiers](https://support.zendesk.com/hc/en-us/articles/5352026794010-About-automated-resolutions-for-AI-agents)
- [HubSpot Credits](https://www.hubspot.com/products/artificial-intelligence/credits)
- [Salesforce Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Salesforce Help: Agentforce Conversations billable usage types](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_conversations.htm&type=5)
- [eesel: Understanding Zendesk AI pricing (third party)](https://www.eesel.ai/blog/zendesk-ai-pricing)

*Last checked December 12, 2026. Written by Chris Wells, **lowob**.*
