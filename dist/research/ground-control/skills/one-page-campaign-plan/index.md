# Write a one-page campaign plan

groundcontrol by **lowob** BETA · Skills library · Marketing and ads · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Turns a goal, budget and deadline into a one-page campaign plan with the audience, message, channel split, timeline and how you'll measure it.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** A person approves the budget split and the launch before any money is spent.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: one-page-campaign-plan
description: "Writes a one-page marketing campaign plan from a goal, budget, timeline and audience: objective and KPI, audience, core message and proof, channel mix with a budget split that adds up, weekly timeline, measurement and tracking, risks and a stop rule. Spend is approved by a person. Use for product launches, promotions, lead generation pushes and small-business ad campaigns."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/one-page-campaign-plan/
---
# Write a one-page campaign plan

## Inputs
Goal, total budget, dates, audience, offer, and what's already in place (email list, site, past results). Ask once for anything missing.

## The plan (one page)
1. **Objective:** one sentence, with a number and a date.
2. **KPI and target:** the one number that decides success, and the cost per result you can afford.
3. **Audience:** who, where they are, what they care about.
4. **Message:** one core message, the proof behind it, the offer, the call to action.
5. **Channels and budget:** a table of channel / role / budget / expected result. The budget column must add up to the total. Keep 10 to 20% as a test reserve if the budget allows.
6. **Timeline:** week by week.
7. **Measurement:** tracking needed before launch (conversion events, UTM tags, offer codes).
8. **Risks and stop rule:** what would make you pause or shift spend (for example, CPA 50% over target after a set spend).

## Rules
- Expected results are estimates. Label them and say what they assume.
- Don't invent benchmarks. If the user has no past data, say the first week is for learning.
- End with: "Budget and launch approved by: ______ (a person signs off before spend)."
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write a one-page campaign plan

## Inputs
Goal, total budget, dates, audience, offer, and what's already in place (email list, site, past results). Ask once for anything missing.

## The plan (one page)
1. **Objective:** one sentence, with a number and a date.
2. **KPI and target:** the one number that decides success, and the cost per result you can afford.
3. **Audience:** who, where they are, what they care about.
4. **Message:** one core message, the proof behind it, the offer, the call to action.
5. **Channels and budget:** a table of channel / role / budget / expected result. The budget column must add up to the total. Keep 10 to 20% as a test reserve if the budget allows.
6. **Timeline:** week by week.
7. **Measurement:** tracking needed before launch (conversion events, UTM tags, offer codes).
8. **Risks and stop rule:** what would make you pause or shift spend (for example, CPA 50% over target after a set spend).

## Rules
- Expected results are estimates. Label them and say what they assume.
- Don't invent benchmarks. If the user has no past data, say the first week is for learning.
- End with: "Budget and launch approved by: ______ (a person signs off before spend)."
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `one-page-campaign-plan`; Claude packages it for you to add. Or make a folder named `one-page-campaign-plan`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/one-page-campaign-plan/` (for you) or `.claude/skills/one-page-campaign-plan/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/one-page-campaign-plan` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Plan a campaign. Goal: 60 bookings for a new weekend brunch at our restaurant in 4 weeks. Budget: $3,000. Audience: locals within 5 miles, 25 to 45. We have an email list of 2,400 and an Instagram account with 3,100 followers. No past ad data.
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Goal: 60 brunch bookings in 4 weeks. Budget $3,000. Locals within 5 miles, 25 to 45. Email list 2,400. Instagram 3,100 followers. No past ad data.
```

**After (the skill's output)**

```text
Objective: 60 brunch bookings in the next four weeks.

KPI and target: bookings. With $3,000 and 60 bookings, the ceiling is $50 per booking if all budget goes to paid.

Audience: locals within 5 miles, 25 to 45, who eat out on weekends and follow local food accounts.

Message: "Weekend brunch is here." Proof: photos of the real dishes, the menu, first-week guests' comments once there are some. Offer: none assumed [decide whether to add a launch offer]. Call to action: book a table.

Channels and budget
| Channel | Role | Budget | Expected (estimate) |
|---|---|---|---|
| Email (2,400 list) | Tell existing fans first | $0 | unknown: owned channel, first sends will show |
| Instagram organic (3,100) | Show the food weekly | $0 | supports paid; hard to attribute |
| Meta ads, 5-mile radius | Reach new locals | $1,800 | learning week first |
| Google search, "brunch near me" | Catch people ready to book | $700 | learning week first |
| Test reserve | Back the winner in weeks 3 to 4 | $500 | n/a |
| Total | | $3,000 | |

Timeline
- Week 1: email announcement; Meta and Google launch at a low daily spend; post the menu.
- Week 2: compare cost per booking by channel; second email with photos.
- Week 3: move the reserve to the cheaper channel; collect guest comments.
- Week 4: last-call email; final push on the best channel.

Measurement (before launch)
- Booking confirmation tracked as a conversion in Meta and Google.
- UTM tags on every link; a "how did you hear" question on the booking form.

Risks and stop rule
- If cost per booking is over $75 after $600 of paid spend, pause and rethink the creative or the offer.
- Brunch demand is weekend-only; judge results by weekend, not by day.

All expected results are estimates; there's no past data, so week 1 is for learning.

Budget and launch approved by: ______ (a person signs off before spend)
```

## Make it yours

- Add your real cost per result from past campaigns; the plan will set targets from it.
- Add channels you own (SMS list, community) to the table.
- Feed the plan into the ad copy skill (28) and the social calendar skill (32).

## When it goes wrong

| What you see | What to do |
|---|---|
| Budget column doesn't add up. | The rule says it must. Ask it to recheck the total. |
| It promises results ('expect 120 bookings'). | Add: 'No expected numbers without past data; say so.' |
| Too many channels for the budget. | Ask for no more than two paid channels under $5,000. |

## Tools this skill uses

- **Meta Ads**: listed in the groundcontrol tool directory; [vendor site](https://lowob.com/reach/directory/search-and-paid-social/#meta-ads)
- **Google Ads**: listed in the groundcontrol tool directory; [vendor site](https://ads.google.com)
- **Klaviyo**: [groundcontrol entry](https://lowob.com/synapse/tools/klaviyo/)
- **Metricool**: [groundcontrol entry](https://lowob.com/synapse/tools/metricool/)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves ad spend. Before any of that happens, a person approves the budget split and the launch before any money is spent.

## Related skills

- [Write ad copy variants that fit the limits](/research/ground-control/skills/ad-copy-variants/): Writes search and social ad copy in sets you can test, inside each platform's character limits, with counts and a quick policy check.
- [Read weekly ad performance](/research/ground-control/skills/weekly-ad-performance-read/): Turns a campaign export into a one-screen read: what spent, what returned, what to change, with every budget move left for a person to approve.
- [Write a launch email sequence](/research/ground-control/skills/launch-email-sequence/): Drafts a three-email launch sequence (announce, proof, last call) with subject lines and send timing, held as drafts until a person approves the send.

## Record

| Field | Value |
|---|---|
| id | lowob/one-page-campaign-plan |
| job | marketing-and-ads |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
