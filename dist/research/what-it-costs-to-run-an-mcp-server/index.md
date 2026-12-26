# What it costs to run an MCP server: a worked monthly bill

Source: https://lowob.com/research/what-it-costs-to-run-an-mcp-server/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-24
Function: Revenue

> Summary: Hosting a remote MCP server for 2,000 users costs about $5.48 a month on Cloudflare Workers. Enterprise sign-in on WorkOS can add $474.

**Running a remote MCP server for 2,000 users costs about $5.48 a month to host on Cloudflare Workers at December 2026 prices, and $0 for sign-in on a free identity tier. The bill can change when you sell the server to companies. On WorkOS, three single sign-on connections and a custom sign-in domain add $474, taking the month to $479.48, and hosting is 1.1% of that. Stytch's free tier includes five of those connections, so compare the two before you commit.**

**IN SHORT:** An MCP server has four cost lines, which are hosting, sign-in, usage of whatever it calls, and upkeep. Hosting is the one people ask about, and it stays small even at ten times the traffic in the example here. Sign-in is usually free until customers want single sign-on, and usage depends on the API behind the server. Upkeep is staff time with no list price, and in **lowob**'s view it's usually the largest.

Every price below is a third party's published price, with the date it was read. None is a **lowob** price. For whether to host a server at all or use a vendor's, see [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/).

## The four cost lines

| Line | What sets it | Typical unit | Where it starts |
| --- | --- | --- | --- |
| Hosting | Requests and compute time | Per million requests; CPU milliseconds or GB-seconds | $0 on free tiers |
| Sign-in | Users and enterprise connections | Monthly active users; SSO connections | $0 on free tiers |
| Usage | The API or database the server calls | That vendor's unit: credits, calls, rows | Depends on the API |
| Upkeep | Protocol revisions, client changes, security review | Staff hours | Not published; no vendor prices it |

## Hosting: three published price lists

A remote MCP server is a small web service. Under the protocol's Streamable HTTP transport each message is an HTTP request, so the hosting meter is the same one any API runs on.

| Host | Free allowance | Paid base | Per-request price | Compute price | Read |
| --- | --- | --- | --- | --- | --- |
| Cloudflare Workers | 100,000 requests a day, 10 ms CPU per request | $5 a month, including 10 million requests and 30 million CPU ms | $0.30 per million after that | $0.02 per million CPU ms | Dec 14, 2026 |
| AWS Lambda | 1 million requests and 400,000 GB-seconds a month | None | $0.20 per million | $0.0000166667 per GB-second (x86, US East) | Dec 14, 2026 |
| Vercel | Hobby: capped usage, 1 developer | Pro: $20 per developer seat a month, with a $20 usage credit | From $0.60 per million invocations | From $0.128 per CPU hour, plus memory from $0.0106 per GB-hour | Dec 23, 2026 |

There are two things to know about those rows. Cloudflare bills CPU time and doesn't charge for waiting, which suits a server that spends most of each call waiting on another API. Lambda bills wall-clock duration times memory, so you pay for that same waiting. Data transfer and a public address for the function (a function URL or an API gateway) weren't priced for this piece, so they're not covered.

Cloudflare's guide for a remote MCP server says the basic handler is stateless and needs no Durable Object. A server that keeps per-user state there adds a second meter: on the paid plan, 1 million Durable Object requests a month are included, then $0.15 per million, with duration at $12.50 per million GB-seconds past 400,000.

## Sign-in: free until a customer asks for SSO

The MCP specification makes authorization optional, and Cloudflare's guide is blunt about what that means: without it, anyone can connect. A server that touches private data needs sign-in, and the specification's HTTP flow is built on OAuth 2.1.

| Provider | Free tier | Past the free tier | Enterprise add-ons | Read |
| --- | --- | --- | --- | --- |
| WorkOS | AuthKit free to 1 million monthly active users | $2,500 a month per additional 1 million users | SSO $125 per connection a month (first 15); custom domain $99 a month | Dec 14, 2026 |
| Auth0 | Free to 25,000 monthly active users; lists "Auth for MCP" as included | Essentials $35 a month and Professional $240 a month, each shown with 500 monthly active users | Enterprise: custom | Dec 14, 2026 |
| Stytch | 10,000 monthly active users and AI agents, 5 SSO or SCIM connections | Per-user price: Not published on the pricing page | $125 per SSO or SCIM connection past 5 | Dec 14, 2026 |
| Cloudflare Workers OAuth Provider | A library used in Cloudflare's guide, with GitHub, Google or Cloudflare Access as the sign-in | No separate price stated | None stated | Dec 14, 2026 |

