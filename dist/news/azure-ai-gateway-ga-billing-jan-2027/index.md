# Azure AI Gateway Is Now Its Own Product. Paid Billing Starts January 1

Source: https://lowob.com/news/azure-ai-gateway-ga-billing-jan-2027/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-03
Updated: 2026-12-23

> Summary: Azure AI Gateway is out of preview. From January 1, 2027 it costs $500 a month per gateway for up to 10 million requests, then $20 per extra million.

**IN SHORT:** Microsoft's AI gateway left preview and becomes a paid product on January 1, 2027, at $500 a month per gateway for up to 10 million requests. If you tested it, know your request count before then.

![Steps: If you used the preview, count December requests per gateway and price January.; Decide whether you need one gateway or several; the fee is per gateway.; Treat the budget caps as a guard: they stop requests on estimated spend, and your invoice can differ.; Compare against independent gateways before you commit to one cloud.](https://lowob.com/assets/news/visuals/azure-ai-gateway-ga-billing-jan-2027-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

A gateway is one layer between your app and the models it calls: it checks who's calling, routes each request, fails over when a model is down and tracks spend by user, team or agent. Azure AI Gateway started earlier in 2026 as a preview tier inside Azure API Management. InfoQ reports it's now generally available as its own service, in 17 regions. Pricing: 10,000 requests per gateway per month free, then from January 1, 2027, $500 a month per gateway for up to 10 million requests, plus $20 per extra million. Microsoft's own post is inconsistent on the free tier: its text says 10,000 free requests per gateway, while its pricing table footnote says per subscription, shared across all of that subscription's AI Gateway instances. Budget on the per-subscription reading until Microsoft clears that up. Private networking, Defender and Purview protection for tool calls, and the cost-based model router are still in preview.

## Why it matters

Gateways used to be something you put together yourself, and now you can buy one from a cloud company such as Microsoft or [Cloudflare](https://lowob.com/synapse/tools/cloudflare-ai-gateway/), so it's reasonable for buyers to expect your AI product to have spend caps, routing and an audit trail. Model prices move too. [Gemini 4 Carbon doubled on December 1](https://lowob.com/news/gemini-carbon-price-doubles-amazon-ergo/), and being able to route work to another model is how you protect your margin when that happens.

Here's what the published price works out to per gateway each month.

| Requests a month | Monthly fee | Cost per 1,000 requests |
| --- | --- | --- |
| 10,000 | $0 | $0 |
| 100,000 | $500 | $5.00 |
| 1 million | $500 | $0.50 |
| 10 million | $500 | $0.05 |
| 15 million | $600 | $0.04 |

The fee is the same at 100,000 requests as at 10 million, so small gateways are the expensive ones. Three teams with 200,000 requests each would pay $1,500 a month on separate gateways and $500 on a shared one. If they don't need separate networks or owners, sharing makes more sense. Microsoft says prices may vary by region, so treat these as US list prices.

## What lowob would do

1. If you used the preview, count December requests per gateway and price January.
2. Decide whether you need one gateway or several, keeping in mind that the fee is per gateway.
3. Treat the budget caps as a guard, and remember they stop requests on estimated spend, so your invoice can differ.
4. Compare against independent gateways before you commit to one cloud.

## If you already know this

Linking a gateway to Foundry doesn't block direct Foundry calls. Per InfoQ, you still need private endpoints and access roles to force traffic through it.

## Read next

- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)

## Go deeper

- [Best LLM Gateways 2027: 8 Compared on Fees and Data Control](https://lowob.com/research/best-llm-gateways/)
- [Build your AI stack](https://lowob.com/synapse/builder/) with the **lowob** SYNAPSE stack builder

## Sources

- [InfoQ, Nov 28](https://www.infoq.com/news/2026/11/azure-ai-gateway-ga/)
- [Microsoft Tech Community, Nov 17 (updated Dec 4)](https://techcommunity.microsoft.com/blog/integrationsonazureblog/azure-ai-gateway-is-now-generally-available-ship-faster-stay-in-control/4572644)

*Updated December 13, 2026: noted that Microsoft's post gives the 10,000 free requests as per gateway in its text and per subscription in its pricing footnote.*

*Checked December 3, 2026. Written by **lowob** NEWSDESK.*
