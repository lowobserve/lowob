---
id: "BC-08"
title: "AI Inference Cost: Price per Token by Model (Dec 2026)"
slug: "what-is-ai-inference-cost"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "rebuild"
datePublished: "2026-09-16"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/what-is-ai-inference-cost/"
primary_section: "Revenue"
search_query: "ai inference cost"
secondary_queries: ["ai inference cost per token", "ai inference pricing", "inference cost", "ai inference costs", "cost of ai inference", "inference cost per token", "cheap inference"]
seo_title: "AI Inference Cost per Token by Model (Dec 2026)"
meta_description: "AI inference costs $0.10 to $8 per 1M input tokens and $0.50 to $40 per 1M output tokens as of December 13, 2026. Compare 15 models and price a real task."
aeo_question: "How much does AI inference cost per token?"
ai_summary: "AI inference cost is what you pay each time a model reads a prompt and writes an answer, billed per million tokens. On December 13, 2026, list prices at Anthropic, OpenAI and Google run from $0.10 input and $0.50 output (Claude Haiku 5.5, gpt-6-luna) to $8 input and $40 output (Claude Fable 5.2, gpt-6.3-astra). Output costs 5 to 6 times input. Batch takes 50% off, and cache reads cost 2.5% to 10% of input on current Claude models. Budget on cost per finished task, because agents use far more tokens per task than chat."
social_description: "One million output tokens costs $0.50 on the cheapest current models and $40 on the top tier. Here is the December 2026 price table, four worked tasks, and what cuts the bill."
visual_alt: "Output list prices run from $0.50 to $40 per 1M tokens. Bar chart of 15 models, December 13, 2026: Claude Fable 5.2 and gpt-6.3-astra $40, Opus 5.5 and Gemini 4 Carbon $20, down to Claude Haiku 5.5 and gpt-6-luna $0.50."
robots: "index,follow"
language: "en-US"
reading_time: "13-minute read"
pillar: "Revenue"
charts: ["/assets/research/batch-c/what-is-ai-inference-cost-1.svg", "/assets/research/batch-c/what-is-ai-inference-cost-2.svg", "/assets/research/batch-c/what-is-ai-inference-cost-3.svg"]
related_services: ["lowob SYNAPSE"]
cta_source: "batchc-bc-08"
---

# AI inference cost: price per token by model, and what a real task costs

