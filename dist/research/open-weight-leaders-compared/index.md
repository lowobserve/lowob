# The open-weight model leaders, compared

Source: https://lowob.com/research/open-weight-leaders-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Open-weight AI models compared on size, license, context and price. Shortlist Kimi K3.1 Pro, DeepSeek V4.1 Flash and Qwen4-35B-A3B, as of December 2026.

**No open-weight model leads on everything in December 2026, so shortlist by size, license and price: Kimi K3.1 Pro for scale, DeepSeek V4.1 Flash for low cost ($0.30 in and $1.20 out per million tokens at peak), and Qwen4-35B-A3B to run on your own hardware.** GLM-5.3-Flash lists lower than DeepSeek, at $0.15 and $0.50, but DeepSeek is the one with an Arena rank **lowob** could read. Open-weight means you can download the trained model and run it yourself. This page compares 13 entries from nine makers. "Leaders" here means each maker's main open release, not a ranking.

**IN SHORT:** The best-known open models still sit below the top closed ones on the boards **lowob** read, and none was in the top 15 of Arena's agent index on December 23, 2026. You'd choose them for control, privacy or price. **lowob** hasn't tested any of them yet.

## Key facts

| Fact | Value | Source, date |
| --- | --- | --- |
| Arena ranks **lowob** could read | DeepSeek V4.1 Flash #18 on WebDev; Mistral 5 Flash #30 on the agent index; Gemma 4 31B #87 and Qwen3.8-27B #118 on Text | [Arena WebDev](https://arena.ai/leaderboard/webdev), Dec 18; [Arena agent index](https://arena.ai/leaderboard), Dec 23; [Arena Text](https://arena.ai/leaderboard/text), Dec 21, 2026 |
| Largest open weights | Kimi K3 and K3.1 Pro, 2.8T parameters each | [Kimi K3 repository](https://github.com/MoonshotAI/Kimi-K3) and [Kimi K3.1 Pro model card](https://huggingface.co/moonshotai/Kimi-K3.1-Pro), read Dec 23, 2026 |
| Newest open Qwen | Qwen4-35B-A3B, Dec 4, 2026 | [Qwen4 repository](https://github.com/QwenLM/Qwen4) |
| Not yet released | MiniMax-M4 weights | MiniMax-M4 repository README, read Dec 20, 2026 |

## Which open-weight models lead right now?

It depends on what you need, because they differ as much on size, license and price as they do on quality. In the table, "active" is the part of the model that runs for each word.

| Model | Maker | Total / active params | License | Context | API price in / out per 1M | Released |
| --- | --- | --- | --- | --- | --- | --- |
| Kimi K3.1 Pro | Moonshot AI | 2.8T / 104B | [Kimi K3.1-Pro License](https://huggingface.co/moonshotai/Kimi-K3.1-Pro/blob/main/LICENSE) (custom) | 1,048,576 | $2 / $10 | About Nov 4, 2026 (press reports) |
| Kimi K3 | Moonshot AI | 2.8T / 104B | Kimi K3 License (custom) | 1M | $3 / $15 | July 2026 (approximate) |
| DeepSeek V4.1 Flash 1214 | DeepSeek | 552B / 16B | MIT | 1M | $0.30 / $1.20 peak; half off-peak | Dec 14, 2026 |
| DeepSeek V4 Pro | DeepSeek | 1.6T / 49B | [MIT](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813) | 1M | $1.32 / $3.96 peak | Aug 13, 2026 |
| Mistral 5 Flash | Mistral AI | 422B / 24B | [Mistral Ecosystem Open Weight License](https://docs.mistral.ai/models/mistral-5-flash) | 1M | See Mistral's price page | In public preview, Dec 2026 |
| Mistral Large 4 | Mistral AI | 1,050B / 52B | Mistral Ecosystem Open Weight License | 1M | $0.70 / $2.10 | Oct 2026 (from version tag) |
| GLM-5.4 / 5.3 / 5.3-Flash | Zhipu AI (Z.ai) | 5.4 about 754B (active not stated); 5.3 744B / 40B; Flash 320B / 18B | [5.4](https://huggingface.co/zai-org/GLM-5.4) and [5.3](https://huggingface.co/zai-org/GLM-5.3): Z.ai's own licenses; [Flash](https://huggingface.co/zai-org/GLM-5.3-Flash): MIT | 1M | 5.4 and 5.3 $1.40 / $4.40; Flash $0.15 / $0.50 | 5.4 in Dec 2026; the others Aug 2026 (repository dates) |
| Qwen3.8-2.4T-A95B | Alibaba | 2.4T / 95B | [Qwen3.8-Max License](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B/blob/main/LICENSE) (custom) | 262,144, extensible to about 1M | Qwen3.8-Max API $2 / $6 | Aug 12, 2026 |
| Qwen4-35B-A3B | Alibaba | 35B / 3B | [Apache 2.0](https://huggingface.co/Qwen/Qwen4-35B-A3B) | 1,048,576 | See Alibaba's price page | Dec 4, 2026 |
| Command A Plus | Cohere | 218B / 25B | Apache 2.0 | 128K | OpenRouter: $0.30 / $1.50 | [May 20, 2026](https://cohere.com/blog/command-a-plus) |
| gpt-oss-120b / 20b | OpenAI | 117B / 5.1B; 21B / 3.6B | Apache 2.0 | [131,072](https://huggingface.co/openai/gpt-oss-120b) (120b) | Many hosts | Aug 5, 2025 |
| Llama 4 Scout / Maverick | Meta | 17B active, 16 / 128 experts | Llama 4 license | 10M / 1M | Many hosts | Apr 5, 2025 |
| MiniMax-M4 | MiniMax | 2.74T / 66B | Not stated | 1M | None | Weights "soon", not released |

API prices come from the makers' own pages unless a cell says otherwise ([Moonshot](https://platform.kimi.ai/docs/pricing/chat), [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing), [Mistral](https://docs.mistral.ai/models/mistral-large-4-0), [Z.ai](https://docs.z.ai/guides/overview/pricing), [Alibaba](https://www.alibabacloud.com/help/en/model-studio/model-pricing)). MiniMax-M4's weights aren't out yet, so don't plan around it.

To see what those prices mean, take one job with 20,000 tokens in and 2,000 out at list price. It comes to about $0.004 on GLM-5.3-Flash, $0.008 on DeepSeek V4.1 Flash at peak and half that off-peak, $0.018 on Mistral Large 4, $0.037 on GLM-5.4 and $0.06 on Kimi K3.1 Pro. So Kimi K3.1 Pro costs about 15 times as much per job as the cheapest one here, and GLM-5.3-Flash is worth pricing next to DeepSeek if cost is why you're here, since its weights are also MIT licensed.

One to watch is Moonshot's Kimi K3.2 Flash, which shows at #5 on Arena's WebDev board. **lowob** found no open weights for it on Moonshot's Hugging Face page on December 23, 2026, and Moonshot says API access is through its sales team for now ([Moonshot](https://platform.kimi.ai/docs/pricing/chat)). For more names and a full ranking, see the [Artificial Analysis open-weights list](https://artificialanalysis.ai/models/open-source).

## What do the numbers say?

Four things stand out.

1. There's a real gap to the top closed models. No open-weight model was in the top 15 of [Arena's agent index](https://arena.ai/leaderboard) on December 23, 2026.
2. The largest open releases are Kimi K3 and K3.1 Pro (2.8 trillion parameters each) and Qwen3.8 (2.4 trillion), all mixture-of-experts (a design where only part of the model runs for each word).
3. Most of the 2026 models here list a 1-million-token context (how much the model can take in at once). Command A Plus lists 128K, and Qwen3.8 is 262,144 unless you extend it.
4. Licenses split three ways: Apache 2.0 (gpt-oss, Command A Plus, Qwen4-35B-A3B), MIT (DeepSeek V4.1 Flash and V4 Pro, GLM-5.3-Flash), and custom ones with their own conditions (Kimi K3 and K3.1 Pro, Qwen3.8, GLM-5.3 and 5.4, Llama 4, and both Mistral models).

The number you need to understand is total versus active parameters. Parameters are the values a model learned in training, and speed and running cost follow the active ones while memory follows the total. So a 2.8-trillion-parameter model with 104 billion active needs a cluster of machines, while Qwen4-35B-A3B stores 35 billion and uses about 3 billion at a time.

## How it came about

| Date | Milestone | Source |
| --- | --- | --- |
| Apr 5, 2025 | Meta's Llama 4 Scout and Maverick released | Meta model card, read Dec 20, 2026 |
| Aug 2025 | OpenAI's gpt-oss released under Apache 2.0 | OpenAI model card, read Dec 20, 2026 |
| May 20, 2026 | Cohere's Command A Plus released under Apache 2.0 | [Cohere](https://cohere.com/blog/command-a-plus) |
| Aug 12, 2026 | Qwen3.8-2.4T-A95B open weights | [Qwen3.8 repository](https://github.com/QwenLM/Qwen3.8) |
| Aug 13, 2026 | DeepSeek V4 Pro generally available | [DeepSeek](https://api-docs.deepseek.com/news/news260813) |
| Dec 4, 2026 | Qwen4-35B-A3B published | [Qwen4 repository](https://github.com/QwenLM/Qwen4) |
| Dec 14, 2026 | DeepSeek V4.1 Flash update (date from its version tag) | [DeepSeek pricing page](https://api-docs.deepseek.com/quick_start/pricing) |

## Which one should you shortlist?

You only need to shortlist three of the thirteen, which would be a large one (Kimi K3.1 Pro), a cheap one (DeepSeek V4.1 Flash) and one small enough to run on your own hardware (Qwen4-35B-A3B). If you need a standard commercial license and image input, add [Command A Plus](https://lowob.com/research/cohere-command-a/). Then test them on 30 real tasks.

All three come from Chinese companies, so find out early whether your customers, your security team or a regulator would object. If they would, you can fill the same three slots from the table with Mistral Large 4 as the large one, Command A Plus as the cheap one and gpt-oss-20b as the small one. On the 20,000-in, 2,000-out job above, Mistral Large 4 comes to about $0.018 against $0.06 for Kimi K3.1 Pro, and Command A Plus to about $0.009 through OpenRouter against $0.008 for DeepSeek at peak, so on list price you're not giving much up. Thinking Machines' Inkling and Nvidia's Nemotron family are other options outside this table, covered in [sovereign and open AI in 2027](https://lowob.com/research/sovereign-and-open-ai-2027/).

If you do build on DeepSeek, plan for the next version too. Under the release policy it published in December 2026, its most capable models may reach you only through its API ([**lowob**'s report](https://lowob.com/news/deepseek-open-weight-release-policy/)). Keep a copy of the weights and license you're running, and have a second open model tested.

Here's a plain example. A team tests DeepSeek V4.1 Flash through DeepSeek's API for a week, and it passes their ticket-tagging test. So they download the weights, run it in their own cloud and repeat the test there, and from then on no data leaves their account.

There are two mix-ups to avoid. DeepSeek's and Kimi's APIs are hosted services, while open weights are the downloadable files, so using the API sends your data to the maker. And calling a model "open" says nothing about whether you can use it commercially. That depends on the license file. Apache 2.0 and MIT allow commercial use, while custom licenses add conditions. Under the Kimi K3.1-Pro License, for example, a company that sells access to the model and makes more than $20 million in any 12 months needs a separate agreement with Moonshot, and a product with more than 100 million monthly users or $20 million in monthly revenue has to show the model's name. Using it only inside your own company is exempt from both. This is general information, not legal advice.

## What lowob would do

1. Decide whether you need open weights at all. If you only want a cheap model, a hosted API is simpler.
2. If you do need them for control, start by testing the same model through the maker's hosted API.
3. Read the license before you read the benchmark.
4. Shortlist three: a large one, a low-cost one and a small one.
5. Run 30 of your real tasks on all three and score them yourself.
6. Self-host only the winner, and only when the numbers justify buying the hardware.

## Common questions

### What's the best open-weight model?

There isn't one for every job. Start with DeepSeek V4.1 Flash for low cost, Kimi K3.1 Pro for scale and Qwen4-35B-A3B for your own hardware, then test them on your work. It's a shortlist by size, license and price, since **lowob** hasn't tested them.

### What's the best open model for coding?

Z.ai says GLM-5.3 is, though that's the maker's own claim, and it has since put out GLM-5.4. On Arena's WebDev board, DeepSeek V4.1 Flash was #18 on December 18, 2026. Test both on your own repository.

### Which open model can I run on one machine?

Start with Qwen4-35B-A3B or gpt-oss-20b, the two smallest here by total size, which is what has to fit in memory. By **lowob**'s estimate they need roughly 18 GB and 11 GB in compressed 4-bit form, before you add long prompts ([running AI privately](https://lowob.com/research/best-ai-models-for-privacy-and-self-hosting/)). Cohere says Command A Plus runs on one NVIDIA B200 or two H100 chips, which is a server, not a laptop.

### Is Llama still a leader?

Llama 4 dates from April 2025, which makes it older than most models here, and there was no newer Llama model card in Meta's repository on December 20, 2026.

### Which is better, DeepSeek or Qwen?

They do different jobs. DeepSeek V4.1 Flash (552B total, 16B active) is a low-cost one to call through an API, while Qwen4-35B-A3B is small enough to run yourself. The largest open Qwen is Qwen3.8, at 2.4T total.

### Are open models as good as GPT or Claude?

Not at the top. No open-weight model was in the top 15 of Arena's agent index on December 23, 2026. For many routine tasks the gap may not matter, so test before you pay for a closed model.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Write down why you want open weights, whether that's control, privacy or price, then run 30 real tasks on your three picks. If you want it wired into the tools you already use, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-open-weight-leaders-compared) Starts with a free one-hour consultation.

## Sources

- [Artificial Analysis, open-weights models](https://artificialanalysis.ai/models/open-source), read Dec 20, 2026
- [Arena, agent index](https://arena.ai/leaderboard), read Dec 23, 2026; [Arena Text](https://arena.ai/leaderboard/text), data as of Dec 21, 2026; [Arena WebDev](https://arena.ai/leaderboard/webdev), Dec 18, 2026
- [Cohere, Command A Plus](https://cohere.com/blog/command-a-plus) and [OpenRouter listing](https://openrouter.ai/models/cohere/command-a-plus)
- [Kimi K3 repository](https://github.com/MoonshotAI/Kimi-K3), read Dec 20, 2026, and [Kimi K3.1 Pro model card and license](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) and [Moonshot pricing](https://platform.kimi.ai/docs/pricing/chat), read Dec 23, 2026
- [Qwen4 repository](https://github.com/QwenLM/Qwen4) and [Qwen3.8 repository](https://github.com/QwenLM/Qwen3.8), with the [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) and [Qwen3.8-2.4T-A95B](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B) model cards, read Dec 23, 2026
- [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing), [V4 Pro announcement](https://api-docs.deepseek.com/news/news260813), read Dec 20, 2026, and [V4 Pro model card](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813), read Dec 23, 2026
- [Mistral Large 4 model card](https://docs.mistral.ai/models/mistral-large-4-0) and [Mistral 5 Flash model card](https://docs.mistral.ai/models/mistral-5-flash), read Dec 23, 2026
- [GLM-5 repository](https://github.com/zai-org/GLM-5), [GLM-5.4 model card](https://huggingface.co/zai-org/GLM-5.4), read Dec 23, 2026, and [Z.ai pricing](https://docs.z.ai/guides/overview/pricing)
- [Alibaba Model Studio pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing)
- Related on **lowob**: [What is an open-weight model?](https://lowob.com/research/what-is-an-open-weight-model/), [What is a small language model?](https://lowob.com/research/what-is-a-small-language-model/), [Best LLM gateways](https://lowob.com/research/best-llm-gateways/)

First checked December 20, 2026. Arena's agent index, the model licenses and the Kimi prices were checked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). The open-weight model leaders, compared. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/open-weight-leaders-compared/](https://lowob.com/research/open-weight-leaders-compared/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added alternatives to the three Chinese-made picks, DeepSeek's new release policy, and memory estimates for the smallest models.
- December 23, 2026: Confirmed the Kimi K3.1 Pro weights, license and price at the source, added GLM-5.4, and filled in licenses and context sizes for Qwen, DeepSeek and Mistral.
- December 20, 2026: First published.
