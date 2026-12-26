# What Is a Decision Record?

Source: https://lowob.com/research/what-is-a-decision-record/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-06-13
Updated: 2026-12-24
Function: Strategy

> Summary: A decision record is a short, dated entry for one decision: what was decided, why, who owns it, its status and the outcome expected. How to write one well.

A decision record is a short, dated entry that captures one decision: what was decided, why, who owns it, its current status and what outcome is expected. The format comes from software architecture, where Michael Nygard proposed architecture decision records in 2011. If you're on a commercial team, it's the part of the enterprise brain that no connector can supply, because nothing can retrieve a reason nobody wrote down.

## What a decision record means

The idea is older than AI. Martin Fowler describes an architecture decision record as a short document that captures and explains a single decision, ideally about a page long, covering the decision, its context and its significant consequences. Michael Nygard coined the term in 2011, and AWS published prescriptive guidance on the practice in 2022, which describes records as hand-over and reference documentation for future teams.

The UK Department for Science, Innovation and Technology published an Architectural Decision Record framework on November 4, 2025. It asks for a title, date, status, context, decision, consequences, the stakeholders consulted and links to supporting documents. It is mandated for cross-government decisions and recommended everywhere else.

Two conventions carry over to business decisions. A record has a status, and Fowler lists proposed, accepted and superseded. And once a record is accepted it doesn't get reopened, so if the decision changes, a new record supersedes it and the old one links forward. That way the log shows what was decided, and how long each decision governed the work.

## How it works on the commercial line

A commercial decision record needs fewer words than an architecture one, but it does need one field that architecture records often skip, which is the outcome you expect.

| Field | What to write | Illustrative example |
| --- | --- | --- |
| Decision | One sentence, stated first | Approve a 12% discount on a two-year renewal |
| Reason | Why, including the evidence that mattered | Competing quote received; account expanding into a second region |
| Owner | One named person | Head of sales |
| Date | When it was made | The approval date |
| Status | Proposed, accepted, superseded or closed | Accepted |
| Expected outcome | Measure, threshold, date, and the result that would prove the call wrong | Renewal signed at or above the prior year's value by quarter end. Wrong if it signs for less or doesn't sign |
| Check date and links | When to review; links to the quote and thread | Quarter end; CRM opportunity and email |

When you write the expected outcome, include a falsifier, meaning what result would prove the call wrong, because that's what lets you judge the decision afterwards. "If it does not work out" leaves the meaning to be decided later, while a measure, a threshold and a date can be checked by someone other than the author. The fuller [decision record template](https://lowob.com/research/decision-record-template/) gives the falsifier a field of its own. When the check date arrives, write the outcome back to the same record.

If you use AI agents, the record does a second job. An agent preparing a renewal can read the last three comparable discount decisions, their reasons and what happened. Your documents tell it what's true, and your decisions tell it what the company actually does.

## Common mistakes

| Mistake | Why it fails | Fix |
| --- | --- | --- |
| Editing the record when the decision changes | The reason for the change disappears | Supersede with a new record and link both |
| Free-text reasons only | Records cannot be grouped or compared | Add a few fixed fields: segment, deal type, size band |
| Recording every decision | It's too much work to keep up | Record the ten or so that recur and carry money |
| AI summaries as the only copy | Nobody can inspect the source | Keep the original record; let summaries point to it |
| No check date in a calendar | Outcomes never get written back | Put the check date in the owner's calendar |

Decisions already take a lot of time. In McKinsey's 2019 survey of 1,228 respondents, people spent an average of 37% of their working time on decisions, and 61% said most of that time was used ineffectively. A record doesn't make a decision better on its own, but it should make the next similar one faster, and it makes a bad pattern visible.

## What lowob would do

- **One decision, one record.** Keep it short and dated, and give it an owner and a status.
- **Supersede, never overwrite**, because the change and its reason are the most useful information you hold.
- **Write the expected outcome when you make the call.** With a measure, a threshold and a date, you can grade the decision later.
- **Start small**, with the recurring commercial decisions that carry money.

## Common questions

### What is a decision record?

It's a short, dated entry that captures one decision: what was decided, why, who owns it, its status and what outcome is expected. It's linked to the documents and conversations behind it.

### What is an architecture decision record (ADR)?

It's a one-page document that captures a single software architecture decision with its context and consequences. Michael Nygard proposed the format in 2011, and AWS and the UK government have both since published guidance on using it.

### What should a decision log include?

At minimum, it should have the decision, the reason, the owner, the date, the status, the expected outcome (including what would prove it wrong) and a check date. Add links to the supporting evidence so someone can audit it.

### Why do AI agents need decision records?

Because connectors can only retrieve what was recorded. Without the decisions and the reasons behind them, an agent can't tell which price or policy is current, or why an earlier one was withdrawn.

## Sources and notes

- [Martin Fowler, Architecture Decision Record](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html), March 2026. Practitioner reference; credits Nygard's 2011 original.
- [GOV.UK, Architectural Decision Record framework](https://www.gov.uk/government/publications/architectural-decision-record-framework/architectural-decision-record-framework), DSIT, November 4, 2025. Public-sector standard.
- [AWS Prescriptive Guidance, Using architectural decision records](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/welcome.html), March 2022. Vendor guidance.
- [McKinsey, Decision making in the age of urgency](https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/decision-making-in-the-age-of-urgency), April 2019. Self-reported survey.
- The commercial fields and expected-outcome structure are **lowob**'s adaptation of the ADR format.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Decision Record?. **lowob**. Published June 13, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-decision-record/](https://lowob.com/research/what-is-a-decision-record/)

BibTeX

```
@online{lowob2026whatisadecisionrecord,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Decision Record?},
  organization = {lowob},
  date    = {2026-06-13},
  urldate = {2026-06-13},
  url     = {https://lowob.com/research/what-is-a-decision-record/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Corrected who McKinsey's 2019 survey covered.
- December 23, 2026: Added what would prove the decision wrong to the expected outcome field.
- Jun 13, 2026: First published.

## Next move

Take the last discount your team approved and write it up in the seven fields above. If you can't find the reason or the expected outcome, start by recording the next one.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
