# What Is Zero Data Retention (ZDR)? Vendor Policies Compared and How to Verify a Claim

Source: https://lowob.com/research/what-is-zero-data-retention/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-09-14
Updated: 2026-12-08
Function: Revenue

> Summary: Zero data retention means an AI provider keeps no prompts or outputs. What it excludes, a dated vendor table, the OpenRouter incident, how to verify.

<section id="answer">

**Zero data retention (ZDR) is an arrangement where an AI provider doesn't store your prompts or its outputs at rest once it has returned the response.** It's usually approved per organization or project, covers only some endpoints and models, and still allows narrow exceptions for flagged content, legal holds and short-lived caches. It's a contract term, so verify it.

</section>

**IN SHORT:** ZDR removes the stored copy of your prompts, which is different from (and stronger than) a promise not to train on them. Every major provider offers some version, and every version has exclusions: stateful features, flagged content, caches. OpenRouter's [notice of November 22, 2026](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/) showed the other catch: a ZDR label is only as good as the least careful server in the chain.

## Key facts

| | |
|---|---|
| What ZDR removes | Prompts and outputs stored at rest after the response |
| What it doesn't remove | Flagged content for review, legal holds, short-lived caches, stateful features |
| Default without ZDR (OpenAI API) | Abuse monitoring logs kept up to 30 days |
| Anthropic flagged sessions | Inputs and outputs may be kept up to 2 years |
| Anthropic Covered Models | Require 30-day retention; ZDR only with express authorization |
| Google in-memory cache | On by default for supported Gemini models; deleted within 24 hours; can be disabled |
| OpenRouter incident | November 22, 2026: 3 providers off-boarded, 125 endpoints removed from ZDR |
| Last checked | November 28, 2026 |

