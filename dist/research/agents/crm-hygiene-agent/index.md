# How to keep CRM data clean with an agent

Source: https://lowob.com/research/agents/crm-hygiene-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Find duplicates, fix formats and flag junk in a CRM export, on a copy, with a person approving every merge. HubSpot merges cannot be undone. Free skill.

<section id="answer">

**To keep CRM data clean with an agent, export a copy, let the agent standardize formats, group likely duplicates and flag missing or junk records, and have a person approve every merge, because in HubSpot a merge cannot be undone. The agent works on the copy and proposes changes. It never merges, overwrites or deletes in the CRM.**

</section>

**IN SHORT:** Clean data comes from boring routines done on a copy. The skill finds the formatting mess, groups duplicates by how sure it is, flags test records and role emails, and gives you counts you can check. Anything permanent, above all a merge, is a person's decision.

## Want this? Copy this skill

This skill proposes cleaning for a CRM export: standard formats, duplicate groups with a record to keep, and flags for missing fields, role emails and test records. It works on a copy and changes nothing. In HubSpot a merge can't be undone, so the skill never merges. It's the groundcontrol CRM-cleaning skill with four added rules.

```markdown
---
name: clean-crm-records
description: "Cleans CRM contact and company exports: standardizes names, titles, phone and country formats, finds likely duplicate contacts and companies with a proposed record to keep, flags invalid or role-based emails and missing required fields, and outputs a reviewable change list and a cleaned file. Never merges, overwrites or deletes in the CRM; a person approves every change and keeps a backup. Use for CRM hygiene, list imports and data migrations."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.1"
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

## Added rules for this piece
- Work only on an export copy. Say at the top that the original export must be kept untouched.
- A merge cannot be undone in HubSpot, and records that have been through 250 or more merges cannot be merged again. List every proposed merge as "needs approval" and never perform one.
- Run this monthly on records changed in the last 30 days, and quarterly on everything.
- Report counts: records checked, duplicate groups, flagged records, proposed changes. Check that the counts add up.
```

## Try it in 5 minutes

