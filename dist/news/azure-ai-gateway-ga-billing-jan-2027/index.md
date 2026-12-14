# Azure AI Gateway Is Now Its Own Product. Paid Billing Starts January 1

Source: https://lowob.com/news/azure-ai-gateway-ga-billing-jan-2027/
Publisher: lowob (https://lowob.com)
Published: 2026-12-03 · Updated: 2026-12-13

> Summary: Microsoft's AI gateway left preview and becomes a paid product on January 1. If you tested it, know your request count before then. If you don't run a.

**IN SHORT:** Microsoft's AI gateway left preview and becomes a paid product on January 1. If you tested it, know your request count before then. If you don't run a gateway yet, this is another sign it's becoming standard.

![Steps: If you used the preview, count December requests per gateway and price January.; Decide whether you need one gateway or several; the fee is per gateway.; Treat the budget caps as a guard: they stop requests on estimated spend, and your invoice can differ.; Compare against independent gateways before you commit to one cloud.](https://lowob.com/assets/news/visuals/azure-ai-gateway-ga-billing-jan-2027-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the steps in this piece.* [Link to this chart](#figure-1)

## What happened

A gateway is one layer between your app and the models it calls: it checks who's calling, routes each request, fails over when a model is down and tracks spend by user, team or agent. Azure AI Gateway started three months ago as a preview tier inside Azure API Management. InfoQ reports it's now generally available as its own service, in 17 regions. Pricing: 10,000 requests per gateway per month free, then from January 1, 2027, $500 a month per gateway for up to 10 million requests, plus $20 per extra million. Microsoft's own post is inconsistent on the free tier: its text says 10,000 free requests per gateway, while its pricing table footnote says per subscription, shared across all of that subscription's AI Gateway instances. Private networking, Defender and Purview protection for tool calls, and the cost-based model router are still in preview.

## Why it matters

Gateways used to be something you assembled. Now every major cloud sells one, so buyers will expect your AI product to have spend caps, routing and an audit trail as a matter of course. With prices doubling on one model and falling on another this week, routing is how you keep margin.

## What **lowob** would do

1. If you used the preview, count December requests per gateway and price January.
2. Decide whether you need one gateway or several; the fee is per gateway.
3. Treat the budget caps as a guard: they stop requests on estimated spend, and your invoice can differ.
4. Compare against independent gateways before you commit to one cloud.

## If you already know this

Linking a gateway to Foundry doesn't block direct Foundry calls. Per InfoQ, you still need private endpoints and access roles to force traffic through it.

## Read next

- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)

## Go deeper

- [Best LLM Gateways 2027: OpenRouter, Portkey, LiteLLM](https://lowob.com/research/best-llm-gateways/)
- [Build your AI stack](https://lowob.com/synapse/builder/) with the **lowob** SYNAPSE stack builder

## Sources

- [InfoQ, Nov 28](https://www.infoq.com/news/2026/11/azure-ai-gateway-ga/)
- [Microsoft Tech Community, Nov 17 (updated Dec 4)](https://techcommunity.microsoft.com/blog/integrationsonazureblog/azure-ai-gateway-is-now-generally-available-ship-faster-stay-in-control/4572644)

*Updated December 13, 2026: noted that Microsoft's post gives the 10,000 free requests as per gateway in its text and per subscription in its pricing footnote.*

*Checked December 3, 2026. Written by Chris Wells for **lowob** NEWSDESK.*

[All News](https://lowob.com/news/)

## Content List

1. [What happened](#what-happened)
2. [Why it matters](#why-it-matters)
3. [What **lowob** would do](#what-wed-do)
4. [If you already know this](#if-you-already-know-this)
5. [Read next](#read-next)
6. [Sources](#sources)
