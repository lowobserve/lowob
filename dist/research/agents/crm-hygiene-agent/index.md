# How to keep CRM data clean with an agent

Source: https://lowob.com/research/agents/crm-hygiene-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Find duplicates, fix formats and flag junk in a CRM export, on a copy, with a person approving every merge. HubSpot merges cannot be undone. Free skill.

**To keep CRM data clean with an agent, export a copy, let the agent standardize formats, group likely duplicates and flag missing or junk records, and have a person approve every merge, because in HubSpot a merge cannot be undone. The agent works on the copy and proposes changes. It never merges, overwrites or deletes in the CRM.**

**IN SHORT:** You get clean data from boring routines that you run on a copy. The skill finds the formatting mess, groups duplicates by how sure it is, flags test records and role emails, and gives you counts you can check, while anything permanent (above all a merge) stays a person's decision.

## Want this? Copy this skill

This skill takes a CRM export and proposes how to clean it, with standard formats, duplicate groups that each name a record to keep, and flags for missing fields, role emails and test records. It works on a copy and changes nothing, and it never merges, since a merge can't be undone in HubSpot. It's the groundcontrol CRM-cleaning skill with four added rules.

```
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

**Install it once.** In the Claude app, save the block as `SKILL.md` inside a folder named `clean-crm-records`, ZIP the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that (code execution needs to be on; see [Anthropic's skills article](https://support.claude.com/en/articles/12512180)). In Claude Code, save it to `.claude/skills/clean-crm-records/SKILL.md` for one project or `~/.claude/skills/clean-crm-records/SKILL.md` for all projects, then type `/clean-crm-records` ([Claude Code docs](https://code.claude.com/docs/en/skills)). In ChatGPT, paste the block with your input, or ask it to build you a skill from the text ([OpenAI](https://openai.com/academy/skills)). Claude's free plan can upload custom skills, but which ChatGPT plans include them isn't confirmed, so check yours.

Start a new chat and send the prompt below. It has six made-up contacts with planted problems.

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

Tested by **lowob** on December 20, 2026. This is what came back when the skill was followed on the sample. One label was corrected afterward: 103 and 104 came back as "likely", but a nickname match is "possible" under the skill's own rules. Your wording will differ. The shape shouldn't. The run used the library version, before the four added rules. With them, expect every proposed merge marked "needs approval" and a line of counts at the end. Counted from the sample output below: 6 records checked, 2 duplicate groups, 3 flagged records and 11 proposed changes.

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
| 103, 104 | 104 | 103 into 104 | possible | Mike/Michael Tran, same company, same phone; 104 has a valid email |

Flags
| ID | Problem | Suggested action |
|---|---|---|
| 103 | email "mike.tran@acmeco" has no domain ending | keep 104's email after merge |
| 105 | test record | review for deletion |
| 106 | no name; role-based email (info@) | keep as a company contact or review for deletion |

Nothing has been changed in the CRM. A person approves each merge, overwrite or deletion, from a backup.
```

Record 102's company, "Acme Co, Inc.", matched "Acme Co" only after the legal suffix was set aside for matching. The original stays on the record. The skill is also meant to hand back a cleaned copy of the data, which isn't in this output, so ask for it if yours leaves it out.

## Make it yours

- Pick the fields that must be present (email, company, owner, stage).
- Set your match rule and decide which duplicates count as "certain".
- Add your standard values: lifecycle stages, industries, countries.
- For big exports, run it in Claude Code so matching runs in code, and keep the change-list output.
- Use your CRM's own merge tool to apply approved merges, so history and activities move with the record.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It merges records that are different people (same name, different company). | Only same-company matches qualify as likely. Ask it to downgrade the rest to "possible". |
| It wants to delete flagged records. | Deletions are listed for review only. A person decides. |
| Phone formats are guessed for unknown countries. | Step 1 leaves them and flags them. Give it the country. |
| It proposes merging two people who share a role email (info@). | The skill flags role emails. Don't treat them as identity. |

## Key facts

| Fact | Detail |
| --- | --- |
| HubSpot merges | Two records at a time; "It's not possible to unmerge records"; records involved in 250 or more merges can't be merged again ([HubSpot](https://knowledge.hubspot.com/records/merge-records)) |
| Approval step | n8n can pause an AI Agent before a chosen tool runs and ask a person to approve or deny ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| CRM list prices | HubSpot $20 a seat a month at list; Attio $50 a month with one seat; Pipedrive $14 a seat a month billed annually; Salesforce $25 a user a month; Close $35 a user a month billed yearly; folk $24 a user a month billed yearly ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Running it in code | Claude Code is $20 a month, or $17 on annual billing ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |

