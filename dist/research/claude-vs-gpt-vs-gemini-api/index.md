# Claude vs GPT vs Gemini in the API, tier by tier

Source: https://lowob.com/research/claude-vs-gpt-vs-gemini-api/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Anthropic, OpenAI and Google API models compared tier by tier: prices, context, batch and cache discounts, clouds, agent features and ranks. Dec 2026.

<section id="answer">

**Claude, GPT and Gemini are the model families sold through the APIs of Anthropic, OpenAI and Google, each in three or four price tiers from a budget model to a flagship. As of December 20, 2026, Anthropic's top API model, Claude Fable 5.2, and OpenAI's, GPT-6.3 Astra, both list at $8 input and $40 output per million tokens, while Google's Gemini 4 Carbon lists at $4 and $20 and Gemini 4 Neon at $3 and $15. All three families offer about a million tokens of context and 50% batch discounts. They differ most in long-prompt pricing, which clouds sell them, and where each leads on independent leaderboards.**

</section>

**IN SHORT:** Three companies, three model families, similar prices. Pick on where each wins your task and which cloud you already use. **lowob** sells no model, and **lowob** has not yet tested these three against each other.

## Key facts

| Fact | Value | Source |
|---|---|---|
| Flagship prices per 1M tokens (input / output) | Fable 5.2 $8 / $40; GPT-6.3 Astra $8 / $40; Gemini 4 Carbon $4 / $20; Gemini 4 Neon $3 / $15 | [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI](https://developers.openai.com/api/docs/pricing), [Google](https://aistudio.google.com/docs/pricing), Dec 20, 2026 |
| Budget prices per 1M tokens | Haiku 5.5 $0.10 / $0.50; GPT-6 Luna $0.10 / $0.50; Gemini 3.1 Flash-Lite $0.25 / $1.50 | same pages, Dec 20, 2026 |
| Batch discount | 50% at all three | same pages, Dec 20, 2026 |
| Flagship context | Claude 1M; GPT-6.3 Astra 1.05M; Gemini 1M | same pages, Dec 20, 2026 |
| Top of the Artificial Analysis Intelligence Index | See Artificial Analysis | [Artificial Analysis](https://artificialanalysis.ai/), Dec 20, 2026 |
| **lowob** test | Not yet tested by **lowob** | n/a |

## What does each tier cost?

Prices below are list prices per 1 million tokens (input / output), from the makers' own pricing pages, checked December 20, 2026. Google's tier names are not confirmed on its live models page as of that date, so the Gemini placement is **lowob**'s reading of price, not Google's label.

| Tier | Anthropic (Claude) | OpenAI (GPT) | Google (Gemini) |
|---|---|---|---|
| Flagship | Fable 5.2: $8 / $40 | GPT-6.3 Astra: $8 / $40 (up to 272K); $16 / $60 above | 4 Carbon: $4 / $20. 4 Neon: $3 / $15 |
| Upper-mid | Opus 5.5: $4 / $20 | GPT-6.2 Sol: $2 / $10 (up to 272K) | none |
| Mid | Sonnet 5.5: $2 / $10 | GPT-6.1 Terra: $1 / $5 | 4 Hydrogen and Helium: $1.50 / $7.50 |
| Budget | Haiku 5.5: $0.10 / $0.50 (prompts up to 100K); $0.50 / $2.50 above | GPT-6 Luna: $0.10 / $0.50 (up to 272K) | 3.5 Flash-Lite $0.30 / $2.50; 3.1 Flash-Lite $0.25 / $1.50; 3.8 Flash $0.75 / $3.75 |
| Restricted | Mythos 5.2 (verified programs) | GPT-6 Rosalind (life sciences), GPT-6.2 Astra for Law | none |

Two dates matter. Gemini 3.8 Flash doubles on January 1, 2027 (to $1.50 / $7.50), and Gemini 4 cache writes start costing 1.25 times the input price from January 12, 2027. Prices moved monthly in late 2026, so keep the model a setting you can change.

## How do they compare side by side?

They look alike on paper and differ in the details.

| | Claude | GPT | Gemini |
|---|---|---|---|
| Context (flagship) | 1M | 1.05M | 1M |
| Max output (flagship) | 128K | 128K | Not confirmed |
| Input types (flagship) | Text, image | Text, image, audio, video (Responses API) | Text, image, audio, video (detail not confirmed) |
| Batch discount | 50% | 50% | 50% (Neon, Hydrogen, Flash) |
| Cached input (flagship) | $0.20 per 1M on a hit; 5-minute and 1-hour cache writes priced separately | $0.40 | Neon $0.15; Carbon $0.20 (cache writes 1.25x input from Jan 12, 2027) |
| Long-prompt surcharge | Haiku 5.5 above 100K | All GPT-6 tiers above 272K | Gemini 4 cache writes (from Jan 12, 2027) |
| Clouds | Claude API, AWS, Google Cloud, Microsoft Foundry | OpenAI API; Azure (third-party listing, not confirmed for 6.3) | Gemini API, Vertex AI, Google products |
| Agent features in the API | Managed agents (Apr 8, 2026); MCP connector (May 22, 2025); computer use (Oct 22, 2024) | Tool search and computer tool (Mar 5, 2026); agent session settings (Sep 18, 2026) | Not read |

The agent-feature dates come from each maker's SDK changelog. **lowob** didn't read Google's, so **lowob** says nothing about it.

## Where does each lead on the leaderboards?

Each family leads somewhere, and the order changes by board. These are other people's tests, dated, and not **lowob** results.

| Board | Claude | GPT | Gemini |
|---|---|---|---|
| Artificial Analysis Intelligence Index (Dec 20) | See Artificial Analysis | See Artificial Analysis | See Artificial Analysis |
| Arena Text (Dec 17) | Fable 5.2: #6 | Astra: #1 (1,550) | Carbon: #2 (1,527) |
| Arena WebDev (Dec 18) | Opus 5.5: #2; Fable 5.2: #3 | Astra: #1 (1,942) | Neon: #7 |
| Arena Creative Writing (Dec 17) | Fable 5.2: #4 | Astra: #2 | Carbon: #1 (1,545) |
| Arena Agent index (Dec 20) | Fable 5.2: #1 (1,448) | Astra: #2 | Neon: #4 |
| **lowob** test | Not yet tested | Not yet tested | Not yet tested |

So on Arena's WebDev board, GPT-6.3 Astra is first and two Claude models follow. On the Agent index it's Fable 5.2 first. On creative writing it's Gemini 4 Carbon. If you read one row and call it "best", you'll be wrong on the next. **lowob** hasn't tested any of them on your task, and neither has the leaderboard.

## How it came about

Short on history, but these dates frame the table:

| Date | Milestone | Source |
|---|---|---|
| Sep 22, 2026 | GPT-6 Luna released (press-reported); Opus 5.5 the same day (press-reported) | [OpenAI](https://openai.com/index/introducing-gpt-6-sol-and-luna), [TechCrunch](https://techcrunch.com/2026/09/22/anthropic-releases-opus-5-5-with-lower-prices-and-fable-level-performance/) |
| Nov 9, 2026 | Claude Fable 5.2 released | [Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2) |
| Nov 10, 2026 | Gemini 4 Carbon generally available | [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) |
| Nov 17, 2026 | GPT-6.2 Sol released (press-reported) | [9to5Google](https://9to5google.com/2026/11/17/openai-releases-gpt-6-2-astra-and-sol-for-complex-projects-a-week-after-claude-5-2/) |
| Dec 11, 2026 | GPT-6.3 Astra released (press-reported) | [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/) |
| Dec 15, 2026 | Gemini 4 Argon retired and routed to Gemini 4 Carbon | [Google changelog](https://ai.google.dev/gemini-api/docs/changelog) |

GPT-6.1 Terra's release date isn't confirmed (autumn 2026), so it isn't dated here.

## What does it mean for you?

Match the API to your constraints before you chase a leaderboard.

- **Already on AWS or Microsoft?** Claude lists AWS, Google Cloud and Microsoft Foundry. GPT-6.x's Azure listing is third-party, and unconfirmed for 6.3.
- **Long prompts?** Watch OpenAI's 272K threshold and Claude Haiku's 100K threshold.
- **Video or audio input?** GPT-6.3 Astra and Gemini list them. Claude lists text and image.
- **Tightest budget?** Haiku 5.5 and GPT-6 Luna tie at $0.10 / $0.50. Google's cheapest current input is Gemini 3.1 Flash-Lite at $0.25.

A plain example. A company already paying for Google Cloud runs Gemini 4 Neon for document analysis on its existing bill, and calls Claude Opus 5.5 through Vertex AI for coding tasks, with no new vendor contract.

## What we'd do

1. Write down the tier your job needs, using the table above. Start lower than you think.
2. Check prompt size: under 100K, under 272K, or larger.
3. Ask whether the job can run in batch. It's half price at all three.
4. List the cloud contracts you already hold. They often decide it.
5. Run a 30-task comparison on your two finalists with your own data.
6. Keep the model name in a setting, not in your code.

## Common questions

### Is the Claude API cheaper than OpenAI's?

At the top and bottom tiers they match ($8 / $40 and $0.10 / $0.50). Claude Sonnet 5.5 and GPT-6.2 Sol both list at $2 / $10. OpenAI's GPT-6.1 Terra ($1 / $5) has no direct Claude price match.

### Which API has the biggest context?

OpenAI's GPT-6 tiers list 1.05M tokens. Claude and Gemini list 1M.

### Which is best?

It depends on the board and the task, and **lowob** hasn't tested them yet. The leaderboard tables above show who leads where.

### Can I use Claude on Azure?

Claude models are listed on Microsoft Foundry, as well as AWS and Google Cloud, per Anthropic's pricing page as recorded December 20, 2026.

### Which is best for coding, Claude or GPT?

On Arena's WebDev board (December 18, 2026), GPT-6.3 Astra is first, and Claude Opus 5.5 and Fable 5.2 are second and third. Not yet tested by lowob.

## Sources

- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Google Gemini API pricing](https://aistudio.google.com/docs/pricing)
- [Google Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)
- [Claude Fable 5.2 announcement](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- [GPT-6.3 Astra announcement](https://openai.com/index/introducing-gpt-6-3-astra/)
- [Gemini 4 Carbon announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)
- [Artificial Analysis](https://artificialanalysis.ai/) and Arena leaderboards, read December 17 to 20, 2026
- Anthropic and OpenAI SDK changelogs, read Dec 20, 2026
- Related on **lowob**: [Claude plans explained](https://lowob.com/research/claude-plans-explained/), [ChatGPT plans explained](https://lowob.com/research/chatgpt-plans-explained/), [groundcontrol prices](https://lowob.com/research/ground-control/prices/), [Best LLM gateways](https://lowob.com/research/best-llm-gateways/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Claude vs ChatGPT vs Grok vs Muse: What Each Plan Is and Who It's For (December 2026)](https://lowob.com/research/claude-vs-chatgpt-vs-grok-vs-muse-plans/)
- [ChatGPT Business vs Claude Team: seats, credits and limits for 2027](https://lowob.com/research/chatgpt-business-vs-claude-team/)
- [Claude Plans Explained: Free, Pro, Max, Ultra, Team and Enterprise (December 2026)](https://lowob.com/research/claude-plans-explained/)
- [ChatGPT Plans Explained: Free, Go, Plus and Three Pros (December 2026)](https://lowob.com/research/chatgpt-plans-explained/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