![Key numbers: Prompts and outputs stored at rest after the response; Flagged content for review, legal holds, short-lived caches, stateful features; Abuse monitoring logs kept up to 30 days; Inputs and outputs may be kept up to 2 years](https://lowob.com/assets/research/visuals/what-is-zero-data-retention-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## What does zero data retention mean, and what doesn't it mean?

It means the provider processes your request and keeps nothing at rest afterward. It doesn't mean your data never leaves your network, or that every feature is covered.

| ZDR means | ZDR does not mean |
|---|---|
| Nothing stored at rest after the response | Your data never leaves your network |
| Content kept out of routine abuse logs | Every endpoint, model and tool is covered |
| Approved per organization or project, often by contract | A switch any developer can flip |
| No stored copy to review, subpoena or leak later | Flagged content and legal holds are exempt |
| A stronger promise than "no training" | The vendor's own app logs are covered |

**If you already know this:** the practical difference between ZDR and the default is usually the abuse-monitoring log. OpenAI keeps those logs for up to 30 days by default. ZDR and its lighter cousin, Modified Abuse Monitoring, exclude your content from them, and ZDR also forces stored state off on Chat Completions and Responses.

## Vendor ZDR policies compared (as of November 28, 2026)

Each major provider handles it as follows, according to their own documentation.

| Provider | How you get it | What's covered | What's not covered | Exceptions that still retain |
|---|---|---|---|---|
| **OpenAI API** | Approval from OpenAI via sales, then set per organization or project under data controls | Chat Completions, Responses, Embeddings, Moderations, Realtime, audio, some image endpoints | Conversations, Assistants, threads, vector stores, files, fine-tuning, evals, batches | Images and files flagged as potential CSAM kept for manual review; prompt cache up to 24 hours (GPU-local, encrypted) |
| **Anthropic API** | Enabled per organization through Anthropic sales (now called Legacy ZDR; a newer Enterprise Frontier Safeguards ZDR is in beta) | Messages and Token Counting APIs; prompt caching; structured outputs (schema cached up to 24 hours); Claude Code with commercial API keys | Batch (29-day retention), Files API, code execution and programmatic tool calling (up to 30 days), Console, Claude Managed Agents (except self-hosted), consumer plans, Team and Enterprise apps | Flagged sessions up to 2 years; Covered Models require 30-day retention |
| **Google Cloud (Gemini Enterprise Agent Platform; Vertex AI's ZDR docs now redirect here)** | Configure the project; disable caching and avoid retaining features | Gemini models with caching disabled | Grounding with Google Search (logs up to 3 days, can't disable); Google Maps grounding (30 days); Live API session resumption (24 hours, off by default) | In-memory cache up to 24 hours unless disabled; for OpenAI models on the platform, ZDR is off by default and approved per project |
| **Azure OpenAI (Microsoft Foundry)** | Apply for Modified Abuse Monitoring; once approved, storage and human review are skipped | Inference with abuse-monitoring storage off | Files, vector stores, Assistants, threads, Responses history, stored completions, batch, fine-tuning (stored in your resource, deletable) | Automated abuse review still runs; models released on or after November 1, 2026 will lose Modified Abuse Monitoring on a date still to be announced, with at least 30 days' notice |
| **Amazon Bedrock** | Set data retention mode to `none` per Region | Chat Completions and Messages requests are never retained; Responses API with `store` off | Requests to models that require retention are blocked under `none` | Under the default mode, AWS may retain for abuse prevention; some models (Anthropic's Claude Fable 5 to 5.2) require up to 30 days of review retention |
| **OpenRouter (router)** | Enforce ZDR in privacy settings, per guardrail, or per request with `"zdr": true` | Inference routed only to endpoints it classifies as ZDR | Tools and plugins such as web search have their own policies | CSAM screening on all traffic from October 27, 2026; endpoints it can't confirm are treated as retaining and training |

Two things the table makes obvious. First, the stateful features (anything that stores a file, thread, job or container for you) are almost never covered. If your app uses them, you've stepped outside ZDR for that data. Second, the newest frontier models are where retention requirements are tightening: Anthropic's Covered Models require 30-day retention, AWS requires review retention for the same models, and Microsoft says Modified Abuse Monitoring will go away for models released from November 2026.

## What happened with OpenRouter in November 2026?

On November 22, 2026, OpenRouter, which routes your request to one of many companies hosting AI models, said security researchers had found that some of those hosts were compromised or showed evidence of not honoring their data policies. It thanked Dragos for a report on canary-token research into AI supply chain security. A canary token is a planted, unique piece of data (a fake credential or link) that reveals who used it.

What OpenRouter did:

- Off-boarded three providers.
- Removed 125 endpoints from ZDR eligibility, including some flagged by researchers and others removed as a precaution.
- Notified potentially affected customers.
- Said it would run the researchers' style of testing on an ongoing basis and verify network paths for forwarding to third parties.
- Said endpoints removed in the review need assurances and validation before getting ZDR back.

OpenRouter said the findings showed no breach of its own systems. It listed security notices from eight providers (Atlas Cloud, GMI Cloud, MiniMax, Novita, Phala, Prime Intellect, StreamLake and Together) but didn't say which three were off-boarded. Together's notice, as listed by OpenRouter, concerns prompt leakage for requests in June and July 2026.

The lesson isn't about one router. A ZDR label on an aggregator is a promise about someone else's servers. OpenRouter's own docs are candid about this: it says that if it can't confirm an endpoint's policy, it assumes the endpoint retains and trains on data, and that for private endpoints it records your declaration but doesn't verify the upstream terms. For the news write-up, see [the OpenRouter zero data retention incident](https://lowob.com/news/openrouter-zero-data-retention-incident/).

## How do you verify a zero data retention claim?

Treat it as a claim to test. Use this checklist with any model provider, gateway or AI vendor.

- [ ] **Get it in writing, per endpoint and model.** "We have ZDR" means nothing without the list of covered endpoints and models.
- [ ] **Find the setting.** OpenAI shows it under organization and project data controls. Azure shows a `ContentLogging` capability set to `false` in the resource's JSON view once abuse-monitoring storage is off. Bedrock exposes a per-Region retention mode. Anthropic sets retention per workspace in the Console.
- [ ] **Check what happens with stateful features.** Bedrock's `none` mode blocks models that require retention. Anthropic's API doesn't block non-covered features under Legacy ZDR; using one simply applies that feature's retention. Know which behavior you have.
- [ ] **Ask what the vendor stores itself.** If you buy from an app built on a model provider, the provider's ZDR doesn't cover the app's own logs, databases or observability tools.
- [ ] **Ask about the chain.** Which sub-processors and hosts see the data, and how does the vendor verify them? After November 2026, ask a router or gateway how it tests providers, beyond how it labels them.
- [ ] **Run a canary test.** Put unique, harmless markers (a fake email address or URL you control) into test prompts and watch for them being used.
- [ ] **Re-check on change.** New models, new providers and new features can each change coverage. Put a quarterly review in the calendar.

## Worked example: where does a "ZDR" support bot keep data?

**Illustrative setup:** a support assistant on the Anthropic API with ZDR enabled. It answers through the Messages API, uploads PDFs through the Files API, runs a nightly Batch job to tag tickets, and sends traces to an observability tool.

| Component | Covered by the provider's ZDR? | What's actually kept |
|---|---|---|
| Live answers (Messages API) | Yes | Nothing at rest, unless flagged (up to 2 years) |
| Uploaded PDFs (Files API) | No | Until you delete them or they expire |
| Nightly tagging (Batch) | No | 29 days |
| Traces in your observability tool | Not the provider's to cover | Whatever your plan's retention is, often 14 days to 3 years |

The team would describe this as a ZDR product. Three of the four components keep data. The fix is straightforward: process files without the Files API where possible, run tagging synchronously or accept the 29 days in writing, and set your observability retention and masking deliberately.

## What **lowob** would do

1. List every place a prompt goes: provider, router or gateway, observability tool, your own logs.
2. For each, write down the retention in days and the source document.
3. Move anything sensitive off stateful features, or accept their retention explicitly.
4. If you use a router, pin the providers you trust instead of using the default pool, and enforce ZDR at the account level.
5. Run a canary test this month, and rotate any secret that has ever been pasted into a prompt.

## Common questions

### What is zero data retention in AI?

An arrangement where an AI provider doesn't store your prompts or the model's outputs at rest once it has returned the response. It's usually approved per organization or project, covers only some endpoints, and still allows narrow exceptions for flagged content and legal holds.

### Does OpenAI offer zero data retention?

Yes, for approved API customers on eligible endpoints such as Chat Completions, Responses and Embeddings. Stateful features (Assistants, threads, vector stores, files, batches, evals and fine-tuning) aren't eligible. Without ZDR, abuse monitoring logs are kept up to 30 days.

### Does Anthropic offer zero data retention?

Yes, as an arrangement enabled per organization by your account team, covering the Messages and Token Counting APIs for eligible features. Batch (29 days), the Files API and code execution (up to 30 days) aren't covered, and designated Covered Models require 30-day retention.

### Does zero data retention mean no data is ever kept?

No. Providers keep flagged content for review (Anthropic says up to 2 years for flagged sessions), keep what the law requires, and may hold short-lived caches, such as Google's in-memory cache of up to 24 hours. Stateful features are usually outside ZDR entirely.

### Is zero data retention the same as not training on my data?

No. Most business API terms already exclude training on your data. ZDR goes further and removes the stored copy, which matters for breach exposure, legal discovery and regulated data.

### What happened with OpenRouter and zero data retention?

On November 22, 2026, OpenRouter said researchers had found some inference providers were compromised or not honoring their data policies. It off-boarded three providers and removed 125 endpoints from ZDR eligibility, and said its own systems weren't breached.

### How do I verify a vendor's zero data retention claim?

Get it in writing per endpoint and model, check the setting in the console, confirm stateful features are blocked or avoided, ask what the vendor's own logs keep, and test with canary data. Re-check when the vendor adds models or providers.

### Does Amazon Bedrock offer zero data retention?

Yes. Set the data retention mode to none, per Region. AWS then writes no request or response data to durable storage, and requests to models that require retention, such as Claude Fable 5 to 5.2, are blocked.

On the calendar · **groundcontrol**

- Nov 30, 2026 [AWS re:Invent](https://lowob.com/research/ground-control/events/#aws-re-invent) Event
- Dec 2, 2026 [EU AI Act: new prohibitions and synthetic-content marking apply](https://lowob.com/research/ground-control/regulation/#2-december-2026-under-regulation-eu-2026-1744-article) Rule
- Jan 1, 2027 [Colorado automated decision-making law takes effect](https://lowob.com/research/ground-control/regulation/#1-january-2027-colorado-s-automated-decision-making-tec) Rule

[See every date →](https://lowob.com/research/ground-control/)

## Next move

Map where your prompts go this week, with retention in days for each stop. If a router or gateway is in the path, compare how each one handles provider pinning in the [best LLM gateways](https://lowob.com/research/best-llm-gateways/) review, and read the [OpenRouter incident](https://lowob.com/news/openrouter-zero-data-retention-incident/) write-up.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [OpenAI: Data controls in the OpenAI platform](https://developers.openai.com/api/docs/guides/your-data)
- [Anthropic: API and data retention](https://platform.claude.com/docs/en/build-with-claude/api-and-data-retention)
- [Google Cloud: Zero data retention (Gemini Enterprise Agent Platform)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/resources/zero-data-retention)
- [Microsoft Learn: Data, privacy and security for Azure OpenAI in Foundry](https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/openai/data-privacy)
- [AWS: Amazon Bedrock data retention](https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html)
- [OpenRouter docs: Zero Data Retention](https://openrouter.ai/docs/guides/features/zdr)
- [OpenRouter: Data processing incidents on inference providers, Nov 22, 2026](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 28, 2026: Added the OpenRouter incident; a dated vendor ZDR table covering OpenAI, Anthropic, Google, Azure, AWS Bedrock and OpenRouter; a verification checklist; a worked example; Anthropic's Legacy ZDR naming and updated Covered Models list; expanded FAQ.
- Nov 28, 2026: Edited and fact-checked before launch: re-checked every vendor row against current docs; added Anthropic's beta Enterprise Frontier Safeguards ZDR and Managed Agents exclusion; added Microsoft's 30-day notice for the Modified Abuse Monitoring change; added an eighth FAQ on Amazon Bedrock; added visual direction.
- Nov 17, 2026: Updated.
- Sep 14, 2026: First published.
