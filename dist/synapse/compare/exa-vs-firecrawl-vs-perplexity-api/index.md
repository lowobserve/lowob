# Exa vs Firecrawl vs Perplexity API for agents: which should you use in 2027?

Source: https://lowob.com/synapse/compare/exa-vs-firecrawl-vs-perplexity-api/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Exa vs Firecrawl vs Perplexity API for agents in 2027: what each does, cost per 1,000 searches and pages with the arithmetic, and which to choose for an agent.

For an AI agent, 1,000 standard web searches cost between $1 and $7 across these three tools, and reading 1,000 pages costs about $0.50 to $1 before any model tokens, at list prices checked December 14, 2026. Here's what each one does, how those numbers work out and what to watch out for.

**The short answer**

If your agent has to find pages it doesn't know about and read them in full, use Exa. Once you've already got the addresses and just need clean text or structured data, Firecrawl is the one. And if you want a cited answer in one call, or the lowest price for ranked search results, use Perplexity's API.

For 1,000 searches you'd pay $1 on Perplexity's Fast Search, about $1.66 on Firecrawl if you fully use a Standard plan billed yearly, and $4 to $7 on Exa's Lite and Auto search. Exa and Perplexity include page text in that price, while Firecrawl charges another credit for each page it reads.

Say you have a team of 20 whose agents run 50,000 searches and read 100,000 pages a month. At list prices that comes to $100 to $300 on Perplexity before model tokens, $228 to $244 on Firecrawl, and $290 to $440 on Exa.

