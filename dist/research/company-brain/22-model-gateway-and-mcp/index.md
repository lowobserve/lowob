# How do you switch AI models without rebuilding?

Source: https://lowob.com/research/company-brain/22-model-gateway-and-mcp/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: An LLM gateway routes, logs and caps every model call so you can switch models in one place. Plus MCP and open standards for your tools.

If every model call goes through one gateway you control, and your tools connect on open standards, you can change a model without breaking anything.

*Updated December 23, 2026 · Next review: June 2027*

The 60-second version

An LLM gateway is one layer every model call goes through, so you can route, log, cap and switch models in one place. Models change faster than anything else in your stack, since they improve, get cheaper, get retired on the vendor's schedule and occasionally get worse at your work after an update. So don't wire them in directly, and put every call behind the **gateway**. Connect agents to your tools and data through **open standards**, especially the Model Context Protocol (MCP), so you can swap tools too. With both in place, you change a model by running your scored tasks on the new one ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)) and then changing the configuration, and nothing has to be rebuilt. If you're at stage 1, you can start with one model called directly and a monthly cap, and add the gateway at stage 2, or earlier once a second agent, a second model, usage cost or data masking makes it worth running.

**Do this first:** **List every agent and the model it calls.**

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| 46.9% of 1,636 technology decision makers said their organization's AI spend was over budget | Sep 2026 | [Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/) |
| In 2026 several LLM observability tools changed hands: Langfuse to ClickHouse (Jan), Helicone to Mintlify (Mar, into maintenance mode), then to Experiential Labs (December 6, 2026, reported), Galileo to Splunk (completed by May) | 2026 | [HackerNoon](https://hackernoon.com/two-acquisitions-deep-two-still-standing-whats-really-happening-to-open-source-llm-observability); [Towards AI](https://pub.towardsai.net/the-llm-observability-land-grab-of-2026-477ac3624389); [Dealroom](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/) |
| Atlassian said MCP calls rose 400% in its fourth quarter of fiscal 2026, as users and agents reached its Teamwork Graph from other platforms (vendor-reported) | Aug 2026 | [Nasdaq, Atlassian Q4 call](https://www.nasdaq.com/articles/atlassian-q4-earnings-call-highlights) |

![With and without a gateway: what changes when you switch a model.](https://lowob.com/assets/research/company-brain/22-model-gateway-and-mcp-1.svg)

Chart: **lowob** RESEARCH.

## Why do models need a layer in front of them?

Four things happen to models that you don't control:

| Event | What it does to you |
| --- | --- |
| **A better or cheaper model appears** | You want to switch, but every agent calls the old one directly |
| **A model is retired** | Vendors retire models on their own schedule ([AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)); agents break on the date |
| **A model update changes behavior** | Quality on your work moves, up or down, without warning |
| **Costs spike** | Usage grows with success; 46.9% of technology decision makers in a September 2026 Futurum survey said AI spend was over budget |

Without a gateway you have to edit every agent each time one of these happens, but with one you run your tests and change a single setting.

## What does an LLM gateway do?

![Six jobs of a gateway: route, switch, log, cap, fall back, protect.](https://lowob.com/assets/research/company-brain/22-model-gateway-and-mcp-2.svg)

Chart: **lowob** RESEARCH.

A gateway is a thin service every model call goes through. It does six jobs:

| Job | What it means |
| --- | --- |
| **Route** | Each agent asks for a role ("drafting," "classification"); the gateway decides which model serves it |
| **Switch** | Change the model behind a role in one place |
| **Log** | Every call: agent, model, input size, output size, cost, time, errors |
| **Cap** | Monthly limits per agent and overall, with an alert at 80% and a hard stop at 100% |
| **Fall back** | If a model is down or slow, use a named backup |
| **Protect** | Strip or mask data that shouldn't leave (for example, personal data for a model your contracts don't allow) |

You can use a managed gateway, an open-source one you host, or the routing features some platforms include. The [run and govern picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) list options. Score any choice on the scorecard ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)), and note that the 2026 acquisitions of observability tools mean ownership checks ([Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/)) matter here too.

## Roles in place of model names

The most useful habit here is that agents never name a model, only a role.

| Role | Typical needs | Example assignment |
| --- | --- | --- |
| **Drafting** | Quality writing, your voice | A strong general model |
| **Classification and triage** | Fast, cheap, consistent | A small, fast model |
| **Long documents** | Large context, careful reading | A model strong on long context |
| **Reasoning** | Multi-step judgment | A strong reasoning model |
| **Extraction** | Structured output from text | A small model with structured output |
| **Sensitive data** | Stays within approved boundaries | A model under the right contract, or local |

You assign models to roles in the gateway, so when a better classification model comes along, you run the classification tasks from your scored set on it and, if it passes, change one row.

## How do you switch models safely?

![Seven steps to switch a model safely.](https://lowob.com/assets/research/company-brain/22-model-gateway-and-mcp-3.svg)

Chart: **lowob** RESEARCH.

| Step | What |
| --- | --- |
| 1 | Pick the role and the candidate model |
| 2 | Run the scored tasks for that role on the current model (baseline) and the candidate |
| 3 | Compare scores; check restraint tasks especially ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)) |
| 4 | Compare cost and speed from the gateway logs |
| 5 | Switch a small share of traffic, or one agent, for a week |
| 6 | Switch fully; keep the old model as fallback for a month |
| 7 | Record the decision and why ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)) |