*By [Chris Wells](https://lowob.com/about/#chris) · Published September 16, 2026 · Updated December 13, 2026 · 13-minute read · Revenue*

<section id="answer">

**AI inference cost is what you pay each time a model reads a prompt and writes an answer, billed per million tokens. On December 13, 2026, list prices at Anthropic, OpenAI and Google run from $0.10 input and $0.50 output per million tokens (Claude Haiku 5.5 and gpt-6-luna) to $8 input and $40 output (Claude Fable 5.2 and gpt-6.3-astra). The number to budget on is cost per finished task: tokens per step, times steps, divided by the share of runs that succeed.**

</section>

**IN SHORT:** The price of GPT-3.5-level performance fell more than 280-fold from November 2022 to October 2024, per Stanford, but agents read and write far more tokens per task than chat does, so bills rise anyway. Price your real tasks, put routine steps on small models, cache the context you send again and again, batch whatever can wait, and track cost per useful result.

## How much does AI inference cost per 1M tokens?

These are list prices from each provider's own pricing page, standard tier, US dollars per million tokens, checked December 13, 2026. A **token** is the unit a model reads and writes, a chunk of text that is often part of a word ([what a token is](/research/what-is-a-token-in-ai/)). **Input** is everything you send. **Output** is everything the model writes back. A **cached input** read is a repeated prompt prefix the provider has stored and bills at a lower rate.

| Provider | Model | Input | Cached input (read) | Output | Notes |
|---|---|---|---|---|---|
| Anthropic | Claude Fable 5.2 | $8.00 | $0.20 | $40.00 | Mythos 5.2 is the same price ([Anthropic](https://platform.claude.com/docs/en/about-claude/pricing)) |
| OpenAI | gpt-6.3-astra | $8.00 | $0.40 | $40.00 | Top of OpenAI's Standard table ([OpenAI](https://developers.openai.com/api/docs/pricing)) |
| Anthropic | Claude Opus 5.5 | $4.00 | $0.20 | $20.00 | |
| Google | Gemini 4 Carbon | $4.00 | $0.20 | $20.00 | Implicit caching only ([Google](https://aistudio.google.com/docs/pricing)) |
| Google | Gemini 4 Neon | $3.00 | $0.15 | $15.00 | |
| Anthropic | Claude Sonnet 5.5 | $2.00 | $0.10 | $10.00 | |
| OpenAI | gpt-6.2-sol | $2.00 | $0.10 | $10.00 | |
| Google | Gemini 3.1 Pro Preview | $2.00 | $0.20 | $12.00 | Prompts up to 200,000 tokens; $4 input and $18 output above |
| Google | Gemini 4 Hydrogen | $1.50 | $0.075 | $7.50 | |
| OpenAI | gpt-6.1-terra | $1.00 | $0.05 | $5.00 | |
| Anthropic | Claude Haiku 4.5 | $1.00 | $0.10 | $5.00 | Previous small model, for comparison |
| Google | Gemini 3.8 Flash | $0.75 | $0.075 | $3.75 | Through December 31, 2026; $1.50, $0.15 and $7.50 from January 1, 2027 |
| Google | Gemini 3.1 Flash-Lite | $0.25 | $0.025 | $1.50 | Text, image and video input |
| Anthropic | Claude Haiku 5.5 | $0.10 | $0.01 | $0.50 | Prompts up to 100,000 tokens; $0.50 input and $2.50 output above |
| OpenAI | gpt-6-luna | $0.10 | $0.01 | $0.50 | |

Want your own number? The free [AI pricing calculator](/research/ai-pricing-calculator/) works out cost per task and gross margin, and the [AI meter budget planner](/research/ai-meter-budget-planner/) turns usage into a monthly cap.

![Output list prices run from $0.50 to $40 per 1M tokens. Bar chart of standard output prices for 15 models on December 13, 2026, from $40 for Claude Fable 5.2 and gpt-6.3-astra down to $0.50 for Claude Haiku 5.5 and gpt-6-luna.](/assets/research/batch-c/what-is-ai-inference-cost-1.svg)
*Chart: **lowob** RESEARCH. Source: Anthropic, OpenAI and Google API pricing pages, checked Dec 13, 2026*

The spread between the top and bottom rows is 80 times on both input ($8 against $0.10) and output ($40 against $0.50). In **lowob**'s view most production work doesn't need the top row, and the table makes that cheap to test.

Two notes on the table. OpenAI's Standard table now lists gpt-6.3-astra at the top; gpt-6.2-astra still appears in its Ultrafast and background lists, but this page could not confirm it is still sold at Standard tier. Google's page shows Gemini 4 Carbon at $4 and $20 and no longer shows its earlier price; **lowob** NEWSDESK covered [the Gemini 4 Carbon price change](/news/gemini-carbon-price-doubles-amazon-ergo/), and every December move is in [what changed in AI pricing in December 2026](/research/ai-pricing-changes-december-2026/).

## Key facts

| Fact | Detail (checked December 13, 2026) |
|---|---|
| Cheapest current models priced here | Claude Haiku 5.5 and gpt-6-luna, both $0.10 input and $0.50 output per 1M tokens (Haiku 5.5 on prompts up to 100,000 tokens) |
| Mid-tier price point | $2 input, $10 output (Claude Sonnet 5.5, gpt-6.2-sol) |
| Top-tier price point | $8 input, $40 output (Claude Fable 5.2 and Mythos 5.2, gpt-6.3-astra) |
| Output vs input | 5 times input on every Anthropic and OpenAI model listed and on the Gemini 4 models and 3.8 Flash; 6 times on Gemini 3.1 Pro Preview and Flash-Lite |
| Batch discount | 50% off input and output at Anthropic, Google and OpenAI |
| Cache reads | 2.5% to 10% of the input price on current Claude models ([Anthropic](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Long-run price trend | GPT-3.5-level performance fell from $20 to $0.07 per 1M tokens, November 2022 to October 2024 ([Stanford HAI](https://hai.stanford.edu/news/ai-index-2025-state-of-ai-in-10-charts)) |
| Agent token use | About 4 times chat; multi-agent systems about 15 times ([Anthropic, June 13, 2025](https://www.anthropic.com/engineering/multi-agent-research-system)) |

## What is AI inference cost?

Inference is the model doing work: reading your prompt and writing an answer. Training is building the model, which the developer pays for. Inference is paid on every call by whoever runs it, which is why it's the line on an AI budget that grows with success.

For API models, the meter is tokens. You pay one rate per million tokens read and a higher rate per million written. Everything else on the bill (caching, tools, tiers, regions) adjusts one of those two rates or adds a fee on top. A subscription product such as a chat seat hides this meter from you; the vendor pays it underneath. The credit version of the same problem is covered in [AI credits explained](/research/ai-credits-explained/).

This page is for teams paying API bills directly or through a gateway. If you only buy seats, the table still tells you what your vendor pays, which helps in a renewal conversation, but your contract is the price that matters.

## What makes up an inference bill?

Seven parts, and two of them (input and output) do most of the damage. Each row below is what the provider's page states, checked December 13, 2026.

| Component | What drives it | Provider detail |
|---|---|---|
| Input tokens | Instructions, documents, chat history, tool definitions | Charged on every call, including every re-read of the same context |
| Output tokens | Answer length | 5 times input on Anthropic's and OpenAI's current models; 5 to 6 times on Google's |
| Reasoning (thinking) tokens | The model working before it answers | Google states its output prices include thinking tokens ([Google](https://aistudio.google.com/docs/pricing)) |
| Cached input | A repeated prompt prefix | Anthropic cache reads are 0.025 times input on Fable and Mythos 5.2 and 5.1, 0.05 times on Opus 5.5 and Sonnet 5.5, 0.1 times on all other models |
| Tool overhead | Tool definitions and server tools | Anthropic adds a 286-token tool system prompt on Opus, Sonnet and Haiku 5.5 with automatic tool choice (406 on Haiku 5.5 when a tool is forced); web search is $10 per 1,000 searches plus tokens at Anthropic and $10 per 1,000 calls at OpenAI |
| Processing tier | How fast you need the answer | Batch is 50% off at all three. OpenAI's Fast tier (renamed from Priority on July 30, 2026) is about 2 times Standard |
| Region and residency | Where the model runs | Anthropic charges 1.1 times on all token categories for US-only inference on Claude 4.6 and later; OpenAI adds 10% for regional processing on models released on or after March 5, 2026, another 10% for FedRAMP, and 40% for Private Inference (alpha) |

A **tier** is a speed and price setting for the same model. OpenAI has the most of them. Its Ultrafast tier costs 3 times Standard on 6.2 Astra ($24 and $120) and 6.2 Sol ($6 and $30) on promotional pricing through February 28, 2027, and 6 times Standard from March 1, 2027. It also sells background requests at 30% below Standard if you can wait up to 2 hours, and 40% below for up to 8 hours ([OpenAI](https://developers.openai.com/api/docs/pricing)). Anthropic's fast mode on Fable and Mythos 5.2 is $16 input and $80 output, twice standard, and can't be combined with batch.

Two smaller costs catch people out. Failed web searches aren't billed at Anthropic, but successful ones add $10 per 1,000 on top of the tokens the results bring in. And tool overhead is per request. At 1 million requests a month on Sonnet 5.5, 286 extra tokens is 286 million input tokens, or 286 × $2 = $572 a month before the model reads a word of your prompt (illustrative volume).

## Why are output tokens more expensive than input?

Because the providers price them that way, at a fixed multiple. Every Anthropic and OpenAI model in the table charges exactly 5 times as much per output token as per input token. Google's Gemini 4 models and 3.8 Flash also sit at 5 times; Gemini 3.1 Pro Preview and Flash-Lite at 6 times. This page doesn't guess at a reason; the bill follows the multiple either way.

What matters for your bill is volume. Most business tasks read far more than they write, so input usually dominates the total even at the lower rate. In the CRM example below, Sonnet 5.5 reads 6 million tokens ($12) and writes 400,000 ($4). Input is 75% of the bill. Long answers and heavy reasoning flip that. If the model thinks for 5,000 tokens before writing a 300-token answer, and Google counts thinking as output, you're paying the output rate on 5,300 tokens.

So the practical rule has two halves. Ask for short, structured output (fields, labels, a score) when that's all the next step needs, because output is the expensive token. Then go after input, because that's usually where the volume is.

## Why do bills rise while per-token prices fall?

Unit prices have collapsed. Stanford's AI Index 2025 found the cost of GPT-3.5-level performance, defined as 64.8% on the MMLU benchmark, fell from $20 per million tokens in November 2022 to $0.07 in October 2024, via Gemini-1.5-Flash-8B. Stanford calls that "more than 280-fold" ([Stanford HAI, April 7, 2025](https://hai.stanford.edu/news/ai-index-2025-state-of-ai-in-10-charts)).

![GPT-3.5-level performance fell from $20 to $0.07 per 1M tokens. Two bars from Stanford AI Index 2025: $20.00 per million tokens in November 2022 and $0.07 in October 2024, a drop Stanford puts at more than 280-fold.](/assets/research/batch-c/what-is-ai-inference-cost-3.svg)
*Chart: **lowob** RESEARCH. Source: Stanford HAI, AI Index 2025, State of AI in 10 Charts (Apr 7, 2025)*

Epoch AI looked at six benchmarks over about three years and estimated that the price of reaching a fixed level of performance fell between 9 and 900 times a year, depending on the milestone. GPT-4-level performance on the GPQA Diamond benchmark fell about 40 times a year. Epoch adds that the fastest drops came in the most recent year and it's less clear they'll persist ([Epoch AI, March 12, 2025](https://epoch.ai/data-insights/ai-inference-price-trends)).

Usage per task has climbed faster. An agent re-reads its instructions, tool definitions (see [what function calling is](/research/what-is-function-calling/)) and history at every step, and reasoning adds tokens before each answer. Anthropic reported in June 2025 that its agents used about 4 times the tokens of chat, and its multi-agent research system about 15 times. On the BrowseComp browsing evaluation, token usage alone explained 80% of the variance in performance, and 95% together with tool calls and model choice. Its multi-agent setup, with Opus 4 leading and Sonnet 4 subagents, beat single-agent Opus 4 by 90.2% on an internal research evaluation ([Anthropic, June 13, 2025](https://www.anthropic.com/engineering/multi-agent-research-system)).

More tokens often buys better answers, which is exactly why spend grows. Gartner expects costs to climb: it predicts that by 2030 the generative AI cost per resolution in customer service will exceed $3, citing higher data center costs, vendors moving from subsidized growth to profit, and more complex, token-heavy use cases ([Gartner, January 26, 2026](https://www.gartner.com/en/newsroom/press-releases/2026-01-26-gartner-predicts-genai-cost-per-resolution-for-customer-service-will-exceed-offshore-human-agent-costs-by-2030)). That's a forecast. The list prices in this table are facts for today only. How support vendors turn that cost into a price per result is in [outcome-based pricing for AI: prices, examples and risks](/research/what-is-outcome-based-pricing-for-ai/).

## What does a real task cost? Four worked examples

All token counts below are illustrative; the prices are the December 13 list prices above. Cache-write charges and taxes are left out to keep the math readable, and each example says where that matters.

### 1. Overnight CRM enrichment

2,000 records a night, each 3,000 input tokens and 200 output tokens. That's 6 million input and 400,000 (0.4 million) output tokens a night.

| Model | Standard (per night) | Batch (per night) |
|---|---|---|
| Claude Haiku 5.5 | 6 × $0.10 + 0.4 × $0.50 = $0.80 | $0.40 |
| gpt-6-luna | 6 × $0.10 + 0.4 × $0.50 = $0.80 | $0.40 |
| Gemini 3.1 Flash-Lite | 6 × $0.25 + 0.4 × $1.50 = $2.10 | $1.05 |
| Gemini 3.8 Flash (through December 31, 2026) | 6 × $0.75 + 0.4 × $3.75 = $6.00 | $3.00 |
| gpt-6.1-terra | 6 × $1 + 0.4 × $5 = $8.00 | $4.00 |
| Gemini 4 Hydrogen, or 3.8 Flash from January 1, 2027 | 6 × $1.50 + 0.4 × $7.50 = $12.00 | $6.00 |
| Claude Sonnet 5.5 or gpt-6.2-sol | 6 × $2 + 0.4 × $10 = $16.00 | $8.00 |

![Mid-tier models cost 20 times as much for the same overnight CRM job. Illustrative cost per night for 6M input and 0.4M output tokens: $0.80 on Claude Haiku 5.5 and gpt-6-luna, up to $16.00 on Claude Sonnet 5.5 and gpt-6.2-sol; batch halves each.](/assets/research/batch-c/what-is-ai-inference-cost-2.svg)
*Chart: **lowob** RESEARCH. Source: Anthropic, OpenAI and Google pricing pages (Dec 13, 2026); **lowob** worked example*

The mid-tier models cost 20 times the small ones for the same job ($16.00 against $0.80). Over a 30-night month that's $480 against $24 at standard, or $240 against $12 on batch. If a small model gets the fields right on your real records, the larger one is buying nothing. Test the small one first, on 30 or so real records, before you decide.

### 2. Support answers with retrieved documents

10,000 conversations a month on Claude Sonnet 5.5. Each one sends 8,000 input tokens, 6,000 of which are the same system prompt and policy pack, and gets 400 output tokens back.

| Setup | Calculation | Monthly cost |
|---|---|---|
| No caching | 80M input × $2 + 4M output × $10 | $200 |
| Caching the 6,000-token prefix | 20M × $2 + 60M cached × $0.10 + 4M × $10 | $86 |

Caching cuts the bill by 57% here, because the repeated part is three quarters of the input. The ignored cost is the cache write, which on Sonnet 5.5 is $2.50 per million tokens for a five-minute cache and $4 for one hour. A write happens each time the cached prefix has expired and has to be stored again, so a busy queue pays it rarely and a quiet one pays it often.

### 3. A 20-step agent run

Each step reads 15,000 tokens of context and writes 500. That's 300,000 input and 10,000 output tokens per run, on Claude Opus 5.5.

| Setup | Cost per run | Per useful result at 50% success | At 80% success |
|---|---|---|---|
| No caching | 0.3 × $4 + 0.01 × $20 = $1.40 | $1.40 ÷ 0.5 = $2.80 | $1.40 ÷ 0.8 = $1.75 |
| 90% of input served from cache | 0.03 × $4 + 0.27 × $0.20 + 0.01 × $20 = $0.37 | $0.37 ÷ 0.5 = $0.75 | $0.37 ÷ 0.8 = $0.47 |

(The cached run is $0.374 before rounding; the per-result figures use that.) Caching cuts the run cost by about three quarters. Lifting success from 50% to 80% cuts cost per useful result by 37.5% on its own, about what you'd expect from a big negotiated discount, and no vendor has to agree to it. For agents that chain many models, the [model gateway economics spreadsheet](/research/the-model-gateway-economics-spreadsheet/) tracks cost per accepted task.

### 4. Summarizing a 150,000-token document

150,000 input and 2,000 output tokens, once. Long prompts move some models into a higher price tier.

| Model | Calculation | Cost |
|---|---|---|
| Claude Haiku 5.5 (above-100,000 tier) | 0.15 × $0.50 + 0.002 × $2.50 | About $0.08 |
| Claude Sonnet 5.5 | 0.15 × $2 + 0.002 × $10 | About $0.32 |
| Gemini 3.1 Pro Preview (up to 200,000) | 0.15 × $2 + 0.002 × $12 | About $0.32 |
| Gemini 4 Carbon | 0.15 × $4 + 0.002 × $20 | About $0.64 |

Haiku 5.5's input price rises fivefold above 100,000 tokens, and Anthropic counts cache reads and writes toward that prompt length. It's still the cheapest option in this set. Anthropic says its other Claude 4.6 and later models include the full 1 million token context at standard price, which is why Sonnet 5.5 has no long-prompt row.

## How much do caching and batch save?

Batch saves exactly half, and caching saves up to 97.5% on the cached part. They stack on different parts of the bill, so most teams should use both where the workload allows.

**Batch** means you submit jobs and get results later instead of in real time. Anthropic, Google and OpenAI all take 50% off input and output for it. Sonnet 5.5 drops to $1 and $5; Haiku 5.5 to $0.05 and $0.25 (or $0.25 and $1.25 above 100,000 tokens); OpenAI's astra, sol, terra and luna to $4 and $20, $1 and $5, $0.50 and $2.50, and $0.05 and $0.25. Overnight enrichment, classification and report generation are the obvious candidates. Chat and anything a customer is waiting on are not. OpenAI's Flex tier is the same half price, but its page says Astra, 6.2 Astra and 6.2 Sol don't support Flex.

**Prompt caching** stores a repeated prefix so later calls read it cheaply ([what prompt caching is](/research/what-is-prompt-caching/)). On Sonnet 5.5, a cache read is $0.10 per million against $2 for normal input, and a five-minute write is $2.50. Per million tokens, one write costs $0.50 more than sending the prefix normally, and each read saves $1.90. So a prefix read even once inside the cache window has paid for itself (illustrative arithmetic from Anthropic's list prices).

Google's rules differ. Gemini 3.1 Flash-Lite charges $0.025 for cached input against $0.25, plus a storage fee Google lists at $1.00 per hour. Gemini 3.1 Pro Preview's storage is $4.50 per million tokens per hour, and 3.8 Flash's goes from $0.50 to $1.00 per hour on January 1, 2027. Gemini 4 Carbon has implicit caching only, meaning Google applies it automatically. From January 12, 2027, Google's page says Gemini 4 cache writes will cost 1.25 times base input and reads 0.05 times, with a default five-minute time to live and an opt-out for writes. The cached prices in the table above already work out to 0.05 times input on the three Gemini 4 models, so on the prices shown the new line on the bill is the write charge. Google's page describes reads as dropping to 0.05 times, so re-check the read price in January.

Any change to the cached prefix breaks the cache. Put the stable parts (instructions, policies, tool definitions) first and the parts that change last.

## Does the same text cost the same number of tokens on every model?

No. Each provider splits text into tokens its own way, and even one provider can change. Anthropic says Claude 4.7 and later models, and Mythos Preview, use a tokenizer that produces about 30% more tokens for the same text ([Anthropic](https://platform.claude.com/docs/en/about-claude/pricing)).

That changes the comparison. Take text that comes to 1 million tokens on Claude Haiku 4.5, which predates the change. On Haiku 5.5 it's about 1.3 million tokens. At $0.10 per million, that's about $0.13 of input against $1.00 on Haiku 4.5 (illustrative). Haiku 5.5 is still far cheaper, but its real discount is about 87% where the list prices suggest 90%.

Across providers, the gap can't be read off a pricing page at all. Run 20 or so of your own prompts through each provider's token counter, then compare cost per task. That's also the honest way to compare a $2 model against a $1.50 one.

## How do you control inference cost?

Use the lever that matches the waste. Most bills have one or two dominant causes, and a cost log will show you which.

| Lever | Use when | Watch out for |
|---|---|---|
| Smaller model for routine steps | Classification, extraction, routing | Test accuracy on real cases first |
| Prompt caching | Same long instructions or documents on many calls | Any change to the prefix breaks the cache |
| Batch processing | Overnight or non-urgent jobs | Results aren't immediate |
| Background or Flex tiers (OpenAI) | Jobs that can wait 2 to 8 hours | Not available on every model |
| Trimmed context | Every call | Dropping data the task needs |
| Short, structured outputs | Fields instead of prose | Output is the expensive token |
| Lower reasoning effort | Lookups and simple drafts | Quality on hard steps |
| Spend and step caps | Every agent | Set per agent, ideally through a gateway |
| Model routing | Mixed workloads | Routing mistakes cost quality |

**Model routing** sends each request to the cheapest model that can handle it ([what model routing is](/research/what-is-model-routing/)). An **LLM gateway** is a proxy that sits between your apps and the providers, where you can log tokens, set caps and route ([what an LLM gateway is](/research/what-is-an-llm-gateway/); [LLM gateways compared](/research/best-llm-gateways/); the [model gateways and inference stack](/synapse/stack/model-gateways-and-inference/)).

**lowob**'s view: the biggest saving is rarely a better price. It's sending a hard model only the hard jobs, and not re-sending the same 20,000 tokens of context uncached on every call. Fix those two before you negotiate. Who this is NOT for: if your monthly API bill is a few hundred dollars and stable, a routing layer will cost more in engineering time than it saves. Turn on caching and batch, and stop there.

A cost review checklist:

- [ ] Tokens in and out logged per task, as well as per day
- [ ] Success rate measured per task
- [ ] Cache hit rate checked for any prompt over a few thousand tokens
- [ ] Batch used for anything that can wait an hour
- [ ] Per-agent spend caps set
- [ ] Model versions and prices reviewed quarterly (OpenAI moved its top model from gpt-6.2-astra to gpt-6.3-astra between November 28 and December 13)

## What **lowob** would do

1. Log input tokens, output tokens and outcome for every AI task for two weeks.
2. Rank tasks by monthly cost and pick the top three.
3. Test each on a smaller model with 30 real cases; switch where quality holds.
4. Turn on caching for repeated prefixes and move non-urgent jobs to batch.
5. Report cost per useful result monthly, and set next year's number with the [AI inference budget for 2027](/research/ai-inference-budget-2027/).
6. Put the dates in the calendar: Gemini 3.8 Flash doubles on January 1, Gemini 4 caching changes on January 12, and OpenAI Ultrafast goes to 6 times on March 1, 2027.

## Common questions

### What is AI inference cost?
The recurring cost of running an AI model each time it answers a request. For API models it's billed per token: one rate for the tokens the model reads (input) and a higher rate for the tokens it writes (output).

### How much does AI inference cost per token?
On December 13, 2026, list prices run from $0.10 per million input tokens and $0.50 per million output (Claude Haiku 5.5, gpt-6-luna) to $8 and $40 (Claude Fable 5.2, gpt-6.3-astra). Per single token that's $0.0000001 to $0.000008 for input.

### What is the cheapest AI inference right now?
In this table, Claude Haiku 5.5 (prompts up to 100,000 tokens) and gpt-6-luna tie at $0.10 input and $0.50 output per million tokens, and batch halves both to $0.05 and $0.25. Cheapest per token isn't always cheapest per task, so test on your own work.

### What is the difference between AI training cost and inference cost?
Training is the cost of building a model, paid by its developer. Inference is the recurring cost of running it on every request, paid by whoever uses it. For a business buying AI, inference is the bill that grows with usage.

### Why is my AI bill going up if token prices are falling?
Because usage per task is climbing faster than prices fall. Agents re-read their context at every step and reasoning adds tokens. Anthropic found agents used about 4 times the tokens of chat, and multi-agent systems about 15 times.

### How do I estimate inference cost for an AI agent?
Multiply tokens read and written per step by the number of steps, then by the provider's per-million prices. Divide by the share of runs that succeed to get cost per useful result. The [AI pricing calculator](/research/ai-pricing-calculator/) does the math.

### Why are output tokens more expensive than input tokens?
Providers set output at a fixed multiple of input: 5 times on Anthropic's and OpenAI's current models, 5 to 6 times on Google's. That multiple is why short, structured outputs save money.

### How much does prompt caching save?
A lot, if the same long prefix repeats. Claude Sonnet 5.5 cache reads are $0.10 per million against $2 for normal input, and Gemini 3.1 Flash-Lite charges $0.025 against $0.25 plus a storage fee. Any change to the cached prefix breaks the cache.

### Is batch processing worth it?
For anything that doesn't need an answer right away, yes. Anthropic, Google and OpenAI all take 50% off input and output for batch jobs.

### Does the same text always cost the same number of tokens?
No. Each provider tokenizes differently, and Anthropic says its 4.7 and later models produce about 30% more tokens for the same text. Compare cost per task as well as price per token.

## Next move

Take your highest-volume AI task, count its tokens, and price it on two models from the table this week. If the gap is anything like the 20 times in the CRM example, route the easy cases first.

[Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batchc-bc-08) to connect your models through a gateway with logging, caps and routing in place. Prefer to do it yourself? Start with the free [AI pricing calculator](/research/ai-pricing-calculator/) and [more free tools](/tools/).

## Related research

- [What is a token in AI?](/research/what-is-a-token-in-ai/)
- [What is prompt caching?](/research/what-is-prompt-caching/)
- [What is model routing?](/research/what-is-model-routing/)
- [AI inference budget for 2027](/research/ai-inference-budget-2027/)
- [What changed in AI pricing: December 2026](/research/ai-pricing-changes-december-2026/)
- [Gemini 4 Neon pricing: $3 in, $15 out](/news/gemini-4-neon-pricing/)
- [How much does an AI credit cost? 2027 benchmarks](/research/ai-credit-cost-benchmarks-2027/)

## Sources

- [Anthropic: Pricing (Claude API docs)](https://platform.claude.com/docs/en/about-claude/pricing), checked December 13, 2026
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing), checked December 13, 2026
- [Google: Gemini API pricing](https://aistudio.google.com/docs/pricing), checked December 13, 2026
- [Stanford HAI: AI Index 2025, State of AI in 10 Charts, April 7, 2025](https://hai.stanford.edu/news/ai-index-2025-state-of-ai-in-10-charts)
- [Epoch AI: LLM inference prices have fallen rapidly but unequally across tasks, March 12, 2025](https://epoch.ai/data-insights/ai-inference-price-trends)
- [Anthropic engineering: the multi-agent research system, June 13, 2025](https://www.anthropic.com/engineering/multi-agent-research-system)
- [Gartner: GenAI cost per resolution for customer service will exceed offshore human agent costs by 2030, January 26, 2026](https://www.gartner.com/en/newsroom/press-releases/2026-01-26-gartner-predicts-genai-cost-per-resolution-for-customer-service-will-exceed-offshore-human-agent-costs-by-2030)

## Changelog

- December 13, 2026: Rebuilt around the price table, now in the first screen. All prices re-checked December 13. OpenAI's top Standard model corrected from gpt-6.2-astra to gpt-6.3-astra. Added gpt-6.1-terra, gpt-6-luna, Gemini 4 Neon and Gemini 4 Hydrogen; gpt-6-luna now ties Claude Haiku 5.5 as cheapest. Gemini 4 Carbon shown at $4 and $20 without the earlier price. Gemini 3.8 Flash shows its current price until January 1, 2027. Added Gemini 4 cache pricing from January 12, 2027, Anthropic cache-read multipliers and write prices, Haiku 5.5's 406-token forced-tool overhead, OpenAI FedRAMP and Private Inference uplifts, the Gartner forecast, three charts, sections on output pricing, caching and batch, and tokenizers, and a Gemini 4 Carbon row in the long-document example.
- November 28, 2026: Prices checked.
- September 16, 2026: First published.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
