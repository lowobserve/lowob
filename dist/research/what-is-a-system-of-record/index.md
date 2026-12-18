# What Is a System of Record?

Source: https://lowob.com/research/what-is-a-system-of-record/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-12
Updated: 2026-12-08
Function: Strategy

> Summary: A system of record is the one system a firm treats as authoritative for a type of data, such as the CRM for pipeline. Why each needs an owner and where AI fits.

*[The Build Order](https://lowob.com/research/#the-build-order) · The context layer*

<section id="answer">

A system of record is the one system a business treats as authoritative for a given type of data, such as the CRM for accounts and opportunities or the finance system for invoices. When two systems disagree, the system of record wins. It stores what is true now. It rarely stores why a decision was made, and that is the gap AI agents expose.

</section>

## What a system of record means

The term describes a role. Any product can play it. TechTarget's definition is an information storage and retrieval system that holds valuable data about an organizational system or process. Its key condition is that, "to ensure data integrity and validity, there must be only one SOR for a given piece of information."

Most firms already have several systems of record without having named them. Trouble starts when a second copy of the same data is treated as equally true.

| Data type | Typical system of record | Common rival copy |
|---|---|---|
| Accounts and contacts | CRM | Marketing automation, personal spreadsheets |
| Opportunities and pipeline | CRM | Forecast spreadsheet |
| Invoices and booked revenue | Finance or ERP system | CRM "closed won" amount |
| Signed contract terms | Contract repository or e-signature tool | Email attachments |
| Prices and discount rules | Price book in the CRM or quoting tool | Old proposal documents |
| People and roles | HR system | Directory, org chart slides |

The idea has a long history in enterprise IT. In 2011, Geoffrey Moore's white paper for AIIM described systems of record as the "tools, repositories, and systems upon which organizations have built their business processes". The newer systems of engagement, such as collaboration tools, "overlay and complement" them. Gartner's pace-layered model, set out by Yvonne Genovese in 2012, adds a reason for caution: because systems of record are "regulated or foundational to running an organization, changes will be carefully controlled".

## Why it matters for a commercial team

The first cost of an unnamed system of record is argument. A board pack shows one revenue figure from the CRM and another from finance, and the meeting is spent reconciling rather than deciding. Naming which system wins, and who owns it, ends most of these disputes.

The second cost arrives with AI. An agent preparing a renewal brief reads from several systems. If nobody has named the authoritative source for contract value, the agent uses whichever copy it reaches first. The output looks confident and may be wrong. The same applies to writing: an agent that updates a field should update it in the system of record, through its own identity and permissions. A side copy breaks the record.

The third point is about what a system of record does not hold. It stores the current value of a field. It rarely stores the reasoning behind a change. Standard Salesforce field history tracking covers 20 fields per object, with 18 months visible in the interface and up to 24 months through the API. Field Audit Trail raises the limit to 200 fields per object and longer retention. Even then, the history shows that a discount changed from 10% to 25%. It does not show who argued for it, why, or what renewal price was expected.

In **lowob**'s model that is a separate layer. The CRM is memory. A brain needs reasons too. The system of record holds state; a decision record holds the reason, owner, status and expected outcome. Agents need both.

## How to map yours in a week

1. **List the disputed data.** Write down the ten data types the commercial team argues about most, such as pipeline value, contract end dates and discount levels.
2. **Name one system and one owner for each.** The owner decides definitions and fixes errors. Everyone else reads.
3. **Mark every other copy.** Each rival copy is either synced from the system of record or retired. A spreadsheet that people edit by hand is a rival to the record.
4. **Set agent rules.** For each system of record, decide whether agents may read it, draft changes to it, or write to it, and at which autonomy level. Most firms start at level 1 (draft) for writes.
5. **Add the missing record.** Decide where the reasons for commercial decisions will live, since no system of record holds them by default.

## What **lowob** would do

- **One type of data, one authoritative system.** Two equally trusted copies of the same number are the root of most reporting disputes.
- **Name an owner as well as a tool.** A system of record without an owner drifts.
- **Agents should read from and write to the system of record.** Side copies give agents confident wrong answers.
- **State is not reasoning.** Field history shows what changed; a decision record shows why.

## Common questions

### What is an example of a system of record?

A CRM is the usual system of record for accounts, contacts and opportunities. A finance or ERP system is the usual system of record for invoices and booked revenue.

### What is the difference between a system of record and a system of engagement?

A system of record is the authoritative store for a type of data. A system of engagement, such as a collaboration or messaging tool, sits on top of it to help people work with that data.

### Can a company have more than one system of record?

Yes. Most have several, one for each type of data. The rule is one authoritative system per data type. One system for everything rarely works.

### Is a data warehouse a system of record?

Usually not. A warehouse holds copies drawn from systems of record for analysis. It becomes authoritative only for data created there, such as derived metrics.

## Sources and notes

- [TechTarget, What is a system of record (SOR)?](https://www.techtarget.com/whatis/definition/system-of-record-SOR), last updated November 2022. Reference definition; no named author.
- [AIIM, New Geoffrey Moore white paper on the future of enterprise IT](https://info.aiim.org/aiim-blog/newaiimo/2011/01/19/new-geoffrey-moore-white-paper-on-future-of-enterprise-it), January 19, 2011. Industry association summary of Moore's paper on systems of record and engagement.
- [Yvonne Genovese, Accelerating Innovation by Adopting a Pace-Layered Application Strategy](https://analytics.erp.ufl.edu/pace-layering.pdf), Gartner, January 9, 2012. Analyst note, copy hosted by the University of Florida.
- [Salesforce Trailhead, Get Started with Field Audit Trail](https://trailhead.salesforce.com/content/learn/modules/field-audit-trail-basics/get-started-with-field-audit-trail), undated. Vendor training documentation; limits may change by edition.

## Changelog

- Sep 12, 2026: First published.

## Related research

- [Your CRM Is the Company's Memory](https://lowob.com/research/company-brain/12-clean-data/)
- [What Is a Decision Record?](https://lowob.com/research/what-is-a-decision-record/)
- [What Is CRM Data Hygiene?](https://lowob.com/research/what-is-crm-data-hygiene/)
- [CRM vs CDP vs Data Warehouse: Which Holds What](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/)

## Next move

Ask finance and sales for last quarter's revenue figure separately. If the numbers differ, write down which system each came from, and name the one that wins and the person who owns it.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
