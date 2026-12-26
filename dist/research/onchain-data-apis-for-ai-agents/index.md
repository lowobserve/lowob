# Onchain Data APIs AI Agents Can Call: Dune, Allium, Nansen and More

Source: https://lowob.com/research/onchain-data-apis-for-ai-agents/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Distribution

> Summary: Which onchain data APIs have an MCP server and what they cost: Dune, Allium, Nansen, CoinGecko and Alchemy, from vendor docs, prices checked Dec 2026.

**An onchain data API lets your software, or an AI agent, query blockchain activity without running nodes. As of December 14, 2026, Dune, Allium, Nansen, CoinGecko and Alchemy all offer an official MCP server, so an agent can call them directly; DefiLlama, Token Terminal and Blockworks document one too.** Pick Dune or Allium for SQL, Nansen for labeled wallets, CoinGecko for prices, Alchemy for raw chain access.

**IN SHORT:** All five providers compared here let an agent connect over MCP (Model Context Protocol, the standard way to plug tools into an AI assistant). Where they differ is in what they return, how they bill (credits, compute units or per-call stablecoin payments) and how clearly they license the data. This review is based on vendor documentation and public pricing read between November 28 and December 23, 2026, and the tools weren't tested hands-on.

## Key facts

|  |  |
| --- | --- |
| Providers with an official MCP server | Dune, Allium, Nansen, CoinGecko, Alchemy (checked November 28, 2026). Also documented: DefiLlama (needs its API plan), Token Terminal (Free and Pro plans) and Blockworks, hosted at mcp.blockworks.com/mcp (checked December 14, 2026) |
| Widest stated chain coverage | Allium, "150+ chains" |
| Dune MCP launch | Blog post dated March 3, 2026, 100+ indexed blockchains |
| Lowest entry price with an API | Free: CoinGecko keyless MCP, Nansen free plan (100 trial credits), Alchemy free tier (30M compute units a month) |
| Pay per call, no account | Nansen: $0.01 (basic) or $0.05 (most smart money) per data call in USDC via x402 or MPP, $0.25 for two historical endpoints, and $1 or $4 for its own agent endpoints |
| Nansen Pro | $49 a month billed annually, $69 monthly, 2,000 credits |
| Alchemy pay as you go | $0.50 per 1M compute units for the first 300M a month, then $0.45 (checked December 23, 2026) |
| Latency | Not published by any of the five in the docs reviewed |

