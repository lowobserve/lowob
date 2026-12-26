# LLM Observability vs Application Monitoring

Source: https://lowob.com/research/llm-observability-vs-apm/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-21
Updated: 2026-12-23
Function: Strategy

> Summary: Application monitoring tells you whether a service is up and fast. LLM observability tells you whether its answers and actions were right, and what they cost.

Application performance monitoring (APM) tells you whether a service is available, fast and free of errors. LLM observability tells you what a model or agent was given, what it did, what it cost and whether the result was any good. A model call can return in under a second with a success code and still be wrong, which means APM alone can't see the failures that matter most in AI systems.

The Build Order, end to end.

For list prices on the same agent workload across six tools, see the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/).

## What each one measures

APM grew up around web services, and its core question is whether requests are being served well. Google's Site Reliability Engineering book puts it simply: "If you can only measure four metrics of your user-facing system, focus on these four." Latency is the time it takes to serve a request, traffic is the demand on the system, errors are failed requests and saturation is how full the service is. Traces show where the time goes across services.

LLM observability starts from the same plumbing and adds a different question, which is whether the output was right and why the system produced it. That takes data APM tools weren't built to hold: the prompt and system instructions, the documents retrieved, each tool call and its result, token counts, model version, and a quality score attached afterwards.

|  | Application monitoring (APM) | LLM observability |
| --- | --- | --- |
| Core question | Is the service up and fast? | Was the answer or action right, and at what cost? |
| Unit of analysis | Request, endpoint, host | Prompt, model call, agent run, tool call |
| Main signals | Latency, traffic, errors, saturation | Tokens, cost, retrieved context, tool calls, quality scores |
| Definition of failure | Error code, timeout, resource limit | Wrong, ungrounded or unsafe output, often with a success code |
| Who reads it | Engineering and SRE | Engineering, plus the owners of the business process |
| Typical content stored | Metadata and logs | Metadata, plus prompts and outputs if opted in |
| Standard | OpenTelemetry traces, metrics, logs | OpenTelemetry GenAI conventions, at Development stability |

## Where the two overlap

The good news for a mid-size firm is that the plumbing is converging. OpenTelemetry, the open standard for traces, metrics and logs, now defines generative AI conventions that cover inference spans named after the operation and model, an `invoke_agent` span for an agent run, and an `execute_tool` span for each tool call. Standard attributes include input and output token counts. Metrics for tokens and duration sit alongside your ordinary service metrics, and you can price the tokens to get cost per run.

