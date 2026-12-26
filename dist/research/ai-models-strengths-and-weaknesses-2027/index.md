# Every major AI model's strengths and weaknesses, going into 2027

Source: https://lowob.com/research/ai-models-strengths-and-weaknesses-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Claude Fable 5.2 leads on agent work, GPT-6.3 Astra on text and web coding, Gemini 4 Carbon on writing. 30 models by strengths, price and context.

**No single AI model is best at everything going into 2027. Claude Fable 5.2 leads Arena's agent ranking, GPT-6.3 Astra leads its text and web-coding boards and Gemini 4 Carbon leads creative writing, while Claude Opus 5.6, released December 21, 2026, has the highest coding scores in Anthropic's own comparison at half the flagship price.** Arena is a public site that ranks models from user votes. The table below takes 30 models from 11 makers and shows what each does well, where it falls short, what it costs and where it runs. Every claim is marked as the maker's, as a named leaderboard on a stated date, or as not yet tested by **lowob**.

**IN SHORT:** Pick per job. When the work is hard and open-ended, pay for a flagship or the model just below it, at $4 to $8 per million input tokens. For everyday jobs use one at $2 to $3, and for bulk sorting and tagging use a budget one (under $0.50). A token is a chunk of text, roughly three-quarters of a word.

**lowob** sells no model, and this page is vendor-neutral.

## Key facts

