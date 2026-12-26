# Built to Be Kept Without Us

Source: https://lowob.com/research/built-to-be-kept-without-us/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-02
Updated: 2026-12-23
Function: Strategy

> Summary: Keep the records and accounts in your name, export everything with its history, and have someone else run it for a week. How to avoid lock-in.

To avoid lock-in with a decision record system, keep the records, sources and accounts in your own name, make sure everything exports with its history in a format you can read without the original tools, and have someone else run it for a week from the documentation. If it can't keep working after the people who installed it leave, it has the same flaw it was built to fix. The law helps with part of this. The EU Data Act bans cloud switching charges from January 12, 2027, and the UK's competition authority found that egress fees and interoperability barriers limit customer choice. Those rules help you leave a vendor, but they don't make a record readable without the people who built it, which is the harder test.

![Steps: Own it outright. The organization should own the records, sources and accounts.; Test the exit early. Export the record and have someone else run a week of routines from the documentation alone.; Hand over the reasoning. Every engagement should end with a pack of the builder's own reasoning; Budget for maintenance. A record without a weekly, quarterly and annual rhythm depreciates and starts to mislead.](https://lowob.com/assets/research/visuals/built-to-be-kept-without-us-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

A lot of enterprise software and advisory work is built to be needed. The vendor holds the data, the model and the definitions, the consultant holds the context, and that makes leaving expensive.

A judgment record argues for the opposite. Its whole value is that reasoning survives the people who produced it, and that has to include the people who built the system. If the record only makes sense while a particular vendor, team or advisor is around to interpret it, you're still depending on them, however good the documentation is.

## Lock-in is now a regulatory concern

Switching costs used to be treated as a commercial matter between buyer and supplier, and that has changed in two large markets.

In the EU, the Data Act's switching rules have applied since September 12, 2025 to infrastructure, platform and software-as-a-service providers serving EU customers. Contracts must let a customer start switching on no more than two months' notice, the switch must normally be completed within 30 days, the contract must specify which data and digital assets can be exported, and providers must support the customer's exit strategy. Switching charges have been limited to cost since January 2024 and are prohibited outright from January 12, 2027.

In the UK, the Competition and Markets Authority's 2025 cloud market investigation found that data egress fees and interoperability barriers limit customer choice by making switching and multi-cloud use harder. In March 2026 it announced a package of further actions, including a strategic market status investigation into Microsoft's business software ecosystem.

These rules deal with one kind of lock-in, which is the cost of moving data, and a judgment record has a second kind. You can export the data in full and it's still useless if nobody can read the reasoning, run the routines or tell which views are current. That's the lock-in an installer controls, and no regulation removes it.

## What "kept without us" requires

**Ownership.** The organization owns the records, the sources and the accounts, which means actual ownership and not a license to view them.

**Portability.** Everything can be exported, with history, supersession links and outcomes, in a documented format that can be read without the original tools.

**Operability.** The routines that keep the record alive (capture, conflict adjudication, the falsifier sweep) are documented and can be run by the organization's own people.

**A handover at the end.** Every engagement closes with a handover pack of the builder's own reasoning: what was recommended, what was rejected and why, what to watch, and the graveyard of approaches tried and dropped during the engagement.

| Requirement | What it means | How to test it | Failure it prevents |
| --- | --- | --- | --- |
| Ownership | Records, sources and accounts held by the organization | Check whose name each account and storage location is in | Access withdrawn at cancellation |
| Portability | Full export with history, supersession links and outcomes | Export everything and open it without the original tools | Data that moves but cannot be read |
| Operability | Routines documented for the organization's own people | Someone else runs a week of routines from the documents alone | Only the builder can keep it alive |
| Handover pack | The builder's reasoning, including rejected options | Ask a new hire to explain a past decision from the pack | The next team repeats dropped approaches |

Software already has a precedent for the portability test. Michael Nygard's 2011 proposal for architecture decision records kept each decision as a short text file in the project's own repository, with its context, status and consequences. Superseded records stay, marked with what replaced them, and numbers are never reused. Plain files in the client's own store are about as portable as a record can be. The piece [Supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/) applies the same rule to judgment records, and the explainer on [what a decision record is](https://lowob.com/research/what-is-a-decision-record/) sets out the fields.

## The honest caveat: a static record depreciates

Ownership is necessary, but it isn't enough, because a judgment record that nobody maintains loses value. Precedents age and conditions change. Views that were current get superseded in the world but not in the record, and an unmaintained record starts to mislead the people reading it.

So say it plainly, in the same breath as handing it over, that they own this and it depreciates unless someone keeps it current. Then give the organization what it needs to do that itself, which is a maintenance rhythm small enough to survive: a weekly decision review, a quarterly falsifier sweep and an annual read of what keeps going wrong.

| Rhythm | What happens | What it catches |
| --- | --- | --- |
| Weekly decision review | New decisions captured; open ones checked for owner and status | Decisions made but never recorded |
| Quarterly falsifier sweep | Each live view checked against what would have proved it wrong | Views the world has superseded |
| Annual read | Patterns across the year's outcomes and dropped approaches | The mistakes the organization keeps repeating |

There's an estimate of a related cost. Panopto's 2018 survey of 1,000 workers estimated that 42% of institutional knowledge is unique to the individual in the role, and that knowledge workers lost 5.3 hours a week waiting for or recreating information. A record that isn't maintained drifts back toward that state, one stale entry at a time. Where AI agents draw on the record as [decision precedent](https://lowob.com/research/what-is-decision-precedent-in-ai/), a stale entry is worse than a missing one, because it gets retrieved and trusted.

## The standard lowob holds itself to

At **lowob** the client owns the records, the sources and the accounts, and can export everything with its history at any time. Every engagement ends with a handover pack of the firm's own reasoning, and cancellation never holds a client's memory hostage. When the record is handed over, the firm says clearly that it's a depreciating asset without maintenance, and shows how to maintain it.

Handing over the memory does give up one reason to be rehired, and that's deliberate.

## The bet

The bet is that organizations go back to the people and products that left them better off. Right now more and more vendors can reach the same data through the same protocol with the same models, and in a market like that, trust earned this way may be the most durable advantage left.

The enterprise brain worth having is one that can show what it decided, why, what would have proved it wrong, and when it changed its mind, and that can still do it after everyone who built it has gone. The explainer on [what an enterprise brain is](https://lowob.com/research/company-brain/01-what-a-company-brain-is/) sets out the loop the record sits inside.

**In practice**

To find out whether your judgment record survives without its builders, export it and have someone else run a week of routines from the documentation alone. Put ownership, export and exit terms in every contract that touches decision records, and end every engagement with a handover pack of the builder's own reasoning. Tell clients, in writing, what maintenance the record needs to keep its value.

**What would prove this wrong:**

Evidence that clients consistently prefer, and get better outcomes from, judgment systems operated entirely by vendors, with no ownership or portability, over several years.

## What lowob would do

- **Own it outright.** The organization should own the records, sources and accounts. A license to view them isn't ownership.
- **Test the exit early.** Export the record and have someone else run a week of routines from the documentation alone.
- **Hand over the reasoning.** Every engagement should end with a pack of the builder's own reasoning, including rejected approaches.
- **Budget for maintenance.** A record without a weekly, quarterly and annual rhythm depreciates and starts to mislead.

## Common questions

### How do I avoid vendor lock-in with a decision record or knowledge system?

Put ownership, export and exit terms in every contract that touches decision records, and make sure everything exports with its history in a documented format that can be read without the original tools.

### Does the EU Data Act stop SaaS lock-in?

It helps. Since September 2025, providers serving EU customers have had to support switching on no more than two months' notice, usually within 30 days, and switching charges are banned from January 12, 2027. The law moves your data, but it doesn't make the reasoning readable.

### What should a consultant hand over at the end of an engagement?

A handover pack of their own reasoning: what was recommended, what was rejected and why, what to watch, and the approaches tried and dropped.

### Does a judgment record keep its value once it is handed over?

No. An unmaintained record depreciates and starts to mislead, so it needs a maintenance rhythm such as a weekly decision review, a quarterly falsifier sweep and an annual review.

## Sources and notes

- [Latham & Watkins, EU Data Act: significant new switching requirements](https://www.lw.com/en/insights/2025/08/EU-Data-Act-Significant-New-Switching-Requirements-Due-to-Take-Effect-for-Data-Processing-Services), August 2025. Law firm summary of Regulation (EU) 2023/2854; not legal advice for any specific contract.
- [UK Competition and Markets Authority, CMA announces package of actions on business software and cloud services](https://www.gov.uk/government/news/cma-announces-package-of-actions-on-business-software-and-cloud-services), March 31, 2026. Regulator press release; UK market, focused on large cloud providers.
- [Michael Nygard, Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions), November 15, 2011. Practitioner essay for software teams.
- [HR Dive, Inefficient knowledge sharing costs large US businesses $47M a year](https://www.hrdive.com/news/inefficient-knowledge-sharing-costs-large-us-businesses-47m-a-year/527892/), July 18, 2018. Reports a Panopto survey of 1,000 workers; vendor research, older.
- The requirements table and maintenance rhythm are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Built to Be Kept Without Us. **lowob**. Published October 2, 2026, updated December 23, 2026. [https://lowob.com/research/built-to-be-kept-without-us/](https://lowob.com/research/built-to-be-kept-without-us/)

BibTeX

```
@online{lowob2026builttobekeptwithoutus,
  author  = {{lowob RESEARCH}},
  title   = {Built to Be Kept Without Us},
  organization = {lowob},
  date    = {2026-10-02},
  urldate = {2026-10-02},
  url     = {https://lowob.com/research/built-to-be-kept-without-us/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Rewrote the opening to answer how to avoid lock-in, and removed an unsupported description of how regulators view switching barriers.
- Oct 2, 2026: First published.

## Next move

You can test a record by exporting it and having someone else run a week of routines from the documentation alone. Note every point where they had to ask the builder, and write those answers into the documentation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
