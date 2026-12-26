# What Is Lead Source Attribution?

Source: https://lowob.com/research/what-is-lead-source-attribution/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-09
Updated: 2026-12-24
Function: Growth

> Summary: Lead source attribution records where each lead and deal came from, so a firm can see which channels produce revenue. How it works, and where it misleads.

Lead source attribution is the practice of recording where each lead came from and carrying that source through to the opportunity and the revenue it produces. In most CRMs it starts as a single field holding one value, which means it captures first touch only. It answers "which channels bring us business" well enough to steer spend, as long as the source list is fixed, the field is protected, and nobody mistakes it for proof of cause.

## What lead source attribution means

Every commercial team wants to know which activity produced its revenue, and lead source attribution is the simplest way to answer that. You tag each lead with its origin, then follow the tag through to the deal and its value.

In Salesforce, Lead Source is a standard picklist with defaults such as Web, Phone Inquiry, Partner Referral, Trade Show, Word of mouth, Employee Referral and Other. Each lead holds one value, and on conversion the contact, the account and the opportunity can inherit it. A Salesforce Ben guide notes a common trap, which is that the opportunity inherits the lead source only when it's created during conversion or from the contact. If you create it from the account page, the source gets dropped.

HubSpot works differently. A deal's Original Traffic Source comes from the associated contact with the earliest activity, and a separate Record Source property records how the deal was created.

| Approach | What it credits | Strength | Weakness |
| --- | --- | --- | --- |
| Lead source field (first touch) | The first recorded origin | Simple, complete, cheap | Ignores everything after first touch |
| Last touch | The final interaction before conversion | Easy to track online | Overcredits search and direct traffic |
| Multi-touch (rules-based) | Several touches by fixed weights | Shows the journey | Weights are arbitrary |
| Data-driven (algorithmic) | Touches by modeled contribution | Adapts to data | Opaque, needs volume |
| Self-reported | What the buyer says | Captures untracked channels | Memory is imperfect |

## Why it matters for a commercial team

### Budget follows the field

Whatever the source field says is what gets funded. If referrals get recorded as "Web" because the buyer filled in a form after a colleague recommended the firm, the referral program looks worthless and the website looks brilliant. You're making budget decisions off that field, so its definitions need the same care as stage definitions.

### Most of the journey is invisible

6sense's 2025 research found buyers were about 60% through their purchasing process before engaging sellers, down from about 70% a year earlier, and its 2026 report puts first contact at about 59%, with the buyer's side initiating 82% of those contacts. Gartner reported in 2020 that buyers spend only 17% of their purchase time meeting potential suppliers. So tracking sees the form fill but rarely sees the conversation that caused it. 6sense is a vendor and its figures are survey-based, though they point the same way as Gartner's.

### The tools have narrowed the choice

In April 2023 Google announced that first-click, linear, time-decay and position-based models would be removed from Google Ads and GA4, with remaining conversion actions switched to data-driven attribution from September 2023. Last click remains available. So if you're a mid-size B2B firm, web analytics won't settle the attribution question on its own, and the CRM record has to.

## How to set it up so it can be trusted

1. **Fix the list.** Settle on eight to twelve source values, each defined in one sentence, and add a dependent "source detail" field for the campaign or event name.
2. **Protect the field.** Make the source field read-only for users who don't need to edit it, as Salesforce Ben recommends, and send corrections through the RevOps owner.
3. **Ask the buyer.** Add an open "How did you hear about us?" question to inquiry forms and first calls. Record the answer alongside the tracked source.
4. **Fill account source.** Set a value on existing accounts, even "unknown", so later conversions do not overwrite history.
5. **Compare quarterly.** Put tracked source and self-reported source side by side. Large gaps show which channels tracking undercounts.
6. **Treat it as correlation.** Attribution shows you where deals entered, but it can't show what caused them. Testing cause needs holdouts, covered in [Attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/).

AI tools will group deals by source too. If the list is fixed and the value is protected, an AI system can do that without inventing categories.

## What lowob would do

- **One field, first touch.** The standard lead source field only records the origin, so don't expect the full journey from it.
- **Ask as well as track.** Self-reported source captures referrals and conversations that tracking cannot see.
- **Protect the original value.** Overwritten sources destroy the history the field exists to keep.
- **Do not read it as cause.** Attribution hands out credit, while incrementality tests whether a channel made a difference.

## Common questions

### What is lead source attribution?

It's recording where each lead came from and carrying that source through to the opportunity and revenue, so you can compare channels by the business they produce.

### What is the difference between lead source and attribution?

Lead source is usually a single first-touch field. Attribution is the broader practice of assigning credit, which may spread it across several touches.

### What attribution models are left in GA4?

After Google's 2023 changes, data-driven and last-click attribution remain. First-click, linear, time-decay and position-based were removed.

### Is self-reported attribution reliable?

It is imperfect but useful. Buyers' answers capture channels like referrals and peer conversations that tracking misses, so it works best alongside tracked source.

## Sources and notes

- [Salesforce Ben, Let's Talk About Salesforce Lead Source](https://www.salesforceben.com/lets-talk-about-salesforce-lead-source), updated February 2024. Practitioner guide to the standard field and conversion mapping.
- [HubSpot Knowledge Base, HubSpot's default deal properties](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties). Vendor documentation for Original Traffic Source and Record Source.
- [Google Ads Help, First click, linear, time decay, and position-based attribution models are going away](https://support.google.com/google-ads/answer/13427716), April 2023.
- [6sense via Business Wire, 6sense Launches 2024 Buyer Experience Report](https://www.businesswire.com/news/home/20241009142556/en/6sense-Launches-2024-Buyer-Experience-Report-Unveiling-Global-B2B-Buyer-Trends), October 2024. Vendor-run buyer survey.
- [6sense via Business Wire, 2025 Buyer Experience Report](https://www.businesswire.com/news/home/20251112018032/en/), November 12, 2025. Vendor-run survey of more than 4,000 buyers.
- [6sense, 2026 Buyer Experience Report](https://6sense.com/buyer-experience-report-2026). Vendor-run buyer survey.
- [Gartner, Gartner Says 80% of B2B Sales Interactions Between Suppliers and Buyers Will Occur in Digital Channels by 2025](https://gartner.com/en/newsroom/press-releases/2020-09-15-gartner-says-80--of-b2b-sales-interactions-between-su), September 2020.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Lead Source Attribution?. **lowob**. Published August 9, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-lead-source-attribution/](https://lowob.com/research/what-is-lead-source-attribution/)

BibTeX

```
@online{lowob2026whatisleadsourceattribut,
  author  = {{lowob RESEARCH}},
  title   = {What Is Lead Source Attribution?},
  organization = {lowob},
  date    = {2026-08-09},
  urldate = {2026-08-09},
  url     = {https://lowob.com/research/what-is-lead-source-attribution/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added 6sense's 2026 figure for when buyers first contact a seller.
- December 23, 2026: Added the 6sense 2025 and 2026 reports as sources and corrected which one the first-contact figure comes from.
- Aug 9, 2026: First published.

## Next move

Pull the last 20 won deals and ask each owner how the client first heard of the firm, then compare the answers with the recorded lead source and count how many differ.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
