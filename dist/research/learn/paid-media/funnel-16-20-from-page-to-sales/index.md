# Funnel Lessons 16 to 20: From Landing Page to Sales Handoff

Source: https://lowob.com/research/learn/paid-media/funnel-16-20-from-page-to-sales/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-01
Updated: 2026-12-23

> Summary: Five short lessons: build the landing page, decide what to gate, send the follow-up people asked for, hand leads to sales and track it in GA4.

Five short lessons on the second half of the funnel, which covers the landing page, what to gate, the first follow-up, the handoff to sales and how to count it all. The examples follow a made-up commercial maintenance firm.

## Lesson 16: Build the landing page around the promise

A visitor follows a link offering a sample assessment and lands on a page that leads with corporate history and hides the sample under a button labeled “Learn more.” The top of the page should explain what the visitor gets. Give one sample, who it's for, the time involved and a next step, and place proof near the claim it supports. Someone arriving from search should understand the page without reading the guide first.

### Draft the page from the form backward

Start with the fields the firm wants to collect. If sales needs location and service type to route the inquiry, explain that on the page, but if the form requires a detailed equipment inventory that sales won't use until later, see whether it can wait. Read the confirmation message next, because the page can't promise a walk-through today if the confirmation tells the buyer to wait two days for an initial call.

Use one accurate proof block near the offer. A sample assessment agenda is a good fit because it shows what the buyer is requesting. Only use a testimonial if the team has permission, wherever it sits on the page, and keep it next to the offer only if it speaks to the same decision.

**Page test.** Ask a new reader to tell you who the offer is for, what happens next and when they expect to hear back, then compare their answers to what the intake team can deliver.

**Try it.** Sketch a landing page for the assessment with a headline, one proof block and one action.

**Check your work.** Use “Request a commercial site assessment” and say what happens during the visit, which sites fit and how the team follows up.

## Lesson 17: Decide what to give away and what to gate

The checklist is useful on its own and earns trust when readers can see it, while an editable planning workbook may justify an optional email delivery step. Decide what the exchange is worth to a reader and whether the business can honor it, and ask only for the fields you need for delivery or follow-up. Then test form errors, duplicate submissions, mobile usability and what happens after confirmation.

### Count the cost of the gate

Say twenty people give you an email address for a checklist, and eight of them can't find the download because the delivery message is delayed. Of the twelve who receive it, three are ready to speak with sales. Without testing delivery and intent, a report could describe this as twenty healthy conversions. Open access might have helped more people use the guide, while a separate assessment action would have preserved the signal sales needs.

![Bar chart: 20 people signed up for a gated checklist, 12 received it and 3 were ready to speak with sales.](https://lowob.com/assets/learning/funnel-17-gated-checklist.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

Decide which parts readers can inspect first, whether you need their details to deliver the rest, and what you'll send. Describe the exchange plainly on the page and the form. Review eligible follow-up permissions separately from the ability to deliver the requested asset.

**Wire the comparison.** Track asset usage where feasible, along with successful deliveries and qualified actions, and judge the gate by the outcome the team wanted from it.

**Try it.** Choose one asset to publish openly and a second action to gate. Explain the exchange.

**Check your work.** Publish the checklist, then offer optional delivery of the editable workbook and state what email the reader should expect.

## Lesson 18: Follow up at the speed of the promise

A reader requests the workbook at noon and gets a sales pitch the next morning with no workbook. They asked for a tool and the business sent something else, so deliver the thing first. Later messages, where the reader's permissions support them, can show one example, answer a common question and invite the next move. Suppress nurture for people who have already booked or opted out.

### Write the email a reader expected

“Here's the workbook” is a good first subject line because it completes the transaction. Inside, put the link first and show one row to fill in. If the next message offers help, give it a separate purpose, such as explaining what to do if last year's callout costs aren't available. Save the offer to book for the point where it answers the next question.

Test from a new address, and check whether a delivery failure makes a support task, whether opting out suppresses optional nurture, and whether someone with a scheduled assessment stops getting invitations. Map the flow before you pick an email platform.

**Review.** Put the delivery message and the next two messages next to the original form promise, and strike any line that depends on the reader having agreed to something you didn't ask for.

**Try it.** Write the outline for a delivery message and two optional follow-ups.

**Check your work.** Send the workbook and a short usage tip first, then follow with a worked example and, if the person is eligible, an assessment invitation.

## Lesson 19: Connect the handoff to real sales work

An organic reader submits a request on Friday, and the CRM assigns it to a rep who is away. A routing workflow should use territory and availability, assign a backup and track first response. Give the recipient enough information to follow up on what was requested. Use one record ID for the lead and save the qualification outcome, so reporting can distinguish a delay from an irrelevant inquiry.

### Decide who owns the lead on Friday afternoon

The automation says it succeeded, and it did assign the request to the right territory, but the rep took Friday off. The lead waited until Monday and hired another provider. To catch that, check that assignment, notification and acknowledgment each leave a distinct record. The CRM owner also needs a fallback for when a territory is unknown, an inbox is unstaffed or the assigned person misses a response deadline.

Record response time from an agreed timestamp and decide which days count. Then separate wrong territory, wrong service, pending contact and unqualified for other reasons, because otherwise sales may mark everything it didn't reach as “poor quality” and send the buyer back to adjust a campaign that wasn't the problem.

**Run the drill.** Submit a fictional lead out of hours, check who sees it, and confirm how to find the CRM record the following morning.

**Try it.** Simulate an out-of-territory request and an in-territory request with an unavailable owner.

**Check your work.** Route the first to the appropriate fallback and document the disposition, then route the second to a backup and confirm notification.

[Apply this in The Monday file](https://lowob.com/research/learn/paid-media/monday-file-3-automate-the-recovery/)

## Lesson 20: Instrument the funnel without counting ghosts

For the browser, define article view, service-page view and successful inquiry, and test whether the event fires only after the action. For sales, record timestamps and deduplicate by CRM record ID. Use scoped funnel reports and compare cohorts over the same period. A closed funnel answers what happened after a defined entry step, while an open funnel allows visitors to enter at later steps and can help explain the other paths people take.

### Keep a contract for each event

A visitor hits submit, sees a network error, then refreshes. The ordinary browser event should represent the moment you meant to measure, and the business record says whether the request was saved. If the page and CRM totals differ, investigate each layer, because one user can submit twice, one event can fail to arrive, and different reports can assign the same event to different periods.

Give every event a trigger, unit, exclusion and owner. Record what can be joined, with what identifiers and within what retention and access constraints. Before you read aggregate performance, review the data with synthetic test records.

**Example.** Define an accepted inquiry as a saved submission with one unique submission ID, and treat the CRM as the qualification record. Use the website report to investigate the path people took, and show any mismatch openly.

**Try it.** Write the event name, trigger, unit and source for three steps.

**Check your work.** One accepted inquiry is a confirmed form submission, and CRM qualification is a separate stage. Document which journeys you can't join.

[GA4 funnel exploration](https://support.google.com/analytics/answer/9327974)

The commercial maintenance firm in this course is fictional. Figures are illustrative worked examples built for this course; none come from client data.

## Next move

Want the budget, tracking and Monday meeting run for you? **lowob** REACH runs your ad platforms against goals you set together.

[Book **lowob** REACH →](https://lowob.com/contact/?offer=reach&source=learn) Starts with a free one-hour consultation. [Or compare paid media tools in **lowob** SYNAPSE →](https://lowob.com/synapse/stack/paid-media-and-creative-analytics/)
