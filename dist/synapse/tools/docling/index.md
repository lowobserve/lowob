# Docling Review (2027)

Source: https://lowob.com/synapse/tools/docling/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: Docling is a free, MIT-licensed open-source library, started at IBM Research Zurich and hosted by the LF AI & Data Foundation, that converts PDFs and office files into structured text on your own machine, checked October 30, 2026.

**Verdict:** Use Docling if you need to parse PDFs and office files for retrieval locally and someone can run Python; skip it if you want a managed API with an SLA, where a hosted parser is the better buy.

**lowob take:** Docling is **lowob**'s open-source pick for document conversion because it keeps tables and layout and never sends a file off your machine. The license is MIT and the price is zero, so the cost is compute and the engineer who sets it up. The models it uses carry their own licenses, so check those before shipping it inside a product.

## Key facts

|  |  |
| --- | --- |
| Category | Document conversion |
| **lowob** verdict | Open-source pick for document conversion |
| Best for | Teams that need local, free document conversion before retrieval. |
| Not for | Teams that want a managed API with an SLA. |
| Pricing | Free, MIT-licensed open source. Checked October 30, 2026. |
| What sets the bill | Your own compute; there is no license fee. |
| Ownership | Hosted by the LF AI & Data Foundation; started by the AI for knowledge team at IBM Research Zurich. |
| Watch out for | Runs as code. You need someone to set it up. |
| Notes | Open source |
| Website | [github.com/docling-project/docling](https://github.com/docling-project/docling) |
| Last reviewed | Dec 14, 2026 |

## Docling pricing in 2027

Docling has no price list. [Docling's GitHub repository](https://github.com/docling-project/docling) states the license and governance, checked October 30, 2026.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Open source | $0 | MIT license | Library, self-hostable docling-serve API and an MCP server |

**Worked cost:** $0 in license fees at any team size. Budget the machine instead: parsing speed depends on your hardware, so time 100 of your own documents before sizing a server.

**Free option:** Free, MIT-licensed open source.

**Costs to watch:** Your own compute. Individual models carry their own licenses.

**From the vendor's terms:** The codebase is under the MIT license. For model usage, the README points to the licenses in the original model packages.

## What Docling is

Docling is an open-source library, started at IBM Research Zurich and now hosted by the LF AI & Data Foundation, for converting PDFs, Word files and other documents into structured text, including tables and layout, on your own machine.

In **lowob**'s stack map it sits under [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/), part of the record layer. Turn PDFs, sites and the open web into clean, usable context.

## Where it sits in **lowob**'s picks

It's the open-source pick for document conversion in [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/).

## Alternatives to Docling

* [**Firecrawl**](https://lowob.com/synapse/tools/firecrawl/): top pick for parsing and web data. Teams feeding web content to agents and retrieval systems.
* **Unstructured**: Best for parsing many document types into chunks for retrieval. Open source plus enterprise.
* **LlamaParse**: Best for complex PDFs, tables and layouts. Strong accuracy.

See every option in [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/).

## Common questions

**Does Docling cost anything?** No. It is free and open source under the MIT license. You pay only for the compute you run it on.

**Who runs the Docling project?** It was started by the AI for knowledge team at IBM Research Zurich and is hosted as a project in the LF AI & Data Foundation.

**Who can set up Docling?** Someone technical. It runs as code on your own machine, so there is no app to sign up for.

**What does Docling convert?** PDF, DOCX, PPTX, XLSX, HTML and other formats into structured text, including tables and layout. It suits teams that need local conversion before retrieval.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-docling-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=Docling&source=synapse-review). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this tool connected to the rest of your stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-docling) It starts with a free one-hour consultation.

## Sources

* [Docling's GitHub repository](https://github.com/docling-project/docling), checked October 30, 2026
* [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)
