# Clean CRM records

groundcontrol by **lowob** BETA · Skills library · Sales and CRM · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Finds duplicates, inconsistent fields and broken values in a CRM export and produces a change list for a person to approve. It never merges or deletes on its own.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** A person exports a backup, reviews the change list and approves every merge, overwrite or deletion before anything is changed in the CRM.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: clean-crm-records
description: "Cleans CRM contact and company exports: standardizes names, titles, phone and country formats, finds likely duplicate contacts and companies with a proposed record to keep, flags invalid or role-based emails and missing required fields, and outputs a reviewable change list and a cleaned file. Never merges, overwrites or deletes in the CRM; a person approves every change and keeps a backup. Use for CRM hygiene, list imports and data migrations."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/clean-crm-records/
---
# Clean CRM records

## Step 0: Backup first
Before any change, tell the user to keep the original export untouched as a backup. Work on a copy.

## Step 1: Standardize (propose, don't apply)
- Names: proper case, trim spaces. Keep particles and capitals that are clearly intended (McDonald, de la Cruz).
- Emails: lowercase, trim. Flag invalid formats.
- Phones: one format (E.164, for example +1 555 201 3344) when the country is known; otherwise leave and flag.
- Countries and states: one form (United States, not US/USA/U.S.).
- Company names: strip legal suffixes only for matching, keep the original in the record.

## Step 2: Find duplicates
Group records that are probably the same person or company:
- Same email: certain.
- Same name and same company domain: likely.
- Similar name (typo, nickname) and same company: possible.
For each group, propose which record to keep (the most complete, most recent activity) and which fields to bring over. Label confidence.

## Step 3: Flag problems
Missing required fields, role-based emails (info@, sales@), test records, obvious junk.

## Step 4: Output
1. Change list: record ID / field / current value / proposed value / reason.
2. Duplicate groups: IDs / keep / merge into keep / confidence.
3. Flags: record ID / problem / suggested action. Suggested deletions are listed for review only.
4. A cleaned copy of the data with the proposed changes, for review.
5. "Nothing has been changed in the CRM. A person approves each merge, overwrite or deletion, from a backup."
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Clean CRM records

## Step 0: Backup first
Before any change, tell the user to keep the original export untouched as a backup. Work on a copy.

## Step 1: Standardize (propose, don't apply)
- Names: proper case, trim spaces. Keep particles and capitals that are clearly intended (McDonald, de la Cruz).
- Emails: lowercase, trim. Flag invalid formats.
- Phones: one format (E.164, for example +1 555 201 3344) when the country is known; otherwise leave and flag.
- Countries and states: one form (United States, not US/USA/U.S.).
- Company names: strip legal suffixes only for matching, keep the original in the record.

## Step 2: Find duplicates
Group records that are probably the same person or company:
- Same email: certain.
- Same name and same company domain: likely.
- Similar name (typo, nickname) and same company: possible.
For each group, propose which record to keep (the most complete, most recent activity) and which fields to bring over. Label confidence.

## Step 3: Flag problems
Missing required fields, role-based emails (info@, sales@), test records, obvious junk.

## Step 4: Output
1. Change list: record ID / field / current value / proposed value / reason.
2. Duplicate groups: IDs / keep / merge into keep / confidence.
3. Flags: record ID / problem / suggested action. Suggested deletions are listed for review only.
4. A cleaned copy of the data with the proposed changes, for review.
5. "Nothing has been changed in the CRM. A person approves each merge, overwrite or deletion, from a backup."
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `clean-crm-records`; Claude packages it for you to add. Or make a folder named `clean-crm-records`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/clean-crm-records/` (for you) or `.claude/skills/clean-crm-records/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/clean-crm-records` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Clean this contact export.

id,first,last,email,company,phone,country
101,sarah,o'neil,Sarah.ONeil@acmeco.com,Acme Co,(555) 201-3344,USA
102,Sarah,O'Neil,sarah.oneil@acmeco.com,"Acme Co, Inc.",,United States
103,Mike,Tran,mike.tran@acmeco,Acme Co,555.201.7781,US
104,MICHAEL,TRAN,mtran@acmeco.com,ACME CO,+1 555 201 7781,U.S.
105,Test,Test,test@test.com,Test,,
106,,,info@bluefinlabs.com,Bluefin Labs,,United States
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
101,sarah,o'neil,Sarah.ONeil@acmeco.com,Acme Co,(555) 201-3344,USA
102,Sarah,O'Neil,sarah.oneil@acmeco.com,"Acme Co, Inc.",,United States
103,Mike,Tran,mike.tran@acmeco,Acme Co,555.201.7781,US
104,MICHAEL,TRAN,mtran@acmeco.com,ACME CO,+1 555 201 7781,U.S.
105,Test,Test,test@test.com,Test,,
106,,,info@bluefinlabs.com,Bluefin Labs,,United States
```

