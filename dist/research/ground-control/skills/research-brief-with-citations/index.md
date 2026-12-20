# Write a research brief with citations

groundcontrol by **lowob** BETA · Skills library · Research · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Answers a research question in a short brief where every claim carries a citation, the evidence is graded, and what isn't known is said out loud.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: research-brief-with-citations
description: "Researches a question from supplied sources (or a connected search tool) and writes a one-to-two-page brief: the answer in three sentences, key findings each with a citation, strength of evidence, where sources disagree, what's unknown, and sources listed with dates. Never cites a source it didn't read. Use for market questions, background research, policy summaries and 'what do we know about X' requests."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/research-brief-with-citations/
---
# Write a research brief with citations

## Step 1: Frame
Restate the question in one sentence and list two to four sub-questions that would answer it.

## Step 2: Sources
Use the sources the user gives. If a search tool is connected, find more and prefer primary sources (official data, original studies, filings, documentation) over summaries. For every source, record title, publisher, date and link. Never cite something you didn't actually read in this session.

## Step 3: Findings
- Each finding is one or two sentences with a citation like [1].
- Grade each: **strong** (primary data, several agreeing sources), **moderate** (one good source), **weak** (opinion, old, or secondary).
- Note where sources disagree and why (different dates, definitions, samples).

## Step 4: Write the brief
1. **Answer:** three sentences.
2. **Key findings:** bullets with citations and grades.
3. **Disagreements and caveats.**
4. **Unknowns:** what the sources don't answer.
5. **Sources:** numbered list with dates.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write a research brief with citations

## Step 1: Frame
Restate the question in one sentence and list two to four sub-questions that would answer it.

## Step 2: Sources
Use the sources the user gives. If a search tool is connected, find more and prefer primary sources (official data, original studies, filings, documentation) over summaries. For every source, record title, publisher, date and link. Never cite something you didn't actually read in this session.

## Step 3: Findings
- Each finding is one or two sentences with a citation like [1].
- Grade each: **strong** (primary data, several agreeing sources), **moderate** (one good source), **weak** (opinion, old, or secondary).
- Note where sources disagree and why (different dates, definitions, samples).

## Step 4: Write the brief
1. **Answer:** three sentences.
2. **Key findings:** bullets with citations and grades.
3. **Disagreements and caveats.**
4. **Unknowns:** what the sources don't answer.
5. **Sources:** numbered list with dates.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `research-brief-with-citations`; Claude packages it for you to add. Or make a folder named `research-brief-with-citations`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/research-brief-with-citations/` (for you) or `.claude/skills/research-brief-with-citations/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/research-brief-with-citations` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Write a brief: "Are four-day work weeks good for small companies?" Use only these sources.

[1] Trial report, 2023, UK pilot of 61 companies: "Of the 61 companies, 56 continued the four-day week after the trial. Revenue stayed broadly the same over the trial period."
[2] Op-ed, 2024, business magazine: "The four-day week is a fad that will fade once the labor market cools."
[3] Survey, 2025, 500 US small business owners: "Only 9% offer a four-day week; of those, 71% say hiring got easier."
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
[1] 2023 UK pilot, 61 companies: 56 continued; revenue broadly the same.
[2] 2024 op-ed: "a fad that will fade once the labor market cools."
[3] 2025 survey of 500 US small business owners: 9% offer it; of those, 71% say hiring got easier.
```

**After (the skill's output)**

```text
Question: Are four-day work weeks good for small companies?
Sub-questions: Do companies keep it after trying it? Does output or revenue suffer? Does it help hiring? How common is it?

Answer
In one UK pilot, most companies that tried a four-day week kept it, and revenue held broadly steady during the trial [1]. Among US small businesses that offer it, most say hiring got easier, but very few offer it [3]. The evidence is thin and early, and none of it measures long-term results for small companies specifically.

Key findings
- 56 of 61 companies in a 2023 UK pilot kept the four-day week after the trial [1]. Grade: moderate (one pilot; companies chose to take part).
- Revenue stayed broadly the same over the trial period [1]. Grade: moderate (short period; "broadly" isn't defined).
- 9% of 500 US small business owners surveyed in 2025 offer a four-day week [3]. Grade: moderate.
- Of those, 71% say hiring got easier [3]. Grade: weak to moderate (self-reported, roughly 45 owners if 9% of 500).
- One commentator calls it a fad tied to a tight labor market [2]. Grade: weak (opinion).

Disagreements and caveats
- [1] and [3] point to benefits; [2] argues they depend on labor market conditions. No source tests that claim.
- Pilot companies opted in, so they may be the ones most likely to succeed.

Unknowns
- Results beyond the trial period; effects on customer service or costs; results by company size within "small".

Sources
[1] UK four-day week pilot trial report, 2023.
[2] Business magazine op-ed, 2024.
[3] Survey of 500 US small business owners, 2025.
```

**What changed and why:** The '45 owners' figure is the only derived number, shown with its working (9% of 500), so a reader can see how small the base behind the 71% is.

## Make it yours

- Add your citation style (APA, links inline, footnotes).
- Connect Exa, Perplexity or Elicit for source finding; keep the 'only cite what you read' rule.
- Add a 'so what for **lowob**' section with your company's context.

## When it goes wrong

| What you see | What to do |
|---|---|
| A citation points to a source that doesn't say that. | Ask it to quote the supporting line for each citation. Then run the fact-check skill (03). |
| Everything graded strong. | Ask it to justify each grade with the source type and sample. |
| It fills gaps from memory. | Rule: only supplied or retrieved sources. Unknowns stay unknown. |

## Tools this skill uses

- **Perplexity**: [groundcontrol entry](https://lowob.com/synapse/tools/perplexity/)
- **Exa**: [groundcontrol entry](https://lowob.com/synapse/tools/exa/)
- **Elicit**: listed in the groundcontrol tool directory; [vendor site](https://elicit.com)
- **Zotero**: listed in the groundcontrol tool directory; [vendor site](https://www.zotero.org/)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Build a market map](/research/ground-control/skills/build-a-market-map/): Sorts a list of companies or tools into a clear market map by segment and approach, and points out where the market is crowded and where it's thin.
- [Pull every number out of a report](/research/ground-control/skills/extract-numbers-from-a-report/): Goes through a report or PDF and lists every statistic with its exact wording, unit, date, base and page, so nothing gets misquoted later.
- [Watch competitors' pricing pages](/research/ground-control/skills/watch-competitor-pricing/): Keeps a dated snapshot of each competitor's pricing page and, on every run, reports exactly what changed: plans, prices, limits, wording and what it might mean.

## Record

| Field | Value |
|---|---|
| id | lowob/research-brief-with-citations |
| job | research |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
