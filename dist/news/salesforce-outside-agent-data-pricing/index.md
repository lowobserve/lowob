# Salesforce Will Meter Outside AI Agents That Touch Its Data; Registration Due March 8, 2027

Source: https://lowob.com/news/salesforce-outside-agent-data-pricing/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-13
Updated: 2026-12-23

> Summary: Salesforce will meter enterprise AI agents on its data via MCP or APIs at $0.01 to $0.10 per action. Existing personal agents must register by March 8, 2027.

**IN SHORT:** Salesforce will charge for enterprise AI agents that read or write its data through MCP or APIs, at $0.01 for a standard action and $0.10 for an advanced one. Personal agents run on a pooled allowance. Every agent has to register, and March 8, 2027 is the deadline for personal agents you already use.

## What happened

On December 2, 2026, Salesforce published pricing for agents that use the Salesforce MCP Server, custom MCP servers or APIs. Personal agents get included actions per licensed user per month, pooled across the org, which is 200 on Starter and Pro Suite, 500 on Enterprise and Unlimited, 5,000 on Core and Advanced and 12,500 on Max and Agentforce 1. Enterprise agents are metered in Flex Credits. A standard action, meaning one create, read, update or delete on one object, costs 2 credits ($0.01). Everything else is advanced at 20 credits ($0.10), including any call that triggers a Flow or Apex. Personal agents and registration went generally available on December 8, 2026, and Salesforce in Claude was targeted for general availability on December 14, 2026.

## Why it matters

This turns CRM access by third-party agents into a line item. Salesforce says any software acting as an agent "registers and identifies itself as an agent, on every request," and that presenting an agent as an ordinary integration to avoid registration breaks its terms. Watch your automations here, because a plain record update that fires record-triggered automation counts as advanced, at ten times the standard rate. Metering starts only after at least 30 days' written notice.

## What lowob would do

1. Inventory every tool that calls Salesforce through MCP or APIs, including AI assistants, enrichment and meeting-note apps, and register the personal agents you already use by March 8, 2027.
2. Map which of those calls fire Flows or Apex, since each one bills as advanced.
3. Compare the pooled allowance to real usage per user before metering notice arrives. The [**lowob** breakdown of Agentforce pricing](https://lowob.com/research/salesforce-agentforce-pricing/) covers Flex Credit math.
4. Put action allowances and notice terms on the agenda for the next renewal, following the [**lowob** renewals and expansion guide](https://lowob.com/research/renewals-and-expansion/).

## If you already know this

Enterprise and partner agents are targeted for general availability in February 2027, with Premium Agentic Security targeted for January 21, 2027. On the Agentforce pricing page, Flex Credits list at $500 per 100,000.

**What it adds up to.** Say an enterprise agent updates 50,000 records a month. If each update is a plain change to one object, that's 50,000 × $0.01, or $500. If those same updates set off a Flow, it's 50,000 × $0.10, or $5,000. So before you look for a cheaper agent, look at which automations fire on the objects it touches.

The personal allowance goes further than it looks, because it's pooled. An org with 100 Enterprise licenses gets 100 × 500, or 50,000 actions a month between them, and one person whose assistant makes 200 calls on each of 21 working days uses 4,200 of that. It doesn't take everyone doing that to run out, though, since 12 people at that pace use 50,400.

One thing to watch when you compare quotes is the word "standard". Here a standard action is 2 credits, while on Salesforce's [Agentforce pricing](https://lowob.com/research/salesforce-agentforce-pricing/) a standard action by one of its own agents is 20 credits, or $0.10. Ask which of the two a quote means.

## Sources

- [Salesforce newsroom, agents pricing and packaging update (December 2, 2026)](https://salesforce.com/news/stories/agents-pricing-packaging-update)
- [Salesforce, Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)

*Checked December 13, 2026. Written by* ***lowob*** *NEWSDESK.*
