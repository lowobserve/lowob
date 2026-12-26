# MCP servers for crypto and onchain data (2027): the register

Source: https://lowob.com/research/mcp-servers-for-crypto-and-onchain-data/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Distribution

> Summary: Nine crypto data providers publish an MCP server as of December 2026. A dated register of each address, sign-in method, what it can change and its cost.

**Nine crypto and onchain data providers publish their own MCP server as of December 2026: Dune, Allium, Nansen, DefiLlama, Token Terminal, Blockworks, CoinGecko, Alchemy and Artemis. Eight are hosted by the vendor, and Artemis ships a package that runs on the user's machine. Chainlink's documentation names none.**

**IN SHORT:** Connecting the server is free almost everywhere, so what sets your bill is the data plan behind it. You can sort the list with three questions, which are who hosts it, how the sign-in works, and whether it can change anything in the account. The register below answers each from the vendor's own page, with the date it was read.

This page is the register. If you want to know which provider fits which research job, with scores, read [onchain data APIs AI agents can call](https://lowob.com/research/onchain-data-apis-for-ai-agents/). For what the Model Context Protocol is, read [the MCP explainer](https://lowob.com/research/what-is-the-model-context-protocol/). This page only covers data access. It gives no view on any token, protocol or price, and it is not financial advice.

## The register

A server is listed only if the vendor publishes it themselves or names it in their own documentation. Every row was read on December 14, 2026, and Token Terminal's was updated from its docs on December 23. The Dune, Alchemy and CoinGecko prices and Nansen's credit prices come from the vendors' own pages, also read on December 23.

| Provider | Published by | Where it runs | Address | Sign-in |
| --- | --- | --- | --- | --- |
| Dune | Dune, in its docs | Hosted by Dune | api.dune.com/mcp/v1 | OAuth 2.0 with a Dune account, or an API key with Read/Write scope |
| Allium | Allium, in its docs | Hosted by Allium | mcp.allium.so | OAuth (recommended) or an API key sent as a bearer token |
| Nansen | Nansen, in its docs | Hosted by Nansen | mcp.nansen.ai | OAuth on the curated connector; API key on the full catalog |
| DefiLlama | DefiLlama, on its site | Hosted by DefiLlama | mcp.defillama.com/mcp | Browser sign-in; one MCP client per account at a time |
| Token Terminal | Token Terminal, in [its docs](https://tokenterminal.com/docs/mcp/introduction) | Hosted by Token Terminal | mcp.tokenterminal.com/mcp | OAuth 2.1 with PKCE, signed in with a Token Terminal account |
| Blockworks (Blockworks Intel) | Blockworks, on its data products page | Hosted by Blockworks | mcp.blockworks.com/mcp | Account sign-in or an API key |
| CoinGecko, keyless | CoinGecko, in its docs | Hosted by CoinGecko | mcp.api.coingecko.com/mcp | None |
| CoinGecko, Pro | CoinGecko, in its docs | Hosted by CoinGecko | mcp.pro-api.coingecko.com/mcp | CoinGecko API key, entered in the browser on first connection |
| CoinGecko, local | CoinGecko, as an npm package | The user's machine | Package @coingecko/coingecko-mcp | Demo or Pro API key in an environment variable |
| Alchemy | Alchemy, in its docs | Hosted by Alchemy | mcp.alchemy.com/mcp | OAuth 2.1 with PKCE, signed in with an Alchemy account |
| Artemis | Artemis's maintainers, on PyPI | The user's machine | Package artemis-mcp, version 0.1.7 (April 21, 2026) | Artemis API key plus a Snowflake login |

Not on the register:

- **Chainlink.** The Chainlink documentation home page names no MCP server (read December 14, 2026). Servers on GitHub that carry the Chainlink name are published by third parties.
- **Arkham.** Its API docs list an MCP Server add-on but give no hosted address, and an April 2026 Arkham guide shows how to build a local server that uses your own key, so there's no address to put in the table. The [Arkham review](https://lowob.com/synapse/tools/arkham/) covers that and its pay-per-request access for agents.

## What each server exposes, and what it can change

A data server that only answers questions is a small risk. One that can edit or delete saved work is a bigger one, and you'll see which is which in the tool list.

| Provider | What an assistant can read | What it can change |
| --- | --- | --- |
| Dune | Tables, saved queries, results, dashboards, usage. 49 tools in all | Create and run SQL, build dashboards, and update, archive or delete queries, visualizations, schedules and materialized views. View-only free accounts get the read tools only |
| Allium | Docs, schemas, saved queries, dashboards and a realtime set: prices, balances, transactions, positions, PnL | Build and share dashboards. Toolsets can be switched on one at a time |
| Nansen | Wallet labels, smart-money flows, wallet profiles, token analytics | Not published in the pages read |
| DefiLlama | TVL, fees, revenue, stablecoin and other DeFi data from the API plan | Not published in the pages read |
| Token Terminal | Protocol financials and metrics, through a single `research` tool that answers questions about projects, chains and assets | Not published in the pages read |
| Blockworks | Prices and market data; Blockworks cites 40,000+ assets across 300+ exchanges for its API | Not published in the pages read |
| CoinGecko | Prices, market data and onchain pool data; the Pro server carries the full tool set | Nothing listed |
| Alchemy | Chain reads, token and NFT data, prices, traces, simulations, Solana queries. The page lists 166 tools and describes 168 | Create, update and delete apps, webhooks and gas policies; request testnet funds. No tool that broadcasts a transaction is listed |
| Artemis | Artemis API data through Claude Desktop | Not published |

Two details from the docs are easy to miss. Dune rejects an API key with Read scope on its MCP server and only takes a Read/Write key or an OAuth sign-in, so if you want read-only there, you need a view-only account because a narrower key won't work. And Allium's older address, mcp-oauth.allium.so, is marked deprecated in its docs with a stop date of October 31, 2026, so any client still pointing at it needs the new one.

## What each one costs

None of the providers on the register charges a separate fee for the MCP server in the pages read. What you pay for is the data plan.

| Provider | Plan needed for MCP | Published price | What a tool call draws on | Checked |
| --- | --- | --- | --- | --- |
| Dune | A trial or paid plan to run queries; view-only accounts can read | Plans are now Analyst, Team, Business and Enterprise; dollar prices and credit allowances: Not published in the pricing page text | Credits of the signed-in team; a usage tool reports spend | Dec 14 and 23, 2026 |
| Allium | Not published | No public price list | Explorer Units for SQL; 20 to 60 Developer Units per realtime call | Nov 28, 2026 |
| Nansen | Free or Pro | Free $0 with 100 one-time trial credits, then a daily top-up to 10; Pro $49 a month billed annually or $69 monthly, 2,000 credits; extra credits $1 per 1,000, $10 minimum | 0 to 400 API credits a call | Dec 14 and 23, 2026 |
| DefiLlama | API plan | Base price: Not published. 1 million calls a month, then $0.60 per 1,000 | One credit per query | Dec 13 and 14, 2026 |
| Token Terminal | Any plan, including Free | Free $0, with limited use of the tool; Pro $350 a month | Plan limits; amounts not published | Dec 14 and 23, 2026 |
| Blockworks | Not published | Not published | Not published | Dec 14, 2026 |
| CoinGecko | None for keyless; an API plan for Pro | Keyless $0. Paid API plans start at $35 a month, or $29 billed yearly, for 100,000 credits | Shared limits on keyless; plan call credits on Pro | Dec 14 and 23, 2026 |
| Alchemy | An Alchemy account | Free tier 30 million compute units a month; pay as you go $0.50 per 1 million compute units for the first 300 million a month, then $0.45 | Not stated on the MCP page | Nov 28 and Dec 23, 2026 |
| Artemis | Artemis API key and Snowflake | Not published | Not published | Dec 14, 2026 |

There are also two ownership changes that affect a buying decision. Blockworks bought Messari in June 2026 and runs its data as Blockworks Intel, and Token Terminal agreed in December 2026 to buy Artemis's crypto data business. Both are covered in the [Messari](https://lowob.com/synapse/tools/messari/) and [Artemis](https://lowob.com/synapse/tools/artemis/) reviews. No closing date was given for the Artemis deal, and its crypto data customers are reported to be moving to Token Terminal, so if your team is wiring an agent to Artemis's package today, ask how long it will be supported.

## A worked example: what one research question costs

The question is illustrative, but the published prices are real. An analyst asks an assistant which wallets labeled as smart money were net buyers on one chain last week, then asks for the DeFi protocols those wallets used most.

- **Step 1, Nansen.** One smart-money flow call. Nansen's credit guide prices most smart-money endpoints at 5 credits. On Pro, 2,000 credits a month for $69 paid monthly works out to $69 ÷ 2,000 = $0.0345 a credit, so the call costs 5 × $0.0345 = $0.1725, about $0.17.
- **Step 2, DefiLlama.** Three protocol lookups at one credit each. Inside the API plan's first 1 million calls there is no extra charge. Past it, 3 calls cost 3 × ($0.60 ÷ 1,000) = $0.0018.
- **Total:** $0.1725 if the DefiLlama calls fall inside the allowance, and $0.1725 + $0.0018 = $0.1743 past it. Either way, about $0.17.

The arithmetic shows you where the money goes. Labeled data is priced per call, while bulk DeFi data is close to free per call once you've paid for the plan. So if an assistant retries or fans one question out into ten calls, it's the first number that multiplies and not the second. On Pro, ten smart-money calls are 50 credits, or 50 × $0.0345 = $1.73.

There are cheaper ways to buy that same Nansen call, though. Extra credits cost $1 per 1,000, so 5 of them come to $0.005, and an agent that pays Nansen's API per call in USDC, with no account, pays $0.05. The $0.17 looks high because it spreads the whole $69 subscription over 2,000 credits, which is 400 smart-money calls a month. So if the data is all you need, price it on bought credits first, and pay for Pro when your team will use the app and its labels too. The comparison of [onchain data APIs](https://lowob.com/research/onchain-data-apis-for-ai-agents/) works through when credits beat paying per call.

## How to use the register

1. **Start read-only.** A Dune view-only account only gets the read tools, and CoinGecko's docs list nothing its keyless server can change.
2. **Check the write tools before signing in with a work account.** Dune and Alchemy document tools that delete. For approvals and scopes, see the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/).
3. **Find the meter.** It might be credits, compute units or calls. Ask where you can set a cap before an agent runs unattended.
4. **Prefer the hosted server where there is a choice.** You'll find the rule and the exceptions in [Remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/).

## Common questions

### Does Chainlink have an official MCP server?

The Chainlink documentation home page doesn't name one, as checked on December 14, 2026. Other people publish the servers on GitHub with Chainlink in the name, so they're left off this register.

### Which crypto MCP servers work without an account?

CoinGecko's keyless server at mcp.api.coingecko.com/mcp needs no sign-in and shares its rate limits across all users. Every other server on the register needs an account, an API key or both.

### Can a crypto data MCP server move funds?

No tool that sends a wallet transaction appears in the pages read, but several servers didn't publish a full tool list, so check before you connect. Several can also change things inside the data account. Dune's server can edit and delete queries and dashboards, and Alchemy's can create and delete apps and webhooks.

## Next move

Pick the question your team asks most often, find the provider on the register that answers it, and connect just that server with a read-only account for a week before you add a second.

A register lists what exists. A **lowob** SYNAPSE audit maps which data sources, assistants and connectors a team already pays for, what each can read and change, and where the meters are. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

Starts with a free one-hour consultation.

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
- **lowob** RESEARCH: [Onchain data APIs AI agents can call](https://lowob.com/research/onchain-data-apis-for-ai-agents/), Allium prices checked November 28, 2026 and Alchemy, CoinGecko and Nansen prices December 23, 2026

[Token Terminal Docs: MCP introduction](https://tokenterminal.com/docs/mcp/introduction), accessed December 23, 2026

The register is also a file, with the date each row was checked: [download the CSV](https://lowob.com/assets/research/mcp-servers-for-crypto-and-onchain-data/crypto-mcp-servers-2026-12-14.csv). Vendor pages win where they disagree with this page.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). MCP servers for crypto and onchain data (2027): the register. **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/mcp-servers-for-crypto-and-onchain-data/](https://lowob.com/research/mcp-servers-for-crypto-and-onchain-data/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
