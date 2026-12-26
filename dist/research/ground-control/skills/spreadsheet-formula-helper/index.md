# Write a spreadsheet formula and test it

Source: https://lowob.com/research/ground-control/skills/spreadsheet-formula-helper/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Writes the formula you need for Google Sheets and Excel from a plain description, explains it, and tests it on sample rows before you paste it in.

**What it does:** Writes the formula you need for Google Sheets and Excel from a plain description, explains it, and tests it on sample rows before you paste it in.

groundcontrol by **lowob** BETA · Skills library · Data and analytics · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing to sign off, because the skill only reads and drafts.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: spreadsheet-formula-helper
description: "Writes spreadsheet formulas for Google Sheets and Microsoft Excel from a plain-English goal and a description of the columns: lookups, SUMIFS and COUNTIFS, dates, text cleanup, IF logic, QUERY or FILTER. Explains each part, gives versions for both apps where they differ, and tests the formula by working it through sample rows. Use for spreadsheet help, finance trackers, reports and data cleanup."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/spreadsheet-formula-helper/
---
# Write a spreadsheet formula and test it

## Step 1: Confirm the setup
Which app (Google Sheets, Excel, or both), which columns hold what, where the header row is, and where the result goes. Ask once if unclear.

## Step 2: Write
- Prefer simple, readable formulas over clever ones.
- Use whole-column or bounded ranges consistently.
- If Sheets and Excel differ (QUERY, ARRAYFORMULA, LET, dynamic arrays), give both.
- Avoid volatile functions in big sheets unless needed (TODAY, NOW, INDIRECT, OFFSET), and say when one is used.

## Step 3: Explain
One line per part of the formula.

## Step 4: Test
Work the formula through the user's sample rows (or three you make up), showing each row's result. If any row gives a surprising result (blank cells, text in a number column), fix the formula or say how to handle it.

## Output
Formula(s), explanation, test table, edge cases.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write a spreadsheet formula and test it

## Step 1: Confirm the setup
Which app (Google Sheets, Excel, or both), which columns hold what, where the header row is, and where the result goes. Ask once if unclear.

## Step 2: Write
- Prefer simple, readable formulas over clever ones.
- Use whole-column or bounded ranges consistently.
- If Sheets and Excel differ (QUERY, ARRAYFORMULA, LET, dynamic arrays), give both.
- Avoid volatile functions in big sheets unless needed (TODAY, NOW, INDIRECT, OFFSET), and say when one is used.

## Step 3: Explain
One line per part of the formula.

## Step 4: Test
Work the formula through the user's sample rows (or three you make up), showing each row's result. If any row gives a surprising result (blank cells, text in a number column), fix the formula or say how to handle it.

## Output
Formula(s), explanation, test table, edge cases.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named spreadsheet-formula-helper; Claude packages it for you to add. Or make a folder named spreadsheet-formula-helper, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/spreadsheet-formula-helper/ (for you) or .claude/skills/spreadsheet-formula-helper/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /spreadsheet-formula-helper to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Google Sheets and Excel. Columns: A Invoice, B Due date, C Paid (Y/N), D Amount. Row 1 is headers.
I want: E = days overdue (0 if paid or not yet due), and one cell with the total amount overdue.
Sample rows, assume today is Dec 20, 2026:
INV-1, 2026-12-01, N, 500
INV-2, 2026-12-15, Y, 300
INV-3, 2026-12-28, N, 200
INV-4, 2026-11-20, N, 750
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. The formulas may be written another way, but the test table should land on the same days overdue and the same total.

### Before: the sample input

Sample input

```
A Invoice, B Due date, C Paid (Y/N), D Amount. Today Dec 20, 2026.
INV-1 due 2026-12-01 N 500 / INV-2 due 2026-12-15 Y 300 / INV-3 due 2026-12-28 N 200 / INV-4 due 2026-11-20 N 750
```

### After: the skill’s output

Skill output

```
Days overdue (put in E2, fill down; works in Sheets and Excel)
=IF(AND(C2="N", TODAY()>B2), TODAY()-B2, 0)

Total overdue (any empty cell; works in Sheets and Excel)
=SUMIFS(D:D, C:C, "N", B:B, "<"&TODAY())

How it works
- AND(C2="N", TODAY()>B2): unpaid and past the due date.
- TODAY()-B2: dates are numbers, so subtracting gives days.
- SUMIFS adds D where C is "N" and B is before today.

Test (today = Dec 20, 2026)
| Invoice | Due | Paid | Amount | E (days overdue) | Counts in total? |
|---|---|---|---|---|---|
| INV-1 | Dec 1 | N | 500 | 19 | yes |
| INV-2 | Dec 15 | Y | 300 | 0 | no (paid) |
| INV-3 | Dec 28 | N | 200 | 0 | no (not due) |
| INV-4 | Nov 20 | N | 750 | 30 | yes |
Total overdue: 500 + 750 = 1,250.

Edge cases
- If due dates are stored as text, the comparison fails; convert them with DATEVALUE or set the column to a date format.
- Lowercase "n" still matches: both apps compare text without case here.
- TODAY() recalculates every time the sheet opens; that's what you want for overdue days.
- Format E as a number, not a date, or it will show as a date.
```

## Make it yours

- Describe your real sheet once (tab names, columns) at the top of the skill so every formula fits it.
- Ask for a named-range or LET version if your sheet is shared with less technical people.
- For big cleanups, ask for an Apps Script or Office Script instead, and review the script before running it.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| #VALUE! errors. | Usually dates or numbers stored as text. The edge cases in the sample output cover the fix for dates: convert them with DATEVALUE or set the column to a date format. |
| Formula works in Sheets but not Excel. | Ask for both versions, since QUERY and ARRAYFORMULA are Sheets-only. |
| Slow sheet. | Bound the ranges (D2:D5000) instead of using whole columns. |

## Do you still need to test the formula yourself?

Yes, because the skill works the formula through your rows in the chat and nothing runs in your actual sheet. Make a copy, paste in the same rows and compare. For the sample you should get 19 days overdue on INV-1, 30 on INV-4, 0 on the other two and a total of 1,250. Those numbers assume today is December 20, 2026, so swap `TODAY()` for `DATE(2026,12,20)` while you check, then swap it back.

## What if some cells are blank?

Say so in the prompt and include a blank row in your sample. The sample formula only counts an invoice when Paid says N, so an empty Paid cell shows 0 days overdue and drops out of the total without any error. That's easy to miss in a finance sheet, and it's a quick fix once the assistant knows blanks are there.

## Tools this skill uses

- **Google Sheets**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Sheets); [vendor site](https://sheets.google.com)
- **Airtable**: [groundcontrol review](https://lowob.com/synapse/tools/airtable/); [vendor site](https://airtable.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Write a weekly analytics summary](https://lowob.com/research/ground-control/skills/weekly-analytics-summary/): Turns this week's and last week's site numbers into a five-line summary anyone can read, with what moved, what might explain it, and one thing to do.
- [Code open-text survey responses](https://lowob.com/research/ground-control/skills/code-open-text-responses/): Sorts open-ended survey or review answers into a small set of themes with counts and real quotes, so free text becomes something you can chart.
- [Explain why a metric changed](https://lowob.com/research/ground-control/skills/explain-a-metric-change/): Breaks a metric change into its parts (which segment moved, and whether it was a change in mix or in performance) so you know where to look.

## Record

| id | lowob/spreadsheet-formula-helper |
| --- | --- |
| job | data-and-analytics |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/spreadsheet-formula-helper/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
