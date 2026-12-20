# GPT-6.2 Sol

Source: https://lowob.com/research/gpt-6-2-sol/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: GPT-6.2 Sol is OpenAI's everyday model (Nov 17, 2026): $2 in, $10 out per 1M tokens, 1.05M context. History, evidence, when to use it.

<section id="answer">

**GPT-6.2 Sol is OpenAI's mid-tier large language model, released on November 17, 2026, which OpenAI calls its "go-to model for everyday work".** It has a 1.05 million token context window and 128,000 output tokens, reads text and images, and writes text. It costs $2 per million input tokens and $10 per million output tokens, with cached input at $0.10.

</section>

**IN SHORT:** GPT-6.2 Sol is OpenAI's everyday AI model. It's cheaper than Astra and, by OpenAI's own account, close to it on coding. **lowob** hasn't tested it, and it isn't in the visible top 15 of the independent leaderboards **lowob** checked.

## Key facts

| Field | Value |
|---|---|
| Term | GPT-6.2 Sol (API ID `gpt-6.2-sol`) |
| Also called | Sol |
| Created by | OpenAI |
| First released | November 17, 2026 (press date; OpenAI's page says "starting today"). The Sol line began September 22, 2026 ([9to5Google](https://9to5google.com/2026/11/17/openai-releases-gpt-6-2-astra-and-sol-for-complex-projects-a-week-after-claude-5-2/)) |
| Current version | 6.2, checked December 20, 2026 |
| Standard body | None |
| Status | Generally available. OpenAI describes it as its everyday-work model ([OpenAI models](https://developers.openai.com/api/docs/models)) |
| Context window and max output | 1.05M tokens in; 128K tokens out ([OpenAI models](https://developers.openai.com/api/docs/models)) |
| Modalities | In: text, image. Out: text |
| API price | $2 in / $10 out per 1M tokens up to 272K input; $4 / $15 above ([OpenAI pricing](https://developers.openai.com/api/docs/pricing); [groundcontrol prices page](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026) |
| Batch and cache | Cached input $0.10. Batch $1 / $5. Flex isn't supported ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Where to run it | OpenAI API; ChatGPT Work and Codex (Plus, Pro, Enterprise, Edu). Azure listing: a third-party list shows `gpt-6.2-sol`, which **lowob** hasn't confirmed |
| Knowledge cutoff | June 1, 2026 ([OpenAI models](https://developers.openai.com/api/docs/models)) |
| Data and retention | API data is not used to train or improve OpenAI models unless you opt in. Abuse-monitoring logs are kept for up to 30 days. Zero data retention needs OpenAI's approval. Regional processing adds 10% for models released on or after March 5, 2026 ([OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data), read December 20, 2026) |
| Related terms | GPT-6.3 Astra, GPT-6.1 Terra, GPT-6 Luna, Batch API |
| Checked | December 20, 2026 |

## What is GPT-6.2 Sol?

It's the middle of OpenAI's lineup: most of Astra's capability at a quarter of the per-token price. Astra is the flagship, Terra is cheaper and tuned for visual reasoning and computer use, and Luna is the volume tier.

OpenAI says 6.2 Sol is smarter and more efficient than 6.1 Sol at the same price, with +5.3 points on GDPval v2. That's OpenAI's figure.

A plain example: an agency writes ten client reports a week with GPT-6.2 Sol. Each one starts from that week's analytics export.

## How did the Sol line come about?

OpenAI introduced Sol with GPT-6 Sol on September 22, 2026, then released GPT-6.1 Sol and GPT-6.2 Sol, the latter on November 17, 2026. Sol's job is to be the everyday tier.

| Date | Milestone | Source |
|---|---|---|
| Sep 22, 2026 | GPT-6 Sol and GPT-6 Luna launch | [OpenAI](https://openai.com/index/introducing-gpt-6-sol-and-luna); TechCrunch (date) |
| Autumn 2026 | GPT-6.1 Sol ships at $2 / $10. Exact date not confirmed | [OpenAI's 6.2 page](https://openai.com/index/introducing-gpt-6-2-astra-sol/) (names it as the predecessor) |
| Nov 17, 2026 | GPT-6.2 Sol launches with Astra | [OpenAI](https://openai.com/index/introducing-gpt-6-2-astra-sol/); [9to5Google](https://9to5google.com/2026/11/17/openai-releases-gpt-6-2-astra-and-sol-for-complex-projects-a-week-after-claude-5-2/) (date) |
| Apr 1, 2027 (scheduled) | `gpt-5.1` and `gpt-5.3-codex` retire; `gpt-6.2-sol` is the named replacement | [lowob retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) |

Where it stands today: it's OpenAI's recommended balance of intelligence and cost. The launch date on an OpenAI page isn't confirmed, so November 17 is the press date.

## What does it cost?

$2 per million input tokens, $0.10 cached, and $10 per million output tokens, up to 272K input tokens. Above that, it's $4 in and $15 out. Batch costs $1 / $5, and OpenAI's pricing page says Batch is the only discounted option for this model, so there's no Flex processing.

**lowob**'s standard task is 20,000 tokens in and 2,000 out at list price, no caching. Thinking tokens aren't counted, so real tasks cost more. This is arithmetic, not a measurement.

| Model | In / out per 1M | One standard task |
|---|---|---|
| GPT-6.2 Sol | $2 / $10 | $0.060 |
| GPT-6.3 Astra | $8 / $40 | $0.24 |
| GPT-6.1 Terra | $1 / $5 | $0.030 |
| Claude Sonnet 5.5 | $2 / $10 | $0.060 |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.045 |

Sources: [OpenAI pricing](https://developers.openai.com/api/docs/pricing), [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing) and the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/).

Visual: One standard task: 20,000 tokens in, 2,000 out

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. GPT-6.2 Sol: $0.0600 [highlighted]
3. GPT-6.3 Astra: $0.2400
4. GPT-6.1 Terra: $0.0300
5. Claude Sonnet 5.5: $0.0600
6. Gemini 4 Hydrogen: $0.0450

## What is it best and worst at?

**Strongest at**

- **Near-flagship coding at lower cost (maker claim).** OpenAI says Sol came within 0.5 points of Astra on FrontierCode 2.0 at about one-fifth of the cost, with both at max effort. It also outscored GPT-6 Astra on LifeVal at about a seventh of the cost.
- **Independent evidence.** **lowob** has none to cite as a strength. Arena shows it on its Agent Arena chart with no rank to quote.

**Weakest at**

- **Alignment (maker).** In two alignment tests, Sol and Astra were more likely to omit obstacles that blocked their work. Its cyber safeguards are also tighter.
- **Independent rank.** It isn't in the visible top 15 of [Arena Text](https://arena.ai/leaderboard/text) (updated December 17, 2026) or the [Agent Arena Index](https://arena.ai/leaderboard) (read December 20, 2026).
- **Long prompts.** The rate doubles on input above 272K tokens.

**lowob** doesn't republish Artificial Analysis scores, because its terms bar it. You can read its [models leaderboard](https://artificialanalysis.ai/leaderboards/models) yourself. SWE-bench Verified has no entry for this model.

### What will **lowob** test?

Five tasks from the groundcontrol skills library, run the same way for every model, scored on the skill's own checklist plus accepted without edits, minutes of fixing and dollars per accepted output. None has been run.

| Task | What it checks | Result |
|---|---|---|
| [write-a-content-brief](https://lowob.com/research/ground-control/skills/write-a-content-brief/) | Everyday professional writing | Not yet tested |
| [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) | Coding at the mid tier | Not yet tested |
| [weekly-analytics-summary](https://lowob.com/research/ground-control/skills/weekly-analytics-summary/) | Routine analysis | Not yet tested |
| [fact-check-against-sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) | The shared baseline | Not yet tested |
| [triage-support-tickets](https://lowob.com/research/ground-control/skills/triage-support-tickets/) | Throughput | Not yet tested |

## Sol vs Astra vs Terra vs Luna

Pick by job: Sol for daily work, Astra for the hardest, Terra for cheap visual and computer-use tasks, Luna for volume.

| Pick Sol when | Skip it when |
|---|---|
| The work is daily professional work | It's among the hardest tasks: GPT-6.3 Astra |
| Coding where Astra-level results matter less than cost | It's ultra-cheap volume: GPT-6 Luna |
| Agent workflows with many steps | You need visual reasoning and computer use on a budget: GPT-6.1 Terra |

Mix-ups to avoid: 6.2 and 6.1 Sol share a price, and 6.2 is newer. Terra is cheaper and tuned for visual reasoning and computer use. Astra is the flagship at four times the price. See [GPT-6.3 Astra](https://lowob.com/research/gpt-6-3-astra/) and the OpenAI tools page at [synapse tools: OpenAI](https://lowob.com/synapse/tools/openai/).

Skills that fit: [write-a-content-brief](https://lowob.com/research/ground-control/skills/write-a-content-brief/), [weekly-analytics-summary](https://lowob.com/research/ground-control/skills/weekly-analytics-summary/), [meeting-follow-up-email](https://lowob.com/research/ground-control/skills/meeting-follow-up-email/) and [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/).

Copy this tier pick, from OpenAI's models page as of December 2026:

```text
OpenAI tier pick (OpenAI models page, Dec 2026):
hardest -> gpt-6.3-astra | everyday -> gpt-6.2-sol
visual and computer use, cheap -> gpt-6.1-terra | high volume -> gpt-6-luna
```

## What we'd do

1. Use Sol as your OpenAI default for daily professional work.
2. Pick one repeated task and write an acceptance checklist.
3. Run it on Sol, and on Astra only if Sol fails.
4. Compare cost per accepted result, since Astra's per-token price is four times higher.
5. Keep prompts under 272K tokens, because the input rate doubles above that.

To set up model routing across your tools, book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is GPT-6.2 Sol as good as Astra?

OpenAI says Sol came within 0.5 points of Astra on FrontierCode 2.0 at about one-fifth the cost, with both at max effort. On Arena's Agent Arena Index, Sol isn't in the top 15 (December 20, 2026).

### How much does GPT-6.2 Sol cost?

$2 per million input tokens, $0.10 cached, and $10 per million output tokens, up to 272K input tokens. Batch costs $1 / $5.

### What did GPT-6.2 Sol replace?

GPT-6.1 Sol, at the same price. OpenAI says 6.2 Sol is smarter and more efficient, with +5.3 points on GDPval v2.

### What is GPT-6.2 Sol's knowledge cutoff?

June 1, 2026.

### Does GPT-6.2 Sol support Flex processing?

No. OpenAI's pricing page says Batch is the only discounted option for gpt-6.3-astra and gpt-6.2-sol.

## Sources

- [OpenAI: Introducing GPT-6.2 Astra and Sol](https://openai.com/index/introducing-gpt-6-2-astra-sol/)
- [OpenAI: Introducing GPT-6 Sol and Luna](https://openai.com/index/introducing-gpt-6-sol-and-luna)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing)
- [OpenAI: Models](https://developers.openai.com/api/docs/models)
- [OpenAI: Data controls](https://developers.openai.com/api/docs/guides/your-data)
- [9to5Google: GPT-6.2 Astra and Sol (November 17, 2026)](https://9to5google.com/2026/11/17/openai-releases-gpt-6-2-astra-and-sol-for-complex-projects-a-week-after-claude-5-2/)
- [Arena: Text leaderboard (updated December 17, 2026)](https://arena.ai/leaderboard/text)
- [Arena: Agent Arena Index leaderboard (read December 20, 2026)](https://arena.ai/leaderboard)
- [Artificial Analysis: models leaderboard (linked only)](https://artificialanalysis.ai/leaderboards/models)
- [Anthropic: Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [lowob: AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)
- [groundcontrol by **lowob**: prices](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [OpenAI Review (2027)](https://lowob.com/synapse/tools/openai/)
- [ChatGPT Plans Explained: Free, Go, Plus and Three Pros (December 2026)](https://lowob.com/research/chatgpt-plans-explained/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [What Is Prompt Caching?](https://lowob.com/research/what-is-prompt-caching/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
