# Plan a month of social posts

groundcontrol by **lowob** BETA · Skills library · Marketing and ads · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Builds a four-week social calendar from your themes and real events, with a post idea, format and goal for each slot, ready for drafts and approval.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** A person approves each post before it is scheduled or published; the calendar itself is a plan only.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: social-calendar-month
description: "Plans a month of social media content: picks a realistic cadence, maps themes (pillars) to weeks, slots real dates and events, and gives each post an idea, format (text, carousel, short video, photo), goal and source material. Drafting and posting are separate; a person approves each post before it's scheduled. Use for social media planning, content calendars and posting schedules."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/social-calendar-month/
---
# Plan a month of social posts

## Inputs
Channels, how many posts a week the team can really make, three to five themes (pillars), real dates (launches, events, holidays that matter to the audience), and source material (articles, photos, customer stories).

## Build it
- Use the cadence the team can sustain. If none given, suggest three posts a week per channel and say why.
- Rotate themes so no theme runs twice in a row.
- Put real dates on the right days. Don't invent events or awareness days.
- Each slot: date, channel, theme, idea (one line), format, goal (reach, engagement, clicks, sales), source material.
- Mix formats; lean on what the team can actually produce.
- Leave one open slot a week for news or a reply to something timely.

## Output
A table for the four weeks. Then "Next steps": draft posts (the five-posts skill can help), then a person approves each post before it's scheduled. The calendar is a plan; nothing gets posted from it automatically.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Plan a month of social posts

## Inputs
Channels, how many posts a week the team can really make, three to five themes (pillars), real dates (launches, events, holidays that matter to the audience), and source material (articles, photos, customer stories).

## Build it
- Use the cadence the team can sustain. If none given, suggest three posts a week per channel and say why.
- Rotate themes so no theme runs twice in a row.
- Put real dates on the right days. Don't invent events or awareness days.
- Each slot: date, channel, theme, idea (one line), format, goal (reach, engagement, clicks, sales), source material.
- Mix formats; lean on what the team can actually produce.
- Leave one open slot a week for news or a reply to something timely.

## Output
A table for the four weeks. Then "Next steps": draft posts (the five-posts skill can help), then a person approves each post before it's scheduled. The calendar is a plan; nothing gets posted from it automatically.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `social-calendar-month`; Claude packages it for you to add. Or make a folder named `social-calendar-month`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/social-calendar-month/` (for you) or `.claude/skills/social-calendar-month/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/social-calendar-month` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Plan January social for a neighborhood bike shop. Channels: Instagram, Facebook. Team can do 3 posts a week total. Themes: repairs and tips, new stock, community rides, customer bikes. Dates: Jan 10 group ride; winter tune-up special all January.
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Bike shop. Instagram + Facebook. 3 posts a week total. Themes: repairs and tips, new stock, community rides, customer bikes. Jan 10 group ride. Winter tune-up special all January.
```

**After (the skill's output)**

```text
| Date | Channel | Theme | Idea | Format | Goal | Source |
|---|---|---|---|---|---|---|
| Mon Jan 4 | IG + FB | Repairs and tips | Winter tune-up special: what's included | Carousel | Sales | Tune-up checklist |
| Wed Jan 6 | IG + FB | Community rides | Group ride this Sunday: route and meeting time | Photo + map | Turnout | Ride details |
| Fri Jan 8 | IG | Customer bikes | A regular's winter commuter setup | Photo | Engagement | Customer photo (ask permission) |
| Mon Jan 11 | IG + FB | Community rides | Saturday's ride recap | Photo set | Engagement | Ride photos |
| Wed Jan 13 | IG + FB | Repairs and tips | 3 things salt does to your chain | Short video | Reach | Mechanic demo |
| Fri Jan 15 | IG + FB | Open slot | News or a timely reply | any | any | n/a |
| Mon Jan 18 | IG + FB | New stock | Winter gear that just arrived | Carousel | Sales | Product photos |
| Wed Jan 20 | IG | Customer bikes | Before and after of a tune-up | Photo pair | Sales | Shop photos |
| Fri Jan 22 | IG + FB | Repairs and tips | How to check tire pressure in the cold | Short video | Reach | Mechanic demo |
| Mon Jan 25 | IG + FB | New stock | Staff pick for winter riding | Photo | Clicks | Product page |
| Wed Jan 27 | IG + FB | Repairs and tips | Last week of the tune-up special | Photo | Sales | Tune-up details |
| Fri Jan 29 | IG + FB | Open slot | News or a timely reply | any | any | n/a |

Notes
- 12 slots: 3 a week over four weeks, as the team can manage.
- The Jan 10 ride (a Sunday) is promoted on Jan 6 and recapped on Jan 11.
- The tune-up special opens and closes the month, so it's seen twice without repeating.

Next steps: draft each post, then a person approves each one before it's scheduled. Nothing is posted from this plan automatically.
```

**What changed and why:** Weekdays were checked against the 2027 calendar: January 4 is a Monday and the January 10 ride falls on a Sunday, so the promo post says Sunday.

## Make it yours

- Add your posting times and which channel gets which format.
- Add the year so weekdays line up with real dates.
- Connect your scheduler only for drafts; keep approval with a person.

## When it goes wrong

| What you see | What to do |
|---|---|
| Weekdays don't match real dates. | Give it the year and ask it to check each date's weekday before writing. |
| It invents an awareness day. | The skill forbids invented events. Remove it. |
| Plan is too ambitious. | Lower the cadence; three good posts beat seven rushed ones. |

## Tools this skill uses

- **Metricool**: [groundcontrol entry](https://lowob.com/synapse/tools/metricool/)
- **Buffer**: [groundcontrol entry](https://lowob.com/synapse/tools/buffer/)
- **Canva**: [groundcontrol entry](https://lowob.com/synapse/tools/canva/)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves posting. Before any of that happens, a person approves each post before it is scheduled or published; the calendar itself is a plan only.

## Related skills

- [Write a one-page campaign plan](/research/ground-control/skills/one-page-campaign-plan/): Turns a goal, budget and deadline into a one-page campaign plan with the audience, message, channel split, timeline and how you'll measure it.
- [Write ad copy variants that fit the limits](/research/ground-control/skills/ad-copy-variants/): Writes search and social ad copy in sets you can test, inside each platform's character limits, with counts and a quick policy check.
- [Read weekly ad performance](/research/ground-control/skills/weekly-ad-performance-read/): Turns a campaign export into a one-screen read: what spent, what returned, what to change, with every budget move left for a person to approve.

## Record

| Field | Value |
|---|---|
| id | lowob/social-calendar-month |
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