**After (the skill's output)**

```text
Backup: keep the original export untouched; this works on a copy.

Change list (proposed)
| ID | Field | Current | Proposed | Reason |
|---|---|---|---|---|
| 101 | first | sarah | Sarah | case |
| 101 | last | o'neil | O'Neil | case |
| 101 | email | Sarah.ONeil@acmeco.com | sarah.oneil@acmeco.com | lowercase |
| 101 | phone | (555) 201-3344 | +1 555 201 3344 | format |
| 101 | country | USA | United States | standard form |
| 103 | phone | 555.201.7781 | +1 555 201 7781 | format |
| 103 | country | US | United States | standard form |
| 104 | first | MICHAEL | Michael | case |
| 104 | last | TRAN | Tran | case |
| 104 | company | ACME CO | Acme Co | case |
| 104 | country | U.S. | United States | standard form |

Duplicate groups
| IDs | Keep | Merge | Confidence | Why |
|---|---|---|---|---|
| 101, 102 | 101 | 102 into 101 | certain | same email after lowercasing; 101 has the phone |
| 103, 104 | 104 | 103 into 104 | likely | Mike/Michael Tran, same company, same phone; 104 has a valid email |

Flags
| ID | Problem | Suggested action |
|---|---|---|
| 103 | email "mike.tran@acmeco" has no domain ending | keep 104's email after merge |
| 105 | test record | review for deletion |
| 106 | no name; role-based email (info@) | keep as a company contact or review for deletion |

Nothing has been changed in the CRM. A person approves each merge, overwrite or deletion, from a backup.
```

**What changed and why:** Record 102's company 'Acme Co, Inc.' matched 'Acme Co' only after the legal suffix was set aside for matching; the original stays on the record.

## Make it yours

- Add your required fields and your standard values (lifecycle stages, industries, countries).
- For big exports, run it in Claude Code so matching runs in code; keep the change-list output.
- Use your CRM's own merge tool to apply approved merges, so history and activities move with the record.

## When it goes wrong

| What you see | What to do |
|---|---|
| It merges records that are different people (same name, different company). | Only same-company matches qualify as likely; ask it to downgrade the rest to 'possible'. |
| It wants to delete flagged records. | Deletions are listed for review only. A person decides. |
| Phone formats guessed for unknown countries. | Step 1 leaves them and flags. Give it the country. |

## Tools this skill uses

- **HubSpot**: [groundcontrol entry](https://lowob.com/synapse/tools/hubspot/)
- **Attio**: [groundcontrol entry](https://lowob.com/synapse/tools/attio/)
- **Google Sheets**: listed in the groundcontrol tool directory; [vendor site](https://sheets.google.com)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)
- **Claude Code**: [groundcontrol entry](https://lowob.com/synapse/tools/claude-code/)
- **Clay**: [groundcontrol entry](https://lowob.com/synapse/tools/clay/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves deleting and CRM records. Before any of that happens, a person exports a backup, reviews the change list and approves every merge, overwrite or deletion before anything is changed in the CRM.

## Related skills

- [Research a prospect](/research/ground-control/skills/research-a-prospect/): Builds a one-page account brief on a target company, with every fact dated and sourced, likely priorities, fit, and three honest opening angles.
- [Write a cold email worth replying to](/research/ground-control/skills/cold-email-first-draft/): Writes a short, specific first-touch email from real research, in three variants, held as drafts until a person approves and sends.
- [Write a QBR](/research/ground-control/skills/write-a-qbr/): Turns a quarter's numbers, wins and issues into a quarterly business review: an executive summary, results against goals, what's next, and a slide outline.

## Record

| Field | Value |
|---|---|
| id | lowob/clean-crm-records |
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
