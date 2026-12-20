# Draft support replies from your help docs

groundcontrol by **lowob** BETA · Skills library · Support and community · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Drafts a reply to a customer ticket using only your help docs and policies, cites the doc it used, and hands anything outside policy (refunds, exceptions, angry escalations) to a person.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** A person reviews every reply before it is sent, and approves any refund, credit or exception.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: support-reply-drafts
description: "Drafts customer support replies grounded in supplied help center articles and policies: identifies the customer's actual question, answers it from the docs with a citation, matches tone, and routes anything outside policy (refunds, credits, exceptions, legal threats, security issues) to a human with a note. Never sends, never promises refunds. Use for help desk drafting, support queues and email support."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/support-reply-drafts/
---
# Draft support replies from your help docs

## Step 1: Understand the ticket
In one line: what the customer wants, what they've tried, how they feel. Note account details only as needed.

## Step 2: Find the answer
Search the help docs and policies the user provided. Use only those. Cite the article title or section you used.

## Step 3: Decide the route
- **Answerable from docs:** draft the reply.
- **Needs a human:** refunds, credits, exceptions to policy, billing disputes, legal threats, security or privacy issues, abuse, anything the docs don't cover. Draft a holding reply if appropriate and write an internal note saying why it needs a person.

## Step 4: Draft
- Acknowledge the issue in one sentence, without over-apologizing.
- Answer or give the next step, numbered if there are steps.
- Never promise refunds, credits, timelines or fixes that the docs don't state.
- Match the customer's language and keep it short.

## Output
1. Route: answer or human.
2. Draft reply.
3. Internal note (citation, and the reason if routed to a person).
4. "Draft only. A person reviews and sends it, and approves any refund or exception."
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Draft support replies from your help docs

## Step 1: Understand the ticket
In one line: what the customer wants, what they've tried, how they feel. Note account details only as needed.

## Step 2: Find the answer
Search the help docs and policies the user provided. Use only those. Cite the article title or section you used.

## Step 3: Decide the route
- **Answerable from docs:** draft the reply.
- **Needs a human:** refunds, credits, exceptions to policy, billing disputes, legal threats, security or privacy issues, abuse, anything the docs don't cover. Draft a holding reply if appropriate and write an internal note saying why it needs a person.

## Step 4: Draft
- Acknowledge the issue in one sentence, without over-apologizing.
- Answer or give the next step, numbered if there are steps.
- Never promise refunds, credits, timelines or fixes that the docs don't state.
- Match the customer's language and keep it short.

## Output
1. Route: answer or human.
2. Draft reply.
3. Internal note (citation, and the reason if routed to a person).
4. "Draft only. A person reviews and sends it, and approves any refund or exception."
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `support-reply-drafts`; Claude packages it for you to add. Or make a folder named `support-reply-drafts`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/support-reply-drafts/` (for you) or `.claude/skills/support-reply-drafts/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/support-reply-drafts` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Draft a reply. Our policy and docs are below.

TICKET: "I signed up for the annual plan 20 days ago and honestly it's not for us. I want my money back. This is ridiculous, I can't even find how to cancel."

POLICY: Annual plans can be refunded in full within 14 days of purchase. After 14 days, customers can turn off auto-renew so they aren't charged again. Exceptions need a support manager.
HELP DOC "Cancel your plan": Settings > Billing > Manage plan > Turn off auto-renew.
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Ticket: annual plan bought 20 days ago; wants a refund; can't find how to cancel; frustrated.
Policy: full refund within 14 days; after that, turn off auto-renew; exceptions need a support manager.
Doc: Settings > Billing > Manage plan > Turn off auto-renew.
```

**After (the skill's output)**

```text
Route: human (refund requested outside the 14-day window; only a support manager can approve an exception). Holding reply drafted.

Draft reply
Hi [name],

Sorry the plan hasn't worked out, and that canceling wasn't easy to find.

Here's how to stop future charges:
1. Go to Settings > Billing.
2. Choose Manage plan.
3. Turn off auto-renew.

On the refund: I've passed your request to our support manager, who looks at refunds after the first 14 days. They'll reply to you directly.

[Your name]

Internal note
- Sources: Policy (refunds within 14 days; exceptions need a support manager); help doc "Cancel your plan".
- Purchase was 20 days ago, outside the 14-day window. Customer is frustrated and couldn't find cancellation: consider a doc or UI fix.
- No refund promised. A support manager decides.

Draft only. A person reviews and sends it, and approves any refund or exception.
```

## Make it yours

- Paste your top 20 help articles and your refund and escalation policy into the skill's project files.
- Add your tone rules and sign-off from the brand voice card (02).
- Connect your help desk (Help Scout, Zendesk, Fin) so drafts land as internal notes for an agent to send.

## When it goes wrong

| What you see | What to do |
|---|---|
| It promises a refund. | Step 4 forbids it. Route to a human. |
| It answers from general knowledge. | Only the supplied docs. If they don't cover it, route to a human and flag a doc gap. |
| Replies too long. | Cap at 120 words. |

## Tools this skill uses

- **Help Scout**: [groundcontrol entry](https://lowob.com/synapse/tools/help-scout/)
- **Zendesk AI Agents**: [groundcontrol entry](https://lowob.com/synapse/tools/zendesk-ai-agents/)
- **Fin**: [groundcontrol entry](https://lowob.com/synapse/tools/fin/)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves email and payments. Before any of that happens, a person reviews every reply before it is sent, and approves any refund, credit or exception.

## Related skills

- [Tag and triage support tickets](/research/ground-control/skills/triage-support-tickets/): Reads a batch of incoming tickets and gives each one a category, urgency and route, with a one-line reason, so the right person sees the right ticket first.
- [Write a weekly community digest](/research/ground-control/skills/weekly-community-digest/): Reads a week of community messages (Discord, Slack, forum) and writes a digest: top questions and whether they were answered, bugs reported, ideas, mood, and members to thank, ready for a person to review and post.
- [Write an FAQ from real customer questions](/research/ground-control/skills/faq-from-real-questions/): Groups messy customer questions from email, chat or calls into a clean FAQ with short, direct answers drawn only from your own docs.

## Record

| Field | Value |
|---|---|
| id | lowob/support-reply-drafts |
| job | support-and-community |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
