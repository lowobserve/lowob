# LiteLLM Review (2027)

Source: https://lowob.com/synapse/tools/litellm/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: LiteLLM's open-source gateway is free to self-host in 2027. Enterprise is an annual contract sized to request capacity, with no public price. Watch-outs inside.

LiteLLM's open-source gateway is free to self-host with no license fee, and its Enterprise tier is an annual contract sized to gateway request capacity with no published price, checked December 14, 2026.

**Verdict:** Use LiteLLM if you have a platform team that wants a model gateway, with budgets and keys, running in its own cloud. It's **lowob**'s top pick for model gateways, but skip it if nobody will own upgrades and pinned versions.

**lowob take:** You'd choose it over a hosted router because prompts stay in your own cloud. The cost is that you have to operate it, and a malicious v1.107.0 was served on PyPI and Docker on October 21, 2026 (press-reported), so pin exact versions and image digests. Enterprise adds SSO past 5 users, audit logs and SLAs, priced per year and never per token.

## Key facts

| Category | Self-hosted model gateway |
| --- | --- |
| **lowob** verdict | Top pick for model gateways |
| Best for | Teams that want a model gateway they host themselves. |
| Pricing | Open source: free, self-hosted. Enterprise: annual, Not published; 30-day trial key. Checked Dec 14, 2026. |
| What sets the bill | Nothing for open source; Enterprise is sized to request capacity |
| Watch out for | Self-hosting means owning upgrades and security. A malicious v1.107.0 was served on PyPI and Docker on October 21, 2026 (press-reported), so pin exact versions. |
| Notes | Open source; Enterprise by quote |
| Website | [www.litellm.ai](https://www.litellm.ai) |
| Last reviewed | Dec 14, 2026 |

## LiteLLM pricing in 2027

Prices come from [LiteLLM's pricing page](https://www.litellm.ai/pricing), checked December 14, 2026.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Open Source | $0 | None | Virtual keys, spend tracking, budgets, rate limits, fallbacks, logging, Prometheus metrics |
| Enterprise | Not published | Annual | SSO past 5 users and SCIM, audit logs, secret managers and key rotation, RBAC, multi-region control plane, 24/7 support with SLAs, air-gapped self-hosting |

**Free option:** The open-source gateway has no license fee. If you want to try Enterprise, there's an instant 30-day trial key.

**What sets the bill:** With open source, it's only your own hosting. Enterprise is priced annually on gateway request capacity, deployment architecture and support needs, and LiteLLM says it's never per token.

**Worked cost:** Twenty engineers on the open-source gateway pay $0 in license fees, so what you're covering is the server it runs on and a few hours a month of someone's time for upgrades. Model spend goes straight to the providers at their own rates.

**Is free cheaper?** It depends on what you'd use instead. At $10,000 of model spend a month, buying credits through OpenRouter costs $550 in fees (5.5%), which could pay for some of the time LiteLLM takes to run. Cloudflare AI Gateway's core features are free with your own provider keys, though, and there's no server to look after. So the reason to pick LiteLLM is keeping prompts in your own cloud, more than saving on fees. The [side-by-side comparison](https://lowob.com/synapse/compare/openrouter-vs-litellm-vs-cloudflare-ai-gateway/) has the same math at $50,000.

**Who it fits:** Platform teams that want to host their own gateway and get budgets and logging for free. If you need SSO for more than 5 people, or SLAs, you'd buy Enterprise on a quote, which LiteLLM aims at teams with 100 or more users or 10 or more AI use cases in production.

Before an Enterprise quote, know your monthly request volume and regions, and ask what happens when you exceed the contracted capacity. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-pricing)

## Watch-outs in LiteLLM's terms

- Audit logs and SCIM are Enterprise only. SSO is free for up to 5 users and needs an Enterprise license after that, according to [LiteLLM's docs](https://github.com/BerriAI/litellm-docs/blob/main/docs/enterprise.md), read December 23, 2026.
- Enterprise names "Enterprise Standard" and "SCALE" tiers and prices neither.
- Supply chain: pin exact versions and image digests. The latest, main-latest and main-stable tags served the malicious build on October 21, 2026, Help Net Security reported.
- Enterprise comes with an annual request capacity, and the overage terms aren't published.

## What LiteLLM is

LiteLLM is an open-source proxy and SDK that puts many model providers behind one API, so you get budgets, keys, rate limits and logging in one place.

**Security note.** On October 21, 2026, a malicious LiteLLM v1.107.0 was published to PyPI and Docker, and the latest, main-latest and main-stable tags served it, Help Net Security reported; Wiz names v1.106.2 as the last safe version. LiteLLM documented an earlier PyPI compromise on March 24, 2026. Pin exact versions and image digests before upgrading.

In **lowob**'s stack map it sits under [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/), part of the governance layer. It's one door to many models, which is where logging, caps, fallbacks and swaps happen.

## Where it sits in lowob's picks

It's the top pick for model gateways in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/), because prompts stay in your own cloud. [Cloudflare AI Gateway](https://lowob.com/synapse/tools/cloudflare-ai-gateway/) is the best value, and if you're testing many models, [OpenRouter](https://lowob.com/synapse/tools/openrouter/) is the pick, with provider pinning on. The pick stands with the October 21, 2026 compromise in mind, which is a reason to pin versions, and a hosted gateway carries its own supply-chain and data risks.

## Alternatives to LiteLLM

- [**OpenRouter**](https://lowob.com/synapse/tools/openrouter/): pick for testing many models, with provider pinning. You get one API and one bill, and for sensitive work you should pin providers and turn fallbacks off. Stripe agreed to acquire it on August 19, 2026; completion was reported November 10 by FourWeekMBA and is not confirmed by Stripe.
- [**Cloudflare AI Gateway**](https://lowob.com/synapse/tools/cloudflare-ai-gateway/): best value for model gateways. It puts free analytics, exact-match caching and rate limits in front of providers you already pay directly, and charges 5% on credits bought through Unified Billing.
- [**Vercel AI Gateway**](https://lowob.com/synapse/tools/vercel-ai-gateway/): Best for apps on Vercel that want unified model access, and it's Vercel-native.
- [**Groq**](https://lowob.com/synapse/tools/groq/): an inference provider you can put behind the gateway when speed matters.

Also in this category, without a **lowob** review yet: Prisma AIRS AI Gateway (formerly Portkey), Kong AI Gateway, Not Diamond. Each is listed in [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/).

Side by side: [OpenRouter vs LiteLLM vs Cloudflare AI Gateway](https://lowob.com/synapse/compare/openrouter-vs-litellm-vs-cloudflare-ai-gateway/).

## Where lowob RESEARCH covers LiteLLM

- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Portkey, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [Watching the Agents in 2027: Observability, Evals and the Consolidation Wave](https://lowob.com/research/agent-observability-2027/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [How to build your own AI personal assistant](https://lowob.com/research/how-to-build-your-own-ai-personal-assistant/)

## Common questions

**Is LiteLLM free?** The open-source gateway is free to self-host with no license fee. Enterprise is an annual contract with no published price and a 30-day trial key. Checked December 14, 2026.

**What does LiteLLM Enterprise add?** SSO for more than 5 users, SCIM, audit logs, secret managers and key rotation, role-based admin, a multi-region control plane and 24/7 support with SLAs.

**What does LiteLLM do?** It puts many model providers behind one API, with budgets, keys, rate limits and logging, and ships as an open-source proxy and SDK.

**LiteLLM or OpenRouter?** LiteLLM is the top pick because prompts stay on infrastructure you run, though that means you own upgrades and security, including pinned versions. OpenRouter is the pick for testing many models on one API and one bill.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-litellm-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20LiteLLM).

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want LiteLLM wired into the rest of the stack? A **lowob** SYNAPSE audit starts from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-litellm)

## Sources

- [LiteLLM: pricing](https://www.litellm.ai/pricing), checked December 14, 2026
- [LiteLLM official site](https://www.litellm.ai)
- [Help Net Security: LiteLLM compromised in supply chain attack (October 22, 2026)](https://www.helpnetsecurity.com/2026/10/22/litellm-compromised-supply-chain-attack-pypi-docker/)
- [LiteLLM: security update, March 2026](https://docs.litellm.ai/blog/security-update-march-2026)
- [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
