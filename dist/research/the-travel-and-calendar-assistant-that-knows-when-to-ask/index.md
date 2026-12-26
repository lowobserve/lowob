# The Travel and Calendar Assistant That Knows When to Ask

Source: https://lowob.com/research/the-travel-and-calendar-assistant-that-knows-when-to-ask/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-18
Updated: 2026-12-23
Function: Cortex

> Summary: Let an AI travel assistant gather options and draft messages, then approve fares and anything sent to others yourself. A worked delay example.

**In short:** A travel assistant can gather options, work out what they'd do to your schedule and draft messages. Before it acts, have the traveler approve the exact fare, terms and any outside changes.

A travel assistant can find the flight and put a better option in front of you, but buying it, canceling the old ticket and telling a client about the change are each separate decisions with different consequences.

**If you already know this:** recheck the fare and terms right before purchase. Prices move while people review options, and an approval only covers what the traveler saw.

Say a delayed flight would make a consultant miss dinner with a client. The assistant finds another flight that lands on time and drafts a new calendar invitation, but that fare is $180 more than keeping the current booking, and the traveler has a private calendar entry the client shouldn't see. The assistant can help with the whole decision without making it for the traveler.

## Ask which changes are on the table

Treat finding options, holding time, buying travel, canceling bookings and telling other people as separate jobs. The traveler may want a recommendation and the wording of a reschedule without approving either. Record the exact fees, currency, refund terms, arrival time zone and the effect on existing plans. Where a calendar could expose private context, send an approved availability summary instead of the raw event details.

| Alternative for illustrative delayed travel | Extra travel cost | Client schedule impact |
| --- | --- | --- |
| Keep delayed flight | $0 | Dinner at risk |
| Take earlier alternative | $180 | Dinner remains possible assuming on-time arrival |
| Keep flight and propose another dinner time | $0 | Requires approval of recipients, time and wording |

![The example compares keeping the delayed flight, paying $180 for an alternate or proposing a new time without changing the ticket.](https://lowob.com/assets/research/dec26/the-travel-and-calendar-assistant-that-knows-when-to-ask-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

Prices can change while the traveler is looking. Before any approved purchase, recheck the fare, terms and itinerary against what was approved. If anything important has changed, the choice goes back to the traveler. Check the local arrival time and whether the date rolls past midnight. The iCalendar standard shows the difference between a local time with a time zone, an absolute UTC time (UTC is the world's reference time) and a "floating" time with no zone, and that matters when the traveler and the host are in different places. [RFC 5545 iCalendar date-time syntax](https://www.rfc-editor.org/rfc/rfc5545#section-3.3.5)

## Keep the approval record short

A booking approval should name the traveler, the trip leg, the total price with known fees, the conditions and which existing reservation to keep or cancel. Calendar changes need their own approval. If the traveler approves the flight change, the client message can still sit in draft until it's approved too. Use a stable reference for the final reservation or invitation, so later requests can tell options from confirmed bookings. Temporary holds should show when they expire and whether they cost anything.

In the delay example, that means two approvals. The first covers the flight: $180 more, the arrival time in local time, the refund terms and what happens to the delayed ticket. The second covers the note to the client, with the exact wording and who gets it.

The order matters too, because either fix makes the other one pointless. If the client agrees to another dinner time, the $180 buys nothing, and if the new flight is booked, there's no need to move dinner. So if the fare can be held for free, the traveler can ask the client first and let the hold go if the answer is yes. If it can't be held, they have to pick one before anything goes out, and the assistant should say that plainly and show how long they've got to decide.

If someone answers a scheduling poll before the traveler sees it, the assistant can take that preference into account, but that doesn't give it any new authority to buy things or explain why other times are unavailable. Keep travel plans private unless people need specific details to take part.

## Rehearse the failure cases in advance

Test an itinerary that crosses midnight, an option that disappears and an approved invitation whose recipient list has changed. If an airline temporarily loses track of the original booking, keep the decision record and avoid buying twice. Separate "confirmation received" from "request sent," so the traveler can see what's still open. A useful assistant shows the current state, the approval still needed and the fallback if the last option expires. [**lowob** CORTEX](https://lowob.com/cortex/), **lowob**'s personal OS offer, deals with the same line between preparing something and acting on it.

## What lowob would do

Let the assistant find and compare options freely, and stop it at the point where money or other people get involved.

1. **Split the jobs:** find options, hold time, buy, cancel, tell others.
2. **Put the fare, total price, terms and affected meetings on one approval card,** and approve messages to other people separately.
3. **Check arrival time zones** and dates that roll past midnight.
4. **Rehearse a delay and a cancellation** before the trip.

## Common questions

### What can the assistant do automatically?

It can summarize available options and flag conflicts within the access you've granted. Anything that spends money, cancels a booking or changes plans with other people should wait for the traveler's approval.

### What should the approval card show?

The exact fare, total price, change and cancellation terms, the times in local time zones, and which meetings move. The traveler approves that card and nothing broader.

### What happens if the price changes after approval?

The assistant checks again before buying, and if anything differs it asks again. An approval covers what the traveler saw and nothing more.

## Sources and notes

- [RFC 5545 iCalendar date-time syntax](https://www.rfc-editor.org/rfc/rfc5545#section-3.3.5)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Travel and Calendar Assistant That Knows When to Ask. **lowob**. Published November 18, 2026, updated December 23, 2026. [https://lowob.com/research/the-travel-and-calendar-assistant-that-knows-when-to-ask/](https://lowob.com/research/the-travel-and-calendar-assistant-that-knows-when-to-ask/)

BibTeX

```
@online{lowob2026thetravelandcalendarassi,
  author  = {{lowob RESEARCH}},
  title   = {The Travel and Calendar Assistant That Knows When to Ask},
  organization = {lowob},
  date    = {2026-11-18},
  url     = {https://lowob.com/research/the-travel-and-calendar-assistant-that-knows-when-to-ask/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Worked the delayed flight example through to a decision, including what to ask first.
- Nov 18, 2026: First published.

## Next move

Put the option, total price, affected commitment and current terms in front of the traveler in one place.

[See **lowob** CORTEX →](https://lowob.com/cortex/?source=dec26-044) · [Or try the Personal OS Builder →](https://lowob.com/cortex/builder/)
