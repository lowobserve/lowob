# The Best LLM Observability and Eval Tools for 2027

Source: https://lowob.com/synapse/stack/observability-and-evals/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: Langfuse ($29 a month, unlimited users) is the top pick and Braintrust suits eval-heavy teams. 17 tools compared, with owners and costs at two sizes.

Langfuse is the top pick and the best value for tracing and evals, with a free plan and Core at $29 a month for unlimited users. If your team spends most of its time on evals, go with Braintrust, which has a free plan and Pro at $249 a month. Prices were checked in December 2026.

**17 tools compared.** **lowob** picks: Langfuse (top pick and best value) and Braintrust (pick for eval-heavy teams).

## lowob picks

- [**Langfuse**](https://lowob.com/synapse/tools/langfuse/) (top pick and best value). You get tracing, prompts and evals with an MIT-licensed core you can self-host, and Core is $29 a month with unlimited users. [Read the review](https://lowob.com/synapse/tools/langfuse/).
- [**Braintrust**](https://lowob.com/synapse/tools/braintrust/) (pick for eval-heavy teams). It's built around scored tasks and comparisons, and Pro is $249 a month with unlimited users. [Read the review](https://lowob.com/synapse/tools/braintrust/).
- Also reviewed: [**LangSmith**](https://lowob.com/synapse/tools/langsmith/) for teams on LangChain or LangGraph, priced per seat, and [**Arize AX**](https://lowob.com/synapse/tools/arize-ax/), owned by Dynatrace, with unlimited users on its Free and Pro plans.

## How to choose

- Tracing and evals are separate jobs. Langfuse, Laminar and AgentOps show you what happened in a run, while Braintrust, DeepEval and Ragas score whether the output was any good.
- Check who owns the tool now. Langfuse belongs to ClickHouse, Arize to Dynatrace, W&B Weave to CoreWeave and OpenLLMetry to ServiceNow. OpenAI announced a deal to buy Promptfoo in March 2026, and Promptfoo's README now says it's part of OpenAI, though the **lowob** [AI deal log](https://lowob.com/research/ai-deal-log-2026/) hasn't found a closing date. Helicone went to Mintlify in March 2026 and into maintenance mode, and its pricing page now says it's part of Experiential Labs, a sale reported on December 6, 2026, so leave it out of new builds.
- If you already pay for monitoring, the add-on may be enough. Datadog LLM Observability keeps traces beside the rest of your monitoring, and Splunk Agent Observability suits Splunk and Cisco customers.
- The task set matters more than the dashboard. Write your scored tasks as files in your own repository, so they travel with you whichever tool runs them.

**What to check:** Within a week, trace one real workflow and score ten tasks with known right answers, then export both to make sure the data leaves in a form you can reuse.

**Who can skip it:** If your team is still prototyping and nobody is using the AI feature yet, you can log to a file and wait.

**Which one is cheaper depends on how much you score:** A three-person team with 20,000 agent runs a month, scoring 10% of them, pays nothing on Braintrust's free plan, which keeps 14 days of history, or $37 on Langfuse Core, which keeps 90. [LangSmith comes to $167](https://lowob.com/research/llm-observability-for-a-three-person-team/) for the same work. At 1 million traces a month with 10% scored, Braintrust is about $369 and Langfuse about $803, but if you score every trace it flips, to about $1,719 and $861. The two [cross at roughly 40% scored](https://lowob.com/synapse/compare/langfuse-vs-braintrust-vs-arize-ax/), so if you only plan to sample, price Braintrust before you go with the top pick.

**Read next:** [OpenTelemetry GenAI semantic conventions explained](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/): the standard span and attribute names for model, agent and tool calls.

## All 17 observability and evals tools

| Tool | What it is | Best for |
| --- | --- | --- |
| **[Langfuse](https://lowob.com/synapse/tools/langfuse/)** Changed hands: ClickHouse (2026)  Free tier, Open source  [langfuse.com](https://langfuse.com) | Open-source tracing, prompts and evals | Open-source tracing, prompt management and evaluations. Now owned by ClickHouse; still open source. |
| **[LangSmith](https://lowob.com/synapse/tools/langsmith/)** Free tier  [smith.langchain.com](https://smith.langchain.com) | Tracing and evals from LangChain | Tracing and evaluating LangChain and LangGraph apps. Works with other frameworks too. |
| **[Braintrust](https://lowob.com/synapse/tools/braintrust/)** Free tier  [braintrust.dev](https://braintrust.dev) | Evals, logging and prompt playground | Running evaluations on scored tasks and comparing prompts and models. Strong evaluation workflow. |
| **[Arize AX](https://lowob.com/synapse/tools/arize-ax/)** Changed hands: Dynatrace (closed Oct 2026)  Free tier  [arize.com](https://arize.com) | Enterprise LLM observability | Enterprise LLM and ML observability. Now part of Dynatrace. |
| **Arize Phoenix** Changed hands: Dynatrace (closed Oct 2026)  Source-available  [phoenix.arize.com](https://phoenix.arize.com) | Self-hosted tracing and evals | Tracing and evaluations you can run yourself, under the Elastic License 2.0. Now part of Dynatrace. |
| **W&B Weave** Changed hands: CoreWeave (2025)  Free tier  [wandb.ai/site/weave](https://wandb.ai/site/weave) | LLM tracing and evals | Teams already on Weights & Biases. Owned by CoreWeave. |
| **[Helicone](https://lowob.com/synapse/tools/helicone/)** Changed hands: Mintlify (Mar 2026), then Experiential Labs (Dec 2026, reported)  Free tier, Open source  [helicone.ai](https://helicone.ai) | Request logging, now in maintenance mode | Simple request logging. In maintenance mode since Mintlify bought it, and sold on to Experiential Labs on December 6, 2026 (reported), so avoid for new builds. |
| **OpenLLMetry** Changed hands: ServiceNow (2026)  Open source  [traceloop.com](https://traceloop.com) | OpenTelemetry for LLMs, from Traceloop | Sending LLM traces through OpenTelemetry to any backend. Now owned by ServiceNow; still open source. |
| **Datadog LLM Observability** Sales-led  [datadoghq.com](https://datadoghq.com) | LLM traces inside Datadog | Teams already on Datadog. Traces sit beside the rest of your monitoring. |
| **Splunk Agent Observability (formerly Galileo)** Free tier  [splunk.com/en_us/products/agent-observability.html](https://www.splunk.com/en_us/products/agent-observability.html) | Agent evaluation, guardrails and observability, formerly Galileo; now a Splunk product under Cisco | Teams running agents in production, especially Splunk and Cisco customers. Buying now goes through Splunk. |
| **Opik** Free tier, Open source  [comet.com/site/products/opik](https://comet.com/site/products/opik) | Open-source tracing and evals (Comet) | Open-source tracing and evaluations. From Comet. |
| **DeepEval** Open source  [deepeval.com](https://deepeval.com) | Pytest-style LLM evals | Writing LLM tests like unit tests. Open source. |
| **Ragas** Open source  [ragas.io](https://ragas.io) | Retrieval evaluation metrics | Measuring retrieval and answer quality. Open source. |
| **Promptfoo** Open source  [promptfoo.dev](https://promptfoo.dev) | Prompt tests and red-teaming | Testing prompts and red-teaming in CI. Open source. OpenAI announced a deal to buy it in March 2026, and its README now says it's part of OpenAI. |
| **Laminar** Free tier, Open source  [lmnr.ai](https://lmnr.ai) | Open-source agent observability | Open-source agent tracing. Agent-focused. |
| **AgentOps** Free tier  [agentops.ai](https://agentops.ai) | Session replays for agents | Replaying and debugging agent sessions. Developer-friendly. |
| **Patronus AI** Sales-led  [patronus.ai](https://patronus.ai) | Research lab building simulated environments and training data to test and improve AI agents | Model builders and labs that need failure analysis and training environments. Less suited to teams wanting an off-the-shelf evaluation dashboard. |

- [**Langfuse vs Braintrust vs Arize AX**](https://lowob.com/synapse/compare/langfuse-vs-braintrust-vs-arize-ax/): Go with Langfuse for most teams (cheapest when every trace is scored, MIT self-hosting) and Braintrust when scored experiments are the daily work. Arize AX only makes sense at low volume or via Phoenix.

## More of the 2027 stack

Also in run and govern: [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/), [AI security, identity and governance](https://lowob.com/synapse/stack/ai-security-identity-and-governance/), [billing, pricing and payments](https://lowob.com/synapse/stack/billing-pricing-and-payments/). Or answer ten questions in the [stack builder](https://lowob.com/synapse/builder/).

Related research: [A golden dataset for a support agent: 25 scored tasks](https://lowob.com/research/golden-dataset-for-a-support-agent/), [Five LLM-as-a-judge prompts that hold up, with validation](https://lowob.com/research/llm-as-a-judge-prompts-that-hold-up/), [LLM observability for a three-person team: setup and cost](https://lowob.com/research/llm-observability-for-a-three-person-team/).

Every pick here also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20LLM%20Observability%20and%20Eval%20Tools). Reviews are editorial. Prices are checked on the vendor's own page and dated.

If a customer has asked for an AIBOM, start with the [AI BOM generator](https://lowob.com/research/ai-bom-generator/). [More free tools](https://lowob.com/tools/).

## Common questions

**Where should I start with LLM observability and evals?** Before picking a tool, write ten tasks with known good answers. Then run them in Langfuse, the top pick, or in Braintrust if your main job is comparing prompts and models on scored tasks.

**Which observability and evals tools have a free tier?** Langfuse, LangSmith, Braintrust, Arize AX, W&B Weave, Helicone, Splunk Agent Observability, Opik, Laminar and AgentOps all have a free tier.

**Which observability and evals tools are open source?** For open source, there's Langfuse, Helicone, OpenLLMetry, Opik, DeepEval, Ragas, Promptfoo and Laminar. Arize Phoenix is free to self-host too, but its Elastic License 2.0 isn't an open source license.

**How does lowob choose its picks?** For a tracing or eval tool, **lowob** looks for a named owner, full export in an open format, respect for your permissions, a log of what it did, support for open standards such as MCP, and a cost you can cap. Langfuse and Braintrust both charge for usage past the plan, so work out what a busy month would cost before you rely on that last one. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want help choosing and connecting these? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=stack-observability-and-evals). It starts with a free one-hour consultation.

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
