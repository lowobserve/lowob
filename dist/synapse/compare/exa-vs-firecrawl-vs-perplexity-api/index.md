# Exa vs Firecrawl vs Perplexity API for agents: which should you use in 2027?

Source: https://lowob.com/synapse/compare/exa-vs-firecrawl-vs-perplexity-api/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: Exa vs Firecrawl vs Perplexity API compared side by side: what each does for an agent, how each is priced, what 1,000 searches and 1,000 pages cost, and what to watch out for, from **lowob** SYNAPSE reviews.

## Exa vs Firecrawl vs Perplexity API: side by side

| | Exa | Firecrawl | Perplexity API |
|---|---|---|---|
| Category | Search for research agents | Parsing and web data | Search-grounded answers by API |
| **lowob** verdict | Top pick for research | Top pick for parsing and web data | Listed in model providers; not a **lowob** pick |
| Best for | Research agents and tools that need web search with full page content. | Teams feeding web content to agents and retrieval systems as clean markdown or JSON. | Products that want a cited answer in one call, or low-cost ranked search results with page text. |
| Pricing | Search $4 to $7 per 1,000 requests (up to 10 results); Contents $1 per 1,000 pages; Answer $5 per 1,000; $10 free credit a month. | Free: 1,000 credits a month. Hobby $16 a month billed yearly ($19 monthly) for 5,000 credits; Standard $83 ($99) for 100,000; Growth $333 ($399) for 500,000; Scale $599 ($749) for 1,000,000. | Search API $5 per 1,000 requests, $1 with Fast Search. Agent API: model tokens (Sonar $0.25 / $2.50 per 1M in / out) plus $2.50 per 1,000 web searches ($1 Fast) and $0.50 per 1,000 URL fetches. |
| Watch out for | Results above 10 and AI summaries cost extra. Coverage varies by niche, so run your own queries. | Error pages still cost a credit, and JSON extraction adds 4 credits a page. Respect site terms and robots rules. | You inherit Perplexity's source choices, so log citations. Sonar Chat Completions moved into the Agent API in July 2026. |
| Notes | Free tier | Free tier, Open source (AGPL-3.0) | API, MCP tools |
| Website | exa.ai | firecrawl.dev | docs.perplexity.ai |
| Last reviewed | Dec 14, 2026 | Dec 14, 2026 | Dec 14, 2026 |

## Choose Exa, Firecrawl or Perplexity API

**Choose Exa if** your agent does open-ended research: it needs to find pages it doesn't know about yet, then read them in full, and you want deep search modes and a pay-per-request bill with no plan to size.

**Choose Firecrawl if** you already know the sites or URLs and need them turned into clean markdown or structured JSON at volume, or you want the option to self-host an open-source crawler.

**Choose Perplexity API if** the agent needs a cited answer rather than a stack of pages, or you want the lowest per-search price and are happy with up to 20 ranked results whose page text comes back in the same call.

## What each one is

**Exa.** Exa is a search engine built for AI. Its API returns web results and page contents for agents and research tools, with Lite, Auto and Deep search modes, an Answer endpoint and an Agent endpoint billed per run. A Growth plan adds zero data retention and a DPA.

**Firecrawl.** Firecrawl turns websites into clean markdown or structured data. Scrape, crawl and map cost 1 credit a page, search costs 2 credits per 10 results, and JSON extraction adds 4 credits a page. The core is licensed AGPL-3.0, so teams can self-host it, though one cloud feature isn't in the self-hosted server.

**Perplexity API.** Perplexity's developer platform now centers on the Agent API, which its changelog says absorbed Sonar Chat Completions in July 2026, plus a Search API. The Agent API runs Perplexity's Sonar model or other labs' models with tools such as web search and URL fetch, billed per call. The Search API returns ranked results with extracted page text, 10 by default and up to 20, with no token billing.

## Cost per 1,000 searches and 1,000 pages

These are **lowob** SYNAPSE calculations from list prices checked December 14, 2026. Firecrawl's per-credit figures assume you use your whole monthly allowance; a plan you don't fill costs more per credit.

Firecrawl credit values: Standard billed yearly is $83 ÷ 100,000 = $0.00083 a credit ($0.00099 billed monthly). Hobby billed yearly is $16 ÷ 5,000 = $0.0032. Scale billed yearly is $599 ÷ 1,000,000 = $0.000599. Extra credits on Standard are 2,000 per $5, or $0.0025 each.