## What does CRM hygiene cover?

It covers four jobs, which are standard formats, duplicates, missing fields and junk. Formats means proper-case names, lowercase emails, one phone format (E.164, for example +1 555 201 3344, when the country is known) and one form of each country. Duplicates are covered below, and missing fields are whichever ones you've declared required. Junk is test records, role-based emails such as info@ or sales@, and obvious rubbish. If you want the concept and the manual version, see [what is CRM data hygiene](https://lowob.com/research/what-is-crm-data-hygiene/) and [how to deduplicate CRM records](https://lowob.com/research/how-to-deduplicate-crm-records/), because this page is about the agent layer.

![The agent cleans a copy and proposes merges; a person performs them. Steps: Monthly; CRM export copy; Standardize formats; Group duplicates; Flag junk and gaps; A person approves merges; Merges done in the CRM.](https://lowob.com/assets/agents/crm-hygiene-agent-1.svg)

Merges are permanent.

Text version of this visual

1. Trigger: Monthly
2. Input: CRM export copy
3. Agent step: Standardize formats
4. Agent step: Group duplicates
5. Agent step: Flag junk and gaps
6. Person approves: A person approves merges
7. Output: Merges done in the CRM

## Why back up first, then clean a copy?

Because some of it can't be undone. Step 0 of the skill tells you to keep the original export untouched, the first added rule has the agent say so at the top, and everything it does after that is on the copy. At **lowob**, backups come first, agents propose and a person merges.

## How do certain, likely and possible duplicates differ?

They differ by how much evidence you have that two records are the same.

| Confidence | Evidence |
| --- | --- |
| Certain | Same email |
| Likely | Same name and the same company domain |
| Possible | Similar name (typo, nickname) and the same company |

For each group the skill proposes which fields to bring over and which record to keep, which is usually the most complete one with the most recent activity. In the sample, 101 and 102 were certain (same email once lowercased), and 103 and 104 were possible (Mike is a nickname for Michael, and they share a company and a phone number). When you do the merge in HubSpot, the record you select first is the one that stays, and the other one's values mostly fill in the blanks, so check which is which before you confirm ([HubSpot](https://knowledge.hubspot.com/records/merge-records)).

## Why do merges need a person?

A HubSpot merge combines two records at a time and can't be undone, and records involved in 250 or more merges can't be merged again. If the agent picks the wrong survivor, the closest you can get to a fix is taking the extra email off the merged contact and creating a new one by hand, so every proposed merge is listed as "needs approval" and the skill never performs one. **lowob**'s rule is to propose a merge, let a person do it, and assume it can't be undone, and that's the line to hold whatever your CRM is.

![The hygiene agent works on a copy and proposes only. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/crm-hygiene-agent-2.svg)

The hygiene agent works on a copy and proposes only

Text version of this visual

1. Model, used. Claude reads the copy.
2. Instructions, used. Library skill plus 4 added rules.
3. Skills, used. clean-crm-records v1.1.
4. Tools, used. CSV export in; no CRM write.
5. Memory, not used

## What are the monthly and quarterly routines?

Run the monthly one on records changed in the last 30 days and the quarterly one on everything. That's a reasonable place to start, and the skill's third added rule says the same. At Quillmoor, a made-up 12-person firm whose CRM holds three salespeople's history, the ops lead runs the monthly pass and approves the merges.

## How do you count what you changed?

Ask for four numbers (records checked, duplicate groups, flagged records and proposed changes) and check them against the tables. On the sample, the 11 proposed changes are five on record 101, two on 103 and four on 104, which matches the change list row for row, and the three flags are 103, 105 and 106. Record 102 has no changes of its own and only shows up as a duplicate, so all six records are accounted for. If you can't trace the numbers back like that, the run is wrong.

## What does a clean CRM do for the agents that use it?

A clean CRM stops your other agents from working off bad data. The prospect brief, the lead score and the call-notes update all read the CRM, so duplicates split a contact's history across records, and a lead scorer can't give credit for activity it can't see. See [how to score and route inbound leads with an agent](https://lowob.com/research/agents/lead-scoring-and-routing/) for the lead score.

![The agent proposes; a person merges and deletes. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/crm-hygiene-agent-4.svg)

Backup first.

Text version of this visual

1. Runs alone: Read the export copy: Read only
2. Runs alone: Propose changes: List
3. Needs a person: Merge records: Ops lead
4. Needs a person: Delete junk: Ops lead
5. Never: Merge by itself: No undo in HubSpot
6. Never: Edit the original export: Backup
7. Rule: Assume a merge cannot be undone.

## What lowob would do

1. Export a copy of your contacts and keep the original untouched.
2. Run the skill on 30 rows with planted duplicates, so you can see whether it finds them.
3. Check the counts against the tables.
4. Apply approved merges in your CRM's own merge tool, one pair at a time.
5. Put a monthly reminder on the ops lead's calendar.

If you're choosing a CRM first, see the [CRM stack](https://lowob.com/synapse/stack/crm/) and [CRM vs CDP vs data warehouse](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/).

## Common questions

### Can I undo a HubSpot merge?

No. HubSpot's page says it's not possible to unmerge records. You can remove the extra email from the merged contact and create a new contact with it, but the old record doesn't come back.

### How often should I clean?

Monthly on recent records and quarterly on everything is a reasonable start.

### Is a golden record the same thing?

A golden record is the single best version of a record after merging. See **lowob's** pages on [CRM data hygiene](https://lowob.com/research/what-is-crm-data-hygiene/) and [cleaning data](https://lowob.com/research/company-brain/12-clean-data/).

In this series · **lowob** AGENTS · Module 5: Commercial agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to triage your inbox with an agent that drafts but never sends](https://lowob.com/research/agents/inbox-triage/) Commercial agents
- [How to score and route inbound leads with an agent](https://lowob.com/research/agents/lead-scoring-and-routing/) Commercial agents
- [How to research a prospect with an agent](https://lowob.com/research/agents/ai-prospect-research/) Commercial agents
- [How to write outreach emails with an agent while a person approves each one](https://lowob.com/research/agents/outreach-drafts-with-approval/) Commercial agents
- [How to get a meeting prep brief before every call](https://lowob.com/research/agents/meeting-prep-brief/) Commercial agents
- [How to turn call notes into CRM updates without typing them in](https://lowob.com/research/agents/call-notes-to-crm-updates/) Commercial agents
- [How to watch competitor pricing pages with an agent](https://lowob.com/research/agents/competitor-pricing-watch/) Commercial agents
- [How to get a weekly ad performance summary from an agent](https://lowob.com/research/agents/ad-performance-summary/) Commercial agents
- [How to turn a campaign brief into ad variants that fit each platform](https://lowob.com/research/agents/campaign-brief-to-ad-variants/) Commercial agents
- [How to triage support tickets and draft replies with an agent](https://lowob.com/research/agents/support-triage-and-reply-drafts/) Commercial agents
- [How to moderate a community and keep an FAQ current with an agent](https://lowob.com/research/agents/community-moderation-and-faq/) Commercial agents
- [How to prepare a QBR and a renewal with an agent](https://lowob.com/research/agents/qbr-and-renewal-prep/) Commercial agents

## Next move

Export 30 contacts that include a few duplicates you already know about, run the skill on that copy, and see whether it finds them. The pairs you can't settle, and who on your team should be approving merges, are good things to bring to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-crm-hygiene-agent) Starts with a free one-hour consultation.

## Sources

- [HubSpot, merge records](https://knowledge.hubspot.com/records/merge-records)
- [n8n, human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- Related on **lowob**: [what is CRM data hygiene](https://lowob.com/research/what-is-crm-data-hygiene/), [how to deduplicate CRM records](https://lowob.com/research/how-to-deduplicate-crm-records/), [CRM stack](https://lowob.com/synapse/stack/crm/), [cleaning data](https://lowob.com/research/company-brain/12-clean-data/), [CRM vs CDP vs data warehouse](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/)

Want a clean-CRM routine for your team? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to keep CRM data clean with an agent. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/crm-hygiene-agent/](https://lowob.com/research/agents/crm-hygiene-agent/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Showed how to check the change counts record by record, and noted that Claude's free plan can upload a skill.
- December 23, 2026: Added which record stays in a HubSpot merge and what you can do after a wrong one, and corrected the link for the CRM prices.
- December 20, 2026: First published.
