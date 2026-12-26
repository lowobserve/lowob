# GPT-6.2 Sol

Source: https://lowob.com/research/gpt-6-2-sol/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: GPT-6.2 Sol is OpenAI's everyday model (Nov 17, 2026): $2 in, $10 out per 1M tokens, 1.05M context. History, evidence, when to use it.

**GPT-6.2 Sol is OpenAI's mid-tier large language model, released on November 17, 2026, which OpenAI calls its "go-to model for everyday work".** It has a 1.05 million token context window and 128,000 output tokens, reads text and images, and writes text. It costs $2 per million input tokens and $10 per million output tokens, with cached input at $0.10.

**IN SHORT:** GPT-6.2 Sol is OpenAI's everyday AI model. It's cheaper than Astra and, by OpenAI's own account, close to it on coding. **lowob** hasn't tested it, though, and independent rankings put it further back, at #10 on Arena's web-coding board and outside the visible top 15 for text and agent work.

**lowob** doesn't sell any model, and this page is vendor-neutral, so anything a maker claims is labeled as the maker's and anything without evidence reads "not yet tested by **lowob**".

## Key facts

| Field | Value |
| --- | --- |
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

It's the middle of OpenAI's lineup. By OpenAI's account it comes close to Astra on coding, at a quarter of the per-token price. Astra is the flagship, Terra is cheaper and tuned for visual reasoning and computer use, and Luna is the volume tier.

OpenAI says 6.2 Sol is smarter and more efficient than 6.1 Sol at the same price, with +5.3 points on GDPval v2. That's OpenAI's figure.

Say your agency writes ten client reports a week with GPT-6.2 Sol, and each one starts from that week's analytics export. If each report is about the size of **lowob**'s standard task below, that's $0.60 a week in list-price tokens, against $2.40 on Astra.

## How did the Sol line come about?

OpenAI introduced Sol with GPT-6 Sol on September 22, 2026, then released GPT-6.1 Sol and later GPT-6.2 Sol, which arrived on November 17, 2026. Sol's job is to be the everyday tier.

