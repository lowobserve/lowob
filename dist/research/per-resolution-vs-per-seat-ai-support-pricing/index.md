# Per-resolution vs per-seat pricing for AI customer support at 2,000 tickets a month

Source: https://lowob.com/research/per-resolution-vs-per-seat-ai-support-pricing/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-12
Updated: 2026-12-23
Function: Revenue

> Summary: At 2,000 tickets a month, four seats cost $340 to $460. AI at $0.50 to $2 a resolution only pays off if you staff fewer hours. Worked example inside.

**On software alone, per-seat wins: four agent seats at 2,000 tickets cost $340 to $460 a month, and any per-resolution AI charge adds to that. Once labor counts, per-resolution wins when the AI resolves enough tickets that you staff fewer hours: in the worked example a human ticket costs about $9, while an AI resolution costs $0.50 to $2.00. The resolution rate you actually get matters more than whose price is lowest.**

**IN SHORT:** Per-seat pricing charges you for each human agent, while per-resolution pricing charges each time the AI closes a ticket without a human. In the worked example, at 2,000 tickets a month, a 40% AI resolution rate takes total monthly cost from $18,000 to between $11,200 and $14,800, depending on vendor. The gap between vendors is a few hundred to a few thousand dollars, but the gap between 20% and 60% resolution is $6,160 to $7,200.

## Key facts

