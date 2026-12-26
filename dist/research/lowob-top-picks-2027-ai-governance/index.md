# Best LLM Gateways, Eval, AI Security and Billing Tools for 2027

Source: https://lowob.com/research/lowob-top-picks-2027-ai-governance/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-01
Updated: 2026-12-23
Function: Strategy

> Summary: LiteLLM, Langfuse, Lakera, Vanta and Stripe or Lago: lowob's 2027 picks for LLM gateways, evals, AI security, compliance and billing, with prices.

**The run-and-govern layer is five jobs: route model calls, score changes, block prompt attacks, pass security reviews and bill for usage. For 2027 the picks are LiteLLM for the gateway, Langfuse for tracing and evals, Lakera or your cloud's own guardrail for prompt attacks, Vanta for SOC 2 evidence and Stripe or Lago for usage billing. Every price was checked on December 13, 2026, except Lakera's and Pydantic Logfire's, which were checked on December 23.**

**IN SHORT:** This is the part of the stack that keeps AI affordable, provable and safe to switch, and a lot of it changed hands in 2026. Two picks may surprise you. OpenRouter is no longer the default gateway after it pulled 125 endpoints from zero data retention on November 22, though it stays the pick for testing many models, with provider pinning on. Langfuse replaces Braintrust as the top observability pick, and the [LLM observability comparison](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) names it as one of two tools to trial first, while Braintrust stays the pick for teams whose daily work is evals. Before you pick anything, check who owns it now.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| OpenRouter off-boarded three inference providers and removed 125 endpoints from zero data retention (ZDR) eligibility; it says OpenRouter itself was not breached | Nov 22, 2026 | [OpenRouter](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/) |
| Langfuse Core costs $29 a month with 100k units and unlimited users; extra units $8 per 100k | Dec 13, 2026 | [Langfuse](https://langfuse.com/pricing) |
| Braintrust Pro costs $249 a month with unlimited users and 50k scores, then $1.50 per 1,000 scores | Dec 13, 2026 | [Braintrust](https://www.braintrust.dev/pricing) |
| OpenRouter charges a 5.5% fee on credit purchases (Standard) and 8% (Business); bring-your-own-key is free to $25,000 a month, then 5% | Dec 13, 2026 | [OpenRouter](https://openrouter.ai/pricing) |
| Cloudflare AI Gateway core features are free; 5% on credits bought through Unified Billing | Dec 13, 2026 | [Cloudflare](https://developers.cloudflare.com/ai-gateway/reference/pricing/) |
| Bedrock Guardrails prompt-attack check costs $0.08 per 1,000 text units through InvokeGuardrailChecks | Dec 13, 2026 | [AWS](https://aws.amazon.com/bedrock/pricing/) |
| Vanta publishes four plans and no prices; every plan is a personalized quote | Dec 13, 2026 | [Vanta](https://www.vanta.com/pricing) |
| EU AI Act high-risk duties for Annex III systems apply from December 2, 2027; for AI built into regulated products, from August 2, 2028 | May 27, 2026 | [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) |

## How are the picks made?

Every pick passes the stack audit test from [The 2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/), which means a named person owns it, everything exports in an open format, it respects your permissions, it logs what it did, it accepts open standards so you can swap it later, and you can cap what it costs. A tool that fails the export or exit question stays off the list, however good the demo.

Two rules were added on December 13. First, a pick here must agree with the deeper **lowob** review of its category: [best LLM gateways](https://lowob.com/research/best-llm-gateways/), the [LLM observability comparison](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/), [LLM evaluation platforms compared](https://lowob.com/research/llm-evaluation-platforms-compared/), [LLM guardrails tools](https://lowob.com/research/llm-guardrails-tools/), the [top 5 AI governance tools](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/) and [AI pricing and billing tools](https://lowob.com/research/ai-pricing-and-billing-tools/). Where a deeper review has no single winner, or gives an order to try things in, this page names the pick by situation. Second, every price carries the date it was checked. All of these reviews read vendor documentation and public pricing, and none of these tools was run under production load for this page.

## What changed in 2026?

Independent tools in this layer were bought, one by one, and the year ended with a trust incident at OpenRouter, one of the best-known model routers.

![Nine ownership and trust events hit this layer in 2026. Timeline of 2026 deals and incidents among gateway, observability and billing vendors, from Stripe completing Metronome on January 14 to OpenRouter pulling 125 endpoints from zero data retention on November 22](https://lowob.com/assets/research/batch-e/lowob-top-picks-2027-ai-governance-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: vendor announcements listed under Sources, checked December 13, 2026*

- **Billing.** Stripe completed its Metronome acquisition on January 14 ([Stripe](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)). Adyen completed its Orb deal on July 1 ([Adyen](https://www.adyen.com/en_GB/knowledge-hub/why-adyen-acquired-orb)), and Salesforce completed its m3ter deal the same day ([Salesforce](https://www.salesforce.com/news/stories/salesforce-signs-definitive-agreement-to-acquire-m3ter/)).
- **Observability.** ClickHouse acquired Langfuse in January, and Langfuse says it "stays open source and self-hostable" with "no planned changes to licensing" ([Langfuse](https://langfuse.com/blog/joining-clickhouse)). Mintlify acquired Helicone on March 3 and put its services in maintenance mode ([Helicone](https://www.helicone.ai/blog/joining-mintlify)), and Experiential Labs took Helicone over on December 6, as reported by [Dealroom](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/). ServiceNow announced in March that Traceloop would join AI Control Tower and had completed the purchase by May 5, 2026, and Traceloop says OpenLLMetry will remain open source ([Traceloop](https://www.traceloop.com/blog/traceloop-is-joining-servicenow)). Dynatrace completed its Arize deal on October 1 ([Dynatrace](https://www.dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize/)).
- **Gateways.** Palo Alto Networks closed its Portkey deal on May 29 ([Palo Alto Networks](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)), and Portkey's hosted gateway is now sold as Prisma AIRS AI Gateway. Stripe agreed to buy OpenRouter on August 19, 2026 ([Stripe](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)); completion was reported November 10 by FourWeekMBA, not confirmed by Stripe. On November 22, OpenRouter said canary-token research reported through Dragos showed some inference providers weren't keeping their data policies, and it off-boarded three providers and removed 125 endpoints from ZDR eligibility ([OpenRouter](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)).
- **AI security.** Lakera has belonged to Check Point since late 2025. Check Point announced the deal on September 16, 2025 ([Check Point](https://www.checkpoint.com/press-releases/check-point-acquires-lakera-to-deliver-end-to-end-ai-security-for-enterprises/)), and CRN Asia reported it completed in November 2025 ([CRN Asia](https://www.crnasia.com/india/news-network/news/check-point-software-technologies-completes-acquisition-of-lakera/)).
- **Rules.** After the EU AI Act omnibus, Annex III high-risk duties, including logging and human oversight, apply from December 2, 2027 ([Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)). The [EU AI Act logging requirements](https://lowob.com/research/eu-ai-act-logging-requirements/) page sets out what to record.

## Which model gateway should you pick?

A gateway decides which model runs, what it costs and which company reads the prompt. The [gateway comparison](https://lowob.com/research/best-llm-gateways/) scores LiteLLM, OpenRouter, Cloudflare, Vercel and Kong 4 out of 5 each and Portkey 3, so the score doesn't settle it. What does is where your prompts go, and that makes the default here the one that keeps them in your own cloud.

**LiteLLM (top pick).** An open-source gateway you host, with one OpenAI-compatible endpoint across 100+ providers, virtual keys, budgets and spend by team. *Price, checked December 13, 2026:* open source is free to run; Enterprise (SSO past 5 users, audit logs, support) is quoted, sized to gateway request capacity, and LiteLLM publishes no price ([LiteLLM](https://www.litellm.ai/pricing)). *Choose it if* prompts include customer records, contracts or code. *Skip it if* nobody on the team will run and patch it. Pin a verified version: press reported a compromised v1.107.0 build on PyPI and Docker on October 21, 2026 ([Help Net Security](https://www.helpnetsecurity.com/2026/10/22/litellm-compromised-supply-chain-attack-pypi-docker/)), after malicious builds on March 24. Reviewed in depth: [**lowob** SYNAPSE review of LiteLLM](https://lowob.com/synapse/tools/litellm/).

**Cloudflare AI Gateway (best value).** Free analytics, exact-match caching and rate limits in front of providers you already pay directly. *Price, checked December 13, 2026:* core features free; 5% on credits bought through Unified Billing ([Cloudflare](https://developers.cloudflare.com/ai-gateway/reference/pricing/)). *Skip it if* you need provider-level retention controls across many open-weight hosts, which Cloudflare does not publish. Reviewed in depth: [best LLM gateways](https://lowob.com/research/best-llm-gateways/).

**OpenRouter (pick for testing many models, pinned).** One API and one bill across more than 700 models. *Price, checked December 13, 2026:* 5.5% fee on credit purchases on Standard, 8% on Business; bring-your-own-key free to $25,000 of inference a month, then 5%; free plan 50 requests a day ([OpenRouter](https://openrouter.ai/pricing)). Its `allow_fallbacks` setting defaults to true, so a request can move to a provider you never reviewed. For anything sensitive, set `provider.order` or `only`, `allow_fallbacks: false` and `zdr: true`, as the [gateway comparison](https://lowob.com/research/best-llm-gateways/) shows. There is no self-hosted version. Reviewed in depth: [**lowob** SYNAPSE review of OpenRouter](https://lowob.com/synapse/tools/openrouter/).

Also considered: Portkey, now Prisma AIRS AI Gateway inside Palo Alto Networks, for enterprises buying gateway and AI security together. Its open-source gateway is MIT-licensed, and on December 13, 2026 its pricing URL led to a Palo Alto Networks demo page with no price, while Portkey's docs still list a $49 a month Pro plan.

## Which observability and evaluation tool should you pick?

Observability records what the AI did on each request, while evals score whether it did it well. The [observability comparison](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) names Langfuse and Pydantic Logfire as the two to trial first. In the [eval platforms comparison](https://lowob.com/research/llm-evaluation-platforms-compared/), a score costs at most $0.08 per 1,000 on Langfuse, against $1.50 on Braintrust Pro.

**Langfuse (top pick and best value).** Tracing, prompt management and evals, with an MIT-licensed core you can self-host for free. Owned by ClickHouse. *Price, checked December 13, 2026:* Hobby free with 50k units and 2 users; Core $29 a month with 100k units and unlimited users; Pro $199 a month with 3 years of data; extra units $8 per 100k; a $300 Teams add-on for SSO and fine-grained access ([Langfuse](https://langfuse.com/pricing)). *Choose it if* traces must stay in your network or many people need access. *Skip it if* you need enterprise SSO and won't pay the add-on. Reviewed in depth: [**lowob** SYNAPSE review of Langfuse](https://lowob.com/synapse/tools/langfuse/).

**Braintrust (pick for eval-heavy teams).** Built around datasets, experiments and side-by-side scoring, with unlimited users on every plan. Price, checked December 13, 2026: Starter free with 10k scores; Pro $249 a month with 5 GB, 50k scores and 100 credits, then $3 per GB and $1.50 per 1,000 scores; self-hosting on Enterprise only ([Braintrust](https://www.braintrust.dev/pricing)). Skip it if you plan to score every production trace, because 600,000 scored runs a month would add about $825 in score fees alone. Reviewed in depth: [**lowob** SYNAPSE review of Braintrust](https://lowob.com/synapse/tools/braintrust/).

**Pydantic Logfire (cheapest at volume).** Team is $49 a month with 10 million records and 5 seats, then $25 a seat up to 12, and it keeps data for 30 days. Price checked December 23, 2026 ([Pydantic](https://pydantic.dev/pricing)). In **lowob**'s [cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/), 600,000 agent runs a month list at $174 on Logfire with 10 seats, against $535 on Langfuse Core. Langfuse stays the top pick because its core is open source to self-host, Core keeps 90 days of data and it doesn't charge per user. If you run a lot of volume with a small team and 30 days is enough, go with Logfire.

**Alternatives.** LangSmith for teams on LangChain or LangGraph, at $39 per seat a month on Plus ([LangChain](https://www.langchain.com/pricing); [**lowob** SYNAPSE review of LangSmith](https://lowob.com/synapse/tools/langsmith/)). Arize, owned by Dynatrace, if you want to start on self-hosted Phoenix; AX Pro is $50 a month with 50k spans ([Arize](https://arize.com/pricing/); [**lowob** SYNAPSE review of Arize AX](https://lowob.com/synapse/tools/arize-ax/)). Datadog if your services already report to it. Avoid Helicone for new builds while it is in maintenance mode and its migration to Experiential Labs runs.

![A 20-person team pays $29 to $780 a month before usage. Bar chart of monthly list price of the entry paid plan for 20 users, checked December 13, 2026: Langfuse Core $29, Arize AX Pro $50, Braintrust Pro $249, LangSmith Plus $780](https://lowob.com/assets/research/batch-e/lowob-top-picks-2027-ai-governance-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Langfuse, Arize, Braintrust and LangChain pricing pages, checked December 13, 2026. Usage overages excluded; LangSmith is 20 seats at $39*

Seat pricing is what separates the bars, since Langfuse, Arize and Braintrust charge per workspace and let everyone in, while LangSmith charges per seat. Usage changes the order at volume, so price your own run shape with [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/) before you sign.

Buy the tool and build the task set. Twenty real tasks with answers a senior person agrees are good will outlast any vendor you test them on.

## Which AI security guardrail should you pick?

A guardrail screens what goes into and comes out of a model for prompt injection, jailbreaks, harmful content and personal data. The [guardrails comparison](https://lowob.com/research/llm-guardrails-tools/) tells small teams to write down what the agent may do, test it with free tools and pay only if a gap is left, so treat the paid picks below as the step after that. It also warns that the three best published prompt-injection scores sit around 89% to 95% on one vendor-run benchmark, so some attacks get through. Narrow permissions do more than any filter.

**Lakera (top pick for cloud-neutral teams).** Prompt-attack, personal data and content checks on input and output, from a vendor that is now part of Check Point. It scored highest, at 95.2% in May 2025, on the PINT benchmark, which Lakera built itself. Price, checked December 23, 2026: Community is free up to 10,000 requests a month, and Enterprise is on quote ([Lakera](https://platform.lakera.ai/pricing)). Skip it if you need a published price above the free plan. Reviewed in depth: [**lowob** SYNAPSE review of Lakera](https://lowob.com/synapse/tools/lakera/).

**Amazon Bedrock Guardrails (pick for AWS teams).** Prompt-attack checks, content filters and grounding checks in one place, with public per-unit prices. Price, checked December 13, 2026: $0.08 per 1,000 text units for the prompt-attack check through InvokeGuardrailChecks, $0.15 for standard content filters, word filters free; a text unit holds up to 1,000 characters ([AWS](https://aws.amazon.com/bedrock/pricing/)). For a million requests a month with 2,000-character prompts, the prompt-attack check comes to $160, and the working is in [LLM guardrails tools](https://lowob.com/research/llm-guardrails-tools/).

**Free tools to try first.** Promptfoo attacks your agent with test prompts before launch, and its free plan covers up to 10,000 of them a month. NeMo Guardrails is a free library that checks inputs, outputs and tool calls while the agent runs. Llama Prompt Guard 2 is a free model you host, though the 86M version scored 78.8% on the same benchmark where Lakera scored 95.2%.

## Which compliance and AI governance tool should you pick?

Two different buyers land here. A software company facing customer security reviews needs SOC 2 or ISO 27001 evidence, while a bank or insurer needs an inventory of every AI system, a risk process and an evidence pack an examiner will accept.

**Vanta (top pick for SOC 2 and ISO evidence).** Automates evidence collection for SOC 2 and ISO 27001, which shortens customer security reviews. *Price, checked December 13, 2026:* four plans (Essentials, Plus, Professional, Enterprise), all personalized quotes; questionnaire automation and vendor risk modules are add-ons ([Vanta](https://www.vanta.com/pricing)). **lowob** has no deeper ranking of compliance automation tools yet, so this pick rests on the SYNAPSE review alone. Reviewed in depth: [**lowob** SYNAPSE review of Vanta](https://lowob.com/synapse/tools/vanta/). For what to ask an AI vendor, see [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/).

**IBM watsonx.governance (top pick for regulated firms).** Ranked first in the [top 5 AI governance tools](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/) on analyst standing, with published prices and on-premises software. *Price, checked December 13, 2026:* Risk and Compliance Basic from $3,500 a month on IBM Cloud; Advanced from $6,450 a month as enterprise software ([IBM](https://www.ibm.com/products/watsonx-governance/pricing)). For US banks whose first concern is model risk, the same review names ValidMind the most explicit fit with SR 26-2, priced through sales.

## Which usage billing tool should you pick?

If you charge for AI by tokens, credits, tasks or outcomes, you need software that meters usage in real time and turns it into invoices. The [billing tools comparison](https://lowob.com/research/ai-pricing-and-billing-tools/) says to pick by where payments and CRM already live.

**Stripe Billing with Metronome (top pick).** Payments, subscriptions and usage metering from one provider, with Metronome now the platform Stripe recommends for new usage-based billing. Price, checked December 13, 2026: Billing 0.7% of billing volume, or from $620 a month on a one-year contract; Metronome usage billing $0.04 per 1,000 events plus 0.8% of billing volume; card payments 2.9% plus $0.30 ([Stripe](https://stripe.com/pricing)). Skip it if you want billing and payments with separate providers. Reviewed in depth: [**lowob** SYNAPSE review of Stripe](https://lowob.com/synapse/tools/stripe/).

**Lago (open-source pick).** Usage metering and billing you can self-host, and the main open-source option still independent. Price, checked December 13, 2026: self-hosted under AGPLv3 for free; hosted Launch at 0.7% of billings and $20 per million events, after a one-time free allowance of $100,000 of billings and 5 million events; Scale from 0.6% with a $12,000 yearly minimum ([Lago](https://getlago.com/pricing)). Reviewed in depth: [**lowob** SYNAPSE review of Lago](https://lowob.com/synapse/tools/lago/).

**Alternatives.** Orb (Adyen) for complex hybrid pricing, m3ter inside Salesforce's Agentforce Revenue Management if deals are quoted in Salesforce, and Chargebee for subscription-first companies adding usage. Whichever you choose, write raw usage-event export into the contract, because invoices alone won't rebuild your history elsewhere.

## At a glance

| Pick | Layer | Best for | Price, checked Dec 13, 2026 | Owner after 2026 deals | Exit test | Reviewed in depth |
| --- | --- | --- | --- | --- | --- | --- |
| LiteLLM | Gateway | Sensitive prompts, self-hosting | Open source free; Enterprise quoted | No 2026 deal found | OpenAI-compatible endpoint you run | [SYNAPSE](https://lowob.com/synapse/tools/litellm/) |
| Cloudflare AI Gateway | Gateway | Free caching and logs | Core free; 5% on Unified Billing credits | Cloudflare | Keep provider keys; remove the proxy URL | [Gateways review](https://lowob.com/research/best-llm-gateways/) |
| OpenRouter | Gateway | Testing many models on one bill | 5.5% or 8% fee on credits | Stripe (agreed August 19, 2026; completion reported November 10 by FourWeekMBA, not confirmed by Stripe) | OpenAI-compatible API; no self-host | [SYNAPSE](https://lowob.com/synapse/tools/openrouter/) |
| Langfuse | Observability and evals | Most teams; self-hosting; long history | Hobby free; Core $29 a month | ClickHouse | MIT core you can self-host | [SYNAPSE](https://lowob.com/synapse/tools/langfuse/) |
| Braintrust | Observability and evals | Eval-heavy teams | Starter free; Pro $249 a month | No 2026 deal found | Accepts OpenTelemetry; self-host on Enterprise | [SYNAPSE](https://lowob.com/synapse/tools/braintrust/) |
| Pydantic Logfire | Observability and evals | High volume, small team | Team $49 a month with 5 seats (checked Dec 23, 2026) | Pydantic | Accepts OpenTelemetry | [Cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) |
| Lakera | AI security | Cloud-neutral prompt-attack screening | Free up to 10,000 requests a month, with Enterprise on quote (checked Dec 23, 2026) | Check Point (closed 2025) | One API call in front of the model | [SYNAPSE](https://lowob.com/synapse/tools/lakera/) |
| Bedrock Guardrails | AI security | Teams on AWS | $0.08 per 1,000 text units (prompt attack) | Amazon | Same check, one call site | [Guardrails review](https://lowob.com/research/llm-guardrails-tools/) |
| Vanta | Compliance | SOC 2 and ISO evidence | Quote only | No 2026 deal found | Export evidence and policies before renewal | [SYNAPSE](https://lowob.com/synapse/tools/vanta/) |
| IBM watsonx.governance | AI governance | Banks, insurers, regulated firms | From $3,500 a month | IBM | Ask for a full export in the contract | [Governance review](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/) |
| Stripe Billing | Billing | Companies already on Stripe | 0.7% of billing volume | Stripe (owns Metronome) | Contract for raw usage-event export | [SYNAPSE](https://lowob.com/synapse/tools/stripe/) |
| Lago | Billing | Self-hosting, avoiding lock-in | Self-host free; cloud 0.7% after $100k | Independent | AGPLv3 code you can run | [SYNAPSE](https://lowob.com/synapse/tools/lago/) |

*Table:* ***lowob*** *RESEARCH. "No 2026 deal found" means no acquisition was found in the December 13 check; it is not a statement about future ownership.*

## Pick by situation

| Situation | Gateway | Observability and evals | AI security | Compliance or governance | Billing |
| --- | --- | --- | --- | --- | --- |
| Under 20 people | Cloudflare AI Gateway, or OpenRouter pinned | Langfuse Hobby or Core | Promptfoo to test, then NeMo Guardrails or Lakera's free plan | Vanta at the first enterprise security review | Stripe Billing |
| Salesforce shop | LiteLLM | Langfuse | Your cloud's guardrail | Vanta | m3ter in Agentforce Revenue Management |
| Regulated (bank, insurer, health) | LiteLLM self-hosted | Langfuse self-hosted | Bedrock, Azure Prompt Shields or Model Armor, by cloud | IBM watsonx.governance; ValidMind for SR 26-2 | Stripe or Lago, with event export in the contract |
| Open source only | LiteLLM | Langfuse (MIT core) | Llama Prompt Guard 2 or NeMo Guardrails | No open-source pick on this page | Lago (AGPLv3) |

## How to choose in ten minutes

1. List every model call your product makes and tag each one public, internal or sensitive. If any are sensitive, start with LiteLLM, or pin OpenRouter providers with fallbacks off.
2. Count who needs to see traces. More than a handful of people favors Langfuse or Braintrust over seat pricing.
3. Decide whether evals are daily work. If they are, that points to Braintrust, and occasional scoring points to Langfuse, or Logfire at high volume.
4. Name your cloud. AWS, Azure and Google each sell a guardrail, and Lakera covers the rest.
5. Ask who is asking for evidence. If it's a customer's security team, you need SOC 2, and if it's a regulator, you need an AI governance platform.
6. Check where payments run. Stripe points to Stripe Billing, Adyen to Orb, Salesforce quoting to m3ter, neutral to Lago.
7. Look up the owner of every vendor you already use in this layer.

## What lowob would do

1. Put every model call behind one gateway with a monthly cap and an 80% alert.
2. For sensitive calls on OpenRouter, set `order` or `only`, `allow_fallbacks: false` and `zdr: true` this week.
3. Write 20 scored tasks and re-run them before any prompt, tool or model change.
4. Log who approved every agent action that sends, prices or routes. If any of your systems count as high-risk under the EU AI Act, that also starts the audit trail the Act will expect from December 2, 2027.
5. Move any new build off Helicone, and check the owner of every observability and billing vendor in the stack.

**Disclosure.** Reviews are editorial. Prices are checked on the vendor's own page and dated. Any future work with a vendor named here will be disclosed on the pick. Prices change often; check before you buy.

## Common questions

### What is the best LLM evaluation platform for 2027?

Langfuse for most teams, because a score costs one cheap unit (about $0.08 per 1,000) and the core is open source. Braintrust if evals are the team's main job and you want unlimited users with scores priced openly. The scored task set matters more than the tool.

### Do you need an LLM gateway?

Once you call more than one model or need spend caps and logs, yes. Before that, calling one model directly is fine.

### Is OpenRouter safe to use after the November 2026 incident?

For public or low-sensitivity text, the defaults are workable. For sensitive data, pin providers, turn fallbacks off and enforce ZDR, then check OpenRouter's live list of provider security notices. OpenRouter said its own systems were not breached.

### Which LLM gateway can you self-host?

LiteLLM and Portkey's open-source gateway both self-host. OpenRouter and Cloudflare AI Gateway are hosted only.

### What are alternatives to Lakera for AI security?

Amazon Bedrock Guardrails on AWS, Azure Prompt Shields on Azure, Google Model Armor on Google Cloud, and Llama Prompt Guard 2 or NeMo Guardrails if you want open source. Test each on your own traffic, because published benchmarks are mostly vendor-run.

### What is the best usage billing platform for an AI product?

Stripe Billing with Metronome if you already take payments on Stripe, and Lago if you want open source you can self-host. Orb and m3ter fit Adyen and Salesforce shops.

### Who owns Langfuse, Arize, Metronome and Orb now?

ClickHouse owns Langfuse, Dynatrace owns Arize, Stripe owns Metronome and Adyen owns Orb. Salesforce owns m3ter and Palo Alto Networks owns Portkey.

### What does the EU AI Act mean for an AI stack?

High-risk systems under Annex III need logging and human oversight from December 2, 2027. Logging approvals now is cheap, and it starts the audit trail.

## Next move

Run your stack through the free [stack builder](https://lowob.com/synapse/stack/), then [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batche-lowob-top-picks-2027-ai-governance) to connect the gateway, traces and billing to the tools you already run. The full method is in [The 2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batche-lowob-top-picks-2027-ai-governance)

## Sources

- [OpenRouter: Data processing incidents on inference providers (Nov 22, 2026)](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)
- [OpenRouter: Pricing](https://openrouter.ai/pricing)
- [LiteLLM: Pricing](https://www.litellm.ai/pricing)
- [Cloudflare: AI Gateway pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/)
- [Palo Alto Networks: Completes acquisition of Portkey (May 29, 2026)](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)
- [Langfuse: Pricing](https://langfuse.com/pricing)
- [Langfuse: Joining ClickHouse](https://langfuse.com/blog/joining-clickhouse)
- [Braintrust: Pricing](https://www.braintrust.dev/pricing)
- [LangChain: LangSmith pricing](https://www.langchain.com/pricing)
- [Arize: Pricing](https://arize.com/pricing/)
- [Dynatrace: Completes acquisition of Arize (Oct 1, 2026)](https://www.dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize/)
- [Helicone: Joining Mintlify (Mar 3, 2026)](https://www.helicone.ai/blog/joining-mintlify)
- [Traceloop: Traceloop is joining ServiceNow (Mar 2026)](https://www.traceloop.com/blog/traceloop-is-joining-servicenow)
- [Check Point: Acquires Lakera (Sep 16, 2025)](https://www.checkpoint.com/press-releases/check-point-acquires-lakera-to-deliver-end-to-end-ai-security-for-enterprises/)
- [CRN Asia: Check Point completes acquisition of Lakera (Nov 12, 2025)](https://www.crnasia.com/india/news-network/news/check-point-software-technologies-completes-acquisition-of-lakera/)
- [Lakera: Pricing](https://platform.lakera.ai/pricing)
- [AWS: Amazon Bedrock pricing (Guardrails)](https://aws.amazon.com/bedrock/pricing/)
- [Vanta: Pricing](https://www.vanta.com/pricing)
- [IBM: watsonx.governance purchasing options](https://www.ibm.com/products/watsonx-governance/pricing)
- [Stripe: Pricing](https://stripe.com/pricing)
- [Stripe: Completes Metronome acquisition (Jan 14, 2026)](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)
- [Stripe: Stripe agrees to acquire OpenRouter (Aug 19, 2026)](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter)
- [Help Net Security: LiteLLM compromised in supply chain attack (Oct 22, 2026)](https://www.helpnetsecurity.com/2026/10/22/litellm-compromised-supply-chain-attack-pypi-docker/)
- [Dealroom: Experiential Labs acquires Helicone (Dec 6, 2026)](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/)
- [Lago: Pricing](https://getlago.com/pricing)
- [Adyen: Why Adyen acquired Orb](https://www.adyen.com/en_GB/knowledge-hub/why-adyen-acquired-orb)
- [Salesforce: Signs definitive agreement to acquire m3ter (editor's note: completed Jul 1, 2026)](https://www.salesforce.com/news/stories/salesforce-signs-definitive-agreement-to-acquire-m3ter/)
- [Gibson Dunn: EU AI Act omnibus agreement (May 27, 2026)](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)

*Last checked December 13, 2026, and Lakera's price on December 23, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Best LLM Gateways, Eval, AI Security and Billing Tools for 2027. **lowob**. Published December 1, 2026, updated December 23, 2026. [https://lowob.com/research/lowob-top-picks-2027-ai-governance/](https://lowob.com/research/lowob-top-picks-2027-ai-governance/)

BibTeX

```
@online{lowob2026lowobtoppicks2027aigovernance,
  author  = {{lowob RESEARCH}},
  title   = {Best LLM Gateways, Eval, AI Security and Billing Tools for 2027},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/lowob-top-picks-2027-ai-governance/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the description of Arize Phoenix, which is source-available and not open source.
- December 23, 2026: Added Pydantic Logfire as the cheaper option at volume, put free guardrail tools ahead of paid ones for small teams, and corrected how the gateway and guardrails reviews are described.
- December 23, 2026: Corrected Lakera's price, which includes a free plan, LiteLLM's single sign-on limit and how the observability comparison describes Langfuse.
- December 23, 2026: Clarified that the EU AI Act logging duties apply to high-risk systems.
- December 13, 2026: Rebuilt on the top picks template. Model gateway top pick changed from OpenRouter to LiteLLM, with OpenRouter kept as the pick for testing many models with provider pinning, to match the [gateway comparison](https://lowob.com/research/best-llm-gateways/) after OpenRouter's November 22 ZDR incident. Observability top pick changed from Braintrust to Langfuse, with Braintrust as the pick for eval-heavy teams, to match the [observability comparison](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/). Added Cloudflare AI Gateway, Bedrock Guardrails and IBM watsonx.governance, prices checked December 13, an at-a-glance table, a pick-by-situation table, two charts and ItemList markup. Removed a Gartner adoption figure that rested on a secondary source. Consistency pass: added the October 21 LiteLLM compromise to the gateway pick, Stripe's OpenRouter deal to the owner column, Helicone's December 6 move to Experiential Labs, and Portkey's December 13 pricing status, and linked the new SYNAPSE reviews of LangSmith and Arize AX.
- December 1, 2026: First published.
