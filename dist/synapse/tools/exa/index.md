# Exa Review (2027)

Source: https://lowob.com/synapse/tools/exa/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: Exa charges $4 to $7 per 1,000 search requests, $1 per 1,000 pages of contents and $5 per 1,000 answers, with $10 of free credits each month, checked December 14, 2026.

**Verdict:** Buy Exa if an agent or research tool needs web search with page contents from one API. Skip it if people, not code, will do the searching. It is **lowob**'s top pick for research search.

**lowob take:** Exa is priced like infrastructure: no seats, no minimum, and the free $10 resets on the first of each month. The bill is set by how many requests an agent fires and how much page text it pulls, so cap both in code. Deep Search at $12 to $15 per 1,000 is where a careless loop gets expensive.

## Key facts

|  |  |
| --- | --- |
| Category | Search for research agents |
| **lowob** verdict | Top pick for research search |
| Best for | Research agents and tools that need web search with full page content. |
| Pricing | $10 of free credits a month; search $4 to $7 per 1,000 requests; contents $1 per 1,000 pages. Checked Dec 14, 2026. |
| What sets the bill | Requests, plus pages of content retrieved |
| Watch out for | Metered Agent runs default to a $5 cap per run, $20 on ultra. Set your own cap. |
| Notes | Free monthly credits; usage-based |
| Website | [exa.ai](https://exa.ai) |
| Last reviewed | Dec 14, 2026 |

## Exa pricing in 2027

Prices come from [Exa's pricing page](https://exa.ai/pricing), checked December 14, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Search | $4 to $7 per 1,000 requests | Usage | Lite and instant $4, auto and fast $7; up to 10 results each |
| Deep Search | $12 to $15 per 1,000 requests | Usage | Deep-lite and deep $12, deep-reasoning $15 |
| Contents | $1 per 1,000 pages | Usage | Billed per content type |
| Answer | $5 per 1,000 requests | Usage |  |
| Monitors | $2 per 1,000 requests | Usage | Scheduled searches |
| Agent | $0.012 to $1.00 per request | Usage | Fixed effort, minimal to xhigh; or metered at $0.10 per Agent Compute Unit |
| Websets | $0.10 per ACU plus $5 per 1,000 searches | Usage |  |
| Growth | Not published | Annual, prepaid credits | Paid upfront |
| Enterprise | Custom | Postpaid invoice | Volume discounts |

**Free option:** Starter gives $10 in credits at sign-up, enough for up to 2,500 Lite searches, and the balance resets to $10 on the first of each month.

**What sets the bill:** Requests and pages. Every search, answer and monitor run is a request; full page text is billed per 1,000 pages on top.

**Worked cost:** An agent making 50,000 auto searches a month pays 50 × $7 = $350. Pulling full text for 250,000 pages through Contents adds 250 × $1 = $250. About $600 a month, less the $10 credit.

**Costs to watch:** Results above 10 cost $1 per 1,000. AI page summaries cost $1 per 1,000 pages. On Agent runs, a search tool call is $0.005, an email found $0.02 and a phone number found $0.07. Exa Connect providers bill extra.

**Who it fits:** Developers who need a search API built for LLM retrieval. Teams that search only occasionally can stay inside the free $10 a month.

Before moving to Growth, get the prepaid amount and what happens to unused credits in writing. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-pricing)

## Watch-outs in Exa's terms

* Metered Agent runs carry a default cap of $5 per run on auto and $20 on ultra. Lower it in code if a run should never cost that much.
* Growth is billed annually and paid upfront as prepaid credits. The price is Not published.
* Enterprise is postpaid by invoice with volume discounts, on a quote.
* Third-party enrichment through Exa Connect is billed at each provider's rate, for example $0.02 per credit for Fiber.ai.

## What Exa is

Exa is a search engine built for AI, returning web results and page contents through an API designed for agents and research tools.

In **lowob**'s stack map it sits under [agent tools, browsing and sandboxes](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/), part of the actions layer. Give agents authenticated tools, browsers, web search and safe places to run code.

## Where it sits in **lowob**'s picks

It's the top pick for research in [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/). It returns results and full page contents in one call, at a per-request price you can cap.

## Alternatives to Exa

* [**Composio**](https://lowob.com/synapse/tools/composio/): top pick for authenticated tools for agents. Developers building agents that need to act in many third-party apps.
* [**Firecrawl**](https://lowob.com/synapse/tools/firecrawl/): top pick for parsing and web data. Use it when you already know the URLs and need clean markdown.
* [**Perplexity**](https://lowob.com/synapse/tools/perplexity/): an answer engine with an API, for cited answers instead of raw results.

Also in this category, without a **lowob** review yet: Arcade, Smithery, Browserbase, Browser Use, Steel. Each is listed in [agent tools, browsing and sandboxes](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/).

Side by side: [Exa vs Firecrawl vs Perplexity API for agents](https://lowob.com/synapse/compare/exa-vs-firecrawl-vs-perplexity-api/).

## Where **lowob** RESEARCH covers Exa

* [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)

## Common questions

**What does Exa cost?** Search is $4 to $7 per 1,000 requests, Deep Search $12 to $15, Contents $1 per 1,000 pages and Answer $5 per 1,000 requests. Every account gets $10 of credits a month. Checked December 14, 2026.

**How is Exa different from an ordinary search engine?** It is built for software. Results and page contents come back through an API designed for agents and research tools.

**Is Exa free?** Up to a point. The $10 monthly credit covers as many as 2,500 Lite searches and needs no payment method.

**When is Exa the wrong tool?** When the agent needs to act inside third-party apps, which is what Composio is for, or when you already have the URLs and only need them parsed, which is Firecrawl's job.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-exa-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=Exa&source=synapse-review).

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want Exa wired into the rest of the stack? **lowob** SYNAPSE audit starting from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-exa)

## Sources

* [Exa: pricing](https://exa.ai/pricing), checked December 14, 2026
* [Exa official site](https://exa.ai)
* [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser.

[Build my stack →](https://lowob.com/synapse/stack/)

## Content List

1. [Key facts](#key-facts)
2. [Pricing](#pricing)
3. [Watch-outs](#watch-outs)
4. [What Exa is](#what-it-is)
5. [Where it sits in **lowob**'s picks](#our-take)
6. [Alternatives](#alternatives)
7. [Related research](#related-research)
8. [Common questions](#common-questions)
