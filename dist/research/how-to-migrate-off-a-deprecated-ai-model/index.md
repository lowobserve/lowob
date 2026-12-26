# How to migrate off a deprecated AI model without breaking production

Source: https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-12
Updated: 2026-12-23
Function: Strategy

> Summary: OpenAI shutdown dates: gpt-5 and o3 on Dec 11, 2026; GPT-4o and GPT-4.1 on Jan 14, 2027. Find each model name, rerun evals, reprice, roll out by flag.

**To migrate off a deprecated AI model, find every place the old model name appears, map each one to the vendor's named replacement, rerun your evals, reprice the workload, then roll out behind a feature flag with a way back. OpenAI shut down gpt-5, o3 and four other models on December 11, 2026, and its shutdown date for GPT-4o and GPT-4.1 is January 14, 2027. A shut-down model no longer accepts API requests, and OpenAI's deprecations page lists no automatic redirect.**

**IN SHORT:** A deprecated model is one the vendor has scheduled for shutdown, and from the shutdown date, calls using its name usually fail. The fix is mostly bookkeeping, where you need to know where model names live, test the replacement on your own cases and switch gradually. If your team keeps model names in one config or behind a gateway, you change one line and spend your time on testing, but teams with names scattered through code and no-code tools find out from their error logs.

## Key facts

