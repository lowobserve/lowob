# Watching the Agents in 2027: Observability, Evals and the Consolidation Wave

Source: https://lowob.com/research/agent-observability-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Strategy

> Summary: 18% of software engineering teams used AI evaluation and observability tools in 2025. Gartner expects 60% by 2028. Who owns the tools and what they cost.

*Updated December 23, 2026 · Next review: March 2027*

**IN SHORT:** In 2026 six well-known independent tools for watching AI agents were bought (Langfuse, Helicone, Promptfoo, Traceloop, Galileo and Arize), so in 2027 agent observability is turning into a feature of your database, monitoring or IT vendor. Tracing is common (62% of agent teams have step-level traces), but checking whether live answers are correct isn't. Only 37% run evaluations on production traffic, and Gartner says just 18% of software engineering teams had adopted eval and observability platforms in 2025. The job for 2027 is to close that gap with open standards so you can switch vendors.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| ClickHouse acquired Langfuse; Langfuse core stays MIT-licensed and Langfuse Cloud continues | Jan 2026 | [ClickHouse](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability) |
| Dynatrace completed its acquisition of Arize AI on October 1, 2026, at about $915 million | Oct 2026 | [Dynatrace](https://www.dynatrace.com/news/press-release/dynatrace-to-acquire-arize/), [completion notice](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize) |
| Gartner: 18% of software engineering teams used AI eval and observability platforms in 2025, rising to 60% by 2028 | Feb 2026 | [Sayari on Gartner](https://sayari.com/blog/gartner-ai-tprm-category/) |
| 89% of agent teams have some observability and 62% have step-level tracing, but only 37.3% run online evals | Dec 2025 | [LangChain](https://langchain.com/state-of-agent-engineering) |
| Every gen_ai span, metric and attribute in the OpenTelemetry GenAI conventions is still at Development status | Sep 2026 | [Dash0](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained) |
| Malicious LiteLLM versions 1.82.7 and 1.82.8 were uploaded to PyPI on March 24, 2026 | Mar 2026 | [Help Net Security](https://www.helpnetsecurity.com/2026/03/25/teampcp-supply-chain-attacks/) |
| 40.6% of 33,563 scanned MCP server builds had a tool that can access files or credentials, run code or take destructive actions | Aug 2026 | [SecurityBrief](https://securitybrief.co.uk/story/island-flags-security-concerns-in-nearly-half-of-mcp-servers) |
| 50% of surveyed enterprises shipped an agent or LLM feature that passed internal evals and then failed in front of customers | Jul 2026 | [VentureBeat](https://venturebeat.com/ai/the-agent-evaluation-gap-enterprise-ai-organizations-have-a-reality-alignment-problem-not-a-coverage-problem-and-most-are-shipping-to-production-anyway) |

## The short version, in numbers

| Number | What it tells you | Source |
| --- | --- | --- |
| 7 | Observability and eval tools bought or shut down between May 2025 and May 2026 (Arize, agreed in August 2026, makes eight in the table below) | [Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026) |
| 18% to 60% | Software engineering teams using eval platforms, 2025 versus Gartner's 2028 forecast | [Sayari on Gartner](https://sayari.com/blog/gartner-ai-tprm-category/) |
| 62% vs 37.3% | Teams with step-level tracing versus teams running online evals | [LangChain](https://langchain.com/state-of-agent-engineering) |
| 13 of 20 | Observability tools that state OpenTelemetry or OTLP ingest on their own pages | [Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026) |
| 5% | Enterprises that fully trust automated evaluation today | [VentureBeat](https://venturebeat.com/ai/the-agent-evaluation-gap-enterprise-ai-organizations-have-a-reality-alignment-problem-not-a-coverage-problem-and-most-are-shipping-to-production-anyway) |
| 40,000+ | Downloads of a compromised LiteLLM release before it was pulled | [InfoQ](https://www.infoq.com/news/2026/03/litellm-supply-chain-attack/) |

It helps to get the words straight first. **Observability** means recording what your AI system did: each model call, tool call and step, with timing, cost and inputs. A record of one request end to end is a **trace**, and each step inside it is a **span**. **Evals** (evaluations) are tests that score whether the output was good. Put simply, observability tells you what happened and evals tell you whether it was right.

## 1. Who owns agent observability now?

Six of the best-known independent LLM observability and eval tools were bought in 2026, so in 2027 you're mostly choosing between platforms. Independents such as LangSmith and Braintrust are still there.

Here is what changed hands:

| Tool | Buyer | When | What happened to the product |
| --- | --- | --- | --- |
| Langfuse | ClickHouse | Announced Jan 16, 2026 | Core stays MIT-licensed and self-hostable; Langfuse Cloud continues as a standalone service ([ClickHouse](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability)) |
| Helicone | Mintlify, then Experiential Labs | Announced Mar 3, 2026; sold on Dec 6, 2026 (reported) | Maintenance mode under Mintlify: security fixes, new models and bug fixes still ship ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)). Sold on to Experiential Labs on December 6, 2026 (reported by [Dealroom](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/)) |
| Promptfoo | OpenAI | Announced Mar 9, 2026; its README now says it is part of OpenAI | To be folded into OpenAI Frontier; the open-source project stays MIT-licensed ([OpenAI](https://openai.com/index/openai-to-acquire-promptfoo/), [GitHub](https://github.com/promptfoo/promptfoo)) |
| Traceloop (OpenLLMetry) | ServiceNow | Announced Mar 2026, completed May 2026 per ServiceNow | Feeds ServiceNow's AI Control Tower; OpenLLMetry stays Apache 2.0 ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)) |
| Galileo | Cisco (Splunk) | Completed May 22, 2026 | Folded into Splunk Observability ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)) |
| Arize AI | Dynatrace | Agreed Aug 13, 2026, completed Oct 1, 2026 (about $915M) | Part of Dynatrace ([Dynatrace](https://www.dynatrace.com/news/press-release/dynatrace-to-acquire-arize/)) |
| Weights & Biases (Weave) | CoreWeave | Completed May 5, 2025 | Weave docs and pricing now sit under CoreWeave ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)) |
| Humanloop | Team joined Anthropic | Platform sunset Sep 8, 2025 | Shut down; customers had to export prompts, datasets and eval history ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)) |

Most prices weren't disclosed, and the one confirmed figure is Arize, at about $915 million ([Dynatrace](https://www.dynatrace.com/news/press-release/dynatrace-to-acquire-arize/)). Langfuse's scale at the time of sale is a clue to why buyers paid up, with 23.1 million SDK installs a month, 6 million Docker pulls and use at 63 of the Fortune 500 ([ClickHouse](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability)).

The buyers fall into three groups. Data platforms (ClickHouse) want the storage bill, because traces are big, and monitoring vendors (Dynatrace, Cisco's Splunk) want AI to sit next to the rest of your application monitoring. IT and model vendors (ServiceNow, OpenAI) want governance and testing inside their own platform. For the wider deal picture, see [AI consolidation in 2027](https://lowob.com/research/ai-consolidation-2027/).

The thing to watch in 2027 is roadmap drift, since most of these products are still running and only Humanloop has shut down. A tool bought by a monitoring vendor gets built for that vendor's customers, and features you relied on as a standalone user can stall. Pick the platform whose owner's incentives match yours, and keep your traces in a format you can move.

## 2. Tracing is common. Checking answers is not.

Most teams can see what their agent did, but far fewer check automatically whether it was right.

LangChain surveyed 1,340 people building agents between November 18 and December 2, 2025, and 57.3% had agents in production while another 30.4% were building toward it. 89% had some observability and 62% had detailed tracing of individual agent steps and tool calls, but only 52.4% ran offline evals on test sets and 37.3% ran online evals on live traffic. Quality was the top barrier to production, cited by 32% ([LangChain](https://langchain.com/state-of-agent-engineering)).

*Chart: **lowob** RESEARCH. Source: LangChain State of Agent Engineering, 1,340 responses, Nov to Dec 2025.*

![Bar chart: 89% of agent teams have any observability, 62% have step-level tracing, 52.4% run offline evals and 37.3% run online evals.](https://lowob.com/assets/research/2027/agent-observability-2027-1.svg)

Chart: **lowob** RESEARCH.

A smaller enterprise sample shows the same thing more sharply. VentureBeat surveyed 157 enterprises in June 2026 (self-selected, so take it as directional), and 50% had shipped an agent or LLM feature in the past year that passed internal evals and then caused a customer-facing failure. Only 5% fully trust automated evaluation. 51% monitor only whether the system is running and not whether outputs are correct, and the authors estimate about three-quarters have no automated real-time check of correctness in production ([VentureBeat](https://venturebeat.com/ai/the-agent-evaluation-gap-enterprise-ai-organizations-have-a-reality-alignment-problem-not-a-coverage-problem-and-most-are-shipping-to-production-anyway)).

The most-cited reason evals fail is poor alignment with real-world outcomes (29%). In those cases the test passed because the test itself was wrong.

The gap to close in 2027 runs from "we can see it" to "we know it was right." Getting there takes online evals on a sample of real traffic, tied to an outcome a customer would recognize.

## 3. What does Gartner say about AI evaluation and observability?

Gartner now treats evals and observability as one software category, and it expects adoption to more than triple.

Gartner published its first Market Guide for AI Evaluation and Observability Platforms (AEOP) on February 2, 2026. A Market Guide is Gartner's early-stage category report, which comes before a full Magic Quadrant ranking. Only 18% of software engineering teams used these platforms in 2025, and Gartner's planning assumption is that 60% will by 2028 ([Sayari on Gartner](https://sayari.com/blog/gartner-ai-tprm-category/)).

*Chart: **lowob** RESEARCH. Source: Gartner Market Guide for AI Evaluation and Observability Platforms, Feb 2026, via Sayari.*

![Few software teams had AI eval platforms in 2025; Gartner expects most to by 2028: 18% of software engineering teams used AI evaluation and observability platforms in 2025, and Gartner forecasts 60% by 2028.](https://lowob.com/assets/research/2027/agent-observability-2027-2.svg)

Chart: **lowob** RESEARCH.

Gartner also published its first Magic Quadrant for AI Governance Platforms on June 16, 2026, with IBM, ServiceNow and Truyo as Leaders ([OneTrust](https://onetrust.com/resources/gartner-magic-quadrant-for-ai-governance-platforms-2026-report/)). Governance and observability are converging, and ServiceNow bought Traceloop to feed its own governance product, AI Control Tower. [AI governance in 2027](https://lowob.com/research/ai-governance-2027/) covers the policy side.

There's a harder number in the background. In June 2025 Gartner predicted that more than 40% of agentic AI projects will be canceled by the end of 2027, and it named escalating costs, unclear business value and inadequate risk controls ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)). Measurement matters here, because if you can't show an agent is right, you can't defend its budget.

## 4. Is OpenTelemetry for AI agents ready?

OpenTelemetry (OTel) is becoming the common format for AI traces, but its AI conventions aren't stable yet, so use it and pin versions.

OpenTelemetry is the open standard most monitoring tools use to send and receive traces. Its "semantic conventions" are agreed names for fields, which means a span from one tool means the same thing in another. The GenAI conventions cover model calls, agents, tool calls and MCP (Model Context Protocol, the standard way agents connect to tools).

Two facts matter for 2027. First, on June 12, 2026, with release 1.42.0, the GenAI conventions moved out of the core OpenTelemetry repository into a dedicated one, and the old spec pages are now redirect stubs ([Dash0](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained)). The new repository has no tagged release and its README still lists the schema URL as "TODO" ([GitHub](https://github.com/open-telemetry/semantic-conventions-genai)). Second, every gen_ai span, metric and attribute is at Development status, meaning names "can change between releases" without compatibility guarantees ([Dash0](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained)).

The agent conventions now define spans such as create_agent, invoke_agent, invoke_workflow and plan, all at Development status ([GitHub](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/gen-ai-agent-spans.md)).

People are adopting these conventions before they're stable. 13 of 20 observability tools in one directory state OpenTelemetry or OTLP (the OTel wire protocol) ingest on their own pages ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)), and OpenAI Codex, Claude Code and VS Code Copilot emit GenAI telemetry, though Claude Code's traces are in beta. OpenLLMetry, which predates the conventions, has not fully converged, so mixed setups can end up with two naming schemes for the same data ([Dash0](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained)). If you want it field by field, see [OpenTelemetry GenAI semantic conventions explained](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/).

If you're the one setting this up, pin your instrumentation library version, use its stability opt-in where it has one, and map attributes in your collector rather than in application code, so that a rename is one config change. If you're buying, require OTel or OTLP ingest from any new vendor in 2027 and budget for one attribute migration when the conventions stabilize.

## 5. Evals move from notebooks into CI and production

Evals used to be a one-off spreadsheet, and they're now turning into a release gate (a test that must pass before code ships) and a production monitor.

The acquisitions show where evals are going. OpenAI said Promptfoo's technology will bring automated red-teaming (attacking your own system to find weaknesses), security testing inside development workflows, and reporting for compliance into its Frontier platform, and Promptfoo's tools are used by more than 25% of Fortune 500 companies ([OpenAI](https://openai.com/index/openai-to-acquire-promptfoo/)). ServiceNow, for its part, put OpenLLMetry behind a runtime monitor of agent behavior ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)).

Spending follows. In VentureBeat's June survey, production observability tooling was the top area for spending growth (30%), ahead of human review workflows (26%) and automated eval pipelines (16%) ([VentureBeat](https://venturebeat.com/ai/the-agent-evaluation-gap-enterprise-ai-organizations-have-a-reality-alignment-problem-not-a-coverage-problem-and-most-are-shipping-to-production-anyway)). The same survey found 66% either already allow agent changes to ship with no human sign-off or are working toward it, split about evenly between the two. Shipping without a human in the loop only works if the automated checks are good, and only 5% trusted them fully.

VentureBeat's later surveys suggest companies are pulling back. In July, 75% of those running agents allowed unreviewed production changes or were building toward it, and in August that was 56% (32% already allowing it for low-risk agents or changes, 24% working toward it within 12 months). Over the same month, the share expecting to keep human review went from 20% to 42% ([VentureBeat](https://venturebeat.com/resources/agentic-reliability-and-evaluations-fewer-enterprises-plan-to-let-ai-agents-ship-production-changes-on-automated-checks-alone-56-allow-it-or-plan-to-down-from-75-in-july)). These are small samples, with 96 agent deployers in July and 118 in August, and they aren't the same group as June's 157, so take the direction and not the exact numbers. If you're planning 2027, budget for reviewers' time as well as for eval tooling.

A practical 2027 setup has three layers:

| Layer | When it runs | What it checks | Who owns it |
| --- | --- | --- | --- |
| Offline eval set | Every pull request (CI) | 50 to 500 known cases with expected outcomes | Engineering |
| Online eval sample | Continuously, on a share of live traffic | Correctness, policy, cost per task | Engineering plus the business owner |
| Human review queue | Daily or weekly | Flagged and random traces | The team that owns the outcome |

The case counts and structure are **lowob** RESEARCH rules of thumb; no standard exists yet. For how to build the eval set, see [how to evaluate an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/) and [what are AI evals](https://lowob.com/research/what-are-ai-evals/).

Treat your eval set like a test suite, and if last week's customer complaint isn't in it yet, it isn't working.

## 6. What does tracing cost?

Tracing gets expensive at volume because agents produce many spans per task. Price it at the volume you expect in 2027.

Datadog's telemetry shows why volumes rise. Its April 2026 report found that in a year, average tokens per request more than doubled for the median customer and quadrupled at the 90th percentile. It also found more than 70% of organizations using three or more models, and agent framework adoption rising from about 9% to almost 18% of organizations ([Datadog](https://datadoghq.com/state-of-ai-engineering/)). More steps per request means more spans to store.

Published list prices, checked November 2026:

| Tool | Entry paid plan | Included | Overage | Retention | Source |
| --- | --- | --- | --- | --- | --- |
| Langfuse Cloud Core | $29/month | 100k units/month | $8 per 100k units | 90 days | [Langfuse](https://langfuse.com/pricing) |
| Langfuse Cloud Pro | $199/month | 100k units/month | $8 per 100k units | 3 years | [Langfuse](https://langfuse.com/pricing) |
| LangSmith Plus | $39/seat/month | 10k base traces/month | $5 per 1,000 extra traces; $2.50 more per 1,000 for 180 days | 14 days base, 180 days extended | [LangChain](https://www.langchain.com/pricing) |
| Splunk Agent Observability (formerly Galileo) | From $100/month | 1.2 million spans a year, billed annually | Not shown | Not shown | [Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026) |
| Datadog Agent Observability Pro | $160/month on annual terms, $200 month to month | 100k LLM spans/month | $3.50 per 10k LLM spans on annual terms, $4.20 month to month | 15 days | [**lowob** pricing comparison](https://lowob.com/research/llm-observability-pricing-compared/), checked Dec 12, 2026 |

Datadog counts only the calls to a model, so the tool and retrieval steps around them aren't billed. That means its spans don't line up one for one with the units and spans in the other rows.

Here's a worked example with Langfuse's graduated rates. 10 million units a month on Core is $29, plus 9 blocks of 100k at $8 and 90 blocks at $7, or about $731 a month (**lowob** RESEARCH calculation). What matters more than the exact figure is the shape, which is that the bill scales with steps and agents add steps. Billing units matter just as much. In **lowob**'s benchmark, the same 600,000 agent runs a month list at $174 on Pydantic Logfire Team and $4,816 on Arize AX Pro. For a fuller comparison, see [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/).

Two cost controls matter in 2027. One is sampling, where you keep every trace that errors or gets flagged and a fixed share of the rest. The other is retention, since 14 days is enough for debugging but not for an audit trail. Before you sign anything, model the bill at 3x and 10x today's traffic.

## 7. Security: the observability stack is now an attack surface

The tools that sit between your app and the model often hold your API keys, and in 2026 attackers noticed.

On March 24, 2026, malicious LiteLLM versions 1.82.7 and 1.82.8 were uploaded to PyPI (the Python package index), in an attack attributed to the TeamPCP group, which had compromised Aqua's Trivy security scanner days earlier ([Help Net Security](https://www.helpnetsecurity.com/2026/03/25/teampcp-supply-chain-attacks/)). LiteLLM is a popular proxy that routes calls to many model providers. The payload stole SSH keys, cloud credentials, Kubernetes configs, API keys and crypto wallets. The compromised version was downloaded more than 40,000 times; it was found when a developer's machine crashed after a local MCP server pulled the latest LiteLLM, and it was quarantined about 40 minutes after being reported ([InfoQ](https://www.infoq.com/news/2026/03/litellm-supply-chain-attack/)).

MCP servers carry similar risk. Island scanned 33,563 MCP server builds covering 475,865 tools. 49% had at least one non-informational finding, 40.6% had a tool that could access files or credentials, execute code or take destructive actions, and 6.6% listened on a network-exposed address. Island counts these as flags for review; none has been confirmed as a vulnerability. 84% of packages with a known maintainer count had a single maintainer ([SecurityBrief](https://securitybrief.co.uk/story/island-flags-security-concerns-in-nearly-half-of-mcp-servers)).

*Chart: **lowob** RESEARCH. Source: Island scan of 33,563 MCP server builds, via SecurityBrief, Aug 2026.*

![Horizontal bar chart: of 33,563 MCP server builds, 49% had a non-informational finding, 40.6% had a tool that can touch files, credentials or code or delete, 36% matched a priority review rule, 7.8% showed code execution patterns and 6.6% listened on a network-exposed host.](https://lowob.com/assets/research/2027/agent-observability-2027-3.svg)

Chart: **lowob** RESEARCH.

Academic work points the same way. In one test of seven MCP clients, five lacked static validation of tool descriptions, which is how "tool poisoning" (hiding malicious instructions in a tool's description) gets through ([arXiv](https://arxiv.org/html/2603.22489v1)).

For observability, this means two things. Your traces should record which tool, and which version of it, each agent called, so you can answer "were we exposed?" in minutes. And the tracing library itself is a dependency to pin and scan, like every proxy and SDK. In 2027 a trace doubles as a security log. See the [AI agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/).

## 8. Open source after the buyouts

The main open-source projects came through their acquisitions with licenses intact, and that's your exit route.

Langfuse core stays MIT-licensed and free to self-host ([ClickHouse](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability)). OpenLLMetry stays Apache 2.0, Promptfoo's README says it remains MIT-licensed, and the Weave repository remains Apache 2.0 ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)). Helicone went into maintenance mode under Mintlify and was sold on to Experiential Labs on December 6, 2026 (reported), so don't start a new build on it, and plan your move if you're already there.

Licenses can change later, but you can still fork the last permissive version. The bigger practical risk is that the hosted version and the open-source version drift apart, and the list of [open-source LLM observability tools](https://lowob.com/research/open-source-llm-observability-tools/) tracks which are still actively developed.

## 9. What should buyers ask an observability vendor in 2027?

| Question | Good answer | Why |
| --- | --- | --- |
| Do you accept OTLP and OTel GenAI attributes? | Yes, natively, with a documented version | Lets you switch vendors without re-instrumenting |
| Can we export raw traces and eval results? | Yes, in bulk, in an open format | Your eval history is the asset; Humanloop customers had to export in a hurry |
| Can we self-host? | Yes, or a clear data residency option | Traces contain prompts and customer data |
| How do you run online evals? | On a configurable sample of live traffic, with custom scorers | This is the gap most teams have |
| What happens to pricing if usage triples? | A published overage rate and volume tiers | Agents multiply spans |
| What does your new owner plan for this product? | A named roadmap and support commitment | Six of these tools were bought in 2026 alone |

## Three scenarios for 2027

| Scenario | What happens | Signs it's happening |
| --- | --- | --- |
| **Base case (lowob view)** | Agent observability is bought as part of a monitoring, data or IT platform. OTel becomes the default way traces move between tools. Online evals spread from AI-native teams to enterprises, but most production agents still lack automated correctness checks by year end. | Monitoring vendors bundle AI tracing into existing contracts; procurement checklists ask for OTel; eval tooling appears as a budget line. |
| **Upside** | The OTel GenAI conventions stabilize, evals become a standard release gate, and Gartner-style adoption rises fast toward the 60% forecast. | A tagged stable release of the GenAI conventions; a Magic Quadrant for the category; surveys showing online eval use above half of agent teams. |
| **Downside** | A major agent failure or supply-chain attack forces heavy-handed controls; budgets go to security tools instead of quality; agent projects get cut instead of fixed. | Another LiteLLM-style compromise in a widely used AI package; more cancellations in line with Gartner's 40% forecast. |

## Key dates to watch

| When | What | Why it matters |
| --- | --- | --- |
| Ongoing, no date set | First tagged release of the OTel GenAI conventions repository | Signals when attribute names stop moving ([GitHub](https://github.com/open-telemetry/semantic-conventions-genai)) |
| 2027 | What OpenAI ships from Promptfoo inside Frontier | Shows how fast evals move inside a model vendor's platform, now that Promptfoo's README says it is part of OpenAI ([GitHub](https://github.com/promptfoo/promptfoo)) |
| 2027 | First product releases from Dynatrace with Arize, and Splunk with Galileo | Tells you whether standalone users get investment or migration notices (**lowob** RESEARCH) |
| Dec 2, 2027 | EU AI Act high-risk obligations for stand-alone (Annex III) systems | Logging and monitoring become legal requirements for some uses ([what regulators ask for](https://lowob.com/research/regulators-want-the-chain-not-the-model/)) |
| End of 2027 | Gartner's forecast that 40%+ of agentic AI projects are canceled | A test of whether measurement saved projects or didn't ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)) |

## The case against this view

The strongest argument against "observability becomes a platform feature" is that the platforms are slow and AI tooling moves fast. Independent tools may keep winning on features, especially for small teams that don't own Datadog or Splunk contracts. LangChain, which sells LangSmith, raised $300 million in November 2026 at a valuation of about $3 billion ([SiliconANGLE](https://siliconangle.com/2026/11/12/ai-agent-tooling-provider-langchain-secures-300m-investment/)), so at least one well-funded independent remains.

A second argument is that evals may not need a separate category at all. If model vendors (OpenAI with Promptfoo) ship good-enough testing inside their platforms, many teams will never buy a standalone tool.

Platform bundling still looks likely to win in 2027 for enterprises, because the buyer is the person who already owns the monitoring contract, while smaller AI-native teams will keep using independents and open source.

## Glossary

- **Observability:** recording what a system did so you can explain its behavior after the fact.
- **Trace / span:** a trace is one request end to end; a span is one step inside it (a model call, a tool call).
- **Evals:** automated or human tests that score output quality.
- **Offline eval:** a test on a fixed set of cases before release.
- **Online eval:** a test on a sample of real production traffic.
- **OpenTelemetry (OTel) / OTLP:** the open standard and wire protocol for sending traces between tools.
- **Semantic conventions:** agreed field names so data means the same thing across tools.
- **MCP (Model Context Protocol):** a standard way for agents to connect to tools and data.
- **Tool poisoning:** hiding instructions in a tool's description so an agent misbehaves.
- **Red-teaming:** attacking your own system on purpose to find weaknesses.

## The 2027 call

**The call:** by the end of 2027, most enterprises running agents in production will buy observability from a vendor they already use for monitoring, data or IT service management, and OTel will be the default way traces move. Online evals will still cover a minority of production agents.

**What would prove this wrong:** a large new independent observability company winning enterprise share against Dynatrace, Splunk, ServiceNow and Datadog; or the OTel GenAI conventions stalling while a proprietary format wins; or a credible survey showing most production agents with automated correctness checks.

## What lowob would do

1. **List every agent in production** and note what each one traces, where the traces go and who reads them.
2. **Instrument with OpenTelemetry** and route through a collector, so the backend is swappable.
3. **Build a 50-case eval set per agent** from real failures and run it on every change.
4. **Turn on online evals for a sample** of live traffic, scored against one outcome the business owner cares about.
5. **Pin and scan** every AI proxy, SDK and MCP server, and record tool versions in traces.

## Common questions

**What is agent observability?**
Agent observability is recording each step an AI agent takes (model calls, tool calls, decisions) with inputs, outputs, timing and cost, so you can see what it did and why. It differs from classic monitoring because the output can be wrong even when the system is healthy.

**What is the difference between observability and evals?** Observability tells you what happened, and evals score whether it was right. In LangChain's survey, 62% of agent teams had step-level tracing but only 37.3% ran evals on live traffic.

**Who bought the LLM observability companies in 2026?** ClickHouse bought Langfuse, Mintlify bought Helicone (sold on to Experiential Labs on December 6, 2026, reported), OpenAI bought Promptfoo (announced March 9, 2026), ServiceNow bought Traceloop, Cisco bought Galileo for Splunk, and Dynatrace bought Arize AI (completed October 1, 2026). CoreWeave already owned Weights & Biases.

**Is Langfuse still open source?**
Yes. After ClickHouse bought Langfuse in January 2026, it said the core remains MIT-licensed and self-hostable, and that Langfuse Cloud continues as a standalone service.

**Are the OpenTelemetry GenAI semantic conventions stable?**
No. As of September 2026, every gen_ai span, metric and attribute was at Development status, and the conventions moved to their own repository in June 2026 without a tagged release. Use them, but pin your library versions.

**How many companies use AI evaluation tools?**
Gartner says 18% of software engineering teams used AI evaluation and observability platforms in 2025 and expects 60% to by 2028.

**What happened in the LiteLLM supply chain attack?**
On March 24, 2026 attackers published malicious LiteLLM versions 1.82.7 and 1.82.8 to PyPI that stole credentials and API keys. The bad release was downloaded more than 40,000 times before being quarantined.

**How much does LLM tracing cost?**
List prices start low: Langfuse Cloud Core is $29 a month with 100k units and $8 per extra 100k, and LangSmith Plus is $39 per seat with 10k base traces. Costs rise with the number of steps per task, so model your bill at several times today's volume.

## Next move

A good place to start is your highest-traffic agent. Pull 20 random traces from last week and score each one by hand as right, wrong or unclear. The share you marked right is your real quality baseline, and the wrong ones are the first cases in your eval set.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Method and limits

This piece combines vendor announcements, the Gartner AEOP findings as reported by Sayari, survey data from LangChain (a vendor, 1,340 responses) and VentureBeat (157 enterprises, self-selected), Datadog's customer telemetry, security research from Island, Help Net Security and InfoQ, and vendor pricing pages checked in November 2026 (Datadog's on December 12). Vendor surveys skew toward their own users, and MCP scan findings are flags for review that haven't been confirmed as vulnerabilities. This is not legal or security advice.

## References

1. ClickHouse, "ClickHouse acquires Langfuse," Jan 2026. https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability
2. Developers Digest, "LLM observability acquisitions 2026." https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026
3. OpenAI, "OpenAI to acquire Promptfoo," Mar 2026. https://openai.com/index/openai-to-acquire-promptfoo/
4. Sayari, on Gartner's AI evaluation and observability recognition, 2026. https://sayari.com/blog/gartner-ai-tprm-category/
5. LangChain, "State of Agent Engineering." https://langchain.com/state-of-agent-engineering
6. VentureBeat, "The agent evaluation gap," Jul 2026. https://venturebeat.com/ai/the-agent-evaluation-gap-enterprise-ai-organizations-have-a-reality-alignment-problem-not-a-coverage-problem-and-most-are-shipping-to-production-anyway
7. Dash0, "OpenTelemetry GenAI semantic conventions explained," Sep 2026. https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained
8. OpenTelemetry, semantic-conventions-genai repository. https://github.com/open-telemetry/semantic-conventions-genai
9. OpenTelemetry, GenAI agent spans. https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/gen-ai-agent-spans.md
10. Datadog, "State of AI Engineering," Apr 2026. https://datadoghq.com/state-of-ai-engineering/
11. Langfuse, pricing. https://langfuse.com/pricing
12. LangChain, LangSmith pricing. https://www.langchain.com/pricing
13. Help Net Security, "LiteLLM PyPI packages compromised in expanding TeamPCP supply chain attacks," Mar 2026. https://www.helpnetsecurity.com/2026/03/25/teampcp-supply-chain-attacks/
14. InfoQ, "LiteLLM supply chain attack," Mar 2026. https://www.infoq.com/news/2026/03/litellm-supply-chain-attack/
15. SecurityBrief UK, "Island flags security concerns in nearly half of MCP servers," Aug 2026. https://securitybrief.co.uk/story/island-flags-security-concerns-in-nearly-half-of-mcp-servers
16. arXiv, "Model Context Protocol Threat Modeling and Analyzing Vulnerabilities to Prompt Injection with Tool Poisoning." https://arxiv.org/html/2603.22489v1

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Watching the Agents in 2027: Observability, Evals and the Consolidation Wave. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/agent-observability-2027/](https://lowob.com/research/agent-observability-2027/)

BibTeX

```
@online{lowob2026agentobservability2027,
  author  = {{lowob RESEARCH}},
  title   = {Watching the Agents in 2027: Observability, Evals and the Consolidation Wave},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-11-30},
  url     = {https://lowob.com/research/agent-observability-2027/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/agent-observability-2027/#figure-1](https://lowob.com/research/agent-observability-2027/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added Datadog's price, which was missing from the cost table, and changed the Helicone advice to match lowob's review of it.
- December 23, 2026: Corrected the count of tools bought in 2026, Promptfoo's status and Splunk's span allowance, and added VentureBeat's July and August survey results.
- Dec 13, 2026: Helicone: added that it was sold on to Experiential Labs on December 6, 2026 (reported by [Dealroom](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/)).
- Nov 30, 2026: First published.
- **Next review, Mar 2027:** re-check OTel GenAI release status, what OpenAI ships from Promptfoo, Dynatrace-Arize and Splunk-Galileo product changes, Langfuse and LangSmith pricing, and any new Gartner research.
