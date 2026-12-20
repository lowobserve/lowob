# How to write the weekly story behind your dashboard with an AI agent

Source: https://lowob.com/research/agents/how-to-write-a-dashboard-narrative-with-an-ai-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Copy a skill that turns two weeks of dashboard numbers into five plain lines: what moved, why it might have, and one action. With a before and after.

<section id="answer">

**To write the story behind a dashboard with an AI agent, give it this week and last week from the same source and date ranges, and ask for five lines: what moved, what might explain it, what would confirm it, and one thing to do. A person edits the draft and posts it.**

</section>

**IN SHORT:** A dashboard shows numbers, and people still ask "so what?". The agent reads two matching weeks and drafts a short story. Its reasons are labeled "possible", and a person posts the result.

## Key facts

| Fact | Detail |
|---|---|
| Same ranges, same source | The skill pulls this week and last week from the same source and the same date ranges, writes both ranges at the top, and says so if the last day is partial (the skill text) |
| The format | A five-line summary, a table of metrics with changes, one action and one question; under 200 words plus the table; one week is never called a trend (the skill text) |
| Cost of a scheduled run | The Claude Agent SDK result message reports a cost figure (`total_cost_usd`) per run. **lowob** has not measured this skill's runs yet |
| Analytics tools | Data Studio free; Metabase free and open source, with cloud from $100 a month; Google Analytics 4 free, Analytics 360 on request; Plausible $9 a month ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Claude | $20 a month, or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| BI vendors' narrative features | Not read for this piece, so **lowob** makes no claim about what they do or cost |

## Want this? Copy this skill

A dashboard shows numbers; people ask "so what?". This is the groundcontrol skill "Write a weekly analytics summary", with a section for running it as an agent that pulls two matching weeks and writes five plain lines: what moved, what might explain it, and one thing to do.

```markdown
---
name: weekly-analytics-summary
description: "Writes a plain-English weekly website or product analytics summary from Google Analytics, PostHog, Plausible or similar exports: computes week-over-week changes for traffic, channels, top pages and key events (sign-ups, purchases), separates what the data shows from possible explanations, flags anomalies and data gaps, and ends with one recommended action and one question. Use for weekly reports, Monday check-ins and stakeholder updates."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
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

## Running as an agent
- Pull this week and last week from the same source and the same date ranges. Write both ranges at the top. If today is part of a range, say the last day is partial.
- Compare the same weekdays when you can. Never mix sessions from one tool with conversions from another.
- Draft only. A person reads the summary, fixes anything wrong and posts it. Do not post to Slack or email yourself.
- If a number moved by less than the usual week-to-week wobble the person told you, say "no real change".
```

## Try it in 5 minutes

1. **Claude (claude.ai or desktop):** paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `weekly-analytics-summary`, zip the folder and upload it at Customize > Skills > + > Upload a skill. This needs code execution turned on.
2. **Claude Code:** save it to `.claude/skills/weekly-analytics-summary/SKILL.md` in a project, or `~/.claude/skills/weekly-analytics-summary/SKILL.md` for every project. Then type `/weekly-analytics-summary`.
3. **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Whether your ChatGPT plan supports skills is not confirmed as of December 20, 2026.

Then send this as your first message:

```text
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

## What you should see

*Tested by **lowob** on December 20, 2026, in the groundcontrol skills library, using this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Users 4,820 vs 4,100. Sessions 6,300 vs 5,600. Sign-ups 96 vs 112.
Channels: Organic 3,100 vs 2,500; Direct 1,400 vs 1,450; Social 1,200 vs 900; Email 350 vs 600; Referral 250 vs 150.
Pages: /blog/crm-guide/ 1,900 vs 1,200; /pricing/ 640 vs 700; /signup/ 410 vs 480.
```

