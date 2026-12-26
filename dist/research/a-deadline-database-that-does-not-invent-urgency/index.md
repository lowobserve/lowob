# A Deadline Database Built on Verified Dates

Source: https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-19
Updated: 2026-12-23
Function: Groundcontrol

> Summary: Store deadlines exactly as the source states them, with time zone and check date. Show uncertainty and only count down to verified, fixed deadlines.

**In short:** Store the official cutoff and eligibility rules with their source, when you saw them and their status. Show uncertainty plainly, and only run a countdown for a deadline that's confirmed and fixed.

**If you already know this:** never fill in a missing time. If the source gives only a date, store "time unconfirmed," because inventing a midnight cutoff in your own time zone is how teams miss real deadlines.

Say a team sees a grant marked "Friday" on an aggregator site, while the official application portal says Thursday at 4 p.m. in New York. A designer turns the date into a local countdown without checking the time zone. Now the database could make people rush for the wrong reason, or make an eligible team miss the real cutoff.

## Keep the source's exact words before you tidy them

Record what closes, whether that's registration, a completed application, payment or receipt of supporting documents. Keep the exact time zone, the date the source gives and the page where someone can check it. If the organizer publishes only a date, store it as a date with the time unconfirmed. Some opportunities stay open until they're full, or can close early, so treat those as different from a fixed timestamp.

| Source state | Display | Alert behavior |
| --- | --- | --- |
| Fixed date, time and timezone verified | Original and correctly converted local time | Reminder can be scheduled |
| Fixed date with time missing | Date, time unconfirmed | Prompt to verify, no timed cutoff claim |
| Rolling or capacity-based | Rolling, with any documented conditions | Recheck status, no arbitrary countdown |
| Source conflict or purported deadline moved | Conflict or changed status with observation time | Pause firm alerts pending reconfirmation |

![Send timed reminders only for a verified fixed timestamp. Date-only, rolling and conflicting sources need distinct treatments.](https://lowob.com/assets/research/dec26/a-deadline-database-that-does-not-invent-urgency-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

Say the primary source gives 4 p.m. on a December weekday in New York. In December, New York is on Eastern Standard Time. For a reader in Los Angeles on Pacific Standard Time, that's 1 p.m. local, or 21:00 UTC (the world's reference time). Keep the date attached, and use a named time zone where you can. A different day, jurisdiction or daylight-saving change can shift the conversion. The iCalendar standard defines when a time is absolute, local to a time zone or "floating." [RFC 5545 iCalendar date-time syntax](https://www.rfc-editor.org/rfc/rfc5545#section-3.3.5) · [IANA Time Zone Database](https://www.iana.org/time-zones)

### What one record looks like

Here's that New York grant written up as a single record. The details are illustrative.

| Field | What to store |
| --- | --- |
| What closes | Completed application |
| Date and time as published | Thursday, December 10, 2026, 4 p.m. in New York |
| Named time zone | America/New_York |
| Converted to UTC | December 10, 2026, 21:00 |
| Shown to a reader in Los Angeles | Thursday, December 10, 1 p.m., with the New York time beside it |
| Source and check date | Official application portal, checked December 7, 2026 |
| Other dates seen | Aggregator site says Friday |
| Eligibility | Its own fields, with its own evidence date |
| Status | Fixed and verified, so a timed reminder can run |

Keep the aggregator's Friday in the record even though the portal wins, because someone will ask why they saw a different date and you'll have the answer. If the portal had only said Thursday, you'd leave the UTC and Los Angeles fields empty, mark the time unconfirmed and run no countdown.

## Keep eligibility and deadlines separate

A real deadline doesn't matter if the applicant isn't eligible. Store geography, stage or applicant requirements as separate fields, with the date of the evidence, and give someone the job of checking what an unclear condition means. At the point of action, show the primary application link, the current eligibility status and the official timestamp. Don't show a confident priority badge based only on how close a scraped deadline looks.

If the official page and another message from the organizer disagree, keep both and escalate to a reviewer. A new reading of the source might be a real update, or just a general description that doesn't apply to this round. Record when and why a status changed. Carry the correction through to calendar exports, active reminders and any summaries that used the old time.

## Treat stale alerts as a quality measure

Look back at recently expired records and count how many reminders were timed against a confirmed source. Track moved deadlines, unresolved conflicts and, where you can measure it fairly, how many users saw out-of-date information. A light weekly sample can catch a time-zone bug or a provider whose records often need rechecking. Check the source again right before any important submission. A good database tells you clearly what's confirmed, and gives you a direct way to check what isn't. [groundcontrol by **lowob** BETA](https://lowob.com/research/ground-control/)

## What lowob would do

Store the organizer's exact wording and time zone, and show a countdown only when the deadline is verified.

1. **Record what closes,** in the source's words, with the link.
2. **Keep eligibility separate** from the deadline.
3. **Mark uncertain dates as uncertain.** Don't invent a midnight cutoff.
4. **When a date moves, update every reminder** and export that used it.

## Common questions

### Can a rolling grant have reminders?

Yes. Set a status recheck or preparation reminder and label the actual submission condition. That reminder doesn't give a rolling program a fixed deadline.

### How do we handle a deadline in another time zone?

Store it exactly as the source states it, with the source's time zone, and convert only for display. If the source gives no time, show the date with "time unconfirmed."

### What should happen when a deadline moves?

Update the record, keep the old date in its history, and update every reminder and export that used it. Treat a stale alert as a quality problem to fix.

## Sources and notes

- [RFC 5545 iCalendar date-time syntax](https://www.rfc-editor.org/rfc/rfc5545#section-3.3.5)
- [IANA Time Zone Database](https://www.iana.org/time-zones)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). A Deadline Database Built on Verified Dates. **lowob**. Published November 19, 2026, updated December 23, 2026. [https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/](https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/)

BibTeX

```
@online{lowob2026adeadlinedatabasethatdoe,
  author  = {{lowob RESEARCH}},
  title   = {A Deadline Database Built on Verified Dates},
  organization = {lowob},
  date    = {2026-11-19},
  url     = {https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added an example of one complete deadline record.
- December 23, 2026: Removed an out-of-date directory count.
- Nov 19, 2026: First published.

## Next move

Before you let the database tell anyone when to apply, recheck the organizer's actual cutoff.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=dec26-049) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
