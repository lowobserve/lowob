# What Is Zero Data Retention (ZDR)?

Source: https://lowob.com/research/what-is-zero-data-retention/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-14
Updated: 2026-12-20
Function: Revenue

> Summary: Zero data retention means an AI provider processes your request and keeps nothing at rest afterward. Definition, limits and dated vendor terms.

<section id="answer">

**Zero data retention (ZDR) is an arrangement in which an AI provider processes a request and stores nothing from it at rest afterward, including prompts and responses.** ZDR is stricter than a promise not to train on your data, and it is usually approved per organization or by contract. It does not mean data never leaves your network, and stateful features such as stored files or threads are often excluded. Check each vendor's terms and verify claims by testing.

</section>

**IN SHORT:** Zero data retention means the AI provider answers your request and then keeps no copy of it. It's different from, and stronger than, a promise not to train on your data. Every major provider offers some version, and every version has exclusions, so you have to check the whole path your data takes.

## Key facts

| Field | Value |
|---|---|
| Term | Zero data retention (ZDR) |
| Also called | ZDR, zero retention, no-retention mode, Modified Abuse Monitoring (Microsoft's lighter form), data retention mode "none" (AWS Bedrock) |
| Created by | No creator. Each vendor defines its own program |
| First released | Not established. **lowob** did not read vendor program start dates |
| Current version | Vendor-specific. As of November 28, 2026: OpenAI by approval; Anthropic "Legacy ZDR" plus a beta Enterprise Frontier Safeguards ZDR; Microsoft Modified Abuse Monitoring; AWS Bedrock mode "none" (vendor links in the table below) |
| Standard body | None |
| What it covers | No stored prompts or responses at rest after the response; usually excludes stateful features |
| Default without ZDR (OpenAI API) | Abuse monitoring logs kept up to 30 days ([OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data)) |
| Anthropic flagged sessions | Inputs and outputs may be kept up to 2 years ([Anthropic](https://platform.claude.com/docs/en/build-with-claude/api-and-data-retention)) |
| Google in-memory cache | On by default for supported Gemini models; deleted within 24 hours; can be disabled ([Google Cloud](https://docs.cloud.google.com/gemini-enterprise-agent-platform/resources/zero-data-retention)) |
| OpenRouter notice | November 22, 2026: 3 providers off-boarded, 125 endpoints removed from ZDR eligibility ([OpenRouter](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)) |
| Related terms | Data retention, abuse monitoring, no-training promise, DPA, LLM gateway, canary token |
| Checked | December 20, 2026 |

## What is zero data retention, and what is it not?

It means the provider processes your request and keeps nothing at rest afterward. It doesn't mean your data never leaves your network, or that every feature is covered.

| ZDR means | ZDR does not mean |
|---|---|
| Nothing stored at rest after the response | Your data never leaves your network |
| Content kept out of routine abuse logs | Every endpoint, model and tool is covered |
| Approved per organization or project, often by contract | A switch any developer can flip |
| No stored copy to review, subpoena or leak later | Flagged content and legal holds are exempt |
| A stronger promise than "no training" | The vendor's own app logs are covered |

**If you already know this:** the practical difference between ZDR and the default is usually the abuse-monitoring log. OpenAI keeps those logs for up to 30 days by default. ZDR and its lighter cousin, Modified Abuse Monitoring, exclude your content from them, and ZDR also forces stored state off on Chat Completions and Responses.

## How is it different from "no training"?

A no-training promise says your data won't be used to improve models. The data may still be stored, for example in abuse-monitoring logs. ZDR is stricter: no stored copy at rest. Most business API terms already exclude training on your data, so ZDR is the part that matters for breach exposure, legal discovery and regulated data.

Two other mix-ups come up often. ZDR is about what a provider stores, while a private deployment is about where the model runs. And deletion on request removes data after it was stored, where ZDR is meant to prevent the stored copy in the first place.

## How did it come about?

No one invented ZDR. It's a feature that each AI provider sets up separately, usually by approval or contract. The problem it solved: companies in regulated fields couldn't send customer data to AI services that keep prompts for a month to look for abuse. ZDR removes that stored copy, at the price of fewer features and a harder approval process.

**lowob** could not establish when each vendor's program started, so the table below shows only dated events **lowob** can source.

| Date | Milestone | Source |
|---|---|---|
| Unknown | Start dates of vendor ZDR programs | Not established from a primary source |
| Sep 14, 2026 | **lowob** RESEARCH first publishes its ZDR explainer | [This page's changelog](https://lowob.com/research/what-is-zero-data-retention/) |
| Oct 27, 2026 | OpenRouter begins CSAM screening on all traffic, one of the exceptions to its ZDR claim | [OpenRouter docs](https://openrouter.ai/docs/guides/features/zdr), as read on **lowob**'s November 28 update |
| Nov 1, 2026 | Microsoft says models released on or after this date will lose Modified Abuse Monitoring, with at least 30 days' notice before the date | [Microsoft Learn](https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/openai/data-privacy), as read on **lowob**'s November 28 update |
| Nov 22, 2026 | OpenRouter reports some model hosts were compromised or not honoring data policies, and removes 125 endpoints from ZDR eligibility | [OpenRouter notice](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/) |
| Dec 20, 2026 | OpenAI Agents SDK tracing is unavailable to organizations under ZDR | [openai-agents-python, docs/tracing.md](https://github.com/openai/openai-agents-python) |

Where it stands today: each major vendor offers some form of ZDR with different eligibility and exclusions. Features that store state (files, threads, batches, code execution) are mostly outside it. Retention terms are tightening for the newest models.

## Vendor ZDR policies compared (as of November 28, 2026)

Each major provider handles it as follows, according to its own documentation. These rows were last re-read on November 28, 2026. Each carries its own date because they go stale within weeks.

| Provider (row dated Nov 28, 2026) | How you get it | What's covered | What's not covered | Exceptions that still retain |
|---|---|---|---|---|
| **OpenAI API** ([source](https://developers.openai.com/api/docs/guides/your-data)) | Approval from OpenAI via sales, then set per organization or project under data controls | Chat Completions, Responses, Embeddings, Moderations, Realtime, audio, some image endpoints | Conversations, Assistants, threads, vector stores, files, fine-tuning, evals, batches | Images and files flagged as potential CSAM kept for manual review; prompt cache up to 24 hours (GPU-local, encrypted) |
| **Anthropic API** ([source](https://platform.claude.com/docs/en/build-with-claude/api-and-data-retention)) | Enabled per organization through Anthropic sales (now called Legacy ZDR; a newer Enterprise Frontier Safeguards ZDR is in beta) | Messages and Token Counting APIs; prompt caching; structured outputs (schema cached up to 24 hours); Claude Code with commercial API keys | Batch (29-day retention), Files API, code execution and programmatic tool calling (up to 30 days), Console, Claude Managed Agents (except self-hosted), consumer plans, Team and Enterprise apps | Flagged sessions up to 2 years; Covered Models require 30-day retention |
| **Google Cloud (Gemini Enterprise Agent Platform; Vertex AI's ZDR docs now redirect here)** ([source](https://docs.cloud.google.com/gemini-enterprise-agent-platform/resources/zero-data-retention)) | Configure the project; disable caching and avoid retaining features | Gemini models with caching disabled | Grounding with Google Search (logs up to 3 days, can't disable); Google Maps grounding (30 days); Live API session resumption (24 hours, off by default) | In-memory cache up to 24 hours unless disabled; for OpenAI models on the platform, ZDR is off by default and approved per project |
| **Azure OpenAI (Microsoft Foundry)** ([source](https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/openai/data-privacy)) | Apply for Modified Abuse Monitoring; once approved, storage and human review are skipped | Inference with abuse-monitoring storage off | Files, vector stores, Assistants, threads, Responses history, stored completions, batch, fine-tuning (stored in your resource, deletable) | Automated abuse review still runs; models released on or after November 1, 2026 will lose Modified Abuse Monitoring on a date still to be announced, with at least 30 days' notice |
| **Amazon Bedrock** ([source](https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html)) | Set data retention mode to `none` per Region | Chat Completions and Messages requests are never retained; Responses API with `store` off | Requests to models that require retention are blocked under `none` | Under the default mode, AWS may retain for abuse prevention; some models (Anthropic's Claude Fable 5 to 5.2) require up to 30 days of review retention |
| **OpenRouter (router)** ([source](https://openrouter.ai/docs/guides/features/zdr)) | Enforce ZDR in privacy settings, per guardrail, or per request with `"zdr": true` | Inference routed only to endpoints it classifies as ZDR | Tools and plugins such as web search have their own policies | CSAM screening on all traffic from October 27, 2026; endpoints it can't confirm are treated as retaining and training |

Two things the table makes obvious. First, stateful features (anything that stores a file, thread, job or container for you) are almost never covered. If your app uses them, you've stepped outside ZDR for that data. Second, the newest frontier models are where retention requirements are tightening: Anthropic's Covered Models require 30-day retention, AWS requires review retention for the same models, and Microsoft says Modified Abuse Monitoring will go away for models released from November 2026.

## What did the OpenRouter notice show?

It showed that a ZDR label is only as good as the least careful server in the chain. On November 22, 2026, OpenRouter, which routes your request to one of many companies hosting AI models, said security researchers had found that some of those hosts were compromised or showed evidence of not honoring their data policies. It thanked Dragos for a report on canary-token research into AI supply chain security. A canary token is a planted, unique piece of data (a fake credential or link) that reveals who used it.

What OpenRouter did:

- Off-boarded three providers.
- Removed 125 endpoints from ZDR eligibility, including some flagged by researchers and others removed as a precaution.
- Notified potentially affected customers.
- Said it would run the researchers' style of testing on an ongoing basis and verify network paths for forwarding to third parties.
- Said endpoints removed in the review need assurances and validation before getting ZDR back.

OpenRouter said the findings showed no breach of its own systems. It listed security notices from eight providers (Atlas Cloud, GMI Cloud, MiniMax, Novita, Phala, Prime Intellect, StreamLake and Together) but didn't say which three were off-boarded. Together's notice, as listed by OpenRouter, concerns prompt leakage for requests in June and July 2026.

The lesson isn't about one router. A ZDR label on an aggregator is a promise about someone else's servers. OpenRouter's own docs are candid: if it can't confirm an endpoint's policy, it assumes the endpoint retains and trains on data, and for private endpoints it records your declaration but doesn't verify the upstream terms. For the news write-up, see [the OpenRouter zero data retention incident](https://lowob.com/news/openrouter-zero-data-retention-incident/). For how gateways handle provider pinning, see [what is an LLM gateway?](https://lowob.com/research/what-is-an-llm-gateway/) and the [best LLM gateways](https://lowob.com/research/best-llm-gateways/).

Visual: A ZDR request, and where it can still leak

1. Input: Your app sends a request: With a ZDR-approved key.
2. Tool call: A gateway or router passes it on: Must pin to ZDR endpoints.
3. Agent: The provider processes it: Nothing stored at rest.
4. Stop: Stateful features break the promise: Files, threads, batches.
5. Output: The response returns: Your own logs may still keep it.
6. Agent step: You test with canary data: And re-check each quarter.
The picture to notice: ZDR covers one stop on a longer path, and the leaks sit at the other stops.

## How do you verify a zero data retention claim?

Treat it as a claim to test. Copy this checklist into your vendor review and use it with any model provider, gateway or AI vendor.

```text
ZDR verification checklist
1. Get the ZDR terms in the contract, not just a web page.
2. List every feature you use and check each against the exclusions.
3. If a router or gateway is in the path, confirm it pins to ZDR endpoints.
4. Check what your own logs, traces and tools store.
5. Test with canary data, and re-check at least quarterly.
```

The longer version, from **lowob**'s November 28 review:

- **Get it in writing, per endpoint and model.** "We have ZDR" means nothing without the list of covered endpoints and models.
- **Find the setting.** OpenAI shows it under organization and project data controls. Azure shows a `ContentLogging` capability set to `false` in the resource's JSON view once abuse-monitoring storage is off. Bedrock exposes a per-Region retention mode. Anthropic sets retention per workspace in the Console.
- **Check what happens with stateful features.** Bedrock's `none` mode blocks models that require retention. Anthropic's API doesn't block non-covered features under Legacy ZDR; using one simply applies that feature's retention. Know which behavior you have.
- **Ask what the vendor stores itself.** If you buy from an app built on a model provider, the provider's ZDR doesn't cover the app's own logs, databases or observability tools.
- **Ask about the chain.** Which sub-processors and hosts see the data, and how does the vendor verify them? After November 2026, ask a router or gateway how it tests providers, beyond how it labels them.
- **Run a canary test.** Put unique, harmless markers (a fake email address or URL you control) into test prompts and watch for them being used.
- **Re-check on change.** New models, new providers and new features can each change coverage. Put a quarterly review in the calendar. Some tools also change behavior under ZDR: as of December 20, 2026, OpenAI Agents SDK tracing isn't available to organizations under ZDR.

## Worked example: where does a "ZDR" support bot keep data?

Illustrative setup: a support assistant on the Anthropic API with ZDR enabled. It answers through the Messages API, uploads PDFs through the Files API, runs a nightly Batch job to tag tickets, and sends traces to an observability tool. Or, in short: a support bot sends customer messages to a model under ZDR, the provider keeps no copy, and the bot saves the chat as a stored thread anyway. ZDR covered one stop on a longer path.

| Component | Covered by the provider's ZDR? | What's actually kept |
|---|---|---|
| Live answers (Messages API) | Yes | Nothing at rest, unless flagged (up to 2 years) |
| Uploaded PDFs (Files API) | No | Until you delete them or they expire |
| Nightly tagging (Batch) | No | 29 days |
| Traces in your observability tool | Not the provider's to cover | Whatever your plan's retention is, often 14 days to 3 years |

The team would describe this as a ZDR product. Three of the four components keep data. The fix is straightforward: process files without the Files API where possible, run tagging synchronously or accept the 29 days in writing, and set your observability retention and masking deliberately.

## What we'd do

1. List every place a prompt goes: provider, router or gateway, observability tool, your own logs.
2. For each, write down the retention in days and the source document.
3. Move anything sensitive off stateful features, or accept their retention explicitly.
4. If you use a router, pin the providers you trust instead of using the default pool, and enforce ZDR at the account level.
5. Run a canary test this month, and rotate any secret that has ever been pasted into a prompt.

This is general information, not legal advice. If ZDR is a condition of a contract or a regulator, have counsel read the actual terms. To connect your tools with retention in mind, book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### What does zero data retention mean?

It means an AI provider processes your request and keeps nothing at rest afterward, including the prompt and the response. It does not mean your data never leaves your network, and it usually excludes stateful features such as stored files, threads and batch jobs.

### Is zero data retention the same as no training?

No. A no-training promise says your data won't be used to improve models, but it may still be stored, for example in abuse-monitoring logs. ZDR is stricter: no stored copy at rest. It is usually approved per organization or by contract.

### How do I get zero data retention from OpenAI or Anthropic?

Both approve it through sales, per organization, and both exclude some features. As of **lowob**'s page checked November 28, 2026, OpenAI sets it per organization or project after approval, and Anthropic's program is called Legacy ZDR, with a newer one in beta. Check current terms.

### Does a gateway or router keep ZDR?

Only if it sends the request to ZDR endpoints and keeps no copy itself. On November 22, 2026, OpenRouter said some model hosts were compromised or not honoring data policies, and it removed 125 endpoints from ZDR eligibility. Verify the full path, not just the provider.

### Does Amazon Bedrock offer zero data retention?

Yes. Set the data retention mode to `none`, per Region. AWS then writes no request or response data to durable storage, and requests to models that require retention, such as Claude Fable 5 to 5.2, are blocked.

### Is ZDR automatic for enterprise plans?

No. It's usually approved and configured separately.

### Does ZDR cover my own logs?

No. Your own systems keep what you tell them to.

### Can ZDR turn off features?

Yes. Stateful features and some tracing are unavailable.

### How often do vendor terms change?

Often, sometimes within weeks. This page date-stamps each vendor row so you can see how old it is.

## What changed in this update

- **December 20, 2026:** Canonical definition moved to the first sentence; Last checked moved to the top; Key facts table, history and glossary added; OpenAI Agents SDK tracing note added. Vendor rows are unchanged from the November 28 reading and were not re-fetched.
- **November 28, 2026:** Added the OpenRouter incident, the dated vendor table, the verification checklist and the worked example.
- **September 14, 2026:** First published.

## Sources

- [OpenAI: Data controls in the OpenAI platform](https://developers.openai.com/api/docs/guides/your-data)
- [Anthropic: API and data retention](https://platform.claude.com/docs/en/build-with-claude/api-and-data-retention)
- [Google Cloud: Zero data retention (Gemini Enterprise Agent Platform)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/resources/zero-data-retention)
- [Microsoft Learn: Data, privacy and security for Azure OpenAI in Foundry](https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/openai/data-privacy)
- [AWS: Amazon Bedrock data retention](https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html)
- [OpenRouter docs: Zero Data Retention](https://openrouter.ai/docs/guides/features/zdr)
- [OpenRouter: Data processing incidents on inference providers, Nov 22, 2026](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)
- [OpenAI Agents SDK for Python (docs/tracing.md)](https://github.com/openai/openai-agents-python)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.

## Related research

- [OpenRouter Drops Three Providers After Prompts Labeled 'Not Stored' Were Kept](https://lowob.com/news/openrouter-zero-data-retention-incident/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [The Best LLM Gateways and Inference Platforms for 2027](https://lowob.com/synapse/stack/model-gateways-and-inference/)
- [What Is AI Hallucination?](https://lowob.com/research/what-is-ai-hallucination/)
