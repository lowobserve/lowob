# GPT-6.1 Terra

Source: https://lowob.com/research/gpt-6-1-terra/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: GPT-6.1 Terra is OpenAI's fast model for visual reasoning and computer use: $1 in, $5 out per 1M tokens, 1.05M context. Dated facts and fit.

<section id="answer">

**GPT-6.1 Terra is OpenAI's fast, efficient large language model for visual reasoning and computer use, released in autumn 2026 at $1 per million input tokens and $5 per million output tokens.** It has a 1.05 million token context window and 128,000 output tokens, and it reads text and images. OpenAI says it completes agent tasks over three times faster than its Astra model, and its launch page carries no release date, so treat "autumn 2026" as approximate.

</section>

**IN SHORT:** Terra is the cheaper OpenAI model you reach for when the job involves looking at screenshots, drawings or scanned forms, or driving software the way a person would. It costs half as much per token as GPT-6.2 Sol and ten times as much as GPT-6 Luna. **lowob** has not tested it yet, so every strength below is OpenAI's claim or an independent ranking, labeled as such.

## Key facts

| Fact | Detail |
|---|---|
| Maker and ID | OpenAI; API model ID gpt-6.1-terra ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Price | $1 in / $5 out per 1M tokens up to 272K input; $2 / $7.50 above that ([OpenAI pricing](https://developers.openai.com/api/docs/pricing), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Cached and batch | Cached input $0.05; Batch $0.50 / $2.50 ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Context and output | 1.05M tokens in, 128K out ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Input and output types | Text and image in; text out ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Knowledge cutoff | June 1, 2026 ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Release date | Not published. OpenAI's launch page has no date ([OpenAI launch page](https://openai.com/index/introducing-gpt-6-1-terra/)) |
| Status | Generally available ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Where to run it | OpenAI API; ChatGPT Work and Codex ([OpenAI launch page](https://openai.com/index/introducing-gpt-6-1-terra/)). Azure availability is not confirmed as of December 20, 2026 |
| Independent ranking | Agent Arena Index: #14, 1,234 (Max effort), read December 20, 2026 ([Arena](https://arena.ai/leaderboard)) |

## What is GPT-6.1 Terra?

Terra is OpenAI's low-cost tier for work that involves seeing. OpenAI's own one-line description is "a fast, efficient model for visual reasoning". Its launch page names jobs like reading technical drawings, filling out forms and editing videos.

"Computer use" means the model looks at a screen and operates it: reading what's there, deciding where to click, typing into fields. That's the skill Terra is built around, and it's why it's a good fit for back-office chores that have no tidy API.

Two cousins to keep straight. GPT-5.6 Terra is its predecessor. GPT-6.2 Sol is OpenAI's everyday model at twice Terra's token price. In the GPT-6 family, Terra sits between Sol and the very cheap GPT-6 Luna.

A plain example: a bookkeeper photographs 50 receipts. Terra reads each one and fills in the expense form fields, and the bookkeeper checks the totals.

## How did Terra come about?

OpenAI introduced GPT-6.1 Terra as the successor to GPT-5.6 Terra. The idea was to bring visual and computer-use skills to a cheap, fast tier. OpenAI says it launched at half the price of GPT-5.6 Terra.

| Date | Milestone | Source |
|---|---|---|
| Before September 2026 (date not confirmed) | GPT-5.6 Terra, the predecessor | [OpenAI launch page](https://openai.com/index/introducing-gpt-6-1-terra/) |
| Autumn 2026 (date not confirmed) | GPT-6.1 Terra launches at half the price of GPT-5.6 Terra | [OpenAI launch page](https://openai.com/index/introducing-gpt-6-1-terra/) |
| December 20, 2026 | Described on OpenAI's models page as a fast, efficient model for visual reasoning | [OpenAI models page](https://developers.openai.com/api/docs/models) |

Today it's the visual and computer-use value tier of the GPT-6 family. **lowob** couldn't find an exact launch date from OpenAI or in press coverage, so no date is printed. Retirement dates for GPT-5.6 Terra weren't found either; check OpenAI's deprecations page and the [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/).

## What does GPT-6.1 Terra cost?

Terra costs $1 per million input tokens and $5 per million output tokens, as long as your prompt stays at or under 272,000 tokens. Above that, the rate is $2 in and $7.50 out. Cached input (a prompt prefix you've sent before) is $0.05, and Batch runs are $0.50 in and $2.50 out. The groundcontrol prices page and OpenAI's pricing page agree.

Here is what one standard **lowob** task costs. The task is 20,000 input tokens and 2,000 output tokens at standard rates, no caching. This is list-price arithmetic, not a measurement. Thinking tokens bill as output and aren't counted, so real tasks cost more.

| Model | In / out per 1M | One standard task |
|---|---|---|
| GPT-6.1 Terra | $1 / $5 | $0.030 |
| GPT-6.2 Sol | $2 / $10 | $0.060 |
| GPT-6 Luna | $0.10 / $0.50 | $0.0030 |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.045 |

Visual: One standard task costs $0.030 on Terra, half of GPT-6.2 Sol and ten times GPT-6 Luna

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. GPT-6.1 Terra: $0.0300 [highlighted]
3. GPT-6.2 Sol: $0.0600
4. GPT-6 Luna: $0.0030
5. Gemini 4 Hydrogen: $0.0450
Run that task 100 times and you pay $3.00 on Terra, $6.00 on Sol and $0.30 on Luna. Reasoning models spend extra tokens thinking, so the effort setting moves the real bill.

## What is it best and worst at?

Every strength below carries its evidence type, and nothing here has been tested by **lowob**.

**Strongest at**

- **Visual reasoning and computer use (OpenAI's claim).** Terra beats GPT-5.6 Terra on MMMU-Pro at every effort setting and on OSWorld 2.1 at medium effort. The launch page reports 50.3% on Terminal-Bench 4.0 at max effort.
- **Speed (OpenAI's claim).** Agent tasks finish over three times faster than on its Astra model.
- **Agent ranking (independent).** On Arena's Agent Arena Index it ranked #14 at 1,234 with Max effort, read December 20, 2026. See the [live board](https://arena.ai/leaderboard). Arena scores come from crowd votes. Terra was not in the visible top 15 of Arena's text board on December 17, 2026.

**Weakest at**

- **The hardest coding (OpenAI's claim).** Its Sol and Astra models remain better for the most complex coding.
- **Factual errors at low effort (OpenAI's claim).** On OpenAI's error-inducing prompts, the error rate is 16.7% at low effort and 4.3% at max.

For a third-party view of cost and capability, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/). **lowob** doesn't republish its figures.

**lowob**'s planned tests, **not yet run**, use five tasks from the groundcontrol skills library: extract-numbers-from-a-report (charts and scanned PDFs), accessibility-quick-check, landing-page-offer-critique, fact-check-against-sources and categorize-business-expenses. Every model gets the same input and the same skill text at its default effort, and results are reported as accepted-without-edits, minutes of human fixing and dollars per accepted output, median of three runs. Until those numbers exist, any bar from these tests is marked "Sample" and "not yet tested".

## Terra vs Sol vs Luna: which one fits?

Pick Terra when the input is an image or a screen and you want speed at a low price. Pick Sol when you want the general everyday model and can pay twice the token price. Pick Luna when the work is huge in volume and simple.

| Pick Terra when | Skip Terra when |
|---|---|
| You're reading screenshots, drawings and scanned forms | You need the hardest coding |
| You're running computer-use agents on a budget | Factual errors at low effort would be costly |
| Speed matters more than peak reasoning | |

One practical habit from OpenAI's own numbers: for anything factual, set effort to medium or higher. The error rate falls from 16.7% at low to 4.3% at max, so the extra thinking pays for itself on jobs where a wrong figure costs money.

Visual: GPT-6.1 Terra sits between GPT-6.2 Sol and GPT-6 Luna

- The term: GPT-6.1 Terra
- Related: Computer use: its focus
- Related: Vision: image input
- Related: GPT-6.2 Sol: everyday tier above
- Related: GPT-6 Luna: cheaper tier
- Related: Effort setting: trades errors for cost

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| GPT-6.1 Terra | gpt-6.1-terra; Terra | OpenAI | Autumn 2026 (date not confirmed) | 6.1 | computer use, GPT-6.2 Sol, GPT-6 Luna, vision |

## What we'd do

1. Collect 20 real jobs that involve images or screens: receipts, forms, dashboards, drawings.
2. Run them on Terra at medium effort and on whichever model you use now. Count outputs you'd accept without edits.
3. Price each run from your actual bill, not from the list price.
4. Repeat the factual jobs at high effort and see whether the error count drops enough to justify the cost.
5. Keep the model name in a setting, not in your code, so you can switch when OpenAI ships the next version. Related reading: [what is model routing](https://lowob.com/research/what-is-model-routing/) and [what is a context window](https://lowob.com/research/what-is-a-context-window/).

## Common questions

### What is GPT-6.1 Terra's context window?

1.05 million tokens, with up to 128,000 output tokens. Prompts above 272,000 tokens are billed at the higher rate.

### Is GPT-6.1 Terra in ChatGPT?

Yes. OpenAI's launch page lists it for Plus, Pro, Enterprise and Edu users in ChatGPT Work and Codex.

### How much does GPT-6.1 Terra cost?

$1 in and $5 out per million tokens up to 272K input, $0.05 cached, and $0.50 / $2.50 for Batch. Above 272K input it's $2 / $7.50.

### Is GPT-6.1 Terra good at coding?

OpenAI reports 50.3% on Terminal-Bench 4.0 at max effort, but says its Sol and Astra models remain better for the most complex coding.

### Does OpenAI use my API data to train Terra?

OpenAI's your-data guide says API data is not used to train or improve its models unless you opt in. Abuse-monitoring logs are kept for up to 30 days, and zero data retention needs OpenAI's approval. Check the guide before sending sensitive material; this is general information, not legal advice.

## Sources

- [OpenAI: Introducing GPT-6.1 Terra](https://openai.com/index/introducing-gpt-6-1-terra/)
- [OpenAI API models](https://developers.openai.com/api/docs/models)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Arena leaderboard](https://arena.ai/leaderboard)
- [Artificial Analysis](https://artificialanalysis.ai/) (linked, figures not republished)
- Related on **lowob**: [OpenAI tool profile](https://lowob.com/synapse/tools/openai/), [ChatGPT plans explained](https://lowob.com/research/chatgpt-plans-explained/), [what is prompt caching](https://lowob.com/research/what-is-prompt-caching/), [what is a reasoning model](https://lowob.com/research/what-is-a-reasoning-model/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [OpenAI Review (2027)](https://lowob.com/synapse/tools/openai/)
- [ChatGPT Plans Explained: Free, Go, Plus and Three Pros (December 2026)](https://lowob.com/research/chatgpt-plans-explained/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [What Is a Reasoning Model?](https://lowob.com/research/what-is-a-reasoning-model/)
- [What Is Prompt Caching?](https://lowob.com/research/what-is-prompt-caching/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
