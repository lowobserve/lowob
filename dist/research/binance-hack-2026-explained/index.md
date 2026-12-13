---
title: 'The Binance Hack of October 2026 Explained: What Happened, How Much, Who Did
  It and What It Means for Custody'
seoTitle: 'Binance Hack 2026 Explained: $6.3B, TraderTraitor, Custody'
slug: binance-hack-2026-explained
description: On 29 Oct 2026 about $6.3B left a Binance hot wallet, the largest crypto
  theft on record. The FBI blames North Korea's TraderTraitor. What happened and what
  to do.
pillar: Distribution
type: explainer
primary_query: binance hack 2026
author: Chris Wells
status: published
dataAsOf: '2026-11-30'
nextReview: 2027-02
related:
- /research/crypto-market-structure-2027/
- /research/how-to-check-a-mica-license/
- /research/security-2027/
- /research/stablecoins-2027-genius-act/
- /research/what-advisors-do-web3-companies/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# The Binance Hack of October 2026 Explained: What Happened, How Much, Who Did It and What It Means for Custody

*Updated 30 November 2026 · Next review: February 2027 · By Chris Wells*

**IN SHORT:** On the evening of 29 October 2026, attackers drained about $6.3B from Binance in roughly 20 minutes, about four times the previous record (Bybit, $1.5B in 2025). The FBI blamed North Korea's TraderTraitor group two days later. Stablecoin issuers froze about $2.7B within hours, and Binance says users won't bear the loss. The entry point, per Binance, was a single compromised engineer's laptop.

This is not investment or legal advice.

## Key facts

| Fact | As of | Source |
|---|---|---|
| Binance puts the total impact at about $6.3B; TRM Labs counts about $6.36B across ten blockchains | Nov 2026 | [CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/) |
| Most of the funds moved in about 20 minutes on 29 Oct 2026 | Nov 2026 | [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) |
| The FBI attributes the theft to North Korea's TraderTraitor (also tracked as Lazarus Group, Jade Sleet, APT38) | Oct 2026 | [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) |
| The FBI published 628 laundering addresses: 608 Ethereum, 19 Bitcoin, 1 Solana | Nov 2026 | [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) |
| Tether froze about $1.77B of USDT and Circle about $825M of USDC within hours | Nov 2026 | [StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/) |
| Binance traced the breach to a compromised DevOps engineer's laptop | Nov 2026 | [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) |
| About $8.74B was stolen in crypto hacks from 1 Jan to 31 Oct 2026, across 327 incidents (DefiLlama) | Nov 2026 | [StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/) |

## What happened on 29 October?

A Binance hot wallet labeled "Binance 14" was drained around 20:24 UTC ([CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/)). A hot wallet is one connected to the internet so the exchange can process withdrawals quickly, as opposed to a cold wallet kept offline. The first estimates said about $2.8B. Binance later put the total at about $6.3B, and TRM Labs counted about $6.36B across ten blockchains, in stablecoins, ether and bitcoin ([CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/)).

The rough timeline:

| When | What | Source |
|---|---|---|
| 29 Oct, about 20:24 UTC | "Binance 14" hot wallet drained; most funds gone in about 20 minutes | [CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/), [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) |
| Within hours | Nearly $2.7B frozen, mostly by Tether and Circle | [StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/) |
| 31 Oct | FBI, Secret Service and IRS Criminal Investigation name TraderTraitor and ask exchanges to block 628 addresses | [StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/), [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) |
| 1 Nov, 06:00 to 09:00 UTC | First phase of withdrawals planned to resume; Binance says about 95% of the loss is covered | [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) |

## How did the attackers get in?

Binance's answer: a DevOps engineer's laptop was compromised, which gave the attackers access to a service container, a packaged piece of internal software, that could submit withdrawal transactions. They used it to send unauthorized withdrawals ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/)). Binance says it found no evidence that a private key leaked ([CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/)).

Accounts of the on-chain mechanics differ, and Binance hasn't published a full root-cause report:

