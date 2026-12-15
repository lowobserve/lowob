# Arkham (Arkham Intelligence) Review (2027)

Source: https://lowob.com/synapse/tools/arkham/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: Entity intelligence and wallet tracking.

**Verdict:** Arkham suits investigators and analysts who follow named entities and wallets and want a free place to start. Teams putting Arkham data into their own product should get API terms and pricing in writing first, because subscription prices are not published.

**lowob take:** Free to use and strong for following entities; verify attributions, and get API pricing in writing.

## Key facts

| | |
|---|---|
| Category | [Entity intelligence and wallet tracking](https://lowob.com/synapse/stack/onchain-analytics-and-research/) |
| **lowob** verdict | Not a pick: subscription pricing is unpublished, so the cost can't be capped in advance |
| Best for | Investigators, analysts and funds tracing where funds from a known entity went. |
| Pricing | Free account; Enterprise priced per team on request with a 14-day trial; API usage-based on request; x402 pay per request at $0.20 per credit. Checked Dec 14, 2026. |
| What sets the bill | Free account; Enterprise quoted per team; x402 requests at $0.20 a credit |
| Watch out for | Some labels are predictions. Per-row API endpoints get expensive at the default row limit. |
| Notes | Free tier, x402, MCP (self-built, per Arkham's guide) |
| Website | arkm.com |
| Last reviewed | Dec 14, 2026 |

## Arkham pricing in 2027

Arkham publishes no dollar prices for its subscription tiers. Its homepage and API docs were checked on December 14, 2026. The only published per-unit price is for x402 pay-per-request.

| Plan | Price | Billing | What it includes |
|---|---|---|---|
| Free account | $0 | Not applicable | Explorer pages, block explorer, tags, predicted labels, the Visualizer, prediction markets; a limited number of email and Telegram alerts |
| Enterprise | Pricing on request | Per team | Professional tools; 14-day free trial |
| API | Pricing on request | Usage-based, pay-as-you-go available | Trial of 100,000 credits for individuals or 1,000,000 for organizations; subscription tiers include credits, then overage |
| x402 pay per request | $0.20 per credit | Per request, USDC on Base or Solana | No account or API key; about 90 read endpoints; failed requests not charged |

**Free option:** Free account: explorer, block explorer, tags, predicted labels, Visualizer, prediction markets and limited alerts.

**Worked cost:** Not published for subscriptions. Enterprise is priced per team, so ask for a quote at your user count and term. Agent traffic over x402 is the one published unit: $0.20 a credit.

**Minimum:** None published. When an API trial reaches its cap, access pauses until you upgrade.

**Costs to watch:** On subscription tiers, overage has no ceiling unless you set a spending limit. Credit weights vary: an address lookup is 1 credit, top tokens 10, risk paths 20, counterparties 50 a call, and transfers 2 per row. Over x402 a per-row endpoint is priced on the limit you request (20 rows by default), so one transfers call costs 2 × 20 × $0.20 = $8.00, and one counterparties call costs 50 × $0.20 = $10.00.

**Who it fits:** Fits investigators and analysts who follow named entities and want a free starting point; teams putting Arkham data into their own product should get API terms and pricing in writing first.

## What Arkham is

Arkham Intelligence runs an onchain intelligence platform built around entities: it groups addresses it attributes to the same exchange, fund, company or person, and shows their balances, transfers and counterparties. The free platform covers explorer pages, tags, predicted labels, the Visualizer graph, alerts and prediction-market analytics.

Its homepage says the Arkham Intel API "serves the same labels, entities, transfers and balances as the platform." API access is by application at arkm.com/api, with free trials. Arkham also offers x402 pay-per-request for agents, priced at the API's credit weights times $0.20, paid in USDC on Base or Solana, with no account. An April 29, 2026 Arkham guide shows Claude Desktop building a local Python MCP server that calls the API with your key, and the API docs list an MCP Server add-on.

On trading: in February 2026 CoinDesk reported that Arkham's centralized exchange would close, and Arkham's CEO told Cointelegraph it was moving to a decentralized model instead (reported). Arkham's homepage now lists DEX trading and does not describe a centralized exchange. None of that changes the data product, but confirm which Arkham entity you contract with.

## Privacy and labeling: what is on the record

Arkham's business is attribution, so its privacy debate is part of the buying decision. These points come from Arkham's own pages and contemporaneous reporting.

- **The Intel Exchange.** In July 2023 Arkham launched the Intel Exchange, a marketplace where bounties paid in its ARKM token reward people for identifying who controls an address. Crypto commentators labeled it "snitch-to-earn" and "dox-to-earn" ([Cointelegraph](https://cointelegraph.com/news/arkham-ceo-defends-controversial-info-sharing-marketplace), [Decrypt](https://decrypt.co/148410/public-good-panopticon-arkhams-dox-to-earn-marketplace-cuts-heart-crypto)).
- **Arkham's response.** CEO Miguel Morel said the focus was trading firms, exchanges and institutions, telling The Block: "It will not be small individual private wallets" ([The Block](https://www.theblock.co/post/238929/arkham-ceo-faces-pushback-over-new-platform-as-debate-over-anonymity-rages)). He told Decrypt that Arkham has never sold user data.
- **Published rules.** Arkham's guidelines, dated July 14, 2023, accept only intel "in the public interest" from publicly verifiable sources. They ban personal details such as physical addresses, phone numbers and ID numbers, and limit attributions of individuals to a name or pseudonym ([Arkham](https://arkm.com/announcements/guidelines-for-the-arkham-intel-exchange)).
- **User data.** In July 2023 Arkham's referral links appeared to expose some users' email addresses (reported by [The Block](https://www.theblock.co/post/238929/arkham-ceo-faces-pushback-over-new-platform-as-debate-over-anonymity-rages) and [Cointelegraph](https://cointelegraph.com/news/arkham-ceo-defends-controversial-info-sharing-marketplace)).
- **Label confidence.** Arkham's own free tier lists "predicted labels." An attribution, from Arkham or any vendor, is an inference, not a confirmed identity.

What that means in practice: use Arkham attributions as leads, confirm them against transaction history, and get legal advice before publishing an attribution that names an individual.

## Where it sits in **lowob**'s picks

Arkham is not a pick. Dune is the top pick for onchain analytics and DefiLlama the best value, in [**lowob** top picks for 2027: web3](https://lowob.com/research/lowob-top-picks-2027-web3/), which lists Nansen and Arkham as the alternatives for following wallets and entities. Arkham's free platform is generous and it now offers pay-per-request for agents. On the pick test it falls short on "a cost you can cap": subscription pricing is unpublished and overage has no ceiling unless you set one.

## Alternatives to Arkham

- [Nansen](https://lowob.com/synapse/tools/nansen/): Best for wallet labels and smart-money tracking, with Pro at $49 a month billed annually and a hosted MCP server.
- [Dune](https://lowob.com/synapse/tools/dune/): top pick for onchain analytics. Crypto teams that want their own onchain metrics in SQL.
- [DefiLlama](https://lowob.com/synapse/tools/defillama/): best value for free DeFi data.
- [Token Terminal](https://lowob.com/synapse/tools/token-terminal/): Best for protocol revenue and financial metrics.
- [Messari (now Blockworks Intel)](https://lowob.com/synapse/tools/messari/): Best for institutional crypto research, now part of Blockworks.
- [Artemis](https://lowob.com/synapse/tools/artemis/): Best for theses across stocks and crypto. Its crypto data business is moving to Token Terminal.

See every option in [onchain analytics and research](https://lowob.com/synapse/stack/onchain-analytics-and-research/), or compare four of them in [Onchain data tools compared](https://lowob.com/synapse/compare/defillama-vs-dune-vs-nansen-vs-artemis/).

## Where **lowob** RESEARCH covers Arkham

- [**lowob** top picks for 2027: web3 marketing and growth](https://lowob.com/research/lowob-top-picks-2027-web3/)
- [What Are Agent Payment Protocols? x402, AP2 and Others Explained](https://lowob.com/research/what-are-agent-payment-protocols/), on the x402 standard Arkham's pay-per-request uses

## Common questions

**Is Arkham free?** The platform is. A free account includes explorer pages, the block explorer, tags, predicted labels, the Visualizer and prediction markets, with a limited number of alerts. Enterprise and API plans are priced on request.

**How much does the Arkham API cost?** Arkham says API plans are usage-based and tailored to each team, with pay-as-you-go available. Its x402 pay-per-request option charges $0.20 per credit in USDC, with no account. Checked December 14, 2026.

**Does Arkham have an MCP server?** Arkham's API docs list an MCP Server add-on, and an April 2026 Arkham guide shows Claude building a local MCP server that calls the API with your key. Arkham does not list a hosted MCP address.

**Why is Arkham controversial?** In July 2023 it launched the Intel Exchange, a marketplace paying ARKM tokens for wallet attributions. Critics called it 'dox-to-earn.' Arkham said it targets institutions and published rules banning personal details.

**Can you rely on Arkham's labels?** Use them as leads. Arkham itself calls some of them predicted labels. Confirm an attribution against the transaction history before acting on it or publishing it.

## Sources

- [Arkham official site](https://arkm.com) (checked December 14, 2026)
- [Arkham API docs: Credit pricing](https://arkm.com/api/docs/usage/credit-pricing) (checked December 14, 2026)
- [Arkham: x402 pay-per-request for agents](https://arkm.com/llms/guides/x402-pay-per-request-for-agents.md) (checked December 14, 2026)
- [Arkham API docs](https://arkm.com/api/docs)
- [Arkham: How to use the Arkham API with AI agents](https://arkm.com/announcements/how-to-use-the-arkham-api-with-ai-agents) (April 29, 2026)
- [Arkham: Guidelines for the Arkham Intel Exchange](https://arkm.com/announcements/guidelines-for-the-arkham-intel-exchange) (July 14, 2023)
- [Cointelegraph: Arkham CEO defends controversial info-sharing marketplace](https://cointelegraph.com/news/arkham-ceo-defends-controversial-info-sharing-marketplace) (July 12, 2023)
- [The Block: Arkham CEO faces pushback over new platform](https://www.theblock.co/post/238929/arkham-ceo-faces-pushback-over-new-platform-as-debate-over-anonymity-rages) (July 11, 2023)
- [Decrypt: Public good or panopticon?](https://decrypt.co/148410/public-good-panopticon-arkhams-dox-to-earn-marketplace-cuts-heart-crypto) (July 13, 2023)
- [Invezz, citing CoinDesk: Arkham Exchange to shut down](https://invezz.com/news/2026/02/11/arkham-exchange-to-shut-down-as-crypto-trading-volumes-lag-rivals-report/) (February 11, 2026)
- [AOL Finance, citing Cointelegraph: Arkham denies shutdown](https://www.aol.com/finance/popular-crypto-exchange-denies-shutdown-135756711.html) (February 11, 2026)
- [**lowob** top picks for 2027: web3](https://lowob.com/research/lowob-top-picks-2027-web3/)

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Arkham (Arkham Intelligence) also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools). [Suggest a tool for review](https://lowob.com/contact/?offer=review&source=synapse-directory). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-arkham) Starting from $1,000, set by scope on a free one-hour consultation.
