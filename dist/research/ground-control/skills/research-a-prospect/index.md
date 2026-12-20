# Research a prospect

groundcontrol by **lowob** BETA · Skills library · Sales and CRM · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Builds a one-page account brief on a target company, with every fact dated and sourced, likely priorities, fit, and three honest opening angles.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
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

```text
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

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `research-a-prospect`; Claude packages it for you to add. Or make a folder named `research-a-prospect`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/research-a-prospect/` (for you) or `.claude/skills/research-a-prospect/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/research-a-prospect` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Research this prospect using only the pasted sources. We sell scheduling and reminder software for multi-location clinics.

SOURCE A (company site, About page, retrieved Dec 20, 2026): "Brightwell Dental Group runs 14 family dental practices across Ohio and Indiana. Founded 2011."
SOURCE B (press release, Oct 6, 2026): "Brightwell Dental Group opens three new locations in the Indianapolis area, its largest expansion to date."
SOURCE C (careers page, retrieved Dec 20, 2026): "Hiring: Patient Experience Manager. Will own scheduling, reminders and reducing missed appointments across all locations. Experience with Dentrix preferred."
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
A (About, Dec 20, 2026): 14 family dental practices in Ohio and Indiana; founded 2011.
B (Press release, Oct 6, 2026): three new Indianapolis-area locations, largest expansion to date.
C (Careers, Dec 20, 2026): hiring a Patient Experience Manager to own scheduling, reminders and missed appointments; Dentrix preferred.
```

**After (the skill's output)**

```text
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

- Add your ideal customer profile so 'fit' is scored against it.
- Connect a search tool (Exa, Perplexity, web fetch) and keep the 'source and date on every fact' rule.
- Save briefs to your CRM's company record as a note, after you read them.
- Chain it: prospect brief, then the cold email skill (37).

## When it goes wrong

| What you see | What to do |
|---|---|
| It states revenue or headcount with no source. | Step 2 says 'not found'. Ask it to delete unsourced numbers. |
| It digs up personal details about staff. | Not allowed by the skill. Business facts and professional roles only. |
| Old news presented as recent. | Ask for dates on every item and a 12-month cutoff. |

## Tools this skill uses

- **Exa**: [groundcontrol entry](https://lowob.com/synapse/tools/exa/)
- **Perplexity**: [groundcontrol entry](https://lowob.com/synapse/tools/perplexity/)
- **Firecrawl**: [groundcontrol entry](https://lowob.com/synapse/tools/firecrawl/)
- **Clay**: [groundcontrol entry](https://lowob.com/synapse/tools/clay/)
- **Apollo**: [groundcontrol entry](https://lowob.com/synapse/tools/apollo/)
- **HubSpot**: [groundcontrol entry](https://lowob.com/synapse/tools/hubspot/)
- **Attio**: [groundcontrol entry](https://lowob.com/synapse/tools/attio/)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Clean CRM records](/research/ground-control/skills/clean-crm-records/): Finds duplicates, inconsistent fields and broken values in a CRM export and produces a change list for a person to approve. It never merges or deletes on its own.
- [Write a cold email worth replying to](/research/ground-control/skills/cold-email-first-draft/): Writes a short, specific first-touch email from real research, in three variants, held as drafts until a person approves and sends.
- [Turn call notes into a CRM update](/research/ground-control/skills/call-notes-to-crm-update/): Reads sales call notes or a transcript and writes the CRM update: stage, next step with a date, people, budget, timeline, risks, as a list a person approves before it's saved.

## Record

| Field | Value |
|---|---|
| id | lowob/research-a-prospect |
| job | sales-and-crm |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