- CryptoTicker says the attacker tied the wallet to their own contract using EIP-7702, an Ethereum feature that lets an ordinary wallet delegate to smart-contract code ([CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/)).
- StealthEX reports the attacker used 50 pre-signed authorizations on Ethereum ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)).

These may describe the same thing from different angles. Until Binance publishes, neither is confirmed.

What matters for everyone else is the pattern. The attackers didn't break cryptography. They got onto a trusted machine and used the exchange's own withdrawal system. That's the same playbook as Bybit in 2025 and the Drift Protocol attack in April 2026, which abused pre-signed admin transactions ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)).

## Who did it?

On 31 October, the FBI said North Korean state-sponsored hackers stole more than $6B from Binance, naming TraderTraitor, also tracked as Lazarus Group, Jade Sleet and APT38 ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/)). TRM Labs (with high confidence) and Chainalysis had already pointed to the same group ([CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/)). Binance itself hasn't named an attacker.

An FBI attribution is a government statement, and no court has tested it ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)). It is, though, the basis on which exchanges are now being asked to block the 628 published addresses.

The bigger picture: TRM estimates North Korea-linked hackers stole about $7.4B in 2026, about 85% of all hack value in 2026, or about 45% if you leave Binance out ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)).

## How much has been frozen or recovered?

Estimates vary by who's counting:

| Who | Frozen | Source |
|---|---|---|
| Binance | About $3B | [CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/) |
| ZachXBT | More than $2.83B | [CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/) |
| TRM Labs | About $2.7B | [CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/) |

Most of it was stablecoins: about $1.77B of USDT frozen by Tether and about $825M of USDC by Circle, with smaller freezes by Ripple, World Liberty Financial and the Arbitrum Security Council ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)). About $2.4B in ETH and BTC remains out of reach; TRM says the attacker still holds more than 420,000 ETH and 18,270 BTC ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)). The FBI expects laundering through DeFi platforms and instant swap services ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/)).

If you already know this: the freeze split is the clearest real-world test yet of issuer-controlled stablecoins. Assets with an issuer that can freeze were largely stopped. Native assets (ETH, BTC) were not. Expect regulators to cite this in 2027 stablecoin and custody rules.

## Did Binance users lose money?

Binance says no. Its statement: "Binance will bear the financial impact of the stolen funds. These losses will not be passed on to users." By 1 November it said about 95% of the affected amount was covered, with the remaining 5%, in less liquid tokens, being bought on the market and over the counter. It said balances in BTC, ETH, USDT, BNB, SOL, USDC, XRP, USD1, RLUSD and ZEC were fully backed ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/)). Binance said it would draw on its SAFU fund (an emergency reserve it set up for user losses) and company funds ([CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/)).

So Binance is covering the loss from its own balance sheet, which only works for an exchange this big. A smaller exchange hit at the same scale would not survive it.

## How does it compare with other hacks?

![Largest crypto thefts by reported dollar value: Binance October 2026 about $6.3B, Bybit February 2025 about $1.5B, Ronin March 2022 about $620M, Poly Network August 2021 about $610M, Coincheck January 2018 about $530M, FTX November 2022 about $477M, Bitget September 2026 $387.5M.](/assets/research/charts/binance-hack-2026-explained-1.svg)
*Chart: **lowob** RESEARCH. Source: [CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/); Bitget figure revised to $387.5M per [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) and [StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/). Dollar values at the time of each theft.*

Other large 2026 incidents, for context ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)):

| Incident | Date | Amount |
|---|---|---|
| Bitget (exchange) | 24 Sep | $387.5M (first reported $351.6M) |
| KelpDAO (bridge) | 18 Apr | About $292M |
| Drift Protocol (DeFi) | 1 Apr | About $285M (TRM) or $295M (DefiLlama) |
| Tectonic (Cronos) | 30 Aug | $120.4M, of which $111.2M reversed |
| Coldcard wallets | From 30 Jul | About $116M from 5,200+ addresses |

Two of 2026's largest thefts, Binance and Bitget, hit centralized exchanges.

## What it means for custody

