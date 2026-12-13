---
title: What Is Hyperliquid? How the $16.8B Perp DEX Works, HIP-3 Markets, Revenue
  and Risks (2026)
seoTitle: What Is Hyperliquid? Perp DEX, HIP-3 and HYPE Explained
slug: hyperliquid-explained
description: Hyperliquid held a record $16.8B in open interest at end Q3 2026. How
  the perp DEX works, what HIP-3 markets are, where revenue goes and the risks.
pillar: Distribution
type: explainer
primary_query: what is hyperliquid
author: Chris Wells
status: published
dataAsOf: '2026-11-29'
nextReview: 2027-02
related:
- /research/crypto-market-structure-2027/
- /research/stablecoins-2027-genius-act/
- /research/onchain-data-apis-for-ai-agents/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# What Is Hyperliquid? How the $16.8B Perp DEX Works, HIP-3 Markets, Revenue and Risks (Updated for 2027)

*Updated 29 November 2026 · Next review: February 2027 · By Chris Wells*

**IN SHORT:** Hyperliquid is a blockchain built for one job: running an order book for perpetual futures ("perps," futures contracts with no expiry date). It ended Q3 2026 with a record $16.8 billion in open positions, more than Bybit, Kraken or OKX. Since late 2025 outside teams can list their own markets on it (HIP-3), which is why people now trade stock, gold and oil perps there 24/7. The risks are real: a small validator set, discretionary interventions in past crises, and a token whose value depends on trading fees.

This is not investment or legal advice.

## Key facts

