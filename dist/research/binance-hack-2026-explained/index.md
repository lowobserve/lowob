# The Binance Hack of October 2026 Explained: What Happened, How Much, Who Did It and What It Means for Custody

Source: https://lowob.com/research/binance-hack-2026-explained/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Distribution

> Summary: On Oct 29, 2026 about $6.3B left a Binance hot wallet, the largest crypto theft on record. The FBI blames North Korea. What happened, what to do.

*Updated December 23, 2026 · Next review: February 2027*

**IN SHORT:** On the evening of October 29, 2026, attackers drained about $6.3B from Binance in roughly 20 minutes, which is about four times the previous record (Bybit, $1.5B in 2025). Two days later the FBI blamed North Korea's TraderTraitor group. Stablecoin issuers froze about $2.7B within hours, and Binance says users won't bear the loss. By its account the attackers worked their way in through fake job interviews and a tampered download, then got into an internal service that signs withdrawals.

This is not investment or legal advice.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Binance puts the total impact at about $6.34B; TRM Labs counts about $6.36B across ten blockchains | Nov 2026 | [Binance](https://www.binance.com/en/blog/community/3229153443759566763), [CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/) |
| Most of the funds moved in about 20 minutes on Oct 29, 2026 | Nov 2026 | [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) |
| The FBI attributes the theft to North Korea's TraderTraitor (also tracked as Lazarus Group, Jade Sleet, APT38) | Oct 2026 | [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) |
| The FBI published 628 laundering addresses: 608 Ethereum, 19 Bitcoin, 1 Solana | Nov 2026 | [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) |
| Tether froze about $1.77B of USDT and Circle about $825M of USDC within hours | Nov 2026 | [StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/) |
| Binance first traced the breach to a compromised DevOps engineer's laptop. Its initial report describes a multi-stage campaign that reached an internal wallet signing service | Nov 2026 | [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/), [Binance](https://www.binance.com/en/blog/community/3229153443759566763) |
| About $8.74B was stolen in crypto hacks from Jan 1 to Oct 31, 2026, across 327 incidents (DefiLlama) | Nov 2026 | [StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/) |

## What happened on October 29?

A Binance hot wallet labeled "Binance 14" was drained around 20:24 UTC ([CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/)). A hot wallet is one connected to the internet so the exchange can process withdrawals quickly, as opposed to a cold wallet kept offline. The first estimates said about $2.8B. Binance later put the total at about $6.3B, and TRM Labs counted about $6.36B across ten blockchains, in stablecoins, ether and bitcoin ([CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/)).

The rough timeline:

| When | What | Source |
| --- | --- | --- |
| Oct 29, about 20:24 UTC | "Binance 14" hot wallet drained; most funds gone in about 20 minutes | [CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/), [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) |
| Within hours | Nearly $2.7B frozen, mostly by Tether and Circle | [StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/) |
| Oct 31 | FBI, Secret Service and IRS Criminal Investigation name TraderTraitor and ask exchanges to block 628 addresses | [StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/), [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) |
| Nov 1, 06:00 to 09:00 UTC | Window Binance set for the first phase of withdrawals to resume; Binance says about 95% of the loss is covered | [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) |
| Nov 3 | Binance publishes an initial report on how the attackers got in | [Binance](https://www.binance.com/en/blog/community/3229153443759566763) |
| Nov 26 | Binance says all withdrawal suspensions tied to the hack are lifted | [Cointelegraph](https://cointelegraph.com/news/binance-completes-withdrawal-recovery-four-weeks-after-63b-hack) |

## How did the attackers get in?

Binance's [initial report](https://www.binance.com/en/blog/community/3229153443759566763), dated November 3, describes several steps and not a single breach. The attackers used fake recruitment interviews, a tampered software download and a compromised internal AI tool to get onto a machine inside the company. From there they stole or misused credentials and reached an internal wallet signing service. That fits the first account, in which a DevOps engineer's laptop was compromised and gave access to a service container, a packaged piece of internal software, that could submit withdrawals ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/)). Binance said it found no evidence that a private key leaked ([CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/)).

The on-chain part is clearer now than it was in the first few days:

- Binance confirms the attackers abused EIP-7702, an Ethereum feature that lets an ordinary wallet delegate to smart-contract code, to give their own contract partial control of a hot wallet ([Binance](https://www.binance.com/en/blog/community/3229153443759566763)).
- They had prepared 50 pre-signed authorizations on Ethereum so that at least one would stay valid ([The Block](https://www.theblock.co/news/business/2026-10-30-binance-hack-largest-crypto-hack-north-korea-432225), [StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)).

Binance calls this an initial report. The investigation is still open, some technical details will stay confidential, and it gave no date for a final version.

What matters for everyone else is the pattern. By Binance's account the attackers didn't break any cryptography. They got onto a trusted machine and used the exchange's own signing system. Bybit in 2025 also started with a trusted machine, and the Drift Protocol attack in April 2026 abused admin transactions that had been signed in advance ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)).

## Who did it?

On October 31, the FBI said North Korean state-sponsored hackers stole more than $6B from Binance, naming TraderTraitor, also tracked as Lazarus Group, Jade Sleet and APT38 ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/)). TRM Labs (with high confidence) and Chainalysis had already pointed to the same group ([CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/)). Binance's own report cites the FBI's finding.

An FBI attribution is a government statement and no court has tested it ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)), though it is the basis on which exchanges are now being asked to block the 628 published addresses.

The bigger picture: TRM estimates North Korea-linked hackers stole about $7.4B in 2026, about 85% of all hack value in 2026, or about 45% if you leave Binance out ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)).

