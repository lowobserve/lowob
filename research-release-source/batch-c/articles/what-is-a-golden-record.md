---
id: "BC-03"
title: "Golden Record in CRM: Matching, Survivorship and Tools"
slug: "what-is-a-golden-record"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "rebuild-merge"
datePublished: "2026-10-02"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/what-is-a-golden-record/"
merged_from: ["https://lowob.com/research/what-is-entity-resolution/"]
redirect_301: {from: "/research/what-is-entity-resolution/", to: "/research/what-is-a-golden-record/"}
primary_section: "Revenue"
search_query: "golden record crm"
secondary_queries: ["entity resolution", "what is entity resolution in business data?", "entity resolution process", "entity resolution software", "entity resolution platform", "entity resolution use cases", "who offers solutions for golden record creation in customer data?", "golden record product", "golden source transaction record"]
seo_title: "Golden Record in CRM: Matching, Survivorship and Tools"
meta_description: "A golden record is one trusted version of a customer or account. How entity resolution matches records, how survivorship picks values, and what tools cost."
aeo_question: "What is a golden record in a CRM, and how is it built?"
ai_summary: "A golden record is the single trusted version of one customer, account or product, assembled from matching records in several systems. Entity resolution decides which records are the same entity, usually by scoring each pair against two thresholds (Fellegi and Sunter, 1969). Survivorship rules then pick the winning value for each field by source priority, recency, frequency or trust score, and the source records are kept so every value can be traced. Tools range from built-in CRM duplicate rules and free open source libraries such as Splink to AWS Entity Resolution at $0.25 per 1,000 records processed and Senzing at $58,560 a year for 10 million records (list prices checked December 13, 2026)."
social_description: "A golden record is one trusted version of each customer. Matching decides which records belong together, survivorship picks each field's value. Worked example and tool prices."
visual_alt: "Only pair B falls in the review band, so a person decides. Bar chart of three illustrative record pair scores against an upper threshold of 15 and a lower threshold of 0: pair A 22.8 merges, pair B 12.7 goes to review, pair C -1.2 stays separate."
robots: "index,follow"
language: "en-US"
reading_time: "14-minute read"
pillar: "Revenue"
charts: ["/assets/research/batch-c/what-is-a-golden-record-1.svg", "/assets/research/batch-c/what-is-a-golden-record-2.svg"]
related_services: ["lowob SYNAPSE", "lowob READ"]
cta_source: "batchc-bc-03"
---

# What is a golden record? Entity resolution, survivorship and the tools for a CRM