WorkOS lists MCP auth as a feature and gives no separate price for it.

## Worked example: one month, 2,000 users

The product here is illustrative, but the prices are real published ones. A software company runs one remote MCP server for its customers.

**Assumptions (illustrative):** 2,000 connected users; 30 tool calls per user per day; 30 days; 2 HTTP requests per tool call; 15 ms of CPU per request; 200 ms wall-clock at 512 MB on Lambda.

**Volume**

- Tool calls: 2,000 × 30 × 30 = 1,800,000.
- Requests: 1,800,000 × 2 = 3,600,000.
- CPU time: 3,600,000 × 15 ms = 54,000,000 ms.

**Hosting, three ways**

- **Cloudflare Workers Paid.** Base $5.00. Requests: 3.6 million is inside the 10 million included, $0. CPU: 54 million − 30 million included = 24 million ms × $0.02 per million = $0.48. Total **$5.48**.
- **AWS Lambda.** Each request uses 0.2 s × 0.5 GB = 0.1 GB-second, so 3,600,000 × 0.1 = 360,000 GB-seconds. At list: requests 3.6 × $0.20 = $0.72, compute 360,000 × $0.0000166667 = $6.00, total **$6.72**. With the monthly free tier: requests (3.6 − 1.0) × $0.20 = $0.52, compute inside the 400,000 allowance, total **$0.52**, before data transfer.
- **Vercel Pro, one developer seat.** Invocations 3.6 × $0.60 = $2.16. CPU 54,000,000 ms = 54,000 s = 15 hours × $0.128 = $1.92. Memory, if it's billed for the same 360,000 GB-seconds as Lambda, is 100 GB-hours × $0.0106 = $1.06. Usage $2.16 + $1.92 + $1.06 = $5.14, inside the $20 credit. Total **$20.00**.

On Lambda's monthly free tier the same traffic comes to $0.52, which is the lowest of the three. That leaves out data transfer and a public address for the function, so the bill below uses Cloudflare.

**Sign-in**

- 2,000 users is inside every free tier in the table: **$0**.
- Then three enterprise customers ask for single sign-on and the company wants sign-in on its own domain. On WorkOS: 3 × $125 = $375, plus $99 for the custom domain = **$474**. Stytch's free tier includes 5 SSO connections, so the same three customers would cost $0 in connection fees there. The table has no custom domain price for Stytch, so ask about that before you choose.

**The bill**

| Line | Self-serve product | With three enterprise customers |
| --- | --- | --- |
| Hosting (Cloudflare Workers Paid) | $5.48 | $5.48 |
| Sign-in (WorkOS) | $0.00 | $474.00 |
| Usage of the API behind it | Not counted here | Not counted here |
| Upkeep | Staff time | Staff time |
| **Monthly total, priced lines** | **$5.48** | **$479.48** |

$5.48 + $474.00 = $479.48. Hosting's share: $5.48 ÷ $479.48 = 1.1%.

What the arithmetic shows is that hosting stays small even when usage grows tenfold. At 36 million requests and 540 million CPU ms on Cloudflare: $5 + (26 million × $0.30 per million = $7.80) + (510 million × $0.02 per million = $10.20) = $23.00. That's about four times the $5.48 bill, but it's only $17.52 more a month, while three more SSO customers on WorkOS move the bill by $375.

## Usage: the line this page cannot price

