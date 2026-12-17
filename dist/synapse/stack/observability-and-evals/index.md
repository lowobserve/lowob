# The Best LLM Observability and Eval Tools for 2027

Source: https://lowob.com/synapse/stack/observability-and-evals/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: Compare 17 LLM observability and eval tools for 2027, including Langfuse and Braintrust. Covers tracing versus evals, who owns what now and a first-week test.

**17 tools compared.** **lowob** picks: Langfuse (top pick and best value); Braintrust (pick for eval-heavy teams).

## lowob picks

* [**Langfuse**](https://lowob.com/synapse/tools/langfuse/) (top pick and best value). Tracing, prompts and evals with an MIT-licensed core you can self-host; Core is $29 a month with unlimited users. [Read the review](https://lowob.com/synapse/tools/langfuse/).
* [**Braintrust**](https://lowob.com/synapse/tools/braintrust/) (pick for eval-heavy teams). Built around scored tasks and comparisons; Pro is $249 a month with unlimited users. [Read the review](https://lowob.com/synapse/tools/braintrust/).
* Also reviewed: [**LangSmith**](https://lowob.com/synapse/tools/langsmith/) for teams on LangChain or LangGraph, priced per seat, and [**Arize AX**](https://lowob.com/synapse/tools/arize-ax/), owned by Dynatrace, with unlimited users on its Free and Pro plans.

## How to choose

* Tracing and evals are separate jobs. Langfuse, Laminar and AgentOps show what happened in a run, and Braintrust, DeepEval and Ragas score whether the output was any good.
* Check who owns the tool now. Langfuse belongs to ClickHouse, Arize to Dynatrace, W&B Weave to CoreWeave and OpenLLMetry to ServiceNow. Helicone went to Mintlify in March 2026 and into maintenance mode, then was sold on to Experiential Labs on December 6, 2026 (reported), so leave it out of new builds.
* If you already pay for monitoring, the add-on may be enough. Datadog LLM Observability keeps traces beside the rest of your monitoring, and Splunk Agent Observability suits Splunk and Cisco customers.
* The task set matters more than the dashboard. Write scored tasks as files in your own repository so they travel with you whichever tool runs them.

**What to check:** Within a week, trace one real workflow and score ten tasks with known right answers, then export both to confirm the data leaves in a form you can reuse.

**Who can skip it:** A team still prototyping, with no users on the AI feature, can log to a file and wait.

**Read next:** [OpenTelemetry GenAI semantic conventions explained](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/): the standard span and attribute names for model, agent and tool calls.

## All 17 observability and evals tools

| Tool | What it is | Best for |
| --- | --- | --- |
| **[Langfuse](https://lowob.com/synapse/tools/langfuse/)** Changed hands: ClickHouse (2026) Free tier, Open source [langfuse.com](https://langfuse.com) | Open-source tracing, prompts and evals | Open-source tracing, prompt management and evaluations. Now owned by ClickHouse; still open source. |
| **[LangSmith](https://lowob.com/synapse/tools/langsmith/)** Free tier [smith.langchain.com](https://smith.langchain.com) | Tracing and evals from LangChain | Tracing and evaluating LangChain and LangGraph apps. Works with other frameworks too. |
| **[Braintrust](https://lowob.com/synapse/tools/braintrust/)** Free tier [braintrust.dev](https://braintrust.dev) | Evals, logging and prompt playground | Running evaluations on scored tasks and comparing prompts and models. Strong evaluation workflow. |
| **[Arize AX](https://lowob.com/synapse/tools/arize-ax/)** Changed hands: Dynatrace (closed Oct 2026) Free tier [arize.com](https://arize.com) | Enterprise LLM observability | Enterprise LLM and ML observability. Now part of Dynatrace. |
| **Arize Phoenix** Changed hands: Dynatrace (closed Oct 2026) Source-available [phoenix.arize.com](https://phoenix.arize.com) | Self-hosted tracing and evals | Tracing and evaluations you can run yourself, under the Elastic License 2.0. Now part of Dynatrace. |
| **W&B Weave** Changed hands: CoreWeave (2025) Free tier [wandb.ai/site/weave](https://wandb.ai/site/weave) | LLM tracing and evals | Teams already on Weights & Biases. Owned by CoreWeave. |
| **[Helicone](https://lowob.com/synapse/tools/helicone/)** Changed hands: Mintlify (Mar 2026), then Experiential Labs (Dec 2026, reported) Free tier, Open source [helicone.ai](https://helicone.ai) | Request logging, now in maintenance mode | Simple request logging. In maintenance mode since Mintlify bought it, and sold on to Experiential Labs on December 6, 2026 (reported), so avoid for new builds. |
| **OpenLLMetry** Changed hands: ServiceNow (2026) Open source [traceloop.com](https://traceloop.com) | OpenTelemetry for LLMs, from Traceloop | Sending LLM traces through OpenTelemetry to any backend. Now owned by ServiceNow; still open source. |
| **Datadog LLM Observability** Sales-led [datadoghq.com](https://datadoghq.com) | LLM traces inside Datadog | Teams already on Datadog. Traces sit beside the rest of your monitoring. |
| **Splunk Agent Observability (formerly Galileo)** Free tier [splunk.com/en_us/products/agent-observability.html](https://www.splunk.com/en_us/products/agent-observability.html) | Agent evaluation, guardrails and observability, formerly Galileo; now a Splunk product under Cisco | Teams running agents in production, especially Splunk and Cisco customers. Buying now goes through Splunk. |
| **Opik** Free tier, Open source [comet.com/site/products/opik](https://comet.com/site/products/opik) | Open-source tracing and evals (Comet) | Open-source tracing and evaluations. From Comet. |
| **DeepEval** Open source [deepeval.com](https://deepeval.com) | Pytest-style LLM evals | Writing LLM tests like unit tests. Open source. |
| **Ragas** Open source [ragas.io](https://ragas.io) | Retrieval evaluation metrics | Measuring retrieval and answer quality. Open source. |
| **Promptfoo** Open source [promptfoo.dev](https://promptfoo.dev) | Prompt tests and red-teaming | Testing prompts and red-teaming in CI. Open source. |
| **Laminar** Free tier, Open source [lmnr.ai](https://lmnr.ai) | Open-source agent observability | Open-source agent tracing. Agent-focused. |
| **AgentOps** Free tier [agentops.ai](https://agentops.ai) | Session replays for agents | Replaying and debugging agent sessions. Developer-friendly. |
| **Patronus AI** Sales-led [patronus.ai](https://patronus.ai) | Research lab building simulated environments and training data to test and improve AI agents | Model builders and labs that need failure analysis and training environments. Less suited to teams wanting an off-the-shelf evaluation dashboard. |

* [**Langfuse vs Braintrust vs Arize AX**](https://lowob.com/synapse/compare/langfuse-vs-braintrust-vs-arize-ax/): Langfuse for most teams (cheapest at volume, MIT self-hosting); Braintrust when scored experiments are the daily work; Arize AX only at low volume or via Phoenix.

## More of the 2027 stack

Also in run and govern: [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/), [AI security, identity and governance](https://lowob.com/synapse/stack/ai-security-identity-and-governance/), [billing, pricing and payments](https://lowob.com/synapse/stack/billing-pricing-and-payments/). Or answer ten questions in the [stack builder](https://lowob.com/synapse/builder/).

Related research: [A golden dataset for a support agent: 25 scored tasks](https://lowob.com/research/golden-dataset-for-a-support-agent/), [Five LLM-as-a-judge prompts that hold up, with validation](https://lowob.com/research/llm-as-a-judge-prompts-that-hold-up/), [LLM observability for a three-person team: setup and cost](https://lowob.com/research/llm-observability-for-a-three-person-team/).

Every pick here also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=LLM%20Observability%20and%20Eval%20Tools&source=synapse-directory). Reviews are editorial. Prices are checked on the vendor's own page and dated.

If a customer has asked for an AIBOM, start with the [AI BOM generator](https://lowob.com/research/ai-bom-generator/). [More free tools](https://lowob.com/tools/).

## Common questions

**Where should I start with LLM observability and evals?** Write ten tasks with known good answers before picking a tool. Then run them in Langfuse, the top pick, or in Braintrust if comparing prompts and models on scored tasks is the main job.

**Which observability and evals tools have a free tier?** Langfuse, LangSmith, Braintrust, W&B Weave, Helicone, Splunk Agent Observability, Opik, Laminar, AgentOps.

**Which observability and evals tools are open source?** Langfuse, Helicone, OpenLLMetry, Opik, DeepEval, Ragas, Promptfoo, Laminar.

**How does lowob choose its picks?** Every pick needs a named owner, full export in an open format, respect for your permissions, a log of what it did, support for open standards such as MCP, and a cost you can cap. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want help choosing and connecting these? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=stack-observability-and-evals). It starts with a free one-hour consultation.

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser.

[Build my stack →](https://lowob.com/synapse/stack/)

[The 2027 stack](https://lowob.com/synapse/stack/)

## Content List

1. [lowob picks](#our-picks)
2. [How to choose](#how-to-choose)
3. [All tools](#all-tools)
4. [More of the stack](#related)
5. [Common questions](#common-questions)
