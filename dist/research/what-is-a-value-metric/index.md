# What Is a Value Metric in Pricing? Examples, Tests and AI Metrics

Source: https://lowob.com/research/what-is-a-value-metric/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-24
Function: Revenue

> Summary: A value metric is the unit you charge by: seats, contacts, messages, resolutions. Real examples, five tests for a good one, and how AI products pick theirs.

**A value metric is the unit you charge by: seats, contacts, messages, resolved tickets.** A good one rises as your customer gets more value from the product, so your revenue grows with their success without a new negotiation. If you pick the wrong one, you either cap your revenue or send customers bills they can't predict.

**IN SHORT:** Your price is how much you charge, and your value metric is what you're charging that much for. It's one of the biggest pricing decisions you make, and for AI products the old answer, per seat, often stops working because the software does the work instead of the user. So pick a unit the customer can count, predict and connect to an outcome they care about.

## Key facts

|  |  |
| --- | --- |
| Definition | The unit a product charges by, the per-unit measure of its value (Paddle) |
| Classic metrics | Seats, contacts, messages, storage, transactions |
| AI metrics | Tokens, credits per action, conversations, resolved outcomes |
| Outcome example | Fin (formerly Intercom): $0.99 per outcome in chat and email, $1.99 for Fin Voice (December 2026) |
| Conversation example | Salesforce Agentforce: $2 per conversation (November 2026) |
| Action example | Salesforce Flex Credits: $500 per 100,000 credits; 20 credits ($0.10) per action |
| Seat refinement | Slack bills only active members; inactive after 28 days without use |
| Paddle's estimate | About 8 in 10 companies on per-user pricing should use another metric (author's estimate, not a study) |

## What is a value metric, exactly?

A value metric is the thing you count when you send the invoice. Paddle defines it as the way a company measures the per-unit value of what it sells. A help desk counts agents, HubSpot counts marketing contacts, Twilio counts text message segments, and an AI support agent counts resolved conversations.

It's not the same as your pricing model. The model is the structure, such as a flat fee, tiers, pay as you go or per outcome, and the value metric is what gets counted inside it. "Tiers by number of contacts" is a tiered model with contacts as the value metric.

It matters because the value metric decides how your revenue grows. If you charge per seat and a customer doubles their team, your revenue from them doubles with no sales call, and if you charge a flat fee, it doesn't move. If you charge a flat rate per contact and the customer's list grows tenfold, you grow tenfold too, but so does their bill, and you'd better be ready to explain it.

## Value metric examples

![Value metrics placed on a spectrum from cost-based units like tokens and SMS segments to outcome-based units like resolved conversations." SVG drawn: what-is-a-value-metric-spectrum.svg (PNG preview alongside). Also style the worked-example table (four options, all $1,000 on day one) as a figure. Alt text: "Four ways to price an illustrative AI sales assistant that all bill $1,000 on day one: per seat, per draft, per booked meeting, or seat plus drafts.](https://lowob.com/research/what-is-a-value-metric/what-is-a-value-metric-spectrum.svg)

These come from each vendor's own pricing or help pages as of November 2026.

| Company | Value metric | How it's priced | Why it fits (or doesn't) |
| --- | --- | --- | --- |
| Fin's helpdesk, formerly Intercom (seats) | Support seat | $19 (a new-customer price; list $29), $85 or $132 per seat a month on annual billing, by plan | Each agent using the inbox gets value |
| Fin AI Agent | Outcome | $0.99 per outcome in chat and email, $1.99 for Fin Voice; no charge if Fin can't answer or the customer asks for a human, though a configured Procedure handoff does bill; one outcome per conversation at most | Charges only when the AI did the job |
| Zendesk AI agents | Automated resolution | Included allowance per agent per month by plan, then overage billed monthly | Resolution must be verified by an LLM; escalations don't count |
| Salesforce Agentforce | Conversation or action | $2 per conversation, or Flex Credits at $0.005 each, 20 per action | Lets buyers pick between a conversation unit and a task unit |
| Slack | Active member | Billed per active member; credits for members inactive over 28 days | A seat metric that removes the pain of paying for unused seats |
| HubSpot Marketing Hub | Marketing contact | Tiered by number of contacts set as marketing | You pay only for contacts you plan to market to |
| Twilio SMS (US) | Message segment | $0.0083 per outbound or inbound segment, plus carrier fees | Pure usage: cost tracks volume one to one |
| OpenAI API | Token | Per million input and output tokens; for example gpt-6.2-sol at $2.00 input and $10.00 output | Tracks the vendor's compute cost closely, with little link to the buyer's outcome |

