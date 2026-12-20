# Write a cold email worth replying to

groundcontrol by **lowob** BETA · Skills library · Sales and CRM · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Writes a short, specific first-touch email from real research, in three variants, held as drafts until a person approves and sends.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** A person reviews, edits and approves each email and sends it themselves.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: cold-email-first-draft
description: "Writes first-touch outbound sales emails under 90 words from a prospect brief: a specific reason for reaching out tied to a sourced fact, one relevant outcome, one low-effort ask, and three subject lines; three variants with different angles. No fake personalization or false claims. Drafts only; a person approves and sends. Use for outbound prospecting, partnership outreach and warm-intro requests."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/cold-email-first-draft/
---
# Write a cold email worth replying to

## Inputs
A prospect brief (see the prospect research skill) or the facts the user gives, what you offer, one proof point you can back up, and the sender's name and role.

## Write three variants
Each under 90 words:
1. **Reason:** the first line ties to a specific, sourced fact about them (a hire, a launch, a stated priority). Never invent one.
2. **Relevance:** one sentence on the outcome you help with, linked to that fact.
3. **Proof:** one real proof point, if given. Skip it rather than invent it.
4. **Ask:** one low-effort question ("Worth a 15-minute look?" or "Who owns this?").
Give each variant a different angle and three subject lines (under 45 characters, lowercase is fine, no clickbait).

## Rules
- No fake familiarity ("Loved your recent post!") unless the user confirms it's true.
- No false "Re:" or "Fwd:" subjects.
- Commercial email law (such as CAN-SPAM in the US) needs a working opt-out and the sender's postal address; remind the user if their tool doesn't add them.
- End with: "Drafts only. Review, edit and send yourself." A person approves every email before it is sent. Don't send or load into a sequence tool.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write a cold email worth replying to

## Inputs
A prospect brief (see the prospect research skill) or the facts the user gives, what you offer, one proof point you can back up, and the sender's name and role.

## Write three variants
Each under 90 words:
1. **Reason:** the first line ties to a specific, sourced fact about them (a hire, a launch, a stated priority). Never invent one.
2. **Relevance:** one sentence on the outcome you help with, linked to that fact.
3. **Proof:** one real proof point, if given. Skip it rather than invent it.
4. **Ask:** one low-effort question ("Worth a 15-minute look?" or "Who owns this?").
Give each variant a different angle and three subject lines (under 45 characters, lowercase is fine, no clickbait).

## Rules
- No fake familiarity ("Loved your recent post!") unless the user confirms it's true.
- No false "Re:" or "Fwd:" subjects.
- Commercial email law (such as CAN-SPAM in the US) needs a working opt-out and the sender's postal address; remind the user if their tool doesn't add them.
- End with: "Drafts only. Review, edit and send yourself." A person approves every email before it is sent. Don't send or load into a sequence tool.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `cold-email-first-draft`; Claude packages it for you to add. Or make a folder named `cold-email-first-draft`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/cold-email-first-draft/` (for you) or `.claude/skills/cold-email-first-draft/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/cold-email-first-draft` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Write cold emails to the ops lead at Brightwell Dental Group. Facts: 14 practices in Ohio and Indiana; opened three Indianapolis locations Oct 6, 2026; hiring a Patient Experience Manager to own scheduling, reminders and missed appointments. We sell scheduling and reminder software for multi-location clinics. Proof: "Customers with 10+ locations cut missed appointments by 22% in six months on average" (from our 2026 customer data). Sender: Jamie, Account Executive.
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Brightwell Dental Group: 14 practices; three new Indianapolis locations (Oct 6, 2026); hiring a Patient Experience Manager to own scheduling, reminders and missed appointments. Offer: scheduling and reminder software for multi-location clinics. Proof: 10+ location customers cut missed appointments 22% in six months on average (2026 customer data). Sender: Jamie, AE.
```

**After (the skill's output)**

```text
Variant 1: the hire
Subjects: missed appointments at 17 practices / the patient experience role / quick question on reminders
Hi [first name],
I saw Brightwell is hiring a Patient Experience Manager to own scheduling, reminders and missed appointments across every location. We build scheduling and reminders for multi-location clinics. Customers with 10+ locations cut missed appointments by 22% in six months, on average. Would it help to see how they measure that, before the new hire starts?
Jamie, Account Executive
(61 words)

Variant 2: the expansion
Subjects: three new locations / keeping scheduling consistent / indy openings
Hi [first name],
Congratulations on the three new Indianapolis locations. Growing that fast usually means each practice books and reminds patients a little differently. We help multi-location clinics run one scheduling standard, and customers with 10+ locations cut missed appointments by 22% in six months, on average. Worth a 15-minute look?
Jamie, Account Executive
(54 words)

Variant 3: the owner question
Subjects: who owns reminders? / scheduling question / missed appointments
Hi [first name],
With the Patient Experience role still open, who's looking after scheduling and reminders across Brightwell's practices right now? We work with multi-location clinics on exactly that. Happy to send a two-minute overview to whoever owns it.
Jamie, Account Executive
(42 words)

Notes
- Subject "17 practices" assumes 14 plus 3; the brief didn't confirm whether the 14 includes the new ones. Use "your practices" if unsure.
- Add the opt-out line and postal address if your email tool doesn't.

Drafts only. Review, edit and send yourself.
```

**What changed and why:** Word counts are of the email body including the greeting and sign-off. The '17 practices' subject is flagged because the source facts don't settle it.

## Make it yours

- Add your proof bank: three to five claims you can back up, with sources.
- Set your sign-off and your rules ('never use Congratulations', 'always one question').
- Pair with your sequencing tool for follow-ups, but keep every send approved by a person.

## When it goes wrong

| What you see | What to do |
|---|---|
| It invents a reason ('I saw your podcast'). | Only sourced facts. Delete it. |
| Emails run long. | Hard cap: 90 words. Ask for a 50-word version. |
| Same email three times with new words. | Ask for three different angles, named first. |

## Tools this skill uses

- **Apollo**: [groundcontrol entry](https://lowob.com/synapse/tools/apollo/)
- **Clay**: [groundcontrol entry](https://lowob.com/synapse/tools/clay/)
- **HubSpot**: [groundcontrol entry](https://lowob.com/synapse/tools/hubspot/)
- **Attio**: [groundcontrol entry](https://lowob.com/synapse/tools/attio/)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves email. Before any of that happens, a person reviews, edits and approves each email and sends it themselves.

## Related skills

- [Research a prospect](/research/ground-control/skills/research-a-prospect/): Builds a one-page account brief on a target company, with every fact dated and sourced, likely priorities, fit, and three honest opening angles.
- [Clean CRM records](/research/ground-control/skills/clean-crm-records/): Finds duplicates, inconsistent fields and broken values in a CRM export and produces a change list for a person to approve. It never merges or deletes on its own.
- [Turn call notes into a CRM update](/research/ground-control/skills/call-notes-to-crm-update/): Reads sales call notes or a transcript and writes the CRM update: stage, next step with a date, people, budget, timeline, risks, as a list a person approves before it's saved.

## Record

| Field | Value |
|---|---|
| id | lowob/cold-email-first-draft |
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
