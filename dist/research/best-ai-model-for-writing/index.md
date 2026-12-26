# The best AI model for writing, and how to check it on your own copy

Source: https://lowob.com/research/best-ai-model-for-writing/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Gemini 4 Carbon leads Arena's creative writing votes as of December 17, 2026, but the top eight are close. Prices, cost per draft and a test to run.

**The best AI model for writing is the one whose drafts need the fewest edits to match your voice and facts. As of December 17, 2026, Gemini 4 Carbon (High) ranks first on Arena's Creative Writing leaderboard with 1,545. Leaving out Gemini 4 Argon, which Google has since retired, GPT-6.3 Astra (Max) is next at 1,534 and then Claude Fable 5.2 (Max) at 1,523. Preference votes reward style, not accuracy, so pair any pick with a fact check.**

**IN SHORT:** The best writing model is the one you have to fix least. Arena's votes tell you which models people like reading, but the top eight sit within 45 points of each other. Choose on how many edits your own copy needs, and let price settle a tie.

## Key facts

| Fact | Value | Source, date |
| --- | --- | --- |
| #1 Arena Creative Writing | Gemini 4 Carbon (High), 1,545 | [Arena Creative Writing](https://arena.ai/leaderboard/text/creative-writing), December 17, 2026 |
| #2 and #4 | GPT-6.3 Astra 1,534; Claude Fable 5.2 1,523 | [Arena Creative Writing](https://arena.ai/leaderboard/text/creative-writing), December 17, 2026 |
| Spread, #1 to #8 | 45 points (1,545 to 1,500) | [Arena Creative Writing](https://arena.ai/leaderboard/text/creative-writing), December 17, 2026 |
| Gemini 4 Carbon price | $4 / $20 per 1M tokens since December 1, 2026, up from $2 / $10 at launch | [Google AI Studio pricing](https://aistudio.google.com/docs/pricing), December 20, 2026 |
| **lowob** cross-model test | Not yet tested | n/a |

## The shortlist, with evidence

Prices are per 1M tokens, input then output. "AR-C" is Arena Creative Writing and "AR-T" is Arena Text.

| Pick | Model | Evidence | Price |
| --- | --- | --- | --- |
| Top preference | Gemini 4 Carbon | #1 AR-C 1,545; #2 AR-T 1,527 (December 17) | $4 / $20 |
| Close second | GPT-6.3 Astra | #2 AR-C 1,534; #1 AR-T 1,550 | $8 / $40 |
| Third, leaving out retired Argon | Claude Fable 5.2 | #4 AR-C 1,523 | $8 / $40 |
| Mid-price | Claude Opus 5.5 (5.6 arrived December 21) | #5 AR-C 1,515 | $4 / $20 |
| Mid-price | Gemini 4 Neon | #6 AR-C 1,513 | $3 / $15 |
| Low price | Gemini 4 Hydrogen | #8 AR-C 1,500 | $1.50 / $7.50 |
| Conversation and tone | Muse Wonder | #5 AR-T 1,513 (not in the AR-C top 10) | $4 / $20 |

Gemini 4 Argon ranked #3 on this board, but don't pick it, because Google retired it from the Gemini API on December 15, 2026 and now routes those requests to Gemini 4 Carbon. The [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) tracks dates like this.

![How writing model connects to the terms around it. The term writing model sits in the middle, linked to voice guide, humanize, fact check, creative writing arena, edit count.](https://lowob.com/assets/research/visuals/best-ai-model-for-writing-3.svg)

How writing model connects to the terms around it

Text version of this visual

- The term: writing model
- Related: voice guide
- Related: humanize
- Related: fact check
- Related: creative writing arena
- Related: edit count

## How it came about

- **September 30, 2026:** Google unveiled Gemini 4 Argon, a frontier model for coding, knowledge work and cyber defense ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/)).
- **November 10, 2026:** Gemini 4 Carbon became generally available ([Python genai changelog](https://raw.githubusercontent.com/googleapis/python-genai/main/CHANGELOG.md)). It launched at $2/$10 and went to $4/$20 on December 1 ([Gemini 4 Carbon](https://lowob.com/research/gemini-4-carbon/)).
- **November 12, 2026:** Gemini 4 Hydrogen followed at $1.50/$7.50 ([Python genai changelog](https://raw.githubusercontent.com/googleapis/python-genai/main/CHANGELOG.md)).
- **December 11, 2026:** OpenAI released GPT-6.3 Astra ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).
- **December 15, 2026:** Argon was retired from the Gemini API and its requests routed to Carbon, per the **lowob** prices page ([prices](https://lowob.com/research/ground-control/prices/)).

## What lowob has tested, so far

On December 20, 2026, **lowob** ran three of its writing skills on made-up samples: [humanize-ai-drafts](https://lowob.com/research/agents/humanize-ai-drafts/), [write-in-brand-voice](https://lowob.com/research/agents/write-in-your-brand-voice/) and [tighten-to-length](https://lowob.com/research/agents/edit-and-tighten-a-draft/). Each page shows its sample and result. The tighten run, for example, took a bio from 82 words to 48. Those runs check that the skills work, and they don't compare one model with another. Your output will differ in wording.

The next step is to run the same three skills with their published sample inputs on Carbon, Astra, Fable 5.2, Opus 5.5, Neon and Hydrogen, three runs each. **lowob** will score each run with the skill's own checks, which are banned-word count, no added facts and length within 20%. That hasn't happened yet.

## What it means for you

Arena scores won't tell you whether your readers would notice the gap, so go by your own edit count first.

It's worth building a voice guide before you switch models. Give any model your rules and samples, using the `build-voice-guide-from-samples` skill in the groundcontrol library, and see how close the drafts get. You can reuse the guide with whichever model you end up on.

Price matters less than you'd think at this size. A 1,000-word draft is about 1,300 tokens of output, so at list price it's about one cent on Gemini 4 Hydrogen, two on Neon, just under three on Carbon or Opus 5.5, and just over five on Astra or Fable 5.2. Your prompt, your voice guide and any thinking tokens add to that. But an editor at $30 an hour costs 50 cents a minute, which is more than ten times the gap between the cheapest draft and the dearest. If a pricier model saves even a minute of fixing per draft, it's paid for itself. Price only becomes the deciding point when you're producing thousands of drafts that nobody edits one by one, such as product descriptions.

## Common mix-ups

- **Style vs accuracy.** Arena Creative Writing measures which writing people prefer, and facts need a separate check, such as the `fact-check-against-sources` skill.
- **Writing model vs writing app.** Apps add templates, but it's the model that does the writing.

## What lowob would do

1. Take one real brief, your voice guide and one sample paragraph.
2. Send the same prompt to three models, two drafts each.
3. Count the edits per draft and any invented facts.
4. Pick the one with the fewest edits and zero invented facts.
5. Run `humanize-ai-drafts` on the winner's output if it still sounds machine-made, then fact-check before you publish.

Need a voice guide and a writing process that holds up? [Book **lowob** VOICE](https://lowob.com/contact/?offer=voice). It starts with a free one-hour consultation.

## Common questions

### What's the best AI for writing?

On Arena's Creative Writing board (December 17, 2026), Gemini 4 Carbon is first. GPT-6.3 Astra is second and Claude Fable 5.2 fourth, behind Gemini 4 Argon, which Google has since retired.

### Is Claude good at writing?

Claude Fable 5.2 and Opus 5.5 rank #4 and #5 on Arena's Creative Writing board (December 17, 2026), and people's votes there put them within 30 points of first place. Opus 5.6 came out on December 21, after that reading.

### What's the cheapest good writing model?

Gemini 4 Hydrogen ranks #8 at $1.50/$7.50 per million tokens.

### Which AI writes the most human-sounding text?

By Arena's human votes on creative writing, Gemini 4 Carbon ranks first. Any model reads more human with a voice guide and a humanize pass.

### Can AI write in my brand voice?

Yes, with examples. The `write-in-brand-voice` skill gives the model your rules and samples, and it is free in the groundcontrol skills library.

### Should I use the newest model for writing?

Not necessarily. The top eight models on Creative Writing are within 45 points of each other.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Take one prompt from your own work, run it through three models, count the edits each draft needs and keep the one that needs the fewest.

[Book **lowob** VOICE →](https://lowob.com/contact/?offer=voice&source=p5-best-ai-model-for-writing) Starts with a free one-hour consultation. [Or book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-best-ai-model-for-writing)

## Sources

- [Arena Creative Writing leaderboard](https://arena.ai/leaderboard/text/creative-writing)
- [Arena Text leaderboard](https://arena.ai/leaderboard/text)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [Gemini 4 Argon, Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/)
- [Python genai changelog, Google](https://raw.githubusercontent.com/googleapis/python-genai/main/CHANGELOG.md)
- [GPT-6.3 Astra, OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)
- [groundcontrol prices, **lowob**](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). The best AI model for writing, and how to check it on your own copy. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/best-ai-model-for-writing/](https://lowob.com/research/best-ai-model-for-writing/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added what a 1,000-word draft costs on each model next to the cost of editing it.
- December 23, 2026: Corrected Gemini 4 Carbon's launch price, explained why Claude Fable 5.2 is fourth on the board, and named the writing skills lowob has tested.
- December 20, 2026: First published.
