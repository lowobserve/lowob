# What Is Agentic Commerce? How AI Agents Buy, Pay and Who's Liable

Source: https://lowob.com/research/what-is-agentic-commerce/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-14
Function: Revenue

> Summary: Agentic commerce is when an AI agent finds, compares and pays for you. How payment flows work, the ACP, AP2 and UCP protocols, and what sellers change.

<section id="answer">

**Agentic commerce is when an AI agent finds, compares and pays for something on a person's behalf, inside limits that person sets.** Instead of you clicking through a store, the agent talks to the merchant through a protocol and pays with a scoped token. The payment plumbing exists; the rules on who's liable when it goes wrong are still being written.

</section>

**IN SHORT:** Agentic commerce moves checkout from a web page to a conversation between software. Stripe and OpenAI, Google, Visa and Mastercard have each published protocols for it since September 2025. In the UK, the FCA's November 2026 guidance says the usual rules still apply, and nobody has yet settled who pays when an agent gets it wrong.

## Key facts

| | |
|---|---|
| What it is | AI agents discovering, comparing and buying on a person's behalf |
| First mainstream checkout | ChatGPT Instant Checkout with US Etsy sellers, announced September 29, 2025; OpenAI deprioritized it as a stand-alone feature in March 2026 and lets merchants use their own checkout |
| Main protocols | ACP (Stripe, OpenAI), AP2 (Google), UCP (Google), Visa Trusted Agent Protocol, Mastercard Agent Pay, x402 |
| AP2 collaborators | More than 60 organizations at launch, September 16, 2025 |
| How payment usually works | A scoped token limited to a merchant and amount, which keeps the raw card number hidden |
| UK regulator view | FCA "approach to agentic AI" page, updated November 24, 2026 |
| Liability for agent mistakes | Unsettled in the UK (as of November 2026) |

