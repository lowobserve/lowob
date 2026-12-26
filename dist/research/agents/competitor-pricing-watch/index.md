# How to watch competitor pricing pages with an agent

Source: https://lowob.com/research/agents/competitor-pricing-watch/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Snapshot rivals' public pricing pages, compare each with the last and get a change report. Free skill, free tools, and the legal caveat.

**To watch competitor pricing, save a dated text snapshot of each public pricing page on a schedule, have an agent compare it with the last snapshot plan by plan and price by price, and read the change report before anyone changes your own prices. The agent reads public pages only and never touches your pricing. A person decides what, if anything, to do about a change.**

**IN SHORT:** A pricing watch is a habit where you capture, compare, read and decide, with the agent doing the first two and drafting the third. **lowob** hasn't measured how often software prices move, but plenty of your reports will probably just say "no change", and that's fine.

## Key facts

| Fact | Detail |
| --- | --- |
| Visualping free plan | 150 checks a month across 5 pages. Personal 1K is $14 a month billed monthly or $10 annually, with 1,000 checks, 10 pages and a check every 15 minutes. Slack alerts start on a Business plan ([Visualping](https://visualping.io/pricing)) |
| robots.txt | A request to crawlers, not access authorization. A 4xx response on robots.txt means a crawler may crawl anything; a 5xx means it must assume everything is disallowed. Cache it for no more than 24 hours unless it is unreachable ([RFC 9309](https://www.rfc-editor.org/rfc/rfc9309)) |
| How often prices move | In groundcontrol's December 20, 2026 recheck of 55 event prices, 41 were unchanged, 10 passed, 2 changed and 2 were not reached ([groundcontrol recheck](https://lowob.com/research/agents/scheduled-data-rechecks/)) |
| Search-change tools | Semrush from $139 a month and Ahrefs $29 a month track competitor changes in search, not prices ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Automation tools | Zapier from $19.99 a month billed annually; Make $12 a month billed annually at 10,000 credits; n8n €20 a month billed annually, with a free self-hosted Community Edition ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Claude | $20 a month, or $17 on annual billing ($200); Claude Code $20 a month ($17 annual); the Claude Agent SDK is $0, with usage billed at API token rates ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Locking the agent down | Pair `allowed_tools` with `permission_mode="dontAsk"`; `allowed_tools` alone does not limit `bypassPermissions` ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Human approval in n8n | n8n can pause an AI Agent before a chosen tool runs and ask a person to approve or deny ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |

## Want this? Copy this skill

This skill takes a dated text snapshot of a competitor's public pricing page and compares it with the last one field by field, then reports added, removed and changed plans, prices and wording, with a short labeled read on what it may signal. It reads public pages only, and what makes it safer to schedule is the last section, "Added rules for this piece".

```
---
name: watch-competitor-pricing
description: "Monitors competitor pricing pages over time: captures a dated text snapshot of plans, prices, billing terms, limits and feature lists, compares each new capture with the last one, and writes a change report (added, removed, changed, wording shifts) with a short read on what it may signal. Reads public pages only. Use for competitive intelligence, pricing strategy and sales battlecards."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.1"
  source: https://lowob.com/research/ground-control/skills/watch-competitor-pricing/
---
# Watch competitors' pricing pages

## Setup (once)
Keep a list: competitor, pricing page URL, date added. Store each capture as dated text (for example `pricing-snapshots/competitor/2026-12-20.md`), or in a sheet if you're working in chat.

## Each run
1. **Capture:** fetch the public pricing page (or the user pastes it). Record the date and URL. Extract into a fixed structure: plan names; price per plan (monthly and annual, currency, per seat or flat); free trial or free plan; usage limits; key features per plan; add-ons; fine print (minimum seats, contract length).
2. **Compare** with the last capture, field by field:
   - **Added / removed** plans, features or add-ons.
   - **Changed** prices, limits or terms (show old to new).
   - **Wording shifts** in headlines or plan descriptions (quote both).
3. **Read:** two or three sentences on what it may signal (moving upmarket, pushing annual, bundling AI features). Label it as interpretation.
4. **Report:** change table, the read, and "no change" lines for competitors that stayed the same.

## Rules
- Public pages only. Don't log in, bypass paywalls or scrape against a site's terms.
- If a page uses a calculator or region-based pricing, note the settings you captured (region, currency, seat count).
- Never guess a price you can't see.

## Added rules for this piece
- Record the date, the URL, and the settings you saw (region, currency, billing period, seat count) with every snapshot.
- Report a price only if you can see it on the page. If a plan says "contact us", write "not published".
- A robots.txt file is a request to crawlers, not permission or a ban in law. Check the site's terms yourself before automating checks; if the terms forbid it, paste the page by hand instead.
- Keep a person between the report and any change to your own prices. The report never changes your pricing page.
```

## Try it in 5 minutes

1. Add the skill. In the Claude app, save the block as `SKILL.md` inside a folder named `watch-competitor-pricing`, zip the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that (custom skills need code execution turned on). In Claude Code, save it as `.claude/skills/watch-competitor-pricing/SKILL.md`. In ChatGPT, paste the block into the chat with your input.
2. Start a new chat and send the prompt below. It has a short sample, so you can watch the skill work before you use your own material.
3. Compare what you get with the next section, then swap in your own material.

```
Compare these two captures of a competitor's pricing page and write the change report.

CAPTURE 1 (Nov 20, 2026, https://example-rival.com/pricing)
Starter: $19/mo, 3 users, 1,000 contacts
Pro: $49/mo, 10 users, 10,000 contacts, automations
Business: $99/mo, unlimited users, 50,000 contacts, automations, API
Free trial: 14 days

CAPTURE 2 (Dec 20, 2026, same URL)
Starter: $24/mo, 3 users, 1,000 contacts
Pro: $49/mo, 10 users, 10,000 contacts, automations, AI assistant
Business: $99/mo billed annually ($119 monthly), unlimited users, 50,000 contacts, automations, AI assistant, API
Free trial: 14 days
Headline changed from "Simple pricing for growing teams" to "Pricing for teams that run on AI"
```

## What you should see

*Tested by* ***lowob*** *on December 20, 2026, on the library version of this skill (1.0), using this sample. The added rules in version 1.1 were not part of that run, so your own output may show them as extra lines or checks. Your wording will differ; the shape should not.*

**Before (the sample input)**

```
Nov 20: Starter $19, 3 users, 1,000 contacts / Pro $49, 10 users, 10,000, automations / Business $99, unlimited, 50,000, automations, API / 14-day trial / "Simple pricing for growing teams"
Dec 20: Starter $24 / Pro $49 + AI assistant / Business $99 annual or $119 monthly + AI assistant / 14-day trial / "Pricing for teams that run on AI"
```

**After (the skill's output)**

```
Change report: example-rival.com/pricing, Nov 20 to Dec 20, 2026

| Item | Type | Nov 20 | Dec 20 |
|---|---|---|---|
| Starter price | changed | $19/mo | $24/mo (+$5, +26%) |
| Pro features | added | automations | automations, AI assistant |
| Business price | changed (terms) | $99/mo | $99/mo billed annually; $119 billed monthly |
| Business features | added | automations, API | automations, AI assistant, API |
| Page headline | wording | "Simple pricing for growing teams" | "Pricing for teams that run on AI" |
| Free trial | no change | 14 days | 14 days |
| Users and contact limits | no change | | |

The read (interpretation)
They raised the entry price and added an AI assistant to the top two plans. Pro's price held. Business now costs $119 billed monthly, up from $99, and $99 needs an annual commitment. Together with the headline, it looks like a push to sell AI as the reason to upgrade and to lock in annual revenue. Starter buyers comparing on price now see $24.

Snapshot saved: 2026-12-20. Captured settings: default region and currency (USD), no seat calculator.
```

**Why this matters:** the report keeps what changed (a table) apart from what it might mean (labeled as a read), and it says plainly which items stayed the same.

## Make it yours

- Run it monthly to begin with, using a scheduled task in Claude or a scheduled agent in n8n or Zapier that fetches the pages and hands the text to the skill. You can go weekly for a competitor whose prices turn out to move.
- Add a battlecard line to the output: one sentence your sales team can use.
- Track your own pricing page too, so you can see changes side by side.
- A page-change monitor such as Visualping can tell you when to run it.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It invents a price from a hidden calculator. | The rules say never guess. Note the settings you can see, or capture the calculator's output by hand. |
| False "changes" from page layout or currency. | Keep the capture structure fixed and record region and currency every time. |
| The site blocks automated fetches. | Paste the page text yourself. Don't work around the block. |
| The page loads prices with JavaScript and the snapshot comes back empty. | Paste the text by hand, or use a monitor that renders the page. |

## What should you capture, and in what shape?

Capture the same fields every time and in the same order, which means plan names, price per plan (monthly and annual, currency, per seat or flat), free trial or free plan, usage limits, key features per plan, add-ons, and the fine print such as minimum seats and contract length. A fixed shape is what makes the comparison mean something, because if the structure drifts, the agent reports "changes" that are only your formatting.

Record the date, the URL and the settings you saw (region, currency, billing period, seat count) with every snapshot. Store each capture as a dated text file, for example `pricing-snapshots/competitor/2026-12-20.md`, or in a sheet if you work in chat.

![The pricing watch compares dated snapshots; it never edits your prices. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/competitor-pricing-watch-2.svg)

The pricing watch compares dated snapshots; it never edits your prices

Text version of this visual

1. Model, used. Claude compares snapshots.
2. Instructions, used. Library skill plus 4 added rules.
3. Skills, used. watch-competitor-pricing v1.1.
4. Tools, used. Web fetch for public pages; file store for snapshots.
5. Memory, used. Dated snapshots.

## How do you compare two snapshots?

You go field by field and sort what's different into three buckets. **Added or removed** covers plans, features and add-ons. **Changed** covers prices, limits and terms, shown as old to new, and **Wording shifts** covers headlines and plan descriptions, with both versions quoted. After that come two or three sentences on what the change may signal, clearly labeled as interpretation.

In the sample above, the entry plan went from $19 to $24 and an AI assistant showed up in the top two plans. Pro stayed at $49, while Business now needs an annual commitment to hold $99 and costs $119 billed monthly. The headline also moved from "Simple pricing for growing teams" to "Pricing for teams that run on AI", which the skill reads as a push to sell AI as the reason to upgrade and to lock in annual revenue. That's a guess, and the report labels it as one.

## What about calculators and region-based pages?

Don't let the agent guess. If a page uses a seat calculator or shows different prices by region, write down the settings you captured and report only what you can see, and if a plan says "contact us", the right entry is "not published". A made-up price in a competitor report does more damage than a gap, because someone will repeat it in a sales call.

## Is it allowed? Terms, robots.txt and what is public

A robots.txt file is a request to crawlers, and RFC 9309 says its rules are "not a form of access authorization", so it can't tell you whether automated checks are allowed, and it isn't a legal ban either. What you need to read is the site's terms, and if they forbid automated access, paste the page in by hand instead. The skill only reads public pages, so there are no logins and no paywall tricks.

This is general information, not legal advice. If a competitor's page matters enough to automate, ask a lawyer to read its terms once.

![Reading and comparing are automatic; responding is a person. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/competitor-pricing-watch-4.svg)

A robots.txt file is a request, not permission.

Text version of this visual

1. Runs alone: Fetch public pages: Read only
2. Runs alone: Compare snapshots: Text
3. Needs a person: Change your own prices: Founder
4. Needs a person: Decide if scraping is allowed: Ops lead
5. Never: Log in or bypass a paywall: Rule
6. Never: Guess a hidden price: Not shown
7. Rule: Public pages only.

## Which free and cheap monitors can tell you when to run it?

Visualping is free for 150 checks a month across 5 pages, which works out to one check a day on each page and covers a short competitor list. Paid plans start with Personal 1K at $10 a month on annual billing or $14 monthly, and that gets you 1,000 checks, 10 pages and checks every 15 minutes. Slack alerts need a Business plan, which starts at $100 a month on annual billing or $140 monthly ([Visualping](https://visualping.io/pricing), December 23, 2026). **lowob** hasn't tested these monitors itself, so treat the plan details as the vendor's claims.

For a monthly or even a weekly watch, the free plan is enough, so don't pay for speed you won't use. The numbers on the paid plan also don't stretch as far as they look. If you check one page every 15 minutes, that's 96 checks a day and about 2,880 in a 30-day month, nearly three times what Personal 1K gives you. Spread its 1,000 checks across all 10 pages and you get about three a day on each. What you'd be paying for is more pages, and a few more looks at each one.

To wire the agent into a schedule, n8n, Zapier and Make all work, and their prices are in the table at the top. Semrush and Ahrefs are worth knowing about, but they watch search and not price pages.

## How do you read the signal without overclaiming?

Treat every "read" as a hypothesis. **lowob** has no change rate for software pricing pages, and its nearest figure is for event prices, where 2 of the 55 it rechecked on December 20, 2026 had changed, so a change is worth noticing and a quiet week is normal. Ask the agent for the evidence behind each line of its read, keep the read to two or three sentences, and if the headline changed, have it quote both versions so you can judge for yourself.

## Who decides your price response?

A person does, every time. Take Quillmoor, **lowob**'s example company of 12 people, where the sales lead watches four competitors and runs the skill monthly. The founders read the change report before the pricing meeting and decide whether to respond. The agent has no write access to Quillmoor's site, its HubSpot or its pricing page, and the report never changes a price.

![Snapshots are compared weekly or monthly; a person decides what to do. Steps: Weekly or monthly; Fetch each pricing page; Save a dated snapshot; Compare with the last one; Write the change report; A person reads it; Decision on your pricing.](https://lowob.com/assets/agents/competitor-pricing-watch-1.svg)

Observe, compare, then decide.

Text version of this visual

1. Trigger: Weekly or monthly
2. Tool call: Fetch each pricing page
3. Agent step: Save a dated snapshot
4. Agent step: Compare with the last one
5. Agent step: Write the change report
6. Person approves: A person reads it
7. Output: Decision on your pricing

## What lowob would do this week

1. List the 3 to 5 competitors and the plan you compare against.
2. Capture each pricing page once today as dated text, with region, currency and billing period noted.
3. Read each site's terms and decide, per site, whether to automate or paste by hand.
4. Add the skill, run it on next month's capture, and read the report with a founder.
5. Keep the "no change" lines in the report, because a quiet month tells you something too.

Want a competitor-watch routine that stays on the right side of the line? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is robots.txt a legal permission?

No. RFC 9309 says its rules are not a form of access authorization. Check the site's terms before you automate checks, and paste the page by hand if they forbid it.

### How often do prices change?

**lowob** hasn't measured it for software. The nearest figure is groundcontrol's December 20, 2026 recheck, where 2 of 55 event prices had changed and 41 were the same. That's for event prices and not a promise about any one competitor.

### Is there a free monitor?

Yes. Visualping has a free plan of 150 checks a month across 5 pages, according to its pricing page on December 23, 2026.

### Does the agent change my own prices?

No. It reads and reports. A person decides any response and makes the change.

In this series · **lowob** AGENTS · Module 5: Commercial agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to triage your inbox with an agent that drafts but never sends](https://lowob.com/research/agents/inbox-triage/) Commercial agents
- [How to score and route inbound leads with an agent](https://lowob.com/research/agents/lead-scoring-and-routing/) Commercial agents
- [How to research a prospect with an agent](https://lowob.com/research/agents/ai-prospect-research/) Commercial agents
- [How to write outreach emails with an agent while a person approves each one](https://lowob.com/research/agents/outreach-drafts-with-approval/) Commercial agents
- [How to get a meeting prep brief before every call](https://lowob.com/research/agents/meeting-prep-brief/) Commercial agents
- [How to turn call notes into CRM updates without typing them in](https://lowob.com/research/agents/call-notes-to-crm-updates/) Commercial agents
- [How to keep CRM data clean with an agent](https://lowob.com/research/agents/crm-hygiene-agent/) Commercial agents
- [How to get a weekly ad performance summary from an agent](https://lowob.com/research/agents/ad-performance-summary/) Commercial agents
- [How to turn a campaign brief into ad variants that fit each platform](https://lowob.com/research/agents/campaign-brief-to-ad-variants/) Commercial agents
- [How to triage support tickets and draft replies with an agent](https://lowob.com/research/agents/support-triage-and-reply-drafts/) Commercial agents
- [How to moderate a community and keep an FAQ current with an agent](https://lowob.com/research/agents/community-moderation-and-faq/) Commercial agents
- [How to prepare a QBR and a renewal with an agent](https://lowob.com/research/agents/qbr-and-renewal-prep/) Commercial agents

## Next move

Save today's pricing page from your three closest competitors as dated text, so next month's copies have something to be compared with. When a real change shows up and you're not sure whether to respond, bring both versions to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-competitor-pricing-watch) Starts with a free one-hour consultation.

## Sources

- [Visualping pricing](https://visualping.io/pricing)
- [RFC 9309, Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309)
- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [n8n human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [Semrush on **lowob** SYNAPSE](https://lowob.com/synapse/tools/semrush/)
- [Ahrefs on **lowob** SYNAPSE](https://lowob.com/synapse/tools/ahrefs/)
- [A competitor map built from lost deals](https://lowob.com/research/a-competitor-map-built-from-lost-deals-not-logos/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to watch competitor pricing pages with an agent. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/competitor-pricing-watch/](https://lowob.com/research/agents/competitor-pricing-watch/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added how far Visualping's free and paid checks actually go.
- December 23, 2026: Added the price of the Visualping plan that includes Slack alerts, dated the price-change figures and removed a claim about how often software prices move.
- December 20, 2026: First published.
