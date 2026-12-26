# Module 1: The working vocabulary: keys, chains, fees and what your customer sees

Source: https://lowob.com/research/learn/web3/the-working-vocabulary/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23

> Summary: Six web3 terms a commercial team needs, and what each does to your funnel: wallet, custody, chain, gas fee, layer 2, seed phrase. Ends in a team glossary.

You don't need to understand cryptography to sell into this market. What you need is six words, used correctly, which are wallet, custody, chain, gas fee, layer 2 and seed phrase. You also need a clear picture of what your customer goes through between "sign up" and "done." Every later module assumes you've got both.

**IN SHORT:** Each of the six terms is also a business fact. A wallet is your login and your checkout, custody decides who answers the support ticket, and the chain is a distribution choice. Gas puts a fee on every on-chain step in your funnel. And nothing can be reversed, so "refund" means something different here.

*This is general information, not legal advice. Rules differ by country and change; check the primary source and your own counsel before you publish or advertise. This course recommends no token, coin or investment and is not financial or tax advice.*

## 1. Wallet: a key ring, not a purse

A wallet is an app or device that holds the keys to an account on a blockchain, while the coins themselves are recorded on the blockchain and not in the wallet. ethereum.org defines it as "a tool that lets you interact with your account, using your keys."

For a commercial team, that has two consequences:

- **The wallet is the login.** "Connect wallet" replaces email and password. What you get is an address, with no name, email or consent to be marketed to, so your CRM starts out empty.
- **The wallet is the checkout.** Every action that moves value is a signature the customer approves in their wallet. Each signature is a screen where they can stop.

## 2. Custody: who holds the keys, and who takes the call

The most useful question you can ask about any crypto product, yours included, is **who holds the keys?**

|  | Custodial (exchange or app holds keys) | Self-custody (customer holds keys) |
| --- | --- | --- |
| Customer signs in with | Username and password | Their own wallet |
| Forgot the login | Normal account recovery | Only their recovery phrase helps |
| Main risk | The company is hacked, fails or freezes access | The customer loses the phrase or is tricked into signing |
| Who they call | The company | Nobody. ethereum.org: "Ethereum has no support team and no customer service." |
| What it means for you | You carry the regulatory and security burden, and you own the relationship | You carry less, but every mistake the customer makes is unrecoverable, and they will still write to your support inbox |

The risk on the left isn't theoretical. ethereum.org describes a 2022 exchange collapse in which "more than a million customers had their money frozen overnight," and a single 2025 exchange hack where attackers stole about $1.5 billion. Binance said about $6.3 billion was stolen from it in October 2026 and that it would take the loss itself, which [Security in 2027](https://lowob.com/research/security-2027/) covers.

The other word you're going to hear is on the chart's vertical axis. A **hot** wallet keeps keys on an internet-connected device, and a **cold** wallet keeps them offline, usually on a hardware device. Consumers use hot wallets day to day, but if you sell to institutions and treasuries, they'll ask where your keys sit.

## 3. Chain: a distribution decision

A chain (or network) is the ledger your product runs on. Picking one looks like an engineering choice, but you're also choosing an audience, since users, wallets, exchanges and partner apps cluster by chain.

What trips up commercial teams is that the same token name can exist on several networks, and ethereum.org is clear that the versions "are not interchangeable." A customer who sends the right token on the wrong network can lose it. So:

- Every instruction you publish names the network as well as the token.
- "Which chains are you on?" is a partnership question. A co-marketing deal with an app on a different network reaches people who can't use your product without a bridge, and bridges "have been some of the most heavily targeted apps in crypto" (ethereum.org).

## 4. Gas: the fee on every step of your funnel

Gas is the fee paid to the network to process a transaction. On Ethereum you pay it in ETH whether the transaction succeeds or fails, and the amount depends on how much work the action takes, not how much money moves.

If you're designing a campaign or an onboarding flow, three things follow:

