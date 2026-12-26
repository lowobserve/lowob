# Seat vs Usage Pricing (and Outcomes): How to Choose for an AI Product

Source: https://lowob.com/research/seats-usage-or-outcomes/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-04-29
Updated: 2026-12-23
Function: Revenue

> Summary: Seat vs usage pricing for AI products: a decision table, real 2026 prices from Microsoft, Salesforce, Fin and Zendesk, a break-even example and the margin trap.

**Seat pricing charges a fixed fee per named user, while usage pricing charges per unit of work, so the bill moves with volume.** Choose seats when a named person uses the product daily and the value is that person's time. Choose usage when value scales with volume and nobody needs a seat. There's also outcome pricing, which charges per result, and many AI companies now blend them.

Go deeper: [What It Costs, How Pricing Changes, and Your 90-Day Plan](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/) (Chapter 25 of The Company Brain).

**IN SHORT:** Match the pricing unit to how value shows up for the customer, and know your cost per task before you pick. Seats are easy to budget, but you'll undercharge when an agent does several people's work. Usage tracks value more closely, but it scares finance teams unless you add caps and alerts.

## Key facts

|  |  |
| --- | --- |
| Seat example | Microsoft 365 Copilot Business: $21 per user per month on annual billing ($18 on a first-year promotion through December 31, 2026), $25.20 monthly |
| Usage example | Salesforce Flex Credits: $500 per 100,000 credits, about $0.10 per agent action |
| Per-conversation example | Salesforce Conversations: $2 per conversation |
| Outcome example | Fin: $0.99 per outcome, charged at most once per conversation |
| Companies using hybrid pricing | 37%, up from 25% a year earlier (Poyar, 230+ companies, April to May 2026) |
| Buyers preferring consumption pricing for GenAI | 42.9% (Futurum, 830 IT decision makers, April 2026) |
| Average pricing models blended | 1.7 (ICONIQ, 300+ executives, Q2 2026) |
| Prices checked | November 28, 2026, USD, with Zendesk and the Salesforce add-ons rechecked December 13, 2026 |

