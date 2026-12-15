# Helicone Review (2027)

Source: https://lowob.com/synapse/tools/helicone/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: Request logging and an LLM gateway, now in maintenance mode.

**Verdict:** Helicone is not for new builds: it has been in maintenance mode since Mintlify bought it, and a migration is under way. Existing users should plan a move; new builds should start on Langfuse for observability, or LiteLLM or Cloudflare AI Gateway for routing.

**lowob take:** It changed hands twice in 2026, and its new owner is moving it to new infrastructure. Keep an existing setup running while you plan a move; don't start a new one.

## Key facts

| | |
|---|---|
| Category | [Request logging and LLM gateway](https://lowob.com/synapse/stack/observability-and-evals/) |
| **lowob** verdict | Not for new builds; existing users should plan a migration |
| Best for | Teams already on Helicone that need it to keep working while they move. |
| Pricing | Hobby: free, 10,000 requests, 1 seat, 7-day retention; Pro $79 a month; Team $799 a month; usage rates not published; Enterprise custom. Checked Dec 14, 2026. |
| What sets the bill | Plan fee, plus requests beyond 10,000 a month at rates the page does not publish |
| Watch out for | Maintenance mode: fixes and new models, no new features promised. A migration to Experiential Labs' infrastructure is under way, with details "to come soon." |
| Notes | Changed hands, Free tier, Open source (Apache 2.0) |
| Website | [helicone.ai](https://www.helicone.ai) |
| Last reviewed | Dec 14, 2026 |

## Helicone pricing in 2027

Prices below come from [Helicone's pricing page](https://www.helicone.ai/pricing), checked December 14, 2026. Prices exclude tax unless noted. The page lists plans open to sign-up, but **lowob** doesn't recommend new sign-ups.

| Plan | Price | Billing | What it includes |
|---|---|---|---|
| Hobby | Free | Not stated | 10,000 requests, 1 GB storage, 1 seat, 1 organization, 7-day retention, no API access |
| Pro | $79 per month | Monthly | Unlimited seats, 10,000 requests and 1 GB free then usage-based, 1-month retention, 7-day trial |
| Team | $799 per month | Monthly | Unlimited seats, 5 organizations, 3-month retention, 7-day trial |
| Enterprise | Custom | Through sales | Unlimited organizations, retention "Forever" |

**Free option:** Hobby: free, 10,000 requests, 1 GB of storage and 1 seat, with 7 days of retention. The Apache 2.0 code can also be self-hosted with Docker Compose.

**Worked cost (20 people on Pro):** About $79 a month in plan fees on Pro, which has unlimited seats, plus usage beyond 10,000 requests and 1 GB, which the page doesn't price. Team, at $799, is the plan with 3 months of retention.

**Minimum:** Pro $79 a month; Team $799 a month.

**Costs to watch:** Usage beyond the included requests and storage is "usage-based" with no published rate. The real cost is the migration: plan for the engineering time to move logging and gateway routes to another tool.

**Who it fits:** Fits only teams already running Helicone that need continuity while they migrate; new builds should start on Langfuse for observability or LiteLLM or Cloudflare AI Gateway for routing.

**Before signing, ask** the new owner for the migration timeline, a data export and any change to terms, in writing.

## What Helicone is

Helicone sits between an application and its model providers as a proxy, logging each request with its cost, latency and payload, and adds gateway features such as routing and caching. It is Apache 2.0 open source, with Docker Compose as the main self-hosting path; Helm deployment is for enterprise, through Helicone.

Ownership changed twice in 2026:
- **March 3, 2026.** Mintlify acquired Helicone, and its founders joined Mintlify. Helicone said its services "will remain live for the foreseeable future in maintenance mode," with security updates, new models and bug fixes still shipping. Mintlify said it would "support a smooth migration to another platform."
- **December 6, 2026.** Dealroom reported that Experiential Labs had acquired Helicone, terms undisclosed (reported). Helicone's pricing page now says "Helicone is now part of Experiential Labs. Details to come soon." Dealroom reports that Experiential will move Helicone to its own infrastructure over the coming months and that existing endpoint URLs, keys, SDKs and headers keep working (reported). Experiential Labs describes itself as an AI gateway with one OpenAI-compatible API.

## Where it sits in **lowob**'s picks

It isn't a pick, and the [observability and evals guide](https://lowob.com/synapse/stack/observability-and-evals/) says to leave it out of new builds. [Langfuse](https://lowob.com/synapse/tools/langfuse/) is the top pick and best value for observability and evals, and [Braintrust](https://lowob.com/synapse/tools/braintrust/) the pick for eval-heavy teams. Helicone fails the named-owner test in practice: its owner changed in March and again in December, and the new owner's plans are "to come soon." Its exit is better than most: the code is open source and it proxies your own provider accounts, so leaving means changing a base URL and re-pointing logs.

How to move. Export a sample of logs first and confirm the format. Instrument with OpenTelemetry so traces can go to any backend. Switch the base URL to a gateway you control or your provider directly, and run both side by side for a week before cutting over.

## Alternatives to Helicone

- [Langfuse](https://lowob.com/synapse/tools/langfuse/): top pick and best value for observability and evals. Teams that want tracing and evals they can self-host.
- [Braintrust](https://lowob.com/synapse/tools/braintrust/): pick for eval-heavy teams. Teams that judge model and prompt changes against scored test sets every day.
- [LangSmith](https://lowob.com/synapse/tools/langsmith/): Best for tracing and evaluating LangChain and LangGraph apps. Works with other frameworks too.
- [Arize AX](https://lowob.com/synapse/tools/arize-ax/): Best for enterprise LLM and ML observability. Now part of Dynatrace.
- [LiteLLM](https://lowob.com/synapse/tools/litellm/): Best for a self-hosted gateway that keeps prompts in your own cloud.
- [Cloudflare](https://lowob.com/synapse/tools/cloudflare/): AI Gateway's core features are free in front of provider keys you already hold.

See every option in [observability and evals](https://lowob.com/synapse/stack/observability-and-evals/).

## Where **lowob** RESEARCH covers Helicone

- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [Open-Source LLM Observability Tools Going Into 2027: Who Got Acquired, What's Still Independent, and How to Stay Portable](https://lowob.com/research/open-source-llm-observability-tools/)
- [LLM Observability Tools for 2027: 10 Platforms Compared on Tracing, Evals, OpenTelemetry and Price](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/)
- [Watching the Agents in 2027: Observability, Evals and the Consolidation Wave](https://lowob.com/research/agent-observability-2027/)
- [Can you leave your AI vendor? The exit test](https://lowob.com/research/company-brain/08-ownership-and-exit/)

## Common questions

**Who owns Helicone now?** Experiential Labs. Helicone's pricing page says 'Helicone is now part of Experiential Labs.' Mintlify bought Helicone on March 3, 2026, and Dealroom reported the sale to Experiential Labs on December 6, 2026 (reported), with terms undisclosed.

**Is Helicone still maintained?** In maintenance mode. Mintlify and Helicone said on March 3, 2026 that security updates, new models and bug fixes would keep shipping. Mintlify also said it would help customers with 'a smooth migration to another platform.'

**Should you use Helicone for a new project?** No. A tool in maintenance mode that has changed owners twice in a year is a poor base for new work. Langfuse is the **lowob** top pick for observability and evals; LiteLLM or Cloudflare AI Gateway cover the gateway role.

**How much does Helicone cost?** Hobby is free with 10,000 requests, 1 GB of storage, 1 seat and 7-day retention. Pro is $79 a month and Team $799 a month, both with unlimited seats; usage beyond the included 10,000 requests and 1 GB isn't priced on the page. Enterprise is custom. Checked December 14, 2026.

**What happens to existing Helicone users?** Dealroom reports that Experiential Labs will move Helicone to its own infrastructure over the coming months, that endpoint URLs, keys, SDKs and headers keep working, and that recent subscribers get $100 in credits (reported). Helicone's own page says 'Details to come soon.'

**Is Helicone open source?** Yes. The repository is Apache 2.0 and can be self-hosted with Docker Compose. Helm deployment is for enterprise, through Helicone.

## Sources

- [Helicone: pricing](https://www.helicone.ai/pricing), checked December 14, 2026
- [Helicone: joining Mintlify](https://www.helicone.ai/blog/joining-mintlify), March 3, 2026
- [Mintlify: Mintlify acquires Helicone](https://www.mintlify.com/blog/mintlify-acquires-helicone), March 3, 2026
- [Dealroom: Experiential Labs acquires LLM observability startup Helicone](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/), December 6, 2026 (reported)
- [Helicone on GitHub](https://github.com/Helicone/helicone), checked December 14, 2026
- [**lowob** RESEARCH: Best LLM Gateways 2027](https://lowob.com/research/best-llm-gateways/)

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Helicone also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/). [Suggest a tool for review](https://lowob.com/contact/?offer=review&category=Helicone&source=synapse-review). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-helicone) Starting from $1,000, set by scope on a free one-hour consultation.
