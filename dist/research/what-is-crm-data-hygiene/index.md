# CRM Data Hygiene: What It Is, How Fast Data Decays, and a Monthly Checklist

Source: https://lowob.com/research/what-is-crm-data-hygiene/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-05-23
Updated: 2026-12-08
Function: Revenue

> Summary: CRM data hygiene keeps records accurate, unique and current. Sourced 2026 decay rates, a monthly checklist, and rules that stop the mess returning.

<section id="answer">

**CRM data hygiene is the ongoing practice of keeping customer records accurate, complete, unique, current and consistent.** It matters because data decays constantly: at least 23% of email addresses went bad in a year in ZeroBounce's 2025 data. Clean once and the rot returns within months, so hygiene is rules plus a short monthly check.

</section>

**IN SHORT:** Your CRM is going stale every week, because people change jobs, emails bounce and reps take shortcuts. A one-off cleanup fixes today and fades by next quarter. Stop new mess at the door with duplicate rules, picklists and automatic activity capture, then run a 30 to 60 minute check each month and track the counts.

## Key facts

| | |
|---|---|
| Email addresses that went bad in a year | At least 23% (ZeroBounce, 11 billion+ addresses checked in 2025; 28% the year before) |
| US sales VP and C-suite who changed jobs in 12 months | 12.25% (Lusha, measured September 2026) |
| Same measure, UK | 21.4% (Lusha, September 2026) |
| CRM users who said less than half their data is accurate and complete | 76% (Validity 2025, 602 respondents) |
| Marketers who say poor CRM data probably or definitely cost revenue | 62% (Validity 2026, 500 marketers, surveyed July 2026) |
| Organizations with a dedicated data owner or team | 41% (Validity 2026) |
| Marketers already using agentic AI that acts without human review | 45% (Validity 2026) |
| Time for a monthly hygiene check | Under an hour for most mid-size teams, once reports are saved |
| Last checked | November 28, 2026 |

## What is CRM data hygiene?

CRM data hygiene means your records are right, filled in, not duplicated, up to date and recorded the same way every time. Those are the five dimensions most data teams use:

| Dimension | What it means | What failure looks like |
|---|---|---|
| **Accuracy** | The value is true | Contact's title is two jobs out of date |
| **Completeness** | The fields you need are filled | Deal has no close date or next step |
| **Uniqueness** | One real thing, one record | "Acme Inc", "ACME" and "Acme, Inc." as three accounts |
| **Timeliness** | It reflects the world now | Opportunity "in negotiation" with no activity since spring |
| **Consistency** | Same thing, same format | Country stored as "US", "USA" and "United States" |

The key word is ongoing. A cleanup is a project with an end date. Hygiene is a habit: rules at the point of entry, data captured automatically so reps don't have to type it, and a small set of checks you run every month.

