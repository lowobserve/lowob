# How to build a golden record in HubSpot or Salesforce

Source: https://lowob.com/research/how-to-build-a-golden-record-in-hubspot-or-salesforce/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Build a golden record in HubSpot or Salesforce: match rules, merge and survivorship settings, plan limits, and when to add an MDM tool.

**To build a golden record in HubSpot, tune Manage duplicates and, on Data Hub Pro or Enterprise, custom merge rules. In Salesforce, set matching and duplicate rules, then use Data 360 (formerly Data Cloud) identity resolution if you need to unify records across systems. Merges in HubSpot can't be reverted, so export a backup first.**

**IN SHORT:** A golden record is the one version of a customer or company you trust, built from several duplicate or partial records. Both CRMs can do a good part of this natively, but how far you get depends on your plan, and the plan limits are listed below.

## Key facts

| Fact | Detail |
| --- | --- |
| HubSpot detection | Compares property values daily and when contacts or companies are created ([HubSpot](https://knowledge.hubspot.com/records/manage-duplicate-records)) |
| HubSpot contact matching | First Name, Last Name, Email, IP country, Phone, Zip Code, Company Name ([HubSpot](https://knowledge.hubspot.com/records/manage-duplicate-records)) |
| HubSpot custom merge rules | Data Hub Pro or Enterprise; up to five criteria checked in order; up to 20 property overrides per rule ([HubSpot](https://knowledge.hubspot.com/records/manage-duplicate-records)) |
| HubSpot pair limits | Individual: up to 10,000 pairs; bulk: 30,000 (Pro) or 100,000 (Enterprise) ([HubSpot](https://knowledge.hubspot.com/records/manage-duplicate-records)) |
| Salesforce duplicate rules | Up to five active duplicate rules per object, each with up to three matching rules ([Salesforce Help](https://help.salesforce.com/s/articleView?language=en_US&id=sales.duplicate_rules_overview.htm&type=5)) |
| Salesforce Data Cloud | Up to two identity resolution rulesets; unified profiles within 24 hours of first publish, then daily ([Trailhead](https://trailhead.salesforce.com/content/learn/modules/data-and-identity-in-salesforce-cdp/configure-identity-resolution-rules)) |
| Reconciliation rule types | LastUpdated, MostFrequent, SourceSequence ([Salesforce Developers](https://developer.salesforce.com/docs/atlas.en-us.242.0.chatterapi.meta/chatterapi/connect_requests_cdp_identity_resolution_reconciliation_rul.htm), an older version of the Connect API reference) |
| Price of these features | Not covered here. Data Hub and Data Cloud pricing weren't researched. |

Plan names and limits change often. **lowob** rechecked them on December 20, 2026, and HubSpot's again on December 23, 2026.

## What is a golden record, and what must it contain?

A golden record is the single best version of a customer, which you build by matching duplicates and keeping the best value for each field. It needs a stable ID, the winning value for each field and a trail of what was merged. There's a fuller definition in [what is a golden record](https://lowob.com/research/what-is-a-golden-record/) and a generic five-step method in [how to deduplicate CRM records](https://lowob.com/research/how-to-deduplicate-crm-records/), while this page covers the HubSpot and Salesforce settings.

## What can HubSpot do natively?

HubSpot looks for likely duplicates every day and when records are created, and then you can reject or merge them, one at a time on a Professional or Enterprise plan or in bulk with Data Hub Pro or Enterprise. In the Manage duplicates tool you can filter by owner, create date, similarity score, last activity and lifecycle stage. By default, companies are matched on Company Domain Name, Company Name, Country/Region, Phone Number and Industry.

For bulk merges you choose how the winner gets picked: most recent engagement, oldest engagement, created first, created last or most recently updated. If you're on Data Hub Pro or Enterprise you can also write custom merge rules, with up to five criteria in order, a tie-breaker and up to 20 property overrides per rule. You can roll back rejected pairs for up to 14 days, but **merged records cannot be reverted.**

## What can Salesforce do natively?

Salesforce checks new and changed records against matching rules and then acts on them through duplicate rules. You can have up to five active duplicate rules per object, each with up to three matching rules, and one active matching rule per object (up to five when you use multiple duplicate rules). There's also a Report option, which groups the duplicates it finds into sets, with a limit of 100 duplicates per matching rule run.

There are gaps to know about, since duplicate rules don't trigger on Quick Create, manual merges, Lightning Sync, Einstein Activity Capture or lead conversion (unless Apex Lead Convert is used). If you merge through the API, the main record's values "always supersede" the other records, and one merge takes up to three records. It's worth checking the on-screen merge limit and the standard matching rules in your own org.

If you need to work across systems, Data Cloud identity resolution lets you build rulesets with match rules, for example fuzzy first name and exact normalized address, and you can have up to two rulesets. Its reconciliation rules choose a winning value by Last Updated, Most Frequent or Source Priority (the API calls these LastUpdated, MostFrequent and SourceSequence). Last Updated takes the newest value and Most Frequent takes the one most sources agree on, so be careful with the second, because [three stale copies can outvote one correct one](https://lowob.com/research/what-is-a-golden-record/).

## Which plan do you need?

| Capability | HubSpot Professional or Enterprise (any hub) | HubSpot Data Hub Pro or Enterprise | Salesforce core duplicate management | Salesforce Data Cloud |
| --- | --- | --- | --- | --- |
| Detect duplicates | Yes, daily and on creation | Yes | Matching and duplicate rules | Identity resolution rulesets |
| Merge | Individual, up to 10,000 pairs | Bulk: 30,000 (Pro) or 100,000 (Enterprise) pairs | Manual and API merge, up to three records through the API | Unified profiles, not a merge |
| Custom survivorship | No | Yes: up to five criteria, 20 overrides | Not covered in the pages **lowob** read | Reconciliation rules |
| Merge history | Not stated | Audit log | Not covered | Not covered |
| Cross-system unify | No | No | No | Yes, up to two rulesets |

## Step 1: Pick the source of truth for each field

Before you touch a setting, decide which system or source wins for each field and write it down in a table. For example, billing email comes from your billing system, owner from the CRM and job title from the most recently updated record.

## Step 2: Set match rules

Start with the strictest rule that still finds most real duplicates, which means exact email or exact domain. Then add looser rules (name plus zip, fuzzy name plus address) one at a time and check what each one catches, because loose rules produce false matches and a wrong merge in HubSpot can't be undone. If you're on HubSpot, don't expect many exact-email pairs among your contacts, since it already blocks a second contact with the same address. Most of what you find will probably be the same person under two addresses, which means names, phone numbers and companies do more of the matching and more pairs need a person to look at them.

## Step 3: Set survivorship rules

Survivorship is the rule that decides which value wins when two records disagree. The table below is what **lowob** recommends for 12 common fields, in HubSpot's and Salesforce's terms, so treat it as a starting point. Keep in mind that HubSpot's bulk merge options, like most recently updated or created first, choose the winning record and not the value of one field. If you want a single field to follow its own rule, you'll need a property override in a custom merge rule, which takes Data Hub Pro or Enterprise.

| Field | Winning rule | HubSpot term | Salesforce term |
| --- | --- | --- | --- |
| Email | Most recently updated | Most recently updated | LastUpdated |
| Phone | Most recently updated | Most recently updated | LastUpdated |
| Company name | Source priority (billing first) | Custom rule on the property | SourceSequence |
| Domain | Source priority (your enrichment source first) | Custom rule on the property | SourceSequence |
| Owner | Owner of the most recently engaged record | Most recent engagement | LastUpdated |
| Lifecycle stage | Furthest along | Custom rule on the property | No direct match, so SourceSequence is the closest |
| Job title | Most recently updated | Most recently updated | LastUpdated |
| Address | Most recently updated | Most recently updated | LastUpdated |
| Created date | Earliest | Created first | Keep the main record's value |
| Last activity | Latest | Most recent engagement | LastUpdated |
| Lead source | Original source | Created first | SourceSequence |
| Opt-out or consent status | Most restrictive | Custom rule on the property | SourceSequence with the consent system first |

## Step 4: Merge safely and keep an audit trail

Before you merge anything, export a backup of those records, then try a small batch and check how it came out, since HubSpot merges can't be reverted. The merge-history audit log needs Data Hub Pro or Enterprise, so on lower plans keep your own log of what was merged and why.

## Step 5: Stop new duplicates

Finding duplicates after they exist is only half of it, so you also want records coming in the same way every time, with one form field format, one import template and one owner for imports. HubSpot already helps here. It [won't let you add a second contact by hand with the same email address](https://knowledge.hubspot.com/records/deduplication-of-records), or a second company with the same domain name, and forms and imports that match on those update the existing record. The gap is the API, since companies created through it aren't deduplicated by domain name. In Salesforce, remember that Quick Create, manual merges and lead conversion bypass duplicate rules.

## When is native not enough?

Native tools stop being enough when you need to unify records across several systems, or when the matching needs more than the CRM offers, such as address standardization or large enrichment. At that point the options are Data Cloud (Salesforce), a customer data platform (see [what is a customer data platform](https://lowob.com/research/what-is-a-customer-data-platform/)) or a master data tool. **lowob** hasn't priced these, so get a quote before you set a budget. If you're thinking about sales agents, see [identity resolution before you add sales agents](https://lowob.com/research/identity-resolution-before-you-add-sales-agents/).

## What lowob would do

1. Export a full backup of contacts and companies.
2. Write the source-of-truth table, one row per field.
3. Start with exact matches, meaning email for contacts and domain for companies, and review the first hundred pairs by hand.
4. Add survivorship rules from the table above.
5. Merge a small batch, check it, then widen.
6. Tidy your intake forms and imports so new duplicates slow down.
7. Re-check plan limits on March 1, 2027.

A **lowob** SYNAPSE audit (from $1,000) can review your CRM data setup: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

## Common questions

### What is a golden record in a CRM?

The one trusted version of a customer or company, made by matching duplicates and keeping the best value for each field.

### Can HubSpot merge duplicates automatically?

Partly. When a form or an import uses an email address you already have, [HubSpot updates the existing contact](https://knowledge.hubspot.com/records/deduplication-of-records). It also finds other likely duplicates for you, but merging those in bulk or with custom merge rules needs Data Hub Pro or Enterprise, and **lowob** hasn't confirmed a fully hands-off merge for them.

### How many duplicate rules can Salesforce have?

Up to five active duplicate rules per object, each with up to three matching rules.

### Do I need an MDM tool?

Not at first. Stick with the native tools until you have to unify several systems or need matching beyond what the CRM offers.

### Can merged HubSpot records be undone?

No. HubSpot says merged records cannot be reverted. Rejected pairs can be rolled back for up to 14 days.

## Next move

Write the source-of-truth table for your ten most used fields this week, with one winning system for each. If two teams can't agree on who owns a field, bring that one to a call before you merge anything.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-build-a-golden-record-in-hubspot-) Starts with a free one-hour consultation.

## Sources

- [HubSpot: manage duplicate records](https://knowledge.hubspot.com/records/manage-duplicate-records)
- [HubSpot: deduplication of records](https://knowledge.hubspot.com/records/deduplication-of-records)
- [Salesforce Help: duplicate rules](https://help.salesforce.com/s/articleView?language=en_US&id=sales.duplicate_rules_overview.htm&type=5)
- [Trailhead: configure identity resolution rules](https://trailhead.salesforce.com/content/learn/modules/data-and-identity-in-salesforce-cdp/configure-identity-resolution-rules)
- [Salesforce Developers: reconciliation rule input](https://developer.salesforce.com/docs/atlas.en-us.242.0.chatterapi.meta/chatterapi/connect_requests_cdp_identity_resolution_reconciliation_rul.htm), from an older version of the Connect API reference. The Apex documentation is also at developer.salesforce.com.

Checked December 20, 2026, with HubSpot's pages rechecked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to build a golden record in HubSpot or Salesforce. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-build-a-golden-record-in-hubspot-or-salesforce/](https://lowob.com/research/how-to-build-a-golden-record-in-hubspot-or-salesforce/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Company name now follows the most trusted source, billing first, instead of the most frequent value, and the page says which HubSpot plans include merging.
- December 23, 2026: Corrected what HubSpot does to stop duplicates: it blocks a second contact with the same email or company with the same domain, except companies created through the API.
- December 20, 2026: First published.