## How much has been frozen or recovered?

Estimates vary by who's counting:

| Who | Frozen | Source |
| --- | --- | --- |
| Binance | About $3B at first, then about $2.85B frozen or intercepted in its November 3 report | [CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/), [Binance](https://www.binance.com/en/blog/community/3229153443759566763) |
| ZachXBT | More than $2.83B | [CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/) |
| TRM Labs | About $2.7B | [CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/) |

Most of it was stablecoins: about $1.77B of USDT frozen by Tether and about $825M of USDC by Circle, with smaller freezes by Ripple, World Liberty Financial and the Arbitrum Security Council ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)). StealthEX counts about $2.4B in ETH and BTC that no issuer can freeze, and TRM says the attacker still holds more than 420,000 ETH and 18,270 BTC ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)). Take the $2.7B frozen and that $2.4B from TRM's $6.36B and you're left with more than $1B that the report doesn't break out. The FBI expects laundering through DeFi platforms and instant swap services ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/)).

If you already follow this closely, the freeze split is a useful real-world test of issuer-controlled stablecoins. Assets with an issuer that can freeze them were largely stopped, while native assets (ETH, BTC) weren't. Regulators have started to use the hack in their own arguments, with the UK's regulator citing it in November as it planned tougher DeFi rules ([Decrypt](https://decrypt.co/384027/uk-regulator-cites-binance-hack-as-it-plans-tougher-defi-rules-than-us-and-eu-report)).

## Did Binance users lose money?

Binance says no. Its statement: "Binance will bear the financial impact of the stolen funds. These losses will not be passed on to users." BleepingComputer reported about 95% of the affected amount covered by November 1 ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/)), while Binance's own report says 98% of the affected token balances had been replenished by October 31, with the rest, in less liquid tokens, still being bought ([Binance](https://www.binance.com/en/blog/community/3229153443759566763)). By November 26 it said it had set aside more than $6.34B of company funds and had lifted every withdrawal suspension tied to the hack, though a few networks were still paused for other reasons ([Cointelegraph](https://cointelegraph.com/news/binance-completes-withdrawal-recovery-four-weeks-after-63b-hack)).

So Binance is covering the loss from its own money, which takes an exchange of its size. A smaller exchange hit at the same scale might not survive it, so don't assume the one you use could do the same.

## How does it compare with other hacks?

*Chart: **lowob** RESEARCH. Source: [CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/); Bitget figure revised to $387.5M per [BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/) and [StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/). Dollar values at the time of each theft.*

![Largest crypto thefts by reported dollar value: Binance October 2026 about $6.3B, Bybit February 2025 about $1.5B, Ronin March 2022 about $620M, Poly Network August 2021 about $610M, Coincheck January 2018 about $530M, FTX November 2022 about $477M, Bitget September 2026 $387.5M.](https://lowob.com/assets/research/charts/binance-hack-2026-explained-1.svg)

Chart: **lowob** RESEARCH.

Other large 2026 incidents, for context ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)):

| Incident | Date | Amount |
| --- | --- | --- |
| Bitget (exchange) | Sep 24 | $387.5M (first reported $351.6M) |
| KelpDAO (bridge) | Apr 18 | About $292M |
| Drift Protocol (DeFi) | Apr 1 | About $285M (TRM) or $295M (DefiLlama) |
| Tectonic (Cronos) | Aug 30 | $120.4M, of which $111.2M reversed |
| Coldcard wallets | From Jul 30 | About $116M from 5,200+ addresses |

Two of 2026's largest thefts, Binance and Bitget, hit centralized exchanges.

## What it means for custody

The lessons here are about mechanics, and they apply whether you're an individual holder, running a company treasury or on a product team.

1. **Hot wallets are the weak point.** Keep only what you need for near-term withdrawals there, and move the rest to cold storage or a qualified custodian.
2. **Protect the machines that sign.** Both Binance and Bybit came down to a trusted device being compromised. Keep signing on dedicated hardware, away from your email and daily browsing.
3. **Pre-signed and delegated permissions need limits.** Cap the amount any single authorization or automated withdrawal path can move, and add time delays on large transfers.
4. **Prefer assets that can be frozen, if recoverability matters to you.** In this hack, stablecoins were largely frozen; ETH and BTC weren't.
5. **Know who would cover a loss.** Binance had the balance sheet for it. Ask any exchange or custodian you use to tell you in writing what their reserve or insurance covers.
6. **Plan for withdrawals stopping.** Even with the loss covered, Binance customers couldn't withdraw for about two days, and it took four weeks before Binance called the recovery finished. If your business pays people from an exchange balance, keep at least a few days of payments somewhere else ([what treasury should check](https://lowob.com/news/binance-withdrawal-recovery-treasury/)).

