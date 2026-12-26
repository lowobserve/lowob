# Supersede, Never Overwrite

Source: https://lowob.com/research/supersede-never-overwrite/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-31
Updated: 2026-12-23
Function: Strategy

> Summary: Finance already stores what was true and when it was known. Apply the same discipline to beliefs: record what replaced what, and never edit in place.

Finance already knows how to store what was true and when it was known, and you can apply the same discipline to beliefs. A memory that edits itself in place can't explain itself, and the change is the information. So judgment records should carry two dates (when a view was valid and when the organization held it), and a changed view should be a new record linked to the old one by an explicit supersession, with a date, an author, a reason and a trigger.

Go deeper: [Clean Data: One Record per Person, Conflicts Flagged, Nothing Silently Overwritten](https://lowob.com/research/company-brain/12-clean-data/) (Chapter 12 of The Company Brain).

The Build Order, end to end.

Most knowledge stores get updated like documents, where you open it, edit and save. The previous version may survive in a history panel nobody reads. For a judgment system that's fatal, because when an organization changes its mind, the change itself, and the reason for it, is the most valuable thing to record. The explainer on [the decision record](https://lowob.com/research/what-is-a-decision-record/) sets out the fields, and this piece is about what happens when one of them changes.

## Two clocks

Data teams have long told two kinds of time apart. Martin Fowler's account of bitemporal history calls them **actual time**, when something was true in the world, and **record time**, when it was learned and what was believed at each point. Risk and regulatory teams often call them as-of and as-at, so a restated figure has an as-of date in the past and an as-at date today.

Fowler's worked example is a salary. Payroll runs on February 25 at the old rate, then on March 15 HR reports a raise effective February 15, and on April 5 HR corrects the amount. The record of what was believed on February 25 has to stay as it was, because a payment was made on that belief, while the actual history gets revised twice. New records are appended and nothing is overwritten.

The database world has standardized this. SQL:2011 introduced application-time periods, which track "the history of the thing out there", and system-versioned tables, which track when the database changed. As of 2019, a survey of implementations found IBM DB2 and MariaDB supporting bitemporal tables that combine both, and every major database it covered supporting at least one kind of period. Support may have changed since, so check the current docs for the database you use.

| Clock | Question it answers | Example |
| --- | --- | --- |
| As-of (actual or valid time) | When was this view true? | "Account at risk from March 1" |
| As-at (record or transaction time) | When did the organization hold this view? | "Recorded on March 20, replaced on June 2" |

Judgment records need the same two clocks, one for when an assessment was valid and one for when the organization held it. Without both, you can't answer the question every review eventually asks, which is what did we believe at the time we decided?

## What a supersession records

When a new view replaces an old one, you don't edit the old record. You create a new one and link it to the old one with an explicit supersedes relation. Software teams already do this with architecture decision records. Fowler's reference entry, updated in March 2026, says an accepted record "should never be reopened or changed - instead it should be superseded", so that the log shows what was decided and how long each decision governed the work.

Agent memory can do this automatically. Zep's published design keeps two timelines for every fact, the order of events and the order of ingestion. When new information contradicts an existing fact, the system sets the old fact's end date to the new fact's start date rather than deleting it, preserving what its authors call "historical records of relationship evolution over time". That's a vendor describing its own product, but it shows the pattern can be built.

The link should carry four things:

| Field | What to write | Why |
| --- | --- | --- |
| Date | When the view changed | Fixes the as-at boundary |
| Author | Who made the change | Accountability and a person to ask |
| Reason | One sentence | The most useful line in the record |
| Trigger | New evidence, correction of an error, or reinterpretation of the same evidence | Separates learning from wavering |

That last field is underrated. If an organization keeps changing its mind on the same evidence, it has a different problem from one that changes its mind because new facts arrived. Fowler's salary example has both, since the raise was new information and the corrected amount was an error.

## What it buys

**Hindsight-free review.** Baruch Fischhoff's 1975 experiments found that people told an outcome judged it as more inevitable than people who weren't told, which he called "creeping determinism". So a past decision reviewed against today's knowledge will look either obvious or reckless. If you judge it against what was knowable at the time, that's fairer to the people who made it and more useful for learning. The piece on [outcome write-back](https://lowob.com/research/what-is-outcome-write-back/) covers how outcomes return to the record.

**Regulatory answers.** "What did you believe when you approved this, and on what basis?" becomes a query rather than a forensic exercise. Under the EU AI Act, once the high-risk rules apply (from December 2, 2027 for Annex III systems, as amended by Regulation (EU) 2026/1744), deployers of high-risk systems must keep automatically generated logs for at least six months; a supersession history gives those logs a business meaning. The explainer on [the AI audit trail](https://lowob.com/research/what-is-an-ai-audit-trail/) covers the wider requirement.

**Reversal patterns.** Over time you can see which kinds of belief the organization revises most often, and how long each view typically survives. If a view gets reversed every six months, that's telling you something about how it's formed.

**Replay.** You can rerun a decision with the record as it stood, to test whether a new model or process would have done better on the same information.

**Cleaner retrieval.** In the MemTrace benchmark, questions about how a fact changed were the weakest category. Explicit supersession links let a system return a timeline instead of guessing one, as argued in [Why AI Memory Fails When the Data Is There](https://lowob.com/research/retrieval-is-not-the-bottleneck/).

## The cost

Mostly storage and a little discipline. Records grow by a fraction of their size each time a view changes, and retrieval needs to default to current records and show history on request. For most teams that's a small price for being able to say why you changed your mind.

The one design choice you have to think about is deletion. Where a record must be erased for legal reasons, the supersession chain should keep a tombstone saying something was removed, when and why, as set out in [Keep the sources; let the summary regenerate](https://lowob.com/research/keep-the-sources-let-the-summary-regenerate/).

## In practice

Start by adding as-of and as-at dates to every judgment record. Then replace edit-in-place with supersession, meaning a new record, an explicit link, a date, an author, a reason and a trigger. Set retrieval to show current records by default, with history one click away.

Once a quarter, list the views that get reversed most often and ask why. Split them by trigger, and if a high share are reinterpretations of the same evidence, that's the signal to look at how those views are formed.

**What would prove this wrong:** if organizations with edit-in-place memory did as well on hindsight-free review, regulatory reconstruction and learning from reversals as those with full supersession history, the history wouldn't be earning its keep.

## What lowob would do

- **Keep two clocks.** As-of for when a view was true, as-at for when it was held.
- **Supersede, never overwrite.** New record, explicit link, date, author, reason.
- **Record the trigger.** New evidence, correction and reinterpretation are different problems.
- **Default to current.** History stays one click away, out of the way.

## Common questions

### What is the difference between as-of and as-at dates?

As-of is when something was true in the world. As-at is when the organization knew or recorded it. Database designers call these actual (or valid) time and record (or transaction) time.

### Why should a knowledge base never overwrite old entries?

When an organization changes its mind, the change and its reason are the most valuable thing to record. If you edit in place, there's no way to say what was believed at the time of a decision.

### What should a supersession record contain?

The date of the change, who made it, the reason in a sentence, and the trigger: new evidence, correction of an error, or reinterpretation of the same evidence.

### How do AI agent memories handle facts that change?

The better designs mark the old fact invalid from a date and link it to the new one instead of deleting it. Zep's temporal knowledge graph, for example, keeps both event time and ingestion time for every fact.

## Sources and notes

- [Martin Fowler, Bitemporal History](https://www.martinfowler.com/articles/bitemporal-history.html), April 7, 2021. Practitioner reference; the salary example is his.
- [Paul A. Jungwirth, Survey of SQL:2011 Temporal Features](https://illuminatedcomputing.com/posts/2019/08/sql2011-survey/), September 2019. Independent practitioner survey; database support may have changed since.
- [Martin Fowler, Architecture Decision Record](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html), March 24, 2026. Practitioner reference; credits Nygard's 2011 original.
- [Rasmussen et al., Zep: A Temporal Knowledge Graph Architecture for Agent Memory](https://arxiv.org/html/2501.13956), January 2025. Vendor research paper describing its own product.
- [Fischhoff, Hindsight is not equal to foresight (PSNet summary)](https://psnet.ahrq.gov/issue/hindsight-foresight-effect-outcome-knowledge-judgment-under-uncertainty), *Journal of Experimental Psychology: Human Perception and Performance* 1(3), 1975. Laboratory experiments; summary page from AHRQ.
- [EU AI Act Service Desk, Article 26: Obligations of deployers of high-risk AI systems](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26), consolidated text as of July 27, 2026. Official Commission resource; applies to high-risk systems only.
- The four supersession fields and the quarterly reversal review are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Supersede, Never Overwrite. **lowob**. Published August 31, 2026, updated December 23, 2026. [https://lowob.com/research/supersede-never-overwrite/](https://lowob.com/research/supersede-never-overwrite/)

BibTeX

```
@online{lowob2026supersedeneveroverwrite,
  author  = {{lowob RESEARCH}},
  title   = {Supersede, Never Overwrite},
  organization = {lowob},
  date    = {2026-08-31},
  urldate = {2026-08-31},
  url     = {https://lowob.com/research/supersede-never-overwrite/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Made clear that the database support described here is from a 2019 survey.
- Aug 31, 2026: First published.

## Next move

This week, add as-of and as-at dates to your decision records and change the edit button to "supersede". The first time someone changes a view, ask them for the trigger.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
