# Cloudflare Review (2027)

Source: https://lowob.com/synapse/tools/cloudflare/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: Cloudflare runs a global network for hosting and security whose Workers platform is free for 100,000 requests a day and $5 a month for 10 million requests, checked December 14, 2026.

**Verdict:** Buy Cloudflare if you want cheap, fast hosting at the edge and control over which AI crawlers read the site; skip it as the main host if the team wants a managed Next.js workflow with preview links, where Vercel is the pick.

**lowob take:** Cloudflare is **lowob**'s best-value pick for edge hosting because the meter is requests and CPU time, and static assets are free. A site serving 15 million dynamic requests a month pays about $8. The risk is sprawl: features are spread across many products, so keep a note of what is switched on.

## Key facts

|  |  |
| --- | --- |
| Category | Edge hosting and AI crawler controls |
| **lowob** verdict | Best value for edge hosting and AI crawler controls |
| Best for | Teams that want cheap, fast hosting and control over AI crawlers. |
| Not for | Teams that want a managed, Next.js-first workflow. |
| Pricing | Workers Free: 100,000 requests a day. Workers Paid: $5 a month minimum with 10 million requests and 30 million CPU milliseconds, then $0.30 per million requests. Checked Dec 14, 2026. |
| What sets the bill | Requests and CPU milliseconds. Static asset requests are free. |
| Watch out for | Features are spread across many products. Keep a note of what's switched on. |
| Notes | Free tier |
| Website | [www.cloudflare.com](https://www.cloudflare.com) |
| Last reviewed | Dec 14, 2026 |

## Cloudflare pricing in 2027

Prices below come from [Cloudflare's Workers pricing page](https://developers.cloudflare.com/workers/platform/pricing/), checked December 14, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Workers Free | $0 per account | Free | 100,000 requests a day, 10 ms CPU per invocation; requests past the limit fail |
| Workers Paid | $5 minimum per account per month | Monthly | 10M requests and 30M CPU ms included; then $0.30 per million requests and $0.02 per million CPU ms |

**Worked cost:** From Cloudflare's own examples: 15 million requests a month at 7 ms of CPU each is $5.00 + $1.50 for requests + $1.50 for CPU = $8.00. At 100 million requests it is $45.40. Headcount does not change the price.

**Free option:** Workers Free: 100,000 requests a day. Requests to static assets are free and unlimited.

**Minimum:** $5 a month per account on Workers Paid.

**Costs to watch:** KV, D1, Durable Objects and R2 are metered separately. There are no egress fees.

**From the vendor's terms:** On the Free plan, requests past the daily limit fail with an error and are not billed. Pages Functions are billed as Workers. Duration is not charged, only CPU time.

## What Cloudflare is

Cloudflare runs a global network for hosting, security and performance, including Pages and Workers for sites and apps, plus controls over which AI crawlers can access your content.

In **lowob**'s stack map it sits under [hosting and deploy](https://lowob.com/synapse/stack/hosting-and-deploy/), part of the plumbing layer. Where code-built sites and small apps run.

## Where it sits in **lowob**'s picks

It's the best value for edge hosting and AI crawler controls in [**lowob** top picks for 2027: site creation](https://lowob.com/research/lowob-top-picks-2027-websites/).

## Alternatives to Cloudflare

* [**Vercel**](https://lowob.com/synapse/tools/vercel/): top pick for hosting for code-built sites. Teams building sites in code who want fast deploys and preview links.
* **Netlify**: Best for static and Jamstack sites with forms and functions. Simple and reliable.
* **Render**: Best for simple hosting of apps, workers and databases. Heroku-style ease.

See every option in [hosting and deploy](https://lowob.com/synapse/stack/hosting-and-deploy/).

## Where **lowob** RESEARCH covers Cloudflare

* [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Portkey, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
* [AI Search Statistics for 2027 Planning: Traffic, Citations and Clicks](https://lowob.com/research/ai-search-statistics-2026/)
* [Content in 2027: Licensing, Libraries and Who Pays Publishers](https://lowob.com/research/content-licensing-2027/)
* [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
* [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
* [What it costs to run an MCP server: a worked monthly bill](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/)

## Common questions

**What does Cloudflare cost?** Workers is free for 100,000 requests a day. Workers Paid is $5 a month with 10 million requests and 30 million CPU milliseconds included, then $0.30 per million requests and $0.02 per million CPU milliseconds.

**What does a busy site pay on Cloudflare Workers?** By Cloudflare's own examples, $8.00 a month at 15 million requests and $45.40 at 100 million, with 7 ms of CPU per request. Static assets are free and unlimited.

**Can Cloudflare control which AI crawlers read a site?** Yes. Alongside hosting, security and performance, it includes controls over which AI crawlers can access your content.

**Cloudflare or Vercel for hosting?** Vercel is the top pick for teams building sites in code who want fast deploys and preview links. Cloudflare is the best-value pick for cheap, fast hosting at the edge plus control over AI crawlers.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-cloudflare-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=Cloudflare&source=synapse-review). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this tool connected to the rest of your stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-cloudflare) It starts with a free one-hour consultation.

## Sources

* [Cloudflare's Workers pricing page](https://developers.cloudflare.com/workers/platform/pricing/), checked December 14, 2026
* [Cloudflare official site](https://www.cloudflare.com)
* [**lowob** top picks for 2027: site creation](https://lowob.com/research/lowob-top-picks-2027-websites/)