## What lowob would do

1. **Check how much you keep on any one exchange.** If the answer is "more than you'd need this month," move the excess.
2. **Screen against the FBI's 628 addresses** if you run a product that accepts crypto deposits.
3. **Ask your custodian three questions:** how are withdrawals approved, what limits apply per transaction, and what reserve covers a hot-wallet loss.
4. **Review your own signing setup** against the "trusted laptop" scenario.
5. **Check whether your exchange is licensed where you live.** Binance began halting services across EU countries from July 1, 2026 after failing to secure MiCA approval ([Euronews](https://www.euronews.com/business/2026/06/25/binance-to-halt-crypto-services-across-eu-countries-after-failing-to-secure-mica-approval)); see [how to check a MiCA license](https://lowob.com/research/how-to-check-a-mica-license/).

## Common questions

**How much was stolen in the Binance hack?**
About $6.3B by Binance's count, or about $6.36B across ten blockchains by TRM Labs' count, on October 29, 2026. It is the largest crypto theft on record.

**Who hacked Binance?** The FBI attributes the theft to TraderTraitor, a North Korean state-sponsored group also tracked as Lazarus Group, Jade Sleet and APT38. TRM Labs and Chainalysis reached the same conclusion, and Binance's own report cites the FBI.

**How did the Binance hack happen?** Binance says attackers used fake recruitment interviews, a tampered download and a compromised internal tool to get inside, then reached an internal signing service. They used EIP-7702, an Ethereum feature, with 50 pre-signed authorizations to control a hot wallet and send withdrawals. Binance said it found no evidence of a private key leak, and its investigation is still open.

**Did Binance users lose their funds?** Binance says no and that it will bear the loss itself. By November 26, 2026 it said it had set aside more than $6.34B of company funds and had lifted every withdrawal suspension tied to the hack.

**How much of the stolen crypto was frozen?**
Between about $2.7B and $3B, depending on the source. Most was stablecoins: about $1.77B of USDT by Tether and about $825M of USDC by Circle.

**Is Binance safe to use now?** This page can't answer that for you. Binance says balances are fully backed and deposits were unaffected, but you should judge any exchange by how much you keep there, its licensing where you live and whether it publishes proof of reserves.

**How does the Binance hack compare to Bybit?** Bybit lost about $1.5B in February 2025, also attributed to North Korea. Binance's loss is about four times as large.

## Next move

Add up what you or your company hold on centralized exchanges today, and this week move anything above one month's operating need into cold storage or a qualified custodian.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [BleepingComputer: FBI links $6.3 billion Binance crypto heist to North Korean hackers](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/)
- [CryptoTicker: Biggest crypto hacks in history, Binance](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/)
- [StealthEX: 2026 crypto hacks report](https://stealthex.io/blog/2026-crypto-hacks-report/)
- [Euronews: Binance to halt crypto services across EU countries after failing to secure MiCA approval](https://www.euronews.com/business/2026/06/25/binance-to-halt-crypto-services-across-eu-countries-after-failing-to-secure-mica-approval)
- [Binance: initial report on the October 29 incident, November 3, 2026](https://www.binance.com/en/blog/community/3229153443759566763)
- [Cointelegraph: Binance completes withdrawal recovery, November 26, 2026](https://cointelegraph.com/news/binance-completes-withdrawal-recovery-four-weeks-after-63b-hack)
- [The Block: Inside the largest crypto hack on record](https://www.theblock.co/news/business/2026-10-30-binance-hack-largest-crypto-hack-north-korea-432225)
- [Decrypt: UK regulator cites Binance hack](https://decrypt.co/384027/uk-regulator-cites-binance-hack-as-it-plans-tougher-defi-rules-than-us-and-eu-report)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Binance Hack of October 2026 Explained: What Happened, How Much, Who Did It and What It Means for Custody. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/binance-hack-2026-explained/](https://lowob.com/research/binance-hack-2026-explained/)

BibTeX

```
@online{lowob2026binancehack2026explained,
  author  = {{lowob RESEARCH}},
  title   = {The Binance Hack of October 2026 Explained: What Happened, How Much, Who Did It and What It Means for Custody},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-11-30},
  url     = {https://lowob.com/research/binance-hack-2026-explained/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/binance-hack-2026-explained/#figure-1](https://lowob.com/research/binance-hack-2026-explained/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how long withdrawals were stopped and what that means if you pay people from an exchange balance.
- December 23, 2026: Added Binance's November 3 report on how the attackers got in, its latest frozen total, and the end of withdrawal suspensions on November 26, and explained what the $2.4B in ETH and BTC covers.
- Nov 30, 2026: First published.
- **Next review, Feb 2027:** add Binance's final report if published, recovery updates, any enforcement or regulatory response.
