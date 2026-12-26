# What Is a Customer Data Platform?

Source: https://lowob.com/research/what-is-a-customer-data-platform/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-10
Updated: 2026-12-24
Function: Growth

> Summary: A customer data platform (CDP) collects customer data from many sources, unifies it into persistent profiles and shares them with other tools. How to judge one.

A customer data platform (CDP) is packaged software that collects customer data from many sources, links it into one persistent profile per customer and shares those profiles with other systems, mostly for marketing. It differs from a CRM, which people work in, and from a data warehouse, which holds history for analysis. **lowob**'s view is that many B2B firms of 20 to 500 people can meet the need with a warehouse, and that a CDP makes sense when high-volume behavioral data has to reach many channels quickly.

## What a customer data platform means

The same customer shows up in web analytics, an email platform, a product database and a CRM, with a different identifier in each. A CDP collects these records, figures out which ones belong to the same person or account, and keeps one profile that grows over time. Other tools then read it to target campaigns or personalize pages.

The CDP Institute, the category's industry association, says a CDP "ingests data from any source, captures full detail, builds unified and persistent customer profiles", with the data made available in real time to other systems. Gartner's definition, from senior principal analyst Rachel Smith, is narrower: "software applications that support marketing and customer experience use cases by unifying a company's customer data".

The Institute also has a RealCDP checklist, which turns the definition into seven tests.

| RealCDP capability | What it means in practice |
| --- | --- |
| Ingest any source | Accepts data from web, app, CRM, billing, files and other systems |
| Capture full detail | Keeps individual events as well as summaries |
| Persist the data | Retains history rather than passing data through |
| Unified profiles | Links records that belong to the same customer |
| Open access | Shares profiles with any other system |
| Real-time response | Answers requests fast enough for live interactions |
| Govern customer data | Applies consent, privacy and access controls |

If you're working out which data belongs in a CDP, a CRM or a warehouse, that's covered in [CRM vs CDP vs Data Warehouse](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/).

## How it works

