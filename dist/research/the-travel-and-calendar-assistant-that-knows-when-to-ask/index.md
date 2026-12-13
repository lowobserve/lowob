# The Travel and Calendar Assistant That Knows When to Ask

*By [Chris Wells](https://lowob.com/about/#chris) · Published 18 November 2026 · 4-minute read · AI*


A travel assistant can find the flight and put a better option in front of you. Buying it, canceling the old ticket and telling a client about the change are each separate decisions with different consequences.

**IN SHORT:** Let a travel assistant gather options, work out the effect on your schedule and draft messages. Have the traveler approve the exact fare, terms and any outside changes before it acts.

**If you already know this:** recheck the fare and terms right before purchase. Prices move while people review options, and an approval only covers what the traveler saw.

A delayed flight would make a consultant miss dinner with a client. The assistant finds another flight that lands on time and drafts a new calendar invitation. That fare is $180 more than keeping the current booking, and the traveler has a private calendar entry the client shouldn't see. The assistant can help with the whole decision without making it for the traveler.

## Ask which changes are on the table

Separate finding options, holding time, buying travel, canceling bookings and telling other people. The traveler may want a recommendation and the wording of a reschedule without approving either. Record the exact fees, currency, refund terms, arrival time zone and the effect on existing plans. Where a calendar could expose private context, send an approved availability summary rather than raw event details.

| Alternative for illustrative delayed travel | Extra travel cost | Client schedule impact |
|---|---:|---|
| Keep delayed flight | $0 | Dinner at risk |
| Take earlier alternative | $180 | Dinner remains possible assuming on-time arrival |
| Keep flight and propose another dinner time | $0 | Requires approval of recipients, time and wording |

![The example compares keeping the delayed flight, paying $180 for an alternate or proposing a new time without changing the ticket.](/assets/research/dec26/the-travel-and-calendar-assistant-that-knows-when-to-ask-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

Prices can change while the traveler is looking. Before any approved purchase, recheck the fare, terms and itinerary against what was approved. If anything important has changed, the choice goes back to the traveler. Check the local arrival time and whether the date rolls past midnight. The iCalendar standard shows the difference between a local time with a time zone, an absolute UTC time (UTC is the world's reference time) and a "floating" time with no zone. That difference matters when the traveler and the host are in different places. [RFC 5545 iCalendar date-time syntax](https://www.rfc-editor.org/rfc/rfc5545#section-3.3.5)

## Keep the approval record short

A booking approval should name the traveler, the trip leg, the total price with known fees, the conditions and which existing reservation to keep or cancel. Calendar changes need their own approval. If the traveler approves the flight change, the client message can still wait in draft until it's approved too. Use a stable reference for the final reservation or invitation, so later requests can tell options from confirmed bookings. Temporary holds should show when they expire and whether they cost anything.

If someone answers a scheduling poll before the traveler sees it, the assistant can take that preference into account. That doesn't give it any new authority to buy things or explain why other times are unavailable. Keep travel plans private unless people need specific details to take part.

## Rehearse the failure cases in advance

Test an itinerary that crosses midnight, an option that disappears and an approved invitation whose recipient list has changed. If an airline temporarily loses track of the original booking, keep the decision record and avoid buying twice. Separate "confirmation received" from "request sent," so the traveler can see what's still open. A useful assistant shows the current state, the approval still needed and the fallback if the last option expires. [**lowob** CORTEX](https://lowob.com/cortex/) gives the wider personal-assistant context for separating workflows you own from permission to act.

## What we'd do

We'd let the assistant find and compare options freely, and stop it at the point where money or other people get involved.

1. **Split the jobs:** find options, hold time, buy, cancel, tell others.
2. **Show one approval card** with the fare, total price, terms and affected meetings.
3. **Check arrival time zones** and dates that roll past midnight.
4. **Rehearse a delay and a cancellation** before the trip.

## Common questions

### What can the assistant do automatically?

It can summarize available options and flag conflicts within granted access. Confirm consequential transactions and external changes using the rules of the relevant workflow.

### What should the approval card show?

The exact fare, total price, change and cancellation terms, the times in local time zones, and which meetings move. The traveler approves that card and nothing broader.

### What happens if the price changes after approval?

The assistant checks again before buying and asks again if anything differs. An approval covers what the traveler saw and nothing more.

## Related research

- [A Week With a Personal AI That Stays in Its Lane](https://lowob.com/research/a-week-with-a-personal-ai-that-does-not-take-over-your-life/)
- [The AI Assistant That Knows Too Much](https://lowob.com/research/the-ai-assistant-that-knows-too-much/)
- [A Deadline Database Built on Verified Dates](https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/)

## Next move

Give the traveler the option, total price, affected commitment and current terms in one place.

[See **lowob** CORTEX →](https://lowob.com/cortex/?source=dec26-044)

Your Personal OS, set up with you.

[Or try the Personal OS Builder →](https://lowob.com/cortex/builder/)

## Sources and notes

- [RFC 5545 iCalendar date-time syntax](https://www.rfc-editor.org/rfc/rfc5545#section-3.3.5)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). The Travel and Calendar Assistant That Knows When to Ask. **lowob** RESEARCH. Published 18 November 2026. https://lowob.com/research/the-travel-and-calendar-assistant-that-knows-when-to-ask/

```bibtex
@online{lowob2026thetravelandcalendarassistantthatknowswh,
  author  = {Wells, Chris},
  title   = {The Travel and Calendar Assistant That Knows When to Ask},
  organization = {lowob},
  date    = {2026-11-18},
  urldate = {2026-11-18},
  url     = {https://lowob.com/research/the-travel-and-calendar-assistant-that-knows-when-to-ask/}
}
```

Each chart has its own link (for example https://lowob.com/research/the-travel-and-calendar-assistant-that-knows-when-to-ask/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 18 November 2026: First published.