*By [Chris Wells](https://lowob.com/about/#chris) · Published October 2, 2026 · Updated December 13, 2026 · 14-minute read · Revenue*

<section id="answer">

**A golden record is the single trusted version of one customer, account or product, built from the matching records your CRM, billing and support systems each hold. Two steps make it. Entity resolution decides which records describe the same real-world entity, and survivorship rules decide which value wins for each field. As of December 13, 2026, the tools run from duplicate rules already inside Salesforce and HubSpot and free open source libraries, through AWS Entity Resolution at $0.25 per 1,000 records processed, to Senzing at $58,560 a year for 10 million records.**

</section>

**IN SHORT:** Matching comes first, and it is a scored judgment with an uncertain middle that a person has to own. Survivorship comes second and should be written down field by field. A golden record that keeps its source records can be checked and reversed. One that overwrites them can't. For most firms of 20 to 500 people, **lowob**'s view is that written rules, a CRM's own duplicate tools and a warehouse job get you most of the way before any MDM software is needed.

## Key facts

| Fact | Detail |
|---|---|
| Definition | Master data is often called a "golden record" and, well managed, serves as "a single version of the truth" ([TechTarget](https://www.techtarget.com/searchDataManagement/definition/master-data-management), Jul 5, 2024) |
| Vendor names for it | Informatica: "best version of the truth" (BVT), the master record. Salesforce Data 360: unified profile ([Informatica](https://onlinehelp.informatica.com/IICS/prod/mde/en/cg-c360-bvt-records/Establish_the_best_version_of_the_truth.html), [Salesforce Trailhead](https://trailhead.salesforce.com/content/learn/projects/explore-data-cloud-core-functionality/unify-your-data)) |
| Classic matching method | Fellegi and Sunter, 1969: score field agreement, then two thresholds split pairs into link, possible link and non-link ([JASA Vol. 64, No. 328](https://cs.cornell.edu/~shmat/courses/cs6434/fellegi-sunter.pdf)) |
| Salesforce duplicate limits | Up to 5 active matching rules per object; up to 3 matching rules per duplicate rule ([Trailhead](https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2)) |
| HubSpot deduplication | Contacts by email, companies by primary domain; companies created through the API, including from installed third-party sync apps, are not deduplicated by domain ([HubSpot](https://knowledge.hubspot.com/records/deduplication-of-records)) |
| AWS Entity Resolution | $0.25 per 1,000 records processed (rule-based or ML); $0.10 per 1,000 for provider matching plus the provider's subscription; no free tier ([AWS](https://aws.amazon.com/entity-resolution/pricing/), checked Dec 13, 2026) |
| Senzing | $58,560 a year for 10 million records; $1,497,000 for 1 billion; 500-record evaluation mode without a license ([Senzing](https://senzing.com/pricing), checked Dec 13, 2026) |
| Open source | Splink (MIT license, Splink 5 released September 2026) and Zingg Community, no license fee ([Splink](https://moj-analytical-services.github.io/splink/), [Zingg](https://www.zingg.ai/)) |
| Last checked | December 13, 2026 |

## What is a golden record?

A golden record is the one version of an entity that every system and report agrees to treat as true. The entity can be a customer, an account, a supplier or a product. It's assembled from the copies already in your systems, each field taken from the copy most trustworthy for that field.

The term comes from master data management (MDM), the discipline of keeping core business entities consistent across IT systems. TechTarget's definition, by Jack Vaughan and Craig Stedman, says master data is often called a "golden record" of information in a data domain, and that well-managed master data serves as a single source of truth, or "a single version of the truth" ([TechTarget](https://www.techtarget.com/searchDataManagement/definition/master-data-management), published July 5, 2024).

Vendors use their own names. Informatica's MDM SaaS documentation calls its result the "best version of the truth" (BVT), the master record, and doesn't use the phrase "golden record" on that page ([Informatica](https://onlinehelp.informatica.com/IICS/prod/mde/en/cg-c360-bvt-records/Establish_the_best_version_of_the_truth.html)). Salesforce calls the customer version a unified profile ([Salesforce Trailhead](https://trailhead.salesforce.com/content/learn/projects/explore-data-cloud-core-functionality/unify-your-data)). "Golden source" and "golden record product" are the same idea applied to transactions and product catalogs.

Two things a golden record is often mistaken for. A copy of whichever system loaded last has no rules behind it. A merge that deletes the losing records destroys the evidence for every value it kept.

## What is a golden record in a CRM?

In a CRM, the golden record is usually the account: one row per real company, with the legal name, domain, owner, billing address and contract dates each settled. Most firms hold the same account in several places. The CRM has the trading name and the owner, billing has the registered name and invoice address, and support has a web domain. Each is partly right.

This is where the [system of record](/research/what-is-a-system-of-record/) question gets settled field by field. Billing may own the legal name while the CRM owns the account owner. Writing that down is most of the work.

Start with accounts. There are fewer of them than contacts, they carry the contracts, and people change jobs and emails. Contacts hang off a resolved account once it exists. The CRM itself is [the company's memory](/research/company-brain/12-clean-data/), and memory split across three records for one customer reads as three thin histories.

<a id="what-is-entity-resolution"></a>

## What is entity resolution, and how is it different from deduplication?

Entity resolution is the process of deciding which records, inside one system or across several, refer to the same real company or person. "Acme Holdings Inc" in your CRM, "ACME HOLDINGS" in billing and "acme.com" in your support desk may all be one customer. Until something decides they are, your systems treat them as three.

It covers two jobs:

- **Deduplication** finds repeats inside one system, such as two account records for the same company in your CRM.
- **Record linkage** connects records across systems that share no common identifier, such as a CRM account and a billing customer.

So deduplication is one part of entity resolution. A CRM's duplicate rules handle the first job well and the second hardly at all. The output of entity resolution is usually a cluster of records with one stable ID. The golden record is built from that cluster.

The business use cases follow from that. Sales and finance get one account view to argue from, and AI agents get one record to act on. Vendors such as Glean describe resolving identities across tools, so that "ACME Inc" and "ACME" become one customer, as a step in building a knowledge graph ([Glean](https://www.glean.com/blog/how-do-you-build-a-context-graph)), which is why the same work sits under a [context graph](/research/what-is-a-context-graph/).

The fine print is the uncertain middle. A process with no owner for the pairs a method can't call either merges too much or too little, which is how a subsidiary gets merged into its parent or one client gets split across two accounts.

## How does matching work, deterministic or probabilistic?

Use deterministic rules for the obvious cases and probabilistic scoring for the rest. Deterministic matching uses fixed rules: if the email or the domain is the same, it's a match. Probabilistic matching scores how much each field agrees and weighs each field by how much it tells you.

| | Deterministic (rules) | Probabilistic (scored) |
|---|---|---|
| How it decides | Fixed rule, such as same domain and same ZIP | Sum of field weights compared with two thresholds |
| Typos and variants | Only if you write a rule for each | Yes, through fuzzy comparisons and partial credit |
| Output | Match or no match | Match, possible match (review) or non-match |
| Explainability | Very easy: "same email" | Good if the tool shows per-field weights |
| Setup effort | Low at first, grows with every exception | Higher up front; weights can be estimated from your data |
| Failure mode | Misses near matches; brittle rules merge the wrong things | Bad thresholds merge subsidiaries or miss real duplicates |
| Where you see it | HubSpot email and domain checks; exact rules in Salesforce | Splink (Fellegi-Sunter), Zingg (learned from labeled pairs), AWS ML matching |
| Fits | Entry-time duplicates, unique IDs, small datasets | Cross-system linkage, messy names, millions of records |

The line between them is blurrier than vendors suggest. Salesforce matching rules mix exact methods with fuzzy ones such as Jaro-Winkler Distance, Metaphone 3, Name Variant and Edit Distance, then weigh fields. Mailing street, for instance, is split into street name (50%), number (20%), suffix (15%) and suite (15%), and Salesforce says this works best with North American data ([Trailhead](https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2)). Zingg's Enterprise Lite tier runs deterministic and probabilistic matching in one flow ([Zingg](https://www.zingg.ai/)). Most real setups are hybrids.

## How are record pairs scored? A worked example

The scoring method behind Splink traces to Fellegi and Sunter's "A Theory for Record Linkage," published in the Journal of the American Statistical Association, Vol. 64, No. 328, December 1969, pages 1183 to 1210 ([PDF](https://cs.cornell.edu/~shmat/courses/cs6434/fellegi-sunter.pdf)). You compare two records field by field, give each field a weight for agreeing or disagreeing, add the weights, and compare the total with two thresholds. Pairs above the upper one are links, pairs below the lower one are non-links, and pairs in between go to clerical review. The paper shows the rule is optimal in a specific sense: at the error levels you choose, it leaves the fewest pairs for review.

Each field has two probabilities:

- **m** is how often the field agrees when the two records really are the same entity.
- **u** is how often it agrees by coincidence when they aren't.

The weight for agreeing is log2(m/u). The weight for disagreeing is log2((1−m)/(1−u)). A blank field scores 0. A field that rarely agrees by chance, like a web domain, earns a big weight. A field many companies share, like a ZIP code, earns less.

**Illustrative example.** The m and u values below are made up for teaching. In practice a tool estimates them from your data.

| Field | Counts as agreeing when | m | u | Weight if agree | Weight if disagree |
|---|---|---|---|---|---|
| Web domain | Same root domain | 0.95 | 0.0005 | +10.89 | −4.32 |
| Company name | Fuzzy similarity of 0.9 or more | 0.85 | 0.01 | +6.41 | −2.72 |
| ZIP or postcode | Exact | 0.90 | 0.02 | +5.49 | −3.29 |
| Phone | Exact after formatting | 0.60 | 0.001 | +9.23 | −1.32 |

Now compare one CRM account (Acme Holdings Inc, acme.com, 94107, +1 415 555 0100) with three other records, using an upper threshold of 15 and a lower one of 0.

| Pair | Other record | Arithmetic (domain + name + ZIP + phone) | Score | Outcome |
|---|---|---|---|---|
| A | Billing: ACME HOLDINGS, acme.com, 94107, no phone | 10.89 + 6.41 + 5.49 + 0 | 22.8 | Auto-merge |
| B | Support: Acme Holdings, acme.com, 10001, +1 212 555 0199 | 10.89 + 6.41 − 3.29 − 1.32 | 12.7 | Review |
| C | CRM: Acme Holdings UK Ltd, acme.co.uk, EC1A 1BB, no phone | −4.32 + 6.41 − 3.29 + 0 | −1.2 | Non-match |

![Only pair B falls in the review band, so a person decides. Illustrative scores for three record pairs: A 22.8 above the upper threshold of 15, B 12.7 between the thresholds, C -1.2 below the lower threshold of 0.](/assets/research/batch-c/what-is-a-golden-record-1.svg)
*Chart: **lowob** RESEARCH. Source: Fellegi and Sunter (1969) method; **lowob** illustrative m and u values*

Three things the example shows.

A simple rule gets two of the three wrong. "Exact company name" misses pair A ("ACME HOLDINGS" against "Acme Holdings Inc"), and "same domain" merges pair B without anyone checking whether the New York office should be its own account.

The review band is where judgment lives. Pair B is probably the same customer at another site. A person who knows the account can decide in seconds, and a rule can't.

A non-match can still be related. Pair C is likely a subsidiary, so the right move is to link it as a child of the parent account. Setting the upper threshold too low is how subsidiaries get swallowed by their parents.

## What are survivorship rules, and which one fits each field?

Survivorship rules decide which source value goes into the golden record for each field once the records are matched. Different fields deserve different winners. Billing knows the legal name better than sales does, and the person who last spoke to the customer knows the phone number.

| Rule | How it picks a value | Named in vendor docs | Good for | Watch for |
|---|---|---|---|---|
| Source priority | The highest-ranked system wins | Informatica (rank source systems); Salesforce (source priority) | Legal name from billing, owner from CRM | A trusted source with a blank field |
| Recency | The most recently updated value wins | Salesforce ("Most Recent"); Informatica decay favors newer values | Phone numbers, job titles | A bulk import that touches every record |
| Frequency | The value most sources agree on wins | Salesforce | Industry, country | Three stale copies outvoting one correct one |
| Highest trust (maximum) | The value with the highest trust score survives | Informatica | Mixed sources of varying quality | Scores nobody can explain |
| Lowest trust (minimum) | The value with the lowest trust score survives | Informatica, suggested for risk ratings | Risk ratings, where the cautious value should win | Using it on fields where caution doesn't apply |
| Steward override | A named person sets the value | Informatica manual edits and patch records | Disputed or high-value accounts | Overrides that are never reviewed |

Sources: [Informatica on Trailhead](https://trailhead.salesforce.com/de/content/learn/modules/match-merge-and-survivorship/get-started-with-source-records-and-survivorship), [Informatica BVT](https://onlinehelp.informatica.com/IICS/prod/mde/en/cg-c360-bvt-records/Establish_the_best_version_of_the_truth.html), [Salesforce Data 360](https://trailhead.salesforce.com/content/learn/projects/explore-data-cloud-core-functionality/unify-your-data), checked December 13, 2026.

**lowob**'s view: write one rule per field for the ten fields that matter most, such as legal name, domain, owner and contract end date. For each, name the winning system, the rule and the person who resolves disputes. Then count the accounts where sources disagree on any of those fields. That number is the size of the job.

### Keep the lineage

Keep the source records. Informatica stores each source system's record separately, and an edit creates a "patch record" holding only the edited fields, kept per source ([Trailhead](https://trailhead.salesforce.com/de/content/learn/modules/match-merge-and-survivorship/get-started-with-source-records-and-survivorship)). Salesforce uses unified link objects to connect each profile to its source records, which aren't altered, so every value can be traced ([Trailhead](https://trailhead.salesforce.com/content/learn/projects/explore-data-cloud-core-functionality/unify-your-data)). Both designs make the golden record traceable and reversible. When a value changes, follow [supersede, never overwrite](/research/supersede-never-overwrite/) and keep the old one as history.

## How do Salesforce, HubSpot and Informatica build a golden record?

Each of the three does part of the job, and they differ most on what happens across systems.

**Salesforce Data 360**, which the same Trailhead page also calls Data Cloud, uses match rules to decide which records are the same person, with fuzzy, exact and normalized options; one example sets City to "Fuzzy - Medium Precision". Reconciliation rules then pick each winning value (see the survivorship table), and the result is a unified profile ([Trailhead](https://trailhead.salesforce.com/content/learn/projects/explore-data-cloud-core-functionality/unify-your-data)).

**Salesforce Duplicate Management**, inside the core CRM, works at entry time. You get up to 5 active matching rules per object and up to 3 matching rules per duplicate rule, and duplicate rules can block a duplicate or warn about it. Standard matching rules exist for business accounts, contacts, leads and person accounts ([Trailhead](https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2)).

**HubSpot** deduplicates contacts automatically by email and companies by primary company domain name. Companies created through the API, including those from installed third-party sync apps, are not deduplicated by domain, which matters if most of your companies arrive by integration. Up to ten unique-value properties per object are enforced on manual creation and import, but not on forms ([HubSpot](https://knowledge.hubspot.com/records/deduplication-of-records), page updated October 2, 2026). The HubSpot page read for this article doesn't say which subscriptions include its duplicate management tool.

**Informatica MDM SaaS** gives each field a trust score that invalid data lowers, and administrators set the survivorship criteria. Users can override values, merge manually with a preview of the recalculated BVT, and unmerge ([Informatica](https://onlinehelp.informatica.com/IICS/prod/mde/en/cg-c360-bvt-records/Establish_the_best_version_of_the_truth.html)). Its Supplier 360 module on Trailhead lets administrators rank source systems by reliability for a whole business entity, a field group or one field, with entity-level rules inherited below ([Trailhead](https://trailhead.salesforce.com/de/content/learn/modules/match-merge-and-survivorship/get-started-with-source-records-and-survivorship)).

So a CRM can do entity resolution on its own mostly for duplicates created at entry. Linking the CRM to billing, support and product data usually needs a separate tool or a warehouse process.

## Which entity resolution tools are there, and what do they cost?

The choice depends on where your data lives and how much of it there is. This table uses each vendor's own documentation and list prices, checked December 13, 2026; the tools weren't tested hands-on.

| Tool | Type | How it matches | Price (checked Dec 13, 2026) | Fits | Watch for |
|---|---|---|---|---|---|
| Salesforce Duplicate Management | Built into CRM | Matching rules with exact and fuzzy methods; block or warn | Part of Salesforce; edition limits not checked | Stopping duplicates at entry | 5 active matching rules per object; little help linking outside systems |
| HubSpot deduplication | Built into CRM | Contacts by email; companies by primary domain | Automatic deduplication built in; the page doesn't say which plans include the duplicate management tool | Small teams on HubSpot | Companies from the API or installed third-party sync apps aren't deduplicated by domain |
| AWS Entity Resolution | Managed cloud service | Rule-based, ML or data-provider matching | $0.25 per 1,000 records (rules or ML); $0.10 per 1,000 plus provider subscription | Teams already on AWS | Every record processed is billed, matched or not; no free tier |
| Splink | Open source Python library (MIT) | Fellegi-Sunter probabilistic scoring | No license fee | Data teams on DuckDB, Spark, PostgreSQL or SQLite | You own setup, tuning and the review queue |
| Zingg | Open source, with paid tiers | Learns from 40 to 50 pairs you label | Community free; Enterprise Lite and Enterprise custom-priced | Spark, Databricks, Fabric and Snowflake shops | Persistent IDs and incremental runs are paid-tier features |
| Senzing | Commercial engine | Its own entity resolution engine, priced by records loaded | $58,560 a year for 10 million records; $1,497,000 for 1 billion | Large, multi-source datasets | Smallest price shown is for 10 million records |

The details that change the decision:

**AWS Entity Resolution** charges for all records processed, including those that produce no match, and a row counts as one record whatever its column count. Prices are the same in every region. Rule and ML workflows run in 12 regions, while provider workflows run only in US East (Ohio), US East (N. Virginia) and US West (Oregon). Only automated rule-based processing charges for incremental records alone; ML matching doesn't support automated incremental runs ([AWS](https://aws.amazon.com/entity-resolution/pricing/)). AWS's own example is 100,000 members with 3 rows each, 300,000 records, for $75 with ML.

**Senzing** prices per data source record (DSR), one record mapped and loaded. Its page says there are 51 volume tiers but shows only the 10 million and 1 billion prices. Prices assume payment up front and include support. Without a license, Senzing runs in evaluation mode limited to 500 records, and a free evaluation license for more is available on request ([Senzing](https://senzing.com/pricing), page modified October 26, 2026).

**Splink** is a Python package for probabilistic record linkage based on Fellegi-Sunter, with DuckDB and Spark backends plus PostgreSQL and SQLite guides. Its docs say it can link "a million records on a laptop in approximately one minute" and that DuckDB or Spark jobs handle "100+ million records". These are the team's own figures. Splink 5 was announced on September 28, 2026, and the v4 docs are now marked legacy. Listed users include the UK Office for National Statistics, NHS England, the Ministry of Justice, the Ministry of Defence, the Australian Bureau of Statistics, Germany's Destatis, the European Medicines Agency, the US Defense Health Agency and UNHCR ([Splink](https://moj-analytical-services.github.io/splink/)). It is MIT licensed with about 2,600 GitHub stars ([GitHub](https://github.com/moj-analytical-services/splink)). A UK government page, last updated July 16, 2021, says the Ministry of Justice ran it on linkage problems of up to about 15 million records in under an hour ([GOV.UK](https://www.gov.uk/government/publications/joined-up-data-in-government-the-future-of-data-linking-methods/splink-mojs-open-source-library-for-probabilistic-record-linkage-at-scale)).

**Zingg** Community is free and open source on GitHub; the Zingg site doesn't name its license. Community IDs are non-persistent and it runs in batch only. Enterprise Lite adds a persistent ZINGG_ID, incremental runs and combined deterministic and probabilistic matching; Enterprise adds explainability, match statistics and nickname dictionaries. An MDM tier is listed as "coming soon". It runs on Spark (Databricks, Microsoft Fabric, AWS, GCP), connects to Snowflake, Redshift and BigQuery, and Enterprise Lite is offered as a Snowflake Native App ([Zingg](https://www.zingg.ai/)).

In **lowob**'s experience, matching is only as good as its strongest field: a clean domain or company registration number does more than any algorithm, and data vendors can fill those in; the [Clay vs Apollo vs ZoomInfo comparison](/research/clay-vs-apollo-vs-zoominfo/) covers what each supplies.

### What does it cost? A worked example

**Illustrative example**, at list prices checked December 13, 2026. Say you have 400,000 CRM accounts, 250,000 billing customers and 150,000 support organizations: 800,000 records.

- **AWS Entity Resolution, one full run:** 800,000 ÷ 1,000 × $0.25 = **$200**.
- **AWS, rule-based incremental:** 20,000 new records a month ÷ 1,000 × $0.25 = **$5 a month**.
- **AWS, ML matching rerun monthly:** ML has no automated incremental runs, so a full monthly rerun is 12 × $200 = **$2,400 a year**.
- **Senzing:** 800,000 records sits below the smallest price Senzing shows (10 million records at $58,560 a year), so you'd ask for a quote.
- **Splink or Zingg Community:** no license fee. The cost is a data engineer's time to set up blocking, tune thresholds and build the review queue.

![One AWS full run on 10 million records lists at $2,500. Log-scale bars of list prices: AWS full run $200 at 800,000 records, $2,500 at 10 million, $250,000 at 1 billion; Senzing $58,560 and $1,497,000 a year.](/assets/research/batch-c/what-is-a-golden-record-2.svg)
*Chart: **lowob** RESEARCH. Source: AWS Entity Resolution pricing and Senzing pricing, checked Dec 13, 2026; **lowob** worked example*

Read the chart with care, because the bars price different things. AWS charges per run, so repeated full runs repeat the charge. Senzing is an annual license on loaded records that includes support. Neither figure includes the people who review the uncertain pairs. In **lowob**'s view the software is rarely the expensive part; the weekly review of the middle band is.

### How to test a tool

Take 2,000 records you've already resolved by hand. Run each tool on them, then count false merges (two different entities joined) and missed matches. Weight false merges more heavily, because they're harder to undo and they corrupt history. Then check two more things: whether each tool shows why it matched two records, and whether you can unmerge.

## Does a small company need MDM software?

Often not. TechTarget describes four MDM styles, from lightest to heaviest ([TechTarget](https://www.techtarget.com/searchDataManagement/definition/master-data-management)):

| Style | What it does | Change to source systems |
|---|---|---|
| Registry | A unified index of master data for analytics | None; the lightest style |
| Consolidation | A central hub for BI and reporting | None; operational systems keep their own data |
| Coexistence | The hub is updated from sources and pushes changes back out | Sources receive updates from the hub |
| Transaction (centralized) | All updates happen in the hub | Most intrusive, highest control |

In **lowob**'s view, most firms of 20 to 500 people need nothing heavier than a registry or consolidation hub. MDM software earns its cost when several operational systems have to write back to one master, or when record counts reach the millions and the review band needs workflow of its own. Coexistence and transaction styles aren't for a team that hasn't yet agreed who owns the legal name.

## Why does a golden record matter for AI agents, and what are the common mistakes?

Agents act directly on records. An unresolved duplicate in a dashboard is a reporting error. An unresolved duplicate read by an [AI agent](/research/what-is-an-ai-agent/) becomes two actions: two follow-up emails, two quotes, or a renewal flagged as a new deal. An agent reading the golden record gets one answer and can show where each field came from.

**lowob**'s rule: don't let an agent at [autonomy level](/research/what-is-an-ai-autonomy-level/) 2 or above act on an account whose identity isn't resolved.

A golden record has one hard limit. It is state: it says what is true now, with no record of why a discount was approved or why an account was split. Those reasons belong in a [decision record](/research/what-is-a-decision-record/) linked to the golden account ID.

The common mistakes:

- **Auto-merge threshold too low.** Subsidiaries get merged into parents, and regional offices disappear.
- **Deleting merged records.** Emails and invoices still point at the old ID. Mark the losing record as superseded and point it at the survivor.
- **Treating it as a project.** Duplicates are created every day; see [CRM data hygiene](/research/what-is-crm-data-hygiene/) for keeping them from coming back.
- **No owner for the review band.** If nobody reviews possible matches, they pile up and the team quietly lowers the threshold.
- **Trusting the CRM's dedupe for integrations.** In HubSpot, companies created through the API, including from installed third-party sync apps, skip domain deduplication.

## What **lowob** would do

1. **This week, count.** Export your accounts, sort by website domain, and count domains that appear on more than one account. That's your starting duplicate rate.
2. **Pick match fields.** Domain, registered name, company number where you have it, and billing address.
3. **Set two thresholds.** Auto-merge above the upper one, review in between, ignore below. Start the upper one high.
4. **Staff the review band.** One named person, one hour a week, with a target to clear it.
5. **Write survivorship per field.** For the top ten fields, name the winning system, the rule and the dispute owner.
6. **Merge without deleting.** Keep the losing record, mark it superseded, and point it at the survivor.
7. **Then link across systems.** CRM to billing first, since that's where revenue lives, then support.
8. **Track monthly.** New duplicates created, false merges found, and review backlog.

## Common questions

### What is a golden record in a CRM?
The single trusted version of one account, contact or product, built from the matching records in your CRM and the systems around it, with a written rule for which system wins each field.

### What is entity resolution in business data?
The process of deciding which records, in one system or across several, refer to the same real company or person. It covers deduplication inside one system and record linkage between systems such as CRM, billing and support.

### What's the difference between entity resolution and deduplication?
Deduplication finds repeats inside one system. Entity resolution is the broader job: it includes deduplication and also links records across systems that share no common ID.

### What is the entity resolution process?
Prepare and standardize fields, compare candidate pairs field by field, score each pair, then sort it with two thresholds into match, review or non-match. A person clears the review band, and survivorship rules build the golden record from each matched cluster.

### What are survivorship rules?
Rules that decide which source value survives into the golden record for each field: source priority, recency, frequency, highest or lowest trust score, or a steward's override.

### What is the difference between deterministic and probabilistic matching?
Deterministic matching uses fixed rules, such as same email or same domain, so it's easy to explain but misses variants. Probabilistic matching scores agreement across many fields and weighs each by how much it tells you, so it catches near matches and flags the uncertain ones.

### Who offers solutions for golden record creation in customer data?
CRM vendors cover entry-time duplicates (Salesforce Duplicate Management, HubSpot deduplication). Salesforce Data 360 and Informatica MDM SaaS build unified profiles and master records. AWS Entity Resolution and Senzing are matching services and engines, and Splink and Zingg are open source libraries.

### What does entity resolution software cost?
From no license fee to seven figures a year. Splink and Zingg Community are free but need engineering time. AWS Entity Resolution charges $0.25 per 1,000 records processed. Senzing lists $58,560 a year for 10 million records and $1,497,000 for 1 billion (checked December 13, 2026).

### Does a small company need MDM software for a golden record?
Often not. In **lowob**'s view, clear field ownership in the CRM, a warehouse and written survivorship rules are enough for most firms with a few thousand accounts.

### Why does a golden record matter for AI agents?
Agents act on records directly. Two records for one buyer can mean duplicate outreach, conflicting quotes or a history that looks thinner than it is. Resolve identity before an agent is allowed to act on an account.

## Next move

Run the domain count on your accounts this week and write the number down. Then pick your twenty largest accounts, compare legal name, domain and billing address across the CRM and billing system, and write down which system should win each field.

[Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batchc-bc-03) to connect your CRM and billing data and set up the matching, or [Book **lowob** READ](/contact/?offer=read&source=batchc-bc-03) for a one-hour look at where your account data disagrees. Starts with a free one-hour consultation. Mapping the rest of your stack? Try the free [stack builder](/synapse/stack/).

## Related research

- [What is a system of record?](/research/what-is-a-system-of-record/)
- [Supersede, never overwrite](/research/supersede-never-overwrite/)
- [What is CRM data hygiene?](/research/what-is-crm-data-hygiene/)
- [What is a context graph?](/research/what-is-a-context-graph/)
- [What is a knowledge graph?](/research/what-is-a-knowledge-graph/)
- [What is a decision record?](/research/what-is-a-decision-record/)
- [What is a customer data platform?](/research/what-is-a-customer-data-platform/)
- Read next in The Build Order: [What is an AI agent, and where does it fit in the brain?](/research/what-is-an-ai-agent/)

## Sources

- [TechTarget: What is master data management (MDM)?](https://www.techtarget.com/searchDataManagement/definition/master-data-management), Jack Vaughan and Craig Stedman, published July 5, 2024
- [Informatica: Establish the best version of the truth](https://onlinehelp.informatica.com/IICS/prod/mde/en/cg-c360-bvt-records/Establish_the_best_version_of_the_truth.html) (vendor documentation, undated)
- [Salesforce Trailhead: Get Started with Source Records and Survivorship (Informatica MDM SaaS, Supplier 360)](https://trailhead.salesforce.com/de/content/learn/modules/match-merge-and-survivorship/get-started-with-source-records-and-survivorship) (vendor training, undated)
- [Salesforce Trailhead: Unify Your Data (Data 360)](https://trailhead.salesforce.com/content/learn/projects/explore-data-cloud-core-functionality/unify-your-data) (vendor training, undated)
- [Salesforce Trailhead: Duplicate Management, matching and duplicate rules](https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2)
- [HubSpot Knowledge Base: Deduplication of records](https://knowledge.hubspot.com/records/deduplication-of-records) (updated October 2, 2026)
- [Fellegi and Sunter: A Theory for Record Linkage, JASA Vol. 64, No. 328, December 1969, pp. 1183 to 1210](https://cs.cornell.edu/~shmat/courses/cs6434/fellegi-sunter.pdf)
- [AWS Entity Resolution pricing](https://aws.amazon.com/entity-resolution/pricing/)
- [Senzing pricing](https://senzing.com/pricing) (modified October 26, 2026)
- [Splink documentation](https://moj-analytical-services.github.io/splink/)
- [Splink on GitHub (MIT license)](https://github.com/moj-analytical-services/splink)
- [GOV.UK: Splink, MoJ's open source library for probabilistic record linkage at scale](https://www.gov.uk/government/publications/joined-up-data-in-government-the-future-of-data-linking-methods/splink-mojs-open-source-library-for-probabilistic-record-linkage-at-scale) (first published August 25, 2020; updated July 16, 2021)
- [Zingg: open source entity resolution](https://www.zingg.ai/)
- [Glean: How do you build a context graph?](https://www.glean.com/blog/how-do-you-build-a-context-graph) (vendor writing about its own product)

## Changelog

- December 13, 2026: Rebuilt and merged with "What Is Entity Resolution?" (published October 28, 2026), which now redirects here. Added the scored worked example and its chart, the deterministic vs probabilistic table, the tool and price table, the cost example and chart, the testing method, the four MDM styles table and the AI agent section. Added TechTarget's own use of "golden record", Informatica's term "best version of the truth", the Salesforce Duplicate Management limits, HubSpot's API and sync-app exception (all installed third-party sync apps, corrected from "some"), Splink 5, the AWS note that ML matching has no automated incremental runs, the Fellegi-Sunter page range, and Senzing's 51-tier note (the smallest price shown is for 10 million records). Re-checked all prices on December 13, 2026. Offer changed to **lowob** SYNAPSE first.
- October 2, 2026: First published.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