The core job is identity resolution, a form of [entity resolution](https://lowob.com/research/what-is-a-golden-record/). Twilio Segment's documentation describes an identity graph that "merges the complete history of each customer into a single profile", using cookie IDs, device IDs, email addresses and custom IDs. Salesforce's Data 360 uses match rules to group records and reconciliation rules to choose field values, and what you end up with is a [golden record](https://lowob.com/research/what-is-a-golden-record/) per customer. Marketers then build audiences from those profiles and send them to advertising, email or personalization tools.

It's a crowded market, with the CDP Institute counting 213 active vendors in July 2026 and $13.5 billion of cumulative disclosed financing. Gartner's critical capabilities cover data collection, profile unification, integrations, segmentation, experimentation, and data science and privacy.

## Why it matters for a commercial team

The case for a CDP is that every tool gets one profile, updated as customers act. The case against is that it often goes underused. Smith reports that marketers used only 53% of CDP capabilities on average in 2024, and that a 2025 Gartner survey of business buyers found an average of five groups funding a CDP purchase. A purchase with five funders and no single owner is hard to run.

B2B firms need more than individual identity. A group at one account makes the purchase, so account-level profiles matter, and Segment's group calls are one example of vendor support.

In **lowob**'s model the CDP is the store. It answers "who is this customer and what have they done", but not why a price was offered or a campaign chosen, since those reasons belong in the decision record. Its profiles can feed the wiring that agents read from, as long as permissions follow the data.

## How to evaluate a CDP

| Question | Why it matters |
| --- | --- |
| Do we already have a warehouse with clean customer data? | A warehouse-native approach may avoid a second copy of the data |
| Does it model accounts and buying groups as well as individuals? | B2B decisions are made by groups at one account |
| Which identity rules does it use, and can we see them? | Hidden matching rules produce merges nobody can explain |
| Who will own the profiles and the definitions? | Gartner's five-funder finding suggests ownership is often unclear |
| How are consent and deletion handled across destinations? | Governance is one of the RealCDP tests, and the CDP Institute runs a [certification program](https://www.cdpinstitute.org/resources/realcdp-customer-data-platform-certification-program) against the checklist |

Start with a use case before you look at platforms, meaning the decision the profiles will improve, such as which accounts receive a renewal campaign. Then check that the data isn't already in the CRM or warehouse.

If you already have a warehouse, run the seven RealCDP tests against it before you talk to vendors. It usually does well on the first three, because it takes in copies of data from your other systems and keeps the history. One profile per customer is possible too, though somebody has to write and own the matching rules, and [reverse ETL](https://lowob.com/research/what-is-reverse-etl/) can send the results back out to the tools people use.

The test it's most likely to fail is real-time response. The Institute's certification asks for an answer within one second, and warehouses still mostly load in batches. So figure out whether anything you do needs that second. Changing a web page while someone is looking at it does, but choosing which accounts get a renewal campaign this month doesn't, and if your list is all the second kind you can probably hold off on a CDP. Whichever way you go, consent and access rules still have to be set up.

## What lowob would do

- **A CDP unifies identity.** Its core job is to keep one persistent profile per customer and share it with other tools.
- **Check the warehouse first.** Many B2B firms can meet the need with data they already hold.
- **Name one owner.** Underused features and a long list of funders can both be signs that nobody owns it.
- **It is a store. Judgment lives elsewhere.** Profiles say who and what; decision records say why.

## Common questions

### What does a customer data platform do?

It collects customer data from many sources and links the records that belong to the same customer into one persistent profile, which it then shares with marketing and other tools.

### What is the difference between a CDP and a CRM?

A CRM is where people manage relationships and deals, using data they mostly enter themselves. A CDP gathers behavioral and identity data automatically and shares unified profiles.

### Do B2B companies need a CDP?

Some do, mainly the ones with high volumes of web or product data feeding many channels. Others can meet the need with a warehouse and their CRM.

## Sources and notes

- [CDP Institute, Learning Center and CDP basics](https://www.cdpinstitute.org/?p=1133), page undated, figures dated July 2026. Industry association page; vendor counts and financing totals are its own tracking.
- [CDP Institute, RealCDP Customer Data Platform Certification Program](https://www.cdpinstitute.org/resources/realcdp-customer-data-platform-certification-program), accessed November 2026. Industry body. Certification is a capability checklist and doesn't test performance.
- [Rachel Smith, Gartner: What to look for in a customer data platform](https://computerweekly.com/feature/Gartner-What-to-look-for-in-a-customer-data-platform), Computer Weekly, undated. Analyst article excerpted from Gartner research; survey samples not given.
- [Twilio Segment, Identity Resolution overview](https://www.twilio.com/docs/segment/unify/identity-resolution), undated. Vendor product documentation, cited as a category example.
- [Salesforce Trailhead, Unify Your Data (Data 360)](https://trailhead.salesforce.com/content/learn/projects/explore-data-cloud-core-functionality/unify-your-data), undated. Vendor training project, cited as a category example.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Customer Data Platform?. **lowob**. Published October 10, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-customer-data-platform/](https://lowob.com/research/what-is-a-customer-data-platform/)

BibTeX

```
@online{lowob2026whatisacustomerdataplatf,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Customer Data Platform?},
  organization = {lowob},
  date    = {2026-10-10},
  urldate = {2026-10-10},
  url     = {https://lowob.com/research/what-is-a-customer-data-platform/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added a way to test your warehouse against the CDP Institute's seven capabilities before buying a CDP.
- December 23, 2026: Added the CDP Institute's certification program as a source and marked the advice on using a warehouse as lowob's view.
- Oct 10, 2026: First published.

## Next move

List every system that holds customer identifiers and the ID each one uses. If your warehouse already joins three or more, test a warehouse-native approach before you shortlist a CDP.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
