# The Integration Audit That Finds the Broken Handoff

*By [Chris Wells](https://lowob.com/about/#chris) · Published 14 November 2026 · 4-minute read · AI*


The source says it sent the lead. The CRM (the sales team's customer records system) says it never arrived. Take one missing record and one that worked, and follow both before you blame the connector, the data or the sales team.

**IN SHORT:** Audit a broken handoff by tracing the same records across every system. Sort events into accepted, deliberately held back and unresolved before you pick a new tool or replay anything.

**If you already know this:** "received" and "done" aren't the same status. A receiver can acknowledge an event and still never create the business record, so trace all the way to the outcome.

Marketing reports two hundred form submissions. Sales sees one hundred eighty-one records and blames the connector. Another team points out that several forms are repeat requests from the same company and should never have created new leads. Replacing the connector here would leave the identity rule untouched and give the business one more place to lose records.

## Follow a missing event and a successful one together

Pick one source record you can confirm went missing and one similar record that arrived as intended. Keep the source and destination timestamps, the event or correlation ID, the field mapping version and the status at each boundary. Check whether the source sent the event, whether the receiver accepted it and whether the business record was then created. An acknowledgment and a completed action can mean different things. Treat a missing ID as a gap to investigate. Two neighboring records may still be different people.

| Illustrative reconciliation | Count |
|---|---:|
| Eligible form events before dedupe | 200 |
| Intended deduplications | 7 |
| Confirmed destination records | 181 |
| Still unresolved | 12 |

![From 200 eligible form events, seven were intentionally deduplicated and 181 arrived. Twelve remained unresolved.](/assets/research/dec26/the-integration-audit-that-finds-the-broken-handoff-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

Two hundred minus seven and one hundred eighty-one leaves twelve. Use the same time window and outcome rule before you do that subtraction. If one system counts pending records as delivered and the other counts only accepted ones, wait out the window or show both statuses. Reconcile a sample by ID instead of relying on totals that happen to match. OpenTelemetry (an open standard for recording how software requests move between systems) describes traces as linked spans that represent work across components. That's a useful model for instrumentation, even if your audit starts in a spreadsheet. [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)

## Ask which decision failed at the boundary

Say five unresolved events are missing a required consent field, four were queued during an outage and three point to unclear company matches. Each of those has a different owner. The marketing operations lead finds out why the field is missing and whether any contact is allowed. The connector owner checks the queued records against what arrived. The CRM steward reviews the company matches. Keep blocked records in their own status, with access controls that suit the data.

Give the source and destination teams the same mapping example. A destination that rejects bad data without saying why is a broken handoff. A destination that correctly enforces a permission rule is a control doing its job. Add an alert for the first. For the second, fix how the data is collected, or don't act on it.

## Prove repairs without doubling customer actions

Start with an isolated test or a dry run. Recreate expected successful, duplicate, invalid and out-of-order cases using approved test data. Confirm that a retried event can't send a second message, raise a second invoice or update an account twice. Show that permissions and suppression still apply. Before any approved replay with real records, work out what already happened, who can approve it and how you'll check the side effects. A replay can recreate the original problem in bulk if you assume an acknowledgment means the job was done.

At the first operating review, reconcile the sample and agree how to handle the backlog. Count processed, deliberately ignored and unresolved events separately. If audit logs hold sensitive material, limit who can see them and log only what you need to trace the transaction. [**lowob** commercial decision records](https://lowob.com/research/the-commercial-decisions-worth-recording/)

## What we'd do

We'd trace one missing record and one that worked before blaming the connector, the data or the sales team.

1. **Pick a record you know went missing** and a similar one that arrived.
2. **Follow both across every system boundary** with timestamps and IDs.
3. **Find the first boundary that lost the record.** Give both teams the same mapping example.
4. **Prove the repair on test cases** before replaying anything to customers.

## Common questions

### When does the audit justify replacing a connector?

When the observed failure is attributable to the connector and the replacement can preserve identity, permissions, fault handling and measurement.

### How many records should we trace?

Start with one that went missing and one similar record that arrived. Add more only when the first pair doesn't show where the records split.

### Can we replay the missing events right away?

Not until you know which actions already completed. Test the repair on sample records first, so customers don't get the same email, charge or update twice.

## Related research

- [The Ten Commercial Decisions Worth Recording](https://lowob.com/research/the-commercial-decisions-worth-recording/)
- [The Automation Incident Log Nobody Wants Until Something Breaks](https://lowob.com/research/the-automation-incident-log-nobody-wants-until-something-breaks/)
- [Identity Resolution Before You Add Sales Agents](https://lowob.com/research/identity-resolution-before-you-add-sales-agents/)
- [A Day in the Life of One AI Request](https://lowob.com/research/a-day-in-the-life-of-one-ai-request/)

## Next move

Find the first boundary that lost the record and prove the repair on controlled cases before any replay.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-033)

Starts with a stack audit.

[Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)

## Sources and notes

- [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). The Integration Audit That Finds the Broken Handoff. **lowob** RESEARCH. Published 14 November 2026. https://lowob.com/research/the-integration-audit-that-finds-the-broken-handoff/

```bibtex
@online{lowob2026theintegrationauditthatfindsthebrokenhan,
  author  = {Wells, Chris},
  title   = {The Integration Audit That Finds the Broken Handoff},
  organization = {lowob},
  date    = {2026-11-14},
  urldate = {2026-11-14},
  url     = {https://lowob.com/research/the-integration-audit-that-finds-the-broken-handoff/}
}
```

Each chart has its own link (for example https://lowob.com/research/the-integration-audit-that-finds-the-broken-handoff/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 14 November 2026: First published.
