# Synthesize customer interviews

Source: https://lowob.com/research/ground-control/skills/customer-interview-synthesis/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Reads a set of customer interview notes and pulls out the themes, with how many people said each and their exact words, plus what surprised you.

**What it does:** Reads a set of customer interview notes and pulls out the themes, with how many people said each and their exact words, plus what surprised you.

groundcontrol by **lowob** BETA · Skills library · Research · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing here, because the skill only reads and drafts.

## Can AI find the themes in customer interviews?

Yes, as long as it has to count people and quote them, which is what this skill does. A theme needs at least two interviewees behind it, and a point only one person made gets filed as a signal, so a single loud customer doesn't end up steering the whole summary. It fits best when you have a handful of interviews about the same thing, like product discovery, a run of lost deals or a few churn calls. With one or two, read them yourself, since there's nothing to count yet.

Give it transcripts if you have them. Two of the four themes in the sample come back with a summary where the quote should be, because those notes were already summarized before they went in. Read the limits line at the end too. It says all five people are current customers, which the notes never actually say, and that's the sort of small assumption you want to catch before you share it.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: customer-interview-synthesis
description: "Synthesizes customer or user interview notes and transcripts: themes with counts (how many interviewees raised each) and verbatim quotes, jobs to be done, pains, current workarounds, buying triggers, surprises and contradictions, then three recommendations tied to evidence. Use for product discovery, win/loss reviews, churn interviews and messaging research."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/customer-interview-synthesis/
---
# Synthesize customer interviews

## Step 1: Code each interview
For each interviewee (label them P1, P2...), list: role and context, the job they're trying to get done, pains, workarounds, what triggered them to look for a solution, what they value, objections.

## Step 2: Find themes
Group codes across interviews. For each theme:
- name it plainly,
- count how many interviewees raised it (for example "3 of 5"),
- give one or two verbatim quotes with the label (P2).
Don't count the same person twice. A theme raised by one person is a "signal", not a theme.

## Step 3: Surprises and contradictions
What went against your assumptions, and where interviewees disagreed.

## Step 4: Recommend
Three recommendations, each tied to a theme and its count. Note sample limits (small n, who was interviewed).

## Output
Themes table (theme, count, quotes), signals, surprises, recommendations, limits.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Synthesize customer interviews

## Step 1: Code each interview
For each interviewee (label them P1, P2...), list: role and context, the job they're trying to get done, pains, workarounds, what triggered them to look for a solution, what they value, objections.

## Step 2: Find themes
Group codes across interviews. For each theme:
- name it plainly,
- count how many interviewees raised it (for example "3 of 5"),
- give one or two verbatim quotes with the label (P2).
Don't count the same person twice. A theme raised by one person is a "signal", not a theme.

## Step 3: Surprises and contradictions
What went against your assumptions, and where interviewees disagreed.

## Step 4: Recommend
Three recommendations, each tied to a theme and its count. Note sample limits (small n, who was interviewed).

## Output
Themes table (theme, count, quotes), signals, surprises, recommendations, limits.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named customer-interview-synthesis, and Claude packages it for you to add. Or make a folder named customer-interview-synthesis, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin). Keep the folder name the same as the skill name, or the upload can fail. Custom skills need code execution turned on in Settings > Capabilities. On Team and Enterprise plans that's in the organization settings instead. Menu names move, so if yours look different, Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/customer-interview-synthesis/ (for you) or .claude/skills/customer-interview-synthesis/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /customer-interview-synthesis to call it. If you already added it in the Claude apps, Claude Code 2.1.273 or later can load it when you sign in with the same account.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to your requests, with the code execution tool included, because skills run in its container. A skill you've added in the Claude apps doesn't carry over to the API, so upload it there as well.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Synthesize these interview notes (small bakery owners, about our online ordering tool).