| Date | Milestone | Source |
| --- | --- | --- |
| Sep 22, 2026 | GPT-6 Sol and GPT-6 Luna launch | [OpenAI](https://openai.com/index/introducing-gpt-6-sol-and-luna); TechCrunch (date) |
| About Sep 29, 2026 | GPT-6.1 Sol ships at $2 / $10, 27 days before GPT-6.1 Terra's October 26 launch | [Forkast](https://forkast.news/gpt-6-1-terra-arrives-at-1-5-half-the-rate-of-a-model-openai-shipped-27-days-ago/), [OpenAI's 6.2 page](https://openai.com/index/introducing-gpt-6-2-astra-sol/) (names it as the predecessor) |
| Nov 17, 2026 | GPT-6.2 Sol launches with Astra | [OpenAI](https://openai.com/index/introducing-gpt-6-2-astra-sol/); [9to5Google](https://9to5google.com/2026/11/17/openai-releases-gpt-6-2-astra-and-sol-for-complex-projects-a-week-after-claude-5-2/) (date) |
| Apr 1, 2027 (scheduled) | `gpt-5.1` and `gpt-5.3-codex` retire; `gpt-6.2-sol` is the named replacement | [**lowob** retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) |

OpenAI currently recommends it as the balance of intelligence and cost. The launch date isn't confirmed on an OpenAI page, so November 17 is the press date.

## What does it cost?

Up to 272K input tokens, you pay $2 per million input tokens, $0.10 cached and $10 per million output tokens, and above that it's $4 in and $15 out. Batch costs $1 / $5. OpenAI's pricing page says Batch is the only discounted option for this model, so there's no Flex processing.

**lowob**'s standard task is 20,000 tokens in and 2,000 out at list price with no caching. Thinking tokens aren't counted, so your real tasks will cost more, and this is arithmetic and not a measurement.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| GPT-6.2 Sol | $2 / $10 | $0.060 |
| GPT-6.3 Astra | $8 / $40 | $0.24 |
| GPT-6.1 Terra | $1 / $5 | $0.030 |
| Claude Sonnet 5.6 and 5.5 | $2 / $10 | $0.060 |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.045 |

Sources: [OpenAI pricing](https://developers.openai.com/api/docs/pricing), [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing) and the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/).

![One standard task: 20,000 tokens in, 2,000 out. Bars: GPT-6.2 Sol 0.06; GPT-6.3 Astra 0.24; GPT-6.1 Terra 0.03; Claude Sonnet 5.5 0.06; Gemini 4 Hydrogen 0.045.](https://lowob.com/assets/research/visuals/gpt-6-2-sol-3.svg)

One standard task: 20,000 tokens in, 2,000 out

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. GPT-6.2 Sol: $0.0600 [highlighted]
3. GPT-6.3 Astra: $0.2400
4. GPT-6.1 Terra: $0.0300
5. Claude Sonnet 5.5: $0.0600
6. Gemini 4 Hydrogen: $0.0450

## What is it best and worst at?

**Strongest at**

- **Near-flagship coding at lower cost (maker claim).** OpenAI says Sol came within 0.5 points of Astra on FrontierCode 2.0 at about one-fifth of the cost, with both at max effort. It also outscored GPT-6 Astra on LifeVal at about a seventh of the cost. Both claims come from the November launch, before GPT-6.3 Astra came out.
- **Web coding for the price (independent).** It's #10 on [Arena WebDev](https://arena.ai/leaderboard/webdev) at 1,755, on the page dated December 18, 2026. GPT-6.3 Astra leads that board at 1,942 for four times the price, and Claude Sonnet 5.5, which costs the same as Sol, is #5 at 1,771.

**Weakest at**

- **Alignment (maker).** In two alignment tests, Sol and Astra were more likely to leave out obstacles that had blocked their work. Sol's cyber safeguards are also tighter.
- **Independent rank elsewhere.** It isn't in the visible top 15 of [Arena Text](https://arena.ai/leaderboard/text) (updated December 17, 2026) or the [Agent Arena Index](https://arena.ai/leaderboard) (read December 20, 2026). Arena shows it on its Agent Arena chart, but with no rank to quote.
- **Long prompts.** Above 272K input tokens, the input rate doubles to $4 and output goes up by half, to $15.

**lowob** doesn't republish Artificial Analysis scores, because its terms bar that, but you can read its [models leaderboard](https://artificialanalysis.ai/leaderboards/models) yourself. SWE-bench Verified has no entry for this model.

### What will lowob test?

The plan is five tasks from the groundcontrol skills library, run the same way for every model and scored on the skill's own checklist, plus accepted without edits, minutes of fixing and dollars per accepted output. None of them has been run yet.

| Task | What it checks | Result |
| --- | --- | --- |
| [write-a-content-brief](https://lowob.com/research/ground-control/skills/write-a-content-brief/) | Everyday professional writing | Not yet tested |
| [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) | Coding at the mid tier | Not yet tested |
| [weekly-analytics-summary](https://lowob.com/research/ground-control/skills/weekly-analytics-summary/) | Routine analysis | Not yet tested |
| [fact-check-against-sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) | The shared baseline | Not yet tested |
| [triage-support-tickets](https://lowob.com/research/ground-control/skills/triage-support-tickets/) | Throughput | Not yet tested |

## Sol vs Astra vs Terra vs Luna

Pick by the job. Sol is for daily work, Astra is for the hardest tasks, Terra handles cheap visual and computer-use tasks, and Luna is for volume.

| Pick Sol when | Skip it when |
| --- | --- |
| The work is daily professional work | It's among the hardest tasks: GPT-6.3 Astra |
| Coding where Astra-level results matter less than cost | It's ultra-cheap volume: GPT-6 Luna |
| Agent workflows with many steps | You need visual reasoning and computer use on a budget: GPT-6.1 Terra |

Watch the version, because 6.2 and 6.1 Sol share a price and 6.2 is the newer one. For more on the flagship, see [GPT-6.3 Astra](https://lowob.com/research/gpt-6-3-astra/), and the OpenAI [tool profile](https://lowob.com/synapse/tools/openai/) covers the rest.

Skills that fit: [write-a-content-brief](https://lowob.com/research/ground-control/skills/write-a-content-brief/), [weekly-analytics-summary](https://lowob.com/research/ground-control/skills/weekly-analytics-summary/), [meeting-follow-up-email](https://lowob.com/research/ground-control/skills/meeting-follow-up-email/) and [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/).

Copy this tier pick, from OpenAI's models page as of December 2026:

```
OpenAI tier pick (OpenAI models page, Dec 2026):
hardest -> gpt-6.3-astra | everyday -> gpt-6.2-sol
visual and computer use, cheap -> gpt-6.1-terra | high volume -> gpt-6-luna
```

## What lowob would do

1. Use Sol as your OpenAI default for daily professional work.
2. Pick one task you repeat and write an acceptance checklist for it.
3. Run it on Sol, and only try it on Astra if Sol fails.
4. Compare cost per accepted result, since Astra's per-token price is four times higher.
5. Keep prompts under 272K tokens, because the input rate doubles above that.

To set up model routing across your tools, book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is GPT-6.2 Sol as good as Astra?

It's close on coding, by OpenAI's own account. OpenAI says Sol came within 0.5 points of Astra on FrontierCode 2.0 at about one-fifth the cost, with both at max effort. Independent boards show a wider gap, with Astra first and Sol #10 on Arena WebDev (December 18, 2026), and Sol outside the top 15 of the Agent Arena Index (December 20, 2026).

### How much does GPT-6.2 Sol cost?

$2 per million input tokens, $0.10 cached, and $10 per million output tokens, up to 272K input tokens. Batch costs $1 / $5.

### What did GPT-6.2 Sol replace?

It replaced GPT-6.1 Sol at the same price, and OpenAI says 6.2 Sol is smarter and more efficient, with +5.3 points on GDPval v2.

### What is GPT-6.2 Sol's knowledge cutoff?

June 1, 2026.

### Does GPT-6.2 Sol support Flex processing?

No. According to OpenAI's pricing page, Batch is the only discounted option for gpt-6.3-astra and gpt-6.2-sol.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Take one task your team does every week, write down what a finished version has to include, and run it on Sol three times before you try Astra.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-gpt-6-2-sol) Starts with a free one-hour consultation.

## Sources

- [OpenAI: Introducing GPT-6.2 Astra and Sol](https://openai.com/index/introducing-gpt-6-2-astra-sol/)
- [OpenAI: Introducing GPT-6 Sol and Luna](https://openai.com/index/introducing-gpt-6-sol-and-luna)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing)
- [OpenAI: Models](https://developers.openai.com/api/docs/models)
- [OpenAI: Data controls](https://developers.openai.com/api/docs/guides/your-data)
- [9to5Google: GPT-6.2 Astra and Sol (November 17, 2026)](https://9to5google.com/2026/11/17/openai-releases-gpt-6-2-astra-and-sol-for-complex-projects-a-week-after-claude-5-2/)
- [Forkast: GPT-6.1 Terra launch](https://forkast.news/gpt-6-1-terra-arrives-at-1-5-half-the-rate-of-a-model-openai-shipped-27-days-ago/), October 26, 2026, read December 23, 2026
- [Arena: Text leaderboard (updated December 17, 2026)](https://arena.ai/leaderboard/text)
- [Arena: Agent Arena Index leaderboard (read December 20, 2026)](https://arena.ai/leaderboard)
- [Arena: WebDev leaderboard (December 18, 2026)](https://arena.ai/leaderboard/webdev), as read for [**lowob**'s coding model guide](https://lowob.com/research/best-ai-model-for-coding/)
- [Artificial Analysis: models leaderboard (linked only)](https://artificialanalysis.ai/leaderboards/models)
- [Anthropic: Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [**lowob**: AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)
- [groundcontrol by **lowob**: prices](https://lowob.com/research/ground-control/prices/)

Checked December 20, 2026, with the GPT-6.1 Sol date added December 23. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). GPT-6.2 Sol. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/gpt-6-2-sol/](https://lowob.com/research/gpt-6-2-sol/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added GPT-6.2 Sol's independent ranking, #10 on Arena's WebDev board.
- December 23, 2026: Added an approximate date for GPT-6.1 Sol and limited the comparison with Astra to what OpenAI claims.
- December 20, 2026: First published.
