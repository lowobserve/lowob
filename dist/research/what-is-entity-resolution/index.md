# What Is Entity Resolution? Matching Methods, a Worked Example and the Tools

Source: https://lowob.com/research/what-is-entity-resolution/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-10-28
Function: Revenue
Research checked: 2026-11-28

> Summary: Entity resolution decides which records are the same company or person. Deterministic vs probabilistic matching, a scored worked example, and tools with prices.

<section id="answer">

**Entity resolution is the process of deciding which records, inside one system or across several, refer to the same real company or person.** It covers deduplication inside a CRM and record linkage between systems like CRM, billing and support. Good practice scores each pair of records, sorts it into match, non-match or human review, and keeps a history of every merge.

</section>

**IN SHORT:** Entity resolution is a scored judgment with an uncertain middle, not an exact-match rule, and it's ongoing, not a one-off cleanup. Fixed rules are easy to explain but miss variants; probabilistic scoring catches them and tells you which pairs a person should check. It matters more now because AI agents act on whatever record they find.

## Key facts

| | |
| --- | --- |
| What it decides | Whether two or more records are the same real-world entity |
| Two jobs inside it | Deduplication (one system) and record linkage (across systems) |
| Standard method | Fellegi-Sunter, 1969: score field agreement, then two thresholds |
| Salesforce limit | Up to 5 active matching rules per object; up to 3 matching rules per duplicate rule |
| AWS Entity Resolution price | $0.25 per 1,000 records processed (rule-based or ML), no free tier, as of November 2026 |
| Senzing list price | $58,560 a year for 10 million records; $1,497,000 for 1 billion |
| Open source options | Splink (MIT license) and Zingg Community, both free |
| Splink speed, per its docs | About a million records in about a minute on a laptop |
| Last checked | November 28, 2026 |

## What does entity resolution mean?

Entity resolution answers one question: are these records the same thing? "Acme Holdings Inc" in your CRM, "ACME HOLDINGS" in billing and "acme.com" in your support desk may all be one customer. Until something decides they are, your systems treat them as three.

It has two parts:

- **Deduplication** finds repeats inside one system, such as two account records for the same company in your CRM.
- **Record linkage** connects records across systems that don't share a common identifier, such as a CRM account and a billing customer.

