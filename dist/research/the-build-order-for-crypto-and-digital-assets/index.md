# The Build Order for Crypto and Digital Assets

Source: https://lowob.com/research/the-build-order-for-crypto-and-digital-assets/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Distribution

> Summary: How crypto and digital-asset firms should sequence an AI build: start with distribution decisions, keep keys out of reach, and make Gateway 1 strict.

Crypto and digital-asset companies can run The Build Order as written. The commercial line is distribution, meaning which integrations to pursue, which grants to fund, which creators to pay and how much to spend on incentives. Two things are different, though. First, Gateway 1 needs to be stricter than in most sectors, because a post on X, Telegram or Discord can be a marketing communication under the EU's MiCA regulation or a financial promotion under UK law, and MiCA's transitional period for unauthorized providers ended on July 1, 2026. Second, the wall is physical as well as informational, and signing keys, treasury wallets and deployment credentials must never be reachable by any agent. The [Binance theft of October 29, 2026](https://lowob.com/research/binance-hack-2026-explained/), about $6.3bn and the largest on record, shows why. By the exchange's own initial report, the attackers' way in included a compromised internal AI tool, and they ended up at a service that signs withdrawals.

The Build Order, end to end. This piece maps the whole route.

This is the fourth industry edition of The Build Order. In [The RFP nobody can answer yet](https://lowob.com/research/the-rfp-nobody-can-answer-yet/), **lowob** said the order holds for crypto and digital assets, and that public statements make Gateway 1 strict. This piece explains why, sets out the sector's build order, and names the context that should never be connected to any AI system.

Crypto firms adopt tools early, and many already run community bots, AI-written threads and automated monitoring of on-chain activity. That makes it tempting to start at the far end of the build, with an agent that posts, but the evidence in this sector argues for starting at the other end.

## Where the commercial line sits

For most crypto companies, the commercial line is distribution rather than a sales pipeline. A protocol grows when wallets, exchanges, fintechs and developers integrate it, an exchange grows through listings, market makers and partner channels, and an infrastructure provider grows through API customers and ecosystem programs. The **lowob** piece [Issuers, integrations and curators](https://lowob.com/research/issuers-integrations-and-curators/) describes the channel structure.

| Lens | What it looks like in crypto and digital assets |
| --- | --- |
| Commercial line | Integrations and partnerships, listings, grants, incentive and points programs, creator and KOL campaigns |
| Store | Often a spreadsheet, Telegram groups and Notion; sometimes a CRM; on-chain data alongside |
| Outcome lag | Days for on-chain activity; 30 to 90 days for retained users and integrations that stay live |
| Who defends the decision | Head of growth or business development, the foundation's grants committee, finance |
| Main rules | MiCA in the EU; the UK financial promotions regime; US securities law, with market structure legislation unresolved |
| The wall | Signing keys, treasury and deployer wallets, and non-public information on listings, token releases or treasury moves |
| Gateway that bites | Gateway 1: public statements |

The decisions pass the test from [Where judgment arrives first](https://lowob.com/research/where-judgment-arrives-first/). A growth team decides weekly which integration partners to prioritize, which grant applications to fund, which creators to pay and how to set incentive rates. The decisions resemble each other and have an owner who must defend the spend.

The outcome lag is what sets this sector apart. On-chain data is public and fast, with deposits, transactions, active addresses and volume arriving within days, which means the record can pay back sooner than in almost any other sector. It also means the obvious outcome measure is easy to inflate, because incentive programs can attract capital that leaves when rewards end, and campaign metrics can be bought. The **lowob** pieces [Community that survives the airdrop](https://lowob.com/research/community-that-survives-the-airdrop/) and [Web3 KOL campaign measurement](https://lowob.com/research/web3-kol-campaign-measurement/) cover how to choose outcomes that survive. The short version is to grade on retained users and integrations still live at 90 days, and not on the first week, which misleads.

## What the evidence says

**Security.** Chainalysis reported more than $3.4bn stolen in 2025, including $1.5bn from the February compromise of the Bybit exchange. It attributed at least $2.02bn to North Korean actors. Sophisticated attacks on private key infrastructure and signing processes drove the largest losses at centralized services. Personal wallets were compromised in 158,000 incidents affecting at least 80,000 victims. For an AI build, that means anything that can reach a signing process is part of the attack surface, and an agent with tool access is one more path to it. The **lowob** explainer [What is prompt injection?](https://lowob.com/research/what-is-prompt-injection/) explains why a model that reads untrusted text, such as Discord messages, cannot be trusted with privileged tools.

The 2026 numbers are worse. About $6.3bn left a Binance hot wallet in roughly 20 minutes on October 29, around four times the Bybit loss, and the FBI attributed it to North Korea. Binance's [initial report](https://www.binance.com/en/blog/community/3229153443759566763) describes fake job interviews, a tampered download and a compromised internal AI tool as the way onto a company machine, and from there the attackers reached an internal service that signs withdrawals. Binance said it found no evidence that a private key leaked, so keeping the key itself away from your agents isn't enough. Whatever can ask for a signature has to be out of reach too. **lowob**'s [explainer on the hack](https://lowob.com/research/binance-hack-2026-explained/) has the timeline and sources.

**EU marketing rules.** MiCA's Article 7 requires marketing communications for crypto-assets to be clearly identifiable as such, fair, clear and not misleading, and consistent with the white paper where one is required. They must state that a white paper has been published and carry a prescribed statement that the communication has not been reviewed or approved by any competent authority. ESMA's public statement of June 23, 2026 said that, from July 1, 2026, providers without MiCA authorization must stop onboarding new EU clients and stop marketing and solicitation. Serving EU clients from outside the EU is permitted only on the client's own exclusive initiative.

**UK promotions.** Since October 8, 2023 every firm marketing crypto-assets to UK consumers, including overseas firms, must use one of four permitted routes, apply prescribed risk warnings and a 24-hour cooling-off period, and keep promotions fair, clear and not misleading. The FCA describes the regime as technology-neutral and applying to social media. A promotion outside the permitted routes is a criminal offense under section 21 of FSMA, carrying up to two years' imprisonment, an unlimited fine or both. A wider UK regime starts on October 25, 2027, and the FCA's [application window](https://lowob.com/research/ai-fintech-crypto-deadlines-calendar-2027/) for it closes on February 28, 2027.

**US position.** The SEC's 2022 settlement with Kim Kardashian, who was paid $250,000 to promote a token on Instagram without disclosing the payment and agreed to pay $1.26m, remains the reference case on undisclosed paid promotion. Federal market structure law is unresolved. Orrick reported that the CLARITY Act passed the House in July 2025, then failed a Senate cloture vote 49 to 50 on September 15, 2026, and it [expires with this Congress](https://lowob.com/research/crypto-market-structure-2027/) on January 3, 2027. The SEC proposed its own Regulation Crypto Assets in August 2026, which is still only a proposal, and the SEC and CFTC issued a joint interpretation setting out a crypto-asset taxonomy in March 2026. The GENIUS Act of 2025 covers payment stablecoins and takes effect on January 18, 2027.

Put all that together and a crypto firm's public statements are regulated in the EU, the UK and the US, attacks on its keys and signing processes are behind the largest losses, and the rules are still moving. That's the setting for the build.

## The build order, stage by stage

| Stage | What it means in crypto and digital assets | Main risk |
| --- | --- | --- |
| Gateway 0 | Owner, suite and a real CRM replacing the spreadsheet; a security lead as data-access approver | Telegram stays the system of record |
| Tooling | Seats for business development, growth and partnerships; capture of partner chats into the CRM where terms allow | Personal accounts and bots with broad permissions |
| Context | CRM, partner and grant pipelines, approved public materials, on-chain analytics read-only | A connector with any path to signing or deployment |
| Record | Integration priorities, grants, incentive rates and creator deals, each with expected 90-day outcome | Grading on first-week volume |
| Reasoning | A first agent that prepares partner briefs and triages grant applications into a queue | An agent that reads community channels and holds tools |
| Gateway 1 | Nothing public posts without a named person, apart from support answers taken from approved documentation; anything on price, yield, listings or rewards gets compliance review | Community bots that answer outside the approved documentation |
| Gateway 2 | Value at stake on each grant, incentive or creator deal; retained outcome written back | Mercenary capital counted as growth |
| Gateway 3 | Extension to treasury reporting and operations, read-only, under security sign-off | Read access becoming write access |

**Gateway 0.** The three standing decisions apply, with a sector twist on the third. Many crypto teams have no CRM, and relationships live in Telegram groups and one person's head. Choosing a CRM people will keep current is the most important Gateway 0 decision here, and the build should budget for moving partner history into it. The security lead approves data access, and the head of growth doesn't. [Part 3, Gateway 0](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/), sets out the rest.

**Tooling.** This means seats for the business development, growth and partnerships teams. Community bots are tooling too, and should be inventoried for what each can read, what it can post, and under whose account.

**Context.** Connect the CRM, the integration and grant pipelines, the library of approved public materials (white paper, documentation, approved announcements) and read-only on-chain analytics. Read-only means a data provider or indexer, never a node or wallet connection that can sign.

**Record.** The first decision classes are integration priorities and grants. Each record holds the reason, the owner, the value at stake and the expected outcome at 90 days: for an integration, live and carrying activity; for a grant, the milestone delivered. Incentive rates and creator deals follow, with the same 90-day check. [Part 9](https://lowob.com/research/the-commercial-decisions-worth-recording/) lists the fields.

**Reasoning.** The first agent prepares business development staff for partner calls and triages grant applications against the program's criteria, with a person deciding. It doesn't read public community channels while holding any tool beyond drafting. [Part 7, The first AI agent should be boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/), makes the general case.

## Gateway 1: why public statements make it strict

Autonomy is a dial you can turn up or down. Client-facing work stays at level 2 or below until there is evidence to move it.

The autonomy dial runs from 0 (answer) to 4 (act alone), and in most sectors a first agent sits at 1, drafting. In crypto, anything that faces the public should stay at 1 for longer than elsewhere, and some categories should never move past it. The support bot described below is the one narrow exception.

Three features of the sector make Gateway 1 strict:

- **Every channel is a promotion channel.** A post in a project's Telegram, a reply on X or an announcement in Discord may be a marketing communication under MiCA or a financial promotion in the UK. Under MiCA it must be consistent with the white paper where one is required, and an agent that improvises a description of token utility or rewards can breach that in a sentence.
- **Statements move prices.** A drafted post that hints at a listing, a token release or a partnership before it's public can move a market. Under [MiCA's Article 87](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-87-inside-information), information like that can be inside information if it's precise, hasn't been made public and would be likely to have a significant effect on the price.
- **Paid promotion must be disclosed.** The SEC's Kardashian settlement and the FCA's guidance to influencers both turn on undisclosed or unauthorized promotion. An agent drafting creator briefs must include the disclosure terms every time.

The rules for this sector are tighter than "nothing sends without a person". Nothing posts publicly without a named person, with one narrow exception, which is a community support bot that answers from approved documentation, holds no other tools and hands off anything about funds, rewards or eligibility to a person. Anything that mentions price, yield, rewards, listings or token releases passes compliance review as well. [Part 8, Nothing sends without a person](https://lowob.com/research/nothing-sends-without-a-person/), explains how to log approvals.

> In crypto, any public sentence could be a regulated communication, and any tool an agent holds could be a path to the keys.

## The wall: keys and non-public information

Two categories must never be connected to any AI system, at any gateway.

**Keys and the processes that use them.** Private keys, seed phrases, multisig signing, treasury and deployer wallets, and admin credentials for contracts and exchanges. No agent should hold credentials that can sign, deploy, move funds or change contract parameters, and no agent that reads untrusted input should share an environment with one that can. The 2025 losses Chainalysis describes and the Binance theft both ran through signing systems, which is why this one has no exceptions.

**Non-public information.** Listing negotiations, vesting and token release schedules not yet published, treasury moves, market maker terms and security incidents under investigation. These stay with named people. The decision record can note that a listing decision was made and by whom, but its details stay out of the commercial context until they are public.

The wall gets recorded too, with an entry for every connector naming what it reads and who approved it, and confirming it has no path to signing or deployment.

## Gateways 2 and 3

**Gateway 2.** Most crypto commercial decisions spend money directly, whether it's a grant amount, an incentive budget or a creator fee. Put the figure on each record and write back the retained outcome at 90 days. Be ready to find that a share of the incentive spend bought activity that left when rewards ended. The **lowob** piece [Protocol revenue, fees, real yield and what to report](https://lowob.com/research/protocol-revenue-fees-real-yield-and-what-to-report/) explains which numbers to trust.

**Gateway 3.** The record extends to treasury reporting and operations, read-only and under the security lead's sign-off. Read access to treasury balances for reporting is reasonable, but any path from that access to a signing process isn't.

Illustrative example: an infrastructure provider records its grants and locks down its bots

- **Decision:** Record every integration priority and ecosystem grant with an expected 90-day outcome, and restrict the community bot to approved documentation with no tools.
- **Reason and owner:** The team was paying grants and incentives on first-week activity and could not say which integrations were still live a quarter later. Its community bot could post announcements under the project's account. Owned by the head of business development, with the security lead as data-access approver.
- **What changed:** The first agent prepares partner briefs and triages grant applications into a queue. Public posts need a named approver, and any mention of rewards, listings or token releases also goes to compliance. After one quarter, the 90-day checks showed fewer than half of funded integrations still carrying activity, and the grants committee moved to milestone-based payments.

Illustrative: a made-up crypto infrastructure company of around 90 people selling APIs to exchanges and fintechs, not a client case.

## What lowob would do

- **Start with distribution decisions.** Integrations, grants, incentives and creator deals are frequent, costly and quickly graded.
- **Grade at 90 days. Seven days is too soon.** On-chain outcomes are fast, but first-week numbers are the easiest to inflate.
- **Make Gateway 1 stricter than elsewhere.** Nothing posts without a named person, apart from support answers from approved documentation, and price, yield, rewards, listings and token releases get compliance review.
- **Keep keys out of reach.** No agent holds signing, deployment or treasury credentials, at any gateway.
- **Treat non-public token information as walled.** Listings, token releases and treasury moves stay with named people.

### Before a crypto company connects its first agent

- A CRM chosen and partner history moved out of Telegram and spreadsheets
- A security lead named as data-access approver, separate from the build owner
- An inventory of bots and agents: what each reads, posts and holds
- Written confirmation that no connector has a path to signing, deployment or treasury movement
- Integration and grant decisions recorded with a value and a 90-day expected outcome
- A public-statement rule: named approver for every post, compliance review for price, yield, rewards, listings and token releases

## Common questions

### Can crypto companies use AI to write social media posts?

They can use AI to draft them, but a named person should approve every public post. The one place to relax that is a support bot limited to approved documentation. In the EU, posts can be marketing communications under MiCA and must be fair, clear, not misleading and consistent with the white paper where one is required. In the UK, crypto promotions must use a permitted route and carry risk warnings.

### Should an AI agent have access to a crypto wallet?

Not to any wallet or credential that can sign, deploy or move funds. Chainalysis attributed the largest 2025 losses to attacks on private key infrastructure and signing processes, and Binance said a compromised internal AI tool was part of how attackers reached its signing service in October 2026. An agent with tool access adds another path to those systems. Read-only analytics through a data provider is a safer alternative.

### What changed for crypto firms in the EU on July 1, 2026?

MiCA's transitional period ended. ESMA said providers without authorization must stop onboarding EU clients and stop marketing and solicitation, with serving EU clients from outside the EU allowed only at the client's own initiative.

### How should Web3 teams measure the results of incentive programs and grants?

Record the spend and the expected outcome when each decision is made, then grade at 90 days on retained users, integrations still live and milestones delivered, rather than on first-week volume or deposits.

## Sources and notes

- [Chainalysis, 2025 crypto theft reaches $3.4 billion](https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/), December 18, 2025. Vendor research from a blockchain analytics company; figures cover January to early December 2025.
- [ESMA, Interactive single rulebook: MiCA Article 7, marketing communications](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-7-marketing-communications). Regulation text; Articles 29 and 53 set parallel rules for other token types.
- [ESMA, Public statement on the end of the MiCA transitional period](https://www.esma.europa.eu/sites/default/files/2026-06/ESMA75-113276571-1710_Public_Statement_MiCA_transitional_period_ends.pdf), June 23, 2026. Supervisory statement; national authorities apply it.
- [Financial Conduct Authority, Cryptoasset firms marketing to UK consumers](https://www.fca.org.uk/firms/cryptoassets/marketing-uk-consumers). Regulator guidance; the UK's wider crypto regime is still being implemented.
- [US Securities and Exchange Commission, SEC charges Kim Kardashian for unlawfully touting crypto security](https://www.sec.gov/news/press-release/2022-183), October 3, 2022. Settled without admitting or denying findings.
- [Orrick, The CLARITY Act stalls in the Senate](https://www.orrick.com/en/Insights/2026/10/The-CLARITY-Act-Stalls-in-the-Senate-Whats-Next-for-Digital-Asset-Regulation), October 2026. Law firm summary; US market structure rules are still in proposal.
- The infrastructure provider and its 90-day finding are made up to show the method, with no measured study behind them.
- [Binance, initial report on the October 29 incident](https://www.binance.com/en/blog/community/3229153443759566763), November 3, 2026. The exchange's own account, and its investigation is still open.

[ESMA, Interactive single rulebook: MiCA Article 87, inside information](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-87-inside-information). Regulation text.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Build Order for Crypto and Digital Assets. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/the-build-order-for-crypto-and-digital-assets/](https://lowob.com/research/the-build-order-for-crypto-and-digital-assets/)

BibTeX

```
@online{lowob2026thebuildorderforcryptoan,
  author  = {{lowob RESEARCH}},
  title   = {The Build Order for Crypto and Digital Assets},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/the-build-order-for-crypto-and-digital-assets/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the October 2026 Binance theft and what it means for AI tools near signing systems, plus the 2027 US and UK dates, and set out when a support bot can answer without an approver.
- December 23, 2026: Corrected when unpublished token news counts as inside information under MiCA, and labeled the example company as made up.
- Nov 16, 2026: First published.

## Next move

List every bot and agent that can post under your project's name, and every credential each one holds. If any list contains a key that can sign, remove it this week, before any new tool is added.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
