# What Is Outcome-Based Pricing for AI? Examples, Prices and Contract Clauses

Source: https://lowob.com/research/what-is-outcome-based-pricing-for-ai/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-05-18
Function: Revenue
Research checked: 2026-11-28

> Summary: Outcome-based pricing charges only when AI delivers a defined result, such as a resolved support conversation. Who uses it, what it costs, and the clauses to check.

<section id="answer">

**Outcome-based pricing means you pay only when the AI delivers a defined result, such as a resolved support conversation, rather than paying per user or per unit of usage.** The vendor carries the risk that the AI doesn't work. Your risk moves to the contract: what counts as an outcome, who counts it, and whether the bill is capped.

</section>

**IN SHORT:** Outcome pricing is real in customer service, where a "resolved conversation" is easy to count: Fin charges $0.99 per outcome and Zendesk bills per automated resolution. Elsewhere it's still rare, and most deals are hybrids with a platform or seat fee underneath. Before you sign one, get the outcome definition in writing and the right to audit the count.

## Key facts

| | |
| --- | --- |
| What you pay for | A defined result, not seats or usage |
| Where it's common | Customer-service AI |
| Published price | Fin: $0.99 per outcome, at most one per conversation |
| Reported price | Zendesk: about $1.50 per automated resolution committed, $2.00 pay as you go |
| Negotiated, not published | Sierra: per resolved conversation, saved cancellation or sale |
| Near-outcome credit pricing | HubSpot: 50 credits per resolved conversation ($0.45 to $0.50) |
| Human comparison | Roughly $10 to $15 per resolution for human support, as reported by Sacra |
| Analyst view | Deloitte expects hybrids to be the norm; widespread pure outcome pricing is still distant |
| Last checked | November 28, 2026 |

## How does outcome-based pricing work?

Three things have to be true for a vendor to sell by the outcome:

1. **The result is countable.** A conversation was resolved or it wasn't.
2. **The result is attributable.** It's clear the AI did it, not a person or another system.
3. **The result happens often enough** to forecast revenue and cost.

Customer service fits all three, which is why it went first. Sierra co-founder Bret Taylor described the idea in 2025 as paying for a completed job. Sierra's own description lists the results it bills for: a resolved support conversation, a saved cancellation, an upsell or a cross-sell. If the conversation is unresolved, in most cases there's no charge.

## Seat vs usage vs outcome pricing

| | Seat | Usage | Outcome |
| --- | --- | --- | --- |
| Charges for | Named users | Volume of actions, credits or tokens | A defined result |
| Fits when | A person uses it daily | Value scales with volume | The result is countable and attributable |
| Who carries delivery risk | Buyer | Buyer | Vendor |
| Main buyer risk | Unused seats | Bill shock | A loose outcome definition |
| Where it's common | Assistants and suites | Agent platforms and APIs | Customer-service AI |

## Who uses it, and what does it cost?

| Vendor | Unit | Price | How the outcome is defined | Underneath |
| --- | --- | --- | --- | --- |
| **Fin** (formerly Intercom) | Outcome | $0.99, at most one per conversation | A resolution (no further help requested after the last AI answer), a handoff you configured, or a disqualified lead. A customer asking for a human isn't billed | Seats if you use the Intercom helpdesk |
| **Zendesk** | Automated resolution | Reported about $1.50 committed, $2.00 pay as you go | The AI handles the conversation with no escalation to a human | Per-agent plans, with a small included allowance |
| **Sierra** | Outcome, set per contract | Not published; negotiated | A resolved conversation, saved cancellation, upsell or similar. Routing-style interactions may be priced per conversation instead | Custom enterprise contract |
| **HubSpot** | Credits | 50 credits per resolved conversation, at $0.009 to $0.010 a credit | A conversation the agent resolves | HubSpot subscription; some credits included |

Two timeline notes. Until March 2026, Fin billed $0.99 per resolution; on March 12, 2026 it moved to billing per outcome, which added some handoffs. Intercom renamed itself Fin in May 2026, and Salesforce signed an agreement to acquire it on June 15, 2026 for about $3.6 billion. If you buy Fin today, expect packaging to keep moving.

