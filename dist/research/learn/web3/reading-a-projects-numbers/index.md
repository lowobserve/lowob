# Module 5: Reading a project's numbers before you partner, list or sponsor

Source: https://lowob.com/research/learn/web3/reading-a-projects-numbers/
Publisher: lowob (https://lowob.com)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14

> Summary: Five numbers to check before you partner with, list or take money from a crypto project: TVL trend, fees, where yield comes from, unlocks and hack history.

A crypto company wants to sponsor your event, co-market with your product or get listed on your platform. Its deck has three big numbers and a logo wall. In this industry, unusually, you can check most of those numbers yourself, for free, in fifteen minutes. Hardly anyone does.

**IN SHORT:** Before your brand sits next to a crypto project, check five things on public data: whether money is arriving or leaving (TVL trend), whether real usage pays for it (fees and revenue), where any yield comes from, when large token unlocks land, and whether it has been hacked. DefiLlama shows all five for free. A project that can't explain its own numbers is not ready to carry your name.

*This is general information, not legal advice. Rules differ by country and change; check the primary source and your own counsel before you publish or advertise. This course recommends no token, coin or investment and is not financial or tax advice.*

*Naming a data tool is not a recommendation to deposit money anywhere. The sponsor in the worked example is invented.*

## Why is this a marketing job?

Because the downside lands on your brand. If a sponsor's product is drained in a hack, pays a yield that turns out to be its own inflating token, or collapses in price the week after your co-branded launch, your audience remembers who introduced them.

It is also a pricing job. A project with rising deposits and real fees can pay for a twelve-month partnership. One living on token incentives may not exist in six months. The numbers tell you which contract to offer and how much to take up front.

## What does DeFi actually do? The 90-second version

Most projects you will be asked to vet are DeFi (decentralized finance) apps: financial services rebuilt as code that anyone with a wallet can use. Three jobs cover most of them.

- **Swapping.** Instead of matching buyers and sellers, most decentralized exchanges hold pools of two tokens and let users trade against the pool. A formula sets the price. Uniswap's docs note the consequence: "larger trades relative to pool depth move the price more."
- **Lending and borrowing.** Lenders deposit into a shared pool and earn interest. Borrowers must first deposit collateral worth more than the loan.
- **Providing liquidity.** The tokens in those pools come from users who earn trading fees for supplying them.

There is no bank in the middle, which also means no insurance, no help desk and no undo. ethereum.org's own DeFi page says products "can suffer from bugs and exploits."

## The five numbers

[DefiLlama](https://defillama.com) is the free reference most of the industry cites. **lowob** SYNAPSE rates it the best value for free DeFi data; the [DefiLlama review](https://lowob.com/synapse/tools/defillama/) covers plans and limits. Look up the project by name and read these five.

| # | Number | What it tells you | How it misleads |
|---|---|---|---|
| 1 | **TVL and its trend** | Total value locked: the dollar value of tokens deposited. Is money arriving or leaving over 30, 90 and 365 days? | It moves with token prices, so it can double or halve with no change in users. It measures deposits, not safety or profit |
| 2 | **Fees and revenue** | What users actually paid to use the product, and what the protocol kept | A burst of fees during an incentive program is rented, not earned |
| 3 | **Where the yield comes from** | Whether returns are paid from fees or in newly issued tokens | "45% APY" paid in the project's own token is worth whatever that token is worth next month |
| 4 | **Token supply and unlocks** | How much of the token trades today, and when team and investor tokens become free to sell | A small circulating share means more supply is coming on known dates |
| 5 | **Hacks history** | Whether the project appears on DefiLlama's hacks page, when, and for how much | A clean record is not proof of safety. A hack followed by full repayment tells you something too |

Two more checks take a minute each. **Which chains it runs on:** the same name on a different chain can be a separate deployment with a fraction of the deposits. **Who holds the token:** if a handful of wallets hold most of the supply, a few sellers can move the price. Keyrock's study of 62 airdrops found that the larger the valuation at launch, "the greater the likelihood of a significant price drop."

For scale: DefiLlama showed about **$59 billion** in total value locked across DeFi on December 14, 2026, with the two largest protocols, Lido and Aave, at about $14 billion each. A project quoting "$50 million TVL" is small. That is not a criticism, but it should set the size of the deal.

## Why TVL can fall faster than prices: liquidation in one example

Much of the money in lending protocols is collateral backing loans, and that collateral is sold automatically when prices fall. This is why a partner's headline number can drop by a third in a week.

Aave, one of the largest lending protocols, tracks each loan's **health factor**:

*Health factor = (collateral value × liquidation threshold) ÷ amount borrowed*

When it falls below 1, anyone can repay part of the debt and take collateral at a discount. Aave's own help page uses this example: someone deposits **$10,000 of ETH**, with a liquidation threshold of 80%, and borrows **$6,000**.

| ETH price change | Collateral value | Health factor | Status |
|---|---|---|---|
| 0% | $10,000 | 1.33 | Safe |
| −10% | $9,000 | 1.20 | Getting close |
| −20% | $8,000 | 1.07 | Danger zone |
| −25% | $7,500 | 1.00 | Liquidation line |
| −30% | $7,000 | 0.93 | Can be fully liquidated |

![Chart: line chart of health factor (y-axis, 0.8 to 1.4) against fall in ETH price (x-axis, 0% to 30%) for a $10,000 ETH deposit with an 80% liquidation threshold and a $6,000 loan. The line falls from 1.33 at 0% to 1.00 at 25% and 0.93 at 30%. A horizontal rule at 1.0 is labeled "liquidation line"; a second at 0.95 is labeled "full liquidation possible."](https://lowob.com/assets/research/learn-web3/what-defi-does-1.svg)

Crypto prices can fall 25% in days. When they do, collateral is sold, deposits leave, and every number in last month's deck is stale. So ask for the date on every figure, and check the trend yourself.

## How big is the hack risk?

Big enough to plan for. Checked on December 14, 2026, DefiLlama's hacks tracker counted $27.7 billion stolen across 1,405 incidents since it began tracking, and $8.87 billion across 397 incidents in 2026 through December 13. Most of 2026's total came from a single October incident at a centralized exchange, per the tracker, so size is not protection. More in **lowob** RESEARCH's [Security in 2027](https://lowob.com/research/security-2027/).

For a partnership, the question is what happens to your obligations if the partner is hacked mid-campaign. Terms worth raising with whoever drafts your contracts: a pause clause, removal of your marks, and payment in cash.

## The numbers in the deck versus the numbers you can check

| The deck says | Check it on | Ask them |
|---|---|---|
| "$X TVL" | DefiLlama, by name and by chain, with the 90-day trend | "As of what date, on which chains, and how much is your own token?" |
| "X% APY" | The project's docs; DefiLlama fees and revenue | "How much of that is paid from fees and how much in new tokens?" |
| "X users" or "X wallets" | A block explorer or an analytics tool such as Dune or Nansen | "Active in the last 30 days? How do you exclude one person with many wallets?" |
| "X community members" | You can't, which is the point | "How many did something last month?" |
| "Backed by [famous funds]" | The funds' own portfolio pages | "When do their tokens unlock?" |
| "Audited" | The audit firm's site, for the report itself | "Which contracts, which version, and what was left unfixed?" |

Community size deserves its own skepticism. Member counts are easy to buy and hard to verify, yet the **lowob** RESEARCH piece [Community is a job, not a number](https://lowob.com/research/community-is-a-job-not-a-number/) cites CMX's 2025 survey, in which the number of active members was the most used health metric, at 84% of community teams. Ask what the community does, not how big it is.

## Worked example: the sponsor with a big number

*Illustrative.* You run partnerships for a fintech newsletter. A lending app offers $40,000 for a three-month sponsorship, half paid in its own token. The deck says "$120 million TVL, 18% APY, 200,000 community members."

Fifteen minutes on public data:

1. **TVL:** $120 million was the peak four months ago. Today it is $70 million and falling.
2. **Fees:** about $90,000 in the last 30 days. Paying 18% on $70 million would cost roughly $1 million a month, so nearly all of the yield is being paid in new tokens.
3. **Unlocks:** investor tokens equal to 15% of supply unlock in seven weeks, in the middle of your campaign.
4. **Hacks:** none listed. The audit covers an earlier version of the contracts.
5. **Chains:** two. Almost all deposits are on one.

None of this says anything is wrong with the app. It tells you most of the yield is paid in tokens and that a supply event falls inside your contract. You counter: cash only, paid up front, one month with an option to renew, your right to pull the placement on a security incident, and ad copy checked against the claims sheet from [Module 2](https://lowob.com/research/learn/web3/what-you-cant-say/) (no "18% APY" in your newsletter). They accept the one-month version.

> **Good vs bad**
>
> **Bad:** You repeat the sponsor's "200,000 members and $120M TVL" in your own announcement, take half the fee in their token, and sign for a year.
>
> **Good:** You quote only numbers you checked, with the date; take cash; start with a short term; and keep the right to remove your name.

## The work product: a partner due-diligence card

One card per partner, sponsor or listing. Fill it from public data first, then send the blanks to the project as questions.

| Line | Finding | Source and date |
|---|---|---|
| What the product does, in one sentence | | |
| Chains and main contracts | | |
| TVL today, 90 days ago, a year ago | | |
| Fees and revenue, last 30 days | | |
| Where yield or rewards come from | | |
| Circulating share of token supply; next large unlock | | |
| Hacks or incidents, and what happened after | | |
| Audit: firm, date, version covered | | |
| Who may legally use it in our audience's countries | | |
| Our terms: cash or token, term, pause clause | | |
| Decision and who made it | | |

Keeping these cards current across a dozen partners is a data job. If you need on-chain numbers in your CRM or a dashboard, the **lowob** SYNAPSE guide to [on-chain analytics and research tools](https://lowob.com/synapse/stack/onchain-analytics-and-research/) compares the options.

**Practice.** Open DefiLlama, pick any lending protocol from its top list, and write down three numbers: its TVL today, its TVL a year ago, and its fees over the last 30 days. Then search the hacks page for its name. Now do the same for one project that has pitched your company, and fill in the first seven lines of the card. Twenty minutes, no money moved.

## Common questions

### What is TVL in crypto?
Total value locked: the dollar value of tokens deposited in a protocol. It measures deposits, not safety, revenue or users, and it moves with token prices, so a protocol's TVL can fall sharply without anyone withdrawing. DefiLlama showed about $59 billion across DeFi on December 14, 2026.

### Is DefiLlama free to use?
Yes for its dashboards and its free API endpoints. Paid plans start at $490 a year, per its pricing page as checked on December 13, 2026. For partner checks, the free dashboards cover TVL, fees, revenue, chains, hacks and unlocks.

### How does a DeFi loan get liquidated?
Borrowers post collateral worth more than the loan. If the collateral's price falls far enough, the protocol lets anyone repay part of the debt and take collateral at a discount. In Aave's own example, a $6,000 loan against $10,000 of ETH is liquidated after a 25% price fall.

### How much has been stolen in crypto hacks?
DefiLlama's hacks tracker counted $27.7 billion across 1,405 incidents as of December 14, 2026, including $8.87 billion across 397 incidents in 2026 through December 13. Most of the 2026 total came from one October attack on a centralized exchange.

### What should we ask a crypto sponsor before taking their money?
Which chain and contracts the product runs on, where its yield or rewards come from, what the next large token unlock is, whether it has been hacked, and who may legally use it in your audience's countries. Then check the first four yourself on public data.

## Sources
- [DeFi overview (DefiLlama, data as of December 14, 2026)](https://defillama.com/), accessed December 14, 2026
- [Hacks (DefiLlama, data through December 13, 2026)](https://defillama.com/hacks), accessed December 14, 2026
- [Liquidations (Aave Help Center)](https://aave.com/help/borrowing/liquidations), accessed December 14, 2026
- [How Uniswap works (Uniswap developer docs)](https://developers.uniswap.org/docs/get-started/concepts/how-uniswap-works), accessed December 14, 2026
- [Decentralized finance (ethereum.org)](https://ethereum.org/defi/), accessed December 14, 2026
- [Airdrops in the barren desert (Keyrock, September 25, 2024, updated July 8, 2025)](https://keyrock.com/airdrops-in-the-barren-desert/), accessed December 14, 2026
- [DefiLlama review (**lowob** SYNAPSE, checked December 13, 2026)](https://lowob.com/synapse/tools/defillama/), accessed December 14, 2026
- [Community is a job, not a number (**lowob** RESEARCH, February 25, 2026)](https://lowob.com/research/community-is-a-job-not-a-number/), accessed December 14, 2026

## Next move
Course home: [Web3 Without the Pitch](https://lowob.com/research/learn/web3/) · Previous: [Module 4: Tokens, points and airdrops as growth mechanics](https://lowob.com/research/learn/web3/tokens-points-and-airdrops/) · Next: [Module 6: Where the audience is: KOLs, communities and choosing events](https://lowob.com/research/learn/web3/where-the-audience-is/)

Go deeper: [DefiLlama review](https://lowob.com/synapse/tools/defillama/) · [On-chain analytics and research tools](https://lowob.com/synapse/stack/onchain-analytics-and-research/) · [Security in 2027](https://lowob.com/research/security-2027/)

Need the data stack to check partners and track on-chain numbers? **lowob** SYNAPSE audit, starting from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

Track the crypto events, funding deadlines and regulatory dates that matter in [groundcontrol by **lowob** BETA →](https://lowob.com/research/ground-control/)
