# What Is a Points Program in Crypto? How Points Work, Sybil Risk and Legal Notes

Source: https://lowob.com/research/what-is-a-crypto-points-program/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Growth

> Summary: A crypto points program rewards activity now for an implied future token or perk. How points work, examples, points vs airdrops, sybil risk, legal notes.

<section id="answer">

**A crypto points program gives users points for activity like trading, depositing or referring friends, with an implied but unpromised future reward, usually a token airdrop.** Points usually aren't tokens: they're a score the protocol keeps and shows on a leaderboard. They're good at buying usage while a reward is expected and bad at keeping users once it arrives.

</section>

**IN SHORT:** Points are a delayed, flexible airdrop: the protocol tracks activity now and decides later what it's worth. That flexibility helps the team and attracts farmers running many wallets. Use points to measure and reward real behavior, plan for sybils from day one, and don't confuse points activity with retention.

## Key facts

| | |
|---|---|
| What points are | Activity scores kept by the protocol, with an implied future reward |
| Typical reward | Token airdrop or other perk, decided after the program |
| Example schedule | Hyperliquid: 1,000,000 points a week for 6 months (November 1, 2023 to May 1, 2024) |
| Example allocation | Ethena: 30% of ENA for ecosystem development and airdrops, including rewards campaigns |
| Airdrop outcomes | 8 of 62 airdrops showed positive returns after 90 days (Keyrock) |
| Sybil scale | One ZKsync farmer used over 20,000 accounts (Messias, Yaish and Livshits) |
| Sybil amnesty example | LayerZero offered self-reporting sybils 15% of their allocation |
| US legal signal | SEC and CFTC release, March 17, 2026: no-consideration airdrops generally not securities offers |
| EU legal signal | MiCA Article 4(3): an offer isn't free if recipients give personal data or the offeror gets any benefit in return |

