# Outcome-Based Pricing for AI: Prices, Examples, Risks

Source: https://lowob.com/research/what-is-outcome-based-pricing-for-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-15
Updated: 2026-12-21
Function: Revenue

> Summary: Fin charges $0.99 per outcome and HubSpot $0.50 per resolved chat. How outcome-based AI pricing works, what counts as an outcome, and what to check first.

<section id="answer">

**As of December 13, 2026, Fin charges $0.99 per outcome for a resolution and HubSpot charges $0.50 per resolved conversation; both bill for a defined result. That is outcome-based pricing: you pay for a defined result instead of for users or usage. The vendor takes on the risk that the AI fails, and your risk moves into the contract, where the definition of an outcome, who counts it and whether the bill has a cap decide what you really pay.**

</section>

**IN SHORT:** Outcome pricing is established in customer service, where a resolved conversation is easy to count. Fin and HubSpot publish per-outcome prices. Since May 18, 2026, only resolutions an LLM has verified draw from Zendesk's resolution allowance, and its pricing page lists $1.50 per committed automated resolution and $2.00 pay-as-you-go, while Sierra prices per contract. Deloitte calls widespread outcome-based pricing "still a long way off," and the published examples sit on a plan or subscription. Before you sign, get the outcome definition in writing, the right to audit the count and a monthly limit.

