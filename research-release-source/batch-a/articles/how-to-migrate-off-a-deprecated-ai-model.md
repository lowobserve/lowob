---
id: "BA-N06"
title: "How to migrate off a deprecated AI model without breaking production"
slug: "how-to-migrate-off-a-deprecated-ai-model"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "new"
datePublished: "2026-12-12"
dateModified: "2026-12-12"
canonical_candidate: "https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/"
primary_section: "Strategy"
search_query: "how to migrate off a deprecated ai model"
secondary_queries: ["openai model deprecation december 2026", "gpt-4o shutdown january 2027 replacement", "gpt-5 deprecated replacement", "model swap without full vendor migration", "llm gateway model fallback"]
seo_title: "How to Migrate Off a Deprecated AI Model (Dec 2026)"
meta_description: "OpenAI shutdown dates: gpt-5 and o3 on Dec 11, 2026; GPT-4o and GPT-4.1 on Jan 14, 2027. Find each model name, rerun evals, reprice, roll out by flag."
aeo_question: "How do you migrate off a deprecated AI model without breaking production?"
ai_summary: "To migrate off a deprecated AI model, find every place the model name appears (code, configs, environment variables and no-code tools), map each to the vendor's named replacement, rerun your evals, reprice the workload, and roll out behind a feature flag with a rollback path. OpenAI's shutdown dates are December 11, 2026 for gpt-5, o3 and four other models, December 15, 2026 for self-serve fine-tuning, and January 14, 2027 for GPT-4o and GPT-4.1. A shut-down model no longer accepts API requests, and OpenAI's deprecations page lists no automatic redirect."
social_description: "OpenAI shutdown dates: gpt-5 and o3 on Dec 11, 2026; GPT-4o and GPT-4.1 on Jan 14, 2027. A six-step checklist to move models without an outage, plus when a gateway pays for itself."
visual_alt: "OpenAI shut off gpt-5 and o3, and GPT-4o follows on January 14. Timeline of OpenAI shutdowns from December 11, 2026 to June 1, 2027: gpt-5 and o3 on Dec 11, self-serve fine-tuning ends Dec 15, text-to-speech models on Jan 6, GPT-4o and GPT-4.1 on Jan 14, realtime and audio models on Jan 20, transcription models on Feb 26, gpt-5.1, gpt-5.3-codex and gpt-5.4-nano on Apr 1, gpt-realtime-2 and gpt-live-1 on Jun 1."
robots: "index,follow"
language: "en-US"
reading_time: "7-minute read"
pillar: "Strategy"
charts: ["/assets/research/batch-a/how-to-migrate-off-a-deprecated-ai-model-1.svg", "/assets/research/batch-a/how-to-migrate-off-a-deprecated-ai-model-2.svg"]
related_services: ["lowob SYNAPSE"]
cta_source: "batcha-ba-n06"
---

# How to migrate off a deprecated AI model without breaking production

