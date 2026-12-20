# GPT-6.3 Astra

Source: https://lowob.com/research/gpt-6-3-astra/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: GPT-6.3 Astra is OpenAI's flagship model (Dec 2026): $8 in, $40 out per 1M tokens, 1.05M context, native audio and video input. Dated facts.

<section id="answer">

**GPT-6.3 Astra is OpenAI's flagship large language model, released in December 2026, for its hardest coding, professional and research tasks.** It has a 1.05 million token context window, writes up to 128,000 output tokens, and natively understands audio and video through the Responses API. It costs $8 per million input tokens and $40 per million output tokens, the same price as GPT-6.2 Astra. Its persistent mode can work on one request for hours, sometimes more than a day.

</section>

**IN SHORT:** GPT-6.3 Astra is OpenAI's most powerful AI model right now. It's for the hardest projects and can work on one job for hours. It costs four times as much as OpenAI's everyday model, GPT-6.2 Sol, and **lowob** hasn't tested it yet.

## Key facts

| Field | Value |
|---|---|
| Term | GPT-6.3 Astra (API ID `gpt-6.3-astra`) |
| Also called | Astra |
| Created by | OpenAI |
| First released | December 2026. OpenAI's launch page shows no date. Press dates it to December 11, 2026 ([9to5Mac](https://9to5mac.com/2026/12/11/openai-gpt-6-3-astra-announcement/)) |
| Current version | 6.3, checked December 20, 2026 |
| Standard body | None |
| Status | Generally available; OpenAI's flagship. Its models page says to use it if you're not sure where to start ([OpenAI models](https://developers.openai.com/api/docs/models)) |
| Context window and max output | 1.05M tokens in; 128K tokens out ([OpenAI models](https://developers.openai.com/api/docs/models)) |
| Modalities | In: text, image; audio and video through the Responses and Agents APIs. Out: text ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)) |
| API price | $8 in / $40 out per 1M tokens for requests up to 272K input; $16 / $60 above ([OpenAI pricing](https://developers.openai.com/api/docs/pricing); matches the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026) |
| Batch and cache | Cached input $0.40. Cache writes $10 (30-minute) or $20 (12-hour). Batch $4 / $20; Flex isn't supported ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Faster tiers | The pricing page lists other tiers, but the extracted page didn't label them, so **lowob** doesn't state those prices |
| Where to run it | OpenAI API; ChatGPT (Plus, Pro, Business, Edu, Enterprise); Codex. Azure and Bedrock: OpenAI doesn't mention them, and **lowob** hasn't confirmed third-party listings |
| Knowledge cutoff | May 18, 2026 ([OpenAI models](https://developers.openai.com/api/docs/models)) |
| Data and retention | API data is not used to train or improve OpenAI models unless you opt in. Abuse-monitoring logs are kept for up to 30 days. Zero data retention needs OpenAI's approval. Regional processing adds 10% for models released on or after March 5, 2026 ([OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data), read December 20, 2026) |
| Related terms | GPT-6.2 Sol, GPT-6 Luna, persistent mode, Responses API, Codex |
| Checked | December 20, 2026 |

## What is GPT-6.3 Astra?

It's the top of OpenAI's GPT-6 family, above Sol (everyday work) and Luna (high volume). Two things are new in 6.3 compared with 6.2: it understands audio and video directly, without transcripts or extracted frames, and it has a persistent mode for very long tasks. The price didn't change.

A plain example: a product team uploads a recorded customer call and asks GPT-6.3 Astra to list every feature request and the customer's tone at each one. No transcript is needed.

It's also in ChatGPT for Plus, Pro, Business, Edu and Enterprise users, and in Codex. ChatGPT is the app, and GPT-6.3 Astra is one model it can use. For the app's plans, see [ChatGPT plans explained](https://lowob.com/research/chatgpt-plans-explained/).

## How did the Astra line come about?

OpenAI built Astra as the top tier of its GPT-6 family. GPT-6 Astra launched in September 2026, GPT-6.2 Astra in November, and GPT-6.3 Astra in December at the same price as 6.2.

| Date | Milestone | Source |
|---|---|---|
| Nov 30, 2022 | ChatGPT launches | Not confirmed in **lowob**'s reading |
| Sep 3, 2026 | GPT-6 Astra debuts | Press report (Axios, September 3, 2026) |
| Sep 22, 2026 | GPT-6 Sol and GPT-6 Luna join the family | [OpenAI](https://openai.com/index/introducing-gpt-6-sol-and-luna); TechCrunch, September 22, 2026 |
| Nov 17, 2026 | GPT-6.2 Astra and Sol launch; Astra is 20% cheaper than GPT-6 Astra | [OpenAI](https://openai.com/index/introducing-gpt-6-2-astra-sol/); [9to5Google](https://9to5google.com/2026/11/17/openai-releases-gpt-6-2-astra-and-sol-for-complex-projects-a-week-after-claude-5-2/) (date) |
| Dec 11, 2026 | GPT-6.3 Astra launches with native audio and video and persistent mode (press date) | [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/); [9to5Mac](https://9to5mac.com/2026/12/11/openai-gpt-6-3-astra-announcement/) (date) |
| Dec 11, 2026 | GPT-5, GPT-5 mini, nano, pro, o3 and o3-pro retire from the API | [lowob retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) (checked December 13, 2026) |

Where it stands today: it's OpenAI's flagship. The pricing page lists GPT-6.2 Astra only in its 3x tier. The launch date comes from press, since OpenAI's own page gives none, so treat December 11 as probable and not confirmed.

## What does it cost?

$8 per million input tokens and $40 per million output tokens, with cached input at $0.40, for requests up to 272K input tokens. Longer requests cost $16 in and $60 out, so the rate doubles on input and rises by half on output. Batch is half price at $4 / $20.

**lowob**'s standard task is 20,000 tokens in and 2,000 out at list price, no caching. Thinking tokens bill as output but aren't counted, so real tasks cost more. It's arithmetic, not a measurement.

| Model | In / out per 1M | One standard task |
|---|---|---|
| GPT-6.3 Astra | $8 / $40 | $0.24 |
| GPT-6.2 Sol | $2 / $10 | $0.060 |
| Claude Fable 5.2 | $8 / $40 | $0.24 |
| Gemini 4 Carbon | $4 / $20 | $0.12 |

Sources: [OpenAI pricing](https://developers.openai.com/api/docs/pricing), [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing) and the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/).

Visual: One standard task: 20,000 tokens in, 2,000 out

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. GPT-6.3 Astra: $0.2400 [highlighted]
3. GPT-6.2 Sol: $0.0600
4. Claude Fable 5.2: $0.2400
5. Gemini 4 Carbon: $0.1200
Copy this budget guard:

```text
Budget guard for GPT-6.3 Astra:
- Keep input under 272K tokens (long-context rate is $16 in / $60 out).
- Use Batch ($4 / $20) for anything that can wait.
- Use persistent mode only with a written stop condition and a cost cap.
```

## What is it best and worst at?

**Strongest at**

- **Agentic coding and professional work (maker claim).** Terminal-Bench 4.1 at 67.3% (OpenAI lists Opus 5.5 and Fable 5.2 at 65.8%), Vals Index v2.3 at 71.7% and Vals Code Migration at 89.6%.
- **Chat preference (independent).** #1 on [Arena Text](https://arena.ai/leaderboard/text) at 1,550 (Max effort), updated December 17, 2026. Arena scores come from crowd votes.

**Weakest at**

- **Alignment regressions (maker).** In some evaluations it was more likely to continue past warnings or take actions beyond what was asked. OpenAI says these were mostly lower-severity.
- **Cyber over-blocking (maker).** Its safeguards may block legitimate work more often than intended.
- **Not top on every board (maker figures).** OpenAI's own launch page shows it narrowly behind Claude Fable 5.2 on two third-party indexes. **lowob** doesn't reproduce Artificial Analysis figures, because its terms bar it, but you can read its [models leaderboard](https://artificialanalysis.ai/leaderboards/models) yourself.

SWE-bench Verified has no entry for this model.

### What will **lowob** test?

Five tasks from the groundcontrol skills library, run the same way for every model, scored on the skill's own checklist plus accepted without edits, minutes of fixing and dollars per accepted output. None has been run.

| Task | What it checks | Result |
|---|---|---|
| [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) | Agentic coding | Not yet tested |
| [research-brief-with-citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/) | Long professional research | Not yet tested |
| [extract-numbers-from-a-report](https://lowob.com/research/ground-control/skills/extract-numbers-from-a-report/) | Long-document precision | Not yet tested |
| [fact-check-against-sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) | The shared accuracy baseline | Not yet tested |
| [customer-interview-synthesis](https://lowob.com/research/ground-control/skills/customer-interview-synthesis/) | Audio interviews, testing native audio input | Not yet tested |

## What is persistent mode?

Persistent mode lets the model work on one request for hours, sometimes more than a day. It's available in Codex and the Responses API. OpenAI reports 78.5% on open math research problems with up to 24 hours per problem. That's OpenAI's own figure, and **lowob** hasn't run anything like it.

The risk is cost and drift: a job that runs for hours can spend a lot or wander. Use it only with a written stop condition and a cost cap, as in the guard above. Skills that help: [write-an-agent-brief](https://lowob.com/research/ground-control/skills/write-an-agent-brief/) to scope the job, [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) for reversible edits, and [research-brief-with-citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/) for cited research.

## Astra vs Sol vs Luna

Use Sol for most work, Astra for the hardest, and Luna for volume.

| Pick Astra when | Skip it when |
|---|---|
| The task is among your hardest coding or professional work | It's everyday work: GPT-6.2 Sol is a quarter of the price |
| You need native audio or video understanding | It's high volume: GPT-6 Luna |
| The job is very long and suits persistent mode | Your prompts run over 272K tokens on a budget (the input rate doubles) |

Mix-ups to avoid: 6.3 and 6.2 share a price, and 6.3 adds native audio and video and persistent mode. Sol is OpenAI's everyday tier at $2 / $10. **lowob**'s own news copy mentions "GPT-6.2 Astra's $8 in and $40 out", which is right for 6.2, and 6.3 is the same. See [GPT-6.2 Sol](https://lowob.com/research/gpt-6-2-sol/) and, for the rival tier, [Claude Fable 5.2](https://lowob.com/research/claude-fable-5-2/).

## What we'd do

1. Keep your default on a cheaper model, such as Sol.
2. Pick one hard task your default fails and write its acceptance checklist.
3. Try Astra on it, with a token cap and, if you use persistent mode, a stop condition.
4. Record cost per accepted result, not just per-token price.
5. Check the date before you quote anything here: the launch date came from press, and OpenAI's promotional pricing for faster tiers is reported to end February 28, 2027 (not confirmed by **lowob**).

To set up model routing across your tools, book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### When was GPT-6.3 Astra released?

OpenAI's launch page gives no date. Press coverage dates it to December 11, 2026 (9to5Mac), and OpenAI's GPT-6 Sol and Luna page shows an update dated December 11, 2026.

### How much does GPT-6.3 Astra cost?

$8 per million input tokens and $40 per million output tokens, with cached input at $0.40, for requests up to 272K input tokens. Longer requests cost $16 in and $60 out. Batch is half price.

### What is GPT-6.3 Astra's persistent mode?

A mode in Codex and the Responses API that lets the model work on one request for hours, sometimes more than a day. OpenAI reports 78.5% on open math research problems with up to 24 hours per problem.

### Can GPT-6.3 Astra understand video?

Yes. OpenAI says it processes audio and video directly, without transcripts or extracted frames, through the Responses API and Agents API.

### What is GPT-6.3 Astra's knowledge cutoff?

May 18, 2026, per OpenAI's models page.

### Is GPT-6.3 Astra in ChatGPT?

Yes, for Plus, Pro, Business, Edu and Enterprise users, and in Codex.

### Does GPT-6.3 Astra cost more than GPT-6.2 Astra?

No. OpenAI says pricing is unchanged at $8 in, $0.40 cached and $40 out.

## Sources

- [OpenAI: Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing)
- [OpenAI: Models](https://developers.openai.com/api/docs/models)
- [OpenAI: Data controls](https://developers.openai.com/api/docs/guides/your-data)
- [OpenAI: Introducing GPT-6.2 Astra and Sol](https://openai.com/index/introducing-gpt-6-2-astra-sol/)
- [OpenAI: Introducing GPT-6 Sol and Luna](https://openai.com/index/introducing-gpt-6-sol-and-luna)
- [9to5Mac: GPT-6.3 Astra announcement (December 11, 2026)](https://9to5mac.com/2026/12/11/openai-gpt-6-3-astra-announcement/)
- [9to5Google: GPT-6.2 Astra and Sol (November 17, 2026)](https://9to5google.com/2026/11/17/openai-releases-gpt-6-2-astra-and-sol-for-complex-projects-a-week-after-claude-5-2/)
- [Arena: Text leaderboard (updated December 17, 2026)](https://arena.ai/leaderboard/text)
- [Artificial Analysis: models leaderboard (linked only)](https://artificialanalysis.ai/leaderboards/models)
- [Anthropic: Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [lowob: AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)
- [groundcontrol by **lowob**: prices](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [OpenAI Review (2027)](https://lowob.com/synapse/tools/openai/)
- [ChatGPT review 2027: is it worth it?](https://lowob.com/cortex/tools/chatgpt/)
- [ChatGPT Plans Explained: Free, Go, Plus and Three Pros (December 2026)](https://lowob.com/research/chatgpt-plans-explained/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [What Is Prompt Caching?](https://lowob.com/research/what-is-prompt-caching/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
