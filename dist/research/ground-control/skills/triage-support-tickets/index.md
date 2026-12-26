# Tag and triage support tickets

Source: https://lowob.com/research/ground-control/skills/triage-support-tickets/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Sorts a batch of support tickets by category, urgency and route, with a one-line reason for each. Free AI skill with a tested sample.

**What it does:** Reads a batch of incoming tickets and gives each one a category, urgency and route, with a one-line reason, so the right person sees the right ticket first.

groundcontrol by **lowob** BETA · Skills library · Support and community · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** The skill only proposes tags, so a person or your help desk's own rules applies them. It doesn't reply to customers.

## Where it helps most

It's a good fit for a queue that built up overnight, or a shared inbox where nobody has agreed what counts as urgent, since the rules are written down and every ticket gets a reason next to its tag. Give it your real queue names, because the route is only useful if it matches a place a ticket can go. If you want replies drafted in the same pass, [how to triage support tickets and draft replies](https://lowob.com/research/agents/support-triage-and-reply-drafts/) covers both jobs.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: triage-support-tickets
description: "Triages support tickets and messages: assigns a category (billing, bug, how-to, account access, feature request, security, other), urgency (urgent, high, normal, low) by clear rules, a route (team or queue), and a one-line reason; flags security, legal and safety issues for immediate human attention. Proposes tags only; a person or the help desk applies them. Use for help desk queues, shared inboxes and community support."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/triage-support-tickets/
---
# Tag and triage support tickets

## Rules for urgency
- **Urgent:** security or privacy issue, account takeover, payment taken in error, service down for the customer, legal threat, safety.
- **High:** can't log in, can't use a paid feature, billing error, angry repeat contact.
- **Normal:** how-to questions, bugs with a workaround.
- **Low:** feature requests, feedback, general questions.
Use the user's own rules if given.

## For each ticket
Category, urgency, route, one-line reason, and a suggested first action. Flag "needs a person now" for anything urgent. Don't reply to customers.

## Output
A table sorted by urgency, then a short count by category. "Proposed tags only; a person or the help desk rules apply them."
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Tag and triage support tickets

## Rules for urgency
- **Urgent:** security or privacy issue, account takeover, payment taken in error, service down for the customer, legal threat, safety.
- **High:** can't log in, can't use a paid feature, billing error, angry repeat contact.
- **Normal:** how-to questions, bugs with a workaround.
- **Low:** feature requests, feedback, general questions.
Use the user's own rules if given.

## For each ticket
Category, urgency, route, one-line reason, and a suggested first action. Flag "needs a person now" for anything urgent. Don't reply to customers.

## Output
A table sorted by urgency, then a short count by category. "Proposed tags only; a person or the help desk rules apply them."
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named triage-support-tickets; Claude packages it for you to add. Or make a folder named triage-support-tickets, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills need code execution turned on, which is in Settings > Capabilities on a personal plan and in Organization settings on Team and Enterprise. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/triage-support-tickets/ (for you) or .claude/skills/triage-support-tickets/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /triage-support-tickets to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Triage these tickets. Routes: Billing team, Tech support, Success, Security.

T1: "I was charged twice this month."
T2: "Got an email saying my password changed, but I didn't change it."
T3: "How do I add a teammate?"
T4: "Would be great if you had a Zapier integration."
T5: "Reports page has been blank since yesterday, refreshing doesn't help."
T6: "Third time asking: I still can't log in. Fix this."
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what the skill gave back on the six sample tickets. Your wording will vary, but you should get a table with the most urgent ticket first and a count by category under it.

Check the flags as well as the order. The rules say to mark every urgent ticket "needs a person now", and here the double charge (T1) is urgent but has no flag, while the login ticket (T6) is only high and has one. Both ended up near the top, so nothing got lost, but if your alerts run off that phrase, ask it to go back over the flags against the rules.

### Before: the sample input

Sample input

```
T1 charged twice / T2 password changed without them / T3 add a teammate? / T4 Zapier integration idea / T5 reports page blank since yesterday / T6 third time, can't log in
```

### After: the skill’s output

Skill output

```
| Ticket | Category | Urgency | Route | Reason | First action |
|---|---|---|---|---|---|
| T2 | Security | Urgent | Security | possible account takeover | needs a person now: secure the account, verify identity |
| T1 | Billing | Urgent | Billing team | payment taken in error | confirm the duplicate charge |
| T6 | Account access | High | Tech support | can't log in, third contact | needs a person now: escalate, reply personally |
| T5 | Bug | High | Tech support | paid feature unusable, no workaround | reproduce; check for an incident |
| T3 | How-to | Normal | Success | adding a teammate | send the help article |
| T4 | Feature request | Low | Success | integration request | log it |

By category: Security 1, Billing 1, Account access 1, Bug 1, How-to 1, Feature request 1.
Proposed tags only; a person or the help desk rules apply them.
```

## Make it yours

- Swap the urgency rules for your own service levels.
- Use your real routes and tag names so you can copy the output straight into your help desk.
- Run it on the overnight queue each morning, and get the urgent tickets to a person before you work through the rest.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It marks everything high. | Ask it to apply the rules strictly and name the rule behind every 'high'. |
| A security issue gets tagged as a how-to. | Add phrases that always mean security, like 'didn't change', 'not me' and 'hacked'. |
| It drafts replies. | This skill only sorts tickets. For drafts, use the [support reply skill](https://lowob.com/research/ground-control/skills/support-reply-drafts/). |

## Tools this skill uses

- **Help Scout**: [groundcontrol review](https://lowob.com/synapse/tools/help-scout/); [vendor site](https://helpscout.com)
- **Zendesk AI Agents**: [groundcontrol review](https://lowob.com/synapse/tools/zendesk-ai-agents/); [vendor site](https://zendesk.com)
- **Fin**: [groundcontrol review](https://lowob.com/synapse/tools/fin/); [vendor site](https://fin.ai)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads tickets and proposes tags. It never sends, posts, pays or deletes anything.
- Tickets hold personal details, so take out card numbers and passwords before you paste a batch into a chat.

## Related skills

- [Draft support replies from your help docs](https://lowob.com/research/ground-control/skills/support-reply-drafts/): Drafts a reply to a customer ticket using only your help docs and policies, cites the doc it used, and hands anything outside policy (refunds, exceptions, angry escalations) to a person.
- [Write a weekly community digest](https://lowob.com/research/ground-control/skills/weekly-community-digest/): Reads a week of community messages (Discord, Slack, forum) and writes a digest: top questions and whether they were answered, bugs reported, ideas, mood, and members to thank, ready for a person to review and post.
- [Write an FAQ from real customer questions](https://lowob.com/research/ground-control/skills/faq-from-real-questions/): Groups messy customer questions from email, chat or calls into a clean FAQ with short, direct answers drawn only from your own docs.

## Record

| id | lowob/triage-support-tickets |
| --- | --- |
| job | support-and-community |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/triage-support-tickets/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
