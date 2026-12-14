---
id: "BE-L-best-llm-gateways"
title: "Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared"
slug: "best-llm-gateways"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "rebuild"
datePublished: "2026-11-29"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/best-llm-gateways/"
primary_section: "Revenue"
search_query: "best llm gateways"
secondary_queries: ["llm gateway comparison", "openrouter alternatives", "litellm vs portkey", "vercel ai gateway pricing", "kong ai gateway pricing", "azure ai gateway pricing", "is helicone still maintained", "llm gateway zero data retention"]
seo_title: "Best LLM Gateways 2027: 8 Compared on Fees and Data Control"
meta_description: "Eight LLM gateways compared for 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone, with fees, owners and ZDR controls."
aeo_question: "What is the best LLM gateway in 2027?"
ai_summary: "An LLM gateway decides which model and which provider serves each request, what it costs and who sees the prompt. As of December 13, 2026, LiteLLM is the default for teams that can self-host (MIT core), OpenRouter with pinned providers suits teams that want hundreds of models on one bill (5.5% fee on credits, BYOK free to $25,000 a month), Cloudflare AI Gateway is the best value (free core features with your own provider keys), Vercel AI Gateway suits teams already on Vercel (0% token markup), Kong suits enterprises that already run Kong, Prisma AIRS AI Gateway (formerly Portkey) suits Palo Alto Networks security buyers, TrueFoundry suits teams that need a VPC or air-gapped deployment, and Helicone, which changed owners twice in 2026, suits existing users only. Azure AI Gateway starts billing $500 per gateway a month on January 1, 2027."
social_description: "Eight LLM gateways, one table: fees from 0% to 8%, who owns each after the 2026 deals, and the one setting to check first after OpenRouter's zero data retention incident."
visual_alt: "Fee on model spend bought through each gateway runs from 0% to 8%. Horizontal bar chart, December 13, 2026: OpenRouter Business 8%, OpenRouter Standard 5.5%, Cloudflare Unified Billing 5%, OpenRouter BYOK above $25,000 a month 5%, Vercel AI Gateway 0%, Helicone 0%."
robots: "index,follow"
language: "en-US"
reading_time: "18-minute read"
pillar: "Revenue"
charts: ["/assets/research/batch-e/best-llm-gateways-1.svg", "/assets/research/batch-e/best-llm-gateways-2.svg"]
related_services: ["lowob SYNAPSE"]
cta_source: "batche-best-llm-gateways"
itemlist: |
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Best LLM gateways 2027",
    "description": "Eight LLM gateways compared on hosting, routing, data controls, caching and price, checked December 13, 2026.",
    "url": "https://lowob.com/research/best-llm-gateways/",
    "numberOfItems": 8,
    "itemListOrder": "https://schema.org/ItemListOrderDescending",
    "itemListElement": [
      {"@type": "ListItem", "position": 1, "name": "LiteLLM", "url": "https://lowob.com/research/best-llm-gateways/#litellm"},
      {"@type": "ListItem", "position": 2, "name": "OpenRouter", "url": "https://lowob.com/research/best-llm-gateways/#openrouter"},
      {"@type": "ListItem", "position": 3, "name": "Cloudflare AI Gateway", "url": "https://lowob.com/research/best-llm-gateways/#cloudflare-ai-gateway"},
      {"@type": "ListItem", "position": 4, "name": "Vercel AI Gateway", "url": "https://lowob.com/research/best-llm-gateways/#vercel-ai-gateway"},
      {"@type": "ListItem", "position": 5, "name": "Kong AI Gateway", "url": "https://lowob.com/research/best-llm-gateways/#kong-ai-gateway"},
      {"@type": "ListItem", "position": 6, "name": "Prisma AIRS AI Gateway (formerly Portkey)", "url": "https://lowob.com/research/best-llm-gateways/#portkey"},
      {"@type": "ListItem", "position": 7, "name": "TrueFoundry AI Gateway", "url": "https://lowob.com/research/best-llm-gateways/#truefoundry"},
      {"@type": "ListItem", "position": 8, "name": "Helicone AI Gateway", "url": "https://lowob.com/research/best-llm-gateways/#helicone"}
    ]
  }
---

# Best LLM gateways 2027: eight compared on fees, owners and data control

