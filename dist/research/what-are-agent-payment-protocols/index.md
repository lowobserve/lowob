# What Are Agent Payment Protocols? x402, AP2 and Others Explained

Source: https://lowob.com/research/what-are-agent-payment-protocols/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Revenue

> Summary: Agent payment protocols let software pay software with a permission trail. x402, AP2, ACP, MPP and the card networks' versions compared side by side.

**An agent payment protocol is a shared set of rules that lets an AI agent pay a merchant or an API on someone's behalf, with a verifiable trail of what that person allowed.** x402 and MPP are built around paying per request, mostly in stablecoins, while AP2 and ACP focus on authorization and checkout. Visa and Mastercard extend card tokens to agents.

**IN SHORT:** Card checkouts assume a human is there to click "buy." Agent payment protocols swap that click for signed proof of intent and a machine-readable way to ask for, make and confirm a payment. Six of them matter right now, and for the most part they stack on each other rather than compete.

## Key facts

|  |  |
| --- | --- |
| What they do | Let software pay software, with proof of authorization |
| Main protocols | x402, AP2, ACP, MPP, Visa Trusted Agent Protocol, Mastercard Agent Pay |
| Oldest of the six | Mastercard Agent Pay, announced April 29, 2025 |
| Newest of the six | MPP (Stripe and Tempo), March 18, 2026 |
| x402 governance | x402 Foundation at the Linux Foundation, operational July 14, 2026, 40 member organizations |
| AP2 governance | Donated by Google to the FIDO Alliance, April 29, 2026 |
| x402 facilitator fee (Coinbase) | First 1,000 onchain transactions a month free, then $0.001 each |
| Typical per-call price in the wild | $0.01 to $0.05 a call for most endpoints on Nansen's data API, with some at $0.25 to $4 |

## What problem do agent payment protocols solve?

They answer three questions that card checkout never had to, which are whether a real person authorized this, whether the agent is who it says it is, and how a machine pays a few cents without filling in a signup form. Google's AP2 announcement frames it as authorization, authenticity and accountability.

Right now, an agent that wants to buy something either fills in a card form built for humans or uses a stored credential that has no record of what the person actually approved. If the purchase goes wrong, it's hard to prove who asked for what. Card fees and account creation also make no sense for small, frequent purchases, such as an agent paying for one API call.

Each protocol takes on a different piece of that problem, which is why you'll hear about several at once. For the bigger picture, see [what agentic commerce is](https://lowob.com/research/what-is-agentic-commerce/).

## How do the main protocols compare?

| Protocol | Rails | How the agent proves authorization | Who backs it | Status (Nov 2026) |
| --- | --- | --- | --- | --- |
| **x402** | Mostly stablecoins (USDC most common; any ERC-20 on EVM chains, SPL tokens on Solana). The Linux Foundation describes it as supporting cards to stablecoins | Signed payment payload sent in an HTTP header, verified by a facilitator | Contributed by Coinbase; stewarded by the x402 Foundation (Linux Foundation). Members include Google, Visa, Mastercard, Stripe, AWS, Cloudflare, Circle, Shopify | Live; V2 headers. Coinbase reports more than 100 million x402 payments on Base and Solana |
| **AP2** (Agent Payments Protocol) | Cards, stablecoins, real-time bank transfers | Mandates: signed digital contracts backed by verifiable credentials. The v0.2 spec has a Checkout Mandate and a Payment Mandate, where the launch version had Intent and Cart | Google, with 60+ organizations at launch including Mastercard, American Express, PayPal, Coinbase, Adyen; now at the FIDO Alliance | Open spec on GitHub; v0.2 covers "Human Not Present" purchases |
| **ACP** (Agentic Commerce Protocol) | Cards and other methods through the merchant's payment provider | Shared Payment Token, scoped to one merchant and one cart total | Stripe and OpenAI; Apache 2.0 | Live, with the spec still in beta; since March 2026 ChatGPT leads with merchants' own checkout and keeps Instant Checkout inside merchant apps |
| **MPP** (Machine Payments Protocol) | Stablecoins on Tempo; cards and buy now, pay later via Shared Payment Tokens; Visa card spec | Programmatic payment request and credential, per call or per session | Stripe and Tempo; Visa published a card spec and SDK the same day | Live through Stripe's PaymentIntents API |
| **Visa Trusted Agent Protocol** | Visa cards | Agent-specific cryptographic signatures on HTTP Message Signatures, aligned with IETF Web Bot Auth | Visa, built with Cloudflare | Available via Visa Developer Center; initial specs cover the Visa network only |
| **Mastercard Agent Pay** | Mastercard cards | Registered, verified agents using Mastercard Agentic Tokens; user-set limits | Mastercard, with Microsoft, IBM, Braintree, Checkout.com named at launch | Announced April 2025. US cardholders enabled by holiday season 2025, per Mastercard's September 2025 release |