Fin is the company formerly called Intercom; Salesforce completed its acquisition on September 10, 2026, and the prices above are still those on Intercom's pricing page.

Look at the range here. Twilio and OpenAI charge by a unit close to their own cost, while Fin and Zendesk charge by a unit close to the customer's outcome. Slack and HubSpot took a classic metric and trimmed a part customers tend to dislike, which is paying for inactive users or for contacts they never email.

## What makes a good value metric? Five tests

A good value metric passes five tests. The first three come from Paddle's article, and the last two are **lowob**'s, because a buyer who can't check the count or budget for it has a hard time getting the purchase approved.

1. **It tracks the value the customer gets.** When the metric goes up, the customer should be better off. Paddle's example is that per seat fits a help desk but probably doesn't fit application performance monitoring.
2. **It's easy to understand.** A prospect should get it without a sales call. Paddle notes Wistia caps the number of videos on lower tiers, because bandwidth is harder for small customers to grasp.
3. **It grows with the customer.** Revenue should rise predictably as the customer grows or uses more, so your revenue per account isn't capped.
4. **Both sides can count it.** The buyer must be able to see the number in a report and agree with it, because a disputed count makes the renewal harder.
5. **The buyer can forecast it.** Finance needs a budget line, so if usage can spike without warning, offer caps, tiers or commitments. Paddle points to analytics vendors whose per-event pricing produced unpredictable bills, and some of them moved to bands based on typical usage.

**Value metric checklist**

- [ ] When this number doubles, is the customer clearly better off?
- [ ] Can you explain it in one sentence on the pricing page?
- [ ] Does it grow as your best customers grow?
- [ ] Can the customer see the count in their own dashboard?
- [ ] Can their finance team budget it a year ahead?
- [ ] Is it hard to game (by sharing logins, splitting accounts, or routing around the counter)?
- [ ] Does your cost to serve rise slower than the metric?

The last box matters more for AI than for classic SaaS. An extra seat on a database product costs the vendor almost nothing, while an extra resolution from an AI agent costs real model compute.

## Which value metrics work for AI products?

AI products need a metric tied to work done, because the user count stops tracking value. If one AI agent replaces the work of five support reps, per-seat pricing shrinks your revenue exactly when you deliver the most value, which helps explain why the AI agents in the table above bill by outcome, resolution, conversation or action.

| AI metric | Example | Good for | Watch out for |
| --- | --- | --- | --- |
| Token | Model APIs (OpenAI) | Developers building on a model; cost-plus pricing | Buyers can't link tokens to business value |
| Credit per action | Salesforce Flex Credits: 20 credits per action | Platforms with many different agent tasks | Burn rates can change; buyers need a credit-to-task table |
| Conversation | Salesforce: $2 per conversation | Chat and voice agents | A conversation that fails still costs the buyer |
| Resolution or outcome | Fin $0.99; Zendesk automated resolutions | Support, where "resolved" is clear | Definitions and time windows decide the bill |
| Seat plus usage | Fin helpdesk seats plus AI agent outcomes | Products with humans and AI in the same workflow | Two meters are harder to forecast than one |

**If you already know this:** with outcome metrics, everything depends on the definition. Zendesk's help article says it evaluates messaging and email conversations 72 hours after the first message and voice immediately on hangup, and uses an LLM to confirm the request was resolved. The same article's Q&A mentions a shorter, configurable default window for messaging, so check your account. In chat and email, Fin takes back a resolution if the customer returns to the same conversation within 48 hours of Fin's first answer. Those clauses are your real price, so read them, and if you sell on outcomes, write yours just as precisely.

