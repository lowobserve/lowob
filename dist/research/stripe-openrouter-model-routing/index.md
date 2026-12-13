---
title: 'Stripe''s OpenRouter Deal: What Model Routing Is and What Changes for Your
  Team'
seoTitle: 'Stripe''s OpenRouter Deal: What Changes for AI Teams'
slug: stripe-openrouter-model-routing
description: Stripe agreed to buy OpenRouter in Aug 2026 (about $7.5B reported). OpenRouter
  routed 790T tokens in Oct. Fees, risks and alternatives explained.
pillar: Strategy
type: explainer
primary_query: stripe openrouter acquisition
author: Chris Wells
status: published
dataAsOf: '2026-11-30'
nextReview: 2027-02
related:
- /research/what-is-model-routing/
- /research/best-llm-gateways/
- /research/ai-pricing-2027/
- /research/ai-budgets-2027/
- /research/ai-compute-power-memory-2027/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# Stripe's OpenRouter Deal: What Model Routing Is and What Changes for Your Team

*Updated 30 November 2026 · Next review: February 2027 · By Chris Wells*

**IN SHORT:** Stripe agreed to buy OpenRouter (announced 19 Aug 2026) and said on 10 Nov 2026 that OpenRouter is now part of Stripe; we haven't seen a closing release. OpenRouter is the service that gives developers one API for hundreds of AI models and routes each request to a provider. Stripe didn't disclose the price; The New York Times reported $7.5 billion. For teams using it, nothing has changed yet: OpenRouter says its product and commitments remain the same, and its fees are still 5.5% on the Standard plan.

## Key facts

