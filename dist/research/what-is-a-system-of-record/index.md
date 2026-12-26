# What Is a System of Record?

Source: https://lowob.com/research/what-is-a-system-of-record/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-12
Updated: 2026-12-23
Function: Strategy

> Summary: A system of record is the one system a firm treats as authoritative for a type of data, such as the CRM for pipeline. Why each needs an owner and where AI fits.

A system of record is the one system a business treats as authoritative for a given type of data, such as the CRM for accounts and opportunities or the finance system for invoices. When two systems disagree, the system of record wins. It stores what's true now, but it rarely stores why a decision was made, and that's the gap AI agents expose.

## What a system of record means

The term describes a role, so any product can play it. TechTarget defines it as an information storage and retrieval system that holds valuable data about an organizational system or process. Its key condition is that, "to ensure data integrity and validity, there must be only one SOR for a given piece of information."

Most firms already have several systems of record and just haven't named them. The trouble starts when a second copy of the same data gets treated as equally true.

| Data type | Typical system of record | Common rival copy |
| --- | --- | --- |
| Accounts and contacts | CRM | Marketing automation, personal spreadsheets |
| Opportunities and pipeline | CRM | Forecast spreadsheet |
| Invoices and booked revenue | Finance or ERP system | CRM "closed won" amount |
| Signed contract terms | Contract repository or e-signature tool | Email attachments |
| Prices and discount rules | Price book in the CRM or quoting tool | Old proposal documents |
| People and roles | HR system | Directory, org chart slides |

The idea has a long history in enterprise IT. In 2011, Geoffrey Moore's white paper for AIIM described systems of record as the "tools, repositories, and systems upon which organizations have built their business processes". The newer systems of engagement, such as collaboration tools, "overlay and complement" them. Gartner's pace-layered model, set out by Yvonne Genovese in 2012, adds a reason for caution: because systems of record are "regulated or foundational to running an organization, changes will be carefully controlled".

## Why it matters for a commercial team

The first cost of not naming your system of record is argument. A board pack shows one revenue figure from the CRM and another from finance, and the meeting gets spent reconciling them when it should be spent deciding. If you name which system wins and who owns it, most of these disputes end.

The second cost shows up with AI. An agent preparing a renewal brief reads from several systems, and if nobody has named the authoritative source for contract value, it uses whichever copy it reaches first. The output looks confident and may be wrong. The same goes for writing. An agent that updates a field should update it in the system of record, through its own identity and permissions, because a change made in a side copy leaves the record wrong.

The third point is about what a system of record doesn't hold. It stores the current value of a field, and it rarely stores the reasoning behind a change. Standard Salesforce field history tracking covers 20 fields per object, with 18 months visible in the interface and up to 24 months through the API. Field Audit Trail raises the limit to 200 fields per object and longer retention. Even then, the history shows that a discount changed from 10% to 25%, but it doesn't show who argued for it, why, or what renewal price was expected.

In **lowob**'s model that's a separate layer. The system of record holds the current state, while a [decision record](https://lowob.com/research/what-is-a-decision-record/) holds the reason, owner, status and expected outcome, and an agent needs to read both.

## How to map yours in a week

1. **List the disputed data.** Write down the ten data types your commercial team argues about most, such as pipeline value, contract end dates and discount levels.
2. **Name one system and one owner for each.** The owner decides definitions and fixes errors, and everyone else reads.
3. **Mark every other copy.** Each rival copy either gets synced from the system of record or gets retired. A spreadsheet that people edit by hand is a rival to the record.
4. **Set agent rules.** For each system of record, decide whether agents may read it, draft changes to it, or write to it, and at which autonomy level. **lowob** would start at level 1 (draft) for writes.
5. **Add the missing record.** No system of record holds the reasons for commercial decisions by default, so decide where those will live.

## What lowob would do

- **One type of data, one authoritative system.** Two equally trusted copies of the same number are the root of most reporting disputes.
- **Name an owner as well as a tool.** Without an owner, a system of record drifts.
- **Agents should read from and write to the system of record.** If they work from side copies, you'll get wrong answers that sound confident.
- **State is not reasoning.** Field history shows you what changed, and a decision record shows you why.

## Common questions

### What is an example of a system of record?

The usual example is a CRM, which is the system of record for accounts, contacts and opportunities. A finance or ERP system plays the same role for invoices and booked revenue.

### What is the difference between a system of record and a system of engagement?

A system of record is the authoritative store for a type of data. A system of engagement, such as a collaboration or messaging tool, sits on top of it and helps people work with that data.

### Can a company have more than one system of record?

Yes. Most have several, one for each type of data, and the rule is one authoritative system per data type. Having one system for everything rarely works.

### Is a data warehouse a system of record?

Usually not, since a warehouse holds copies drawn from systems of record for analysis. It only becomes authoritative for data created there, such as derived metrics.

## Sources and notes

- [TechTarget, What is a system of record (SOR)?](https://www.techtarget.com/whatis/definition/system-of-record-SOR), last updated November 2022. Reference definition; no named author.
- [AIIM, New Geoffrey Moore white paper on the future of enterprise IT](https://info.aiim.org/aiim-blog/newaiimo/2011/01/19/new-geoffrey-moore-white-paper-on-future-of-enterprise-it), January 19, 2011. Industry association summary of Moore's paper on systems of record and engagement.
- [Yvonne Genovese, Accelerating Innovation by Adopting a Pace-Layered Application Strategy](https://analytics.erp.ufl.edu/pace-layering.pdf), Gartner, January 9, 2012. Analyst note, copy hosted by the University of Florida.
- [Salesforce Trailhead, Get Started with Field Audit Trail](https://trailhead.salesforce.com/content/learn/modules/field-audit-trail-basics/get-started-with-field-audit-trail), undated. Vendor training documentation; limits may change by edition.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a System of Record?. **lowob**. Published September 12, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-a-system-of-record/](https://lowob.com/research/what-is-a-system-of-record/)

BibTeX

```
@online{lowob2026whatisasystemofrecord,
  author  = {{lowob RESEARCH}},
  title   = {What Is a System of Record?},
  organization = {lowob},
  date    = {2026-09-12},
  urldate = {2026-09-12},
  url     = {https://lowob.com/research/what-is-a-system-of-record/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Reworded the starting level for agents as lowob's advice, since no source showed what most firms do.
- Sep 12, 2026: First published.

## Next move

Ask finance and sales separately for last quarter's revenue figure. If the numbers differ, write down which system each one came from, then name the one that wins and the person who owns it.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