## Worked example: picking a metric for an AI sales assistant

*Illustrative. The company, prices and volumes are invented.*

A start-up sells an AI assistant that researches prospects and drafts outbound emails for sales teams. A typical customer has 10 reps, and each rep gets about 200 researched, drafted emails a month from the tool.

| Option | Price | Monthly bill for a 10-rep team | What happens when it works |
| --- | --- | --- | --- |
| Per seat | $100 per rep | $1,000 | If the customer cuts reps because the AI does more, revenue falls |
| Per drafted email | $0.50 per draft | $1,000 (2,000 drafts) | Revenue grows with use, but drafts aren't value; bad drafts still bill |
| Per booked meeting | $40 per meeting | $1,000 at 25 meetings | Tied to the outcome, but attribution fights start fast |
| Seat plus drafts | $50 per rep plus $0.25 per draft | $1,000 | Predictable base, upside with usage |

All four land at $1,000 on day one, and the difference shows up in year two. On per seat, a customer who gets so much out of the tool that they hire fewer reps pays you less. On per meeting, you'll argue every month about which meetings the tool caused. The pick for this product is seat plus drafts, where the seat covers the human using the tool, the draft fee grows with use, and both numbers show up in the customer's own dashboard. Go back to per-meeting pricing once the product tracks meetings end to end and customers trust the count.

Say that customer goes from 10 reps to 6 and the tool drafts 3,000 emails a month instead of 2,000. On per seat the bill drops to $600 while the tool does 50% more work. On per draft it goes up to $1,500, and their finance team will want to know why. Seat plus drafts comes to $1,050, which is $300 for the seats and $750 for the drafts, so your revenue holds and the customer's bill hardly moves.

## Common mistakes

- **Copying a competitor's metric.** Their metric fits their cost structure and buyer, and yours may be different.
- **Charging by your cost instead of their value.** Tokens make sense for a model API, but they don't make sense on a tool sold to a VP of Sales.
- **Too many meters.** Seats plus usage is fine. Add storage and API calls on top and you've handed the buyer a spreadsheet nobody can budget.
- **Vague outcome definitions.** If "resolved" isn't defined to the hour, you've written a billing dispute into the contract.
- **Never revisiting it.** Paddle's advice is to test, implement and iterate as the business changes, and a metric that worked at launch may not survive your move upmarket.

## What lowob would do

1. **List every unit you could charge by.** Users, accounts, records, tasks, outcomes. Aim for eight to ten.
2. **Ask five customers one question:** "When this product works, what number goes up for you?" Write down their exact answers.
3. **Score each unit against the five tests** above. Drop anything that fails "both sides can count it."
4. **Model three real customers** on your top two metrics, at today's usage and at double.
5. **Check your margin** at heavy usage, especially for AI features with real compute costs.
6. **Pilot the new metric with new customers first**, and keep existing ones on their current plan until you've seen a full renewal cycle.

## Common questions

### What is a value metric?

It's the unit a product charges by, such as a seat, a contact, a message or a resolved ticket. A good one rises as the customer gets more value, so your revenue grows with their success without a renegotiation.

### What's the difference between a value metric and a pricing model?

The pricing model is the structure (flat, tiered, usage-based, per-outcome). The value metric is the thing being counted inside that structure. Tiered pricing by number of contacts uses contacts as the value metric.

### Is per-seat pricing a value metric?

Yes, and it's a good one when each extra user gets real value, like a help desk agent. It breaks when the product does the work instead of the user, which is why AI products are moving to actions, conversations or resolutions.

### What value metrics do AI products use?

Tokens for model APIs, credits per action for agent platforms, conversations, and resolved outcomes. Fin (formerly Intercom) charges $0.99 per outcome in chat and email, and Salesforce lists $2 per conversation or Flex Credits at about $0.10 per action.

### How do I choose a value metric?

List every unit you could charge by, ask customers which one tracks the value they get, then test each against five questions: does it track value, is it easy to understand, does it grow with the customer, can both sides count it, and can the buyer forecast it.

