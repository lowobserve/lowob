# Clean CRM records

Source: https://lowob.com/research/ground-control/skills/clean-crm-records/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Finds duplicates, messy fields and broken emails in a CRM export and lists the changes for a person to approve. Free AI skill, tested sample.

**What it does:** Finds duplicates, inconsistent fields and broken values in a CRM export and produces a change list for a person to approve. It never merges or deletes on its own.

groundcontrol by **lowob** BETA · Skills library · Sales and CRM · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Someone exports a backup, reviews the change list and approves every merge, overwrite or deletion before anything is changed in the CRM.

## Start with a small export

Try it on one segment before you hand it the whole database, because you have to read the change list and nobody gets through thousands of rows carefully. It's a good fit before an import or a move to a new CRM. If the same mess comes back every month the problem is how records get in, and [how to deduplicate CRM records](https://lowob.com/research/how-to-deduplicate-crm-records/) covers stopping new ones at the door.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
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

Paste-in version

```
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

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named clean-crm-records; Claude packages it for you to add. Or make a folder named clean-crm-records, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills need code execution turned on, which is in Settings > Capabilities on a personal plan and in Organization settings on Team and Enterprise. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/clean-crm-records/ (for you) or .claude/skills/clean-crm-records/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /clean-crm-records to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. They don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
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

Tested by **lowob** on December 20, 2026.

This is what the skill found in the six sample contacts. Your list will be longer, but it should come back as proposed changes, duplicate groups and flags, ending with the line that nothing in the CRM has changed.

Look twice at the second pair. Mike Tran and Michael Tran are marked likely, but the skill's own rule puts a nickname at the same company under possible. The matching phone number makes a good case for merging them, and it's still your decision to make. The skill is also meant to give you a cleaned copy of the data, which isn't in this result, so ask for it if yours leaves it out.

### Before: the sample input

Sample input

```
101,sarah,o'neil,Sarah.ONeil@acmeco.com,Acme Co,(555) 201-3344,USA
102,Sarah,O'Neil,sarah.oneil@acmeco.com,"Acme Co, Inc.",,United States
103,Mike,Tran,mike.tran@acmeco,Acme Co,555.201.7781,US
104,MICHAEL,TRAN,mtran@acmeco.com,ACME CO,+1 555 201 7781,U.S.
105,Test,Test,test@test.com,Test,,
106,,,info@bluefinlabs.com,Bluefin Labs,,United States
```

### After: the skill’s output

Skill output

```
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

**What changed and why:** Records 101 and 102 are one person, because the emails match once both are in lowercase. Record 102's company name, 'Acme Co, Inc.', lines up with 'Acme Co' only when the legal suffix is set aside, and the skill does that for matching without rewriting the name.

## Make it yours

- Add your required fields and the values you allow for lifecycle stage, industry and country.
- For a big export, run it in Claude Code so the matching happens in code, and keep the change list as the output.
- Apply the approved merges with your CRM's own merge tool, so history and activities move with the record.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It pairs people who only share a name and work at different companies. | Every duplicate rule except a shared email needs the same company. Ask it to take that pair out of the list. |
| It wants to delete flagged records. | Deletions are only listed for you to review, and a person decides. |
| It guesses phone formats for unknown countries. | Step 1 tells it to leave those alone and flag them. Give it the country. |

## Tools this skill uses

- **HubSpot**: [groundcontrol review](https://lowob.com/synapse/tools/hubspot/); [vendor site](https://hubspot.com)
- **Attio**: [groundcontrol review](https://lowob.com/synapse/tools/attio/); [vendor site](https://attio.com)
- **Google Sheets**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Sheets); [vendor site](https://sheets.google.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Claude Code**: [groundcontrol review](https://lowob.com/synapse/tools/claude-code/); [vendor site](https://claude.com/claude-code)
- **Clay**: [groundcontrol review](https://lowob.com/synapse/tools/clay/); [vendor site](https://clay.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It never merges, overwrites or deletes anything in your CRM. A person exports a backup, reviews the change list and approves every merge, overwrite or deletion before anything is changed there.
- An export is full of personal data, so leave out any column the cleanup doesn't need before you paste it into a chat.

## Related skills

- [Research a prospect](https://lowob.com/research/ground-control/skills/research-a-prospect/): Builds a one-page account brief on a target company, with every fact dated and sourced, likely priorities, fit, and three honest opening angles.
- [Write a cold email worth replying to](https://lowob.com/research/ground-control/skills/cold-email-first-draft/): Writes a short, specific first-touch email from real research, in three variants, held as drafts until a person approves and sends.
- [Write a QBR](https://lowob.com/research/ground-control/skills/write-a-qbr/): Turns a quarter's numbers, wins and issues into a quarterly business review: an executive summary, results against goals, what's next, and a slide outline.

## Record

| id | lowob/clean-crm-records |
| --- | --- |
| job | sales-and-crm |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/clean-crm-records/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