| Fact | As of | Source |
|---|---|---|
| Stripe announced it agreed to acquire OpenRouter | 19 Aug 2026 | [Stripe](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter) |
| Price undisclosed; The New York Times reported $7.5B ($1.5B to founders, $6B to investors) | Aug 2026 | [TechCrunch](https://techcrunch.com/2026/08/19/stripe-didnt-really-buy-openrouter-because-of-the-singularity/) |
| OpenRouter was valued at $1.3B in May 2026 | Aug 2026 | [TechCrunch](https://techcrunch.com/2026/08/19/stripe-didnt-really-buy-openrouter-because-of-the-singularity/) |
| Stripe posted "OpenRouter is now part of Stripe" on X | 10 Nov 2026 | [FourWeekMBA](https://fourweekmba.com/ai-stripe-closes-openrouter-deal-owning-a-790t-token-router/) |
| OpenRouter processed 790T tokens in October 2026, up 37% from September and about 25x from January | Oct 2026 | [OpenRouter](https://openrouter.ai/data/october-2026) |
| Agentic traffic was 76% of OpenRouter tokens in October, against 8% a year earlier | Oct 2026 | [OpenRouter](https://openrouter.ai/data/october-2026) |
| OpenRouter platform fee: 5.5% Standard, 8% Business; BYOK free up to $25,000 a month, then 5% | Nov 2026 | [OpenRouter](https://openrouter.ai/pricing) |

## What is OpenRouter, in plain terms?

OpenRouter sits between your app and the AI model providers. You send every request to one API with one key and one bill. OpenRouter picks a provider that serves the model you asked for, and if that provider fails, it can fall back to another. Stripe describes it as routing "across 400+ models from more than 80 providers," choosing per request on task complexity, price, speed and reliability ([Stripe](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)). OpenRouter's own pricing page now lists 600-plus models ([OpenRouter](https://openrouter.ai/pricing)).

Model routing is exactly that: deciding, request by request, which model and which provider should handle it. We explain the idea in more depth in [what is model routing](/research/what-is-model-routing/).

It's big. OpenRouter processed 790 trillion tokens in October 2026, its biggest month, and 76% of those tokens came from agentic use (AI agents calling models in loops) rather than people chatting ([OpenRouter](https://openrouter.ai/data/october-2026)). At the time of the deal, it reported more than 10 million developers and businesses ([The Next Web](https://thenextweb.com/news/stripe-openrouter-acquisition-confirmed)).

## What did Stripe pay, and has the deal closed?

Stripe didn't disclose a price. The New York Times reported $7.5 billion, with $1.5 billion to OpenRouter's founders and $6 billion to investors; Axios reported more than $8 billion, mostly in stock ([The Next Web](https://thenextweb.com/news/stripe-openrouter-acquisition-confirmed)). OpenRouter had been valued at $1.3 billion in May 2026 ([TechCrunch](https://techcrunch.com/2026/08/19/stripe-didnt-really-buy-openrouter-because-of-the-singularity/)).

On closing: Stripe's 19 August announcement says it "has agreed to acquire" OpenRouter, and reporting at the time expected the deal to close within weeks. On 10 November, Stripe posted on X that "OpenRouter is now part of Stripe," which outlets have read as completion ([FourWeekMBA](https://fourweekmba.com/ai-stripe-closes-openrouter-deal-owning-a-790t-token-router/), [Glitchwire](https://glitchwire.com/news/stripe-closes-75-billion-openrouter-acquisition-as-ai-token-traffic-hits-record/)). We haven't seen a closing release from Stripe, so we don't give a completion date.

This is reporting, not investment advice.

## Why does Stripe want a model router?

Stripe has said what it thinks: "Tokens are the central currency for companies building with AI," in Patrick Collison's words ([The Next Web](https://thenextweb.com/news/stripe-openrouter-acquisition-confirmed)). Its announcement frames OpenRouter as a way to help businesses "maximize profitability by routing their requests intelligently" ([Stripe](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)).

Put it next to Stripe's other 2026 moves and you can see what it's assembling:

| Date | Move | What it gives Stripe |
|---|---|---|
| 14 Jan 2026 | Completed Metronome acquisition (about $1B reported) | Usage-based billing for AI companies charging their customers |
| 2025 | Launched Token Billing | Billing for token costs |
| 19 Aug 2026 | Agreed to acquire OpenRouter | The point where AI companies buy tokens from model providers |

Sources: **lowob** RESEARCH (Metronome, verified 29 Nov 2026); [The Next Web](https://thenextweb.com/news/stripe-openrouter-acquisition-confirmed) (Token Billing).

So Stripe now touches both sides of an AI company's unit economics: what it pays for tokens (OpenRouter) and what it charges customers (Metronome, Stripe Billing). A PitchBook analyst quoted by TechCrunch called it "Stripe's deliberate attempt to embed itself into the middle of capital flows in the AI era," with "some degree of power over suppliers" such as frontier labs and cloud providers ([TechCrunch](https://techcrunch.com/2026/08/19/stripe-didnt-really-buy-openrouter-because-of-the-singularity/)).

## What does OpenRouter cost today?

From OpenRouter's pricing page on 30 November 2026 ([OpenRouter](https://openrouter.ai/pricing)):

| Plan | Platform fee | Notes |
|---|---|---|
| Free | n/a | 25+ free models, 50 requests a day |
| Standard (pay as you go) | 5.5% | 600+ models, 80+ providers |
| Business (pay as you go) | 8% | Adds 1,000 workspaces |
| Enterprise | Custom, "fee discounts available" | SSO/SAML, SLAs, dedicated support |
| BYOK (bring your own key) | Free up to $25,000 of list-price inference a month, then 5% | Standard and Business; not on Free |

A **lowob** RESEARCH example: a team spending $20,000 a month on model inference through OpenRouter's Standard plan pays about $1,100 in platform fees ($20,000 × 5.5%). The same team bringing its own provider keys stays under the $25,000 BYOK allowance and pays no fee.

Prices for the tokens themselves have fallen hard. OpenRouter's October recap shows the effective blended price for closed-weight models dropping from $1.21 to $0.52 per million tokens between January and October 2026, and for open-weight models from $0.28 to $0.084 ([OpenRouter](https://openrouter.ai/data/october-2026)).

![Effective blended price per million tokens on OpenRouter in US dollars: closed-weight models $1.21 in January 2026 and $0.52 in October 2026; open-weight models $0.28 in January and $0.084 in October.](/assets/research/charts/stripe-openrouter-model-routing-1.svg)
*Chart: **lowob** RESEARCH. Source: [OpenRouter October 2026 data recap](https://openrouter.ai/data/october-2026).*

## What changes for teams using OpenRouter?

So far, nothing visible. OpenRouter says it will keep its name, product and roadmap, and that its "product, mission, and current commitments remain unchanged" ([The Next Web](https://thenextweb.com/news/stripe-openrouter-acquisition-confirmed), [TechCrunch](https://techcrunch.com/2026/08/19/stripe-didnt-really-buy-openrouter-because-of-the-singularity/)). Neither company has said anything about pricing, data handling or BYOK terms after the deal.

What we'd watch over the next year:

- **Neutrality.** OpenRouter's value is that it doesn't favor one model company. Watch whether routing defaults or "recommended" models shift.
- **Bundling.** Expect offers that tie OpenRouter to Stripe Billing or Metronome. Useful if you already run on Stripe; a lock-in question if you don't.
- **Fees.** 5.5% is visible and easy to compare. Watch for changes at renewal.
- **Data terms.** Your prompts pass through OpenRouter. Re-read its data and retention terms after any update, and check whether Stripe's policies now apply.

## What are the alternatives?

If you want routing without depending on one vendor, there are two broad routes.

**Another hosted gateway.** Vercel's AI Gateway, for example, charges "no markup and no platform fee on tokens," including with your own keys, and charges separately for add-ons such as team-wide zero data retention ($0.10 per 1,000 requests) and regional hosting (5% of inference cost) ([Vercel](https://vercel.com/docs/ai-gateway/pricing)). On fees that beats OpenRouter's 5.5%. Compare model coverage and fallback behavior before switching.

**A self-hosted gateway.** Open-source gateways let you run routing on your own infrastructure, so prompts never pass through a third party. You trade fees for engineering time. Our [LLM gateway comparison](/research/best-llm-gateways/) covers the options.

| Option | Platform fee | Who holds your traffic | Effort |
|---|---|---|---|
| OpenRouter Standard | 5.5% | OpenRouter (Stripe) | Lowest |
| OpenRouter with BYOK | Free to $25K/month, then 5% | OpenRouter (Stripe) | Low |
| Vercel AI Gateway | No token markup; paid add-ons | Vercel | Low |
| Self-hosted gateway | None | You | Highest |
| Direct to each provider | None | Each provider | Medium, grows with each model |

Sources: [OpenRouter](https://openrouter.ai/pricing), [Vercel](https://vercel.com/docs/ai-gateway/pricing).

Our view: most teams can stay on OpenRouter. What the deal should prompt is a working exit. Keep your code behind an OpenAI-compatible interface, store your own provider keys, and test a second gateway once a quarter.

## What we'd do

1. **Check your exposure.** How much of your inference goes through OpenRouter, and is it on Standard fees or BYOK?
2. **Move large spend to BYOK.** Under $25,000 a month of inference, BYOK on OpenRouter has no fee.
3. **Re-read the data terms** after any OpenRouter policy update this year.
4. **Keep a fallback.** Make sure your app can point at another gateway or directly at providers with a config change.
5. **If you bill your customers for AI usage,** look at whether Stripe's combined offer (routing plus billing) saves you integration work. It may.

## Common questions

**Did Stripe buy OpenRouter?**
Stripe agreed to buy OpenRouter (announced 19 Aug 2026) and said on 10 Nov 2026 that OpenRouter is now part of Stripe; we haven't seen a closing release. The price wasn't disclosed; The New York Times reported $7.5 billion.

**How much did Stripe pay for OpenRouter?**
Stripe didn't disclose the price. The New York Times reported $7.5 billion, with $1.5 billion to founders and $6 billion to investors, while Axios reported more than $8 billion, mostly in stock. OpenRouter had been valued at $1.3 billion in May 2026.

**What does OpenRouter do?**
OpenRouter gives developers one API and one bill for hundreds of AI models from more than 80 providers, routing each request to a provider and falling back if one fails. It processed 790 trillion tokens in October 2026.

**How much does OpenRouter charge?**
OpenRouter charges a 5.5% platform fee on its Standard pay-as-you-go plan and 8% on Business. Bring-your-own-key usage is free up to $25,000 of list-price inference a month, then 5%. Enterprise fees are negotiated.

**Will OpenRouter's pricing change under Stripe?**
Neither company has announced changes. OpenRouter says its product, mission and current commitments remain unchanged. Check the pricing page and data terms at each renewal.

**What are the alternatives to OpenRouter?**
Hosted gateways such as Vercel AI Gateway, which charges no markup on tokens, self-hosted open-source gateways, or calling each model provider directly. Each trades fees against control and engineering effort.

**What is model routing?**
Model routing means deciding, for each AI request, which model and provider should handle it, based on factors like task difficulty, price, speed and reliability. Gateways like OpenRouter do it automatically.

## Next move

Pull last month's OpenRouter invoice, split it into BYOK and non-BYOK spend, and work out what the 5.5% fee cost you. If it's more than a day of engineering time, set up BYOK this week.

## Changelog

- **30 Nov 2026:** First published. Deal terms and reported price, closing status per Stripe's 10 Nov post, OpenRouter usage and price data, current fees, what to watch, alternatives.
- **Next review, Feb 2027:** confirm closing details from Stripe, check for OpenRouter fee or data-term changes, and any Stripe bundling with Billing or Metronome.

## Sources

- [Stripe: Stripe agrees to acquire OpenRouter](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)
- [TechCrunch: Stripe didn't really buy OpenRouter because of the singularity](https://techcrunch.com/2026/08/19/stripe-didnt-really-buy-openrouter-because-of-the-singularity/)
- [The Next Web: Stripe seals its OpenRouter deal for a reported $7.5bn or more](https://thenextweb.com/news/stripe-openrouter-acquisition-confirmed)
- [FourWeekMBA: Stripe closes OpenRouter deal](https://fourweekmba.com/ai-stripe-closes-openrouter-deal-owning-a-790t-token-router/)
- [Glitchwire: Stripe closes $7.5 billion OpenRouter acquisition](https://glitchwire.com/news/stripe-closes-75-billion-openrouter-acquisition-as-ai-token-traffic-hits-record/)
- [OpenRouter: October 2026 data recap](https://openrouter.ai/data/october-2026)
- [OpenRouter: Pricing](https://openrouter.ai/pricing)
- [Vercel: AI Gateway pricing](https://vercel.com/docs/ai-gateway/pricing)
