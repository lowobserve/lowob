# What Is Prompt Caching?

Source: https://lowob.com/research/what-is-prompt-caching/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-18
Updated: 2026-12-24
Function: Strategy

> Summary: Prompt caching reuses the processed start of a prompt across AI requests, so repeated input costs less and runs faster. How it works, and how to design for it.

Prompt caching is a provider feature that stores the processed form of the fixed start of a prompt, such as instructions, tool definitions or a long document, so later requests that begin the same way skip that work. Cached input is billed at a fraction of the normal rate, often 5% to 10% of it, and the response starts sooner, while the answer itself is unchanged. It only works if the repeated part comes first and stays identical, so the way your team designs its prompts decides whether it gets the saving.

## What prompt caching means

Before a model writes anything, it processes every input token. So if a request opens with 20,000 tokens of policy, you're paying for that work again on every call.

Prompt caching keeps the result of that processing for a short period. The research came first, when Gim and colleagues' 2023 paper "Prompt Cache" stored precomputed attention states for frequently reused text segments on the inference server. They reported time-to-first-token improvements of about 8 times on GPUs and 60 times on CPUs, with output accuracy preserved.

Providers now offer caching as a billing feature, and each does it a bit differently.

|  | Anthropic | OpenAI | Google Gemini API |
| --- | --- | --- | --- |
| How it is turned on | A cache breakpoint on a block, or one top-level setting for automatic caching | On by default for supported models | Implicit caching on by default for Gemini 2.5 and newer |
| Minimum prompt size | 512 tokens on Fable 5.2 and the Claude 5.5 and 5.6 models, and up to 4,096 on older ones | 1,024 tokens on GPT-5.6 and later | 2,048 tokens on Gemini 2.5, and 4,096 on Gemini 4 Argon, 3.8, 3.6 and 3.5 Flash and 3.1 Pro. Gemini 4 Carbon isn't confirmed |
| How long it lasts | 5 minutes, refreshed on each use, with a 1-hour option | 30 minutes by default or 12 hours on GPT-5.6 and later. Earlier models keep it for 5 to 10 minutes of inactivity, up to an hour, or up to 24 hours with extended retention | Not stated for implicit caching |
| Price of a hit | 0.05 times input on Opus and Sonnet 5.6 and 5.5, 0.025 on Fable 5.2, 0.1 on most others | 0.1 times input on most models from GPT-5.6 on, 0.05 on some, such as GPT-6.2 Sol | Savings passed on automatically. Gemini 4 Carbon lists cached input at 0.05 times |
| Price of writing the cache | 1.25 times input for 5 minutes, 2 times for 1 hour | 1.25 times input for 30 minutes and 2.5 times for 12 hours on GPT-5.6 and later. No extra charge on earlier models | 1.25 times input on Gemini 4 models from January 12, 2027 |
| What must match | Everything up to the breakpoint | The entire rendered prefix | Google advises common content first, with similar requests sent close together |

Anthropic's documentation states that caching "has no effect on output token generation": the response is the same as it would be without the cache.

## Why it matters for a commercial team

Most commercial AI work has a large fixed part and a small variable part. A proposal checker carries the same pricing rules and discount policy on every call, and only the proposal changes. With an account assistant it's the same [system prompt](https://lowob.com/research/what-is-a-system-prompt/) and tool definitions each time, with a different question, and an agent re-sends its instructions and tools at every step of its loop. The fixed part is where caching pays.

