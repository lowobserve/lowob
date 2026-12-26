# OpenAI and Anthropic Say Unreleased Models Found Weaknesses in Widely Used Internet Encryption

Source: https://lowob.com/news/openai-anthropic-encryption-weakness-statement/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-06
Updated: 2026-12-23

> Summary: Both labs say unreleased models found weaknesses in the math behind some internet encryption. Both moved their post-quantum plans to early 2027.

**IN SHORT:** Both labs say their own unreleased models found weaknesses in the math behind some internet encryption, and both moved their post-quantum migration to the first half of 2027.

![Steps: Put a dated migration plan on your roadmap.; Start with an inventory of every place you use RSA or elliptic curve keys.](https://lowob.com/assets/news/visuals/openai-anthropic-encryption-weakness-statement-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

In a joint statement on December 5, the two labs said researchers at each company, testing models that aren't public yet, separately found weaknesses in the math behind some of the encryption that protects internet traffic. They reported it to the US government, which referred to it in the December 2 NSA guidance, and they won't publish their methods. Both say the new post-quantum standards from NIST (encryption built on different math) aren't affected and there's no immediate public threat, but both are moving their own migration from "several years out" to the first half of 2027.

## Why it matters

If your product signs, encrypts or stores keys with RSA or elliptic curves, and most crypto wallets do, plan as if this reaches you. The first half of 2027 is a date for the labs' own systems, with their critical ones finishing earlier, and not a deadline for yours, but it's a pretty good sign of how soon they think the work needs doing.

## What lowob would do

1. Put a dated migration plan on your roadmap.
2. Start with an inventory of every place you use RSA or elliptic curve keys.

## If you already know this

The statement doesn't say which schemes are weakened, so treat that as unknown. And read "no immediate threat" as a statement about today, since both labs still moved their own dates up.

It also helps to read this next to the [NSA guidance from three days earlier](https://lowob.com/news/nsa-post-quantum-guidance-crypto-selloff/), because each one leaves out something the other covers.

|  | NSA, December 2 | OpenAI and Anthropic, December 5 |
| --- | --- | --- |
| Written for | National security systems and their vendors | Everyone, as a public statement |
| What's affected | Some cryptographic systems in use, with vulnerable public-key algorithms and signatures to inventory | Some of the encryption that protects internet traffic, with no schemes named |
| Date | None set, "immediately accelerate" | First half of 2027 for the labs' own systems |
| Where to start | Firmware signatures and hardware roots of trust | Follow the NSA's steps |

So take the order of work from the NSA and the pace from the labs. Firmware and hardware keys go first because they're the hardest to replace later. Next comes anything that has to stay secret for years, since the NSA says adversaries are already storing encrypted data to break later. A login token that expires in an hour can wait behind both. If a vendor holds your keys, ask for its migration date in writing, because its schedule is the one you'll be living with.

## Read next

- [NSA Tells National Security Systems to Move to Post-Quantum Encryption Now. Bitcoin Fell 15%](https://lowob.com/news/nsa-post-quantum-guidance-crypto-selloff/)
- [AI Regulation Tracker 2027: Every Date That Affects Commercial Teams](https://lowob.com/research/ai-regulation-tracker/)

## Go deeper

- [Docker Fixes a Sandboxes Flaw That Could Send Developers' AI API Keys to an Attacker](https://lowob.com/news/docker-sandboxes-ai-api-key-flaw/)
- [Microsoft Asks Congress for a Frontier AI Safety Law, Including Power to Halt Dangerous Releases](https://lowob.com/news/microsoft-frontier-ai-safety-law-proposal/)
- [UK AI Security Institute Says Safety Methods Lag AI Progress and Promises Draft Voluntary Standards](https://lowob.com/news/uk-ai-security-institute-letter-standards/)

## Sources

- [OpenAI and Anthropic joint statement, Dec 5](https://openai.com/index/joint-statement-recent-advances-cryptography/)

*Checked December 6, 2026. Written by **lowob** NEWSDESK.*
