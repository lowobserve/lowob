# How to get a weekly analytics report written for you

Source: https://lowob.com/research/agents/weekly-analytics-report-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Turn GA4 and Search Console numbers into a two-minute weekly report: what moved, possible reasons, odd data and one action. Free skill and a worked example.

**To get a weekly analytics report written for you, export or pull last week's and the prior week's numbers, give them to an agent with a skill that computes the changes and separates facts from guesses, and read the five-line summary it returns.** The skill below turns the numbers into a report you can read in two minutes: what moved, the possible reasons (labeled as possible), anything odd, and one action. It doesn't email anyone.

**IN SHORT:** The agent does the arithmetic first and explains second, and it has to say which source each number came from. When a week is tiny, it shows raw counts instead of a big percentage, and a person reads the report before anyone else does.

## Key facts

| Fact | Detail |
| --- | --- |
| GA4 Data API | Gives programmatic access to report data (`runReport` and others). It doesn't work with legacy Universal Analytics properties ([Google](https://developers.google.com/analytics/devguides/reporting/data/v1)) |
| GA4 quotas | For a standard property: 200,000 tokens a day, 40,000 an hour, 10 concurrent requests. Daily quotas reset at midnight Pacific ([Google](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)) |
| Search Console API | Search Analytics allows 1,200 queries a minute per site, and a project gets 30,000,000 a day. The row maximum per request wasn't on the page **lowob** read ([Google](https://developers.google.com/webmaster-tools/limits)) |
| Human review in n8n | n8n can pause an AI Agent before a chosen tool runs and ask a person to approve or deny, with the tool name and parameters shown. Channels include n8n Chat, Slack, Discord, Telegram, Teams, Gmail and Outlook ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| **lowob**'s own week | lowob.com in Search Console, December 12 to 18, 2026 versus December 5 to 11: clicks 35 versus 12 (+192%); impressions 13,965 versus 7,086 (+97%) (**lowob** calculation) |
| Export caps | The top-queries export is capped at 1,000 rows. **lowob**'s 3-month file totals 18 clicks and 13,021 impressions over 1,000 queries; the pages file totals 82 clicks and 32,277 impressions (**lowob** calculation). That export holds only 51 days of data, from October 29, 2026 |
| Prices | Google Analytics 4 and Google Search Console are free; Plausible is $9 a month; Fathom Analytics is from $15 a month for 100,000 pageviews; PostHog has a $0 base (groundcontrol by **lowob**, read December 20, 2026) |

## The weekly summary skill

### Want this? Copy this skill

This skill turns last week's numbers into a short report you can read in two minutes. It works from an export or from an API pull. This is version 1.1 of the groundcontrol library's weekly summary skill; the section "Added rules for this piece" is the new part.

```
---
name: weekly-analytics-summary
description: "Writes a plain-English weekly website or product analytics summary from Google Analytics, PostHog, Plausible or similar exports: computes week-over-week changes for traffic, channels, top pages and key events (sign-ups, purchases), separates what the data shows from possible explanations, flags anomalies and data gaps, and ends with one recommended action and one question. Use for weekly reports, Monday check-ins and stakeholder updates."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.1"
  source: https://lowob.com/research/ground-control/skills/weekly-analytics-summary/
---
# Write a weekly analytics summary

## Step 1: Compute
For each metric, this week, last week, change and percent change (change / last week). Do channels and top pages too. Compute the key conversion rate (key events / sessions, or the user's definition) for both weeks. Check that channel rows add up to the total; if they don't, say so (overlaps and "unassigned" are common).

## Step 2: Separate facts from explanations
- **What moved:** the three biggest changes that matter to the business (key events first, then traffic sources, then pages).
- **Possible reasons:** only ones the data points to (for example "email sessions fell 42%, and email traffic usually converts well"). Label them as possible. Ask about things you can't see (was a newsletter sent? a campaign paused?).
- **Anomalies:** spikes, drops to zero, tracking gaps, bot-looking traffic.

## Step 3: Write
1. **Five-line summary** for a busy reader: headline, traffic, conversions, the main driver, the action.
2. **Table** of metrics with changes.
3. **One action** for this week and **one question** for the team.
Keep it under 200 words plus the table. Don't call one week a trend.

## Added rules for this piece
- Name the source of every number: GA4 or Search Console. Never add GA4 sessions to Search Console clicks, or compare them; they count different things.
- State the two date ranges and the time zone at the top.
- If you pulled the numbers through an API, say how many requests you made. The GA4 Data API gives a standard property 200,000 tokens a day; do not retry in a loop.
- If a week has fewer than 100 impressions or 10 clicks, say the numbers are too small for a percentage and show the raw counts.
```

