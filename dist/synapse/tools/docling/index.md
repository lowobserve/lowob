# Docling Review (2027)

Source: https://lowob.com/synapse/tools/docling/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: Docling is free and MIT-licensed in 2027. It converts PDF, DOCX, PPTX, XLSX and HTML to structured text on your own machine; the only cost is your compute.

Docling is a free, MIT-licensed open-source library, started at IBM Research Zurich and hosted by the LF AI & Data Foundation, that converts PDFs and office files into structured text on your own machine, checked December 23, 2026.

**Verdict:** Use Docling if you need to parse PDFs and office files for retrieval on your own machines and someone on hand can run Python. If you want a managed API with an SLA, skip it, because a hosted parser is the better buy there.

**lowob take:** Docling is **lowob**'s open-source pick for document conversion, since it keeps tables and layout and can run entirely on your own machine, so your files don't have to leave it. It's MIT-licensed and costs nothing, so what you're paying for is compute and the engineer who sets it up. The models it uses have their own licenses, so check those before you ship it inside a product.

## Key facts

| Category | Document conversion |
| --- | --- |
| **lowob** verdict | Open-source pick for document conversion |
| Best for | Teams that need local, free document conversion before retrieval. |
| Not for | Teams that want a managed API with an SLA. |
| Pricing | Free, MIT-licensed open source. Checked December 23, 2026. |
| What sets the bill | Your own compute; there is no license fee. |
| Ownership | Hosted by the LF AI & Data Foundation; started by the AI for knowledge team at IBM Research Zurich. |
| Watch out for | Runs as code. You need someone to set it up. |
| Notes | Open source |
| Website | [github.com/docling-project/docling](https://github.com/docling-project/docling) |
| Last reviewed | Dec 14, 2026 |

## Docling pricing in 2027

Docling has no price list. [Docling's GitHub repository](https://github.com/docling-project/docling) states the license and governance, checked December 23, 2026.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Open source | $0 | MIT license | Library, self-hostable docling-serve API and an MCP server |

**Worked cost:** License fees are $0 at any team size, so the thing to budget is the machine. Parsing speed depends on your hardware, so time 100 of your own documents before you size a server.

**When a paid parser makes sense:** Start with Docling, since it costs nothing to find out if it's good enough. Take the ten worst files you've got, run them through it and compare the output with the originals, tables first. If the tables come out wrong, try the same ten on LlamaParse, which is aimed at complex PDFs, or on Reducto, which sells high-accuracy parsing to enterprises by quote. Pay for one only if it gets right what Docling got wrong. Ask where your files would be processed too, because keeping them on your own machine is the main reason to use Docling.

**Free option:** The whole library is free, MIT-licensed open source.

**Costs to watch:** You're paying for your own compute, and individual models come with their own licenses.

**From the vendor's terms:** The codebase is under the MIT license, and for model usage the README points you to the licenses in the original model packages.

## What Docling is

Docling is an open-source library that turns PDFs, Word files and other documents into structured text, tables and layout included, on your own machine. It started at IBM Research Zurich and is now hosted by the LF AI & Data Foundation.

In **lowob**'s stack map you'll find it under [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/) in the record layer, which covers getting PDFs, sites and the open web into clean, usable context.

## Where it sits in lowob's picks

In [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/), Docling is the open-source pick for document conversion.

## Alternatives to Docling

- [**Firecrawl**](https://lowob.com/synapse/tools/firecrawl/): top pick for parsing and web data. Teams feeding web content to agents and retrieval systems.
- **Unstructured**: Best for parsing many document types into chunks for retrieval. Open source plus enterprise.
- **LlamaParse**: Best for complex PDFs, tables and layouts. Strong accuracy.

See every option in [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/).

## Common questions

**Does Docling cost anything?** No, it's free and open source under the MIT license, and the only cost is the compute you run it on.

**Who runs the Docling project?** The AI for knowledge team at IBM Research Zurich started it, and it's now hosted as a project in the LF AI & Data Foundation.

**Who can set up Docling?** You'll need someone technical, since it runs as code on your own machine and there's no app to sign up for.

**What does Docling convert?** It takes PDF, DOCX, PPTX, XLSX, HTML and other formats and turns them into structured text, including tables and layout, which suits teams that need local conversion before retrieval.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-docling-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Docling). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this tool connected to the rest of your stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-docling) It starts with a free one-hour consultation.

## Sources

- [Docling's GitHub repository](https://github.com/docling-project/docling), checked December 23, 2026
- [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
