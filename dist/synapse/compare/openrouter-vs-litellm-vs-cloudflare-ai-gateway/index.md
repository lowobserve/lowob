# OpenRouter vs LiteLLM vs Cloudflare AI Gateway: which should you use in 2027?

Source: https://lowob.com/synapse/compare/openrouter-vs-litellm-vs-cloudflare-ai-gateway/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: OpenRouter vs LiteLLM vs Cloudflare AI Gateway for 2027: fees at $10,000 and $50,000 of inference, hosting, data controls, fallbacks and who owns each one now.

At $10,000 of inference a month, the gateway fee is $550 on OpenRouter credits and $500 on Cloudflare Unified Billing. If you bring your own provider keys it's $0 on either one, while LiteLLM's open-source proxy costs whatever it takes to host. This puts the three side by side on what each charges, where your prompts go, and what to watch out for, drawing on **lowob** SYNAPSE reviews.

## The short answer

[LiteLLM](https://lowob.com/synapse/tools/litellm/) is best for teams that want to host their own gateway, with budgets, keys and logs and prompts kept in their own cloud, and the open-source proxy is free. If you already hold provider keys and want free analytics, caching and rate limits in front of them with nothing new to run, [Cloudflare AI Gateway](https://lowob.com/synapse/tools/cloudflare-ai-gateway/) is best. [OpenRouter](https://lowob.com/synapse/tools/openrouter/) is best for teams that want 800+ models on one API and one bill, provided they pin providers and turn fallbacks off for sensitive work.

All three are **lowob** picks for [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/), where LiteLLM is the top pick, Cloudflare AI Gateway is the best value, and OpenRouter is the pick for testing many models, with provider pinning. If the idea is new to you, start with [what an LLM gateway is](https://lowob.com/research/what-is-an-llm-gateway/). All prices below were checked December 14, 2026 on each vendor's own pricing page, before tax, and OpenRouter's were reread on December 23, 2026.

## OpenRouter vs LiteLLM vs Cloudflare AI Gateway: side by side

|  | OpenRouter | LiteLLM | Cloudflare AI Gateway |
| --- | --- | --- | --- |
| Category | Hosted model router: one API, one bill | Self-hosted model gateway | Hosted model gateway |
| **lowob** verdict | Pick for testing many models, with provider pinning | Top pick for model gateways | Best value for model gateways |
| Best for | Teams that want to switch or compare models quickly across 800+ models and 100+ providers. | Teams that want budgets, keys and logs on a gateway they host, with prompts in their own cloud. | Teams that want free caching, logs and rate limits in front of providers they already pay directly. |
| Pricing | Free: 25+ free models, 50 requests a day (1,000 after $10 of credit). Standard: 5.5% fee on credit purchases; Business 8%; Enterprise discounts. BYOK free on the first $25,000 a month, then 5%. | Open source: $0, self-hosted. Enterprise: "Talk to sales," billed annually, sized to gateway request capacity, "never per token." | Core features free on all plans. 5% fee on Unified Billing credits. Workers Paid, for higher log limits, from a $5 monthly minimum. |
| Watch out for | allow_fallbacks defaults to true and data_collection to allow, so a request can reach a provider you never reviewed. | Self-hosting means owning upgrades and security. A malicious v1.107.0 was served on PyPI and Docker on October 21, 2026 (reported); pin exact versions. | Exact-match caching only. Routing, DLP, guardrails and stored keys are beta; spend limits are deprecated in favor of Policies (beta). |
| Notes | Free tier; Stripe agreed to acquire it August 19, 2026 | Free tier, Open source | Free tier, Hosted only |
| Website | [openrouter.ai](https://openrouter.ai) | [litellm.ai](https://www.litellm.ai) | [developers.cloudflare.com/ai-gateway](https://developers.cloudflare.com/ai-gateway/) |
| Last reviewed | Dec 14, 2026 | Dec 14, 2026 | Dec 14, 2026 |

## Choose OpenRouter if, LiteLLM if, Cloudflare AI Gateway if

**Choose OpenRouter if** you test many models, want open-weight models without contracting each host, or want EU or US in-region routing on the Business plan, and you'll set provider order or only, allow_fallbacks: false and zdr: true on anything sensitive.

**Choose LiteLLM if** your prompts have to stay on infrastructure you control, you want spend tracked by virtual key, team and tag, and someone on your team will pin versions, verify images and patch it.

**Choose Cloudflare AI Gateway if** you already hold provider keys and want analytics, caching and rate limits for free, with an exit that's just one base URL away. It fits best if your team is already on Cloudflare.

## What each one is

**OpenRouter.** This is a hosted router that gives you one API and one bill across 800+ models from 100+ providers, with auto-routing, budgets and spend controls on paid plans, prompt caching and data-policy routing. OpenRouter says "Zero Data Retention routing is available on every plan," while SSO (SAML) and SCIM are Enterprise only. Stripe announced on August 19, 2026 that it "has agreed to acquire" OpenRouter, and its announcement gives no closing date. News sites have since reported the deal as closed, but Stripe's newsroom still showed only the agreement on December 23, 2026 ([what's known](https://lowob.com/research/stripe-openrouter-model-routing/)). On November 22, 2026, OpenRouter said some inference providers weren't keeping their data policies, off-boarded three and removed 125 endpoints from ZDR eligibility ([**lowob** NEWSDESK](https://lowob.com/news/openrouter-zero-data-retention-incident/)).

**LiteLLM.** It's an open-source proxy and SDK that puts 100+ providers behind one OpenAI-style API. The free version gives you virtual keys, spend tracking, budgets and rate limits, fallbacks, request and response logging and Prometheus metrics, with community support. Single sign-on is free for up to 5 users. Enterprise adds SSO past that, SCIM, OIDC/JWT auth, audit logs, secret managers with key rotation, a multi-region control plane, 24/7 support with SLAs, and self-hosted or air-gapped deployment, and you can get a 30-day trial key. Its releases were compromised twice in 2026, with PyPI versions 1.82.7 and 1.82.8 on March 24 (per LiteLLM's own security update) and v1.107.0 on PyPI and Docker on October 21 (reported by Help Net Security).

**Cloudflare AI Gateway.** It's a hosted proxy on Cloudflare's network that supports "20+" providers and adds analytics, caching, rate limiting, logging and routing in front of them, with provider inference passed through with no markup. Caching is "based on exact match of the entire request," with TTLs from 60 seconds to one month, and semantic caching is planned. Spend limits are marked deprecated, replaced by Policies in beta, and the OpenAI-compatible Unified API is deprecated too.

## How they handle your data and failures

|  | Where prompts go | Fallback default | Retention controls | Caching |
| --- | --- | --- | --- | --- |
| OpenRouter | Through OpenRouter to the provider it routes to | On (allow_fallbacks defaults to true) | Per request: zdr, only, order, data_collection: "deny" (default is "allow") | Provider prompt caching on paid plans |
| LiteLLM | Through your own proxy to providers you configure | Fallbacks are configured by you | Your network; you choose providers | Configured in your deployment |
| Cloudflare AI Gateway | Through Cloudflare to the provider you call | Fallbacks are part of dynamic routes, in beta | DLP scanning (beta); no provider retention list in the docs | Exact match, 60 seconds to one month |

## What it costs a team of 20

A team of 20 pays the same gateway fee as a team of two, since none of the three charges per seat. What you pay depends on your inference spend and on whether you buy credits through the gateway or bring your own provider keys. As an illustrative example, take a 20-person team that spends $10,000 a month on inference, with a second line showing $50,000. These are list prices checked December 14, 2026, before tax, and inference itself costs the same in every row.

| Setup | Fee math at $10,000 | Gateway cost at $10,000 | Gateway cost at $50,000 |
| --- | --- | --- | --- |
| OpenRouter, credits on Standard | 5.5% × $10,000 | $550 | $2,750 (5.5% × $50,000) |
| OpenRouter, credits on Business | 8% × $10,000 | $800 | $4,000 (8% × $50,000) |
| OpenRouter, BYOK | Under the $25,000 free allowance | $0 | $1,250 (($50,000 − $25,000) × 5%) |
| LiteLLM open source | No license fee | $0 plus your servers and staff time | $0 plus your servers and staff time |
| LiteLLM Enterprise | Annual quote, sized to request capacity | Pricing on request | Pricing on request |
| Cloudflare AI Gateway, own provider keys | Core features free | $0 ($5 a month if Workers Paid is needed for 10 million logs per gateway on legacy logs; accounts whose first gateway was created on or after September 24, 2026 use Workers Logs pricing) | $0 (same) |
| Cloudflare AI Gateway, Unified Billing credits | 5% × $10,000 | $500 | $2,500 (5% × $50,000) |

At these volumes the cheapest routes are the ones where you bring your own keys, which means Cloudflare at $0 to $5 a month, OpenRouter BYOK at $0 until inference passes $25,000 a month, and LiteLLM at the cost of running it. Buying credits through a gateway costs 5% to 8% of inference. The fee is rarely the deciding number, though, because if caching answered 20% of a $10,000 bill, that would save $2,000, more than any fee at that spend. Your hit rate may be far lower. To run your own volumes, use the [model gateway economics spreadsheet](https://lowob.com/research/the-model-gateway-economics-spreadsheet/).

## Read the full reviews

- [OpenRouter review 2027](https://lowob.com/synapse/tools/openrouter/)
- [LiteLLM review 2027](https://lowob.com/synapse/tools/litellm/)
- [Cloudflare AI Gateway review 2027](https://lowob.com/synapse/tools/cloudflare-ai-gateway/)
- [Vercel AI Gateway review 2027](https://lowob.com/synapse/tools/vercel-ai-gateway/)
- [The Best LLM Gateways and Inference Platforms for 2027](https://lowob.com/synapse/stack/model-gateways-and-inference/)
- **lowob** RESEARCH: [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/), [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/), [Stripe's OpenRouter Deal: What Model Routing Is and What Changes for Your Team](https://lowob.com/research/stripe-openrouter-model-routing/) and [What Is Zero Data Retention (ZDR)?](https://lowob.com/research/what-is-zero-data-retention/)
- [Groq review 2027](https://lowob.com/synapse/tools/groq/) and [Mistral review 2027](https://lowob.com/synapse/tools/mistral/): two providers worth routing to, for speed and for EU hosting

## Common questions

### Which is cheapest?

The cheapest setups use your own provider keys, where Cloudflare AI Gateway's core features are free, LiteLLM open source has no license fee (you pay to host it), and OpenRouter BYOK is free on the first $25,000 of inference a month, then 5%. If you buy credits instead, it's 5.5% on OpenRouter Standard and 5% through Cloudflare Unified Billing. Checked December 14, 2026.

### Which one can you self-host?

Only LiteLLM can be self-hosted. Its open-source proxy is free to run yourself, and Enterprise adds SSO past 5 users, audit logs and air-gapped deployment at a quoted price. OpenRouter and Cloudflare AI Gateway are hosted services.

### Is OpenRouter safe for sensitive data?

Only if you change the settings. OpenRouter's docs say allow_fallbacks defaults to true and data_collection defaults to allow. For sensitive work, pin providers with order or only, set allow_fallbacks to false and set zdr to true.

### Does Cloudflare AI Gateway do semantic caching?

No. Caching is based on an exact match of the entire request, and Cloudflare says semantic caching is planned.

### Who owns OpenRouter now?

Stripe has agreed to buy OpenRouter, in a deal announced on August 19, 2026. News sites have since reported it as closed, but Stripe's newsroom still showed only the agreement on December 23, 2026. See [what's known about the deal](https://lowob.com/research/stripe-openrouter-model-routing/).

### What does a team of 20 pay?

There's no per-seat charge on any of the three, so it comes down to inference spend. At $10,000 a month, the gateway fee is $0 on OpenRouter BYOK, $550 on OpenRouter credits, $0 on Cloudflare with your own keys and $500 on Cloudflare Unified Billing. On LiteLLM open source it's $0 in license fees, plus hosting. Single sign-on there is only free for 5 users, though, so if all 20 people need it you're looking at an Enterprise quote.

Reviews are editorial. Prices are checked on the vendor's own page and dated. List prices before tax, checked December 14, 2026. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this comparison run on your own shortlist and usage? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-compare-openrouter-vs-litellm-vs-cloudflare-ai-gateway) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

All accessed December 14, 2026, except OpenRouter's pricing page and Stripe's announcement, reread December 23, 2026.

- [OpenRouter: pricing](https://openrouter.ai/pricing)
- [OpenRouter Docs: provider selection](https://openrouter.ai/docs/guides/routing/provider-selection)
- [Stripe: Stripe agrees to acquire OpenRouter](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter) (August 19, 2026)
- [LiteLLM: pricing](https://www.litellm.ai/pricing)
- [LiteLLM: Security update, suspected supply chain incident (March 2026)](https://docs.litellm.ai/blog/security-update-march-2026)
- [Help Net Security: LiteLLM hit by second supply chain attack this year](https://www.helpnetsecurity.com/2026/10/22/litellm-compromised-supply-chain-attack-pypi-docker/)
- [Cloudflare Docs: AI Gateway pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/)
- [Cloudflare Docs: AI Gateway features](https://developers.cloudflare.com/ai-gateway/features/)
- [Cloudflare Docs: AI Gateway caching](https://developers.cloudflare.com/ai-gateway/features/caching/)
- [Cloudflare Docs: Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)
- [**lowob** RESEARCH: Best LLM Gateways 2027](https://lowob.com/research/best-llm-gateways/)
- [**lowob** RESEARCH: What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
