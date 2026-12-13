# What Changed in AI Pricing: December 2026

Source: https://lowob.com/research/ai-pricing-changes-december-2026/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Every AI pricing change we could date and source to November or December 2026: Gemini 4 Carbon doubling, Cursor becoming Grok Build, Notion credits and more.

**We logged 12 AI pricing changes dated between November 9 and December 15, 2026. The biggest: Gemini 4 Carbon doubled to $4 in and $20 out on December 1, and Cursor became Grok Build on November 30, with $30 as the closest match to the old $20 plan.**

**IN SHORT:** Model prices moved both ways: Google raised Carbon and launched Neon cheaper than OpenAI's top tier, while Amazon priced Ergo at $1 and $3. On the application side the change was in packaging, with seats gaining credit allowances and billing defaults shifting to the organization. Two more changes are already scheduled for January 1, 2027.

**What this means for 2027:** Price changes now arrive monthly, not at renewal. Put a named owner on each AI meter in your contracts and check vendor pricing pages on a calendar, starting with the two increases already set for January 1.

## Key facts

| Finding | Value | Date |
| --- | --- | --- |
| Changes logged | 12 | November 9 to December 15, 2026 |
| Largest model price rise | Gemini 4 Carbon, from $2 / $10 to $4 / $20 per million tokens | December 1 |
| Cheapest new model | Amazon Ergo, $1 / $3 on Bedrock | December 1 |
| Biggest plan change | Cursor renamed Grok Build; Pro at $20 maps to Premium at $30 | November 30 |
| New meter switched on | Cloudflare AI Search | December 1 |
| Already scheduled | Gemini 3.8 Flash doubles; Azure AI Gateway paid billing starts | January 1, 2027 |

## The change log

Each row is dated by the vendor or by a dated third-party capture, and links to where we read it. Where only a week is known, we show the week.