## Open standards for tools: MCP

A gateway lets you swap models, and open standards do the same job for tools.

The [Model Context Protocol](https://lowob.com/research/what-is-the-model-context-protocol/) is an open standard for how AI applications and agents connect to tools and data. If a tool offers an MCP server, any MCP-capable agent or assistant can use it, and an agent built on MCP can reach any tool that offers one. Adoption grew through 2026, and Atlassian, for example, [said MCP calls rose 400%](https://www.nasdaq.com/articles/atlassian-q4-earnings-call-highlights) in its fourth quarter of fiscal 2026.

For a company brain, here's what MCP gets you:

| Benefit | Example |
| --- | --- |
| **One way to connect** | Your CRM, docs and memory store all reachable by the same agents |
| **Swappable assistants** | Change which assistant your team uses without rewiring every tool |
| **Swappable tools** | Replace the CRM and keep the agents |
| **Your own data as a source** | Expose your glossary, decision log or scored tasks to any approved agent |

### MCP and permissions

MCP doesn't decide who's allowed to do what, so that's still up to you. When you connect an MCP server:

- Give it the **least access** its job needs ([Chapter 6](https://lowob.com/research/company-brain/06-owners-and-permissions/)).
- Prefer **read-only** connections unless the agent's spec says it may write ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)).
- Use **separate credentials** for agents, never a person's login.
- **Log** what's called, through the gateway or the server.
- Treat **third-party MCP servers** like any vendor: check who runs them and what they can reach.

## Other open standards worth preferring

| Standard | Covers |
| --- | --- |
| **OpenTelemetry** | Traces and logs, including LLM calls, so observability tools are swappable |
| **Documented REST APIs and webhooks** | Reading, writing and reacting to changes |
| **Single sign-on (SAML, OIDC)** | One place to manage access |
| **Open data formats** | CSV, JSON, Markdown for export |

## What changes from stage 1 to stage 2?

| Stage | Models | Tools |
| --- | --- | --- |
| **Stage 1** | One model, called directly by your assistant; a monthly cap set in the vendor's console | Native connectors; MCP where your assistant supports it |
| **Stage 2** | A gateway with roles, logs, caps and fallbacks | MCP servers for your core systems, with agent credentials and logging |

It's worth moving to the gateway early if you have more than one agent or more than one model, usage costs you'd notice, or customer data that needs masking.

## What should you watch in the gateway logs?

| Signal in gateway logs | Might mean |
| --- | --- |
| Cost per agent rising faster than volume | Prompts growing, or retries |
| Error rate climbing | Model or provider issues; time to use fallback |
| Latency rising | Provider load; consider routing |
| One agent's calls suddenly zero | It has silently stopped ([Chapter 23](https://lowob.com/research/company-brain/23-failure-modes/)) |
| Input size jumping | Too much context being sent; a retrieval problem |

## Data boundaries: what may go to which model

Some company data shouldn't go to every model, so write a short data-boundary table and enforce it in the gateway:

| Data class | Examples | Allowed models |
| --- | --- | --- |
| **Public** | Published content, public signals | Any approved model |
| **Internal** | Glossary, processes, non-client documents | Approved models under a business agreement |
| **Customer** | CRM records, meeting notes, tickets | Only models whose terms meet your customer contracts (no training on your data, agreed data location) |
| **Sensitive** | Financials, personal data, anything under NDA | Named models only, or masked before sending, or a local model |

The gateway's "protect" job is what applies the table. It masks personal data, blocks sensitive classes from models that aren't approved for them and logs what was sent. At the monthly review, check the table against your customer contracts ([Chapter 24](https://lowob.com/research/company-brain/24-running-it/)).

## Does this look different in your kind of business?

| Business | Why the gateway matters | First role to set up |
| --- | --- | --- |
| **B2B software** | Several agents and models; usage costs visible | Classification (cheap) and drafting (quality) |
| **Consultancy or agency** | Client data boundaries | Drafting with masking for sensitive clients |
| **Fintech or regulated** | Data classes and audit trails | Every role, with data-class rules |
| **Community-led product** | Spiky volume in incidents | Triage with a cheap fast model and a fallback |
| **Service business** | Usually not needed | One model with a cap |

## Questions to ask a gateway or MCP vendor

1. Who owns your company, and what have you committed to in writing about pricing and open source?
2. Can we export all logs in an open format?
3. Can we set hard caps per agent, per role and overall?
4. How do you mask or block data classes?
5. Do you support OpenTelemetry for traces?
6. For MCP servers: what can the server reach, and can we restrict it to read-only?
7. What happens to our traffic if your service is down?

Then score the answers on the scorecard ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)).

## Which chapters does the gateway connect to?

The gateway and open standards keep models and tools replaceable for the rest of the build.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 4: Stage 1 to stage 2](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/) | Stage 2 brings the gateway |
| Needs | [Chapter 8: Ownership and exit](https://lowob.com/research/company-brain/08-ownership-and-exit/) | Open standards for exit |
| Needs | [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) | Scored tasks for switching |
| Feeds | [Chapter 23: Failure modes](https://lowob.com/research/company-brain/23-failure-modes/) | Lock-in and cost-creep safeguards |
| Feeds | [Chapter 24: Running it](https://lowob.com/research/company-brain/24-running-it/) | Costs at the monthly review |
| Feeds | [Chapter 25: Cost and the 90-day plan](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/) | Usage costs |

## What does good look like at 30, 60 and 90 days?

![What good looks like for a gateway at 30, 60 and 90 days: Day 30: Every agent's model listed; Day 60: Gateway live (if needed); Day 90: One model switched or tested through the routine.](https://lowob.com/assets/research/company-brain/22-model-gateway-and-mcp-4.svg)

Chart: **lowob** RESEARCH.

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Every agent's model listed; calls renamed to roles; caps set | Caps missing: set them at the vendor today |
| 60 | Gateway live (if needed); logs reviewed weekly | Cost per agent rising faster than volume: check prompts |
| 90 | One model switched or tested through the routine | Switching still means editing agents: finish the role names |

## Why do teams resist a gateway?

**"We only use one model, so we don't need this."** In that case, start with a cap and role names in your agents' instructions, and add the gateway when a second model or agent shows up.

**"A gateway is another vendor to manage."** It is, but it's one vendor that makes every model vendor easier to manage, and you score it like any other tool.

**"MCP is too new."** It dates from November 2024, and OpenAI, Microsoft and Google Cloud had all backed it by November 2025 ([how MCP came about](https://lowob.com/research/how-mcp-came-about/)). Prefer it where it's available and keep APIs as a fallback.

**"Masking data will break the agent."** Only mask what the data-class table requires, and once masking is on, test it with your scored tasks.

**"Switching models is risky."** Being stuck when a model is retired is riskier, and the seven steps turn switching into a routine.

## What do the first two weeks look like?

It takes about ten working days to get from direct model calls to roles and caps.

| Day | Do | Output |
| --- | --- | --- |
| 1 | List every agent and the model it calls | Inventory |
| 2 | Define roles | Role list |
| 3 | Rename model calls to roles | Roles in instructions |
| 4 | Set caps and alerts at the vendor | Caps |
| 5 | Write the data-class table | Boundaries |
| 6 | Choose a gateway if needed; score it | Choice |
| 7 | Route one agent through the gateway | First logs |
| 8 | Route the rest | All logged |
| 9 | Connect core tools through MCP, read-only where possible | Standard connections |
| 10 | Run the switch routine once as practice | Routine tested |

## A closer look: choosing the model for each role

Here's a practical way to assign models to roles, going by your own tests instead of leaderboards:

| Step | What |
| --- | --- |
| 1 | List the roles your agents need |
| 2 | For each role, shortlist two or three models: one strong, one cheap and fast, one you can run under stricter data terms |
| 3 | Run the scored tasks for that role on each |
| 4 | Record quality, restraint failures, cost per task and speed |
| 5 | Pick the cheapest model that meets your quality bar with zero restraint failures |
| 6 | Set the next-best as fallback |
| 7 | Re-run quarterly, and whenever a vendor announces a new model or a retirement |

You'll likely find that the cheapest acceptable model is good enough for classification, triage and extraction, while anything a client will read is worth paying for a stronger one. If a lot of your volume is the first kind, that split can bring your usage costs down, and the gateway logs will show you by how much.

## Three ways to put a gateway in place

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Model gateways](https://lowob.com/synapse/stack/#dir-gate), [Frameworks and standards](https://lowob.com/synapse/stack/#dir-frame), [Model providers](https://lowob.com/synapse/stack/#dir-models) in the **lowob** SYNAPSE directory, and the [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch22-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks ten questions and gives you a starting stack by layer.

## More from lowob RESEARCH

- [What is an LLM gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [Best LLM gateways](https://lowob.com/research/best-llm-gateways/)
- [What is model routing?](https://lowob.com/research/what-is-model-routing/)
- [What is LLM observability?](https://lowob.com/research/what-is-llm-observability/)

## If you already know this:

Name roles in every agent and keep the model names in one place. Put the gateway in as soon as you have two agents or two models, and make "switch a model" a seven-step routine that starts with scored tasks and ends with a decision record. For tools, go with MCP and other open standards where you can, connect them with least-privilege agent credentials, and check who owns any third-party MCP server or gateway, the way you would with any vendor.

## What lowob would do

1. **List every agent and the model it calls.**
2. **Rename calls to roles.**
3. **Set monthly caps** with 80% alerts, at the vendor or the gateway.
4. **Add a gateway** once you have two agents or two models.
5. **Connect core tools through MCP** with read-only agent credentials where possible.
6. **Write the switch routine** and run it at the next model announcement.

## Worksheet: roles and models

| Role | Agents using it | Current model | Fallback | Monthly cap | Scored tasks for this role |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Common questions

**What is an LLM gateway?**
A layer every model call goes through, which routes calls to models, logs them, enforces cost caps, falls back when a model fails and lets you switch models in one place.

**Do small companies need an AI gateway?** Not on day one. Add one once you have more than one agent or model, costs you'd notice or data that needs masking.

**What is MCP?**
The Model Context Protocol, an open standard for connecting AI agents and assistants to tools and data, so tools and assistants can be swapped without rewiring.

**How do we switch AI models safely?**
Run your scored tasks on the current and candidate model, compare quality, restraint, cost and speed, switch a small share first, keep a fallback, and record the decision.

**What happens when a model is retired?** Any agent that calls it directly will break, but with a gateway and roles you just run your tests on a replacement and assign it to the role.

## Next move

List your agents and the models they call today. Then read [Chapter 23: what breaks, and the safeguard for each](https://lowob.com/research/company-brain/23-failure-modes/). To set up the gateway together, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch22) and start with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) · Next: [Chapter 23: What breaks](https://lowob.com/research/company-brain/23-failure-modes/)

## Sources

- [Futurum: 46.9% of enterprises report AI spend over budget in 2H 2026](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)
- [HackerNoon: Two acquisitions deep, two still standing (2026)](https://hackernoon.com/two-acquisitions-deep-two-still-standing-whats-really-happening-to-open-source-llm-observability)
- [Towards AI: The LLM observability land grab of 2026](https://pub.towardsai.net/the-llm-observability-land-grab-of-2026-477ac3624389)
- [Nasdaq: Atlassian Q4 earnings call highlights (Aug 2026)](https://www.nasdaq.com/articles/atlassian-q4-earnings-call-highlights)
- [Dealroom: Experiential Labs acquires Helicone (December 6, 2026)](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Switch AI models without rebuilding. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/22-model-gateway-and-mcp/](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/)

BibTeX

```
@online{lowob202622modelgatewayandmcp,
  author  = {{lowob SYNAPSE}},
  title   = {Models behind a gateway, tools on open standards},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/company-brain/22-model-gateway-and-mcp/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/22-model-gateway-and-mcp/#figure-1](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected when the major platforms adopted MCP, which was 2025, and made the advice consistent that you test a new model before you switch to it.
- December 23, 2026: Said which quarter Atlassian's 400% rise in MCP calls covers, and who was surveyed for the AI budget figure.
- December 13, 2026: Helicone: added that it was sold on to Experiential Labs on December 6, 2026 (reported by Dealroom) after Mintlify put it in maintenance mode.
- Dec 2, 2026: First published.
