# Financial Data APIs and MCP Servers AI Agents Can Call (Updated November 2026)

Source: https://lowob.com/research/the-financial-data-providers-your-agents-can-call-today/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-20
Updated: 2026-12-23
Function: Strategy

> Summary: Financial data providers with MCP servers for AI agents: FactSet, LSEG and Bloomberg ranked, plus self-serve APIs such as Alpha Vantage with prices.

**The five big providers ranked here all offer an MCP server, the standard connector that lets AI agents call data from inside Claude, ChatGPT, Copilot and other assistants.** FactSet leads on disclosed adoption, LSEG reaches the most assistants, and Bloomberg has the clearest entitlement check. For self-serve builders, Alpha Vantage, Financial Modeling Prep and Massive run official MCP servers with public prices.

**IN SHORT:** If your firm already licenses FactSet, LSEG, S&P, Moody's or Bloomberg, your agents can reach that data through MCP today, and the thing to ask each provider is whether every call is checked against your license and logged. If you're building a product and don't have enterprise licenses, the self-serve APIs are cheap to start with, but their personal plans don't cover showing data to your customers. Read the license before you write any code.

![Two routes for an AI agent to reach financial data. Licensed: the agent calls a provider's MCP server, which checks entitlements and logs the call. Self-serve: the agent calls a developer API with a key, priced per plan, with display and redistribution limits.](https://lowob.com/research/the-financial-data-providers-your-agents-can-call-today/lowob-agent-data-routes.svg)

## Key facts

|  |  |
| --- | --- |
| Shared standard | MCP (Model Context Protocol) |
| Ranked first on evidence | FactSet: 650+ clients engaged on MCP at August 31, 2026 |
| Widest reach into assistants among the five | LSEG: Claude, ChatGPT, Microsoft 365 Copilot, Gemini, Amazon Quick, Databricks |
| Clearest entitlement design | Bloomberg: every request checked before data is returned |
| Biggest change since October | S&P Global opened a strategic review of Capital IQ and Kensho data on October 27, 2026 |
| Cheapest way to test | Free keys: FMP 250 calls a day, Alpha Vantage 25 requests a day |
| Main license trap | Personal plans that forbid display or redistribution |
| Last checked | November 28, 2026 |

## What's changed since this was first published (October 20, 2026)

| Provider | Then | Now |
| --- | --- | --- |
| FactSet | 450+ clients engaged; call volume 13x in a quarter (fiscal Q3) | **650+ clients engaged**, up 40% in the quarter; API call volume **7x** quarter on quarter; AI at least **10% of new ASV** in fiscal Q4 |
| S&P Global | 500+ customers using Kensho APIs and MCP (Q2) | **Strategic review of Capital IQ and associated data businesses**, covering most of Kensho Data & Platforms (Q3) |
| LSEG | 200+ customers engaged; tool calls nearly 5x May to June (H1) | **More than two-thirds of top 50 data customers connected to MCP**; MCP consumption **5x** quarter on quarter (Q3) |
| Moody's | 100+ MCP and Smart API connections used or trialled (Q2) | No updated count in the Q3 materials reviewed; new SAP Ariba supplier data deal |
| Bloomberg | Enterprise MCP launched; no adoption disclosed | No change |

## Why MCP matters for financial data

MCP lets an agent discover and call a tool or data source without custom integration code for each one. The explainer on [what MCP is](https://lowob.com/research/what-is-the-model-context-protocol/) covers the mechanics, and [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) covers what changes.

What changes for a financial firm is commercial. The data you already license can reach your agents through the same assistant your analysts use, and the provider has to check, every time, whether that agent is allowed to see it. Agents also use far more data than people do, and FactSet's call volume grew 13-fold in one quarter and sevenfold in the next.

## How lowob ranked the enterprise providers

| Criterion | Weight | Why it matters |
| --- | --- | --- |
| Disclosed adoption | 35% | Client counts and usage growth, stated publicly, are the best available sign the integration works |
| Breadth of AI surfaces | 25% | Whether your agents can reach the data from the tools your firm already uses |
| Entitlements and audit | 20% | Every call should be checked against your license and logged |
| Pricing clarity | 20% | Consumption pricing is still being invented; clearer is better for budgeting |

Most adoption figures come from earnings calls and releases, which makes them statements to investors and not audited usage. Each provider also counts differently, and "engaged", "connected", "using or trialling" and "paying" aren't the same measure.

## The ranking

### 1. FactSet

**Best for:** buy-side and banking teams that want the provider with the most evidence behind its AI products.

**Why it ranks first:** it's still the only peer that ties revenue to AI. In fiscal 2026 (ended August 31) it reported that AI solutions' new subscription value more than doubled year on year, and that AI-related products made up at least 10% of new ASV in the fourth quarter. More than 650 clients were actively engaged on its MCP platform at year-end, a 40% increase in the quarter, and API call volume grew sevenfold quarter on quarter. It launched its MCP server and FactSet AI for Banking during the year and announced a partnership with Google Cloud for agentic workflows.

**Watch out for:** FactSet's fiscal 2027 guidance is 5% to 6.5% organic ASV growth, slower than fiscal 2026's 7%, with management describing 2026 margins (34.5% adjusted) as a floor. It's also moving clients onto enterprise agreements, and average renewal length rose about 30% in the fourth quarter, so expect longer, larger commitments.

**Pricing:** enterprise agreements and multi-year terms, with consumption pricing for AI growing but still a small share.

**What would change its rank:** a peer disclosing comparable revenue attribution.

### 2. S&P Global (Kensho)

**Best for:** teams that use Capital IQ and want it inside their own agents.

**Why it ranks here:** in July S&P reported more than 500 customers using its Kensho LLM-ready APIs and MCP-connected solutions, up more than 70% in a quarter, with API call volume five times first-quarter levels.

**Watch out for:** on October 27, 2026 S&P Global announced a strategic review of Capital IQ and associated data businesses, which account for most of Kensho Data & Platforms. S&P expects to keep RatingsDirect, RatingsXpress and Enterprise Solutions. If you're signing a multi-year Capital IQ or Kensho agreement now, ask what happens to your terms and integrations if the business changes hands.

**Pricing:** not disclosed in the materials reviewed.

**What would change its rank:** the outcome of the review, and revenue attribution like FactSet's.

### 3. LSEG

**Best for:** teams already on Workspace who want its data through Claude, ChatGPT, Copilot or Gemini.

**Why it ranks here:** it has the broadest set of AI surfaces of the five. LSEG names Claude, ChatGPT, Microsoft 365 Copilot, Gemini, Amazon Quick and Databricks, plus Workspace and direct connections, with existing licensed credentials governing access. Its October 22 trading update said more than two-thirds of its top 50 Data & Analytics customers have connected to its MCP servers, consumption through MCP grew fivefold quarter on quarter, and 95% of its top 200 customers use its AI products. It also announced a partnership with NVIDIA in October.

**Watch out for:** LSEG expects AI to contribute to revenue "over time", and it said in July that MCP revenue wouldn't materially affect 2026 results. Availability on partner platforms remains subject to licensing and phased rollout.

**Pricing:** LSEG bills some customers under its framework but doesn't publish it.

**What would change its rank:** published numbers for paid MCP use.

### 4. Moody's

**Best for:** credit, lending and compliance teams that want workflows as well as data.

**Why it ranks here:** it ships whole agent workflows. Its April 2026 partnership with Anthropic brought credit memo generation, peer comparison, entity profiling, ownership mapping, adverse media and sanctions screening into Claude, over an estate of 600 million entities and 2 billion ownership links. In the third quarter it signed a deal with SAP to embed Moody's supplier data in Ariba.

**Watch out for:** the latest adoption count found is still July's, which was more than 100 MCP and Smart API connections used or trialled. That's the weakest adoption measure on this list, and Moody's hasn't disclosed any AI revenue.

**Pricing:** not published.

**What would change its rank:** a published commercial model and client count.

### 5. Bloomberg

**Best for:** large institutions that want their own agents to reach licensed Bloomberg data.

**Why it ranks here:** it has the most careful entitlement design. Enterprise MCP gives Data License Plus clients' agents access to more than 100 million securities and more than 50,000 fields, and they can search in plain language instead of Bloomberg mnemonics. Requests are checked against the client's entitlements before any data is returned, and tool-level limits cap how much one call can pull.

**Watch out for:** Bloomberg hasn't disclosed adoption or pricing. It also hosts the service itself rather than listing in the major model directories, so your agents connect to it directly.

**Pricing:** under existing data licenses, where clients license the content domains they need.

**What would change its rank:** any disclosed usage.

## Side by side (updated for Q3 2026)

|  | FactSet | S&P Global | LSEG | Moody's | Bloomberg |
| --- | --- | --- | --- | --- | --- |
| Latest adoption disclosed | 650+ clients engaged (Aug 31) | 500+ customers using (Q2) | 2/3+ of top 50 data customers connected (Q3) | 100+ connections used or trialled (Q2) | None |
| Latest growth disclosed | API calls 7x in a quarter | API volume 5x a quarter (Q2) | MCP consumption 5x a quarter | None | None |
| Revenue attribution | At least 10% of Q4 new ASV | Not disclosed | "Growing contribution over time" | Not disclosed | Not disclosed |
| AI surfaces | All major model platforms; Google Cloud partnership | Kensho APIs and MCP | Claude, ChatGPT, Copilot, Gemini, Amazon Quick, Databricks | Claude; AWS Marketplace | Client agents via Bloomberg-hosted MCP |
| Entitlements | License-based | License-based | Existing credentials | License-based | Checked per request; call-size limits |
| Pricing model | Enterprise agreements, longer terms | Not disclosed | Not published | Not published | Under existing licenses |
| Open issue | Slower fiscal 2027 growth guidance | Strategic review of Capital IQ and Kensho | Phased rollout on partner platforms | No updated count | No disclosed use |

> All of these providers support MCP, so what you're really comparing is whether every agent call is checked against your license and written down.

## Also callable today (enterprise)

| Provider | What agents can reach | Notable term |
| --- | --- | --- |
| Dun & Bradstreet | Commercial graph, with the D-U-N-S number as the identity anchor, plus finance analytics tools | D&B-hosted MCP servers in ChatGPT and Codex since June 3, 2026 |
| MSCI | Index data: performance, exposures, constituents, methodology | ChatGPT app and Claude connector since February 24, 2026 |
| Verisk | Insurance underwriting and restoration estimating data | Two MCP connectors in Claude, announced May 5, 2026 |

Three more are worth knowing about, though none of them is ranked here. [ICE](https://ir.theice.com/press/news-details/2026/ICEs-Fixed-Income-Data-Now-Available-to-Licensed-Users-Over-Leading-AI-Platforms/default.aspx) opened its fixed income data to licensed users in Claude on July 29, 2026. [Nasdaq Data Link](https://www.nasdaq.com/solutions/data/nasdaq-data-link/mcp) offers MCP access to its current data clients and says entitlements are enforced on every call. [Morningstar](https://www.morningstar.com/business/products/mcp-server) lists Claude, ChatGPT, Microsoft 365 Copilot and Perplexity among the integrations for its MCP server. None of those pages shows a price, so ask for terms. Fitch is left out because it supplies content into a third-party platform rather than running its own.

## Self-serve: developer data APIs with official MCP servers

If you're building an agent or product without enterprise licenses, these are the usual starting points. Prices are from each vendor's pricing page where it could be read, and the other details are from Geekflare's November 2026 guide, which tested four of these servers in Claude Code. EODHD's and Twelve Data's plans were read December 23, 2026, and Finnhub's pricing page didn't show its prices when it was opened that day.

| Provider | Data | Free tier | Paid plans (monthly) | MCP | License watch-out |
| --- | --- | --- | --- | --- | --- |
| **Financial Modeling Prep** | Quotes, statements, filings, transcripts, ETFs, economics | 250 calls a day; end-of-day; limited symbols | Starter $19, Premium $49, Ultimate $99 (billed yearly) | Official; Claude and ChatGPT connectors | Displaying or redistributing data needs a separate Data Display and Licensing Agreement |
| **Alpha Vantage** | Stocks, options, fundamentals, forex, crypto, indicators, news, US economic data | 25 requests a day | $49.99 (75 requests a minute) to $249.99 (1,200 a minute) | Official, hosted or local | No AI or redistribution terms on the pricing page; check the Terms of Service |
| **Massive** (formerly Polygon.io) | Stocks, options, forex, crypto, futures, fundamentals, news | 5 calls a minute | Stocks Advanced $199, real-time | Official, marked experimental | Listed stock plans are for individual use only; businesses use separate pricing |
| **EODHD** | Global prices, fundamentals, options, macro | 20 calls a day, with one year of end-of-day history | $19.99 to $99.99 ([EODHD](https://eodhd.com/pricing)) | Official, hosted | Listed plans are for personal use, and commercial plans are priced separately |
| **Twelve Data** | Stocks, ETFs, forex, crypto, indicators, filings | 800 credits a day | Grow $79, Pro $229, Ultra $999 ([Twelve Data](https://twelvedata.com/pricing)) | Official; Claude connector | Listed plans are for personal or internal use; showing data to customers needs a business plan |
| **Finnhub** | Fundamentals, estimates, transcripts, filings, alternative data | 60 calls a minute | Couldn't be read, so ask Finnhub | Official, hosted | Check commercial terms |
| **FRED** (St. Louis Fed) | US and international economic series | Free with an account | Free | Official connector in Claude's directory | Public data; follow FRED's terms |
| **SEC filings** | EDGAR filings and XBRL data | SEC data is free | Third-party parsers such as SEC-API.io charge | The SEC runs no MCP server | Third-party parsers add their own terms |

The cheapest plans are built for one person analyzing data, not for an app that shows that data to customers. Once your agent's output reaches a client screen, you're usually in "display" or "redistribution" territory, which needs a commercial license. Price that in before you choose a provider.

## Three questions for any provider

1. **Is every agent call checked against our license, and can we see the log?** Bloomberg describes a per-request check and Nasdaq says it enforces entitlements on every call, so you can ask the others for the same in writing. The [AI audit trail explainer](https://lowob.com/research/what-is-an-ai-audit-trail/) lists what the log should hold.
2. **Does the license forbid using the data to train models?** None of the enterprise pages reviewed answered this, so get it in writing.
3. **How will pricing work at ten times today's call volume?** FactSet's call volume rose 13-fold in one quarter and sevenfold in the next. The explainer on [usage-based pricing for AI](https://lowob.com/research/what-is-usage-based-pricing-for-ai/) covers how to model it.

## Buyer's checklist for agent access to licensed data

- [ ] Every agent call is checked against the firm's license before data is returned
- [ ] Each call is logged with the agent, the user, the data and the time
- [ ] The contract states, in writing, whether the data may be used to train models
- [ ] Pricing is modeled at ten times today's call volume
- [ ] The provider names the AI platforms it supports and the rollout dates for yours
- [ ] Adoption claims are stated as paid clients, not "engaged" or "trialling"
- [ ] For self-serve APIs: the plan allows display or redistribution to your customers
- [ ] For S&P Capital IQ or Kensho: the contract says what happens if the business is sold

## What lowob would do

1. Email your two largest data providers' account teams the three questions above, and get the answers in writing before you connect any agent.
2. If you're on Capital IQ or Kensho and renewing soon, add an assignment and continuity clause.
3. If it's a new product, prototype on a free tier, then price the commercial license before you build further.
4. Log every agent data call from day one, even in a pilot.

## Common questions

### Which financial data providers support MCP for AI agents?

FactSet, S&P Global (Kensho), LSEG, Moody's and Bloomberg lead the enterprise list. Dun & Bradstreet, MSCI, Verisk, ICE and Morningstar also connect through ChatGPT or Claude, Nasdaq Data Link offers MCP access to its data clients, and self-serve APIs such as Alpha Vantage, Financial Modeling Prep and Massive run official MCP servers.

### Which financial data provider has the strongest AI adoption?

FactSet has the strongest AI adoption on disclosed evidence. At its fiscal year-end in August 2026 it reported more than 650 clients engaged on MCP, call volume up sevenfold in a quarter, and AI products making up at least 10% of new subscription value in the fourth quarter.

### Does FactSet have an MCP server?

Yes. FactSet launched its MCP server in fiscal 2026 and reaches the major model platforms. You need a FactSet license that includes MCP access, and a [partner's setup guide](https://docs.unique.ai/administrators/mcp/mcp-connectors/factset-mcp-server-connection-guide) says each user signs in with their own FactSet account, whose entitlements decide what data they can reach. None of the FactSet material read describes a check and a log on every call, so ask for that in writing.

### Does Bloomberg have an MCP server?

Yes. Bloomberg's Enterprise MCP gives Data License Plus clients' agents access to more than 100 million securities and more than 50,000 fields, checking every request against entitlements. Bloomberg has disclosed no adoption or pricing.

### What's the best free financial data API for an AI agent?

For testing, Financial Modeling Prep's free key allows 250 calls a day and Alpha Vantage's 25 requests a day, both with official MCP servers. FRED's official connector is free for economic data. Don't assume a free tier covers a commercial product.

### Can I use a personal API plan to power a commercial AI product?

Usually not. Massive marks its individual plans for individual use only, and Financial Modeling Prep requires a separate agreement to display or redistribute its data. Read the terms before your agent shows data to customers.

### Is S&P Global selling Capital IQ?

It's reviewing options, and no decision had been announced as of November 28, 2026. S&P Global announced the strategic review on October 27, 2026, and it covers Capital IQ and associated data businesses, which make up most of Kensho Data & Platforms.

### What should I ask a data provider before connecting agents to it?

Ask whether every agent call is checked against your license with a log you can see, whether the license forbids using the data to train models, and how pricing works at ten times today's call volume.

In the **groundcontrol** directory

[Bloomberg](https://lowob.com/research/ground-control/directory/#bloomberg), [FactSet](https://lowob.com/research/ground-control/directory/#factset), [LSEG](https://lowob.com/research/ground-control/directory/#lseg), [Moody's](https://lowob.com/research/ground-control/directory/#moody-s), [S&P Global](https://lowob.com/research/ground-control/directory/#s-p-global)

## Next move

Send the three questions to your data providers this week. If you're also building on crypto data, there's a companion list of [onchain data APIs for AI agents](https://lowob.com/research/onchain-data-apis-for-ai-agents/), along with the [build order for financial services](https://lowob.com/research/the-build-order-for-financial-services-and-fintech/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

LISTED HERE, OR SHOULD BE?

## Tell lowob what is new.

Building a product or service that belongs here? Running a raise, a program or a deadline founders should know about? Changed your pricing, terms or dates? Send a brief and it will be reviewed for the next update. Every claim is checked at the source.

## In the news

- October 13, 2026 · IT Brief UK [Bloomberg launches Enterprise MCP for AI data access](https://lowob.com/news/#2026-10-13-bloomberg-launches-enterprise-mcp-for-ai-data-access) Licensed market data is now reachable by agents through a standard connector. Check the license before you check the latency.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources

- [FactSet: Results for fourth quarter and fiscal 2026 (Form 8-K), September 30, 2026](https://www.sec.gov/Archives/edgar/data/0001013237/000162828026063888/fdsq42026earningsrelease.htm)
- [Webull / The Motley Fool: FactSet Q4 2026 earnings call transcript, September 30, 2026](https://www.webull.com/news/15672802116584448)
- [Benzinga: FactSet Q4 2026 results and fiscal 2027 outlook, September 30, 2026](https://www.benzinga.com/node/62089345)
- [S&P Global: Third quarter results; strategic review for Capital IQ and associated data businesses, October 27, 2026](https://press.spglobal.com/2026-10-27-S-P-Global-Reports-Third-Quarter-Results-Announces-Strategic-Review-for-Capital-IQ-and-Associated-Data-Businesses)
- [RTTNews: S&P Global raises outlook; scope of the Capital IQ review, October 27, 2026](https://www.rttnews.com/story.aspx?Id=3703580)
- [LSEG: Q3 2026 trading update, October 22, 2026 (via Halifax RNS feed)](https://www.investments.halifax.co.uk/research-centre/news-centre/article/?id=36297063&type=rns)
- [Mondo Visione: LSEG Q3 2026 trading update, October 22, 2026](https://mondovisione.com/news/london-stock-exchange-group-plc-q3-2026-trading-update-sustained-high-growth-20261022/)
- [The Stock Observer: What Moody's said on its Q3 2026 earnings call, October 21, 2026](https://www.thestockobserver.com/?p=8957773)
- [Alpha Vantage: Premium plans](https://www.alphavantage.co/premium/)
- [Alpha Vantage: Official MCP server](https://mcp.alphavantage.co/)
- [Financial Modeling Prep: Pricing](https://site.financialmodelingprep.com/developer/docs/pricing)
- [Massive (formerly Polygon.io): Pricing](https://massive.com/pricing)
- [Geekflare: 12 best MCP servers for financial data in 2026, updated November 17, 2026](https://geekflare.com/guides/best-financial-data-mcp-servers/)
- [ICE: Fixed income data available to licensed users over AI platforms, July 29, 2026](https://ir.theice.com/press/news-details/2026/ICEs-Fixed-Income-Data-Now-Available-to-Licensed-Users-Over-Leading-AI-Platforms/default.aspx)
- [Nasdaq: Data Link MCP](https://www.nasdaq.com/solutions/data/nasdaq-data-link/mcp)
- [Morningstar: MCP Server](https://www.morningstar.com/business/products/mcp-server)
- [Unique AI: FactSet MCP server connection guide](https://docs.unique.ai/administrators/mcp/mcp-connectors/factset-mcp-server-connection-guide)
- [EODHD: Pricing](https://eodhd.com/pricing) (read December 23, 2026)
- [Twelve Data: Pricing](https://twelvedata.com/pricing) (read December 23, 2026)
- Earlier sources: FactSet Q3 call (Motley Fool, July 1, 2026); S&P Global Q2 (Nasdaq, July 28); LSEG H1 (MarketBeat, July 30); LSEG MCP page; Moody's Q2 (Nasdaq, July 22); Moody's and Anthropic (Business Wire, April 9); Moody's on AWS Marketplace (April 16); Bloomberg Enterprise MCP (IT Brief UK, October 13); Dun & Bradstreet and OpenAI (June 3); MSCI AI connectors (February 24); Verisk and Claude (May 5).

Last checked November 28, 2026. ICE, Nasdaq, Morningstar, EODHD and Twelve Data were added or updated December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Financial Data APIs and MCP Servers AI Agents Can Call (Updated November 2026). **lowob**. Published October 20, 2026, updated December 23, 2026. [https://lowob.com/research/the-financial-data-providers-your-agents-can-call-today/](https://lowob.com/research/the-financial-data-providers-your-agents-can-call-today/)

BibTeX

```
@online{lowob2026thefinancialdataprovider,
  author  = {{lowob RESEARCH}},
  title   = {Financial Data APIs and MCP Servers AI Agents Can Call (Updated November 2026)},
  organization = {lowob},
  date    = {2026-10-20},
  urldate = {2026-11-28},
  url     = {https://lowob.com/research/the-financial-data-providers-your-agents-can-call-today/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added MCP access from ICE, Nasdaq and Morningstar, which the page had said was missing, added EODHD and Twelve Data prices, and corrected how FactSet access works.
- Nov 28, 2026: Updated with Q3 2026 results: FactSet fiscal Q4 (650+ MCP clients, 7x call growth, AI at least 10% of new ASV), LSEG Q3 (two-thirds of top 50 data customers on MCP), S&P Global's strategic review of Capital IQ and Kensho, and Moody's Q3. Added a self-serve developer API table with prices and license limits, a "what's changed" table, a diagram, two checklist items and four more common questions. New title.
- Oct 20, 2026: Published.
