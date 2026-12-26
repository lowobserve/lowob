# OpenAI Evals Alternatives: 5 Eval Platforms to Move To

Source: https://lowob.com/research/openai-evals-alternatives/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Operations

> Summary: OpenAI's hosted Evals shut down November 30, 2026. Promptfoo is the free default, Langfuse the independent pick. Five tools compared on price and CI.

**For most teams, the best replacement for OpenAI's hosted Evals is Promptfoo: it's free, open source, runs in your build checks, and is the tool OpenAI itself points to. One thing to know first: OpenAI [announced on March 9, 2026](https://openai.com/index/openai-to-acquire-promptfoo/) that it was buying Promptfoo, and Promptfoo's [README](https://github.com/promptfoo/promptfoo) now says it's part of OpenAI.** If you'd rather test models with a tool OpenAI doesn't own, pick Langfuse, which is open source with a hosted screen for the team. Braintrust and LangSmith are the managed products, and Arize suits teams already using its Phoenix tool. OpenAI's hosted Evals shut down on November 30, 2026.

**IN SHORT:** An eval is a repeatable test of an AI feature, made of a set of inputs, the answers you want, and a grader that scores the result. OpenAI's hosted version is gone, but your test cases are the part worth keeping, so start from whatever you exported. If you exported nothing, rebuild from the test cases in your code and from real user inputs you've logged.

This comparison is built on vendor documentation and public pricing as of December 13, 2026, with CI support at Langfuse, LangSmith and Arize rechecked on December 23. **lowob** hasn't moved a production test suite into each tool.

## Key facts

|  |  |
| --- | --- |
| Shutdown notice | June 3, 2026 |
| Read-only from | October 31, 2026 (per Langfuse's migration guide) |
| Shutdown date | November 30, 2026: Evals dashboard, API and graders |
| Same-day shutdowns | Agent Builder; prompt objects (`/v1/prompts`) |
| OpenAI's recommended path | Promptfoo, via an OpenAI cookbook guide |
| Fine-tuning knock-on | Self-serve fine-tuning API and tab removed December 15, 2026 |
| Cheapest paid hosted plan listed | Langfuse Core, $29 a month |
| Last checked | December 13, 2026 |

![Key numbers: June 3, 2026; October 31, 2026 (per Langfuse's migration guide); November 30, 2026: Evals dashboard, API and graders; Agent Builder; prompt objects (/v1/prompts)](https://lowob.com/assets/research/visuals/openai-evals-alternatives-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## What exactly shut down?

OpenAI's deprecations page lists the Evals dashboard, the Evals API and the graders used in eval workflows, all shut down on November 30, 2026 after notice on June 3. Agent Builder and reusable prompt objects went the same day. Graders used for reinforcement fine-tuning, a way of training a model on scored answers, ran on a separate timeline: OpenAI set December 15, 2026 for closing the self-serve fine-tuning API, its grader endpoints and the dashboard tab.

What you have now depends on how you exported. According to a user on OpenAI's developer forum, the dashboard's Export button gave a file of one finished run's results without the settings needed to run it again, while the API gave you everything. OpenAI's cookbook script turned supported evals into ready-to-run Promptfoo files, but it read from the same API, so it no longer works.

## What should a complete Evals export include?

Check what you saved against this list, which follows the order in Langfuse's guide. Anything that's missing has to be rebuilt by hand:

**Migration checklist**

- [ ] **Each eval's definition,** including `data_source_config` and `testing_criteria` (your graders).
- [ ] **Each run's settings:** `input_messages`, `model` and sampling parameters.
- [ ] **The test rows** from each run's source (uploaded file, inline content or output items), with duplicates removed.
- [ ] **Every file** you uploaded with the `evals` purpose, including data for evals that never ran.
- [ ] **A safe copy** in version control or object storage. Treat old run results as an archive.
- [ ] **Promptfoo files,** if you ran the cookbook export before November 30. Load those first. If not, rebuild from the test rows you have.
- [ ] **Map your graders** using the table below.
- [ ] **Run a fresh baseline** in the new tool before comparing anything to old scores.

## How do OpenAI graders map to the new tools?

Most graders have a direct equivalent. Langfuse publishes this mapping, and it's a fair guide whichever platform you're moving to:

| OpenAI grader | Equivalent |
| --- | --- |
| `string_check` | Code evaluator |
| `text_similarity` (fuzzy match) | Code evaluator using a fuzzy-match library |
| `text_similarity` (cosine) | Embedding similarity scorer |
| `text_similarity` (BLEU, ROUGE and similar) | Code evaluator calling an NLP library |
| `label_model` | LLM-as-a-judge with a categorical score |
| `score_model` | LLM-as-a-judge with a numeric score |
| `python` | Code evaluator |
| `multi` | Run-level or combined evaluator |

There are two gaps to plan for. Langfuse has no setting for a pass mark on each grader, so you work out pass rates for the whole run, and scores will drift slightly from OpenAI's. If a model does your grading, the guide to [LLM-as-a-judge](https://lowob.com/research/llm-as-a-judge-explained/) covers how to keep it honest.

## How do the five platforms compare?

|  | Promptfoo | Langfuse | Braintrust | LangSmith | Arize (Phoenix / AX) |
| --- | --- | --- | --- | --- | --- |
| **Type** | Open-source CLI and library; Enterprise cloud and on-prem | Open-source platform; cloud plans | Managed platform | Managed platform (LangChain) | Phoenix free to self-host (Elastic License 2.0), local-first; AX managed |
| **Dataset management** | Test cases in config files you version | Datasets with items, expected outputs, optional JSON schemas, CSV upload | Unlimited datasets, experiments and playgrounds on all plans | Dataset collection, annotation queues | AX: unlimited datasets, experiments, prompts |
| **LLM-as-judge** | Receives OpenAI's exported graders as runnable configs (supported types) | LLM-as-a-judge evaluators (categorical or numeric) | LLM-as-a-judge, autoevals and code scorers, counted as scores | Online and offline evals; tuned evaluators in beta | Online and offline evals; custom code evaluators not on Free or Pro |
| **CI hooks** | CI/CD on all tiers | [GitHub Action](https://langfuse.com/resources/engineering/migrate-from-openai-evals.md) that can fail the job when a score drops below its threshold | Runs evals in CI to catch regressions on every pull request | [Docs](https://docs.langchain.com/langsmith/cicd-pipeline-example) run offline evals before staging in a CI/CD pipeline | AX [docs](https://arize.com/docs/ax/improve/ci-cd-for-automated-experiments.md) cover failing a CI job on a score threshold |
| **Free tier** | Community: free, open source, self-host | Hobby: 50k units a month, 30-day data access | Starter: 1 GB data, 10k scores, 14-day retention | Developer: 1 seat, 5k traces a month | AX Free: 25k spans, 15-day retention |
| **Paid price** | Enterprise and on-prem: custom | Core $29, Pro $199, Enterprise $2,499 a month; $8 per 100k extra units | Pro $249 a month; Enterprise custom | Plus $39 per seat a month; Enterprise custom | AX Pro $50 a month; Enterprise custom |
| **Self-host** | Yes, free | Yes: MIT open source, core features free; Enterprise custom | Enterprise only | Enterprise only | Phoenix yes; AX Enterprise |
| **lowob score** | 5/5 | 5/5 | 3/5 | 3/5 | 4/5 |

**How the scoring works (5 points):** each tool gets one point each for (1) a clean way in for OpenAI eval data and graders, (2) model-graded and code scorers, (3) build-check (CI) support documented in the vendor pages read, (4) a usable free or low-cost tier, and (5) a self-host or open-source option below enterprise pricing. Promptfoo and Langfuse both get all five. Promptfoo's first point rests on OpenAI's export, so it only helps if you ran that before November 30, and the score doesn't mark it down for belonging to OpenAI. **lowob** still puts Promptfoo first for most teams, since it's free, lives in your repo and loads those exported files directly. Braintrust and LangSmith each lose the way-in and self-host points. Arize only loses the way-in point, because Phoenix is free to self-host, though its Elastic License 2.0 isn't an open source license. For the wider field, see the comparison of [LLM observability and evaluation platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

## Worked example: a 3-person team's monthly bill (illustrative)

These numbers are illustrative. Picture a team running 300 test cases nightly, which is about 9,000 eval rows a month, plus light tracing.

| Option | What they'd pay | Why |
| --- | --- | --- |
| Promptfoo Community | $0 plus model costs | Runs in CI, results in the repo |
| Langfuse Core | $29 a month | Hobby allows only 2 users; Core has no user cap |
| Braintrust Starter | $0 | Under 10k scores if each row gets one score |
| LangSmith Plus | $117 a month | 3 seats at $39 |
| Arize AX Free | $0 | 25k spans covers it if tracing stays light; Pro is $50 a month after that |

If a model does the grading, you also pay for its calls, whichever platform you pick. At about [$0.006 a call on Claude Sonnet 5.5](https://lowob.com/research/llm-as-a-judge-cost-and-validation/), 9,000 graded rows add roughly $54 a month, which is more than every plan in this table except LangSmith Plus. So at this size, decide what a model needs to grade before you worry about the platform fee, and use code checks wherever an exact answer will do.

## Which should you pick by team size?

- **Solo developer or a team under 5:** go with Promptfoo. It's free, it lives in your repo, and any cookbook exports you made before November 30 load there directly.
- **5 to 20 people, product and engineering both reviewing results:** Langfuse Core or Pro for a shared UI, or Braintrust Pro from $249 a month with unlimited users.
- **Already on LangChain or LangGraph:** LangSmith, priced per seat.
- **Already tracing with Phoenix:** stay in the Arize family and add datasets and experiments there.
- **Enterprise with data residency rules:** any of the five works on a self-hosted or on-prem plan, and Promptfoo and Langfuse are the cheapest to start self-hosting.
- **Comparing OpenAI with other model vendors, and want an independent referee:** look at Langfuse or Braintrust, since neither belongs to a model maker. Langfuse is owned by ClickHouse, a database company. Arize isn't owned by a model maker either, since [Dynatrace bought it](https://lowob.com/research/ai-deal-log-2026/) in October 2026.

If you're not sure what you're testing in the first place, start with [what AI evals are](https://lowob.com/research/what-are-ai-evals/) before you buy anything.

## How to test it

1. Take one real eval suite you exported before the shutdown.
2. Import it into each tool and time how long until the first run completes.
3. Rebuild one `score_model` grader as LLM-as-a-judge and compare scores to the exported OpenAI run.
4. Wire one tool into a pull-request check and see whether a deliberately broken prompt fails the build.

## What lowob would do

1. Today, gather every export you saved from the Evals API and note anything that's missing.
2. Commit the export to your repo, including uploaded files.
3. If you ran the OpenAI cookbook export before November 30, load those Promptfoo configs.
4. Rebuild your three most important graders in your chosen tool and run a fresh baseline.
5. Add one eval as a required check on pull requests this week.
6. Keep prompts in your application code, since `/v1/prompts` prompt objects shut down the same day.

## Common questions

### When did OpenAI Evals shut down?

November 30, 2026. OpenAI announced it on June 3, 2026, and existing evals became read-only on October 31, 2026, according to Langfuse's migration guide. The dashboard, API and graders for eval workflows all went.

### What does OpenAI recommend instead of Evals?

Promptfoo. OpenAI announced on March 9, 2026 that it was acquiring it, and Promptfoo's [README](https://github.com/promptfoo/promptfoo), read December 23, 2026, says it's now part of OpenAI, though neither company has given a completion date. OpenAI says it will keep building the open-source project. Its deprecations page links to a cookbook guide for moving over, but the export script in that guide read from the Evals API, which shut down on November 30, 2026.

### Can I still export my OpenAI evals?

No. The Evals API shut down on November 30, 2026, and the dashboard went with it, so you'll need to work from files you saved before then or rebuild from the test cases in your code and logged user inputs.

### What is the best free OpenAI Evals alternative?

Promptfoo's Community edition is free, open source and able to run on every code change, though its README says it's now part of OpenAI. If you want independence or a hosted screen, Langfuse's free Hobby plan includes 50,000 units a month for up to 2 users.

### Which eval platform suits a large team?

Go with Braintrust if you want a managed product with unlimited users at a flat $249 a month, LangSmith if you're happy to pay $39 a seat with no seat limit, or Langfuse if you want open-source roots and three years of data access on Pro. All three offer enterprise self-hosting.

### Will my scores match after migrating?

Not exactly. Langfuse's guide warns that scores will differ slightly from exported OpenAI results, and per-grader pass thresholds need to be rebuilt as run-level logic, so rerun a fresh baseline before you compare.

### Do these tools support LLM-as-a-judge?

Mostly, yes. Langfuse maps OpenAI's label_model and score_model graders to its LLM-as-a-judge evaluators, and Braintrust counts LLM-as-a-judge scores against its plan allowance. LangSmith and Arize list online and offline evals, so check their docs for the judge setup you need.

### Does the OpenAI Evals shutdown affect fine-tuning?

Yes, if you used graders for reinforcement fine-tuning, which followed a separate date. OpenAI's deprecations page set December 15, 2026 for closing the self-serve fine-tuning API, its grader endpoints and the dashboard tab.

In this series · LLM observability

- [What Is LLM Observability?](https://lowob.com/research/what-is-llm-observability/) Definition hub
- [What Are Traces and Spans in LLM Applications?](https://lowob.com/research/what-are-traces-and-spans-in-llm-apps/) Concepts
- [LLM Observability vs Application Monitoring](https://lowob.com/research/llm-observability-vs-apm/) Comparison with APM
- [LLM Observability Tools](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) Tools ranked
- [LLM Observability Pricing Compared (November 2026)](https://lowob.com/research/llm-observability-pricing-compared/) Pricing
- [Langfuse vs LangSmith for 2027: Pricing, Self-Hosting, Evals and a Verdict](https://lowob.com/research/langfuse-vs-langsmith/) Head-to-head
- [OpenTelemetry GenAI Semantic Conventions](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/) Standard reference

## Next move

Pick your three most important tests and get them running in one new tool this week. Read [LLM-as-a-judge explained](https://lowob.com/research/llm-as-a-judge-explained/) before you rebuild any check that a model grades. If you want help wiring tests into your build, [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) starts with an audit from $1,000, after a free one-hour call.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [OpenAI API: Deprecations](https://developers.openai.com/api/docs/deprecations.md)
- [OpenAI Developer Community: Evals will be shut down on November 30th, 2026](https://community.openai.com/t/deprecation-notice-evals-will-be-shut-down-on-november-30th-2026/1385537)
- [Langfuse: Migrate from OpenAI Evals](https://langfuse.com/resources/engineering/migrate-from-openai-evals.md)
- [OpenAI: OpenAI to acquire Promptfoo, March 9, 2026](https://openai.com/index/openai-to-acquire-promptfoo/)
- [Langfuse pricing](https://langfuse.com/pricing)
- [Promptfoo pricing](https://www.promptfoo.dev/pricing/)
- [Langfuse self-host pricing](https://langfuse.com/pricing-self-host)
- [Braintrust pricing](https://www.braintrust.dev/pricing)
- [Braintrust docs: Run evaluations](https://docs.braintrust.dev/evaluate/run-evaluations.md)
- [LangSmith pricing (LangChain)](https://www.langchain.com/pricing)
- [Arize pricing (Phoenix and AX)](https://arize.com/pricing/)
- [LangSmith docs: example CI/CD pipeline](https://docs.langchain.com/langsmith/cicd-pipeline-example)
- [Arize AX docs: CI/CD for automated experiments](https://arize.com/docs/ax/improve/ci-cd-for-automated-experiments.md)

Pricing and shutdown dates last checked December 13, 2026. CI support at Langfuse, LangSmith and Arize checked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). OpenAI Evals Alternatives: 5 Eval Platforms to Move To. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/openai-evals-alternatives/](https://lowob.com/research/openai-evals-alternatives/)

BibTeX

```
@online{lowob2026openaievalsalternatives,
  author  = {{lowob RESEARCH}},
  title   = {OpenAI Evals Alternatives: 5 Eval Platforms to Move To},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/openai-evals-alternatives/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Updated Promptfoo's ownership, corrected Phoenix's license and priced the Arize example on its free plan.
- December 23, 2026: Corrected the CI row and the scores for Langfuse, LangSmith and Arize, which all document running evals in a build, and added Arize's new owner.
- Nov 29, 2026: First published.
