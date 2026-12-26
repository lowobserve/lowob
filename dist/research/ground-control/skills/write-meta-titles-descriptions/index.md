# Write meta titles and descriptions

Source: https://lowob.com/research/ground-control/skills/write-meta-titles-descriptions/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Writes title tags and meta descriptions for a batch of pages, within length limits, each one matching what the page actually offers.

**What it does:** Writes title tags and meta descriptions for a batch of pages, within length limits, each one matching what the page actually offers.

groundcontrol by **lowob** BETA · Skills library · SEO · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

It's built for a batch, such as a new site or a list of pages with missing, duplicate or cut-off titles. If one page isn't doing well and you don't know why, use [Audit a page's on-page SEO](https://lowob.com/research/ground-control/skills/audit-on-page-seo/) first, since the title might not be the problem.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: write-meta-titles-descriptions
description: "Writes SEO title tags and meta descriptions in bulk: one title (about 60 characters or less) and one description (about 155 characters or less) per page, front-loading the topic, matching search intent, avoiding duplicates, with character counts. Use when pages have missing, duplicate, truncated or generic titles and descriptions, or for a new site launch."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/write-meta-titles-descriptions/
---
# Write meta titles and descriptions

## Step 1: Per page, note
URL, what the page is, the main query or topic, and anything distinctive (a number, a free tool, a location). If a page is thin on detail, ask or mark the output `[check]`.

## Step 2: Write
**Title**
- Main topic in the first few words.
- About 60 characters or less (search engines cut by pixel width, so shorter is safer).
- Brand at the end only if there's room: " | Brand".
- No ALL CAPS, no keyword lists.

**Description**
- About 155 characters or less.
- Say what the reader gets and one reason to click (a number, a step count, a free tool).
- Match the page. No promises it doesn't keep.
- Active voice; a soft verb at the start or end is fine ("See", "Learn", "Compare").

## Step 3: Check
- Count characters for each, including spaces. Show the count.
- No two pages share a title or description.

## Output
Table: URL / title / count / description / count. Then any `[check]` notes.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write meta titles and descriptions

## Step 1: Per page, note
URL, what the page is, the main query or topic, and anything distinctive (a number, a free tool, a location). If a page is thin on detail, ask or mark the output `[check]`.

## Step 2: Write
**Title**
- Main topic in the first few words.
- About 60 characters or less (search engines cut by pixel width, so shorter is safer).
- Brand at the end only if there's room: " | Brand".
- No ALL CAPS, no keyword lists.

**Description**
- About 155 characters or less.
- Say what the reader gets and one reason to click (a number, a step count, a free tool).
- Match the page. No promises it doesn't keep.
- Active voice; a soft verb at the start or end is fine ("See", "Learn", "Compare").

## Step 3: Check
- Count characters for each, including spaces. Show the count.
- No two pages share a title or description.

## Output
Table: URL / title / count / description / count. Then any `[check]` notes.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named write-meta-titles-descriptions; Claude packages it for you to add. Or make a folder named write-meta-titles-descriptions, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/write-meta-titles-descriptions/ (for you) or .claude/skills/write-meta-titles-descriptions/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /write-meta-titles-descriptions to call it. If you already added it in the Claude apps, Claude Code 2.1.273 or later can load it when you sign in with the same account.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. A skill you've added in the Claude apps doesn't carry over to the API, so upload it there as well.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Write titles and meta descriptions for these three pages. Brand: Fernwood Garden Supply.

1. /raised-beds/ : product category page, cedar raised bed kits, 4 sizes
2. /guides/when-to-plant-tomatoes/ : guide, planting dates by region, free planting calendar download
3. /delivery/ : delivery info, free delivery over $75 within 30 miles
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when **lowob** followed the skill strictly on three pages from a sample garden shop. Yours will be worded differently, but every title and description should come with a count, and anything the page still has to back up should be marked [check].

### Before: the sample input

Sample input

```
1. /raised-beds/ : product category page, cedar raised bed kits, 4 sizes
2. /guides/when-to-plant-tomatoes/ : guide, planting dates by region, free planting calendar download
3. /delivery/ : delivery info, free delivery over $75 within 30 miles
```

### After: the skill’s output

Skill output

```
1. /raised-beds/
Title (57): Cedar Raised Bed Kits in 4 Sizes | Fernwood Garden Supply
Description (123): Shop cedar raised bed kits in four sizes, from compact patio beds to full garden plots. Easy to assemble and built to last.

2. /guides/when-to-plant-tomatoes/
Title (39): When to Plant Tomatoes: Dates by Region
Description (112): Find the best time to plant tomatoes where you live, with planting dates by region and a free planting calendar.

3. /delivery/
Title (44): Delivery Info: Free Over $75 Within 30 Miles
Description (120): Free delivery on orders over $75 within 30 miles. See delivery areas, timing and what to expect when your order arrives.

Notes
- [check] "Easy to assemble" and "built to last": confirm the product pages support both claims.
- Titles 2 and 3 leave the brand off to stay short. The full " | Fernwood Garden Supply" would push title 2 to 64 characters; a short " | Fernwood" keeps it at 50.
- No duplicates across the three pages.
```

**What changed and why:** Character counts were measured, not estimated. The [check] flags two product claims that the input didn't support. It missed a third, "from compact patio beds to full garden plots", because all the input said was that there are four sizes, so read every description against the page yourself.

## Make it yours

- Paste a Screaming Frog export of URL, title, meta description and H1, and ask it to rewrite only the ones that are missing, duplicated or too long.
- Decide once whether your brand name goes at the end, and write that rule into the skill.
- For location pages, add a rule that the city name goes in the first 30 characters.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| Counts drift on long batches. | Ask it to recount, or check in a spreadsheet with =LEN(). |
| Descriptions overpromise. | Point it back to Step 2, which says to match the page, and add banned words like 'best' and 'guaranteed'. |
| Duplicates across similar pages. | Ask it to name what's different about each page first, then write. |

## How long should a meta title and description be?

Aim for about 60 characters or less for a title and about 155 or less for a description, which are the targets in the skill. They're rules of thumb. [Google's page on snippets](https://developers.google.com/search/docs/appearance/snippet) sets no limit for descriptions and says long ones get cut to fit the screen, so put the part that matters first.

## Will Google use the description you write?

Sometimes. Google mostly builds the snippet from the words on the page, and it uses your description when that sums the page up better. That's a good reason to describe what's really there. For a longer list of pages, **lowob**'s [guide to writing them in bulk](https://lowob.com/research/agents/write-meta-titles-and-descriptions/) covers how to review and roll them out.

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Screaming Frog SEO Spider**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Screaming%20Frog); [vendor site](https://screamingfrog.co.uk)
- **Google Search Console**: [groundcontrol review](https://lowob.com/synapse/tools/google-search-console/); [vendor site](https://search.google.com/search-console)
- **Google Sheets**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Sheets); [vendor site](https://sheets.google.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Cluster Search Console queries](https://lowob.com/research/ground-control/skills/cluster-search-console-queries/): Groups a Search Console query export into topic clusters, totals clicks and impressions for each, and says which page should own each cluster and what to do next.
- [Audit a page's on-page SEO](https://lowob.com/research/ground-control/skills/audit-on-page-seo/): Checks one page against a short on-page SEO checklist (title, description, headings, answer-first intro, links, images, schema, URL) and gives a ranked fix list with rewrites.
- [Check internal links](https://lowob.com/research/ground-control/skills/check-internal-links/): Reads a list of your pages and the links between them, then finds orphan pages, broken links and weak spots, and suggests specific links with anchor text.

## Record

| id | lowob/write-meta-titles-descriptions |
| --- | --- |
| job | seo |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/write-meta-titles-descriptions/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
