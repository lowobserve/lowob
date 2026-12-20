# Model Versions and Snapshots: How to Pin an AI Model

Source: https://lowob.com/research/model-versions-and-snapshots/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A model snapshot is a fixed release with its own ID; an alias points to the latest. How to pin versions and avoid silent changes, with Dec 2026 IDs.

<section id="answer">

**A model snapshot is a specific, fixed release of an AI model identified by its own version string, and an alias is a model name that points to whichever snapshot the maker currently recommends.** Pinning a snapshot means your results shouldn't change when the maker ships an update. Calling an alias means the maker can change what you get without your code changing. The model IDs **lowob** read on December 20, 2026, such as claude-sonnet-5-5 and gpt-6.2-sol, carry a version number but no date. The pages didn't say whether those IDs ever move, so check each maker's versioning policy before assuming they're fixed.

</section>

**IN SHORT:** A snapshot is one exact copy of a model that never changes. An alias is a nickname that can move to a newer copy. If your product depends on a model, pin it, keep the ID in one place, and retest before every change.

## Key facts

| Fact | Detail |
|---|---|
| Anthropic API IDs, December 20, 2026 | claude-fable-5-2, claude-opus-5-5, claude-sonnet-5-5, claude-haiku-5-5 ([Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| OpenAI API IDs | gpt-6.3-astra, gpt-6.2-sol, gpt-6.1-terra, gpt-6-luna ([OpenAI docs, Models](https://developers.openai.com/api/docs/models)) |
| Google labels | Models are marked Stable or Preview, for example gemini-3.8-flash is Stable and gemini-3-flash-preview is Preview (page copy from November 2, 2026; [Google AI for Developers](https://ai.google.dev/gemini-api/docs/models)) |
| Recent retirement | Gemini 4 Argon was deprecated December 15, 2026, and requests route to Gemini 4 Carbon at Carbon's price ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/)) |
| Coming price change | Gemini 3.8 Flash and 3.6 Flash prices double on January 1, 2027, from $0.75 / $3.75 to $1.50 / $7.50 per million tokens ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/)) |
| Do the IDs ever move? | Not confirmed. The pages **lowob** read didn't say |

Visual: A snapshot stays fixed; an alias can move under you

- The term: Model version and snapshot
- Related: Model ID: the string you put in code
- Related: Snapshot: fixed release
- Related: Alias: moves to newer snapshot
- Related: Deprecation: announced end date
- Related: Retirement: calls fail
- Related: Model drift: behavior changes over time
- Related: Gateway: one place for IDs

## What is a model version?

A model version is a numbered release inside a model family, such as Claude Sonnet 5.5 or GPT-6.2 Sol. A new version usually changes quality, answer length, behavior and sometimes price. A tier is something else: it's the size class, such as Sonnet. Version is the release, 5.5.

## What is a model snapshot?

A snapshot is one exact, fixed build, identified by an ID. The ID is the string you put in code. In some APIs several snapshots exist for one version. The point of a snapshot is that it holds still: same ID, same behavior, so your test results from last month still describe today.

## What is an alias?

An alias is a nickname that points at a snapshot and can be moved. The maker decides when. If your code calls the alias, then one morning the maker can point it at a new release, and your answers change without a line of your code changing. A team that calls a model by alias can wake up to longer answers and a broken parser. Pinning the ID and testing first would have avoided it.

## How do makers name models today?

Each maker defines its own scheme, and there's no standard body. On December 20, 2026:

- **Anthropic** uses a tier name plus a version number: claude-fable-5-2, claude-opus-5-5, claude-sonnet-5-5, claude-haiku-5-5.
- **OpenAI** uses a version number plus a name: gpt-6.3-astra, gpt-6.2-sol, gpt-6.1-terra, gpt-6-luna.
- **Google** labels models Stable or Preview.

None of the Anthropic or OpenAI IDs carries a date. That doesn't tell you whether an ID can change underneath you. **lowob** couldn't confirm that, and **lowob** won't guess. Read the maker's versioning policy.

## Why does pinning matter?

Because versions change often, and prices can change inside a version. Gemini 3.8 Flash and 3.6 Flash prices double on January 1, 2027, per groundcontrol, and Gemini 4 Argon was deprecated on December 15, 2026. OpenAI's o1 page now notes that o1-preview and o1-mini are retired from the API and o1 is deprecated, which shows how short a version's life can be.

Deprecation is the notice. Retirement is the day calls fail. For the full process see [what model deprecation is](https://lowob.com/research/what-is-model-deprecation/), the [retirement playbook](https://lowob.com/research/model-retirement-playbook/) and the [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/).

## What changes between versions?

Quality, output length, tone, format and sometimes price. Length, tone and format are the quiet ones. A parser that expected a short answer in one shape can break when a new version writes more. Behavior that shifts over time without a version change is a related problem called model drift, covered in [what model drift is](https://lowob.com/research/what-is-model-drift/).

## What are Stable and Preview labels?

Google labels some models Preview and others Stable on its models page. **lowob**'s reading is that Preview models may change or be withdrawn sooner, but Google's exact definition hasn't been confirmed, so check it before you rely on a Preview model. The copy of that page used here is from November 2, 2026, so confirm the labels are current.

## How do you manage versions in practice?

Keep every model ID in one config file, or behind a gateway (see [what an LLM gateway is](https://lowob.com/research/what-is-an-llm-gateway/)). Then when a maker announces a change, the process is short.

Visual: What to do when a model version changes

1. Trigger: Maker announces a change: New version or deprecation.
2. Agent step: Run your test set: Old vs new model.
3. Agent step: Compare quality, length, cost: Per task, not per token.
4. Person approves: Owner approves the switch
5. Output: Change ID in one place: Watch a week, then remove old ID.
Quillmoor, an example company, calls three models from one config file. When one is deprecated, they run their test set on the old and new model, compare quality, answer length and cost per task, and the owner signs off. Then they change the ID in one place and watch for a week before deleting the old one.

## How it came about

| Date | Milestone | Source |
|---|---|---|
| Mar 4, 2024 | Anthropic names three tiers in one launch (Haiku, Sonnet, Opus), the start of the tier-plus-number naming still in use. | [Anthropic, Introducing the Claude 3 model family](https://www.anthropic.com/news/claude-3-family) |
| Sep 12, 2024 | OpenAI's o1 page now notes o1-preview and o1-mini are retired from the API and o1 is deprecated. | [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/) |
| Dec 15, 2026 | Gemini 4 Argon is deprecated. Requests route to Gemini 4 Carbon at Carbon's price. | [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/) |
| Jan 1, 2027 | Gemini 3.8 Flash and 3.6 Flash prices double. | [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/) |

When dated snapshot IDs and moving aliases became common at the major APIs isn't confirmed. **lowob** didn't read the maker docs for that.

## What we'd do

1. List every model ID your product calls, today.
2. Move them into one config file or a gateway.
3. Pin where the maker allows it, and read the versioning policy for the rest.
4. Keep a change log with one row per model: model ID, maker, date pinned, test set result, retirement date, replacement and owner.
5. Rerun your test set on every announced change, and before you move.
6. Check the retirement calendar monthly, and again after January 1, 2027.

## Common questions

### What is a model snapshot?

It is a fixed release of a model with its own ID.

### Should I use an alias or a pinned version?

Pin in production so results don't change unannounced. Use an alias to try the latest model in testing, if the maker offers both.

### Do model IDs include dates?

The current Anthropic and OpenAI IDs **lowob** read on December 20, 2026 carry version numbers, not dates.

### How do I know when a model is retired?

Watch each maker's deprecation page and the **lowob** retirement calendar.

### Why does a model change break my app?

Output length, tone and format can shift between versions and break parsers. Pin, test, then move on your schedule.

## Sources

- [Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- [Google AI for Developers, Gemini models](https://ai.google.dev/gemini-api/docs/models)
- [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)
- [Anthropic, Introducing the Claude 3 model family](https://www.anthropic.com/news/claude-3-family)
- [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is a Model Deprecation, and How Do You Plan for One?](https://lowob.com/research/what-is-model-deprecation/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [The Model Retirement Playbook: Switch Models Without Breaking Production](https://lowob.com/research/model-retirement-playbook/)
- [How to migrate off a deprecated AI model without breaking production](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/)
- [Model Drift: Types, Detection, PSI Thresholds and Tools](https://lowob.com/research/what-is-model-drift/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
