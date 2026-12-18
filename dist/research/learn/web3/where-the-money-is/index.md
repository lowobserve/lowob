# Module 3: Where the money is: stablecoins and tokenized assets

Source: https://lowob.com/research/learn/web3/where-the-money-is/
Publisher: lowob (https://lowob.com)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14

> Summary: About $272 billion of stablecoins and $41 billion of tokenized assets circulate. What each is, who may hold it, and what that means for a commercial team.

Most of the real commercial activity in web3 sits in two kinds of token: dollars on a blockchain, and funds, bonds and shares on a blockchain. If your company has a business reason to be here in 2027, it is probably one of these. This module covers what each is, how big it is, and the questions that decide whether there is a market for you in it.

**IN SHORT:** About $272 billion of stablecoins and about $41 billion of other tokenized real-world assets were in circulation on December 14, 2026, per rwa.xyz. A stablecoin is a claim on an issuer, built to hold $1. A tokenized asset is a claim on a fund, bond, loan or share. For both, the commercial questions are the same four: who issued it, what the holder owns, who is eligible to hold it, and how they get dollars back.

*This is general information, not legal advice. Rules differ by country and change; check the primary source and your own counsel before you publish or advertise. This course recommends no token, coin or investment and is not financial or tax advice.*

## Part 1: Stablecoins

### What is a stablecoin, and why does it hold its value?

A token designed to stay at a fixed value. The common kind is **fiat-backed**: you send the issuer dollars, the issuer holds them in reserve and mints tokens; you send tokens back, the issuer burns them and wires dollars out. **lowob**'s full explainer, [What is a stablecoin?](https://lowob.com/research/what-is-a-stablecoin/), compares it to a warehouse receipt for dollars.

The peg holds because of that redemption promise, so it is only as good as two things: real reserves, and redemption that stays open when people want it. ethereum.org lists the catch in two lines: "Centralized – someone must issue the tokens," and the arrangement "requires auditing to ensure company has sufficient reserves."

![Chart: a simple flow diagram of a fiat-backed stablecoin's life cycle. Step 1: a customer sends $1,000 to the issuer. Step 2: the issuer holds $1,000 in reserves (cash and short-term Treasury bills) and mints 1,000 tokens to the customer's wallet. Step 3: tokens move between wallets on a blockchain, paying gas in the network's fee token. Step 4: a holder with redemption access sends 1,000 tokens back; the issuer burns them and wires $1,000. A side note: "If the token trades below $1 on an exchange, redemption lets traders buy low and redeem at $1, pulling the price back."](https://lowob.com/assets/research/learn-web3/stablecoins-1.svg)

| Type | How the peg holds | Main risk |
|---|---|---|
| Fiat-backed | Cash and short-term government debt in reserve, redeemable 1:1 | Issuer, custody and reserve quality |
| Crypto-collateralized | More crypto locked in smart contracts than coins issued | Collateral crash, smart contract bugs |
| Synthetic | Crypto plus offsetting futures positions | Funding rates, exchange risk |
| Algorithmic | Code mints and burns a sister token | Collapse when confidence breaks |

When someone at work says "stablecoin" without a qualifier, they nearly always mean the first row.

### What changes when a company accepts or pays in one?

Four things, each of which belongs to a different team.

- **Finance: it is not a deposit.** The FTC's consumer guidance says "cryptocurrency held in accounts is not insured by a government." A stablecoin balance is a claim on an issuer.
- **Operations: it cannot be reversed.** The FTC again: "Cryptocurrency payments typically are not reversible." [Module 1](https://lowob.com/research/learn/web3/the-working-vocabulary/) set out the test transfer and second approver that follow from that.
- **Product: token and network travel together.** The same stablecoin exists on several networks and the versions "are not interchangeable" (ethereum.org). The fee to move it is paid in the network's own coin.
- **Marketing: the vocabulary is regulated.** [Module 2](https://lowob.com/research/learn/web3/what-you-cant-say/) summarizes the published rules on words such as "insured," "yield" and "stablecoin."

The commercial case is simple to state: settlement in minutes, at any hour, across borders, for a network fee. Whether it beats a wire for your business depends on the corridor, the counterparty's ability to receive it, and what it costs to get back into dollars at each end. The **lowob** RESEARCH [stablecoin settlement corridor scorecard](https://lowob.com/research/stablecoin-settlement-corridor-scorecard/) is a worked way to test one corridor.

### Who earns the money?

Two issuers hold most of the supply: about 88% between them in November 2026, according to the **lowob** RESEARCH piece on [stablecoin distribution](https://lowob.com/research/stablecoin-distribution/), which carries the underlying sources.

Reserves earn interest. The same piece records Circle reporting $409.2 million of distribution and transaction costs in a single quarter of 2026, against $657.6 million of reserve income. In **lowob**'s view that is the economics of the sector in one line: issuing is the easy part, and distribution is what gets paid. If you own a customer relationship (a wallet, a payments app, a marketplace, a payroll tool), the question in any stablecoin partnership is what your distribution is worth.

### What does the GENIUS Act say, and when does it apply?

The GENIUS Act is the US federal law for payment stablecoins, Public Law 119-27, enacted July 18, 2025. The dates below are as of December 14, 2026.

| Date | What the source says | Source |
|---|---|---|
| July 18, 2025 | GENIUS Act enacted | Public Law 119-27 |
| October 21, 2026 | OCC announces its final implementing rule | OCC News Release 2026-92 |
| **January 18, 2027** | "The final rule and the GENIUS Act take effect on January 18, 2027" | OCC News Release 2026-92 |
| July 18, 2028 | Three years after enactment: under Sec. 3(b), digital asset service providers may not offer or sell to US persons a payment stablecoin not issued by a permitted issuer, subject to limited exceptions | Public Law 119-27 |

Section 20 of the Act sets the effective date at the earlier of "18 months after the date of enactment" or 120 days after regulators issue final rules. The OCC's release says anti-money-laundering and sanctions requirements will come in a separate rulemaking.

Two provisions come up in almost every commercial conversation:

- **Who may issue.** Sec. 3(a) makes it unlawful for anyone other than a permitted payment stablecoin issuer to issue a payment stablecoin in the United States. A reasonable question to put to any partner is which coins its product depends on and who issues them.
- **Interest.** Sec. 4(a)(11) says issuers may not pay holders "any form of interest or yield" solely for holding, using or retaining the coin. If a pitch deck shows a yield, a reasonable question is where it comes from.

How these provisions apply to a particular product is a question for counsel. For licensing, reserves and reporting, see the [GENIUS Act checklist](https://lowob.com/research/genius-act-checklist/) and [Stablecoins in 2027](https://lowob.com/research/stablecoins-2027-genius-act/). Dates are tracked on [groundcontrol's regulation page](https://lowob.com/research/ground-control/regulation/).

## Part 2: Tokenized real-world assets

### What is a tokenized real-world asset?

"Real-world asset" (RWA) means anything that exists outside the blockchain: a share in a money market fund, a government bond, a private loan, gold in a vault. Tokenizing it means recording ownership as a token. The asset itself stays with a bank, custodian or vault.

The **lowob** RESEARCH explainer [What is real-world asset tokenization?](https://lowob.com/research/what-is-real-world-asset-tokenization/) breaks every product into four layers, and only one of them is the blockchain: the **asset**, held by a custodian; the **legal wrapper**, such as a fund, which makes the token a real claim; the **token**, which records balances and can limit who may hold it; and **distribution**, the platforms where buyers can actually get it.

### How big is it, and which number is the headline using?

Small next to stablecoins. On December 14, 2026, rwa.xyz showed **$40.99 billion** in distributed tokenized assets (tokens that can move between wallets), held by 6.09 million holders. Stablecoins, tracked separately, stood at **$271.72 billion**.

| Category (rwa.xyz) | Distributed value | What the token usually gives the holder |
|---|---|---|
| US Treasuries | $14.74 billion (120 products) | A fund share or note backed by short-term government debt, with yield |
| Credit | $7.74 billion | A claim on a pool of loans |
| Commodities | $7.44 billion (as of December 13) | A claim on metal, mostly gold, held in a vault |
| Stocks | $3.53 billion (7,042 products) | A share, a claim on a share, or price exposure only |

![Chart: horizontal bar chart from rwa.xyz data as of December 14, 2026. Top bar, in a muted color, stablecoins $271.72B for scale. Below, in the accent color, distributed tokenized real-world assets $40.99B, then its four largest categories: US Treasuries $14.74B, credit $7.74B, commodities $7.44B (December 13), stocks $3.53B.](https://lowob.com/assets/research/learn-web3/tokenized-real-world-assets-1.svg)

**Watch which number a headline, or your own deck, uses.** rwa.xyz also reports a much larger "represented" value, $446.16 billion on the same day, for assets recorded on a ledger that holders can't freely move. Some reports add stablecoins in. If a partner quotes a market size, ask which of the three it is before you repeat it.

### Is a tokenized stock the same as a real share?

Sometimes. On January 28, 2026, three SEC divisions issued a staff statement saying the format in which a security is issued or recorded "does not affect application of the federal securities laws." The statement then sorts tokens by who issues them:

| Model | Who issues the token | What the holder has |
|---|---|---|
| Issuer-sponsored | The company or fund itself, or its transfer agent | The real security, recorded on a chain |
| Third-party custodial | A separate firm holding the real security | An ownership interest in a security the firm holds for you |
| Third-party synthetic | A separate firm issuing its own instrument | Price exposure only, through a linked note or swap |

SEC staff wrote that third-party tokens "may or may not" carry the rights of a real shareholder, and that holders can face the third party's own risks, such as bankruptcy. Two tokens carrying the same company's name can be very different things. [Tokenized stocks explained](https://lowob.com/research/tokenized-stocks-explained/) covers where they trade and the SEC's September 17, 2026 innovation exemption.

### Who can actually buy them?

Fewer people than the marketing suggests, and for a commercial team this is the point that matters most: **eligibility limits are targeting limits.**

The biggest Treasury funds are built for institutions. BlackRock's BUIDL fund, about $2.08 billion on rwa.xyz on December 14, 2026, launched in 2024 with a $5 million initial minimum, per BlackRock's launch release, and the **lowob** RESEARCH explainer records eligibility as limited to accredited investors who are also qualified purchasers. Many tokenized stock products are offered only outside the US; the **lowob** explainer on tokenized stocks puts US access at about 10% of the market's value in November 2026.

So the first number in a go-to-market plan is not the yield or the market size. It is the count of people the offering documents allow to hold the product, in the countries served, through the platforms that carry it.

*Illustrative.* You are asked to plan a launch for a tokenized Treasury fund whose brief says "target crypto-native savers globally." Its documents say: accredited investors only, a $100,000 minimum, not offered in the US or the UK. The audience is now a few thousand accounts reached through introductions, events and a sales team. The media plan follows from the eligibility line, not the other way round.

### Five questions for any tokenized product you are asked to market, list or distribute

1. **Who issued the token?** The asset's own issuer, or a third party?
2. **What right does the holder get?** The asset itself, a claim on it, or price exposure?
3. **Who holds the real asset?** A named, regulated custodian, or a vague "partner"?
4. **How does a holder get dollars back?** How fast, through whom, at what fee, and whether redemptions can be paused.
5. **Who is eligible?** Minimums, investor status and the countries excluded.

If the product page can't answer all five plainly, your copy can't either. A distributor's logo doesn't settle it: the **lowob** RESEARCH [tokenized collateral partner checklist](https://lowob.com/research/tokenized-collateral-partner-checklist/) works through what to confirm with a partner. The outlook for new products from exchanges and banks is in [Tokenization in 2027](https://lowob.com/research/tokenization-2027/).

## Worked example: should we pay contractors in stablecoins?

*Illustrative.* You run operations at a 30-person agency with eight contractors in four countries. Two have asked to be paid in a dollar stablecoin.

1. **Counterparty first.** Can each contractor receive it, on which network, and can they turn it into local currency at a cost they accept? One can; one was guessing.
2. **Your side.** Where do you buy the coin, what does that cost, and how long do you hold it? You decide to buy on the day of payment and hold nothing overnight.
3. **Controls.** A new address gets a small test payment first. A second person approves every payout. The address is confirmed on a call, not only by email.
4. **Books and tax.** Your accountant answers how to record it before the first payment, not after.
5. **The description.** The payment is described to the contractor as what it is: fast, with a network fee, and not recallable.

Result: one contractor moves to stablecoin payments as a three-month pilot, with the wire still available. The decision took an hour because it was framed as a payments question.

> **Good vs bad**
>
> **Bad:** A partner's deck promises "12% on idle balances" in a stablecoin you have not heard of, and finance moves the float in because the yield beats the bank.
>
> **Good:** Before holding any coin, you find the issuer's own site, read the latest reserve report, note whether it is an audit or an attestation and who signed it, and ask where any yield comes from. Then you set a ceiling on the balance.

## The work product: a one-page answer to "why are we here?"

Fill in the paragraph, then the four lines under it for any tokenized product you touch. A blank that stays blank is the next piece of work.

> We use stablecoins or tokenized assets to **[pay / get paid / settle / hold / distribute]** for **[which customers or partners]** in **[which countries]**, because it saves **[time or cost, with a number]** against **[the current method]**. The token is **[name]**, issued by **[issuer]**, on **[network]**. We hold no more than **[amount]** for no longer than **[period]**. The people who can approve a payment are **[names]**.

| Line | Our answer | Source and date |
|---|---|---|
| What the holder owns | | |
| Who is eligible, and how many of them we can reach | | |
| How a holder gets dollars back | | |
| The market-size figure we quote, and which measure it is | | |

**Practice.** Pick the stablecoin your company uses or is most likely to. On the issuer's own website, find the most recent reserve report and note its date, who examined it, and whether it is an audit or an attestation. Then open rwa.xyz, pick one tokenized Treasury product, and find its issuer, custodian, minimum and eligibility. Fill in the page above. Twenty minutes, no money moved.

## Common questions

### Is a stablecoin the same as money in a bank?
No. A stablecoin balance is a claim on the issuer, not a bank deposit. The FTC's consumer guidance says cryptocurrency held in accounts is not insured by a government, and payments typically cannot be reversed.

### When does the GENIUS Act take effect?
January 18, 2027, as of December 14, 2026. The Act sets its effective date at the earlier of 18 months after enactment or 120 days after final rules, and the OCC's October 21, 2026 release states that its final rule and the Act take effect that day.

### How big is the tokenized asset market?
rwa.xyz showed $40.99 billion of distributed tokenized real-world assets on December 14, 2026, held by about 6.1 million holders. That excludes stablecoins, which it tracks separately at $271.72 billion. Tokenized US Treasuries were the largest category at $14.74 billion.

### Is a tokenized stock the same as owning the stock?
Not always. A January 28, 2026 SEC staff statement says tokens issued by a third party may or may not carry the rights of a real shareholder. Some tokens are the share itself, some are a claim on a share held by another firm, and some only track the price.

### What is the difference between a tokenized Treasury and a stablecoin?
A stablecoin aims to hold $1 and is used like cash. A tokenized Treasury fund holds government debt and passes the interest to holders, so its value can change, and it is usually offered with investor restrictions and a minimum.

### Should a small business pay or get paid in stablecoins?
That is a payments decision to test one corridor at a time: whether the counterparty can receive the coin on a named network and convert it, what conversion costs at each end, and how long any balance is held. Accounting and tax treatment are questions for your accountant.

## Sources
- [GENIUS Act, Public Law 119-27 (govinfo.gov), enacted July 18, 2025](https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm), accessed December 14, 2026
- [OCC Advances U.S. Digital Asset Leadership with Final Rule to Implement GENIUS Act (OCC News Release 2026-92, October 21, 2026)](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html), accessed December 14, 2026
- [Stablecoins (ethereum.org)](https://ethereum.org/en/stablecoins/), accessed December 14, 2026
- [How to use a wallet (ethereum.org)](https://ethereum.org/en/guides/how-to-use-a-wallet/), accessed December 14, 2026
- [What to know about cryptocurrency and scams (FTC Consumer Advice)](https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-scams), accessed December 14, 2026
- [Tokenized real-world asset dashboard, stablecoin total (rwa.xyz, data as of December 14, 2026)](https://app.rwa.xyz/), accessed December 14, 2026
- [Stablecoin distribution (**lowob** RESEARCH, November 29, 2026)](https://lowob.com/research/stablecoin-distribution/), accessed December 14, 2026
- [rwa.xyz: tokenized US Treasuries](https://app.rwa.xyz/treasuries), accessed December 14, 2026
- [rwa.xyz: tokenized stocks](https://app.rwa.xyz/stocks), accessed December 14, 2026
- [rwa.xyz: tokenized credit](https://app.rwa.xyz/private-credit), accessed December 14, 2026
- [rwa.xyz: tokenized commodities (data as of December 13, 2026)](https://app.rwa.xyz/commodities), accessed December 14, 2026
- [SEC issues innovation exemption to facilitate trading of tokenized NMS stock (SEC press release 2026-90, September 17, 2026)](https://www.sec.gov/newsroom/press-releases/2026-90-sec-issues-innovation-exemption-facilitate-trading-tokenized-nms-stock-request-comment), accessed December 14, 2026
- [BlackRock launches its first tokenized fund, BUIDL, on the Ethereum network (BlackRock press release via Nasdaq, March 20, 2024)](https://www.nasdaq.com/press-release/blackrock-launches-its-first-tokenized-fund-buidl-on-the-ethereum-network-2024-03-20), accessed December 14, 2026
- [Nasdaq to launch equity token design, putting issuers at the center of tokenization (Nasdaq, March 9, 2026)](https://ir.nasdaq.com/node/110111), accessed December 14, 2026
- [Statement on tokenized securities (SEC Divisions of Corporation Finance, Investment Management, and Trading and Markets, January 28, 2026)](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities), accessed December 14, 2026
- [What is real-world asset tokenization? (**lowob** RESEARCH, November 29, 2026)](https://lowob.com/research/what-is-real-world-asset-tokenization/), accessed December 14, 2026
- [Tokenized stocks explained (**lowob** RESEARCH, November 30, 2026, updated December 8, 2026)](https://lowob.com/research/tokenized-stocks-explained/), accessed December 14, 2026
- [Tokenization in 2027 (**lowob** RESEARCH, November 30, 2026, updated December 8, 2026)](https://lowob.com/research/tokenization-2027/), accessed December 14, 2026

## Next move
Course home: [Web3 Without the Pitch](https://lowob.com/research/learn/web3/) · Previous: [Module 2: What you can't say: yield, "insured", "guaranteed" and who may call it a stablecoin](https://lowob.com/research/learn/web3/what-you-cant-say/) · Next: [Module 4: Tokens, points and airdrops as growth mechanics](https://lowob.com/research/learn/web3/tokens-points-and-airdrops/)

Go deeper: [What is a stablecoin?](https://lowob.com/research/what-is-a-stablecoin/) · [GENIUS Act checklist](https://lowob.com/research/genius-act-checklist/) · [What is real-world asset tokenization?](https://lowob.com/research/what-is-real-world-asset-tokenization/) · [Tokenized stocks explained](https://lowob.com/research/tokenized-stocks-explained/)

Entering web3 and need the commercial plan first? **lowob** READ, starting from $2,000, set by scope on a free one-hour consultation. [Book **lowob** READ →](https://lowob.com/the-read/)

Track the crypto events, funding deadlines and regulatory dates that matter in [groundcontrol by **lowob** BETA →](https://lowob.com/research/ground-control/)
