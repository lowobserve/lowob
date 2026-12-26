# Per-Resolution vs Per-Outcome Pricing: What Changed and What to Check

Source: https://lowob.com/research/per-resolution-vs-per-outcome-pricing/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Revenue

> Summary: Per-resolution pricing bills when an AI agent solves an issue; per-outcome pricing bills a wider set of results. What Intercom and Zendesk changed in 2026.

Per-resolution pricing charges only when an AI agent solves the customer's issue, while per-outcome pricing charges for a wider set of results. At Intercom, since March 12, 2026, those include resolutions and procedure handoffs at $0.99 each in chat and email, plus qualifications and disqualifications at rates its pricing pages didn't show on December 23, 2026. Zendesk moved the other way in May 2026 and now bills only resolutions its own model verifies, so how the contract defines the unit matters as much as the price.

Outcome-based pricing, explained in [what outcome-based pricing for AI is](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/), charges for results and not seats or volume, and **lowob**'s pricing hub, [Seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/), sets out when it fits. This page covers one detail that now decides the bill, which is what counts as a result.

For the full pricing playbook for agent companies, see [Pricing an agent the buyer can model](https://lowob.com/research/selling-ai-agents-pricing/).

## What is the difference between per-resolution and per-outcome pricing?

A resolution is one kind of result, where the customer's problem gets solved. An outcome, in Intercom's 2026 definition, is any of several results Fin completes, including passing a case to a person through a configured procedure, so at Intercom per-outcome pricing bills more events at the same unit price. Intercom renamed itself Fin on May 12, 2026, and Salesforce, which agreed to buy it for about $3.6 billion on June 15, 2026, completed the acquisition on September 10, 2026. This page uses Intercom for the company and Fin for the agent.

|  | Intercom Fin (outcomes) | Zendesk AI agents (resolution tiers) | Sierra (resolutions) |
| --- | --- | --- | --- |
| Billable unit | Outcome: resolution, procedure handoff, qualification, disqualification | Verified resolution | Issue the agent resolves |
| Who decides it counted | Customer confirms, or does not ask for more help | A language model reviews the conversation text | Not published |
| Not billed | Customer asks for a human; procedure failures; spam; abandoned conversations | Assisted escalations; contained resolutions | Escalations to a human |
| Counting window | 48 hours from Fin's first answer (chat and email) | Email 72 hours; messaging 72 hours (the article's Q&A also mentions a shorter default, so check your account); voice at hang-up | Not published |
| Published price | $0.99 in chat and email, $1.99 for Fin Voice; no rate shown for qualifications | Through sales | Through sales |
| Since | March 12, 2026 | May 18, 2026 | Described in May 2025 |

Sources: Intercom help center, checked December 23, 2026; Zendesk help center, checked November 16, 2026; Sierra as described in Inference by Sequoia, May 8, 2025.

## What changed at Intercom in March 2026?

Intercom widened the billable unit from resolutions to outcomes on March 12, 2026. Its help article says pricing "will vary by type", and a second Intercom article lists $0.99 for a resolution or a procedure handoff, with no rate for qualifications or disqualifications as of December 23, 2026.

A resolution still has two forms, and both are billable. It's confirmed when the customer "explicitly confirms Fin helped", and it's assumed when the customer "doesn't ask for more help after Fin's answer". The new categories add events that aren't resolutions. A procedure handoff, for example, is when "Fin successfully executes a Procedure that you've configured to end in a handoff to a human or a workflow".

Intercom also lists what is never billed. Escalations from Fin's default behavior, such as a customer asking for a human or showing frustration, do not count, and neither do procedure failures. Its article states: "You will never be charged for an outcome that didn't happen."

## How does Zendesk count resolutions now?

Zendesk narrowed its unit. Since May 18, 2026, every conversation lands in one of three tiers: an assisted escalation, where "a human agent completed the resolution"; a contained resolution, where the customer didn't ask for more help; or a verified resolution, which passes a check "performed by an LLM". You only pay from the allowance for verified resolutions.

