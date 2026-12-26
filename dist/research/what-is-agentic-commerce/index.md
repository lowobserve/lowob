# What Is Agentic Commerce? How AI Agents Buy, Pay and Who's Liable

Source: https://lowob.com/research/what-is-agentic-commerce/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-24
Function: Revenue

> Summary: Agentic commerce is when an AI agent finds, compares and pays for you. How payment flows work, the ACP, AP2 and UCP protocols, and what sellers change.

**Agentic commerce is when an AI agent finds, compares and pays for something on a person's behalf, inside limits that person sets.** Instead of you clicking through a store, the agent talks to the merchant through a protocol and pays with a scoped token. The payment plumbing already exists, but the rules on who's liable when it goes wrong are still being written.

**IN SHORT:** Agentic commerce moves checkout from a web page to a conversation between software. Since 2025, Stripe and OpenAI, Google and Visa have each published protocols for it, and Mastercard has launched a program for payments made by agents. In the UK, the FCA's November 2026 guidance says the usual rules still apply, and nobody has yet settled who pays when an agent gets it wrong.

## Key facts

|  |  |
| --- | --- |
| What it is | AI agents discovering, comparing and buying on a person's behalf |
| First mainstream checkout | ChatGPT Instant Checkout with US Etsy sellers, announced September 29, 2025; OpenAI deprioritized it as a stand-alone feature in March 2026 and lets merchants use their own checkout |
| Main protocols | ACP (Stripe, OpenAI), AP2 (Google), UCP (Google), Visa Trusted Agent Protocol, Mastercard Agent Pay, x402 |
| AP2 collaborators | More than 60 organizations at launch, September 16, 2025 |
| How payment usually works | A scoped token limited to a merchant and amount, which keeps the raw card number hidden |
| UK regulator view | FCA "approach to agentic AI" page, published November 24, 2026 and updated December 4, 2026 |
| Liability for agent mistakes | Unsettled in the UK (as of November 2026) |

