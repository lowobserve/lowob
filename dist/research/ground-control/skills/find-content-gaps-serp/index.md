# Find content gaps against the results page

Source: https://lowob.com/research/ground-control/skills/find-content-gaps-serp/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Compares your page with the pages that rank above it and lists the subtopics, questions and formats you're missing, plus one angle nobody covers.

**What it does:** Compares your page with the pages that rank above it and lists the subtopics, questions and formats you're missing, plus one angle nobody covers.

groundcontrol by **lowob** BETA · Skills library · SEO · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing to sign off, because the skill only reads and drafts.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: find-content-gaps-serp
description: "Finds content gaps by comparing your page's outline with the top-ranking results for a query: subtopics most results cover that you don't, questions they answer, formats they use (tables, steps, tools), and gaps none of them cover. Works from pasted headings or, with a web tool, fetched pages. Use for SEO content updates, competitor content analysis and planning a better article."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/find-content-gaps-serp/
---
# Find content gaps against the results page

## Step 1: Inputs
- The target query.
- Your page's headings (H1 to H3), or its URL if you can fetch pages.
- The top results' headings, from 3 to 10 pages (pasted, or fetched with a web tool if one is connected). Note where they came from and the date.

## Step 2: Build a coverage grid
List every subtopic that appears in any result. For each, mark which pages cover it (yours and each result). Merge subtopics that are the same idea with different wording.

## Step 3: Classify
- **Table stakes:** covered by most results (more than half), missing from yours. Add these.
- **Differentiators:** covered by one or two results, missing from yours. Add if they fit your reader.
- **Your edge:** you cover it and they don't. Keep and make it prominent.
- **Open gap:** nobody covers it but the reader would want it. This is your angle.
- **Format gaps:** tables, steps, calculators, examples, visuals the results use that you don't.

## Step 4: Recommend
Up to seven changes, ranked by importance. Each says what to add, where in your outline, and roughly how long. Do not copy competitor wording.

## Output
The grid, the classified lists, and the ranked changes. Remind the user that results pages change, so date the analysis.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Find content gaps against the results page

## Step 1: Inputs
- The target query.
- Your page's headings (H1 to H3), or its URL if you can fetch pages.
- The top results' headings, from 3 to 10 pages (pasted, or fetched with a web tool if one is connected). Note where they came from and the date.

## Step 2: Build a coverage grid
List every subtopic that appears in any result. For each, mark which pages cover it (yours and each result). Merge subtopics that are the same idea with different wording.

## Step 3: Classify
- **Table stakes:** covered by most results (more than half), missing from yours. Add these.
- **Differentiators:** covered by one or two results, missing from yours. Add if they fit your reader.
- **Your edge:** you cover it and they don't. Keep and make it prominent.
- **Open gap:** nobody covers it but the reader would want it. This is your angle.
- **Format gaps:** tables, steps, calculators, examples, visuals the results use that you don't.

## Step 4: Recommend
Up to seven changes, ranked by importance. Each says what to add, where in your outline, and roughly how long. Do not copy competitor wording.

## Output
The grid, the classified lists, and the ranked changes. Remind the user that results pages change, so date the analysis.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named find-content-gaps-serp; Claude packages it for you to add. Or make a folder named find-content-gaps-serp, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/find-content-gaps-serp/ (for you) or .claude/skills/find-content-gaps-serp/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /find-content-gaps-serp to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Find our content gaps for the query "how to start composting at home".

OUR PAGE (headings)
H1 Composting at Home
H2 What is composting
H2 Benefits of composting

RESULT 1: H2 What you can compost / H2 What not to compost / H2 Step-by-step setup / H2 Troubleshooting smells
RESULT 2: H2 Choosing a bin / H2 Greens and browns ratio / H2 Step-by-step setup / H2 What not to compost
RESULT 3: H2 Benefits / H2 What you can compost / H2 Greens and browns / H2 How long it takes
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. Setup steps, greens and browns, and what can and can't go in should all still come back as table stakes.

### Before: the sample input

Sample input

```
Our page: H1 Composting at Home / H2 What is composting / H2 Benefits of composting
Result 1: What you can compost / What not to compost / Step-by-step setup / Troubleshooting smells
Result 2: Choosing a bin / Greens and browns ratio / Step-by-step setup / What not to compost
Result 3: Benefits / What you can compost / Greens and browns / How long it takes
```

### After: the skill’s output

Skill output

