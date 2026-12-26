# Module 2: Follow one lead through the stack

Source: https://lowob.com/research/learn/paid-media/module-2-follow-one-lead-through-the-stack/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-01
Updated: 2026-12-23

> Summary: Trace one lead from ad click to CRM record and sales decision, and run the launch checks that catch a broken form before spend does.

Trace one lead from the ad click to the CRM record and the sales decision, and run the launch checks that catch a broken form before you spend on it.

**Outcome.** Trace a test request from landing page to CRM and identify each system’s job.

On Thursday the buyer shows a conversion in the ad account and the salesperson can't find the request. It could be a tag that fires on a button click, a form that never saved, or a routing rule that put a real lead in the wrong queue. The way to find out is to sit down with the web lead and follow a test request together.

![Flow diagram: ad click, landing page, form receipt, CRM record and sales decision, with approved CRM outcomes fed back to the ad platform.](https://lowob.com/assets/learning/growth-02-lead-through-the-stack.svg)

*Chart:* ***lowob*** *RESEARCH.*

To begin with you need the buying platform, the current site and form, a browser measurement setup, the CRM, and a shared ledger. In this case Google Ads owns delivery and spend, Google Tag Manager and Tag Assistant help check browser events, GA4 helps inspect the site journey, and the CRM owns sales status. One tool can cover several jobs, and your team may already have equivalents.

Write down the campaign identifiers you're able to collect and retain under your team's policy, plus a lead ID, inquiry timestamp, CRM owner, and disposition with stage timestamp. Use a successful form submission as the inquiry event. Then refresh the confirmation screen and try a failed submission too. If one test produces two events or two leads, fix the trigger or deduplication before you compare performance.

| Test | Expected result |
| --- | --- |
| Invalid form | Error shown, zero new leads, zero inquiry events |
| Valid test request | One inquiry event, one CRM record, one routing notification |
| Refresh after success | Zero additional inquiry events or records |
| Sales changes test lead to qualified | One stage transition with the correct time and record ID |

Tag Assistant shows you what fired in the browser, while the CRM and alert inbox tell you whether the lead arrived and reached the right person. Once your sales stages are reliable, look at feeding approved CRM outcomes back into Google Ads using enhanced conversions for leads and Data Manager. If your CRM already uploads them, check how, because Google says these uploads moved to its Data Manager API from June 15, 2026 and get blocked in the older Google Ads API. Check import diagnostics, duplicates, volume and delay before you rely on that signal for bidding. [Tag troubleshooting](https://support.google.com/google-ads/answer/9148089) · [Enhanced conversions for leads](https://support.google.com/google-ads/answer/15713840) · [Implementation checklist](https://support.google.com/google-ads/answer/16782203)

**What a phone test looks like.** Call the number on the landing page yourself, once during working hours and once after hours, and let the intake team know it's a test. The answered call should reach the right queue and leave one CRM record with the outcome stored under it. The missed call should create a callback task that a named person receives. The phone system's call log tells you whether the call happened, the CRM tells you what came of it, and whoever runs intake owns the check. Then call again from the same number to see whether it opens a second lead.

**Practice.** Write a launch check for a form and for a phone inquiry, and give each one a source of truth, an owner and visible evidence of success. Use test data, and keep personal information out of ordinary analytics fields and shared exports.

Don't expect phone leads to show up in the form export. In [Part 1 of the Monday file](https://lowob.com/research/learn/paid-media/monday-file-1-what-happened-to-the-leads/), one paid phone call has a CRM record and no form receipt, so it counts in the pipeline but stays out of the form comparison. The same exercise shows why the form check matters too. Two of 20 live form requests never reached the CRM, in a week when the firm spent $1,650 on media.

The commercial maintenance firm in this course is fictional. Figures are illustrative worked examples built for this course; none come from client data.

## Next move

Want the budget, tracking and Monday meeting run for you? **lowob** REACH runs your ad platforms against goals you set together.

[Book **lowob** REACH →](https://lowob.com/contact/?offer=reach&source=learn) Starts with a free one-hour consultation. [Or compare paid media tools in **lowob** SYNAPSE →](https://lowob.com/synapse/stack/paid-media-and-creative-analytics/)