### Try it in 5 minutes

1. Add the skill using the steps below, or paste it into a new chat.
2. Send this prompt. It includes a short sample, so you can see the skill work before you use your own numbers.
3. Compare what you get with the result under "What you should see", then swap in your own material.

```
Write the weekly summary.

Metric | This week | Last week
Users | 4,820 | 4,100
Sessions | 6,300 | 5,600
Sign-ups (key event) | 96 | 112

Sessions by channel | This week | Last week
Organic search | 3,100 | 2,500
Direct | 1,400 | 1,450
Social | 1,200 | 900
Email | 350 | 600
Referral | 250 | 150

Top pages (sessions) | This week | Last week
/blog/crm-guide/ | 1,900 | 1,200
/pricing/ | 640 | 700
/signup/ | 410 | 480
```

- **Claude (claude.ai or desktop):** save the block as `SKILL.md` inside a folder named `weekly-analytics-summary`, ZIP the folder, and upload it under Plugins (Add, then "Upload plugin"), or at Customize > Skills > + > Create skill > "Upload a skill" if your sidebar still shows Customize ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on.
- **Claude Code:** save it to `.claude/skills/weekly-analytics-summary/SKILL.md`, then type `/weekly-analytics-summary` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input ([OpenAI Academy](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.

### What you should see

Tested by **lowob** on December 20, 2026. The output below is what came back when the original library version (1.0) was followed strictly on this made-up sample. Version 1.1's four added rules haven't been re-run on it yet, so expect the same shape plus the added checks. Your wording will differ.

```
Summary
1. More visitors, fewer sign-ups.
2. Sessions rose 12.5% to 6,300, led by organic search (+24%), mostly the CRM guide (+58%).
3. Sign-ups fell 14.3% to 96; the sign-up rate dropped from 2.0% to 1.5% of sessions.
4. Email sessions fell 42% (600 to 350), and visits to /pricing/ (-9%) and /signup/ (-15%) fell too.
5. Action: check whether the CRM guide's readers are reaching pricing, and confirm whether this week's email went out.

| Metric | This week | Last week | Change |
|---|---|---|---|
| Users | 4,820 | 4,100 | +720 (+17.6%) |
| Sessions | 6,300 | 5,600 | +700 (+12.5%) |
| Sign-ups | 96 | 112 | -16 (-14.3%) |
| Sign-up rate | 1.5% | 2.0% | -0.5 points |
| Organic search | 3,100 | 2,500 | +600 (+24.0%) |
| Direct | 1,400 | 1,450 | -50 (-3.4%) |
| Social | 1,200 | 900 | +300 (+33.3%) |
| Email | 350 | 600 | -250 (-41.7%) |
| Referral | 250 | 150 | +100 (+66.7%) |
| /blog/crm-guide/ | 1,900 | 1,200 | +700 (+58.3%) |
| /pricing/ | 640 | 700 | -60 (-8.6%) |
| /signup/ | 410 | 480 | -70 (-14.6%) |

Channels add up to total sessions both weeks.

Possible reasons (not confirmed): the new traffic is blog readers who aren't ready to sign up, while email (often a high-intent source) fell. One week isn't a trend.

Action: add a clear next step from the CRM guide to pricing or a free trial.
(Note from lowob: the skill asks for one action, and this run gave two. Pick one before you send the report.)
Question: did the weekly email go out, and to the usual list?
```

**lowob** will hold version 1.1 to a real test. lowob.com's clicks went from 12 to 35 week over week, which is +192%. Both counts are above the skill's 10-click line, so as written it would still print that percentage, and the test needs a higher line, such as 50 clicks. With that set, the report should show the raw counts, say they're too few to call a trend, and mention that impressions nearly doubled (7,086 to 13,965). That hasn't been run yet, so no result is shown.

![The same week reported two ways. The raw version says clicks rose 192%, and with a higher click line it says clicks went from 12 to 35, too few to call a trend, while impressions nearly doubled from 7,086 to 13,965.](https://lowob.com/assets/agents/weekly-analytics-report-agent-3.svg)

A small week is not called a trend

Text version of this visual

1. Before (Raw change): Clicks +192% this week.
2. After (With a higher click line): Clicks went from 12 to 35. Too few to call a trend. Impressions nearly doubled (7,086 to 13,965).

### Make it yours

- Define your key event and your sign-up rate once in the skill, for example "trial starts divided by sessions".
- Paste exports from GA4, PostHog or Plausible. A connector or scheduled task can deliver them every Monday.
- Add your own thresholds: "Only mention changes over 10% or 50 sessions."
- Pick one source of truth (GA4, Search Console or both) and the day the week ends.
- Add your own event names, such as sign-up or demo request.

### When it goes wrong

| What you see | What to do |
| --- | --- |
| Percent changes are computed against this week instead of last week. | Step 1 says change divided by last week. Ask it to recheck. |
| It states a cause as fact. | Ask for causes under "possible reasons" only, with the evidence. |
| Channels don't add up. | That's normal in some tools (unassigned, cross-channel). The skill should say so, not force it. |
| A big percentage on a tiny number. | Added rule 4 asks for raw counts under 100 impressions or 10 clicks. Raise that line while your site is small, because **lowob**'s own week of 12 to 35 clicks would get past it. |

## What goes into a useful weekly report?

A useful weekly report has a short summary, a table, one action and one question, and that's all. A busy reader gets five lines covering the headline, traffic, conversions, the main driver and the action. Then comes a table of metrics with their changes, with the prose kept under about 200 words. If your report needs a meeting to explain it, it's too long.

![A weekly report is computed first, then explained, then read by a person. Steps: Monday morning; This week and last week; Compute the changes; Separate facts from reasons; Write five lines and one action; A person reads it; Report to the team.](https://lowob.com/assets/agents/weekly-analytics-report-agent-1.svg)

Numbers before words.

Text version of this visual

1. Trigger: Monday morning
2. Input: This week and last week
3. Agent step: Compute the changes
4. Agent step: Separate facts from reasons
5. Agent step: Write five lines and one action
6. Person approves: A person reads it
7. Output: Report to the team

## How do you pull the data: export, API or connector?

Start with an export, which is free and something you can read yourself, and move to the API only when the weekly paste gets annoying. The GA4 Data API works with GA4 properties, not legacy Universal Analytics, and a standard property gets 200,000 tokens a day ([Google](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)). The Search Console API allows 1,200 queries a minute per site ([Google](https://developers.google.com/webmaster-tools/limits)). If you pull through an API, the skill says how many requests it made, and it doesn't retry in a loop. See [Google Analytics 4](https://lowob.com/synapse/tools/google-analytics-4/) and [Google Search Console](https://lowob.com/synapse/tools/google-search-console/).

| Limit | GA4 Data API | Search Console API |
| --- | --- | --- |
| Per day | 200,000 tokens (standard property) | 30,000,000 queries per project |
| Per hour or minute | 40,000 tokens an hour | 1,200 Search Analytics queries a minute per site |
| Concurrency | 10 concurrent requests | Not on the page **lowob** read |
| Reset | Midnight Pacific | Not stated |

Both sets of limits were read December 20, 2026, and quotas change.

## Facts first, reasons second

The skill computes before it explains. For every metric you get this week, last week, the change and the percent change, with the percent taken against last week. Then it separates what moved from why it might have. A reason is only allowed if the data points to it, and it's labeled "possible". So "Email sessions fell 42%, and email traffic usually converts well" is a lead to follow up and not a conclusion.

## When is a week too small to trust?

A week is too small to trust with percentages when it has under 100 impressions or 10 clicks, and that's where the skill switches to raw counts. Treat that as the lowest sensible line. lowob.com's own week gets past it, with clicks going from 12 to 35, and a +192% headline would still mislead anyone reading it fast. If your site is that size, raise the click line to about 50 so a week like that shows raw counts. Impressions, at 7,086 to 13,965, are a bigger sample, but even those are one week.

## How do you schedule it, and who reads it?

Schedule it for Monday morning and give it to one named reader first. At Quillmoor, a made-up 12-person firm, the marketing lead gets the report at 8 on Monday and the founders read the five-line version. A scheduled task can deliver the export, and in n8n you can add a human review step before anything is sent ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)). See [n8n](https://lowob.com/synapse/tools/n8n/). Since the data sources are free, what you pay for is the agent. If you paste the numbers in by hand, a chat plan covers it. Claude has a free plan with usage limits, which may be enough for one report a week, and Pro is $20 a month or $17 on annual billing ($200), per groundcontrol. If you run it through an API, you pay for tokens. A report on a few hundred rows is a small run, and **lowob** will measure it over the first four weeks.

The five parts: Claude computes and writes, the instructions are the library skill plus four added rules, the tools are GA4 and Search Console exports or APIs (read only), and memory is last week's numbers.

![The report agent needs data access and last week's memory. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/weekly-analytics-report-agent-2.svg)

The report agent needs data access and last week's memory

Text version of this visual

1. Model, used. Claude computes and writes.
2. Instructions, used. Library skill plus four added rules.
3. Skills, used. weekly-analytics-summary v1.1.
4. Tools, used. GA4 and Search Console exports or APIs; read-only.
5. Memory, used. Last week's numbers.

## What should the report never do?

It shouldn't change tracking or tags, make claims the data can't support, or go out before a person has read it.

![Reading is automatic; sending is a person. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/weekly-analytics-report-agent-4.svg)

The report informs; a person decides.

Text version of this visual

1. Runs alone: Pull the numbers: Read only
2. Runs alone: Compute changes: Arithmetic
3. Runs alone: Draft the report: Text
4. Needs a person: Send it to the team: Marketing lead
5. Never: Change tracking or tags: Live data
6. Never: Make claims the data cannot support: Rule
7. Rule: Facts from the data; guesses labeled as guesses.

## Search Console and GA4: why do the numbers differ?

They count different things, so never add GA4 sessions to Search Console clicks or compare them. The skill names the source of every number. Even inside Search Console the totals vary by export: **lowob**'s 3-month queries export totaled 18 clicks over its 1,000 rows, while the pages export totaled 82. If your numbers don't match, check which export you're reading before you suspect a bug. For the wider picture, see [analytics and attribution](https://lowob.com/synapse/stack/analytics-and-attribution/).

## What we'd do

1. Pick one source of truth and the day your week ends.
2. Export this week and last week, and run the skill by hand once.
3. Check every percent against last week, not this week.
4. Add your thresholds and your own key event to the skill.
5. Schedule it for Monday morning, with one named reader.
6. Want a weekly report set up for your team? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

Pair it with a monitoring routine: see the [AI agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/).

## Common questions

### Does GA4 have an API?

Yes, the Data API. It works with GA4 properties, not legacy Universal Analytics.

### How many requests can I make?

A standard property gets 200,000 tokens a day through the Data API.

### Can the agent email the report?

It can draft it. A person sends it, or you turn on human review in a no-code builder such as n8n.

In this series · **lowob** AGENTS · Module 4: Site management and web

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to build a website change pack from live, with undo copies](https://lowob.com/research/agents/site-change-pack-with-undo/) Site management and web
- [How to deploy a website through GitHub and Cloudflare Pages with an agent](https://lowob.com/research/agents/deploy-github-cloudflare-pages/) Site management and web
- [How to check links and watch for 404s with an agent](https://lowob.com/research/agents/link-checker-and-404-watch/) Site management and web
- [How to recheck your data on a schedule: the groundcontrol recheck, step by step](https://lowob.com/research/agents/scheduled-data-rechecks/) Site management and web
- [How to route website form leads to the right person with an agent](https://lowob.com/research/agents/website-forms-and-lead-routing/) Site management and web
- [How to run an accessibility check on your website with an agent](https://lowob.com/research/agents/website-accessibility-check/) Site management and web
- [How to check and fix page speed with an agent](https://lowob.com/research/agents/page-speed-check/) Site management and web
- [How to tidy up your website images and assets with an agent](https://lowob.com/research/agents/image-and-asset-tidy-up/) Site management and web
- [How to watch your website for downtime and unexpected changes](https://lowob.com/research/agents/website-uptime-and-change-alerts/) Site management and web

## Next move

On Monday, export the last two full weeks from either GA4 or Search Console, run the skill by hand and check one of its percentages yourself. If your numbers are too small to say much or you can't tell which change matters, bring the exports to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-weekly-analytics-report-agent) Starts with a free one-hour consultation.

## Sources

- [Google: GA4 Data API](https://developers.google.com/analytics/devguides/reporting/data/v1)
- [Google: GA4 Data API quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)
- [Google: Search Console API limits](https://developers.google.com/webmaster-tools/limits)
- [n8n: human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026
- **lowob** Search Console exports for lowob.com, calculated December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to get a weekly analytics report written for you. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/weekly-analytics-report-agent/](https://lowob.com/research/agents/weekly-analytics-report-agent/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added Claude's free plan to the cost of running the report by hand.
- December 23, 2026: Corrected the small-numbers rule: lowob's own example week is above the skill's 10-click line, so the page now suggests a higher one for small sites.
- December 20, 2026: First published.
