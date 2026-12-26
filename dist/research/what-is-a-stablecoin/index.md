# What Is a Stablecoin? How They Work and Who Issues Them

Source: https://lowob.com/research/what-is-a-stablecoin/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Revenue

> Summary: A stablecoin is a token built to hold a fixed value, usually $1, backed by reserves. How they work, the main types, the rules by country, the economics.

**A stablecoin is a digital token designed to hold a fixed value, usually one US dollar. Most do it by keeping reserves of cash and short-term government debt and promising to swap each token back at par.** It moves on blockchains like other crypto but isn't meant to rise in value. Laws in the US, EU and Hong Kong, and a draft in Korea, now set who may issue one.

**IN SHORT:** A stablecoin is a dollar (or euro, or won) that lives on a blockchain. The issuer earns interest on the reserves, while holders get speed and programmability but no yield. In 2026 the game moved from "can you launch one" to "are you licensed to, and who distributes it for you."

## Key facts

|  |  |
| --- | --- |
| Total stablecoin supply | $288.9 billion, November 16, 2026 (DefiLlama via StablecoinInsider) |
| Largest coin | Tether USDT, about $175 billion, 60.7% share (November 16, 2026) |
| Second largest | Circle USDC, $73.9 billion at September 30, 2026 (Circle Q3 2026) |
| Tether reserves | $191.45 billion, including $122.84 billion in T-bills (BDO attestation, September 30, 2026) |
| Circle reserve return rate | 3.5% in Q3 2026, down 61 basis points year over year |
| US law | GENIUS Act, signed July 18, 2025; takes effect January 18, 2027 |
| EU law | MiCA rules for stablecoins apply since June 30, 2024 |
| Hong Kong | Stablecoins Ordinance in force August 1, 2025; first two licenses granted April 10, 2026 |
| South Korea | Digital Asset Basic Act, draft published by the FSC November 24, 2026; not yet law |

## How does a stablecoin work?

A stablecoin works like a warehouse receipt for dollars. You send $1 million to the issuer, which mints 1 million tokens to your wallet and puts your $1 million into reserves, mostly Treasury bills and cash. When you want out, you send the tokens back, and the issuer burns them and wires you $1 million.