The lessons are about mechanics, and they apply to an individual holder, a company treasury and a product team alike:

1. **Hot wallets are the weak point.** Keep only what you need for near-term withdrawals there. Move the rest to cold storage or a qualified custodian.
2. **Signing machines are the real perimeter.** Both Binance and Bybit came down to a trusted device being compromised. Keep signing on dedicated hardware, separate from email and daily browsing.
3. **Pre-signed and delegated permissions need limits.** Cap the amount any single authorization or automated withdrawal path can move, and add time delays on large transfers.
4. **Prefer assets that can be frozen, if recoverability matters to you.** In this hack, stablecoins were largely frozen; ETH and BTC weren't.
5. **Know who would cover a loss.** Binance had the balance sheet. Ask any exchange or custodian you use what their reserve or insurance covers, in writing.

## What we'd do

1. **Check how much you keep on any one exchange.** If the answer is "more than we'd need this month," move the excess.
2. **Screen against the FBI's 628 addresses** if you run a product that accepts crypto deposits.
3. **Ask your custodian three questions:** how are withdrawals approved, what limits apply per transaction, and what reserve covers a hot-wallet loss.
4. **Review your own signing setup** against the "trusted laptop" scenario.
5. **Check whether your exchange is licensed where you live.** Binance began halting services across EU countries from 1 July 2026 after failing to secure MiCA approval ([Euronews](https://www.euronews.com/business/2026/06/25/binance-to-halt-crypto-services-across-eu-countries-after-failing-to-secure-mica-approval)); see [how to check a MiCA license](/research/how-to-check-a-mica-license/).

## Common questions

**How much was stolen in the Binance hack?**
About $6.3B by Binance's count, or about $6.36B across ten blockchains by TRM Labs' count, on 29 October 2026. It is the largest crypto theft on record.

**Who hacked Binance?**
The FBI attributes the theft to TraderTraitor, a North Korean state-sponsored group also tracked as Lazarus Group, Jade Sleet and APT38. TRM Labs and Chainalysis reached the same conclusion. Binance hasn't named an attacker.

**How did the Binance hack happen?**
Binance says a DevOps engineer's laptop was compromised, giving attackers access to a service container that could submit withdrawals. Reports differ on the on-chain mechanics, citing EIP-7702 delegation or 50 pre-signed authorizations. Binance found no evidence of a private key leak.

**Did Binance users lose their funds?**
Binance says no and will bear the loss from its SAFU fund and company funds. By 1 November it said about 95% was covered, with the rest being bought on the market.

**How much of the stolen crypto was frozen?**
Between about $2.7B and $3B, depending on the source. Most was stablecoins: about $1.77B of USDT by Tether and about $825M of USDC by Circle.

**Is Binance safe to use now?**
We can't answer that for you. Binance says balances are fully backed and deposits were unaffected. Judge any exchange by how much you keep there, its licensing where you live, and whether it publishes proof of reserves.

**How does the Binance hack compare to Bybit?**
Bybit lost about $1.5B in February 2025, also attributed to North Korea. Binance's loss is about four times larger.

## Next move

Add up what you or your company hold on centralized exchanges today, and move anything above one month's operating need into cold storage or a qualified custodian this week.

## Changelog

- **30 Nov 2026:** First published. Timeline, entry point, attribution, freezes, reimbursement, comparison chart, custody steps.
- **Next review, Feb 2027:** add Binance's root-cause report if published, recovery updates, any enforcement or regulatory response.

## Sources

- [BleepingComputer: FBI links $6.3 billion Binance crypto heist to North Korean hackers](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/)
- [CryptoTicker: Biggest crypto hacks in history, Binance](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/)
- [StealthEX: 2026 crypto hacks report](https://stealthex.io/blog/2026-crypto-hacks-report/)
- [Euronews: Binance to halt crypto services across EU countries after failing to secure MiCA approval](https://www.euronews.com/business/2026/06/25/binance-to-halt-crypto-services-across-eu-countries-after-failing-to-secure-mica-approval)