![Example prices for each model. Microsoft 365 Copilot Business is $21 per user per month on annual billing ($18 on a first-year promotion through December 31, 2026), Salesforce charges $500 per 100,000 Flex Credits or $2 per conversation, and Fin charges $0.99 per outcome.](https://lowob.com/assets/research/visuals/seats-usage-or-outcomes-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## What is the difference between seat and usage pricing?

Seat pricing charges per named user per month, so someone who opens the product once pays the same as someone who lives in it. It's predictable for the buyer and simple to sell, which is why most software started there.

Usage pricing charges per unit of work, which could be an action, a conversation, a document or a token. The bill rises and falls with volume. It matches cost to value more closely, but nobody knows the exact bill in advance.

Outcome pricing is a narrower form of usage pricing where you pay only when a defined result happens, such as a support conversation the AI resolves. It's the closest to value, and the hardest to count fairly. The [outcome-based pricing explainer](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/) goes through how that counting works.

|  | Seats | Usage | Outcomes |
| --- | --- | --- | --- |
| You pay for | Access per named person | Units of work | Defined results |
| Buyer's budget | Fixed, easy | Variable, needs a forecast | Variable, tied to results |
| Vendor's risk | Heavy users cost more than they pay | Revenue swings with volume | Failed attempts still cost money |
| Works best when | Value is a person's time | Value scales with volume | Results are measurable and trusted |
| Watch for | Usage concentrated in a few heavy users | Bill shock; procurement blocking variable spend | Disputes over what counts |

## Which should you choose? The decision table

Start with how value shows up for your customer, then go through the other rows. If two or more answers point the same way, that's your primary unit.

| Question | If yes, lean toward | Why |
| --- | --- | --- |
| Does a named person use the product most days? | Seats | Value is that person's time, and seats are easy to approve |
| Does the AI do work with no human seat attached, such as an agent answering customers? | Usage or outcomes | No seat to charge, and volume is the value |
| Could one user do 10x the work of another? | Usage | Seats undercharge the heavy user and overcharge the light one |
| Is cost to serve high and variable per task? | Usage | You need revenue to move with model cost |
| Is the result countable without argument, such as a resolved ticket? | Outcomes | Price matches what the buyer actually wants |
| Does the buyer's finance team need a fixed annual number? | Seats, or usage with a committed allowance | Predictability wins deals in procurement |
| Are you early, with few customers and unclear usage patterns? | Seats plus a usage allowance | Simple to sell while you learn the real usage curve |

**The one-sentence test:** if either side can argue about the number on the invoice, the model breaks. That's as true for seats, where you can argue about who counts as a user, as it is for outcomes, where it's what counts as resolved.

## What do real vendors charge in 2026?

These are list prices from each vendor's own pages, checked November 28, 2026, with Zendesk and the Salesforce add-ons rechecked December 13, and you'll notice almost none of them is a pure model.

| Vendor and product | Model | Published price | The detail that matters |
| --- | --- | --- | --- |
| Microsoft 365 Copilot Business | Seat with metered extras | $21 per user per month annual; $25.20 monthly. Promotion at $18 for year one on annual commitment, July 1 to December 31, 2026 | Advanced features such as Copilot Cowork and Autopilot bill through Copilot Credits |
| Salesforce Agentforce add-ons (Sales, Service, Field Service, Operations) | Seat | $150 per user per month; Industries add-ons $175 | Agentforce 1 Editions (Max Edition) start at $550 per user per month and include 2.75 million Flex Credits per org per year |
| Salesforce Flex Credits | Prepaid usage | $500 per 100,000 credits; about 20 credits per action, so about $0.10 | Unused credits don't roll over into the next term |
| Salesforce Conversations | Usage per conversation | $2 per conversation | Can't be used in the same org as Flex Credits |
| Fin (formerly Intercom; Salesforce completed its acquisition September 10, 2026) | Outcome | $0.99 per outcome; Fin Voice $1.99 per voice outcome | No charge when the customer asks for a human; charged at most once per conversation |
| Intercom helpdesk seats | Seat | $19, $85 or $132 per seat per month, annual | Fin can be bought alongside seats or standalone |
| Zendesk AI agents | Outcome with allowance | $1.50 committed or $2.00 pay-as-you-go per automated resolution (confirmed on Zendesk's pricing page December 13, 2026) | Plans include 5 (Team), 10 (Professional, Growth) or 15 (Enterprise) automated resolutions per agent per month. Zendesk is moving accounts to a prepaid "resolution allowance" priced by resolution tier, with 30 days' notice |
| Langfuse Pro | Platform fee plus usage | $199 per month with 100,000 units, then $8 per 100,000 units | Langfuse says the overage rate is lower with volume |

If you already know this: look at who each vendor sells to. Microsoft and Salesforce sell to IT buyers, and they mostly anchor on seats and meter the edges. The support agents in this table, Fin and Zendesk's, charge by outcome.

## What does the market data say?

The data says hybrid pricing is growing, and that buyers prefer consumption over outcomes for AI. ICONIQ and Futurum both show consumption pricing going up, and Poyar's survey shows more hybrids and more AI credits. They split on outcomes, with more vendors charging that way in ICONIQ's numbers and fewer buyers preferring it in Futurum's.

| Survey | Sample and date | Finding |
| --- | --- | --- |
| Kyle Poyar, Growth Unhinged | 230+ B2B software and AI companies, April to May 2026 | 37% use hybrid pricing, up from 25%; 29% offer AI credits and 33% plan to within 6 to 12 months; three in four changed pricing or packaging in the past year |
| ICONIQ, State of AI | 300+ executives at companies building AI products, Q2 2026 survey (July 2026 edition) | Consumption pricing rose from 35% to 42% and outcome pricing from 18% to 23% in six months; companies blend 1.7 models on average |
| The Futurum Group | 830 IT decision makers, 1H 2026 (released April 10, 2026) | 42.9% of buyers prefer consumption pricing for GenAI, up 5.3 points; preference for outcome pricing for GenAI fell from 30.9% to 26.8% |

These come from an investor, an analyst firm and a newsletter, and none of the data is audited. Use them to see which way things are moving, and don't lean on the exact percentages.

## Worked example: where seats break

Here's a single product priced both ways, and **all numbers are illustrative.** The seat price is $40 per user per month, the usage price is $0.05 per task, and it costs you $0.02 per task to serve.

**Scenario A: a team of 50 people.** Forty light users run 100 tasks a month each, which is 4,000 tasks, and ten heavy users run 2,000 each, which is 20,000. That's 24,000 tasks in total, costing you $480.

|  | Seats | Usage |
| --- | --- | --- |
| Revenue | 50 × $40 = $2,000 | 24,000 × $0.05 = $1,200 |
| Cost to serve | $480 | $480 |
| Gross margin | 76% | 60% |

Seats come out ahead here. The light users subsidize the heavy ones, and the buyer gets a fixed bill.

**Scenario B: one operator running an agent.** You're charging for one seat, but the agent runs 30,000 tasks a month, costing you $600.

|  | Seats | Usage |
| --- | --- | --- |
| Revenue | 1 × $40 = $40 | 30,000 × $0.05 = $1,500 |
| Cost to serve | $600 | $600 |
| Gross margin | Negative ($560 loss) | 60% |

This is why seat pricing fails for agents. At 800 tasks a month ($40 ÷ $0.05), a seat earns the same as usage pricing. Go past that and you're earning less than you could, and past 2,000 tasks ($40 ÷ $0.02) you're losing money on the seat.

## What hybrid structures actually look like

Many teams end up with a hybrid, and each structure below has a variable part and a risk that comes with it. If you need the definitions first, see [what hybrid pricing for AI is](https://lowob.com/research/what-is-hybrid-pricing-for-ai/).

| Structure | Real example | Variable part | Risk |
| --- | --- | --- | --- |
| Seat plus metered extras | Microsoft 365 Copilot Business | Advanced features and custom agents via Copilot Credits | Unbudgeted metered spend |
| Seat plus allowance plus overage | Zendesk, 5 to 15 resolutions per agent per month | Resolutions above the allowance, billed monthly | Allowance expiring unused; allocations expire annually and are capped at 10,000 a year |
| Seats plus per-outcome fee | Intercom seats ($19 to $132) plus Fin at $0.99 | Fin outcomes | Disputes over what counts |
| Prepaid credits with drawdown | Salesforce Flex Credits | Actions drawn from credits | Burn faster than forecast, or unused credits lost at term end |
| Platform fee plus usage | Langfuse Pro, $199 then $8 per 100,000 units | Volume above the included units | Spend that grows quietly with traffic |

## The gross-margin trap in usage and outcome pricing

Usage and outcome pricing only work if you have a handle on your cost per task, and that cost drifts. Here's the formula:

```
cost per task = (model cost + retrieval and compute + human review) ÷ tasks completed
```

**Worked example (illustrative), a support agent charging $0.99 per resolution.** Model rates are Anthropic's Claude Sonnet 5.5 list prices (Sonnet 5.6 has the same input and output rates): $2 per million input tokens, $0.10 per million cached input tokens, $10 per million output tokens.

| Line | Healthy month | Drifted month |
| --- | --- | --- |
| Model calls per conversation | 4 | 4 |
| Tokens per call | 6,000 input (5,000 cached), 400 output | 6,000 input (none cached), 400 output |
| Model cost per call | $0.0065 | $0.016 |
| Model cost per conversation | $0.026 | $0.064 |
| Retrieval, tools, compute (assumed) | $0.010 | $0.010 |
| Human review (2 minutes at $40 an hour) | 10% of conversations, $0.133 | 20% of conversations, $0.267 |
| Total cost per conversation | $0.169 | $0.341 |
| Resolution rate (only resolutions bill) | 60% | 40% |
| Cost per resolution | $0.28 | $0.85 |
| Gross margin at $0.99 | 71.5% | 13.9% |

Three things moved between those two months. Caching broke, review doubled and the resolution rate fell, so the margin went from healthy to almost nothing while the price stayed the same. Human review is the biggest cost line here, far bigger than the model.

## Contract terms to settle before you sign

Whichever model you pick, get these terms written into the order form.

| Term | What it settles | Published precedent |
| --- | --- | --- |
| Outcome definition | What counts as billable | Fin charges nothing when the customer asks for a human, and deducts a resolution if they come back to the same conversation for more help within 48 hours of Fin's first answer |
| Verification method | How a result is confirmed | Zendesk uses an LLM to check conversations; failures don't consume a resolution |
| Counting window | When a result is final | Zendesk evaluates email 72 hours after the first email |
| Charge limit | No double counting | Fin charges at most once per conversation |
| Allowance and expiry | Whether unused volume carries over | Zendesk allocations expire annually; Salesforce Flex Credits don't roll over |
| Overage | Price beyond commitment | Zendesk bills overage monthly at its pay-as-you-go rate, which is higher than the committed one ($2.00 against $1.50); Salesforce bills at the contracted rate, monthly in arrears |
| Spend cap | Protection from bill shock | Zendesk can pause AI agents at the limit; Intercom advertises spending limits and alerts for Fin |
| Unit change notice | Protection when the metric changes | Zendesk gives 30 days' notice before moving accounts to new tier pricing; ask for more, and the old unit until renewal |

## What lowob would do

1. Write down, in one sentence, how value shows up for your customer, and pick the unit that matches it.
2. Work out your cost per task this week from last month's real numbers, and include human review in it.
3. Find your break-even, which is seat price divided by usage price, and count how many customers are already past it.
4. If you're on seats now, add an included usage allowance with overage before you change anything else.
5. Test any new model on new customers first, with a written hypothesis, an expected effect and a stop rule. There's a template for that in the guide to [pricing experiments in B2B](https://lowob.com/research/pricing-experiments-in-b2b/).
6. Track eight numbers monthly: activation, weekly active teams, tasks completed, 30 and 90 day retention, net revenue retention, gross margin, cost per task, and cost per acquired team by source.

## Common questions

### What is the difference between seat and usage pricing?

Seat pricing charges a fixed fee per named user per month, however much each user does. Usage pricing charges per unit of work, such as an action, a conversation or a token, so the bill moves with volume.

### Is seat or usage pricing better for an AI product?

It depends on where the value is. Seats fit when a named person uses the product daily and the value is their time, while usage fits when value scales with volume, such as an agent handling conversations with no human seat attached. Many AI companies now blend the two.

### Why do AI companies move away from seat pricing?

AI companies are moving off seats because one AI agent can do the work of several people, and charging per person undercharges where the value is highest. Seats also leave the vendor exposed when a few heavy users drive most of the model cost.

### What is the main risk of usage pricing for buyers?

The main risk is bill shock. Finance teams struggle to approve variable spend, so usage pricing needs estimates, caps and alerts. Zendesk, for example, lets accounts pause AI agents at a limit instead of paying overage.

### What is outcome-based pricing?

Outcome-based pricing means charging per result, such as a resolved support conversation. Fin, for example, charges $0.99 per outcome, at most once per conversation. It works only when both sides trust how the result is counted.

### What is hybrid pricing for AI?

Hybrid pricing for AI is a mix of models, such as seats plus an included usage allowance plus overage. Kyle Poyar's 2026 survey found 37% of the B2B software and AI companies surveyed use a hybrid, up from 25% a year earlier.

### How do you calculate cost per task for an AI product?

Add up model cost, retrieval and compute, and human review, then divide by tasks completed. If you charge per outcome, divide by billable outcomes instead, because failed attempts still cost you.

### How do I switch from seat to usage pricing?

Start with new customers, and go in with a written hypothesis, an expected effect and a stop rule. Keep existing customers on seats until renewal, and give them notice before the unit changes.

In this series · AI pricing

- [How to Price an AI Product](https://lowob.com/research/how-to-price-an-ai-product/) How-to
- [Usage-Based Pricing for AI](https://lowob.com/research/what-is-usage-based-pricing-for-ai/) Usage-based
- [Seat-Based Pricing for AI](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) Seat-based
- [What Is Outcome-Based Pricing for AI?](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/) Outcome-based
- [What Is Hybrid Pricing for AI Products?](https://lowob.com/research/what-is-hybrid-pricing-for-ai/) Hybrid
- [What Is a Value Metric in Pricing? Examples, Tests and AI Metrics](https://lowob.com/research/what-is-a-value-metric/) Value metric
- [Per-Resolution vs Per-Outcome Pricing: What Changed and What to Check](https://lowob.com/research/per-resolution-vs-per-outcome-pricing/) Per-resolution vs per-outcome
- [AI Credits Explained: What One Costs, How They Burn, and How to Budget](https://lowob.com/research/ai-credits-explained/) Credits
- [AI Credit Cost Calculator: Credits Used, Monthly Cost and Overage Risk](https://lowob.com/research/ai-credit-cost-calculator/) Calculator
- [What Are AI Credit Overages? What Happens When Credits Run Out](https://lowob.com/research/what-are-ai-credit-overages/) Overages
- [AI Pricing Statistics for 2027 Planning: 42% of AI Builders Now Charge by Usage](https://lowob.com/research/ai-pricing-statistics-2026/) Statistics
- [How 20 AI Companies Price Their Agents Going Into 2027 (Teardown)](https://lowob.com/research/ai-agent-pricing-teardown-2026/) Teardown of 20 companies

## Next move

Pull last month's usage by customer and divide your seat price by your usage price to find the break-even. If more than a few customers sit past it, read [what hybrid pricing for AI is](https://lowob.com/research/what-is-hybrid-pricing-for-ai/) and draft a seat-plus-allowance plan. If you'd rather stick with one model, there are separate guides to [seat-based](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) and [usage-based](https://lowob.com/research/what-is-usage-based-pricing-for-ai/) pricing.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Microsoft 365 Copilot pricing](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing)
- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Salesforce blog: Flex Credits](https://www.salesforce.com/blog/flex-credits/)
- [Salesforce press release: agreement to acquire Fin, June 15, 2026](https://www.salesforce.com/news/press-releases/2026/06/15/salesforce-signs-definitive-agreement-to-acquire-fin/)
- [Salesforce press release: Salesforce completes acquisition of Fin, September 10, 2026](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/)
- [Intercom pricing](https://www.intercom.com/pricing)
- [Intercom Help: understanding Fin outcomes](https://www.intercom.com/help/en/articles/13513868-understanding-fin-outcomes)
- [Zendesk: about automated resolutions for AI agents](https://support.zendesk.com/hc/en-us/articles/5352026794010-About-automated-resolutions-for-AI-agents)
- [Zendesk: resolution tiers](https://support.zendesk.com/hc/en-us/articles/10479528943130)
- [Langfuse pricing](https://langfuse.com/pricing)
- [Anthropic: Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Kyle Poyar, Growth Unhinged: the state of B2B monetization in 2026](https://growthunhinged.com/p/the-state-of-b2b-monetization-in-2026)
- [ICONIQ: State of AI 2026](https://iconiq.com/growth/reports/state-of-ai-2026)
- [SaaStr: five takeaways from ICONIQ's State of AI report](https://www.saastr.com/the-execution-era-of-ai-5-key-takeaways-from-iconiqs-state-of-ai-report)
- [The Futurum Group: 42.9% of buyers prefer consumption pricing for GenAI](https://futurumgroup.com/press-release/42-9-of-buyers-prefer-consumption-pricing-for-genai-reject-it-for-core-saas/)

Last checked November 28, 2026, with Zendesk and the Salesforce add-ons rechecked December 13, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Seat vs Usage Pricing (and Outcomes): How to Choose for an AI Product. **lowob**. Published April 29, 2026, updated December 23, 2026. [https://lowob.com/research/seats-usage-or-outcomes/](https://lowob.com/research/seats-usage-or-outcomes/)

BibTeX

```
@online{lowob2026seatsusageoroutcomes,
  author  = {{lowob RESEARCH}},
  title   = {Seat vs Usage Pricing (and Outcomes): How to Choose for an AI Product},
  organization = {lowob},
  date    = {2026-04-29},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/seats-usage-or-outcomes/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Narrowed how common hybrid pricing is, corrected what each survey shows about usage pricing, and added Zendesk's overage rate.
- December 13, 2026: Salesforce add-ons corrected to $150 per user a month (Industries $175) and Agentforce 1 Editions (Max Edition) to 2.75 million Flex Credits a year, per Salesforce's pricing page checked December 13, 2026. Zendesk's per-resolution rate added: $1.50 committed, $2.00 pay-as-you-go, confirmed on Zendesk's pricing page the same day.
- Nov 28, 2026: Refocused on seat vs usage pricing; added a seat vs usage vs outcome comparison, a seven-question decision table, a seat vs usage break-even example, Salesforce Conversations and Agentforce 1 Edition pricing, Fin Voice pricing and Zendesk allowance detail; rechecked all prices; rewrote the FAQ.
- Nov 28, 2026: Edited and fact-checked before launch: rechecked every price and survey figure on vendor and publisher pages; noted Salesforce completed its Fin acquisition (September 10, 2026), Microsoft's first-year promotion and Zendesk's move to resolution tiers; updated the Copilot Credits list.
- Nov 16, 2026: Prices checked.
