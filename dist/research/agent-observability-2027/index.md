# Watching the Agents in 2027: Observability, Evals and the Consolidation Wave

Source: https://lowob.com/research/agent-observability-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-14
Function: Strategy

> Summary: Only 18% of organizations use AI evaluation tools; Gartner expects 60% by 2028. How agent observability, evals and OpenTelemetry tracing change in 2027.

*Updated December 13, 2026 · Next review: March 2027*

<section id="answer">

**IN SHORT:** In 2026 most of the independent tools for watching AI agents were bought by larger platforms, so in 2027 agent observability becomes a feature of your database, monitoring or IT vendor. Tracing is common (62% of agent teams have step-level traces), but checking whether live answers are correct isn't: only 37% run evaluations on production traffic, and Gartner says just 18% of organizations use eval tools at all. The job for 2027 is to close that gap with open standards so you can switch vendors.

</section>

## Key facts

| Fact | As of | Source |
|---|---|---|
| ClickHouse acquired Langfuse; Langfuse core stays MIT-licensed and Langfuse Cloud continues | Jan 2026 | [ClickHouse](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability) |
| Dynatrace completed its acquisition of Arize AI on October 1, 2026, at about $915 million | Oct 2026 | **lowob** RESEARCH |
| Only 18% of organizations use AI evaluation tools; Gartner expects 60% of software engineering teams to use eval and observability platforms by 2028 | Feb 2026 | [Sayari on Gartner](https://sayari.com/blog/gartner-ai-tprm-category/) |
| 89% of agent teams have some observability and 62% have step-level tracing, but only 37.3% run online evals | Dec 2025 | [LangChain](https://langchain.com/state-of-agent-engineering) |
| Every gen_ai span, metric and attribute in the OpenTelemetry GenAI conventions is still at Development status | Sep 2026 | [Dash0](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained) |
| Malicious LiteLLM versions 1.82.7 and 1.82.8 were uploaded to PyPI on March 24, 2026 | Mar 2026 | [Help Net Security](https://www.helpnetsecurity.com/2026/03/25/teampcp-supply-chain-attacks/) |
| 40.6% of 33,563 scanned MCP server builds had a tool that can access files or credentials, run code or take destructive actions | Aug 2026 | [SecurityBrief](https://securitybrief.co.uk/story/island-flags-security-concerns-in-nearly-half-of-mcp-servers) |
| 50% of surveyed enterprises shipped an agent or LLM feature that passed internal evals and then failed in front of customers | Jul 2026 | [VentureBeat](https://venturebeat.com/ai/the-agent-evaluation-gap-enterprise-ai-organizations-have-a-reality-alignment-problem-not-a-coverage-problem-and-most-are-shipping-to-production-anyway) |

## The short version, in numbers

| Number | What it tells you | Source |
|---|---|---|
| 7 | Observability and eval tools that changed hands (or said they would) between May 2025 and May 2026 | [Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026) |
| 18% to 60% | Eval tool use today versus Gartner's 2028 forecast | [Sayari on Gartner](https://sayari.com/blog/gartner-ai-tprm-category/) |
| 62% vs 37.3% | Teams with step-level tracing versus teams running online evals | [LangChain](https://langchain.com/state-of-agent-engineering) |
| 13 of 20 | Observability tools that state OpenTelemetry or OTLP ingest on their own pages | [Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026) |
| 5% | Enterprises that fully trust automated evaluation today | [VentureBeat](https://venturebeat.com/ai/the-agent-evaluation-gap-enterprise-ai-organizations-have-a-reality-alignment-problem-not-a-coverage-problem-and-most-are-shipping-to-production-anyway) |
| 40,000+ | Downloads of a compromised LiteLLM release before it was pulled | [InfoQ](https://www.infoq.com/news/2026/03/litellm-supply-chain-attack/) |

First, the words. **Observability** means recording what your AI system did: each model call, tool call and step, with timing, cost and inputs. A record of one request end to end is a **trace**; each step inside it is a **span**. **Evals** (evaluations) are tests that score whether the output was good. Observability tells you what happened. Evals tell you whether it was right.

## 1. Who owns agent observability now?

Most of the independent LLM observability market was bought in 2026, so the 2027 choice is between platforms.

Here is what changed hands:

| Tool | Buyer | When | What happened to the product |
|---|---|---|---|
| Langfuse | ClickHouse | Announced Jan 16, 2026 | Core stays MIT-licensed and self-hostable; Langfuse Cloud continues as a standalone service ([ClickHouse](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability)) |
| Helicone | Mintlify, then Experiential Labs | Announced Mar 3, 2026; sold on Dec 6, 2026 (reported) | Maintenance mode under Mintlify: security fixes, new models and bug fixes still ship ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)). Sold on to Experiential Labs on December 6, 2026 (reported by [Dealroom](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/)) |
| Promptfoo | OpenAI | Announced Mar 9, 2026 | To be folded into OpenAI Frontier; OpenAI says it will keep developing the open-source project ([OpenAI](https://openai.com/index/openai-to-acquire-promptfoo/)) |
| Traceloop (OpenLLMetry) | ServiceNow | Announced Mar 2026, completed May 2026 per ServiceNow | Feeds ServiceNow's AI Control Tower; OpenLLMetry stays Apache 2.0 ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)) |
| Galileo | Cisco (Splunk) | Completed May 22, 2026 | Folded into Splunk Observability ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)) |
| Arize AI | Dynatrace | Agreed Aug 13, 2026, completed Oct 1, 2026 (about $915M) | Part of Dynatrace (**lowob** RESEARCH) |
| Weights & Biases (Weave) | CoreWeave | Completed May 5, 2025 | Weave docs and pricing now sit under CoreWeave ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)) |
| Humanloop | Team joined Anthropic | Platform sunset Sep 8, 2025 | Shut down; customers had to export prompts, datasets and eval history ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)) |

Most prices weren't disclosed. The two known figures are Arize at about $915 million and Traceloop at a reported $60 million to $80 million (both **lowob** RESEARCH from deal reporting). Langfuse's scale at the time of sale is a clue to why buyers paid up: 23.1 million SDK installs a month, 6 million Docker pulls and use at 63 of the Fortune 500 ([ClickHouse](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability)).

The buyers fall into three groups. Data platforms (ClickHouse) want the storage bill, because traces are big. Monitoring vendors (Dynatrace, Cisco's Splunk) want AI to sit next to the rest of your application monitoring. IT and model vendors (ServiceNow, OpenAI) want governance and testing inside their own platform. For the wider deal picture, see [AI consolidation in 2027](https://lowob.com/research/ai-consolidation-2027/).

If you already know this: the 2027 risk is roadmap drift, since none of these tools is disappearing. A tool bought by a monitoring vendor gets built for that vendor's customers, and features you relied on as a standalone user can stall. Pick the platform whose owner's incentives match yours, and keep your traces in a format you can move.

## 2. Tracing is common. Checking answers is not.

Most teams can see what their agent did. Far fewer check, automatically, whether it was right.

LangChain surveyed 1,340 people building agents between November 18 and December 2, 2025. 57.3% had agents in production and another 30.4% were building toward it. 89% had some observability and 62% had detailed tracing of individual agent steps and tool calls. But only 52.4% ran offline evals on test sets and 37.3% ran online evals on live traffic. Quality was the top barrier to production, cited by 32% ([LangChain](https://langchain.com/state-of-agent-engineering)).

*Chart: **lowob** RESEARCH. Source: LangChain State of Agent Engineering, 1,340 responses, Nov to Dec 2025.*

![Bar chart: 89% of agent teams have any observability, 62% have step-level tracing, 52.4% run offline evals and 37.3% run online evals.](https://lowob.com/assets/research/2027/agent-observability-2027-1.svg)

Chart: **lowob** RESEARCH. [Link to this chart](#figure-1)

A smaller enterprise sample tells the same story with sharper edges. VentureBeat's June 2026 survey of 157 enterprises (self-selected, so directional) found 50% had shipped an agent or LLM feature that passed internal evals and then caused a customer-facing failure in the past year. Only 5% fully trust automated evaluation. 51% monitor only whether the system is running, not whether outputs are correct, and the authors estimate about three-quarters have no automated real-time check of correctness in production ([VentureBeat](https://venturebeat.com/ai/the-agent-evaluation-gap-enterprise-ai-organizations-have-a-reality-alignment-problem-not-a-coverage-problem-and-most-are-shipping-to-production-anyway)).

Note the most-cited reason evals fail: poor alignment with real-world outcomes (29%). In those cases the test passed because the test itself was wrong.

The 2027 gap runs from "we can see it" to "we know it was right." Closing it takes online evals on a sample of real traffic, tied to an outcome a customer would recognize.

## 3. What does Gartner say about AI evaluation and observability?

Gartner now treats evals and observability as one software category, and expects adoption to more than triple.

Gartner published its first Market Guide for AI Evaluation and Observability Platforms (AEOP) on February 2, 2026. A Market Guide is Gartner's early-stage category report, before a full Magic Quadrant ranking. The headline numbers: only 18% of organizations use AI evaluation tools to test the AI applications they deploy, and Gartner's planning assumption is that by 2028, 60% of software engineering teams will use AI evaluation and observability platforms ([Sayari on Gartner](https://sayari.com/blog/gartner-ai-tprm-category/)).

*Chart: **lowob** RESEARCH. Source: Gartner Market Guide for AI Evaluation and Observability Platforms, Feb 2026, via Sayari.*

![Few organizations test AI today; Gartner expects most software teams to by 2028: 18% of organizations use AI evaluation tools (2026); Gartner forecasts 60% of software engineering teams will use evaluation and observability platforms by 2028.](https://lowob.com/assets/research/2027/agent-observability-2027-2.svg)

Chart: **lowob** RESEARCH. [Link to this chart](#figure-2)

The two numbers measure slightly different groups (organizations today, software teams in 2028), so the jump shows direction. Don't do arithmetic on it. Gartner also published its first Magic Quadrant for AI Governance Platforms on June 16, 2026, with IBM, ServiceNow and Truyo as Leaders (**lowob** RESEARCH). Governance and observability are converging: ServiceNow bought Traceloop to feed exactly that governance product. The policy side is covered in [AI governance in 2027](https://lowob.com/research/ai-governance-2027/).

There's a harder number in the background. Gartner has said more than 40% of agentic AI projects will be canceled by the end of 2027 (**lowob** RESEARCH). Weak measurement is one of the reasons: if you can't show an agent is right, you can't defend its budget.

## 4. Is OpenTelemetry for AI agents ready?

OpenTelemetry (OTel) is becoming the common format for AI traces, but its AI conventions are not stable yet. Use it, and pin versions.

OpenTelemetry is the open standard most monitoring tools use to send and receive traces. Its "semantic conventions" are agreed names for fields, so a span from one tool means the same thing in another. The GenAI conventions cover model calls, agents, tool calls and MCP (Model Context Protocol, the standard way agents connect to tools).

Two facts matter for 2027. First, on June 12, 2026, with release 1.42.0, the GenAI conventions moved out of the core OpenTelemetry repository into a dedicated one, and the old spec pages are now redirect stubs ([Dash0](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained)). The new repository has no tagged release and its README still lists the schema URL as "TODO" ([GitHub](https://github.com/open-telemetry/semantic-conventions-genai)). Second, every gen_ai span, metric and attribute is at Development status, meaning names "can change between releases" without compatibility guarantees ([Dash0](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained)).

The agent conventions now define spans such as create_agent, invoke_agent, invoke_workflow and plan, all at Development status ([GitHub](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/gen-ai-agent-spans.md)).

Adoption is ahead of stability. 13 of 20 observability tools in one directory state OpenTelemetry or OTLP (the OTel wire protocol) ingest on their own pages ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)). OpenAI Codex, Claude Code and VS Code Copilot emit GenAI telemetry, though Claude Code's traces are in beta. OpenLLMetry, which predates the conventions, has not fully converged, so mixed setups can end up with two naming schemes for the same data ([Dash0](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained)). The explainer goes field by field: [OpenTelemetry GenAI semantic conventions explained](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/).

For practitioners: pin your instrumentation library version, use its stability opt-in where it has one, and map attributes in your collector rather than in application code. That way a rename is one config change. On the buying side, require OTel or OTLP ingest from any new vendor in 2027 and budget for one attribute migration when the conventions stabilize.

## 5. Evals move from notebooks into CI and production

Evals used to be a one-off spreadsheet. They are turning into a release gate (a test that must pass before code ships) and a production monitor.

The acquisitions show where evals are going. OpenAI said Promptfoo's technology will bring automated red-teaming (attacking your own system to find weaknesses), security testing inside development workflows, and reporting for compliance into its Frontier platform. Promptfoo's tools are used by more than 25% of Fortune 500 companies ([OpenAI](https://openai.com/index/openai-to-acquire-promptfoo/)). ServiceNow put OpenLLMetry behind a runtime monitor of agent behavior ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)).

Spending follows. In VentureBeat's survey, production observability tooling was the top area for spending growth (30%), ahead of human review workflows (26%) and automated eval pipelines (16%) ([VentureBeat](https://venturebeat.com/ai/the-agent-evaluation-gap-enterprise-ai-organizations-have-a-reality-alignment-problem-not-a-coverage-problem-and-most-are-shipping-to-production-anyway)). The same survey found 66% either already allow (34%) or are working toward (33%) deploying agent changes with no human sign-off. Shipping without a human in the loop only works if the automated checks are good, and only 5% trust them fully today.

A practical 2027 setup has three layers:

| Layer | When it runs | What it checks | Who owns it |
|---|---|---|---|
| Offline eval set | Every pull request (CI) | 50 to 500 known cases with expected outcomes | Engineering |
| Online eval sample | Continuously, on a share of live traffic | Correctness, policy, cost per task | Engineering plus the business owner |
| Human review queue | Daily or weekly | Flagged and random traces | The team that owns the outcome |

The case counts and structure are **lowob** RESEARCH rules of thumb; no standard exists yet. For how to build the eval set, see [how to evaluate an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/) and [what are AI evals](https://lowob.com/research/what-are-ai-evals/).

Treat your eval set like a test suite. If last week's customer complaint isn't in it yet, it isn't working.

## 6. What does tracing cost?

Tracing gets expensive at volume because agents produce many spans per task. Price it at the volume you expect in 2027.

Datadog's telemetry shows why volumes rise. In its April 2026 report, average tokens per request more than doubled for the median customer and quadrupled at the 90th percentile in a year, more than 70% of organizations used three or more models, and agent framework adoption rose from about 9% to almost 18% of organizations ([Datadog](https://datadoghq.com/state-of-ai-engineering/)). More steps per request means more spans to store.

Published list prices, checked November 2026:

| Tool | Entry paid plan | Included | Overage | Retention | Source |
|---|---|---|---|---|---|
| Langfuse Cloud Core | $29/month | 100k units/month | $8 per 100k units | 90 days | [Langfuse](https://langfuse.com/pricing) |
| Langfuse Cloud Pro | $199/month | 100k units/month | $8 per 100k units | 3 years | [Langfuse](https://langfuse.com/pricing) |
| LangSmith Plus | $39/seat/month | 10k base traces/month | Pay as you go, rate not shown on page | 14 days base, 180 days extended | [LangChain](https://www.langchain.com/pricing) |
| Splunk Agent Observability (formerly Galileo) | From $100/month | 1.2 million spans, billed annually | Not shown | Not shown | [Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026) |

Datadog's LLM Observability price was not readable on its pricing page when checked, so it is left out.

A worked example at Langfuse's listed rate: 10 million units a month on the Core plan is $29 plus 99 blocks of 100k at $8, or about $821 a month (**lowob** RESEARCH calculation; check for volume discounts). The exact figure matters less than the shape: the bill scales with steps, and agents add steps. For a fuller comparison, see [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/).

Two cost controls matter in 2027. Sample: keep every trace that errors or gets flagged, and a fixed share of the rest. And watch retention: 14 days is enough for debugging but not for an audit trail. Before you sign anything, model the bill at 3x and 10x today's traffic.

## 7. Security: the observability stack is now an attack surface

The tools that sit between your app and the model often hold your API keys. In 2026 attackers noticed.

On March 24, 2026, malicious LiteLLM versions 1.82.7 and 1.82.8 were uploaded to PyPI (the Python package index), in an attack attributed to the TeamPCP group, which had compromised Aqua's Trivy security scanner days earlier ([Help Net Security](https://www.helpnetsecurity.com/2026/03/25/teampcp-supply-chain-attacks/)). LiteLLM is a popular proxy that routes calls to many model providers. The payload stole SSH keys, cloud credentials, Kubernetes configs, API keys and crypto wallets. The compromised version was downloaded more than 40,000 times; it was found when a developer's machine crashed after a local MCP server pulled the latest LiteLLM, and it was quarantined about 40 minutes after being reported ([InfoQ](https://www.infoq.com/news/2026/03/litellm-supply-chain-attack/)).

MCP servers carry similar risk. Island scanned 33,563 MCP server builds covering 475,865 tools. 49% had at least one non-informational finding, 40.6% had a tool that could access files or credentials, execute code or take destructive actions, and 6.6% listened on a network-exposed address. Island counts these as flags for review; none has been confirmed as a vulnerability. 84% of packages with a known maintainer count had a single maintainer ([SecurityBrief](https://securitybrief.co.uk/story/island-flags-security-concerns-in-nearly-half-of-mcp-servers)).

*Chart: **lowob** RESEARCH. Source: Island scan of 33,563 MCP server builds, via SecurityBrief, Aug 2026.*

![Horizontal bar chart: of 33,563 MCP server builds, 49% had a non-informational finding, 40.6% had a tool that can touch files, credentials or code or delete, 36% matched a priority review rule, 7.8% showed code execution patterns and 6.6% listened on a network-exposed host.](https://lowob.com/assets/research/2027/agent-observability-2027-3.svg)

Chart: **lowob** RESEARCH. [Link to this chart](#figure-3)

Academic work points the same way: in one test of seven MCP clients, five lacked static validation of tool descriptions, which is how "tool poisoning" (hiding malicious instructions in a tool's description) gets through ([arXiv](https://arxiv.org/html/2603.22489v1)).

For observability, this means two things. Your traces should record which tool and which version of it each agent called, so you can answer "were we exposed?" in minutes. And the tracing library itself is a dependency to pin and scan, like every proxy and SDK. A trace in 2027 doubles as a security log. See the [AI agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/).

## 8. Open source after the buyouts

The main open-source projects survived their acquisitions with licenses intact, which is your exit route.

Langfuse core stays MIT-licensed and free to self-host ([ClickHouse](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability)). OpenLLMetry stays Apache 2.0, Promptfoo's README says it remains MIT-licensed, and the Weave repository remains Apache 2.0 ([Developers Digest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026)). Helicone went into maintenance mode under Mintlify and was sold on to Experiential Labs on December 6, 2026 (reported), so treat it as stable but not growing.

Licenses can change later, but a fork of the last permissive version stays available. The bigger practical risk is that the hosted version and the open-source version drift apart. The list of [open-source LLM observability tools](https://lowob.com/research/open-source-llm-observability-tools/) tracks which are still actively developed.

## 9. What should buyers ask an observability vendor in 2027?

| Question | Good answer | Why |
|---|---|---|
| Do you accept OTLP and OTel GenAI attributes? | Yes, natively, with a documented version | Lets you switch vendors without re-instrumenting |
| Can we export raw traces and eval results? | Yes, in bulk, in an open format | Your eval history is the asset; Humanloop customers had to export in a hurry |
| Can we self-host? | Yes, or a clear data residency option | Traces contain prompts and customer data |
| How do you run online evals? | On a configurable sample of live traffic, with custom scorers | This is the gap most teams have |
| What happens to pricing if usage triples? | A published overage rate and volume tiers | Agents multiply spans |
| What does your new owner plan for this product? | A named roadmap and support commitment | Seven tools changed hands in a year |

## Three scenarios for 2027

| Scenario | What happens | Signs it's happening |
|---|---|---|
| **Base case (lowob view)** | Agent observability is bought as part of a monitoring, data or IT platform. OTel becomes the default way traces move between tools. Online evals spread from AI-native teams to enterprises, but most production agents still lack automated correctness checks by year end. | Monitoring vendors bundle AI tracing into existing contracts; procurement checklists ask for OTel; eval tooling appears as a budget line. |
| **Upside** | The OTel GenAI conventions stabilize, evals become a standard release gate, and Gartner-style adoption rises fast toward the 60% forecast. | A tagged stable release of the GenAI conventions; a Magic Quadrant for the category; surveys showing online eval use above half of agent teams. |
| **Downside** | A major agent failure or supply-chain attack forces heavy-handed controls; budgets go to security tools instead of quality; agent projects get cut instead of fixed. | Another LiteLLM-style compromise in a widely used AI package; more cancellations in line with Gartner's 40% forecast. |

## Key dates to watch

| When | What | Why it matters |
|---|---|---|
| Ongoing, no date set | First tagged release of the OTel GenAI conventions repository | Signals when attribute names stop moving ([GitHub](https://github.com/open-telemetry/semantic-conventions-genai)) |
| Early 2027 | Close of OpenAI's Promptfoo deal, if not already confirmed | Shows how fast evals move inside a model vendor's platform (**lowob** RESEARCH) |
| 2027 | First product releases from Dynatrace with Arize, and Splunk with Galileo | Tells you whether standalone users get investment or migration notices (**lowob** RESEARCH) |
| Dec 2, 2027 | EU AI Act high-risk obligations for stand-alone systems | Logging and monitoring become legal requirements for some uses (**lowob** RESEARCH) |
| End of 2027 | Gartner's forecast that 40%+ of agentic AI projects are canceled | A test of whether measurement saved projects or didn't (**lowob** RESEARCH) |

## The case against this view

The strongest argument against "observability becomes a platform feature" is that the platforms are slow and AI tooling moves fast. Independent tools may keep winning on features, especially for small teams that don't own Datadog or Splunk contracts. LangChain, which sells LangSmith, raised $300 million in November 2026 (**lowob** RESEARCH), so at least one well-funded independent remains.

A second argument: evals may not need a separate category at all. If model vendors (OpenAI with Promptfoo) ship good-enough testing inside their platforms, many teams will never buy a standalone tool.

Platform bundling still looks likely to win in 2027 for enterprises, because the buyer is the person who already owns the monitoring contract. Smaller AI-native teams will keep using independents and open source.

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

## What **lowob** would do

1. **List every agent in production** and note what each one traces, where the traces go and who reads them.
2. **Instrument with OpenTelemetry** and route through a collector, so the backend is swappable.
3. **Build a 50-case eval set per agent** from real failures and run it on every change.
4. **Turn on online evals for a sample** of live traffic, scored against one outcome the business owner cares about.
5. **Pin and scan** every AI proxy, SDK and MCP server, and record tool versions in traces.

## Common questions

**What is agent observability?** Agent observability is recording each step an AI agent takes (model calls, tool calls, decisions) with inputs, outputs, timing and cost, so you can see what it did and why. It differs from classic monitoring because the output can be wrong even when the system is healthy.

**What is the difference between observability and evals?** Observability tells you what happened. Evals score whether it was right. In LangChain's survey, 62% of agent teams had step-level tracing but only 37.3% ran evals on live traffic.

**Who bought the LLM observability companies in 2026?** ClickHouse bought Langfuse, Mintlify bought Helicone (sold on to Experiential Labs on December 6, 2026, reported), OpenAI announced it would buy Promptfoo, ServiceNow bought Traceloop, Cisco bought Galileo for Splunk, and Dynatrace bought Arize AI (completed October 1, 2026). CoreWeave already owned Weights & Biases.

**Is Langfuse still open source?** Yes. After ClickHouse bought Langfuse in January 2026, it said the core remains MIT-licensed and self-hostable, and that Langfuse Cloud continues as a standalone service.

**Are the OpenTelemetry GenAI semantic conventions stable?** No. As of September 2026, every gen_ai span, metric and attribute was at Development status, and the conventions moved to their own repository in June 2026 without a tagged release. Use them, but pin your library versions.

**How many companies use AI evaluation tools?** Gartner says only 18% of organizations use AI evaluation tools today and expects 60% of software engineering teams to use AI evaluation and observability platforms by 2028.

**What happened in the LiteLLM supply chain attack?** On March 24, 2026 attackers published malicious LiteLLM versions 1.82.7 and 1.82.8 to PyPI that stole credentials and API keys. The bad release was downloaded more than 40,000 times before being quarantined.

**How much does LLM tracing cost?** List prices start low: Langfuse Cloud Core is $29 a month with 100k units and $8 per extra 100k, and LangSmith Plus is $39 per seat with 10k base traces. Costs rise with the number of steps per task, so model your bill at several times today's volume.

## Next move

Pick your highest-traffic agent and pull 20 random traces from last week. Score each one by hand: right, wrong or unclear. That number is your real quality baseline, and the wrong ones are the first 20 cases in your eval set.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Method and limits

This piece combines vendor announcements, the Gartner AEOP findings as reported by Sayari, survey data from LangChain (a vendor, 1,340 responses) and VentureBeat (157 enterprises, self-selected), Datadog's customer telemetry, security research from Island, Help Net Security and InfoQ, and vendor pricing pages checked in November 2026. Vendor surveys skew toward their own users. Deal values for Arize and Traceloop come from deal reporting that was not re-fetched, and are labeled **lowob** RESEARCH. MCP scan findings are flags for review and haven't been confirmed as vulnerabilities. This is not legal or security advice.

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

## Changelog

- Dec 13, 2026: Helicone: added that it was sold on to Experiential Labs on December 6, 2026 (reported by [Dealroom](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/)).
- Nov 30, 2026: First published.
- **Next review, Mar 2027:** re-check OTel GenAI release status, Promptfoo close, Dynatrace-Arize and Splunk-Galileo product changes, Langfuse and LangSmith pricing, and any new Gartner research.

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser.

[Build my stack →](https://lowob.com/synapse/stack/)