| Fact | Detail |
| --- | --- |
| Shut down December 11, 2026 | gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3, o3-pro ([OpenAI](https://developers.openai.com/api/docs/deprecations)) |
| Self-serve fine-tuning | Ended December 15, 2026: no new jobs, the /v1/fine_tuning/jobs endpoints return an error, and the dashboard tab is gone ([OpenAI](https://developers.openai.com/api/docs/deprecations)) |
| Next major shutdown | gpt-4o and its snapshots, GPT-4o mini, GPT-4.1 and GPT-4.1 mini on January 14, 2027, replaced by gpt-6-luna ([OpenAI](https://developers.openai.com/api/docs/deprecations)) |
| gpt-6.2-sol price | $2.00 input, $0.10 cached input, $10.00 output per 1M tokens, higher above 272K input tokens ([OpenAI](https://developers.openai.com/api/docs/pricing)) |
| gpt-6.1-terra price | $1.00 / $0.05 / $5.00 per 1M tokens ([OpenAI](https://developers.openai.com/api/docs/pricing)) |
| gpt-6-luna price | $0.10 / $0.01 / $0.50 per 1M tokens ([OpenAI](https://developers.openai.com/api/docs/pricing)) |
| Batch API | 50% below standard prices ([OpenAI](https://developers.openai.com/api/docs/pricing)) |

Prices are as of December 23, 2026.

## What did OpenAI shut down in December 2026, and what is next?

On December 11, 2026, OpenAI shut down gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3 and o3-pro, including their dated snapshots ([OpenAI](https://developers.openai.com/api/docs/deprecations)). It gave six months' notice, on June 11, 2026, and anything in your stack that still calls one of those names has been failing since the shutdown.

Self-serve fine-tuning ended on December 15, 2026. OpenAI accepts no new jobs, the Fine-tuning tab is gone from the dashboard, and the job endpoints return an error, so past jobs, events and checkpoints can no longer be looked up ([OpenAI](https://developers.openai.com/api/docs/deprecations)). If you saved your file IDs, you can still use them to download the files you're permitted to keep. Fine-tuned models keep working for inference until their base model shuts down, and `GET /v1/models` still lists them. A fine-tune built on GPT-4o runs until January 14, 2027.

![OpenAI shut off gpt-5 and o3, and GPT-4o follows on January 14. Timeline of OpenAI shutdowns from December 11, 2026 to June 1, 2027](https://lowob.com/assets/research/batch-a/how-to-migrate-off-a-deprecated-ai-model-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations), checked Dec 12, 2026.*

The rest of the published calendar, by shutdown date:

| Shutdown date | What shuts down | OpenAI's named replacement |
| --- | --- | --- |
| January 6, 2027 | tts-1, tts-1-hd, gpt-4o-mini-tts | gpt-realtime-2.1-mini (Realtime API only; it won't run on /v1/audio/speech, so this is a code change) |
| January 14, 2027 | gpt-4o and its snapshots, GPT-4o mini, GPT-4.1, GPT-4.1 mini | gpt-6-luna |
| January 20, 2027 | Older realtime and audio models | gpt-realtime-2.1, gpt-realtime-2.1-mini, gpt-audio-1.5 |
| February 10, 2027 | gpt-image-2 snapshots | gpt-image-2.6-sunburst or gpt-image-2.6-flare |
| February 26, 2027 | whisper-1 and the gpt-4o transcription models | gpt-live-transcribe or gpt-transcribe |
| April 1, 2027 | gpt-5.1, gpt-5.3-codex, gpt-5.4-nano | gpt-6.2-sol (gpt-5.4-nano: gpt-6-luna) |
| June 1, 2027 | gpt-realtime-2, gpt-live-1 | gpt-realtime-2.1, gpt-live-1.1 |

Two narrower dates aren't in the table. On January 11, 2027, GPT-5.2, GPT-5.4 and GPT-5.4 mini stop accepting the fast and priority service tiers for projects with EU data residency, and on February 1, 2027, gpt-5.5-cyber-preview shuts down. Earlier in 2026 OpenAI also shut down the Assistants API (August 26), the /v1/prompts, Evals and Agent Builder products (November 30) and three image models, gpt-image-1-mini, gpt-image-1.5 and chatgpt-image-latest (December 1). The page changes often, so treat this table as a snapshot from December 23, 2026 and read [the deprecations page](https://developers.openai.com/api/docs/deprecations) for the current list.

**If you use other vendors too,** the same steps apply, but what happens on the day can be different. Anthropic retires Claude Opus 4.5 on January 22, 2027 and names Claude Opus 5.6 as the replacement. Google retired Gemini 4 Argon on the Gemini API on December 15, 2026, and requests there now go to Gemini 4 Carbon at $4 input and $20 output per 1M tokens instead of failing, so your bill is the thing to check. Inception's Mercury API stops on December 28, 2026 and Mistral's Codestral 25.08 on December 31, and neither vendor names a replacement, so you'd be picking one yourself. The [AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) has the full list.

To work out when to start, count back two weeks from the date, which is how long the [model retirement playbook](https://lowob.com/research/model-retirement-playbook/) takes from inventory to a watched rollout. That makes December 31, 2026 the latest day to start on GPT-4o and GPT-4.1, and January 8, 2027 for Opus 4.5. If you've already missed it, test your busiest feature first and move the rest once that one holds up.

## Step 1: Where do model names hide?

A code search won't catch every place a model name can hide, so check all of these:

- **Code.** Search the repo for every old name.
- **Config files and environment variables.** A model name in an `.env` file or a deploy setting is still a hard-coded name.
- **No-code and low-code tools.** Automation platforms, chatbot builders and spreadsheet add-ons often store a model pick in a dropdown. A code search won't find it.
- **Prompts and eval sets.** Some prompts mention the model by name, and some eval configs pin the model they compare against.
- **Fine-tuned models.** A fine-tuned model's ID includes its base model's name, and it stops working when that base model shuts down.
- **Vendor products built on OpenAI.** Ask your vendors which model they call and when they will switch.

A quick first pass on a codebase:

```
grep -rnE "\b(gpt-5(-mini|-nano|-pro)?|o3(-pro)?|gpt-4o(-mini)?|gpt-4\.1(-mini)?)\b" .
```

The pattern over-matches on purpose, so it also flags newer names such as gpt-5.1, which has its own shutdown date of April 1, 2027. Review each hit against the table above.

Your usage data is the second check, so look at requests by model in your OpenAI usage data or your trace logs. If a name shows traffic there but didn't turn up in the code search, it lives in a tool or a vendor product.

Then move every name you find into one place, such as `LLM_MODEL_DEFAULT=gpt-6.2-sol` in config, so the next migration is a one-line change.

## Step 2: What replaces each model?

Start with the replacement OpenAI names for each retired model, then test it.

**Replacement map with new prices.** OpenAI's named replacements. Standard prices per 1M tokens: input / cached input / output.

| Old model | Shuts off | Replacement | New price (per 1M) |
| --- | --- | --- | --- |
| gpt-5, o3 | Dec 11, 2026 | gpt-6.2-sol | $2.00 / $0.10 / $10.00 |
| gpt-5-pro, o3-pro | Dec 11, 2026 | gpt-6.2-sol, reasoning "pro" | Check pricing page |
| gpt-5-mini | Dec 11, 2026 | gpt-6.1-terra | $1.00 / $0.05 / $5.00 |
| gpt-5-nano | Dec 11, 2026 | gpt-6-luna | $0.10 / $0.01 / $0.50 |
| GPT-4o, 4o mini, 4.1, 4.1 mini | Jan 14, 2027 | gpt-6-luna | $0.10 / $0.01 / $0.50 |
| gpt-5.1, gpt-5.3-codex | Apr 1, 2027 | gpt-6.2-sol | $2.00 / $0.10 / $10.00 |
| gpt-5.4-nano | Apr 1, 2027 | gpt-6-luna | $0.10 / $0.01 / $0.50 |

Table: **lowob** RESEARCH. Source: [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations) and [pricing](https://developers.openai.com/api/docs/pricing), checked Dec 23, 2026.

The pro models (gpt-5-pro, o3-pro) map to gpt-6.2-sol with `reasoning.mode` set to `pro` in the Responses API. OpenAI's pricing page lists no separate rate for that mode, so measure its token use before you budget for it.

Be careful with one mapping. GPT-4o and GPT-4.1 both go to gpt-6-luna, which costs a tenth of gpt-6.1-terra's price and a twentieth of gpt-6.2-sol's on both input and output. A named replacement is OpenAI's default suggestion and doesn't promise equal quality on your tasks, which is what step 3 tests. If luna falls short, gpt-6.1-terra is the next tier up.

## Step 3: How do you know the new model is good enough?

Rerun your evals, which are a fixed set of real inputs with known good outputs, scored the same way every time. Run the old model and the new one side by side on the same set while the old one still accepts requests.

Watch for four things: accuracy on your own cases, output format (JSON that parses, fields in the right place), refusals on inputs that used to pass, and latency. Format breaks are the failure most likely to go unnoticed, because downstream code expects a shape and nothing in the model's reply says the shape changed.

Set the pass rule before you run anything. A workable one is that the new model matches or beats the old score on accuracy, produces zero format failures and stays inside your latency limit, and if the cheapest replacement misses it, test the next tier up before you rewrite prompts.

If the old model is already shut down, compare against stored outputs from your logs. Tracing pays off here, because your logs are the before picture. The [OpenTelemetry setup guide for AI agents](https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/) shows how to record it, and [What is model drift?](https://lowob.com/research/what-is-model-drift/) explains why outputs shift even when the name stays the same.

There's one more dependency to check. OpenAI shut down its hosted Evals product on November 30, 2026, so if your eval set lived there, it now has to run from your own code or another tool. OpenAI's deprecations page names Promptfoo as the replacement.

## Step 4: What will the new model cost?

Work out the new price from token counts and set the old invoice aside. Here's a **lowob** worked example, for a workload of 100 million input tokens and 20 million output tokens a month with no caching.

- On gpt-6.2-sol: $200 input + $200 output = $400 a month.
- On gpt-6.1-terra: $100 + $100 = $200 a month.
- On gpt-6-luna: $10 + $10 = $20 a month.

Then apply the discounts that fit. The Batch API is 50% below standard prices for work that can wait, which takes the gpt-6.2-sol example from $400 to $200. Eligible background requests run 30% below standard with a two-hour completion window and 40% below with eight hours. Cached input on gpt-6.2-sol is $0.10 per million, a twentieth of the normal input price ([OpenAI](https://developers.openai.com/api/docs/pricing)).

Newer models can also use more or fewer tokens for the same task, especially reasoning models. Measure token counts in your eval run instead of assuming they match, then multiply by the prices above. For how per-token prices turn into plan credits and overage bills, see [AI credits explained](https://lowob.com/research/ai-credits-explained/).

## Steps 5 and 6: How do you roll out without an outage?

Put the switch behind a feature flag, which is a setting that sends a share of traffic to the new model without a deploy. Start at 5 to 10% of traffic and watch error rates, format failures and user complaints for a few days. Widen when the new model's numbers match the old model's on the same traffic, and stop and roll back when they don't.

Keep a rollback, meaning a single switch back to a model that still runs. After a shutdown the old model can't be that model, so your rollback is the second-best replacement you tested in step 3.

If the old model is already shut down, there is no traffic to split. Ship the replacement that passed step 3 in full, keep the second-best one configured as the fallback, and watch the same three signals.

![Six-step migration checklist in two rows of three: find names, map, rerun evals, price it, flag rollout, keep rollback](https://lowob.com/assets/research/batch-a/how-to-migrate-off-a-deprecated-ai-model-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *analysis.*

## When does an AI gateway pay for itself?

An AI gateway pays for itself when one emergency migration would cost you more than its fees, which come to about $1,320 a year on $2,000 a month in model spend at a 5.5% fee. A gateway is a layer between your app and the model vendors. Your code calls the gateway, and the gateway holds the model names, keys, fallbacks and logs, so when a model retires you change it there once.

### How does an LLM gateway model fallback work?

A fallback is an ordered list of models for one route, so if the first model returns an error or times out, the gateway retries the same request on the next model in the list. During a migration that does two jobs. It's the rollback from step 6, already wired, and if a shutdown date catches a route you missed, the request moves to the next model instead of failing. Test the fallback model in step 3 like any other replacement, because it will answer real users.

### Swapping a model without a full vendor migration

Many gateways accept requests in one common format and translate them for each vendor. That lets you send a slice of traffic to a cheaper model, or to another vendor's model, by changing a route instead of rewriting the integration. Contracts, keys and billing with your current vendor stay in place.

### What gateways charge

Gateways don't all charge the same way. Here's where they stood as of December 12, 2026:

- **OpenRouter** charges a platform fee on credit purchases: 5.5% on the Standard plan and 8% on Business ([OpenRouter](https://openrouter.ai/pricing)).
- **Cloudflare AI Gateway** offers its core features (analytics, caching and rate limiting) free on all plans, with a 5% fee on credits bought through Unified Billing ([Cloudflare](https://developers.cloudflare.com/ai-gateway/reference/pricing/)).
- **Vercel AI Gateway** adds no markup or platform fee on tokens, including when you bring your own keys. Optional add-ons and payment processing fees are charged separately ([Vercel](https://vercel.com/docs/ai-gateway/pricing)).
- **LiteLLM** is open source and free to self-host. You pay in your own time to run it.
- **Portkey's** gateway became the base of Palo Alto Networks' Prisma AIRS AI Gateway after an acquisition completed May 29, 2026; its MIT-licensed core is still public.

Third-party comparisons cover more options ([Rework](https://resources.rework.com/tools/ai-data-infra/best-llm-gateways-2026), [Hackceleration](https://hackceleration.com/labs/best/ai-gateway), [Vercel](https://vercel.com/i/best-ai-gateways)).

At $2,000 a month in model spend, a 5.5% fee is $110 a month, or $1,320 a year, and a 5% fee is $100 a month, or $1,200 a year. A free or self-hosted gateway only costs you setup and upkeep time. Compare that with what one emergency migration would cost you, meaning the engineering time plus whatever an outage costs your business. If that comes to more than a year of fees, the gateway pays for itself the first time a model retires, and if it doesn't, one config file is probably enough.

**Pick a gateway when** you call more than one model or vendor, or model names live in more than a handful of services. **Pick one config file when** a single app calls a single vendor. It gives you the one-line change without another system to run.

## What lowob would do

1. Search code, configs, env vars and every no-code tool for the names OpenAI shut down on December 11, 2026. Fix anything that is failing first.
2. List any fine-tuned models you still run, since OpenAI's self-serve fine-tuning API and dashboard ended on December 15, 2026. `GET /v1/models` still shows them, and each one stops when its base model shuts down.
3. Run evals for GPT-4o and GPT-4.1 workloads on gpt-6-luna and gpt-6.1-terra, and pick on results plus cost. Their shutdown date is January 14, 2027.
4. Move all model names into one config or a gateway.
5. Put a monthly check of the deprecations page on the calendar. For the models in the table above, OpenAI gave three to six months' notice.

## Common questions

### What happens when you call a deprecated OpenAI model after shutdown?

The request fails. OpenAI says a shut-down model no longer accepts requests through the standard API, and its deprecations page doesn't describe any automatic redirect to the replacement.

### Which OpenAI models were deprecated or shut down in December 2026?

gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3 and o3-pro shut down on December 11, 2026. Three image models (gpt-image-1-mini, gpt-image-1.5 and chatgpt-image-latest) shut down on December 1, 2026, and self-serve fine-tuning ended on December 15, 2026. On December 1, 2026, OpenAI also announced a June 1, 2027 shutdown for gpt-realtime-2 and gpt-live-1.

### What replaces GPT-4o when it shuts down in January 2027?

OpenAI names gpt-6-luna as the replacement for gpt-4o and its snapshots, GPT-4o mini, GPT-4.1 and GPT-4.1 mini. The shutdown date is January 14, 2027. If gpt-6-luna doesn't pass your evals, gpt-6.1-terra is the next tier up.

### What replaces gpt-5 and o3?

gpt-6.2-sol, at $2.00 input and $10.00 output per million tokens. gpt-5-mini maps to gpt-6.1-terra and gpt-5-nano to gpt-6-luna. gpt-5-pro and o3-pro map to gpt-6.2-sol with the pro reasoning mode.

### Do fine-tuned models stop working on December 15?

No. Self-serve fine-tuning jobs ended on December 15, 2026, but existing fine-tuned models keep serving inference until their base model shuts down.

### How long does a model migration take?

If your model names are in one config and an eval set is ready, it's often a day or two of testing. Without them, the search alone can take longer than the fix.

### Can I swap models without a full vendor migration?

Yes. Keep model names in one config, or route calls through a gateway, and a swap becomes a routing change. Run your evals on the new model before you move traffic.

### Do I need a gateway to swap models?

No, one config file with all your model names does most of the job. A gateway adds fallbacks, logs and multi-vendor routing in one place.

## Next move

If you want help finding every model dependency and building the eval set, [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n06). To see where a gateway fits in your tools, try the free [stack builder](https://lowob.com/synapse/stack/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n06)

Building a tool that belongs here? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

## Sources

- [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [OpenRouter pricing](https://openrouter.ai/pricing)
- [Cloudflare AI Gateway pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/)
- [Vercel AI Gateway pricing](https://vercel.com/docs/ai-gateway/pricing)
- [Rework: Best LLM gateways 2026 (third party)](https://resources.rework.com/tools/ai-data-infra/best-llm-gateways-2026)
- [Hackceleration: Best AI gateway (third party)](https://hackceleration.com/labs/best/ai-gateway)
- [Vercel: Best AI gateways (published by a gateway vendor)](https://vercel.com/i/best-ai-gateways)

OpenAI shutdown dates and prices last checked December 23, 2026. Gateway prices last checked December 12, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to migrate off a deprecated AI model without breaking production. **lowob**. Published December 12, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/)

BibTeX

```
@online{lowob2026howtomigrateoffadeprecatedaimodel,
  author  = {{lowob RESEARCH}},
  title   = {How to migrate off a deprecated AI model without breaking production},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the next Anthropic, Google, Inception and Mistral retirements, and the latest day to start each big migration.
- December 23, 2026: Rechecked OpenAI's shutdown dates and prices, updated the fine-tuning section now that it has ended, and added two January and February 2027 dates.
- Dec 12, 2026: First published.