Exa is the **lowob** top pick for research in [agent tools, browsing and sandboxes](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/), and Firecrawl is the top pick for [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/). The Perplexity API is listed in [model providers](https://lowob.com/synapse/stack/model-providers/), but it isn't picked.

## Exa vs Firecrawl vs Perplexity API: side by side

|  | Exa | Firecrawl | Perplexity API |
| --- | --- | --- | --- |
| Category | Search for research agents | Parsing and web data | Search-grounded answers by API |
| **lowob** verdict | Top pick for research | Top pick for parsing and web data | Listed in model providers; not a **lowob** pick |
| Best for | Research agents and tools that need web search with full page content. | Teams feeding web content to agents and retrieval systems as clean markdown or JSON. | Products that want a cited answer in one call, or low-cost ranked search results with page text. |
| Pricing | Search $4 to $7 per 1,000 requests, with text for up to 10 results included; separate page fetches (Contents) $1 per 1,000 pages for each content type; Deep Search $12 to $15 per 1,000; Answer $5 per 1,000; $10 free credit a month. | Free: 1,000 credits a month. Hobby $16 a month billed yearly ($19 monthly) for 15,000 credits; Standard $83 ($99) for 100,000; Growth $333 ($399) for 500,000; Scale $599 ($749) for 1,000,000. | Search API $5 per 1,000 requests, $1 with Fast Search. Agent API: model tokens (Sonar $0.25 / $2.50 per 1M in / out) plus $2.50 per 1,000 web searches ($1 Fast) and $0.50 per 1,000 URL fetches. |
| Watch out for | Results above 10 cost $1 per 1,000, and AI summaries $1 per 1,000 pages. Coverage varies by niche, so run your own queries. | 404 and 500 error pages still cost a credit, and JSON extraction adds 4 credits a page. Unused plan credits don't roll over below Scale. Respect site terms and robots rules. | You inherit Perplexity's source choices, so log citations. Sonar Chat Completions moved into the Agent API in July 2026. |
| Notes | Free tier | Free tier, Open source (AGPL-3.0) | API, MCP tools |
| Website | exa.ai | firecrawl.dev | docs.perplexity.ai |
| Last reviewed | Dec 14, 2026 | Dec 14, 2026 | Dec 14, 2026 |

## Choose Exa, Firecrawl or Perplexity API

**Choose Exa if** your agent does open-ended research, where it has to find pages it doesn't know about yet and then read them in full, and you want deep search modes (at $12 to $15 per 1,000) and a pay-per-request bill with no plan to size.

**Choose Firecrawl if** you already know the sites or URLs and need them turned into clean markdown or structured JSON at volume, or you want the option of self-hosting an open-source crawler.

**Choose Perplexity API if** your agent needs a cited answer more than a stack of pages, or you want the lowest per-search price and you're happy with up to 20 ranked results that bring their page text back in the same call.

## What each one is

**Exa.** Exa is a search engine built for AI, and its API returns web results and page contents for agents and research tools. You can pick Lite, Auto or Deep search, ask for a written answer, or pay per run for an agent that does the research for you. A Growth plan adds zero data retention and a data processing agreement.

**Firecrawl.** Firecrawl turns websites into clean markdown (plain text with simple formatting marks) or structured data. Scrape and crawl cost 1 credit a page, a site map costs 1 credit a call, search costs 2 credits per 10 results, and JSON extraction adds 4 credits a page. The core is open source under the AGPL-3.0 license, so your team can self-host it, though Agent, Browser, Interact, the managed dashboards and the enhanced proxies [are only in the cloud version](https://docs.firecrawl.dev/contributing/open-source-or-cloud.md), and you'd connect your own model provider and handle security and upgrades yourself. Have a lawyer read that license before you build it into a product you sell.

**Perplexity API.** Perplexity's developer platform now centers on the Agent API, which its changelog says absorbed Sonar Chat Completions in July 2026, and there's also a Search API. The Agent API runs Perplexity's Sonar model or other labs' models with tools such as web search and URL fetch, billed per call. The Search API gives you ranked results with extracted page text, 10 by default and up to 20, with no token billing.

## Cost per 1,000 searches and 1,000 pages

**lowob** SYNAPSE worked these out from list prices checked December 14, 2026. The per-credit figures for Firecrawl assume you use your whole monthly allowance, so if you don't fill a plan, each credit costs you more.

Firecrawl credit values: Standard billed yearly is $83 ÷ 100,000 = $0.00083 a credit ($0.00099 billed monthly). Hobby billed yearly is $16 ÷ 15,000 = $0.00107. Scale billed yearly is $599 ÷ 1,000,000 = $0.000599. Extra credits cost $5 a pack, and the pack size depends on the plan: 3,000 on Hobby, 3,500 on Standard (about $0.00143 a credit), 4,000 on Growth and 5,000 on Scale.

| Job | Exa | Firecrawl | Perplexity API |
| --- | --- | --- | --- |
| 1,000 searches, results only (10 each) | $4 (Lite) to $7 (Auto) | 1,000 × 2 credits = 2,000 credits: $1.66 on Standard yearly (2,000 × $0.00083); $2.13 on Hobby yearly | $5 Search API; $1 with Fast Search |
| 1,000 searches with page text for 10 results each | $7 on Auto; $4 on Lite (text for the first 10 results is included) | 2,000 + 10,000 scrape credits = 12,000 credits: $9.96 on Standard yearly; $7.19 on Scale yearly | $5, or $1 Fast: page text comes back in each result, capped by a per-page token budget |
| 1,000 pages read by URL | $1 (text) | 1,000 credits: $0.83 on Standard yearly; $1.43 on Standard extra credits | $0.50 fetch_url fee in the Agent API, plus model tokens if a model extracts the content |
| 1,000 pages as structured JSON | Not priced as a separate job | 1,000 × (1 + 4) = 5,000 credits: $4.15 on Standard yearly | Not priced as a separate job |
| 1,000 cited answers | $5 (Answer) | No answer price listed | About $4.75: $2.50 web search + $1.00 input (4,000 tokens × $0.25 per 1M × 1,000) + $1.25 output (500 tokens × $2.50 per 1M × 1,000); about $3.25 with Fast Search |

The answer figure for Perplexity is a **lowob** estimate that assumes one web search, 4,000 input tokens and 500 output tokens per answer on Sonar. Your real token counts will vary, so check the usage on your first hundred calls.

## Cost for a team of 20 compared

None of the three is priced per seat, so what your team pays depends on what its agents do. Take a team of 20 whose agents run 2,500 searches and read 5,000 pages per person a month, which adds up to 50,000 searches and 100,000 pages in all.

|  | Exa | Firecrawl | Perplexity API |
| --- | --- | --- | --- |
| Searches (50,000) | 50 × $7 = $350 (Auto), or 50 × $4 = $200 (Lite) | 50,000 × 2 = 100,000 credits | 50 × $5 = $250, or 50 × $1 = $50 with Fast Search |
| Pages (100,000) | 100 × $1 = $100 | 100,000 × 1 = 100,000 credits | 100 × $0.50 = $50 in fetch_url fees, plus model tokens |
| Free credit | −$10 | n/a on paid plans | None shown |
| Monthly total | $440 on Auto; $290 on Lite | 200,000 credits: Standard at $83 billed yearly plus 29 packs × $5 = $228, or $99 monthly plus the same packs = $244 | $100 (Fast) to $300 (standard), before model tokens |

Two things can change the ranking. If your agent only needs the page text that Perplexity's Search API already returns, the separate page reads drop out. That takes Perplexity down to $50 to $250, and Exa, which also includes text for 10 results, down to $340 on Auto or $190 on Lite. And if you have known URLs that need structured output, Firecrawl's JSON mode at 5 credits a page is the only priced option of the three.

## Read the full reviews

- [Exa review 2027](https://lowob.com/synapse/tools/exa/)
- [Firecrawl review 2027](https://lowob.com/synapse/tools/firecrawl/)
- [Perplexity review 2027](https://lowob.com/synapse/tools/perplexity/)
- [The best agent tools, browsing and sandboxes for 2027](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/)
- [The best parsing, crawling and web data tools for 2027](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)

## Common questions

### Which is cheapest per 1,000 searches?

On list prices checked December 14, 2026, it's Perplexity's Search API with Fast Search, at $1 per 1,000 requests. Firecrawl search uses 2,000 credits per 1,000 searches, which is about $1.66 if they come from a fully used Standard plan billed yearly, and Exa starts at $4 per 1,000 Lite searches.

### Which is cheapest per 1,000 pages?

If you only count the fetch fee, Perplexity's fetch_url is lowest at $0.50 per 1,000, but it runs inside the Agent API, so you pay model tokens on top. Firecrawl is about $0.83 on Standard billed yearly if you use your allowance, and Exa Contents is $1 per 1,000 pages for text.

### Do any of them have a free tier?

Exa gives you $10 of credit that resets each month, enough for 2,500 Lite searches, and Firecrawl's Free plan gives 1,000 credits a month, enough for 500 searches or 1,000 pages. Perplexity's API pricing page doesn't show a free allowance.

### Can an agent use more than one?

Yes, and a common split is one tool to find pages and another to read them. Log every call and what it cost, so you can put a cap on the pair.

Reviews are editorial. Prices are checked on the vendor's own page and dated. List prices before tax, checked December 14, 2026. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this comparison run on your own shortlist and usage? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-compare-exa-vs-firecrawl-vs-perplexity-api) Starting from $1,000, set by scope on a free one-hour consultation.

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

[Firecrawl docs: open source or cloud](https://docs.firecrawl.dev/contributing/open-source-or-cloud.md)
