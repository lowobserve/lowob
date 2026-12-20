# Data Warehouse vs Data Lake vs Lakehouse

Source: https://lowob.com/research/data-warehouse-vs-data-lake-vs-lakehouse/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A warehouse stores modeled data, a lake stores raw files of any kind, and a lakehouse combines both. Dated history and when each fits.

<section id="answer">

**A data warehouse stores cleaned, modeled data for reporting and analysis, a data lake stores raw data of any kind in its original form, and a lakehouse combines the two by putting warehouse-style management on lake storage.** Warehouses came first, in the 1980s and 1990s, and expect a defined structure. Lakes arrived in 2010 for data with no fixed structure yet, and lakehouses were proposed in 2021 to avoid keeping both. For AI, the choice decides where an agent's evidence is stored and how clean it is.

</section>

**IN SHORT:** A warehouse holds tidy tables, a lake holds raw files, and a lakehouse tries to give you both in one place. The three terms blur in practice, so ask a vendor which features they actually mean.

## Key facts

| Field | Value |
|---|---|
| Terms | Data warehouse; data lake; lakehouse |
| Also called | Warehouse: DWH, EDW. Lake: object store (loosely). Lakehouse: data lakehouse |
| Created by | Warehouse term: Devlin and Murphy, 1988 ([Wikipedia, Data warehouse](https://en.wikipedia.org/wiki/Data_warehouse), secondary source). Data lake: James Dixon, Pentaho, 2010 ([Dixon's post](https://jamesdixon.wordpress.com/2010/10/14/pentaho-hadoop-and-data-lakes/)). Lakehouse: Armbrust and colleagues at Databricks, 2021 ([CIDR paper](https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf)) |
| First released | Warehouse term: 1988. Data lake post: October 14, 2010. Lakehouse paper: CIDR, January 2021. **lowob** did not re-fetch the Dixon and CIDR pages for this check, so confirm those dates before quoting them |
| Current version | Not versioned. Open table formats (Delta Lake, Apache Iceberg, Apache Hudi) underlie most lakehouses; **lowob** did not read their release dates |
| Standard body | None for the terms |
| Data shape | Warehouse: modeled tables. Lake: any files. Lakehouse: tables on lake files |
| Related terms | ETL, ELT, reverse ETL, semantic layer, CDP, table format, SQL, object storage |
| Checked | December 20, 2026 |

## What is a data warehouse?

A data warehouse is a system that stores cleaned, modeled data from many sources so it can be used for reporting and analysis. Think sales, billing and support tables brought together for the weekly numbers.

It isn't the database behind a live application. That database serves the app, while a warehouse is built to answer questions across many sources. A warehouse also isn't a customer data platform: a CDP stores and unifies customer data for marketing, and a warehouse stores any modeled company data.

## What is a data lake?

A data lake is a storage system that holds raw data of any kind, structured or not, in its original form until it's needed. Years of website logs, call recordings and exports saved as files are the standard example.

The flexibility has a price. Storage is often cheap, but making the data usable is not. "Data swamp" is slang for a lake where nobody can find anything.

## What is a lakehouse?

A lakehouse is a data platform that puts warehouse-style management, such as tables, transactions and SQL, directly on the cheap file storage of a data lake. Analysts run SQL on files in object storage with the same access rules as a warehouse.

A lake is storage. A lakehouse adds table management on top of it. And lakehouse isn't a standard: it's a term and an architecture idea from a 2021 paper that other vendors adopted.

Visual: Three places to keep data

1. Source: Business systems and logs: CRM, billing, web, documents.
2. Tool call: Load into one of three: ETL or ELT.
3. Data: Warehouse: modeled tables: Reports and metrics.
4. Data: Lake: raw files: Anything, cheap, unstructured.
5. Data: Lakehouse: tables on files: Both, with one set of rules.
6. Output: Analysts, apps and agents read from it: Through SQL or a semantic layer.
Notice the three storage nodes. The same business data can land in any of the three, and what changes is how tidy it has to be on arrival.

## How did the three come about?

Companies wanted one trusted place for numbers, which became the warehouse. Later they had logs, documents and images that didn't fit a table design, which became the lake. Running both meant two copies of the data, so the lakehouse idea was to manage lake files like warehouse tables.

| Date | Milestone | Source |
|---|---|---|
| 1988 | Devlin and Murphy introduce the term "business data warehouse" | [Wikipedia, Data warehouse](https://en.wikipedia.org/wiki/Data_warehouse) (secondary source) |
| 1992 | Bill Inmon publishes "Building the Data Warehouse" | [Wikipedia, Data warehouse](https://en.wikipedia.org/wiki/Data_warehouse) (secondary source) |
| 1996 | Ralph Kimball publishes "The Data Warehouse Toolkit" | [Wikipedia, Data warehouse](https://en.wikipedia.org/wiki/Data_warehouse) (secondary source) |
| Oct 14, 2010 | James Dixon of Pentaho writes the blog post that coins "data lake" | [Dixon's post](https://jamesdixon.wordpress.com/2010/10/14/pentaho-hadoop-and-data-lakes/) (date not re-checked as of December 20, 2026) |
| Jan 2021 | Armbrust et al. at Databricks present "Lakehouse: A New Generation of Open Platforms that Unify Data Warehousing and Advanced Analytics" at CIDR | [CIDR 2021 paper](https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf) (not re-fetched) |

The history here is thinner than it looks. The first three rows are a secondary source, and **lowob** hasn't read the original 1988 article or Dixon's post for this check. Where it stands today: cloud warehouses and lakehouse platforms now overlap heavily, and most vendors offer SQL on files and tables with transactions. The terms are as much marketing as architecture.

## Which holds structured and which holds unstructured data?

| | Warehouse | Lake | Lakehouse |
|---|---|---|---|
| Holds | Modeled tables | Any files | Tables on lake files |
| Best for | Reports and trusted metrics | Raw logs, documents, media | Both, with one set of rules |
| Weak spot | Traditional design expects tables; some can hold unstructured data | Easy to turn into a swamp | Features vary by vendor |

## Where do embeddings and documents for AI go?

Agents rarely read a warehouse or lake directly. They read records in business tools, or they search an index built from documents. That index often lives in a [vector database](https://lowob.com/research/what-is-a-vector-database/).

The store still matters, because it decides how clean those records are. For numbers, **lowob** would start from a modeled warehouse with a [semantic layer](https://lowob.com/research/what-is-a-semantic-layer/), since one place defines what "active customer" means. Documents for answers belong in a managed [knowledge base for AI](https://lowob.com/research/what-is-a-knowledge-base-for-ai/). How data gets in and out is covered in [ETL vs reverse ETL](https://lowob.com/research/what-is-reverse-etl/) and [what is reverse ETL?](https://lowob.com/research/what-is-reverse-etl/)

## How do you choose?

Start from what you need to answer, not from the three names.

- **Mostly numbers from business systems?** A warehouse, or at small scale even a spreadsheet. Small companies usually don't need a lakehouse.
- **Lots of documents, logs or media?** A lake holds them cheaply. Plan who'll make them usable.
- **Both, and tired of two copies?** A lakehouse is worth a look. Ask which table format it uses and whether other tools can read it.

## Copy this

Questions to ask a vendor or your data team (copy into your notes):

1. Which data do **lowob** need: tables only, or documents, logs and media too?
2. Who defines the numbers, and where do we write that down (semantic layer)?
3. What table format is used, and can we read it with other tools?
4. Who can see what: where are the access rules set?
5. What would it cost to leave?

## What we'd do

List the five numbers leadership asks about most, and write down which system is the source for each. You'll usually find two sources for one number. Settle that first. The warehouse-or-lake decision gets easier once you know which numbers are in dispute. **lowob**'s [warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/) page and [CRM vs CDP vs data warehouse](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/) show where each tool sits.

## Common questions

### What is the difference between a data warehouse and a data lake?

A warehouse stores cleaned, modeled data in tables for reporting. A lake stores raw data of any kind in its original form. A warehouse is tidier and easier to trust, and a lake is more flexible.

### What is a data lakehouse?

A lakehouse puts warehouse-style features such as tables, transactions and SQL on a lake's file storage, so one copy of the data serves both. The term comes from a 2021 paper by Databricks researchers at CIDR.

### Who coined the term data lake?

James Dixon, then at Pentaho, in a blog post dated October 14, 2010. **lowob** hasn't re-fetched the post, so confirm the date before quoting it.

### Which one do AI agents need?

Agents rarely read a warehouse or lake directly. A modeled warehouse with a semantic layer is the safer source for numbers.

### Do small companies need a lakehouse?

Usually not. A warehouse, or even a spreadsheet, is enough at small scale.

### Is a lake cheaper?

Storage often is. The work of making the data usable is not.

### Can a warehouse hold unstructured data?

Some can, but the traditional design expects tables.

## Sources

- [Wikipedia, Data warehouse (History section)](https://en.wikipedia.org/wiki/Data_warehouse), read December 20, 2026
- [James Dixon, Pentaho, Hadoop, and Data Lakes](https://jamesdixon.wordpress.com/2010/10/14/pentaho-hadoop-and-data-lakes/)
- [Armbrust et al., Lakehouse, CIDR 2021](https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf)
- Related on **lowob**: [What is a customer data platform?](https://lowob.com/research/what-is-a-customer-data-platform/), [What is a vector database?](https://lowob.com/research/what-is-a-vector-database/)

Next move: book **lowob** SYNAPSE to connect your tools: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [ETL vs Reverse ETL: What Each Does](https://lowob.com/research/what-is-reverse-etl/)
- [CRM vs CDP vs Data Warehouse: Which Holds What](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/)
- [What Is a Customer Data Platform?](https://lowob.com/research/what-is-a-customer-data-platform/)
- [What Is a Semantic Layer? Examples, Tools and AI Use](https://lowob.com/research/what-is-a-semantic-layer/)
- [What Is a Vector Database?](https://lowob.com/research/what-is-a-vector-database/)
- [The Best Data Warehouses, Pipelines and CDPs for 2027](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/)
