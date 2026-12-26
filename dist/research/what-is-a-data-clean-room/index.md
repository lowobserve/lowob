# What Is a Data Clean Room? How Matching Works, Vendors, Uses and Privacy Limits

Source: https://lowob.com/research/what-is-a-data-clean-room/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-24
Function: Distribution

> Summary: A data clean room lets two companies match customer data and get aggregate answers without sharing raw data. How it works, vendors, uses, FTC warnings.

**A data clean room is a cloud service where two or more companies combine customer data under rules that limit what each side can see.** Each side gets aggregate answers, such as how many people saw an ad and then bought, without receiving the other's raw records. Retailers, streaming TV sellers and publishers use them to show advertisers whether ads worked.

**IN SHORT:** A clean room lets a brand and a retailer, or an advertiser and a publisher, answer questions about shared customers without swapping customer lists. It's a set of controls with no built-in privacy guarantee, and the FTC says protections depend on how it's configured. You need one when a data-rich partner requires it, and probably not before.

## Key facts

|  |  |
| --- | --- |
| What it is | A cloud service for joint analysis of data under usage rules (FTC definition) |
| Typical output | Aggregate results with minimum group sizes, with no row-level data |
| FTC position | Most services don't protect privacy by default; using one doesn't excuse unlawful disclosure (November 13, 2024) |
| Industry guidance | IAB Tech Lab Data Clean Rooms Guidance and Recommended Practices v1.0, July 2024 |
| Interoperability standard | IAB Tech Lab PAIR v1.1, finalized July 2025 (replaced OPJA) |
| AWS Clean Rooms price | $2.00 per CRPU-hour for SQL in US East; $2.00 more per CRPU-hour with differential privacy |
| Amazon Marketing Cloud price | No cost for eligible advertisers |
| Google Ads Data Hub thresholds | About 50 users per row (difference checks), 20 (noise injection), 10 (click and conversion data only) |

## How does a data clean room work?

