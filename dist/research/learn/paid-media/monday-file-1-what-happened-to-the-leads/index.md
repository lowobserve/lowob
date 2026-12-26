# The Monday File, Part 1: What happened to the leads?

Source: https://lowob.com/research/learn/paid-media/monday-file-1-what-happened-to-the-leads/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-01
Updated: 2026-12-23

> Summary: Reconcile ad platform conversions, form receipts and CRM records for one week of paid search, and decide what to tell the owner.

Reconcile ad platform conversions, form receipts and CRM records for one week of paid search, and decide what to tell the owner. In this example, 20 live form requests led to 18 CRM records and four qualified leads so far, and two requests never arrived.

At 9 a.m. the owner forwards the platform dashboard with “$82.50 a lead?” in the subject, and at 9:04 the sales manager sends a screenshot of a rep's queue and says they only have four leads. Both are looking at figures the business should keep. The first report counts platform-attributed events, while the second refers to qualified CRM records.

## Monday records

| Extract | Friday snapshot | What the extract counts |
| --- | --- | --- |
| Approved pacing ledger | $1,375 | Cumulative planned media through Friday |
| Ad account | $1,650 | Recorded cumulative media through Friday |
| Ad account | 20 | Conversion events attributed under account rules |
| Web form provider | 22 | Unique confirmed receipts across all site traffic |
| Web form provider | 20 | Live receipts after removing two tagged test records |
| CRM | 18 | Distinct live records joined to those 20 receipts |
| Sales | 4 qualified, 7 rejected, 7 pending | Dispositions as of Friday for the 18 matched records |

The two unreconciled form records have real receipt IDs. There's also one CRM entry that came from a paid phone call and isn't in the form export. It belongs in the overall pipeline count, but keep it out of the 20-receipt comparison and review the call route separately.

| Receipt | Form time | Routing record | CRM lookup | Action to decide |
| --- | --- | --- | --- | --- |
| R019 | Friday 15:43 | Connector returned an authorization error | No matching record | Restore access and recover the request |
| R020 | Friday 16:08 | Connector timed out | No matching receipt ID | Search for a partial CRM write before retry |

## What the first diagnosis can support

The account is $275 ahead of plan, or 20%. The $82.50 figure is spend divided by platform-attributed conversion events, so it can't tell you the cost of a CRM-qualified lead. The form path delivered 18 of 20 live receipts, or 90%, and 11 of the 18 had been reviewed, with four of those eleven qualifying. Treat seven as pending and two as a delivery incident. [Module 3](https://lowob.com/research/learn/paid-media/module-3-run-the-monday-spend-meeting/) counts the same nine together as unresolved. It's a coincidence within this exercise that the platform and form reports both say 20, since their dates, attribution and scope can differ.

At this meeting, put the reserve decision on hold. Recover the two requests, check acknowledgment and look at the current form route. If new confirmed requests are still failing and there's no staffed fallback, pause or divert the affected traffic until the handoff works, and keep that decision specific to the broken route.

**What to tell the owner.** The $82.50 is a real figure, but it's the cost of one conversion as the ad account counts them. The media cost per qualified lead is $412.50 so far ($1,650 ÷ 4), and because that week's spend is already fixed, it can only hold or come down as the other nine requests get settled. If none of them qualify it stays at $412.50, and if all nine did it would be about $127 ($1,650 ÷ 13). So give the owner that range, say that two requests went missing and are being recovered, and name the day sales will be done reviewing. In Module 3, two of the nine turn out to qualify and the figure lands at $275.

![Bar chart: 22 confirmed receipts, 20 live after removing tests, 18 matched in the CRM, 11 reviewed by sales and 4 qualified.](https://lowob.com/assets/learning/case-01-reconciliation.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

**Exercise.** You have one hour and three people. Assign a buyer, a web or CRM operator and a sales lead, then write down each one's first action and what proof they bring back. Include how the buyer will handle new spend if the route still fails.

**Debrief.** The buyer records the pacing variance and checks which ads use the affected page, and the operator reconciles by receipt ID and confirms that a test reaches sales. Sales follows up using approved records and then separates recovered, pending, and rejected work. Reserve approval is still a separate decision.

The commercial maintenance firm in this course is fictional. Figures are illustrative worked examples built for this course; none come from client data.

## Next move

Want the budget, tracking and Monday meeting run for you? **lowob** REACH runs your ad platforms against goals you set together.

[Book **lowob** REACH →](https://lowob.com/contact/?offer=reach&source=learn) Starts with a free one-hour consultation. [Or compare paid media tools in **lowob** SYNAPSE →](https://lowob.com/synapse/stack/paid-media-and-creative-analytics/)