The two treat a quiet exit differently. Intercom bills the case where a customer leaves without asking for more help as an assumed resolution, but Zendesk's contained resolution, broadly the same event, isn't drawn from the allowance unless the model verifies it. Zendesk's older platform, still in place for accounts not yet moved, included 5 to 15 automated resolutions per agent per month by plan, capped at 10,000 a year, with overage billed monthly.

## Which is better for buyers, resolution or outcome pricing?

Neither one is better by default, and the better contract is the one whose unit you can audit. A narrow unit bills fewer events but leaves you trusting the vendor's verifier, while a broad unit also bills events, such as handoffs, that you may not call success.

Buyers are cautious. Futurum's April 2026 release found preference for outcome-based GenAI pricing fell 4.1 points to 26.8%, which it linked to uncertainty about how to define and measure AI outcomes. Sellers are moving the other way: ICONIQ's July 2026 report found outcome-based pricing rose from 18% to 23% of AI companies in six months.

## How much does a change of unit cost?

To find out, recount last month's conversations under the new definition. The example here is illustrative.

| Conversation result (10,000 a month) | Count | Billed per resolution | Billed per outcome |
| --- | --- | --- | --- |
| Resolutions, confirmed or assumed | 5,000 | $4,950 | $4,950 |
| Procedure handoffs to a person | 800 | $0 | $792 |
| Disqualifications (assumed $0.99; rate not published) | 200 | $0 | $198 |
| Customer asked for a human | 1,500 | $0 | $0 |
| Other, unbilled | 2,500 | $0 | $0 |
| Monthly total at $0.99 |  | $4,950 | $5,940 |

The bill rises 20% with no change in what the agent does, and the price per actual resolution moves from $0.99 to about $1.19. To keep the bill where it was, the price per outcome would have to come down to just under $0.83, which is a useful number to bring to the renewal. The disqualification line assumes $0.99, so if you also use Fin for sales qualification, ask for the rate, because Fin's pricing pages showed none on December 23, 2026.

## What should you check before you renew?

