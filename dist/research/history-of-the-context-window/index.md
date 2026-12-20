# A history of the context window: how models went from pages to libraries

Source: https://lowob.com/research/history-of-the-context-window/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: How context windows grew from short early limits to 1 million tokens and a 10 million peak, with dated maker records, and why bigger isn't always better.

<section id="answer">

**A context window is all the text a language model can consider in a single request, including the response it is writing, measured in tokens.** It works as the model's working memory for that request, separate from what it learned in training. Windows reached 1 million tokens in 2024, and 1 million has become the norm for frontier models by 2026.

</section>

**IN SHORT:** The context window is how much a model can read and write at once before it runs out of room. It went from a few thousand tokens in early models to 100,000 with Claude in May 2023, 1 million with Gemini 1.5 in February 2024, and a published peak of 10 million with Llama 4 Scout in April 2025. Since then makers have focused on managing the window, not just growing it.

## Key facts

| Fact | Detail |
|---|---|
| Largest published | 10 million tokens, Llama 4 Scout, April 5, 2025 ([llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md)) |
| Typical frontier window, December 2026 | About 1 million tokens, per the makers' own pages ([Kimi K3](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md), [GLM-5](https://raw.githubusercontent.com/zai-org/GLM-5/main/README.md)); see the [current ranking on Artificial Analysis](https://artificialanalysis.ai/leaderboards/models) |
| Earliest 1 million token window in this timeline | Gemini 1.5 Pro in preview, announced February 15, 2024 ([Google](https://blog.google/technology/ai/google-gemini-next-generation-model-february-2024/)) |
| 100,000 tokens | Claude, expanded from 9K to 100K on May 11, 2023 ([Anthropic](https://www.anthropic.com/news/100k-context-windows)) |
| Created by | Inherent to transformers (2017). No single creator |
| Long-prompt price tiers | Claude Haiku 5.5 charges $0.50 in and $2.50 out per million tokens above 100,000 prompt tokens, against $0.10 and $0.50 below ([**lowob** prices page](https://lowob.com/research/ground-control/prices/)) |

Visual: Context windows grew from thousands of tokens to a million in about four years, then makers turned to managing them

1. Mar 2023 (release): GPT-4: 8K and 32K. Source: openai-python model IDs.
2. May 11, 2023 (release): Claude: 100K. Source: anthropic.com.
3. Jul 18, 2023 (release): Llama 2 (open): 4K. Source: llama-models.
4. Nov 6, 2023 (release): GPT-4 Turbo: 128K. Source: openai.com.
5. Nov 21, 2023 (release): Claude 2.1: 200K. Source: anthropic.com.
6. Feb 15, 2024 (release): Gemini 1.5: 1M preview. Source: blog.google.
7. Jul 23, 2024 (release): Llama 3.1 (open): 128K. Source: llama-models.
8. Apr 5, 2025 (release): Llama 4 Scout: 10M. Source: llama-models.
9. Nov 24, 2025 (shift): Autocompaction. Source: anthropic-sdk changelog.
10. Dec 2026 (adoption): 1M is the frontier norm. Source: maker pages.
11. Now, Dec 2026: Where it stands: 1M typical, 10M peak, long-prompt surcharges

## How it came about

The rows below run from 2020 to 2026. "Read" means **lowob** read the primary record on December 20, 2026. "ID only" means the month comes from the arXiv ID and the abstract was not re-read.

| Date | Window | Milestone | Source | Evidence |
|---|---|---|---|---|
| May 2020 | A few thousand tokens | GPT-3 is trained with a short context. The 2,048-token figure is not confirmed. | [arXiv 2005.14165](https://arxiv.org/abs/2005.14165) | Not confirmed as of December 20, 2026 |
| April 2021 | n/a | RoPE (rotary position embeddings), later used to stretch windows. | [arXiv 2104.09864](https://arxiv.org/abs/2104.09864) | ID only |
| March 2023 | 8K and 32K | GPT-4 ships in two variants. The model IDs `gpt-4-0314` and `gpt-4-32k-0314` show the two versions; sizes are inferred from the names. | [openai-python model IDs](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/shared/chat_model.py) | IDs read |
| May 11, 2023 | 9K to 100K | Anthropic expands Claude to 100K tokens, "around 75,000 words". | [Anthropic](https://www.anthropic.com/news/100k-context-windows) | Read |
| June 13, 2023 | 16K | `gpt-3.5-turbo-16k`: four times the context at twice the price. | [OpenAI](https://openai.com/index/function-calling-and-other-api-updates/) | Read |
| July 2023 | n/a | "Lost in the middle": models use information at the start and end of long inputs better than the middle. | [arXiv 2307.03172](https://arxiv.org/abs/2307.03172) | ID only |
| July 18, 2023 | 4K | Llama 2 ships open weights with a 4K context. | [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md) | Read |
| November 6, 2023 | 128K | GPT-4 Turbo: 128K, "more than 300 pages" in OpenAI's wording. | [OpenAI](https://openai.com/index/new-models-and-developer-products-announced-at-devday/) | Read |
| November 21, 2023 | 200K | Claude 2.1: 200K tokens, roughly 150,000 words or over 500 pages. | [Anthropic](https://www.anthropic.com/news/claude-2-1) | Read |
| February 15, 2024 | 128K, 1M, 10M | Gemini 1.5 Pro: 128K standard, up to 1M in preview, 10M tested in research. | [Google](https://blog.google/technology/ai/google-gemini-next-generation-model-february-2024/) | Read |
| July 23, 2024 | 128K | Llama 3.1: open weights at 128K. | [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md) | Read |
| April 5, 2025 | 10M | Llama 4 Scout lists a 10M-token context. Maverick lists 1M. | [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md) | Read |
| August 8, 2025 | 1M | Qwen3-2507 handles 1 million tokens, with open weights. | [Qwen3 README](https://raw.githubusercontent.com/QwenLM/Qwen3/main/README.md) | Read |
| September 29 to November 24, 2025 | n/a | Anthropic adds context-management features (September 29) and autocompaction (November 24): the model summarizes older turns to keep working. | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) | Read |
| July 23, 2026 | n/a | Anthropic's API adds a `model_context_window_exceeded` stop reason. | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) | Read |
| December 2026 | 1M | Frontier models list 1M or close to it. Open models GLM-5.2, Kimi K3 and MiniMax-M4 claim 1M. | [GLM-5](https://raw.githubusercontent.com/zai-org/GLM-5/main/README.md), [Kimi K3](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md), [MiniMax-M4](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M4/main/README.md) | Read |

## Why did context windows grow so fast?

1. **Users wanted whole documents.** Contracts, codebases and transcripts don't fit in 4K tokens. Bigger windows were the most visible selling point in 2023.
2. **Attention's cost was the wall.** Standard attention cost grows with the square of the input length. FlashAttention (2022), better position encodings such as RoPE, and sparse or linear attention (2025 to 2026) moved the wall. The mechanics are in [how the transformer changed everything](https://lowob.com/research/how-the-transformer-changed-everything/).
3. **Makers competed on the headline number.** 100K (May 2023), 128K and 200K (November 2023), 1M (February 2024) and 10M (April 2025) came in quick succession, each from a different maker.
4. **Agents fill windows fast.** Tool results, file reads and long plans consume tokens. Since 2025, makers have shifted from "bigger" to "managed": compaction, context editing and clear overflow signals.
5. **Bigger isn't better by itself.** "Lost in the middle" (2023) and later long-context benchmarks showed accuracy dropping as inputs grow, so retrieval (RAG) stayed useful. See [long context vs RAG](https://lowob.com/research/long-context-vs-rag/).

## Where do context windows stand in December 2026?

One million tokens is the frontier norm, going by the makers' own pages **lowob** read on December 20, 2026. The largest published figure is still 10 million (Llama 4 Scout). For the current numbers, see the [current ranking on Artificial Analysis](https://artificialanalysis.ai/leaderboards/models).

Long prompts can cost more. Claude Haiku 5.5 prompts over 100,000 tokens cost $0.50 in and $2.50 out per million tokens instead of $0.10 and $0.50, and prompt length counts cache reads and writes. GPT-6.3 Astra prompts over 272K tokens cost $16 in and $60 out per million, applied to the whole request. Qwen3.7 Plus requests over 256K input tokens cost $1.20 in and $4.80 out. Gemini 4 cache writes rise to 1.25 times the base input rate on January 12, 2027 ([**lowob** prices page](https://lowob.com/research/ground-control/prices/)).

Here is the same 300,000-token prompt on three models with long-prompt tiers, input side only. It is a **lowob** worked example, using prices as of December 20, 2026.

| Model | Rate above the threshold, input per million | Threshold | Input cost for 300,000 tokens |
|---|---|---|---|
| Claude Haiku 5.5 | $0.50 | 100,000 tokens | $0.15 (it would be $0.03 at the base $0.10) |
| Qwen3.7 Plus | $1.20 | 256K tokens | $0.36 |
| GPT-6.3 Astra | $16 | 272K tokens | $4.80 (it would be $2.40 at the base $8) |


Same model, same prompt, up to five times the bill once you cross a line.

## What does a 200,000-token window actually hold?

About 150,000 words, roughly a 500-page book, per Anthropic's November 2023 description. That is the whole book in one question, but the model may still miss a detail on page 250.

## What gets mixed up?

- **Context window vs memory.** The window resets each request. Memory persists across sessions. See [what agent memory is](https://lowob.com/research/what-is-agent-memory/).
- **Context window vs output limit.** Many models cap output far below the window.
- **Context window vs training data.** Training is what the model learned. Context is what you gave it now.

For the basics, read [what a context window is](https://lowob.com/research/what-is-a-context-window/) and [what a token is](https://lowob.com/research/what-is-a-token-in-ai/).

## What we'd do

1. **Don't buy on window size.** Test whether the model finds facts in the middle of your real documents. This takes about 10 minutes:
   1. Take a real 100-page document.
   2. Insert one invented fact on page 50, such as "The project code name is BLUE HERON".
   3. Ask the model three questions, one of them about that fact.
   4. Repeat with the fact on page 5 and page 95.
   5. If page 50 fails and pages 5 and 95 pass, chunk or retrieve instead of pasting everything.
2. **Watch long-prompt price tiers.** The same model can cost five times more above a threshold. Check the line for your prompts before you budget.
3. **For agents, prefer models and frameworks with compaction.** Log when runs hit the limit. See [prompt engineering vs context engineering](https://lowob.com/research/prompt-engineering-vs-context-engineering/).

## Common questions

### Which model has the largest context window?

The largest published figure is 10 million tokens, Llama 4 Scout (April 5, 2025). Most frontier models in December 2026 offer 1 million.

### How many words is a million tokens?

Roughly 750,000 English words, using about 75 words per 100 tokens. Tokenizers differ.

### Who offered the first 1 million token context?

In the records **lowob** read, Google, with Gemini 1.5 Pro in preview, announced February 15, 2024.

### What is the context window of GPT-4?

At launch in 2023 GPT-4 came in 8K and 32K versions. GPT-4 Turbo (November 6, 2023) raised it to 128K.

### Why do models forget the middle?

Research in 2023 ("lost in the middle") found models use the start and end of long inputs best. Test on your own documents.

### Does a bigger window cost more?

You pay per token, and some models charge a higher rate above a threshold, for example 100K or 256K tokens.

### Is a bigger window better than RAG?

Not always. Long windows are simpler. Retrieval is cheaper and often more accurate on large collections.

### What happens when you exceed the window?

The request fails or the output stops. Anthropic's API returns a `model_context_window_exceeded` stop reason, added in July 2026.

## Sources

- Anthropic: [100K context windows](https://www.anthropic.com/news/100k-context-windows), [Claude 2.1](https://www.anthropic.com/news/claude-2-1), [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md)
- OpenAI: [function calling and API updates](https://openai.com/index/function-calling-and-other-api-updates/), [DevDay](https://openai.com/index/new-models-and-developer-products-announced-at-devday/), [openai-python model IDs](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/shared/chat_model.py)
- [Google, Gemini 1.5](https://blog.google/technology/ai/google-gemini-next-generation-model-february-2024/)
- [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md), [Qwen3 README](https://raw.githubusercontent.com/QwenLM/Qwen3/main/README.md), [GLM-5 README](https://raw.githubusercontent.com/zai-org/GLM-5/main/README.md), [Kimi K3 README](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md), [MiniMax-M4 README](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M4/main/README.md)
- arXiv: [2005.14165](https://arxiv.org/abs/2005.14165), [2104.09864](https://arxiv.org/abs/2104.09864), [2307.03172](https://arxiv.org/abs/2307.03172)
- [Artificial Analysis models leaderboard](https://artificialanalysis.ai/leaderboards/models) (pointer to the current ranking)
- [**lowob** prices page](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [Long Context Windows vs RAG](https://lowob.com/research/long-context-vs-rag/)
- [What Is a Token in AI, and Why Does It Drive Cost?](https://lowob.com/research/what-is-a-token-in-ai/)
- [What Is Agent Memory?](https://lowob.com/research/what-is-agent-memory/)
- [Prompt Engineering vs Context Engineering](https://lowob.com/research/prompt-engineering-vs-context-engineering/)
