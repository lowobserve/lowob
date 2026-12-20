# GLM-5.4, GLM-5.3 and GLM-5.3-Flash

Source: https://lowob.com/research/glm-5/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Z.ai's GLM-5 series: GLM-5.4 and 5.3 at $1.40 in, $4.40 out per 1M tokens; 5.3-Flash at $0.15 / $0.50. Open weights for 5.3 (744B-A40B).

<section id="answer">

**GLM-5 is Z.ai's (Zhipu AI's) fifth-generation GLM large language model series. GLM-5.4 is its newest listed model, and GLM-5.3 is described as the most capable open-weights model for coding.** GLM-5.4, 5.3, 5.2 and 5.1 all cost $1.40 in and $4.40 out per million tokens, and GLM-5.3-Flash costs $0.15 / $0.50. GLM-5.3 (744B total, 40B active) and GLM-5.3-Flash (320B, 18B active) have open weights. GLM-5.2 introduced a solid 1M-token context.

</section>

**IN SHORT:** GLM-5 is a family of mid-priced coding models from Z.ai in China, and several can be downloaded and run yourself. The newest, GLM-5.4, costs the same as 5.3, but **lowob** couldn't confirm that its weights are open. The "best open coding model" line is Z.ai's own claim, and the claim hasn't been tested.

## Key facts