| Fact | Detail |
| --- | --- |
| Intercom Fin price | $0.99 per outcome for a resolution or procedure handoff; no rate shown for qualifications or disqualifications as of Dec 23, 2026; $1.99 per Voice outcome; at most once per conversation, nothing charged if Fin can't answer or the customer asks for a human ([Intercom](https://www.intercom.com/pricing)) |
| Intercom seats | Advanced $85 per seat a month, billed annually ([Intercom](https://www.intercom.com/pricing)) |
| Zendesk seats | Suite Professional $115 per agent a month, billed annually ([Zendesk](https://www.zendesk.com/pricing/)) |
| Zendesk automated resolutions | 10 included per agent a month on Suite Professional; committed $1.50 each, pay as you go $2.00 ([Zendesk](https://www.zendesk.com/pricing/)) |
| Zendesk billing rule | Since May 18, 2026, only "verified" resolutions count against the allowance ([Zendesk help center](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers)) |
| HubSpot customer agent | 50 credits per resolved conversation at $0.010 per credit, about $0.50 ([HubSpot](https://www.hubspot.com/products/artificial-intelligence/credits)) |
| Salesforce Agentforce | $2 per conversation, or Flex Credits; the two can't be mixed in one org ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Salesforce conversation rule | A conversation is counted when the customer sends a first message; the window ends when the user ends the chat, or 24 hours after it starts for a signed-in user. No exclusion for unresolved or escalated conversations ([Salesforce Help](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_conversations.htm&type=5)) |

## What is the difference between per-seat and per-resolution pricing?

With per-seat pricing you pay a fixed fee for each person who logs in, so your bill follows headcount. If four agents work the queue, you pay for four seats.

Per-resolution pricing charges for results. A "resolution" (Intercom calls it an "outcome", Zendesk an "automated resolution") is a ticket the AI closes with no human stepping in, so your bill follows how much work the AI finishes. One note on ownership is that Intercom, now renamed Fin, has been part of Salesforce since September 10, 2026 ([Salesforce](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/)). Its pricing page still carries the Intercom name and its own price list, so it's treated as a separate product here.

Most support platforms now sell both at once, with seats for the humans and a per-resolution fee for the AI. Salesforce is the odd one out here, because its $2 option is charged per conversation where the others charge per resolution. The pricing page only gives the price. The definition sits in a Salesforce Help article on billable usage, which says a conversation is consumed when the customer sends a first message, and its window closes when the user ends the chat or, for a signed-in user, 24 hours after it starts ([Salesforce Help](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_conversations.htm&type=5)). Nothing in those terms excludes a conversation the agent fails to resolve or hands to a human. So you owe the $2 on every conversation the AI agent takes part in, and a signed-in customer who comes back the next day starts a second one. For a broader view of the three models, see [Seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/).

## How was the worked example built?

These numbers are a **lowob** worked example and not vendor data, so swap in your own inputs.

- **Volume:** 2,000 tickets a month, with 500 and 10,000 for comparison.
- **Capacity:** one agent handles 500 tickets a month.
- **Loaded agent cost:** $4,500 a month (salary, benefits, tools, management). This is the number to replace first.
- **AI resolution rate:** 20%, 40% and 60%. The AI sees every ticket first; the rest go to humans.
- **Fractional agents:** headcount is allowed to be 2.4 or 1.6 so the curve is smooth. Real teams hire whole people, so real savings come in steps.
- **Intercom:** Advanced at $85 a seat plus Fin at $0.99 per outcome, assuming every outcome is a resolution (sales qualifications may bill differently; ask Intercom).
- **Zendesk:** Suite Professional at $115 an agent, 10 included resolutions per agent, then $1.50 committed.
- **HubSpot:** about $0.50 per resolved conversation. Seats are not modeled, because HubSpot seat pricing depends on the hub and tier.
- **Salesforce:** $2 per conversation, billed on all 2,000, because Salesforce's published terms count a conversation from the customer's first message whether or not the agent resolves it. One ticket is treated as one conversation. Service seats are not modeled.

HubSpot and Salesforce leave seats out, so their software totals understate what you'd pay. Only compare their AI charge.

## Which costs less at 2,000 tickets a month?

With no AI, 2,000 tickets need four agents: $18,000 in labor. Seats add $340 on Intercom Advanced or $460 on Zendesk Suite Professional.

At a 40% resolution rate the AI closes 800 tickets, which leaves 1,200 for humans. That's 2.4 agents and $10,800 in labor.

**Worked example: 2,000 tickets a month, 40% resolved by AI.**

| Option | Pricing | Software | Labor | Total |
| --- | --- | --- | --- | --- |
| Intercom Advanced + Fin | $85/seat + $0.99/outcome | $996 | $10,800 | $11,796 |
| Zendesk Suite Professional | $115/agent + $1.50/AR after 10 | $1,440 | $10,800 | $12,240 |
| HubSpot customer agent | ~$0.50/resolution, seats not modeled | $400 | $10,800 | $11,200 |
| Salesforce Agentforce | $2/conversation, seats not modeled | $4,000 | $10,800 | $14,800 |
| No AI (baseline) | 4 agents, no AI charge | $0 | $18,000 | $18,000 |

*Table:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example using Intercom, Zendesk, HubSpot and Salesforce pricing pages, Dec 12, 2026.*

- **Intercom:** 2.4 seats ($204) plus 800 outcomes ($792) is $996 in software. Total $11,796.
- **Zendesk:** 2.4 agents ($276) plus 776 billable resolutions after 24 included ($1,164) is $1,440. Total $12,240.
- **HubSpot:** 800 resolutions at about $0.50 is $400 for the AI. Total $11,200 before seats.
- **Salesforce:** 2,000 conversations at $2 is $4,000. Total $14,800 before seats. Salesforce's published terms offer no lower figure for escalated conversations. Billing only the 800 the agent fully handles would cost $1,600 and bring the total to $12,400, but you'd have to negotiate that term into the order form. It isn't the default.

Every option beats the $18,000 baseline. Intercom and Zendesk, the two with seats included, differ by $444 a month, and moving from 40% to 60% resolution saves $3,080 to $3,600 on any of them.

If you're buying from Salesforce you have a second route. On Flex Credits a standard action is 20 credits, or $0.10, so if a conversation takes four actions, 2,000 conversations burn 160,000 credits and cost $800, against $4,000 on the per-conversation option. That brings the Salesforce total in the table down from $14,800 to $11,600 before seats, so get the number of actions from a pilot before you rule it in or out. The flat $2 only wins when a conversation needs more than 20 actions. Like the per-conversation price, Flex Credits are charged for activity whether or not it leads to a result, so escalated conversations still cost money. For the credit math, see [AI credits explained](https://lowob.com/research/ai-credits-explained/).

**Pick this when.** Choose a per-resolution vendor (Intercom, Zendesk, HubSpot) when you're unsure of the resolution rate, because you mostly pay for what the AI closes. The terms differ, though. Intercom charges nothing when the customer asks for a human but does bill a completed procedure that ends in a handoff ([Fin](https://fin.ai/pricing)), Zendesk doesn't count a conversation a human finishes ([Zendesk](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers)), and HubSpot bills per resolved conversation without defining the word on its [credits page](https://www.hubspot.com/products/artificial-intelligence/credits), so get that one in writing. Choose metered credits when conversations are short and the agent rarely escalates. Choose flat per-conversation pricing only when conversations are long and a fixed unit matters more to you than the lowest cost.

## Why does the resolution rate matter more than the price?

Run the math per ticket. In this example a human-handled ticket costs $4,500 / 500 = $9.00 in labor, plus $0.17 to $0.23 of seat cost, while an AI resolution costs $0.50 to $2.00. Blended across all 2,000 tickets at 40% resolution, the cost per ticket falls from about $9.20 to $5.90 on Intercom and $6.12 on Zendesk. For the per-resolution vendors, each ticket the AI truly resolves cuts total cost by about $7.70 (Zendesk) to $8.50 (HubSpot).

That makes price per resolution the smaller lever. Intercom at 50% resolution ($10,160 total, seats included) beats HubSpot at 40% ($11,200, seats excluded).

![At 60% AI resolution monthly cost falls to $7,800 to $11,200. Line chart of monthly total cost at 2,000 tickets as AI resolution rises from 0% to 60%, with a second panel that zooms in on 40% to 60%. Lines end at Salesforce $11,200, Zendesk $9,160, Intercom $8,524 and HubSpot $7,800. Intercom, Zendesk and HubSpot start at about $18,000 and Salesforce at $22,000](https://lowob.com/assets/research/batch-a/per-resolution-vs-per-seat-ai-support-pricing-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example using Intercom, Zendesk, HubSpot and Salesforce public pricing, Dec 12, 2026.*

You only see the savings if you staff fewer hours. If the AI takes 40% of tickets and you keep four full agents, you're paying for the software and the labor both.

Keep in mind too that "resolved" is the vendor's definition. Zendesk only counts a resolution as verified when the customer asks for no further help and an LLM review of the finished conversation confirms the request was resolved, and it treats a messaging or email conversation as finished 72 hours after its first message ([Zendesk](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers)). Intercom doesn't charge when the customer asks for a human ([Intercom](https://www.intercom.com/pricing)). Check that the vendor's count matches your own reopen data.

## How does the answer change at 500 or 10,000 tickets?

The ranking holds at both volumes and the dollar gaps get bigger.

![Salesforce's per-conversation bill reaches $20,000 at 10,000 tickets. Grouped bar chart of monthly software cost at 40% AI resolution. At 500 tickets: Intercom $249, Zendesk $360, HubSpot $100, Salesforce $1,000. At 2,000: $996, $1,440, $400, $4,000. At 10,000: $4,980, $7,200, $2,000, $20,000](https://lowob.com/assets/research/batch-a/per-resolution-vs-per-seat-ai-support-pricing-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example using vendor pricing pages, Dec 12, 2026.*

At 500 tickets, one agent covers the queue, so you only save labor if the AI frees part of that role for other work. That makes small teams the most likely to pay for AI without saving any.

At 10,000 tickets and 40% resolution, the software bill runs from $2,000 to $20,000 a month, and labor falls from $90,000 to $54,000. At that scale, paying $2 per conversation on every ticket gets expensive fast. The same 10,000 on Flex Credits at four actions each would be $4,000, and with any of these vendors a committed rate is worth negotiating.

Zendesk's included resolutions barely matter at any of these volumes: 10 per agent covers 24 of 800 resolutions at 2,000 tickets.

## When is per-seat still the better deal?

- **Low resolution rates.** If your tickets are mostly account-specific or need judgment, the AI may resolve 10% or less, so you'd pay the AI fee and still keep almost all your staff.
- **You can't reduce staffing.** Coverage hours, languages or phone duty may fix your headcount. In that case per-resolution fees are pure added cost, and a seat-based assistant for your agents (Intercom Copilot at $29 a teammate, Zendesk Copilot at $50 an agent) may be the better buy.
- **Unpredictable volume with no cap.** Per-resolution bills rise with every busy week. A third-party guide from eesel says Zendesk overage has "no graceful cap" and that the only kill switch is pausing the AI entirely ([eesel](https://www.eesel.ai/blog/zendesk-ai-pricing)). Zendesk's help center, in an article that covers the platform before the May 2026 tiers, says an account can either allow overage or pause the AI agent at the limit ([Zendesk help center](https://support.zendesk.com/hc/en-us/articles/5352026794010-About-automated-resolutions-for-AI-agents)).

For how these fees behave at renewal, see [Renewal Season, chapter 8: AI support agents](https://lowob.com/research/renewal-season/08-ai-support-agents/). For how credits translate into dollars, see [AI credits explained](https://lowob.com/research/ai-credits-explained/) and the [2027 AI credit cost benchmarks](https://lowob.com/research/ai-credit-cost-benchmarks-2027/).

## What lowob would do

1. Pull last quarter's tickets and tag which ones a bot could have closed with no account access. That share is your realistic ceiling.
2. Replace the example inputs: your tickets per agent per month and your real loaded cost. The $9 per ticket figure drives everything.
3. Run one month pay as you go, measure verified resolutions against your own reopen rate, then commit to about 70% of that volume.
4. Plan the staffing change before you sign, because savings only exist if hours move.
5. Get the resolution definition, an overage cap and 90 days' notice of price changes in writing.

## Common questions

### Is per-resolution pricing cheaper than per-seat for AI support?

Not on software alone, since it adds a fee on top of seats. Counting labor, yes, whenever the AI resolves enough tickets that you staff fewer hours. In the worked example, each true resolution saves about $7.70 to $8.50.

### What does AI support cost at 2,000 tickets a month?

In the worked example at 40% AI resolution, software runs $400 (HubSpot AI charge) to $4,000 (Salesforce per conversation, or $800 on Flex Credits at four actions each), and total cost with labor runs $11,200 to $14,800, against $18,000 with no AI.

### What does an AI support agent cost per ticket?

Per ticket the AI resolves: about $0.50 at HubSpot, $0.99 with Intercom Fin and $1.50 to $2.00 at Zendesk. Salesforce charges $2.00 per conversation or $0.10 per action, resolved or not. A human-handled ticket costs about $9 in the worked example.

### How does Intercom Fin compare with Zendesk automated resolutions on cost?

Fin is $0.99 per outcome for a resolution or a procedure handoff ($1.99 for a Voice outcome). Qualifications also bill, at a rate its pricing pages didn't show on December 23, 2026. Zendesk is $1.50 committed or $2.00 pay as you go, after 10 included per agent a month on Suite Professional. At 800 AI resolutions a month, that is $792 for Fin and $1,164 for Zendesk at the committed rate ($1,552 pay as you go), before seats.

### What is Intercom Fin's price per resolution?

$0.99 per outcome for a resolution or a procedure handoff, charged at most once per conversation. A Fin Voice outcome is $1.99. Qualifications also bill, at a rate Fin's pricing pages didn't show on December 23, 2026. Nothing is charged if Fin can't answer, fails an action, or the customer asks for a human ([Intercom](https://www.intercom.com/pricing)).

### How much does a Zendesk automated resolution cost?

Suite Professional includes 10 per agent a month. After that, committed resolutions cost $1.50 and pay as you go costs $2.00 ([Zendesk](https://www.zendesk.com/pricing/)). Only verified resolutions count against the allowance.

### Is Salesforce's $2 per conversation the same as per resolution?

No. Salesforce counts a conversation when the customer sends a first message, and its published terms do not exclude unresolved or escalated conversations ([Salesforce Help](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_conversations.htm&type=5)). Model it on every conversation, and ask for any narrower definition in writing.

### What AI resolution rate should I plan for?

Use your own data, because a vendor's average says little about your tickets. Tag a sample of recent ones by whether a bot could close them without a human, then plan below that ceiling.

## Next move

If you want this model run on your real ticket data and vendor quotes, [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n11). And if you want to see where support fits with the rest of your tools, try the free [stack builder](https://lowob.com/synapse/stack/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n11)

Building a tool that belongs here? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

## Sources

- [Intercom pricing](https://www.intercom.com/pricing)
- [Zendesk pricing](https://www.zendesk.com/pricing/)
- [Zendesk: About automated resolution tiers](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers)
- [Zendesk: About the automated resolutions platform prior to resolution tiers](https://support.zendesk.com/hc/en-us/articles/5352026794010-About-automated-resolutions-for-AI-agents)
- [HubSpot Credits](https://www.hubspot.com/products/artificial-intelligence/credits)
- [Salesforce Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Salesforce Help: Agentforce Conversations billable usage types](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_conversations.htm&type=5)
- [eesel: Understanding Zendesk AI pricing (third party)](https://www.eesel.ai/blog/zendesk-ai-pricing)

Last checked December 12, 2026, with Intercom's prices and Zendesk's resolution rules checked again on December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Per-resolution vs per-seat pricing for AI customer support at 2,000 tickets a month. **lowob**. Published December 12, 2026, updated December 23, 2026. [https://lowob.com/research/per-resolution-vs-per-seat-ai-support-pricing/](https://lowob.com/research/per-resolution-vs-per-seat-ai-support-pricing/)

BibTeX

```
@online{lowob2026perresolutionvsperseataisupportpricing,
  author  = {{lowob RESEARCH}},
  title   = {Per-resolution vs per-seat pricing for AI customer support at 2,000 tickets a month},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/per-resolution-vs-per-seat-ai-support-pricing/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the Salesforce totals on Flex Credits beside the per-conversation ones.
- December 23, 2026: Set out how Intercom, Zendesk and HubSpot each bill when a human takes over, made clear the savings depend on staffing fewer hours, and noted that Fin's pages no longer show the $9.99 qualification price listed on December 13.
- December 13, 2026: Fin is not a flat $0.99: the page now says $0.99 covers resolution, procedure handoff, disqualification and self-serve routing, with $9.99 per qualification and $1.99 per Voice outcome. The worked example assumes resolutions only. The Fin and Zendesk comparison answer now says per outcome too.

Dec 12, 2026: First published.
