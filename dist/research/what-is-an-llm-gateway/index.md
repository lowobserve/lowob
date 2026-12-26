# What Is an LLM Gateway?

Source: https://lowob.com/research/what-is-an-llm-gateway/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-14
Updated: 2026-12-24
Function: Strategy

> Summary: An LLM gateway sits between your apps and AI model providers, adding keys, budgets, rate limits, fallbacks and logs in one place. When a firm needs one.

An LLM gateway is a proxy that sits between a company's applications and the AI model providers they call. Every request passes through it, so the gateway can check who is calling, enforce budgets and rate limits, route to a different model if one fails, filter sensitive data and log each call. It puts all your model API keys, limits and spending records behind one control point.

## What an LLM gateway means

Without a gateway, each application or agent holds its own API key for each model provider, so spend shows up on several invoices, logs sit in several places, and switching models means changing code in several systems. A gateway puts one layer in the middle of all that.

LiteLLM's documentation describes its gateway as "one OpenAI-compatible endpoint for 100+ LLM providers, MCP tools, and A2A agents". [Cloudflare's AI Gateway](https://lowob.com/synapse/tools/cloudflare-ai-gateway/) is a hosted alternative. Cloudflare has deprecated its older Unified API endpoint for standard single-model calls and now points new work to its REST API, which is also OpenAI-compatible. Both products sit in the request path, which is what makes their controls enforceable rather than advisory.

| An LLM gateway is | An LLM gateway is not |
| --- | --- |
| A proxy every model call passes through | A model, or a replacement for one |
| The place to issue, limit and revoke keys | An evaluation tool that scores answers |
| A source of call-level logs and cost data | A full trace of an agent's reasoning |
| A service you rent or self-host | Something a mid-size firm should build |

## How it works

### Identity and spend

LiteLLM lets an administrator give "each user, team, and project a virtual key". Each key carries its own allowed models, budget and rate limit, and the gateway records the cost of every request by key, team and tag. Cloudflare's features page, checked December 23, 2026, marks its earlier spend limits as deprecated and replaced by Policies, which are in beta. Rate limiting is available and not labeled beta, and custom costs let negotiated rates show correctly.

This matters even more for agents than it does for people. If each agent has its own key, you can see its spend, volume and errors on their own, and you can cut its access without affecting anything else. In practice, that's what agent identity looks like.

### Routing and resilience

Both products route requests between models. LiteLLM describes load balancing, fallbacks and retries that "move traffic between deployments when a provider has a problem". Cloudflare offers dynamic routes (beta) that change models without changing application code and carry fallbacks when a model is unavailable, plus exact-match caching that serves identical requests from its cache.

### Filtering and logs

Gateways increasingly add guardrails. LiteLLM applies content filters and personal data masking to requests and responses; Cloudflare lists guardrails and data loss prevention, both in beta. Logs flow to observability tools: LiteLLM names Langfuse, Datadog, OpenTelemetry and Prometheus.

## Why it matters for a commercial team

### Runaway cost is a listed risk

OWASP's 2025 Top 10 for LLM applications includes unbounded consumption (LLM10), and the 2026 edition lists the same risk as LLM06. It covers denial of wallet, where an attacker exploits pay-per-use pricing to run up unsustainable costs. Rate limiting and user quotas are among the mitigations OWASP lists, next to input size limits, timeouts and usage monitoring. An agent stuck in a loop can have the same effect without any attacker, so with usage-based pricing, caps are a commercial control as well as a technical one.

### One switch for every agent

**lowob**'s governance model requires a named person who can stop every agent at once. A gateway is a natural place to put that switch, since revoking or suspending the keys stops every model call that goes through it, whichever tool made the call. An agent that still holds its own provider key would carry on, so move those keys behind the gateway first.

### One place to attack, too

A gateway holds all your provider keys, so how you run it matters as much as which one you pick. LiteLLM's releases were compromised twice in 2026. On March 24, two versions on PyPI carried a credential stealer for about 40 minutes, though LiteLLM says users of its official proxy Docker image weren't affected. On October 21, version 1.107.0 went out on PyPI and Docker with credential-stealing malware, and the default Docker tags served it for a few hours, according to [Help Net Security](https://www.helpnetsecurity.com/2026/10/22/litellm-compromised-supply-chain-attack-pypi-docker/).

LiteLLM is still **lowob**'s [top pick](https://lowob.com/research/best-llm-gateways/) for a team that can run it, because prompts stay in your own cloud and the open-source version is free, but only if someone owns the upgrades and pins exact versions and image digests. If nobody on your team will do that, go with a hosted one. Cloudflare's core features are free in front of provider keys you already hold, and there's a 5% fee only if you buy model credits through it (checked December 14, 2026).

## How to evaluate one

| Question | Why it matters |
| --- | --- |
| Can each agent and team have its own key? | Separate spend, limits and revocation |
| Are budgets hard caps or alerts? | Alerts do not stop a loop at 3am |
| Which providers and models are supported? | Avoid a second gateway later |
| Where do logs go, and for how long? | Retention must match your data policy |
| Is it hosted or self-hosted? | Hosted is faster; self-hosted keeps traffic in your network |
| If you self-host, who owns upgrades and pinned versions? | A bad release can expose every key it holds |
| Does it support your data residency needs? | Requests and logs may cross borders |

Rent one, don't build it. Open-source and hosted gateways already cover the common needs, and the work for your firm is the policy, meaning which keys exist, who owns each one, what each may spend and who can revoke them.

## What lowob would do

- **One path for every call.** Putting a gateway there means keys, limits and logs can all be enforced in one place.
- **Key per agent.** When each agent has a separate key, it gets its own budget, log and off switch.
- **Caps beat alerts.** Unbounded consumption is a listed risk, and a hard limit is what contains it.
- **It records, it does not judge.** The gateway won't tell you about quality, so pair it with evals and observability.

## Common questions

### What is the difference between an LLM gateway and an API gateway?

An API gateway manages traffic to any web service. An LLM gateway is specialized for model calls, adding token-based cost tracking, model routing, fallbacks and AI-specific filtering.

### Do small companies need an LLM gateway?

Not if it's one tool that you use through its own interface. A gateway starts to be useful once several apps or agents call models directly, or you're using more than one provider.

### Can an LLM gateway prevent prompt injection?

Not on its own. It can filter some inputs and log every call, but containing an injection depends on limiting what your agents can reach and requiring approval for outbound actions.

### Is LiteLLM an LLM gateway?

Yes. LiteLLM's proxy server is an open-source, self-hosted gateway offering one endpoint for many providers, with virtual keys, budgets, fallbacks and logging.

## Sources and notes

- [LiteLLM Docs, LiteLLM AI Gateway](https://docs.litellm.ai/docs/simple_proxy/). Open-source project documentation; feature list changes with releases.
- [Cloudflare Docs, AI Gateway features](https://developers.cloudflare.com/ai-gateway/features/). Vendor documentation, checked December 23, 2026. Several features are marked beta, spend limits are marked deprecated, and the Unified API is deprecated for single-model calls.
- [OWASP Gen AI Security Project, LLM10:2025 Unbounded Consumption](https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/), 2025. Community standard; mitigations are recommendations.
- [Help Net Security, LiteLLM compromised in supply chain attack](https://www.helpnetsecurity.com/2026/10/22/litellm-compromised-supply-chain-attack-pypi-docker/), October 22, 2026. News report. The March dates and Cloudflare's fee come from [**lowob**'s gateway comparison](https://lowob.com/research/best-llm-gateways/).
- [Cloud Security Alliance, OWASP Top 10 for LLM Applications 2026: what changed](https://cloudsecurityalliance.org/articles/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters), October 21, 2026. Source of the 2026 numbering.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an LLM Gateway?. **lowob**. Published October 14, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-an-llm-gateway/](https://lowob.com/research/what-is-an-llm-gateway/)

BibTeX

```
@online{lowob2026whatisanllmgateway,
  author  = {{lowob RESEARCH}},
  title   = {What Is an LLM Gateway?},
  organization = {lowob},
  date    = {2026-10-14},
  urldate = {2026-10-14},
  url     = {https://lowob.com/research/what-is-an-llm-gateway/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the two compromised LiteLLM releases of 2026, and when to choose a hosted gateway over running one yourself.
- December 23, 2026: Corrected where rate limiting sits in OWASP's list, added the 2026 OWASP numbering, and rechecked which Cloudflare AI Gateway features are beta or deprecated.
- Dec 14, 2026: Cloudflare AI Gateway details updated: spend limits and the OpenAI-compatible Unified API are now marked deprecated.
- Oct 14, 2026: First published.

## Next move

Count the AI provider API keys your firm holds and check who has each one. If any agent is sharing a key with a person or another agent, give it its own this week.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
