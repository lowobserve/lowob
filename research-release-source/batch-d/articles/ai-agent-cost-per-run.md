---
id: "BD-06"
title: "How to Track the Cost of Each AI Agent Run"
slug: "ai-agent-cost-per-run"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "new"
datePublished: "2026-12-13"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/ai-agent-cost-per-run/"
primary_section: "Strategy"
search_query: "ai cost per product"
secondary_queries: ["llm cost observability", "cost per feature ai", "ai cost observability", "ai agent cost per run", "cost per successful task ai agent", "litellm cost tracking", "langfuse cost tracking", "bedrock cost allocation tags"]
seo_title: "How to Track the Cost of Each AI Agent Run (2027)"
meta_description: "Give every agent run an ID, tag each model and tool call with it, and total tokens, tool fees and retries. A worked run costs $0.300, or $0.153 with caching."
aeo_question: "How do you track the cost of each AI agent run?"
ai_summary: "To track what each AI agent run costs, give every run its own ID and attach it to every model call, tool call and retry, then total the cost per run in a gateway or tracing tool. Anthropic's usage and cost reports group spend by API key, workspace and model, so they cannot show a single run by themselves. In an illustrative eight-call run on Claude Sonnet 5.5 at December 13, 2026 list prices, one run costs $0.300, or $0.153 with five-minute prompt caching. Divide cost per run by success rate to get cost per successful task."
social_description: "A single agent run is many billed calls plus tool fees and retries. How to tag runs, where the numbers come from, and a worked example from $0.300 to $0.153 a run."
visual_alt: "Caching takes this run from $0.300 to $0.153, mostly on input. Illustrative bar chart of one eight-call agent run on Claude Sonnet 5.5: input, output, web searches and one retried call, with and without prompt caching."
robots: "index,follow"
language: "en-US"
reading_time: "11-minute read"
pillar: "Strategy"
charts: ["/assets/research/batch-d/ai-agent-cost-per-run-1.svg", "/assets/research/batch-d/ai-agent-cost-per-run-2.svg", "/assets/research/batch-d/ai-agent-cost-per-run-3.svg"]
related_services: ["lowob SYNAPSE"]
cta_source: "batchd-bd-06"
---

# How to track the cost of each AI agent run

