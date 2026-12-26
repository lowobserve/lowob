# Business Decision Records vs Architecture Decision Records

Source: https://lowob.com/research/business-decision-records-vs-architecture-decision-records/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Strategy

> Summary: Architecture decision records capture software design choices. Business decision records reuse the format and add an owner, expected outcome and falsifier.

An architecture decision record (ADR) captures one significant software design choice with its context, decision, status and consequences. A business decision record applies the same format to commercial and operating decisions, and adds one named owner, an expected outcome, a falsifier and a check date. In both, an accepted record is never edited, only superseded by a new one. What changes is the reader, the storage and the need to grade the outcome.

Both formats serve the record layer of the enterprise brain, the part of the loop a company has to write for itself, as argued in [The enterprise brain is a record, not a mind](https://lowob.com/research/company-brain/13-capturing-reasoning/). Engineering teams have been practicing it since 2011, while **lowob**'s view is that most commercial teams still haven't.

## What is an architecture decision record?

An ADR is a short document that records one architecturally significant decision, why it was made and what follows from it. Martin Fowler's reference entry, updated March 24, 2026, defines it as "a short document that captures and explains a single decision."

Michael Nygard's November 2011 post set the shape. The context describes "the forces at play" in value-neutral language. The decision is written in full sentences, "We will...". The consequences list everything that follows, and Nygard insisted that "all consequences should be listed here, not just the 'positive' ones." Records are numbered, stored with the code, and kept when reversed: "we will keep the old one around, but mark it as superseded."

MADR, an open-source template now at version 4.0.0 (September 17, 2024), adds decision drivers, considered options and a confirmation section. The UK government framework of November 4, 2025 asks for a title, date, status, context, decision, consequences, stakeholders consulted and links to supporting documents.

## What is a business decision record?

A business decision record is the same discipline applied to a commercial or operating decision, such as a discount, a pricing exception, a partner agreement or a hire. Its core fields are the decision, reason, owner, status, expected outcome, check date and falsifier.

The [decision record explainer](https://lowob.com/research/what-is-a-decision-record/) covers the concept and the [decision record template](https://lowob.com/research/decision-record-template/) gives every field. Where the two really differ is grading. A software architecture choice may take years to prove itself, and its consequences are often qualitative, but a renewal discount can show a result within a quarter. That makes it possible, and worth the effort, to write down in advance what would prove the decision wrong.

## What is the difference between a business decision record and an ADR?

The structure and the immutability rule are the same, while the subject, reader, storage and outcome tracking differ.

| Dimension | Architecture decision record | Business decision record |
| --- | --- | --- |
| Subject | One significant software design choice | One recurring commercial or operating decision |
| Origin | Nygard, November 2011 | Adapted from the ADR format |
| Typical author | Engineer or architect | Decision owner: sales, finance, operations or a founder |
| Core sections | Title, context, decision, status, consequences | Decision, reason, owner, status, expected outcome, check date, falsifier |
| Statuses | Proposed, accepted, deprecated or superseded | Proposed, accepted, superseded or closed |
| Change rule | Never reopened; superseded by a new record | Same |
| Outcome tracking | Rare; Fowler suggests noting what should prompt re-evaluation | Required: outcome written back on the check date |
| Where it lives | Markdown files in the code repository | CRM object, database table or shared sheet |
| Who reads it | Future developers and AI coding assistants | Sellers, managers, auditors and AI agents |
| Sensitivity | Usually internal technical detail | Often holds client terms; needs permissions |
| Volume | Every architecturally significant decision | The ten or so decision classes that recur and carry money |

## What carries over from ADRs unchanged?

Five conventions transfer directly, and they're worth checking for first in your business records. Each has a reason that holds outside engineering.

- **One decision per record.** Nygard argued that "small, modular documents have at least a chance at being updated." A meeting summary with six decisions in it is not a record of any of them.
- **Sequential numbering.** Numbers are never reused, so a reference to DR-0042 always means the same record.
- **A status.** Proposed, accepted and superseded separate the live answer from history. An AI agent reading a record needs this more than a person does, because it cannot tell from tone which document is current.
- **Supersede, never edit.** Fowler's rule is that an accepted record "should never be reopened or changed - instead it should be superseded." [Supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/) explains why the change and its reason are the most useful information a record holds.
- **Write it for a future reader.** Nygard framed each ADR as a conversation with a future developer. Business records are a conversation with a future seller, owner or auditor. The failure modes he named, "blind acceptance" and "blind reversal", are the same on the commercial side.

AWS's prescriptive guidance, published in March 2022, adds a goal business teams share: records "reduce recurring and time-consuming decision-making efforts." McKinsey's survey of 1,259 respondents (1,228 of them included in the results), published April 30, 2019, found managers spent 37% of their time on decisions and 61% said most of that time was used ineffectively. The figures are self-reported, and they cover all decision time, not only re-made decisions.

## What has to change for business decisions?

Four things have to change for business decisions: a gradable outcome, a named owner, storage outside a code repository, and permissions.

**A gradable outcome.** ADRs record consequences, but business records have to record a prediction as well. The falsifier names a measure, a threshold, a date and an observer, so that someone other than the author can say whether the decision worked. [The field that makes a record a judgment](https://lowob.com/research/the-field-that-makes-a-record-a-judgment/) sets out how to write one.

**A named owner.** An ADR is often the team's decision, but a business decision needs one accountable person, because the check date needs someone to turn up.

**Storage people already open.** Fowler notes that repository storage does not suit decisions covering a broader ecosystem, and that git can be hard for non-developers. Commercial records belong beside the CRM or in a structured table with fixed columns, so they can be grouped by decision class, segment and size.

**Permissions.** A discount record may contain a client's name and terms. Precedent can travel as a pattern, such as segment, size and discount band, without exposing another client's details to every reader or agent.

## Can one company use both?

Yes, one company can use both, with the two linked. Engineering decisions often follow business ones, in the way a product team's choice of billing system follows a pricing decision.

Give each record a decision class and link the ADR to the business record that motivated it. When the business decision is superseded, engineers can see which technical choices to re-examine. The [enterprise brain explainer](https://lowob.com/research/company-brain/01-what-a-company-brain-is/) describes the loop both records feed: store, wiring, record, reasoning and learning.

Here's an illustrative pair, with made-up details, to show how short they can be:

- **DR-0042 (business), accepted.** Move new customers from per-seat to usage pricing. Owner: head of sales. Reason: small teams stall on the seat minimum. Expected outcome: more small teams sign without a discount. Falsifier: finance finds that fewer than half of new small accounts chose usage pricing by June 30. Check date: June 30.
- **ADR-0017 (engineering), accepted.** Use a billing system that can meter usage. Context: DR-0042. Consequences: invoices vary each month, and metering has to be tested before launch.

If finance reports on June 30 that the falsifier was met and DR-0042 is superseded, the engineer looking at ADR-0017 can see straight away that its reason has gone. Without the link, the billing system would still look like a purely technical choice.

## What lowob would do

- **Same rules, different reader.** Keep one decision per record, number it and give it a status, and when it changes, supersede it without editing the old one.
- **Business records add a prediction.** An expected outcome, a falsifier and a check date are what make them gradable.
- **Store them where owners work.** A CRM object or structured table works, while a code repository hides them.
- **Link the two logs.** Technical decisions often follow business ones, and should say so.

## Common questions

### What is an architecture decision record (ADR)?

An architecture decision record (ADR) is a short document that captures one significant software architecture decision with its context, the decision, its status and its consequences. Michael Nygard proposed the format in November 2011. Records are numbered, stored with the code and never edited once accepted. A changed decision gets a new record that supersedes the old one, so the history survives.

### Can ADRs be used for business decisions?

Yes, the ADR format carries over well to business decisions, but they need some additions. Keep the one-decision rule, numbering, status and supersession. Then add one named owner, an expected outcome, a falsifier with a measure, threshold, date and observer, and a check date, and write the outcome back when it comes. Store the records where business owners work, and not in a code repository, which hides them.

### What is the difference between a decision record and meeting minutes?

Minutes record what was discussed, in order, often covering several topics. A decision record captures one decision with its reason, owner, status, expected outcome and check date, and links to the minutes as a source. When a decision changes, minutes aren't superseded but a decision record is, which is what lets a reader find the current answer.

### Who should own a business decision record?

One named person who is accountable for the decision, usually the person with authority to make it, such as the head of sales for a discount policy. Approvers and people consulted are recorded separately. A single owner matters because someone has to check the falsifier on the check date and write the outcome back.

## Sources and notes

- [Michael Nygard, Documenting Architecture Decisions](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions), Cognitect blog, November 15, 2011. Original ADR proposal for software projects.
- [Martin Fowler, Architecture Decision Record](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html), updated March 24, 2026. Practitioner reference; notes the idea is worth considering in other contexts.
- [MADR, Markdown Architectural Decision Records](https://adr.github.io/madr), version 4.0.0, September 17, 2024. Open-source template; architecture-focused.
- [GOV.UK, Architectural Decision Record framework](https://www.gov.uk/government/publications/architectural-decision-record-framework/architectural-decision-record-framework), DSIT, November 4, 2025. Public-sector standard.
- [AWS Prescriptive Guidance, Using architectural decision records](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/welcome.html), March 2022. Vendor guidance.
- [McKinsey, Decision making in the age of urgency](https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/decision-making-in-the-age-of-urgency), April 30, 2019. Self-reported online survey fielded February 2018.
- The business decision record fields and the comparison are **lowob**'s adaptation of the ADR format.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Business Decision Records vs Architecture Decision Records. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/business-decision-records-vs-architecture-decision-records/](https://lowob.com/research/business-decision-records-vs-architecture-decision-records/)

BibTeX

```
@online{lowob2026businessdecisionrecordsv,
  author  = {{lowob RESEARCH}},
  title   = {Business Decision Records vs Architecture Decision Records},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-11-16},
  url     = {https://lowob.com/research/business-decision-records-vs-architecture-decision-records/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added an illustrative pair of linked business and architecture decision records.
- December 23, 2026: Marked one statement about commercial teams as a view and removed an unsupported one about business records.
- Nov 16, 2026: First published.

## Next move

If your engineering team already writes ADRs, borrow their numbering and status rules for one commercial decision class this week, and add the expected outcome, falsifier and check date they usually leave out.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