**After (the skill's output)**

```text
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
Question: did the weekly email go out, and to the usual list?
```

**Checked by hand:** channel sessions add up to the total in both weeks (6,300 and 5,600).

## Make it yours

- Define your key event and sign-up rate once in the skill (for example "trial starts / sessions").
- Paste exports from GA4, PostHog or Plausible. A connector or scheduled task can deliver them every Monday.
- Add your thresholds: "Only mention changes over 10% or 50 sessions."
- Pair it with the metric change skill when something big moves.
- As an agent, schedule it for Monday morning and have it write to a draft doc that the marketing lead reads first.

## When it goes wrong

| What you see | What to do |
|---|---|
| Percent changes are computed against this week instead of last week. | Step 1 says change divided by last week. Ask it to recheck. |
| It states a cause as fact. | Ask for causes under "possible reasons" only, with the evidence. |
| Channels don't add up. | Normal in some tools (unassigned, cross-channel). The skill should say so rather than force it. |
| It writes a confident reason for a move the data can't show. | Keep the "might explain" wording and require a "what would confirm it" line. |

## Why does a dashboard need a sentence?

Because the dashboard answers "what", and the meeting asks "so what". A grid of 12 numbers makes everyone do the same reading on their own. One short paragraph does it once, and everyone starts from the same place. The agent drafts it, and the person who knows the business edits it. At Quillmoor, **lowob**'s example company of 12 people, the marketing lead sends the Monday numbers to the founders. The agent drafts five lines from the two weeks, and the marketing lead edits and posts. The same habit runs the [Monday morning ad spend meeting](https://lowob.com/research/the-monday-morning-ad-spend-meeting/).

Visual: From numbers to a five-line story

1. Trigger: Monday 8:00
2. Input: This week and last week, same ranges
3. Agent step: Find what moved
4. Agent step: Write 5 lines
5. Person approves: Marketing lead edits and posts
6. Output: Posted summary

## Why the same ranges and the same source?

Because most wrong narratives come from mismatched inputs, not bad writing. If this week's sessions come from one tool and last week's from another, or one range is seven days and the other six, every percent in the story is wrong. It writes both date ranges at the top, compares the same weekdays when it can, and never mixes sessions from one tool with conversions from another. If the numbers are wrong, the narrative is wrong, so check the two ranges first. For why one definition per metric matters, see [a shared commercial dictionary](https://lowob.com/research/a-shared-commercial-dictionary-is-more-valuable-than-another-dashboard/) and [three dashboards that claim the same sale](https://lowob.com/research/three-dashboards-claim-the-same-sale/).

## What is the Monday trap with partial days?

Run the summary on a Monday morning and "this week" may include only a few hours of Monday. Compared with a full last week, everything looks down. It says when the last day of a range is partial. Better: summarize the last complete week, Monday to Sunday, and run it after the week closes.

## What is the difference between "might explain" and "did explain"?

One is a hypothesis and the other is a fact, and a dashboard rarely gives you the second. Three things get separated. What moved: the three biggest changes that matter. Possible reasons: only ones the data points to, labeled as possible. Anomalies: spikes, drops to zero, tracking gaps. In the sample, "email sessions fell 42%, and email traffic usually converts well" is a possible reason. It also asks about things it can't see, such as whether the weekly email went out.

| Without the rules (illustration) | With the rules |
|---|---|
| "Sign-ups fell because the blog traffic is low quality." | "Possible reason (not confirmed): the new traffic is blog readers who aren't ready to sign up, while email fell. Did the weekly email go out?" |

Visual: A dashboard and its story

1. Before (Dashboard): Sessions 6,300 (+12.5%), sign-ups 96 (-14.3%).
2. After (Narrative): More visitors, fewer sign-ups: sessions rose 12.5% to 6,300, but the sign-up rate fell from 2.0% to 1.5%.

## What is the five-line format?

Headline, traffic, conversions, the main driver and the action. In the sample: more visitors, fewer sign-ups; sessions up 12.5% to 6,300, led by organic search; sign-ups down 14.3% to 96, with the sign-up rate falling from 2.0% to 1.5%; email sessions down 42%; and one action, to check whether the CRM guide's readers reach pricing. It stays under 200 words plus a table, and it never calls one week a trend.

## How do you schedule it for Monday?

Start by hand for a month. Once you trust the shape, a scheduled task can deliver the two exports on Monday and have the agent write to a draft doc. Weekly is enough for most teams. If you build it with the Claude Agent SDK, the result message reports a cost figure per run, so log it. **lowob** has not measured the cost of this skill yet; a weekly run reads two small tables, so the cost is expected to be small. Tools for the data side, like Data Studio, Metabase, GA4 and Plausible, are priced in the table at the top, and the [analytics and attribution stack](https://lowob.com/synapse/stack/analytics-and-attribution/) compares them. The [weekly ecommerce spend report](https://lowob.com/research/weekly-ecommerce-spend-report/) shows what a standing report can look like.

Visual: This agent's five parts

1. Model, used. Mid-tier model
2. Instructions, used. Same ranges; might explain
3. Skills, used. weekly-analytics-summary
4. Tools, used. Read-only export
5. Memory, not used

## Who reads it before it is shared?

The marketing lead, always. The agent writes to a draft and does not post to Slack or email. The person fixes anything wrong, deletes any reason they know is false and posts it. Same discipline in **lowob**'s own Monday brief: dated numbers, a stated source and a person publishing.

## What we'd do this week

1. Choose the five numbers that matter and write down your definitions.
2. Export last week and the week before, with the same date ranges, from one source.
3. Run the sample, then your own export, and compare the percent changes with your dashboard.
4. Edit the draft as the person who knows the business, and delete any reason you know is wrong.
5. Post it yourself, and do this by hand for four Mondays before you automate it.

Want help building your first agent? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Can the agent post the summary to Slack?

It can draft it. A person posts it, or approves the post.

### How often should it run?

Weekly is enough for most teams.

### What if the numbers are wrong?

Then the narrative is wrong. Check the two date ranges and the source first.

### Does it find the cause of a drop?

No. It offers possible reasons and a list of what would confirm each one. A person checks.

## Sources

- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [The Monday morning ad spend meeting](https://lowob.com/research/the-monday-morning-ad-spend-meeting/)
- [Weekly ecommerce spend report](https://lowob.com/research/weekly-ecommerce-spend-report/)
- [A shared commercial dictionary](https://lowob.com/research/a-shared-commercial-dictionary-is-more-valuable-than-another-dashboard/)
- [Three dashboards claim the same sale](https://lowob.com/research/three-dashboards-claim-the-same-sale/)
- [Analytics and attribution stack](https://lowob.com/synapse/stack/analytics-and-attribution/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Monday Morning Ad Spend Meeting](https://lowob.com/research/the-monday-morning-ad-spend-meeting/)
- [A Weekly Marketing Report That Ends in a Spend Decision](https://lowob.com/research/weekly-ecommerce-spend-report/)
- [A Shared Commercial Dictionary Is More Valuable Than Another Dashboard](https://lowob.com/research/a-shared-commercial-dictionary-is-more-valuable-than-another-dashboard/)
- [Three Dashboards Claim the Same Sale](https://lowob.com/research/three-dashboards-claim-the-same-sale/)
- [The Best Analytics and Attribution Tools for 2027](https://lowob.com/synapse/stack/analytics-and-attribution/)