*By [Chris Wells](https://lowob.com/about/#chris) · Published December 13, 2026 · Updated December 13, 2026 · 11-minute read · Strategy*

<section id="answer">

**To track the cost of each AI agent run, give every run its own ID, attach that ID to every model call, tool call and retry, and total the cost per run in a gateway or tracing tool. Anthropic's usage and cost reports group spend by API key, workspace and model, so they can't show a single run on their own. In an illustrative eight-call run on Claude Sonnet 5.5 at December 13, 2026 list prices, one run costs $0.300, or $0.153 with prompt caching. Divide cost per run by your success rate to get cost per successful task.**

</section>

**IN SHORT:** An agent run is one task handled end to end, and it's billed as many separate calls. Your provider's bill tells you what a model cost this month. It can't tell you what one customer request, one product feature or one failed attempt cost, because nothing on the bill knows which calls belong together. That join is your job. Put a run ID on the request path, keep cost tags few and stable, and reconcile against the invoice.

This page is part of the **lowob** RESEARCH cluster on [LLM observability](/research/what-is-llm-observability/), the practice of recording what an AI system did on each request so you can debug, score and price it. If your question is what a tracing tool will charge you to store those runs, use the [LLM observability cost calculator](/research/llm-observability-cost-calculator/) instead. For per-token prices across providers, see [AI inference cost per 1M tokens](/research/what-is-ai-inference-cost/). This page covers the part in between: attributing model spend to each run so you can report cost per run, per feature and per product.

## Key facts

| Fact | Detail (checked December 13, 2026 unless noted) |
|---|---|
| Claude Sonnet 5.5 list price | $2 input, $10 output per million tokens; Opus 5.5 $4 and $20; Haiku 5.5 $0.10 and $0.50 up to 100,000-token prompts ([Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Claude prompt caching | 5-minute cache write 1.25x input, 1-hour write 2x; cache read 0.05x on Opus 5.5 and Sonnet 5.5 ([Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Web search fees | $10 per 1,000 searches at Anthropic and $10 per 1,000 calls at OpenAI, plus search content tokens ([Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Anthropic usage report | Groups by API key, workspace, model and more, in 1-minute, 1-hour or 1-day buckets; data typically appears about 30 minutes after a request ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/usage-cost-api)) |
| Anthropic cost report | USD by workspace and description, daily buckets only, excludes Priority Tier ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/usage-cost-api)) |
| LiteLLM gateway | Logs spend per key, user, team, end user and request tags ([LiteLLM docs](https://docs.litellm.ai/docs/proxy/cost_tracking)) |
| Langfuse | Cost is ingested or inferred from usage; it's only calculated if usage is ingested ([Langfuse docs](https://langfuse.com/docs/observability/features/token-and-cost-tracking)) |
| Amazon Bedrock | Up to 16 request metadata entries per call; cost allocation tags take up to 24 hours to appear and are not retroactive ([AWS docs](https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-best-practices.html), stored copy dated December 10, 2026) |

## What goes into the cost of one agent run?

Four things: input tokens, output tokens, tool fees and repeated work. A token is the unit a model bills by, roughly a word fragment. Input tokens are everything the model reads on a call, and output tokens are what it writes.

An agent works in a loop: it reads, decides, calls a tool, reads the result and calls the model again (the [agent loop explainer](/research/what-is-an-agent-loop/) walks through it). Each turn of that loop is a separate billed call, and each call re-sends most of what came before. System prompt, tool definitions, policy text and earlier results all go back in as input, every time. Tool definitions carry their own overhead too. Anthropic's pricing page states that tool use adds a system prompt of 286 tokens on Opus 5.5, Sonnet 5.5 and Haiku 5.5 with `auto` or `none` tool choice, and 406 on Haiku 5.5 with `any` or `tool` ([Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)).

Then come fees that aren't tokens at all: per-search charges, container time for code, file search calls. Last is repeated work, meaning retries and runs that fail and still bill. A cost model that only multiplies tokens by price will undercount every one of these.

## Why does the average cost per call hide the real bill?

Because the call is the wrong unit. In the worked example on this page, one model call costs $0.030 without caching (12,000 input tokens at $2 per million is $0.024, plus 600 output tokens at $10 per million is $0.006). The run costs $0.300, ten times that, once you add seven more calls, three searches and a retry.

A per-call average also stays flat when runs get longer. If the same agent loops and makes 20 calls instead of 8 (illustrative), model calls alone come to 20 × $0.030 = $0.600, and the average per call hasn't moved a cent. That's why the [AI agent monitoring checklist](/research/ai-agent-monitoring-checklist/) tracks tokens per run and cost per completed task, and why the useful dashboard view is a distribution of cost per run with its most expensive runs visible.

**lowob**'s view: report the median run and the 95th percentile run side by side. The median tells you what a normal task costs. The 95th percentile tells you what your loops and retries cost, and it moves first when something breaks.

## What do tool calls, searches and code sandboxes add?

Each built-in tool has its own meter, on top of the tokens its results add to the next call.

| Tool | Anthropic (checked Dec 13, 2026) | OpenAI (checked Dec 13, 2026) |
|---|---|---|
| Web search | $10 per 1,000 searches plus tokens for search content; failed searches are not billed | $10 per 1,000 calls plus search content tokens at model rates |
| Web fetch | No extra charge beyond tokens | Not covered in the source read |
| Code execution or containers | 1,550 free hours per organization per month, then $0.05 per container-hour, 5-minute minimum; free when used with the 2026-02-09 or later web search or fetch tools | $0.03 (1 GB) to $1.92 (64 GB) per 20-minute session, or per minute with a 5-minute minimum for eligible sessions |
| File search | Not covered in the source read | $2.50 per 1,000 calls (Responses API); storage $0.10 per GB per day, 1 GB free |

Sources: [Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing).

Searches are easy to miss. Three searches at $10 per 1,000 is $0.030, as much as one full model call in the example below. The search results then come back as input tokens on the next call, so a search is paid for twice: once as a fee and again as context.

Container minimums matter for short jobs. At Anthropic, a one-minute code run past the free hours still bills the 5-minute minimum, which works out to 5/60 × $0.05, about $0.004 (illustrative arithmetic). Small, but it scales with every run that touches code.

## How much do retries and failed runs add?

In the worked example, one retried call adds $0.030 to a clean run of $0.270, about 11%. With caching it adds $0.011 to $0.142, about 8%. Those are illustrative numbers, and one assumption sits under them. No source read for this piece says whether a provider bills a request that errors partway through a response, so the example assumes a retried call bills in full.

Failed runs are the bigger cost. A run that ends in a wrong answer or a handoff to a person used the same tokens as one that succeeded, and the invoice can't tell them apart. Retries also hide in plain sight when your client library retries automatically. If the retry doesn't carry the same run ID and an attempt number, your per-run total will show the first attempt and drop the rest.

Fallbacks add a wrinkle. LiteLLM's cost tracking page says that with fallbacks, admission checks the requested model while accounting uses the routed model group ([LiteLLM docs](https://docs.litellm.ai/docs/proxy/cost_tracking)). So when a run falls back, the budget check and the recorded cost can refer to different models, and a per-run report should show the model that was actually billed.

## Which IDs and tags should every run carry?

One ID that's unique to the run, and a short list of stable labels that describe it. This is **lowob**'s recommended set; none of it is a vendor requirement.

| Field | Example | Why it matters |
|---|---|---|
| Run ID (or trace ID) | a UUID per task | Joins every call, tool fee and retry into one total |
| Agent name and version | `support-research`, `v14` | Shows when a prompt or model change moves cost |
| Feature or product | `refund-assist` | Answers "what does AI cost per product?" |
| Customer or tenant | a hashed ID | Cost to serve per account |
| Environment | `prod`, `staging` | Keeps test traffic out of unit economics |
| Attempt number | `1`, `2` | Makes retries visible |
| Outcome | `resolved`, `escalated`, `failed` | Turns cost per run into cost per successful task |

If your prompts live in a registry, record the prompt version as well; [prompt management tools: versioning, rollback and lock-in](/research/prompt-management-tools/) covers how each tool labels versions.

The split that matters is cardinality, meaning how many distinct values a field has. AWS's Bedrock guidance spells it out: use low-cardinality cost allocation tag keys such as team, environment, feature, application and costCenter, and keep high-cardinality IDs such as session or trace in request metadata only ([AWS docs](https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-best-practices.html)). The same rule works everywhere. Keep billing tags to a few dozen values each. Run IDs live in logs and traces, where millions of values are fine.

Keep personal data out of both. The same AWS page says request metadata is written to invocation logs, so keep PII out and use a hashed user ID. If you trace with OpenTelemetry, the open standard for traces and spans, the [GenAI semantic conventions explainer](/research/opentelemetry-genai-semantic-conventions-explained/) covers the standard attribute names, and [traces and spans explained](/research/what-are-traces-and-spans-in-llm-apps/) covers how one run becomes one trace. Check the source before you copy metric names: the opentelemetry.io GenAI metrics page now says it has moved to the semantic-conventions-genai repository and is no longer maintained ([OpenTelemetry](https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-metrics/)).

## Where do you get the numbers: provider APIs, gateways or tracing tools?

You'll usually need two: a per-run source for attribution and the provider's own report for the invoice total.

![Neither Anthropic report splits cost by run; the other three can. Matrix of five cost data sources by whether their docs list per-run, key, team or user, and custom-tag splits, plus the smallest time grain each reports.](/assets/research/batch-d/ai-agent-cost-per-run-3.svg)
*Chart: **lowob** RESEARCH. Source: Anthropic usage and cost API docs, LiteLLM cost tracking docs, Langfuse token and cost tracking docs (December 13, 2026); AWS Bedrock cost best practices (stored copy December 10, 2026)*

| Source | Splits spend by | Smallest time grain | Per run? |
|---|---|---|---|
| Anthropic usage endpoint | API key, workspace, model, service tier, context window, data residency, speed | 1 minute | No, needs your run ID elsewhere |
| Anthropic cost endpoint | Workspace, description | 1 day | No |
| LiteLLM gateway | Key, user, team, end user, tags | Per request (spend logs) | Yes, via tags or metadata |
| Langfuse | Model, tags, users, per trace and observation | Per observation | Yes |
| Amazon Bedrock | Inference profile tags, IAM principal and session tags, request metadata | Per request in invocation logs; billing via CUR | Yes, via request metadata in logs |

**Provider reports.** Anthropic's Usage and Cost Admin API has a usage endpoint that reports uncached input, cached input, cache creation and output tokens plus server tool use, and a cost endpoint that returns dollars in daily buckets ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/usage-cost-api)). It needs an Admin API key; workspace-scoped keys don't work. Both endpoints are marked legacy, and Anthropic points new integrations to a Usage and Cost Analytics API. Reading the listed dimensions, nothing in them identifies a single run. Use these reports for reconciliation. OpenAI's usage API reference couldn't be read for this piece, so its dimensions aren't described here.

**Gateways.** An [LLM gateway](/research/what-is-an-llm-gateway/) is a proxy that every model call passes through, which makes it the natural place to stamp a run ID. [LiteLLM](/synapse/tools/litellm/) logs spend per API key, `user_id`, `team_id`, the legacy `user` field and `request_tags` ([LiteLLM docs](https://docs.litellm.ai/docs/proxy/cost_tracking)). Tags go in `metadata.tags`, which the docs mark as enterprise, or in the `x-litellm-tags` header; custom fields go in `metadata.spend_logs_metadata` or the `x-litellm-spend-logs-metadata` header. Two cautions from the same page. End users can send their own `user` value and shift cost, so issue per-user keys for backend calls. And `/spend/logs` returns at most 10,000 rows per request, so export on a schedule. For other options, see [best LLM gateways](/research/best-llm-gateways/).

**Tracing tools.** Langfuse either takes the cost you send (ingested) or infers it from usage and a model price definition, and ingested cost wins ([Langfuse docs](https://langfuse.com/docs/observability/features/token-and-cost-tracking)). Langfuse no longer estimates tokens from text, so if usage isn't sent, no cost is calculated. Its docs flag two double-counting traps: usage buckets must be exclusive (`input` must exclude cached tokens), and reasoning tokens counted in both `output` and `output_reasoning_tokens` are counted twice. Price changes apply only to newly ingested data, so a price fix won't rewrite last month. To size what tracing itself will cost, [count spans per agent run](/research/how-to-count-spans-per-agent-run/) first.

A gateway is a fit if many teams or apps call models and you need budgets per key or team. A tracing tool is a fit if you already trace runs for debugging and want cost on the same tree. Neither is a fit for a single prototype with one key, where the provider report is enough.

## How do you attribute cost on a cloud platform such as Bedrock?

Two layers: tags for billing, metadata for runs. AWS's guidance is to tag application inference profiles so per-application dollars flow to Cost Explorer and CUR 2.0, AWS's billing report, and to put per-request detail in request metadata ([AWS docs](https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-best-practices.html)).

The page lists limits worth planning around. Request metadata takes up to 16 entries per call, with 256 characters per key and value. IAM caller identity is captured on every call automatically, and principals support up to 50 tags. Cost allocation tags must be activated in Billing, aren't retroactive and take up to 24 hours to appear, so tag before launch.

Bedrock does not reject untagged calls. The page recommends enforcing tags through a shared wrapper or gateway, and reconciling log-derived costs against CUR. Without that wrapper, any service that forgets the tags shows up as untagged spend, with no owner.

## What does a worked example look like?

Here's one support-research agent run on Claude Sonnet 5.5, priced at list on December 13, 2026. The run shape is illustrative; no source read for this piece publishes a benchmark of tokens or calls per agent run.

The assumptions: 8 model calls. Each call sends 12,000 input tokens, of which 10,000 are a repeated prefix (system prompt, tool definitions including the 286-token tool overhead, and policy text) and 2,000 are new. Each call returns 600 output tokens. The run makes 3 web searches, and search result tokens are counted inside the input figures. One call is retried once in full. For the caching column, all calls are assumed to land inside the five-minute cache window.

![Caching takes this run from $0.300 to $0.153, mostly on input. Illustrative bar chart of one eight-call agent run on Claude Sonnet 5.5: input, output, web searches and one retried call, with and without prompt caching.](/assets/research/batch-d/ai-agent-cost-per-run-1.svg)
*Chart: **lowob** RESEARCH. Source: Claude pricing page, checked December 13, 2026; **lowob** worked example*

| Component | No caching | Arithmetic | With 5-minute caching | Arithmetic |
|---|---|---|---|---|
| Input tokens | $0.192 | 96,000 × $2/M | $0.064 | Call 1: 10,000 × $2.50/M + 2,000 × $2/M = $0.029. Calls 2 to 8: 7 × (10,000 × $0.10/M + 2,000 × $2/M) = 7 × $0.005 = $0.035 |
| Output tokens | $0.048 | 4,800 × $10/M | $0.048 | Same |
| Web searches | $0.030 | 3 × $10/1,000 | $0.030 | Same |
| Clean run | $0.270 | | $0.142 | |
| One retried call | $0.030 | 12,000 × $2/M + 600 × $10/M | $0.011 | 10,000 × $0.10/M + 2,000 × $2/M + 600 × $10/M |
| Total per run | $0.300 | | $0.153 | |
| 50,000 runs a month | $15,000 | $0.300 × 50,000 | $7,650 | $0.153 × 50,000 |

The cache write price is $2.50 per million on Sonnet 5.5 and the read is $0.10 ([Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)). So the first call costs a little more than an uncached call, and every later call reads the prefix at a twentieth of the input price. At 50,000 runs a month the gap is $7,350. The [prompt caching explainer](/research/what-is-prompt-caching/) covers what breaks a cache.

On OpenAI, gpt-6.2-sol has the same $2 and $10 list price and the same $10 per 1,000 web search calls, so the no-caching column comes out the same ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)). OpenAI lists cached input at $0.10 per million for that model, but the page as read didn't mention a cache-write premium, so no OpenAI caching figure is given here.

## How do you turn cost per run into cost per successful task?

Divide cost per run by the share of runs that succeed. Failed runs still bill, so their cost lands on the ones that work.

![At 50% success a finished task costs $0.600, twice the run price. Illustrative grouped bar chart of cost per successful task at 50%, 70%, 80% and 90% success, without caching ($0.300 a run) and with caching ($0.153 a run).](/assets/research/batch-d/ai-agent-cost-per-run-2.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** worked example on Claude pricing page list prices, December 13, 2026*

| Success rate | No caching ($0.300 a run) | With caching ($0.153 a run) |
|---|---|---|
| 50% | $0.600 | $0.306 |
| 70% | $0.429 | $0.219 |
| 80% | $0.375 | $0.191 |
| 90% | $0.333 | $0.170 |

Arithmetic: $0.300 ÷ 0.5 = $0.600; $0.300 ÷ 0.7 = $0.429; $0.300 ÷ 0.8 = $0.375; $0.300 ÷ 0.9 = $0.333. With caching: $0.153 ÷ 0.5 = $0.306; ÷ 0.7 = $0.219; ÷ 0.8 = $0.191; ÷ 0.9 = $0.170.

In this example, the cached agent at 50% success ($0.306) already costs less per finished task than the uncached agent at 90% ($0.333). Price and quality both move the number, and you need the outcome field on each run to see either. Success has to be defined per task, written down, and recorded against the run ID by a score, a human label or a downstream event such as a closed ticket. [LLM evaluation metrics: which predict production quality](/research/llm-evaluation-metrics/) covers which scores hold up.

This is the number that belongs in pricing and margin work. [Agentic company margins and cost to serve](/research/agentic-company-margins-cost-to-serve/) shows how it feeds gross margin, and [cost per task for the AI buying committee](/research/ai-buying-committee-cost-per-task/) shows how to present it to buyers. For the full budget of an agent, including build and people, see [how much an AI agent costs](/research/how-much-does-an-ai-agent-cost/).

## What should you alert on?

Alert on run shape and unit cost, then reconcile totals daily. **lowob** would set these, with thresholds taken from two weeks of your own data:

- **Cost per run above your 95th percentile.** Catches loops and context blowups on the day they start.
- **Model and tool calls per run.** A run that exceeds its expected call count is usually looping; the [monitoring checklist](/research/ai-agent-monitoring-checklist/) covers loop signals and the OWASP guidance on limits.
- **Retry rate by model and tool.** A provider or tool having a bad day shows up here before it shows up in spend.
- **Cost per successful task, weekly.** The one number to report upward.
- **Untagged spend.** Any cost with no run ID or feature tag means a code path bypassed the wrapper.
- **Hard budgets.** LiteLLM supports `max_budget` with `budget_duration` on keys or teams, and `model_max_budget` per model ([LiteLLM docs](https://docs.litellm.ai/docs/proxy/cost_tracking)).

Real-time alerts need the gateway or tracing tool. Anthropic's docs say usage data typically appears about 30 minutes after a request, and the cost endpoint reports in daily buckets ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/usage-cost-api)). Use those for the daily reconciliation, and expect small gaps between your per-run totals and the invoice when prices change mid-month or a cost was ingested twice.

## What **lowob** would do

1. Generate a run ID at the start of every task and pass it, with an attempt number, on every model and tool call.
2. Route all model traffic through one wrapper or gateway that refuses untagged calls, since Bedrock doesn't reject them on its own and the provider reports can't tie a call to a run.
3. Keep billing tags to five or fewer low-cardinality keys (feature, agent, environment, team, tenant tier). Put everything else in metadata or traces.
4. Record an outcome on every run, then report cost per run (median and 95th percentile) and cost per successful task by feature each week.
5. Reconcile per-run totals against the provider cost report daily and the cloud bill monthly, and investigate any gap above a few percent.
6. Re-check model and tool prices quarterly. Every price on this page changes, and a stale price table silently corrupts every inferred cost.

This setup is overkill for one prototype on one API key. It's for teams running agents in production for customers, where cost per run feeds pricing.

## Common questions

### How do you calculate the cost of an AI agent run?
Add up every model call in the run (input tokens × input price + output tokens × output price, with cached tokens at the cache price), plus tool fees such as web searches and container time, plus retries. In the illustrative example here that's $0.300 without caching and $0.153 with it on Claude Sonnet 5.5.

### How do you track AI cost per product or feature?
Tag each run with a feature or product label at the gateway or wrapper, keep the label list short, and sum cost per run by that tag. On Bedrock, AWS recommends low-cardinality cost allocation tags such as feature or application on inference profiles.

### What is LLM cost observability?
Recording the tokens, tool fees and cost of each model call alongside the trace of the run, so cost can be broken down by run, feature, customer or model. It's one part of [LLM observability](/research/what-is-llm-observability/).

### What is the difference between cost per run and cost per successful task?
Cost per run is what one attempt costs. Cost per successful task divides that by your success rate, because failed runs still bill. At $0.300 a run and 50% success, each finished task costs $0.600.

### Can the Anthropic usage API show cost per run?
No. Its listed dimensions are API key, workspace, model, service tier, context window, data residency and speed, and the cost endpoint is daily by workspace. You need your own run ID in a gateway, tracing tool or request metadata.

### Does LiteLLM track cost per request?
Yes. Its spend logs record cost per request with key, user, team and tags, and you can add custom metadata through `metadata.spend_logs_metadata` or a header. The `/spend/logs` endpoint returns at most 10,000 rows.

### How does Langfuse calculate cost?
It uses the cost you send, or infers it from the usage you send and a model price definition. It doesn't estimate tokens from text, so no usage means no cost. Keep usage buckets exclusive to avoid double counting.

### Do retried or failed AI calls cost money?
Failed runs bill like any other, and a retried call is another billed call. No source read here says whether a request that errors partway through is billed, so this page's example assumes a retry bills in full. Anthropic's pricing page states that failed web searches are not billed.

### How do you tag Amazon Bedrock costs by application?
Tag application inference profiles for billing, activate the tags in Billing, and allow up to 24 hours for them to appear. Put session or trace IDs in request metadata, up to 16 entries per call.

### What should you alert on for AI agent costs?
Cost per run above your 95th percentile, calls per run, retry rate, untagged spend and weekly cost per successful task, plus hard budgets at the gateway.

## Next move

Pick your highest-volume agent, add a run ID and an outcome field this week, and price a week of real runs. Then compare what tracing them will cost in the [LLM observability cost calculator](/research/llm-observability-cost-calculator/), or start from the [LLM observability hub](/research/what-is-llm-observability/).

[Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batchd-bd-06) to wire run IDs, a gateway and cost dashboards into the tools you already use. Every engagement starts with a free one-hour consultation.

## Related research

- [LLM observability cost calculator](/research/llm-observability-cost-calculator/)
- [How to count spans per agent run](/research/how-to-count-spans-per-agent-run/)
- [AI inference cost per 1M tokens](/research/what-is-ai-inference-cost/)
- [AI agent monitoring checklist](/research/ai-agent-monitoring-checklist/)
- [LLM observability for multi-step agents](/research/llm-observability-multi-step-agents/)
- [What is an LLM gateway?](/research/what-is-an-llm-gateway/)

## Sources

- [Anthropic: Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing) (checked December 13, 2026)
- [Anthropic: Usage and Cost API](https://platform.claude.com/docs/en/build-with-claude/usage-cost-api) (checked December 13, 2026)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing) (checked December 13, 2026)
- [LiteLLM: Cost tracking](https://docs.litellm.ai/docs/proxy/cost_tracking) (checked December 13, 2026)
- [Langfuse: Token and cost tracking](https://langfuse.com/docs/observability/features/token-and-cost-tracking) (checked December 13, 2026)
- [AWS: Amazon Bedrock cost management best practices](https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-best-practices.html) (stored copy dated December 10, 2026)
- [OpenTelemetry: GenAI metrics page](https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-metrics/) (states it has moved to the semantic-conventions-genai repository; checked December 13, 2026)

## Changelog

- December 13, 2026: First published.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
