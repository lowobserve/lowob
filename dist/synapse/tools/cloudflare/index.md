# Cloudflare Review (2027)

Source: https://lowob.com/synapse/tools/cloudflare/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: Cloudflare Workers is free for 100,000 requests a day in 2027; the paid plan is $5 a month with 10 million requests, then $0.30 per million. No egress fees.

Cloudflare runs a global network for hosting and security whose Workers platform is free for 100,000 requests a day and $5 a month for 10 million requests, checked December 23, 2026.

**Verdict:** Buy Cloudflare if you want cheap, fast hosting at the edge and a say over which AI crawlers read your site. If your team wants a managed Next.js workflow with preview links, don't use it as your main host, since Vercel is the pick there.

**lowob take:** Cloudflare is **lowob**'s best-value pick for edge hosting because what you're metered on is requests and CPU time, and static assets are free. A site serving 15 million dynamic requests a month pays about $8. The risk is sprawl, with features spread across a lot of products, so keep a note of what you've switched on.

## Key facts

| Category | Edge hosting and AI crawler controls |
| --- | --- |
| **lowob** verdict | Best value for edge hosting and AI crawler controls |
| Best for | Teams that want cheap, fast hosting and control over AI crawlers. |
| Not for | Teams that want a managed, Next.js-first workflow. |
| Pricing | Workers Free: 100,000 requests a day. Workers Paid: $5 a month minimum with 10 million requests and 30 million CPU milliseconds, then $0.30 per million requests. Checked Dec 23, 2026. |
| What sets the bill | Requests and CPU milliseconds. Static asset requests are free. |
| Watch out for | Features are spread across many products. Keep a note of what's switched on. |
| Free option | Workers Free, with 100,000 requests a day |
| Website | [www.cloudflare.com](https://www.cloudflare.com) |
| Last reviewed | Dec 14, 2026 |

## Cloudflare pricing in 2027

Prices below come from [Cloudflare's Workers pricing page](https://developers.cloudflare.com/workers/platform/pricing/), checked December 23, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Workers Free | $0 per account | Free | 100,000 requests a day, 10 ms CPU per invocation; requests past the limit fail |
| Workers Paid | $5 minimum per account per month | Monthly | 10M requests and 30M CPU ms included; then $0.30 per million requests and $0.02 per million CPU ms |

**Worked cost:** From Cloudflare's own examples: 15 million requests a month at 7 ms of CPU each is $5.00 + $1.50 for requests + $1.50 for CPU = $8.00. At 100 million requests it is $45.40. Headcount does not change the price.

**Free option:** Workers Free: 100,000 requests a day. Requests to static assets are free and unlimited.

**Minimum:** $5 a month per account on Workers Paid.

**Costs to watch:** KV, D1, Durable Objects and R2 are metered separately. There are no egress fees.

**From the vendor's terms:** On the Free plan, requests past the daily limit fail with an error and aren't billed. Pages Functions are billed as Workers. Compute is charged on CPU time, so there's no charge for duration.

## What Cloudflare is

Cloudflare runs a global network for hosting, security and performance, including Pages and Workers for sites and apps, plus controls over which AI crawlers can access your content.

In **lowob**'s stack map it sits under [hosting and deploy](https://lowob.com/synapse/stack/hosting-and-deploy/), part of the plumbing layer, the place your code-built sites and small apps actually run.

## Where it sits in lowob's picks

It's the best value for edge hosting and AI crawler controls in [**lowob** top picks for 2027: site creation](https://lowob.com/research/lowob-top-picks-2027-websites/).

## Alternatives to Cloudflare

- [**Vercel**](https://lowob.com/synapse/tools/vercel/): top pick for hosting for code-built sites. Teams building sites in code who want fast deploys and preview links.
- **Netlify**: Best for static and Jamstack sites with forms and functions, and it's simple and reliable.
- **Render**: Best for simple hosting of apps, workers and databases, with Heroku-style ease.

See every option in [hosting and deploy](https://lowob.com/synapse/stack/hosting-and-deploy/).

## Skills that use Cloudflare

- [Build a site change pack from live, with undo copies](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/): Before changing any page, saves an exact copy of what's live, makes the edits on separate copies, and hands a person one tidy pack: the new files, the undo files and a plain change list to approve.
- [Check which AI crawlers can read your site](https://lowob.com/research/ground-control/skills/ai-crawler-access-check/): Reads your robots.txt and tells you, crawler by crawler, which AI search and training bots can reach your site, then helps you write the rules you actually want.
- [Map broken URLs to redirects](https://lowob.com/research/ground-control/skills/redirect-map-for-broken-urls/): Matches old or broken URLs to the best current page, writes a redirect map in the format your host uses, and lists the URLs that should stay gone.
- [Triage a slow page](https://lowob.com/research/ground-control/skills/page-speed-triage/): Turns a PageSpeed Insights or Lighthouse report into a short, plain-English fix list: what matters, who fixes it, and what to do first.

See [every skill that uses Cloudflare](https://lowob.com/research/ground-control/skills/tools/#cloudflare) in the [**lowob** skills library](https://lowob.com/research/ground-control/skills/).

## Where lowob RESEARCH covers Cloudflare

- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [AI Search Statistics for 2027 Planning: Traffic, Citations and Clicks](https://lowob.com/research/ai-search-statistics-2026/)
- [Content in 2027: Licensing, Libraries and Who Pays Publishers](https://lowob.com/research/content-licensing-2027/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [What it costs to run an MCP server: a worked monthly bill](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/)

## Common questions

**What does Cloudflare cost?** Workers is free for 100,000 requests a day. Workers Paid is $5 a month with 10 million requests and 30 million CPU milliseconds included, then $0.30 per million requests and $0.02 per million CPU milliseconds.

**What does a busy site pay on Cloudflare Workers?** By Cloudflare's own examples, $8.00 a month at 15 million requests and $45.40 at 100 million, with 7 ms of CPU per request. Static assets are free and unlimited.

**Can Cloudflare control which AI crawlers read a site?** Yes. Alongside hosting, security and performance, it includes controls over which AI crawlers can access your content.

**Cloudflare or Vercel for hosting?** Vercel is the top pick if your team builds sites in code and wants fast deploys and preview links, and Cloudflare is the best-value pick for cheap, fast hosting at the edge plus control over AI crawlers. On price, Vercel Pro is $20 a month for each developer seat plus usage past a $20 credit, while Workers Paid starts at $5 for the whole account, so six developers pay $120 a month in seats on Vercel and nothing for seats on Cloudflare.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-cloudflare-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Cloudflare). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this tool connected to the rest of your stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-cloudflare) It starts with a free one-hour consultation.

## Sources

- [Cloudflare's Workers pricing page](https://developers.cloudflare.com/workers/platform/pricing/), checked December 23, 2026
- [Cloudflare official site](https://www.cloudflare.com)
- [**lowob** top picks for 2027: site creation](https://lowob.com/research/lowob-top-picks-2027-websites/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
