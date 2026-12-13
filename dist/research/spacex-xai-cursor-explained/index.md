---
title: 'SpaceX, xAI and Cursor Explained: How the Deals Fit Together and What Changed
  for Cursor Users'
seoTitle: 'SpaceX, xAI and Cursor: The Deals and What Changed'
slug: spacex-xai-cursor-explained
description: SpaceX absorbed xAI in Feb 2026, then bought Cursor for $60B (closed
  14 Aug 2026). Cursor plans now start at $8 with Grok-only models. What changed and
  why.
pillar: Strategy
type: explainer
primary_query: spacex cursor acquisition
author: Chris Wells
status: published
dataAsOf: '2026-11-30'
nextReview: 2027-02
related:
- /research/ai-coding-2027/
- /research/ai-consolidation-2027/
- /research/how-to-negotiate-an-ai-software-contract/
- /research/ai-startup-valuations-2026/
- /research/how-to-choose-an-ai-agent-platform/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# SpaceX, xAI and Cursor Explained: How the Deals Fit Together and What Changed for Cursor Users

*Updated 30 November 2026 · Next review: February 2027 · By Chris Wells*

**IN SHORT:** SpaceX absorbed xAI (and with it X) in February 2026, listed on Nasdaq in June, and closed its $60B purchase of the AI coding tool Cursor on 14 August 2026. Cursor's pricing has since been rebuilt around Grok: a new $8 Plus plan runs on Grok models only, and other providers' models are billed at API list price on the higher plans. If your team codes in Cursor, check which plan you're on and which models you're actually paying for.

## Key facts

