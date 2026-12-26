# Model Versions and Snapshots: How to Pin an AI Model

Source: https://lowob.com/research/model-versions-and-snapshots/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: A model snapshot is a fixed release with its own ID; an alias points to the latest. How to pin versions and avoid silent changes, with Dec 2026 IDs.

**A model snapshot is a specific, fixed release of an AI model identified by its own version string, and an alias is a model name that points to whichever snapshot the maker currently recommends.** Pinning a snapshot means your results shouldn't change when the maker ships an update. Calling an alias means the maker can change what you get without your code changing. Current model IDs such as claude-sonnet-5-6 and gpt-6.2-sol carry a version number but no date. Anthropic says its IDs are fixed snapshots from the 4.6 generation on. **lowob** hasn't confirmed that for OpenAI, so check its versioning policy before you assume an ID is fixed.

**IN SHORT:** A snapshot is one exact copy of a model that never changes, and an alias is a nickname that can move to a newer copy. If your product depends on a model, pin it, keep the ID in one place and retest before every change.

## Key facts

| Fact | Detail |
| --- | --- |
| Anthropic API IDs, December 23, 2026 | claude-fable-5-2, claude-opus-5-6, claude-sonnet-5-6, claude-haiku-5-5 ([Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| OpenAI API IDs, December 20, 2026 | gpt-6.3-astra, gpt-6.2-sol, gpt-6.1-terra, gpt-6-luna ([OpenAI docs, Models](https://developers.openai.com/api/docs/models)) |
| Google labels | Models are marked Stable or Preview, for example gemini-3.8-flash is Stable and gemini-3-flash-preview is Preview (page copy from November 2, 2026; [Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)) |
| Recent retirement | Gemini 4 Argon was retired on the Gemini API on December 15, 2026, and requests now route to Gemini 4 Carbon at Carbon's price ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/)) |
| Coming price change | Gemini 3.8 Flash and 3.6 Flash prices double on January 1, 2027, from $0.75 / $3.75 to $1.50 / $7.50 per million tokens ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/)) |
| Do the IDs ever move? | Anthropic: no, from 4.6 on ([Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions)). OpenAI: not confirmed here |

![Term map: model snapshot in the center, linked to model ID, alias, deprecation, retirement, model drift and gateway.](https://lowob.com/assets/research/visuals/model-versions-and-snapshots-1.svg)

A snapshot stays fixed; an alias can move under you

Text version of this visual

- The term: Model version and snapshot
- Related: Model ID: the string you put in code
- Related: Snapshot: fixed release
- Related: Alias: moves to newer snapshot
- Related: Deprecation: announced end date
- Related: Retirement: calls fail
- Related: Model drift: behavior changes over time
- Related: Gateway: one place for IDs

## What is a model version?

A model version is a numbered release inside a model family, such as Claude Sonnet 5.6 or GPT-6.2 Sol. A new version usually changes quality, answer length, behavior and sometimes price. A tier is something else: it's the size class, such as Sonnet. Version is the release, 5.6.

## What is a model snapshot?

A snapshot is one exact, fixed build, identified by an ID, which is the string you put in code. In some APIs there are several snapshots for one version. The point of a snapshot is that it holds still, with the same ID and the same behavior, so your test results from last month still describe today.

## What is an alias?

An alias is a nickname that points at a snapshot and can be moved, and the maker decides when. If your code calls the alias, the maker can point it at a new release one morning, and your answers change without you touching a line of code. A team that calls a model by alias can wake up to longer answers and a broken parser, which pinning the ID and testing first would have avoided.

## How do makers name models today?

Each maker has its own scheme, and there's no standard body. Here's where they stood on December 23, 2026 for Anthropic and December 20, 2026 for OpenAI:

- **Anthropic** uses a tier name plus a version number: claude-fable-5-2, claude-opus-5-6, claude-sonnet-5-6, claude-haiku-5-5.
- **OpenAI** uses a version number plus a name: gpt-6.3-astra, gpt-6.2-sol, gpt-6.1-terra, gpt-6-luna.
- **Google** labels models Stable or Preview.

None of the Anthropic or OpenAI IDs carries a date. For Anthropic it's settled: from the 4.6 generation on, a dateless ID is a fixed snapshot, and a new version ships under a new ID ([Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions)). Before that, the short names were aliases, so claude-haiku-4-5 points to the latest dated snapshot of that version. OpenAI has listed a dated ID next to a short name before, as with gpt-image-2 and gpt-image-2-2026-04-21 on the retirement calendar, so where you're offered both, pin the dated one.

## Why does pinning matter?

Because versions change often, and prices can change inside a version. Gemini 3.8 Flash and 3.6 Flash prices double on January 1, 2027, per groundcontrol. OpenAI's o1 page now notes that o1-preview and o1-mini are retired from the API and o1 is deprecated, which shows how short a version's life can be.

Pinning doesn't cover everything, though. A fixed ID stops a model changing under you, but it can't stop the maker retiring it or raising its price, and Gemini 4 Argon is a good example. Since December 15, 2026, the Gemini API has been sending Argon requests to Gemini 4 Carbon at $4 in and $20 out per million tokens, so a team that pinned Argon is now running a different model without having touched its code. Google also says Carbon uses more tokens than Argon, as covered on the [Gemini 4 Carbon page](https://lowob.com/research/gemini-4-carbon/), so comparing the two prices per token understates the bill. That's why the retirement date belongs next to the ID in your config.

Deprecation is when you get the notice, and retirement is the day the model goes away. Usually calls to it fail from then on, though as Argon shows, the maker may send them to another model. For the full process see [what model deprecation is](https://lowob.com/research/what-is-model-deprecation/), the [retirement playbook](https://lowob.com/research/model-retirement-playbook/) and the [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/).

## What changes between versions?

A new version can change quality, output length, tone, format and sometimes price. Length, tone and format are the ones that slip by quietly, and a parser that expected a short answer in one shape can break when a new version writes more. Behavior can also shift over time without a version change, which is a related problem called model drift, covered in [what model drift is](https://lowob.com/research/what-is-model-drift/).

## What are Stable and Preview labels?

Google labels some models Preview and others Stable on its models page. **lowob**'s reading is that Preview models may change or be withdrawn sooner, but Google's exact definition hasn't been confirmed, so check it before you rely on a Preview model. The copy of that page used here is from November 2, 2026, so make sure the labels are still current too.

## How do you manage versions in practice?

Keep every model ID in one config file, or behind a gateway (see [what an LLM gateway is](https://lowob.com/research/what-is-an-llm-gateway/)). Then when a maker announces a change, you've only got a short process to run.

![Flow: maker announces a change, run the test set, compare, owner approves, change the model ID in one place.](https://lowob.com/assets/research/visuals/model-versions-and-snapshots-2.svg)

What to do when a model version changes

Text version of this visual

1. Trigger: Maker announces a change: New version or deprecation.
2. Agent step: Run your test set: Old vs new model.
3. Agent step: Compare quality, length, cost: Per task, not per token.
4. Person approves: Owner approves the switch
5. Output: Change ID in one place: Watch a week, then remove old ID.

Quillmoor, an example company, calls three models from one config file. When one is deprecated, they run their test set on the old and new model, compare quality, answer length and cost per task, and the owner signs off. Then they change the ID in one place and watch for a week before deleting the old one.

## How it came about

| Date | Milestone | Source |
| --- | --- | --- |
| Mar 4, 2024 | Anthropic names three tiers in one launch (Haiku, Sonnet, Opus), names it still uses with a version number. | [Anthropic, Introducing the Claude 3 model family](https://www.anthropic.com/news/claude-3-family) |
| Dec 15, 2026 | Gemini 4 Argon is retired on the Gemini API. Requests route to Gemini 4 Carbon at Carbon's price. | [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/) |
| Jan 1, 2027 | Gemini 3.8 Flash and 3.6 Flash prices double. | [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/) |

## What lowob would do

1. List every model ID your product calls, today.
2. Move them into one config file or a gateway.
3. Pin where the maker allows it, and read the versioning policy for the rest.
4. Keep a change log with one row per model: model ID, maker, date pinned, test set result, retirement date, replacement and owner.
5. Rerun your test set on every announced change, and before you move.
6. Check the retirement calendar monthly, and again after January 1, 2027.

## Common questions

### What is a model snapshot?

It's a fixed release of a model with its own ID.

### Should I use an alias or a pinned version?

Pin in production so your results don't change without warning. If the maker offers both, use an alias to try the latest model in testing. On Anthropic's models from 4.6 on there's nothing to choose, because the ID is the snapshot.

### Do model IDs include dates?

The main ones at Anthropic and OpenAI don't. The IDs **lowob** read in December 2026 for their current text models carry version numbers and no date, though OpenAI still has some dated ones, such as gpt-image-2-2026-04-21.

### How do I know when a model is retired?

Watch each maker's deprecation page and the **lowob** retirement calendar.

### Why does a model change break my app?

A new version can shift output length, tone and format, and that can break parsers. Pin the version, test, then move on your own schedule.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Search your code for every model name it calls, and sort the list into fixed IDs and names that can move. Bring that list to a call if you'd like help working out what to pin first.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-model-versions-and-snapshots) Starts with a free one-hour consultation.

## Sources

- [Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- [Google AI for Developers, Gemini models](https://ai.google.dev/gemini-api/docs/models)
- [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)
- [Anthropic, Introducing the Claude 3 model family](https://www.anthropic.com/news/claude-3-family)
- [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Model Versions and Snapshots: How to Pin an AI Model. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/model-versions-and-snapshots/](https://lowob.com/research/model-versions-and-snapshots/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added what pinning doesn't protect you from, using Gemini 4 Argon, and corrected Argon's status from deprecated to retired.
- December 23, 2026: Updated Anthropic's model IDs to the December 21, 2026 releases and linked its rule that current IDs are fixed snapshots.
- December 20, 2026: First published.