If you already know this: the useful distinction is between **decay** (the world changed and your record didn't) and **entry error** (the record was wrong or duplicated from day one). Decay needs refresh and verification. Entry error needs rules. Most teams buy enrichment to fix a rules problem.

## How fast does CRM data decay?

![Bar chart: 23% of email addresses went bad in 2025 (ZeroBounce); 12-month job-change rates for VP and C-suite contacts were 21.4% UK sales, 17.2% Germany sales, 13.7% US marketing, 12.3% US sales and 9.9% US engineering (Lusha, 2026).](https://lowob.com/research/what-is-crm-data-hygiene/lowob-crm-decay.svg)

Quickly, and the rate depends on what you measure. Two current, dated measurements are worth knowing:

| Measure | 12-month rate | Who measured it, how | Caveat |
|---|---|---|---|
| Email addresses invalid | At least 23% | ZeroBounce, from more than 11 billion addresses it verified January to December 2025 | Down from 28% in its prior report; ZeroBounce sells verification |
| US sales VP and C-suite job changes | 12.25% (25.67% over 24 months) | Lusha, its own contact database, cohort of about 140,000, September 12, 2026 | Counts detected job changes only, so it's a floor |
| UK sales VP and C-suite job changes | 21.4% | Lusha, cohort of 4,214 | Small cohort |
| Germany sales VP and C-suite job changes | 17.2% | Lusha, cohort of 4,204, August 2026 run | Small cohort |
| US marketing VP and C-suite job changes | 13.73% | Lusha, cohort of 147,825 | Floor |
| US engineering VP and C-suite job changes | 9.9% | Lusha, cohort of 94,692, August 2026 run | Floor |

Three things follow. First, a list goes stale at roughly 1% to 2% a month, every month, so a cleanup done in January is visibly worse by summer. Second, decay is uneven: the UK sales-leader rate is about 1.75 times the US rate in Lusha's numbers, so a European pipeline needs more frequent refresh. Third, these figures are floors. Lusha only counts job moves it detected, not title, phone or email changes, and it says so.

You'll see older, round "30% a year" or "70% a year" decay figures quoted widely. They are left out here because they couldn't be traced to a primary, dated measurement. Use the numbers above, and better still, measure your own: count bounces and "no longer at company" replies each month.

> **Both decay sources sell data or verification.** Their methodology is published and their numbers are specific, which is why **lowob** uses them, but treat them as directional.

## Why does CRM data hygiene matter?

Bad data costs money and trust. Validity's 2025 survey of 602 CRM users found 37% said they'd lost revenue as a direct result of poor data quality, and 76% said less than half their CRM data was accurate and complete. Its 2026 survey of 500 marketers, reported by MarTech in August 2026, found:

- 62% said poor CRM data probably or definitely cost their organization revenue.
- Nearly 69% had a revenue, pipeline or performance number challenged or walked back because the data was wrong. Among directors and above it was nearly 75%.
- Only 28% were very confident their CRM accurately showed campaign performance and revenue impact.
- Only 26% said more than three-quarters of their CRM data was accurate and complete.

Forecasting is where it hurts first. Back in 2020, Gartner found only 45% of sales leaders and sellers had high confidence in their forecast accuracy, and only 47% believed their organizations had high-quality data. The forecast is built from deal records. If close dates, stages and next steps are wrong, the forecast is wrong, however good the model on top.

Both Validity surveys are run by a vendor that sells data quality tools, so read them as directional rather than precise.

## Why does AI make CRM hygiene more urgent?

AI agents act on records directly, so a bad field becomes a bad action before anyone reviews it. A human rep sees a contact who left six months ago and skips them. An agent sends the email, scores the lead or updates the forecast.

The Validity 2026 survey puts numbers on it: 45% of marketers said they already use agentic AI that can act without human review, and two-thirds of organizations had increased the marketing decisions delegated to autonomous agents over the past year. Only 21% considered their CRM data very well prepared for the AI tools they use or plan to use. And 19% said they frequently presented or acted on an AI recommendation they later suspected was wrong.

The fix is to make the data it reads trustworthy, and to know which fields an agent is allowed to act on. The wider point is covered in [Your CRM Is the Company's Memory](https://lowob.com/research/company-brain/12-clean-data/).

## How do you stop bad data getting in?

Prevention beats cleanup. Four rules do most of the work:

1. **Matching and duplicate rules.** In Salesforce, matching rules find likely duplicates and duplicate rules decide what happens: alert the rep (who can bypass) or block the save. Each duplicate rule can use up to three matching rules. Block on contacts, alert on accounts and leads, and report on the bypasses. In HubSpot, the manage duplicates tool needs a Professional or Enterprise subscription; custom duplicate rules and bulk management need Data Hub Professional or Enterprise.
2. **Picklists in place of free text.** Country, industry, lead source and loss reason should be fixed lists. Free text guarantees inconsistency.
3. **Required fields at the right moment.** Make a field required when the rep can actually know it. Requiring loss reason at closed-lost works. Requiring budget at lead creation invites made-up values.
4. **Automatic capture.** Sync email and calendar activity so "last activity" is true without anyone typing it. Stale-deal checks only work if activity is captured.

Then one rule about people: name a single owner. In Validity's 2026 survey only 41% of organizations had a dedicated data governance team or owner. Without one, rules drift and nobody fixes them.

## The CRM data hygiene checklist

Save each check as a report so the monthly run is a quick review.

### Monthly (30 to 60 minutes)

- [ ] **Duplicate accounts and contacts** created this month. Merge or reject. HubSpot recalculates duplicates at least once a day.
- [ ] **Open deals with no activity in 90 days.** Close them, or get a real next step.
- [ ] **Open deals with a missing or past-due next step or close date.**
- [ ] **Closed-lost deals with no loss reason.**
- [ ] **Hard bounces and "no longer here" replies.** Mark contacts inactive and find the replacement at the account.
- [ ] **Records created by integrations or imports** this month. Spot-check 20 for format and ownership.
- [ ] **Log the counts.** A falling trend means the rules are working.

### Quarterly (half a day)

- [ ] Re-verify emails for contacts in active sequences or target accounts.
- [ ] Check job changes for your top accounts' buying committees.
- [ ] Review picklist values and kill "Other" if it's above 10% of entries (a **lowob** rule of thumb).
- [ ] Review duplicate rule bypass reports: who bypasses warnings, and why.
- [ ] Audit fields an AI agent reads or writes, and confirm their fill rate.

### Annually (a day or two)

- [ ] Delete or merge unused fields and properties. HubSpot's data quality tools flag duplicate, empty and unused properties.
- [ ] Review ownership: accounts owned by people who left.
- [ ] Re-baseline: what share of open pipeline has a current next step, a contact who still works there, and a close date in the future.

## Worked example: what decay does to a 20,000-contact CRM

These are illustrative numbers, using the decay rates above.

| Step | Calculation | Result |
|---|---|---|
| Contacts at the start of the year | | 20,000 |
| Email addresses gone bad in 12 months | 20,000 × 23% | About 4,600, roughly 380 a month |
| Senior US sales contacts (say 3,000) who change jobs | 3,000 × 12.25% | About 370 a year |
| Same 3,000 contacts if they were UK-based | 3,000 × 21.4% | About 640 a year |

If nobody touches the database, about one contact in four has a bad email by year end. If your sequencer sends to all of them, bounce rates rise and deliverability suffers across the whole domain. A monthly bounce sweep of around 380 records takes minutes once the report exists; a yearly cleanup of 4,600 takes days and arrives too late.

## What are the common mistakes?

| Mistake | Why it goes wrong | What to do instead |
|---|---|---|
| Treating hygiene as a project | Decay restarts the day after | Monthly checks and entry rules |
| Requiring too many fields | Reps type anything to save the record | Require fields only when the rep can know them |
| No owner | Rules drift; nobody fixes them | One named owner with authority over fields |
| Deleting records | Breaks history and attribution | Mark inactive or archive |
| Bulk merges without review | Some merges are permanent (HubSpot says merged records can't be reverted) | Set merge criteria, spot-check a sample first |
| Buying enrichment first | Enriches the duplicates too | Fix rules, then enrich |

## What **lowob** would do

1. **This week:** name one owner for CRM data and give them edit rights over fields and rules.
2. **Build the five monthly reports:** duplicates, stale deals, missing next steps, missing loss reasons, bounces. Run them once and write down the counts.
3. **Turn on duplicate rules:** block on contacts, alert on accounts and leads, and save a bypass report.
4. **Convert the three worst free-text fields to picklists.** Country, lead source and loss reason are usually the worst.
5. **Connect email and calendar sync** if it isn't on, so activity dates are real.
6. **Only then** look at enrichment and verification tools, and compare them on match rate for your own accounts.

## Common questions

### What is CRM data hygiene?

The ongoing practice of keeping CRM records accurate, complete, unique, current and consistent. It's a habit made of rules, automatic capture and a short monthly review. A one-off cleanup decays within months.

### How fast does CRM data decay?

Faster than most teams assume. ZeroBounce found at least 23% of email addresses went bad in 2025 data from more than 11 billion checks, and Lusha measured 12.25% of US sales VPs and C-suite changing jobs in 12 months, with 21.4% in the UK.

### How often should you clean CRM data?

Run a short check monthly, a deeper review quarterly, and a full audit once a year. Monthly checks take under an hour for most mid-size teams once the reports are saved.

### What are the most common CRM data problems?

Duplicate accounts and contacts, stale contacts who have left the company, open deals with no recent activity or no next step, closed-lost deals with no loss reason, and free-text fields that should be picklists.

### Who should own CRM data hygiene?

One named person, usually in RevOps or sales operations, with authority to change rules and fields. In Validity's 2026 survey only 41% of organizations had a dedicated data governance team or owner.

### Should you delete old CRM records?

Usually not. Mark them inactive or archive them so history, attribution and reporting stay intact. Merges are also permanent in some CRMs: HubSpot says merged records can't be reverted.

### Does bad CRM data matter more with AI?

Yes. AI agents act on records directly, so a wrong field can trigger outreach or scoring before anyone looks. In Validity's 2026 survey, 45% of marketers said they already use agentic AI that acts without human review.

### What tools help with CRM data hygiene?

Start with what your CRM already has: Salesforce matching and duplicate rules, HubSpot's duplicate management and data quality tools. Add enrichment or email verification tools only once the rules are in place.

## Next move

Build the five monthly reports this week and log the first counts. When you're ready to refresh contacts at scale, compare data providers in [Clay vs Apollo vs ZoomInfo](https://lowob.com/research/clay-vs-apollo-vs-zoominfo/), and if you're deciding where clean data should live, read [CRM vs CDP vs data warehouse](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Validity: The State of CRM Data Management in 2025](https://validity.com/resource-center/the-state-of-crm-data-management-in-2025)
- [MarTech: Marketers know AI is using bad data to make decisions (Validity State of CRM Data 2026), Aug 28, 2026](https://martech.org/marketers-know-ai-is-using-bad-data-to-make-decisions/)
- [ZeroBounce: Email List Decay Report 2026](https://zerobounce.net/email-list-decay)
- [MarTech Cube: ZeroBounce 2026 Email List Decay Report release, Feb 27, 2026](https://www.martechcube.com/?p=291987)
- [Lusha: B2B data decay rate, measured (Sep 2026)](https://lusha.com/blog/b2b-data-decay-rate-measured/)
- [Gartner: Less than 50% of sales leaders and sellers have high confidence in forecasting accuracy (Feb 12, 2020)](https://www.gartner.com/en/newsroom/press-releases/2020-02-12-gartner-says-less-than-50--of-sales-leaders-and-selle)
- [Salesforce Trailhead: Duplicate Management, matching and duplicate rules](https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2)
- [HubSpot Knowledge Base: Manage duplicate records](https://knowledge.hubspot.com/records/manage-duplicate-records)
- [HubSpot Knowledge Base: Data quality tools](https://knowledge.hubspot.com/reports/data-quality-command-center)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 28, 2026: Added sourced 2026 decay rates (ZeroBounce email decay, Lusha job-change rates), a decay chart, a monthly, quarterly and annual checklist, a worked example, Salesforce and HubSpot duplicate tooling details, a mistakes table and eight FAQs. Kept the Validity 2025 and 2026 findings and the Gartner forecasting data.