> **If you already know this:** x402 and MPP are the "how does money move in one HTTP request" layer, and AP2, Trusted Agent Protocol and Agent Pay are the "prove the agent is allowed" layer. ACP is a checkout layer for merchants, and a single purchase can touch more than one of these. Google also has UCP, which covers the wider shopping journey on Google surfaces and works with AP2, so you'll find it in the guide to [agentic commerce](https://lowob.com/research/what-is-agentic-commerce/).

## How does an agent payment work, step by step?

The x402 flow is the simplest one to picture, so here it is, based on Coinbase's documentation:

![The x402 payment flow: the agent requests data, the API server replies 402 Payment Required with price and payee, the agent signs a payment and resends, the server asks a facilitator to verify, does the work, settles onchain through the facilitator, and returns 200 OK with the data and a payment response.](https://lowob.com/research/what-are-agent-payment-protocols/what-are-agent-payment-protocols-x402-flow.svg)

```
Agent                       API server                 Facilitator
  |  1. GET /data              |                            |
  |--------------------------->|                            |
  |  2. 402 Payment Required   |                            |
  |     PAYMENT-REQUIRED:      |                            |
  |     price, payee, options  |                            |
  |<---------------------------|                            |
  |  3. Sign payment, resend   |                            |
  |     PAYMENT-SIGNATURE      |                            |
  |--------------------------->|  4. Verify payment         |
  |                            |--------------------------->|
  |                            |  5. Valid                  |
  |                            |<---------------------------|
  |                            |  6. Do the work            |
  |                            |  7. Settle onchain         |
  |                            |--------------------------->|
  |  8. 200 OK + data          |                            |
  |     PAYMENT-RESPONSE       |                            |
  |<---------------------------|                            |
```

There are three things to notice. The price arrives inside the normal response, so there's no checkout page. The seller can charge a fixed price, authorize a maximum and settle only what was used, or batch many payments into one onchain transaction. And since verification is separate from settlement, the server can check the money is good before doing expensive work.

AP2 adds a step before all this. In the current v0.2 spec, if you won't be there to approve the purchase, you sign off on limits first (for example, a price cap), which it calls open mandates. When the agent finds a cart that fits, it signs a closed Checkout Mandate for the exact purchase and a Payment Mandate tied to it. If you are there, you approve the closed ones yourself. Either way, that signed chain is your audit trail. If you've read about Intent and Cart Mandates, those are the names from the 2025 launch.

## What does it cost, in practice?

The fees are fractions of a cent, but on a one-cent call they can still take a real share of the price, and your processor and network costs come on top. Here are two published examples:

- **Coinbase's x402 facilitator:** the first 1,000 onchain transactions each month are free, then $0.001 each. Verification is always free. Batch settlement can cover thousands of payments with one onchain transaction, and if Coinbase runs the batching for you it costs $0.0001 per payment voucher.
- **Nansen's data API:** accepts x402 (USDC on Base, Solana or Monad) and MPP on Tempo at $0.01 a call for basic endpoints and $0.05 for premium ones, though a few cost $0.25, $1 or $4. Most of those per-call endpoints need no API key.

**Worked example (illustrative):** say you sell an API at $0.01 a call and an agent makes 50,000 calls a month, so your revenue is $500. If each call settles as its own onchain transaction on Coinbase's facilitator, you pay for 49,000 transactions at $0.001, or $49, which is about 10% of revenue. If you let Coinbase batch them at $0.0001 a voucher, the same 50,000 calls cost $5, or 1%, plus $0.001 each time the buyer adds funds. So how you settle matters more to your margin than which protocol you pick.

## Which protocol is winning?

None of them yet, and they're converging more than they're competing. The x402 Foundation's premier members include Google, Visa, Mastercard and Stripe, the same companies behind the other protocols. Stripe supports both MPP and x402, and Visa built its MPP card spec on top of its Trusted Agent Protocol. Google and Coinbase also built an x402 extension for A2A, the agent-to-agent protocol that AP2 extends too (see [what the Agent2Agent protocol is](https://lowob.com/research/what-is-the-agent2agent-protocol/)).

The **lowob** view is to choose by the job you need done, whether that's payment, permission or checkout, since the names will change. Per-call payment for APIs and data is real today. Agent checkout for consumer goods depends on platforms (ChatGPT, Google) and is moving fast, and the card-network agent programs matter most if you already take cards at scale.

## What should you build now?

| If you are... | Build this | Skip for now |
| --- | --- | --- |
| An API or data seller | x402 (and MPP if you're on Stripe) with per-call pricing | Full checkout protocols |
| An ecommerce merchant on Stripe | A clean product feed and ACP for ChatGPT discovery, with your own checkout; watch MPP | Running your own stablecoin infrastructure |
| A B2B software vendor | Usage pricing that an agent can read, plus AP2 awareness for enterprise buyers | Crypto rails unless customers ask |
| A wallet or fintech | AP2 mandates and card network agent tokens | Picking one protocol exclusively |

This isn't for you yet if your customers buy annual contracts through procurement. In that case, agent payments can wait until a customer asks for them.

## What lowob would do

1. List every place a machine could pay you per use: API calls, data pulls, reports.
2. Price one endpoint per call and put it behind x402 on a testnet this week (Coinbase's facilitator supports Base Sepolia).
3. If you're on Stripe, ask your account team about MPP and ACP access.
4. Write your own "intent" rules covering what an agent may buy, the cap and who gets notified, because you'll need them whatever protocol wins.
5. Decide which stablecoin you'll accept and where it lands; see [what a stablecoin is](https://lowob.com/research/what-is-a-stablecoin/) if that's new.
6. Come back to this in 90 days, since these specs are still changing.

## Common questions

### What is an agent payment protocol?

An agent payment protocol is a shared set of rules that lets an AI agent pay a merchant or an API on a person's behalf, with proof of what the person allowed. It covers how the price is requested, how the agent proves it's authorized and how the payment settles.

### What is x402?

x402 is an open protocol that uses the HTTP 402 Payment Required status code so a server can ask for payment inside a normal web request. The client signs a payment, usually in USDC, resends the request and gets the resource. Coinbase contributed it to the x402 Foundation at the Linux Foundation.

### What is AP2?

AP2 is Google's Agent Payments Protocol, announced September 16, 2025. It uses signed digital contracts called mandates to prove what a user asked for and approved, and it works with cards, stablecoins and real-time bank transfers. Google donated it to the FIDO Alliance in April 2026.

### What's the difference between x402 and AP2?

x402 is a payment handshake that covers how a server asks for money and gets paid in one request. AP2 is a permission layer for how an agent proves a person authorized a purchase. They can work together, and Google and Coinbase built an A2A x402 extension for that.

### What is the Agentic Commerce Protocol?

ACP is an open standard from Stripe and OpenAI, released September 29, 2025 under Apache 2.0, for checkout between buyers, AI agents and merchants. It passes a Shared Payment Token scoped to one merchant and one cart total. In March 2026 OpenAI stopped leading with Instant Checkout, so most ChatGPT purchases now finish in the merchant's own checkout, and ACP also carries the product data behind ChatGPT's shopping results ([TechCrunch](https://techcrunch.com/2026/03/24/openais-plans-to-make-chatgpt-more-like-amazon-arent-going-so-well)).

### Which agent payment protocol should I build for first?

It depends on who pays you. If agents buy your API or data per call, add x402 or MPP, and if people buy your products through ChatGPT, look at ACP. If you sell to enterprises through Google's agent ecosystem, keep an eye on AP2.

### Do agent payments need crypto?

No. x402 and MPP lean on stablecoins, but MPP also takes cards and buy now, pay later through Stripe, and ACP, AP2, Visa and Mastercard all support cards.

### Who pays the fees on x402?

On Coinbase's hosted facilitator, the seller's first 1,000 onchain transactions each month are free, then $0.001 each, or $0.0001 per voucher when Coinbase runs batch settlement. Verification is free. Network gas and your own payment processor's terms are separate.

## Next move

A good place to start is picking one endpoint you'd happily sell for a cent and putting a 402 in front of it on testnet this week. Then read [what agentic commerce is](https://lowob.com/research/what-is-agentic-commerce/) to see where checkout protocols fit.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Coinbase Developer Platform: x402 overview](https://docs.cdp.coinbase.com/x402/welcome)
- [Coinbase Developer Platform: How x402 works](https://docs.cdp.coinbase.com/x402/core-concepts/how-it-works)
- [x402 Docs: HTTP 402](https://docs.x402.org/core-concepts/http-402)
- [Coinbase Developer Platform: x402 Facilitator](https://docs.cdp.coinbase.com/x402/seller/facilitator)
- [Linux Foundation: operational launch of the x402 Foundation (July 14, 2026)](https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications)
- [Google Cloud: Announcing Agent Payments Protocol (AP2) (September 16, 2025)](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol)
- [FIDO Alliance: Google donates Agent Payments Protocol to FIDO Alliance (April 29, 2026)](https://fidoalliance.org/google-donates-agent-payments-protocol-to-fido-alliance/)
- [AP2 specification, v0.2 (GitHub)](https://github.com/google-agentic-commerce/AP2/blob/main/docs/ap2/specification.md)
- [Stripe: Instant Checkout in ChatGPT and the Agentic Commerce Protocol (September 29, 2025)](https://stripe.com/newsroom/news/stripe-openai-instant-checkout)
- [Agentic Commerce Protocol](https://www.agenticcommerce.dev/)
- [TechCrunch: OpenAI moves away from Instant Checkout (March 24, 2026)](https://techcrunch.com/2026/03/24/openais-plans-to-make-chatgpt-more-like-amazon-arent-going-so-well)
- [Stripe: Introducing the Machine Payments Protocol (March 18, 2026)](https://stripe.com/blog/machine-payments-protocol)
- [Visa: card specification and SDK for Machine Payments Protocol (March 18, 2026)](https://corporate.visa.com/en/sites/visa-perspectives/innovation/visa-card-specification-sdk-for-machine-payments-protocol.html)
- [Visa: Trusted Agent Protocol (October 14, 2025)](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.21716.html)
- [Mastercard: Agent Pay (April 29, 2025)](https://www.mastercard.com/us/en/news-and-trends/press/2025/april/mastercard-unveils-agent-pay-pioneering-agentic-payments-technology-to-power-commerce-in-the-age-of-ai.html)
- [Nansen Docs: Agentic payments](https://docs.nansen.ai/getting-started/agentic-payments)

Last checked November 28, 2026, with x402 fees and members, AP2 mandates, ACP status, MPP and Nansen prices rechecked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Are Agent Payment Protocols? x402, AP2 and Others Explained. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/what-are-agent-payment-protocols/](https://lowob.com/research/what-are-agent-payment-protocols/)

BibTeX

```
@online{lowob2026whatareagentpaymentproto,
  author  = {{lowob RESEARCH}},
  title   = {What Are Agent Payment Protocols? x402, AP2 and Others Explained},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/what-are-agent-payment-protocols/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Updated Mastercard Agent Pay's status and added where Google's UCP fits.
- December 23, 2026: Updated AP2 to its v0.2 mandates, added Coinbase's batch settlement fee and Nansen's higher-priced endpoints, and corrected how ChatGPT checkout works since March 2026.
- Nov 29, 2026: First published.
