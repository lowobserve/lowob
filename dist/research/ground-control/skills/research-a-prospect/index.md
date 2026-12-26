# Research a prospect

Source: https://lowob.com/research/ground-control/skills/research-a-prospect/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Builds a one-page account brief on a target company, with every fact dated and sourced, likely priorities, fit, and three honest opening angles.

**What it does:** Builds a one-page account brief on a target company, with every fact dated and sourced, likely priorities, fit, and three honest opening angles.

groundcontrol by **lowob** BETA · Skills library · Sales and CRM · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing, because it only reads sources and drafts a brief. Read it through before you use any of it in a call or an email.

## When is a prospect brief worth the time?

Use it for accounts you really want, ahead of a first call or a personal email. The brief depends on its sources, so paste in the About page, a recent press release and the careers page if you can, because job ads often name the problem a company is trying to fix right now. With a search tool connected, the skill can look for those itself.

It's more than you need for sorting a long list of names, where a filter in your CRM will do. And don't worry if a brief comes back with several 'not found' lines, since those are good questions for the call.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: research-a-prospect
description: "Researches a B2B prospect company and writes a one-page account brief: what they do, size and growth signals, recent dated news, tech or tools in use if public, likely priorities, roles to approach, fit against your offer, risks, and three opening angles with questions to ask. Every fact cites a source and date; unknowns say 'not found'. Business information only. Use before outreach, discovery calls and account planning."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/research-a-prospect/
---
# Research a prospect

## Step 1: Inputs
Company name and website, what you sell, and your ideal customer. If a web search or fetch tool is connected, use it; otherwise work only from what the user pastes.

## Step 2: Collect (business facts only)
- What they do, for whom, where. Source: their site.
- Size signals: locations, team size range, funding or ownership if public.
- Recent news from the last 12 months: launches, hires, expansions, funding, leadership changes. Date every item.
- Public tools or tech (careers pages, job ads and docs often name them).
- Open roles that hint at priorities.
Every fact gets a source and date. If you can't find something, write "not found". Do not guess revenue, headcount or tools.

## Step 3: Interpret
- **Likely priorities:** two or three, each tied to a fact above.
- **Who to talk to:** roles or functions, not personal details. Use names only if they're on the company's own site or press releases in a professional capacity.
- **Fit:** strong / possible / weak, with the reason.
- **Risks:** reasons they might not buy now.

## Step 4: Opening angles
Three angles, each one sentence, each tied to a sourced fact, plus two discovery questions. No flattery and no pretending to know more than the sources show.

## Rules
Don't collect personal information (home addresses, personal social accounts, family details). Professional, public business information only.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Research a prospect

## Step 1: Inputs
Company name and website, what you sell, and your ideal customer. If a web search or fetch tool is connected, use it; otherwise work only from what the user pastes.

## Step 2: Collect (business facts only)
- What they do, for whom, where. Source: their site.
- Size signals: locations, team size range, funding or ownership if public.
- Recent news from the last 12 months: launches, hires, expansions, funding, leadership changes. Date every item.
- Public tools or tech (careers pages, job ads and docs often name them).
- Open roles that hint at priorities.
Every fact gets a source and date. If you can't find something, write "not found". Do not guess revenue, headcount or tools.

## Step 3: Interpret
- **Likely priorities:** two or three, each tied to a fact above.
- **Who to talk to:** roles or functions, not personal details. Use names only if they're on the company's own site or press releases in a professional capacity.
- **Fit:** strong / possible / weak, with the reason.
- **Risks:** reasons they might not buy now.

## Step 4: Opening angles
Three angles, each one sentence, each tied to a sourced fact, plus two discovery questions. No flattery and no pretending to know more than the sources show.

## Rules
Don't collect personal information (home addresses, personal social accounts, family details). Professional, public business information only.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named research-a-prospect; Claude packages it for you to add. Or make a folder named research-a-prospect, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/research-a-prospect/ (for you) or .claude/skills/research-a-prospect/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /research-a-prospect to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Research this prospect using only the pasted sources. We sell scheduling and reminder software for multi-location clinics.

SOURCE A (company site, About page, retrieved Dec 20, 2026): "Brightwell Dental Group runs 14 family dental practices across Ohio and Indiana. Founded 2011."
SOURCE B (press release, Oct 6, 2026): "Brightwell Dental Group opens three new locations in the Indianapolis area, its largest expansion to date."
SOURCE C (careers page, retrieved Dec 20, 2026): "Hiring: Patient Experience Manager. Will own scheduling, reminders and reducing missed appointments across all locations. Experience with Dentrix preferred."
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.