| Date (2026) | Vendor | What changed | Type |
| --- | --- | --- | --- |
| Nov 9 | Anthropic | Claude Fable 5.2 and Mythos 5.2 released at $8 per million input tokens and $40 output, plus a pricier fast mode [Source](https://lowob.com/news/claude-fable-5-2-escalation-budget/) | Model price |
| Nov 18 | Google | Gemini 4 Neon released at $3 in, $15 out and $0.15 cached input, per million tokens [Source](https://lowob.com/news/gemini-4-neon-pricing/) | Model price |
| Nov 23 to 29 | Notion | Business seats now include 1,500 Standard and 500 Select credits a month; Custom Agents were $10 per 1,000 credits bought as needed. Extra credits have no listed price [Source](https://www.notion.com/pricing) | Credits |
| Nov 23 to 29 | Together AI | Preemptible H100 from $1.99 to $2.00 an hour; H200 from $2.99 to $3.00 [Source](https://www.together.ai/pricing) | Compute |
| Nov 25 (effective Dec 30) | GitHub | Copilot code review by licensed members bills to the organization by default; organization billing needs AI Credits paid usage [Source](https://github.blog/changelog/2026-11-25-copilot-code-review-billing-will-default-to-the-organization) | Billing default |
| Nov 30 | Grok Build (formerly Cursor) | Cursor renamed; closest match to the $20 Pro plan is Premium at $30. Legacy plans keep their price until you switch or cancel [Source](https://opentools.ai/resources/cursor-pricing) | Plan change |
| Nov 30 | Anthropic | claude-sonnet-4-5 retired; named replacement is Sonnet 5.5 [Source](https://platform.claude.com/docs/en/about-claude/model-deprecations) | Retirement |
| Dec 1 | Google | Gemini 4 Carbon's introductory $2 in and $10 out ended; now $4 in and $20 out [Source](https://lowob.com/news/gemini-carbon-price-doubles-amazon-ergo/) | Model price |
| Dec 1 | Amazon | Ergo, an open-weight model, launched on Bedrock at $1 in, $3 out and $0.03 cached input [Source](https://lowob.com/news/gemini-carbon-price-doubles-amazon-ergo/) | Model price |
| Dec 1 | Cloudflare | AI Search billing began: $0.75 per million ingestion tokens, $2 per GB-month and $0.75 per 1,000 semantic queries beyond a free allowance [Source](https://developers.cloudflare.com/ai-search/platform/limits-pricing/) | New meter |
| Dec 2 | OpenAI | Dots agent extended to ChatGPT Plus; no list-price change recorded [Source](https://lowob.com/news/openai-dots-chatgpt-plus-wallet/) | Packaging |
| Dec 15 | Google | Gemini 4 Argon leaves Google AI Studio; API calls route to Gemini 4 Carbon at Carbon rates [Source](https://aistudio.google.com/docs/pricing) | Retirement |

## Which way did model prices move?

Both ways, and that's the point to budget around. Google ended Gemini 4 Carbon's introductory price on December 1, so the same Carbon workload costs twice what it did in November. Google also says Carbon uses more tokens than Gemini 4 Argon on complex work, which multiplies the change. Two weeks earlier it had launched Gemini 4 Neon at $3 and $15, and on December 1 Amazon priced Ergo at $1 and $3.

Model retirements belong in the same log because they force a price change. Anthropic retired claude-sonnet-4-5 on November 30, and on December 15 Google stops offering Gemini 4 Argon in AI Studio, routing API calls to Carbon at Carbon rates. A team that pinned Argon pays whatever Carbon costs.

## What changed for plans and seats?

Packaging moved more than list prices. Notion folded credits into the Business seat. GitHub changed who pays for Copilot code review by default, from the member's own allowance to the organization, from December 30; admins who want the old behavior must choose Member before then. Grok Build kept Cursor's $200 top plan but put the closest match to Cursor Pro at $30, and lets legacy subscribers keep their price until they switch or cancel. Our [SpaceX, xAI and Cursor explainer](https://lowob.com/research/spacex-xai-cursor-explained/) covers the background.

## What's already scheduled?

* **Gemini 3.8 Flash, January 1, 2027.** Google's pricing page shows $0.75 in and $3.75 out through December 31, then $1.50 and $7.50.
* **Azure AI Gateway, January 1, 2027.** After 10,000 free requests per gateway a month, $500 a month per gateway for up to 10 million requests, plus $20 per extra million (InfoQ, November 28, via [lowob NEWSDESK](https://lowob.com/news/azure-ai-gateway-ga-billing-jan-2027/)).
* **Claude Opus 4.5, January 22, 2027.** Tentative retirement date; Anthropic names Opus 5.5 as the replacement.

## Worked example: one month of Carbon

A product sending 400 million input tokens and 40 million output tokens a month to Gemini 4 Carbon paid $800 plus $400, or $1,200, at November's price. From December 1 the same traffic costs $1,600 plus $800, or $2,400. Routing half the input and output to Ergo at $1 and $3 would bring the December bill to $1,200 plus $260, or $1,460, before any change in quality. Test that before you move traffic.

## What we'd do

Reprice last month's usage at this month's rates, model by model. Search your code for retired model IDs. Then put each meter, its price and a monthly cap in the [AI meter budget planner](https://lowob.com/research/ai-meter-budget-planner/). This log runs monthly alongside the quarterly [AI Pricing Index](https://lowob.com/research/ai-pricing-index/); the Q2 2027 index will carry these changes into its rows. Spotted a change we missed? [Send it with a source](https://lowob.com/contact/?topic=pricing-change-log&source=research-ai-pricing-changes-december-2026).

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=ai-pricing-changes&source=ai-pricing-changes-december-2026)

## Common questions

### Did Gemini 4 Carbon go up in price?

Yes. Google's introductory price of $2 per million input tokens and $10 output ran through November 30, 2026. From December 1 it is $4 and $20.

### What happened to Cursor's pricing?

Cursor was renamed Grok Build on November 30, 2026. Plans run from free and $8 up to $200 a month. The closest match to the old $20 Pro plan is Premium at $30, and legacy plans keep their prices until you switch or cancel.

### Which AI price changes take effect in January 2027?

Gemini 3.8 Flash rises from $0.75 and $3.75 to $1.50 and $7.50 per million tokens on January 1, and Azure AI Gateway paid billing starts the same day. Claude Opus 4.5 has a tentative retirement date of January 22.

### How often is this change log published?

Monthly. It covers changes we can date and source to the month, and it feeds the quarterly AI Pricing Index.

## Sources

* [Anthropic: Claude Fable 5.2 and Mythos 5.2 (via lowob NEWSDESK, November 29)](https://www.anthropic.com/claude-fable-and-mythos-5-2)
* [Google: Introducing Gemini 4 Neon, November 18](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)
* [Google: Gemini 4 Carbon now available](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)
* [Amazon Web Services: Amazon Ergo](https://aws.amazon.com/products/ergo/)
* [Notion: pricing](https://www.notion.com/pricing)
* [PricingSaaS: AI pricing changes, week of November 23 to 29, 2026](https://pricingsaas.com/news/ai/2026W49)
* [Together AI: pricing](https://www.together.ai/pricing)
* [GitHub changelog: Copilot code review billing will default to the organization, November 25](https://github.blog/changelog/2026-11-25-copilot-code-review-billing-will-default-to-the-organization)
* [Grok Build: pricing](https://grok.com/pricing)
* [OpenTools: Cursor pricing (Grok Build rename, November 30)](https://opentools.ai/resources/cursor-pricing)
* [Anthropic: model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
* [Cloudflare: AI Search limits and pricing](https://developers.cloudflare.com/ai-search/platform/limits-pricing/)
* [TechCrunch: OpenAI rolls out Dots to ChatGPT Plus, December 2](https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/)
* [Google AI Studio: Gemini API pricing](https://aistudio.google.com/docs/pricing)
* [InfoQ: Azure AI Gateway generally available, November 28](https://www.infoq.com/news/2026/11/azure-ai-gateway-ga/)
* [lowob RESEARCH: AI Pricing Index, Q1 2027](https://lowob.com/research/ai-pricing-index/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