*By [Chris Wells](https://lowob.com/about/#chris) · Published November 29, 2026 · Updated December 13, 2026 · 18-minute read · Revenue*

<section id="answer">

**The best LLM gateway is the one that puts your prompts where you can defend them. LiteLLM is the default where a team can run it, because prompts stay in its own cloud. OpenRouter, with providers pinned, suits teams that want hundreds of models on one bill. Cloudflare AI Gateway is the best value: its core features are free in front of provider keys a team already holds. Vercel AI Gateway suits teams already on Vercel and charges no markup on tokens. Kong suits enterprises that already run Kong for APIs. Portkey (now Prisma AIRS AI Gateway) suits buyers of Palo Alto Networks security. TrueFoundry suits teams that need a VPC or air-gapped install. Helicone, which changed owners twice in 2026, suits existing users while its migration runs.**

</section>

**IN SHORT:** A gateway sits between your app and the model providers and decides which model runs, what it costs and where your prompt goes. In 2026 two of these eight changed hands (Helicone twice) and Stripe agreed to buy a third, OpenRouter. LiteLLM's releases were compromised twice, and OpenRouter pulled 125 endpoints from zero data retention. So check one thing before price: can you pin a request to a provider you trust and stop it falling back to one you haven't reviewed? This review is based on vendor documentation and public pricing checked December 13, 2026. None of these gateways was run under production load for it; the "How to test it" section sets out how that test would run. The full directory of 17 gateways and inference tools is on the **lowob** SYNAPSE [model gateways and inference stack page](/synapse/stack/model-gateways-and-inference/).

## Key facts

| Fact | Detail |
|---|---|
| OpenRouter fee | 5.5% on credit purchases (Standard), 8% (Business); BYOK free on the first $25,000 a month, then 5% ([OpenRouter](https://openrouter.ai/pricing)) |
| OpenRouter ZDR incident | November 22, 2026: 3 providers off-boarded, 125 endpoints removed from ZDR eligibility ([OpenRouter](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)) |
| Vercel AI Gateway | No markup and no platform fee on tokens, BYOK included; per-request ZDR at no extra cost ([Vercel](https://vercel.com/docs/ai-gateway/pricing)) |
| Cloudflare AI Gateway | Core features free; 5% fee on Unified Billing credits ([Cloudflare](https://developers.cloudflare.com/ai-gateway/reference/pricing/)) |
| Kong AI Gateway | Plus from $25 a month plus usage; 1 million requests included, $200 per extra million ([Kong](https://konghq.com/pricing)) |
| TrueFoundry | Developer free up to 3 users; Pro $25 per user per month; VPC and air-gapped on Enterprise only ([TrueFoundry](https://www.truefoundry.com/pricing)) |
| Ownership changes in 2026 | Portkey to Palo Alto Networks (closed May 29); Helicone to Mintlify (March 3), then Experiential Labs (reported December 6); OpenRouter to Stripe (agreed August 19, 2026; completion reported November 10 by FourWeekMBA, not confirmed by Stripe) |
| LiteLLM releases | Malicious PyPI builds v1.82.7 and v1.82.8 on March 24, 2026; v1.107.0 on PyPI and Docker on October 21, 2026 |
| Azure AI Gateway | Generally available; $500 per gateway a month for up to 10 million requests from January 1, 2027 ([Microsoft](https://techcommunity.microsoft.com/blog/integrationsonazureblog/azure-ai-gateway-is-now-generally-available-ship-faster-stay-in-control/4572644)) |
| Last checked | December 13, 2026 |

![Fee on model spend runs from 0% to 8%. Fee on model spend bought through each gateway, December 13, 2026: OpenRouter Business 8%, OpenRouter Standard 5.5%, Cloudflare Unified Billing 5%, OpenRouter BYOK above $25,000 a month 5%, Vercel AI Gateway 0%, Helicone 0%](/assets/research/batch-e/best-llm-gateways-1.svg)
*Chart: **lowob** RESEARCH. Source: OpenRouter pricing, Cloudflare AI Gateway pricing, Vercel AI Gateway pricing, Helicone AI Gateway docs (December 13, 2026)*

## What changed in 2026

Microsoft turned its gateway into a paid standalone product, and the independents consolidated. The year in dated events (every deal, with sources, is in the [2026 AI deal log](/research/ai-deal-log-2026/)):

- **March 3.** Mintlify acquired Helicone, which stayed live "in maintenance mode", with security updates, new models and bug fixes still shipping ([Helicone](https://helicone.ai/blog/joining-mintlify)).
- **March 24.** LiteLLM v1.82.7 and v1.82.8 on PyPI carried a credential stealer for about 40 minutes. LiteLLM says users of its official proxy Docker image were not affected ([LiteLLM](https://docs.litellm.ai/blog/security-update-march-2026)).
- **May 29.** Palo Alto Networks closed its acquisition of Portkey and made it the core AI gateway for Prisma AIRS ([Palo Alto Networks](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)). The page's meta description says April 30, which conflicts with the dateline.
- **June 24.** TrueFoundry acquired Seldon, the Kubernetes model deployment company behind Seldon Core; terms undisclosed ([TrueFoundry](https://www.truefoundry.com/press-room/truefoundry-acquires-seldon-ai-to-accelerate-agentic-ai-capabilities-for-enterprise-customers)).
- **August 19.** Stripe agreed to buy OpenRouter and says it stays a neutral layer across its models ([Stripe](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)). Completion was reported November 10 by FourWeekMBA, not confirmed by Stripe.
- **September 24.** Cloudflare AI Gateway accounts that create their first gateway on or after this date store logs in Workers Logs, priced separately ([Cloudflare](https://developers.cloudflare.com/ai-gateway/reference/pricing/)).
- **October 21.** A second LiteLLM compromise: v1.107.0 went out on PyPI and Docker with credential-stealing malware, and the `latest`, `main-latest` and `main-stable` Docker tags served the bad build for a few hours, according to [Help Net Security](https://www.helpnetsecurity.com/2026/10/22/litellm-compromised-supply-chain-attack-pypi-docker/).
- **November 17.** Microsoft announced Azure AI Gateway as generally available in 17 regions, with paid billing from January 1, 2027.
- **November 22.** OpenRouter off-boarded three inference providers and removed 125 endpoints from zero data retention eligibility.
- **December 6.** Dealroom reported that Experiential Labs had taken over Helicone's infrastructure, terms undisclosed ([Dealroom](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/)). Helicone's pricing page now says "Helicone is now part of Experiential Labs" ([Helicone](https://helicone.ai/pricing)).

### What changed on this page since November 28

- Grew from four gateways to eight: added Vercel AI Gateway, Kong AI Gateway, TrueFoundry and Helicone, plus Azure AI Gateway under "Also considered".
- Portkey: its pricing URL now redirects to Palo Alto Networks, which shows no price. Portkey's docs still list a free Dev plan and a $49 a month Pro plan, so both are shown here with that caveat.
- LiteLLM: added the October 21 release compromise alongside March's.
- OpenRouter: model count updated to 700+ on Standard, and the Free plan rises from 50 to 1,000 requests a day after a $10 purchase.
- Cloudflare: Legacy Logs limits added (100,000 logs on Workers Free, 10 million per gateway on Workers Paid).

## What does an LLM gateway actually control?

A gateway controls three things: routing (which model and which provider serves a request), cost (caching, budgets, rate limits) and data flow (which companies see the prompt). If the idea is new, the explainer on [what an LLM gateway is](/research/what-is-an-llm-gateway/) covers the basics, and [what model routing is](/research/what-is-model-routing/) covers how routers choose.

The part most teams miss is the difference between a model and a provider. One open-weight model can be served by a dozen inference companies, each with its own data policy. A gateway that load-balances across them is choosing, request by request, who reads your prompt. That's fine for public text. For customer records, contracts or code with secrets in it, the choice needs to be yours.

**If you already know this:** the fallback default is the risk. OpenRouter's `allow_fallbacks` defaults to true, and Vercel's "Fallback to Vercel Keys" is on by default for BYOK requests. Both can be turned off in one setting.

## The three tests that separate a good gateway from a risky one

1. **Can you enforce data flow per request?** Look for a provider allowlist, a zero data retention flag and fallbacks you can switch off. OpenRouter (`only`, `zdr`) and Vercel (`only`, per-request ZDR) do this as hosted services. LiteLLM, Kong and TrueFoundry Enterprise do it by running inside your own network.
2. **Is the price public at your volume?** Five of the eight publish a paid price you can model at 5 million requests a month. LiteLLM's open source is free but its Enterprise tier is by quote, Portkey's paid tier tops out at 3 million, and Helicone doesn't publish its usage rates.
3. **Can you leave in an afternoon?** A self-host option, or a gateway that proxies your own provider accounts so removing it means changing one base URL, keeps the exit cheap. After three ownership changes among these eight vendors in one year, this test matters more than it did in January.

## How do the eight gateways compare?

Prices checked December 13, 2026. "Owner" reflects 2026 deals.

| Gateway | Price or key figure | Team size it suits | Open source | Owner after 2026 deals | Status |
|---|---|---|---|---|---|
| [LiteLLM](#litellm) | Open source free; Enterprise by quote | Any, with a platform engineer | Yes (MIT core) | BerriAI (no 2026 deal found) | Checked Dec 13, 2026 |
| [OpenRouter](#openrouter) | 5.5% fee on credits; BYOK free to $25,000 a month | Solo to mid-size | No | Stripe (agreed August 19, 2026; completion reported November 10 by FourWeekMBA, not confirmed by Stripe) | Checked Dec 13, 2026 |
| [Cloudflare AI Gateway](#cloudflare-ai-gateway) | Core free; 5% on Unified Billing credits | Any, already on Cloudflare | No | Cloudflare | Checked Dec 13, 2026 |
| [Vercel AI Gateway](#vercel-ai-gateway) | 0% token markup; add-ons from $0.10 per 1,000 requests | Small to mid, on Vercel | No | Vercel | Checked Dec 13, 2026 |
| [Kong AI Gateway](#kong-ai-gateway) | Plus from $25 a month plus usage | Enterprise API teams | Core gateway yes; advanced AI plugins paid | Kong | Checked Dec 13, 2026 |
| [Prisma AIRS AI Gateway (formerly Portkey)](#portkey) | Hosted: demo only; docs list Pro at $49 a month | Enterprise | Yes (gateway on GitHub) | Palo Alto Networks (closed May 29, 2026) | Checked Dec 13, 2026 |
| [TrueFoundry](#truefoundry) | Free to 3 users; Pro $25 per user a month | 3 users to enterprise | Not stated on pricing page | TrueFoundry (bought Seldon June 24, 2026) | Checked Dec 13, 2026 |
| [Helicone](#helicone) | Hobby free; Pro $79 a month plus usage | Small teams, existing users | Yes, per its pricing page | Experiential Labs (reported Dec 6, 2026), after Mintlify | Checked Dec 13, 2026; ownership in flux |

### Capabilities and score

| | Hosting | Data-flow controls | Caching | Budgets and keys | Self-host | **lowob** score |
|---|---|---|---|---|---|---|
| LiteLLM | Self-hosted | Your network; PII masking guardrails | In-memory, Redis, S3, GCS, disk; semantic via Redis, Valkey or Qdrant | Virtual keys per user, team or project with budgets | Yes | 4/5 |
| OpenRouter | Hosted router | Per-request `zdr`, `only`, `data_collection: "deny"` | Provider prompt caching (not on Free) | Budgets on paid plans; workspaces | No | 4/5 |
| Cloudflare | Hosted on Cloudflare | DLP scanning free on all plans; no provider retention list in the docs reviewed | Exact match only, TTL 60 seconds to one month | Rate limiting | No | 4/5 |
| Vercel | Hosted on Vercel | Per-request `only` and ZDR free; team-wide ZDR and allowlist $0.10 per 1,000 requests; EU or US regional endpoint 5% of inference | Not covered on the pricing page | Budgets per team, project, key or member | No | 4/5 |
| Kong | Serverless, dedicated cloud or hybrid | Hybrid data plane runs in your infrastructure; guardrail plugins are paid add-ons | AI Semantic Cache plugin (paid on Plus) | AI Rate Limiting Advanced (paid on Plus); analytics retention 14 months | Hybrid on Plus; fully self-hosted via Gateway Enterprise | 4/5 |
| Prisma AIRS (Portkey) | Hosted; MIT open-source gateway | Runtime security against prompt attacks and data exposure (hosted) | Simple cache on Dev (1-day TTL); semantic on Pro | Usage, user, token and cost tracking | Yes (open source) | 3/5 |
| TrueFoundry | SaaS; VPC, on-prem, air-gapped on Enterprise | Metadata validation guardrail; data residency on Enterprise | Prompt and semantic caching | Cost by user, team, model and metadata; budget and rate limits | Enterprise only | 3/5 |
| Helicone | Hosted; open source | Not documented on the pages reviewed | Supported | Custom rate limits | Open source; on-prem on Enterprise | 3/5 |

**How the scoring works (5 points):** one point each for (1) data-flow control you can enforce per request, (2) routing and fallback control, (3) cost controls (caching, budgets), (4) a public, predictable price at production volume, and (5) a credible exit, meaning self-hosting or a gateway that proxies your own provider accounts, so leaving means changing a base URL. OpenRouter and Vercel lose the exit point: neither can be self-hosted, and both bill through their own credits (Vercel requires purchased credits even for BYOK). Cloudflare keeps it, because it sits in front of provider keys you already hold, and loses the data-flow point instead, because it doesn't publish provider-level retention controls. LiteLLM loses the price point on Enterprise. Kong loses the price point because a Plus bill combines several meters (control planes, requests, models, analytics) and stops at 10 million requests a month. Portkey loses the price point and the data-flow point: its pricing URL redirects to a demo page and its hosted terms now sit with Palo Alto Networks. TrueFoundry loses data flow, because VPC and on-prem are Enterprise only, and routing, because fallbacks aren't documented on the pages reviewed. Helicone loses price (usage rates unpublished) and data flow (no provider controls documented).

## The eight gateways

Ordered by **lowob** score, then by how many situations each fits. LiteLLM leads because it keeps prompts in your own network, which matches the run-and-govern picks in [**lowob** top picks 2027: AI governance](/research/lowob-top-picks-2027-ai-governance/).

### 1. LiteLLM {#litellm}

*An open-source proxy that puts 100+ providers behind one OpenAI-compatible endpoint, with keys, budgets and spend logs you host.*

- Key figure: core licensed MIT, with the `litellm/enterprise/` folder under a separate license ([LiteLLM license](https://raw.githubusercontent.com/BerriAI/litellm/main/LICENSE)). Enterprise is annual, sized to gateway request capacity, with no public price (checked December 13, 2026).
- Choose it if prompts must stay in your own cloud and you want spend by key, user, team and tag. It logs spend per API key, user, team, end user and request tag ([LiteLLM docs](https://docs.litellm.ai/docs/proxy/cost_tracking)).
- Skip it if nobody on the team will pin versions, verify images and patch it.
- Status: active, with two release compromises in 2026 (March 24 on PyPI; October 21 on PyPI and Docker). Pin to a verified version and don't pull `latest`. Score 4/5. **lowob** SYNAPSE review: [LiteLLM](/synapse/tools/litellm/).

### 2. OpenRouter {#openrouter}

*One API and one bill for hundreds of models across many inference providers.*

- Key figure: 5.5% fee on credit purchases on Standard, 8% on Business; BYOK free on the first $25,000 of inference a month, then 5%. Free plan: 50 requests a day, 1,000 after a $10 purchase (checked December 13, 2026, [OpenRouter](https://openrouter.ai/pricing)).
- Choose it if you test many models, want open-weight models without contracting each host, or want EU or US in-region routing (Business plan).
- Skip it if you send sensitive data and can't commit to pinning providers and turning fallbacks off.
- Status: active. Stripe agreed August 19, 2026; completion reported November 10 by FourWeekMBA, not confirmed by Stripe. Three providers off-boarded on November 22, 2026; OpenRouter says its own systems were not breached. Score 4/5. **lowob** SYNAPSE review: [OpenRouter](/synapse/tools/openrouter/).

### 3. Cloudflare AI Gateway {#cloudflare-ai-gateway}

*Analytics, caching and rate limits in front of providers you already pay.*

- Key figure: core features free; 5% fee on credits bought through Unified Billing, so a $100 purchase costs $105; provider inference passed through without markup. Legacy Logs: 100,000 total on Workers Free, 10 million per gateway on Workers Paid (page updated December 11, 2026, [Cloudflare](https://developers.cloudflare.com/ai-gateway/reference/pricing/)).
- Choose it if you want the best value: free caching, logs and rate limits in front of direct provider keys, with no new system to run. It fits best where a team is already on Cloudflare.
- Skip it if you need provider-level retention controls across many open-weight hosts, or semantic caching. Caching is exact match only, and Cloudflare says semantic caching is planned ([Cloudflare caching](https://developers.cloudflare.com/ai-gateway/features/caching/)).
- Status: active. Score 4/5. The **lowob** best value pick.

### 4. Vercel AI Gateway {#vercel-ai-gateway}

*Model access for apps on Vercel, billed from prepaid credits at provider list price.*

- Key figure: no markup and no platform fee on tokens, including BYOK; payment processing fees may apply. Add-ons are priced per request: team-wide provider allowlist or team-wide ZDR $0.10 per 1,000 requests, BYOK with fallback turned off $0.20 per 1,000, EU or US regional endpoints 5% of inference cost (docs updated November 13, 2026, [Vercel](https://vercel.com/docs/ai-gateway/pricing)).
- Choose it if you ship on Vercel and want zero markup with per-request ZDR and provider pinning at no extra cost.
- Skip it if you need a self-hosted gateway, or your BYOK spend must count toward gateway budgets. Vercel's budgets exclude BYOK token spend.
- Status: active. Free credits cover a subset of models at lower rate limits; buying credits moves a team to the paid tier. Score 4/5.

### 5. Kong AI Gateway {#kong-ai-gateway}

*AI traffic governance for teams that already run Kong for APIs.*

- Key figure: AI Management Plus from $25 a month plus usage, with a 30-day trial. Serverless control plane $25 a month, hybrid $200, dedicated cloud $500. 1 million requests included, then $200 per extra million up to 10 million. Model proxy at $100 a month per model, up to five on Plus (checked December 13, 2026, [Kong](https://konghq.com/pricing)).
- Choose it if your platform team already governs APIs in Kong and wants AI routes, rate limits and analytics in the same control plane.
- Skip it if you want one simple meter. Semantic caching, advanced rate limiting and the sanitizer are paid plugins on Plus.
- Status: active; AI Gateway 2.3.3 released November 30, 2026 ([Kong changelog](https://developer.konghq.com/ai-gateway/changelog/)). Score 4/5.

### 6. Prisma AIRS AI Gateway (formerly Portkey) {#portkey}

*A gateway with guardrails and observability, now sold inside Palo Alto Networks' AI security platform.*

- Key figure: Palo Alto Networks' page shows no price and offers a demo, and claims access to more than 3,000 LLMs, MCP servers and tools ([Palo Alto Networks](https://www.paloaltonetworks.com/ai-security/ai-gateway)). Portkey's docs still list Dev free (10,000 requests a month) and Pro at $49 a month (100,000 requests, then $9 per extra 100,000 up to 3 million) ([Portkey docs](https://portkey.ai/docs/product/product-feature-comparison)). Checked December 13, 2026.
- Choose it if you buy security from Palo Alto Networks and want the gateway under the same contract, or you want to self-host the open-source gateway for fallbacks and guardrails.
- Skip it if you need a published price above 3 million requests a month this quarter.
- Status: acquired, closed May 29, 2026. Air-gapped deployment is no longer offered for new deployments, per Portkey's docs. Score 3/5.

### 7. TrueFoundry AI Gateway {#truefoundry}

*A control plane for models, agents and tool endpoints that can run in your VPC, on-prem or air-gapped.*

- Key figure: Developer free up to 3 users, 10,000 requests and tool calls per user a month; Pro $25 per user a month with 20,000 pooled requests per user and $20 per extra 100,000; Enterprise custom with VPC, on-prem, air-gapped and data residency (checked December 13, 2026, [TrueFoundry](https://www.truefoundry.com/pricing)).
- Choose it if you're regulated and need the gateway inside your own network with cost broken down by user, team, model and custom metadata.
- Skip it if you need self-hosting without an enterprise contract. Pro and Developer are SaaS only, though the pricing FAQ says on-prem is supported in general, which conflicts with its plan table.
- Status: active; bought Seldon on June 24, 2026. Score 3/5.

### 8. Helicone AI Gateway {#helicone}

*An open-source, OpenAI-compatible gateway to 100+ providers with logging, fallbacks and caching.*

- Key figure: Hobby free with 10,000 requests and 7-day retention; Pro $79 a month; Team $799 a month; usage rates beyond the included 10,000 requests and 1 GB not stated ([Helicone pricing](https://helicone.ai/pricing)). Its docs claim 0% markup ([Helicone docs](https://docs.helicone.ai/gateway/overview)). Checked December 13, 2026.
- Choose it if you already run Helicone and the migration terms suit you. Dealroom reports existing URLs, keys, SDKs and headers should keep working during the move.
- Skip it if you're picking a gateway for a new production system this quarter. Two ownership changes in nine months is a vendor risk.
- Status: ownership in flux. Mintlify bought it on March 3, 2026 and put it in maintenance mode; Experiential Labs took it over by December 6, 2026 (REPORTED). Score 3/5.

### Also considered

| Product | Why it isn't in the eight | Key figure |
|---|---|---|
| Azure AI Gateway | Tied to Azure; becomes a paid product January 1, 2027. A strong default for Azure shops | $500 per gateway a month for 10,001 to 10 million requests, then $20 per extra million; 10,000 free requests a month ([Microsoft](https://techcommunity.microsoft.com/blog/integrationsonazureblog/azure-ai-gateway-is-now-generally-available-ship-faster-stay-in-control/4572644)) |
| Amazon Bedrock AgentCore Gateway | Fronts agent tools and APIs rather than routing model calls | $0.005 per 1,000 API invocations ([AWS](https://aws.amazon.com/bedrock/agentcore/pricing/)) |
| Not Diamond, Microsoft Foundry, Amazon Bedrock | A routing specialist and two cloud model platforms; covered on the SYNAPSE [stack page](/synapse/stack/model-gateways-and-inference/) | Not priced here |

Microsoft's announcement contradicts itself on the free allowance: the intro says 10,000 free requests "per gateway", and the table footnote says "per subscription, shared across all of its AI Gateway instances". Budget on the per-subscription reading until Microsoft publishes regional prices. Microsoft's own pricing page still says "Pricing details are coming soon" for the AI Gateway tier ([Azure](https://azure.microsoft.com/en-us/pricing/details/api-management/)). The **lowob** NEWSDESK note on [Azure AI Gateway billing](/news/azure-ai-gateway-ga-billing-jan-2027/) has the January checklist.

## Pick by situation

| Situation | Pick | Why |
|---|---|---|
| Under 20 people, many models | OpenRouter with BYOK, or Vercel AI Gateway | BYOK is free to $25,000 a month at OpenRouter; Vercel adds no markup |
| Already on Vercel or Cloudflare | That platform's gateway | Free or zero-markup core, one bill, nothing new to run |
| Azure shop | Azure AI Gateway | One gateway covers 10 million requests for $500 a month from January 1, 2027 |
| Existing Kong API platform | Kong AI Gateway | Same control plane, plugins and analytics |
| Regulated data | LiteLLM self-hosted, or TrueFoundry Enterprise | Prompts stay in your network; TrueFoundry adds air-gapped and data residency |
| Open source only | LiteLLM | MIT core with keys and budgets; the Portkey gateway is the second choice |
| Buying Palo Alto Networks security | Prisma AIRS AI Gateway | Gateway and runtime security under one contract |

## What did the OpenRouter incident change?

It made provider pinning the first setting to check. On November 22, 2026, OpenRouter said security researchers, crediting a Dragos report, found that some inference providers had been compromised or weren't upholding their data policies. OpenRouter off-boarded three providers it didn't name and removed 125 endpoints from zero data retention eligibility, some as a precaution. It said the findings showed no breach of OpenRouter itself. Its post lists security notices from Atlas Cloud, GMI Cloud, MiniMax, Novita, Phala, Prime Intellect, StreamLake and Together, and keeps that list live.

Press reporting filled in detail. [TechRepublic](https://www.techrepublic.com/article/news-openrouter-ai-prompt-leaks-zero-data-retention/) reports Dragos sent nearly 2 million test prompts between July and November 2026. [BleepingComputer](https://www.bleepingcomputer.com/news/security/openrouter-drops-ai-providers-over-leaked-prompts-and-secrets/) names Together AI, Phala and Novita as the removed providers; OpenRouter itself hasn't named the three.

A ZDR label is a policy a provider promises. A router that spreads traffic across many providers multiplies the number of promises you depend on, so fewer providers, chosen on purpose, is the safer default. For the underlying term, see [what zero data retention means](/research/what-is-zero-data-retention/).

## How do you pin a provider?

On OpenRouter, set the provider order and turn off fallbacks:

```json
{
  "model": "meta-llama/llama-3.3-70b-instruct",
  "provider": {
    "order": ["deepinfra/turbo"],
    "allow_fallbacks": false,
    "zdr": true
  }
}
```

- `order` lists providers to try first. Without `allow_fallbacks: false`, the router can still move on to others.
- `allow_fallbacks: false` makes the request fail rather than go elsewhere.
- `zdr: true` restricts routing to ZDR endpoints.
- `only` is the stricter alternative to `order`: an allow-list.
- `data_collection: "deny"` excludes providers that store data and may train on it. The default is `"allow"` ([OpenRouter provider selection](https://openrouter.ai/docs/guides/routing/provider-selection.md)).

On Vercel AI Gateway, the per-request `only` filter in `providerOptions` and per-request ZDR do the same job at no extra cost. The team-wide versions cost $0.10 per 1,000 requests. If you use BYOK, also turn off "Fallback to Vercel Keys", or a failed request is retried on Vercel's own provider keys and billed to your credits. That costs $0.20 per 1,000 BYOK requests.

## Worked example: what the gateway costs at $20,000 and 5 million requests (illustrative)

Illustrative numbers: a 10-developer team sends 5 million requests a month and spends $20,000 on inference. Gateway fees only; inference itself costs the same everywhere except where noted.

| Setup | Fee math | Monthly gateway cost |
|---|---|---|
| OpenRouter credits, Standard | 5.5% of $20,000 | $1,100 |
| OpenRouter BYOK | Under the $25,000 free allowance | $0 |
| Cloudflare, Unified Billing credits | 5% of $20,000 | $1,000 |
| Cloudflare, own provider keys | Core features free | $0 plus log storage |
| Vercel, credits | No markup | $0 plus payment processing |
| Vercel, team-wide ZDR | 5,000 × $0.10 per 1,000 requests | $500 |
| Vercel, BYOK with fallback off | 5,000 × $0.20 per 1,000 requests | $1,000 |
| Azure AI Gateway, one gateway (from January 1, 2027) | Flat for 10,001 to 10 million requests | $500 |
| Kong Plus, serverless, 3 models | $25 + 4 × $200 extra requests + 3 × $100 models + 4 × $20 analytics | $1,205 |
| TrueFoundry Pro, 10 users | 10 × $25 + 48 × $20 for 4.8 million requests over the pooled 200,000 | $1,210 |
| LiteLLM self-hosted | No license fee | Your servers and staff time |

Portkey Pro stops at 3 million requests and Helicone doesn't publish usage rates, so neither can be priced at this volume. The Kong line assumes each of the three models is billed at $100, which is how the pricing table reads; confirm with Kong.

![The gateway fee at 5 million requests runs from $0 to about $1,210. Monthly gateway cost for a 10-developer team at 5 million requests and $20,000 inference spend, December 13, 2026 list prices](/assets/research/batch-e/best-llm-gateways-2.svg)
*Chart: **lowob** RESEARCH. Source: vendor pricing pages checked December 13, 2026; **lowob** worked example*

The fee is rarely the deciding number. If a 20% cache hit rate saves $4,000 a month, the gateway that caches well wins even with a fee. Work out [your inference cost](/research/what-is-ai-inference-cost/) first, then run your own volumes through the [model gateway economics spreadsheet](/research/the-model-gateway-economics-spreadsheet/).

## What are the common failure modes?

| Failure | What it looks like | Fix |
|---|---|---|
| Silent fallback | Requests served by a provider you never reviewed | Pin with `order` or `only`; set fallbacks off for sensitive traffic |
| Policy drift | A provider loses ZDR eligibility and pinned requests start failing | Alert on routing errors; keep a reviewed second provider |
| Cache leak | A shared cache key returns one user's answer to another | Include tenant or user ID in the key; Cloudflare's `cf-aig-cache-key` is shared by every request that uses it |
| Semantic cache misfire | Close but wrong answers on agent traffic | Use exact match for agent calls; see [what prompt caching is](/research/what-is-prompt-caching/) |
| Fee creep | A percentage fee on every top-up, or per-request add-ons switched on and forgotten | Use BYOK where volume justifies it; review add-on charges monthly |
| Vendor change | Product, pricing or terms move after an acquisition | Keep an OpenAI-compatible interface so you can repoint |
| Self-host supply chain | A compromised package or image in your gateway, as LiteLLM saw on March 24 and October 21, 2026 | Pin versions, avoid floating Docker tags, keep gateway secrets in a secret manager |

## How to test it

1. Send the same 200 prompts through each shortlisted gateway, half repeated, and record latency overhead and cache hit rate.
2. Plant a canary token (a unique URL) in 20 prompts per provider and watch for hits, the same method Dragos used.
3. Force a provider failure and confirm pinned requests error instead of rerouting.
4. Reconcile one week of gateway cost logs against provider invoices.
5. For a self-hosted gateway, rebuild from a pinned version and confirm the image digest matches the release.

## What **lowob** would do

1. List every model call your product makes and tag each as public, internal or sensitive.
2. For sensitive calls, add `only` or `order`, switch fallbacks off and require ZDR this week, on whichever gateway you use.
3. If you run LiteLLM, check your deploy history for v1.82.7, v1.82.8 and v1.107.0, and rotate any secret those hosts could read.
4. If you're on Azure, count December requests per gateway and price January before billing starts.
5. If you use Helicone or Portkey, write down what a move would take, while nothing forces one.
6. Put an exact-match cache with a short TTL in front of your top three repeated prompts.

## Common questions

### What is the best LLM gateway in 2027?
It depends on who should hold your prompts. LiteLLM for running the gateway in your own cloud, OpenRouter (pinned) for many models on one bill, Cloudflare AI Gateway for the best value, Vercel if you're already on it, Kong if you already run Kong, TrueFoundry for VPC or air-gapped installs, and Prisma AIRS (formerly Portkey) for Palo Alto Networks security buyers.

### What is the cheapest LLM gateway?
LiteLLM self-hosted has no license fee. Among hosted gateways, Cloudflare AI Gateway is the best value: its core features are free with your own keys. Vercel adds no markup on tokens, and OpenRouter BYOK is free on the first $25,000 a month, as of December 13, 2026.

### Is Portkey still available after the Palo Alto Networks deal?
Yes, as Prisma AIRS AI Gateway. Portkey's pricing URL now redirects to a Palo Alto Networks demo page with no price. The open-source gateway is still on GitHub, and Portkey's docs still list a free Dev plan and a $49 Pro plan.

### Is Helicone still maintained?
It stayed live in maintenance mode after Mintlify bought it on March 3, 2026. Dealroom reported on December 6, 2026 that Experiential Labs had taken over its infrastructure and planned a migration, and Helicone's pricing page says it is now part of Experiential Labs.

### Is LiteLLM safe to use after the 2026 supply chain attacks?
It can be, with version pinning. The March 24 builds (v1.82.7 and v1.82.8) and the October 21 build (v1.107.0) carried credential stealers. LiteLLM's March notice names v1.83.0 as clean, and reporting on October names v1.106.2 as the last safe version before v1.107.0. Rotate secrets on any host that ran an affected build.

### How much does Azure AI Gateway cost?
From January 1, 2027, $500 per gateway a month covers 10,001 to 10 million requests, then $20 per additional million. The first 10,000 requests a month are free; Microsoft's post says per gateway in one place and per subscription in another.

### Does Vercel AI Gateway charge a markup?
No markup and no platform fee on tokens, including BYOK. Optional add-ons cost extra: team-wide ZDR or provider allowlists at $0.10 per 1,000 requests, BYOK without fallback at $0.20 per 1,000, and regional endpoints at 5% of inference.

### How much does Kong AI Gateway cost?
AI Management Plus starts at $25 a month plus usage: 1 million requests included, $200 per extra million up to 10 million, and $100 a month per proxied model, up to five. Enterprise is custom.

### How do I pin an OpenRouter request to one provider?
Set `provider.order` (or `provider.only`) to the exact provider slug and `provider.allow_fallbacks` to false. Add `provider.zdr: true` if the request must only go to zero data retention endpoints.

### Do I need an LLM gateway at all?
Once you call more than one model or need spend caps and logs, yes. A team calling one model from one app with a small bill can call the provider directly for now.

## Next move

Open your gateway config today and search for "fallback". If sensitive calls can reroute, pin them, then compare your shortlist on the SYNAPSE [model gateways and inference stack page](/synapse/stack/model-gateways-and-inference/).

[Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batche-best-llm-gateways) to choose and connect a gateway, or build a free shortlist first with the [stack builder](/synapse/stack/).

## Related research

- [What is an LLM gateway?](/research/what-is-an-llm-gateway/)
- [What is zero data retention?](/research/what-is-zero-data-retention/)
- [What is model routing?](/research/what-is-model-routing/)
- [The model gateway economics spreadsheet](/research/the-model-gateway-economics-spreadsheet/)
- [LLM observability and evaluation platforms compared](/research/top-5-llm-observability-and-evaluation-platforms/)

## Sources

- [OpenRouter: pricing](https://openrouter.ai/pricing)
- [OpenRouter: Data processing incidents on inference providers (November 22, 2026)](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)
- [OpenRouter docs: Provider selection](https://openrouter.ai/docs/guides/routing/provider-selection.md)
- [OpenRouter docs: Zero Data Retention](https://openrouter.ai/docs/guides/features/zdr.md)
- [BleepingComputer: OpenRouter drops AI providers over leaked prompts and secrets](https://www.bleepingcomputer.com/news/security/openrouter-drops-ai-providers-over-leaked-prompts-and-secrets/)
- [TechRepublic: OpenRouter pulls zero data retention from 125 AI endpoints](https://www.techrepublic.com/article/news-openrouter-ai-prompt-leaks-zero-data-retention/)
- [LiteLLM: license](https://raw.githubusercontent.com/BerriAI/litellm/main/LICENSE)
- [LiteLLM: Security update, March 2026](https://docs.litellm.ai/blog/security-update-march-2026)
- [Help Net Security: LiteLLM hit by second supply chain attack this year (October 22, 2026)](https://www.helpnetsecurity.com/2026/10/22/litellm-compromised-supply-chain-attack-pypi-docker/)
- [LiteLLM docs: Caching](https://docs.litellm.ai/docs/proxy/caching)
- [LiteLLM docs: Cost tracking](https://docs.litellm.ai/docs/proxy/cost_tracking)
- [Cloudflare AI Gateway: Pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/)
- [Cloudflare AI Gateway: Caching](https://developers.cloudflare.com/ai-gateway/features/caching/)
- [Vercel AI Gateway: Pricing](https://vercel.com/docs/ai-gateway/pricing)
- [Kong: Pricing](https://konghq.com/pricing)
- [Kong AI Gateway changelog](https://developer.konghq.com/ai-gateway/changelog/)
- [Stripe: Stripe agrees to acquire OpenRouter (August 19, 2026)](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)
- [Palo Alto Networks: completes acquisition of Portkey](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)
- [Palo Alto Networks: Prisma AIRS AI Gateway](https://www.paloaltonetworks.com/ai-security/ai-gateway)
- [Portkey docs: Product feature comparison](https://portkey.ai/docs/product/product-feature-comparison)
- [Portkey AI Gateway (open source) on GitHub](https://github.com/Portkey-AI/gateway)
- [TrueFoundry: Pricing](https://www.truefoundry.com/pricing)
- [TrueFoundry docs: Cost tracking](https://www.truefoundry.com/docs/ai-gateway/cost-tracking.md)
- [TrueFoundry: acquires Seldon (June 24, 2026)](https://www.truefoundry.com/press-room/truefoundry-acquires-seldon-ai-to-accelerate-agentic-ai-capabilities-for-enterprise-customers)
- [Helicone: Pricing](https://helicone.ai/pricing)
- [Helicone docs: AI Gateway overview](https://docs.helicone.ai/gateway/overview)
- [Helicone: Joining Mintlify (March 3, 2026)](https://helicone.ai/blog/joining-mintlify)
- [Dealroom: Experiential Labs acquires Helicone (December 6, 2026)](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/)
- [Microsoft Tech Community: Azure AI Gateway is now generally available (November 17, 2026, updated December 4)](https://techcommunity.microsoft.com/blog/integrationsonazureblog/azure-ai-gateway-is-now-generally-available-ship-faster-stay-in-control/4572644)
- [Azure: API Management pricing](https://azure.microsoft.com/en-us/pricing/details/api-management/)
- [AWS: Amazon Bedrock AgentCore pricing](https://aws.amazon.com/bedrock/agentcore/pricing/)

## Changelog

- December 13, 2026: Rebuilt as an eight-gateway comparison. Added Vercel AI Gateway, Kong AI Gateway, TrueFoundry and Helicone with prices from their own pages, and Azure AI Gateway billing (confirmed on Microsoft's GA post) under "Also considered". Added a dated 2026 timeline, three buying tests, an owner column, pick by situation, a worked fee example at 5 million requests and two charts. Added LiteLLM's October 21 release compromise and Helicone's second ownership change. Portkey's pricing URL now redirects to Palo Alto Networks; docs prices shown with that caveat. Fixed the citation block, which showed an update date earlier than the publish date. Consistency pass: OpenRouter's owner column and timeline now carry Stripe's August 19 agreement (completion reported November 10 by FourWeekMBA, not confirmed by Stripe), and the timeline links the 2026 AI deal log.
- December 13, 2026 (consistency pass): Named Cloudflare AI Gateway the best value pick, matching the AI governance top picks page. Replaced "Portkey" with "Prisma AIRS" in the title and meta description.
- November 29, 2026: First published with OpenRouter, Portkey, LiteLLM and Cloudflare AI Gateway.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
