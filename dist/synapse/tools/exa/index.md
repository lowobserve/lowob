# Exa Review (2027)

Source: https://lowob.com/synapse/tools/exa/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: Exa search costs $4 to $7 per 1,000 requests in 2027, with $10 of free credits a month. Worked cost for an agent, extra charges, watch-outs and alternatives.

Exa is a web search engine built for AI agents. Search costs $4 to $7 per 1,000 requests and includes page text for up to 10 results, while pages you fetch separately cost $1 per 1,000 and answers cost $5 per 1,000. Every account gets $10 of free credit a month. Checked December 23, 2026.

**Verdict:** Buy Exa if your agent or research tool needs web search and page contents from one API. If it's people doing the searching and not code, skip it. It's **lowob**'s top pick for research search.

**lowob take:** Exa is priced like infrastructure, with no seats, no minimum and a free $10 that resets on the first of each month. A search already includes text for its first 10 results, so an agent that only searches pays for nothing else. What costs extra is results past 10, AI summaries and pages fetched on their own, so cap those in code. Deep Search, at $12 to $15 per 1,000, is where a careless loop gets expensive.

## Key facts

| Category | Search for research agents |
| --- | --- |
| **lowob** verdict | Top pick for research search |
| Best for | Research agents and tools that need web search with full page content. |
| Pricing | $10 of free credits a month; search $4 to $7 per 1,000 requests, text for up to 10 results included; separate page fetches $1 per 1,000 pages. Checked Dec 23, 2026. |
| What sets the bill | Search requests, then results above 10, AI summaries and separate page fetches |
| Watch out for | Metered Agent runs default to a $5 cap per run, $20 on ultra. Set your own cap. |
| Notes | Free monthly credits; usage-based |
| Website | [exa.ai](https://exa.ai) |
| Last reviewed | Dec 23, 2026 |

## Exa pricing in 2027

Prices come from [Exa's pricing page](https://exa.ai/pricing), checked December 23, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Search | $4 to $7 per 1,000 requests | Usage | Lite and instant $4, auto and fast $7; up to 10 results each, page text included |
| Deep Search | $12 to $15 per 1,000 requests | Usage | Deep-lite and deep $12, deep-reasoning $15 |
| Contents | $1 per 1,000 pages | Usage | For pages you fetch outside a search. Billed per content type, so text plus highlights is $2 |
| Answer | $5 per 1,000 requests | Usage | One written answer per request |
| Monitors | $2 per 1,000 requests | Usage | Scheduled searches |
| Agent | $0.012 to $1.00 per request | Usage | Fixed effort, minimal to xhigh; or metered at $0.10 per Agent Compute Unit |
| Websets | $0.10 per ACU plus $5 per 1,000 searches | Usage | An ACU is Exa's Agent Compute Unit |
| Growth | Not published | Monthly or annual, prepaid as credits | Zero data retention, 50 queries a second, a data processing agreement |
| Enterprise | Custom | Postpaid invoice | Volume discounts |

**Free option:** Exa's free plan is called Starter. It gives you $10 in credits at sign-up, which is enough for up to 2,500 Lite searches, and the balance resets to $10 on the first of each month. Past that you're on pay as you go, which Exa calls Developer, with prepaid credits and no subscription or minimum spend.

**What sets the bill:** It's mostly requests, since every search, answer and monitor run counts as one, and a search includes text and highlights for its first 10 results. Contents, at $1 per 1,000 pages, is what you pay to fetch pages without a search.

**Worked cost:** Say your agent makes 50,000 auto searches a month. That's 50 × $7 = $350, with text for up to 10 results per search included, and on Lite it would be 50 × $4 = $200. If it also fetches 250,000 known URLs through Contents, add 250 × $1 = $250, so the auto version comes to $600 a month, or $590 after the $10 credit.

**When something cheaper will do:** On price alone Exa isn't the lowest. [Perplexity](https://lowob.com/synapse/tools/perplexity/) has a Search API that also returns page text, at $5 per 1,000 requests or $1 with Fast Search (checked December 14, 2026), so those same 50,000 searches would be $250, or $50 with Fast Search, against $350 or $200 on Exa. If your agent mostly does simple lookups, run a sample of your own queries through both before you settle. Exa makes more sense when the agent has to find pages it doesn't know about and read them in full, or when you want the deeper search modes.

**Costs to watch:** Results above 10 cost $1 per 1,000, and so do AI page summaries, per 1,000 pages. On Agent runs you pay $0.005 for a search tool call, $0.02 for an email found and $0.07 for a phone number found. Exa Connect providers bill extra.

**Who it fits:** It's for developers who need a search API built for LLM retrieval. If your team only searches occasionally, you can stay inside the free $10 a month.

Before you move to Growth, get the prepaid amount and what happens to unused credits in writing.

## Watch-outs in Exa's terms

- Metered Agent runs are capped by default at $5 per run on auto and $20 on ultra. If a run should never cost that much, lower the cap in code.
- You pay for Growth upfront as prepaid credits, monthly or annually, and Exa doesn't publish the price.
- Enterprise is quoted, with volume discounts, and you pay afterward by invoice.
- Third-party enrichment through Exa Connect is billed at each provider's rate, for example $0.02 per credit for Fiber.ai.

## What Exa is

Exa is a search engine built for AI. Agents and research tools use its API to get web results and page contents back.

In **lowob**'s stack map it's grouped under [agent tools, browsing and sandboxes](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/), which are the tools that let an agent act, whether that's signing in to apps, browsing, searching or running code safely.

## Where it sits in lowob's picks

It's the top pick for research search in [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/), since one call returns both results and full page contents, at a per-request price you can cap.

## Alternatives to Exa

- [**Composio**](https://lowob.com/synapse/tools/composio/): top pick for authenticated tools for agents. Developers building agents that need to act in many third-party apps.
- [**Firecrawl**](https://lowob.com/synapse/tools/firecrawl/): top pick for parsing and web data. Use it when you already know the URLs and need clean markdown.
- [**Perplexity**](https://lowob.com/synapse/tools/perplexity/): an answer engine with an API, for when you want cited answers in one call. Its Search API also returns raw results with page text, for less than Exa charges.

The category also has Arcade, Smithery, Browserbase, Browser Use and Steel, which don't have a **lowob** review yet. Each is listed in [agent tools, browsing and sandboxes](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/).

Side by side: [Exa vs Firecrawl vs Perplexity API for agents](https://lowob.com/synapse/compare/exa-vs-firecrawl-vs-perplexity-api/).

## Skills that use Exa

- [Find content gaps against the results page](https://lowob.com/research/ground-control/skills/find-content-gaps-serp/): Compares your page with the pages that rank above it and lists the subtopics, questions and formats you're missing, plus one angle nobody covers.
- [Research a prospect](https://lowob.com/research/ground-control/skills/research-a-prospect/): Builds a one-page account brief on a target company, with every fact dated and sourced, likely priorities, fit, and three honest opening angles.
- [Write a research brief with citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/): Answers a research question in a short brief where every claim carries a citation, the evidence is graded, and what isn't known is said out loud.
- [Build a market map](https://lowob.com/research/ground-control/skills/build-a-market-map/): Sorts a list of companies or tools into a clear market map by segment and approach, and points out where the market is crowded and where it's thin.

See [every skill that uses Exa](https://lowob.com/research/ground-control/skills/tools/#exa) in the [**lowob** skills library](https://lowob.com/research/ground-control/skills/).

## Where lowob RESEARCH covers Exa

- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)

## Common questions

**What does Exa cost?** Search runs $4 to $7 per 1,000 requests, with text and highlights for the first 10 results included. Deep Search is $12 to $15, separate Contents fetches are $1 per 1,000 pages, and Answer is $5 per 1,000 requests. Every account gets $10 of credits a month. Checked December 23, 2026.

**How is Exa different from an ordinary search engine?** It's built for software, so results and page contents come back through an API designed for agents and research tools.

**Is Exa free?** Up to a point. The $10 monthly credit covers as many as 2,500 Lite searches. You don't have to pay to start, though Exa may ask for a card to verify you.

**When is Exa the wrong tool?** It's the wrong one when your agent needs to act inside third-party apps, which is what Composio is for, or when you already have the URLs and only need them parsed, which is Firecrawl's job.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-exa-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Exa).

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want Exa wired into the rest of the stack? A **lowob** SYNAPSE audit starts from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-exa)

## Sources

- [Exa: pricing](https://exa.ai/pricing), checked December 23, 2026
- [Exa official site](https://exa.ai)
- [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
