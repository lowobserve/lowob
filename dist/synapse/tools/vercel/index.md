# Vercel Review (2027)

Source: https://lowob.com/synapse/tools/vercel/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: Vercel Pro costs $20 per developer seat a month with a $20 usage credit and free viewer seats; usage beyond it is metered. Worked cost, add-ons and rivals.

Vercel is a hosting platform for code-built sites and apps that costs $20 per developer seat a month on Pro, with a $20 usage credit and unlimited viewer seats, on prices checked December 23, 2026.

**Verdict:** Buy it if your team builds in code, especially Next.js, and wants a preview link on every change. If you need hosting costs to stay flat at high traffic, skip it, as [Cloudflare](https://lowob.com/synapse/tools/cloudflare/) is cheaper there. It's **lowob**'s top pick for hosting code-built sites.

**lowob take:** The seats are the predictable part. Everything a busy site uses up, from function CPU to data transfer, is metered beyond the $20 credit, and a new Pro team starts with a $200 on-demand budget that you can raise or set to pause projects at 100%. Make a deliberate call on that budget in the first week.

## Key facts

| Category | Hosting for code-built sites |
| --- | --- |
| **lowob** verdict | Top pick for hosting for code-built sites |
| Best for | Teams building sites in code who want fast deploys and preview links. |
| Not for | High-traffic sites that need flat, predictable hosting costs. |
| Pricing | Hobby $0 with capped usage; Pro $20 per developer seat a month plus usage; Enterprise custom. Checked Dec 23, 2026. |
| The bill is set by | Developer seats, then metered usage (CPU time, invocations, data transfer, build minutes). |
| Watch out for | Usage-based costs climb with traffic and functions. Set the on-demand budget. |
| Website | [vercel.com](https://vercel.com) |
| Last reviewed | Dec 14, 2026 |

## Vercel pricing in 2027

Prices come from [Vercel's pricing page](https://vercel.com/pricing), checked December 23, 2026, and exclude tax.

| Plan | Price | Unit that sets the bill | What it includes |
| --- | --- | --- | --- |
| Hobby | $0 | none | 1 developer seat, capped usage; extra usage cannot be bought |
| Pro | $20 a month | per developer seat, plus usage | $20 usage credit, unlimited viewer seats, $200 default on-demand budget |
| Enterprise | Custom | contract | 99.99% SLA, SCIM and directory sync, multi-region compute |
| Usage, from | $0.128 per CPU hour; $0.60 per 1M function invocations; $0.06 per GB origin transfer | metered | Build minutes from $0.007 each |
| Add-ons | SAML SSO $300 a month; HIPAA BAA $350 a month | flat | Static IPs $100 per project a month |

**Free option:** Hobby is free for 1 developer with capped usage.

**Worked cost:** Six developers on Pro pay 6 × $20 = $120 a month in seats, with viewers free. Add SAML SSO at $300 and the fixed bill is $420 a month. The default on-demand budget is another $200 of metered usage on top, and it only stops spend if your projects are set to pause.

**Where Cloudflare gets cheaper:** Counting only requests and CPU, at the starting rates above, 100 million requests a month at 7 ms each cost about $60 for invocations and $25 for CPU on Vercel. With one Pro seat at $20 and its $20 credit taken off, that's about $85, against $45.40 in [Cloudflare](https://lowob.com/synapse/tools/cloudflare/)'s own example of the same load. At 15 million requests the usage is about $13, which the credit covers, so you'd pay the $20 seat against $8 on Cloudflare. For most sites that difference is small enough to pick on workflow. It starts to matter once you're into the tens of millions of requests, or have a lot of developer seats, since Cloudflare doesn't charge for those. Data transfer comes on top on Vercel, and Cloudflare doesn't charge for egress.

**Costs to watch:** Usage past the $20 credit isn't capped by default. New Pro teams get a $200 on-demand budget, but it only stops the spending if you set it to pause your projects.

## Watch-outs from Vercel's own terms

- On Hobby, usage is capped and extra usage cannot be purchased.
- Pro usage is pay-as-you-go beyond the $20 credit, and the $200 on-demand budget is a default and not a hard cap unless projects are set to pause.
- SAML SSO is a $300 a month add-on, which for a small team is more than the seats.
- Prices exclude VAT, GST and other taxes.

The [renewal checker](https://lowob.com/synapse/renewal-checker/) turns these into questions to settle in writing before signing.

## What Vercel is

Vercel is a hosting platform for code-built sites and apps, especially Next.js, with preview links on every change, edge delivery and AI tooling.

In **lowob**'s stack map it sits under [hosting and deploy](https://lowob.com/synapse/stack/hosting-and-deploy/), part of the plumbing layer, which is where code-built sites and small apps run.

## Where it sits in lowob's picks

It's the top pick for hosting for code-built sites in [**lowob** top picks for 2027: site creation](https://lowob.com/research/lowob-top-picks-2027-websites/).

## Alternatives to Vercel

- [**Cloudflare**](https://lowob.com/synapse/tools/cloudflare/): The best value for edge hosting, for teams that want cheap, fast hosting and a say over AI crawlers. The paid plan starts at $5 a month for the whole account.
- [**Replit**](https://lowob.com/synapse/tools/replit/): Lets you build, host and run an app in one browser workspace, from $20 a month.

Also in the category, without a **lowob** review yet: Netlify, Render, Railway, Fly.io and GitHub Pages.

See every option in [hosting and deploy](https://lowob.com/synapse/stack/hosting-and-deploy/).

## Where lowob RESEARCH covers Vercel

- [Stripe's OpenRouter Deal: What Model Routing Is and What Changes for Your Team](https://lowob.com/research/stripe-openrouter-model-routing/)
- [Usage-Based Billing Platforms Compared: Metronome, Orb, Stripe Billing and More](https://lowob.com/research/usage-based-billing-platforms/)
- [The Top 100 Voices in Applied AI to Follow in 2027](https://lowob.com/research/top-100-ai-voices-2027/)
- [The Top 100 AI Companies to Watch in 2027, With Short Reviews](https://lowob.com/research/top-100-ai-companies-2027/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [**lowob** top picks for 2027: site creation](https://lowob.com/research/lowob-top-picks-2027-websites/)
- [What it costs to run an MCP server: a worked monthly bill](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/)

## Common questions

**How much does Vercel cost?** Hobby is free with capped usage. Pro is $20 per developer seat a month with a $20 usage credit and unlimited viewer seats, and usage beyond the credit is metered. Prices were checked December 23, 2026.

**How do Vercel bills get out of hand?** They get out of hand through metered usage, as function CPU, invocations and data transfer all grow with traffic. New Pro teams get a $200 on-demand budget, which you can set to pause projects at 100%.

**Who should host on Vercel?** Teams building sites in code, especially Next.js, who want fast deploys and a preview link on every change.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-vercel-synapse). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Vercel).

Connecting Vercel to the rest of the stack is **lowob** SYNAPSE work. The SYNAPSE audit starts from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-vercel)

## Sources

- [Vercel's pricing page](https://vercel.com/pricing), checked December 23, 2026
- [**lowob** top picks for 2027: site creation](https://lowob.com/research/lowob-top-picks-2027-websites/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
