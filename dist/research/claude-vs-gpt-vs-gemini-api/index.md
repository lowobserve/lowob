# Claude vs GPT vs Gemini in the API, tier by tier

Source: https://lowob.com/research/claude-vs-gpt-vs-gemini-api/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Claude Fable 5.2 and GPT-6.3 Astra both cost $8 in and $40 out per 1M tokens, Gemini 4 Carbon $4 and $20. Every API tier compared, December 2026.

**Claude, GPT and Gemini are the model families sold through the APIs of Anthropic, OpenAI and Google, each in three or four price tiers from a budget model to a flagship. As of December 23, 2026, Anthropic's top API model, Claude Fable 5.2, and OpenAI's, GPT-6.3 Astra, both list at $8 input and $40 output per million tokens, while Google's Gemini 4 Carbon lists at $4 and $20 and Gemini 4 Neon at $3 and $15. All three families offer about a million tokens of context and 50% batch discounts. They differ most in long-prompt pricing, input types, and where each leads on independent leaderboards.**

**IN SHORT:** You're looking at three companies with three model families at similar prices, so pick based on where each one wins your task and which cloud you already use. **lowob** sells no model, and it hasn't tested these three against each other yet.

This page looks at the API, the way developers buy these models. If you're after consumer and team subscriptions, see [Claude vs ChatGPT vs Grok vs Muse plans](https://lowob.com/research/claude-vs-chatgpt-vs-grok-vs-muse-plans/) and [ChatGPT Business vs Claude Team](https://lowob.com/research/chatgpt-business-vs-claude-team/). A plan and a model are different things, since ChatGPT is an app with plans and the GPT API sells models per token.

## Key facts

