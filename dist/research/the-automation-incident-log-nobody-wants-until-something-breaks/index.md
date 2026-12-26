# The Automation Incident Log Nobody Wants Until Something Breaks

Source: https://lowob.com/research/the-automation-incident-log-nobody-wants-until-something-breaks/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Synapse

> Summary: Open an incident log the moment a bad number appears. Record containment, reconciliation and restart, and fix decisions made from the bad data.

**In short:** An automation incident log keeps the sequence of the failure, the confirmed impact, what was contained and how the restart was checked. The business owner should be able to see which numbers they can still trust.

By the time finance notices the reporting spike, the connector may already be running again. Record when the figures went wrong and who used them, so the people fixing the workflow can fix the decision too.

**If you already know this:** unresolved records aren't clean records. Report them as "still under review," and never replay a queue without checking which actions already completed.

Say a paid-media connector overwrites campaign tags in a reporting system. The morning dashboard makes one channel look far more productive than usual, and a buyer is about to raise its budget. By the time finance checks, the connector is healthy again. Restoring the sync is the easy part, and working out which reports and budget decisions it touched is harder.

## Start the record before the diagnosis is settled

Record when the problem was found, which service it hit and the first event you can see, and when the connector owner pauses the sync, give that decision a time, a scope and an owner. Keep authorized log and record references, with raw sensitive values stored somewhere protected. Name the people who can freeze downstream reporting and spend, and tell people which figures are confirmed wrong and which are still being checked.

| Example checkpoint | Evidence to record |
| --- | --- |
| Detection | Dashboard spike and correlation to connector changes |
| Containment | Paused sync, owner, time and pending reports marked |
| Reconciliation | Affected records tied to last verified good batch |
| Repair | Tested mapping and treatment of already-processed records |
| Restart | Named sign-off, scoped monitoring and remaining exceptions |

![Of 300 records reviewed, 24 had confirmed affected fields and 12 were still unresolved, representing 8% and 4% of the sample respectively.](https://lowob.com/assets/research/dec26/the-automation-incident-log-nobody-wants-until-something-breaks-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

Say the review covers 300 records, where twenty-four have confirmed changes to the affected fields and twelve are still unresolved. Twenty-four is 8% of the records reviewed. Treat the twelve unresolved as 4% still under review until someone clears them, which means the final figure will land somewhere between 8% and 12%, and show that scope in performance reporting and in any spend review that follows. If budget moved during the incident, show when the decision was made and which data it used, and fix that business decision as well as the source record.

Filled in for this example, the log could be as short as this.

| Entry | What it says |
| --- | --- |
| Found | Finance checked a morning spike in one channel and found overwritten campaign tags |
| Touched | 300 records reviewed, 24 confirmed wrong, 12 still under review |
| Contained | Sync paused by the connector owner, with the time, and pending reports marked |
| Decision affected | A budget increase for that channel, on hold until the 12 are cleared |
| Restart | Tag mapping tested, approved by a named person, then watched for a fixed window |

If the buyer had already raised the budget, the decision line would say when, by how much and which dashboard figure they were looking at.

## Replay only work the business has reconciled

Before you resubmit anything, confirm which records finished their actions. A process can complete and fail to say so, which means reprocessing everything in the queue could duplicate updates or outside messages. Give someone the job of checking outcomes, and use approved test data or a dry run before a controlled repair. Keep the earlier reporting state if there's a real audit need. For figures executives or customers have already seen, record who checks the corrected version and who sends the correction notice.

The US National Institute of Standards and Technology's current incident response guidance covers preparation, detection, response and recovery for cybersecurity risk. The same discipline works for a business automation incident like this one, with the campaign measurement owners responsible for the commercial result. [NIST SP 800-61 Revision 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final)

## Close the decision as well as the ticket

Give the restart its own approval, test cases and a fixed monitoring window. Recheck that reporting tags match the source values and that unaffected fields are still right, and confirm whether the buyer or finance can lift the spending hold. If some records are still unresolved, keep the exclusions visible and agree how they'll be reviewed. Finish with an owner and a due date for the alert, change process or permission that could have caught the fault sooner, and keep a link from the incident to any budget decision made with its data. [**lowob** commercial decision records](https://lowob.com/research/the-commercial-decisions-worth-recording/)

## What lowob would do

**lowob** would open the incident record the moment numbers look wrong, because the people who used them need to hear first.

1. **Record when it was found and what it touched.** Name who can freeze reporting and spend.
2. **Tell people which figures are confirmed bad** and which are still being checked.
3. **Fix the source record and the business decision that used the bad number.**
4. **Give the restart its own approval** and a monitoring window.

## Common questions

### What makes an incident closed?

It's closed when the owner has verified corrected operation, reconciled the confirmed business impact, and recorded any remaining exceptions and follow-up ownership.

### Who should be told first?

Tell the people who used the affected numbers to make decisions, along with whoever can pause reporting and spend. Say which figures are confirmed bad and which are still being checked.

### What belongs in the log?

Log when it was found, what it touched, what was contained, the confirmed impact, how the restart was approved and the monitoring window. Add a line on the business decision that used the bad number.

## Sources and notes

- [NIST SP 800-61 Revision 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Automation Incident Log Nobody Wants Until Something Breaks. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/the-automation-incident-log-nobody-wants-until-something-breaks/](https://lowob.com/research/the-automation-incident-log-nobody-wants-until-something-breaks/)

BibTeX

```
@online{lowob2026theautomationincidentlog,
  author  = {{lowob RESEARCH}},
  title   = {The Automation Incident Log Nobody Wants Until Something Breaks},
  organization = {lowob},
  date    = {2026-11-16},
  url     = {https://lowob.com/research/the-automation-incident-log-nobody-wants-until-something-breaks/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a filled-in example of the log and the range of records that could turn out to be affected.
- Nov 16, 2026: First published.

## Next move

Find who saw the bad number, what they did with it and who owns the correction.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-039) · [Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