To test which pricing model holds its margin on your heaviest customers, run the free [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/). List prices for more AI products are in the [AI Pricing Index](https://lowob.com/research/ai-pricing-index/).

For list prices across 26 AI products, see the [AI Pricing Index](https://lowob.com/research/ai-pricing-index/), updated quarterly with a free CSV.

## Key facts

| Fact | Detail (checked December 13, 2026) |
|---|---|
| What you pay for | A defined result, in place of seats or units of usage |
| Where it's common | Customer-service AI agents |
| Fin resolution, procedure handoff, disqualification, self-serve routing | $0.99 per outcome ([Fin help center](https://www.intercom.com/help/en/articles/8205718)) |
| Fin qualification (call booked or trial started) | $9.99 per outcome (same source) |
| Fin Voice | $1.99 per outcome, billed separately from phone charges (same source) |
| Fin billing limit | At most one outcome per conversation, one per call for Voice ([Fin help center](https://www.intercom.com/help/en/articles/13513868-understanding-fin-outcomes)) |
| HubSpot Customer Agent | $0.50 per resolved conversation (50 HubSpot Credits) since April 14, 2026, down from $1.00 ([HubSpot](https://www.hubspot.com/company-news/hubspots-customer-agent-and-prospecting-agent-now-you-pay-when-the-task-is-complete)) |
| HubSpot Prospecting Agent | $1.00 per lead recommended for outreach (100 credits) (same source) |
| Zendesk | Only LLM-verified resolutions draw from the resolution allowance since May 18, 2026 ([Zendesk help center](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers)); $1.50 per committed automated resolution, $2.00 pay-as-you-go ([Zendesk pricing](https://www.zendesk.com/pricing/), checked December 13, 2026) |
| Sierra | Bills results such as a resolved conversation or a saved cancellation; no public price ([Sierra](https://sierra.ai/blog/outcome-based-pricing-for-ai-agents)) |
| Analyst view | Deloitte: widespread outcome-based pricing is "still a long way off" ([Deloitte](https://www.deloitte.com/us/en/insights/industry/technology/technology-media-and-telecom-predictions/2026/saas-ai-agents.html)) |

## What is outcome-based pricing for AI?

Outcome-based pricing is a way of charging where the customer pays only when the software produces a specific result that both sides agreed on in advance. For AI agents that result is usually a support conversation the agent resolved on its own, though it can be a booked sales call, a saved cancellation or a completed purchase.

Sierra, which sells customer-service agents, [describes it](https://sierra.ai/blog/outcome-based-pricing-for-ai-agents) (December 10, 2024) as paying only when the software achieves a specific, valuable result. Its examples are a resolved support conversation, a saved cancellation, an upsell, a cross-sell, an ecommerce purchase and a saved membership. In most cases an unresolved conversation isn't charged, and escalated cases generally aren't either. Sierra co-founder Bret Taylor put it more bluntly on [Inference by Sequoia](https://inferencebysequoia.substack.com/p/how-ai-is-reinventing-software-business) on May 8, 2025: customers pay when the agent resolves an issue and nothing when it escalates to a human. His phrase for it was paying "for a job well done."

The term gets confused with a few neighbors. A **resolution** is one type of outcome: the customer's issue was handled without a person. **Per-outcome** pricing can bill other results too, which is the subject of [per-resolution vs per-outcome pricing](https://lowob.com/research/per-resolution-vs-per-outcome-pricing/). And outcome-based consulting, where an advisor takes a fee tied to a business result, follows the same logic with humans doing the work. This page covers software.

Who it's NOT for: products whose value is spread across many small, uncountable moments, such as a writing assistant or a coding tool. Nobody can agree on what one "outcome" is there, so the price would be an argument every month.

## How does outcome-based pricing work?

Three conditions have to hold before a vendor can sell by the outcome.

First, the result has to be countable. A conversation was resolved or it wasn't. Second, it has to be attributable, meaning it's clear the AI did the work and not a person or another system. Third, it has to happen often enough that both sides can forecast revenue and cost. Customer service meets all three, and most of the published prices on this page come from it.

The billing mechanics then follow a common pattern. The vendor watches each conversation, applies its definition, and either charges a fixed fee or charges nothing. Fin, for example, charges [at most one outcome per conversation](https://www.intercom.com/help/en/articles/13513868-understanding-fin-outcomes), and doesn't bill when the customer explicitly asks for a human, when a procedure fails, or when the conversation escalates through default Fin behavior, workspace escalation rules or standard workflow fallbacks. HubSpot pays its fee in HubSpot Credits, its own billing unit: [50 credits per resolved conversation](https://www.hubspot.com/company-news/hubspots-customer-agent-and-prospecting-agent-now-you-pay-when-the-task-is-complete), which HubSpot prices at $0.50. How credits work in general is in [AI credits explained](https://lowob.com/research/ai-credits-explained/).

Underneath, most outcome deals sit on a plan. HubSpot's agents are for Pro and Enterprise customers. Zendesk includes AI agent capabilities in all Suite and Support plans with a [starter usage level at no extra cost](https://zendesk.co.uk/newsroom/articles/zendesk-outcome-based-pricing). So the outcome fee is usually one line of the bill, and the plan fee is another.

## How is it different from seat, usage and value-based pricing?

The short version: seat and usage pricing charge for access or activity, and outcome pricing charges for results. That shifts delivery risk from buyer to vendor.

| | Seat | Usage | Outcome | Value-based |
|---|---|---|---|---|
| Charges for | Named users | Volume of actions, credits or tokens | A defined result | Whatever unit, priced on worth to the buyer |
| Fits when | A person uses it daily | Value scales with volume | The result is countable and attributable | The buyer's value can be estimated |
| Who carries delivery risk | Buyer | Buyer | Vendor | Depends on the unit |
| Main buyer risk | Unused seats | Bill shock | A loose outcome definition | Paying for estimated value that doesn't arrive |
| Where it's common | Assistants and suites | Agent platforms and APIs | Customer-service AI | Varies by deal |

**Usage-based vs outcome-based pricing for AI** is a common search. With [usage-based pricing](https://lowob.com/research/what-is-usage-based-pricing-for-ai/), a looping agent that takes five steps and still escalates costs you all five steps. With outcome pricing, that failed attempt costs nothing, and the vendor eats the compute. The trade is a higher unit price on the conversations that do succeed. [Seat-based pricing](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) sits further away still, because it charges for people whether the AI works or not.

Value-based pricing is a pricing philosophy rather than a billing unit: the price is set by what the product is worth to the buyer, however it's charged. Outcome pricing is one way to put that philosophy into a meter. More on that in [what is value-based pricing](https://lowob.com/research/what-is-value-based-pricing/) and on choosing the unit itself in [what is a value metric](https://lowob.com/research/what-is-a-value-metric/). Most real contracts end up as [hybrid pricing](https://lowob.com/research/what-is-hybrid-pricing-for-ai/), with a platform fee plus usage or outcome fees.

## Which AI companies charge per outcome, and what do they cost?

This page covers four customer-service vendors. Three publish a price: Fin, HubSpot and Zendesk.

![A Fin qualification costs $9.99, about ten times a resolution. Published price per outcome, Dec 13, 2026: Fin qualification $9.99, Fin Voice $1.99, HubSpot lead $1.00, Fin resolution $0.99, HubSpot resolution $0.50; Zendesk automated resolution $2.00 pay-as-you-go ($1.50 committed); Sierra not published.](https://lowob.com/assets/research/batch-c/what-is-outcome-based-pricing-for-ai-1.svg)

*Chart: **lowob** RESEARCH. Source: Fin (Intercom) help center, HubSpot company news, Zendesk pricing page and help center, Sierra, checked Dec 13, 2026* [Link to this chart](#figure-1)

| Vendor | Unit | Price (checked Dec 13, 2026) | How the outcome is defined | What sits underneath |
|---|---|---|---|---|
| Fin (formerly Intercom) | Outcome | $0.99 resolution, procedure handoff, disqualification or self-serve routing; $9.99 qualification; $1.99 Fin Voice | Resolution: the customer confirms, or doesn't ask for more help after Fin's answer. Plus procedure handoffs, qualifications and disqualifications. An explicit request for a human isn't charged | The pricing help page says Fin is on every plan and doesn't address seats |
| HubSpot | Credits per completed task | $0.50 per resolved conversation (50 credits); $1.00 per prospecting lead (100 credits) | A conversation the Customer Agent resolves; a lead recommended for outreach | Pro or Enterprise subscription; Starter 500, Professional 5,000, Enterprise 10,000 included credits |
| Zendesk | Automated resolution | $1.50 committed, $2.00 pay-as-you-go ([Zendesk pricing](https://www.zendesk.com/pricing/)) | Since May 18, 2026, only a Verified resolution (AI resolved, an LLM confirmed it) draws from the allowance | Suite and Support plans with a resolution allowance |
| Sierra | Outcome, set per contract | Not published | A resolved conversation, saved cancellation, upsell or similar; routing-style interactions may be priced per conversation | Custom enterprise contract |

Sources: [Fin pricing](https://www.intercom.com/help/en/articles/8205718), [Fin outcomes](https://www.intercom.com/help/en/articles/13513868-understanding-fin-outcomes), [HubSpot agents](https://www.hubspot.com/company-news/hubspots-customer-agent-and-prospecting-agent-now-you-pay-when-the-task-is-complete), [HubSpot plans](https://www.hubspot.com/pricing/suite), [Zendesk tiers](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers), [Zendesk pricing](https://www.zendesk.com/pricing/), [Sierra](https://sierra.ai/blog/outcome-based-pricing-for-ai-agents).

The cheapest published rate isn't automatically the cheapest deal. HubSpot's $0.50 needs a HubSpot subscription. Fin's $0.99 covers more than resolutions, so a conversation Fin hands to your team through a configured procedure still costs $0.99. A Fin qualification, meaning a booked call or a started trial, costs $9.99, about ten times a resolution.

Zendesk is the hard one to price from the outside. Its help center explains what it bills and how the allowance works, and its upgrade article mentions placeholder invoices and says to contact sales. Zendesk's [pricing page](https://www.zendesk.com/pricing/) lists $1.50 per committed automated resolution and $2.00 pay-as-you-go on every Suite plan, with 5 or 10 included automated resolutions per agent a month depending on plan (checked December 13, 2026). The help center pages don't repeat those rates. Ask which rate applies to your contract and how Verified resolutions map onto it. Vendor-by-vendor detail is in [Fin AI agent pricing](https://lowob.com/research/fin-ai-agent-pricing/), [Zendesk AI agent pricing](https://lowob.com/research/zendesk-ai-agent-pricing/) and the [top five AI customer service agents by pricing model](https://lowob.com/research/top-5-ai-customer-service-agents-by-pricing-model/).

## What counts as an outcome? (The definition is the price)

The definition of an outcome decides what you pay more than the list price does. Two vendors with the same $1 rate can bill very different totals for the same month of conversations.

Fin and Zendesk now sit at opposite ends on one question: does a machine check the resolution? Fin bills resolutions where the customer confirms or simply doesn't ask for more help, and the [outcomes page](https://www.intercom.com/help/en/articles/13513868-understanding-fin-outcomes) says assumed resolutions are billed. It describes no separate AI check. Zendesk, since May 18, 2026, splits results into [three tiers](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers):

- **Assisted escalation.** The AI helped and a human resolved it.
- **Contained resolution.** The AI finished and the customer asked for nothing more, or the case failed LLM verification.
- **Verified resolution.** The AI resolved it and an LLM confirmed that from the conversation text.

Only Verified resolutions draw from the Zendesk allowance. A silent customer counts as a billed resolution on Fin. On Zendesk the same conversation is Contained, and draws nothing from the allowance, unless the LLM check verifies it.

| If the definition says | Watch for |
|---|---|
| "Customer confirmed the answer helped" | Strong, but only if customers click the button |
| "No further help requested after the last AI answer" | Silence counts; abandoned chats are billed |
| "No escalation to a human" | Customers who can't find the escalation path are billed |
| "Verified by an LLM check" | Better than silence; ask how often the checker is wrong |
| "Handoff you configured" | You pay for some conversations a person finishes |
| "Qualified lead" or "booked meeting" | Leads that never buy are still billed |

Timing matters too. On Zendesk's pre-tier platform, messaging and email were evaluated at conversation end, which the [help article](https://support.zendesk.com/hc/en-us/articles/5352026794010) puts at 72 hours after the first message in its main text, while its Q&A says messaging defaults to 2 hours, configurable to 72. A shorter window means fewer returns get caught before the charge.

A cheaper price with a loose definition can cost more than a higher price with a tight one. The number to compare is effective cost per problem that stayed solved.

## What does outcome pricing cost in practice? A worked example

Here is one support team, with real list prices and one stated assumption. **This example is illustrative.**

The inputs: 10,000 conversations a month. The AI resolves 60%, which is 6,000, billed at Fin's $0.99 resolution rate. A human-handled conversation is assumed to cost $12. That $12 is a **lowob** assumption for the example; it isn't a published benchmark.

| Line | Calculation | Monthly cost |
|---|---|---|
| Before: all handled by people | 10,000 × $12 | $120,000 |
| AI resolutions | 6,000 × $0.99 | $5,940 |
| People handle the rest | 4,000 × $12 | $48,000 |
| After, total | $5,940 + $48,000 | $53,940 |
| If 15% of billed resolutions come back (assumption) | 900 × $12 added | $64,740 |

![Illustrative: the monthly support bill falls from $120,000 to $53,940. Bar chart: all human $120,000; AI plus humans $53,940; $64,740 if 900 billed resolutions return. Effective price per problem that stayed solved $1.16 against $0.99 list.](https://lowob.com/assets/research/batch-c/what-is-outcome-based-pricing-for-ai-2.svg)

*Chart: **lowob** RESEARCH. Source: **lowob** worked example (illustrative); Fin price from Fin help center, checked Dec 13, 2026; $12 human cost is a **lowob** assumption* [Link to this chart](#figure-2)

On paper the bill falls by $66,060 a month ($120,000 − $53,940). That's the pitch. Now the adjustments.

Suppose 15% of the 6,000 billed resolutions weren't really solved and the customer comes back through another channel. That's 900 conversations, which leaves 5,100 that stayed solved. You still paid $5,940 for the AI, so the effective price is $5,940 ÷ 5,100 = **$1.16 per problem that stayed solved**, about 18% above the $0.99 list. If those 900 then land on your team at $12 each, that's $10,800 more, and the monthly total becomes $64,740.

Run the same 6,000 at HubSpot's rate and the AI line is 6,000 × $0.50 = $3,000. With the same 15% return assumption, that's $3,000 ÷ 5,100 = about $0.59 per problem that stayed solved. Neither figure includes HubSpot's subscription or Fin's plan fees, and both depend on each vendor's own definition of resolved.

Three more things shrink the saving. What's left for people is the harder 40%, so their cost per conversation tends to rise. Plan fees, setup and services aren't in the per-outcome price. And the bill is highest in the months the AI performs best, which is fine if the saving is real and a problem if finance budgeted a flat number. Fin's [pricing page](https://www.intercom.com/help/en/articles/8205718) lets you set usage reminders and hard limits in the usage dashboard, which is the first control to switch on.

For the broader cost trend, Gartner [predicted on January 26, 2026](https://www.gartner.com/en/newsroom/press-releases/2026-01-26-gartner-predicts-genai-cost-per-resolution-for-customer-service-will-exceed-offshore-human-agent-costs-by-2030) that by 2030 GenAI cost per resolution in customer service will exceed $3, more than many B2C offshore human agents. It cites higher data center costs, vendors moving from subsidized growth to profit, and more complex, token-heavy use cases. The token side of that cost is covered in [AI inference cost: price per token by model, and what a real task costs](https://lowob.com/research/what-is-ai-inference-cost/). That figure is Gartner's estimate of cost rather than a vendor list price; if it holds, a sub-$1 price per resolution would sit below Gartner's projected 2030 cost. More benchmarks are in [per-resolution pricing benchmarks](https://lowob.com/research/per-resolution-pricing-benchmarks/).

## What should you check before you sign an outcome-based contract?

Get the definition into the order form first. Every other term depends on it.

| Check | Question to ask | Why |
|---|---|---|
| Definition | What counts as an outcome, in writing, in the order form? | It sets the real price |
| Outcome types | Which outcome types are billed, and at what rate each? | Fin bills $0.99 to $9.99 depending on type |
| Verification | Is a resolution checked by a model, or assumed from silence? | Only Zendesk's Verified tier draws from the allowance; Fin bills assumed resolutions |
| Measurement | Whose system records it, and can you export raw events? | You need to audit the count |
| Exclusions | What isn't charged: escalations, repeats, spam, tests? | Exclusions shape the effective price |
| Reversal | Is a charge reversed if the customer returns with the same problem? | Guards against shallow resolutions |
| Audit right | Can you sample charged outcomes monthly and dispute them? | Catches drift in the definition |
| Floor and cap | Is there a minimum fee and a maximum? | Hybrids hide platform fees; caps protect the budget |
| Allowance | What's included, and does it roll over? | Unused Zendesk resolutions don't roll over |
| Definition changes | How much notice before the definition or tiers change? | Fin changed its unit on March 12, 2026; Zendesk gives 30 days' notice before an account moves to tiers |
| Controls | Can you set a monthly limit and alerts? | Fin offers usage reminders and hard limits |

The Zendesk terms in that table come from its [upgrade article](https://support.zendesk.com/hc/en-us/articles/10479528943130), which says new pricing applies at renewal and that unused resolutions don't roll over. On accounts still on the pre-tier platform, Zendesk's [older help article](https://support.zendesk.com/hc/en-us/articles/5352026794010) lists committed usage, a minimum of 100 resolutions bought in advance, as cheaper per resolution than overage or pay-as-you-go, and included allowances of 15 per agent per month on Enterprise, 10 on Professional and Growth, and 5 on Team, up to 10,000 a year. The Zendesk pages read don't publish default allowances under the new tiers.

## Should an AI startup charge based on outcomes?

Only if the outcome is one clear event that your product alone causes, often enough to forecast. If any of those fail, start with usage or a platform fee and add an outcome fee later. Outcome pricing is attractive to buyers and hard on the seller, because the seller carries model cost on every failed attempt.

| It works when | It struggles when |
|---|---|
| The outcome is one clear event | Success is a matter of judgment |
| Your product alone causes it | Results depend on the customer's data, team or process |
| Outcomes are frequent | Outcomes are rare and large, like a closed deal |
| Your cost per outcome is stable | Model costs per task swing widely |
| You can measure it in your own system | The proof lives in the customer's systems |

The analysts point both ways. Gartner said on [July 1, 2026](https://www.gartner.com/en/newsroom/press-releases/2026-07-01-gartner-says-us-dollars-234-billion-in-enterprise-application-software-spend-is-at-risk-from-agentic-artificial-intelligence) that up to $234 billion of enterprise application spending, about 20% of enterprise application SaaS spend, will be exposed to what it calls "agentic arbitrage" by 2030, and that vendors must move from interface-based to outcome-based value. The same release says agentic solutions for autonomous end-to-end workflows "typically require heavy services engagement" today. That's a cost a startup selling by the outcome has to absorb or charge for separately.

Deloitte's [TMT Predictions 2026](https://www.deloitte.com/us/en/insights/industry/technology/technology-media-and-telecom-predictions/2026/saas-ai-agents.html) expects pricing variety and experimentation in 2026 and beyond, says standard practices could take years to emerge, if ever, and calls widespread outcome-based pricing "still a long way off." Deloitte also quotes Gartner as saying that by 2030 at least 40% of enterprise SaaS spend will shift toward usage-, agent- or outcome-based pricing.

The **lowob** view: start with usage or a platform fee, measure outcomes in your own system for two quarters, then add an outcome fee for the one result you can prove. Gartner's prediction that cost per resolution will rise is the reason to keep a floor in the contract. The longer playbooks are [how to price an AI product](https://lowob.com/research/how-to-price-an-ai-product/) and [seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/), and the [AI agent pricing teardown](https://lowob.com/research/ai-agent-pricing-teardown-2026/) shows how other AI companies chose.

## What changed in 2026?

Vendors that publish outcome prices changed their terms this year, and Fin changed owner.

![Six of the nine outcome-pricing events shown came in 2026. Timeline from Aug 28, 2024 (Zendesk announces outcome pricing) to Sep 10, 2026 (Salesforce completes Fin deal), with Fin, HubSpot and Zendesk changes between March and May 2026.](https://lowob.com/assets/research/batch-c/what-is-outcome-based-pricing-for-ai-3.svg)

*Chart: **lowob** RESEARCH. Source: Zendesk, Sierra, Inference by Sequoia, Fin (Intercom), HubSpot, Salesforce, read Dec 13, 2026* [Link to this chart](#figure-3)

| Date | Change | Source |
|---|---|---|
| March 12, 2026 | Fin bills outcomes instead of resolutions; a resolution becomes one outcome type | [Fin blog](https://intercom.com/blog/from-resolutions-to-outcomes-evolving-how-fin-delivers-value) |
| April 14, 2026 | HubSpot Customer Agent falls from $1.00 to $0.50 per resolved conversation; Prospecting Agent moves to $1.00 per lead | [HubSpot](https://www.hubspot.com/company-news/hubspots-customer-agent-and-prospecting-agent-now-you-pay-when-the-task-is-complete) |
| May 12, 2026 | Intercom, the company, becomes Fin; the helpdesk keeps the Intercom name | [Fin blog](https://www.intercom.com/blog/announcing-our-new-brand/) |
| May 18, 2026 | Zendesk introduces automated resolution tiers; only Verified resolutions draw from the allowance | [Zendesk](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers) |
| June 15, 2026 | Salesforce signs a definitive agreement to acquire Fin for about $3.6 billion | [Salesforce](https://www.salesforce.com/news/press-releases/2026/06/15/salesforce-signs-definitive-agreement-to-acquire-fin/) |
| September 10, 2026 | Salesforce completes the acquisition; Fin's platform and AI team join Salesforce AI Labs | [Salesforce](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/) |

On the Fin change, Darragh Curran's [post](https://intercom.com/blog/from-resolutions-to-outcomes-evolving-how-fin-delivers-value) says more than 12,000 teams use Fin and reports an average resolution rate of 76%. Salesforce's completion release repeats the 76% and counts more than 30,000 customer companies; the two posts count different things, and both figures are the vendors' own. The completion release lists Fin's channels as live chat, email, WhatsApp, SMS, voice and Slack, and mentions no pricing change.

So the deal has closed, and Fin's help pages still carry their own price list, marked "Updated this week" when read on December 13, 2026. Packaging under Salesforce could still move, so check the current page before you sign.

Before 2026 the model was mostly announcements. Zendesk [announced outcome-based pricing on August 28, 2024](https://zendesk.co.uk/newsroom/articles/zendesk-outcome-based-pricing), billing only for automated resolutions and publishing no prices, and Sierra published its explainer that December.

## What **lowob** would do

1. Ask the vendor for the outcome definition, every billed outcome type and its rate in writing before the demo ends.
2. Sample 50 charged outcomes from a pilot month and follow each customer for two weeks. Count how many came back.
3. Work out the effective price: total outcome fees divided by problems that stayed solved.
4. Negotiate a monthly cap, a reversal rule for returns and an audit right with raw event export.
5. Switch on usage limits and alerts on day one, and budget for the good months, because the average will run short.

To see which pricing model holds its margin on your heaviest customers, run the [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/). [More free tools](https://lowob.com/tools/).

## Common questions

### What is outcome-based pricing?

A way of charging where you pay only when the product delivers a defined result, such as a resolved support conversation, instead of paying per user or per unit of usage. The vendor carries the risk that the AI doesn't work.

### What is an example of outcome-based pricing in AI?

Fin charges $0.99 per outcome, which covers a resolution, procedure handoff, disqualification or self-serve routing, and HubSpot charges $0.50 per resolved conversation, as of December 13, 2026. Zendesk draws LLM-verified automated resolutions from a resolution allowance, and Sierra bills resolved conversations, saved cancellations and similar results per contract.

### How much does Fin cost per resolution?

$0.99 per outcome for a resolution, procedure handoff, disqualification or self-serve routing; $9.99 for a qualification; $1.99 for a Fin Voice outcome. At most one outcome is charged per conversation. Checked December 13, 2026, on [Fin's help center](https://www.intercom.com/help/en/articles/8205718).

### What is the difference between usage-based and outcome-based pricing for AI?

Usage pricing charges for activity, such as actions, credits or tokens, whether or not the task succeeds. Outcome pricing charges only for a finished result, so failed attempts cost the vendor. See [usage-based pricing for AI](https://lowob.com/research/what-is-usage-based-pricing-for-ai/).

### Which companies use outcome-based pricing for AI agents?

Customer service leads: Fin, HubSpot's Customer Agent, Zendesk and Sierra all charge for results their AI delivers. HubSpot also prices its Prospecting Agent per lead recommended for outreach.

### What is pay per outcome software?

Software billed per result delivered. In AI it's mostly support agents billed per resolved conversation, plus sales agents billed per qualified lead or booked call, like Fin's $9.99 qualification.

### What are the risks of outcome-based pricing?

A loose outcome definition, counts that only the vendor's system records, uncapped bills in your best months, plan fees underneath the outcome fee, and definitions that change mid-contract.

### Is outcome-based pricing the same as value-based pricing?

No. Value-based pricing sets the price by what the product is worth to the buyer, however it's charged. Outcome-based pricing is a billing unit: per result delivered. See [value-based pricing](https://lowob.com/research/what-is-value-based-pricing/).

### Should an AI startup charge based on outcomes?

Only if the outcome is countable, clearly caused by your product and frequent enough to forecast. Otherwise start with usage or a hybrid, and add an outcome fee once you can measure results reliably.

### What's the difference between per-resolution and per-outcome pricing?

A resolution is one kind of outcome. Per-outcome pricing can also bill configured handoffs, qualified leads or saved cancellations. Fin moved from the first to the second on March 12, 2026. See [per-resolution vs per-outcome pricing](https://lowob.com/research/per-resolution-vs-per-outcome-pricing/).

In this series · AI pricing

- [Seat vs Usage Pricing (and Outcomes): How to Choose for an AI Product](https://lowob.com/research/seats-usage-or-outcomes/) Choosing a model: hub
- [How to Price an AI Product](https://lowob.com/research/how-to-price-an-ai-product/) How-to
- [Usage-Based Pricing for AI](https://lowob.com/research/what-is-usage-based-pricing-for-ai/) Usage-based
- [Seat-Based Pricing for AI](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) Seat-based
- [What Is Hybrid Pricing for AI Products?](https://lowob.com/research/what-is-hybrid-pricing-for-ai/) Hybrid
- [What Is a Value Metric in Pricing? Examples, Tests and AI Metrics](https://lowob.com/research/what-is-a-value-metric/) Value metric
- [Per-Resolution vs Per-Outcome Pricing: What Changed and What to Check](https://lowob.com/research/per-resolution-vs-per-outcome-pricing/) Per-resolution vs per-outcome
- [AI Credits Explained: What One Costs, How They Burn, and How to Budget](https://lowob.com/research/ai-credits-explained/) Credits
- [AI Credit Cost Calculator: Credits Used, Monthly Cost and Overage Risk](https://lowob.com/research/ai-credit-cost-calculator/) Calculator
- [What Are AI Credit Overages? What Happens When Credits Run Out](https://lowob.com/research/what-are-ai-credit-overages/) Overages
- [AI Pricing Statistics for 2027 Planning: 42% of AI Companies Now Charge by Usage](https://lowob.com/research/ai-pricing-statistics-2026/) Statistics
- [How 20 AI Companies Price Their Agents Going Into 2027 (Teardown)](https://lowob.com/research/ai-agent-pricing-teardown-2026/) Teardown of 20 companies

## Next move

Pull last month's AI-resolved conversations and check 50 by hand. The share that were really solved is the number to bring to the negotiation, and the effective price that follows from it is the one to compare across vendors.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batchc-bc-05)

[Book **lowob** READ](https://lowob.com/contact/?offer=read&source=batchc-bc-05) for a one-hour look at your AI pricing, contract terms and outcome definitions. It starts with a free consultation.

## Sources

- [Fin (Intercom) Help Center: Understanding Fin outcomes](https://www.intercom.com/help/en/articles/13513868-understanding-fin-outcomes) (read December 13, 2026)
- [Fin (Intercom) Help Center: Fin outcomes and pricing](https://www.intercom.com/help/en/articles/8205718) (read December 13, 2026)
- [Fin blog: From resolutions to outcomes, March 12, 2026](https://intercom.com/blog/from-resolutions-to-outcomes-evolving-how-fin-delivers-value)
- [Fin blog: new brand announcement, May 12, 2026](https://www.intercom.com/blog/announcing-our-new-brand/)
- [Salesforce: Definitive agreement to acquire Fin, June 15, 2026](https://www.salesforce.com/news/press-releases/2026/06/15/salesforce-signs-definitive-agreement-to-acquire-fin/)
- [Salesforce: Completes acquisition of Fin, September 10, 2026](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/)
- [HubSpot: Customer Agent and Prospecting Agent, you pay when the task is complete (updated April 13, 2026)](https://www.hubspot.com/company-news/hubspots-customer-agent-and-prospecting-agent-now-you-pay-when-the-task-is-complete)
- [HubSpot: Suite pricing](https://www.hubspot.com/pricing/suite) (read December 13, 2026)
- [Zendesk: Outcome-based pricing announcement, August 28, 2024](https://zendesk.co.uk/newsroom/articles/zendesk-outcome-based-pricing)
- [Zendesk Help Center: About automated resolution tiers](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers) (read December 13, 2026)
- [Zendesk Help Center: Upgrading to resolution tiers](https://support.zendesk.com/hc/en-us/articles/10479528943130) (read December 12, 2026)
- [Zendesk Help Center: Automated resolutions platform, prior to resolution tiers](https://support.zendesk.com/hc/en-us/articles/5352026794010) (read December 13, 2026)
- [Sierra: Outcome-based pricing for AI agents, December 10, 2024](https://sierra.ai/blog/outcome-based-pricing-for-ai-agents)
- [Inference by Sequoia: How AI is reinventing software business models, with Bret Taylor, May 8, 2025](https://inferencebysequoia.substack.com/p/how-ai-is-reinventing-software-business)
- [Gartner press release, January 26, 2026: GenAI cost per resolution](https://www.gartner.com/en/newsroom/press-releases/2026-01-26-gartner-predicts-genai-cost-per-resolution-for-customer-service-will-exceed-offshore-human-agent-costs-by-2030)
- [Gartner press release, July 1, 2026: $234 billion at risk from agentic AI](https://www.gartner.com/en/newsroom/press-releases/2026-07-01-gartner-says-us-dollars-234-billion-in-enterprise-application-software-spend-is-at-risk-from-agentic-artificial-intelligence)
- [Deloitte TMT Predictions 2026: SaaS and AI agents](https://www.deloitte.com/us/en/insights/industry/technology/technology-media-and-telecom-predictions/2026/saas-ai-agents.html)

*Last checked December 13, 2026. Written by **lowob** RESEARCH.*

## Changelog

- December 13, 2026: Rebuilt around the questions buyers and founders ask. Fin prices corrected from a flat $0.99 to $0.99, $9.99 and $1.99 by outcome type. HubSpot updated to $0.50 per resolved conversation since April 14, 2026 (was $1.00); the unconfirmed per-credit range removed. Zendesk updated to resolution tiers (May 18, 2026), with only verified resolutions billed; third-party Zendesk rates removed because no Zendesk page read publishes them. Salesforce's Fin acquisition updated from signed to completed (September 10, 2026). The unverified human cost range replaced with a labeled **lowob** assumption and Gartner's January 2026 cost-per-resolution prediction. Gartner and Deloitte statements reworded to match their text. The Fin seats claim removed. Added a value-based comparison, three charts, the effective-price arithmetic, the 2026 timeline and new questions.
- November 28, 2026: Last checked; prices and sources reviewed.
- November 15, 2026: First published.

## Related research

- [Seats, usage or outcomes?](https://lowob.com/research/seats-usage-or-outcomes/)
- [Per-resolution vs per-outcome pricing](https://lowob.com/research/per-resolution-vs-per-outcome-pricing/)
- [Per-resolution vs per-seat AI support pricing](https://lowob.com/research/per-resolution-vs-per-seat-ai-support-pricing/)
- [AI credits explained](https://lowob.com/research/ai-credits-explained/)
- [What is hybrid pricing for AI?](https://lowob.com/research/what-is-hybrid-pricing-for-ai/)
