# OpenRouter Review (2027)

Source: https://lowob.com/synapse/tools/openrouter/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: OpenRouter charges a 5.5% fee on credit purchases (8% on Business) for one API across hundreds of models. Worked cost, data-routing risks, Stripe deal, rivals.

OpenRouter is a model gateway that charges a 5.5% fee on credit purchases for one API and one bill across hundreds of AI models, on pricing checked December 23, 2026. Stripe agreed to acquire it on August 19, 2026.

**Verdict:** Use it when you want to test and compare a lot of models quickly, with providers pinned. Keep sensitive data off the default routing, and once most of your spend sits with one provider, go direct.

**lowob take:** The fee is small and it's handy to have one key, one bill and a model you can swap in minutes. The risk is in the routing, since fallbacks are on by default and on November 22, 2026 OpenRouter said some providers had not kept their data policies. If you're running production on private data, [LiteLLM](https://lowob.com/synapse/tools/litellm/) in your team's own cloud is the safer default.

## Key facts

| Category | Model gateway: one API, one bill |
| --- | --- |
| **lowob** verdict | Pick for testing many models, with provider pinning (LiteLLM is the top pick) |
| Best for | Teams that want to switch or compare models quickly. |
| Not for | Sensitive workloads on default settings, and high-volume teams on a single provider. |
| Pricing | 5.5% fee on credits bought (Standard), 8% (Business); free models capped at 50 requests a day. Checked Dec 23, 2026. |
| The bill is set by | Credits bought: a percentage fee on top of provider token prices. |
| Ownership | Stripe agreed to acquire OpenRouter on August 19, 2026. Stripe has not confirmed completion, and OpenRouter's pricing page carries no ownership statement. |
| Watch out for | Fallbacks are on by default, so a request can reach an unreviewed provider. For sensitive work, pin providers, turn fallbacks off and require zero data retention. |
| Website | [openrouter.ai](https://openrouter.ai) |
| Last reviewed | Dec 14, 2026 |

## OpenRouter pricing in 2027

These prices come from [OpenRouter's pricing page](https://openrouter.ai/pricing), checked December 23, 2026, and they don't include tax. What you use on the models themselves is billed at each provider's token price.

| Plan | Price | Unit that sets the bill | What it includes |
| --- | --- | --- | --- |
| Free | $0 | requests per day | Free models only: 20 requests a minute, 50 a day, or 1,000 a day once $10 of credits has been bought |
| Standard | 5.5% fee | credits bought | Usage-based, 5 workspaces; own provider keys (BYOK) free up to $25,000 of inference a month, then 5% |
| Business | 8% fee | credits bought | EU and US in-region routing, 1,000 workspaces, Workload Identity Federation |
| Enterprise | Fee discounts by contract | contract | SSO/SAML, contractual SLAs, managed policy enforcement, invoicing |

**Free option:** You only get the free models, at 50 requests a day, and that goes up to 1,000 a day after $10 of credits is bought.

**Worked cost:** Say your team spends $2,000 a month on models through Standard. The 5.5% fee comes to $110, so you pay $2,110, and on Business the fee is 8%, or $160. If you bring your own provider keys, that same $2,000 carries no OpenRouter fee, because it sits under the $25,000 monthly BYOK threshold. The same spend costs $100 in fees through Cloudflare's Unified Billing at 5%, and nothing through [Vercel AI Gateway](https://lowob.com/synapse/tools/vercel-ai-gateway/), which adds no markup. So pick OpenRouter for its range of models, because on the fee alone it isn't the cheapest.

**Minimum:** There's no minimum spend or lock-in on Standard or Business. Private endpoints are an Enterprise add-on.

## Watch-outs from OpenRouter's own terms

- Fallbacks are on by default, so a request can end up at a provider nobody on your side reviewed. For sensitive work, pin providers, turn fallbacks off and require zero data retention.
- On free models, failed attempts count toward the daily request cap.
- The data processing agreement on Business is "Via Terms of Service, signed copy on request".
- SSO/SAML and contractual SLAs are Enterprise only; Standard and Business carry neither.
- BYOK stops being free above $25,000 of list-price inference a month; a 5% fee applies after that.

The [renewal checker](https://lowob.com/synapse/renewal-checker/) turns these points into questions you can settle in writing before you sign.

## What OpenRouter is

OpenRouter is a model gateway that gives one API and one bill across hundreds of AI models from many providers, with routing and fallbacks.

Stripe agreed to acquire OpenRouter on August 19, 2026, and FourWeekMBA reported on November 10 that the deal had completed, though Stripe hasn't confirmed it. On November 22, 2026, OpenRouter said some inference providers were not keeping their data policies. It off-boarded three providers, removed 125 endpoints from zero data retention eligibility and said its own systems were not breached.

On **lowob**'s stack map you'll find it under [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/), in the governance layer. That's the one door to many models, where logging, caps, fallbacks and swaps happen.

## Where it sits in lowob's picks

In [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/), OpenRouter is the pick for testing many models, with provider pinning. The top pick for model gateways is [LiteLLM](https://lowob.com/synapse/tools/litellm/), because prompts stay in the team's own cloud, and Cloudflare AI Gateway is the best value. OpenRouter held the top spot until December 13, 2026, when the pick changed after its November 22 zero data retention incident.

## Alternatives to OpenRouter

- [**LiteLLM**](https://lowob.com/synapse/tools/litellm/): top pick for model gateways. It's for teams that want to host the gateway themselves and keep prompts in their own cloud.
- [**Cloudflare AI Gateway**](https://lowob.com/synapse/tools/cloudflare-ai-gateway/): best value for model gateways. You get free analytics, exact-match caching and rate limits in front of providers you already pay directly, and it's 5% on credits bought through Unified Billing.
- [**Vercel AI Gateway**](https://lowob.com/synapse/tools/vercel-ai-gateway/): Best for apps on Vercel that want unified model access. It adds no markup to provider token prices.

Side by side: [OpenRouter vs LiteLLM vs Cloudflare AI Gateway](https://lowob.com/synapse/compare/openrouter-vs-litellm-vs-cloudflare-ai-gateway/).

Also in the category, without a **lowob** review yet: Prisma AIRS AI Gateway (formerly Portkey), Kong AI Gateway and Not Diamond.

See every option in [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/).

## Where lowob RESEARCH covers OpenRouter

- [Stripe's OpenRouter Deal: What Model Routing Is and What Changes for Your Team](https://lowob.com/research/stripe-openrouter-model-routing/)
- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Portkey, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [What Is Zero Data Retention (ZDR)? Vendor Policies Compared and How to Verify a Claim](https://lowob.com/research/what-is-zero-data-retention/)
- [What Is a Golden Dataset for AI Evals?](https://lowob.com/research/what-is-a-golden-dataset/)
- [Sovereign and Open AI in 2027: Europe, China and Open Weights](https://lowob.com/research/sovereign-and-open-ai-2027/)

## Common questions

**What does OpenRouter cost?** You pay for token usage at provider prices, plus a fee on the credits you buy: 5.5% on Standard and 8% on Business, checked December 23, 2026. Enterprise fees are discounted by contract, and the self-serve plans have no minimum spend.

**Who owns OpenRouter?** Stripe agreed to acquire OpenRouter on August 19, 2026. Several outlets have reported the deal as completed, but **lowob** found no confirmation from Stripe as of December 23, 2026.

**Is OpenRouter safe for sensitive data?** Only with provider pinning. Set a provider order or allow-list, turn allow_fallbacks off and require zero data retention, and read the list of provider security notices OpenRouter started after its November 22, 2026 incident.

**When is a gateway like OpenRouter worth the fee?** It's worth it while your team is still comparing models or spreading spend across several providers. Once most of the spend sits with one provider, going direct removes the fee. Bringing your own keys removes it too, but only on the first $25,000 of inference a month, and it's 5% after that.

You'll also find OpenRouter on a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-openrouter-synapse). **lowob**'s reviews are editorial, and prices are checked on the vendor's own page and dated, which you can read more about in [How **lowob** reviews tools](https://lowob.com/how-we-review/). If there's a model gateway or router that should be reviewed, [suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20OpenRouter).

Connecting OpenRouter to the rest of the stack is **lowob** SYNAPSE work. The SYNAPSE audit starts at $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-openrouter)

## Sources

- [OpenRouter's pricing page](https://openrouter.ai/pricing), checked December 23, 2026
- [OpenRouter: data processing incidents on inference providers (November 22, 2026)](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)
- [Stripe: Stripe agrees to acquire OpenRouter (August 19, 2026)](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)
- [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