| Fact | As of | Source |
|---|---|---|
| Hyperliquid held a record $16.8B in open interest at the end of Q3 2026, up nearly 80% from end-June | Nov 2026 | [The Block](https://theblock.co/news/markets/2026-11-13-hyperliquid-leapfrogs-bybit-kraken-okx-open-interest-q3-positions-grow-440053) |
| Q3 2026 protocol revenue was nearly $191M, up 21.7% on Q2 but 36.5% below Q3 2025 | Nov 2026 | [The Block](https://theblock.co/news/markets/2026-11-13-hyperliquid-leapfrogs-bybit-kraken-okx-open-interest-q3-positions-grow-440053) |
| Average daily traders hit a record 65,161 in Q3 2026 | Nov 2026 | [The Block](https://theblock.co/news/markets/2026-11-13-hyperliquid-leapfrogs-bybit-kraken-okx-open-interest-q3-positions-grow-440053) |
| HIP-3 launched on mainnet 13 October 2025; each deployer stakes 500,000 HYPE for at least 183 days | Oct 2026 | [CoinPerps](https://www.coinperps.com/learn/hyperliquid-hip-3-statistics) |
| HIP-3 markets peaked at 51.3% of Hyperliquid perp volume in July 2026 ($115.1B) | Oct 2026 | [CoinPerps](https://www.coinperps.com/learn/hyperliquid-hip-3-statistics) |
| Base perp fees are 0.045% taker and 0.015% maker | Nov 2026 | [Hyperliquid docs](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees) |
| One deployer, trade.xyz, carried 97.2% of HIP-3 volume in the 30 days to 20 October 2026 | Oct 2026 | [CoinPerps](https://www.coinperps.com/learn/hyperliquid-hip-3-statistics) |

## What is Hyperliquid, in plain words?

Most crypto exchanges are companies. You send them money, they keep a private ledger, and you trust them. Hyperliquid puts the ledger and the order book on its own public blockchain. Every order, cancel and liquidation is a transaction that anyone can inspect.

That design matters because perps are the biggest product in crypto trading. A perp lets you bet on a price going up or down with borrowed money ("leverage"), without an expiry date. Centralized exchanges like Binance and Bybit dominated perps for years. Hyperliquid was the first decentralized exchange (DEX) fast enough to feel similar to them, and traders moved.

The scale is now comparable to the big centralized venues. In Q3 2026, native perp volume rose from $109.5 billion in July to more than $188 billion in September, and Hyperliquid's share of open interest across itself and eight major exchanges rose to 11.7% from 9.6% ([The Block](https://theblock.co/news/markets/2026-11-13-hyperliquid-leapfrogs-bybit-kraken-okx-open-interest-q3-positions-grow-440053)).

If you already know this: the chain has two parts. HyperCore is the native order book and clearinghouse; HyperEVM is a general smart-contract layer that can read from it. Most volume still runs through HyperCore.

## How does trading on Hyperliquid work?

1. **You deposit USDC** (a dollar stablecoin) from another chain into your Hyperliquid account. There is no sign-up form in the usual sense; your wallet is your account.
2. **You place orders** on a central limit order book, the same model a stock exchange uses. Makers post resting orders; takers hit them.
3. **Your position is marked to an oracle price** (an external price feed), and if your losses eat your margin you are liquidated.
4. **Liquidations and market-making are backstopped by HLP**, a community vault that anyone can deposit into. HLP earns from market-making and liquidations, and takes losses when those go wrong.

### What does it cost?

Fees are tiered by your 14-day volume. At the base tier you pay 0.045% as a taker and 0.015% as a maker on perps; above $7 billion in 14-day volume, taker fees fall to 0.024% and maker fees to zero ([Hyperliquid docs](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees)).

**Worked example.** You open a $10,000 BTC perp position with a market order and close it the same way. Taker fee each way: $10,000 × 0.045% = $4.50. Round trip: $9.00, before funding payments (the periodic charge that keeps perp prices close to spot). If you used limit orders that rested on the book both times, you would pay $1.50 each way, $3.00 in total. A trader doing $5 million a fortnight drops to 0.040% taker, so the same round trip costs $8.00.

| Tier | 14-day volume | Perp taker | Perp maker |
|---|---|---|---|
| 0 | Base | 0.045% | 0.015% |
| 1 | Over $5M | 0.040% | 0.012% |
| 3 | Over $100M | 0.030% | 0.004% |
| 6 | Over $7B | 0.024% | 0.000% |

Source: [Hyperliquid docs](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees), November 2026.

## What are HIP-3 markets?

HIP-3 is the upgrade that lets outside teams ("deployers") launch their own perp markets on Hyperliquid's order book. It went live on 13 October 2025. A deployer must stake 500,000 HYPE for at least 183 days, and validators can slash that stake if the deployer runs a faulty price feed or market ([CoinPerps](https://www.coinperps.com/learn/hyperliquid-hip-3-statistics)).

Deployers set their own fee share and can keep up to 50% of fees generated by their markets ([Hyperliquid docs](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees)). A "growth mode" cuts protocol fees by at least 90% on new non-crypto markets, taking the all-in taker rate to roughly 0.0045% to 0.009%.

The result was a market for things crypto exchanges did not list before: stock indices, single stocks, gold, oil, FX and even pre-IPO companies. These trade around the clock, including weekends when the underlying exchanges are shut.

![HIP-3 markets as a share of Hyperliquid perp volume by month: Oct 2025 0.2%, Nov 1.7%, Dec 4.7%, Jan 2026 11.7%, Feb 19.6%, Mar 32.0%, Apr 34.8%, May 31.4%, Jun 32.1%, Jul 51.3%, Aug 35.4%, Sep 24.5%.](/assets/research/charts/hyperliquid-explained-1.svg)
*Chart: **lowob** RESEARCH. Source: [CoinPerps HIP-3 statistics](https://www.coinperps.com/learn/hyperliquid-hip-3-statistics).*

A few numbers show how fast it moved. Cumulative HIP-3 volume reached about $665 billion by 20 October 2026. The record day was 29 July 2026, at $9.16 billion, 67.6% of Hyperliquid's perp volume. A SpaceX pre-IPO perp traded $1.4 billion on 12 June 2026 ([CoinPerps](https://www.coinperps.com/learn/hyperliquid-hip-3-statistics)). In Q3, stock-linked perps overtook commodities as the largest HIP-3 asset class, with volume up 161% to $153.8 billion ([The Block](https://theblock.co/news/markets/2026-11-13-hyperliquid-leapfrogs-bybit-kraken-okx-open-interest-q3-positions-grow-440053)).

Our view: HIP-3 matters more than the crypto perps. It's the first venue where a global retail audience can take leveraged positions on US stocks at 3am on a Sunday. That is a distribution shift, and regulators will notice it.

## How does Hyperliquid make money, and what is HYPE?

HYPE is Hyperliquid's token. It is used for staking (validators and HIP-3 deployers must stake it), for fee discounts, and it is the asset the protocol buys with its revenue.

Trading fees flow mostly to the Assistance Fund, which converts them into HYPE. The docs say HYPE in the Assistance Fund is burned, removing it from supply ([Hyperliquid docs](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees)). About 97% of trading fees go to the Assistance Fund, per [CoinPaprika](https://coinpaprika.com/news/hype-revenue-keeps-falling-hyperliquid/). So HYPE behaves a bit like a share in an exchange that spends almost all its profit on buybacks.

Revenue tells a less happy story than volume.

| Period | Protocol revenue | Source |
|---|---|---|
| Q3 2025 (peak) | ~$357M | [CoinPaprika](https://coinpaprika.com/news/hype-revenue-keeps-falling-hyperliquid/) |
| Q2 2026 | ~$202M | [CoinPaprika](https://coinpaprika.com/news/hype-revenue-keeps-falling-hyperliquid/) |
| Q3 2026 | ~$191M | [The Block](https://theblock.co/news/markets/2026-11-13-hyperliquid-leapfrogs-bybit-kraken-okx-open-interest-q3-positions-grow-440053) |
| 2026 to 15 Sep | $429M, top among non-stablecoin protocols | [crypto.news](https://crypto.news/hyperliquid-posts-strong-429m-revenue-leads-2026/) |

Note the sources disagree slightly on Q2 to Q3 direction: The Block reports Q3 up 21.7% quarter on quarter, while CoinPaprika's Q2 figure (about $202 million) is higher than The Block's Q3 number. They likely define revenue differently. Treat both as approximate.

Revenue is falling while volume rises for two reasons. HIP-3 fees are shared with deployers, and growth-mode markets pay at least 90% less. In H1 2026 HIP-3 carried about 27% of volume but generated 11.2% of gross fees ([CoinPerps, citing 21Shares](https://www.coinperps.com/learn/hyperliquid-hip-3-statistics)). And cost of revenue rose from under 6% of gross revenue in Q2 2025 to 18% a year later ([CoinPaprika](https://coinpaprika.com/news/hype-revenue-keeps-falling-hyperliquid/)).

## What are the risks?

**1. Validator concentration and discretion.** In March 2025 a trader used the low-cap token JELLYJELLY to push a large losing position onto HLP. Validators delisted the market and settled positions at a chosen price ([The Block](https://www.theblock.co/news/defi/2025-03-26-hyperliquid-delists-jellyjelly-memecoin-amid-whale-manipulation-fiasco-348314)). Blockworks called this a "validator put" and noted that more than half the stake then sat with five Hyper Foundation validators ([Blockworks](https://blockworks.co/news/hyperliquid-decentralization-validator-put)). So the rules can change mid-crisis.

**2. Deployer concentration.** HIP-3 is permissionless in theory, but trade.xyz carried 97.2% of HIP-3 volume in the 30 days to 20 October 2026. Ten deployers have registered; four are live ([CoinPerps](https://www.coinperps.com/learn/hyperliquid-hip-3-statistics)).

**3. Order-flow priority.** A Wintermute-linked wallet won 76% of auctions for the top-priority data slot over one month, per analysis cited by Bloomberg ([The Block](https://theblock.co/news/markets/2026-11-13-hyperliquid-leapfrogs-bybit-kraken-okx-open-interest-q3-positions-grow-440053)). Sophisticated firms get structural speed advantages.

**4. Regulatory exposure.** Offering leveraged US stock exposure to anyone with a wallet sits outside most securities and derivatives rules. Nothing in our sources shows a US enforcement action against Hyperliquid, but the SEC's 2026 work on tokenized stocks (see [crypto market structure 2027](/research/crypto-market-structure-2027/)) points in this direction.

**5. Leverage itself.** Most retail losses on perps come from liquidation. The venue is rarely the cause.

## What we'd do

1. **If you trade:** size positions so a 20% move doesn't liquidate you, and use limit orders, which cut your fee by two-thirds at the base tier.
2. **If you deposit in HLP:** read it as a market-making fund with tail risk. It's no savings account.
3. **If you build a product:** look at builder codes and HIP-3 as distribution, but model the 500,000 HYPE stake and the 183-day lock as real capital cost.
4. **If you run a regulated business:** don't route customers there without legal review of the derivatives and securities angle in each country.
5. **Re-check revenue quarterly.** Volume headlines and fee revenue have diverged since HIP-3 launched.

## Common questions

**What is Hyperliquid?**
Hyperliquid is a blockchain built to run a fully on-chain order book for perpetual futures and spot trading. It is the largest perp DEX and held $16.8 billion in open interest at the end of Q3 2026.

**What is HIP-3 on Hyperliquid?**
HIP-3 lets outside teams launch their own perp markets on Hyperliquid by staking 500,000 HYPE. It is how stock, index, gold and oil perps arrived on the exchange, starting 13 October 2025.

**How much are Hyperliquid fees?**
At the base tier, perps cost 0.045% for takers and 0.015% for makers. Fees fall with volume, to 0.024% taker and 0% maker above $7 billion in 14-day volume.

**How does Hyperliquid make money?**
It charges trading fees. Most fees go to the Assistance Fund, which buys HYPE and burns it. Q3 2026 protocol revenue was about $191 million.

**Can I trade stocks on Hyperliquid?**
You can trade perpetual futures that track stocks and indices through HIP-3 markets, 24/7. You do not own the shares, and availability depends on your country's rules.

**Is Hyperliquid safe?**
It is the largest perp DEX, but it has a concentrated validator set and has intervened in markets during crises, like the JELLYJELLY delisting in March 2025. Leverage is the bigger risk for most users.

**Is Hyperliquid decentralized?**
Partly. Trades settle on a public chain, but a small group of validators controls governance outcomes and more than half the stake sat with Foundation validators in 2025.

## Next move

Before you touch HIP-3 markets, open the fee docs and work out your own round-trip cost on a $10,000 position at your tier. If you can't say what it costs, you're not ready to size it.

## Changelog

- **29 Nov 2026:** First published with Q3 2026 open interest, revenue, HIP-3 volume data and fee tiers.
- **Next review, Feb 2027:** update with Q4 2026 revenue, HIP-3 deployer count and any US regulatory action.

## Sources

- [The Block: Hyperliquid leapfrogs Bybit, Kraken and OKX in open interest (13 Nov 2026)](https://theblock.co/news/markets/2026-11-13-hyperliquid-leapfrogs-bybit-kraken-okx-open-interest-q3-positions-grow-440053)
- [CoinPerps: HIP-3 statistics on Hyperliquid](https://www.coinperps.com/learn/hyperliquid-hip-3-statistics)
- [Hyperliquid docs: Fees](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees)
- [CoinPaprika: HYPE revenue keeps falling even as trading hits records](https://coinpaprika.com/news/hype-revenue-keeps-falling-hyperliquid/)
- [crypto.news: Hyperliquid posts $429M revenue, leads 2026](https://crypto.news/hyperliquid-posts-strong-429m-revenue-leads-2026/)
- [The Block: Hyperliquid delists JELLYJELLY (26 Mar 2025)](https://www.theblock.co/news/defi/2025-03-26-hyperliquid-delists-jellyjelly-memecoin-amid-whale-manipulation-fiasco-348314)
- [Blockworks: A perp too far, Hyperliquid's validator put](https://blockworks.co/news/hyperliquid-decentralization-validator-put)
- [The Block: HIP-3 markets surge to nearly 50% of perp volume](https://www.theblock.co/news/defi/2026-07-13-hyperliquid-hip-3-markets-surge-50-perp-volume-onchain-stock-trading-grows-408064)