| Fact | Value | Source |
| --- | --- | --- |
| Top Arena Text | GPT-6.3 Astra (Max), 1,552 (December 21) | [Arena Text](https://arena.ai/leaderboard/text) |
| Top Arena WebDev | GPT-6.3 Astra (Max), 1,942 (December 18) | [Arena WebDev](https://arena.ai/leaderboard/webdev) |
| Top Arena Creative Writing | Gemini 4 Carbon (High), 1,545 (December 17) | [Arena Creative Writing](https://arena.ai/leaderboard/text/creative-writing) |
| Top Arena Agent index | Claude Fable 5.2 (Max), 1,448 (read December 23) | [Arena](https://arena.ai/leaderboard) |
| Newest major release | Claude Opus 5.6 and Claude Sonnet 5.6, December 21, 2026 | [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) |
| Lowest standard list price, major vendors | $0.10 in / $0.50 out (Claude Haiku 5.5, GPT-6 Luna) | [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |
| Input price range, per 1M tokens | $0.10 to $8.00 | [**lowob** model price records](https://lowob.com/research/ground-control/prices/) |

## How we know: the evidence rules

There are three kinds of evidence here, and each is labeled. A **maker claim** says "maker says". A **leaderboard** result names the board and the date. "Not yet tested" means **lowob** hasn't run that model on its own tasks.

| Code | Evidence | Date read |
| --- | --- | --- |
| AR-T | [Arena Text, overall](https://arena.ai/leaderboard/text) | Data as of December 21, 2026 |
| AR-W | [Arena WebDev](https://arena.ai/leaderboard/webdev) | Page dated December 18, 2026 |
| AR-C | [Arena Creative Writing](https://arena.ai/leaderboard/text/creative-writing) | December 17, 2026 |
| AR-A | [Arena Agent Arena Index, overall](https://arena.ai/leaderboard) | December 23, 2026 |

Each board runs a model at a set effort level, such as "Max", "xHigh" or "High", which controls how long it thinks before it answers. Scores at different levels aren't comparable. For a second opinion, see Artificial Analysis for [all models](https://artificialanalysis.ai/leaderboards/models) and for [open-weight models](https://artificialanalysis.ai/models/open-source). Its terms bar republishing, so its scores aren't repeated here.

**Price bands** use the list price per 1M input tokens at the standard tier, from model price records checked December 20, 2026: **Budget** under $0.50, **Low** $0.50 to $1.99, **Mid** $2.00 to $4.99, **Premium** $5.00 and up. Output usually costs three to five times input, but it's six times on Gemini 3.1 Flash-Lite and about eight times on Gemini 3.5 Flash-Lite and Amazon Nova 2 Lite. Live numbers sit on the [prices page](https://lowob.com/research/ground-control/prices/).

![How AI model comparison connects to the terms around it. The term AI model comparison sits in the middle, linked to leaderboard, cost per task, effort setting, open weights, context window, model routing.](https://lowob.com/assets/research/visuals/ai-models-strengths-and-weaknesses-2027-3.svg)

How AI model comparison connects to the terms around it

Text version of this visual

- The term: AI model comparison
- Related: leaderboard
- Related: cost per task
- Related: effort setting
- Related: open weights
- Related: context window
- Related: model routing

## The master table: 30 models

Prices are in/out per 1M tokens. "Context" is the most text the model can take in at once. "Third-party" means the figure comes from a listing, not the maker's page, and "unconfirmed" means it couldn't be verified. The AR codes are the Arena boards above. Gemini 4 Argon still shows at #3 on Arena Text, but it's left out because Google [retired it on the Gemini API](https://lowob.com/research/ai-model-retirement-calendar/) on December 15, 2026, with its requests going to Gemini 4 Carbon. That comes from [Impress Watch](https://forest.watch.impress.co.jp/docs/news/2161875.html), citing Google's release notes.

| # | Model | Maker | Best at (evidence) | Weakest at (evidence) | Price band | Context | Open weights |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [Claude Fable 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2) | Anthropic | Hard multi-step and agent work: #1 AR-A (1,448), #3 AR-W | Cost: top list-price tier; cost per task not yet tested | Premium, $8/$40 | 1M | No |
| 2 | Claude Mythos 5.2 | Anthropic | Not ranked; maker restricts it to verified programs | Not generally available | Premium, $8/$40 | 1M | No |
| 3 | [Claude Opus 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | Anthropic | Complex coding and long jobs: maker says 73.0% on Terminal-Bench 4.1, against 67.3% for GPT-6.3 Astra. It's #4 AR-A (1,367, at High effort). The older [Opus 5.5](https://lowob.com/research/claude-opus-5-5/) is #2 AR-W (1,819) and #3 AR-A (1,388) | Released December 21, so too new for the Text, WebDev and Creative Writing readings here; some biology, security and AI research requests go to an older model | Mid, $4/$20 | 1M | No |
| 4 | [Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | Anthropic | Everyday work at mid price: #5 AR-A (1,344). Maker says 67.9% on Terminal-Bench 4.1. The older [Sonnet 5.5](https://lowob.com/research/claude-sonnet-5-5/) is #5 AR-W (1,771) | Below Opus 5.6 on every test in Anthropic's table; maker says it costs about 10% more than Sonnet 5.5 at default settings in Claude Code | Mid, $2/$10 | 1M | No |
| 5 | [Claude Haiku 5.5](https://anthropic.com/news/claude-haiku-5-5) | Anthropic | Cheap high-volume work, on price alone | Prompts over 100K tokens cost five times more ($0.50/$2.50); not on the boards **lowob** read; not yet tested | Budget, $0.10/$0.50 | 1M | No |
| 6 | [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) | OpenAI | Broadest lead: #1 AR-T (1,552), #1 AR-W (1,942), #2 AR-A (1,395), #2 AR-C | Prompts over 272K tokens cost $16/$60 | Premium, $8/$40 | 1.05M | No |
| 7 | [GPT-6.2 Sol](https://9to5google.com/2026/11/17/openai-releases-gpt-6-2-astra-and-sol-for-complex-projects-a-week-after-claude-5-2/) | OpenAI | Mid price band at $2/$10, a quarter of Astra's list price | Below Astra on every board **lowob** read (#10 AR-W) | Mid, $2/$10 | 1.05M | No |
| 8 | [GPT-6.1 Terra](https://openai.com/index/introducing-gpt-6-1-terra/) | OpenAI | Visual reasoning and computer use (maker says), at $1/$5 | Not yet tested by **lowob** | Low, $1/$5 | 1.05M | No |
| 9 | [GPT-6 Luna](https://openai.com/index/introducing-gpt-6-sol-and-luna) | OpenAI | Price | Not on the boards **lowob** read; not yet tested | Budget, $0.10/$0.50 | 1.05M | No |
| 10 | [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) | Google | Strong Arena standing at mid price: #4 AR-T (1,514), #6 AR-A (1,337) | Output types beyond text unconfirmed | Mid, $3/$15 | 1M | No |
| 11 | [Gemini 4 Carbon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) | Google | Writing: #1 AR-C (1,545), #2 AR-T (1,528) | Price doubled to $4/$20 on December 1, 2026; cache writes cost 1.25 times input from January 12, 2027 | Mid, $4/$20 | 1M | No |
| 12 | [Gemini 4 Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) | Google | Low-cost Google tier with a free API tier | Mid-pack on the boards (#8 AR-C) | Low, $1.50/$7.50 | 1M | No |
| 13 | Gemini Helium | Google | Low list price for its Arena standing: #10 AR-A (1,283) | Release details unconfirmed | Low, $1.50/$7.50 | 1M | No |
| 14 | [Gemini 3.8 Flash](https://ai.google.dev/gemini-api/docs/changelog) | Google | Fast multimodal at low cost | Price doubles to $1.50/$7.50 on January 1, 2027; not yet tested | Low, $0.75/$3.75 | 1M (third-party) | No |
| 15 | [Gemini 3.5 Flash-Lite](https://ai.google.dev/gemini-api/docs/changelog) | Google | Bulk classification and extraction, on price | Not yet tested | Budget, $0.30/$2.50 | 1M (third-party) | No |
| 16 | [Gemini 3.1 Flash-Lite](https://ai.google.dev/gemini-api/docs/changelog) | Google | Cheapest Google input ($0.25) | Earliest shutdown date: May 7, 2027 | Budget, $0.25/$1.50 | 1M (third-party) | No |
| 17 | [Grok 4.7](https://spacexsi.com/news/grok-4-7) | SpaceX Super Intelligence (formerly xAI) | Low output price for a frontier-family model ($6) | Smallest context of the frontier group (500K); not in the top 10s **lowob** read | Mid, $2/$6 (double on prompts of 200K or more) | 500K | No |
| 18 | Muse Wonder | Meta | Conversation: #5 AR-T (1,514) | Offered through Meta's API and Muse Code; not yet tested | Mid, $4/$20 | 1M (third-party) | No |
| 19 | Muse Spark 1.3 | Meta | Low price. The cheaper "Contributor" tier ($0.10/$0.20) left the API on December 16, 2026 | Specs unconfirmed; not yet tested | Low, $1.25/$4.25 | Unconfirmed | No (Muse Spark Open is open-weight) |
| 20 | [DeepSeek V4 Pro](https://api-docs.deepseek.com/news/news260813) | DeepSeek | Low price for a large model; off-peak half price | Text only | Low, $1.32/$3.96 at peak | 1M | Yes ([MIT](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813)) |
| 21 | [DeepSeek V4.1 Flash (1214)](https://api-docs.deepseek.com/quick_start/pricing) | DeepSeek | Cheap open-weight model: #18 AR-W; maker says stronger agent and long-horizon performance | The 1214 snapshot is only days old | Budget, $0.30/$1.20 at peak | 1M | Yes (MIT) |
| 22 | [Qwen4-Max](https://www.alibabacloud.com/press-room/alibaba-unveils-qwen4-max) | Alibaba | Low-priced API flagship | Not open-weight; output limit 131K (third-party) | Low, $1.50/$4.50 | 1M | No |
| 23 | [Qwen3.8 (2.4T-A95B) and Qwen3.8-Max](https://github.com/QwenLM/Qwen3.8) | Alibaba | Largest Alibaba open weights (2.4T total, 95B active) | Very large to self-host; check the license on the model card | Mid, $2/$6 (Max API) | 1M (third-party) | Yes |
| 24 | Qwen4-35B-A3B | Alibaba | Runs on modest hardware (3B active) | New (December 4, 2026); not yet tested | Price not confirmed | Unconfirmed | Yes |
| 25 | [Kimi K3.1 Pro](https://platform.kimi.ai/docs/pricing/chat) | Moonshot AI | Large open-weight model (2.8T total parameters); maker claims only | 2.8T total parameters to self-host | Mid, $2/$10 | 1,048,576 | Yes (press); K3 under the Kimi K3 License |
| 26 | [GLM-5.3 and GLM-5.3-Flash](https://github.com/zai-org/GLM-5) | Zhipu AI (Z.ai) | Maker says "the most capable open-weights model for coding" | Not on the boards **lowob** read; not yet tested | Low, $1.40/$4.40 (Flash $0.15/$0.50) | 1M | Yes |
| 27 | [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0) | Mistral AI | Low-priced large open-weight model with audio and file input | Not on the boards **lowob** read; not yet tested | Low, $0.70/$2.10 | 1M | Yes (Mistral Ecosystem Open Weight License) |
| 28 | [Mistral 5 Flash](https://docs.mistral.ai/models/mistral-5-flash) | Mistral AI | Low-cost open-weight model: #30 AR-A | 422B total parameters (24B active) to self-host; not yet tested | Budget (price not confirmed) | 1M | Yes |
| 29 | [Amazon Nova 2 Lite](https://aws.amazon.com/nova/models/) | Amazon | Bedrock-native, 1M context, video input | Price is third-party; not yet tested | Budget, $0.30/$2.50 (third-party) | 1M | No |
| 30 | gpt-oss-120b | OpenAI | Permissive Apache 2.0 license; widely hosted | Older (August 2025); no current leaderboard read | n/a (self-host) | Unconfirmed | Yes (Apache 2.0) |

### What each one takes in, and where it runs

| Model | Input types | Hosts |
| --- | --- | --- |
| Claude Fable 5.2 | Text, image | Claude API, AWS, Google Cloud, Microsoft Foundry |
| Claude Opus 5.6, Sonnet 5.6, Haiku 5.5 | Text, image | Claude API, AWS, Google Cloud, Microsoft Foundry |
| Claude Mythos 5.2 | Text, image | Claude API (vetted organizations) |
| GPT-6.3 Astra | Text, image, audio, video | OpenAI API, ChatGPT, Codex |
| GPT-6.2 Sol | Text, image | OpenAI API, ChatGPT, Azure (third-party listing) |
| GPT-6.1 Terra, GPT-6 Luna | Text, image | OpenAI API |
| Gemini 4 Neon, Carbon, Hydrogen, Gemini 3.8 Flash, 3.5 and 3.1 Flash-Lite | Text, image, audio, video | Gemini API (Carbon needs a paid tier; Hydrogen also has a free tier), plus Google Cloud's Gemini Enterprise Agent Platform (formerly Vertex AI) for the Flash models |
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

Where you host also decides your routing and billing options, and the page on [best LLM gateways](https://lowob.com/research/best-llm-gateways/) covers where to route models.

## How it came about

The 2026 model race moved fast, and as of December 23, 2026 the top tier is under two months old. Here are the dates behind the table.

- **June 9, 2026:** Anthropic released Claude Mythos 5 and Claude Fable 5, new top-tier models, per the [Anthropic SDK changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md).
- **September 22, 2026:** Anthropic released Claude Opus 5.5 at $4/$20 per 1M tokens ([TechCrunch](https://techcrunch.com/2026/09/22/anthropic-releases-opus-5-5-with-lower-prices-and-fable-level-performance/)). The same day OpenAI added GPT-6 Sol and Luna ([OpenAI SDK changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md)).
- **November 9, 2026:** Claude Fable 5.2 and Mythos 5.2 became Anthropic's current top tier, at 1M context and $8/$40 ([Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)).
- **November 10 and 18, 2026:** Google made Gemini 4 Carbon generally available, then released Gemini 4 Neon ([Google, Carbon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/), [Google, Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)).
- **December 4, 2026:** Alibaba released Qwen4-35B-A3B, its first Qwen4 open weights ([Qwen4 README](https://raw.githubusercontent.com/QwenLM/Qwen4/main/README.md)).
- **December 11, 2026:** OpenAI released GPT-6.3 Astra, its current flagship, at 1.05M context and $8/$40 ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).
- **December 21, 2026:** Anthropic released Claude Opus 5.6 ($4/$20) and Claude Sonnet 5.6 ($2/$10), at the same prices as the 5.5 versions ([Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)).

## What the table says

1. **Three makers share the top.** Anthropic leads Arena's Agent Arena Index with Claude Fable 5.2. OpenAI leads Arena's Text and WebDev boards with GPT-6.3 Astra. Google leads Arena Creative Writing with Gemini 4 Carbon.
2. **List prices span 80 times, from $0.10 to $8 per million input tokens.** GPT-6.2 Sol lists at $2/$10 and GPT-6.1 Terra at $1/$5, while the flagships are $8/$40. It's worth trying the cheaper tier on your own work before you pay for the top one.
3. **Token price isn't cost per task.** A cheaper model can use more tokens and more steps, so check what each task costs you rather than the price per token, as in [a cheaper AI model is not always the cheaper choice](https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/).
4. **Open weights are a separate race.** These are models you can download and run yourself. DeepSeek V4.1 Flash was #18 on Arena WebDev on December 18, 2026, at $0.30/$1.20. See [the open-weight models, compared](https://lowob.com/research/open-weight-leaders-compared/).
5. **A 1M-token context is standard.** 26 of the 30 rows list 1M or more (some on third-party listings). Grok 4.7 lists 500K, and three rows are unconfirmed.
6. **Long prompts cost more.** OpenAI's GPT-6 tiers raise the input price above 272K tokens, Grok 4.7 doubles its price on prompts of 200K or more, and Claude Haiku 5.5 costs five times more above 100K.

## Where it stands now, and what it means for you

Start from the job and then pick the model. You'll find the shortlists on **lowob**'s job-by-job pages for [coding](https://lowob.com/research/best-ai-model-for-coding/), [writing](https://lowob.com/research/best-ai-model-for-writing/), [research and analysis](https://lowob.com/research/best-ai-model-for-research-and-analysis/), [agents](https://lowob.com/research/best-ai-model-for-agents-and-tool-use/) and [cost per task](https://lowob.com/research/cheapest-ai-model-per-task/).

Say you're on a marketing team. You might use a premium model once a quarter to draft a report and a budget model every week to tag 20,000 support tickets, which is two models at the same company because the jobs differ.

If it's consumer apps you're comparing and not API models, read [Claude vs ChatGPT vs Grok vs Muse plans](https://lowob.com/research/claude-vs-chatgpt-vs-grok-vs-muse-plans/) and [ChatGPT Business vs Claude Team](https://lowob.com/research/chatgpt-business-vs-claude-team/). The model inside a plan can change at any time, so check it on the day you buy.

## What lowob will test, and hasn't yet

**lowob** hasn't run any of these models on its own tasks yet, so "not yet tested" in the table means exactly that. The evidence on this page is the makers' claims and Arena's boards.

The plan is to run ten jobs on eight models, three times each, for 240 outputs. Each output gets scored blind as pass or fail, and the cost per accepted result is recorded. You don't have to wait to use the same method, which is laid out in [how to compare two AI models on your own tasks](https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/).

## Common mix-ups

- **Model vs app.** Claude, ChatGPT and Gemini are apps; the models inside them change. This table compares models in the API.
- **Leaderboard score vs your result.** Boards test generic prompts at high effort settings, and your own tasks may rank the models differently.
- **Price per token vs cost per task.** A cheap model that needs three tries can cost more than a dear one that gets it right. Compare the cost of one result you'd accept.

## What lowob would do

1. Pick one job and write down the five-line decision record below.
2. Shortlist two models for that job, one premium and one low-cost.
3. Run 30 real tasks through both, three times each, with the same inputs and prompts.
4. Send the work to whichever model the results favor, and put the next price change on your calendar. Gemini has price changes scheduled for January 1 and January 12, 2027.
5. Recheck monthly.

```
Job: [one task, e.g. "tag support tickets"]
Models tried: [A] vs [B], effort setting, date
Result: pass rate A __/90, B __/90; cost per accepted result A $__, B $__
Pick: [model], because [one sentence]
Recheck on: [date, 30 days out]
```

## Common questions

### What is the best AI model in 2027?

No single one. Claude Fable 5.2 tops Arena's agent index, GPT-6.3 Astra tops its Text and WebDev boards, and Gemini 4 Carbon tops its Creative Writing board, all read in December 2026. Claude Opus 5.6 is fourth on the agent index and too new for the other three readings.

### Which AI model is cheapest?

Of the 30 models in the table, Claude Haiku 5.5 and GPT-6 Luna are the cheapest on list price, at $0.10 input and $0.50 output per million tokens. Meta's Contributor mode for Muse Spark 1.3 used to be lower on output, at $0.10 and $0.20, but [Meta removed it from the API](https://lowob.com/research/meta-muse/) on December 16, 2026. Cost per task tells a different story, so see [cheapest AI model per task](https://lowob.com/research/cheapest-ai-model-per-task/).

### Which is the best open-weight model?

**lowob** hasn't tested them, so it doesn't pick one. Zhipu AI says GLM-5.3 is "the most capable open-weights model for coding", which is the maker's claim. DeepSeek V4.1 Flash was #18 on Arena WebDev on December 18, 2026. [This comparison](https://lowob.com/research/open-weight-leaders-compared/) covers size, license and price.

### Have we tested these across models?

Not yet. The planned test is above, and results will be added with dates.

### Is GPT-6.3 Astra better than Claude Fable 5.2?

It depends on the board. Astra leads Arena's Text and WebDev rankings, while Fable leads Arena's agent index. **lowob** hasn't tested them head to head.

### Which model has the largest context window?

Among current API models, OpenAI's GPT-6 tiers list 1.05 million tokens and most others list 1 million. The largest published figure **lowob** has found is still 10 million, for Llama 4 Scout in April 2025 ([Meta's llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md)).

### How often does this change?

At least monthly. In December 2026 alone, GPT-6.3 Astra, a DeepSeek V4.1 Flash update, Claude Opus 5.6 and Claude Sonnet 5.6 all arrived.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one job, shortlist two models and run 30 real tasks through both this week. If you want it wired into the tools you already use, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-ai-models-strengths-and-weaknesses-2027) Starts with a free one-hour consultation.

## Sources

- [Artificial Analysis, models leaderboard](https://artificialanalysis.ai/leaderboards/models)
- [Artificial Analysis, open-weights models](https://artificialanalysis.ai/models/open-source)
- [Arena, Text](https://arena.ai/leaderboard/text)
- [Arena, WebDev](https://arena.ai/leaderboard/webdev)
- [Arena, Creative Writing](https://arena.ai/leaderboard/text/creative-writing)
- [Arena, overall and Agent Arena Index](https://arena.ai/leaderboard)
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Anthropic, Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)
- [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0)
- [Kimi pricing](https://platform.kimi.ai/docs/pricing/chat)
- [GLM-5 README, Z.ai](https://github.com/zai-org/GLM-5)
- [groundcontrol prices, **lowob**](https://lowob.com/research/ground-control/prices/)
- [AI model retirement calendar, **lowob**](https://lowob.com/research/ai-model-retirement-calendar/)

Prices checked December 20, 2026. Arena boards read through December 23, 2026, with each board's date in the evidence table. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Every major AI model's strengths and weaknesses, going into 2027. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/ai-models-strengths-and-weaknesses-2027/](https://lowob.com/research/ai-models-strengths-and-weaknesses-2027/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Confirmed Kimi K3.1 Pro's price on Moonshot's own page.
- December 23, 2026: Corrected the Arena agent index ranks, which had left out Claude Opus 5.6 at #4.
- December 23, 2026: Added Grok 4.7's long-prompt price, DeepSeek V4 Pro's MIT license and Mistral 5 Flash's size and context, confirmed the Gemini 4 Argon retirement, and noted that Meta's Contributor price left the API on December 16, 2026.
- December 23, 2026: Removed a line saying lowob had tested these models, which it hasn't, clarified that Sonnet 5.6 costs about 10% more in Claude Code, and marked the Gemini 4 Argon retirement as lowob's own record.
- December 20, 2026: First published.