```
Coverage grid (Y = covers it)
| Subtopic | Ours | R1 | R2 | R3 |
|---|---|---|---|---|
| What composting is | Y | | | |
| Benefits | Y | | | Y |
| What you can compost | | Y | | Y |
| What not to compost | | Y | Y | |
| Greens and browns ratio | | | Y | Y |
| Step-by-step setup | | Y | Y | |
| Choosing a bin | | | Y | |
| Troubleshooting smells | | Y | | |
| How long it takes | | | | Y |

Table stakes (2 of 3 results, missing from ours): what you can compost; what not to compost; greens and browns; step-by-step setup.
Differentiators: choosing a bin (R2); troubleshooting smells (R1); how long it takes (R3).
Your edge: a definition section (only you), though it's thin on its own.
Open gap: none of the results cover composting with no yard (apartments, balconies) or what to do with finished compost.
Format gaps: results use step lists; none use a yes/no table for what goes in, which readers would scan.

Ranked changes
1. Add "Step-by-step setup" as the main section, right after the intro (400 to 500 words, numbered).
2. Add "What can and can't go in" as one yes/no table (combines two table-stakes topics).
3. Add "Greens and browns" with a simple ratio explanation (150 words).
4. Add "Troubleshooting" covering smells, pests and slow piles (200 words).
5. Add "No yard? Composting in an apartment" as your angle (250 words).
6. Add "How long it takes" and "Using finished compost" near the end (150 words each).
7. Shorten "Benefits" to a short paragraph in the intro.

Dated: analysis from the headings supplied on December 20, 2026. Results pages change; re-check before a rewrite.
```

## Make it yours

- Connect a web tool (Firecrawl, Exa or the built-in web fetch) and the skill can pull headings itself. Keep the date line.
- Add your reader, because a line such as 'my readers are renters' will change which gaps matter.
- Hand the ranked changes to [Write a content brief](https://lowob.com/research/ground-control/skills/write-a-content-brief/) to turn them into a rewrite brief.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It suggests copying a competitor's section wholesale. | Step 4 says not to copy wording, so ask for your own angle on each section. |
| It treats different wording as different topics. | Step 2 should catch this. Ask it to merge subtopics that mean the same thing before it classifies them. |
| Fetched pages include menus and footers. | Ask it to use only H1 to H3 inside the main content. |

## How many results should you paste in?

The skill takes 3 to 10, and closer to 10 is better for a page you care about. Something counts as table stakes when more than half the results cover it, so with only three results, as in the sample, two pages agreeing is enough to put a topic on your list. One odd page can swing it.

## What will it get wrong?

It compares headings, so a topic you cover without giving it a heading can show up as missing, and it can't tell you whether a competitor's section is any good. Check the table stakes list against your actual page first. The word counts in the ranked changes are guesses from an outline, so treat them as a rough size. The open gap needs a check too. The apartment composting idea in the sample came from the assistant and not from the results, so make sure people are asking about it before you write 250 words on it.

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Firecrawl**: [groundcontrol review](https://lowob.com/synapse/tools/firecrawl/); [vendor site](https://firecrawl.dev)
- **Exa**: [groundcontrol review](https://lowob.com/synapse/tools/exa/); [vendor site](https://exa.ai)
- **Ahrefs**: [groundcontrol review](https://lowob.com/synapse/tools/ahrefs/); [vendor site](https://ahrefs.com)
- **Semrush**: [groundcontrol review](https://lowob.com/synapse/tools/semrush/); [vendor site](https://semrush.com)
- **SE Ranking**: [groundcontrol review](https://lowob.com/synapse/tools/se-ranking/); [vendor site](https://seranking.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Audit a page's on-page SEO](https://lowob.com/research/ground-control/skills/audit-on-page-seo/): Checks one page against a short on-page SEO checklist (title, description, headings, answer-first intro, links, images, schema, URL) and gives a ranked fix list with rewrites.
- [Refresh a page that's losing traffic](https://lowob.com/research/ground-control/skills/refresh-a-decaying-page/): Reads a before-and-after Search Console comparison for one page, works out why it slipped, and writes a refresh plan with the exact sections to add, update or cut.
- [Cluster Search Console queries](https://lowob.com/research/ground-control/skills/cluster-search-console-queries/): Groups a Search Console query export into topic clusters, totals clicks and impressions for each, and says which page should own each cluster and what to do next.

## Record

| id | lowob/find-content-gaps-serp |
| --- | --- |
| job | seo |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/find-content-gaps-serp/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
