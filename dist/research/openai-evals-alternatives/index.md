# OpenAI Evals Alternatives: 5 Eval Platforms to Move To

Source: https://lowob.com/research/openai-evals-alternatives/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-13
Function: Operations

> Summary: OpenAI's hosted Evals shuts down Nov 30, 2026. Where to move test sets: Promptfoo, Langfuse, Braintrust, LangSmith and Arize compared, with an export checklist.

<section id="answer">

**The best OpenAI Evals alternative for most teams is Promptfoo, the tool OpenAI itself recommends, because it's free, open source and runs in CI.** Pick Langfuse if you want an open-source platform with a hosted UI, Braintrust or LangSmith for a managed product, and Arize if you already trace in Phoenix. Hosted Evals shut down November 30, 2026.

</section>

**IN SHORT:** OpenAI's hosted Evals (dashboard, API and graders) shut down on November 30, 2026, after existing evals went read-only on October 31. Your test sets are the asset; the platform is replaceable. Start from whatever definitions, data and run settings you exported, then rebuild graders in whichever tool fits your team size.

This comparison is based on vendor documentation and public pricing as of December 13, 2026. No production eval suite was migrated into each tool for this page; "How to test it" sets out how that test would run.

## Key facts

| | |
|---|---|
| Shutdown notice | June 3, 2026 |
| Read-only from | October 31, 2026 (per Langfuse's migration guide) |
| Shutdown date | November 30, 2026: Evals dashboard, API and graders |
| Same-day shutdowns | Agent Builder; prompt objects (`/v1/prompts`) |
| OpenAI's recommended path | Promptfoo, via an OpenAI cookbook guide |
| Fine-tuning knock-on | Self-serve fine-tuning API and tab removed December 15, 2026 |
| Cheapest paid hosted plan listed | Langfuse Core, $29 a month |
| Last checked | December 13, 2026 |

![Key numbers: June 3, 2026; October 31, 2026 (per Langfuse's migration guide); November 30, 2026: Evals dashboard, API and graders; Agent Builder; prompt objects (/v1/prompts)](https://lowob.com/assets/research/visuals/openai-evals-alternatives-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## What exactly shut down?

OpenAI's deprecations page lists the Evals dashboard, the Evals API and graders for eval workflows, all with a November 30, 2026 shutdown and a June 3 notice. Agent Builder and reusable prompt objects went the same day. If you used graders for reinforcement fine-tuning, note the separate timeline: on December 15, 2026, the self-serve fine-tuning API, graders endpoints and dashboard tab shut down.

The practical catch is export. A user on OpenAI's developer forum reports that the dashboard's Export option produces a JSONL file of a finished run's results, without the configuration you'd need to rerun it. OpenAI's cookbook exports supported evals as runnable Promptfoo configs, but not every eval type is supported. So the API was the real export path, and it stopped working on November 30.

## What should a complete Evals export include?

Check any export you made against the order Langfuse's guide lays out:

**Migration checklist**

- [ ] **List every eval** and save its definition, including `data_source_config` and `testing_criteria` (your graders).
- [ ] **List each eval's runs** and save the run settings: `input_messages`, `model` and sampling parameters.
- [ ] **Collect the rows** from each run's source (uploaded file, inline content or output items), deduplicated.
- [ ] **Download every file** uploaded with the `evals` purpose, so data from evals that never ran is kept.
- [ ] **Commit the export** to version control or object storage. Treat old run results as an archive.
- [ ] **Run the cookbook export** for any eval type it supports, to get Promptfoo configs for free.
- [ ] **Map your graders** using the table below.
- [ ] **Run a fresh baseline** in the new tool before comparing anything to old scores.

## How do OpenAI graders map to the new tools?

Most graders have a direct equivalent. Langfuse publishes this mapping, and it's a fair guide for any platform:

| OpenAI grader | Equivalent |
|---|---|
| `string_check` | Code evaluator |
| `text_similarity` (fuzzy match) | Code evaluator using a fuzzy-match library |
| `text_similarity` (cosine) | Embedding similarity scorer |
| `text_similarity` (BLEU, ROUGE and similar) | Code evaluator calling an NLP library |
| `label_model` | LLM-as-a-judge with a categorical score |
| `score_model` | LLM-as-a-judge with a numeric score |
| `python` | Code evaluator |
| `multi` | Run-level or combined evaluator |

Two gaps to plan for: per-grader pass thresholds have no dedicated setting in Langfuse (compute pass rates at run level), and scores will drift slightly from OpenAI's. If your judges are model-graded, the guide to [LLM-as-a-judge](https://lowob.com/research/llm-as-a-judge-explained/) covers how to keep them honest.

## How do the five platforms compare?

| | Promptfoo | Langfuse | Braintrust | LangSmith | Arize (Phoenix / AX) |
|---|---|---|---|---|---|
| **Type** | Open-source CLI and library; Enterprise cloud and on-prem | Open-source platform; cloud plans | Managed platform | Managed platform (LangChain) | Phoenix open source, local-first; AX managed |
| **Dataset management** | Test cases in config files you version | Datasets with items, expected outputs, optional JSON schemas, CSV upload | Unlimited datasets, experiments and playgrounds on all plans | Dataset collection, annotation queues | AX: unlimited datasets, experiments, prompts |
| **LLM-as-judge** | Receives OpenAI's exported graders as runnable configs (supported types) | LLM-as-a-judge evaluators (categorical or numeric) | LLM-as-a-judge, autoevals and code scorers, counted as scores | Online and offline evals; tuned evaluators in beta | Online and offline evals; custom code evaluators not on Free or Pro |
| **CI hooks** | CI/CD on all tiers | Experiments via UI or SDK; CI not stated in pages reviewed | Runs evals in CI to catch regressions on every pull request | Not stated on pricing page | Not stated on pricing page |
| **Free tier** | Community: free, open source, self-host | Hobby: 50k units a month, 30-day data access | Starter: 1 GB data, 10k scores, 14-day retention | Developer: 1 seat, 5k traces a month | AX Free: 25k spans, 15-day retention |
| **Paid price** | Enterprise and on-prem: custom | Core $29, Pro $199, Enterprise $2,499 a month; $8 per 100k extra units | Pro $249 a month; Enterprise custom | Plus $39 per seat a month; Enterprise custom | AX Pro $50 a month; Enterprise custom |
| **Self-host** | Yes, free | Yes: MIT open source, core features free; Enterprise custom | Enterprise only | Enterprise only | Phoenix yes; AX Enterprise |
| **lowob score** | 5/5 | 4/5 | 3/5 | 2/5 | 3/5 |

**How the scoring works (5 points):** one point each for (1) a clean import path for OpenAI eval data and graders, (2) LLM-as-a-judge and code scorers, (3) CI integration documented in the vendor pages reviewed, (4) a usable free or low-cost tier, and (5) a self-host or open-source option below enterprise pricing. Promptfoo gets all five because OpenAI built the export path to it. Langfuse loses the CI point only because it didn't turn up documented in the pages reviewed. Braintrust loses the migration and self-host points. LangSmith also loses the CI point on the pages reviewed. Arize keeps the exit point through open-source Phoenix. If you want the wider field, the ranking of [LLM observability and evaluation platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) covers tracing too.

## Worked example: a 3-person team's monthly bill (illustrative)

Illustrative numbers. A team runs 300 test cases nightly, about 9,000 eval rows a month, plus light tracing.

| Option | What they'd pay | Why |
|---|---|---|
| Promptfoo Community | $0 plus model costs | Runs in CI, results in the repo |
| Langfuse Hobby | $0 | Likely under 50k units; data kept 30 days |
| Braintrust Starter | $0 | Under 10k scores if each row gets one score |
| LangSmith Plus | $117 a month | 3 seats at $39 |
| Arize AX Pro | $50 a month | If they outgrow 25k spans on Free |

The model calls for LLM-as-a-judge cost the same everywhere because you pay your provider. The platform fee is the small number; the judge calls are the big one.

## Which should you pick by team size?

- **Solo developer or a team under 5:** Promptfoo. Free, in your repo, recommended by OpenAI, and the cookbook export lands there directly.
- **5 to 20 people, product and engineering both reviewing results:** Langfuse Core or Pro for a shared UI, or Braintrust Pro for unlimited users at a flat $249.
- **Already on LangChain or LangGraph:** LangSmith, priced per seat.
- **Already tracing with Phoenix:** stay in the Arize family and add datasets and experiments there.
- **Enterprise with data residency rules:** any of the five on a self-hosted or on-prem plan; Promptfoo and Langfuse are the cheapest to start self-hosting.

Not sure what you're actually testing? Start with [what AI evals are](https://lowob.com/research/what-are-ai-evals/) before you buy anything.

## How to test it

1. Export one real eval suite from OpenAI with the API script above.
2. Import it into each tool and time how long until the first run completes.
3. Rebuild one `score_model` grader as LLM-as-a-judge and compare scores to the exported OpenAI run.
4. Wire one tool into a pull-request check and see whether a deliberately broken prompt fails the build.

## What **lowob** would do

1. Today: gather every export you saved from the Evals API. Note anything that is missing.
2. Commit the export to your repo, including uploaded files.
3. Run the OpenAI cookbook export to Promptfoo for whatever eval types it supports.
4. Rebuild your three most important graders in your chosen tool and run a fresh baseline.
5. Add one eval as a required check on pull requests this week.
6. Keep prompts in your application code, since `/v1/prompts` prompt objects shut down the same day.

## Common questions

### When did OpenAI Evals shut down?

November 30, 2026. OpenAI announced it on June 3, 2026, and existing evals became read-only on October 31, 2026, according to Langfuse's migration guide. The dashboard, API and graders for eval workflows all went.

### What does OpenAI recommend instead of Evals?

Promptfoo. OpenAI's deprecations page points to a cookbook guide for moving to it, and the cookbook can export supported evals as runnable Promptfoo configurations.

### Can I still export my OpenAI evals?

No. The Evals API shut down on November 30, 2026. Before then, the dashboard's Export option gave a JSONL file of a completed run's results without the config to rerun it, so the API was the fuller path.

### What is the best free OpenAI Evals alternative?

Promptfoo's Community edition is free and open source with CI/CD support, and it's the path OpenAI recommends. Langfuse's free Hobby cloud plan includes 50,000 units a month if you want a hosted UI.

### Which eval platform suits a large team?

Braintrust or LangSmith if you want a managed product with unlimited users or seats; Langfuse if you want open-source roots and three years of data access on Pro. All three offer enterprise self-hosting.

### Will my scores match after migrating?

Not exactly. Langfuse's guide warns scores will differ slightly from exported OpenAI results, and per-grader pass thresholds need to be rebuilt as run-level logic. Rerun a fresh baseline before you compare.

### Do these tools support LLM-as-a-judge?

Mostly yes. Langfuse maps OpenAI's label_model and score_model graders to its LLM-as-a-judge evaluators, and Braintrust counts LLM-as-a-judge scores against its plan allowance. LangSmith and Arize list online and offline evals; check their docs for the judge setup you need.

### Does the OpenAI Evals shutdown affect fine-tuning?

Indirectly. Graders used for reinforcement fine-tuning follow a separate fine-tuning timeline, and OpenAI's deprecations page says the self-serve fine-tuning API and tab shut down on December 15, 2026. Plan both moves together.

In this series · LLM observability

- [What Is LLM Observability?](https://lowob.com/research/what-is-llm-observability/) Definition hub
- [What Are Traces and Spans in LLM Applications?](https://lowob.com/research/what-are-traces-and-spans-in-llm-apps/) Concepts
- [LLM Observability vs Application Monitoring](https://lowob.com/research/llm-observability-vs-apm/) Comparison with APM
- [LLM Observability Tools](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) Tools ranked
- [LLM Observability Pricing Compared (November 2026)](https://lowob.com/research/llm-observability-pricing-compared/) Pricing
- [Langfuse vs LangSmith for 2027: Pricing, Self-Hosting, Evals and a Verdict](https://lowob.com/research/langfuse-vs-langsmith/) Head-to-head
- [OpenTelemetry GenAI Semantic Conventions](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/) Standard reference

## Next move

Run the export today, before the API goes dark on November 30. Then read [LLM-as-a-judge explained](https://lowob.com/research/llm-as-a-judge-explained/) before you rebuild your model-graded checks, and compare tracing options in the [observability and evaluation ranking](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [OpenAI API: Deprecations](https://developers.openai.com/api/docs/deprecations.md)
- [OpenAI Developer Community: Evals will be shut down on November 30th, 2026](https://community.openai.com/t/deprecation-notice-evals-will-be-shut-down-on-november-30th-2026/1385537)
- [Langfuse: Migrate from OpenAI Evals](https://langfuse.com/resources/engineering/migrate-from-openai-evals.md)
- [Langfuse pricing](https://langfuse.com/pricing)
- [Promptfoo pricing](https://www.promptfoo.dev/pricing/)
- [Langfuse self-host pricing](https://langfuse.com/pricing-self-host)
- [Braintrust pricing](https://www.braintrust.dev/pricing)
- [Braintrust docs: Run evaluations](https://docs.braintrust.dev/evaluate/run-evaluations.md)
- [LangSmith pricing (LangChain)](https://www.langchain.com/pricing)
- [Arize pricing (Phoenix and AX)](https://arize.com/pricing/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
