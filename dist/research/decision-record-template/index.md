# Decision Record Template: Fields, Example and How to Use It

Source: https://lowob.com/research/decision-record-template/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Strategy

> Summary: A copyable decision record template: every field to fill, a filled composite example, and the rules for status, the falsifier, the check date and supersession.

A decision record template is a fixed set of fields for writing down one decision: what was decided, why, who owns it, its status, the expected outcome, the date to check it and the falsifier that would prove it wrong. The one below has 18 fields, and 10 of them are required. Copy it into a spreadsheet or database and fill it in at the moment of decision. Once a record is accepted, the only things you add are its outcome and its new status on the check date. If the decision itself changes, leave the old record as it is and supersede it with a new one.

In **lowob**'s model of the enterprise brain, set out in [The enterprise brain is a record, not a mind](https://lowob.com/research/company-brain/13-capturing-reasoning/), this template is the record layer, and the brain itself is a loop of store, wiring, record, reasoning and learning. You can rent the connectors and models, but your company has to write its own record of what it decided and why, and this is the form to write it in.

## What is a decision record template?

It's a standard form for capturing one decision, so that whoever reads it later, a person or an AI agent, can see what was chosen, why, by whom, whether it's still current and whether it worked. The [decision record explainer](https://lowob.com/research/what-is-a-decision-record/) covers the concept, and this page is the working form.

Software teams have been using the pattern since 2011. Nygard's November 2011 post set out five sections and asked that the whole document be "one or two pages long", and Fowler's 2026 entry says to keep it "typically a single page". The UK Department for Science, Innovation and Technology's framework, published November 4, 2025, says each record should contain a title, date, status, context, decision, consequences, stakeholders consulted and links to supporting documents. A business decision needs all of that, plus the fields that let you grade it later.

## Which fields does a decision record need?

Ten fields are required on every material decision. Seven more are recommended once the habit holds, and the last one, the outcome, gets filled in on the check date. You can copy the table as it stands.

| # | Field | What to write | Required | Convention it comes from |
| --- | --- | --- | --- | --- |
| 1 | ID | A sequential number, such as DR-0042. Never reuse a number | Yes | Nygard 2011: records are "numbered sequentially and monotonically" |
| 2 | Title | A short noun phrase naming the decision | Recommended | Nygard 2011 |
| 3 | Question | What was being decided, in one line | Recommended | MADR 4.0: context and problem statement |
| 4 | Decision | One sentence, stated first, in the active voice | Yes | Nygard 2011: "We will..." |
| 5 | Reason and evidence | Why, in two or three sentences, with links to the sources | Yes | Fowler 2026: brief rationale and trade-offs |
| 6 | Alternatives considered | Each serious option rejected, and why | Recommended | MADR 4.0: considered options |
| 7 | Owner | One named person accountable for the decision | Yes | **lowob**: accountability needs a name |
| 8 | Approver and consulted | Who signed off; who was asked | Recommended | GOV.UK 2025: stakeholders consulted |
| 9 | Date decided (as-at) | When the organization took this view | Yes | GOV.UK 2025; Fowler 2021: record time |
| 10 | Effective from (as-of) | When the decision starts to apply, if different | Recommended | Fowler 2021: actual time |
| 11 | Status | Proposed, accepted, superseded or closed | Yes | Nygard 2011; Fowler 2026 |
| 12 | Decision class and tags | Fixed values, such as pricing, segment, size band | Recommended | **lowob**: lets records be grouped |
| 13 | Expected outcome | What should happen if the decision was right | Yes | **lowob**: the record must be gradable |
| 14 | Falsifier | Measure, threshold, date and observer that would prove it wrong | Yes | **lowob**: the field that makes a record a judgment |
| 15 | Check date | When the observer looks; put it in their calendar | Yes | Fowler 2026: changes that should prompt re-evaluation |
| 16 | Supersedes, with reason and trigger | The record this replaces; why; new evidence, correction or reinterpretation | Yes | Nygard 2011 and Fowler 2026: supersede, never edit |
| 17 | Sources | Links to the transcripts, documents and threads relied on | Recommended | **lowob**: keep the sources |
| 18 | Outcome and lesson | What happened, written back on the check date, and one line for next time | Blank at decision, required on the check date | **lowob**: outcome write-back |

If nothing is being replaced, write "none" in field 16, since a blank looks like someone forgot the link.

## What does a filled decision record look like?

Here's one pricing decision with every field filled in. It's a composite, put together from patterns that are common in mid-size B2B firms and not taken from any one company's records, and the figures are illustrative. Roles stand in for people here, but in your own record put a name in the owner field.

| Field | Composite example entry |
| --- | --- |
| ID | DR-0042 |
| Title | Mid-market renewal discount cap |
| Question | What is the most a seller can discount a mid-market renewal without finance approval? |
| Decision | We will cap mid-market renewal discounts at 10% without finance approval; above 10% needs the finance lead's sign-off |
| Reason and evidence | Discounts above 10% on renewals in the last two quarters did not lift renewal rates against those at 10% or below, and cost margin. Evidence: CRM renewal report, finance margin review |
| Alternatives considered | Keep the 15% cap (rejected: margin cost without retention gain); remove seller discretion entirely (rejected: slows routine renewals) |
| Owner | Head of sales |
| Approver and consulted | Finance lead approved; two account managers and revenue operations consulted |
| Date decided (as-at) | The approval date |
| Effective from (as-of) | First day of the next quarter |
| Status | Accepted |
| Decision class and tags | Pricing; renewal; mid-market; deal size band B |
| Expected outcome | Average renewal discount falls; gross renewal rate in the band holds |
| Falsifier | If gross renewal rate in the mid-market band falls more than 5 points below the prior two-quarter average over the next 30 renewals, the cap was wrong. Observer: revenue operations lead, from the CRM renewal report |
| Check date | After the 30th renewal or at quarter end, whichever comes later |
| Supersedes, with reason and trigger | DR-0017 (15% cap). Reason: margin review. Trigger: new evidence |
| Sources | Links to the renewal report snapshot, the margin review and the approval thread |
| Outcome and lesson | Blank until the check date; then the measured renewal rate, the status decision and one line for the next pricing call |

Because the falsifier counts renewals and not weeks, the check doesn't come around before there's enough evidence. The outcome stays blank at decision time.

## How do you write the falsifier?

A falsifier needs to name four things, which are a measure, a threshold, a date or case count, and the person who checks. "If it doesn't work out" has none of them, so there's no way to grade it.

The argument is in [The field that makes a record a judgment](https://lowob.com/research/the-field-that-makes-a-record-a-judgment/). In practice, ask each decision-maker to write their own falsifier before the discussion and then compare them. Two people who agree on the choice will often write different falsifiers, which shows they're making different bets. Fowler's 2026 entry points the same way from the engineering side, suggesting you record a confidence level and the changes in context that should prompt re-evaluation.

## How do you use the template day to day?

Fill it in at the moment of decision, keep it to one decision per record, and only change a decision by superseding its record. These six rules help keep the habit alive.

1. **One decision, one record.** Nygard scoped each record to one significant decision, noting in 2011 that "small, modular documents have at least a chance at being updated."
2. **Write before discussion closes.** If the reason and falsifier get written afterwards, they tend to fit whatever happened.
3. **Never edit an accepted record.** Create a new one, link it with field 16, and mark the old one superseded. Nygard's rule: "If a decision is reversed, we will keep the old one around, but mark it as superseded." [Supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/) explains why the change is the most useful information.
4. **Record the trigger.** Finding new evidence, correcting an error and reinterpreting the same evidence are different problems, and if you're reinterpreting a lot, that points to how a view gets formed.
5. **Link the sources; do not paste summaries.** A model's summary of a meeting should point to the transcript, not replace it, as argued in [Keep the sources, let the summary regenerate](https://lowob.com/research/keep-the-sources-let-the-summary-regenerate/).
6. **Put the check date in a calendar.** On that date the observer writes the outcome back and sets the status, which means leaving it accepted, superseding it with a new record, or closing it.

These rules are there to prevent the two failures Nygard named, "blind acceptance" and "blind reversal" of decisions whose reasons nobody knows. For engineering teams, AWS's prescriptive guidance, published in March 2022, describes what you get back, which is that a collection of records provides "a hand-over experience and reference documentation."

## Where should decision records live?

Keep them in one structured table or database that people and agents can both read, with a fixed set of columns that match the template. A spreadsheet is enough to get started.

Engineering teams keep architecture records as numbered Markdown files in the code repository, which Nygard proposed in 2011 and Fowler still describes in 2026. Fowler also points out that keeping them in a repository doesn't suit decisions covering a broader ecosystem, and that git can be hard for non-developers. Business records usually belong next to the systems they govern, such as a CRM custom object, a database table or a shared sheet with locked columns. Whatever tool you pick, test one thing before you commit, which is that the full record, with its history and links, exports whole if you ever change vendors.

Only record the decisions that come up again and again and carry money. [The commercial decisions worth recording](https://lowob.com/research/the-commercial-decisions-worth-recording/) lists ten of them.

## What lowob would do

- **Fill in the ten required fields.** They're ID, decision, reason, owner, date, status, expected outcome, falsifier, check date and supersedes.
- **Write the falsifier first.** Put down the measure, threshold, date and observer before the discussion.
- **Supersede, never edit.** When a decision changes, that's a new record with a reason and a trigger.
- **Write the outcome back.** On the check date, add it to the same record, with one line for next time.

## Common questions

### What should a decision record template include?

At a minimum it should include an ID, the decision in one sentence, the reason with evidence, one named owner, the date, the status, the expected outcome, a falsifier, a check date and a link to any record it supersedes. It's also worth adding the question, alternatives considered, approvers, tags, sources, and the outcome and lesson you write back on the check date.

### What is the difference between a decision record and a decision log?

A decision record captures one decision, while a decision log is the whole ordered collection of records, numbered in sequence. Fowler describes the log as "a valuable historic record" that explains why things turned out the way they did. Superseded records stay in the log, linked to their replacements, so you don't lose the history of any decision.

### Can I use an architecture decision record template for business decisions?

Yes, you can, with a few additions. Nygard's 2011 format of title, context, decision, status and consequences carries over. Business decisions also need one named owner, an expected outcome, a falsifier with a measure, threshold, date and observer, and a check date, so that somebody goes back, measures what happened and writes it into the record.

### How long should a decision record be?

It should be short. Nygard asked in 2011 for one or two pages, and Fowler's 2026 entry suggests a single page. For commercial decisions that keep coming up, one row of a structured table is often enough, as long as the reason, falsifier and links to the sources are filled in and not left for later.

### What happens when a decision changes?

You create a new record, link it to the old one, and set the old record's status to superseded. Write down why it changed and what triggered it, whether that's new evidence, correcting an error, or reading the same evidence differently. Don't ever edit the accepted record in place, because the change and the reason for it are the most useful information you've got.

## Sources and notes

- [Michael Nygard, Documenting Architecture Decisions](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions), Cognitect blog, November 15, 2011. The original ADR proposal; written for software projects.
- [Martin Fowler, Architecture Decision Record](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html), updated March 24, 2026. Practitioner reference; credits Nygard.
- [MADR, Markdown Architectural Decision Records](https://adr.github.io/madr), version 4.0.0, September 17, 2024. Open-source template; architecture-focused, though the project says it can be used for any decision.
- [GOV.UK, Architectural Decision Record framework](https://www.gov.uk/government/publications/architectural-decision-record-framework/architectural-decision-record-framework), DSIT, November 4, 2025. Public-sector standard; mandated only for cross-government decisions.
- [AWS Prescriptive Guidance, Using architectural decision records](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/welcome.html), March 2022. Vendor guidance for software teams.
- [Martin Fowler, Bitemporal History](https://www.martinfowler.com/articles/bitemporal-history.html), April 7, 2021. Source for the as-of and as-at distinction.
- The 18-field template, the required set, the falsifier field and the composite example are **lowob**'s working method. The example is a composite and its figures are illustrative.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Decision Record Template: Fields, Example and How to Use It. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/decision-record-template/](https://lowob.com/research/decision-record-template/)

BibTeX

```
@online{lowob2026decisionrecordtemplate,
  author  = {{lowob RESEARCH}},
  title   = {Decision Record Template: Fields, Example and How to Use It},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-11-16},
  url     = {https://lowob.com/research/decision-record-template/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Made clear that the outcome field stays blank until the check date.
- December 23, 2026: Corrected the wording of a quote from Michael Nygard's 2011 post and made clear that the GOV.UK framework says records should contain its eight fields.
- Nov 16, 2026: First published.

## Next move

This week, copy the template into a shared sheet and fill it in for the last discount or pricing exception your team approved. Any field you can't fill from memory or the CRM is one to capture at your next decision.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