![How a fiat-backed stablecoin works: a user sends dollars to the issuer, the issuer mints tokens and buys Treasury bills, the reserves earn interest, and that income is split between the issuer and the distributors who hold or move the coins. Redemption runs the loop in reverse.](https://lowob.com/research/what-is-a-stablecoin/lowob-stablecoin-money-loop.svg)

The peg holds because of that redemption promise. If the token trades at $0.99 on an exchange, a trader with redemption access buys it there and redeems it for $1, and that trade pushes the price back up. So the peg is only as good as two things, which are the reserves being real and redemption actually being open when people want it.

Between mint and redeem, the token moves freely, whether that's across borders in minutes, into a trading account or inside an app as programmable money. The holder gets a fast, always-on dollar and the issuer keeps the interest.

**If you already know this:** most retail holders never redeem with the issuer directly, and they sell on an exchange instead. Direct redemption is usually limited to onboarded institutions, which is why the market price can wobble even when reserves are fine.

## What are the main types of stablecoin?

There are four main designs, and they carry very different risks. Fiat-backed coins dominate supply and are the only kind the new payment-stablecoin laws really contemplate.

| Type | How the peg holds | Example | Main risk |
| --- | --- | --- | --- |
| Fiat-backed | Reserves of cash and T-bills, redeemable 1:1 | USDT, USDC, PYUSD | Issuer, custody and reserve quality |
| Crypto-collateralized | Overcollateralized crypto locked in smart contracts | DAI, USDS | Collateral crash, smart-contract bugs |
| Synthetic | Crypto held plus short futures positions to cancel out price moves | Ethena USDe | Funding rates, exchange and basis risk |
| Algorithmic | Code mints and burns a sister token to defend the peg | TerraUSD (collapsed) | Death spiral when confidence breaks |

Ethena's own documentation is careful here. It calls USDe a "synthetic dollar" and says it is not the same as a fiat stablecoin like USDC or USDT, and that distinction matters for regulation and for what you tell customers.

Algorithmic coins are the cautionary tale. The SEC says that after TerraUSD lost its peg in May 2022, the collapse wiped out $40 billion in market value nearly overnight. Terraform and its founder later agreed to pay more than $4.5 billion after a jury found them liable for fraud.

## Who issues the biggest stablecoins?

Two companies hold about 85% of the market. On November 16, 2026, DefiLlama data showed $288.87 billion in total supply, with USDT at $175.33 billion (60.7%) and USDC at $69.24 billion (24.0%). No other coin tops 2%; PayPal USD is 0.9%.

| Issuer | Coin | Latest reported size | Reserves and income |
| --- | --- | --- | --- |
| Tether | USDT | Total liabilities $183.5 billion, September 30, 2026 | $191.45 billion reserves; $122.84 billion in T-bills; $7.95 billion excess reserves; $1.5 billion Q3 profit |
| Circle | USDC | $73.9 billion at quarter end, $73.3 billion average, Q3 2026 | $865 million Q3 revenue and reserve income; 3.5% reserve return rate; $226 million net income |

There are two caveats. Tether's figures come from a BDO attestation, which is a point-in-time reserve check and falls short of a full audit. Supply can also shrink, and it fell about $4 billion in the week to November 16, 2026.

## What are reserves, and why do they matter?

Reserves are the assets that back each token, and they're the whole product. If the reserves are short, illiquid or tied up, the redemption promise fails, and so does the peg.

The new laws are landing on the same answer, which is one-to-one backing in cash and short-dated government debt, kept separate from the issuer's own money and reported often.

- **US (GENIUS Act):** reserves at least 1:1 in dollars, Treasuries, repos, money market funds or similar liquid assets regulators approve, segregated and not rehypothecated (pledged again). Issuers publish monthly reserve reports examined by a registered public accounting firm. The OCC's final rule sets the minimum daily liquidity requirement at 5% of reserves, down from the 10% it had proposed.
- **EU (MiCA):** at least 30% of funds received held in separate accounts at credit institutions, the rest in low-risk assets in the same currency. Issuers need initial capital of €350,000 and own funds of at least 2% of average outstanding tokens.
- **Hong Kong:** the market value of the reserve pool must at all times at least equal the par value of coins outstanding, held in high-quality, highly liquid assets, segregated, with independent attestations.

## What are the stablecoin rules in the US, EU, Korea and Hong Kong?

In the US, EU and Hong Kong, only licensed, supervised issuers may offer payment stablecoins to the public, and issuers can't pay holders interest. Korea's draft would do the same, but it isn't law yet. The US ban on sales of other coins also has a grace period, covered below. Here's where each stands as of November 2026.

| Market | Law and status | Who may issue | Interest to holders | Key dates |
| --- | --- | --- | --- | --- |
| United States | GENIUS Act (S. 1582); OCC final rule October 21, 2026 | Subsidiaries of insured banks, OCC-supervised nonbanks, state-qualified issuers (state route only up to $10 billion outstanding) | Issuers banned from paying it in any form; [exchange rewards](https://lowob.com/research/stablecoin-yield-ban-explained/) judged case by case | Signed July 18, 2025; effective January 18, 2027; sales restrictions apply from July 18, 2028 |
| European Union | MiCA, e-money tokens (EMTs) | Credit institutions and e-money institutions only | Banned, including third-party benefits tied to holding time | Applies since June 30, 2024 |
| Hong Kong | Stablecoins Ordinance (Cap. 656) | HKMA licensees; HK$25 million minimum paid-up capital for non-banks | Banned for licensees ([HKMA guideline](https://www.hkma.gov.hk/media/eng/doc/key-functions/ifc/stablecoin-issuers/Guideline_on_supervision_of_licensed_stablecoin_issuers_eng.pdf), paragraph 2.6.1) | In force August 1, 2025; first licenses April 10, 2026 |
| South Korea | Digital Asset Basic Act, draft | At first, groups in which banks hold a majority; 5 billion won minimum capital | Banned in the draft | FSC draft published November 24, 2026; next step is the National Assembly |

**United States.** The GENIUS Act takes effect on the earlier of 18 months after signing or 120 days after final rules, which lands on January 18, 2027. Non-financial public companies are generally barred from issuing unless a federal committee approves them unanimously. Foreign issuers can serve US users if Treasury finds their home regime comparable, they register with the OCC and they hold enough reserves in the US. For distribution, the fine print that matters is that until July 18, 2028, anyone may still offer or sell payment stablecoins in the US, including coins from issuers that won't qualify after the effective date ([Sidley](https://www.sidley.com/en/insights/newsupdates/2025/07/the-genius-act-a-framework-for-us-stablecoin-issuance)).

**European Union.** MiCA gives e-money token holders the right to redeem at any time and at par, with no redemption fee. Article 50 bans interest from issuers and from crypto service providers, and it counts any benefit tied to how long you hold the token as interest, even if a third party pays it. Tokens that grow large enough are classed as "significant" and move to supervision by the European Banking Authority.

**Hong Kong.** Only coins from licensed issuers may be offered to Hong Kong retail investors. The HKMA received 36 applications in its first batch and granted the first two licenses, to Anchorpoint Financial and HSBC, on April 10, 2026. Its [August 2025 guideline](https://www.hkma.gov.hk/media/eng/doc/key-functions/ifc/stablecoin-issuers/Guideline_on_supervision_of_licensed_stablecoin_issuers_eng.pdf) says valid redemption requests should be processed within one business day after the day they're received, unless the HKMA agrees otherwise.

**South Korea.** Korea's won-stablecoin rules are still a draft. The Financial Services Commission published its Digital Asset Basic Act on November 24, 2026. At first, only groups in which banks hold a majority could issue, with at least 5 billion won in capital, reserves of at least 100% held with banks or similar custodians, and no interest to holders ([Blockhead](https://www.blockhead.co/2026/11/26/south-koreas-draft-crypto-law-caps-exchange-owners-at-20/)). The bill goes to the National Assembly next, where members' own bills are also pending, so the terms could change. You can follow it on [the Korea draft law page](https://lowob.com/news/south-korea-crypto-bill-icos-stablecoins/).

## How do stablecoin economics work?

The money is in the float. The issuer invests reserves in T-bills and keeps the interest, and holders get none from the issuer, by law in the US, EU and Hong Kong. So revenue rises with two things, which are how many coins are outstanding and how high interest rates are.

Then distribution takes its cut, and it's a big one. In Q3 2026 Circle earned $658 million of reserve income and spent $409 million on distribution and transaction costs, which is about 62 cents of every reserve dollar. Against its total revenue of $865 million, which includes other lines of business, it's close to half ([Circle Q3 2026](https://finviz.com/news/415158/circle-reports-third-quarter-2026-results)).

The best-known deal is with Coinbase. Circle's filing, as reported by Decrypt in April 2025, gives Coinbase 50% of the residual reserve income, with its share rising with the USDC held on Coinbase. KuCoin reported in August 2026 that the deal was renewed through 2029 on existing terms, including 100% of reserve income on USDC held on Coinbase's own platform. The renewal filing itself has not been reviewed here, so treat that detail as press reporting.

**Worked example (illustrative numbers):** a new issuer gets $1 billion of its coin into circulation. At a 3.5% reserve return (Circle's Q3 2026 rate), reserves earn $35 million a year. If the exchange or wallet that holds most of the supply takes half, the issuer keeps $17.5 million before paying for compliance, banking, custody, audits and engineering, and if rates fall by a point, income drops to $25 million gross. That's why issuing the coin is the easy part and the real business is distribution.

If you issue a coin and don't have distribution of your own, you're renting it, because the exchanges, wallets and apps that hold users pick the default coin and put a price on that choice. More detail is in [stablecoin distribution](https://lowob.com/research/stablecoin-distribution/) and [why trust is the product](https://lowob.com/research/trust-is-the-product/).

## Who should care, and who shouldn't?

You should care if you run payments, treasury, a fintech app or an exchange, or if you sell into those teams, because your buyers will ask which coins you support and why. Most companies shouldn't launch their own coin. The licensing and reserve burden is heavy, and the margin goes to whoever owns distribution.

## What lowob would do

1. **Map your exposure this week.** List every place your product touches a stablecoin: deposits, payouts, treasury, partners. Note which coin and which issuer.
2. **Check each issuer's license path.** For US users, ask whether the issuer will be a permitted issuer by January 18, 2027. For EU users, check it's an authorized e-money or credit institution under MiCA.
3. **Read the reserve report. Marketing skips the details.** Look for monthly reserve composition, who examines it, and whether it's an audit or an attestation.
4. **Drop any "earn yield" language.** If your product passes reserve income to holders, get legal review now. The GENIUS Act, MiCA and Hong Kong's rules all ban issuer interest, and MiCA also catches third-party rewards.
5. **Price your distribution.** If you hold users' balances, you've got the thing that's scarce, so ask issuers what share of reserve income they'll pay you.
6. **Watch Korea and Hong Kong for Asia launches.** The Korean bill's issuer rules and Hong Kong's licensee list will decide which won and Hong Kong dollar coins you can use.

Related: [the **lowob** lesson on stablecoins and tokenized assets](https://lowob.com/research/learn/web3/where-the-money-is/).

## Common questions

### What is a stablecoin in simple terms?

A digital token designed to always be worth a fixed amount, usually one US dollar. With the most common kind, the issuer holds cash and short-term government debt in reserve and promises to swap each token back for a dollar.

### How do stablecoins keep their value?

Mostly through redemption. If a token trades below $1, traders buy it cheap and redeem it with the issuer for $1, which pushes the price back up. That only works if the reserves are really there and redemption is open.

### Are stablecoins safe?

Fiat-backed coins with audited reserves and clear redemption rights are much safer than coins that rely on an algorithm. They still carry issuer, custody and legal risk, and they are not bank deposits with deposit insurance.

### How do stablecoin issuers make money?

They earn interest on the reserves, mostly Treasury bills, and usually keep it instead of passing it to holders. Circle earned a 3.5% reserve return rate in Q3 2026, and its distribution and transaction costs came to about 62% of that reserve income.

### Can stablecoins pay interest?

Not from the issuer under the main new laws. The US GENIUS Act and Hong Kong's rules bar issuers from paying interest to holders, and MiCA in the EU bans interest on e-money tokens, including benefits passed through third parties. In the US, exchanges can still pay their own rewards, and the OCC judges those case by case ([the yield ban explained](https://lowob.com/research/stablecoin-yield-ban-explained/)).

### Who regulates stablecoins in the US?

The OCC supervises nonbank issuers at the federal level, and states can supervise smaller ones. Under the GENIUS Act, issuers must be bank subsidiaries, OCC-supervised nonbanks or state-qualified issuers, and the state route only goes up to $10 billion outstanding. The OCC finalized its rules on October 21, 2026, and the law takes effect January 18, 2027.

### Is Tether or USDC bigger?

Tether's USDT is far larger. On November 16, 2026, DefiLlama data put USDT at about $175 billion and USDC at about $69 billion, roughly 61% and 24% of all stablecoin supply.

### What is a won stablecoin?

A token pegged to the Korean won. Korea's financial regulator published its draft Digital Asset Basic Act on November 24, 2026, which would at first limit issuers to groups in which banks hold a majority. The bill hasn't passed yet.

## Next move

Pick the one stablecoin your product depends on most and pull its latest reserve report today. If you sell to fintechs, read [how trust and distribution win fintech GTM](https://lowob.com/research/fintech-gtm-trust-distribution/) next, then [stablecoin distribution](https://lowob.com/research/stablecoin-distribution/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Circle: Circle reports third quarter 2026 results (November 4, 2026, via Finviz)](https://finviz.com/news/415158/circle-reports-third-quarter-2026-results)
- [Bitcoin.com News: Tether reports $1.5B Q3 profit, total reserves reach $191.5B (October 2026)](https://news.bitcoin.com/finance/tether-reports-1-5b-q3-profit-total-reserves-reach-191-5b/)
- [StablecoinInsider: Stablecoin supply snapshot, November 16, 2026 (DefiLlama data)](https://stablecoininsider.org/stablecoin-supply-snapshot-2026-11-16/)
- [Covington: The GENIUS Act becomes law, key provisions (July 2025)](https://www.cov.com/en/news-and-insights/insights/2025/07/the-genius-act-becomes-law-key-provisions-from-the-federal-stablecoin-regulatory-framework)
- [Sidley: The GENIUS Act, a framework for US stablecoin issuance (July 2025)](https://www.sidley.com/en/insights/newsupdates/2025/07/the-genius-act-a-framework-for-us-stablecoin-issuance)
- [Sheppard Mullin: OCC finalizes GENIUS Act rules for payment stablecoin issuers (October 22, 2026)](https://www.sheppard.com/insights/blogs/occ-finalizes-genius-act-rules-for-payment-stablecoin-issuers)
- [ESMA interactive single rulebook: MiCA Article 49, issuance and redeemability of e-money tokens](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-49-issuance-and-redeemability-e)
- [ESMA interactive single rulebook: MiCA Article 50, prohibition of granting interest](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-50-prohibition-granting-interest)
- [FMA Austria: Asset-referenced and e-money tokens under MiCAR](https://www.fma.gv.at/en/cross-sectoral-topics/markets-in-crypto-assets-regulation-micar/asset-referenced-and-e-money-tokens-micar/)
- [CMS: How to use e-money tokens in the EEA](https://cms.law/en/che/legal-updates/how-to-use-e-money-tokens-in-the-eea)
- [HKMA: Granting of stablecoin issuer licences (April 10, 2026)](https://www.hkma.gov.hk/eng/news-and-media/press-releases/2026/04/20260410-4/)
- [HKMA inSight: Robust development of the regulated stablecoin ecosystem in Hong Kong (April 10, 2026)](https://www.hkma.gov.hk/eng/news-and-media/insight/2026/04/20260410/)
- [Morgan Lewis: Hong Kong's Stablecoins Ordinance to take effect August 1 (June 2025)](https://www.morganlewis.com/pubs/2025/06/hong-kongs-stablecoins-ordinance-to-take-effect-august-1-an-overview-of-the-regulatory-framework)
- [Blockhead: Korea's Digital Asset Basic Act lands this month (November 12, 2026)](https://www.blockhead.co/2026/11/12/koreas-digital-asset-basic-act-lands-this-month/)
- [Asia Economy: National Assembly audit of the FSC on the Digital Asset Basic Act (October 22, 2026)](https://view.asiae.co.kr/en/article/2026102216120034159)
- [Ethena documentation: USDe overview](https://docs.ethena.fi/)
- [SEC: Terraform and Kwon to pay $4.5 billion following fraud verdict (June 13, 2024)](https://www.sec.gov/news/press-release/2024-73)
- [Decrypt: Coinbase takes 50% share of Circle's residual USDC reserve revenue (April 1, 2025)](https://decrypt.co/312757/coinbase-circles-residual-usdc-reserve-revenue-sharing-filing)
- [KuCoin: Circle renews USDC revenue-sharing agreement with Coinbase through 2029 (August 10, 2026)](https://www.kucoin.com/blog/circle-renews-usdc-revenue-sharing-agreement-with-coinbase-through-2029)

Also used: [HKMA: Guideline on Supervision of Licensed Stablecoin Issuers (August 2025)](https://www.hkma.gov.hk/media/eng/doc/key-functions/ifc/stablecoin-issuers/Guideline_on_supervision_of_licensed_stablecoin_issuers_eng.pdf) and [Blockhead: South Korea's draft crypto law caps exchange owners at 20% (November 26, 2026)](https://www.blockhead.co/2026/11/26/south-koreas-draft-crypto-law-caps-exchange-owners-at-20/).

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Stablecoin? How They Work and Who Issues Them. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-a-stablecoin/](https://lowob.com/research/what-is-a-stablecoin/)

BibTeX

```
@online{lowob2026whatisastablecoin,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Stablecoin? How They Work and Who Issues Them},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/what-is-a-stablecoin/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Updated Korea's rules to the November 24 draft, added Hong Kong's ban on issuer interest, and corrected how much of Circle's reserve income goes out in distribution costs.
- Nov 29, 2026: First published.
