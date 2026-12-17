# LangGraph Review (2027)

Source: https://lowob.com/synapse/tools/langgraph/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: LangGraph is a free open-source framework from LangChain, and the hosted LangSmith platform that deploys it costs $39 a seat a month on Plus with 10,000 base traces included, checked December 14, 2026.

**Verdict:** Use LangGraph if engineers need explicit control of agent state, branching and human approval steps. Skip it if you want an agent running this week without writing graph code. It is **lowob**'s top pick for control.

**lowob take:** The library costs nothing, so the real price is engineering time plus whatever you pay to run it. LangChain's own platform bills three ways at once: seats, traces and deployment compute at $1 per LangSmith unit. You can run LangGraph on your own infrastructure and skip all three.

## Key facts

|  |  |
| --- | --- |
| Category | Framework for stateful agents |
| **lowob** verdict | Top pick for control |
| Best for | Developers who need fine control over agent state and approval steps. |
| Pricing | Open-source library: free. Hosted platform: Developer $0 for 1 seat; Plus $39 a seat a month; Enterprise on quote. Checked Dec 14, 2026. |
| What sets the bill | Nothing for the library; seats, traces and compute on the hosted platform |
| Watch out for | More code to write than higher-level builders. On the hosted platform the per-trace overage rate is not published. |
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

**What sets the bill:** For the library, nothing. On the hosted platform: seats, traces past the allowance, and Agent Server compute in LangSmith units (LSUs) at $1 each.

**Worked cost:** Five engineers on Plus: 5 × $39 = $195 a month. One additional Agent Server with 1 vCPU and 2 GiB of memory running all month (730 hours) uses 730 × (0.0675 + 2 × 0.0090) = about 62 LSUs, or $62, before database charges and trace overage.

**Costs to watch:** Runtime compute is 0.0675 LSU per vCPU-hour and memory 0.0090 LSU per GiB-hour. Database compute is 0.177 LSU per vCPU-hour and database memory 0.025 LSU per GiB-hour.

**Who it fits:** Engineering teams that want the LangGraph framework plus hosted tracing and deployment. Teams that only need the open-source library pay nothing.

Before deploying on the hosted platform, get the per-trace overage rate in writing and price one Agent Server for a full month. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-pricing)

## Watch-outs in LangGraph's terms

* The price of a trace beyond the included amount is not shown on the pricing page. Ask for it in writing.
* Seats are billed monthly on the 1st. Seats removed mid-month earn no credit, and invited users count as seats.
* Base traces are kept 14 days. Upgrading traces to 180-day retention costs extra, at a fee the page does not state.
* Deployment is a third meter: $1 per LangSmith unit, with database compute billed separately from runtime compute.

## What LangGraph is

LangGraph is an open-source framework from LangChain for building stateful agents as graphs, with branching, persistence and human checkpoints.

In **lowob**'s stack map it sits under [agent frameworks, SDKs and standards](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/), part of the actions layer. For teams building their own thin layer. MCP and A2A are the standards that keep it portable.

## Where it sits in **lowob**'s picks

It's the top pick for control in [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/). It gives engineers explicit state, branching and human checkpoints, and the library itself is free.

## Alternatives to LangGraph

* [**Model Context Protocol**](https://lowob.com/synapse/tools/model-context-protocol/): must-have standard for connecting agents to tools. Every team choosing AI tools should prefer tools that support it.
* [**Claude Agent SDK**](https://lowob.com/synapse/tools/claude-agent-sdk/): top pick for framework for long tool-using tasks. Developers building agents that run long, tool-using tasks.

Also in this category, without a **lowob** review yet: LangChain, CrewAI, OpenAI Agents SDK, Google ADK, Microsoft Agent Framework. Each is listed in [agent frameworks, SDKs and standards](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/).

## Where **lowob** RESEARCH covers LangGraph

* [LangGraph vs CrewAI vs OpenAI Agents SDK vs Claude Agent SDK](https://lowob.com/research/agent-sdks-compared/)
* [Top 5 Agent Frameworks for Production, by State Model and Cloud](https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/)
* [What Is an Agent Framework?](https://lowob.com/research/what-is-an-agent-framework/)
* [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
* [Langfuse vs LangSmith for 2027: Pricing, Self-Hosting, Evals and a Verdict](https://lowob.com/research/langfuse-vs-langsmith/)

## Common questions

**Is LangGraph free?** The framework is free and open source. LangChain's hosted platform for tracing and deploying it costs $39 a seat a month on Plus, plus usage. Checked December 14, 2026.

**What is LangGraph for?** Building stateful agents as graphs, with branching, persistence and human checkpoints.

**What does it cost to host a LangGraph agent with LangChain?** Plus includes one small serverless Agent Server. Further servers bill in LangSmith units at $1 each, for example 0.0675 LSU per vCPU-hour of runtime compute.

**What is the tradeoff with LangGraph?** More code to write than higher-level builders. In return you get fine control over agent state and approval steps.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-langgraph-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=LangGraph&source=synapse-review).

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want LangGraph wired into the rest of the stack? **lowob** SYNAPSE audit starting from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-langgraph)

## Sources

* [LangChain: pricing](https://www.langchain.com/pricing), checked December 14, 2026
* [LangGraph official site](https://www.langchain.com/langgraph)
* [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser.

[Build my stack →](https://lowob.com/synapse/stack/)

## Content List

1. [Key facts](#key-facts)
2. [Pricing](#pricing)
3. [Watch-outs](#watch-outs)
4. [What LangGraph is](#what-it-is)
5. [Where it sits in **lowob**'s picks](#our-take)
6. [Alternatives](#alternatives)
7. [Related research](#related-research)
8. [Common questions](#common-questions)
