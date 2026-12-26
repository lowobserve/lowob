# What Is LLM Observability?

Source: https://lowob.com/research/what-is-llm-observability/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-05-31
Updated: 2026-12-24
Function: Strategy

> Summary: LLM observability is recording what an AI application did on each run: prompts, outputs, tool calls, tokens, cost and quality scores, so teams can debug it.

LLM observability is the practice of recording what an AI application did on every run, including the prompts, model responses, tool and retrieval steps, tokens, cost, latency and quality scores, so a team can see why it behaved as it did. Ordinary monitoring tells you a service is up, while observability for LLMs helps you work out whether the answer was right, what it cost and which step went wrong.

What it costs varies a lot by tool. At 600,000 agent runs a month, the same workload lists at $174 on Pydantic Logfire Team and $4,816 on Arize AX Pro, so price yours before you pick. The [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) prices six tools at three volumes.

## What LLM observability means

Langfuse defines observability as the ability to monitor and understand the internal states of an LLM application. What makes this different from conventional software is that outputs vary. A test can confirm that a function returns the right number, but it can't confirm in advance that an agent's follow-up email is accurate. Observability replaces some of that certainty with evidence gathered from real runs.

It has three layers.

| Layer | What it records | Question it answers |
| --- | --- | --- |
| Traces | Each run as a tree of steps: model calls, retrievals, tool calls, sub-agents | What happened, in what order? |
| Metrics | Tokens, cost, latency and error rates per model, agent or task | What did it cost and how fast was it? |
| Evaluations | Scores on outputs from automated judges, reviewers or users | Was the output any good? |

## How it works

**Traces.** Instrumentation wraps each step of a run. OpenTelemetry's GenAI conventions, now maintained in their own repository, name an inference span after the operation and model, for example "chat gpt-4". They require the operation name and provider, and recommend recording input and output token counts. Agent runs appear as invoke_agent spans and tool calls as execute_tool spans, so a multi-step agent becomes a readable tree.

**Content capture.** The conventions keep prompts and completions out of span attributes and make content capture opt-in. That matters if you're on a commercial team, because a trace of a sales agent may contain client names, pricing and email text. So before you turn capture on, decide what you'll keep, for how long and who can read it.

**Evaluations.** Langfuse lists model-based evaluations, user feedback and manual labeling as the main methods. The model-based approach, often called LLM-as-a-judge, was studied by Zheng and colleagues in 2023. Strong judges matched human preferences over 80% of the time, about the level at which humans agree with each other. The same paper documents position, verbosity and self-enhancement biases, so automated scores need periodic checks against human review.

**Security.** The UK NCSC recommends logging LLM inputs and outputs and tool or API calls in enough detail to spot suspicious activity. The same trace that helps an engineer debug can help a security team investigate a prompt injection.

> A trace tells you what the agent did, but you need a decision record to tell you why the business let it.

## What to evaluate before choosing a tool

The category includes open-source tools such as Langfuse, vendor platforms from model and framework providers, and LLM features added to existing application monitoring suites. If you're buying for a business, the differences that matter are rarely the dashboards.

| Question | Why it matters |
| --- | --- |
| Does it accept OpenTelemetry data? | Avoids rewriting instrumentation if you change vendor |
| Can it trace agents and tools as well as model calls? | Errors can start in retrieval or tool steps as well as the model |
| How is prompt and output content stored and redacted? | Traces may hold client and personal data |
| Can it be self-hosted or kept in-region? | Matters for regulated firms and data residency |
| Does it support human review queues and scores? | Links evaluation to the approval gate |
| Can cost be split by agent, task and team? | Spend caps need per-agent numbers |

Your observability tool shouldn't be the only place your decision history lives. In **lowob**'s model it sits alongside the context layer, which means you can rent the tool but keep decisions, approvals and outcomes in a record the business owns, so changing tools doesn't erase the history.

[**LLM observability cost calculator** Price six observability tools on your own agent workload before you choose one.](https://lowob.com/research/llm-observability-cost-calculator/)

## What lowob would do

- **Trace every step.** Model calls alone miss errors that start in retrieval and tool steps.
- **Treat content as sensitive.** Decide which prompts and outputs you'll keep before you switch capture on.
- **Check the judges.** Automated scores are useful but biased, so check a sample against human review.
- **Prefer open formats.** OpenTelemetry support keeps the traces portable as tools change.

## Common questions

### What is LLM observability?

It's recording what an AI application did on each run, including prompts, outputs, tool calls, tokens, cost, latency and quality scores, so teams can debug and improve it.

### What is the difference between LLM monitoring and LLM observability?

Monitoring tracks known measures such as uptime, latency and cost, and observability adds traces and evaluations that let you explain why a particular output was wrong.

### What is LLM-as-a-judge?

It's using a language model to score another model's outputs. It agrees with human preferences often, but it has known biases and should be checked against human review.

### Does OpenTelemetry support LLMs?

Yes. It has GenAI semantic conventions for model calls, tools and agents, though they remain at Development status and may change between releases.

## Sources and notes

- [Langfuse, LLM observability FAQ](https://langfuse.com/faq/all/llm-observability.md), vendor documentation. Open-source vendor; definitions reflect its product.
- [Dash0, OpenTelemetry GenAI semantic conventions explained](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained), updated September 15, 2026. Vendor explainer of the OpenTelemetry specification.
- [Zheng et al., Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685), arXiv, June 2023. Academic study; agreement figures are for chat preference tasks.
- [UK National Cyber Security Centre, Prompt injection is not SQL injection (it may be worse)](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection), December 8, 2025. Government guidance on logging LLM inputs, outputs and tool calls.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is LLM Observability?. **lowob**. Published May 31, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-llm-observability/](https://lowob.com/research/what-is-llm-observability/)

BibTeX

```
@online{lowob2026whatisllmobservability,
  author  = {{lowob RESEARCH}},
  title   = {What Is LLM Observability?},
  organization = {lowob},
  date    = {2026-05-31},
  urldate = {2026-05-31},
  url     = {https://lowob.com/research/what-is-llm-observability/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the price range from lowob's cost benchmark.
- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- May 31, 2026: First published.

## Next move

Pick one live AI workflow and ask for the trace of its last bad output. If nobody can produce it within an hour, instrument that workflow before adding another.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