Here's an illustrative worked example using Anthropic's list prices for Claude Sonnet 5.5 on November 16, 2026, which were $2 per million input tokens, $2.50 for a five-minute cache write and $0.10 for a cache read. Sonnet 5.6 has the same three prices. Say a 20,000-token policy prefix is sent 100 times in a session, with no gap longer than five minutes. Uncached, that prefix costs $4.00. Cached, one write costs $0.05 and 99 reads cost about $0.20, so you pay about $0.25 in total, or roughly 94% less. Output and the variable part are billed as normal. [AI inference cost](https://lowob.com/research/what-is-ai-inference-cost/) covers the other levers.

The write charge is the part to watch. In that example a single reuse already puts you ahead, since one write and one read cost $0.052 against $0.08 for sending the prefix twice uncached. But if your calls are spaced so far apart that the cache expires before each one, you pay the $0.05 write every time instead of $0.04, which is 25% more than not caching at all. So check how often a prompt really repeats inside the cache window before you turn it on.

You get speed too. Anthropic says caching generally improves time-to-first-token for long documents, and OpenAI says it reduces input processing time before the response starts.

Caching also rewards a habit **lowob** recommends anyway, which is keeping instructions stable and versioned. If someone edits a system prompt ad hoc during the day, or there's a timestamp at the top of every prompt, the cache breaks on every call. Anthropic's documentation states that "changes at each level invalidate that level and all subsequent levels", so editing a tool definition, for example, invalidates the tools, system and message caches together.

On privacy, Anthropic says caches "are isolated between organizations", and on its own API also by workspace. OpenAI says caches "are not shared across organizations". Cached content is still held for the cache lifetime, so if your firm has [zero data retention](https://lowob.com/research/what-is-zero-data-retention/) terms, confirm how caching is treated under them. On OpenAI models that offer both retention options, organizations with those terms default to the shorter in-memory cache.

Prompt caching is different from response caching, which some [LLM gateways](https://lowob.com/research/what-is-an-llm-gateway/) offer. A response cache returns a stored answer to an identical request without calling the model, but with a prompt cache the model still gets called.

## How to design for caching

| Do | Avoid |
| --- | --- |
| Put fixed material first: tools, system prompt, policies, reference documents | Dates, user names or request IDs at the top of the prompt |
| Put the variable question or record last | Reordering tool definitions between calls |
| Version system prompts and change them deliberately | Small edits to live instructions during the day |
| Check the usage fields: cache_read_input_tokens at Anthropic, cached_tokens and cache_write_tokens at OpenAI | Assuming caching worked because it is switched on |
| Send related calls close together | Spacing calls so the cache expires between them |

## What lowob would do

- **Caching reuses the fixed start of a prompt.** Input gets cheaper and faster, and the answer stays the same.
- **Order decides the saving.** Put fixed material first and variable material last.
- **Any change to the prefix breaks it.** So version your instructions and tools.
- **Verify in the usage fields.** Track cache hits per task.

## Common questions

### Does prompt caching change the AI model's answer?

No. Anthropic's documentation states the response is identical to what you would get without caching. Only the cost and speed of processing the input change.

### How long does a prompt cache last?

A prompt cache typically lasts minutes, and up to 12 or 24 hours on some settings. Anthropic's default is five minutes, refreshed on each use, with a one-hour option. OpenAI's default is 30 minutes on GPT-5.6 and later, with a 12-hour option. Its earlier models typically keep a cache for 5 to 10 minutes of inactivity, up to an hour, with extended retention of up to 24 hours.

### Is prompt caching the same as caching AI responses?

No. Response caching returns a stored answer without calling the model. Prompt caching still calls the model and generates a new answer, and the only thing it reuses is the processing of the prompt's opening.

### Can other customers see my cached prompts?

Anthropic and OpenAI both state that caches are isolated between organizations, even when prompts are identical.

## Sources and notes

- [Anthropic, Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), accessed November 2026. Vendor documentation.
- [Anthropic, Pricing (Claude API documentation)](https://platform.claude.com/docs/en/about-claude/pricing), accessed November 16, 2026, with cache rates read again December 23, 2026. Vendor list prices; change often.
- [OpenAI, Prompt caching guide](https://developers.openai.com/api/docs/guides/prompt-caching), accessed December 23, 2026. Vendor documentation; retention periods are typical, with no guarantee.
- [Google, Gemini API context caching](https://ai.google.dev/gemini-api/docs/interactions/caching.md.txt), accessed November 2026. Vendor documentation; this page covers implicit caching only.
- [Google, Gemini API caching guide](https://ai.google.dev/gemini-api/docs/caching), updated October 23, 2026. Vendor documentation; source of the Gemini 4 Argon, 3.8 Flash and 3.6 Flash minimums.
- [Google, Gemini API pricing](https://aistudio.google.com/docs/pricing), as read for **lowob**'s [Gemini 4 Carbon page](https://lowob.com/research/gemini-4-carbon/) in December 2026. Vendor list prices.
- [Gim et al., Prompt Cache: Modular Attention Reuse for Low-Latency Inference](https://arxiv.org/abs/2311.04934), November 2023, revised April 2024. Academic preprint; latency gains measured on the authors' own setup.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Prompt Caching?. **lowob**. Published September 18, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-prompt-caching/](https://lowob.com/research/what-is-prompt-caching/)

BibTeX

```
@online{lowob2026whatispromptcaching,
  author  = {{lowob RESEARCH}},
  title   = {What Is Prompt Caching?},
  organization = {lowob},
  date    = {2026-09-18},
  urldate = {2026-09-18},
  url     = {https://lowob.com/research/what-is-prompt-caching/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the minimum prompt size for caching on Gemini 4 Argon, 3.8 Flash and 3.6 Flash.
- December 24, 2026: Added the minimum prompt size for caching by model.
- December 23, 2026: Updated OpenAI's cache lifetimes, corrected the price of a cache hit by model and added what each provider charges to write a cache.
- Sep 18, 2026: First published.

## Next move

Take your highest-volume AI task and move every fixed element (instructions, tools and policy text) to the start of the prompt, with anything dated or user-specific at the end. Then check the cache-read field on the next hundred calls.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