*By [Chris Wells](https://lowob.com/about/#chris) · Published December 12, 2026 · 7-minute read · Strategy*

<section id="answer">

**To migrate off a deprecated AI model, find every place the old model name appears, map each one to the vendor's named replacement, rerun your evals, reprice the workload, then roll out behind a feature flag with a way back. OpenAI shut down gpt-5, o3 and four other models on December 11, 2026, and its shutdown date for GPT-4o and GPT-4.1 is January 14, 2027. A shut-down model no longer accepts API requests, and OpenAI's deprecations page lists no automatic redirect.**

</section>

**IN SHORT:** A deprecated model is one the vendor has scheduled for shutdown. From the shutdown date, any call using its name fails. The fix is mostly bookkeeping. You need to know where model names live, test the replacement on your own cases and switch gradually. Teams that keep model names in one config or behind a gateway change one line and spend their time on testing. Teams with names scattered through code and no-code tools find out from their error logs.

## Key facts

| Fact | Detail |
|---|---|
| Shut down December 11, 2026 | gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3, o3-pro ([OpenAI](https://developers.openai.com/api/docs/deprecations)) |
| Self-serve fine-tuning | End date December 15, 2026: no new jobs, the /v1/fine_tuning/jobs endpoints shut down, and the dashboard tab is removed ([OpenAI](https://developers.openai.com/api/docs/deprecations)) |
| Next major shutdown | GPT-4o snapshots, GPT-4o mini, GPT-4.1 and GPT-4.1 mini on January 14, 2027, replaced by gpt-6-luna ([OpenAI](https://developers.openai.com/api/docs/deprecations)) |
| gpt-6.2-sol price | $2.00 input, $0.10 cached input, $10.00 output per 1M tokens ([OpenAI](https://developers.openai.com/api/docs/pricing)) |
| gpt-6.1-terra price | $1.00 / $0.05 / $5.00 per 1M tokens ([OpenAI](https://developers.openai.com/api/docs/pricing)) |
| gpt-6-luna price | $0.10 / $0.01 / $0.50 per 1M tokens ([OpenAI](https://developers.openai.com/api/docs/pricing)) |
| Batch API | 50% below standard prices ([OpenAI](https://developers.openai.com/api/docs/pricing)) |

Prices are as of December 12, 2026.

## What did OpenAI shut down in December 2026, and what is next?

On December 11, 2026, OpenAI shut down gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3 and o3-pro, including their dated snapshots ([OpenAI](https://developers.openai.com/api/docs/deprecations)). OpenAI gave six months' notice, on June 11, 2026. Anything in your stack that still calls one of those names has been failing since that date.

December 15, 2026 is the end date for self-serve fine-tuning. From that date OpenAI accepts no new jobs, removes the Fine-tuning tab from the dashboard, and shuts down the job endpoints, so past jobs, events and checkpoints can no longer be looked up. OpenAI's advice is to save job and file IDs and download any files you need by that date. Fine-tuned models keep working for inference until their base model shuts down, and `GET /v1/models` still lists them. A fine-tune built on GPT-4o runs until January 14, 2027.

![OpenAI shut off gpt-5 and o3, and GPT-4o follows on January 14. Timeline of OpenAI shutdowns from December 11, 2026 to June 1, 2027](/assets/research/batch-a/how-to-migrate-off-a-deprecated-ai-model-1.svg)
*Chart: **lowob** RESEARCH. Source: [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations), checked Dec 12, 2026.*

The rest of the published calendar, by shutdown date:

| Shutdown date | What shuts down | OpenAI's named replacement |
|---|---|---|
| January 6, 2027 | tts-1, tts-1-hd, gpt-4o-mini-tts | gpt-realtime-2.1-mini |
| January 14, 2027 | GPT-4o snapshots, GPT-4o mini, GPT-4.1, GPT-4.1 mini | gpt-6-luna |
| January 20, 2027 | Older realtime and audio models | gpt-realtime-2.1, gpt-realtime-2.1-mini, gpt-audio-1.5 |
| February 10, 2027 | gpt-image-2 snapshots | gpt-image-2.6-sunburst or gpt-image-2.6-flare |
| February 26, 2027 | whisper-1 and the gpt-4o transcription models | gpt-live-transcribe or gpt-transcribe |
| April 1, 2027 | gpt-5.1, gpt-5.3-codex, gpt-5.4-nano | gpt-6.2-sol (gpt-5.4-nano: gpt-6-luna) |
| June 1, 2027 | gpt-realtime-2, gpt-live-1 | gpt-realtime-2.1, gpt-live-1.1 |

Earlier in 2026 OpenAI also shut down the Assistants API (August 26) and the /v1/prompts, Evals and Agent Builder products (November 30). The page changes often, so treat this table as a snapshot from December 12, 2026 and read [the deprecations page](https://developers.openai.com/api/docs/deprecations) for the current list.

## Step 1: Where do model names hide?

Model names hide in more places than a code search covers. Check all of these:

- **Code.** Search the repo for every old name.
- **Config files and environment variables.** A model name in an `.env` file or a deploy setting is still a hard-coded name.
- **No-code and low-code tools.** Automation platforms, chatbot builders and spreadsheet add-ons often store a model pick in a dropdown. A code search won't find it.
- **Prompts and eval sets.** Some prompts mention the model by name. Some eval configs pin the model they compare against.
- **Fine-tuned models.** A fine-tuned model's ID includes its base model's name, and it stops working when that base model shuts down.
- **Vendor products built on OpenAI.** Ask your vendors which model they call and when they will switch.

A quick first pass on a codebase:

```
grep -rnE "\b(gpt-5(-mini|-nano|-pro)?|o3(-pro)?|gpt-4o(-mini)?|gpt-4\.1(-mini)?)\b" .
```

The pattern over-matches on purpose. It also flags newer names such as gpt-5.1, which has its own shutdown date of April 1, 2027. Review each hit against the table above.

Your usage data is the second check. Look at requests by model in your OpenAI usage data or your trace logs. A name that shows traffic there but not in the code search lives in a tool or a vendor product.

Then move every name you find into one place, such as `LLM_MODEL_DEFAULT=gpt-6.2-sol` in config, so the next migration is a one-line change.

## Step 2: What replaces each model?

Start with the replacement OpenAI names for each retired model, then test it.

**Replacement map with new prices.** OpenAI's named replacements. Standard prices per 1M tokens: input / cached input / output.

| Old model | Shuts off | Replacement | New price (per 1M) |
|---|---|---|---|
| gpt-5, o3 | Dec 11, 2026 | gpt-6.2-sol | $2.00 / $0.10 / $10.00 |
| gpt-5-pro, o3-pro | Dec 11, 2026 | gpt-6.2-sol, reasoning "pro" | Check pricing page |
| gpt-5-mini | Dec 11, 2026 | gpt-6.1-terra | $1.00 / $0.05 / $5.00 |
| gpt-5-nano | Dec 11, 2026 | gpt-6-luna | $0.10 / $0.01 / $0.50 |
| GPT-4o, 4o mini, 4.1, 4.1 mini | Jan 14, 2027 | gpt-6-luna | $0.10 / $0.01 / $0.50 |
| gpt-5.1, gpt-5.3-codex | Apr 1, 2027 | gpt-6.2-sol | $2.00 / $0.10 / $10.00 |
| gpt-5.4-nano | Apr 1, 2027 | gpt-6-luna | $0.10 / $0.01 / $0.50 |

*Table: **lowob** RESEARCH. Source: [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations) and [pricing](https://developers.openai.com/api/docs/pricing), checked Dec 12, 2026.*

The pro models (gpt-5-pro, o3-pro) map to gpt-6.2-sol with `reasoning.mode` set to `pro` in the Responses API. OpenAI's pricing page lists no separate rate for that mode, so measure its token use before you budget for it.

Be careful with one mapping. GPT-4o and GPT-4.1 both go to gpt-6-luna, which costs a tenth of gpt-6.1-terra's price and a twentieth of gpt-6.2-sol's on both input and output. A named replacement is OpenAI's default suggestion. It doesn't promise equal quality on your tasks, which is what step 3 tests. If luna falls short, gpt-6.1-terra is the next tier up.

## Step 3: How do you know the new model is good enough?

Rerun your evals. An eval is a fixed set of real inputs with known good outputs, scored the same way every time. Run the old model and the new one side by side on the same set while the old one still accepts requests.

Watch for four things: accuracy on your own cases, output format (JSON that parses, fields in the right place), refusals on inputs that used to pass, and latency. Format breaks are the failure most likely to go unnoticed, because downstream code expects a shape and nothing in the model's reply says the shape changed.

Set the pass rule before you run anything. A workable one is that the new model matches or beats the old score on accuracy, produces zero format failures and stays inside your latency limit. If the cheapest replacement misses the rule, test the next tier up before you rewrite prompts.

If the old model is already shut down, compare against stored outputs from your logs. Tracing pays off here, because your logs are the before picture. The [OpenTelemetry setup guide for AI agents](/research/opentelemetry-for-ai-agents-setup-guide/) shows how to record it, and [What is model drift?](/research/what-is-model-drift/) explains why outputs shift even when the name stays the same.

Check one more dependency. OpenAI shut down its hosted Evals product on November 30, 2026. If your eval set lived there, it now has to run from your own code or another tool.

## Step 4: What will the new model cost?

Work out the new price from token counts and set the old invoice aside. A **lowob** worked example takes a workload of 100 million input tokens and 20 million output tokens a month, with no caching.

- On gpt-6.2-sol: $200 input + $200 output = $400 a month.
- On gpt-6.1-terra: $100 + $100 = $200 a month.
- On gpt-6-luna: $10 + $10 = $20 a month.

Then apply the discounts that fit. The Batch API is 50% below standard prices for work that can wait, which takes the gpt-6.2-sol example from $400 to $200. Eligible background requests run 30% below standard with a two-hour completion window and 40% below with eight hours. Cached input on gpt-6.2-sol is $0.10 per million, a twentieth of the normal input price ([OpenAI](https://developers.openai.com/api/docs/pricing)).

Newer models can also use more or fewer tokens for the same task, especially reasoning models. Measure token counts in your eval run instead of assuming they match, then multiply by the prices above. For how per-token prices turn into plan credits and overage bills, see [AI credits explained](/research/ai-credits-explained/).

## Steps 5 and 6: How do you roll out without an outage?

Put the switch behind a feature flag, a setting that sends a share of traffic to the new model without a deploy. Start at 5 to 10% of traffic. Watch error rates, format failures and user complaints for a few days. Widen when the new model's numbers match the old model's on the same traffic, and stop and roll back when they don't.

Keep a rollback, meaning a single switch back to a model that still runs. After a shutdown the old model can't be that model, so your rollback is the second-best replacement, tested in step 3.

If the old model is already shut down, there is no traffic to split. Ship the replacement that passed step 3 in full, keep the second-best one configured as the fallback, and watch the same three signals.

![Six-step migration checklist in two rows of three: find names, map, rerun evals, price it, flag rollout, keep rollback](/assets/research/batch-a/how-to-migrate-off-a-deprecated-ai-model-2.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** analysis.*

## When does an AI gateway pay for itself?

A gateway is a layer between your app and the model vendors. Your code calls the gateway, and the gateway holds the model names, keys, fallbacks and logs, so when a model retires you change it there once.

### How does an LLM gateway model fallback work?

A fallback is an ordered list of models for one route. If the first model returns an error or times out, the gateway retries the same request on the next model in the list. During a migration that does two jobs. It's the rollback from step 6, already wired, and if a shutdown date catches a route you missed, the request moves to the next model instead of failing. Test the fallback model in step 3 like any other replacement, because it will answer real users.

### Swapping a model without a full vendor migration

Many gateways accept requests in one common format and translate them for each vendor. That lets you send a slice of traffic to a cheaper model, or to another vendor's model, by changing a route instead of rewriting the integration. Contracts, keys and billing with your current vendor stay in place.

### What gateways charge

Fee models differ. As of December 12, 2026:

- **OpenRouter** charges a platform fee on credit purchases: 5.5% on the Standard plan and 8% on Business ([OpenRouter](https://openrouter.ai/pricing)).
- **Cloudflare AI Gateway** offers its core features (analytics, caching and rate limiting) free on all plans, with a 5% fee on credits bought through Unified Billing ([Cloudflare](https://developers.cloudflare.com/ai-gateway/reference/pricing/)).
- **Vercel AI Gateway** adds no markup or platform fee on tokens, including when you bring your own keys. Optional add-ons and payment processing fees are charged separately ([Vercel](https://vercel.com/docs/ai-gateway/pricing)).
- **LiteLLM** is open source and free to self-host. You pay in your own time to run it.
- **Portkey's** gateway became the base of Palo Alto Networks' Prisma AIRS AI Gateway after an acquisition completed May 29, 2026; its MIT-licensed core is still public.

Third-party comparisons cover more options ([Rework](https://resources.rework.com/tools/ai-data-infra/best-llm-gateways-2026), [Hackceleration](https://hackceleration.com/labs/best/ai-gateway), [Vercel](https://vercel.com/i/best-ai-gateways)).

At $2,000 a month in model spend, a 5.5% fee is $110 a month and a 5% fee is $100. A free or self-hosted gateway costs setup and upkeep time only. Compare that with one emergency migration: a day of engineering plus an outage. On those numbers a gateway pays for itself the first time a model retires.

**Pick a gateway when** you call more than one model or vendor, or model names live in more than a handful of services. **Pick one config file when** a single app calls a single vendor. It gives you the one-line change without another system to run.

## What we'd do

1. Search code, configs, env vars and every no-code tool for the names OpenAI shut down on December 11, 2026. Fix anything that is failing first.
2. Record fine-tuning job and file IDs and download the files you need. OpenAI's end date for the self-serve fine-tuning API and dashboard is December 15, 2026. After that date, `GET /v1/models` is the way to list your fine-tuned models.
3. Run evals for GPT-4o and GPT-4.1 workloads on gpt-6-luna and gpt-6.1-terra, and pick on results plus cost. Their shutdown date is January 14, 2027.
4. Move all model names into one config or a gateway.
5. Put a monthly check of the deprecations page on the calendar. For the models in the table above, OpenAI gave three to six months' notice.

## Common questions

### What happens when you call a deprecated OpenAI model after shutdown?

The request fails. OpenAI says a shut-down model no longer accepts requests through the standard API, and its deprecations page doesn't describe any automatic redirect to the replacement.

### Which OpenAI models were deprecated or shut down in December 2026?

gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3 and o3-pro shut down on December 11, 2026. Three image models (gpt-image-1-mini, gpt-image-1.5 and chatgpt-image-latest) shut down on December 1, 2026. Self-serve fine-tuning has an end date of December 15, 2026. On December 1, 2026, OpenAI also announced a June 1, 2027 shutdown for gpt-realtime-2 and gpt-live-1.

### What replaces GPT-4o when it shuts down in January 2027?

OpenAI names gpt-6-luna as the replacement for GPT-4o snapshots, GPT-4o mini, GPT-4.1 and GPT-4.1 mini. The shutdown date is January 14, 2027. If gpt-6-luna doesn't pass your evals, gpt-6.1-terra is the next tier up.

### What replaces gpt-5 and o3?

gpt-6.2-sol, at $2.00 input and $10.00 output per million tokens. gpt-5-mini maps to gpt-6.1-terra and gpt-5-nano to gpt-6-luna. gpt-5-pro and o3-pro map to gpt-6.2-sol with the pro reasoning mode.

### Do fine-tuned models stop working on December 15?

No. Self-serve fine-tuning jobs end on December 15, 2026, but existing fine-tuned models keep serving inference until their base model shuts down.

### How long does a model migration take?

With names in one config and an eval set ready, often a day or two of testing. Without them, the search alone can take longer than the fix.

### Can I swap models without a full vendor migration?

Yes. Keep model names in one config, or route calls through a gateway, and a swap becomes a routing change. Run your evals on the new model before you move traffic.

### Do I need a gateway to swap models?

No. One config file with all model names does most of the job. A gateway adds fallbacks, logs and multi-vendor routing in one place.

## Next move

If you want help finding every model dependency and building the eval set, [Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batcha-ba-n06). To see where a gateway fits in your tools, try the free [stack builder](/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](/contact/?offer=review&source=batcha-ba-n06).

## Related research

- [What is model drift?](/research/what-is-model-drift/)
- [OpenTelemetry for AI agents: setup guide](/research/opentelemetry-for-ai-agents-setup-guide/)
- [Top 5 LLM observability and evaluation platforms](/research/top-5-llm-observability-and-evaluation-platforms/)
- [LLM observability pricing compared](/research/llm-observability-pricing-compared/)
- [AI credits explained](/research/ai-credits-explained/)
- [Why AI agent projects fail](/research/why-ai-agent-projects-fail/)

## Sources

- [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [OpenRouter pricing](https://openrouter.ai/pricing)
- [Cloudflare AI Gateway pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/)
- [Vercel AI Gateway pricing](https://vercel.com/docs/ai-gateway/pricing)
- [Rework: Best LLM gateways 2026 (third party)](https://resources.rework.com/tools/ai-data-infra/best-llm-gateways-2026)
- [Hackceleration: Best AI gateway (third party)](https://hackceleration.com/labs/best/ai-gateway)
- [Vercel: Best AI gateways (published by a gateway vendor)](https://vercel.com/i/best-ai-gateways)

*Last checked December 12, 2026. Written by Chris Wells, **lowob**.*
