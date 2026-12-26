# Stripe's OpenRouter Deal: What Model Routing Is and What Changes for Your Team

Source: https://lowob.com/research/stripe-openrouter-model-routing/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Strategy

> Summary: Stripe agreed to buy OpenRouter in Aug 2026 (about $7.5B reported). OpenRouter routed 790T tokens in Oct. Fees, risks and alternatives explained.

*Updated December 23, 2026 · Next review: February 2027*

**IN SHORT:** Stripe agreed to buy OpenRouter on August 19, 2026. FourWeekMBA reported on November 10 that the deal had closed, quoting a Stripe post on X, but Stripe's newsroom still showed only the August agreement on December 23. OpenRouter is the service that gives developers one API for hundreds of AI models and routes each request to a provider. Stripe didn't disclose the price, which The New York Times reported as $7.5 billion. If your team uses it, nothing you'd notice has changed yet. OpenRouter says its product and commitments remain the same, and its fee is still 5.5% on the Standard plan.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Stripe announced it agreed to acquire OpenRouter | Aug 19, 2026 | [Stripe](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter) |
| Price undisclosed; The New York Times reported $7.5B ($1.5B to founders, $6B to investors) | Aug 2026 | [TechCrunch](https://techcrunch.com/2026/08/19/stripe-didnt-really-buy-openrouter-because-of-the-singularity/) |
| OpenRouter was valued at $1.3B in May 2026 | Aug 2026 | [TechCrunch](https://techcrunch.com/2026/08/19/stripe-didnt-really-buy-openrouter-because-of-the-singularity/) |
| Stripe posted on X that OpenRouter is now part of Stripe, as quoted by FourWeekMBA | Nov 10, 2026 | [FourWeekMBA](https://fourweekmba.com/ai-stripe-closes-openrouter-deal-owning-a-790t-token-router/) |
| OpenRouter processed 790T tokens in October 2026, up 37% from September and about 25x from January | Oct 2026 | [OpenRouter](https://openrouter.ai/data/october-2026) |
| Agentic traffic was 76% of OpenRouter tokens in October, against 8% a year earlier | Oct 2026 | [OpenRouter](https://openrouter.ai/data/october-2026) |
| OpenRouter platform fee: 5.5% Standard, 8% Business; BYOK free up to $25,000 a month, then 5% | Dec 23, 2026 | [OpenRouter](https://openrouter.ai/pricing) |

## What is OpenRouter, in plain terms?

OpenRouter sits between your app and the AI model providers. You send every request to one API with one key and one bill. It picks a provider that serves the model you asked for, and if that provider fails, it can fall back to another. Stripe describes it as routing "across 400+ models from more than 80 providers," choosing per request on task complexity, price, speed and reliability ([Stripe](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)). OpenRouter's own pricing page listed more than 800 models from more than 100 providers on December 23, 2026 ([OpenRouter](https://openrouter.ai/pricing)).

That's what model routing is, deciding request by request which model and which provider should handle it. [What is model routing](https://lowob.com/research/what-is-model-routing/) explains the idea in more depth.

And it's big. OpenRouter processed 790 trillion tokens in October 2026, its biggest month, and 76% of those tokens came from agentic use (AI agents calling models in loops) rather than people chatting ([OpenRouter](https://openrouter.ai/data/october-2026)). At the time of the deal, it reported more than 10 million developers and businesses ([The Next Web](https://thenextweb.com/news/stripe-openrouter-acquisition-confirmed)).

## What did Stripe pay, and has the deal closed?

Stripe didn't disclose a price. The New York Times reported $7.5 billion, with $1.5 billion to OpenRouter's founders and $6 billion to investors; Axios reported more than $8 billion, mostly in stock ([The Next Web](https://thenextweb.com/news/stripe-openrouter-acquisition-confirmed)). OpenRouter had been valued at $1.3 billion in May 2026 ([TechCrunch](https://techcrunch.com/2026/08/19/stripe-didnt-really-buy-openrouter-because-of-the-singularity/)).

Probably, but Stripe hasn't put out a closing release. Its August 19 announcement says it "has agreed to acquire" OpenRouter, and reporting at the time expected the deal to close within weeks. On November 10, FourWeekMBA quoted a Stripe post on X saying "OpenRouter is now part of Stripe" and read it as completion ([FourWeekMBA](https://fourweekmba.com/ai-stripe-closes-openrouter-deal-owning-a-790t-token-router/)), and Glitchwire reported that Stripe had confirmed the close, without linking a statement ([Glitchwire](https://glitchwire.com/news/stripe-closes-75-billion-openrouter-acquisition-as-ai-token-traffic-hits-record/)). **lowob** hasn't seen the post itself, and Stripe's newsroom page still gave no completion date on December 23, 2026, so this piece doesn't give one either.

This is reporting. It isn't investment advice.

## Why does Stripe want a model router?

Stripe has said what it thinks, in Patrick Collison's words: "Tokens are the central currency for companies building with AI" ([The Next Web](https://thenextweb.com/news/stripe-openrouter-acquisition-confirmed)). Its announcement frames OpenRouter as a way to help businesses "maximize profitability by routing their requests intelligently" ([Stripe](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)).

Put it next to Stripe's other recent moves and you can see what it's assembling:

| Date | Move | What it gives Stripe |
| --- | --- | --- |
| Jan 14, 2026 | Completed Metronome acquisition (price not disclosed) | Usage-based billing for AI companies charging their customers |
| 2025 | Launched Token Billing | Billing for token costs |
| Aug 19, 2026 | Agreed to acquire OpenRouter | The point where AI companies buy tokens from model providers |

Sources: **lowob** RESEARCH (Metronome, verified Nov 29, 2026); [The Next Web](https://thenextweb.com/news/stripe-openrouter-acquisition-confirmed) (Token Billing).

So Stripe now touches both sides of an AI company's unit economics, meaning what it pays for tokens (OpenRouter) and what it charges customers (Metronome, Stripe Billing). A PitchBook analyst quoted by TechCrunch called it "Stripe's deliberate attempt to embed itself into the middle of capital flows in the AI era," with "some degree of power over suppliers" such as frontier labs and cloud providers ([TechCrunch](https://techcrunch.com/2026/08/19/stripe-didnt-really-buy-openrouter-because-of-the-singularity/)).

## What does OpenRouter cost today?

From OpenRouter's pricing page on December 23, 2026 ([OpenRouter](https://openrouter.ai/pricing)):

| Plan | Platform fee | Notes |
| --- | --- | --- |
| Free | n/a | 25+ free models, 50 requests a day (1,000 a day once you've bought $10 of credits) |
| Standard (pay as you go) | 5.5% | 800+ models, 100+ providers |
| Business (pay as you go) | 8% | Adds 1,000 workspaces and EU and US in-region routing |
| Enterprise | Custom, "fee discounts available" | SSO/SAML, SLAs, dedicated support |
| BYOK (bring your own key) | Free up to $25,000 of list-price inference a month, then 5% | Standard and Business; not on Free |

Here's a **lowob** RESEARCH example. A team spending $20,000 a month on model inference through OpenRouter's Standard plan pays about $1,100 in platform fees ($20,000 × 5.5%), charged when it buys the credits. The same team bringing its own provider keys stays under the $25,000 BYOK allowance and pays no fee. At $50,000 a month it's $2,750 on Standard against $1,250 with its own keys, because the 5% only applies to the second $25,000.

Prices for the tokens themselves have fallen hard. OpenRouter's October recap shows the effective blended price for closed-weight models dropping from $1.21 to $0.52 per million tokens between January and October 2026, and for open-weight models from $0.28 to $0.084 ([OpenRouter](https://openrouter.ai/data/october-2026)).

*Chart: **lowob** RESEARCH. Source: [OpenRouter October 2026 data recap](https://openrouter.ai/data/october-2026).*

![Effective blended price per million tokens on OpenRouter in US dollars: closed-weight models $1.21 in January 2026 and $0.52 in October 2026; open-weight models $0.28 in January and $0.084 in October.](https://lowob.com/assets/research/charts/stripe-openrouter-model-routing-1.svg)

Chart: **lowob** RESEARCH.

## What changes for teams using OpenRouter?

So far, nothing you'd notice. OpenRouter says it will keep its name, product and roadmap, and that its "product, mission, and current commitments remain unchanged" ([The Next Web](https://thenextweb.com/news/stripe-openrouter-acquisition-confirmed), [TechCrunch](https://techcrunch.com/2026/08/19/stripe-didnt-really-buy-openrouter-because-of-the-singularity/)). This piece found no announcement from either company about pricing, data handling or BYOK terms after the deal, and the fees on OpenRouter's pricing page on December 23, 2026 were the same as on November 30.

Here's what to watch over the next year:

- **Neutrality.** OpenRouter is valuable because it doesn't favor one model company, so watch whether routing defaults or "recommended" models shift.
- **Bundling.** Expect offers that tie OpenRouter to Stripe Billing or Metronome, which is useful if you already run on Stripe and a lock-in question if you don't.
- **Fees.** The 5.5% is visible and easy to compare, so check the pricing page now and then, since pay-as-you-go plans have no renewal date to remind you.
- **Data terms.** Your prompts pass through OpenRouter. Re-read its data and retention terms after any update, and check whether Stripe's policies now apply. In November 2026 OpenRouter dropped three providers and removed 125 endpoints from zero data retention eligibility after security findings about provider data handling ([OpenRouter](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/), and **lowob**'s [write-up of the incident](https://lowob.com/news/openrouter-zero-data-retention-incident/)).

## What are the alternatives?

If you want routing without depending on one vendor, there are two broad ways to go.

**Another hosted gateway.** Vercel's AI Gateway, for example, charges no markup and no platform fee on tokens, including with your own keys. It charges separately for add-ons such as team-wide zero data retention ($0.10 per 1,000 requests), regional hosting (5% of inference cost) and turning off fallback to Vercel's keys when you bring your own ($0.20 per 1,000 requests) ([Vercel](https://vercel.com/docs/ai-gateway/pricing), read December 23, 2026). On fees that beats OpenRouter's 5.5%, but if you need the regional endpoint most of the gap goes away. Compare model coverage and fallback behavior before you switch.

Cloudflare AI Gateway is the other one to look at, and it's **lowob**'s best-value pick in the [LLM gateway comparison](https://lowob.com/research/best-llm-gateways/), because the core features are free when you bring your own provider keys. If you'd rather buy credits through it, that's a 5% fee, so it only saves you half a point against OpenRouter Standard.

**A self-hosted gateway.** With an open-source gateway you run routing on your own infrastructure, so prompts go to the model provider without passing through a gateway company, and you trade fees for engineering time. The [LLM gateway comparison](https://lowob.com/research/best-llm-gateways/) covers the options.

| Option | Platform fee | Who holds your traffic | Effort |
| --- | --- | --- | --- |
| OpenRouter Standard | 5.5% | OpenRouter (Stripe) | Lowest |
| OpenRouter with BYOK | Free to $25K/month, then 5% | OpenRouter (Stripe) | Low |
| Vercel AI Gateway | No token markup; paid add-ons | Vercel | Low |
| Cloudflare AI Gateway | Core features free with your own keys; 5% on credits | Cloudflare | Low |
| Self-hosted gateway | None | You | Highest |
| Direct to each provider | None | Each provider | Medium, grows with each model |

Sources: [OpenRouter](https://openrouter.ai/pricing), [Vercel](https://vercel.com/docs/ai-gateway/pricing). The Cloudflare row is from **lowob**'s [LLM gateway comparison](https://lowob.com/research/best-llm-gateways/).

In **lowob**'s view most teams can stay on OpenRouter, but the deal should prompt you to have a working exit. Keep your code behind an OpenAI-compatible interface, store your own provider keys, and test a second gateway once a quarter.

## What lowob would do

1. **Check your exposure.** How much of your inference goes through OpenRouter, and is it on Standard fees or BYOK?
2. **Move large spend to BYOK.** Under $25,000 a month of inference, BYOK on OpenRouter has no fee.
3. **Re-read the data terms** after any OpenRouter policy update.
4. **Keep a fallback.** Make sure your app can point at another gateway or directly at providers with a config change.
5. **If you bill your customers for AI usage,** look at whether Stripe's combined offer (routing plus billing) saves you integration work. It may.

## Common questions

**Did Stripe buy OpenRouter?** Stripe agreed to buy OpenRouter on August 19, 2026. FourWeekMBA reported completion on November 10, quoting a Stripe post on X, though Stripe's newsroom showed only the August agreement as of December 23. The price wasn't disclosed, and The New York Times reported $7.5 billion.

**How much did Stripe pay for OpenRouter?**
Stripe didn't disclose the price. The New York Times reported $7.5 billion, with $1.5 billion to founders and $6 billion to investors, while Axios reported more than $8 billion, mostly in stock. OpenRouter had been valued at $1.3 billion in May 2026.

**What does OpenRouter do?** OpenRouter gives developers one API and one bill for hundreds of AI models from more than 100 providers, routing each request to a provider and falling back if one fails. It processed 790 trillion tokens in October 2026.

**How much does OpenRouter charge?**
OpenRouter charges a 5.5% platform fee on its Standard pay-as-you-go plan and 8% on Business. Bring-your-own-key usage is free up to $25,000 of list-price inference a month, then 5%. Enterprise fees are negotiated.

**Will OpenRouter's pricing change under Stripe?** Neither company has announced changes that this piece could find, and the fees were unchanged on December 23, 2026. OpenRouter says its product, mission and current commitments remain unchanged. Check the pricing page and data terms now and then.

**What are the alternatives to OpenRouter?** You can use a hosted gateway such as Vercel AI Gateway, which charges no markup on tokens, or Cloudflare AI Gateway, whose core features are free with your own keys. You can also run a self-hosted open-source gateway or call each model provider directly. Each one trades fees against control and engineering effort.

**What is model routing?**
Model routing means deciding, for each AI request, which model and provider should handle it, based on factors like task difficulty, price, speed and reliability. Gateways like OpenRouter do it automatically.

## Next move

Pull last month's OpenRouter invoice, split it into BYOK and non-BYOK spend, and figure out what the 5.5% fee cost you. If the fee came to more than a day of engineering time would cost you, set up BYOK this week.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Stripe: Stripe agrees to acquire OpenRouter](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)
- [TechCrunch: Stripe didn't really buy OpenRouter because of the singularity](https://techcrunch.com/2026/08/19/stripe-didnt-really-buy-openrouter-because-of-the-singularity/)
- [The Next Web: Stripe seals its OpenRouter deal for a reported $7.5bn or more](https://thenextweb.com/news/stripe-openrouter-acquisition-confirmed)
- [FourWeekMBA: Stripe closes OpenRouter deal](https://fourweekmba.com/ai-stripe-closes-openrouter-deal-owning-a-790t-token-router/)
- [Glitchwire: Stripe closes $7.5 billion OpenRouter acquisition](https://glitchwire.com/news/stripe-closes-75-billion-openrouter-acquisition-as-ai-token-traffic-hits-record/)
- [OpenRouter: October 2026 data recap](https://openrouter.ai/data/october-2026)
- [OpenRouter: Pricing](https://openrouter.ai/pricing)
- [Vercel: AI Gateway pricing](https://vercel.com/docs/ai-gateway/pricing)

[OpenRouter: data processing incidents on inference providers (November 22, 2026)](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Stripe's OpenRouter Deal: What Model Routing Is and What Changes for Your Team. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/stripe-openrouter-model-routing/](https://lowob.com/research/stripe-openrouter-model-routing/)

BibTeX

```
@online{lowob2026stripeopenroutermodelrou,
  author  = {{lowob RESEARCH}},
  title   = {Stripe's OpenRouter Deal: What Model Routing Is and What Changes for Your Team},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-11-30},
  url     = {https://lowob.com/research/stripe-openrouter-model-routing/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/stripe-openrouter-model-routing/#figure-1](https://lowob.com/research/stripe-openrouter-model-routing/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added Cloudflare AI Gateway to the alternatives and a fee example at $50,000 a month.
- December 23, 2026: Updated OpenRouter's model and provider counts and free plan limits, clarified what is known about the deal closing, and added Vercel's fee for turning off fallback.
- Nov 30, 2026: First published.
- **Next review, Feb 2027:** confirm closing details from Stripe, check for OpenRouter fee or data-term changes, and any Stripe bundling with Billing or Metronome.
