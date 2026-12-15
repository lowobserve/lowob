# OpenRouter Review (2027)

Source: https://lowob.com/synapse/tools/openrouter/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: OpenRouter is a model gateway that charges a 5.5% fee on credit purchases for one API and one bill across hundreds of AI models, on pricing checked December 14, 2026. Stripe agreed to acquire it on August 19, 2026.

**Verdict:** Use it to test and compare many models quickly, with providers pinned; keep sensitive data off default routing, and go direct once most spend sits with one provider.

**lowob take:** The fee is small and the convenience is real: one key, one bill, a model swap in minutes. The risk is routing. Fallbacks are on by default, and on November 22, 2026 OpenRouter said some providers had not kept their data policies. For production with private data, [LiteLLM](https://lowob.com/synapse/tools/litellm/) in the team's own cloud is the safer default.

## Key facts

|   |   |
| --- | --- |
| Category | Model gateway: one API, one bill |
| **lowob** verdict | Pick for testing many models, with provider pinning (LiteLLM is the top pick) |
| Best for | Teams that want to switch or compare models quickly. |
| Not for | Sensitive workloads on default settings, and high-volume teams on a single provider. |
| Pricing | 5.5% fee on credits bought (Standard), 8% (Business); free models capped at 50 requests a day. Checked Dec 14, 2026. |
| The bill is set by | Credits bought: a percentage fee on top of provider token prices. |
| Ownership | Stripe agreed to acquire OpenRouter on August 19, 2026. Stripe has not confirmed completion, and OpenRouter's pricing page carries no ownership statement. |
| Watch out for | Fallbacks are on by default, so a request can reach an unreviewed provider. For sensitive work, pin providers, turn fallbacks off and require zero data retention. |
| Website | [openrouter.ai](https://openrouter.ai) |
| Last reviewed | Dec 14, 2026 |

## OpenRouter pricing in 2027

Prices come from [OpenRouter's pricing page](https://openrouter.ai/pricing), checked December 14, 2026, and exclude tax. Model usage itself is billed at each provider's token price.

| Plan | Price | Unit that sets the bill | What it includes |
| --- | --- | --- | --- |
| Free | $0 | requests per day | Free models only: 20 requests a minute, 50 a day, or 1,000 a day once $10 of credits has been bought |
| Standard | 5.5% fee | credits bought | Usage-based, 5 workspaces; own provider keys (BYOK) free up to $25,000 of inference a month, then 5% |
| Business | 8% fee | credits bought | EU and US in-region routing, 1,000 workspaces, Workload Identity Federation |
| Enterprise | Fee discounts by contract | contract | SSO/SAML, contractual SLAs, managed policy enforcement, invoicing |

**Free option:** Free models only, at 50 requests a day, rising to 1,000 a day after $10 of credits is bought.

**Worked cost:** A team spending $2,000 a month on models through Standard pays a 5.5% fee of $110, so $2,110. On Business the fee is 8%, or $160. With its own provider keys the same $2,000 carries no OpenRouter fee, because it sits under the $25,000 monthly BYOK threshold.

**Costs to watch:** No minimum spend or lock-in on Standard or Business. Private endpoints are an Enterprise add-on.

## Watch-outs from OpenRouter's own terms

* Fallbacks are on by default, so a request can reach a provider nobody reviewed. For sensitive work, pin providers, turn fallbacks off and require zero data retention.
* On free models, failed attempts count toward the daily request cap.
* The data processing agreement on Business is "Via Terms of Service, signed copy on request".
* SSO/SAML and contractual SLAs are Enterprise only; Standard and Business carry neither.
* BYOK stops being free above $25,000 of list-price inference a month; a 5% fee applies after that.

The [renewal checker](https://lowob.com/synapse/renewal-checker/) turns these into questions to settle in writing before signing.

## What OpenRouter is

OpenRouter is a model gateway that gives one API and one bill across hundreds of AI models from many providers, with routing and fallbacks.

Stripe agreed to acquire OpenRouter on August 19, 2026; completion was reported November 10 by FourWeekMBA and is not confirmed by Stripe. On November 22, 2026, OpenRouter said some inference providers were not keeping their data policies; it off-boarded three providers and removed 125 endpoints from zero data retention eligibility, and said its own systems were not breached.

In **lowob**'s stack map it sits under [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/), part of the governance layer. One door to many models: logging, caps, fallbacks and swaps.

## Where it sits in **lowob**'s picks

It's the pick for testing many models, with provider pinning, in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/). [LiteLLM](https://lowob.com/synapse/tools/litellm/) is the top pick for model gateways, because prompts stay in the team's own cloud, and Cloudflare AI Gateway is the best value. OpenRouter was the top pick until December 13, 2026, when the pick changed after its November 22 zero data retention incident.

## Alternatives to OpenRouter

* [**LiteLLM**](https://lowob.com/synapse/tools/litellm/): top pick for model gateways. Teams that want a model gateway they host themselves, with prompts kept in their own cloud.
* [**Cloudflare AI Gateway**](https://lowob.com/synapse/tools/cloudflare-ai-gateway/): best value for model gateways. Free analytics, exact-match caching and rate limits in front of providers already paid directly; 5% on credits bought through Unified Billing.
* [**Vercel AI Gateway**](https://lowob.com/synapse/tools/vercel-ai-gateway/): Best for apps on Vercel that want unified model access. Vercel-native.

Side by side: [OpenRouter vs LiteLLM vs Cloudflare AI Gateway](https://lowob.com/synapse/compare/openrouter-vs-litellm-vs-cloudflare-ai-gateway/).

Also in the category, without a **lowob** review yet: Prisma AIRS AI Gateway (formerly Portkey), Kong AI Gateway and Not Diamond.

See every option in [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/).

## Where **lowob** RESEARCH covers OpenRouter

* [Stripe's OpenRouter Deal: What Model Routing Is and What Changes for Your Team](https://lowob.com/research/stripe-openrouter-model-routing/)
* [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Portkey, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
* [What Is Zero Data Retention (ZDR)? Vendor Policies Compared and How to Verify a Claim](https://lowob.com/research/what-is-zero-data-retention/)
* [What Is a Golden Dataset for AI Evals?](https://lowob.com/research/what-is-a-golden-dataset/)
* [Sovereign and Open AI in 2027: Europe, China and Open Weights](https://lowob.com/research/sovereign-and-open-ai-2027/)

## Common questions

**What does OpenRouter cost?** Token usage at provider prices, plus a fee on credits bought: 5.5% on Standard and 8% on Business, checked December 14, 2026. Enterprise fees are discounted by contract, and there is no minimum spend on the self-serve plans.

**Who owns OpenRouter?** Stripe agreed to acquire OpenRouter on August 19, 2026. Stripe has not confirmed that the deal has completed.

**Is OpenRouter safe for sensitive data?** Only with provider pinning. Set a provider order or allow-list, turn allow_fallbacks off, require zero data retention, and read OpenRouter's list of provider security notices, started after its November 22, 2026 incident.

**When is a gateway like OpenRouter worth the fee?** When a team is still comparing models or spreads spend across several providers. Once most spend sits with one provider, going direct or bringing its own keys removes the fee.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-openrouter-synapse). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=OpenRouter&source=synapse-review).

Connecting OpenRouter to the rest of the stack is **lowob** SYNAPSE work. The SYNAPSE audit is starting from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-openrouter)

## Sources

* [OpenRouter's pricing page](https://openrouter.ai/pricing), checked December 14, 2026
* [OpenRouter: data processing incidents on inference providers (November 22, 2026)](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)
* [Stripe: Stripe agrees to acquire OpenRouter (August 19, 2026)](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)
* [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/)