| Fact | Detail |
|---|---|
| Maker | Z.ai (Zhipu AI, Beijing) |
| GLM-5.4 and 5.3 price | $1.40 in / $4.40 out per 1M tokens; cached input $0.26 ([Z.ai pricing](https://docs.z.ai/guides/overview/pricing)) |
| GLM-5.3-Flash price | $0.15 in / $0.50 out ([Z.ai pricing](https://docs.z.ai/guides/overview/pricing)) |
| GLM-5.3-FlashX price | $0.37 in / $1.25 out ([Z.ai pricing](https://docs.z.ai/guides/overview/pricing)) |
| Open weights | GLM-5.3 (744B-A40B), GLM-5.3-Flash (320B-A18B), 5.2 and 5.1 ([GLM-5 on GitHub](https://github.com/zai-org/GLM-5)) |
| Context | 1M from GLM-5.2 onward, per the README |
| Free models | GLM-4.7-Flash, GLM-4.5-Flash, GLM-4.6V-Flash ([Z.ai pricing](https://docs.z.ai/guides/overview/pricing)) |
| Release dates for 5.1 to 5.4, 5.4 open weights, license names, data terms | Not confirmed as of December 20, 2026 |

## What is the GLM-5 series?

GLM is the model line from Z.ai, the brand of Zhipu AI. GLM-5 targets complex systems engineering and long-horizon agent tasks, and its technical report is on arXiv (2602.15763, February 2026). API model IDs are `glm-5.4`, `glm-5.3` and `glm-5.3-flash`.

Three things to know. First, 5.4 is the newest API model, and 5.3 is the newest model whose weights **lowob** can confirm are open. Second, 5.4 takes text and image input per a third-party list, which isn't confirmed; a third-party list also gives 128K max output. Third, the Flash and FlashX tiers differ in price: FlashX is $0.37 / $1.25.

## How did GLM come about?

Zhipu AI is a Beijing lab that brands its models Z.ai. The pitch of the GLM-5 line is strong open coding models at mid prices.

| Date | Milestone | Source |
|---|---|---|
| February 2026 | GLM-5 technical report (arXiv 2602.15763) | [GLM-5 on GitHub](https://github.com/zai-org/GLM-5) |
| 2026, date not confirmed | GLM-5.1, then GLM-5.2 with a solid 1M context | [GLM-5 on GitHub](https://github.com/zai-org/GLM-5) |
| 2026, date not confirmed | GLM-5.3 and 5.3-Flash with open weights | [GLM-5 on GitHub](https://github.com/zai-org/GLM-5) |
| Late 2026, not confirmed | GLM-5.4 appears on the Z.ai API | [Z.ai pricing](https://docs.z.ai/guides/overview/pricing) |

GLM-5.4 appeared on Z.ai's pricing page as of December 20, 2026.

## What does it cost?

GLM-5.4 and 5.3 are both $1.40 in and $4.40 out per million tokens, with cached input at $0.26. Cached storage is "limited-time free", and no Batch price is listed. GLM-5.3-Flash is $0.15 / $0.50. GLM isn't on the groundcontrol list yet.

A standard **lowob** task is 20,000 tokens in and 2,000 out, no caching. This is list-price arithmetic, not a measurement, and thinking tokens aren't counted.

| Model | In / out per 1M | One standard task |
|---|---|---|
| GLM-5.4 | $1.40 / $4.40 | $0.037 |
| GLM-5.3-Flash | $0.15 / $0.50 | $0.0040 |
| DeepSeek V4 Pro, peak | $1.32 / $3.96 | $0.034 |
| Mistral Large 4 | $0.70 / $2.10 | $0.018 |

So 5.4 costs about nine times the Flash model per task on list price. If a coding review doesn't need the big model, the Flash tier is the cheaper place to start.

Visual: GLM-5.4 costs about nine times GLM-5.3-Flash on the same task

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. GLM-5.4: $0.0368 [highlighted]
3. GLM-5.3-Flash: $0.0040 [highlighted]
4. DeepSeek V4 Pro (peak): $0.0343
5. Mistral Large 4: $0.0182

## Which GLM models are open-weight?

The GLM-5 repository lists open weights for GLM-5.3, 5.3-Flash, 5.2 and 5.1. It does not list 5.4, so whether 5.4 is open is not confirmed as of December 20, 2026. License names weren't confirmed either.

```text
GLM-5.3 open checkpoints: GLM-5.3 (744B-A40B, FP8), GLM-5.3-Flash
(320B-A18B, FP8); BF16 versions also published (GLM-5 README).
```

That name format means total size then active size: 744B-A40B is 744 billion parameters in total with 40 billion active. A plain example: a team self-hosts GLM-5.3-Flash to review pull requests on its own servers. For the term, see [open-weight models explained](https://lowob.com/research/what-is-an-open-weight-model/).

## Where is it strong, and where is it weak?

**Strongest at**
- **Open coding (maker claim).** Z.ai calls GLM-5.3 "the most capable open-weights model for coding", with a 50% gain over 5.2 on its in-house Z.ai Code Bench.
- **Cyber (maker claim).** Z.ai says it's state of the art on CyberGym.

**Weakest at**
- **Independent standing.** Not on Arena's visible boards as of December 20, 2026 ([Arena](https://arena.ai/leaderboard/text)). For other rankings see [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't copy its figures.
- **Unconfirmed details** for 5.4: weights, context and dates.

**Pick it when** you want open-weight coding models you can host, or mid-priced API coding. **Skip it when** you need confirmed open weights for 5.4. Don't mix up 5.4 and 5.3 (same price, different weights status), or Flash and FlashX.


Visual: GLM-5 connects to open weights, mixture of experts and sparse attention

- The term: GLM-5 series (GLM-5.4, GLM-5.3 and GLM-5.3-Flash)
- Related: Open-weight model: 5.3 and earlier
- Related: Mixture of experts: 744B-A40B
- Related: Sparse attention: IndexShare (5.2)
- Related: Z.ai: maker brand

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| GLM-5 series | glm-5.4; glm-5.3; glm-5.3-flash | Z.ai (Zhipu AI) | 2026 | 5.4 | open-weight model, mixture of experts, sparse attention |

## How does **lowob** plan to test it?

Not yet tested. Five tasks from the groundcontrol skills library: site-change-pack-with-undo, fact-check-against-sources, check-internal-links, extract-numbers-from-a-report and write-schema-markup. Same input and skill text for every model, default effort, three runs, median reported, scored on accepted without edits, minutes of fixing and dollars per accepted output. Library pages are planned. Best pairings to try: site-change-pack-with-undo and write-schema-markup.

## What we'd do

1. Run one real code-review or schema task on GLM-5.3-Flash and on 5.4. Compare the diff you'd accept.
2. Price the job with the table above.
3. If you plan to self-host, read the license on the model card of the exact version you'll download.
4. Check Z.ai's pricing page again before you commit; 5.4 only just appeared.

## Common questions

### Is GLM-5.4 open-weight?

Unconfirmed. The GLM-5 GitHub repository lists open weights for GLM-5.3, 5.3-Flash, 5.2 and 5.1, but not 5.4 (read December 20, 2026).

### How much does GLM-5.4 cost?

$1.40 in, $0.26 cached and $4.40 out per million tokens, the same as 5.3 (Z.ai pricing, December 20, 2026).

### What's special about GLM-5.3?

Z.ai says it's "the most capable open-weights model for coding". That's a maker claim, with a 50% gain over 5.2 on its in-house Z.ai Code Bench and state of the art on CyberGym.

### Are any GLM models free?

GLM-4.7-Flash, GLM-4.5-Flash and GLM-4.6V-Flash are free on Z.ai's pricing page.

## Sources

- [Z.ai pricing](https://docs.z.ai/guides/overview/pricing), read December 20, 2026
- [GLM-5 on GitHub](https://github.com/zai-org/GLM-5), read December 20, 2026
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026 (for Mistral Large 4 and DeepSeek V4 Pro)
- Related: [open-weight models](https://lowob.com/research/what-is-an-open-weight-model/), [context windows](https://lowob.com/research/what-is-a-context-window/), [LLM gateways](https://lowob.com/research/what-is-an-llm-gateway/), [AI terms](https://lowob.com/research/ai-terms/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