![Key numbers: AI agents discovering, comparing and buying on a person's behalf; ChatGPT Instant Checkout with US Etsy sellers, announced September 29, 2025; ACP (Stripe, OpenAI), AP2 (Google), UCP (Google), Visa Trusted Agent Protocol, Mastercard Agent Pay, x402; More than 60 organizations at launch, September 16, 2025](https://lowob.com/assets/research/visuals/what-is-agentic-commerce-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## How is agentic commerce different from online shopping?

The difference is who does the work and who sees the page. In normal e-commerce, you browse, compare and click buy, and every system behind checkout assumes a human pressed that button.

In agentic commerce, you give an instruction ("find me white running shoes under $120") and the agent does the rest. Google's AP2 announcement frames the core problem well, which is that payment systems assume a human authorizes each purchase, so agents raise three new questions. Was this purchase authorized? Is this agent who it says it is? And who's accountable if it's wrong?

There are two modes worth knowing:

- **Human present.** You ask, the agent assembles a cart, you approve it, it pays.
- **Human not present.** You set the rules in advance ("buy the concert tickets the moment they go on sale, up to $200"), and the agent buys when conditions are met.

The hard legal questions sit with the second mode.

## How do payment flows work?

Most designs avoid giving the agent your card number. Below is the ACP flow as Stripe described it for ChatGPT Instant Checkout when it launched in September 2025. OpenAI deprioritized Instant Checkout as a stand-alone feature in March 2026 and now lets merchants use their own checkout, so read this as how the protocol works, not as the checkout ChatGPT leads with today:

1. You tell the agent what you want. It searches merchants' product feeds.
2. The agent starts a checkout session through the merchant's ACP endpoint.
3. You confirm and pay. Stripe issues a Shared Payment Token, scoped to that merchant and that cart total.
4. The merchant receives the order and the token, decides whether to accept it, charges the payment, and handles tax, fulfillment and returns.
5. The merchant stays the merchant of record (the business legally selling to you), according to the ACP spec.

AP2 adds a proof layer on top. It uses mandates, which are cryptographically signed records of what you asked for. The current [v0.2 spec](https://raw.githubusercontent.com/google-agentic-commerce/AP2/main/docs/ap2/specification.md) has two types. A **Checkout Mandate** covers what's being bought, and a **Payment Mandate** covers paying for it. In human-not-present flows, you approve open mandates that set the limits (price, timing, conditions), and the agent signs closed ones once a purchase fits. The signed chain gives you an audit trail if there's a dispute. The 2025 launch version called these Intent and Cart Mandates.

> **If you already know this:** ACP is about the merchant interface (checkout, cart, feed, delegated payment, OAuth-based delegated authentication, order webhooks). AP2 is about evidence of user authorization, and is payment-agnostic: cards, real-time bank transfers and stablecoins, plus an A2A x402 extension for crypto payments.

## Which protocols matter?

| Protocol | Who's behind it | What it does | Status (as published) |
| --- | --- | --- | --- |
| **Agentic Commerce Protocol (ACP)** | Stripe and OpenAI; Stripe's docs also name Meta | Agent-to-merchant checkout, product feed, delegated payment tokens | Apache 2.0; first implemented in ChatGPT |
| **Agent Payments Protocol (AP2)** | Google, with 60+ organizations at launch; donated to the FIDO Alliance on April 29, 2026 | Signed Checkout and Payment Mandates proving what the user approved (Intent and Cart in the launch version) | Spec and reference code on GitHub; announced September 16, 2025 |
| **Universal Commerce Protocol (UCP)** | Google | Shopping journey on Google surfaces: cart, checkout, orders, discounts, identity linking, loyalty | Google lists AI Mode in Search and Gemini web as surfaces for it, with a waitlist for merchants to join (page as it stood December 21, 2026). Works with AP2, A2A and MCP |
| **Visa Trusted Agent Protocol** | Visa, with Cloudflare | Signed messages so merchants can tell approved agents from bad bots, plus intent and shopper recognition | Announced October 14, 2025; built on HTTP Message Signatures, aligned with Web Bot Auth |
| **Mastercard Agent Pay** | Mastercard | Program for agent-initiated card payments | Announced April 29, 2025, with US cardholders enabled by holiday season 2025, per Mastercard's September 2025 release |
| **x402** | Contributed by Coinbase, now run by the x402 Foundation at the Linux Foundation; joined to AP2 through the A2A x402 extension | Pay-per-request payments for APIs and digital services, including agents paying for tool calls | Coinbase reports over 100 million x402 payments across Base and Solana |

These protocols mostly stack on each other and don't really compete. Visa's is about trusting the agent at the door, ACP and UCP handle the checkout conversation, AP2 is about proving the user agreed, and x402 is about machines paying machines for small digital purchases.

For more on the protocol layer, including Stripe and Tempo's Machine Payments Protocol (MPP), see [what agent payment protocols are](https://lowob.com/research/what-are-agent-payment-protocols/).

## Who's liable when an agent gets it wrong?

Honestly, nobody knows for certain yet, at least in the UK.

Under existing UK payment rules, a payment service provider generally bears liability for unauthorized transactions. But when you set an agent a budget, you haven't authorized each individual purchase, so it's unclear whether a bad purchase within that budget counts as "unauthorized." Pinsent Masons' July 2026 analysis sets out the options being discussed, and none of them is law yet:

- A two-stage authorization: you approve the agent's limits, then each transaction is checked against them.
- The AI deployer bearing responsibility for purchases outside those limits.
- A regulated category for payment firms that initiate agent payments.
- Time-limited, scope-limited credentials, or new strong customer authentication standards for delegated authority. Strong customer authentication needs two of three factors (something you know, have or are), and an agent can't supply a fingerprint.
- Extending fraud reimbursement to cover manipulation such as prompt injection, where hidden instructions in a web page hijack the agent.

The protocols answer part of this. A signed Checkout Mandate is evidence of what you approved, and a token scoped to one merchant and one amount limits the damage.

## What does the UK FCA say?

The FCA's [approach to agentic AI](https://lowob.com/news/fca-agentic-ai-approach/) page, published November 24, 2026 and updated December 4, is the most direct UK statement so far. These are the main points:

| FCA point | What it means in practice |
| --- | --- |
| Firms are moving from experimenting with agents to deploying them | The FCA expects real products beyond pilots |
| Calling yourself a technology provider doesn't exempt you from authorization | If your agent does payment services, credit broking, financial promotions or advice, you may need permission |
| Regulated firms should consider whether to accept payments instructed by an agent, or from an agent-controlled wallet | Banks and payment firms need an explicit policy |
| Consumer Duty applies, including handling customers' AI agents in chat and complaints | Your service channels must work when the "customer" is software |
| Responsibility stays with the firm and its senior managers, even with third-party AI | Accountability can't be outsourced to a vendor |
| Firms should think about operational resilience, including partners' | An agent platform outage is your problem too |

The FCA also plans an agentic payments policy sprint with firms, policymakers and tech providers, which it added to the page on December 4, 2026. Its consumer page, published November 24, tells people to understand a tool before letting it transact, to decide whether to approve every purchase or set spending limits, and to check what protection they have if something goes wrong. It doesn't say who refunds a bad agent purchase, which tells you where things stand.

## What do sellers need to change?

If you want agents to buy from you, software needs to be able to read you and trust you. Here's the checklist to work through:

- [ ] **Product feed.** Clean, complete product data an agent can compare: price, stock, shipping, returns.
- [ ] **Agent checkout.** An ACP endpoint, a UCP integration for Google surfaces (there was a waitlist as of December 21, 2026), or both, depending on where your buyers' agents live.
- [ ] **Agent recognition.** A way to tell a trusted agent from a scraper. Visa's protocol and Web Bot Auth signatures are designed for this.
- [ ] **Acceptance rules.** ACP lets the merchant accept or decline each agent transaction; decide your rules (order value, new customers, high-fraud categories).
- [ ] **Refunds and disputes.** You need a process for "my agent bought the wrong size" that doesn't depend on the customer having seen your page.
- [ ] **Identity.** Who is the agent acting for, and can it prove it? See [what agent identity is](https://lowob.com/research/what-is-agent-identity/).
- [ ] **Regulated firms only:** a written policy on agent-instructed payments, per the FCA.

## Worked example (illustrative)

This merchant is made up, to show how it could work. It's a UK online retailer with 40,000 orders a year and an average order of £60. It sends its product feed to ChatGPT through ACP, keeps checkout on its own site, and caps any order an agent places at £150 until it has data.

| Decision | Choice | Why |
| --- | --- | --- |
| Channel | ACP product feed first, with its own checkout | Its customers already use ChatGPT for product discovery, and that's what ChatGPT now focuses on |
| Limit | Decline agent orders over £150 | Limits exposure while liability is unsettled |
| Returns | Same policy as web, but logged by agent | Lets it see if agent orders return more often |
| Review | After 90 days | Compare agent return and dispute rates with web |

The idea is to start narrow, measure returns and disputes by channel, and widen from there.

Check the volume before you trust the 90-day numbers, though. If agents placed 1% of those 40,000 orders, that's 400 a year and only about 100 by the review. A 12% return rate against 10% on the web would come down to two extra returns, which could easily be chance. So use the first review to look for disputes and odd orders, and wait for several hundred agent orders before you let return rates decide whether the £150 limit goes up. At £60 an order, those first 100 are about £6,000 of sales, so waiting doesn't cost you much.

## What lowob would do

1. Check whether your product feed is complete enough for an agent to compare you fairly with others on price, stock and delivery.
2. Start where your buyers' agents are. For ChatGPT, that's now product discovery plus your own checkout. For Google surfaces, look at UCP. Then scope the integration.
3. Write down your acceptance rules for agent orders, including a value cap.
4. If you're FCA-regulated, read the FCA page and draft a policy on agent-instructed payments.
5. If you're building an agent that buys, map each action it takes against the FCA's list of regulated activities before launch.

## Common questions

### What is agentic commerce?

It's shopping where an AI agent does the finding, comparing and paying for a person, within limits that person sets. The agent talks to merchants through protocols instead of clicking through web pages.

### How does an AI agent pay for something?

Usually with a scoped token rather than your card number. In the ACP flow Stripe described for ChatGPT's Instant Checkout, Stripe issues a Shared Payment Token limited to one merchant and one cart total, and the merchant charges it. OpenAI deprioritized Instant Checkout as a stand-alone feature in March 2026 and now lets merchants use their own checkout.

### Who is liable if an AI agent buys the wrong thing?

In the UK, it isn't settled. Payment providers generally bear liability for unauthorized transactions, but setting a budget for an agent isn't the same as authorizing each purchase. Lawyers at Pinsent Masons describe the question as open.

### What's the difference between ACP, AP2 and UCP?

ACP (Stripe and OpenAI) standardizes checkout between an agent and a merchant. AP2 (from Google, now at the FIDO Alliance) adds signed mandates that prove what the user approved. UCP (Google) covers the wider shopping journey on Google surfaces and works with AP2.

### What does the FCA say about agentic commerce?

Its November 24, 2026 page says calling yourself a technology provider doesn't exempt you from authorization, regulated firms should think about whether to accept payments instructed by an agent, and accountability stays with the firm and its senior managers.

### Do merchants need to change anything for AI agents?

Yes, if they want agent sales. They should expect to publish a clean product feed, expose an agent-ready checkout, decide how to tell trusted agents from bots, and update their refund and dispute handling.

### Is agentic commerce live today?

In parts, and coverage is still narrow. ChatGPT launched Instant Checkout with US Etsy sellers in September 2025, then in March 2026 deprioritized it as a stand-alone feature, letting merchants use their own checkout while ChatGPT focuses on product discovery. Google lists AI Mode in Search and Gemini web as surfaces for UCP checkout, but its page asked merchants to join a waitlist as of December 21, 2026.

## Next move

Open your product feed this week and check that price, stock, shipping and returns are complete for your top 20 products. For the basics, start with [what an AI agent is](https://lowob.com/research/what-is-an-ai-agent/), then the FCA detail in [the FCA's approach to agentic AI](https://lowob.com/news/fca-agentic-ai-approach/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [TechCrunch: OpenAI moves away from Instant Checkout (Mar 24, 2026)](https://techcrunch.com/2026/03/24/openais-plans-to-make-chatgpt-more-like-amazon-arent-going-so-well)
- [MacRumors: ChatGPT revamps shopping features (Mar 25, 2026)](https://www.macrumors.com/2026/03/25/chatgpt-revamps-shopping-features/)
- [FCA: Our approach to agentic AI (published Nov 24, updated Dec 4, 2026)](https://www.fca.org.uk/firms/innovation/ai-approach/agentic-ai)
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

Instant Checkout status updated December 14, 2026. UCP status is from Google's page as it stood December 21, 2026, and AP2's mandates were checked against its v0.2 spec on December 23, 2026. The FCA sprint comes from the page's December 4, 2026 update. Other details last checked November 28, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Agentic Commerce? How AI Agents Buy, Pay and Who's Liable. **lowob**. Published November 29, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-agentic-commerce/](https://lowob.com/research/what-is-agentic-commerce/)

BibTeX

```
@online{lowob2026whatisagenticcommerce,
  author  = {{lowob RESEARCH}},
  title   = {What Is Agentic Commerce? How AI Agents Buy, Pay and Who's Liable},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/what-is-agentic-commerce/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Updated who runs AP2 and x402 and the FCA's December 4 changes, fixed the worked example to match how ChatGPT handles checkout now, and added a check on order volume.
- December 23, 2026: Updated AP2 to its v0.2 mandates, Checkout and Payment, which replaced Intent and Cart.
- December 23, 2026: Dated Google's UCP status, added its merchant waitlist and described Mastercard Agent Pay as a program.
- Dec 14, 2026: Key facts and the payment-flow section updated to say OpenAI deprioritized Instant Checkout in March 2026.

Dec 14, 2026: Common questions updated to note that OpenAI deprioritized Instant Checkout as a stand-alone feature in March 2026; FAQ structured data added.

Nov 29, 2026: First published.
