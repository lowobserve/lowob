# The best AI model for writing, and how to check it on your own copy

Source: https://lowob.com/research/best-ai-model-for-writing/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Which AI model writes best as of December 2026, by Arena creative-writing votes and maker claims, with **lowob**'s writing skills and a 3-draft test.

<section id="answer">

**The best AI model for writing is the one whose drafts need the fewest edits to match your voice and facts. As of December 17, 2026, Gemini 4 Carbon (High) ranks first on Arena's Creative Writing leaderboard with 1,545, followed by GPT-6.3 Astra (Max) at 1,534 and Claude Fable 5.2 (Max) at 1,523. Preference votes reward style, not accuracy, so pair any pick with a fact check.**

</section>

**IN SHORT:** The best writing model is the one you have to fix least. Arena's votes tell you which models people like reading, and the top eight sit within 45 points of each other. Choose on price and on how many edits your own copy needs.

## Key facts

| Fact | Value | Source, date |
|---|---|---|
| #1 Arena Creative Writing | Gemini 4 Carbon (High), 1,545 | [Arena Creative Writing](https://arena.ai/leaderboard/text/creative-writing), December 17, 2026 |
| #2 and #4 | GPT-6.3 Astra 1,534; Claude Fable 5.2 1,523 | [Arena Creative Writing](https://arena.ai/leaderboard/text/creative-writing), December 17, 2026 |
| Spread, #1 to #8 | 45 points (1,545 to 1,500) | [Arena Creative Writing](https://arena.ai/leaderboard/text/creative-writing), December 17, 2026 |
| Gemini 4 Carbon price | $4 / $20 per 1M tokens | [Google AI Studio pricing](https://aistudio.google.com/docs/pricing), December 20, 2026 |
| **lowob** cross-model test | Not yet tested | n/a |

## The shortlist, with evidence

Prices are per 1M tokens, input then output. "AR-C" is Arena Creative Writing and "AR-T" is Arena Text.

| Pick | Model | Evidence | Price |
|---|---|---|---|
| Top preference | Gemini 4 Carbon | #1 AR-C 1,545; #2 AR-T 1,527 (December 17) | $4 / $20 |
| Close second | GPT-6.3 Astra | #2 AR-C 1,534; #1 AR-T 1,550 | $8 / $40 |
| Close third | Claude Fable 5.2 | #4 AR-C 1,523 | $8 / $40 |
| Mid-price | Claude Opus 5.5 | #5 AR-C 1,515 | $4 / $20 |
| Mid-price | Gemini 4 Neon | #6 AR-C 1,513 | $3 / $15 |
| Low price | Gemini 4 Hydrogen | #8 AR-C 1,500 | $1.50 / $7.50 |
| Conversation and tone | Muse Wonder | #5 AR-T 1,513 (not in the AR-C top 10) | $4 / $20 |

Gemini 4 Argon ranked #3 on this board, but Google retired it on December 15, 2026 and routes requests to Gemini 4 Carbon. Don't pick it. See the [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) for dates like this.

## How it came about

- **September 30, 2026:** Google unveiled Gemini 4 Argon, a frontier model for coding, knowledge work and cyber defense ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/)).
- **November 10, 2026:** Gemini 4 Carbon became generally available at $4/$20 ([Python genai changelog](https://raw.githubusercontent.com/googleapis/python-genai/main/CHANGELOG.md)).
- **November 12, 2026:** Gemini 4 Hydrogen followed at $1.50/$7.50 ([Python genai changelog](https://raw.githubusercontent.com/googleapis/python-genai/main/CHANGELOG.md)).
- **December 11, 2026:** OpenAI released GPT-6.3 Astra ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).
- **December 15, 2026:** Argon was retired and routed to Carbon, per the **lowob** prices page ([prices](https://lowob.com/research/ground-control/prices/)).

## What **lowob** has tested, so far

Tested by **lowob** on December 20, 2026. Your output will differ in wording. No claims are made about other models, so the honest status is: tested, not compared across models.

The plan is to run `humanize-ai-drafts`, `write-in-brand-voice` and `tighten-to-length` with their published sample inputs on Carbon, Astra, Fable 5.2, Opus 5.5, Neon and Hydrogen, three runs each. **lowob** will score each run with the skill's own checks: banned-word count, no added facts, and length within 20%. Not yet run.

## What it means for you

A 45-point spread between #1 and #8 is unlikely to show on a short email. Most readers won't see it. Choose on price and on your own edit count.

A voice guide matters more than the model. Give any model your rules and samples, using the `build-voice-guide-from-samples` skill in the groundcontrol library, and drafts get closer to you faster than a model switch will.

Here's a quick test. Give three models the same rough product announcement and your voice guide. Count the edits you make before each draft is publishable. The one with the fewest edits wins for that kind of copy.

## Common mix-ups

- **Style vs accuracy.** Arena Creative Writing measures preference. Facts need a separate check, such as the `fact-check-against-sources` skill.
- **Writing model vs writing app.** Apps add templates. The model does the writing.

## What we'd do

1. Take one real brief, your voice guide and one sample paragraph.
2. Send the same prompt to three models, two drafts each.
3. Count the edits per draft and any invented facts.
4. Pick the one with the fewest edits and zero invented facts.
5. Run `humanize-ai-drafts` on the winner's output if it still sounds machine-made, then fact-check before you publish.

Need a voice guide and a writing process that holds up? [Book **lowob** VOICE](https://lowob.com/contact/?offer=voice). Engagements start from a fixed scope.

## Common questions

### What's the best AI for writing?

On Arena's Creative Writing board (December 17, 2026), Gemini 4 Carbon, then GPT-6.3 Astra and Claude Fable 5.2.

### Is Claude good at writing?

Claude Fable 5.2 and Opus 5.5 rank #4 and #5 on Creative Writing. **lowob**'s writing skills were tested on December 20, 2026, though not compared with other models.

### What's the cheapest good writing model?

Gemini 4 Hydrogen ranks #8 at $1.50/$7.50 per million tokens.

### Which AI writes the most human-sounding text?

By Arena's human votes on creative writing, Gemini 4 Carbon ranks first. Any model reads more human with a voice guide and a humanize pass.

### Can AI write in my brand voice?

Yes, with examples. The `write-in-brand-voice` skill gives the model your rules and samples, and it is free in the groundcontrol skills library.

### Should I use the newest model for writing?

Not necessarily. The top eight models on Creative Writing are within 45 points of each other.

## Sources

- [Arena Creative Writing leaderboard](https://arena.ai/leaderboard/text/creative-writing)
- [Arena Text leaderboard](https://arena.ai/leaderboard/text)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [Gemini 4 Argon, Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/)
- [Python genai changelog, Google](https://raw.githubusercontent.com/googleapis/python-genai/main/CHANGELOG.md)
- [GPT-6.3 Astra, OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)
- [groundcontrol prices, **lowob**](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [lowob top picks for 2027: content creation](https://lowob.com/research/lowob-top-picks-2027-content/)
- [How to compare two AI models on your own tasks in an afternoon](https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