![Key numbers: AI agents discovering, comparing and buying on a person's behalf; ChatGPT Instant Checkout with US Etsy sellers, announced September 29, 2025; ACP (Stripe, OpenAI), AP2 (Google), UCP (Google), Visa Trusted Agent Protocol, Mastercard Agent Pay, x402; More than 60 organizations at launch, September 16, 2025](https://lowob.com/assets/research/visuals/what-is-agentic-commerce-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## How is agentic commerce different from online shopping?

The difference is who does the work and who sees the page. In normal e-commerce, you browse, compare and click buy. Every system behind checkout assumes a human pressed that button.

In agentic commerce, you give an instruction ("find me white running shoes under $120") and the agent does the rest. Google's AP2 announcement frames the core problem well: payment systems assume a human authorizes each purchase, so agents raise three new questions. Was this purchase authorized? Is this agent who it says it is? And who's accountable if it's wrong?

There are two modes worth knowing:

- **Human present.** You ask, the agent assembles a cart, you approve it, it pays.
- **Human not present.** You set the rules in advance ("buy the concert tickets the moment they go on sale, up to $200"), and the agent buys when conditions are met.

The second mode is where the hard legal questions sit.

## How do payment flows work?

Most designs avoid giving the agent your card number. Here's the ACP flow as Stripe described it for ChatGPT Instant Checkout at launch in September 2025. OpenAI deprioritized Instant Checkout as a stand-alone feature in March 2026 and now lets merchants use their own checkout, so read this as how the protocol works, not as the checkout ChatGPT leads with today:

1. You tell the agent what you want. It searches merchants' product feeds.
2. The agent starts a checkout session through the merchant's ACP endpoint.
3. You confirm and pay. Stripe issues a Shared Payment Token, scoped to that merchant and that cart total.
4. The merchant receives the order and the token, decides whether to accept it, charges the payment, and handles tax, fulfillment and returns.
5. The merchant stays the merchant of record (the business legally selling to you), according to the ACP spec.

AP2 adds a proof layer on top. It uses mandates: cryptographically signed records of what you asked for. An **Intent Mandate** captures your instruction and its limits (price, timing, conditions). A **Cart Mandate** records the exact items and price you approved. In human-not-present flows, the agent generates the Cart Mandate once your conditions are met. The chain from intent to cart to payment gives an audit trail that's hard to dispute.

> **If you already know this:** ACP is about the merchant interface (checkout, cart, feed, delegated payment, OAuth-based delegated authentication, order webhooks). AP2 is about evidence of user authorization, and is payment-agnostic: cards, real-time bank transfers and stablecoins, plus an A2A x402 extension for crypto payments.

## Which protocols matter?

| Protocol | Who's behind it | What it does | Status (as published) |
|---|---|---|---|
| **Agentic Commerce Protocol (ACP)** | Stripe and OpenAI; Stripe's docs also name Meta | Agent-to-merchant checkout, product feed, delegated payment tokens | Apache 2.0; first implemented in ChatGPT |
| **Agent Payments Protocol (AP2)** | Google, with 60+ organizations | Signed Intent and Cart Mandates proving what the user approved | Spec and reference code on GitHub; announced September 16, 2025 |
| **Universal Commerce Protocol (UCP)** | Google | Shopping journey on Google surfaces: cart, checkout, orders, discounts, identity linking, loyalty | Live in AI Mode in Search and Gemini web; works with AP2, A2A and MCP |
| **Visa Trusted Agent Protocol** | Visa, with Cloudflare | Signed messages so merchants can tell approved agents from bad bots, plus intent and shopper recognition | Announced October 14, 2025; built on HTTP Message Signatures, aligned with Web Bot Auth |
| **Mastercard Agent Pay** | Mastercard | Program for agent-initiated card payments | US cardholders enabled by holiday season 2025, per Mastercard's September 2025 release |
| **x402** | Documented and settled by Coinbase Developer Platform; joined to AP2 through the A2A x402 extension | Pay-per-request payments for APIs and digital services, including agents paying for tool calls | Coinbase reports over 100 million x402 payments across Base and Solana |

These protocols mostly stack rather than compete. Visa's protocol is about trusting the agent at the door. ACP and UCP are about the checkout conversation. AP2 is about proving the user agreed. x402 is about machines paying machines for small digital purchases.

The protocol layer is covered in more depth in [what agent payment protocols are](https://lowob.com/research/what-are-agent-payment-protocols/).

## Who's liable when an agent gets it wrong?

Nobody knows for certain yet, at least in the UK. That's the honest answer.

Under existing UK payment rules, a payment service provider generally bears liability for unauthorized transactions. But when you set an agent a budget, you haven't authorized each individual purchase, so it's unclear whether a bad purchase within that budget counts as "unauthorized." Pinsent Masons' July 2026 analysis sets out options being discussed, none of them law yet:

- A two-stage authorization: you approve the agent's limits, then each transaction is checked against them.
- The AI deployer bearing responsibility for purchases outside those limits.
- A regulated category for payment firms that initiate agent payments.
- Time-limited, scope-limited credentials, or new strong customer authentication standards for delegated authority. Strong customer authentication needs two of three factors (something you know, have or are), and an agent can't supply a fingerprint.
- Extending fraud reimbursement to cover manipulation such as prompt injection, where hidden instructions in a web page hijack the agent.

The protocols are partly an answer to this. A signed Cart Mandate is evidence of what you approved. A token scoped to one merchant and one amount limits the damage.

## What does the UK FCA say?

The FCA's [approach to agentic AI](https://lowob.com/news/fca-agentic-ai-approach/) page, updated November 24, 2026, is the most direct UK statement so far. The main points:

| FCA point | What it means in practice |
|---|---|
| Firms are moving from experimenting with agents to deploying them | The FCA expects real products beyond pilots |
| Calling yourself a technology provider doesn't exempt you from authorization | If your agent does payment services, credit broking, financial promotions or advice, you may need permission |
| Regulated firms should consider whether to accept payments instructed by an agent, or from an agent-controlled wallet | Banks and payment firms need an explicit policy |
| Consumer Duty applies, including handling customers' AI agents in chat and complaints | Your service channels must work when the "customer" is software |
| Responsibility stays with the firm and its senior managers, even with third-party AI | Accountability can't be outsourced to a vendor |
| Firms should think about operational resilience, including partners' | An agent platform outage is your problem too |

The FCA also plans an Agentic Policy Sprint with firms and tech providers. Its consumer page, published the same day, tells people to understand a tool before letting it transact, to decide whether to approve every purchase or set spending limits, and to check what protection they have if something goes wrong. It doesn't say who refunds a bad agent purchase, which tells you where things stand.

## What do sellers need to change?

If you want agents to buy from you, you need to be readable and trustworthy to software. The checklist to work through:

- [ ] **Product feed.** Clean, complete product data an agent can compare: price, stock, shipping, returns.
- [ ] **Agent checkout.** An ACP endpoint, a UCP integration for Google surfaces, or both, depending on where your buyers' agents live.
- [ ] **Agent recognition.** A way to tell a trusted agent from a scraper. Visa's protocol and Web Bot Auth signatures are designed for this.
- [ ] **Acceptance rules.** ACP lets the merchant accept or decline each agent transaction; decide your rules (order value, new customers, high-fraud categories).
- [ ] **Refunds and disputes.** A process for "my agent bought the wrong size" that doesn't depend on the customer having seen your page.
- [ ] **Identity.** Who is the agent acting for, and can it prove it? See [what agent identity is](https://lowob.com/research/what-is-agent-identity/).
- [ ] **Regulated firms only:** a written policy on agent-instructed payments, per the FCA.

## Worked example (illustrative)

This is an illustration of a made-up merchant. A UK online retailer sells 40,000 orders a year, average order £60. It decides to accept agent checkout through ACP and caps agent orders at £150 until it has data.

| Decision | Choice | Why |
|---|---|---|
| Channel | ACP first | Its customers already use ChatGPT for product discovery |
| Limit | Decline agent orders over £150 | Limits exposure while liability is unsettled |
| Returns | Same policy as web, but logged by agent | Lets it see if agent orders return more often |
| Review | After 90 days | Compare agent return and dispute rates with web |

The point: start narrow, measure returns and disputes by channel, then widen.

## What **lowob** would do

1. Check whether your product feed is complete enough for an agent to compare you fairly on price, stock and delivery.
2. Pick one protocol that matches where your buyers' agents are (ChatGPT means ACP; Google surfaces mean UCP) and scope an integration.
3. Write down your acceptance rules for agent orders, including a value cap.
4. If you're FCA-regulated, read the November 24 page and draft a policy on agent-instructed payments.
5. If you're building an agent that buys, map each action it takes against the FCA's list of regulated activities before launch.

## Common questions

### What is agentic commerce?

Shopping where an AI agent does the finding, comparing and paying for a person, within limits that person sets. The agent talks to merchants through protocols instead of clicking through web pages.

### How does an AI agent pay for something?

Usually with a scoped token rather than your card number. In the ACP flow Stripe described for ChatGPT's Instant Checkout, Stripe issues a Shared Payment Token limited to one merchant and one cart total, and the merchant charges it. OpenAI deprioritized Instant Checkout as a stand-alone feature in March 2026 and now lets merchants use their own checkout.

### Who is liable if an AI agent buys the wrong thing?

In the UK, it isn't settled. Payment providers generally bear liability for unauthorized transactions, but a budget you set for an agent isn't the same as authorizing each purchase. Lawyers at Pinsent Masons describe the question as open.

### What's the difference between ACP, AP2 and UCP?

ACP (Stripe and OpenAI) standardizes checkout between an agent and a merchant. AP2 (Google) adds signed mandates that prove what the user approved. UCP (Google) covers the wider shopping journey on Google surfaces and works with AP2.

### What does the FCA say about agentic commerce?

Its November 24, 2026 page says calling yourself a technology provider doesn't exempt you from authorization, regulated firms should think about whether to accept payments instructed by an agent, and accountability stays with the firm and its senior managers.

### Do merchants need to change anything for AI agents?

Yes, if they want agent sales. Expect to publish a clean product feed, expose an agent-ready checkout, decide how to recognize trusted agents versus bots, and update refund and dispute handling.

### Is agentic commerce live today?

In parts. ChatGPT launched Instant Checkout with US Etsy sellers in September 2025, then in March 2026 deprioritized it as a stand-alone feature, letting merchants use their own checkout while ChatGPT focuses on product discovery. Google says UCP-powered checkout is live in AI Mode in Search and on Gemini web. Coverage is still narrow.

## Next move

Open your product feed this week and check that price, stock, shipping and returns are complete for your top 20 products. For the basics, start with [what an AI agent is](https://lowob.com/research/what-is-an-ai-agent/), then the FCA detail in [the FCA's approach to agentic AI](https://lowob.com/news/fca-agentic-ai-approach/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [TechCrunch: OpenAI moves away from Instant Checkout (Mar 24, 2026)](https://techcrunch.com/2026/03/24/openais-plans-to-make-chatgpt-more-like-amazon-arent-going-so-well)
- [MacRumors: ChatGPT revamps shopping features (Mar 25, 2026)](https://www.macrumors.com/2026/03/25/chatgpt-revamps-shopping-features/)

- [FCA: Our approach to agentic AI (updated Nov 24, 2026)](https://www.fca.org.uk/firms/innovation/ai-approach/agentic-ai)
- [FCA: Using AI agents (consumer guidance, Nov 24, 2026)](https://www.fca.org.uk/consumers/using-ai-agents)
- [Agentic Commerce Protocol specification](https://agenticcommerce.dev)
- [Stripe Docs: Agentic Commerce Protocol](https://docs.stripe.com/agentic-commerce/protocols/acp)
- [Stripe newsroom: Instant Checkout in ChatGPT and ACP (Sep 29, 2025)](https://stripe.com/newsroom/news/stripe-openai-instant-checkout)
- [Google Cloud: Agent Payments Protocol (AP2) (Sep 16, 2025)](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol/)
- [Google for Developers: Universal Commerce Protocol](https://developers.google.com/universal-commerce-protocol)
- [Visa: Trusted Agent Protocol (Oct 14, 2025)](https://corporate.visa.com/en/sites/visa-perspectives/press-releases/visa-unveils-trusted-agent-protocol-for-ai-commerce.html)
- [Mastercard: new tools for agentic commerce (Sep 10, 2025)](https://www.mastercard.com/global/en/news-and-trends/press/2025/september/mastercard-unveils-new-tools-and-collaborations-to-power-smarter%2C-safer-agentic-commerce.html)
- [Coinbase Developer Platform: x402](https://docs.cdp.coinbase.com/x402/welcome)
- [Pinsent Masons Out-Law: what new rules for agentic AI payments could look like (Jul 8, 2026)](https://www.pinsentmasons.com/out-law/analysis/what-new-rules-agentic-ai-payments-look-like)

*Instant Checkout status updated December 14, 2026; other details last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

Dec 14, 2026: Key facts and the payment-flow section updated to say OpenAI deprioritized Instant Checkout in March 2026.

Dec 14, 2026: Common questions updated to note that OpenAI deprioritized Instant Checkout as a stand-alone feature in March 2026; FAQ structured data added.

- Nov 29, 2026: First published.
