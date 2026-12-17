# Firecrawl Review (2027)

Source: https://lowob.com/synapse/tools/firecrawl/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: Firecrawl costs $19 a month for 5,000 credits on Hobby ($16 billed yearly) and up to $749 for 1 million on Scale, and one credit scrapes one page, checked December 14, 2026.

**Verdict:** Buy Firecrawl if you feed web pages to agents or retrieval and want clean markdown from one API. Skip it for PDFs and office files; use a document parser. It is **lowob**'s top pick for parsing and web data.

**lowob take:** One page is one credit until you ask for structured output: JSON, question or highlight formats add 4 credits a page, which turns a 100,000-credit plan into 20,000 pages. Price the job in the format you will actually request. It is open source, so a self-hosted exit exists if the bill outruns the value.

## Key facts

|  |  |
| --- | --- |
| Category | Parsing and web data |
| **lowob** verdict | Top pick for parsing and web data |
| Best for | Teams feeding web content to agents and retrieval systems. |
| Pricing | Free: 1,000 credits a month; paid plans $19 to $749 a month ($16 to $599 billed yearly). Checked Dec 14, 2026. |
| What sets the bill | Credits: 1 per page scraped, 5 per page with JSON output |
| Watch out for | Pages that return an error such as 403 or 404 still cost a credit. Respect site terms and robots rules. |
| Notes | Free plan, Open source |
| Website | [www.firecrawl.dev](https://www.firecrawl.dev) |
| Last reviewed | Dec 14, 2026 |

## Firecrawl pricing in 2027

Prices come from [Firecrawl's pricing page](https://www.firecrawl.dev/pricing), checked December 14, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Free | $0 per month | None | 1,000 credits a month, 2 concurrent browsers, no card |
| Hobby | $19 / $16 per month | Monthly / yearly | 5,000 credits, 5 concurrent |
| Standard | $99 / $83 per month | Monthly / yearly | 100,000 credits, 25 concurrent |
| Growth | $399 / $333 per month | Monthly / yearly | 500,000 credits, 50 concurrent |
| Scale | $749 / $599 per month | Monthly / yearly | 1,000,000 credits, 100 concurrent |
| Enterprise | Custom | Custom |  |

**Free option:** 1,000 credits a month, 2 concurrent browsers, no card.

**What sets the bill:** Credits. Scrape or crawl: 1 per page. Search: 2 per 10 results. Browser interaction: 2 per minute. JSON, question or highlight formats: 4 more per page.

**Worked cost:** Crawling 60,000 pages a month as markdown fits Standard at $99 ($83 yearly), with 40,000 credits spare. The same 60,000 pages with JSON extraction need 300,000 credits, which means Growth at $399 ($333 yearly).

**Costs to watch:** Extra credits recharge in $5 steps that buy 1,000 credits on Hobby, 2,000 on Standard, 2,500 on Growth and 5,000 on Scale. Monitoring a page costs 1 credit per check, or 7 with deterministic extraction.

**Who it fits:** Developers who need clean scraping and search output for LLMs. Teams that scrape a few pages now and then can stay free.

Before a large crawl, set the pay-as-you-go cap (in multiples of $5, or 0 to switch it off) and test the credit cost on 100 pages. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-pricing)

## Watch-outs in Firecrawl's terms

* A page that returns an error status such as 403 or 404 still costs 1 credit. A scrape that returns nothing is not charged.
* Pay-as-you-go top-ups need a paid plan and recharge automatically unless you cap them.
* Agent runs are free five times a day, then priced dynamically. The rate is Not published.
* The pricing page lists Map as 1 credit per call in one place and per page in another. Test it before a large job.

## What Firecrawl is

Firecrawl turns websites into clean markdown or structured data for AI, with crawling, scraping and extraction through an API.

In **lowob**'s stack map it sits under [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/), part of the record layer. Turn PDFs, sites and the open web into clean, usable context.

## Where it sits in **lowob**'s picks

It's the top pick for parsing and web data in [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/). Clean markdown from one API, a published price per page, and open-source code if you need to leave.

## Alternatives to Firecrawl

* [**Docling**](https://lowob.com/synapse/tools/docling/): open-source pick for document conversion. Teams that need local, free document conversion before retrieval.
* [**Exa**](https://lowob.com/synapse/tools/exa/): top pick for research search. Use it when the agent has to find the pages first.

Also in this category, without a **lowob** review yet: Unstructured, LlamaParse, Reducto, Apify, Bright Data. Each is listed in [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/).

Side by side: [Exa vs Firecrawl vs Perplexity API for agents](https://lowob.com/synapse/compare/exa-vs-firecrawl-vs-perplexity-api/).

## Where **lowob** RESEARCH covers Firecrawl

* [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)

## Common questions

**What does Firecrawl cost?** Hobby is $19 a month for 5,000 credits, Standard $99 for 100,000, Growth $399 for 500,000 and Scale $749 for 1 million, with lower prices billed yearly. The free plan has 1,000 credits a month. Checked December 14, 2026.

**What does one Firecrawl credit buy?** One scraped or crawled page as markdown. JSON, question or highlight formats add 4 credits a page, and search costs 2 credits per 10 results.

**Does Firecrawl charge for failed pages?** A page that returns an error status such as 403 or 404 costs 1 credit. A scrape that returns no result is not charged.

**What if the source is documents instead of websites?** Use a document parser. Docling is the open-source pick for local, free document conversion before retrieval.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-firecrawl-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=Firecrawl&source=synapse-review).

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want Firecrawl wired into the rest of the stack? **lowob** SYNAPSE audit starting from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-firecrawl)

## Sources

* [Firecrawl: pricing](https://www.firecrawl.dev/pricing), checked December 14, 2026
* [Firecrawl official site](https://www.firecrawl.dev)
* [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser.

[Build my stack →](https://lowob.com/synapse/stack/)

## Content List

1. [Key facts](#key-facts)
2. [Pricing](#pricing)
3. [Watch-outs](#watch-outs)
4. [What Firecrawl is](#what-it-is)
5. [Where it sits in **lowob**'s picks](#our-take)
6. [Alternatives](#alternatives)
7. [Related research](#related-research)
8. [Common questions](#common-questions)
