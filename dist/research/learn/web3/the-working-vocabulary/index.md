# Module 1: The working vocabulary: keys, chains, fees and what your customer sees

Source: https://lowob.com/research/learn/web3/the-working-vocabulary/
Publisher: lowob (https://lowob.com)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14

> Summary: Six web3 terms a commercial team needs, and what each does to your funnel: wallet, custody, chain, gas fee, layer 2, seed phrase. Ends in a team glossary.

You don't need to understand cryptography to sell into this market. You need six words, used correctly, and a clear picture of what your customer goes through between "sign up" and "done." Every later module assumes them.

**IN SHORT:** Six terms carry most web3 conversations: wallet, custody, chain, gas fee, layer 2 and seed phrase. Each one is also a business fact. A wallet is your login and your checkout. Custody decides who answers the support ticket. The chain is a distribution choice. Gas is a tax on every step of your funnel. And nothing can be reversed, so "refund" means something different here.

*This is general information, not legal advice. Rules differ by country and change; check the primary source and your own counsel before you publish or advertise. This course recommends no token, coin or investment and is not financial or tax advice.*

## 1. Wallet: a key ring, not a purse

A wallet is an app or device that holds the keys to an account on a blockchain. The coins are recorded on the blockchain, not in the wallet. ethereum.org's definition: "a tool that lets you interact with your account, using your keys."

Two consequences for a commercial team:

- **The wallet is the login.** "Connect wallet" replaces email and password. You get an address, not a name, an email or a consent to be marketed to. Your CRM starts empty.
- **The wallet is the checkout.** Every action that moves value is a signature the customer approves in their wallet. Each signature is a screen where they can stop.

## 2. Custody: who holds the keys, and who takes the call

The most useful question about any crypto product, yours included: **who holds the keys?**

| | Custodial (exchange or app holds keys) | Self-custody (customer holds keys) |
|---|---|---|
| Customer signs in with | Username and password | Their own wallet |
| Forgot the login | Normal account recovery | Only their recovery phrase helps |
| Main risk | The company is hacked, fails or freezes access | The customer loses the phrase or is tricked into signing |
| Who they call | The company | Nobody. ethereum.org: "Ethereum has no support team and no customer service." |
| What it means for you | You carry the regulatory and security burden, and you own the relationship | You carry less, but every mistake the customer makes is unrecoverable, and they will still write to your support inbox |

The risk on the left is not theoretical. ethereum.org describes a 2022 exchange collapse in which "more than a million customers had their money frozen overnight," and a single 2025 exchange hack in which attackers stole about $1.5 billion.

![Chart: a two-by-two grid. Horizontal axis: who holds the keys (company on the left, you on the right). Vertical axis: where keys sit (online at top, offline at bottom). Top left: exchange or app account, "company holds keys, online." Top right: phone app or browser extension wallet, "you hold keys, online (hot)." Bottom right: hardware wallet, "you hold keys, offline (cold)." Bottom left: institutional custodian cold storage, "company holds keys, offline." Each quadrant shows its main risk in one line: company failure or hack; malware and phishing; lost recovery phrase; company failure.](https://lowob.com/assets/research/learn-web3/what-a-wallet-is-1.svg)

The vertical axis of the chart is the other word you will hear: a **hot** wallet keeps keys on an internet-connected device; a **cold** wallet keeps them offline, usually on a hardware device. Consumers use hot wallets day to day. Institutions and treasuries you sell to will ask where your keys sit.

## 3. Chain: a distribution decision

A chain (or network) is the ledger your product runs on. Picking one looks like an engineering choice. It is also a choice of audience, because users, wallets, exchanges and partner apps cluster by chain.

The trap for commercial teams is that the same token name can exist on several networks, and ethereum.org is clear that the versions "are not interchangeable." A customer who sends the right token on the wrong network can lose it. So:

- Every instruction you publish names the network as well as the token.
- "Which chains are you on?" is a partnership question. A co-marketing deal with an app on a different network reaches people who can't use your product without a bridge, and bridges "have been some of the most heavily targeted apps in crypto" (ethereum.org).

## 4. Gas: the fee on every step of your funnel

Gas is the fee paid to the network to process a transaction. On Ethereum it is paid in ETH, whether the transaction succeeds or fails, and it depends on how much work the action takes, not how much money moves.

![Chart: horizontal bar chart of gas units used by four common Ethereum actions, from ethereum.org's gas page. Sending ETH 21,000; sending an ERC-20 token 65,000; transferring an NFT 84,904; a token swap on Uniswap 184,523. A note under the bars: "Fee = gas used × (base fee + tip). Same gas price, roughly 9× the fee for a swap vs a plain send."](https://lowob.com/assets/research/learn-web3/gas-fees-chains-and-layer-2s-1.svg)

Three things follow for anyone designing a campaign or an onboarding flow:

1. **Every on-chain step has a price.** A flow that asks a new user to approve, deposit and claim is three fees and three chances to leave. Count the signatures in your funnel the way you count form fields.
2. **The fee is in a different currency.** A customer holding only stablecoins on Ethereum needs a little ETH before they can move them. "I have money but can't send it" is a support ticket you can predict and prevent.
3. **Fees move.** They rise when the network is busy. A campaign that sends thousands of users to the same contract at the same hour raises its own cost per action.

## 5. Layer 2: cheaper, with small print

Layer 1 is the main blockchain. Layer 2 networks are built on top of it to make transactions, in ethereum.org's words, "faster and cheaper." For a consumer product, that is usually where the customer will meet you.

The small print that reaches your customer: layer 2s "rely on Ethereum for much of their security, but not all of it," and moving money back to the main chain through some networks' own bridges means a challenge period of "roughly seven days." If your product promises "withdraw any time," check what that means on the network you chose.

## 6. Seed phrase: the sentence your support team must never say

A seed phrase (or recovery phrase) is a list of 12 to 24 words that restores a self-custody wallet on any device. ethereum.org: "Anyone who has it controls every account in that wallet."

![Chart: two columns. Left column, "Where a seed phrase can live": paper in a private, fire- and water-safe place; stamped metal plate; a second copy in a separate secure location; split shares on supported hardware wallets. Right column, "Where it must never go": phone photo or screenshot; notes app; email; password manager; any cloud-synced app; a website form; a chatbot or AI assistant; a direct message to anyone, including "support." A footer line: "The only place to type it: your own wallet app or hardware wallet, when restoring."](https://lowob.com/assets/research/learn-web3/seed-phrases-and-self-custody-1.svg)

You are not teaching customers to store it. You are making sure nobody can pretend to be you while asking for it. Scammers watch community channels for people asking for help and message them privately "posing as a moderator or support agent." The defense is a line you publish everywhere: **we will never ask for your recovery phrase, and we never message first.** [Module 7](https://lowob.com/research/learn/web3/how-to-spot-a-crypto-scam/) turns that into a plan.

## What can't be undone

One fact sits under all six words. "No one can reverse a blockchain transaction" (ethereum.org). There is no chargeback and no "forgot password" for self-custody. The FTC's version: "Cryptocurrency payments do not come with legal protections," unlike credit and debit cards.

For a commercial team that changes three policies. A refund is a new payment you send, so it needs its own written rule; what your refund obligations are is a question for counsel in each market. A typo in a payout address is your loss, so payouts need a test transfer and a second pair of eyes. And "contact support" cannot promise what support can't do.

## Worked example: counting the screens

*Illustrative.* You market a loyalty app that pays rewards in a dollar stablecoin. Sign-ups are fine; first redemptions are poor. You walk the flow as a new customer and count:

1. Install a wallet and write down 12 words. *(Many people stop here.)*
2. Connect the wallet to your app. *(Signature one.)*
3. Approve the app to send the reward token. *(Signature two, and a fee.)*
4. Claim the reward. *(Signature three, and a fee, paid in a coin the customer does not hold.)*

Step 4 is the wall: the customer has rewards and no way to pay the fee to claim them. The fixes are commercial as much as technical. Move to a layer 2 where fees are lower, pay the fee for the customer's first claim, or offer a custodial option so the first redemption needs no wallet at all. Each has a cost and a compliance consequence, which is why the decision belongs in a go-to-market plan and not only in a sprint.

> **Good vs bad**
>
> **Bad:** The launch email says "Claim your USDC rewards now!" with no network named, a support address that auto-replies "we'll get back to you in 3–5 days," and a Discord where anyone can message new members.
>
> **Good:** The email names the token and the network, says what the claim will cost and in which coin, links to the app from your own domain, and repeats one line at the foot: "We will never ask for your recovery phrase, and we never message first."

## The work product: a one-page team glossary

Put this on one page and give it to everyone who writes copy, answers tickets or talks to partners.

| Term | Our one-line meaning | What we always say | What we never say |
|---|---|---|---|
| Wallet | Holds the customer's keys; it is their login and their checkout | "Connect your wallet" plus which wallets we support | "Your funds are stored in your wallet" |
| Custody | Who holds the keys: us or the customer | Which one applies to each product | "Safe" or "secure" without saying who holds the keys |
| Network | The chain a transaction runs on | Token and network together, every time | A token name on its own |
| Fee | Paid to the network, in the network's coin | What it costs and what it is paid in | "Free" if any step needs gas |
| Irreversible | No chargebacks, no undo | Our refund rule, in one sentence | "Contact support to reverse" |
| Recovery phrase | The customer's master key | "We will never ask for it" | Anything that asks for it, ever |

**Practice.** Walk your own product, or a competitor's, as a new customer. Count every signature and every fee between landing page and first completed action, and note which coin each fee is paid in. Then fill in the "what we always say" column for your team. Twenty minutes, no money moved.

## Common questions

### Does a crypto wallet hold the customer's coins?
No. A wallet holds the keys to an account; the coins are recorded on the blockchain. The same account can be opened from another wallet app with the recovery phrase, which is why losing the phrase means losing the funds even though nothing moved.

### Why can't a crypto payment be refunded like a card payment?
There is no chargeback. Only the person who received the funds can send them back, and the FTC notes that cryptocurrency payments do not come with the legal protections of credit and debit cards. A refund is a second payment your company chooses to make.

### Why does a customer need ETH to send a stablecoin?
On Ethereum the network fee, called gas, is paid in ETH, separately from the token being sent. A wallet holding only stablecoins can be unable to move them. It is one of the most common reasons a first transaction stalls.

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

## Next move
Course home: [Web3 Without the Pitch](https://lowob.com/research/learn/web3/) · Next: [Module 2: What you can't say: yield, "insured", "guaranteed" and who may call it a stablecoin](https://lowob.com/research/learn/web3/what-you-cant-say/)

Go deeper: [Marketing in 2027: crypto and web3](https://lowob.com/research/marketing-2027-crypto-web3/) · [The build order for crypto and digital assets](https://lowob.com/research/the-build-order-for-crypto-and-digital-assets/) · [Web3 multi-audience launch plan](https://lowob.com/research/web3-multi-audience-launch-plan/)

Entering web3 and need the commercial plan first? **lowob** READ, starting from $2,000, set by scope on a free one-hour consultation. [Book **lowob** READ →](https://lowob.com/the-read/)

Track the crypto events, funding deadlines and regulatory dates that matter in [groundcontrol by **lowob** BETA →](https://lowob.com/research/ground-control/)
