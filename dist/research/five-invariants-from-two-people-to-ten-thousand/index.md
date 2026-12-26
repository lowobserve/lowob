# Five Invariants, From Two People to Ten Thousand

Source: https://lowob.com/research/five-invariants-from-two-people-to-ten-thousand/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-23
Updated: 2026-12-23
Function: Strategy

> Summary: Five rules for decision records at any size: log the reason and what would prove it wrong, keep sources, never overwrite, record outcomes, own the record.

Almost everything about an enterprise brain changes with size, including the tools, the owners, the governance, the automation and whether it can learn. Five things don't. Decisions are recorded with a reason and a falsifier. Sources are kept, and summaries are treated as views. Views are superseded, never overwritten. Outcomes are written back, and the organization owns the record. Get those right at two people and they carry you to ten thousand, but if you get them wrong at ten thousand, no platform will save you.

![Steps: Record the reason and the falsifier. What was decided, why, and what would prove it wrong by when.; Keep the sources. Summaries are views that can be regenerated; evidence cannot.; Supersede, never overwrite. Link the old view to the new one with a reason and a date.; Write outcomes back. Check every falsifier on its date and record what happened.; Own the record. Exportable with history, and independent of any tool, vendor or person.](https://lowob.com/assets/research/visuals/five-invariants-from-two-people-to-ten-thousand-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

This is the closing piece of [The scale ladder](https://lowob.com/research/the-scale-ladder/). The series has described six rungs, which are a founders' document, a ledger strangers can read, a glossary, decision classes, a governed trace and a federated learning layer. Each rung is different, but underneath them is a short list of properties that are the same at every size, and they're what make the record a record of judgment rather than a pile of content. The previous piece, [Ten thousand people](https://lowob.com/research/ten-thousand-people-density-and-the-case-for-federation/), argued a large firm should set these centrally.

## The five invariants

**1. Decisions are recorded with a reason and a falsifier.** That means what was decided, why, and what would prove it wrong by when. At two people it's a line in a document, and at ten thousand it's a required field in every workflow, but it's the same idea. The piece [The field that makes a record a judgment](https://lowob.com/research/the-field-that-makes-a-record-a-judgment/) explains why the falsifier is the one field that can't be skipped.

**2. Sources are kept, and summaries are views.** The evidence behind a decision outlives the summary of it, with a timestamp and an origin. A generated summary is a lossy compression made by one model on one day, as [Keep the sources; let the summary regenerate](https://lowob.com/research/keep-the-sources-let-the-summary-regenerate/) argues.

**3. Views are superseded, never overwritten.** When the organization changes its mind, the old view stays, linked to the new one with a reason and a date.

**4. Outcomes are written back.** Someone checks the falsifier on its date and records what actually happened. Without this, nothing learns, at any size. The explainer [*What is outcome write-back?*](https://lowob.com/research/what-is-outcome-write-back/) covers the mechanics.

**5. The organization owns the record.** It can be exported, with history, and survives the replacement of any tool, vendor or person, including the people who built it.

## Why these five, and the precedents behind them

None of the five is new, and each one is a discipline another field adopted the hard way.

Software teams adopted decision records with reasons. Michael Nygard's 2011 format for architecture decision records asks for context, decision, status and consequences, including the ones that aren't positive. It also keeps reversed decisions, marked as superseded, as a newcomer who finds an unexplained decision can only blindly accept or blindly change it.

Finance adopted superseding for figures. Martin Fowler's 2021 account of bitemporal history separates actual history from record history: what was true, and what the organization knew when. His payroll example, a backdated raise confirmed after the payroll had run, shows why overwriting the old value destroys the ability to explain past actions.

Forecasting adopted outcome write-back. The Good Judgment Project's results, summarized by Mellers, Tetlock and colleagues, depend on recorded probabilities scored against what happened. Teams beat individuals, and the best way of combining forecasts beat the simple average of a control group by as much as 60%. None of that is measurable without the outcome.

Law has started to protect your right to leave with your data. The EU Data Act, applicable since September 12, 2025, gives customers of data processing services the right to switch providers. You give up to two months' notice, and then the move should take no more than 30 days unless the provider can justify that it's technically unfeasible. From January 12, 2027, there are no switching charges at all. The right is only as useful as the record's format, though, and data held in a tool's private structure, without history, ports badly.

| Invariant | Precedent outside AI | What it prevents |
| --- | --- | --- |
| Reason and falsifier | Architecture decision records | Blind acceptance or blind reversal of past decisions |
| Sources kept, summaries as views | Audit evidence behind financial statements | A summary becoming the only surviving copy |
| Superseded, never overwritten | Bitemporal history in finance and payroll | Losing what the organization believed and when |
| Outcomes written back | Scored forecasting | Claims of learning with nothing to learn from |
| Organization owns the record | Data portability and switching rights | Losing the record with the vendor |

## What scales on top

Volume makes learning possible, automation makes capture cheap, governance makes the record defensible and federation lets many records coexist. Each one matters more as the organization grows, but none of them substitutes for the invariants, and all of them amplify whatever the invariants are, good or bad.

| Rung | What scales on top | What the invariants look like |
| --- | --- | --- |
| Two people | A weekly habit | A line per decision in one shared document |
| Ten people | An assistant over the record | Entries strangers can read, superseded not edited |
| Fifty people | A glossary and decision rights | Definitions with effective dates and owners |
| Two hundred people | Decision classes and precedent | Required fields, first calibration |
| One thousand people | Trace and evidenced review | Every AI-assisted decision reconstructable |
| Ten thousand people | Federation and a learning layer | Central invariants, one export format |

## One question per rung

If you only take one thing from this series, ask the question for your size.

**Two:** would we both describe last month's big decision the same way?

**Ten:** can a new hire find out why we do this without asking a founder?

**Fifty:** do our teams mean the same thing by our ten most important words?

**Two hundred:** does a new manager see the three closest prior decisions before making one?

**One thousand:** could we reconstruct an AI-assisted decision from three months ago, end to end?

**Ten thousand:** do we know, by decision class, whether our judgment is getting better?

## Back to the thesis

This series began with a claim that the enterprise brain that compounds is the one that can show what it decided, why, what would have proved it wrong and when it changed its mind, rather than the one that remembers most. The five invariants are that claim put into practice. They cost almost nothing at two people, and they're the hardest thing to retrofit at ten thousand, since the history they protect can't be recreated once it's lost. That's a good reason to start small, and to start now. [Whoever holds the record holds the company](https://lowob.com/research/company-brain/08-ownership-and-exit/) makes the commercial case for owning it.

**In practice:** score your organization against the five invariants, marking each one present, partial or absent. Fix the first absent one before you buy or build anything else. Then ask your rung's question at the next leadership meeting, and write down the answer.

**What would prove this wrong:** finding organizations that lack one or more invariants at small scale and add them later at large scale, at low cost and without losing the history they skipped.

## What lowob would do

- **Record the reason and the falsifier.** What was decided, why, and what would prove it wrong by when.
- **Keep the sources.** Summaries are views that can be regenerated; evidence cannot.
- **Supersede, never overwrite.** Link the old view to the new one with a reason and a date.
- **Write outcomes back.** Check every falsifier on its date and record what happened.
- **Own the record.** Exportable with history, and independent of any tool, vendor or person.

## Common questions

### What are the core principles of a company decision record?

Decisions are recorded with a reason and a falsifier, sources are kept, views are superseded rather than overwritten, outcomes are written back, and the organization owns the record in an exportable form.

### When should a company start keeping a decision log?

Now, and you can start small. The five invariants cost almost nothing at two people and are the hardest thing to retrofit at ten thousand, because skipped history can't be recovered.

### Can automation or governance make up for a weak decision record?

No. Volume, automation, governance and federation matter more as an organization grows, but none of them substitutes for the invariants, and all of them amplify whatever the invariants are, good or bad.

### What does supersede, never overwrite mean?

It means that when a decision or definition changes, the old version stays in the record, marked as superseded and linked to its replacement with a reason and a date, so you can still explain past actions.

## Sources and notes

- [Michael Nygard, Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions), November 15, 2011. Practitioner essay on software teams.
- [Martin Fowler, Bitemporal History](https://www.martinfowler.com/articles/bitemporal-history.html), April 7, 2021. Practitioner essay on data modeling.
- [Mellers, Tetlock, Baker, Friedman and Zeckhauser, Improving the accuracy of geopolitical risk assessments](https://scholar.harvard.edu/sites/scholar.harvard.edu/files/rzeckhauser/files/improving_the_accuracy_of_geopolitical_risk_assessments.pdf), University of Pennsylvania Press, 2019. Book chapter on forecasting tournaments; read across to business decisions with care.
- [Faegre Drinker, The EU Data Act: data switching rights for EU customers](https://www.faegredrinker.com/en/insights/publications/2025/8/the-eu-data-act-data-switching-rights-for-eu-customers), August 2025. Law-firm summary; applies to data processing services in the EU.
- The precedent and rung tables are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Five Invariants, From Two People to Ten Thousand. **lowob**. Published October 23, 2026, updated December 23, 2026. [https://lowob.com/research/five-invariants-from-two-people-to-ten-thousand/](https://lowob.com/research/five-invariants-from-two-people-to-ten-thousand/)

BibTeX

```
@online{lowob2026fiveinvariantsfromtwopeo,
  author  = {{lowob RESEARCH}},
  title   = {Five Invariants, From Two People to Ten Thousand},
  organization = {lowob},
  date    = {2026-10-23},
  urldate = {2026-10-23},
  url     = {https://lowob.com/research/five-invariants-from-two-people-to-ten-thousand/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the notice period and the exception to the EU Data Act's 30-day switching limit, and the baseline for the 60% forecasting result.
- Oct 23, 2026: First published.

## Next move

This week, take one decision your team has just made and write down what was decided, why, what would prove it wrong and the date you'll check. Then score your organization against the other four invariants, and start with the first one that's absent.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
