# The Build Order for B2B SaaS

Source: https://lowob.com/research/the-build-order-for-b2b-saas/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-08
Updated: 2026-12-23
Function: Revenue

> Summary: How a B2B SaaS company should sequence its AI build: renewals and expansion first, product usage in the context layer, and customer content walled off.

The Build Order holds in B2B SaaS with one change, which is that product usage data joins the context layer early, because in a recurring-revenue business the strongest commercial signal is what customers do inside the product. The first decisions worth recording are renewals, expansion offers and the discounts attached to both, since retention is closely tied to growth for private SaaS firms. The sector's wall is the content customers store inside the product. You can use usage metadata to inform a renewal brief, but you can't use a customer's own records, tickets and documents, because the vendor usually holds them as a processor on the customer's instructions.

Most sectors in this series start the build with a context layer that has to be assembled from scattered systems, but B2B SaaS companies start further along. The CRM is already in daily use (though it usually needs cleaning up first, as you'll see below), billing sits in a subscription platform, product analytics record every login and feature used, and support tickets live in a help desk with an API. That's a head start, and it's also a trap, because a firm with this much context is tempted to connect all of it at once and call the result a brain.

This edition runs the full sequence (Gateway 0, tooling, context, record, reasoning and Gateways 1 to 3) for a SaaS company of 50 to 500 people. It covers where the commercial line sits, what the context layer should and shouldn't connect, and where the build tends to stall.

## Where the commercial line sits in SaaS

In a services firm the commercial line is mostly new business, but in SaaS a large share of revenue is decided after the first contract is signed. Renewal, expansion and contraction decisions come up every month across the customer base, and each one has a number attached.

The retention data shows why this matters. SaaS Capital's 2025 benchmarks for private B2B SaaS put median net revenue retention at 102% for companies with $25,000 to $50,000 annual contract values, ranging from 97% in the lowest quartile to 111% in the top. The same research finds that higher retention correlates with higher contract values. The 2025 SaaS Benchmarks Report from Growth Unhinged and High Alpha, drawn from more than 800 private companies, found that firms combining high retention with a short CAC payback grew at 71% a year, against 10% for those with low retention and long payback.

The buyer side is shifting too. Gartner's survey of 632 B2B buyers, published in June 2025, found 61% prefer to buy without a sales rep, 73% avoid suppliers that send irrelevant outreach, and 69% see inconsistencies between what a vendor's website says and what its sellers tell them. Gartner's next survey, released in March 2026, put the first figure at [67%](https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience). For a SaaS company, that argues against using your first agent to generate more outbound and in favor of using it to get each customer conversation better prepared.

| Industry lens | B2B SaaS |
| --- | --- |
| Where the commercial line sits | New business, but more so renewals, expansion and the discounts attached to both |
| The store | CRM, subscription billing, product analytics, help desk |
| What joins the context layer early | Product usage: seats active, features adopted, usage against plan limits |
| Outcome lag | Weeks for expansion offers; one contract term for renewals |
| Who defends the decision | Head of customer success, revenue leader, finance on discounts |
| The sector's wall | Content customers store inside the product, held as a processor |
| Regulatory pressure | No sector regulator, but data processing agreements and, in the EU, the Data Act's switching rules |

## The build order, stage by stage

The sequence is the one set out in [Part 1](https://lowob.com/research/the-rfp-nobody-can-answer-yet/). In SaaS, what changes is what goes into each stage and the risk that comes with it.

| Stage | What it means in SaaS | The main risk |
| --- | --- | --- |
| Gateway 0 | An owner in revenue operations, the suite of record, and one CRM that customer success also updates | Customer success running its own tool, so renewal context never reaches the CRM |
| Tooling | Assistant seats for account executives, customer success managers and renewal owners | Seats for the whole company before the commercial team uses them |
| Context | CRM, email, calendar and call notes, plus product usage aggregates and billing status | Piping raw product data into the assistant instead of agreed usage measures |
| Record | Renewal decisions, expansion offers and discounts, each with reason, owner and expected outcome | Recording only the discount, with no reason given |
| Reasoning | A first agent that drafts renewal and account review briefs into a queue | An agent that emails customers when a usage threshold trips |
| Gateway 1 | A named person approves every message the agent drafts | Confusing approved lifecycle templates with agent-written outreach |
| Gateway 2 | Annual recurring revenue at stake on every recorded decision, with outcomes written back | Measuring briefs produced rather than revenue retained |
| Gateway 3 | The record extends to product and finance: pricing, packaging, roadmap commitments | Sales promises in the record treated as roadmap decisions |

Two of these stages are worth a closer look.

**Gateway 0 is an easy place for a SaaS build to fail quietly.** Many SaaS firms split the customer record between a CRM owned by sales and a customer success platform owned by another team, so renewal risk, health scores and save plays live in a system the commercial build never sees. [Part 3](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/) sets out the three decisions, and in SaaS the CRM decision usually means agreeing which system holds the renewal record of truth.

**Context is where the sector differs most.** Product usage is the signal other sectors lack. A drop in active seats, a feature that never got adopted, or a customer running against its plan limit tells an account team more than any email thread. What matters is that you bring it in as agreed measures, defined once, and not as raw event streams, because a context layer that exposes every click invites the assistant to make up its own definition of "healthy". [Part 5](https://lowob.com/research/the-context-layer-followed-through-one-account/) follows one account through the context layer, and the SaaS version simply adds a usage panel to it.

> In SaaS the richest context is what customers do inside the product, and the most dangerous is what they keep there.

## The wall: telemetry, yes; customer content, no

Every sector in this series has context that must never be connected, and in SaaS it sits inside the product itself.

A SaaS vendor holds two kinds of data about each customer. The first is data about how the customer uses the service, such as logins, seat counts, features used, storage consumed and support volume. The vendor generates it and generally decides how to use it, within its contract and privacy notice. The second is the content the customer puts into the product, which means its records, documents, tickets and often personal data about its own clients and staff. For most SaaS vendors that content is processed on the customer's behalf.

The UK Information Commissioner's Office is clear about what that means. A processing contract must require the processor to handle personal data only on the controller's documented instructions. If a processor goes beyond those instructions and decides for itself the purpose and means of processing, it is treated as a controller for that processing and takes on a controller's liability. An account team that reads a customer's stored data to spot an upsell is, in this framing, using that data for the vendor's own purposes.

The practical rule for the build:

- **Connect usage aggregates.** Active seats, feature adoption and usage against plan, defined once and refreshed on a schedule.
- **Connect support metadata and leave support content out.** Ticket counts, categories and resolution times are context. Ticket bodies often contain the customer's own data and should be summarized into fields by the support team, or left out.
- **Never connect tenant content.** The commercial assistant should have no path to what customers store in the product, whatever the technical permissions allow.

Regulation in the EU raises the stakes on the renewal record. The EU Data Act's switching rules have applied since September 12, 2025 and generally cover SaaS, including productivity suites and CRM platforms. The notice a customer has to give can't be longer than two months, providers then have 30 days to support the move [unless they can justify that it's technically unfeasible](https://www.faegredrinker.com/en/insights/publications/2025/8/the-eu-data-act-data-switching-rights-for-eu-customers), and switching and egress charges must be eliminated from January 12, 2027. [Proposed amendments](https://www.gtlaw.com/en/insights/2026/7/eu-digital-omnibus-package-proposes-amendments-to-data-act) would ease the rules for smaller providers and heavily adapted services under contracts signed on or before September 12, 2025, but they were still being negotiated in July 2026. So the cost of leaving is falling, and as it does, a record of why customers renewed, contracted or left becomes more valuable, because the firm can no longer rely on friction to hold the base.

## The record and the first agent

In SaaS, the first thing to record is the renewal and expansion decision, along with the discount attached to it. Each entry carries the same fields as anywhere else in this series, which are the decision, the reason, the owner, the status, the expected outcome and the date to check. The expected outcome has a natural unit here, which is annual recurring revenue retained or added.

These decisions pass the test in [Where judgment arrives first](https://lowob.com/research/where-judgment-arrives-first/). They are frequent across a customer base, similar from one account to the next, graded at the next renewal or within weeks for an expansion offer, and defended by a revenue leader and, on discounts, by finance. [Part 9](https://lowob.com/research/the-commercial-decisions-worth-recording/) lists the commercial decisions worth recording in general; in SaaS the three to start with are:

1. **Renewal terms**, including any price hold or multi-year discount, with the reason.
2. **Expansion offers**: which accounts were offered more seats or a higher tier, and why now.
3. **Save decisions**: what was offered to an account at risk, and whether it stayed.

The first agent drafts a renewal brief 90 days before each contract ends. It reads the CRM, the billing status, the usage measures and the record of past decisions on the account, and puts the brief in a queue for the customer success manager. It doesn't email the customer. That's deliberately unglamorous, and [Part 7](https://lowob.com/research/the-first-ai-agent-should-be-boring/) explains why.

The 90 days are there to leave you room. If a contract asks for 60 days' notice, a brief at 90 gives you about 30 days to read it, decide on an offer and record the reason before the customer has to choose. Where the notice period is longer, start the brief earlier by the same amount, because a renewal brief that lands after the notice date can only explain a decision that's already been made.

The store will need work first. Validity's 2026 survey of 500 marketers, as reported by MarTech, found only 21% considered their CRM data very well prepared for the AI tools they use or plan to use, and 62% said poor CRM data had probably or definitely cost their organization revenue. The same survey found 45% already use agentic AI that can act without human review. In SaaS, the combination to avoid is an agent acting on usage thresholds and a CRM nobody fully trusts.

Composite example: a vertical SaaS company walls off the product

- **Decision:** Connect product usage aggregates and support metadata to the commercial context layer; exclude ticket bodies and all customer-stored content.
- **Reason and owner:** The firm processes its customers' client records under data processing agreements, and the head of revenue operations could not show that commercial use fell within the customer's instructions. Owned by the head of revenue operations, signed off by the data protection lead.
- **What changed:** Renewal briefs now show seat trends, feature adoption and ticket volume. The discount field also became mandatory on every renewal record.

Illustrative: a made-up vertical SaaS company of around 120 people, and not a client case.

## The gateways in SaaS

**Gateway 1: nothing sends without a person.** SaaS companies already send a great deal of automated email, like onboarding sequences, usage nudges and renewal reminders. Those are templates a person approved once, and an agent-written message is different because its content changes every time. The rule **lowob** uses is simple. A template approved by a named owner can run on a trigger, while anything an agent composes for a specific account goes to a named approver before it leaves. [Part 8](https://lowob.com/research/nothing-sends-without-a-person/) covers the gate, and [Approval rate measures fatigue too](https://lowob.com/research/approval-rate-measures-fatigue-too/) covers what happens when a renewal team approves hundreds of drafts a week.

**Gateway 2: a dollar figure on every decision.** SaaS has the easiest version of this gateway, because every renewal and expansion already carries a contract value. What you have to keep up is writing the outcome back to the decision that caused it. A price hold granted to keep an account should show, a year later, whether the account renewed at the expected value. Over a few quarters the record shows which save offers work and which only defer churn.

**Gateway 3: commercial is ready to share its brain.** In SaaS the next functions are usually product and finance. Product wants to know which missing features lost deals, and finance wants to know which discounts held. The risk is that a commitment a seller made in a renewal call enters the record looking like a roadmap decision. Before you extend the record to product, give decisions a status that separates "promised to a customer" from "agreed by product".

## What lowob would do

- **Bring usage in early, as agreed measures.** Product usage is the strongest commercial signal in SaaS, and raw event streams invite the assistant to define health on its own.
- **Start with renewals and expansion.** Retention is closely tied to growth for private SaaS firms, and these decisions carry their own contract value.
- **Wall off what customers store in the product.** The vendor processes it on the customer's instructions; commercial use breaks that line.
- **Separate templates from agent drafts.** Approved lifecycle templates can run on triggers; agent-written messages go through a person.

### Before a SaaS team switches on its first agent

- One system named as the renewal record of truth, used by sales and customer success
- Five to ten usage measures defined once and agreed with product
- A written rule that no customer-stored content reaches the commercial context layer
- Renewal, expansion and save decisions recorded with reason, owner and ARR at stake
- A named approver for every agent-drafted message

## Common questions

### How should a B2B SaaS company use AI agents in customer success?

Start with an agent that drafts renewal and account review briefs from the CRM, billing status, usage measures and past decisions, and puts them in a queue for the customer success manager. Keep it away from sending messages until approval and outcome tracking are in place.

### Can a SaaS company use customer product data for sales?

Usage metadata such as seat counts and feature adoption is generally the vendor's own operational data, within its contracts and privacy notice. Content customers store in the product is usually processed on their instructions, and using it for the vendor's own sales purposes risks breaching the data processing agreement.

### What is a good net revenue retention rate for B2B SaaS?

SaaS Capital's 2025 data for private B2B SaaS puts the median at 102% for companies with $25,000 to $50,000 annual contract values, ranging from 97% in the bottom quartile to 111% in the top. Retention tends to rise with contract value.

### Does the EU Data Act apply to SaaS companies?

Generally yes. Its switching rules have applied since September 12, 2025 and cover data processing services, which [Cooley reads as including SaaS](https://www.cooley.com/news/insight/2025/2025-09-08-paas-iaas-or-saas-be-aware-new-switching-rules-will-become-applicable-in-eu) such as CRM platforms and productivity suites. [Greenberg Traurig notes](https://www.gtlaw.com/en/insights/2026/7/eu-digital-omnibus-package-proposes-amendments-to-data-act) that some SaaS products may fall outside, so check yours with counsel. Where the rules apply, customers can switch on a maximum of two months' notice, and switching charges must be eliminated from January 12, 2027.

## Sources and notes

- [Gartner, 61% of B2B buyers prefer a rep-free buying experience](https://gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience), June 25, 2025. Survey of 632 B2B buyers fielded August to September 2024; analyst firm research.
- [SaaS Capital, SaaS retention benchmarks for private B2B companies](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/), 2025. Survey of private SaaS companies; SaaS Capital is a lender to SaaS firms, and medians vary by contract-value band.
- [Growth Unhinged and High Alpha, 2025 SaaS Benchmarks Report](https://www.growthunhinged.com/p/2025-saas-benchmarks-report), November 12, 2025. More than 800 self-selected respondents, mostly US firms at $5M to $20M ARR; High Alpha is a venture firm.
- [ICO, what needs to be included in a controller-processor contract](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/contracts-and-liabilities-between-controllers-and-processors-multi/what-needs-to-be-included-in-the-contract/). UK regulator guidance under UK GDPR; EU GDPR Article 28 is materially similar, but check your own contracts.
- [Cooley, new switching rules under the EU Data Act](https://www.cooley.com/news/insight/2025/2025-09-08-paas-iaas-or-saas-be-aware-new-switching-rules-will-become-applicable-in-eu), September 8, 2025. Law firm summary. It isn't legal advice.
- Validity, State of CRM Data 2026, as reported by [MarTech](https://martech.org/marketers-know-ai-is-using-bad-data-to-make-decisions/). Vendor-run survey of 500 marketers, July 2026; full report requires registration.
- The stage table is **lowob**'s framework, and the example company is made up.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Build Order for B2B SaaS. **lowob**. Published October 8, 2026, updated December 23, 2026. [https://lowob.com/research/the-build-order-for-b2b-saas/](https://lowob.com/research/the-build-order-for-b2b-saas/)

BibTeX

```
@online{lowob2026thebuildorderforb2bsaas,
  author  = {{lowob RESEARCH}},
  title   = {The Build Order for B2B SaaS},
  organization = {lowob},
  date    = {2026-10-08},
  urldate = {2026-10-08},
  url     = {https://lowob.com/research/the-build-order-for-b2b-saas/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how to time a renewal brief against the notice period, and corrected a line that overstated how ready most SaaS CRMs are.
- December 23, 2026: Clarified how the EU Data Act's switching rules apply to SaaS, added Gartner's March 2026 figure, and made clear that the example company is made up.
- Oct 8, 2026: First published.

## Next move

List the ten renewals due in the next quarter. For each, can someone say in one line why the last discount was given? If not, start the record there, before any agent reads a single usage chart.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