1. **Every on-chain step has a price.** A flow that asks a new user to approve, deposit and claim is three fees and three chances to leave. Count the signatures in your funnel the way you count form fields.
2. **The fee is in a different currency.** A customer holding only stablecoins on Ethereum needs a little ETH before they can move them. "I have money but can't send it" is a support ticket you can predict and prevent.
3. **Fees move.** They rise when the network is busy, so a campaign that sends thousands of users to the same contract at the same hour can raise its own cost per action.

## 5. Layer 2: cheaper, with small print

Layer 1 is the main blockchain, and layer 2 networks are built on top of it to make transactions, in ethereum.org's words, "faster and cheaper." If you have a consumer product, that may well be where your customer meets you.

There's some small print that reaches your customer. Layer 2s "rely on Ethereum for much of their security, but not all of it," and moving money back to the main chain through some networks' own bridges means a challenge period of "roughly seven days." So if your product promises "withdraw any time," check what that means on the network you chose.

## 6. Seed phrase: the sentence your support team must never say

A seed phrase (or recovery phrase) is a list of 12 to 24 words that restores a self-custody wallet on any device. ethereum.org: "Anyone who has it controls every account in that wallet."

You aren't teaching customers how to store it. You're making sure nobody can pretend to be you while asking for it. Scammers watch community channels for people asking for help and message them privately "posing as a moderator or support agent." The defense is a line you publish everywhere: **we will never ask for your recovery phrase, and we never message first.** [Module 7](https://lowob.com/research/learn/web3/how-to-spot-a-crypto-scam/) turns that into a plan.

## What can't be undone

All six words have one fact underneath them, and ethereum.org puts it as "No one can reverse a blockchain transaction." With self-custody there's no chargeback and no "forgot password." The FTC's version is that "Cryptocurrency payments do not come with legal protections," unlike credit and debit cards.

For a commercial team, that changes three policies. A refund is a new payment you send, so it needs its own written rule, and what your refund obligations are is a question for counsel in each market. A typo in a payout address is your loss, so payouts need a test transfer and a second pair of eyes. And "contact support" can't promise what support can't do.

## Worked example: counting the screens

Picture this illustrative case. You market a loyalty app that pays rewards in a dollar stablecoin. Sign-ups are fine, but first redemptions are poor, so you walk the flow as a new customer and count:

1. Install a wallet and write down 12 words. *(Some people will stop here.)*
2. Connect the wallet to your app. *(Signature one.)*
3. Claim the reward. *(Signature two, and a fee, paid in a coin the customer does not hold.)*
4. Approve the app to take the token, then redeem it. *(Two more signatures, and two more fees.)*

That's four signatures and three fees before the first redemption goes through. Step 3 is the wall, where the customer hits a fee, holds no coin to pay it and never gets as far as redeeming. The fixes are as much commercial as technical. You could move to a layer 2 where fees are lower, cover the fees on the customer's first claim and redemption (covering only the claim just moves the wall to step 4), or offer a custodial option so the first redemption needs no wallet at all. Each of those has a cost and a compliance consequence, which is why the decision belongs in a go-to-market plan and not only in a sprint.

> **Good vs bad**
>
> **Bad:** The launch email says "Claim your USDC rewards now!" with no network named, a support address that auto-replies "we'll get back to you in 3–5 days," and a Discord where anyone can message new members.
>
> **Good:** The email names the token and the network, says what the claim will cost and in which coin, links to the app from your own domain, and repeats one line at the foot: "We will never ask for your recovery phrase, and we never message first."

## The work product: a one-page team glossary

Fit this on one page and give it to everyone who writes copy, answers tickets or talks to partners.

| Term | Our one-line meaning | What we always say | What we never say |
| --- | --- | --- | --- |
| Wallet | Holds the customer's keys; it is their login and their checkout | "Connect your wallet" plus which wallets we support | "Your funds are stored in your wallet" |
| Custody | Who holds the keys: us or the customer | Which one applies to each product | "Safe" or "secure" without saying who holds the keys |
| Network | The chain a transaction runs on | Token and network together, every time | A token name on its own |
| Fee | Paid to the network, in the network's coin | What it costs and what it is paid in | "Free" if any step needs gas |
| Irreversible | No chargebacks, no undo | Our refund rule, in one sentence | "Contact support to reverse" |
| Recovery phrase | The customer's master key | "We will never ask for it" | Anything that asks for it, ever |

**Practice.** Go through your own product, or a competitor's, as a new customer would. Count every signature and every fee between the landing page and the first completed action, and note which coin each fee is paid in. Then fill in the "what we always say" column for your team. Twenty minutes, no money moved.

## Common questions

### Does a crypto wallet hold the customer's coins?

No. A wallet holds the keys to an account, and the coins are recorded on the blockchain. You can open the same account from another wallet app with the recovery phrase, which is why losing the phrase means losing the funds even though nothing moved.

### Why can't a crypto payment be refunded like a card payment?

There's no chargeback on a crypto payment. Only the person who received the funds can send them back, and the FTC notes that cryptocurrency payments don't come with the legal protections of credit and debit cards. A refund is a second payment your company chooses to make.

### Why does a customer need ETH to send a stablecoin?

On Ethereum the network fee, called gas, is paid in ETH, separately from the token being sent. So a wallet that only holds stablecoins may not be able to move them, and that can stall a customer's first transaction.

### What is the difference between layer 1 and layer 2?

Layer 1 is the main blockchain, such as Ethereum or Bitcoin. Layer 2 networks are built on top to make transactions faster and cheaper. The same token can exist on several of them, and the versions are not interchangeable, so naming the network matters as much as naming the token.

### Should our company ever ask a customer for a seed phrase?

Never, in any channel. ethereum.org's guidance is that no legitimate company or support agent will ever ask for a recovery phrase, private keys or remote access. Publish that sentence everywhere your customers look for help.

## Sources

- [Ethereum wallets (ethereum.org)](https://ethereum.org/en/wallets/), accessed December 14, 2026
- [How to use a wallet (ethereum.org)](https://ethereum.org/en/guides/how-to-use-a-wallet/), accessed December 14, 2026
- [How to keep your crypto safe (ethereum.org)](https://ethereum.org/en/security/ethereum/), accessed December 14, 2026
- [How to spot crypto scams (ethereum.org)](https://ethereum.org/en/security/scams/), accessed December 14, 2026
- [Gas fees (ethereum.org)](https://ethereum.org/en/gas/), accessed December 14, 2026
- [Layer 2 (ethereum.org)](https://ethereum.org/en/layer-2/), accessed December 14, 2026
- [Optimistic rollups (ethereum.org developer docs)](https://ethereum.org/en/developers/docs/scaling/optimistic-rollups/), accessed December 14, 2026
- [Securing your wallet (bitcoin.org)](https://bitcoin.org/en/secure-your-wallet), accessed December 14, 2026
- [Some things you need to know (bitcoin.org)](https://bitcoin.org/en/you-need-to-know), accessed December 14, 2026
- [What to know about cryptocurrency and scams (FTC Consumer Advice)](https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-scams), accessed December 14, 2026

Go deeper: [Marketing in 2027: crypto and web3](https://lowob.com/research/marketing-2027-crypto-web3/) · [The build order for crypto and digital assets](https://lowob.com/research/the-build-order-for-crypto-and-digital-assets/) · [Web3 multi-audience launch plan](https://lowob.com/research/web3-multi-audience-launch-plan/)

## Next move

Entering web3 and need the commercial plan first? **lowob** READ, starting from $2,000, set by scope on a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/the-read/)

Track the crypto events, funding deadlines and regulatory dates that matter in [groundcontrol by **lowob** BETA →](https://lowob.com/research/ground-control/)
