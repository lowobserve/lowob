# Code open-text survey responses

Source: https://lowob.com/research/ground-control/skills/code-open-text-responses/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Sorts open-ended survey or review answers into a small set of themes with counts and real quotes, so free text becomes something you can chart.

**What it does:** Sorts open-ended survey or review answers into a small set of themes with counts and real quotes, so free text becomes something you can chart.

groundcontrol by **lowob** BETA · Skills library · Data and analytics · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

It makes sense when you have a pile of short written answers and somebody wants to know what people are asking for. For long interview notes, [Synthesize customer interviews](https://lowob.com/research/ground-control/skills/customer-interview-synthesis/) is the better fit, since it also pulls out what surprised you.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: code-open-text-responses
description: "Codes open-ended survey responses, reviews, NPS comments or feedback forms: builds a short codebook (five to ten codes with definitions), assigns every response, counts each code, picks representative verbatim quotes, and flags responses that fit nothing. Use for survey analysis, NPS follow-ups, review mining and feedback reports."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/code-open-text-responses/
---
# Code open-text responses

## Step 1: Read everything first
Read all responses before naming codes.

## Step 2: Codebook
Five to ten codes. Each has a short name, a one-line definition and an example. Codes should be about one thing ("delivery timing", not "delivery and packaging").

## Step 3: Assign
Give every response at least one code; a response can have two if it clearly says two things. Keep a row-by-row table. Put anything that fits nowhere in "Other" and list it.

## Step 4: Count and quote
For each code: count, percent of responses, and one or two verbatim quotes. Check that the per-response table matches the counts.

## Output
Codebook, counts table sorted by count, the row-by-row table, and "Other". Note the sample size.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Code open-text responses

## Step 1: Read everything first
Read all responses before naming codes.

## Step 2: Codebook
Five to ten codes. Each has a short name, a one-line definition and an example. Codes should be about one thing ("delivery timing", not "delivery and packaging").

## Step 3: Assign
Give every response at least one code; a response can have two if it clearly says two things. Keep a row-by-row table. Put anything that fits nowhere in "Other" and list it.

## Step 4: Count and quote
For each code: count, percent of responses, and one or two verbatim quotes. Check that the per-response table matches the counts.

## Output
Codebook, counts table sorted by count, the row-by-row table, and "Other". Note the sample size.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named code-open-text-responses; Claude packages it for you to add. Or make a folder named code-open-text-responses, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/code-open-text-responses/ (for you) or .claude/skills/code-open-text-responses/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /code-open-text-responses to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. They don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Code these answers to "What's one thing we could do better?" (meal kit customers).

1. Delivery windows are too wide, I wait in all day
2. Less plastic packaging please
3. More vegetarian options
4. The box came late twice this month
5. Too much packaging, so much plastic
6. Recipes take longer than the time on the card
7. Vegetarian meals are repetitive
8. Arrived a day late
9. Cheaper plans for one person
10. packaging!!
11. Prep times are way off, says 30 min takes 50
12. Would love more plant-based dinners
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when **lowob** followed the skill strictly on the 12 meal kit answers in the sample. Expect different wording from yours, but the codebook, the counts table, the row-by-row list and the check that they agree should all be there.

### Before: the sample input

Sample input

```
12 responses to "What's one thing we could do better?" (meal kit). See the try-it prompt.
```

### After: the skill’s output

Skill output

```
Codebook
- Delivery timing: late boxes or wide delivery windows. ("Arrived a day late")
- Packaging: too much packaging or plastic. ("Less plastic packaging please")
- Vegetarian variety: more or more varied vegetarian or plant-based meals. ("More vegetarian options")
- Prep time accuracy: recipes take longer than stated. ("says 30 min takes 50")
- Single-person pricing: cost of plans for one person. ("Cheaper plans for one person")

Counts (n = 12)
| Code | Count | % | Quotes |
|---|---|---|---|
| Delivery timing | 3 | 25% | "The box came late twice this month" / "Delivery windows are too wide, I wait in all day" |
| Packaging | 3 | 25% | "Too much packaging, so much plastic" |
| Vegetarian variety | 3 | 25% | "Vegetarian meals are repetitive" / "Would love more plant-based dinners" |
| Prep time accuracy | 2 | 17% | "Prep times are way off, says 30 min takes 50" |
| Single-person pricing | 1 | 8% | "Cheaper plans for one person" |

Row by row
1 Delivery timing / 2 Packaging / 3 Vegetarian variety / 4 Delivery timing / 5 Packaging / 6 Prep time accuracy / 7 Vegetarian variety / 8 Delivery timing / 9 Single-person pricing / 10 Packaging / 11 Prep time accuracy / 12 Vegetarian variety

Check: 3 + 3 + 3 + 2 + 1 = 12, one code per response. Other: none.
Note: 12 responses is a small sample; three-way ties at the top mean no single issue dominates.
```

## Make it yours

- If you already have a codebook, give it that, so the codes stay the same from one month to the next and you can compare them.
- For thousands of responses, ask for the codebook from a sample of 100, then apply it in batches and merge the counts. Look at "Other" after each batch, because that's where a theme the sample missed will show up.
- Add a sentiment column if you need one, but keep the codes themselves about topics.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| Codes overlap ('Delivery', 'Late delivery'). | Ask it to merge codes that share a definition. |
| Counts don't match the row table. | Ask it to recount from the row-by-row table. Step 4 tells it to check one against the other. |
| Quotes are cleaned up. | Ask for the exact words again, typos and all, because the skill says quotes are verbatim. |

## Why do the percentages add up to more than 100?

The percentages can go over 100 because one response can carry two codes when it clearly says two things, and each percent is a share of all the responses. In the sample every answer got a single code, so the counts add up to 12. If you need a clean total for a chart, ask for one code per response, and otherwise put a short note under the chart.

## Is it safe to paste survey answers into a chat?

Take out names, email addresses and account numbers first, since the skill only needs the answer text and a row number. If the answers themselves hold personal details, **lowob**'s [guide to matching models and skills](https://lowob.com/research/which-ai-model-for-which-skill/) says to use a private setup, which means a model in your own cloud account or one you host yourself.

## Tools this skill uses

- **Google Sheets**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Sheets); [vendor site](https://sheets.google.com)
- **Airtable**: [groundcontrol review](https://lowob.com/synapse/tools/airtable/); [vendor site](https://airtable.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Write a weekly analytics summary](https://lowob.com/research/ground-control/skills/weekly-analytics-summary/): Turns this week's and last week's site numbers into a five-line summary anyone can read, with what moved, what might explain it, and one thing to do.
- [Write a spreadsheet formula and test it](https://lowob.com/research/ground-control/skills/spreadsheet-formula-helper/): Writes the formula you need for Google Sheets and Excel from a plain description, explains it, and tests it on sample rows before you paste it in.
- [Explain why a metric changed](https://lowob.com/research/ground-control/skills/explain-a-metric-change/): Breaks a metric change into its parts (which segment moved, and whether it was a change in mix or in performance) so you know where to look.

## Record

| id | lowob/code-open-text-responses |
| --- | --- |
| job | data-and-analytics |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/code-open-text-responses/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
