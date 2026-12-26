# Firecrawl Review (2027)

Source: https://lowob.com/synapse/tools/firecrawl/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: Firecrawl costs $19 a month for 15,000 credits in 2027 ($16 yearly), up to $749 for 1 million. One credit scrapes one page. Worked cost, watch-outs and more.

Firecrawl costs $19 a month for 15,000 credits on Hobby ($16 billed yearly) and up to $749 for 1 million on Scale, on the pricing that took effect December 21, 2026. One credit scrapes one page, or five if you want structured JSON back.

**Verdict:** Buy Firecrawl if you're feeding web pages to agents or retrieval and want clean markdown from one API. For PDFs and office files, skip it and use a document parser. It's **lowob**'s top pick for parsing and web data.

**lowob take:** A page costs one credit until you ask for structured output. JSON, question or highlight formats add 4 credits a page, which turns a 100,000-credit plan into 20,000 pages, so price your job in the format you're actually going to request. It's also open source, which means you can host it yourself if the bill outruns the value.

## Key facts

| Category | Parsing and web data |
| --- | --- |
| **lowob** verdict | Top pick for parsing and web data |
| Best for | Teams feeding web content to agents and retrieval systems. |
| Pricing | Free: 1,000 credits a month; paid plans $19 to $749 a month ($16 to $599 billed yearly). Pricing in effect since Dec 21, 2026. |
| What sets the bill | Credits: 1 per page scraped, 5 per page with JSON output |
| Watch out for | Pages that return a 404 or 500 error still cost a credit. Pages blocked with 401, 403 or 429 don't. Respect site terms and robots rules. |
| Notes | Free plan, Open source |
| Website | [www.firecrawl.dev](https://www.firecrawl.dev) |
| Last reviewed | Dec 14, 2026 |

## Firecrawl pricing in 2027

Dollar prices come from [Firecrawl's pricing page](https://www.firecrawl.dev/pricing), checked December 14, 2026, and credit amounts from its [billing docs](https://docs.firecrawl.dev/billing), checked December 23, 2026. This pricing has been in effect since December 21, 2026. Prices exclude tax unless noted. "Concurrent" is how many pages Firecrawl will work on for you at once.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Free | $0 per month | None | 1,000 credits a month, 2 concurrent browsers, no card |
| Hobby | $19 / $16 per month | Monthly / yearly | 15,000 credits, 5 concurrent |
| Standard | $99 / $83 per month | Monthly / yearly | 100,000 credits, 25 concurrent |
| Growth | $399 / $333 per month | Monthly / yearly | 500,000 credits, 50 concurrent |
| Scale | $749 / $599 per month | Monthly / yearly | 1,000,000 credits, 100 concurrent |
| Enterprise | Custom | Custom | Custom credits and concurrency |

**Free option:** You get 1,000 credits a month and 2 concurrent browsers without putting in a card.

**What sets the bill:** It's credits. A scrape or crawl is 1 per page, search is 2 per 10 results, and browser interaction is 2 per minute, or 7 if you steer it with a prompt. JSON, question or highlight formats add 4 more per page, and parsing a PDF adds 1.

**Worked cost:** If you crawl 60,000 pages a month as markdown, Standard at $99 ($83 yearly) covers it with 40,000 credits spare, while Hobby plus top-ups does the same job for $94 with nothing spare. Add JSON extraction and those 60,000 pages need 300,000 credits. That's Growth at $399 ($333 yearly) with 200,000 spare, or Standard plus $290 of top-ups at $389. So on monthly billing the next plan up costs about the same and leaves you room, and on yearly billing Growth wins outright.

**Costs to watch:** Extra credits recharge in $5 steps, and each step buys 2,500 credits on Free, 3,000 on Hobby, 3,500 on Standard, 4,000 on Growth and 5,000 on Scale. Plan credits you don't use expire each month, except on Scale, where they carry over for one month. Monitoring a page costs 1 credit per check, or 7 with deterministic extraction, which pulls the same fields by fixed rules each time.

**Who it fits:** It's for developers who need clean scraping and search output for LLMs. If your team only scrapes a few pages now and then, you can stay on the free plan.

Before you run a large crawl, set the pay-as-you-go cap (in multiples of $5, or 0 to switch it off) and test the credit cost on 100 pages. If you leave the cap blank, there's no limit.

## Watch-outs in Firecrawl's terms

- You still pay 1 credit for a page that returns a 404 or 500 error, but a 401, 403 or 429 is free, and a scrape that returns nothing isn't charged.
- Unless you cap them, pay-as-you-go top-ups recharge automatically and charge the card on file. On the Free plan they only work for an account with a single team.
- Agent runs, where Firecrawl's own agent goes looking for the data, are free five times a day and priced by usage after that, and Firecrawl doesn't publish a fixed rate.
- A Map call costs 1 credit, however many URLs it finds.
- The open-source version is under the AGPL-3.0 license, and the self-hosted server doesn't include everything in the cloud version. Before you plan on moving to it, check that it has the features you use, and have a lawyer read the license if you're building it into a product you sell.

## What Firecrawl is

Firecrawl is an API that crawls, scrapes and extracts from websites, turning them into clean markdown or structured data for AI.

You'll find it under [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/) in **lowob**'s stack map, in the record layer with the other tools that turn PDFs, sites and the open web into clean text an AI can use.

## Where it sits in lowob's picks

In [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/), it's the top pick for parsing and web data. You get clean markdown from one API at a published price per page, and there's open-source code if you need to leave.

## Alternatives to Firecrawl

- [**Docling**](https://lowob.com/synapse/tools/docling/): open-source pick for document conversion. Teams that need local, free document conversion before retrieval.
- [**Exa**](https://lowob.com/synapse/tools/exa/): top pick for research search. It's the one to use when your agent has to find the pages first.

Unstructured, LlamaParse, Reducto, Apify and Bright Data are in this category too, though **lowob** hasn't reviewed them yet. Each is listed in [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/).

Side by side: [Exa vs Firecrawl vs Perplexity API for agents](https://lowob.com/synapse/compare/exa-vs-firecrawl-vs-perplexity-api/).

## Skills that use Firecrawl

- [Find content gaps against the results page](https://lowob.com/research/ground-control/skills/find-content-gaps-serp/): Compares your page with the pages that rank above it and lists the subtopics, questions and formats you're missing, plus one angle nobody covers.
- [Research a prospect](https://lowob.com/research/ground-control/skills/research-a-prospect/): Builds a one-page account brief on a target company, with every fact dated and sourced, likely priorities, fit, and three honest opening angles.
- [Watch competitors' pricing pages](https://lowob.com/research/ground-control/skills/watch-competitor-pricing/): Keeps a dated snapshot of each competitor's pricing page and, on every run, reports exactly what changed: plans, prices, limits, wording and what it might mean.

See [every skill that uses Firecrawl](https://lowob.com/research/ground-control/skills/tools/#firecrawl) in the [**lowob** skills library](https://lowob.com/research/ground-control/skills/).

## Where lowob RESEARCH covers Firecrawl

- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)

## Common questions

**What does Firecrawl cost?** Hobby is $19 a month for 15,000 credits, Standard $99 for 100,000, Growth $399 for 500,000 and Scale $749 for 1 million, and you pay less if you're billed yearly. There's also a free plan with 1,000 credits a month. Pricing in effect since December 21, 2026.

**What does one Firecrawl credit buy?** One credit gets you one scraped or crawled page as markdown. JSON, question or highlight formats add 4 credits a page, and search costs 2 credits per 10 results.

**Does Firecrawl charge for failed pages?** It depends on the failure. A page that returns a 404 or 500 error costs 1 credit, one blocked with 401, 403 or 429 is free, and a scrape that returns no result isn't charged.

**What if the source is documents instead of websites?** Then you want a document parser, and Docling is the open-source pick for local, free document conversion before retrieval.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-firecrawl-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Firecrawl).

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want Firecrawl wired into the rest of the stack? A **lowob** SYNAPSE audit starts from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-firecrawl)

## Sources

- [Firecrawl: pricing](https://www.firecrawl.dev/pricing), dollar prices checked December 14, 2026
- [Firecrawl docs: billing](https://docs.firecrawl.dev/billing), credits, top-ups and failed-page charges checked December 23, 2026
- [Firecrawl official site](https://www.firecrawl.dev)
- [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
