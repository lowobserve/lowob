# Write a content brief

Source: https://lowob.com/research/ground-control/skills/write-a-content-brief/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: A free AI skill that turns a topic and a reader into a one-page content brief, with the angle, outline, questions, sources and a success measure.

**What it does:** Turns a topic and a target reader into a one-page brief a writer (or an agent) can execute: angle, questions to answer, outline, sources, and how you'll know it worked.

groundcontrol by **lowob** BETA · Skills library · Content writing · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing, because all you get back is a brief. Check the facts it marks for checking before a writer starts.

## When does a content brief save you time?

It helps most when the person writing isn't the person who asked for the piece, whether that's a freelancer, a teammate or an agent. Read the angle first. If that one sentence could describe any article already out there, change it before anyone drafts, because it gets a lot harder to change once there are 1,500 words built around it.

Bring the topic, the reader and what you want them to do next, and add Search Console queries or competitor links if you have them. If you're updating a page that already exists, the [page refresh skill](https://lowob.com/research/ground-control/skills/refresh-a-decaying-page/) is a closer fit.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: write-a-content-brief
description: "Creates a one-page content brief from a topic, audience and goal: working title, the reader's real question, search intent, angle, outline with H2s, questions to answer, sources to use, internal links, what to avoid and a success measure. Use before writing any article, guide, landing page or AI-search-friendly explainer, or when asked for a brief, outline or content plan for one piece."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/write-a-content-brief/
---
# Write a content brief

## Step 1: Gather inputs
You need: topic, who it's for, what they should do after reading, and any keywords or search data. If the user has a results page export, competitor URLs or Search Console queries, use them. Ask once for anything missing; otherwise state your assumption.

## Step 2: Work out the real question
Write the reader's question in their words, one sentence. Then name the intent: learn, compare, decide, do. The brief serves that intent.

## Step 3: Write the brief (one page)
- **Working title** and two alternates.
- **Reader and job:** who, what they need, what they do next.
- **Intent:** learn / compare / decide / do.
- **Angle:** what this piece says that the usual results don't. One sentence.
- **Answer first:** the 40-to-60-word answer the piece opens with (this is the part AI answers and featured snippets quote).
- **Outline:** H2s and H3s, each with one line on what it covers.
- **Questions to answer:** five to eight, phrased as people ask them.
- **Proof to include:** data, examples, quotes or screenshots, and where to get them. Mark anything that must be checked.
- **Internal links:** pages on the user's site to link to and from, if known.
- **Avoid:** claims, competitors, angles or words to stay away from.
- **Length and format:** target words, tables, visuals.
- **Success measure:** one metric and a date to check it.

## Rules
- Don't invent statistics for the proof section. Name the kind of source to find instead.
- Keep it to one page. A brief that needs scrolling won't be followed.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write a content brief

## Step 1: Gather inputs
You need: topic, who it's for, what they should do after reading, and any keywords or search data. If the user has a results page export, competitor URLs or Search Console queries, use them. Ask once for anything missing; otherwise state your assumption.

## Step 2: Work out the real question
Write the reader's question in their words, one sentence. Then name the intent: learn, compare, decide, do. The brief serves that intent.

## Step 3: Write the brief (one page)
- **Working title** and two alternates.
- **Reader and job:** who, what they need, what they do next.
- **Intent:** learn / compare / decide / do.
- **Angle:** what this piece says that the usual results don't. One sentence.
- **Answer first:** the 40-to-60-word answer the piece opens with (this is the part AI answers and featured snippets quote).
- **Outline:** H2s and H3s, each with one line on what it covers.
- **Questions to answer:** five to eight, phrased as people ask them.
- **Proof to include:** data, examples, quotes or screenshots, and where to get them. Mark anything that must be checked.
- **Internal links:** pages on the user's site to link to and from, if known.
- **Avoid:** claims, competitors, angles or words to stay away from.
- **Length and format:** target words, tables, visuals.
- **Success measure:** one metric and a date to check it.

## Rules
- Don't invent statistics for the proof section. Name the kind of source to find instead.
- Keep it to one page. A brief that needs scrolling won't be followed.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named write-a-content-brief; Claude packages it for you to add. Or make a folder named write-a-content-brief, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/write-a-content-brief/ (for you) or .claude/skills/write-a-content-brief/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /write-a-content-brief to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Write a content brief.
Topic: how to choose a CRM for a five-person sales team
Reader: founder of a small B2B company, currently tracking deals in a spreadsheet
Goal: they book a demo with one of two or three shortlisted CRMs within a week
Notes: keep it vendor-neutral; we already have a page called "CRM basics" on our site.
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.