| Fact | Value | Source |
| --- | --- | --- |
| Flagship prices per 1M tokens (input / output) | Fable 5.2 $8 / $40; GPT-6.3 Astra $8 / $40; Gemini 4 Carbon $4 / $20; Gemini 4 Neon $3 / $15 | [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI](https://developers.openai.com/api/docs/pricing), [Google](https://aistudio.google.com/docs/pricing), Dec 23, 2026 |
| Budget prices per 1M tokens | Haiku 5.5 $0.10 / $0.50; GPT-6 Luna $0.10 / $0.50; Gemini 3.1 Flash-Lite $0.25 / $1.50 | same pages, Dec 23, 2026 |
| Batch discount | 50% at all three | same pages, Dec 23, 2026 |
| Flagship context | Claude 1M; GPT-6.3 Astra 1.05M; Gemini 1M | same pages, Dec 20, 2026 |
| Top of the Artificial Analysis Intelligence Index | Not shown, because its terms bar republishing | [Artificial Analysis](https://artificialanalysis.ai/) |
| **lowob** test | Not yet tested by **lowob** | n/a |

## What does each tier cost?

Prices below are list prices per 1 million tokens (input / output), from the makers' own pricing pages, checked December 23, 2026. Google's tier names weren't confirmed on its live models page when **lowob** looked on December 20, so the Gemini placement is **lowob**'s reading of price, not Google's label.

| Tier | Anthropic (Claude) | OpenAI (GPT) | Google (Gemini) |
| --- | --- | --- | --- |
| Flagship | Fable 5.2: $8 / $40 | GPT-6.3 Astra: $8 / $40 (up to 272K); $16 / $60 above | 4 Carbon: $4 / $20. 4 Neon: $3 / $15 |
| Upper-mid | Opus 5.6: $4 / $20 (5.5 is the same) | GPT-6.2 Sol: $2 / $10 (up to 272K), $4 / $15 above | none |
| Mid | Sonnet 5.6: $2 / $10 (5.5 is the same) | GPT-6.1 Terra: $1 / $5 (up to 272K), $2 / $7.50 above | 4 Hydrogen and Helium: $1.50 / $7.50 |
| Budget | Haiku 5.5: $0.10 / $0.50 (prompts up to 100K); $0.50 / $2.50 above | GPT-6 Luna: $0.10 / $0.50 (up to 272K); $0.20 / $0.75 above | 3.5 Flash-Lite $0.30 / $2.50; 3.1 Flash-Lite $0.25 / $1.50; 3.8 Flash $0.75 / $3.75 |
| Restricted | Mythos 5.2 (verified programs) | GPT-6 Rosalind (life sciences), GPT-6.3 Astra for Law | none |

There are two dates to keep in mind. Gemini 3.8 Flash doubles on January 1, 2027 (to $1.50 / $7.50), and Gemini 4 cache writes start costing 1.25 times the input price from January 12, 2027. Prices moved monthly in late 2026, so keep the model as a setting you can change.

Prompt length changes the ranking more than you'd expect. This is the list-price arithmetic for one request with 2,000 tokens out, first with a short prompt and then with a very long one. It leaves out caching and thinking tokens.

| Model | 20,000 tokens in | 300,000 tokens in |
| --- | --- | --- |
| GPT-6.3 Astra | $0.24 | $4.92 |
| Claude Fable 5.2 | $0.24 | $2.48 |
| Gemini 4 Carbon | $0.12 | $1.24 |
| Claude Opus 5.6 | $0.12 | $1.24 |
| GPT-6.2 Sol | $0.060 | $1.23 |
| Claude Sonnet 5.6 | $0.060 | $0.62 |
| Claude Haiku 5.5 | $0.0030 | $0.155 |
| GPT-6 Luna | $0.0030 | $0.0615 |

Astra and Fable cost the same on the short prompt, but on the long one Astra is about twice the price because it's past 272K. Sol and Sonnet 5.6 split the same way. At the budget end it goes the other way, since Haiku's rate rises at 100K, and Luna comes out about 60% cheaper. So if most of your prompts run that long, compare vendors on the long-prompt rate, and see if you can trim the prompt under the threshold before you switch.

## How do they compare side by side?

On paper they look alike, and the differences are in the details.

|  | Claude | GPT | Gemini |
| --- | --- | --- | --- |
| Context (flagship) | 1M | 1.05M | 1M |
| Max output (flagship) | 128K | 128K | Not confirmed |
| Input types (flagship) | Text, image | Text, image, audio, video (Responses API) | Text, image, audio, video (detail not confirmed) |
| Batch discount | 50% | 50% | 50% (Carbon, Neon, Hydrogen, Flash) |
| Cached input (flagship) | $0.20 per 1M on a hit; 5-minute and 1-hour cache writes priced separately | $0.40 on a hit; 30-minute and 12-hour cache writes priced separately | Neon $0.15; Carbon $0.20 (cache writes 1.25x input from Jan 12, 2027) |
| Long-prompt surcharge | Haiku 5.5 above 100K | The GPT-6 tiers in the table, above 272K | None listed for Gemini 4 |
| Clouds | Claude API, AWS, Google Cloud, Microsoft Foundry | OpenAI API; OpenAI says Amazon Bedrock, Google Cloud Vertex AI and Microsoft Azure sell its models too, without saying which versions | Gemini API, Vertex AI, Google products |
| Agent features in the API | Managed agents (Apr 8, 2026); MCP connector (May 22, 2025); computer use (Oct 22, 2024) | Tool search and computer tool (Mar 5, 2026); agent session settings (Sep 18, 2026) | Not read |

The dates for agent features come from each maker's SDK changelog. **lowob** didn't read Google's, so it says nothing about Google's dates.

## Where does each lead on the leaderboards?

Each family leads somewhere, and who's ahead depends on the board you're reading. These are other people's tests, shown with their dates, and **lowob** didn't run any of them.

| Board | Claude | GPT | Gemini |
| --- | --- | --- | --- |
| Artificial Analysis Intelligence Index | Not shown (terms) | Not shown (terms) | Not shown (terms) |
| Arena Text (Dec 23) | Fable 5.2: #6 | Astra: #1 (1,552) | Carbon: #2 (1,528) |
| Arena WebDev (Dec 18) | Opus 5.5: #2; Fable 5.2: #3 | Astra: #1 (1,942) | Neon: #7 |
| Arena Creative Writing (Dec 17) | Fable 5.2: #4 | Astra: #2 | Carbon: #1 (1,545) |
| Arena Agent index (Dec 23) | Fable 5.2: #1 (1,448), Opus 5.5: #3 | Astra: #2 (1,395) | Neon: #6 (1,337) |
| **lowob** test | Not yet tested | Not yet tested | Not yet tested |

So on Arena's WebDev board, GPT-6.3 Astra is first and two Claude models follow, while on the Agent index Fable 5.2 is first and on creative writing it's Gemini 4 Carbon. Opus 5.6 came out on December 21, after the WebDev row was read, and Arena's overview page now lists it second there. One row isn't enough to call any of them the best, and none of these boards tested your task.

## How it came about

There isn't much history to tell, but these dates help you read the table:

| Date | Milestone | Source |
| --- | --- | --- |
| Sep 22, 2026 | GPT-6 Luna released (date from press, since OpenAI's page shows none); Claude Opus 5.5 the same day | [OpenAI](https://openai.com/index/introducing-gpt-6-sol-and-luna), [TechCrunch on Luna](https://techcrunch.com/2026/09/22/openai-launches-gpt-6-sol-and-luna/), [TechCrunch on Opus 5.5](https://techcrunch.com/2026/09/22/anthropic-releases-opus-5-5-with-lower-prices-and-fable-level-performance/) |
| Nov 9, 2026 | Claude Fable 5.2 released | [Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2) |
| Nov 10, 2026 | Gemini 4 Carbon generally available | [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) |
| Nov 17, 2026 | GPT-6.2 Sol released (press-reported) | [9to5Google](https://9to5google.com/2026/11/17/openai-releases-gpt-6-2-astra-and-sol-for-complex-projects-a-week-after-claude-5-2/) |
| Dec 11, 2026 | GPT-6.3 Astra released (date from press, since OpenAI's page shows none) | [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/), [9to5Mac](https://9to5mac.com/2026/12/11/openai-gpt-6-3-astra-announcement/) |
| Dec 15, 2026 | Gemini 4 Argon retired and routed to Gemini 4 Carbon | [Google changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| Dec 21, 2026 | Claude Opus 5.6 and Sonnet 5.6 released at the 5.5 prices | [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) |

GPT-6.1 Terra launched on October 26, 2026, according to [press coverage](https://forkast.news/gpt-6-1-terra-arrives-at-1-5-half-the-rate-of-a-model-openai-shipped-27-days-ago/), since OpenAI's page shows no date.

## What does it mean for you?

Before you chase a leaderboard, match the API to what you're already working with and what the job needs.

- **Already on AWS or Microsoft?** Anthropic lists AWS, Google Cloud and Microsoft Foundry for Claude. OpenAI's pricing page says Amazon Bedrock, Vertex AI and Microsoft Azure sell its models too, but it doesn't say which versions, so check your cloud's catalog for GPT-6.3.
- **Long prompts?** Watch OpenAI's 272K threshold and Claude Haiku's 100K threshold.
- **Video or audio input?** GPT-6.3 Astra takes both. Gemini is listed as taking them too, but **lowob** couldn't confirm the detail, so check Google's model page first. Claude lists text and image.
- **Tightest budget?** Haiku 5.5 and GPT-6 Luna tie at $0.10 / $0.50. Google's cheapest current input is Gemini 3.1 Flash-Lite at $0.25.

Say your company already pays for Google Cloud. You could run Gemini 4 Neon for document analysis on the existing bill and call Claude Opus 5.6 through Google Cloud for coding tasks, so both go through the cloud account you already have.

## What lowob would do

1. Write down the tier your job needs, using the table above. Start lower than you think.
2. Check prompt size: under 100K, under 272K, or larger.
3. Ask whether the job can run in batch. It's half price at all three.
4. List the cloud contracts you already hold, since they often decide it.
5. Run a 30-task comparison on your two finalists with your own data.
6. Keep the model name in a setting, not in your code.

## Common questions

### Is the Claude API cheaper than OpenAI's?

At the top and bottom tiers they cost the same ($8 / $40 and $0.10 / $0.50), and Claude Sonnet 5.6 and GPT-6.2 Sol both list at $2 / $10. OpenAI's GPT-6.1 Terra ($1 / $5) has no direct Claude price match. Long prompts change that, since the GPT-6 rates go up above 272K input tokens and Claude's stay flat on every current model except Haiku 5.5.

### Which API has the biggest context?

OpenAI's GPT-6 tiers list 1.05M tokens. Claude and Gemini list 1M.

### Which is best?

It depends on the board and your task, and **lowob** hasn't tested them yet. The leaderboard table above shows who leads where.

### Can I use Claude on Azure?

Yes. Claude models are listed on Microsoft Foundry, as well as AWS and Google Cloud, per Anthropic's pages as read December 23, 2026.

### Which is best for coding, Claude or GPT?

On Arena's WebDev board (December 18, 2026), GPT-6.3 Astra is first, and Claude Opus 5.5 and Fable 5.2 are second and third. By December 23, Arena's overview page listed the newer Opus 5.6 second. Not yet tested by **lowob**.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one job you want to run through an API, choose two finalists from the tier table, and run 30 real examples on both. Then compare how many results you could use as they came and what each run cost.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-claude-vs-gpt-vs-gemini-api) Starts with a free one-hour consultation.

## Sources

- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Google Gemini API pricing](https://aistudio.google.com/docs/pricing)
- [Google Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)
- [Claude Fable 5.2 announcement](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- [Claude Opus 5.6 and Sonnet 5.6 announcement](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [GPT-6.3 Astra announcement](https://openai.com/index/introducing-gpt-6-3-astra/)
- [Gemini 4 Carbon announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)
- [Artificial Analysis](https://artificialanalysis.ai/) and Arena leaderboards, read December 17 to 23, 2026
- Anthropic and OpenAI SDK changelogs, read Dec 20, 2026
- Related on **lowob**: [Claude plans explained](https://lowob.com/research/claude-plans-explained/), [ChatGPT plans explained](https://lowob.com/research/chatgpt-plans-explained/), [groundcontrol prices](https://lowob.com/research/ground-control/prices/), [Best LLM gateways](https://lowob.com/research/best-llm-gateways/)

Prices and the Arena Text and Agent rows checked December 23, 2026. Everything else checked December 20, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Claude vs GPT vs Gemini in the API, tier by tier. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/claude-vs-gpt-vs-gemini-api/](https://lowob.com/research/claude-vs-gpt-vs-gemini-api/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added what one short and one very long prompt cost on eight models, and noted that Gemini audio and video input is not confirmed.
- December 23, 2026: Added GPT-6.1 Terra's release date and the newer GPT-6.3 Astra for Law.
- December 23, 2026: Updated the table to Claude Opus 5.6 and Sonnet 5.6, corrected which clouds sell OpenAI's models and Gemini's long-prompt pricing, added OpenAI's rates above 272K tokens, and reread the prices and two Arena boards.
- December 20, 2026: First published.