Ask for the definition in the order form, not a help-center link, and recount a month under it. The [top 5 AI customer-service agents by pricing model](https://lowob.com/research/top-5-ai-customer-service-agents-by-pricing-model/) compares vendors on the same questions.

- Which events are billable, in one sentence each, and which are excluded.
- Who decides an event counted: the customer's behavior or the vendor's model.
- When a conversation is final, and whether a reopened case reverses the charge.
- How much notice you get before the unit changes, and whether the old unit holds until renewal.
- Whether you can export the raw events behind each charge.

[How to negotiate an AI software contract](https://lowob.com/research/how-to-negotiate-an-ai-software-contract/) sets out fallback positions for each.

## What lowob would do

- **Don't read an outcome as a resolution.** Intercom's unit now includes handoffs and disqualifications.
- **Narrow units need trusted verifiers.** Zendesk bills only what its own model verifies.
- **Recount before renewal.** Apply the new definition to last month's conversations.
- **Put the definition in the contract.** Help pages can change; an order form is much harder to change mid-term.

The [community and CX benchmark](https://lowob.com/synapse/cx-benchmark/) prices your queue at public per-resolution rates. [More free tools](https://lowob.com/tools/).

## Common questions

### What is the difference between per-resolution and per-outcome pricing?

Per-resolution pricing charges when an AI agent solves the customer's issue, and per-outcome pricing charges for a wider set of results. At Intercom, since March 12, 2026, an outcome includes resolutions, procedure handoffs to a person or workflow, qualifications and disqualifications. Resolutions and handoffs are $0.99 each, so the same conversations can produce a larger bill.

### How much does Intercom Fin cost per outcome?

Intercom's help center, checked December 23, 2026, lists $0.99 for a resolution or a procedure handoff in chat and email and $1.99 for a Fin Voice outcome, and shows no rate for qualifications or disqualifications. Fin is charged at most once per conversation. Customers asking for a human, procedure failures, spam and abandoned conversations are not billed. Check the current list before signing, since it changed in March 2026.

### What is a verified resolution in Zendesk?

A verified resolution is a conversation that a large language model, reviewing the text after it ends, judges to have satisfactorily resolved the customer's request. Since May 18, 2026 only verified resolutions draw on the Zendesk allowance. Assisted escalations and contained resolutions, where the customer simply did not ask for more help, do not.

### Is outcome-based pricing cheaper than per-resolution pricing?

Not necessarily, because outcome pricing usually bills more events, so the total can rise even at the same unit price. In **lowob**'s illustrative recount, adding handoffs and disqualifications, the latter at an assumed $0.99, raised a $4,950 month to $5,940, 20% more. Compare the price per actual resolution, which in that example rose from $0.99 to about $1.19.

## Sources and notes

- [Salesforce, Salesforce completes acquisition of Fin](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/), September 10, 2026. Vendor press release.
- [Salesforce, Salesforce signs definitive agreement to acquire Fin](https://www.salesforce.com/news/press-releases/2026/06/15/salesforce-signs-definitive-agreement-to-acquire-fin/), June 15, 2026. Vendor press release; Fin is the former Intercom.
- [Intercom Help Center, Understanding Fin outcomes](https://www.intercom.com/help/en/articles/13513868-understanding-fin-outcomes), accessed December 23, 2026. Vendor documentation; effective date, outcome types and exclusions.
- [Intercom Help Center, Fin AI Agent outcomes](https://www.intercom.com/help/en/articles/8205718), accessed December 23, 2026. Vendor documentation; per-type prices.
- [Intercom, Pricing](https://www.intercom.com/pricing), accessed November 16, 2026. Vendor pricing page.
- [Zendesk Help Center, About automated resolution tiers](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers), accessed November 16, 2026. Vendor documentation; no prices given.
- [Zendesk Help Center, About automated resolutions for AI agents](https://support.zendesk.com/hc/en-us/articles/5352026794010-About-automated-resolutions-for-AI-agents), accessed November 16, 2026. Vendor documentation for the platform used before May 18, 2026.
- [Inference by Sequoia, How AI is reinventing software business models, with Bret Taylor](https://inferencebysequoia.substack.com/p/how-ai-is-reinventing-software-business), May 8, 2025. Investor newsletter; Sierra's model as described by the author.
- [The Futurum Group, 42.9% of buyers prefer consumption pricing for GenAI](https://futurumgroup.com/press-release/42-9-of-buyers-prefer-consumption-pricing-for-genai-reject-it-for-core-saas/), April 10, 2026. Analyst press release; 830 IT decision makers.
- [ICONIQ, 2026 State of AI Report](https://iconiq.com/growth/reports/state-of-ai-2026), July 2026. Investor research; about 300 executives.
- The recount is **lowob**'s illustration; the conversation mix is assumed.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Per-Resolution vs Per-Outcome Pricing: What Changed and What to Check. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/per-resolution-vs-per-outcome-pricing/](https://lowob.com/research/per-resolution-vs-per-outcome-pricing/)

BibTeX

```
@online{lowob2026perresolutionvsperoutcom,
  author  = {{lowob RESEARCH}},
  title   = {Per-Resolution vs Per-Outcome Pricing: What Changed and What to Check},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-11-16},
  url     = {https://lowob.com/research/per-resolution-vs-per-outcome-pricing/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the per-outcome price that would keep the example bill flat, and corrected what a narrow unit saves.
- December 23, 2026: Added Intercom's 48 hour counting window and Fin Voice price, and rechecked its help articles.
- Nov 16, 2026: First published.

Dec 14, 2026: Added Salesforce's completion of the Fin acquisition on September 10, 2026.

## Next move

Export last month's AI agent conversations and sort them into the vendor's current billable categories. Compare that total with what you budgeted at renewal, and take the difference into the next pricing conversation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
