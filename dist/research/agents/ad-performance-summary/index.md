# How to get a weekly ad performance summary from an agent

Source: https://lowob.com/research/agents/ad-performance-summary/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Turn a weekly Meta and Google Ads export into a plain read: what is on target, what is not, and three proposals. It never changes budgets. Free skill.

**To get a weekly ad summary, export last week's Meta and Google Ads data, give it to an agent that computes click-through rate, cost per conversion and return on spend per campaign, and read its plain-English summary and proposals. The agent only reads and proposes, so a person decides on every budget, bid or campaign change.**

**IN SHORT:** The agent does the arithmetic and writes the first draft of the story, so you get one table, a short read and up to three proposals. No money moves until a person says so.

## Key facts

| Fact | Detail |
| --- | --- |
| Meta default attribution | If you pass no attribution window to the Insights API, Meta uses 7-day click. Async reports can take up to an hour ([Meta Marketing API](https://developers.facebook.com/docs/marketing-api/insights)). The `ads_read` permission was not stated on the page **lowob** read |
| Google Ads API reports | Queries are written in GAQL and sent with `Search` (paged) or `SearchStream` (one stream) ([Google Ads API](https://developers.google.com/google-ads/api/docs/reporting/overview)). The developer token and cost-in-micros details were not on the page **lowob** read |
| Small counts | Under about 20 conversions, rates swing a lot week to week (the skill's own rule of thumb, not a vendor figure) |
| Reporting tools | Supermetrics $59 a month; Madgicx $45 a month; Triple Whale has a free plan and does not publish its paid price; Northbeam does not publish a price ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Ad platforms | Google Ads charges for the ads you run, not for a software plan; Meta Ads publishes no minimum and suggests at least $5 to start ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Claude | $20 a month, or $17 on annual billing ($200); Claude Code $20 a month ($17 annual); the Claude Agent SDK is $0 with usage at API token rates ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Locking the agent down | Pair `allowed_tools` with `permission_mode="dontAsk"` ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Human approval in n8n | n8n can pause an AI Agent before a chosen tool runs and show the tool name and parameters to a person ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |

## Want this? Copy this skill

This skill reads a weekly ad export, computes click-through rate, cost per click, cost per conversion, conversion rate and return on ad spend per campaign, marks each on target, watch or off target, explains in plain words, and proposes up to three changes. It never changes a budget, bid or campaign.

```
---
name: weekly-ad-performance-read
description: "Analyzes a weekly paid media export (Google Ads, Meta, LinkedIn or mixed): computes CTR, CPC, CPA and ROAS per campaign and in total, compares against targets or last week, explains what drove results in plain English, and proposes up to three changes. Never changes budgets, bids or campaigns; a person approves any spend change. Use for weekly ad reports and paid media check-ins."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.1"
  source: https://lowob.com/research/ground-control/skills/weekly-ad-performance-read/
---
# Read weekly ad performance

## Step 1: Compute
Per campaign and in total: CTR (clicks / impressions), CPC (spend / clicks), CPA (spend / conversions), conversion rate (conversions / clicks), ROAS (revenue / spend) if revenue exists. Show your totals and check that they equal the sum of the rows. Round money to cents, rates to one decimal.

## Step 2: Compare
Against the user's targets (target CPA, break-even ROAS) and last week if given. Mark each campaign: on target, watch, off target.

## Step 3: Explain
Three to five plain sentences on what happened. Note known distortions:
- Brand search often looks great because those people were already looking for you.
- Retargeting results depend on the size of the audience feeding it.
- Small conversion counts (under about 20) swing a lot week to week.
- Platforms count conversions differently; don't add platform-reported conversions across platforms as if they were unique.

## Step 4: Recommend, don't act
Up to three changes, each with the reason and the expected trade-off. Write them as proposals. Do not change budgets, bids, targeting or campaign status. A person approves any change and makes it.

## Output
Table, three-to-five-sentence read, proposals, caveats.

## Added rules for this piece
- State the date range, the currency and the attribution setting for each platform. If Meta has no attribution window set in the report, say the default is 7-day click.
- Compare equal-length periods only. Show the totals check (rows add up to the total) in one line.
- Do not add platform-reported conversions across Meta and Google as if they were unique people.
- Under about 20 conversions for a campaign, show counts and say the rate is too noisy to act on.
- If you pulled data through an API, say which report and how many rows; do not retry in a loop.
```

## Try it in 5 minutes

1. Add the skill. In the Claude app, save the block as `SKILL.md` inside a folder named `weekly-ad-performance-read`, zip the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that (custom skills need code execution turned on). In Claude Code, save it as `.claude/skills/weekly-ad-performance-read/SKILL.md`. In ChatGPT, paste the block into the chat with your input.
2. Start a new chat and send the prompt below. It has a short sample, so you can watch the skill work before you use your own material.
3. Compare what you get with the next section, then swap in your own material.

```
Read last week's ad results. Target CPA $30. Break-even ROAS 2.5.

Campaign | Spend | Impressions | Clicks | Conversions | Revenue
Search - Brand | 120 | 2,000 | 300 | 30 | 2,400
Search - Generic | 900 | 45,000 | 900 | 18 | 1,620
Meta - Prospecting | 600 | 80,000 | 640 | 12 | 1,080
Meta - Retargeting | 200 | 15,000 | 300 | 10 | 900
```

## What you should see

**lowob** tested the library version of this skill (1.0) on December 20, 2026, using this sample. The rules added in version 1.1 weren't part of that run, so they may show up in your own output as extra lines or checks. Your wording will differ, but the shape shouldn't.

**Before (the sample input)**

```
Search - Brand: $120, 2,000 impr, 300 clicks, 30 conv, $2,400
Search - Generic: $900, 45,000 impr, 900 clicks, 18 conv, $1,620
Meta - Prospecting: $600, 80,000 impr, 640 clicks, 12 conv, $1,080
Meta - Retargeting: $200, 15,000 impr, 300 clicks, 10 conv, $900
Target CPA $30, break-even ROAS 2.5
```

**After (the skill's output)**

```
| Campaign | Spend | CTR | CPC | Conv. rate | CPA | ROAS | Status |
|---|---|---|---|---|---|---|---|
| Search - Brand | $120.00 | 15.0% | $0.40 | 10.0% | $4.00 | 20.0 | on target |
| Search - Generic | $900.00 | 2.0% | $1.00 | 2.0% | $50.00 | 1.8 | off target |
| Meta - Prospecting | $600.00 | 0.8% | $0.94 | 1.9% | $50.00 | 1.8 | off target |
| Meta - Retargeting | $200.00 | 2.0% | $0.67 | 3.3% | $20.00 | 4.5 | on target |
| Total | $1,820.00 | 1.5% | $0.85 | 3.3% | $26.00 | 3.3 | on target |

Check: totals equal the rows (spend $1,820, 142,000 impressions, 2,140 clicks, 70 conversions, $6,000 revenue).

The read
Summed across platforms, the account shows a $26 CPA and 3.3 ROAS, but Google and Meta may both claim some of the same sales. But brand search carries it: 30 of 70 conversions at $4 each, from people already searching for the business. Without brand, the other three campaigns spent $1,700 for 40 conversions ($42.50 CPA, 2.1 ROAS), below break-even. Generic search and prospecting both cost $50 per conversion; retargeting is healthy at $20. Conversion counts are small (10 to 30), so expect swings.

Proposals (for a person to approve)
1. Generic search: review the search terms report and add negatives before changing budget. Trade-off: fewer clicks, likely better CPA.
2. Prospecting: test two new creatives (see the ad copy skill) at the same budget for one more week before cutting. Trade-off: one more week near $50 CPA.
3. Retargeting: don't raise budget yet. It depends on prospecting and search traffic to fill the audience; raising it alone may just raise frequency.

Caveats: platform-reported conversions may overlap between Google and Meta.
```

**What changed and why:** the non-brand totals were computed separately ($1,700 spend, 40 conversions, $3,600 revenue). That one set of figures changes the story, since the account only looks healthy because brand search is cheap.

## Make it yours

- Add your account's targets and naming rules so it can group campaigns (brand, non-brand, retargeting).
- Paste last week's table as well to get week-over-week changes.
- Connect an export from Google Ads, Meta or a reporting tool on a schedule, and keep the "recommend, don't act" rule.
- Add your target cost per conversion and your break-even return.
- Decide who may change budgets: a named person, never the agent.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| Totals don't add up. | Step 1 asks it to check. For big exports, compute in a sheet or code and paste the totals. |
| It recommends pausing a campaign on one week of data. | Add: "No pause recommendations under 20 conversions or two weeks of data." |
| It offers to change budgets through a connector. | Decline. Spend changes are approved and made by a person. |
| The summary adds Meta and Google conversions into one number. | Added rule 3 says to show them side by side, never added. |

## What should you export, and for which dates?

Export one full week, Monday to Sunday, plus the week before it, so you're comparing two periods of the same length. For each campaign you need spend, impressions, clicks, conversions and revenue, and you should note the currency and, for Meta, the attribution setting. If you don't pass one through the API, Meta uses 7-day click, and the skill says so in its output.

![Last week's ads are computed, explained and proposed; a person changes budgets. Steps: Monday morning; Weekly ad export; Compute CTR, CPA, ROAS; Mark on target, watch, off; Explain and propose; A person decides; Budget change by a person.](https://lowob.com/assets/agents/ad-performance-summary-1.svg)

Read, never act.

Text version of this visual

1. Trigger: Monday morning
2. Input: Weekly ad export
3. Agent step: Compute CTR, CPA, ROAS
4. Agent step: Mark on target, watch, off
5. Agent step: Explain and propose
6. Person approves: A person decides
7. Output: Budget change by a person

## Which numbers does the agent compute?

It computes five for each campaign, which are click-through rate (clicks divided by impressions), cost per click, conversion rate, cost per conversion (CPA) and return on ad spend (ROAS, revenue divided by spend). It also checks that the rows add up to the total and says so in one line. In the sample, spend is $1,820 across 142,000 impressions, 2,140 clicks and 70 conversions, and the check passes.

A chat is fine for this if you have four campaigns. For a big export, compute the table in a sheet and paste in the totals, then let the agent explain them.

## How does it mark on target, watch or off target?

You give it two targets, a CPA and a break-even ROAS, which in the sample are $30 and 2.5. Brand search ($4 CPA, 20.0 ROAS) and retargeting ($20, 4.5) came out on target, while generic search and prospecting both landed at $50 per conversion and a 1.8 ROAS, so both are off target. The skill doesn't define "watch" beyond that, so if you want a band (say, within 10% of target), put it in your instructions.

The part you'll get the most from is the read that follows. Without brand, the other three campaigns spent $1,700 for 40 conversions, which works out to a $42.50 CPA and a 2.1 ROAS, and that's below break-even.

There's a catch in this sample, and it comes from the skill's own rule. Generic search had 18 conversions, prospecting 12 and retargeting 10, so all three sit under the 20 or so where the skill calls a rate too noisy to act on. Together they reach 40, so the $42.50 is a better figure to take into a meeting than any single campaign's.

It also shows you the size of the gap. At a $30 target, $1,700 should have bought about 57 conversions, which is 17 more than it did. At a 2.5 break-even it needed $4,250 in revenue and brought in $3,600. Google's 18 and Meta's 22 may include some of the same buyers, and if they do, the true cost per customer is higher. That's enough to check the search terms and test new ads, and it isn't enough to pause a campaign on one week.

## Which distortions should it flag?

| Distortion | What the summary should say |
| --- | --- |
| Brand search carries the total | Show results with and without brand, because brand traffic is people already looking for you |
| Retargeting looks great | Don't raise its budget alone; it depends on other campaigns to fill the audience, so more spend may only raise frequency |
| Small counts (under about 20 conversions) | Show counts, and say the rate is too noisy to act on |
| Two platforms count the same buyer | Report Meta and Google separately; platform-reported conversions may overlap |

## Why are conversions from two platforms never added?

Each platform counts the conversions it can claim, so a buyer who clicked a Meta ad on Monday and a Google ad on Wednesday may be counted by both, and adding the two can count some people twice. Keep the sample's Meta 22 and Google 48 side by side and note that they aren't unique people. If you need a deduplicated number, take it from your own analytics or CRM, such as [Google Analytics 4](https://lowob.com/synapse/tools/google-analytics-4/), and not from the ad platforms.

## Who changes the budget?

A person does. At Quillmoor, **lowob**'s example company of 12 people, the 2 marketers run the read on Monday, and the founders see three lines and one decision. The agent has read access to an export and nothing else, and if a connector offers to change a budget, decline it. The [Monday ad spend meeting](https://lowob.com/research/the-monday-morning-ad-spend-meeting/) follows the same rule, with numbers first and then a person deciding. If the ads work but cash still gets tighter, read [that page](https://lowob.com/research/the-ads-are-working-so-why-is-cash-getting-tighter/) next.

![Reading is automatic; spending is a person. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/ad-performance-summary-4.svg)

Budgets are money; a person decides.

Text version of this visual

1. Runs alone: Read the export: Read only
2. Runs alone: Compute the metrics: Arithmetic
3. Needs a person: Change a budget or bid: Marketing lead
4. Needs a person: Pause a campaign: Marketing lead
5. Never: Change campaigns itself: Money
6. Never: Call a week a trend: Too small
7. Rule: Proposals only.

## How do you get the data in: export, connector or API?

Start with an export, because there's nothing to set up. A reporting tool such as Supermetrics ($59 a month) or Madgicx ($45 a month) can deliver it on a schedule, and **lowob**'s [paid media and creative analytics stack](https://lowob.com/synapse/stack/paid-media-and-creative-analytics/) compares them. The Meta Insights API and the Google Ads API both work, but watch for the gaps in the table above, and have the agent say which report it pulled and how many rows. If a pull fails, have the agent stop and tell you, and don't let it retry in a loop. If you build it as an agent, lock its tools down and keep it read-only.

![The ad agent reads exports and writes a read; it cannot change a campaign. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/ad-performance-summary-2.svg)

The ad agent reads exports and writes a read; it cannot change a campaign

Text version of this visual

1. Model, used. Claude computes and explains.
2. Instructions, used. Library skill plus 5 added rules.
3. Skills, used. weekly-ad-performance-read v1.1.
4. Tools, used. Export, connector or report API; read-only.
5. Memory, used. Last week's numbers.

## What lowob would do this week

1. Export last week and the week before for every active campaign.
2. Write down your target CPA and break-even ROAS.
3. Run the sample first, then your own export.
4. Check the totals line against what your platform dashboards show.
5. Name the one person who may change budgets, and send the read to them every Monday.

Want a weekly ad read your team trusts? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### What attribution does Meta use if I set none?

In the Insights API it uses 7-day click, according to Meta's documentation.

### Can the agent change my budgets?

No. It only proposes changes and a person makes them, so give it an export or read-only access.

### How many conversions are enough?

Results swing a lot from week to week under about 20 conversions, so the skill shows counts and says the rate is too noisy to act on.

### Does it fix my attribution?

No. What it does is state the date range, currency and attribution setting, which tells you what you're reading.

In this series · **lowob** AGENTS · Module 5: Commercial agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to triage your inbox with an agent that drafts but never sends](https://lowob.com/research/agents/inbox-triage/) Commercial agents
- [How to score and route inbound leads with an agent](https://lowob.com/research/agents/lead-scoring-and-routing/) Commercial agents
- [How to research a prospect with an agent](https://lowob.com/research/agents/ai-prospect-research/) Commercial agents
- [How to write outreach emails with an agent while a person approves each one](https://lowob.com/research/agents/outreach-drafts-with-approval/) Commercial agents
- [How to get a meeting prep brief before every call](https://lowob.com/research/agents/meeting-prep-brief/) Commercial agents
- [How to turn call notes into CRM updates without typing them in](https://lowob.com/research/agents/call-notes-to-crm-updates/) Commercial agents
- [How to keep CRM data clean with an agent](https://lowob.com/research/agents/crm-hygiene-agent/) Commercial agents
- [How to watch competitor pricing pages with an agent](https://lowob.com/research/agents/competitor-pricing-watch/) Commercial agents
- [How to turn a campaign brief into ad variants that fit each platform](https://lowob.com/research/agents/campaign-brief-to-ad-variants/) Commercial agents
- [How to triage support tickets and draft replies with an agent](https://lowob.com/research/agents/support-triage-and-reply-drafts/) Commercial agents
- [How to moderate a community and keep an FAQ current with an agent](https://lowob.com/research/agents/community-moderation-and-faq/) Commercial agents
- [How to prepare a QBR and a renewal with an agent](https://lowob.com/research/agents/qbr-and-renewal-prep/) Commercial agents

## Next move

Export last week and the week before, run the skill, and take the read to whoever sets the budget on Monday. If the total looks healthy, ask what it looks like without brand search before anyone spends more.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-ad-performance-summary) Starts with a free one-hour consultation.

## Sources

- [Meta Marketing API Insights](https://developers.facebook.com/docs/marketing-api/insights)
- [Google Ads API reporting overview](https://developers.google.com/google-ads/api/docs/reporting/overview)
- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [n8n human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [The Monday morning ad spend meeting](https://lowob.com/research/the-monday-morning-ad-spend-meeting/)
- [Paid media and creative analytics stack](https://lowob.com/synapse/stack/paid-media-and-creative-analytics/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to get a weekly ad performance summary from an agent. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/ad-performance-summary/](https://lowob.com/research/agents/ad-performance-summary/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Updated the steps for adding the skill to Claude.
- December 23, 2026: Aligned the small-count rule at about 20 conversions and showed how it applies to the sample.
- December 20, 2026: First published.