### Can you have more than one value metric?

Yes. Many products combine a seat fee with a usage or outcome charge, like Fin's helpdesk seats plus per-outcome AI agent pricing. Keep it to two at most, or buyers can't predict the bill.

### What's a bad value metric?

It's one the buyer can't predict or control, or one that grows without the customer getting more value. Per-event analytics pricing is the classic example, where customers got surprise bills and some vendors moved to banded tiers.

### Should an AI product charge per seat or per outcome?

Charge per seat if a person uses the product every day and each user gets value, and per outcome if the AI does the work and both sides can count the result, as with resolved support conversations. A seat fee plus a usage or outcome charge is a common middle ground, and it's how Fin sells its helpdesk and AI agent together.

In this series · AI pricing

- [Seat vs Usage Pricing (and Outcomes): How to Choose for an AI Product](https://lowob.com/research/seats-usage-or-outcomes/) Choosing a model: hub
- [How to Price an AI Product](https://lowob.com/research/how-to-price-an-ai-product/) How-to
- [Usage-Based Pricing for AI](https://lowob.com/research/what-is-usage-based-pricing-for-ai/) Usage-based
- [Seat-Based Pricing for AI](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) Seat-based
- [What Is Outcome-Based Pricing for AI?](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/) Outcome-based
- [What Is Hybrid Pricing for AI Products?](https://lowob.com/research/what-is-hybrid-pricing-for-ai/) Hybrid
- [Per-Resolution vs Per-Outcome Pricing: What Changed and What to Check](https://lowob.com/research/per-resolution-vs-per-outcome-pricing/) Per-resolution vs per-outcome
- [AI Credits Explained: What One Costs, How They Burn, and How to Budget](https://lowob.com/research/ai-credits-explained/) Credits
- [AI Credit Cost Calculator: Credits Used, Monthly Cost and Overage Risk](https://lowob.com/research/ai-credit-cost-calculator/) Calculator
- [What Are AI Credit Overages? What Happens When Credits Run Out](https://lowob.com/research/what-are-ai-credit-overages/) Overages
- [AI Pricing Statistics for 2027 Planning: 42% of AI Builders Now Charge by Usage](https://lowob.com/research/ai-pricing-statistics-2026/) Statistics
- [How 20 AI Companies Price Their Agents Going Into 2027 (Teardown)](https://lowob.com/research/ai-agent-pricing-teardown-2026/) Teardown of 20 companies

## Next move

This week, ask five customers "when this works, what number goes up for you?" Then use the guide on [how to price an AI product](https://lowob.com/research/how-to-price-an-ai-product/) to set the price on that unit, and [value-based pricing](https://lowob.com/research/what-is-value-based-pricing/) to decide how much of the value you capture.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Paddle: Value metrics pricing](https://www.paddle.com/blog/value-metrics-pricing)
- [Intercom: Pricing](https://www.intercom.com/pricing)
- [Salesforce: Salesforce completes acquisition of Fin (September 10, 2026)](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/)
- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Zendesk Help: About automated resolutions for AI agents](https://support.zendesk.com/hc/en-us/articles/5352026794010-About-automated-resolutions-for-AI-agents)
- [Slack Help: Slack's fair billing policy](https://slack.com/help/articles/218915077-Slacks-fair-billing-policy)
- [HubSpot Knowledge Base: Set contacts as marketing contacts](https://knowledge.hubspot.com/records/set-contacts-as-marketing)
- [Twilio: SMS pricing, United States](https://www.twilio.com/en-us/sms/pricing/us)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Value Metric in Pricing? Examples, Tests and AI Metrics. **lowob**. Published November 29, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-value-metric/](https://lowob.com/research/what-is-a-value-metric/)

BibTeX

```
@online{lowob2026whatisavaluemetric,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Value Metric in Pricing? Examples, Tests and AI Metrics},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/what-is-a-value-metric/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added a year-two comparison to the worked example.
- December 23, 2026: Added Fin's $1.99 voice price and limited the $0.99 price to chat and email.
- Nov 29, 2026: First published.
