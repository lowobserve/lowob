# LangGraph Review (2027)

Source: https://lowob.com/synapse/tools/langgraph/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-23

> Summary: LangGraph is a free open-source framework in 2027. LangChain's hosted platform for it costs $39 a seat a month plus traces and compute. Worked cost, watch-outs.

LangGraph is a free open-source framework from LangChain, and the hosted LangSmith platform that deploys it costs $39 a seat a month on Plus with 10,000 base traces included, checked December 14, 2026.

**Verdict:** Use LangGraph if your engineers need explicit control of agent state, branching and human approval steps. It's **lowob**'s top pick for control, though you should skip it if you want an agent running this week without writing graph code.

**lowob take:** The library costs nothing, so what you really pay for is engineering time plus whatever it takes to run it. LangChain's own platform bills three ways at once (seats, traces and deployment compute at $1 per LangChain Standard Unit), and you can skip all three by running LangGraph on your own infrastructure.

## Key facts

| Category | Framework for stateful agents |
| --- | --- |
| **lowob** verdict | Top pick for control |
| Best for | Developers who need fine control over agent state and approval steps. |
| Pricing | Open-source library: free. Hosted platform: Developer $0 for 1 seat; Plus $39 a seat a month; Enterprise on quote. Checked Dec 14, 2026. |
| What sets the bill | Nothing for the library; seats, traces and compute on the hosted platform |
| Watch out for | More code to write than higher-level builders. On the hosted platform, extra traces cost $5 per 1,000, which the pricing page only shows as 0.005 LSU a trace. |
| Notes | Open source |
| Website | [www.langchain.com/langgraph](https://www.langchain.com/langgraph) |
| Last reviewed | Dec 14, 2026 |

## LangGraph pricing in 2027

The LangGraph library is free. Prices for the hosted platform come from [LangChain's pricing page](https://www.langchain.com/pricing), checked December 14, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| LangGraph library | $0 | None | Open source; run it on your own infrastructure |
| Developer | $0 per seat per month | Monthly | 1 seat, 5,000 base traces a month |
| Plus | $39 per seat per month | Monthly | Unlimited seats, 10,000 base traces a month, 1 small serverless Agent Server |
| Enterprise | Custom | Invoiced annually up front | Self-hosted or hybrid, SSO, SLA |

**Free option:** The library is free and open source. The hosted Developer plan is $0 for one seat with 5,000 base traces a month.

**What sets the bill:** Nothing, if you're only using the library. On the hosted platform you pay for seats, traces past the allowance at $5 per 1,000, and Agent Server compute in LangChain Standard Units (LSUs) at $1 each.

**Worked cost:** Five engineers on Plus cost 5 × $39 = $195 a month. A second small serverless Agent Server that runs all month (730 hours) adds 730 × $0.072 = about $53, while a small dedicated one with its own database is 730 × $0.5335 = about $389. At 50,000 traces a month, the 40,000 past the allowance add another $200, so the whole bill is about $448 with the serverless server or $784 with the dedicated one. The server rates are for LangSmith Cloud on Google Cloud, from LangChain's [billing docs](https://github.com/langchain-ai/docs/blob/main/src/langsmith/billing.mdx), read December 23, 2026.

**Costs to watch:** Runtime compute is 0.0675 LSU per vCPU-hour and memory 0.0090 LSU per GiB-hour. Database compute is 0.177 LSU per vCPU-hour and database memory 0.025 LSU per GiB-hour.

**Who it fits:** Engineering teams that want the LangGraph framework plus hosted tracing and deployment. If all you need is the open-source library, you pay nothing.

Before deploying on the hosted platform, set a workspace spend limit in the settings, get the trace rate written into your order and price one Agent Server for a full month. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-pricing)

## Watch-outs in LangGraph's terms

- Traces past the included amount cost $5 per 1,000. The pricing page shows that as 0.005 LSU a trace, in its usage calculator and behind a small info icon (read December 24, 2026), so get it in writing.
- Seats are billed monthly on the 1st, and you get no credit for one you remove mid-month. Invited users count as seats too.
- Base traces are kept for 14 days. Keeping one for 180 days adds $2.50 per 1,000.
- Deployment is a third meter at $1 per LangChain Standard Unit. A serverless server stops charging once it scales down, but the default wait is a week, so shorten it. A dedicated one bills for its servers and its database all the time, even when it's idle.

## What LangGraph is

LangGraph is an open-source framework from LangChain for building stateful agents as graphs, so you can branch, persist state and add human checkpoints.

In **lowob**'s stack map it sits under [agent frameworks, SDKs and standards](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/), part of the actions layer. That's the place to look if your team is building its own thin layer, and MCP and A2A are the standards that keep it portable.

## Where it sits in lowob's picks

It's the top pick for control in [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/). It gives engineers explicit state, branching and human checkpoints, and the library itself is free.

## Alternatives to LangGraph

- [**Model Context Protocol**](https://lowob.com/synapse/tools/model-context-protocol/): must-have standard for connecting agents to tools. Whatever AI tools your team is choosing, prefer the ones that support it.
- [**Claude Agent SDK**](https://lowob.com/synapse/tools/claude-agent-sdk/): top pick for long tasks that use a lot of tools. It's for developers, and it only runs on Claude models, so LangGraph is the better fit if you want to switch models.

Also in this category, without a **lowob** review yet: LangChain, CrewAI, OpenAI Agents SDK, Google ADK, Microsoft Agent Framework. Each is listed in [agent frameworks, SDKs and standards](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/).

## Where lowob RESEARCH covers LangGraph

- [LangGraph vs CrewAI vs OpenAI Agents SDK vs Claude Agent SDK](https://lowob.com/research/agent-sdks-compared/)
- [Top 5 Agent Frameworks for Production, by State Model and Cloud](https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/)
- [What Is an Agent Framework?](https://lowob.com/research/what-is-an-agent-framework/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [Langfuse vs LangSmith for 2027: Pricing, Self-Hosting, Evals and a Verdict](https://lowob.com/research/langfuse-vs-langsmith/)

## Common questions

**Is LangGraph free?** The framework is free and open source. LangChain's hosted platform for tracing and deploying it costs $39 a seat a month on Plus, plus usage. Checked December 14, 2026.

**What is LangGraph for?** Building stateful agents as graphs, with branching, persistence and human checkpoints.

**What does it cost to host a LangGraph agent with LangChain?** Plus includes one small serverless Agent Server at no extra charge. After that, a small serverless server costs about $0.07 an hour while it runs, and a small dedicated one costs about $0.53 an hour at all times, including its database.

**What is the tradeoff with LangGraph?** The tradeoff is that you'll write more code than with higher-level builders, and in return you get fine control over agent state and approval steps.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-langgraph-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20LangGraph).

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want LangGraph wired into the rest of the stack? A **lowob** SYNAPSE audit starts from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-langgraph)

## Sources

- [LangChain: pricing](https://www.langchain.com/pricing), checked December 14, 2026
- [LangGraph official site](https://www.langchain.com/langgraph)
- [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
