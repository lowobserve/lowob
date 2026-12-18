# MCP servers for crypto and onchain data (2027): the register

Source: https://lowob.com/research/mcp-servers-for-crypto-and-onchain-data/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14
Function: Distribution

> Summary: Nine crypto data providers publish an MCP server as of December 14, 2026. A dated register of each endpoint, sign-in method, what it can change and its cost.

Nine crypto and onchain data providers publish their own MCP server as of December 14, 2026: Dune, Allium, Nansen, DefiLlama, Token Terminal, Blockworks, CoinGecko, Alchemy and Artemis. Seven are hosted by the vendor, Artemis ships a package that runs on the user's machine, and Token Terminal's pricing page lists MCP without stating where it runs. Chainlink's documentation names none.

**IN SHORT:** The server is free to connect almost everywhere; the data plan behind it sets the bill. Three questions sort the list: who hosts it, how the sign-in works, and whether it can change anything in the account. The register below answers each from the vendor's own page, with the date it was read.

This page is the register. For which provider fits which research job, with scores, read [onchain data APIs AI agents can call](https://lowob.com/research/onchain-data-apis-for-ai-agents/). For what the Model Context Protocol is, read [the MCP explainer](https://lowob.com/research/what-is-the-model-context-protocol/). This page covers data access only. It gives no view on any token, protocol or price, and it is not financial advice.

## The register

Listed only if the vendor publishes the server itself or names it in its own documentation. Every row was read on December 14, 2026.

| Provider | Published by | Where it runs | Address | Sign-in |
|---|---|---|---|---|
| Dune | Dune, in its docs | Hosted by Dune | api.dune.com/mcp/v1 | OAuth 2.0 with a Dune account, or an API key with Read/Write scope |
| Allium | Allium, in its docs | Hosted by Allium | mcp.allium.so | OAuth (recommended) or an API key sent as a bearer token |
| Nansen | Nansen, in its docs | Hosted by Nansen | mcp.nansen.ai | OAuth on the curated connector; API key on the full catalog |
| DefiLlama | DefiLlama, on its site | Hosted by DefiLlama | mcp.defillama.com/mcp | Browser sign-in; one MCP client per account at a time |
| Token Terminal | Token Terminal, on its pricing page | Not published | Not published on the pricing page | Not covered |
| Blockworks (Blockworks Intel) | Blockworks, on its data products page | Hosted by Blockworks | mcp.blockworks.com/mcp | Account sign-in or an API key |
| CoinGecko, keyless | CoinGecko, in its docs | Hosted by CoinGecko | mcp.api.coingecko.com/mcp | None |
| CoinGecko, Pro | CoinGecko, in its docs | Hosted by CoinGecko | mcp.pro-api.coingecko.com/mcp | CoinGecko API key, entered in the browser on first connection |
| CoinGecko, local | CoinGecko, as an npm package | The user's machine | Package @coingecko/coingecko-mcp | Demo or Pro API key in an environment variable |
| Alchemy | Alchemy, in its docs | Hosted by Alchemy | mcp.alchemy.com/mcp | OAuth 2.1 with PKCE, signed in with an Alchemy account |
| Artemis | Artemis's maintainers, on PyPI | The user's machine | Package artemis-mcp, version 0.1.7 (April 21, 2026) | Artemis API key plus a Snowflake login |

Not on the register:

- **Chainlink.** The Chainlink documentation home page names no MCP server (read December 14, 2026). Servers on GitHub that carry the Chainlink name are published by third parties.
- **Arkham.** Its pay-per-request access for agents is covered in the [Arkham review](https://lowob.com/synapse/tools/arkham/); an MCP server was not checked for this page. Not covered.

## What each server exposes, and what it can change

A data server that only answers questions is a small risk. One that can edit or delete saved work is a bigger one, and the tool list is where that shows.

| Provider | What an assistant can read | What it can change |
|---|---|---|
| Dune | Tables, saved queries, results, dashboards, usage. 49 tools in all | Create and run SQL, build dashboards, and update, archive or delete queries, visualizations, schedules and materialized views. View-only free accounts get the read tools only |
| Allium | Docs, schemas, saved queries, dashboards and a realtime set: prices, balances, transactions, positions, PnL | Build and share dashboards. Toolsets can be switched on one at a time |
| Nansen | Wallet labels, smart-money flows, wallet profiles, token analytics | Not published in the pages read |
| DefiLlama | TVL, fees, revenue, stablecoin and other DeFi data from the API plan | Not published in the pages read |
| Token Terminal | Protocol financials; the homepage says it connects Claude, ChatGPT and other assistants | Not covered |
| Blockworks | Prices and market data; Blockworks cites 40,000+ assets across 300+ exchanges for its API | Not published in the pages read |
| CoinGecko | Prices, market data and onchain pool data; the Pro server carries the full tool set | Nothing listed |
| Alchemy | Chain reads, token and NFT data, prices, traces, simulations, Solana queries. The page lists 166 tools and describes 168 | Create, update and delete apps, webhooks and gas policies; request testnet funds. No tool that broadcasts a transaction is listed |
| Artemis | Artemis API data through Claude Desktop | Not published |

Two details from the docs are easy to miss. Dune rejects an API key with Read scope on its MCP server; only a Read/Write key or an OAuth sign-in works, so the read-only route there is a view-only account, not a narrower key. And Allium's older address, mcp-oauth.allium.so, is marked deprecated in its docs with a stop date of October 31, 2026, so any client still pointing at it needs the new one.

## What each one costs

No provider on the register charges a separate fee for the MCP server in the pages read. The meter is the data plan.

| Provider | Plan needed for MCP | Published price | What a tool call draws on | Checked |
|---|---|---|---|---|
| Dune | A trial or paid plan to run queries; view-only accounts can read | Analyst includes 4,000 credits a month and Plus 25,000; dollar prices: Not published in the pricing page text | Credits of the signed-in team; a usage tool reports spend | Dec 14, 2026 |
| Allium | Not published | No public price list | Explorer Units for SQL; 20 to 60 Developer Units per realtime call | Nov 28, 2026 |
| Nansen | Free or Pro | Free $0 with 100 one-time trial credits; Pro $49 a month billed annually or $69 monthly, 2,000 credits | 0 to 400 API credits a call | Dec 14, 2026 |
| DefiLlama | API plan | Base price: Not published. 1 million calls a month, then $0.60 per 1,000 | One credit per query | Dec 13 and 14, 2026 |
| Token Terminal | Free or Pro | Free $0; Pro $350 a month | Not published | Dec 14, 2026 |
| Blockworks | Not published | Not published | Not published | Dec 14, 2026 |
| CoinGecko | None for keyless; an API plan for Pro | Keyless $0. Paid plan prices were not re-read today | Shared limits on keyless; plan call credits on Pro | Dec 14, 2026 |
| Alchemy | An Alchemy account | Free tier 30 million compute units a month; pay as you go $0.52 per 1 million compute units | Not stated on the MCP page | Nov 28, 2026 |
| Artemis | Artemis API key and Snowflake | Not published | Not published | Dec 14, 2026 |

One ownership note that affects a buying decision: Blockworks bought Messari in June 2026 and runs its data as Blockworks Intel, and Token Terminal agreed in December 2026 to buy Artemis's crypto data business. Both are covered in the [Messari](https://lowob.com/synapse/tools/messari/) and [Artemis](https://lowob.com/synapse/tools/artemis/) reviews. A team wiring an agent to Artemis's package today is building on a product in transition.

## A worked example: what one research question costs

*Illustrative question, real published prices.* An analyst asks an assistant which wallets labeled as smart money were net buyers on one chain last week, then asks for the DeFi protocols those wallets used most.

- **Step 1, Nansen.** One smart-money flow call. Nansen's credit guide prices most smart-money endpoints at 5 credits. On Pro, 2,000 credits a month for $69 paid monthly works out to $69 ÷ 2,000 = $0.0345 a credit, so the call costs 5 × $0.0345 = $0.1725, about $0.17.
- **Step 2, DefiLlama.** Three protocol lookups at one credit each. Inside the API plan's first 1 million calls there is no extra charge. Past it, 3 calls cost 3 × ($0.60 ÷ 1,000) = $0.0018.
- **Total:** $0.1725 if the DefiLlama calls fall inside the allowance, and $0.1725 + $0.0018 = $0.1743 past it. Either way, about $0.17.

The arithmetic says where the money is: labeled data is priced per call, bulk DeFi data is close to free per call once the plan is paid. An assistant that retries or fans one question out into ten calls multiplies the first number, not the second. Ten smart-money calls are 50 credits, or 50 × $0.0345 = $1.73.

## How to use the register

1. **Start read-only.** CoinGecko's keyless server and a Dune view-only account both answer questions without the ability to change anything.
2. **Check the write tools before signing in with a work account.** Dune and Alchemy document tools that delete. The [MCP security checklist](https://lowob.com/research/mcp-security-checklist/) covers approvals and scopes.
3. **Find the meter.** Credits, compute units or calls. Ask where a cap is set before an agent runs unattended.
4. **Prefer the hosted server where there is a choice.** [Remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/) has the rule and the exceptions.

## Common questions

### Does Chainlink have an official MCP server?

None is named on the Chainlink documentation home page, checked December 14, 2026. Servers with Chainlink in the name on GitHub are published by other people, so they are left off this register.

### Which crypto MCP servers work without an account?

CoinGecko's keyless server at mcp.api.coingecko.com/mcp needs no sign-in and shares its rate limits across all users. Every other server on the register needs an account, an API key or both.

### Can a crypto data MCP server move funds?

None of the nine lists a tool that sends a transaction from a wallet. Several can change things inside the data account: Dune's server can edit and delete queries and dashboards, and Alchemy's can create and delete apps and webhooks.

## Sources

- [Dune Docs: MCP](https://docs.dune.com/api-reference/agents/mcp), accessed December 14, 2026
- [Allium Docs: MCP overview](https://docs.allium.so/ai/mcp/overview), accessed December 14, 2026
- [Alchemy Docs: Alchemy MCP server](https://www.alchemy.com/docs/alchemy-mcp-server), accessed December 14, 2026
- [CoinGecko API Docs: MCP server](https://docs.coingecko.com/docs/mcp-server), accessed December 14, 2026
- [Chainlink Documentation](https://docs.chain.link/) (home page), accessed December 14, 2026
- [DefiLlama MCP](https://defillama.com/mcp), as recorded in the **lowob** [comparison of DefiLlama, Dune, Nansen and Artemis](https://lowob.com/synapse/compare/defillama-vs-dune-vs-nansen-vs-artemis/), checked December 14, 2026
- [Nansen Docs: MCP overview](https://docs.nansen.ai/mcp/overview), as recorded in the **lowob** [Nansen review](https://lowob.com/synapse/tools/nansen/), checked December 14, 2026
- [PyPI: artemis-mcp](https://pypi.org/project/artemis-mcp/), as recorded in the **lowob** [Artemis review](https://lowob.com/synapse/tools/artemis/), checked December 14, 2026
- [Blockworks data products](https://blockworks.com/products/data) (API, MCP, datashares, Sheets), as recorded in the **lowob** [Messari review](https://lowob.com/synapse/tools/messari/), checked December 14, 2026
- **lowob** SYNAPSE: [Token Terminal review](https://lowob.com/synapse/tools/token-terminal/), pricing page checked December 14, 2026
- **lowob** RESEARCH: [Onchain data APIs AI agents can call](https://lowob.com/research/onchain-data-apis-for-ai-agents/), Allium and Alchemy prices checked November 28, 2026

The register is also a file: [download the CSV](https://lowob.com/assets/research/mcp-servers-for-crypto-and-onchain-data/crypto-mcp-servers-2026-12-14.csv). Vendor pages win where they disagree with this page.

## Next move

Pick the one question the team asks most often, find the provider on the register that answers it, and connect that single server with a read-only account for a week before adding a second.

A register lists what exists. A **lowob** SYNAPSE audit maps which data sources, assistants and connectors a team already pays for, what each can read and change, and where the meters are. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

**[Book lowob SYNAPSE →](https://lowob.com/synapse/)** Starts with a free one-hour consultation.