There are two cautions. The GenAI conventions are still at Development stability. They moved to their own repository in June 2026, and the first release there, v0.1.0 in November, came with 20 breaking changes, including new names for the token and duration metrics. So pin the instrumentation version you use, and work through the [migration checklist](https://lowob.com/research/opentelemetry-genai-migration-checklist/) before you upgrade. Content is also opt-in, and the conventions mark prompts and outputs that way because they often hold personal data. Many teams capture full content in testing and metadata only in production, or redact before data leaves their systems.

## What APM cannot see

A support agent that answers a refund question from an out-of-date policy will show normal latency and no errors, and so will a sales assistant that drafts an email quoting the wrong price. Neither is a service failure, since both are failures of judgment, and catching them takes evaluation on top of telemetry, such as sampled human review, rule checks and model-graded scoring. Zheng and colleagues found GPT-4 as a judge agreed with human preferences over 80% of the time, about the rate humans agree with each other. They also documented position, verbosity and self-enhancement biases, so model graders need human spot checks.

## Which to choose

Most firms already run some APM, so what you're deciding is how far to extend it.

| Situation | What to use |
| --- | --- |
| One model call inside an existing app, internal users only | Existing APM with GenAI spans and token metrics |
| Customer-facing answers, or retrieval over company documents | Add an LLM observability or evaluation tool with content capture and scoring |
| Agents that call tools or write to systems | LLM observability with full agent traces, plus a decision record |
| Regulated outputs: advice, pricing, credit, claims | All of the above, with retention rules and named reviewers |

For the tools themselves, see [agent observability tools compared for small teams](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

Here's what the extra layer costs at a small size. Say you have an agent that does 20,000 runs a month, with eight steps and three model calls in each. That's 60,000 model calls, so on Datadog you're past the 40,000 a month that are free and you'd pay $160 a month on annual billing. The same month on Langfuse Core comes to $37, with 2,000 quality scores included in that.

So staying inside Datadog costs about $123 a month more, and what you get for it is agent traces beside the rest of your monitoring. That can be worth it if the same engineers read both. If you're not on Datadog already, or the people judging the answers sit outside engineering, start with the cheaper one, since Langfuse Core doesn't charge per user. The workload is illustrative, the prices are list prices checked in December 2026, and the [full working](https://lowob.com/research/llm-observability-for-a-three-person-team/) covers five more tools.

## The lowob view

**For lowob**, traces are one part of a company's memory. They describe the reasoning step, meaning what the model saw and did, but they aren't the record. A trace says an agent drafted a discount at 15%, while the record says who approved it, why, and what outcome was expected. The learning step joins the two when the deal closes or doesn't.

Keep traces for engineers on short retention, and keep the record for the business on long retention. Write outcomes back to the record so quality scores reflect real results as well as a grader's opinion.

## What lowob would do

- **Keep your APM for service health.** Latency, traffic, errors and saturation still tell you whether the service is up, but not whether an answer was right.
- **Start with one customer-facing feature.** Record its prompts, context, tool calls and tokens, and score a sample of the answers.
- **Send both through one pipeline.** OpenTelemetry's GenAI conventions make that possible, as long as you pin the version you use.
- **Keep decisions, approvals and outcomes out of the trace store.** They belong in a record the business owns, because traces are only worth keeping for a short time.

## Common questions

### What is the difference between LLM observability and APM?

APM tracks whether a service is available and fast through latency, traffic, errors and saturation. LLM observability tracks what a model was given and did, its token cost, and the quality of its output.

### Can Datadog or another APM tool monitor LLMs?

Yes. Datadog, for example, sells Agent Observability, with the first 40,000 model calls a month free and a paid plan from $160 a month on annual billing. Whichever APM you have, check whether it captures prompts, retrieved context and tool calls, and whether it supports quality scoring. OpenTelemetry's GenAI spans give these tools a common format.

### Do I need to log prompts and responses?

For quality review, usually yes, at least on a sample. OpenTelemetry makes content capture opt-in because it often holds personal data, so set redaction and retention rules first.

## Sources and notes

- [Google, Site Reliability Engineering, chapter 6: Monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/), Rob Ewaschuk. Primary practitioner text; predates LLM workloads.
- [Dash0, OpenTelemetry GenAI semantic conventions explained](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained), updated September 15, 2026. Vendor explainer of the specification; conventions may change.
- [OpenTelemetry, Semantic conventions for generative AI repository](https://github.com/open-telemetry/semantic-conventions-genai), accessed November 2026. Primary specification source; first release, v0.1.0, dated November 21, 2026.
- [Zheng et al., Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685), arXiv, June 2023. Academic study; agreement figures are for chat preference tasks, so read across to business outputs with care.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). LLM Observability vs Application Monitoring. **lowob**. Published October 21, 2026, updated December 23, 2026. [https://lowob.com/research/llm-observability-vs-apm/](https://lowob.com/research/llm-observability-vs-apm/)

BibTeX

```
@online{lowob2026llmobservabilityvsapm,
  author  = {{lowob RESEARCH}},
  title   = {LLM Observability vs Application Monitoring},
  organization = {lowob},
  date    = {2026-10-21},
  urldate = {2026-10-21},
  url     = {https://lowob.com/research/llm-observability-vs-apm/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked cost comparison between adding Datadog's agent tracing and using Langfuse, and a direct answer on Datadog.
- December 23, 2026: Added the first standalone release of OpenTelemetry's GenAI conventions, v0.1.0, and its renamed metrics.
- Oct 21, 2026: First published.

## Next move

Pick the one AI feature your customers see and check whether you can pull a single run's prompt, retrieved context, output and cost today. If you cannot, add GenAI spans to your existing telemetry before buying anything new.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
