# Write a cold email worth replying to

Source: https://lowob.com/research/ground-control/skills/cold-email-first-draft/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Writes a short, specific first-touch email from real research, in three variants, held as drafts until a person approves and sends.

**What it does:** Writes a short, specific first-touch email from real research, in three variants, held as drafts until a person approves and sends.

groundcontrol by **lowob** BETA · Skills library · Sales and CRM · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** You review, edit and approve each email, and you send it yourself.

## How long should a cold email be?

This skill caps each one at 90 words, and the three in the sample are 61, 54 and 42, counting the greeting and sign-off. Short makes sense here because you're asking a stranger for one small thing. What it needs from you is a real, sourced fact about the company and one proof point you can back up, so if all you have is a name, run the [prospect research skill](https://lowob.com/research/ground-control/skills/research-a-prospect/) first.

Check every draft against your facts before it goes out. The first sample email says the new hire will cover "every location", and the brief never said that. The 22% drop in missed appointments comes from the seller's own customer data, so be ready for someone to ask how it was measured. The skill reminds you about the opt-out and postal address that US law (CAN-SPAM) calls for. Rules are different in other countries, and **lowob**'s guide to [outreach drafts with approval](https://lowob.com/research/agents/outreach-drafts-with-approval/) has the US and UK ones as a checklist.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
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

Paste-in version

```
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

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named cold-email-first-draft, and Claude packages it for you to add. Or make a folder named cold-email-first-draft, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin). Keep the folder name the same as the skill name, or the upload can fail. Custom skills need code execution turned on in Settings > Capabilities. On Team and Enterprise plans that's in the organization settings instead. Menu names move, so if yours look different, Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/cold-email-first-draft/ (for you) or .claude/skills/cold-email-first-draft/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /cold-email-first-draft to call it. If you already added it in the Claude apps, Claude Code 2.1.273 or later can load it when you sign in with the same account.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to your requests, with the code execution tool included, because skills run in its container. A skill you've added in the Claude apps doesn't carry over to the API, so upload it there as well.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Write cold emails to the ops lead at Brightwell Dental Group. Facts: 14 practices in Ohio and Indiana; opened three Indianapolis locations Oct 6, 2026; hiring a Patient Experience Manager to own scheduling, reminders and missed appointments. We sell scheduling and reminder software for multi-location clinics. Proof: "Customers with 10+ locations cut missed appointments by 22% in six months on average" (from our 2026 customer data). Sender: Jamie, Account Executive.
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when the skill was followed strictly on the Brightwell Dental facts. Your emails will be worded differently, but you should get three with different angles, three subject lines each, and the reminder that they're drafts.

### Before: the sample input

Sample input

```
Brightwell Dental Group: 14 practices; three new Indianapolis locations (Oct 6, 2026); hiring a Patient Experience Manager to own scheduling, reminders and missed appointments. Offer: scheduling and reminder software for multi-location clinics. Proof: 10+ location customers cut missed appointments 22% in six months on average (2026 customer data). Sender: Jamie, AE.
```

### After: the skill’s output

Skill output

```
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

**What changed and why:** The word counts cover the body of each email, including the greeting and sign-off. The '17 practices' subject is flagged because the source facts don't settle it.

## Make it yours

- Add your proof bank: three to five claims you can back up, with sources.
- Set your sign-off and your rules ('never use Congratulations', 'always one question').
- Pair with your sequencing tool for follow-ups, but keep every send approved by a person.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It invents a reason ('I saw your podcast'). | Only sourced facts are allowed, so delete the line and ask for a different angle. |
| Emails run long. | The cap is 90 words, so hold it to that or ask for a 50-word version. |
| You get the same email three times with new words. | Ask for three different angles, and have it name them first. |

## Tools this skill uses

- **Apollo**: [groundcontrol review](https://lowob.com/synapse/tools/apollo/); [vendor site](https://apollo.io)
- **Clay**: [groundcontrol review](https://lowob.com/synapse/tools/clay/); [vendor site](https://clay.com)
- **HubSpot**: [groundcontrol review](https://lowob.com/synapse/tools/hubspot/); [vendor site](https://hubspot.com)
- **Attio**: [groundcontrol review](https://lowob.com/synapse/tools/attio/); [vendor site](https://attio.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It writes emails but never sends them or loads them into a sequence. A person reviews, edits and approves each one and sends it themselves.

## Related skills

- [Research a prospect](https://lowob.com/research/ground-control/skills/research-a-prospect/): Builds a one-page account brief on a target company, with every fact dated and sourced, likely priorities, fit, and three honest opening angles.
- [Clean CRM records](https://lowob.com/research/ground-control/skills/clean-crm-records/): Finds duplicates, inconsistent fields and broken values in a CRM export and produces a change list for a person to approve. It never merges or deletes on its own.
- [Turn call notes into a CRM update](https://lowob.com/research/ground-control/skills/call-notes-to-crm-update/): Reads sales call notes or a transcript and writes the CRM update: stage, next step with a date, people, budget, timeline, risks, as a list a person approves before it's saved.

## Record

| id | lowob/cold-email-first-draft |
| --- | --- |
| job | sales-and-crm |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/cold-email-first-draft/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
