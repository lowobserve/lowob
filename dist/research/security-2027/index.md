# Security in 2027: Keys, Agents and the Custody Problem

Source: https://lowob.com/research/security-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-24
Function: Strategy

> Summary: Binance lost about $6.3B in October 2026, the largest crypto theft on record. What crypto and AI agent security look like in 2027 and what to fix now.

*Updated December 24, 2026 · Next review: March 2027*

**IN SHORT:** The biggest security losses of 2026 came from attackers getting inside companies' own systems and signing withdrawals with the company's keys, while smart contract bugs caused many incidents but only a small share of the money. Binance lost about $6.3 billion in October 2026, the largest crypto theft on record, and North Korea-linked groups took about two-thirds of hack losses in the first half of the year. AI tools can open the same door. Binance's own report names a compromised internal AI tool among the steps, and a Wiz scan found about 70% of internet-exposed MCP servers hand their tool list to anyone. In 2027, treat every system that can sign or call a tool as a vault.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Binance lost about $6.3 billion on October 29, 2026; investigators attribute it to North Korean groups | Oct 2026 | [The Block](https://www.theblock.co/news/business/2026-10-30-binance-hack-largest-crypto-hack-north-korea-432225) |
| The Binance attacker used EIP-7702 to turn a hot wallet into a sweeper it controlled, with 50 pre-signed authorizations | Oct 2026 | [The Block](https://www.theblock.co/news/business/2026-10-30-binance-hack-largest-crypto-hack-north-korea-432225) |
| Bitget lost about $387.5 million after attackers used a zero-day in third-party security appliances to reach its wallet systems | Oct 2026 | [The Hacker News](https://thehackernews.com/2026/10/bitget-confirms-third-party-zero-day.html) |
| Crypto hacks totaled $2.369 billion across 312 incidents in 2026 before the Binance theft | Oct 2026 | [DefiLlama](https://defillama.com/hacks) |
| North Korea-linked groups took about $643 million, roughly 66% of H1 2026 hack losses | Jul 2026 | [TRM Labs](https://trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion) |
| More than $3.4 billion was stolen from crypto in 2025, with North Korea taking at least $2.02 billion | Dec 2025 | [Chainalysis](https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/) |
| About 70% of internet-exposed MCP servers return their full tool catalog to an anonymous caller | Jul 2026 | [Wiz Research](https://www.wiz.io/blog/the-risk-hiding-behind-exposed-mcp-servers) |
| The FBI recorded $893 million in AI-linked fraud losses in 2025, the first year it counted them | Apr 2026 | [The Block on FBI IC3](https://www.theblock.co/amp/post/397134/fbi-says-crypto-related-fraud-losses-hit-record-11-4-billion-in-2025-with-seniors-bearing-the-brunt) |

## The short version, in numbers

| Number | What it tells you | Source |
| --- | --- | --- |
| ~$6.3B | Binance theft, the largest on record | [The Block](https://www.theblock.co/news/business/2026-10-30-binance-hack-largest-crypto-hack-north-korea-432225) |
| ~$8.7B | Stolen from January 1 to October 31, 2026, across 327 incidents (DefiLlama counts $8.74B) | [StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/) |
| 76% | Share of H1 2026 losses from infrastructure and operational compromises, which were only about 15% of incidents | [TRM Labs](https://trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion) |
| $219,000 | Median hack in H1 2026, against a mean of $4.7M | [TRM Labs](https://trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion) |
| $11.4B | Crypto-related fraud losses reported to the FBI in 2025, a record | [The Block on FBI IC3](https://www.theblock.co/amp/post/397134/fbi-says-crypto-related-fraud-losses-hit-record-11-4-billion-in-2025-with-seniors-bearing-the-brunt) |
| 1 in 6 | Cloud environments with MCP that expose at least one MCP server to the internet | [Wiz Research](https://www.wiz.io/blog/the-risk-hiding-behind-exposed-mcp-servers) |

## How much crypto was stolen in 2026?

About $8.7 billion through the end of October, which would make 2026 the worst year on record, and most of it came from one incident.

DefiLlama counted about $8.74 billion stolen across 327 incidents from January 1 to October 31, 2026 ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)). Up to October 27, before Binance, its count was $2.369 billion across 312 incidents ([DefiLlama](https://defillama.com/hacks)), so Binance's roughly $6.3 billion is more than 70% of the total. TRM's estimate points to the same place, because it puts North Korea-linked theft at about $7.4 billion in 2026 and calls that about 85% of all hack value ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)). For comparison, Chainalysis put 2025 at more than $3.4 billion ([Chainalysis](https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/)).

Counts differ by tracker. TRM Labs recorded about $972 million stolen in H1 2026 across 207 incidents, the most incidents it has seen in any six months, while losses fell by more than half from H1 2025's $2.3 billion ([TRM Labs](https://trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion)). Then the second half brought Bitget in September and Binance in October.

Chart: **lowob** RESEARCH. Selected large 2026 thefts, so it isn't a full ranking. Tectonic lost $120.4 million in August, of which $111.2 million was reversed, and the Coldcard wallet thefts ran to about $116 million from July 30. Both are listed in [**lowob**'s Binance explainer](https://lowob.com/research/binance-hack-2026-explained/). Source: The Block, DefiLlama, TRM Labs and StealthEx, 2026.

![Bar chart of selected large 2026 crypto thefts. Binance at about $6.3 billion is far ahead of Bitget at $387.5 million, KelpDAO at $292 million, Drift Protocol at $285 million, Tectonic at $120.4 million (mostly reversed), Coldcard wallets at about $116 million, the Ledger supply chain attack at $93 million and CoinDCX at $16 million.](https://lowob.com/assets/research/2027/security-2027-1.svg)

Chart: **lowob** RESEARCH.

TRM's breakdown explains why it looks that way. Smart contract exploits were 125 of the 207 H1 incidents but a small share of losses, while infrastructure and operational compromises (stolen keys, seed phrases, hijacked servers) were about 15% of incidents and about 76% of losses ([TRM Labs](https://trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion)). So contract bugs cause most of the incidents, but most of the money leaves through operations.

## What happened at Binance, and what changes because of it

Attackers got inside Binance's infrastructure, prepared for at least a day and a half, then drained hot wallets across many chains at once.

Binance's first findings pointed to a compromised DevOps engineer's laptop and unauthorized access to a service container, and co-CEO Richard Teng said the attack was more complex than one employee's permissions. Its November 3 report filled in the steps. The attackers used fake recruitment interviews, a tampered software download and a compromised internal AI tool to get onto a machine inside the company, and from there they reached an internal wallet signing service ([Binance](https://www.binance.com/en/blog/community/3229153443759566763)). TRM Labs saw the attacker fund a wallet through Tornado Cash and test malicious code at least 36 hours before the theft. On Ethereum, the attacker used EIP-7702 (an upgrade that lets an ordinary wallet temporarily run contract code) to turn a Binance hot wallet into a sweeper it controlled, preparing 50 pre-signed authorizations so at least one would stay valid. Coordinated transfers on nine other chains also suggested the signing systems themselves had been reached ([The Block](https://www.theblock.co/news/business/2026-10-30-binance-hack-largest-crypto-hack-north-korea-432225)).

Chainalysis, Elliptic and TRM all attribute the theft to North Korean groups, and TRM links it to the team behind the $1.5 billion Bybit hack in February 2025 ([The Block](https://www.theblock.co/news/business/2026-10-30-binance-hack-largest-crypto-hack-north-korea-432225); [FBI](https://www.ic3.gov/PSA/2025/PSA250226)). On October 31 the FBI said the same about Binance and named the group TraderTraitor ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/)). The attacker swapped $325 million of stablecoins into ETH in about 20 minutes, apparently to get ahead of stablecoin issuers' freezes. Binance said it would cover user losses, buying about $1.3 billion of assets to do so ([The Block](https://www.theblock.co/news/business/2026-10-30-binance-hack-largest-crypto-hack-north-korea-432225)). Binance put the frozen amount at about $3 billion at first and about $2.85 billion in its November report ([Binance](https://www.binance.com/en/blog/community/3229153443759566763)), while TRM counted about $2.7 billion ([CryptoTicker](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/)). Separately, Binance began halting services across EU countries from July 1, 2026 after failing to secure MiCA approval ([Euronews](https://www.euronews.com/business/2026/06/25/binance-to-halt-crypto-services-across-eu-countries-after-failing-to-secure-mica-approval)).

Three things change for 2027. Hot wallets get smaller and slower, because exchanges will hold less in them and add delays to large withdrawals. EIP-7702 authorizations become something to monitor, since a valid signature can now hand a wallet's behavior to someone else. Employee devices are also in scope, because the entry point was a laptop.

If you already know all this, the control to look at first is a policy engine. It sits between your signing system and the chain and refuses transfers that break rules (destination allowlists, velocity limits, time delays), and it should run on keys the DevOps team can't reach.

## North Korea is the main threat actor

Most money stolen in crypto now goes to one state.

TRM puts North Korea's share of global crypto theft at 22% in 2022, 37% in 2023, 39% in 2024 and 64% in 2025 ([crypto.news on TRM Labs](https://crypto.news/trm-labs-north-korea-linked-hackers-drive-76-of-2026-crypto-thefts/)). In H1 2026, North Korea-linked activity accounted for about $643 million, roughly 66% of losses, including April's KelpDAO ($292 million) and Drift Protocol ($285 million) incidents ([TRM Labs](https://trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion)). Bitget and Binance came after that. Bitget says its own analysis points to North Korean attackers ([The Hacker News](https://thehackernews.com/2026/10/bitget-confirms-third-party-zero-day.html)), and the FBI named a North Korean group for Binance. With both in, TRM puts the 2026 share at about 85%, or about 45% if you leave Binance out ([StealthEX](https://stealthex.io/blog/2026-crypto-hacks-report/)).

*Chart: **lowob** RESEARCH. Source: TRM Labs via crypto.news, Apr 2026; TRM Labs H1 2026 report.*

![Bar chart: North Korea-linked share of crypto hack losses was 22% in 2022, 37% in 2023, 39% in 2024, 64% in 2025 and 66% in H1 2026.](https://lowob.com/assets/research/2027/security-2027-2.svg)

Chart: **lowob** RESEARCH.

Chainalysis counted at least $2.02 billion stolen by North Korea in 2025, up 51%, with an all-time lower bound of $6.75 billion. It found North Korea behind 76% of service compromises in 2025 and observed a laundering cycle of about 45 days ([Chainalysis](https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/)). The 45-day window matters: it's how long freezes and exchange blocks have to work.

Plan for a patient, well-funded attacker who goes after people and infrastructure, which means hiring checks, device management and signing controls on top of code audits.

## Keys and the supply chain

In 2026 the attack path often ran through vendors and tools before it reached a wallet.

Bitget's $387.5 million loss started with a zero-day in third-party security and network appliances. Attackers deployed a web shell, moved into Bitget's production wallet job server, obtained high-level internal credentials and issued withdrawal commands that bypassed risk controls. The earliest malicious activity dated to August 31, more than three weeks before the theft on September 25. Circle, Tether and NEAR Intents froze only about $1.1 million ([The Hacker News](https://thehackernews.com/2026/10/bitget-confirms-third-party-zero-day.html)).

DefiLlama's list shows the same pattern at smaller sizes: a $93 million Ledger supply chain attack on October 9, a $16 million CoinDCX hot wallet key compromise on October 21, and a $4.21 million Gamdom loss from a key leaked via infrastructure on October 13 ([DefiLlama](https://defillama.com/hacks)).

If you line up the main incidents from late September and October by how the attackers got in, the pattern is hard to miss:

| Incident | Date | Loss | How attackers got in | Source |
| --- | --- | --- | --- | --- |
| Binance | Oct 29, 2026 | ~$6.3B | Fake job interviews, a tampered download and a compromised AI tool led to an inside machine, then the wallet signing service; EIP-7702 sweeper | [The Block](https://www.theblock.co/news/business/2026-10-30-binance-hack-largest-crypto-hack-north-korea-432225), [Binance](https://www.binance.com/en/blog/community/3229153443759566763) |
| Bitget | Sep 24 to 25, 2026 | ~$387.5M | Zero-day in third-party security appliances, then lateral movement to wallet servers | [The Hacker News](https://thehackernews.com/2026/10/bitget-confirms-third-party-zero-day.html) |
| Ledger | Oct 9, 2026 | $93M | Supply chain attack on frontend and infrastructure | [DefiLlama](https://defillama.com/hacks) |
| CoinDCX | Oct 21, 2026 | $16M | Hot wallet key compromised | [DefiLlama](https://defillama.com/hacks) |
| X100 | Oct 24, 2026 | $4.75M | Flash-loan governance attack | [DefiLlama](https://defillama.com/hacks) |
| Gamdom | Oct 13, 2026 | $4.21M | Key leaked via infrastructure | [DefiLlama](https://defillama.com/hacks) |
| NEAR Intents | Oct 1, 2026 | $3.8M | Bridge logic flaw | [DefiLlama](https://defillama.com/hacks) |

In this table, only the X100 governance attack and the NEAR Intents bridge flaw, both under $5 million, are failures of on-chain code or design. Every loss above $10 million in it came through people, vendors, infrastructure or keys. April's two biggest thefts aren't in the table, but they came down to setup and signing as well. KelpDAO's loss ran through a bridge route configured with a single verifier, and Drift's used pre-signed admin transactions ([**lowob**'s crypto projects list](https://lowob.com/research/top-100-crypto-projects-2027/)).

Individuals are targets too. Chainalysis counted 158,000 personal wallet compromises affecting 80,000 victims and $713 million in 2025 ([Chainalysis](https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/)).

If you hold assets, list every vendor whose software runs inside the network that can reach your signing systems. That list is your attack surface.

## AI agents are the new attack surface

An AI agent that can call tools is effectively holding a set of keys behind a chat window, and many of them are exposed.

MCP (Model Context Protocol) is the standard way AI agents connect to tools and data. Wiz Research found MCP in about 80% of cloud environments, and about 1 in 6 of those had at least one internet-exposed MCP server. Of exposed servers, about 70% returned their full tool catalog to an anonymous caller, about 42% returned real data when a tool was called and about 10% exposed a sensitive backend. A small but confirmed share could be pushed into fetching cloud metadata and leaking temporary credentials. Nearly all exposed servers still used the original November 2024 protocol version, which predates the authentication added in March 2025 ([Wiz Research](https://www.wiz.io/blog/the-risk-hiding-behind-exposed-mcp-servers)).

*Chart: **lowob** RESEARCH. Source: Wiz Research, Jul 2026.*

![Bar chart: of internet-exposed MCP servers in Wiz's scan, 70% return their tool list to anyone, 42% return real data and 10% expose a sensitive backend.](https://lowob.com/assets/research/2027/security-2027-3.svg)

Chart: **lowob** RESEARCH.

Put the two halves of this report together and you can see the 2027 risk. If an agent with access to a CRM, a payments API or a wallet can be reached without authentication, it gives an attacker the same position the Binance attacker built by hand. When an agent is authenticated, prompt injection (hidden instructions in content the agent reads) is how an attacker steers it. A compromised internal AI tool was already one of the steps at Binance, so give the AI tools your staff use the same access review as the laptops they run on.

For controls, see the [AI agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/), [what are AI guardrails](https://lowob.com/research/what-are-ai-guardrails/) and [what is an AI kill switch](https://lowob.com/research/what-is-an-ai-kill-switch/). If you sell agents, expect buyers to ask the questions in the [AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/).

## AI-enabled fraud is now counted

The FBI started tracking AI-assisted fraud in 2025, and its first number is already large.

The FBI's 2025 Internet Crime Report recorded $20.9 billion in total losses and a record $11.4 billion in crypto-related losses from 181,565 complaints, including $7.2 billion from crypto investment fraud. It flagged 22,364 complaints involving AI, with $893 million in losses; $632 million of that came from investment scams, and about $658.7 million of AI-flagged losses also involved crypto ([The Block on FBI IC3](https://www.theblock.co/amp/post/397134/fbi-says-crypto-related-fraud-losses-hit-record-11-4-billion-in-2025-with-seniors-bearing-the-brunt)). AI-generated emails and voice cloning drove more than $30 million of business email compromise losses, and the FBI notes deepfaked voices in job interviews used to place attackers inside companies ([iTnews](https://www.itnews.com.au/news/ai-assisted-fraud-makes-big-debut-in-fbis-cybercrime-stats-624819)).

That last point links back to North Korea, whose groups are known for getting people hired inside crypto firms, so a deepfaked interview is now a credible route to a privileged laptop. Binance's report describes fake recruitment interviews as part of its attack too ([Binance](https://www.binance.com/en/blog/community/3229153443759566763)), which means job interviews need care whichever side of the table your staff are on.

## Custody and what regulators will ask in 2027

Regulators will ask who holds the keys, how withdrawals are approved and how fast you can stop one.

The new rules arrive in stages. The EU's MiCA transition period already ended on July 1, 2026, the GENIUS Act for US stablecoins takes effect on January 18, 2027, and the UK's crypto regime goes live on October 25, 2027 (**lowob** RESEARCH; see [stablecoins in 2027](https://lowob.com/research/stablecoins-2027-genius-act/) and [crypto market structure in 2027](https://lowob.com/research/crypto-market-structure-2027/)). After Bybit, Bitget and Binance, supervisors and auditors are likely to focus on hot wallet limits, key ceremony records, vendor access to signing systems and incident response times (**lowob** RESEARCH).

Prepare one document that answers where every key lives, who can approve what, which third parties can reach signing systems, and how long it takes to freeze outflows. If you can't fit that on a page, you aren't ready for the questions.

## Three scenarios for 2027

| Scenario | What happens | Signs it's happening |
| --- | --- | --- |
| **Base case (lowob view)** | Fewer but larger infrastructure attacks on exchanges and custodians, mostly North Korea-linked; public incidents involving compromised AI agents with tool access; exchanges shrink hot wallets. | Exchanges publishing hot wallet ratios; MCP-related breach disclosures; continued high North Korea share in TRM and Chainalysis reports. |
| **Better** | Policy engines, withdrawal delays and freezes cut losses; MCP authentication becomes default. | Lower annual totals; faster stablecoin freezes; Wiz-style scans showing fewer exposed servers. |
| **Worse** | Another multi-billion exchange theft; an AI agent breach moves money or data at scale; insurance capacity shrinks. | New record theft; regulators ordering withdrawal limits; agent-related incident reports in filings. |

## Key dates to watch

| When | What | Why it matters |
| --- | --- | --- |
| Dec 2026 to Jan 2027 | Chainalysis and TRM annual crypto crime reports | Official 2026 totals and North Korea share (**lowob** RESEARCH) |
| Jan 18, 2027 | GENIUS Act effective | US stablecoin issuers' security and freeze duties (**lowob** RESEARCH) |
| Apr 2027 (expected) | FBI 2026 Internet Crime Report | Second year of AI-linked fraud data ([iTnews](https://www.itnews.com.au/news/ai-assisted-fraud-makes-big-debut-in-fbis-cybercrime-stats-624819)) |
| Oct 25, 2027 | UK crypto regime goes live | Custody and operational resilience rules for UK firms (**lowob** RESEARCH) |

## The case against this view

The view here is that infrastructure compromise drives most losses. The counterargument is that 2026 is distorted by one event: without Binance, the 2026 total to late October is about $2.4 billion, below 2025's $3.4 billion, and TRM's H1 data shows losses falling while incidents rose. On that reading, smaller, more frequent attacks are the real trend. North Korea's share for 2026 also drops to about 45% without Binance, which is under the half that the call on this page depends on.

On AI agents, the counterargument is that an exposed server is a long way from a theft. Wiz measured exposure and didn't report losses, and this research found no verified large-dollar theft through an MCP server. Binance's report does name a compromised internal AI tool, but as one step among several.

The largest 2027 losses are still likely to come from compromised infrastructure and signing systems, a pattern that held through Bybit, Bitget and Binance, all attributed to the same state actor.

## Glossary

- **Hot wallet:** a wallet whose keys are online so it can send funds quickly.
- **Signing infrastructure:** the systems that approve and sign transactions with a company's keys.
- **EIP-7702:** an Ethereum upgrade that lets an ordinary wallet run contract code via a signed authorization.
- **Sweeper:** code that automatically moves any funds arriving at a wallet to an attacker.
- **Zero-day:** a software flaw attackers use before the vendor has a fix.
- **MCP (Model Context Protocol):** a standard for connecting AI agents to tools and data.
- **Prompt injection:** hidden instructions in content that make an AI agent act against its user.
- **Policy engine:** software that checks each transaction against rules before it is signed.

## The 2027 call

**The call:** the largest crypto thefts of 2027 will again come from compromised infrastructure and signing systems at centralized platforms, North Korea-linked groups will take more than half of hack losses, and at least one public breach will involve an AI agent or MCP server with tool access.

**What would prove this wrong:** Chainalysis or TRM 2027 data showing smart contract exploits as the largest loss category; North Korea's share falling below half; or no disclosed agent-related security incident in 2027.

## What lowob would do

1. **Cap hot wallets.** Keep only what you need for a day of withdrawals online, and add a delay for large ones.
2. **Put a policy engine in front of signing.** Use allowlists and velocity limits, and require a human approval for anything unusual.
3. **Audit vendor access.** List every third-party product inside the network that can reach your keys.
4. **Lock down MCP servers.** Don't expose one to the internet without authentication, and inventory every server your agents use.
5. **Harden hiring.** Run live identity checks for remote hires with privileged access, and tell engineers not to run anything a recruiter sends them on a work machine.

This isn't legal advice; check your regulator's custody rules with counsel.

## Common questions

**What was the biggest crypto hack in 2026?**
Binance lost about $6.3 billion on October 29, 2026, the largest crypto theft on record. Investigators attribute it to North Korean groups.

**How did the Binance hack happen?** Binance's November 3 report says attackers used fake job interviews, a tampered download and a compromised internal AI tool to get onto a machine inside the company, then reached its wallet signing service. They used EIP-7702 to turn a hot wallet into a sweeper and moved funds across ten chains.

**How much crypto was stolen in 2026?** DefiLlama counted about $8.74 billion across 327 incidents from January 1 to October 31, 2026, which would be a record. Before the Binance theft its count was $2.369 billion.

**How much crypto does North Korea steal?**
Chainalysis counted at least $2.02 billion in 2025. TRM Labs says North Korea-linked groups took about 66% of hack losses in H1 2026, before the Bitget and Binance thefts.

**How was Bitget hacked?**
Attackers used a zero-day in third-party security appliances, moved into Bitget's wallet systems and issued fraudulent withdrawals, taking about $387.5 million on September 25, 2026.

**Are MCP servers a security risk?** They can be. Wiz found about 1 in 6 of the cloud environments that have MCP expose a server to the internet, and about 70% of exposed servers return their tool list to anyone.

**How much fraud uses AI?**
The FBI recorded $893 million in AI-linked fraud losses in 2025 across 22,364 complaints, the first year it tracked them. It says the true figure may be higher.

## Next move

Draw your signing path on one page, with every person, laptop, vendor product and agent that can cause a withdrawal or call a payment tool. Anything on that page without a second approval step is your first 2027 fix.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Method and limits

The sources are incident trackers (DefiLlama), blockchain analytics reports (Chainalysis, TRM Labs), incident coverage (The Block, The Hacker News, BleepingComputer, CryptoTicker, StealthEX), Binance's own report, security research (Wiz) and FBI data (via The Block and iTnews). Trackers count differently, so totals don't match; each source's figure is shown. The 2026 total is DefiLlama's, as StealthEX reports it, and it stops at October 31. Attribution comes from the FBI, analytics firms and companies rather than court findings. Items marked **lowob** RESEARCH are the firm's own view or facts carried from earlier verified research. This is not legal, security certification or investment advice.

## References

1. The Block, "Inside the largest crypto hack on record," Oct 2026. https://www.theblock.co/news/business/2026-10-30-binance-hack-largest-crypto-hack-north-korea-432225
2. The Hacker News, "Bitget confirms third-party zero-day," Oct 2026. https://thehackernews.com/2026/10/bitget-confirms-third-party-zero-day.html
3. DefiLlama, hacks dashboard (as of Oct 27, 2026). https://defillama.com/hacks
4. TRM Labs, "H1 2026 crypto hacks reach record high as losses fall below USD 1 billion," 2026. https://trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion
5. crypto.news, "TRM Labs: North Korea-linked hackers drive 76% of 2026 crypto thefts," Apr 2026. https://crypto.news/trm-labs-north-korea-linked-hackers-drive-76-of-2026-crypto-thefts/
6. Chainalysis, "Crypto hacking and stolen funds," Dec 2025. https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/
7. FBI IC3, PSA on Bybit theft, Feb 2025. https://www.ic3.gov/PSA/2025/PSA250226
8. Wiz Research, "The risk hiding behind exposed MCP servers," Jul 2026. https://www.wiz.io/blog/the-risk-hiding-behind-exposed-mcp-servers
9. The Block, "FBI says crypto-related fraud losses hit record $11.4 billion in 2025," Apr 2026. https://www.theblock.co/amp/post/397134/fbi-says-crypto-related-fraud-losses-hit-record-11-4-billion-in-2025-with-seniors-bearing-the-brunt
10. iTnews, "AI-assisted fraud makes big debut in FBI's cybercrime stats," Apr 2026. https://www.itnews.com.au/news/ai-assisted-fraud-makes-big-debut-in-fbis-cybercrime-stats-624819
11. [BleepingComputer: FBI links Binance heist to North Korean hackers](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/), Oct 2026.
12. [CryptoTicker: the Binance hack and other large crypto hacks](https://cryptoticker.io/en/biggest-crypto-hacks-in-history-binance/), 2026.
13. [StealthEX: report on 2026 crypto hacks](https://stealthex.io/blog/2026-crypto-hacks-report/), 2026.
14. [Binance: initial report on the October 29 incident](https://www.binance.com/en/blog/community/3229153443759566763), Nov 2026.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Security in 2027: Keys, Agents and the Custody Problem. **lowob**. Published November 30, 2026, updated December 24, 2026. [https://lowob.com/research/security-2027/](https://lowob.com/research/security-2027/)

BibTeX

```
@online{lowob2026security2027,
  author  = {{lowob RESEARCH}},
  title   = {Security in 2027: Keys, Agents and the Custody Problem},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-11-30},
  url     = {https://lowob.com/research/security-2027/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/security-2027/#figure-1](https://lowob.com/research/security-2027/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Corrected Wiz's 1 in 6, which counts only the cloud environments that have MCP.
- December 23, 2026: Added what Binance's November report says about how the attackers got in, DefiLlama's $8.74 billion total for January to October, and TRM's North Korea share without Binance.
- December 23, 2026: Added the FBI's attribution of the Binance theft and sources for the frozen funds, and narrowed the claims about how the year's attackers got in.
- Nov 30, 2026: First published.
- **Next review, Mar 2027:** add Chainalysis and TRM full-year 2026 figures, Binance's final incident report, any agent-related breaches.
