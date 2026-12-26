# SEC staff: some onchain lending pools aren't securities offerings. The test is who can change the pool

Source: https://lowob.com/news/sec-staff-onchain-lending-pools-admin-control/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-20
Updated: 2026-12-23

> Summary: SEC staff said on December 16, 2026 that some onchain lending pools aren't securities offerings, as long as nobody can change returns after launch.

**IN SHORT:** The SEC's Division of Corporation Finance says some lending pools fall outside securities registration. These are pools that lend crypto assets that are not securities, through smart contracts nobody can steer. The dividing line is admin control, so if someone can change rates, assets or loan terms after launch, the view does not apply. It's a staff view with no legal force, and it isn't a rule.

## What happened

On December 16, 2026, the SEC's Division of Corporation Finance published a staff statement on onchain lending pools. A lending pool is a smart contract, a program on a blockchain, that takes deposits from lenders and lends them to borrowers against collateral.

The statement covers permissionless pools, meaning anyone can use them, that lend crypto assets which are not securities. Staff say supplying assets to such a pool is not a securities offering when two things are true: no one provides the managerial work the pool's success depends on, and no one keeps admin powers after launch that could affect its success or failure. In the statement's words, the pool qualifies when "no person has access controls that would allow them to take any action" that would materially change returns.

Some admin work is allowed: technical upgrades, bug fixes, security patches, choosing an oracle (the price feed) and running the user interface. Other actions take a pool outside the view. These include changing interest rates, adding or removing assets, changing loan-to-value ratios, changing the fee share or moving assets to another pool.

Pool tokens, the tokens a lender gets as a receipt, are covered only if they are a plain pro rata share of the pool with no other rights. The statement leaves out pools that touch digital securities, and it doesn't address the Investment Company Act, the Advisers Act, time locks or marketing. Staff say it has no legal force and does not change the law.

## Why it matters

SEC staff have drawn a plain line here for decentralized finance (DeFi) lending, and it rewards one design choice, which is to give up control after launch. If your team has admin keys that can retune rates or add assets, you're outside the view and the usual Howey test still applies. That's the Supreme Court's test for an investment contract, which asks whether people expect profits from someone else's efforts.

It also changes how you sell. Expect partners, exchanges and institutional allocators to start asking who holds which keys, and what each one can do.

## What lowob would do

1. **Map every privileged function.** List each admin key, multisig and governance power, and what it can change. Put the list in your docs.
2. **Sort them into two buckets.** Maintenance, which the statement allows, and anything that moves returns, which it does not.
3. **Fix your marketing.** The statement does not cover promotion. Don't market a pool as passive yield managed by your team.
4. **Get counsel before you rely on it.** A staff view can change, and the facts of each pool matter.

*This is general information, not legal advice.*

## If you already know this

Look closely at the pool-token carve-out and the list of disqualifying actions, then hold your governance setup up against both. The statement doesn't mention governance tokens, so if a token vote can change rates or add collateral, take that question to counsel before you say your pool is covered. For context on recent SEC staff relief in crypto, see **lowob**'s piece on the [Molecule no-action letter](https://lowob.com/news/sec-molecule-no-action-research-tokens/). For the EU's view of DeFi, see the [EBA stablecoins and DeFi report](https://lowob.com/news/eba-stablecoins-defi-report/).

## Go deeper

- [SEC No-Action Letter on Molecule's Research Tokens](https://lowob.com/news/sec-molecule-no-action-research-tokens/)
- [EBA Floats Rules for DeFi Lending on Stablecoins](https://lowob.com/news/eba-stablecoins-defi-report/)

## Sources

- [SEC Division of Corporation Finance, Statement on Onchain Lending Pools (full text)](https://www.sec.gov/newsroom/speeches-statements/corpfin-statement-onchain-lending-pools-121626)

*Checked December 20, 2026. By* ***lowob*** *NEWSDESK.*
