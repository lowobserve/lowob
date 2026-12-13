# The Automation Incident Log Nobody Wants Until Something Breaks

*By [Chris Wells](https://lowob.com/about/#chris) · Published 16 November 2026 · 4-minute read · AI*


By the time finance notices the reporting spike, the connector may already be running again. Record when the figures went wrong and who used them, so the people fixing the workflow can fix the decision too.

**IN SHORT:** An automation incident log keeps the sequence of the failure, the confirmed impact, what was contained and how the restart was checked. The business owner should be able to see which numbers they can still trust.

**If you already know this:** unresolved records aren't clean records. Report them as "still under review," and never replay a queue without checking which actions already completed.

A paid-media connector overwrites campaign tags in a reporting system. The morning dashboard makes one channel look far more productive than usual, and a buyer is about to raise its budget. By the time finance checks, the connector is healthy again. Restoring the sync is the easy part. Working out which reports and budget decisions it touched is harder.

## Start the record before the diagnosis is settled

Record when the problem was found, which service it hit and the first event you can see. When the connector owner pauses the sync, give that decision a time, a scope and an owner. Keep authorized log and record references, with raw sensitive values stored somewhere protected. Name the people who can freeze downstream reporting and spend. Tell people which figures are confirmed wrong and which are still being checked.

| Example checkpoint | Evidence to record |
|---|---|
| Detection | Dashboard spike and correlation to connector changes |
| Containment | Paused sync, owner, time and pending reports marked |
| Reconciliation | Affected records tied to last verified good batch |
| Repair | Tested mapping and treatment of already-processed records |
| Restart | Named sign-off, scoped monitoring and remaining exceptions |

![Of 300 records reviewed, 24 had confirmed affected fields and 12 were still unresolved, representing 8% and 4% of the sample respectively.](/assets/research/dec26/the-automation-incident-log-nobody-wants-until-something-breaks-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

Say the review covers 300 records. Twenty-four have confirmed changes to the affected fields and twelve are still unresolved. Twenty-four is 8% of the records reviewed. Treat the twelve unresolved as 4% still under review until someone clears them. Show that scope in performance reporting and in any spend review that follows. If budget moved during the incident, show when the decision was made and which data it used. Fix that business decision as well as the source record.

## Replay only work the business has reconciled

Confirm which records finished their actions before you resubmit anything. A process can complete and fail to say so, so reprocessing everything in the queue could duplicate updates or outside messages. Give someone the job of checking outcomes, and use approved test data or a dry run before a controlled repair. Keep the earlier reporting state if there's a real audit need. For figures executives or customers have already seen, record who checks the corrected version and who sends the correction notice.

The US National Institute of Standards and Technology's current incident response guidance covers preparation, detection, response and recovery for cybersecurity risk. The same discipline works for a business automation incident like this one, with the campaign measurement owners responsible for the commercial result. [NIST SP 800-61 Revision 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final)

## Close the decision as well as the ticket

Give the restart its own approval, test cases and a fixed monitoring window. Recheck that reporting tags match the source values and that unaffected fields are still right. Confirm whether the buyer or finance can lift the spending hold. If some records are still unresolved, keep the exclusions visible and agree how they'll be reviewed. Finish with an owner and a due date for the alert, change process or permission that could have caught the fault sooner. And keep a link from the incident to any budget decision made with its data. [**lowob** commercial decision records](https://lowob.com/research/the-commercial-decisions-worth-recording/)

## What we'd do

We'd open the incident record the moment numbers look wrong, because the people who used them need to hear first.

1. **Record when it was found and what it touched.** Name who can freeze reporting and spend.
2. **Tell people which figures are confirmed bad** and which are still being checked.
3. **Fix the source record and the business decision that used the bad number.**
4. **Give the restart its own approval** and a monitoring window.

## Common questions

### What makes an incident closed?

The owner has verified corrected operation, reconciled the confirmed business impact, and recorded any remaining exceptions and follow-up ownership.

### Who should be told first?

The people who used the affected numbers to make decisions, along with whoever can pause reporting and spend. Tell them which figures are confirmed bad and which are still being checked.

### What belongs in the log?

When it was found, what it touched, what was contained, the confirmed impact, how the restart was approved and the monitoring window. Add a line on the business decision that used the bad number.

## Related research

- [The Ten Commercial Decisions Worth Recording](https://lowob.com/research/the-commercial-decisions-worth-recording/)
- [The Friday Afternoon AI Failure Nobody Planned For](https://lowob.com/research/the-friday-afternoon-ai-failure-nobody-planned-for/)
- [The Integration Audit That Finds the Broken Handoff](https://lowob.com/research/the-integration-audit-that-finds-the-broken-handoff/)
- [Your AI Assistant Stopped Working. Where Do You Look First?](https://lowob.com/research/your-ai-assistant-stopped-working-where-do-you-look-first/)

## Next move

Find who saw the bad number, what they did with it and who owns the correction.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-039)

Starts with a stack audit.

[Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)

## Sources and notes

- [NIST SP 800-61 Revision 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). The Automation Incident Log Nobody Wants Until Something Breaks. **lowob** RESEARCH. Published 16 November 2026. https://lowob.com/research/the-automation-incident-log-nobody-wants-until-something-breaks/

```bibtex
@online{lowob2026theautomationincidentlognobodywantsuntil,
  author  = {Wells, Chris},
  title   = {The Automation Incident Log Nobody Wants Until Something Breaks},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-11-16},
  url     = {https://lowob.com/research/the-automation-incident-log-nobody-wants-until-something-breaks/}
}
```

Each chart has its own link (for example https://lowob.com/research/the-automation-incident-log-nobody-wants-until-something-breaks/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 16 November 2026: First published.