Zendesk announced its model on August 28, 2024 without publishing prices; the rates above are third-party reports, so confirm yours in the quote.

## A worked example (illustrative)

A support team handles 10,000 conversations a month. The AI agent resolves 60% of them. Assume a human-handled conversation costs $12, inside the $10 to $15 range Sacra reports. These numbers are for illustration.

| | Conversations | Unit cost | Monthly cost |
| --- | --- | --- | --- |
| Before: all handled by people | 10,000 | $12.00 | $120,000 |
| After: AI resolves 6,000 at $0.99 | 6,000 | $0.99 | $5,940 |
| After: people handle the other 4,000 | 4,000 | $12.00 | $48,000 |
| **After, total** | | | **$53,940** |

That's the pitch, and it's why the price looks like a bargain. Three things shrink the saving in practice:

- **Shallow resolutions.** If "no further reply" counts as resolved, some customers who gave up are billed as successes and come back later through another channel.
- **The hard 40%.** What's left for people is harder and takes longer, so cost per human conversation goes up.
- **Fees underneath.** Seats, a platform fee, setup and services aren't in the $0.99.

If you already know this: the bill is highest in the months the AI performs best. That's fine if the saving is real, and a problem if finance budgeted a flat number.

## What counts as an outcome? The definition is the price

| If the definition says | Watch for |
| --- | --- |
| "Customer confirmed the answer helped" | Strong, but few customers click the button |
| "No further help requested after the last AI answer" | Silence counts; abandoned chats are billed |
| "No escalation to a human" | Customers who can't find the escalation path are billed |
| "Verified by a second AI check" | Better than silence; ask how often the checker is wrong |
| "Handoff you configured" | You pay for some conversations a person finishes |

A cheaper price with a loose definition can cost more than a dearer price with a tight one. Compare effective cost per truly solved problem, not list price.

## What to check before you sign

| Check | Question to ask | Why |
| --- | --- | --- |
| Definition | What counts as an outcome, in writing, in the order form? | Everything else depends on it |
| Measurement | Whose system records it, and can we export raw events? | You need to audit the count |
| Exclusions | What isn't charged: escalations, repeats, spam, tests? | Exclusions shape the effective price |
| Reversal | Is a charge reversed if the customer comes back with the same problem? | Guards against shallow resolutions |
| Audit right | Can we sample charged outcomes monthly and dispute them? | Catches drift in the definition |
| Floor and cap | Is there a minimum fee and a maximum? | Hybrids hide platform fees; caps protect the budget |
| Definition changes | How much notice before the definition changes? | Fin's unit changed in March 2026 |
| Controls | Can we set a monthly limit and alerts? | Stops a surprise bill |

## Should you sell this way?

For AI companies deciding how to charge, outcome pricing is attractive to buyers and hard on the seller.

| It works when | It struggles when |
| --- | --- |
| The outcome is one clear event | Success is a matter of judgment |
| Your product alone causes it | Results depend on the customer's data, team or process |
| Outcomes are frequent | Outcomes are rare and large, like a closed deal |
| Your cost per outcome is stable | Model costs per task swing widely |
| You can measure it in your own system | The proof lives in the customer's systems |

Gartner noted in July 2026 that outcome-oriented agentic products still tend to need heavy services work, and Deloitte's 2026 predictions expect hybrids (a license plus usage or outcome fees) to become standard well before pure outcome pricing does. A sensible path: start with usage or a platform fee, measure outcomes for two quarters, then add an outcome fee for the result you can prove. See [how to price an AI product](https://lowob.com/research/how-to-price-an-ai-product/) and [seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/).

## What we'd do

1. Ask the vendor for the outcome definition in writing before the demo ends.
2. Sample 50 charged outcomes from a pilot month and follow each customer for two weeks. Count how many came back.
3. Work out your effective price: total fees divided by problems that stayed solved.
4. Negotiate a monthly cap, a reversal rule and an audit right.
5. Budget for the good months, not the average.

## Common questions

**What is outcome-based pricing in AI?**
You pay only when the AI delivers a defined result, such as a resolved support conversation, instead of paying per user or per unit of usage. The vendor carries the risk that the AI doesn't work.

