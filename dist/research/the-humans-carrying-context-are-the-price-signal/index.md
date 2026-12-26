# The Humans Carrying Context Are the Price Signal

Source: https://lowob.com/research/the-humans-carrying-context-are-the-price-signal/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-24
Updated: 2026-12-23
Function: Strategy

> Summary: Enterprises pay forward-deployed engineers to carry the context their software cannot hold. That spend is the market price of a missing organizational record.

Enterprises are paying expensive people to carry the context their software can't hold, and forward-deployed engineers, embedded consultants and integration teams do much of their work on how a particular client's world works. That spending is the clearest market price for the missing layer, and also the clearest specification of what it should contain. You can keep the people, as long as you make sure their context doesn't leave with them.

## Read the role as a price

By **lowob**'s reading of the market, the forward-deployed engineer has become a standard part of how many AI vendors and integrators deliver. An engineer sits with the client, learns how the work is actually done, and makes the product function inside it. The role is expensive, and organizations keep paying for it.

You can read that as a price, since organizations are paying, at high rates, for people whose job is to understand how a particular client's world works. Ashu Garg's December 2025 essay on context graphs makes the general point about every such role: "The org chart creates a role to carry the context that software doesn't capture." His examples are the support lead whose cross-system synthesis happens in their head, and the vice-president's approval given on a call or in a direct message. Neither reaches a system of record. "Salesforce knows what happened. It doesn't know why."

## What these people actually carry

If you watch what a forward-deployed engineer spends their time on, much of it is context, not model work. The table below doubles as a specification for what a durable organizational record would hold.

| What the engineer carries | Where it should live | Example entry |
| --- | --- | --- |
| How the data is actually shaped, as opposed to how the documentation says it is | Data quirks register | "Region field blank for accounts migrated before 2023; use billing country" |
| Which definitions differ between teams, and which is authoritative | Shared definitions | "Active customer: finance uses paid in 90 days; success uses logged in in 30" |
| Which exceptions matter and which are noise | Exceptions log | "Discounts above cap allowed for multi-year renewals, approved by the CFO" |
| What was tried before, and why it did not stick | Graveyard | "Automated renewal emails, stopped after complaints from top accounts" |
| Who decides what, and who must be consulted | Decision rights | "Pricing exceptions: head of sales decides, finance consulted" |
| Decisions made during the engagement, with reasons | Decision records | Status, reason, owner, date, what would change it |

Martin Fowler's description of an architecture decision record is a useful model for the last row. It captures the decision, its context, the alternatives and the consequences, so that people joining later can understand "why the system is constructed in the way that it is". The explainers on [decision precedent](https://lowob.com/research/what-is-decision-precedent-in-ai/) and [systems of record](https://lowob.com/research/what-is-a-system-of-record/) cover the rest.

> In effect the engineer is a walking judgment layer, and the question is whether anything is left when they walk.

## The spend split says the same

Menlo Ventures' bottom-up estimate of 2025 enterprise generative AI spend put $12.5 billion on foundation model APIs, and $1.5 billion on the infrastructure that "manages the storage, retrieval, and orchestration of data that connects LLMs to enterprise systems". Another $4.0 billion went on model training infrastructure. The estimate excludes chips, cloud inference and AI features built into existing software, and it reflects one investor's model of a US survey of 495 decision-makers, so don't lean on the precise ratio. Menlo's November 2026 report regrouped its categories and counts model inference and agent infrastructure together, so it doesn't give a newer version of this split.

What matters here is the direction. On this estimate, spend on the layer that holds context is small next to model spend, and **lowob**'s view is that people are filling the gap. The walkthrough of [the context layer through one account](https://lowob.com/research/the-context-layer-followed-through-one-account/) shows what that layer does when it's built.

## Why this context is so hard to keep

Economists have a name for this kind of asset. Erik Brynjolfsson, Daniel Rock and Chad Syverson argue that general-purpose technologies such as AI require large investments in complementary intangibles, including new processes, business models and worker skills, and that official statistics capture these poorly even when they create valuable firm assets. Context held by a deployment team is exactly such an intangible. It is built at real cost, it makes the technology work, and it appears on no balance sheet.

It's also fragile in a specific way. Group research going back to Stasser and Titus in 1985 shows that information held by only one member of a group is the least likely to be raised in discussion, so knowledge that lives in one engineer's head doesn't spread just because that engineer is in the building.

And you can't simply pour it into a model. Anthropic's engineering guidance treats context as "a finite resource with diminishing marginal returns" and advises finding "the smallest set of high-signal tokens" for each task. So a transcript of everything the engineer ever said doesn't count as context, but a structured record of definitions, exceptions and decisions does.

## Convert context into a deliverable

**If you buy forward-deployed work,** make the context record a contractual deliverable: a documented set of definitions, exceptions, data quirks, decisions and their reasons, owned by you and maintained throughout the engagement. If you leave it to the final week, it won't work. Measure the engagement partly by what it leaves behind. The [build vs buy guide](https://lowob.com/research/build-vs-buy-ai-agents/) covers the wider contract questions.