![A brand and a retailer each send pseudonymized data into a clean room. Inside, records are joined on shared keys, approved queries run and privacy checks drop small groups. Only aggregate results or an activated audience come out; neither side sees the other's raw records.](https://lowob.com/research/what-is-a-data-clean-room/lowob-clean-room-flow.svg)

A clean room works by letting each party put data in, agree what questions can be asked, and get back only the answers that meet the rules. Neither side walks away with the other's customer list.

The FTC describes clean rooms as cloud services that let companies exchange and analyze data under rules limiting how it's used, and its example is a newspaper and a grocery store checking whether an ad drove sales. It also points out that the name misleads, since a clean room isn't an isolated room and doesn't clean anything.

Here's a typical flow:

1. **Each party prepares data.** A retailer brings purchase records; a brand brings ad exposure or CRM data. Identifiers are pseudonymized, meaning replaced with hashed or encrypted keys. Amazon Marketing Cloud, for example, accepts only pseudonymized inputs.
2. **The parties agree on rules.** They decide which columns are visible, which queries are allowed, the minimum audience size for any result, and whether results can be exported or activated.
3. **The clean room joins records.** It matches the two datasets on the shared keys.
4. **Approved queries run.** In Snowflake, these are templates (SQL written in advance) that the analysis runner executes on data offerings the provider shares. Free-form SQL is possible only if both the collaboration and the data offering allow it.
5. **Privacy checks filter the output.** Rows that cover too few people get dropped or noised. Google Ads Data Hub, for example, filters result rows below about 50 unique users under difference checks, or about 20 with noise injection.
6. **Results come back or get activated.** You get either a report, or an audience pushed to an ad platform without either side seeing the individuals.

## How does matching work?

Matching works by joining records on an identifier both sides hold, without revealing the identifier in clear text. The details vary from vendor to vendor, and they matter.

| Method | How it works | Where you'll see it |
| --- | --- | --- |
| Pseudonymized keys | Identifiers like emails replaced with hashed or encrypted values before upload; the room joins on those | Amazon Marketing Cloud (pseudonymized inputs only) |
| Commutative encryption | Each party encrypts the other's already-encrypted keys, so matches show up without either side decrypting | IAB Tech Lab PAIR, for matching between clean rooms run by different parties |
| Private set intersection | A cryptographic protocol that finds the overlap between two lists without revealing the non-overlapping parts | Named by IAB Tech Lab among the techniques in its ADMaP attribution protocol |
| Secure computation and trusted hardware | Calculations done on encrypted data or inside a sealed processor environment | IAB Tech Lab ADMaP (secure multiparty computation, trusted execution environments) |
| Differential privacy | Adds calibrated noise to results so no individual can be singled out | AWS Clean Rooms (priced as an add-on); Ads Data Hub noise injection mode |

**If you already know this:** match rate is the hidden cost. If your CRM has personal emails and the retailer keys on loyalty IDs tied to different emails, your overlap shrinks, and so does every result downstream. Ask for an overlap count before you agree to a measurement plan.

## Which vendors offer clean rooms?

Clean rooms come in three shapes, which are general cloud platforms, ad platform clean rooms, and media owners running one on top of either. This table uses each vendor's own documentation and pricing as of November 2026, and no hands-on tests were run.

| Vendor | Type | Who's on the other side | Pricing (vendor page) | Notable |
| --- | --- | --- | --- | --- |
| AWS Clean Rooms | Cloud platform | Any AWS collaborator | $2.00 per CRPU-hour (Spark SQL, US East), billed per second, 60-second minimum; differential privacy +$2.00; ML features priced separately | 32 compute units per query by default; lookalike modeling at $0.04 per 1,000 profiles for training and $0.25 per 1,000 for lookalike segments |
| Snowflake Data Clean Rooms | Cloud platform | Other Snowflake accounts | Not stated on the overview page; the analysis runner bears the cost of each analysis | Data providers need Enterprise Edition; trial accounts not supported; cross-cloud support |
| Google Ads Data Hub | Ad platform clean room | Google's ad data | Not covered here | Aggregation thresholds of roughly 10, 20 or 50 users per row by mode |
| Amazon Marketing Cloud | Ad platform clean room, built on AWS Clean Rooms | Amazon Ads signals | No cost for eligible advertisers | Advertiser data stays in a dedicated instance Amazon can't access; outputs aggregated and anonymous |

Specialist clean room vendors and identity companies also sell cross-platform clean rooms. They're left out of the table, and their current pricing isn't listed here.

## What are clean rooms used for?

In marketing, clean rooms are mostly used for three jobs, and IAB Tech Lab lists the same three: addressability and audience activation, consumer insights and data enrichment, and optimization and measurement.

| Use case | The question | Example |
| --- | --- | --- |
| Closed-loop measurement | Did people who saw my ads buy more? | A brand matches ad exposure on a retailer's site with that retailer's sales |
| Audience building | Who are our shared customers, and can we reach lookalikes? | A brand and a streaming TV service find overlapping households and target similar ones |
| Overlap and planning | How much of my audience does this publisher reach, and how often? | An advertiser checks reach and frequency before a big buy |
| Enrichment | What else do we know about our customers in aggregate? | Amazon Marketing Cloud lets advertisers add third-party data from providers such as Experian through paid features (in beta) |

**Retail media** is where clean rooms matter most for brands. The retailer owns the purchase data, and a clean room is how it proves an ad sold something without handing over shopper records. Amazon Marketing Cloud is the clearest example, where advertisers join their own data with Amazon Ads signals such as ad-attributed impressions, clicks and conversions.

**Streaming TV** works the same way. The publisher knows which households saw an ad, the advertiser knows who bought, and a clean room joins the two in aggregate. If you're buying connected TV for performance, expect the seller to offer clean room measurement, and ask what the match rate and minimum group size will be.

## What are the privacy limits?

A clean room limits what each side sees, but that alone doesn't make a data deal lawful or private. The FTC's Office of Technology made four points in November 2024:

- **No privacy by default.** Most clean room services don't protect privacy out of the box, and many default to giving both parties full access to the data. Protection comes from constraints that companies design, deploy and monitor.
- **They can increase sharing.** Clean rooms let companies buy subsets of data to enrich their profiles, which can make it easier to track people.
- **More systems, more risk.** Each system with access to the data widens the attack surface. A clean room account without two-factor authentication is a phishing target like any other.
- **You're still liable.** Using a clean room doesn't excuse unlawful disclosure or use of consumer data and doesn't shield you from the FTC Act.

Underneath those, there are some practical risks:

- **Small-group leaks.** If thresholds are low and queries are flexible, someone can run narrow queries again and again and single people out. That's what aggregation thresholds, difference checks and noise exist to prevent.
- **Activation leaks.** Pushing a matched audience to an ad platform is the point where data leaves the room. Know where it goes.
- **Consent gaps.** If your customers didn't agree to their data being used for advertising measurement, a clean room doesn't fix that.

**Privacy checklist before you sign**

- [ ] Default access settings reviewed; nothing row-level is visible to the other side
- [ ] Minimum group size written into the agreement
- [ ] Allowed queries listed (templates), free-form SQL off unless needed
- [ ] Export and activation destinations named
- [ ] Two-factor authentication on every account with access
- [ ] Your privacy notice covers this use of the data
- [ ] Deletion terms for when the partnership ends

## Worked example: a brand measuring retail media

*Illustrative. The brand, numbers and match rates are invented.*

Say a snack brand spends $200,000 on a retailer's onsite ads over eight weeks, and the retailer offers clean room measurement.

| Step | Result |
| --- | --- |
| Brand uploads pseudonymized loyalty IDs for 500,000 known customers | Retailer's matched overlap: 180,000 (36% match rate) |
| Retailer exposure data | 120,000 of the matched customers saw at least one ad |
| Query: purchase rate, exposed vs. unexposed matched customers | Exposed: 6.0%; unexposed: 5.0% |
| Implied extra buyers | 120,000 × 1 point = 1,200 |
| Minimum group size | 50; any slice smaller than that comes back empty |

The brand learns that exposed customers bought more, but it doesn't learn whether the ad caused it. Exposed and unexposed customers differ (heavy shoppers see more ads), so a simple comparison overstates the effect. The fix is to agree a holdout with the retailer before the campaign, meaning a random group of matched customers who don't see the ads, and run the same query on them. That turns a clean room report into an incrementality test.

It's also tempting to divide the spend by the 1,200 extra buyers, which gives about $167 each and would sink the campaign for a snack brand. That number isn't fair to the ads, because the $200,000 reached everyone who saw them, while the 1,200 only counts customers the brand uploaded and the retailer could match. With a 36% match rate, 320,000 of the brand's own 500,000 customers aren't in the result at all, and neither is any shopper the brand didn't already know. So use the clean room to compare the exposed group with the holdout, and ask the retailer for total sales before you work out a cost per buyer.

## What lowob would do

1. **List the partners whose data you need.** Retailers, publishers, streaming services. If there are none, stop here.
2. **Ask each partner what clean room they use.** Join theirs before you buy your own.
3. **Request an overlap count first**, before any campaign is planned around clean room measurement.
4. **Agree a holdout** for any measurement campaign, written into the insertion order.
5. **Run the privacy checklist** above with your legal or privacy lead.
6. **Start with one question** (did the ads drive sales) and one partner, then expand.

## Common questions

### What is a data clean room?

It's a cloud service where two or more companies combine customer data under rules that limit what each side can see or export. Usually each side gets aggregate answers, such as how many people saw an ad and then bought, without receiving the other's raw records.

### How does a clean room match data?

Each party brings pseudonymized identifiers, such as hashed or encrypted emails or IDs. The clean room joins records on those keys, runs approved queries and returns results that meet minimum group sizes. Some use cryptographic methods so that neither side ever sees the other's identifiers in clear text.

### Are data clean rooms privacy-safe?

Not automatically. The FTC says most clean room services don't protect privacy by default, and that protection comes from how they're configured and monitored. Using one doesn't excuse unlawful sharing of consumer data.

### Who offers data clean rooms?

You can get them from cloud platforms (AWS Clean Rooms, Snowflake), ad platforms (Google Ads Data Hub, Amazon Marketing Cloud) and specialist vendors. Retailers and media owners also run their own on top of these.

### How much does a data clean room cost?

It varies by model. As of November 28, 2026, AWS Clean Rooms charges $2.00 per compute-unit hour for SQL queries in US East, plus $2.00 more for differential privacy. At the default 32 units that's $64 for an hour of query time, or about $1.07 for a query that hits the 60-second minimum. Amazon Marketing Cloud is free for eligible advertisers. Snowflake charges the party that runs the analysis.

### What's a clean room used for in advertising?

It's used to measure whether ads drove sales, build audiences from overlapping customers, and check reach and frequency across a media owner's inventory. Retail media and streaming TV sellers use one to prove results without handing over shopper or viewer data.

### Do I need a clean room?

You need one only when a partner with data you can't otherwise access (a retailer, publisher or streaming service) requires it, or when you need closed-loop measurement with them. Below that, it's cost and engineering for little gain.

### What is a match rate in a data clean room?

It's the share of your uploaded customers that the clean room could find in your partner's data. If you upload 500,000 records and 180,000 match, your match rate is 36%. Every result downstream is limited to that overlap, so ask for it before you plan a campaign.

## Next move

Ask your biggest media partner which clean room they use and what your match rate would be. If that partner sells streaming inventory, read [what connected TV advertising is](https://lowob.com/research/what-is-connected-tv-advertising/); to judge whose data is worth matching, see [intent data vs first-party data](https://lowob.com/research/intent-data-vs-first-party-data/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [FTC Office of Technology: Data clean rooms, separating fact from fiction, Nov 13, 2024](https://ftc.gov/policy/advocacy-research/tech-at-ftc/2024/11/data-clean-rooms-separating-fact-fiction)
- [IAB Tech Lab: Data clean rooms standards and guidance](https://iabtechlab.com/datacleanrooms)
- [IAB Tech Lab press release: data clean room standards for public comment, Feb 16, 2023](https://prnewswire.com/news-releases/iab-tech-lab-launches-data-clean-room-standards-portfolio-for-public-comment-301748153.html)
- [AWS Clean Rooms pricing](https://aws.amazon.com/clean-rooms/pricing/)
- [Snowflake documentation: Data Clean Rooms introduction](https://docs.snowflake.com/en/user-guide/cleanrooms/introduction)
- [Google Ads Data Hub: Privacy checks](https://developers.google.com/ads-data-hub/guides/privacy-checks)
- [Amazon Ads: Amazon Marketing Cloud](https://advertising.amazon.com/solutions/products/amazon-marketing-cloud)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Data Clean Room? How Matching Works, Vendors, Uses and Privacy Limits. **lowob**. Published November 29, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-data-clean-room/](https://lowob.com/research/what-is-a-data-clean-room/)

BibTeX

```
@online{lowob2026whatisadatacleanroom,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Data Clean Room? How Matching Works, Vendors, Uses and Privacy Limits},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-28},
  url     = {https://lowob.com/research/what-is-a-data-clean-room/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added what an AWS query costs at the default size, and why the worked example's extra buyers shouldn't be turned into a cost per buyer.
- December 23, 2026: Dated the AWS Clean Rooms price to its last check and removed an unsourced claim about growing use.
- Nov 29, 2026: First published.