P1: "I check orders on my phone at 5am before baking." Wants pre-orders to close the night before. Uses a paper list as backup.
P2: "Half my orders still come by Instagram DM." Copies DMs into a notebook. Would pay more for DM orders in one place.
P3: "I need to stop people ordering things I've sold out of." Updates stock by hand twice a day. Checks orders on phone early.
P4: "Instagram is where my customers are." Gets DM orders too. Wants a cutoff time for next-day orders.
P5: "Honestly the price is fine, it's the setup that took forever."
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when the skill was followed strictly on the five sample notes. Your wording will be different, but you should get the same parts in the same order: themes with counts, signals, surprises, recommendations and limits.

### Before: the sample input

Sample input

```
P1: checks orders on phone at 5am; wants pre-orders to close night before; paper backup.
P2: half of orders by Instagram DM; copies into notebook; would pay more for DMs in one place.
P3: needs to stop orders for sold-out items; updates stock by hand twice a day; checks phone early.
P4: "Instagram is where my customers are"; DM orders; wants cutoff time for next-day orders.
P5: price fine; setup took forever.
```

### After: the skill’s output

Skill output

```
Themes
| Theme | Count | Quotes |
|---|---|---|
| Orders arrive outside the tool (Instagram DMs) | 2 of 5 (P2, P4) | "Half my orders still come by Instagram DM." (P2) / "Instagram is where my customers are." (P4) |
| Need an order cutoff for next-day baking | 2 of 5 (P1, P4) | P1 wants pre-orders to close the night before; P4 wants a cutoff time for next-day orders |
| Phone-first, very early in the morning | 2 of 5 (P1, P3) | "I check orders on my phone at 5am before baking." (P1) |
| Manual backups and workarounds | 3 of 5 (P1, P2, P3) | paper list (P1), notebook for DMs (P2), stock updated by hand twice a day (P3) |

Signals (1 of 5)
- Selling out mid-day; orders for sold-out items. "I need to stop people ordering things I've sold out of." (P3)
- Setup was slow; price is not the issue. "Honestly the price is fine, it's the setup that took forever." (P5)
- Willing to pay more for DM orders in one place (P2).

Surprises
- Price didn't come up as a complaint; one person said it was fine.
- The tool isn't where most work happens: three of five keep a manual system alongside it.

Recommendations
1. Explore pulling Instagram DM orders into the tool (2 of 5, and P2 would pay more).
2. Add a configurable order cutoff for next-day items (2 of 5).
3. Make the phone view the main view for early-morning checks (2 of 5), and look at why three keep manual backups.

Limits: five interviews, all bakery owners, all current customers. Counts are small; treat them as direction, not proof.
```

## Make it yours

- Add your research question at the top so themes are judged against it.
- Paste full transcripts from your notetaker, and ask for quotes with timestamps.
- Keep a running themes table across rounds, and update the counts as you add interviews.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| Quotes are paraphrased. | Ask for verbatim quotes only, with the label, and put any paraphrase in the theme name. If your notes are already summaries, go back to the transcript. |
| A one-person point becomes a headline theme. | Step 2 says that's a signal, so ask it to recount. |
| Recommendations ignore the counts. | Ask it to cite the theme and count for each recommendation. |

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Granola**: [groundcontrol review](https://lowob.com/synapse/tools/granola/); [vendor site](https://granola.ai)
- **Fathom**: [groundcontrol review](https://lowob.com/synapse/tools/fathom/); [vendor site](https://fathom.video)
- **Notion**: [groundcontrol review](https://lowob.com/cortex/tools/notion/); [vendor site](https://notion.so)
- **Airtable**: [groundcontrol review](https://lowob.com/synapse/tools/airtable/); [vendor site](https://airtable.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Build a market map](https://lowob.com/research/ground-control/skills/build-a-market-map/): Sorts a list of companies or tools into a clear market map by segment and approach, and points out where the market is crowded and where it's thin.
- [Watch competitors' pricing pages](https://lowob.com/research/ground-control/skills/watch-competitor-pricing/): Keeps a dated snapshot of each competitor's pricing page and, on every run, reports exactly what changed: plans, prices, limits, wording and what it might mean.
- [Write a research brief with citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/): Answers a research question in a short brief where every claim carries a citation, the evidence is graded, and what isn't known is said out loud.

## Record

| id | lowob/customer-interview-synthesis |
| --- | --- |
| job | research |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/customer-interview-synthesis/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