**If you sell it,** measure how much faster your second deployment in a similar client is than your first, and why. If the answer is "because the same engineer remembered", the knowledge is still in a head and no product holds it. You'll know the risk from every services-heavy software model, which is high revenue, low margins, and growth limited by hiring.

| Measure | Buyer or seller | What a good result looks like |
| --- | --- | --- |
| Context record delivered and current | Buyer | Updated monthly, owned by a named client employee |
| Time to productive use for a new engineer on the same account | Buyer | Falls with each rotation |
| Second-deployment speed in a familiar segment | Seller | Faster, and explained by the record without needing the person |
| Share of client questions answered from the record | Both | Rising across the engagement |

## What would prove this wrong

Demand for forward-deployed engineers would have to fall sharply as products mature, without any durable context record being built. That would mean the labor was transitional integration, and no layer was missing.

## What lowob would do

- **The role is a price signal.** Paying people to carry context is paying for a layer that does not exist yet.
- **Their work is a specification.** Data quirks, definitions, exceptions, history and decision rights are what the record needs.
- **The context layer is underfunded.** One 2025 estimate put it at about an eighth of model API spend.
- **Own the record.** Make it a named, client-owned deliverable, and treat context in one head as an operational risk.

## Common questions

### What does a forward-deployed engineer actually do?

Works inside the client to make a product function there. Much of the time goes on context: how the client's data is really shaped, which definitions differ between teams, which exceptions matter, what was tried before, and who decides what.

### Why are companies paying for forward-deployed engineers?

In **lowob**'s reading, because their software can't hold the organization's context, so people carry it instead. That makes the spend a rough price for a missing organizational record.

### How do I keep knowledge when a consultant or deployment engineer leaves?

Make a client-owned context record a contractual deliverable, structured as definitions, exceptions, data quirks, decisions with reasons and open questions, and maintained throughout the engagement.

### How can vendors tell whether deployment knowledge is in the product or in people?

Measure how much faster the second deployment in a similar client is than the first. If it is faster because the same engineer remembered, the knowledge is still in a head.

## Sources and notes

- [Menlo Ventures, 2025: The State of Generative AI in the Enterprise](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/), December 9, 2025. Investor research; US survey of 495 decision-makers and a bottom-up market model; excludes chips and cloud inference. Menlo is an investor in Anthropic. Its [2026 report](https://menlovc.com/wp-content/uploads/2026/11/menlo_ventures_enterprise_ai_report-2026-110326.pdf), November 3, 2026, uses different categories.
- [Ashu Garg, AI's trillion-dollar opportunity: Context graphs](https://ashugarg.substack.com/p/ais-trillion-dollar-opportunity-context), December 26, 2025. Investor essay; argument, not evidence, and the investor backs companies in this space.
- [Brynjolfsson, Rock and Syverson, The Productivity J-Curve](https://www.nber.org/papers/w25148), NBER Working Paper 25148, 2018, revised 2020. Economy-wide analysis; deployment teams weren't studied directly.
- [Stasser and Titus, Pooling of unshared information in group decision making](https://www.uni-muenster.de/imperia/md/content/psyifp/aeechterhoff/vorlesungkommunikation/stasser_titus_unsharedinfogroupdisc_jpsp1985.pdf), *Journal of Personality and Social Psychology*, 1985. Laboratory experiment with student groups.
- [Anthropic, Effective context engineering for AI agents](https://anthropic.com/engineering/effective-context-engineering-for-ai-agents), September 29, 2025. Vendor engineering guidance.
- [Martin Fowler, Architecture Decision Record](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html), March 24, 2026. Practitioner reference.
- The context and measures tables are **lowob**'s framework; example entries are illustrative.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Humans Carrying Context Are the Price Signal. **lowob**. Published September 24, 2026, updated December 23, 2026. [https://lowob.com/research/the-humans-carrying-context-are-the-price-signal/](https://lowob.com/research/the-humans-carrying-context-are-the-price-signal/)

BibTeX

```
@online{lowob2026thehumanscarryingcontext,
  author  = {{lowob RESEARCH}},
  title   = {The Humans Carrying Context Are the Price Signal},
  organization = {lowob},
  date    = {2026-09-24},
  urldate = {2026-09-24},
  url     = {https://lowob.com/research/the-humans-carrying-context-are-the-price-signal/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Noted that Menlo Ventures' November 2026 report doesn't give a newer version of the spending split.
- December 23, 2026: Added that Menlo Ventures, the source of the spending estimate, is an investor in Anthropic.
- Sep 24, 2026: First published.

## Next move

If you have an integrator or deployment team on site, ask them this week for a one-page list of the data quirks and exceptions they have learned. If they cannot produce it, that is the deliverable to add to the contract.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