The output is usually a cluster of records with one stable ID, plus a [golden record](https://lowob.com/research/what-is-a-golden-record/): the single best version of the entity's details, assembled from the cluster.

If you already know this: the fine print that matters is what you do with the uncertain middle. Every serious method produces pairs it can't call. A process that has no owner for those pairs either merges too much or too little.

## Deterministic vs probabilistic matching: which should you use?

Use deterministic rules for the obvious cases and probabilistic scoring for everything else. Deterministic matching uses fixed rules: if the email or domain is the same, it's a match. Probabilistic matching scores how much each field agrees and weighs each field by how much it actually tells you.

| | Deterministic (rules) | Probabilistic (scored) |
| --- | --- | --- |
| How it decides | Fixed rule, such as same domain and same ZIP | Sum of field weights compared with two thresholds |
| Handles typos and variants | Only if you write a rule for each | Yes, through fuzzy comparisons and partial credit |
| Output | Match or no match | Match, possible match (review) or non-match |
| Explainability | Very easy: "same email" | Good if the tool shows per-field weights |
| Setup effort | Low at first, grows with every exception | Higher up front; weights can be estimated from your data |
| Failure mode | Misses near matches; brittle rules merge the wrong things | Bad thresholds merge subsidiaries or miss real duplicates |
| Where you see it | HubSpot email and domain checks; exact rules in Salesforce | Splink, Zingg, AWS ML matching, Senzing |
| Best for | Entry-time duplicates, unique IDs, small datasets | Cross-system linkage, messy names, millions of records |

The line between them is blurrier than vendors suggest. Salesforce matching rules mix exact methods with fuzzy ones such as Jaro-Winkler, Metaphone 3, Name Variant and Edit Distance, then score each field. Zingg's paid tiers add deterministic rules on top of its learned matching. Most real setups are hybrids.

## How does entity resolution work? A worked example

The method most tools use traces to Fellegi and Sunter's 1969 paper in the Journal of the American Statistical Association. You compare two records field by field, give each field a weight for agreeing or disagreeing, add the weights up, and compare the total with two thresholds.

Each field has two numbers:

- **m**: how often the field agrees when the two records really are the same entity.
- **u**: how often it agrees by coincidence when they aren't.

The weight for agreeing is log2(m/u). The weight for disagreeing is log2((1-m)/(1-u)). A field that rarely agrees by chance, like a web domain, earns a big weight. A field many companies share, like a ZIP code, earns less.

**Illustrative example.** The m and u values below are made up for teaching. In practice a tool estimates them from your data.

| Field | Counts as agreeing when | m | u | Weight if agree | Weight if disagree |
| --- | --- | --- | --- | --- | --- |
| Web domain | Same root domain | 0.95 | 0.0005 | +10.9 | -4.3 |
| Company name | Fuzzy similarity of 0.9 or more | 0.85 | 0.01 | +6.4 | -2.7 |
| ZIP or postcode | Exact | 0.90 | 0.02 | +5.5 | -3.3 |
| Phone | Exact after formatting | 0.60 | 0.001 | +9.2 | -1.3 |

A blank field scores 0. Now compare one CRM account, **Acme Holdings Inc, acme.com, 94107, +1 415 555 0100**, with three other records:

| Pair | Other record | Domain | Name | ZIP | Phone | Score | Outcome |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A | Billing: ACME HOLDINGS, acme.com, 94107, no phone | +10.9 | +6.4 | +5.5 | 0 | **22.8** | Auto-merge |
| B | Support: Acme Holdings, acme.com, 10001, +1 212 555 0199 | +10.9 | +6.4 | -3.3 | -1.3 | **12.7** | Review |
| C | CRM: Acme Holdings UK Ltd, acme.co.uk, EC1A 1BB, no phone | -4.3 | +6.4 | -3.3 | 0 | **-1.2** | Non-match |

With an upper threshold of 15 and a lower one of 0, pair A merges, pair B goes to a person, and pair C stays separate.

![A score line split into three bands: non-match below 0, human review from 0 to 15, auto-merge at 15 and above. Three example record pairs sit at -1.2, 12.7 and 22.8.](https://lowob.com/research/what-is-entity-resolution/lowob-match-thresholds.svg)

Three things the example shows:

1. **A simple rule would get two of three wrong.** "Exact company name" misses pair A, because "ACME HOLDINGS" isn't "Acme Holdings Inc". "Same domain" merges pair B without anyone checking whether the New York office should be its own account.
2. **The review band is where judgment lives.** Pair B is probably the same customer at another site. A person who knows the account can decide in seconds; a rule can't.
3. **Non-match doesn't mean unrelated.** Pair C is likely a subsidiary. You don't merge it; you link it as a child of the parent account. Setting the upper threshold too low is how subsidiaries get swallowed by their parents.

## Which entity resolution tools are there?

Your choice depends on where your data lives and how much of it there is. This table is based on each vendor's own documentation and public pricing as of November 2026, not hands-on testing.

| Tool | Type | How it matches | Price (November 2026) | Good for | Watch out for |
| --- | --- | --- | --- | --- | --- |
| **Salesforce Duplicate Management** | Built into CRM | Matching rules with exact and fuzzy methods; duplicate rules block or warn | Included with Salesforce | Stopping duplicates at entry | Up to 5 active matching rules per object; poor at linking outside systems |
| **HubSpot deduplication** | Built into CRM | Contacts by email; companies by primary domain | Included | Small teams on HubSpot | Companies created through the API, including some sync apps, aren't deduplicated by domain |
| **AWS Entity Resolution** | Managed cloud service | Rule-based, ML-powered or data-provider matching | $0.25 per 1,000 records (rules or ML); $0.10 per 1,000 plus a provider subscription | Teams already on AWS | You pay for every record processed, matched or not; no free tier |
| **Splink** | Open source Python library (MIT) | Fellegi-Sunter probabilistic scoring | Free | Data teams with DuckDB, Spark or Postgres | You own the setup, tuning and review workflow |
| **Zingg** | Open source, with paid tiers | Learns matches from 40 to 50 pairs you label | Community free; Enterprise Lite and Enterprise custom-priced | Spark, Databricks and Snowflake shops | Persistent IDs and incremental runs are in the paid tiers |
| **Senzing** | Commercial engine | Its own entity resolution engine, priced by records loaded | $58,560 a year for 10 million records; evaluation mode limited to 500 records without a license | Large, multi-source datasets | Published tiers start at 10 million records |

A few details worth knowing:

- **Splink scale.** Its docs say a laptop links about a million records in about a minute and big-data backends handle 100 million or more. The UK Ministry of Justice reported problems of around 15 million records running in under an hour, in a page last updated in 2021. These are the team's own figures.
- **Who uses Splink.** Its docs list the UK Office for National Statistics, NHS England, the Australian Bureau of Statistics and Germany's Destatis among users.
- **Enrichment helps matching.** A clean domain or company registration number is the strongest field you can have. Data vendors can fill those in; see our [Clay vs Apollo vs ZoomInfo comparison](https://lowob.com/research/clay-vs-apollo-vs-zoominfo/) for what each supplies.

### What does it cost? A worked example

**Illustrative example.** Say you have 400,000 CRM accounts, 250,000 billing customers and 150,000 support organizations: 800,000 records.

- **AWS Entity Resolution:** 800,000 / 1,000 × $0.25 = **$200 for a full run**. With rule-based incremental processing you pay only for new records, so 20,000 new records a month costs about $5.
- **Senzing:** the smallest published tier is 10 million records at $58,560 a year, so at this size you'd ask for a quote.
- **Splink or Zingg Community:** no license fee. The cost is the data engineer's time to set up blocking, tune thresholds and build the review queue.

The software is rarely the expensive part. The review band is: someone has to own it every week.

### How we'd test a tool

Take 2,000 records you've already resolved by hand. Run each tool on them, then count false merges (two different entities joined) and missed matches. False merges matter more: they're harder to undo and they corrupt history. Then check whether each tool shows why it matched two records, and whether you can unmerge.

## Why does entity resolution matter for AI agents?

Because agents act on records, not reports. An unresolved duplicate in a dashboard is a reporting error. An unresolved duplicate read by an agent is two actions: two follow-up emails, two quotes, or a renewal flagged as a new deal.

It also changes what the agent sees. If one customer's history is split across three records, the agent reads a third of it and draws conclusions from that. Your CRM is [memory, not a brain](https://lowob.com/research/your-crm-is-memory-not-a-brain/), and memory split three ways is worse than none.

Our rule: don't let an agent at [autonomy level](https://lowob.com/research/what-is-an-ai-autonomy-level/) 2 or above act on an account whose identity isn't resolved.

## What are the common mistakes?

- **Auto-merge threshold too low.** Subsidiaries get merged into parents, and regional offices disappear.
- **Deleting merged records.** Emails, invoices and decisions point at the old ID. Mark the losing record as superseded instead; see [supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/).
- **Starting with contacts.** People change jobs and emails. Resolve accounts first; contacts hang off them.
- **Treating it as a project.** Duplicates are created every day. Measure new duplicates per month, not just the backlog.
- **No owner for the review band.** If nobody reviews possible matches, they pile up and the team quietly lowers the threshold.

## What we'd do

1. **This week:** export your accounts, sort by website domain, and count domains that appear on more than one account. That's your starting duplicate rate.
2. **Pick match fields:** domain, registered name, company number where you have it, and billing address.
3. **Set two thresholds:** auto-merge above the upper one, review in between, ignore below. Start the upper one high.
4. **Staff the review band:** one named person, one hour a week, with a target to clear it.
5. **Merge without deleting:** keep the losing record, mark it superseded, and point it at the survivor.
6. **Then link across systems:** CRM to billing first, since that's where revenue lives, then support.
7. **Track monthly:** new duplicates created, false merges found, and review backlog.

## Common questions

**What is entity resolution?**
The process of deciding which records, in one system or across several, refer to the same real company or person. It covers deduplication inside one system and record linkage between systems such as CRM, billing and support.

**What's the difference between entity resolution and deduplication?**
Deduplication finds repeats inside one system. Entity resolution is the broader job: it includes deduplication and also links records across systems that share no common ID.

**What is the difference between deterministic and probabilistic matching?**
Deterministic matching uses fixed rules, such as same email or same domain, so it's easy to explain but misses variants. Probabilistic matching scores agreement across many fields and weighs each by how much it tells you, so it catches near matches and flags the uncertain ones.

**What is probabilistic record linkage?**
Scoring how likely two records are to be the same entity across several fields, instead of requiring an exact match on one. The standard method comes from Fellegi and Sunter's 1969 paper and uses two thresholds: match, possible match and non-match.

**Can a CRM do entity resolution on its own?**
Mostly for duplicates created at entry. Salesforce matching and duplicate rules and HubSpot's email and domain checks handle that well. Linking CRM to billing, support and product data usually needs a separate tool or a warehouse process.

**What tools do entity resolution?**
Open source libraries such as Splink and Zingg, managed services such as AWS Entity Resolution at $0.25 per 1,000 records processed, and commercial engines such as Senzing, priced by records loaded. CRMs cover the basics.

**How much does entity resolution cost?**
From free to six figures a year. Splink and Zingg Community are free but need engineering time. AWS charges $0.25 per 1,000 records processed. Senzing lists $58,560 a year for 10 million records.

**Why does entity resolution matter for AI agents?**
Agents act on records directly. Two records for one buyer can mean duplicate outreach, conflicting quotes or a history that looks thinner than it is. Resolve identity before an agent is allowed to act on an account.

## Next move

Run the domain count from step 1 on your accounts this week, and write the number down. Then read [what a golden record is](https://lowob.com/research/what-is-a-golden-record/) to decide which field values survive a merge, and [what CRM data hygiene covers](https://lowob.com/research/what-is-crm-data-hygiene/) to keep new duplicates from coming back.

## Changelog

- 2026-11-28: Added a scored worked example with three record pairs and a threshold diagram; a deterministic vs probabilistic comparison table; a tools table with November 2026 prices for AWS Entity Resolution, Senzing, Splink, Zingg, Salesforce and HubSpot; a cost example; a testing method; and four new FAQ.
- 2026-10-28: First published.

## Sources

- [Fellegi and Sunter: A Theory for Record Linkage, Journal of the American Statistical Association, Vol. 64, No. 328, December 1969](https://cs.cornell.edu/~shmat/courses/cs6434/fellegi-sunter.pdf)
- [UK Government: Splink, MoJ's open source library for probabilistic record linkage at scale (first published August 25, 2020; updated July 16, 2021)](https://www.gov.uk/government/publications/joined-up-data-in-government-the-future-of-data-linking-methods/splink-mojs-open-source-library-for-probabilistic-record-linkage-at-scale)
- [Splink documentation](https://moj-analytical-services.github.io/splink/)
- [Splink on GitHub (MIT license)](https://github.com/moj-analytical-services/splink)
- [Salesforce Trailhead: Duplicate Management, matching and duplicate rules](https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2)
- [HubSpot Knowledge Base: deduplication of records](https://knowledge.hubspot.com/records/deduplication-of-records)
- [AWS Entity Resolution pricing](https://aws.amazon.com/entity-resolution/pricing/)
- [Senzing pricing](https://senzing.com/pricing)
- [Zingg: open source entity resolution](https://www.zingg.ai/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