An MCP server is a front for something else, like a product's own database or a paid API. That cost belongs to whatever is behind the server, and it scales with tool calls. Two published examples from data vendors **lowob** reviews show the range. DefiLlama's API plan lists $0.60 per 1,000 calls past 1 million a month, and Nansen lists pay-per-call access from $0.01 a call (both checked December 14, 2026, in the [crypto MCP register](https://lowob.com/research/mcp-servers-for-crypto-and-onchain-data/)). At 1.8 million tool calls a month, DefiLlama's rate would add $480 for the 800,000 calls past the first million, and a pass-through cost of $0.01 a call would be $18,000, which is why the usage line is the one to model before launch. A server in front of a company's own database has no such line, while one that resells a metered API is mostly that line.

## Upkeep: what changes, and how often

No vendor publishes a price for keeping an MCP server current. What you can put dates on is how often things change, and that's what creates the work:

- The specification's current revision is dated July 28, 2026. It marks Dynamic Client Registration as deprecated and kept for backward compatibility.
- Stripe's server stops accepting full-access secret keys on January 11, 2027, a change every client of that server has to absorb.
- Vendors are retiring older SSE addresses; Intercom lists its legacy one as deprecated.

By **lowob**'s estimate each of these is a few hours to a few days of engineering for someone, and assistants change how they connect on their own schedules. So when you're planning, ask who'll own the server a year from now, which is a more useful question than what it costs to host.

## Common questions

### Can an MCP server be hosted for free?

At low volume, yes. Cloudflare's Workers Free plan allows 100,000 requests a day with 10 milliseconds of CPU per request, and AWS Lambda's free tier includes 1 million requests and 400,000 GB-seconds a month. The worked example here is too big for the Cloudflare free plan, since 3.6 million requests over 30 days is 120,000 a day and each one uses 15 milliseconds of CPU. Sign-in is free up to 1 million monthly users on WorkOS AuthKit and 25,000 on Auth0's free plan.

### What is the biggest cost of running an MCP server?

In **lowob**'s view it's usually the staff time to keep the server current, which has no list price, unless the server resells a paid API, and then it's the API usage. Between hosting and sign-in, sign-in can cost more once you sell to companies. Hosting 3.6 million requests a month is under $7 on Cloudflare Workers or AWS Lambda and $20 on Vercel Pro, while WorkOS lists single sign-on at $125 per connection a month and Stytch charges the same after five free ones.

### Does the MCP protocol itself cost anything?

No. The protocol is an open standard with no license fee. The bill comes from where the server runs, how users sign in, and whatever paid API the server calls on their behalf.

## Next move

Before you build, fill in four numbers, which are expected tool calls a month, requests per call, the per-call price of the API behind the server, and how many customers will ask for SSO in year one. The first two size hosting, the third sizes usage and the fourth sizes sign-in. Then put a name next to upkeep, since that's the line with no price.

Whether to build a server, use a vendor's or skip it is a stack decision. A **lowob** SYNAPSE audit maps what a team's assistants already connect to, what each connection costs and which gaps are worth building for. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

Starts with a free one-hour consultation.

## Sources

- [Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), as recorded in the **lowob** [Cloudflare review](https://lowob.com/synapse/tools/cloudflare/), checked December 14, 2026
- [Cloudflare Docs: Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/) (last updated December 11, 2026), accessed December 14, 2026
- [Cloudflare Docs: Build a remote MCP server](https://developers.cloudflare.com/agents/guides/remote-mcp-server/) (last updated December 1, 2026), accessed December 14, 2026
- [AWS Lambda pricing](https://aws.amazon.com/lambda/pricing/), accessed December 14, 2026
- [Vercel pricing](https://vercel.com/pricing), read December 23, 2026, and the **lowob** [Vercel review](https://lowob.com/synapse/tools/vercel/), checked December 13, 2026
- [WorkOS pricing](https://workos.com/pricing), accessed December 14, 2026
- [Auth0 pricing](https://auth0.com/pricing), accessed December 14, 2026
- [Stytch pricing](https://stytch.com/pricing), accessed December 14, 2026
- [Model Context Protocol specification: Authorization](https://modelcontextprotocol.io/specification/latest/basic/authorization) (revision 2026-07-28), accessed December 14, 2026
- [Stripe Docs: Model Context Protocol (MCP)](https://docs.stripe.com/mcp), accessed December 14, 2026
- [Intercom Developers: MCP](https://developers.intercom.com/docs/guides/mcp), accessed December 14, 2026

Prices exclude tax. Vendor pages win where they differ from this page.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What it costs to run an MCP server: a worked monthly bill. **lowob**. Published December 14, 2026, updated December 24, 2026. [https://lowob.com/research/what-it-costs-to-run-an-mcp-server/](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