| Job | Exa | Firecrawl | Perplexity API |
|---|---|---|---|
| 1,000 searches, results only (10 each) | $4 (Lite) to $7 (Auto) | 1,000 × 2 credits = 2,000 credits: $1.66 on Standard yearly (2,000 × $0.00083); $6.40 on Hobby yearly | $5 Search API; $1 with Fast Search |
| 1,000 searches with page text for 10 results each | $7 + (10,000 pages × $1 ÷ 1,000) = $17 on Auto; $14 on Lite | 2,000 + 10,000 scrape credits = 12,000 credits: $9.96 on Standard yearly; $7.19 on Scale yearly | $5, or $1 Fast: page text comes back in each result, capped by a per-page token budget |
| 1,000 pages read by URL | $1 (text) | 1,000 credits: $0.83 on Standard yearly; $2.50 on Standard extra credits | $0.50 fetch_url fee in the Agent API, plus model tokens if a model extracts the content |
| 1,000 pages as structured JSON | Not priced as a separate job | 1,000 × (1 + 4) = 5,000 credits: $4.15 on Standard yearly | Not priced as a separate job |
| 1,000 cited answers | $5 (Answer) | No answer endpoint | About $4.75: $2.50 web search + $1.00 input (4,000 tokens × $0.25 per 1M × 1,000) + $1.25 output (500 tokens × $2.50 per 1M × 1,000); about $3.25 with Fast Search |

The Perplexity answer figure is a **lowob** estimate that assumes one web search, 4,000 input tokens and 500 output tokens per answer on Sonar. Real token counts vary, so check the usage on your first hundred calls.

## Cost for a team of 20 compared

None of the three is priced per seat, so the team cost depends on what its agents do. Take a team of 20 whose agents run 2,500 searches and read 5,000 pages per person a month: 50,000 searches and 100,000 pages in all.

| | Exa | Firecrawl | Perplexity API |
|---|---|---|---|
| Searches (50,000) | 50 × $7 = $350 (Auto), or 50 × $4 = $200 (Lite) | 50,000 × 2 = 100,000 credits | 50 × $5 = $250, or 50 × $1 = $50 with Fast Search |
| Pages (100,000) | 100 × $1 = $100 | 100,000 × 1 = 100,000 credits | 100 × $0.50 = $50 in fetch_url fees, plus model tokens |
| Free credit | −$10 | n/a on paid plans | None shown |
| Monthly total | $440 on Auto; $290 on Lite | 200,000 credits: Growth at $333 billed yearly, or Standard at $99 monthly plus 50 packs × $5 = $349 | $100 (Fast) to $300 (standard), before model tokens |

Two things change the ranking. If the agent only needs the page text Perplexity's Search API already returns, the separate page reads drop out and Perplexity falls to $50 to $250. If the pages are known URLs that need structured output, Firecrawl's JSON mode at 5 credits a page is the only priced option of the three.

## Read the full reviews

- [Exa review 2027](https://lowob.com/synapse/tools/exa/)
- [Firecrawl review 2027](https://lowob.com/synapse/tools/firecrawl/)
- [Perplexity review 2027](https://lowob.com/synapse/tools/perplexity/)
- [The best agent tools, browsing and sandboxes for 2027](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/)
- [The best parsing, crawling and web data tools for 2027](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)

## Common questions

**Which is cheapest per 1,000 searches?** On list prices checked December 14, 2026, Perplexity's Search API with Fast Search is $1 per 1,000 requests, and Firecrawl search uses 2,000 credits per 1,000 searches, about $1.66 if those credits come from a fully used Standard plan billed yearly. Exa starts at $4 per 1,000 Lite searches.

**Which is cheapest per 1,000 pages?** Firecrawl, if you use your plan's allowance: 1,000 credits, or about $0.83 on Standard billed yearly. Exa Contents is $1 per 1,000 pages for text. Perplexity's Agent API fetch_url tool is $0.50 per 1,000 plus model tokens if a model extracts the content.

**Do any of them have a free tier?** Exa gives $10 of credit that resets each month, enough for 2,500 Lite searches. Firecrawl's Free plan gives 1,000 credits a month, enough for 500 searches or 1,000 pages. Perplexity's API pricing page shows no free allowance.

**Can an agent use more than one?** Yes, and many do: one tool to find pages and another to read them. Log every call and its cost so the pair can be capped.

## Sources

- [Exa: pricing](https://exa.ai/pricing)
- [Firecrawl: pricing](https://www.firecrawl.dev/pricing)
- [Firecrawl docs: billing](https://docs.firecrawl.dev/billing)
- [Firecrawl on GitHub](https://github.com/firecrawl/firecrawl)
- [Perplexity API docs: pricing](https://docs.perplexity.ai/getting-started/pricing)
- [Perplexity API docs: Agent API models](https://docs.perplexity.ai/getting-started/models)
- [Perplexity API docs: Search API quickstart](https://docs.perplexity.ai/guides/search-quickstart)
- [Perplexity API docs: changelog](https://docs.perplexity.ai/changelog)
- [Exa review (**lowob** SYNAPSE)](https://lowob.com/synapse/tools/exa/)
- [Firecrawl review (**lowob** SYNAPSE)](https://lowob.com/synapse/tools/firecrawl/)

Reviews are editorial. Prices are checked on the vendor's own page and dated. List prices before tax, checked December 14, 2026. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-compare-exa-vs-firecrawl-vs-perplexity-api) Starting from $1,000, set by scope on a free one-hour consultation.
