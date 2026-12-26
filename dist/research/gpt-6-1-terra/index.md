# GPT-6.1 Terra

Source: https://lowob.com/research/gpt-6-1-terra/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: GPT-6.1 Terra (Oct 26, 2026) is OpenAI's fast model for visual reasoning and computer use: $1 in, $5 out per 1M tokens, 1.05M context.

**GPT-6.1 Terra is OpenAI's fast, efficient large language model for visual reasoning and computer use, released on October 26, 2026 at $1 per million input tokens and $5 per million output tokens.** It has a 1.05 million token context window and 128,000 output tokens, and it reads text and images. OpenAI says it completes agent tasks over three times faster than its Astra model. The date comes from [press coverage](https://forkast.news/gpt-6-1-terra-arrives-at-1-5-half-the-rate-of-a-model-openai-shipped-27-days-ago/), since OpenAI's launch page doesn't show one.

**IN SHORT:** Terra is the cheaper OpenAI model you reach for when the job involves looking at screenshots, drawings or scanned forms, or driving software the way a person would. Per token it costs half as much as GPT-6.2 Sol and ten times as much as GPT-6 Luna. **lowob** hasn't tested it yet, so every strength below is either OpenAI's claim or an independent ranking, and is labeled that way.

## Key facts

| Fact | Detail |
| --- | --- |
| Maker and ID | OpenAI; API model ID gpt-6.1-terra ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Price | $1 in / $5 out per 1M tokens up to 272K input; $2 / $7.50 above that ([OpenAI pricing](https://developers.openai.com/api/docs/pricing), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Cached and batch | Cached input $0.05; Batch $0.50 / $2.50 ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Context and output | 1.05M tokens in, 128K out ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Input and output types | Text and image in; text out ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Knowledge cutoff | June 1, 2026 ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Release date | October 26, 2026, per [Forkast](https://forkast.news/gpt-6-1-terra-arrives-at-1-5-half-the-rate-of-a-model-openai-shipped-27-days-ago/). OpenAI's [launch page](https://openai.com/index/introducing-gpt-6-1-terra/) has no date |
| Status | Generally available ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Where to run it | OpenAI API; ChatGPT Work and Codex ([OpenAI launch page](https://openai.com/index/introducing-gpt-6-1-terra/)), including the Free and Go plans ([ChatGPT plans explained](https://lowob.com/research/chatgpt-plans-explained/)). Azure availability is not confirmed as of December 20, 2026 |
| Independent ranking | Agent Arena Index: #14, 1,234 (Max effort), read December 20, 2026 ([Arena](https://arena.ai/leaderboard)) |

## What is GPT-6.1 Terra?

Terra is OpenAI's low-cost tier for work that involves seeing, and OpenAI's own one-line description is "a fast, efficient model for visual reasoning". Its launch page names jobs like reading technical drawings, filling out forms and editing videos.

"Computer use" means the model looks at a screen and operates it by reading what's there, deciding where to click and typing into fields. That's the skill Terra is built around, which is why it's a good fit for back-office chores that have no tidy API.

It has two cousins you'll want to keep straight. GPT-5.6 Terra is its predecessor, and GPT-6.2 Sol is OpenAI's everyday model at twice Terra's token price. In the GPT-6 family, Terra sits between Sol and the very cheap GPT-6 Luna.

Say you're a bookkeeper and you photograph 50 receipts. Terra reads each one and fills in the expense form fields, and you check the totals.

## How did Terra come about?

OpenAI introduced GPT-6.1 Terra as the successor to GPT-5.6 Terra, and the idea was to bring visual and computer-use skills to a cheap, fast tier. OpenAI says it launched at half the price of GPT-5.6 Terra.

| Date | Milestone | Source |
| --- | --- | --- |
| Not confirmed | GPT-5.6 Terra, the predecessor | [OpenAI launch page](https://openai.com/index/introducing-gpt-6-1-terra/) (names it, with no date) |
| October 26, 2026 | GPT-6.1 Terra launches at half the price of GPT-5.6 Terra | [Forkast](https://forkast.news/gpt-6-1-terra-arrives-at-1-5-half-the-rate-of-a-model-openai-shipped-27-days-ago/) for the date, [OpenAI launch page](https://openai.com/index/introducing-gpt-6-1-terra/) |
| December 20, 2026 | Described on OpenAI's models page as a fast, efficient model for visual reasoning | [OpenAI models page](https://developers.openai.com/api/docs/models) |

In the GPT-6 family today, it's the value option for visual and computer-use work. **lowob** couldn't find a release date or a retirement date for GPT-5.6 Terra, so check OpenAI's deprecations page and the [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) if you still use it.

## What does GPT-6.1 Terra cost?

Terra costs $1 per million input tokens and $5 per million output tokens, as long as your prompt stays at or under 272,000 tokens, and above that it's $2 in and $7.50 out. Cached input (a prompt prefix you've sent before) is $0.05, while Batch runs are $0.50 in and $2.50 out. The groundcontrol prices page and OpenAI's pricing page agree.

Here's the cost of one standard **lowob** task, meaning 20,000 tokens of input and 2,000 of output, with no caching, at standard rates. Treat it as list-price math rather than a measurement. Thinking tokens bill as output and aren't counted here, so real tasks cost more.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| GPT-6.1 Terra | $1 / $5 | $0.030 |
| GPT-6.2 Sol | $2 / $10 | $0.060 |
| GPT-6 Luna | $0.10 / $0.50 | $0.0030 |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.045 |

![One standard task costs $0.030 on Terra, half of GPT-6.2 Sol and ten times GPT-6 Luna. Bars: GPT-6.1 Terra 0.03; GPT-6.2 Sol 0.06; GPT-6 Luna 0.003; Gemini 4 Hydrogen 0.045.](https://lowob.com/assets/research/visuals/gpt-6-1-terra-3.svg)

One standard task costs $0.030 on Terra, half of GPT-6.2 Sol and ten times GPT-6 Luna

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. GPT-6.1 Terra: $0.0300 [highlighted]
3. GPT-6.2 Sol: $0.0600
4. GPT-6 Luna: $0.0030
5. Gemini 4 Hydrogen: $0.0450

Run that task 100 times and you pay $3.00 on Terra, $6.00 on Sol and $0.30 on Luna. Reasoning models spend extra tokens thinking, so the effort setting moves the real bill.

## What is it best and worst at?

Each strength below is labeled with its type of evidence, and **lowob** hasn't tested any of it.

**Strongest at**

- **Visual reasoning and computer use (OpenAI's claim).** Terra beats GPT-5.6 Terra on MMMU-Pro at every effort setting and on OSWorld 2.1 at medium effort. The launch page reports 50.3% on Terminal-Bench 4.0 at max effort.
- **Speed (OpenAI's claim).** Agent tasks finish over three times faster than on its Astra model. OpenAI said that at Terra's October launch, so the comparison is with an Astra older than today's GPT-6.3.
- **Agent ranking (independent).** It ranked #14 on Arena's Agent Arena Index at 1,234 with Max effort, read December 20, 2026, and you can check the [live board](https://arena.ai/leaderboard). Arena scores come from crowd votes. Terra wasn't in the visible top 15 of Arena's text board on December 17, 2026.

**Weakest at**

- **The hardest coding (OpenAI's claim).** Its Sol and Astra models remain better for the most complex coding.
- **Factual errors at low effort (OpenAI's claim).** On OpenAI's error-inducing prompts, the error rate is 16.7% at low effort and 4.3% at max.

[Artificial Analysis](https://artificialanalysis.ai/) is a good place to see a current third-party ranking on cost and capability. **lowob** doesn't republish its figures.

**lowob**'s planned tests are **not yet run**. They use five tasks from the groundcontrol skills library, which are extract-numbers-from-a-report (charts and scanned PDFs), accessibility-quick-check, landing-page-offer-critique, fact-check-against-sources and categorize-business-expenses. Every model gets the same input and the same skill text at its default effort, and results are reported as accepted-without-edits, minutes of human fixing and dollars per accepted output, taking the median of three runs.

## Terra vs Sol vs Luna: which one fits?

If your input is an image or a screen and you want speed at a low price, pick Terra. Sol is the one for general everyday work if you can pay twice the token price, and Luna is for simple work in huge volumes.

| Pick Terra when | Skip Terra when |
| --- | --- |
| You're reading screenshots, drawings and scanned forms | You need the hardest coding |
| You're running computer-use agents on a budget | Factual errors at low effort would be costly |
| Speed matters more than peak reasoning | It's simple work in huge volumes, where GPT-6 Luna costs a tenth as much |

One habit worth picking up from OpenAI's own numbers is to avoid low effort for anything factual. OpenAI's error rate falls from 16.7% at low to 4.3% at max, so test whether the extra cost is worth it for you.

![GPT-6.1 Terra sits between GPT-6.2 Sol and GPT-6 Luna. The term GPT-6.1 Terra sits in the middle, linked to Computer use, Vision, GPT-6.2 Sol, GPT-6 Luna, Effort setting.](https://lowob.com/assets/research/visuals/gpt-6-1-terra-4.svg)

GPT-6.1 Terra sits between GPT-6.2 Sol and GPT-6 Luna

Text version of this visual

- The term: GPT-6.1 Terra
- Related: Computer use: its focus
- Related: Vision: image input
- Related: GPT-6.2 Sol: everyday tier above
- Related: GPT-6 Luna: cheaper tier
- Related: Effort setting: trades errors for cost

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
| --- | --- | --- | --- | --- | --- |
| GPT-6.1 Terra | gpt-6.1-terra; Terra | OpenAI | October 26, 2026 (press date) | 6.1 | computer use, GPT-6.2 Sol, GPT-6 Luna, vision |

## What lowob would do

1. Collect 20 real jobs that involve images or screens, such as receipts, forms, dashboards and drawings.
2. Run them on Terra at medium effort and on whichever model you use now, then count the outputs you'd accept without edits.
3. Price each run from your actual bill, not from the list price.
4. Repeat the factual jobs at high effort and see whether the error count drops enough to justify the cost.
5. Keep the model name in a setting instead of in your code, so you can switch when OpenAI ships the next version. Related reading: [what is model routing](https://lowob.com/research/what-is-model-routing/) and [what is a context window](https://lowob.com/research/what-is-a-context-window/).

## Common questions

### What is GPT-6.1 Terra's context window?

1.05 million tokens, with up to 128,000 output tokens. Prompts above 272,000 tokens are billed at the higher rate.

### Is GPT-6.1 Terra in ChatGPT?

Yes. OpenAI's launch page lists it for Plus, Pro, Enterprise and Edu users in ChatGPT Work and Codex. ChatGPT's pricing page also listed it on Free and Go when **lowob** read it for [ChatGPT plans explained](https://lowob.com/research/chatgpt-plans-explained/) in December 2026, with limited use of Work and Codex.

### How much does GPT-6.1 Terra cost?

$1 in and $5 out per million tokens up to 272K input, $0.05 cached, and $0.50 / $2.50 for Batch. Above 272K input it's $2 / $7.50.

### Is GPT-6.1 Terra good at coding?

OpenAI reports 50.3% on Terminal-Bench 4.0 at max effort, but it says its Sol and Astra models are still better for the most complex coding.

### Does OpenAI use my API data to train Terra?

OpenAI's your-data guide says API data is not used to train or improve its models unless you opt in. Abuse-monitoring logs are kept for up to 30 days, and zero data retention needs OpenAI's approval. Check the guide before sending sensitive material; this is general information, not legal advice.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one chore where someone reads a scan or a screen and retypes it, collect 20 real examples, and run them through Terra at medium effort.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-gpt-6-1-terra) Starts with a free one-hour consultation.

## Sources

- [OpenAI: Introducing GPT-6.1 Terra](https://openai.com/index/introducing-gpt-6-1-terra/)
- [OpenAI API models](https://developers.openai.com/api/docs/models)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Arena leaderboard](https://arena.ai/leaderboard)
- [Artificial Analysis](https://artificialanalysis.ai/) (linked, figures not republished)
- [Forkast: GPT-6.1 Terra launch](https://forkast.news/gpt-6-1-terra-arrives-at-1-5-half-the-rate-of-a-model-openai-shipped-27-days-ago/), October 26, 2026, read December 23, 2026
- Related on **lowob**: [OpenAI tool profile](https://lowob.com/synapse/tools/openai/), [ChatGPT plans explained](https://lowob.com/research/chatgpt-plans-explained/), [what is prompt caching](https://lowob.com/research/what-is-prompt-caching/), [what is a reasoning model](https://lowob.com/research/what-is-a-reasoning-model/)

Checked December 20, 2026, with the release date checked December 23. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). GPT-6.1 Terra. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/gpt-6-1-terra/](https://lowob.com/research/gpt-6-1-terra/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added that ChatGPT's Free and Go plans include GPT-6.1 Terra.
- December 23, 2026: Added GPT-6.1 Terra's release date, October 26, 2026.
- December 20, 2026: First published.