**What is an example of outcome-based pricing?**
Fin charges $0.99 per outcome, with at most one outcome billed per conversation. Zendesk bills per automated resolution, and Sierra negotiates a fee per resolved conversation, saved cancellation or sale.

**How much does Fin cost per resolution?**
Fin bills $0.99 per outcome. Since March 12, 2026, an outcome includes resolutions and some handoffs you configure; a customer simply asking for a human isn't billed. Check the current definition before you sign.

**Which companies use outcome-based pricing for AI agents?**
Customer service leads: Fin (formerly Intercom), Zendesk and Sierra all charge for conversations the AI resolves. HubSpot gets close with a fixed 50 credits per resolved conversation.

**What are the risks of outcome-based pricing?**
A loose definition of the outcome, counts that only the vendor's system records, uncapped bills in your best months, and platform or seat fees that sit underneath the outcome fee.

**Is outcome-based pricing the same as value-based pricing?**
No. Value-based pricing sets a price according to what the product is worth to the buyer, however it's charged. Outcome-based pricing is a way of charging: per result delivered.

**Should an AI startup charge based on outcomes?**
Only if the outcome is countable, clearly caused by your product, and frequent enough to forecast. Otherwise start with usage or a hybrid, and add an outcome fee once you can measure results reliably.

**What's the difference between per-resolution and per-outcome pricing?**
A resolution is one kind of outcome: the customer's issue was handled without a human. Per-outcome pricing can also bill other results, such as a configured handoff, a qualified lead or a saved cancellation.

## Next move

Pull last month's AI-resolved conversations and check 50 by hand. The share that were really solved is the number to bring to the negotiation. Then compare with credit pricing in [AI credits explained](https://lowob.com/research/ai-credits-explained/) and read [per-resolution vs per-outcome pricing](https://lowob.com/research/per-resolution-vs-per-outcome-pricing/).

## Changelog

- 2026-11-28: Added a vendor table with current prices and outcome definitions (Fin, Zendesk, Sierra, HubSpot), a worked cost example, a table of outcome definitions and their catches, two more contract checks, a section for AI companies deciding whether to sell this way, and four more common questions.
- 2026-11-16: Updated.
- 2026-05-18: Published.

## Sources

- [Intercom Help Center: Understanding Fin outcomes](https://www.intercom.com/help/en/articles/13513868-understanding-fin-outcomes)
- [Intercom Help Center: Fin AI Agent outcomes and pricing](https://www.intercom.com/help/en/articles/8205718)
- [Zendesk: outcome-based pricing announcement, August 28, 2024](https://zendesk.co.uk/newsroom/articles/zendesk-outcome-based-pricing)
- [eesel: Zendesk AI pricing (per-resolution rates)](https://eesel.ai/blog/zendesk-ai-pricing/)
- [Sierra: Outcome-based pricing for AI agents](https://sierra.ai/blog/outcome-based-pricing-for-ai-agents)
- [HubSpot pricing: credit rates](https://www.hubspot.com/pricing/suite)
- [Salesforce: definitive agreement to acquire Fin, June 15, 2026](https://www.salesforce.com/news/press-releases/2026/06/15/salesforce-signs-definitive-agreement-to-acquire-fin/)
- [Inference by Sequoia: How AI is reinventing software business models, with Bret Taylor, May 2025](https://inferencebysequoia.substack.com/p/how-ai-is-reinventing-software-business)
- [Gartner press release, July 1, 2026](https://www.gartner.com/en/newsroom/press-releases/2026-07-01-gartner-says-us-dollars-234-billion-in-enterprise-application-software-spend-is-at-risk-from-agentic-artificial-intelligence)
- [Deloitte TMT Predictions 2026: SaaS and AI agents](https://www.deloitte.com/us/en/insights/industry/technology/technology-media-and-telecom-predictions/2026/saas-ai-agents.html)
- [Sacra: outcome pricing for AI support (human vs AI cost per resolution)](https://sacra.com/chat/h/8165503a-216e-437b-ae0c-db7ba33abd49/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
