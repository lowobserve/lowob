# A Deadline Database Built on Verified Dates

*By [Chris Wells](https://lowob.com/about/#chris) · Published 19 November 2026 · 4-minute read · Strategy*


The countdown says Friday. The organizer says Thursday afternoon in New York. A good deadline record keeps the original time and time zone visible long enough for someone to catch the difference.

**IN SHORT:** Store the official cutoff and eligibility rules with their source, when you saw them and their status. Show uncertainty plainly, and only run a countdown for a deadline that's confirmed and fixed.

**If you already know this:** never fill in a missing time. If the source gives only a date, store "time unconfirmed." Inventing a midnight cutoff in your own time zone is how teams miss real deadlines.

A team sees a grant marked "Friday" on an aggregator site. The official application portal says Thursday at 4 p.m. in New York. A designer turns the date into a local countdown without checking the time zone. The database could make people rush for the wrong reason, or make an eligible team miss the real cutoff.

## Keep the source's exact words before you tidy them

Record what closes: registration, a completed application, payment or receipt of supporting documents. Keep the exact time zone, the date the source gives and the page where someone can check it. If the organizer publishes only a date, store it as a date with the time unconfirmed. Don't invent 11:59 p.m. or apply your own time zone. Some opportunities stay open until they're full, or can close early. Treat those as different from a fixed timestamp.

| Source state | Display | Alert behavior |
|---|---|---|
| Fixed date, time and timezone verified | Original and correctly converted local time | Reminder can be scheduled |
| Fixed date with time missing | Date, time unconfirmed | Prompt to verify, no timed cutoff claim |
| Rolling or capacity-based | Rolling, with any documented conditions | Recheck status, no arbitrary countdown |
| Source conflict or purported deadline moved | Conflict or changed status with observation time | Pause firm alerts pending reconfirmation |

![Send timed reminders only for a verified fixed timestamp. Date-only, rolling and conflicting sources need distinct treatments.](/assets/research/dec26/a-deadline-database-that-does-not-invent-urgency-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

Say the primary source gives 4 p.m. on a December weekday in New York. If that date falls in Eastern Standard Time and the reader is in Los Angeles on Pacific Standard Time, that's 1 p.m. local, or 21:00 UTC (the world's reference time). Keep the date attached, and use a named time zone where you can. A different day, jurisdiction or daylight-saving change can shift the conversion. The iCalendar standard defines when a time is absolute, local to a time zone or "floating." [RFC 5545 iCalendar date-time syntax](https://www.rfc-editor.org/rfc/rfc5545#section-3.3.5) · [IANA Time Zone Database](https://www.iana.org/time-zones)

## Keep eligibility and deadlines separate

A real deadline doesn't matter if the applicant isn't eligible. Store geography, stage or applicant requirements, with the date of the evidence, as separate fields. Give someone the job of checking what an unclear condition means. At the point of action, show the primary application link, the current eligibility status and the official timestamp. Don't show a confident priority badge based only on how close a scraped deadline looks.

If the official page and another message from the organizer disagree, keep both and escalate to a reviewer. A new reading of the source might be a real update, or just a general description that doesn't apply to this round. Record when and why a status changed. Carry the correction through to calendar exports, active reminders and any summaries that used the old time.

## Treat stale alerts as a quality measure

Look back at recently expired records and count how many reminders were timed against a confirmed source. Track moved deadlines, unresolved conflicts and, where you can measure it fairly, how many users saw out-of-date information. A light weekly sample can catch a time-zone bug or a provider whose records often need rechecking. Check the source again right before any important submission. A good database tells you clearly what's confirmed, and gives you a direct way to check what isn't. [**lowob** groundcontrol](https://lowob.com/research/ground-control/)

## What we'd do

We'd store the organizer's exact wording and time zone, and show a countdown only when the deadline is verified.

1. **Record what closes,** in the source's words, with the link.
2. **Keep eligibility separate** from the deadline.
3. **Mark uncertain dates as uncertain.** Don't invent a midnight cutoff.
4. **When a date moves, update every reminder** and export that used it.

## Common questions

### Can a rolling grant have reminders?

Yes. Set a status recheck or preparation reminder and label the actual submission condition. A rolling program does not acquire a fixed deadline from that reminder.

### How do we handle a deadline in another time zone?

Store it exactly as the source states it, with the source's time zone, and convert only for display. If the source gives no time, show the date with "time unconfirmed."

### What should happen when a deadline moves?

Update the record, keep the old date in its history, and update every reminder and export that used it. Treat a stale alert as a quality problem to fix.

## Related research

- [groundcontrol: what to watch in 2027](https://lowob.com/research/ground-control/)
- [The Conference Calendar as a Commercial Intelligence System](https://lowob.com/research/the-conference-calendar-as-a-commercial-intelligence-system/)
- [The Travel and Calendar Assistant That Knows When to Ask](https://lowob.com/research/the-travel-and-calendar-assistant-that-knows-when-to-ask/)
- [How Do You Teach an AI to Understand Markets?](https://lowob.com/research/how-do-you-teach-an-ai-to-understand-markets/)

## Next move

Recheck the organizer's actual cutoff before letting the database tell someone when to apply.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=dec26-049)

Starts with a free one-hour consultation.

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources and notes

- [RFC 5545 iCalendar date-time syntax](https://www.rfc-editor.org/rfc/rfc5545#section-3.3.5)
- [IANA Time Zone Database](https://www.iana.org/time-zones)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). A Deadline Database Built on Verified Dates. **lowob** RESEARCH. Published 19 November 2026. https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/

```bibtex
@online{lowob2026adeadlinedatabasethatdoesnotinventurgenc,
  author  = {Wells, Chris},
  title   = {A Deadline Database Built on Verified Dates},
  organization = {lowob},
  date    = {2026-11-19},
  urldate = {2026-11-19},
  url     = {https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/}
}
```

Each chart has its own link (for example https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 19 November 2026: First published.