**Install it once.** In the Claude app, save the block as `SKILL.md` inside a folder named `clean-crm-records`, ZIP the folder and upload it at Customize > Skills > + > "Upload a skill" (code execution needs to be on; see [Anthropic's skills article](https://support.claude.com/en/articles/12512180)). In Claude Code, save it to `.claude/skills/clean-crm-records/SKILL.md` for one project or `~/.claude/skills/clean-crm-records/SKILL.md` for all projects, then type `/clean-crm-records` ([Claude Code docs](https://code.claude.com/docs/en/skills)). In ChatGPT, paste the block with your input, or ask it to build you a skill from the text ([OpenAI](https://openai.com/academy/skills)). Which plans can add custom skills isn't confirmed for every app, so check yours.

Start a new chat and send the prompt below. It has six made-up contacts with planted problems.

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

Tested by **lowob** on December 20, 2026. This is what came back when the skill was followed on the sample. Your wording will differ. The shape shouldn't. The run used the library version, before the four added rules. With them, expect every proposed merge marked "needs approval" and a line of counts at the end. Counted from the sample output below: 6 records checked, 2 duplicate groups, 3 flagged records and 11 proposed changes.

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

Record 102's company, "Acme Co, Inc.", matched "Acme Co" only after the legal suffix was set aside for matching. The original stays on the record.

## Make it yours

- Pick the fields that must be present (email, company, owner, stage).
- Set your match rule and decide which duplicates count as "certain".
- Add your standard values: lifecycle stages, industries, countries.
- For big exports, run it in Claude Code so matching runs in code, and keep the change-list output.
- Use your CRM's own merge tool to apply approved merges, so history and activities move with the record.

## When it goes wrong

| What you see | What to do |
|---|---|
| It merges records that are different people (same name, different company). | Only same-company matches qualify as likely. Ask it to downgrade the rest to "possible". |
| It wants to delete flagged records. | Deletions are listed for review only. A person decides. |
| Phone formats are guessed for unknown countries. | Step 1 leaves them and flags them. Give it the country. |
| It proposes merging two people who share a role email (info@). | The skill flags role emails. Don't treat them as identity. |

## Key facts

| Fact | Detail |
|---|---|
| HubSpot merges | Two records at a time; "It's not possible to unmerge records"; records involved in 250 or more merges can't be merged again ([HubSpot](https://knowledge.hubspot.com/records/merge-records)) |
| HubSpot duplicate tool | Not confirmed as of December 20, 2026: **lowob** couldn't read HubSpot's duplicate-management criteria, so this page doesn't describe them ([HubSpot](https://knowledge.hubspot.com/records/deduplication-in-hubspot)) |
| Approval step | n8n can pause an AI Agent before a chosen tool runs and ask a person to approve or deny ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| CRM list prices | HubSpot $20 a seat a month at list; Attio $50 a month with one seat; Pipedrive $14 a seat a month billed annually; Salesforce $25 a user a month; Close $35 a user a month billed yearly; folk $24 a user a month billed yearly ([groundcontrol](https://lowob.com/research/ground-control/prices/)) |
| Running it in code | Claude Code is $20 a month, or $17 on annual billing ([groundcontrol](https://lowob.com/research/ground-control/prices/)) |

## What does CRM hygiene cover?

Four jobs: standard formats, duplicates, missing fields and junk. Formats means proper-case names, lowercase emails, one phone format (E.164, for example +1 555 201 3344, when the country is known) and one form of each country. Duplicates are covered below. Missing fields are the ones you've declared required. Junk is test records, role-based emails such as info@ or sales@, and obvious rubbish. For the concept and the manual version, see [what is CRM data hygiene](https://lowob.com/research/what-is-crm-data-hygiene/) and [how to deduplicate CRM records](https://lowob.com/research/how-to-deduplicate-crm-records/). This page is the agent layer.

Visual: The agent cleans a copy and proposes merges; a person performs them

1. Trigger: Monthly
2. Input: CRM export copy
3. Agent step: Standardize formats
4. Agent step: Group duplicates
5. Agent step: Flag junk and gaps
6. Person approves: A person approves merges
7. Output: Merges done in the CRM

## Why back up first, then clean a copy?

Because you can't undo some of it. Step 0 of the skill tells you to keep the original export untouched, and the first added rule has the agent say so at the top. Everything it does is on the copy. At **lowob**, backups come first, agents propose and a person merges.

## How do certain, likely and possible duplicates differ?

By how much evidence you have.

| Confidence | Evidence |
|---|---|
| Certain | Same email |
| Likely | Same name and the same company domain |
| Possible | Similar name (typo, nickname) and the same company |

For each group the skill proposes which record to keep, usually the most complete one with the most recent activity, and which fields to bring over. In the sample, 101 and 102 were certain (same email once lowercased), and 103 and 104 were likely (Mike and Michael Tran, same company, same phone).

## Why do merges need a person?

A HubSpot merge combines two records at a time and can't be undone. Records involved in 250 or more merges can't be merged again. If the agent picks the wrong survivor, there is no way back. So every proposed merge is listed as "needs approval", and the skill never performs one. **lowob**'s rule: propose a merge, let a person do it, and assume it can't be undone. That's the line to hold, whatever your CRM.

Visual: The hygiene agent works on a copy and proposes only

1. Model, used. Claude reads the copy.
2. Instructions, used. Library skill plus 4 added rules.
3. Skills, used. clean-crm-records v1.1.
4. Tools, used. CSV export in; no CRM write.
5. Memory, not used

## What are the monthly and quarterly routines?

Monthly, on records changed in the last 30 days. Quarterly, on everything. That's a reasonable start, and the skill's third added rule says the same. At Quillmoor, a made-up 12-person firm whose CRM holds three salespeople's history, the ops lead runs the monthly pass and approves the merges.

## How do you count what you changed?

Ask for four numbers: records checked, duplicate groups, flagged records and proposed changes, and check that they add up. On the sample, 6 records were checked, 2 duplicate groups found, 3 records flagged and 11 changes proposed. If the numbers don't reconcile with the tables, the run is wrong.

## What does a clean CRM do for the agents that use it?

It stops them working from bad data. The prospect brief, the lead score and the call-notes update all read the CRM. Duplicates split a contact's history across records, and a lead scorer can't give credit for activity it can't see. See [how to score and route inbound leads with an agent](https://lowob.com/research/agents/lead-scoring-and-routing/) for the first of those.

Visual: The agent proposes; a person merges and deletes

1. Runs alone: Read the export copy: Read only
2. Runs alone: Propose changes: List
3. Needs a person: Merge records: Ops lead
4. Needs a person: Delete junk: Ops lead
5. Never: Merge by itself: No undo in HubSpot
6. Never: Edit the original export: Backup
7. Rule: Assume a merge cannot be undone.

## What we'd do

1. Export a copy of your contacts and keep the original untouched.
2. Run the skill on 30 rows with planted duplicates, so you can see whether it finds them.
3. Check the counts against the tables.
4. Apply approved merges in your CRM's own merge tool, one pair at a time.
5. Put a monthly reminder on the ops lead's calendar.

If you're choosing a CRM first, see the [CRM stack](https://lowob.com/synapse/stack/crm/) and [CRM vs CDP vs data warehouse](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/).

## Common questions

### Can I undo a HubSpot merge?

No. HubSpot's page says it's not possible to unmerge records.

### How often should I clean?

Monthly on recent records and quarterly on everything is a reasonable start.

### Is a golden record the same thing?

A golden record is the single best version of a record after merging. See the existing **lowob** pages on [CRM data hygiene](https://lowob.com/research/what-is-crm-data-hygiene/) and [cleaning data](https://lowob.com/research/company-brain/12-clean-data/).

## Sources

- [HubSpot, merge records](https://knowledge.hubspot.com/records/merge-records)
- [n8n, human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/)
- Related on **lowob**: [what is CRM data hygiene](https://lowob.com/research/what-is-crm-data-hygiene/), [how to deduplicate CRM records](https://lowob.com/research/how-to-deduplicate-crm-records/), [CRM stack](https://lowob.com/synapse/stack/crm/), [cleaning data](https://lowob.com/research/company-brain/12-clean-data/), [CRM vs CDP vs data warehouse](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/)

Want a clean-CRM routine for your team? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [CRM Data Hygiene: What It Is, How Fast Data Decays, and a Monthly Checklist](https://lowob.com/research/what-is-crm-data-hygiene/)
- [How to Deduplicate CRM Records: A Step-by-Step Entity Resolution Playbook](https://lowob.com/research/how-to-deduplicate-crm-records/)
- [The Best CRMs for 2027](https://lowob.com/synapse/stack/crm/)
- [How do you keep CRM data clean?](https://lowob.com/research/company-brain/12-clean-data/)
- [CRM vs CDP vs Data Warehouse: Which Holds What](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/)
