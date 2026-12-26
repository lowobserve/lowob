# The Integration Audit That Finds the Broken Handoff

Source: https://lowob.com/research/the-integration-audit-that-finds-the-broken-handoff/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-14
Updated: 2026-12-23
Function: Synapse

> Summary: When leads vanish between systems, trace a lost record and a good one side by side. Fix the first step that dropped it and test before replaying.

**In short:** To audit a broken handoff, trace the same records across every system, and sort events into accepted, deliberately held back and unresolved before you pick a new tool or replay anything.

Say the source system says it sent the lead and the CRM (the sales team's customer records system) says it never showed up. Before you blame the connector, the data or the sales team, take one missing record and one that worked and follow both.

**If you already know this:** "received" and "done" aren't the same status. A receiver can acknowledge an event and still never create the business record, so trace it all the way to the outcome.

Picture marketing reporting two hundred form submissions while sales sees one hundred eighty-one records and blames the connector. Then another team points out that several of the forms are repeat requests from the same company and should never have created new leads. If you swap the connector at that point, the identity rule stays the way it was and you've given the business one more place to lose records.

## Follow a missing event and a successful one together

Pick one source record you can confirm went missing and a similar one that arrived the way it should have. For each, keep the source and destination timestamps, the event or correlation ID, the field mapping version and the status at each boundary. Then check whether the source sent the event, whether the receiver accepted it and whether the business record actually got created, because an acknowledgment and a completed action can mean different things. If an ID is missing, treat that as a gap to investigate, and remember that two neighboring records may still be different people.

| Illustrative reconciliation | Count |
| --- | --- |
| Eligible form events before dedupe | 200 |
| Intended deduplications | 7 |
| Confirmed destination records | 181 |
| Still unresolved | 12 |

![From 200 eligible form events, seven were intentionally deduplicated and 181 arrived. Twelve remained unresolved.](https://lowob.com/assets/research/dec26/the-integration-audit-that-finds-the-broken-handoff-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

Two hundred minus seven and one hundred eighty-one leaves twelve. Before you do that subtraction, use the same time window and outcome rule on both sides. If one system counts pending records as delivered and the other only counts accepted ones, wait out the window or show both statuses. And reconcile a sample by ID, since totals can happen to match. OpenTelemetry (an open standard for recording how software requests move between systems) describes traces as linked spans that represent work across components, which is a useful model for instrumentation even if your audit starts in a spreadsheet. [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)

## Ask which decision failed at the boundary

Say five of the unresolved events are missing a required consent field, four were queued during an outage and three point to unclear company matches. Each group has a different owner. The marketing operations lead figures out why the field is missing and whether any contact is allowed, the connector owner checks the queued records against what arrived, and the CRM steward reviews the company matches. Keep blocked records in their own status, with access controls that suit the data.

Sorting the gap this way also tells you what a new connector would be worth. Sales is looking at 19 missing records, which is 200 forms less the 181 that arrived. Seven were never meant to arrive, five are missing consent and three are a company-matching question, so at most four of the 19, the ones queued during the outage, have anything to do with the connector. Replace it and the other 15 stay exactly where they are. Before you price a new tool, work out what share of the gap it could close.

Give the source and destination teams the same mapping example. If a destination rejects bad data without saying why, that's a broken handoff and it needs an alert. If it's correctly enforcing a permission rule, the control is doing its job, so fix how the data is collected, or don't act on it.

## Prove repairs without doubling customer actions

Start with an isolated test or a dry run, using approved test data to recreate the cases you'd expect, including successful, duplicate, invalid and out-of-order ones. Confirm that a retried event can't send a second message, raise a second invoice or update an account twice, and show that permissions and suppression still apply. Before any approved replay with real records, work out what already happened, who can approve it and how you'll check the side effects. If you assume an acknowledgment means the job was done, a replay can recreate the original problem in bulk.

At the first operating review, reconcile the sample and agree how you'll handle the backlog, counting processed, deliberately ignored and unresolved events separately. If audit logs hold sensitive material, limit who can see them and only log what you need to trace the transaction. [**lowob** commercial decision records](https://lowob.com/research/the-commercial-decisions-worth-recording/)

## What lowob would do

**lowob** would trace one missing record and one that worked before blaming the connector, the data or the sales team.

1. **Pick a record you know went missing** and a similar one that arrived.
2. **Follow both across every system boundary** with timestamps and IDs.
3. **Find the first boundary that lost the record.** Give both teams the same mapping example.
4. **Prove the repair on test cases** before replaying anything to customers.

## Common questions

### When does the audit justify replacing a connector?

Replace the connector when the failure you observed comes down to the connector itself and the new one can preserve identity, permissions, fault handling and measurement.

### How many records should we trace?

Start with one that went missing and one similar record that arrived. Add more only when the first pair doesn't show where the records split.

### Can we replay the missing events right away?

Not until you know which actions already completed. Test the repair on sample records first, so customers don't get the same email, charge or update twice.

## Sources and notes

- [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Integration Audit That Finds the Broken Handoff. **lowob**. Published November 14, 2026, updated December 23, 2026. [https://lowob.com/research/the-integration-audit-that-finds-the-broken-handoff/](https://lowob.com/research/the-integration-audit-that-finds-the-broken-handoff/)

BibTeX

```
@online{lowob2026theintegrationauditthatf,
  author  = {{lowob RESEARCH}},
  title   = {The Integration Audit That Finds the Broken Handoff},
  organization = {lowob},
  date    = {2026-11-14},
  url     = {https://lowob.com/research/the-integration-audit-that-finds-the-broken-handoff/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how much of the example's gap a new connector could actually fix.
- Nov 14, 2026: First published.

## Next move

Find the first boundary that lost the record, and prove the repair on controlled cases before you replay anything.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-033) · [Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