![Key numbers: 1,000,000 Hyperliquid: 1,000,000 points a week for 6 months (November 1, 2023 to May 1, 2024); 30% Ethena: 30% of ENA for ecosystem development and airdrops, including rewards campaigns; 20,000 One ZKsync farmer used over 20,000 accounts (Messias, Yaish and Livshits); 15% LayerZero offered self-reporting sybils 15% of their allocation](https://lowob.com/assets/research/visuals/what-is-a-crypto-points-program-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## How do crypto points work?

Points work by turning user activity into a score, then leaving the payout open. The protocol picks the behaviors it wants, assigns points to each, and publishes a leaderboard. Later, it can convert points into tokens, fee discounts or nothing at all.

Hyperliquid's public docs show the mechanics clearly:

- **Fixed budget per period.** The main program distributed 1,000,000 points every week for six months, from November 1, 2023 to May 1, 2024, paid out on Thursdays. A second phase from May 29, 2024 to November 2024 distributed 700,000 a week. Both phases have ended.
- **Activity-based allocation.** Points went to users based on weekly activity, and the criteria were updated on a recurring basis.
- **Referral share.** Referrers earned 1 point for every 4 points their referred users earned.
- **Discretion.** The docs say Hyperliquid may modify past point distributions at its sole discretion, and the points page doesn't say what points are worth.

That last line is the key to every points program. Points are not a promise. The team keeps the right to change rules, weights and past balances, which lets it remove farmers after the fact. It also means users are earning something with no stated value.

**If you already know this:** a fixed weekly budget is a design choice that matters. It makes points a share of a pool, not a fixed rate per action, so each user's points get diluted as more users join. That caps the team's liability and rewards early users, but it also makes the reward per action unknowable in advance.

## Points vs airdrops: what's the difference?

Points are the scorekeeping; the airdrop is the payout. Many projects now run points first and airdrop later, or run seasons of points with a distribution after each.

| | Points program | One-off airdrop |
|---|---|---|
| Timing | Runs for weeks or months | A single distribution |
| What users know | Their score, which says nothing about value | The token amount, at claim |
| Team flexibility | High: rules and weights can change | Low once the snapshot is taken |
| Sybil defense | Can filter over time and adjust balances | One shot at filtering before the snapshot |
| Behavior it drives | Ongoing activity while rewards are expected | Retroactive reward for past activity, then a sell-off risk |
| Main risk | Ambiguity becomes the product; farmers dominate | Recipients sell on day one |

Ethena is an example of the seasonal approach at scale. Its tokenomics page sets aside 30% of ENA for ecosystem development and airdrops, which covers its rewards campaigns alongside cross-chain and exchange initiatives. The token generation event, when ENA launched, was March 5, 2024.

## Does a points program buy retention?

No. A points program buys usage, and usage driven by an expected reward tends to leave when the reward lands. The evidence on the airdrops that points feed into is sobering:

- **Most airdropped tokens fall.** Keyrock studied 62 airdrops across several chains. Most declined within months, and only 8 had positive returns after 90 days.
- **Claimed tokens get sold fast.** Messias, Yaish and Livshits found that in some airdrops up to 66% of tokens were sold quickly, often in the recipient's first transaction after claiming.
- **Claims are fast.** In the same paper, 73% of eligible Arbitrum accounts claimed on day one, which the authors link to farming tools and pre-announced eligibility windows.

Allocation size seems to matter too. Keyrock found small airdrops, under 5% of supply, held up at 15 days but often dumped within three months, while large ones, over 10%, did best over longer horizons.

What this means for you: measure the program on what users do after rewards stop. Deposits or volume during it overstate success. If week-four activity after the airdrop is a fraction of the peak, the program rented users. That can still be worth it to bootstrap liquidity, but price it as rent.

## What is sybil risk, and how do you defend against it?

Sybil risk is one person posing as many users to collect rewards meant for many. In a points program, that means running dozens or thousands of wallets that each look like a modest real user.

The scale is real. Messias and colleagues describe one farmer on ZKsync Era who used over 20,000 accounts and even deployed a fake, closed-source exchange to qualify for the airdrop. Defense is, in their words, an ongoing arms race, with graph analysis and machine learning as the main detection tools.

Defenses that work in combination:

| Defense | How it helps | Trade-off |
|---|---|---|
| Reward value as well as count | Weight points by fees paid or capital at risk, so splitting across wallets gains nothing | Favors whales over many small users |
| Clustering analysis | Link wallets by funding source, timing and behavior, then remove clusters | False positives anger real users |
| Self-reporting amnesty | LayerZero offered self-reporting sybils 15% of their allocation | Rewards some bad actors, though less |
| Multi-round distribution | Use behavior from earlier rounds to judge later ones; the Messias paper suggests multi-round designs help | Slower, more complex |
| Retroactive adjustment | Keep the right to change past points, as Hyperliquid's docs do | Users trust the program less |
| In-protocol rewards | Rewards usable only inside the protocol, such as fee discounts, which the Messias paper compares to frequent-flyer points | Less attractive to speculators, which is partly the point |

**Sybil checklist before launch**

- [ ] Points weighted by economic activity (fees, capital, time), with raw transaction count ignored
- [ ] Minimum thresholds per wallet that make splitting unprofitable
- [ ] Wallet clustering run weekly through the program
- [ ] Rules reserve the right to adjust balances, stated plainly
- [ ] Appeals process for real users caught by filters
- [ ] Referral rewards capped, since referral trees are easy to farm

## What are the legal notes?

Points sit in a gray area, and the safe position is to assume a regulator could treat them as part of a token offer. This isn't legal advice; take this list to counsel.

- **US: the SEC and CFTC addressed airdrops and left points aside.** Their joint release of March 17, 2026, as summarized by Sullivan & Cromwell, says certain airdrops to recipients who give the issuer no money, goods, services or other consideration generally don't involve an offer or sale of securities. The release doesn't say whether completing tasks to earn points counts as consideration. That's the open question for any activity-based program.
- **EU: MiCA's free-offer exemption is narrow.** Under Article 4(3), offers of crypto-assets for free are exempt from the white paper rules for public offers. But an offer isn't free if recipients must give personal data, or if the offeror receives any monetary or non-monetary benefit in return. A program that requires an email sign-up or rewards activity that benefits the protocol may not qualify. Get advice.
- **Marketing claims.** Implying points will become tokens of a certain value invites trouble. Say what points are, that their future use is undecided, and that the team can change the rules.
- **Geography.** Many programs exclude certain jurisdictions. Decide yours before launch.

## Worked example: designing a points season for a lending protocol

*Illustrative. The protocol, numbers and budget are invented.*

A new lending protocol wants deposits and borrowers. It plans a 12-week points season.

| Design choice | Decision | Why |
|---|---|---|
| Budget | 500,000 points per week, shared pro rata | Caps liability and rewards early users |
| What earns points | Borrowing (2x), deposits held 30+ days (1x) | Borrowers pay fees; long deposits are real liquidity |
| What doesn't | Deposits withdrawn within 7 days | Kills loop farming |
| Referrals | 10% of referred users' points, capped at 5,000 a week | Limits referral-tree farming |
| Sybil defense | Weekly clustering; minimum $500 average balance to qualify | Splitting wallets earns nothing |
| Success metric | Borrow volume 8 weeks after the season ends, vs. week 12 | Measures retention |

If deposits fall from $40 million at week 12 to $8 million eight weeks later, 80% of the program's deposits were rented. The team then decides whether $8 million of sticky deposits was worth the tokens it eventually distributes. That's the honest scorecard, and you should set it before launch.

## What **lowob** would do

1. **Name the one behavior you want to keep after rewards end.** Borrowing, trading, holding. Design points around it.
2. **Set a fixed budget and a public end date.**
3. **Weight points by economic value** in place of transaction count.
4. **Run sybil clustering weekly** from day one.
5. **Write plain rules**: what points are, that value isn't promised, and that rules can change.
6. **Get a legal read** on US and EU treatment before you announce anything.
7. **Define the post-program retention metric** and report it publicly.

## Common questions

### What is a points program in crypto?

A system where a protocol gives users points for activity such as trading, depositing or referring others, usually with an implied but unpromised future reward like a token airdrop. Points usually aren't tokens: they're a score the protocol keeps and shows on a leaderboard.

### What's the difference between points and an airdrop?

Points are the scorekeeping; the airdrop is the payout. A points program runs for weeks or months and tracks activity, and an airdrop distributes tokens once, often based on points. Many projects now run points first and airdrop later.

### Are crypto points worth anything?

Only what the protocol later decides. Hyperliquid's docs say it can modify past point distributions at its sole discretion, and its points page doesn't promise any value. Treat points as a possibility. They aren't an asset yet.

### Do points programs create lasting users?

Usually not on their own. Points buy activity while rewards are expected. Keyrock found only 8 of 62 airdrops it studied had positive returns after 90 days, and much of the activity farmed for points leaves when rewards stop.

### What is sybil risk in a points program?

The risk that one person runs many wallets to collect rewards meant for many users. One ZKsync farmer used over 20,000 accounts, according to Messias and colleagues. LayerZero offered self-reporting sybils 15% of their allocation.

### Are crypto points securities?

There's no clear answer for points specifically. The SEC and CFTC said in March 2026 that airdrops to recipients who give no consideration generally aren't securities offerings, but that guidance doesn't address activity-based points. Get legal advice before launch.

### How long should a points program run?

Long enough to see whether users stay without a fresh reward, and with a public end date. Hyperliquid's first program ran six months, from November 1, 2023 to May 1, 2024, with a fixed weekly point budget.

### How do I measure whether a points program worked?

Measure what users do after the rewards stop. Deposits or volume during the program overstate success. Compare activity a few weeks after the season ends with the final week. The share that stays is the part of the program that bought real users; the rest was rented.

On the calendar · **groundcontrol**

- Nov 30, 2026 [Filecoin Kernel FY27, intake closes](https://lowob.com/research/ground-control/deadlines/#2026-11-30-filecoin-kernel-fy27-intake-closes) Deadline
- Dec 4, 2026 [Consensus Hong Kong 2027](https://lowob.com/research/ground-control/deadlines/#2026-12-04-consensus-hong-kong-2027) Deadline
- Feb 1, 2027 [Consensus Hong Kong](https://lowob.com/research/ground-control/events/#consensus-hong-kong) Event

[See every date →](https://lowob.com/research/ground-control/)

## Next move

Write down the one behavior you want users to keep after the rewards end, before you design a single point. Then compare designs in the guide to [airdrops, points and community incentives](https://lowob.com/research/airdrops-points-community-incentives/), and plan the after-party with [community that survives the airdrop](https://lowob.com/research/community-that-survives-the-airdrop/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Hyperliquid Docs: Points](https://hyperliquid.gitbook.io/hyperliquid-docs/points)
- [Ethena Docs: ENA tokenomics](https://docs.ethena.fi/overview/ena/tokenomics.md)
- [Messias, Yaish and Livshits: Airdrops, giving money away is harder than it seems (arXiv, v4)](https://arxiv.org/html/2312.02752v4)
- [Keyrock: Airdrops in the barren desert (Sep 2024, updated Jul 2025)](https://keyrock.com/airdrops-in-the-barren-desert/)
- [Sullivan & Cromwell: SEC clarifies application of securities laws to crypto assets, Mar 2026](https://www.sullcrom.com/insights/memo/2026/March/SEC-Clarifies-Application-Securities-Laws-Crypto-Assets)
- [ESMA Interactive Single Rulebook: MiCA Article 4](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-4-offers-public-crypto-assets-other)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
