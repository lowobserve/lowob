# Turn call notes into a CRM update

groundcontrol by **lowob** BETA · Skills library · Sales and CRM · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Reads sales call notes or a transcript and writes the CRM update: stage, next step with a date, people, budget, timeline, risks, as a list a person approves before it's saved.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** A person reviews the proposed fields and approves them before anything is written to the CRM.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: call-notes-to-crm-update
description: "Converts sales or discovery call notes and transcripts into structured CRM fields: deal stage, next step and date, contacts and roles, pain, budget, decision process, timeline, competitors and risks, using a qualification frame like MEDDICC or BANT if asked. Quotes the notes for each field and marks unknowns. A person approves before anything is written to the CRM. Use after sales calls, demos and account check-ins."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/call-notes-to-crm-update/
---
# Turn call notes into a CRM update

## Step 1: Extract
From the notes, fill these fields. For each, quote the line from the notes it comes from. If it isn't in the notes, write "unknown". Don't infer budget, authority or dates that weren't said.
- Deal stage (use the user's stage names if given)
- Next step, owner and date
- Contacts: name, role, what they care about
- Pain or goal, in their words
- Budget
- Decision process and decision maker
- Timeline
- Competitors or alternatives mentioned
- Risks and open questions

## Step 2: Qualification (optional)
If the user uses BANT, MEDDICC or similar, map the fields and show the gaps.

## Step 3: Output
1. Proposed CRM fields with quotes.
2. A two-sentence deal note for the activity log.
3. Three questions to ask next time, aimed at the unknowns.
4. "Proposed only. A person approves before anything is saved to the CRM."
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Turn call notes into a CRM update

## Step 1: Extract
From the notes, fill these fields. For each, quote the line from the notes it comes from. If it isn't in the notes, write "unknown". Don't infer budget, authority or dates that weren't said.
- Deal stage (use the user's stage names if given)
- Next step, owner and date
- Contacts: name, role, what they care about
- Pain or goal, in their words
- Budget
- Decision process and decision maker
- Timeline
- Competitors or alternatives mentioned
- Risks and open questions

## Step 2: Qualification (optional)
If the user uses BANT, MEDDICC or similar, map the fields and show the gaps.

## Step 3: Output
1. Proposed CRM fields with quotes.
2. A two-sentence deal note for the activity log.
3. Three questions to ask next time, aimed at the unknowns.
4. "Proposed only. A person approves before anything is saved to the CRM."
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `call-notes-to-crm-update`; Claude packages it for you to add. Or make a folder named `call-notes-to-crm-update`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/call-notes-to-crm-update/` (for you) or `.claude/skills/call-notes-to-crm-update/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/call-notes-to-crm-update` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Turn these call notes into a CRM update. Our stages: Discovery, Demo, Proposal, Negotiation.

Notes, call with Priya (Head of Ops) and Dan (IT), Dec 18:
- Priya: "We're losing about 30 hours a week to manual approvals."
- Looked at another tool last year, too expensive.
- Dan worried about SSO.
- Priya wants a demo for her boss, the COO, early January.
- Budget "should be fine if it's under what we pay for the old system", didn't say how much.
- I'll send SSO docs by Monday.
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Call Dec 18 with Priya (Head of Ops) and Dan (IT). "Losing about 30 hours a week to manual approvals." Looked at another tool last year, too expensive. Dan worried about SSO. Demo for the COO early January. Budget "should be fine if it's under what we pay for the old system" (amount not given). I send SSO docs by Monday.
```

**After (the skill's output)**

```text
Proposed fields
| Field | Value | From the notes |
|---|---|---|
| Stage | Discovery (moving to Demo) | "wants a demo for her boss, the COO, early January" |
| Next step | Send SSO docs to Dan | "I'll send SSO docs by Monday" |
| Next step date | Monday, Dec 21, 2026 | "by Monday" (call was Friday, Dec 18) |
| Next step 2 | Demo for the COO, early January | "early January" (no date set) |
| Contacts | Priya, Head of Ops (champion; cares about approval time). Dan, IT (cares about SSO). COO (decision maker, not on the call) | names and roles from notes |
| Pain | about 30 hours a week lost to manual approvals | "losing about 30 hours a week to manual approvals" |
| Budget | under the current system's cost; amount unknown | "should be fine if it's under what we pay for the old system" |
| Decision process | Priya brings it to the COO | "a demo for her boss, the COO" |
| Timeline | unknown beyond the January demo | |
| Competitors | another tool, looked at last year, too expensive; name unknown | "Looked at another tool last year, too expensive" |
| Risks | SSO requirement; budget amount unknown; COO not yet engaged | Dan's SSO concern; budget line |

Deal note: Discovery call with Priya (Ops) and Dan (IT). Pain is about 30 hours a week in manual approvals; next is SSO docs to Dan by Monday and a COO demo in early January.

Ask next time
1. What does the current system cost per year?
2. Which SSO provider do you use, and what does IT need to sign off?
3. Besides the COO, who else needs to agree, and by when?

Proposed only. A person approves before anything is saved to the CRM.
```

**What changed and why:** December 18, 2026 is a Friday, so 'by Monday' became December 21; everything else that wasn't said stayed 'unknown'.

## Make it yours

- Add your stage names, required fields and qualification frame.
- Paste transcripts from your notetaker (Granola, Fathom, Gong); the quotes column makes review fast.
- Once you trust it, let an agent write the approved fields through a CRM connector, still after a person clicks approve.

## When it goes wrong

| What you see | What to do |
|---|---|
| It fills budget with a guess. | Step 1 forbids it. 'Unknown' is the right answer. |
| Wrong date for 'next week'. | Give it the call date; it works relative dates out from that. |
| Stage jumps too far. | Add your stage exit criteria so it only moves when they're met. |

## Tools this skill uses

- **HubSpot**: [groundcontrol entry](https://lowob.com/synapse/tools/hubspot/)
- **Attio**: [groundcontrol entry](https://lowob.com/synapse/tools/attio/)
- **Gong**: [groundcontrol entry](https://lowob.com/synapse/tools/gong/)
- **Fathom**: [groundcontrol entry](https://lowob.com/synapse/tools/fathom/)
- **Granola**: [groundcontrol entry](https://lowob.com/synapse/tools/granola/)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves CRM records. Before any of that happens, a person reviews the proposed fields and approves them before anything is written to the CRM.

## Related skills

- [Research a prospect](/research/ground-control/skills/research-a-prospect/): Builds a one-page account brief on a target company, with every fact dated and sourced, likely priorities, fit, and three honest opening angles.
- [Clean CRM records](/research/ground-control/skills/clean-crm-records/): Finds duplicates, inconsistent fields and broken values in a CRM export and produces a change list for a person to approve. It never merges or deletes on its own.
- [Write a cold email worth replying to](/research/ground-control/skills/cold-email-first-draft/): Writes a short, specific first-touch email from real research, in three variants, held as drafts until a person approves and sends.

## Record

| Field | Value |
|---|---|
| id | lowob/call-notes-to-crm-update |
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
