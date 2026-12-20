# Every major AI model's strengths and weaknesses, going into 2027

Source: https://lowob.com/research/ai-models-strengths-and-weaknesses-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: One row per model: best at, weakest at, price band, context, open weights and hosts, with leaderboard evidence dated December 2026. Vendor-neutral.

<section id="answer">

**An AI model comparison is a side-by-side record of what each model does well, where it falls short, what it costs and where it runs, with each claim tied to dated evidence. As of December 20, 2026, Claude Fable 5.2, GPT-6.3 Astra and Gemini 4 Neon lead the main public leaderboards, while GPT-6.2 Sol and GPT-6.1 Terra sit in the mid and low price bands. Check Arena and Artificial Analysis for the current order. Every claim below is labeled as a maker claim, a named leaderboard on a stated date, or "not yet tested" by **lowob**.**

</section>

**IN SHORT:** One table that says what each AI model is good and bad at, what it costs, and how **lowob** knows. It covers 30 models from 11 makers. There's no single best model, so pick per job.

## Key facts

| Fact | Value (December 20, 2026) | Source |
|---|---|---|
| Current overall ranking | See the current ranking on Artificial Analysis | [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models) |
| Top Arena Text | GPT-6.3 Astra (Max), 1,550 (December 17) | [Arena Text](https://arena.ai/leaderboard/text) |
| Top Arena WebDev | GPT-6.3 Astra (Max), 1,942 | [Arena WebDev](https://arena.ai/leaderboard/webdev) |
| Top Arena Creative Writing | Gemini 4 Carbon (High), 1,545 (December 17) | [Arena Creative Writing](https://arena.ai/leaderboard/text/creative-writing) |
| Top Arena Agent index | Claude Fable 5.2 (Max), 1,448 | [Arena](https://arena.ai/leaderboard) |
| Current open-weight ranking | See the current ranking on Artificial Analysis | [Artificial Analysis open weights](https://artificialanalysis.ai/models/open-source) |
| Lowest list price, major vendors | $0.10 in / $0.50 out (Claude Haiku 5.5, GPT-6 Luna) | [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |
| Input price range, per 1M tokens | $0.10 to $8.00 | [**lowob** model price records](https://lowob.com/research/ground-control/prices/) |

## How we know: the evidence rules

**lowob** uses three kinds of evidence and never mixes them. A **maker claim** is labeled "maker says". A **leaderboard** result names the board, the effort setting and the date it was read. A **lowob** test means the test was run in-house, and so far none has been run across models, so those cells say "not yet tested".

| Code | Evidence | Date read |
|---|---|---|
| Pointer | [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models) and its [open-weights list](https://artificialanalysis.ai/models/open-source). Its terms bar republishing scores, ranks and costs, so **lowob** links and don't quote | n/a |
| AR-T | [Arena Text, overall](https://arena.ai/leaderboard/text) | Data as of December 17, 2026 |
| AR-W | [Arena WebDev](https://arena.ai/leaderboard/webdev) | Page dated December 18, 2026 |
| AR-C | [Arena Creative Writing](https://arena.ai/leaderboard/text/creative-writing) | December 17, 2026 |
| AR-A | [Arena Agent Arena Index, overall](https://arena.ai/leaderboard) | December 20, 2026 |

Each board tests a model at a named effort setting such as "Max", "xHigh" or "High". Scores at different settings aren't comparable, so the one that applies is stated. Three boards **lowob** couldn't read on December 20, so they aren't cited: SWE-bench (the table loads by script), Terminal-Bench 4.1 (the table was empty in page text) and the Berkeley Function Calling Leaderboard V4 (last updated April 12, 2026, table not readable).

**Price bands** use the list price per 1M input tokens at the standard tier, from model price records checked December 20, 2026: **Budget** under $0.50, **Low** $0.50 to $1.99, **Mid** $2.00 to $4.99, **Premium** $5.00 and up. Output prices run roughly three to five times input. Live numbers sit on the [prices page](https://lowob.com/research/ground-control/prices/), so this page shows bands and stays right between price changes.

## The master table: 30 models

Prices are in/out per 1M tokens. "Context" is the largest prompt the maker lists; "third-party" means it was found on a listing, not the maker's page. Rows say "unconfirmed" where it couldn't be verified.

| # | Model | Maker | Best at (evidence) | Weakest at (evidence) | Price band | Context | Open weights |
|---|---|---|---|---|---|---|---|
| 1 | [Claude Fable 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2) | Anthropic | Hard multi-step and agent work: #1 AR-A (1,448), #3 AR-W | Cost: top list-price tier; cost per task not yet tested | Premium, $8/$40 | 1M | No |
| 2 | Claude Mythos 5.2 | Anthropic | Not ranked; maker restricts it to verified programs | Not generally available | Premium, $8/$40 | 1M | No |
| 3 | [Claude Opus 5.5](https://techcrunch.com/2026/09/22/anthropic-releases-opus-5-5-with-lower-prices-and-fable-level-performance/) | Anthropic | Coding and web apps: #2 AR-W (1,819), #3 AR-A | Half Fable's list price, still Mid band; not yet tested | Mid, $4/$20 | 1M | No |
| 4 | [Claude Sonnet 5.5](https://techcrunch.com/2026/09/28/anthropic-releases-sonnet-5-5-which-it-calls-a-significantly-cheaper-faster-work-partner/) | Anthropic | Coding at mid price: #5 AR-W (1,771) | Cost per task and speed not yet tested | Mid, $2/$10 | 1M | No |
| 5 | [Claude Haiku 5.5](https://anthropic.com/news/claude-haiku-5-5) | Anthropic | Cheap high-volume work, on price alone | Prompts over 100K tokens cost five times more ($0.50/$2.50); not on the boards **lowob** read; not yet tested | Budget, $0.10/$0.50 | 1M | No |
| 6 | [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) | OpenAI | Broadest lead: #1 AR-T (1,550), #1 AR-W (1,942), #2 AR-C | Prompts over 272K tokens cost $16/$60 | Premium, $8/$40 | 1.05M | No |
| 7 | [GPT-6.2 Sol](https://9to5google.com/2026/11/17/openai-releases-gpt-6-2-astra-and-sol-for-complex-projects-a-week-after-claude-5-2/) | OpenAI | Mid price band at $2/$10, a quarter of Astra's list price | Below Astra on every board **lowob** read (#10 AR-W) | Mid, $2/$10 | 1.05M | No |
| 8 | [GPT-6.1 Terra](https://openai.com/index/introducing-gpt-6-1-terra/) | OpenAI | Low price band at $1/$5, half Sol's list price | Not yet tested by **lowob** | Low, $1/$5 | 1.05M | No |
| 9 | [GPT-6 Luna](https://openai.com/index/introducing-gpt-6-sol-and-luna) | OpenAI | Price | Not on the boards **lowob** read; not yet tested | Budget, $0.10/$0.50 | 1.05M | No |
| 10 | [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) | Google | Strong Arena standing at mid price: #4 AR-T, #4 AR-A. Maker says "frontier-level intelligence with fast end-to-end task completion" | Output types beyond text unconfirmed | Mid, $3/$15 | 1M | No |
| 11 | [Gemini 4 Carbon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) | Google | Writing: #1 AR-C (1,545), #2 AR-T (1,527) | Price doubled to $4/$20 on December 1, 2026; cache writes cost 1.25 times input from January 12, 2027 | Mid, $4/$20 | 1M | No |
| 12 | [Gemini 4 Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) | Google | Low-cost Google tier with a free API tier | Mid-pack on the boards (#8 AR-C) | Low, $1.50/$7.50 | 1M | No |
| 13 | Gemini Helium | Google | Low list price for its Arena standing: #9 AR-A | Release details unconfirmed | Low, $1.50/$7.50 | 1M | No |
| 14 | [Gemini 3.8 Flash](https://ai.google.dev/gemini-api/docs/changelog) | Google | Fast multimodal at low cost | Price doubles to $1.50/$7.50 on January 1, 2027; not yet tested | Low, $0.75/$3.75 | 1M (third-party) | No |
| 15 | [Gemini 3.5 Flash-Lite](https://ai.google.dev/gemini-api/docs/changelog) | Google | Bulk classification and extraction, on price | Not yet tested | Budget, $0.30/$2.50 | 1M (third-party) | No |
| 16 | [Gemini 3.1 Flash-Lite](https://ai.google.dev/gemini-api/docs/changelog) | Google | Cheapest Google input ($0.25) | Earliest shutdown date: May 7, 2027 | Budget, $0.25/$1.50 | 1M (third-party) | No |
| 17 | [Grok 4.7](https://spacexsi.com/news/grok-4-7) | SpaceX Super Intelligence (formerly xAI) | Low output price for a frontier-family model ($6) | Smallest context of the frontier group (500K); not in the top 10s **lowob** read | Mid, $2/$6 | 500K | No |
| 18 | Muse Wonder | Meta | Conversation: #5 AR-T (1,513). Maker says "our most capable models to date" | Available only through Meta's Model API; not yet tested | Mid, $4/$20 | 1M (third-party) | No |
| 19 | Muse Spark 1.3 | Meta | Low price, plus a cheaper "Contributor" tier ($0.10/$0.20) | Specs unconfirmed; not yet tested | Low, $1.25/$4.25 | Unconfirmed | No (Muse Spark Open is open-weight) |
| 20 | [DeepSeek V4 Pro](https://api-docs.deepseek.com/news/news260813) | DeepSeek | Low price for a large model; off-peak half price | Text only; open-weight license unconfirmed (press says MIT) | Low, $1.32/$3.96 at peak | 1M | Yes, license unconfirmed |
| 21 | [DeepSeek V4.1 Flash (1214)](https://api-docs.deepseek.com/quick_start/pricing) | DeepSeek | Cheap open-weight model: #18 AR-W; maker says stronger agent and long-horizon performance | The 1214 snapshot is only days old | Budget, $0.30/$1.20 at peak | 1M | Unconfirmed |
| 22 | [Qwen4-Max](https://www.alibabacloud.com/press-room/alibaba-unveils-qwen4-max) | Alibaba | Low-priced API flagship | Not open-weight; output limit 131K (third-party) | Low, $1.50/$4.50 | 1M | No |
| 23 | [Qwen3.8 (2.4T-A95B) and Qwen3.8-Max](https://github.com/QwenLM/Qwen3.8) | Alibaba | Largest Alibaba open weights (2.4T total, 95B active) | Very large to self-host; license on the model card not read | Mid, $2/$6 (Max API) | 1M (third-party) | Yes |
| 24 | Qwen4-35B-A3B | Alibaba | Runs on modest hardware (3B active) | New (December 4, 2026); not yet tested | Budget (price not confirmed) | Unconfirmed | Yes |
| 25 | [Kimi K3.1 Pro](https://platform.kimi.ai/docs/pricing/chat) | Moonshot AI | Large open-weight model (2.8T total parameters); maker claims only | Price is third-party only; 2.8T total parameters to self-host | Mid (third-party $2/$10) | 1,048,576 | Yes (press); K3 under the Kimi K3 License |
| 26 | [GLM-5.3 and GLM-5.3-Flash](https://github.com/zai-org/GLM-5) | Zhipu AI (Z.ai) | Maker says "the most capable open-weights model for coding" | Not on the boards **lowob** read; not yet tested | Low, $1.40/$4.40 (Flash $0.15/$0.50) | 1M | Yes |
| 27 | [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0) | Mistral AI | Cheapest large open-weight API with audio and file input ($0.70/$2.10) | Not on the boards **lowob** read; date comes from the version tag only | Low, $0.70/$2.10 | 1M | Yes (Mistral Ecosystem Open Weight License) |
| 28 | Mistral 5 Flash | Mistral AI | Low-cost open-weight model | Specs not on the docs page; not yet tested | Budget (price not confirmed) | Unconfirmed | Yes |
| 29 | [Amazon Nova 2 Lite](https://aws.amazon.com/nova/models/) | Amazon | Bedrock-native, 1M context, video input | Price is third-party; not yet tested | Budget, $0.30/$2.50 (third-party) | 1M | No |
| 30 | gpt-oss-120b | OpenAI | Permissive Apache 2.0 license; widely hosted | Older (August 2025); no current leaderboard read | n/a (self-host) | Unconfirmed | Yes (Apache 2.0) |

### What each one takes in, and where it runs

| Model | Input types | Hosts |
|---|---|---|
| Claude Fable 5.2 | Text, image | Claude API, AWS, Google Cloud, Microsoft Foundry |
| Claude Opus 5.5, Sonnet 5.5, Haiku 5.5 | Text, image | Claude API, Bedrock, Vertex AI, Microsoft Foundry |
| Claude Mythos 5.2 | Text, image | Claude API (vetted organizations) |
| GPT-6.3 Astra | Text, image, audio, video | OpenAI API, ChatGPT, Codex |
| GPT-6.2 Sol | Text, image | OpenAI API, ChatGPT, Azure (third-party listing) |
| GPT-6.1 Terra, GPT-6 Luna | Text, image | OpenAI API |
| Gemini 4 Neon, Carbon, Hydrogen, Gemini 3.8 Flash, 3.5 and 3.1 Flash-Lite | Text, image, audio, video | Gemini API (Carbon needs a paid tier; Hydrogen also has a free tier), plus Vertex AI for the Flash models |
| Gemini Helium | Unconfirmed | Gemini API |
| Grok 4.7 | Text, image | Grok API, Grok Build, cloud platforms (unnamed) |
| Muse Wonder, Muse Spark 1.3 | Unconfirmed | Meta Model API (Muse Wonder also in Muse Code) |
| DeepSeek V4 Pro | Text | DeepSeek API, Azure Foundry |
| DeepSeek V4.1 Flash | Text, image | DeepSeek API |
| Qwen4-Max | Text, image | Alibaba Model Studio |
| Qwen3.8, Qwen4-35B-A3B | Text and image (Qwen3.8); unconfirmed (Qwen4-35B-A3B) | Open weights; Model Studio for Qwen3.8-Max |
| Kimi K3.1 Pro | Text, image, video | Kimi API, open weights, Fireworks, Azure |
| GLM-5.3 | Text (Flash adds image, third-party) | Z.ai API, a Mistral platform listing, open weights |
| Mistral Large 4 | Text, image, audio, file | Mistral API, open weights |
| Mistral 5 Flash | Unconfirmed | Mistral API |
| Amazon Nova 2 Lite | Text, image, video, documents | Amazon Bedrock |
| gpt-oss-120b | Text | Open weights, many hosts |

Hosting choices also decide your routing and billing options. See [best LLM gateways](https://lowob.com/research/best-llm-gateways/) for where to route models.

## How it came about

The 2026 model race moved fast, and the current top tier is under three months old. These are the dated milestones that explain today's table.

- **June 9, 2026:** Anthropic released Claude Mythos 5 and Claude Fable 5, new top-tier models, per the [Anthropic SDK changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md).
- **September 22, 2026:** Anthropic released Claude Opus 5.5 at $4/$20 per 1M tokens ([TechCrunch](https://techcrunch.com/2026/09/22/anthropic-releases-opus-5-5-with-lower-prices-and-fable-level-performance/)). The same day OpenAI added GPT-6 Sol and Luna ([OpenAI SDK changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md)).
- **November 9, 2026:** Claude Fable 5.2 and Mythos 5.2 became Anthropic's current top tier, at 1M context and $8/$40 ([Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)).
- **November 10 and 18, 2026:** Google made Gemini 4 Carbon generally available, then released Gemini 4 Neon ([Google, Carbon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/), [Google, Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)).
- **December 4, 2026:** Alibaba released Qwen4-35B-A3B, its first Qwen4 open weights ([Qwen4 README](https://raw.githubusercontent.com/QwenLM/Qwen4/main/README.md)).
- **December 11, 2026:** OpenAI released GPT-6.3 Astra, its current flagship, at 1.05M context and $8/$40 ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).

## What the table says

1. **Three makers share the top.** Anthropic leads Arena's Agent Arena Index with Claude Fable 5.2. OpenAI leads Arena's Text and WebDev boards with GPT-6.3 Astra. Google leads Arena Creative Writing with Gemini 4 Carbon.
2. **List prices span 80 times.** GPT-6.2 Sol lists at $2/$10 and GPT-6.1 Terra at $1/$5, against $8/$40 for the flagships. Whether the cheaper tier is good enough for your job is not yet tested by **lowob**.
3. **Token price isn't cost per task.** A cheaper model can use more tokens and more steps, so check cost per task, not price per token, as in [a cheaper AI model is not always the cheaper choice](https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/).
4. **Open weights are a separate race.** See the current open-weight ranking on [Artificial Analysis](https://artificialanalysis.ai/models/open-source). **lowob** cites no open-weight rank here.
5. **A 1M-token context is standard.** 25 of the 30 rows list 1M or more (some on third-party listings). Grok 4.7 lists 500K, and four rows are unconfirmed.
6. **Long prompts cost more.** OpenAI's GPT-6 tiers raise the input price above 272K tokens, and Claude Haiku 5.5 costs five times more above 100K.

## Where it stands now, and what it means for you

There is no single best model. Pick per job. **lowob**'s job-by-job pages give the shortlists: [coding](https://lowob.com/research/best-ai-model-for-coding/), [writing](https://lowob.com/research/best-ai-model-for-writing/), [research and analysis](https://lowob.com/research/best-ai-model-for-research-and-analysis/), [agents](https://lowob.com/research/best-ai-model-for-agents-and-tool-use/) and [cost per task](https://lowob.com/research/cheapest-ai-model-per-task/).

A marketing team might use a premium model once a quarter to draft a report and a budget model every week to tag 20,000 support tickets. Same company, two models, because the jobs differ.

If you're comparing consumer apps instead of API models, read [Claude vs ChatGPT vs Grok vs Muse plans](https://lowob.com/research/claude-vs-chatgpt-vs-grok-vs-muse-plans/) and [ChatGPT Business vs Claude Team](https://lowob.com/research/chatgpt-business-vs-claude-team/). The model inside each plan changes monthly.

## What **lowob** will test, and hasn't yet

Tested by **lowob** on December 20, 2026. Your output will differ in wording. No claims are made about other models, so every **lowob** test cell is empty today.

The plan: take ten skills, one per job, and run each with its published prompt and sample input, unchanged, on eight models (Claude Fable 5.2, Opus 5.5 and Sonnet 5.5; GPT-6.3 Astra and GPT-6.2 Sol; Gemini 4 Neon and Carbon; DeepSeek V4.1 Flash), three runs each, for 240 outputs. **lowob** scores them blind, pass or fail against each skill's own checks, and record tokens and cost per accepted result. The method is in [how to compare two AI models on your own tasks](https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/). **lowob** will add the results with dates.

## Common mix-ups

- **Model vs app.** Claude, ChatGPT and Gemini are apps; the models inside them change. This table compares models in the API.
- **Leaderboard score vs your result.** Boards test generic prompts at high effort settings. Your tasks may rank models differently.
- **Price per token vs cost per task.** See finding 3 above.

## What we'd do

1. Pick one job and write down the five-line decision record below.
2. Shortlist two models for that job, one premium and one low-cost.
3. Run 30 real tasks through both, same inputs, same prompts.
4. Route by result, and put the next price change on your calendar. Four price changes are already scheduled for January 2027.
5. Recheck monthly.

```
Job: [one task, e.g. "tag support tickets"]
Models tried: [A] vs [B], effort setting, date
Result: pass rate A __/90, B __/90; cost per accepted result A $__, B $__
Pick: [model], because [one sentence]
Recheck on: [date, 30 days out]
```

Want a shortlist run on your own tasks? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### What is the best AI model in 2027?

No single one. As of December 20, 2026, Claude Fable 5.2 tops Arena's agent index, GPT-6.3 Astra tops Arena's Text and WebDev boards, and Gemini 4 Carbon tops Arena's Creative Writing board.

### Which AI model is cheapest?

Claude Haiku 5.5 and GPT-6 Luna list at $0.10 input and $0.50 output per million tokens. Cost per task tells a different story, so see [cheapest AI model per task](https://lowob.com/research/cheapest-ai-model-per-task/).

### Which is the best open-weight model?

Not yet tested by **lowob**. See the current ranking on [Artificial Analysis](https://artificialanalysis.ai/models/open-source). Zhipu AI says GLM-5.3 is "the most capable open-weights model for coding".

### Have we tested these across models?

Not yet. The planned test is above, and results will be added with dates.

### Is GPT-6.3 Astra better than Claude Fable 5.2?

It depends on the board. Astra leads Arena's Text and WebDev rankings, while Fable leads Arena's agent index. **lowob** hasn't tested them head to head.

### Which model has the largest context window?

Among current API models, OpenAI's GPT-6 tiers list 1.05 million tokens and most others list 1 million. Llama 4 Scout's 10 million (April 2025) remains the largest published figure.

### How often does this change?

Monthly at least. Every row carries a check date.

## Sources

- [Artificial Analysis, models leaderboard](https://artificialanalysis.ai/leaderboards/models)
- [Artificial Analysis, open-weights models](https://artificialanalysis.ai/models/open-source)
- [Arena, Text](https://arena.ai/leaderboard/text)
- [Arena, WebDev](https://arena.ai/leaderboard/webdev)
- [Arena, Creative Writing](https://arena.ai/leaderboard/text/creative-writing)
- [Arena, overall and Agent Arena Index](https://arena.ai/leaderboard)
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)
- [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0)
- [Kimi pricing](https://platform.kimi.ai/docs/pricing/chat)
- [GLM-5 README, Z.ai](https://github.com/zai-org/GLM-5)
- [groundcontrol prices, **lowob**](https://lowob.com/research/ground-control/prices/)
- [AI model retirement calendar, **lowob**](https://lowob.com/research/ai-model-retirement-calendar/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [AI prices](https://lowob.com/research/ground-control/prices/)
- [Claude vs ChatGPT vs Grok vs Muse: What Each Plan Is and Who It's For (December 2026)](https://lowob.com/research/claude-vs-chatgpt-vs-grok-vs-muse-plans/)
- [ChatGPT Business vs Claude Team: seats, credits and limits for 2027](https://lowob.com/research/chatgpt-business-vs-claude-team/)
- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [When a Cheaper AI Model Costs More](https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/)
- [How to compare two AI models on your own tasks in an afternoon](https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