In this sample the goal is a booked demo, but the success measure is clicks that show demo interest. That's a fair stand-in when the booking happens on someone else's site, though you should swap in whatever you can count yourself.

### Before: the sample input

Sample input

```
Topic: how to choose a CRM for a five-person sales team
Reader: founder of a small B2B company, currently tracking deals in a spreadsheet
Goal: they book a demo with one of two or three shortlisted CRMs within a week
Notes: keep it vendor-neutral; we already have a page called "CRM basics" on our site.
```

### After: the skill’s output

Skill output

```
Working title: How to Choose a CRM for a Five-Person Sales Team
Alternates: Leaving the Spreadsheet: Picking Your First CRM / The Small-Team CRM Checklist

Reader and job: a founder running deals from a spreadsheet who needs a shortlist they trust, then a demo booked this week.
Intent: decide.
Angle: most guides rank vendors; this one gives a one-hour process to pick a shortlist from your own deal flow.

Answer first (draft): A five-person team should pick a CRM by mapping its real sales steps, listing the three integrations it can't live without, and testing two or three tools on ten live deals for a week. Price per seat matters less than whether reps will update it daily.

Outline
- H2 Signs you've outgrown the spreadsheet: missed follow-ups, no history, no forecast.
- H2 Map your sales steps first: a five-stage pipeline example.
- H2 The must-haves for a team of five: email sync, pipeline view, reporting, mobile.
- H2 Integrations to check: email, calendar, billing, forms.
- H2 How to run a one-week trial: ten live deals, one owner, daily updates.
- H2 Questions to ask in the demo
- H2 Making the call: a simple scoring table.

Questions to answer
- When should a small team move off a spreadsheet?
- How much should a CRM cost for five users?
- Which features matter for a team this size?
- How long does setup take?
- Can we import our spreadsheet?
- What happens to our data if we switch later?

Proof to include
- Current per-seat prices from vendor pricing pages (check on the publish date).
- A sample five-stage pipeline (screenshot or table).
- Scoring table template, built in the piece.

Internal links: link to and from "CRM basics".
Avoid: naming a winner; unverified "X% of teams" stats; vendor logos without permission.
Length and format: 1,500 to 1,800 words; one comparison table; one scoring table.
Success measure: demo-intent clicks from the page, checked 30 days after publishing.
```

## Make it yours

- Add the sections every brief on your site needs, for example 'Every brief ends with my CTA block and author desk.'
- Paste in your Search Console queries for the topic, and the brief will use them for the questions list.
- Run [find content gaps against the results page](https://lowob.com/research/ground-control/skills/find-content-gaps-serp/) first if you're stuck on the angle.
- Keep briefs in one Notion or Airtable table so writers and agents pull from the same place.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| The proof section lists made-up stats. | Point to the rule: 'Name the kind of source, don't invent numbers.' |
| The angle is the same as every other article. | Give it three competitor URLs or headings and ask for an angle none of them take. |
| The brief runs to two pages. | Ask it to cut the outline to six H2s and the questions to six. |

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)
- **Google Search Console**: [groundcontrol review](https://lowob.com/synapse/tools/google-search-console/); [vendor site](https://search.google.com/search-console)
- **Ahrefs**: [groundcontrol review](https://lowob.com/synapse/tools/ahrefs/); [vendor site](https://ahrefs.com)
- **Semrush**: [groundcontrol review](https://lowob.com/synapse/tools/semrush/); [vendor site](https://semrush.com)
- **Notion**: [groundcontrol review](https://lowob.com/cortex/tools/notion/); [vendor site](https://notion.so)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Turn one article into five posts](https://lowob.com/research/ground-control/skills/one-article-to-five-posts/): Breaks one article into five different social posts, each built around a different idea from the piece, ready for a person to review and schedule.
- [Write a newsletter from rough notes](https://lowob.com/research/ground-control/skills/newsletter-from-notes/): Turns a pile of links, bullet notes and half-thoughts into a readable newsletter issue with a subject line, a lead story and short items, ready for a person to review and send.
- [Write a beginner how-to guide](https://lowob.com/research/ground-control/skills/write-a-how-to-guide/): Writes a clear 101-level guide that walks a beginner through a task step by step, with the answer first, real checkpoints and the common mistakes.

## Record

| id | lowob/write-a-content-brief |
| --- | --- |
| job | content-writing |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/write-a-content-brief/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