| Fact | As of | Source |
|---|---|---|
| SpaceX absorbed xAI, including X, in February 2026 | Feb 2026 | [9to5Mac](https://9to5mac.com/2026/08/14/spacex-lands-deal-to-likely-purchase-claude-code-and-openai-codex-competitor/) |
| xAI was valued at $250B in the SpaceX deal | Nov 2026 | [OfficeChai](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/) |
| SpaceX priced its IPO at $135 a share, raising $75.0B, ticker SPCX on Nasdaq | Jun 2026 | [Renaissance Capital](https://www.renaissancecapital.com/IPO-Center/News/119775/SpaceX-prices-record-setting-$75-billion-IPO-at-$135-as-expected) |
| SpaceX signed a definitive agreement to buy Cursor for $60B on 16 June 2026 | Jun 2026 | [Sacra](https://sacra.com/c/cursor) |
| The Cursor acquisition closed on 14 August 2026; Cursor's team joined SpaceXAI | Aug 2026 | [9to5Mac](https://9to5mac.com/2026/08/14/spacex-lands-deal-to-likely-purchase-claude-code-and-openai-codex-competitor/) |
| The Cursor deal was the largest startup acquisition on record, nearly double Google's $32B Wiz deal | 2026 | [Crunchbase News](https://news.crunchbase.com/ma/2026-mergers-acquisitions-record-cursor-spcx/) |
| Cursor's Plus plan costs $8 a month and includes Grok models only | Nov 2026 | [Cursor](https://cursor.com/pricing) |

## How did the deals happen, in order?

| Date | What happened | Source |
|---|---|---|
| Feb 2026 | SpaceX absorbs xAI, which already owned X | [9to5Mac](https://9to5mac.com/2026/08/14/spacex-lands-deal-to-likely-purchase-claude-code-and-openai-codex-competitor/) |
| 21 Apr 2026 | SpaceX and Cursor start "working closely together"; the arrangement included a $10B payment from SpaceX to Cursor | [9to5Mac](https://9to5mac.com/2026/08/14/spacex-lands-deal-to-likely-purchase-claude-code-and-openai-codex-competitor/) |
| Mid-Apr 2026 | Cursor reported in talks to raise at a $50B valuation (never announced) | [Sacra](https://sacra.com/c/cursor) |
| 11 Jun 2026 | SpaceX IPO priced at $135, $75.0B raised | [Renaissance Capital](https://www.renaissancecapital.com/IPO-Center/News/119775/SpaceX-prices-record-setting-$75-billion-IPO-at-$135-as-expected) |
| 16 Jun 2026 | Definitive agreement to buy Cursor for $60B | [Sacra](https://sacra.com/c/cursor) |
| 11 to 12 Aug 2026 | SpaceXAI releases Grok Bot and Grok 4.6, built with Cursor's help | [9to5Mac](https://9to5mac.com/2026/08/14/spacex-lands-deal-to-likely-purchase-claude-code-and-openai-codex-competitor/) |
| 14 Aug 2026 | Deal closes; Cursor says it is "now part of" SpaceX | [9to5Mac](https://9to5mac.com/2026/08/14/spacex-lands-deal-to-likely-purchase-claude-code-and-openai-codex-competitor/) |

Reports differ on structure and timing. Sacra describes an all-stock deal ([Sacra](https://sacra.com/research/why-spacex-bought-cursor/)); Crunchbase News doesn't say whether it was stock or cash ([Crunchbase News](https://news.crunchbase.com/ma/2026-mergers-acquisitions-record-cursor-spcx/)). We go with the 14 August closing date Cursor itself announced.

## Why would a rocket company buy a coding tool?

Because SpaceX is now also an AI company, and Cursor fills the gap between its compute and its customers. Sacra lays out the logic ([Sacra](https://sacra.com/research/why-spacex-bought-cursor/)):

- **Compute.** xAI's Colossus clusters have 700,000+ GPUs coming online. Cursor gets a path to train its own models on them.
- **Training data.** xAI gets access to developer edits and completions, the raw material for a better coding model.
- **Distribution.** Cursor is the application developers already pay for. Sacra puts the stack as chips (the Terafab factory), compute (Colossus), models (Grok) and Cursor at the top.

The price looks steep until you look at Cursor's growth. Sacra estimates Cursor's annualized revenue went from about $1.2B at the end of 2025 to about $4B by May 2026, and forecast more than $6B by year-end ([Sacra](https://sacra.com/c/cursor)). At announcement, Sacra worked the $60B price out to about 15 times Cursor's annualized revenue ([Sacra](https://sacra.com/research/why-spacex-bought-cursor/)).

![Cursor annualized revenue, Sacra estimates: $65M in November 2024, $100M in February 2025, $200M in April 2025, about $1.2B at the end of 2025 and about $4B in May 2026.](/assets/research/charts/spacex-xai-cursor-explained-1.svg)
*Chart: **lowob** RESEARCH. Source: [Sacra](https://sacra.com/c/cursor) and [Sacra research](https://sacra.com/research/why-spacex-bought-cursor/) estimates.*

There's a catch in the economics. Sacra estimated Cursor's gross margin at about -20% ([Sacra](https://sacra.com/research/why-spacex-bought-cursor/)), meaning it spent more on model costs than it earned on many accounts. Enterprise accounts were gross-margin positive; individual developer accounts lost money ([Sacra](https://sacra.com/c/cursor)). Paying other labs for every request was the problem. Owning the model is SpaceX's fix, and that explains the new pricing.

## What does the combined AI business look like?

Bigger than most people assume, and odder. Sacra estimates xAI made $3.2B of revenue in 2025, including about $500M from AI products and about $900M of Grok revenue through X, with ads at $1.8B. Add Cursor and Sacra puts the combined AI business at roughly $7B annualized ([Sacra](https://sacra.com/research/why-spacex-bought-cursor/)).

The odd part: some of SpaceX's AI customers are its competitors. Sacra counts about $26B of compute contracts, with Anthropic paying about $1.25B a month and Google about $920M a month, for roughly $33B of forward contracted revenue. Those contracts can be terminated, so count them as committed money that SpaceX hasn't collected yet ([Sacra](https://sacra.com/research/why-spacex-bought-cursor/)).

For a Cursor customer, that matters in one way. The company that now owns your coding tool also rents compute to the labs whose models you might prefer inside it. Its incentive is to push you toward Grok inside Cursor while still selling GPUs to everyone else.

## What changed for Cursor users?

Pricing, mainly. Here's the before and after.

| Plan | Before the deal (per Sacra) | Now (Cursor pricing page, checked 30 Nov 2026) |
|---|---|---|
| Free | Limited, 2,000 completions a month | Limited agent and chat requests |
| Entry paid | Pro, $20/month | Plus, $8/month, Grok models only |
| Mid tier | n/a | Premium, $30/month, 4x Plus usage |
| High tier | n/a | Super, $100/month, 15x Plus usage |
| Top tier | Ultra, $200/month | Ultra, $200/month, 50x Plus usage |
| Teams | Business, $40/user/month | Teams, from $30/user/month |
| Enterprise | Custom | Custom, pooled usage |

Sources: [Sacra](https://sacra.com/c/cursor), [Cursor](https://cursor.com/pricing).

Three changes matter more than the prices:

1. **Grok is the default.** The $8 plan says plainly: "Only Grok models are available on this plan." On Premium and above, third-party models are billed at API list price, separately from your usage pool ([Cursor](https://cursor.com/pricing)). Before the deal, Cursor had multi-year partnerships with OpenAI, Anthropic, Google and xAI ([Sacra](https://sacra.com/c/cursor)).
2. **The terms moved.** Subscription terms now link to x.ai, under a footer labeled "SpaceXSI Subscription Terms" ([Cursor](https://cursor.com/pricing)). Your legal team should read the version you're actually bound by.
3. **Privacy mode still exists.** When it's on, Cursor states code is not used for training by Cursor or its model providers. Admins can turn it on team-wide ([Cursor](https://cursor.com/pricing)). Given that training data is part of the deal's logic, check it's on.

If you already know this: the expensive part for teams is now the separate meter on non-Grok models. A team that standardized on a Claude or GPT model inside Cursor will see that spend move from a predictable seat fee to usage at API list price. Model it before renewal.

## What are the alternatives?

| Tool | Owner | What we know | Source |
|---|---|---|---|
| Cursor | SpaceX | About $4B annualized revenue (May 2026, Sacra estimate) | [Sacra](https://sacra.com/c/cursor) |
| Claude Code | Anthropic | Launched Feb 2025; Anthropic doesn't break out its revenue | [Sacra](https://sacra.com/research/why-spacex-bought-cursor/) |
| OpenAI Codex | OpenAI | $1B (Jan 2026; metric not specified by Sacra) | [Sacra](https://sacra.com/research/why-spacex-bought-cursor/) |
| Devin and Windsurf | Cognition | $492M ARR (Apr 2026); Cognition valued at $48B | [Sacra](https://sacra.com/research/why-spacex-bought-cursor/), [OfficeChai](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/) |
| GitHub Copilot | Microsoft | $400M ARR, last figure we found (Nov 2024) | [Sacra](https://sacra.com/research/why-spacex-bought-cursor/) |

The revenue figures come from different dates and definitions, so use the table as an ownership map. Every serious option is now owned by, or is, a model lab or a hyperscaler. The neutral, bring-your-own-model coding tool mostly disappeared in 2026. For more on how we expect that to play out, see [AI coding in 2027](/research/ai-coding-2027/).

## Should you switch away from Cursor?

Not automatically. If Grok models do your work well, the $8 and $30 plans are cheaper than what you paid before. Switch, or run a second tool, if:

- your team depends on a specific non-Grok model and the API-rate billing costs more than a seat elsewhere
- your security team won't accept the new subscription terms
- you sell to customers who ask where your code and prompts are processed, and you can't answer cleanly

## What we'd do

1. **Pull last month's Cursor usage by model.** Price the non-Grok share at API list price. That's your new bill.
2. **Confirm privacy mode is enforced at the team level.** If it's left to each developer, someone will forget.
3. **Read the current subscription terms** linked from the pricing page, and diff them against what you signed.
4. **Pilot one alternative for two weeks** on a real project so you have a fallback with numbers behind it (see [how to choose an AI agent platform](/research/how-to-choose-an-ai-agent-platform/)).
5. **Ask for a price lock at renewal.** SpaceX wants Cursor's revenue to keep growing; use that.

## Common questions

**Did SpaceX buy Cursor?**
Yes. SpaceX signed a definitive agreement on 16 June 2026 to buy Cursor and its parent, Anysphere, for $60B. The deal closed on 14 August 2026, and Cursor's team joined SpaceXAI.

**How much did SpaceX pay for Cursor?**
$60B. Crunchbase News called it the largest startup acquisition on record, nearly double Google's $32B purchase of Wiz. Sacra described it as all-stock.

**When did SpaceX acquire xAI?**
SpaceX absorbed xAI, which owned X, in February 2026. OfficeChai lists the deal value at $250B.

**Does Cursor still support Claude and GPT models?**
Yes, on paid plans above Plus, but third-party models are billed at API list price, separately from the usage pool. The $8 Plus plan includes Grok models only.

**How much does Cursor cost now?**
As of 30 November 2026: Free, Plus $8/month, Premium $30/month, Super $100/month, Ultra $200/month, Teams from $30 per user per month, and custom Enterprise pricing.

**Does Cursor train on my code after the SpaceX deal?**
Cursor states that with privacy mode on, code data is not used for training by Cursor or its model providers. Admins can enforce it team-wide. Check the setting and the current terms rather than relying on defaults.

**What happened to the SpaceX IPO?**
SpaceX priced its IPO at $135 a share in June 2026, raising $75.0B, and trades on Nasdaq as SPCX. The Cursor deal closed after the listing.

## Next move

Export your team's Cursor usage for the last 30 days, split it by model, and work out what it would cost under the new plans before your next renewal.

## Changelog

- **30 Nov 2026:** First published. Deal timeline, rationale, Cursor revenue chart, before-and-after pricing, alternatives and switch criteria.
- **Next review, Feb 2027:** re-check Cursor plans and model access, new revenue figures, and any changes to subscription or data terms.

## Sources

- [Cursor: Pricing (checked 30 Nov 2026)](https://cursor.com/pricing)
- [Sacra: Cursor company profile](https://sacra.com/c/cursor)
- [Sacra: Why SpaceX bought Cursor](https://sacra.com/research/why-spacex-bought-cursor/)
- [9to5Mac: SpaceX completes Cursor acquisition (14 Aug 2026)](https://9to5mac.com/2026/08/14/spacex-lands-deal-to-likely-purchase-claude-code-and-openai-codex-competitor/)
- [Crunchbase News: 2026 M&A record, Cursor and SpaceX](https://news.crunchbase.com/ma/2026-mergers-acquisitions-record-cursor-spcx/)
- [Renaissance Capital: SpaceX prices record-setting $75 billion IPO at $135](https://www.renaissancecapital.com/IPO-Center/News/119775/SpaceX-prices-record-setting-$75-billion-IPO-at-$135-as-expected)
- [OfficeChai: The 30 most valuable AI startups (November 2026)](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/)