None of the three sample sources gave revenue or team size, so the brief says 'not found' and leaves it there. The opening angles do speak for your product, though. The first one offers to show how other practices measure missed appointments, so only use it if you have that to show.

### Before: the sample input

Sample input

```
A (About, Dec 20, 2026): 14 family dental practices in Ohio and Indiana; founded 2011.
B (Press release, Oct 6, 2026): three new Indianapolis-area locations, largest expansion to date.
C (Careers, Dec 20, 2026): hiring a Patient Experience Manager to own scheduling, reminders and missed appointments; Dentrix preferred.
```

### After: the skill’s output

Skill output

```
Account brief: Brightwell Dental Group

What they do: family dental practices, 14 locations across Ohio and Indiana; founded 2011. (A, Dec 20, 2026)
Size signals: 14 locations (A); three new Indianapolis-area locations announced Oct 6, 2026, described as the largest expansion to date (B). Whether the 14 includes the three new ones: not found. Team size, revenue, ownership: not found.
Recent news: Oct 6, 2026, three new locations (B).
Tools: Dentrix experience preferred for a new hire, so likely in use. (C)
Open roles: Patient Experience Manager, owning scheduling, reminders and reducing missed appointments across all locations. (C)

Likely priorities
1. Reducing missed appointments across a growing network (C names it directly).
2. Keeping scheduling consistent while adding locations (B, C).

Who to talk to: the incoming Patient Experience Manager (role open now); operations leadership for multi-location rollout.
Fit: strong. Multi-location clinic, active scheduling and reminders priority, expanding.
Risks: the role isn't filled yet, so the decision owner may not be in place; any new tool must work with Dentrix (check integration).

Opening angles
1. "You're hiring someone to own missed appointments across all locations. Here's how other multi-location practices measure that in the first 90 days."
2. "Adding three locations at once usually means three sets of scheduling habits. We help keep them on one standard."
3. "If Dentrix is your system of record, here's exactly how reminders sync with it." [only if your product integrates with Dentrix]

Discovery questions
- How do you measure missed appointments today, and is it the same at every location?
- Who decides on scheduling tools while the Patient Experience role is open?
```

## Make it yours

- Add your ideal customer profile so it has something to score the fit against.
- Connect a search tool (Exa, Perplexity, web fetch) and keep the 'source and date on every fact' rule.
- Save briefs to your CRM's company record as a note, after you read them.
- Once you've read the brief, hand it to the [cold email skill](https://lowob.com/research/ground-control/skills/cold-email-first-draft/).

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It states revenue or headcount with no source. | Step 2 tells it to write 'not found' instead, so ask it to delete the unsourced numbers. |
| It digs up personal details about staff. | The skill doesn't allow that. Delete them and keep to business facts and professional roles. |
| Old news presented as recent. | Step 2 already asks for dates and a 12-month limit, so have it date every item and drop anything older. |

## Tools this skill uses

- **Exa**: [groundcontrol review](https://lowob.com/synapse/tools/exa/); [vendor site](https://exa.ai)
- **Perplexity**: [groundcontrol review](https://lowob.com/synapse/tools/perplexity/); [vendor site](https://perplexity.ai)
- **Firecrawl**: [groundcontrol review](https://lowob.com/synapse/tools/firecrawl/); [vendor site](https://firecrawl.dev)
- **Clay**: [groundcontrol review](https://lowob.com/synapse/tools/clay/); [vendor site](https://clay.com)
- **Apollo**: [groundcontrol review](https://lowob.com/synapse/tools/apollo/); [vendor site](https://apollo.io)
- **HubSpot**: [groundcontrol review](https://lowob.com/synapse/tools/hubspot/); [vendor site](https://hubspot.com)
- **Attio**: [groundcontrol review](https://lowob.com/synapse/tools/attio/); [vendor site](https://attio.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Clean CRM records](https://lowob.com/research/ground-control/skills/clean-crm-records/): Finds duplicates, inconsistent fields and broken values in a CRM export and produces a change list for a person to approve. It never merges or deletes on its own.
- [Write a cold email worth replying to](https://lowob.com/research/ground-control/skills/cold-email-first-draft/): Writes a short, specific first-touch email from real research, in three variants, held as drafts until a person approves and sends.
- [Turn call notes into a CRM update](https://lowob.com/research/ground-control/skills/call-notes-to-crm-update/): Reads sales call notes or a transcript and writes the CRM update: stage, next step with a date, people, budget, timeline, risks, as a list a person approves before it's saved.

## Record

| id | lowob/research-a-prospect |
| --- | --- |
| job | sales-and-crm |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/research-a-prospect/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
