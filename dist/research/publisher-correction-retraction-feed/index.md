# How to Design a Correction and Retraction Feed for AI Partners

Source: https://lowob.com/research/publisher-correction-retraction-feed/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Revenue
Research checked: 2026-11-29

> Summary: Give AI partners stable record IDs, versions and change types so corrections and withdrawals reach the product. Three events to test and recovery drills to run.

<section id="answer">

**A correction and retraction feed gives each article an ID that survives revisions, plus a version number and change type, so a buyer's AI product can replace corrected text and remove withdrawn items.** Test corrections, withdrawals and late-arriving old versions before launch, and agree who responds if one is missed.

</section>

**IN SHORT:** A corrected web page doesn't fix the copies in a partner's index. IPTC's NewsML-G2 shows how to reissue items with the same ID and a new version. Build the drill into launch acceptance and keep receipts both sides can reconcile.

## Key facts

| | |
| --- | --- |
| Core fields | Stable record ID, version, change type |
| Reference model | IPTC NewsML-G2 versioning |
| Events to test | Correction, withdrawal, late replay of an old version |
| Rule | The latest eligible state always wins |
| Agree | Replay checkpoints and who gets paged |


![Key facts: Core fields: Stable record ID, version, change type; Reference model: IPTC NewsML-G2 versioning; Events to test: Correction, withdrawal, late replay of an old version](https://lowob.com/assets/research/batch-3/publisher-correction-retraction-feed.svg)

## How do corrections reach an AI product?

A publisher corrects a number on its site. The AI product still quotes the old number two days later. Before blaming its answer engine, ask what message the buyer received, whether it acted on the message and how the publisher would know. A corrected webpage alone can leave the same stale record in several downstream systems.

We'd give the publisher and buyer a shared record ID that survives revisions, then attach a version and a change type. IPTC's NewsML-G2 guidance provides an established example of reissuing items with the same identifier and a new version, with metadata to distinguish updates and corrections. A buyer can use a simpler delivery format and preserve the same underlying discipline.

| Event | Illustrative record | Buyer action to test |
|---|---|---|
| Correction | Article A-103, version 4, corrects version 3 | Replace indexed text and invalidate the stale retrieval result |
| Withdrawal | Article A-103, version 5, withdrawn | Remove it from active retrieval and confirm treatment of cached outputs |
| Replay | Version 4 arrives again after version 5 | Keep version 5 as the current state and log the repeat |

Define the handling promise together. What happens if the buyer misses a full day of events? Can it replay from a checkpoint? Who gets paged if a withdrawal isn't acknowledged? Make the receiver test an older event arriving late so one retry can't restore content that's been withdrawn. Give the publisher a receipt it can reconcile with the outgoing record.

We'd put the drill in the launch acceptance test. A clean initial import is one milestone. The feed earns trust over time when the buyer can reliably show that changes reached the product the customer actually uses.

## Treat recovery as a product feature

Send an update twice, deliver an earlier version late and interrupt the feed before a withdrawal. The buyer should confirm that the latest eligible state prevails. Save acknowledgments and clock times so the publisher can reconcile the event list.

Write down who can replay and who must respond when a correction is overdue. The commercial promise should cover what the team can demonstrate downstream.

## What we'd do

1. Assign a record ID that never changes across revisions, and version each change.
2. Label each event: update, correction or withdrawal.
3. Test a correction, a withdrawal and an older version arriving after a newer one.
4. Agree replay from a checkpoint and an escalation contact for unacknowledged withdrawals.
5. Keep acknowledgments with timestamps so the publisher can reconcile delivery.

## Common questions

**Why do AI tools keep showing corrected information?**
Often because the buyer's index never received or acted on the correction. A versioned feed with acknowledgments closes that gap.

**What standard can publishers use?**
IPTC's NewsML-G2 is an established model for reissuing items with the same ID and a new version. Simpler formats can follow the same rules.

**What happens if an old version arrives late?**
The receiver should keep the newest state and log the repeat, so a retry can't restore withdrawn content.

**Who is responsible if a withdrawal isn't applied?**
Name an owner on each side in the agreement, with a response time.

## Next move

Pick one corrected article from last month and ask each AI partner what their product shows for it today.

Related: [Sponsorships, events, newsletters and podcasts](https://lowob.com/research/sponsorships-events-newsletters-podcasts/)

## Sources

- [IPTC NewsML-G2 guidelines](https://iptc.org/std/NewsML-G2/guidelines/)

*Written by Chris Wells, **lowob**.*
