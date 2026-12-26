# Data Warehouse vs Data Lake vs Lakehouse

Source: https://lowob.com/research/data-warehouse-vs-data-lake-vs-lakehouse/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Function: Strategy

> Summary: A warehouse stores modeled data, a lake stores raw files of any kind, and a lakehouse combines both. Dated history and when each fits.

**A data warehouse stores cleaned, modeled data for reporting and analysis, a data lake stores raw data of any kind in its original form, and a lakehouse combines the two by putting warehouse-style management on lake storage.** Warehouses came first, in the 1980s and 1990s, and expect a defined structure. The term data lake arrived in 2010 for data with no fixed structure yet, and Databricks was promoting the lakehouse by 2020 as a way to avoid keeping both. For AI, the choice decides where an agent's evidence is stored and how clean it is.

**IN SHORT:** If you mostly need trusted numbers, start with a warehouse, or a spreadsheet if you're small. A lake makes sense when you have a lot of raw logs, documents or media to keep, and a lakehouse is worth a look when you need both and don't want two copies. Vendors blur the three terms, so ask which features they actually mean.

## Key facts

| Field | Value |
| --- | --- |
| Terms | Data warehouse; data lake; lakehouse |
| Also called | Warehouse: DWH, EDW. Lake: object store (loosely). Lakehouse: data lakehouse |
| Created by | Warehouse term: Devlin and Murphy, 1988 ([Wikipedia, Data warehouse](https://en.wikipedia.org/wiki/Data_warehouse), secondary source). Data lake: James Dixon, Pentaho, 2010 ([Dixon's post](https://jamesdixon.wordpress.com/2010/10/14/pentaho-hadoop-and-data-lakes/)). Lakehouse: promoted by Databricks from January 2020 ([Databricks post](https://www.databricks.com/blog/2020/01/30/what-is-a-data-lakehouse.html)), with the design set out by Armbrust and colleagues in 2021 ([CIDR paper](https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf)) |
| First released | Warehouse term: 1988. Data lake post: October 14, 2010. Lakehouse post: January 30, 2020. Lakehouse paper: CIDR, January 2021 |
| Current version | Not versioned. Open table formats (Delta Lake, Apache Iceberg, Apache Hudi) underlie most lakehouses |
| Standard body | None for the terms |
| Data shape | Warehouse: modeled tables. Lake: any files. Lakehouse: tables on lake files |
| Related terms | ETL, ELT, reverse ETL, semantic layer, CDP, table format, SQL, object storage |
| Checked | December 20, 2026 |

## What is a data warehouse?

A data warehouse is a system that stores cleaned, modeled data from many sources so it can be used for reporting and analysis. Think sales, billing and support tables brought together for the weekly numbers.

It isn't the database behind a live application, since that database serves the app while a warehouse is built to answer questions across many sources. A warehouse also isn't a customer data platform, which stores and unifies customer data for marketing, whereas a warehouse stores any modeled company data.

## What is a data lake?

A data lake is a storage system that holds raw data of any kind, structured or not, in its original form until it's needed. Years of website logs, call recordings and exports saved as files are the standard example.

You pay for that flexibility later, because storage is often cheap but making the data usable isn't. "Data swamp" is slang for a lake where nobody can find anything.

## What is a lakehouse?

A lakehouse is a data platform that puts warehouse-style management, such as tables, transactions and SQL, directly on the cheap file storage of a data lake. Analysts run SQL on files in object storage with the same access rules as a warehouse.

So a lake is the storage, and a lakehouse adds table management on top of it. There's no formal standard behind the word. It's a term and an architecture idea that Databricks promoted from 2020 and that other vendors adopted.

![Business systems and logs are loaded into a warehouse of modeled tables, a lake of raw files, or a lakehouse of tables on files; analysts, apps and agents read from it through SQL or a semantic layer.](https://lowob.com/assets/research/visuals/data-warehouse-vs-data-lake-vs-lakehouse-2.svg)

Three places to keep data

Text version of this visual

1. Source: Business systems and logs: CRM, billing, web, documents.
2. Tool call: Load into one of three: ETL or ELT.
3. Data: Warehouse: modeled tables: Reports and metrics.
4. Data: Lake: raw files: Anything, cheap, unstructured.
5. Data: Lakehouse: tables on files: Both, with one set of rules.
6. Output: Analysts, apps and agents read from it: Through SQL or a semantic layer.

Notice the three storage nodes. The same business data can land in any of the three, and what changes is how tidy it has to be on arrival.

## How did the three come about?

Companies wanted one trusted place for numbers, and that became the warehouse. Later they had logs, documents and images that didn't fit a table design, which is where the lake came from. Running both meant keeping two copies of the data, so the idea behind the lakehouse was to manage lake files like warehouse tables.

| Date | Milestone | Source |
| --- | --- | --- |
| 1988 | Devlin and Murphy introduce the term "business data warehouse" | [Wikipedia, Data warehouse](https://en.wikipedia.org/wiki/Data_warehouse) (secondary source) |
| 1992 | Bill Inmon publishes "Building the Data Warehouse" | [Wikipedia, Data warehouse](https://en.wikipedia.org/wiki/Data_warehouse) (secondary source) |
| 1996 | Ralph Kimball publishes "The Data Warehouse Toolkit" | [Wikipedia, Data warehouse](https://en.wikipedia.org/wiki/Data_warehouse) (secondary source) |
| Oct 14, 2010 | James Dixon of Pentaho writes the blog post that coins "data lake" | [Dixon's post](https://jamesdixon.wordpress.com/2010/10/14/pentaho-hadoop-and-data-lakes/) |
| Jan 30, 2020 | Databricks publishes a post explaining the lakehouse | [Databricks post](https://www.databricks.com/blog/2020/01/30/what-is-a-data-lakehouse.html) |
| Jan 2021 | Armbrust et al. at Databricks present "Lakehouse: A New Generation of Open Platforms that Unify Data Warehousing and Advanced Analytics" at CIDR | [CIDR 2021 paper](https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf) |

The lines have blurred by now. Cloud warehouses and lakehouse platforms overlap heavily, most vendors offer SQL on files and tables with transactions, and the terms are as much marketing as architecture, so compare features.

## Which holds structured and which holds unstructured data?

|  | Warehouse | Lake | Lakehouse |
| --- | --- | --- | --- |
| Holds | Modeled tables | Any files | Tables on lake files |
| Best for | Reports and trusted metrics | Raw logs, documents, media | Both, with one set of rules |
| Weak spot | Traditional design expects tables; some can hold unstructured data | Easy to turn into a swamp | Features vary by vendor |

## Where do embeddings and documents for AI go?

Documents usually go into a search index, which often lives in a [vector database](https://lowob.com/research/what-is-a-vector-database/). That database stores embeddings, which are lists of numbers that capture what a passage means, so an agent can find text by meaning, while the original files can stay in a lake or a document store. For numbers, an agent reads records in a business tool or queries warehouse tables.

Where you keep things still matters, because it decides how clean those records are. For numbers, **lowob** would start from a modeled warehouse with a [semantic layer](https://lowob.com/research/what-is-a-semantic-layer/), since that gives you one place that defines what "active customer" means. Documents you want answers from belong in a managed [knowledge base for AI](https://lowob.com/research/what-is-a-knowledge-base-for-ai/), and [What is reverse ETL?](https://lowob.com/research/what-is-reverse-etl/) covers how data gets in and back out to your tools.

## How do you choose?

Start from what you need to answer, not from the three names.

- **Mostly numbers from business systems?** A warehouse, or at small scale even a spreadsheet. Small companies usually don't need a lakehouse.
- **Lots of documents, logs or media?** A lake holds them cheaply, but plan who's going to make them usable.
- **Both, and tired of two copies?** A lakehouse is worth a look. Ask which table format it uses and whether other tools can read it.

## Copy this

Questions to ask a vendor or your data team (copy into your notes):

1. Which data do **we** need: tables only, or documents, logs and media too?
2. Who defines the numbers, and where do we write that down (semantic layer)?
3. What table format is used, and can we read it with other tools?
4. Who can see what: where are the access rules set?
5. What would it cost to leave?

## What lowob would do

List the five numbers leadership asks about most, and write down which system is the source for each. You'll usually find two sources for one number, so settle that first, since the warehouse-or-lake decision gets easier once you've found which numbers are in dispute. **lowob**'s [warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/) page and [CRM vs CDP vs data warehouse](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/) show where each tool sits.

## Common questions

### What is the difference between a data warehouse and a data lake?

A warehouse stores cleaned, modeled data in tables for reporting, while a lake stores raw data of any kind in its original form. The warehouse is tidier and easier to trust, and the lake is more flexible.

### What is a data lakehouse?

A lakehouse puts warehouse-style features such as tables, transactions and SQL on a lake's file storage, so one copy of the data serves both. Databricks was using the term by January 2020, and its researchers set out the design in a 2021 CIDR paper.

### Who coined the term data lake?

James Dixon, then at Pentaho, in a blog post dated October 14, 2010.

### Which one do AI agents need?

It depends on the question. For numbers, a modeled warehouse with a semantic layer is the safer source. For answers from documents, agents usually search an index built from the files, wherever those files are stored.

### Do small companies need a lakehouse?

Usually not. A warehouse, or even a spreadsheet, is enough at small scale.

### Is a lake cheaper?

Storage often is, but the work of making the data usable isn't.

### Can a warehouse hold unstructured data?

Some can, but the traditional design expects tables.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Take your list of five numbers and the questions under "Copy this" to your data team or vendor this week. If two systems disagree on a number, settle that before you pay for new storage. If you'd like help connecting your tools, [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) starts with a free one-hour call, and the audit runs from $1,000.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-data-warehouse-vs-data-lake-vs-lakehouse) Starts with a free one-hour consultation.

## Sources

- [Wikipedia, Data warehouse (History section)](https://en.wikipedia.org/wiki/Data_warehouse), read December 20, 2026
- [James Dixon, Pentaho, Hadoop, and Data Lakes](https://jamesdixon.wordpress.com/2010/10/14/pentaho-hadoop-and-data-lakes/)
- [Databricks, What Is a Lakehouse? (January 30, 2020)](https://www.databricks.com/blog/2020/01/30/what-is-a-data-lakehouse.html)
- [Armbrust et al., Lakehouse, CIDR 2021](https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf)
- Related on **lowob**: [What is a customer data platform?](https://lowob.com/research/what-is-a-customer-data-platform/), [What is a vector database?](https://lowob.com/research/what-is-a-vector-database/)

Checked December 20, 2026. By **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Data Warehouse vs Data Lake vs Lakehouse. **lowob**. Published December 20, 2026, updated December 20, 2026. [https://lowob.com/research/data-warehouse-vs-data-lake-vs-lakehouse/](https://lowob.com/research/data-warehouse-vs-data-lake-vs-lakehouse/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 20, 2026: First published.