![Nansen charges $0.01 for a basic call or $0.05 for most smart money calls, paid in USDC, and its Pro plan is $49 a month billed annually. Alchemy charges $0.50 per 1M compute units for the first 300M a month, then $0.45.](https://lowob.com/assets/research/visuals/onchain-data-apis-for-ai-agents-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## Which onchain data APIs can an agent call today?

All five below document a hosted MCP server, so you add one URL to Claude, ChatGPT, Grok Build (formerly Cursor) or your own agent and sign in. Where they really differ is in what comes back.

- **SQL warehouses (Dune, Allium):** the agent searches tables, writes SQL, runs it and reads the rows. This gives you the most flexibility and also the most room for error.
- **Labeled intelligence (Nansen):** the agent calls fixed endpoints such as smart money flows, holders or wallet profit and loss. You get less flexibility, but it's much harder to get wrong.
- **Market data (CoinGecko):** prices, market caps, and token and pool data across decentralized exchanges.
- **Node and data APIs (Alchemy):** raw reads from the chain (balances, transactions, traces) plus NFT, price and portfolio endpoints.

### Comparison table

| Provider | Chains (as stated) | Freshness | MCP / API | License for LLM use | Price |
| --- | --- | --- | --- | --- | --- |
| **Dune** | 100+ indexed blockchains | Indexed tables queried by SQL; no latency figure published | Official remote MCP at `api.dune.com/mcp/v1`; OAuth or API key. REST API | Terms ban scraping and limit-dodging; no LLM-specific clause in the terms reviewed; Dune doesn't guarantee accuracy | API needs a trial or paid plan. Trial: 7 days, card required. Plans are now Analyst, Team, Business and Enterprise; dollar prices and credit allowances: Not published in the pricing page text (checked December 23, 2026) |
| **Allium** | 150+ chains | Separate realtime toolset (prices, balances, transactions, positions, PnL); no latency figure published | Official remote MCP at `mcp.allium.so`; OAuth or bearer API key. SQL and realtime APIs | Not stated in the docs reviewed; ask | No public price list. SQL billed in Explorer Units (compute profile times run time); realtime calls 20 to 60 Developer Units each |
| **Nansen** | 25+ or 35+ (the API page states both) | Described as real-time; no latency figure published | Official MCP at `mcp.nansen.ai` (curated and full catalog); OAuth or API key. REST API, CLI | Not covered in this comparison; see Nansen's terms | Free: 100 trial credits, then a daily top-up to 10. Pro: $49 a month annual, $69 monthly, 2,000 credits, topped back up to 2,000 each month. Or per call in USDC at $0.01 per credit, so $0.01 to $0.25 for data and $1 or $4 for its agents |
| **CoinGecko** | Not listed on the MCP page | Not published | Keyless public MCP, plus a keyed Pro MCP and a local npm server | Paid plans allow commercial use with "Data provided by CoinGecko" and a link; no reselling, sublicensing or redistribution | Demo: free, 10,000 credits a month. Basic: $35 a month, or $29 billed yearly, 100,000 credits. Analyst: $129, 500,000. Lite: $499, 2M. Pro: $999, 5M |
| **Alchemy** | 100+ chains | Direct node reads | Official remote MCP at `mcp.alchemy.com/mcp`, 168 tools; OAuth | Not stated in the MCP docs reviewed | Free: 30M compute units a month. Pay as you go: $0.50 per 1M compute units up to 300M a month, then $0.45. Enterprise: custom |

Nansen, CoinGecko and Alchemy prices and Dune's plans checked December 23, 2026. Allium and the other details were checked November 28, 2026. Vendor pages win if they disagree with this table.

## How do these providers bill an agent?

Each provider bills in its own unit, so what a question costs you depends on how your agent asks it.

**Dune** charges credits for the compute a query actually uses, plus export fees. Those were 10 credits per MB on Analyst and 2 on Plus when **lowob** checked on November 28, 2026, but Dune has dropped Plus since then, so check the rate for your plan. Credits reset each billing cycle and don't roll over. You're still charged for some failed runs, including timeouts and runs you cancel after compute has started, though not for syntax errors. The MCP server has a `getUsage` tool, so an agent can check what it's spent.

**Allium** charges Explorer Units for SQL, scaled by compute profile and run time, and 20 to 60 Developer Units per realtime or Hyperliquid call. Batched calls multiply, so 10 inputs cost 10 times as much as one call, while search, docs, schema lookups and fetching results are free. One detail to watch is that running SQL and then saving it as a query bills you for the compute twice, so Allium recommends creating the saved query with `run_on_creation=true`.

**Nansen** charges credits per endpoint, from 0 (search, account) to 1 (most profiler and token endpoints), 5 (most smart money endpoints, holders, PnL leaderboard), 25 (historical top holders, historical PnL leaderboard) and up to 100 and 400 for its own fast and expert agent endpoints. MCP tool calls come out of your Nansen API credits rather than your AI subscription, and one prompt can trigger several calls.

**CoinGecko** counts call credits per month, and each time an MCP tool is called it makes one or more API requests against your plan.

**Alchemy** charges compute units, which are a weighted measure of how heavy each request is.

> **If you already know this:** an agent that tries a failing SQL query three times pays for three runs on Dune if each one times out. So put a credit cap on queries before you hand an agent the keys (Dune supports per-query caps and overage limits).

## How does pay-per-call work for agents?

Nansen is the one provider of the five here that lets an agent pay without an account. Outside this comparison, [Arkham](https://lowob.com/synapse/tools/arkham/) also sells x402 pay-per-request at $0.20 per credit in USDC on Base or Solana, with no account or API key (checked December 14, 2026). Nansen's agentic payments accept USDC over x402 on Base, Solana or Monad, or over MPP (Machine Payments Protocol) on Tempo. An unpaid request returns HTTP 402 Payment Required, with a header describing the price and the shape of the response, so the agent can decide before it pays. The price is the endpoint's credit cost times $0.01, so basic endpoints cost $0.01 a call, most smart money endpoints cost $0.05, two historical ones cost $0.25, and Nansen's own agent endpoints cost $1 or $4 ([Nansen docs](https://docs.nansen.ai/getting-started/agentic-payments), checked December 23, 2026).

There are limits, though. Wallet label lookups, smart alerts and DeFi holdings need an account, and requests asking for premium labels are rejected before payment. For a production agent you'll still want a key, but for a one-off research agent, paying per call means no signup and a hard cost ceiling. See [what agent payment protocols are](https://lowob.com/research/what-are-agent-payment-protocols/) for how x402 and MPP compare.

Paying per call is convenient, but it costs ten times as much as buying credits. Nansen sells credits at $0.001 each with a $10 minimum ([Nansen docs](https://docs.nansen.ai/getting-started/credits), checked December 23, 2026), so a 5-credit smart money call is $0.005 from a prepaid balance and $0.05 over x402. A thousand of those calls is $5 against $50. Past about 200 smart money calls, which is $10 at the x402 price, the minimum credit purchase is the cheaper way to go. And if you let an agent pay on its own, keep it off the $1 and $4 endpoints, or give its wallet a small balance.

## Sample agent query

Here's how one question flows through two providers. The tool names come from each vendor's docs, and the question and outputs are illustrative.

**Prompt:** "Which tokens did smart money wallets buy most on Base in the last 7 days, and how did DEX volume for the top one change week over week?"

1. **Nansen MCP:** the agent calls the smart money net flow tool (5 credits per the credits guide, or $0.05 per call over x402) to get the top tokens.
2. **Dune MCP:** the agent calls `searchTables` to find DEX trade tables, `createDuneQuery` with SQL filtered to Base and the token, `executeQueryById`, then `getExecutionResults`.
3. **Check:** the agent calls `getUsage` to report credits spent.

As an illustrative cost, you'd pay for one Nansen call, at $0.05 over x402 or $0.005 from prepaid credits, plus one Dune execution. What Dune costs depends on how much data the query scans, which is why you should test with small date ranges first.

## lowob score: how they were rated

Each provider is scored out of 5 on three documented criteria, weighted equally. They're **agent readiness** (official MCP, OAuth, clear tool list), **coverage** (stated chains and data types) and **price transparency** (public price per unit). Licensing isn't scored, because the terms weren't read for every provider, so ask each one in writing. Speed and accuracy aren't scored either, because they haven't been tested.

| Provider | Agent readiness | Coverage | Price transparency | **lowob** score |
| --- | --- | --- | --- | --- |
| Dune | 5 | 4 | 3 | 4.0 |
| Allium | 5 | 5 | 2 | 4.0 |
| Nansen | 5 | 3 | 5 | 4.3 |
| CoinGecko | 4 | 3 | 4 | 3.7 |
| Alchemy | 5 | 4 | 5 | 4.7 |

Scores reflect documentation as of November 28, 2026. Dune's plans have changed since then and its dollar prices weren't readable on December 23, so take its 3 for price transparency as generous. A higher score means a provider is easier to evaluate and buy, and data quality is a separate question.

## Verdict by use case

| Use case | The pick | Why |
| --- | --- | --- |
| Ad hoc research and dashboards | **Dune** | SQL over 100+ chains, MCP can build visualizations and dashboards, and a large public query base |
| Wide chain coverage, realtime wallet data | **Allium** | 150+ chains plus a separate realtime toolset; ask for pricing before you build |
| "Who is buying" and wallet labels | **Nansen** | Labeled smart money and holder data in fixed endpoints, and pay-per-call for agents |
| Prices inside a product you sell | **CoinGecko** | Paid plans state that commercial use is allowed, with attribution |
| Building an app that reads and writes to chains | **Alchemy** | Node access plus data APIs, and a free tier large enough to prototype |

Who this isn't for: if your agent only needs a token price once a day, a keyless CoinGecko call is enough and the rest is overkill.

## How to test it

1. **Same question, five providers.** Ask each for 30-day DEX volume on one chain for one token and compare with a block explorer.
2. **Freshness.** Pull a wallet balance right after a known transaction and time how long until each provider reflects it.
3. **Cost per answer.** Run 50 realistic agent prompts and record credits or dollars spent per completed answer, including retries.
4. **Failure behavior.** Ask for a chain or table that doesn't exist and see whether the agent gets a clear error or invents an answer.
5. **Terms.** Send each vendor the same written question: may we show your data to our users inside an LLM product, and with what attribution?

## What lowob would do

1. Connect CoinGecko's keyless MCP and a Nansen free account this week. Both cost nothing.
2. Wait to start a Dune trial until the day you have 20 real questions ready, because 7 days goes fast.
3. Set credit caps and overage limits before any agent runs unattended.
4. Log what each answered question costs you. Cost per call hides retries.
5. Get the data license in writing before the data appears in anything customer-facing.
6. Once you're past prototyping, ask Allium and Dune for enterprise quotes side by side.

Related research: [MCP servers for crypto and onchain data (2027): the register](https://lowob.com/research/mcp-servers-for-crypto-and-onchain-data/).

## Common questions

### What is an onchain data API?

A service that indexes blockchains and lets your software ask questions of that data, such as balances, trades or wallet history, without you having to run your own nodes. Most are paid, and several have a free tier. Some return raw chain data, and others return cleaned, labeled tables you can query with SQL.

### Which onchain data providers have an MCP server?

Dune, Allium, Nansen, CoinGecko and Alchemy all document an official remote MCP server, and so do DefiLlama (with its API plan), Token Terminal and Blockworks, as of December 14, 2026. Dune and Allium expose SQL querying, Nansen exposes labeled wallet and token data, CoinGecko exposes prices and DEX data, and Alchemy exposes node and data APIs.

### Is there a free crypto data MCP server?

Yes. CoinGecko runs a keyless public MCP server with shared rate limits, Nansen's free plan gives 100 trial credits plus a small daily top-up, and Alchemy's free tier includes 30M compute units a month. Outside the five compared here, Token Terminal's MCP server works on its free plan, with limited use. Dune's API needs a trial or paid plan, though view-only free accounts get the read tools on its MCP server.

### Can an AI agent pay for onchain data without an account?

Yes, with Nansen or Arkham. Nansen's agentic payments let an agent pay per call in USDC over x402 or MPP, from $0.01 a call, with no API key, and Arkham charges $0.20 per credit in USDC over x402, also with no account. Most other providers still need an account and a key or OAuth sign-in.

### Can I use onchain data from these APIs inside an LLM product?

Check the terms first. CoinGecko's paid plans allow commercial use with an attribution line but ban redistribution. None of the docs reviewed grant or restrict LLM use specifically, so if your product shows the data to your own users, get it in writing.

### What's the cheapest way to start?

Use CoinGecko's keyless server for prices, a Nansen free account for wallet questions, and a Dune trial (7 days, card required) for SQL. That's enough to test an agent before you pay for anything.

### How fresh is the data?

Vendors describe realtime endpoints but don't publish latency figures in the docs reviewed, though Allium and Nansen do separate realtime tools from historical ones. Before you rely on it for trading, measure it yourself against a block explorer.

## Next move

Write down the 10 onchain questions your team asks every week, then run them through two of these servers this week. It's worth pairing that with the list of [financial data providers your agents can call today](https://lowob.com/research/the-financial-data-providers-your-agents-can-call-today/), and if your questions are about protocol economics, read [protocol revenue, fees and real yield](https://lowob.com/research/protocol-revenue-fees-real-yield-and-what-to-report/) first.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Dune: pricing (checked December 23, 2026)](https://dune.com/pricing)
- [DefiLlama: MCP (checked December 14, 2026)](https://defillama.com/mcp)
- [Dune Docs: Dune MCP](https://docs.dune.com/api-reference/agents/mcp)
- [Dune blog: Dune MCP (March 3, 2026)](https://dune.com/blog/dune-mcp)
- [Dune Docs: API billing](https://docs.dune.com/api-reference/overview/billing)
- [Dune Docs: API rate limits](https://docs.dune.com/api-reference/overview/rate-limits)
- [Dune Docs: Credits and billing overview](https://docs.dune.com/resources/credits-billing/overview)
- [Dune Docs: Pricing FAQs](https://docs.dune.com/learning/how-tos/pricing-faqs)
- [Dune Community: How you spend credits on Dune is changing](https://community.dune.com/blog/credits-changing)
- [Dune Terms of Service](https://dune.com/terms)
- [Allium Docs: MCP overview](https://docs.allium.so/ai/mcp/overview)
- [Allium Docs: MCP tools reference](https://docs.allium.so/ai/mcp/tools-reference/overview)
- [Allium Docs: MCP billing and limits](https://docs.allium.so/ai/mcp/tools-reference/billing-and-limits)
- [Allium Docs: Usage and billing](https://docs.allium.so/app/organization-management/usage-and-billing)
- [Nansen Docs: MCP overview](https://docs.nansen.ai/mcp/overview)
- [Nansen Docs: Credits and pricing guide](https://docs.nansen.ai/getting-started/credits)
- [Nansen Docs: Agentic payments](https://docs.nansen.ai/getting-started/agentic-payments)
- [Nansen API](https://nansen.ai/api)
- [CoinGecko Docs: MCP server](https://docs.coingecko.com/ai-integration/mcp-server)
- [CoinGecko API pricing](https://coingecko.com/api/pricing)
- [Alchemy blog: Alchemy MCP server](https://www.alchemy.com/blog/alchemy-mcp-server)
- [Alchemy pricing](https://www.alchemy.com/pricing)

Nansen, CoinGecko and Alchemy prices and Dune's plans checked December 23, 2026. The wider MCP list was checked December 14, 2026, and other details November 28, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Onchain Data APIs AI Agents Can Call: Dune, Allium, Nansen and More. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/onchain-data-apis-for-ai-agents/](https://lowob.com/research/onchain-data-apis-for-ai-agents/)

BibTeX

```
@online{lowob2026onchaindataapisforaiagen,
  author  = {{lowob RESEARCH}},
  title   = {Onchain Data APIs AI Agents Can Call: Dune, Allium, Nansen and More},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/onchain-data-apis-for-ai-agents/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added Alchemy's and Token Terminal's free plans to the free MCP answer.
- December 23, 2026: Updated Dune's plan names, since it dropped its Plus plan.
- December 23, 2026: Corrected Alchemy's, CoinGecko's and Nansen's prices, and added what paying Nansen per call costs against buying credits.
- Dec 14, 2026: Dune trial and price lines corrected; DefiLlama, Token Terminal, Blockworks and Arkham added to the MCP and x402 notes.

Dec 14, 2026: FAQ structured data added for the common questions.

Nov 29, 2026: First published.
