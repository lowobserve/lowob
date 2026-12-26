# Build a market map

Source: https://lowob.com/research/ground-control/skills/build-a-market-map/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Sorts a list of companies or tools into a clear market map by segment and approach, and points out where the market is crowded and where it's thin.

**What it does:** Sorts a list of companies or tools into a clear market map by segment and approach, and points out where the market is crowded and where it's thin.

groundcontrol by **lowob** BETA · Skills library · Research · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing to sign off, because the skill only reads and drafts.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: build-a-market-map
description: "Builds a market or competitive landscape map from a list of companies or tools with short descriptions: defines two to five segments and an axis or two, places each company with a one-line reason, flags uncertain placements, shows where it's crowded and where there's white space, and outputs a table ready to chart. Uses only supplied or sourced descriptions. Use for competitive analysis, investor decks, category research and tool directories."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/build-a-market-map/
---
# Build a market map

## Step 1: Read the list
For each company: what it does, for whom, how (product type, pricing model). Use the descriptions given or sourced pages. If a description is too vague to place, mark it "unclear".

## Step 2: Choose the frame
- Two to five **segments** by the job the product does (not by company size or hype).
- Optionally one or two **axes** (for example "self-serve to sales-led", "point tool to platform").
Explain the frame in two sentences.

## Step 3: Place
Table: company / segment / axis position / one-line reason / confidence. A company can sit in one primary segment; note a secondary if it clearly spans two.

## Step 4: Read the map
- Crowded areas (count per segment).
- White space: combinations nobody covers, worded as a question, since a gap can mean no demand.
- Companies that look misplaced or hard to classify.

## Output
Frame, placement table, segment counts, white space, and a note on what data would firm it up.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Build a market map

## Step 1: Read the list
For each company: what it does, for whom, how (product type, pricing model). Use the descriptions given or sourced pages. If a description is too vague to place, mark it "unclear".

## Step 2: Choose the frame
- Two to five **segments** by the job the product does (not by company size or hype).
- Optionally one or two **axes** (for example "self-serve to sales-led", "point tool to platform").
Explain the frame in two sentences.

## Step 3: Place
Table: company / segment / axis position / one-line reason / confidence. A company can sit in one primary segment; note a secondary if it clearly spans two.

## Step 4: Read the map
- Crowded areas (count per segment).
- White space: combinations nobody covers, worded as a question, since a gap can mean no demand.
- Companies that look misplaced or hard to classify.

## Output
Frame, placement table, segment counts, white space, and a note on what data would firm it up.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named build-a-market-map; Claude packages it for you to add. Or make a folder named build-a-market-map, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/build-a-market-map/ (for you) or .claude/skills/build-a-market-map/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /build-a-market-map to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Build a market map of these customer support tools (descriptions from their sites).

- Deskly: shared inbox for small teams, self-serve, per seat
- Answerbot: AI agent that resolves chats, priced per resolution, sold to mid-market
- Helpwise Pro: full help desk with ticketing, SLAs, sold by sales team to enterprises
- KnowBase: help center and knowledge base builder, self-serve
- ChatNest: live chat widget for websites, self-serve, adds AI replies
- Resolve AI: AI agent layer that plugs into existing help desks, sold to enterprises
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. You should still get a frame, a placement table with confidence levels, a count per segment and the gaps worded as questions.

### Before: the sample input

Sample input

```
Deskly: shared inbox, small teams, self-serve, per seat
Answerbot: AI agent resolving chats, per resolution, mid-market
Helpwise Pro: full help desk, ticketing, SLAs, sales-led, enterprise
KnowBase: help center builder, self-serve
ChatNest: live chat widget, self-serve, AI replies
Resolve AI: AI agent layer on existing help desks, enterprise
```

### After: the skill’s output

Skill output

```
Frame
Segments by the job the product does: (1) where conversations are handled, (2) who answers them (people or AI), (3) where answers live. One axis: self-serve to sales-led.

| Company | Segment | Self-serve to sales-led | Reason | Confidence |
|---|---|---|---|---|
| Deskly | Conversation handling: inbox | self-serve | shared inbox, per seat, small teams | high |
| Helpwise Pro | Conversation handling: help desk | sales-led | ticketing and SLAs, sold to enterprises | high |
| ChatNest | Conversation handling: chat (secondary: AI answering) | self-serve | live chat widget, adds AI replies | medium |
| Answerbot | AI answering: standalone agent | middle (mid-market) | resolves chats, priced per resolution | high |
| Resolve AI | AI answering: layer on existing desks | sales-led | plugs into help desks, enterprise | high |
| KnowBase | Knowledge and help center | self-serve | help center builder | high |

Segment counts
- Conversation handling: 3 (Deskly, Helpwise Pro, ChatNest)
- AI answering: 2 primary (Answerbot, Resolve AI), plus ChatNest as secondary
- Knowledge: 1 (KnowBase)

White space (as questions)
- Self-serve AI agents that plug into a small team's existing inbox? Resolve AI does the plug-in model, but only for enterprises.
- A knowledge base built for AI agents to read, sold to enterprises? KnowBase is self-serve only.

Firm it up with: pricing pages, customer size data and integrations lists for each company.
```

## Make it yours

- Give it your own product too, so the map shows where you sit.
- Ask for a chart-ready CSV (company, x, y, segment) and plot it in a sheet or design tool. The skill places companies in words such as self-serve or sales-led, so tell it what scale to use for x and y.
- Update it quarterly and keep the old maps, so you can see which companies moved from one segment to another.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| Segments are vague ('AI', 'platforms'). | Ask for segments by job done, each one a verb phrase. |
| It places companies from memory. | Tell it to use only supplied or sourced descriptions, and to mark the vague ones unclear. |
| White space presented as opportunity. | Ask for Step 4 again, where each gap is worded as a question because a gap may mean no demand. |

## How far can you trust the map?

As far as you trust the one-line descriptions you paste in, because the skill places companies from those and not from memory. In the sample, six short lines were enough to sort six support tools into three segments. ChatNest still came back at medium confidence, since it does live chat and also adds AI replies, and that's the kind of row to check yourself before the map goes into a deck.

## Will it find companies you missed?

No, it only sorts the list you give it. A competitor you forgot stays off the map, and the space around it will look emptier than it is, so spend your time on the list first. If you're mapping software, [the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/) is a good place to start. If you only have two or three companies to compare, a plain table will do the job and you can skip this one.

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Exa**: [groundcontrol review](https://lowob.com/synapse/tools/exa/); [vendor site](https://exa.ai)
- **Airtable**: [groundcontrol review](https://lowob.com/synapse/tools/airtable/); [vendor site](https://airtable.com)
- **Canva**: [groundcontrol review](https://lowob.com/synapse/tools/canva/); [vendor site](https://canva.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Write a research brief with citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/): Answers a research question in a short brief where every claim carries a citation, the evidence is graded, and what isn't known is said out loud.
- [Synthesize customer interviews](https://lowob.com/research/ground-control/skills/customer-interview-synthesis/): Reads a set of customer interview notes and pulls out the themes, with how many people said each and their exact words, plus what surprised you.
- [Watch competitors' pricing pages](https://lowob.com/research/ground-control/skills/watch-competitor-pricing/): Keeps a dated snapshot of each competitor's pricing page and, on every run, reports exactly what changed: plans, prices, limits, wording and what it might mean.

## Record

| id | lowob/build-a-market-map |
| --- | --- |
| job | research |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/build-a-market-map/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
