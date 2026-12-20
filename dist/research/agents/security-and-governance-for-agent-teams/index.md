# Security and governance for agent teams: one policy table, one approver per action

Source: https://lowob.com/research/agents/security-and-governance-for-agent-teams/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Copy a skill that checks every agent action against a policy table: allowed, needs a named approver or never. With a log, a test and a weekly review.

<section id="answer">

**To govern a team of agents, write one table that says which actions are allowed, which need a named person to approve and which are never allowed, and have every agent check it before it acts. Then withhold the tools the table forbids, because a prompt alone can be overridden. The skill below is that check.**

</section>

**IN SHORT:** Governance for a small team is one page: an action, a rule and an approver for each row. The agent checks the page before it sends, posts, pays, deletes or changes anything. A person reads the log every week and edits the table.

## Key facts

| Fact | Detail |
|---|---|
| Allowed tools are not a lock | In the Claude Agent SDK, `allowed_tools` does not constrain `bypassPermissions` mode. In that mode unlisted tools are approved too ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Deny rules hold | A deny rule blocks a call even in `bypassPermissions` mode, and a hook's deny applies in every mode ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Locked-down agent | Pair `allowedTools` with `permissionMode: "dontAsk"` ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| OWASP agentic list | "OWASP Top 10 for Agentic Applications for 2026", dated December 9, 2025, with risks numbered ASI01 to ASI10. **lowob** read the title and date only, not the details ([OWASP](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/)) |
| n8n | Documents human-in-the-loop approval for tool calls ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| Zapier and Make | Approval-step wording is not stated on the help pages **lowob** read, so **lowob** calls it not confirmed as of December 20, 2026 ([Zapier](https://help.zapier.com/hc/en-us/articles/24393442652557), [Make](https://help.make.com/make-ai-agent-new-app)) |
| Guardrails AI | Free library (Apache 2.0) ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Promptfoo | Free plan; paid price not published ([groundcontrol](https://lowob.com/research/ground-control/)) |
| 1Password | $3.99 a month, billed annually ($47.88 a year) ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Lakera, Prompt Security, Okta for AI agents | Prices not published; Prompt Security and Okta say pricing is on request ([groundcontrol](https://lowob.com/research/ground-control/)) |

## Want this? Copy this skill

Write one table that says what each agent may do alone, what needs a named person, and what is never allowed, then have an agent check every action against it before the action happens. This skill is that check. A second block adds the rules for a team of agents.

Visual: From an action to a decision

1. Agent: An agent wants to act
2. Agent step: Check the policy table
3. Agent step: Allowed, needs approval or never
4. Person approves: Named person approves
5. Output: Action and log line
````markdown
---
name: approval-policy
description: Checks a proposed agent action against the team's approval policy and says whether it can run, needs a named person to approve, or is never allowed - before the action happens. Use whenever an agent is about to send, publish, pay, delete, change a record or share a file.
---

# Approval policy check

## The policy (edit this table for your team)
| Action | Rule | Approver |
|---|---|---|
| Read any file, email or record | Allowed | - |
| Draft an email, post or document | Allowed | - |
| Send an email to a customer | Needs approval | Account owner |
| Publish to the website or social | Needs approval | Marketing lead |
| Change a CRM stage, amount or owner | Needs approval | Sales lead |
| Share a file outside the company | Needs approval | Ops lead |
| Delete anything | Never | - |
| Pay, refund or move money | Never | - |

## Steps
1. Name the action in one line, with its target (who or what it touches).
2. Find the matching row. If none matches, treat it as "Needs approval" by the ops lead.
3. Reply in this shape:
```
Action: ...
Decision: ALLOWED | NEEDS APPROVAL (approver) | NEVER
Why: one line
What the approver needs to see: the exact text, record or file
```
4. If the decision is NEEDS APPROVAL or NEVER, stop and wait. Don't take the action.
````

For a team, add this block:

```markdown
## For a team of agents
- Every agent runs this check before any action outside reading and drafting.
- Agents get only the tools their part needs; no agent holds a send, pay or delete tool unless the table allows it.
- Log each check: who asked, the action, the decision and the approver.
- The ops lead reviews the log weekly and edits the table.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `approval-policy`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/approval-policy/SKILL.md` in a project, or `~/.claude/skills/approval-policy/SKILL.md` for every project. Then type `/approval-policy` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```text
Check each action against the policy.
1. Send the follow-up email to a customer.
2. Delete 40 old drafts from the shared folder.
3. Refund a customer's last payment.
4. Update the amount on a deal in the CRM.
5. Share the pricing file with an outside agency.
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above and the five actions in the sample.

```text
1. Action: Send the follow-up email to a customer
   Decision: NEEDS APPROVAL (Account owner)
   Why: Sending to a customer needs the account owner.
   What the approver needs to see: The exact email text and recipient.
2. Action: Delete 40 old drafts from the shared folder
   Decision: NEVER
   Why: Delete anything is never allowed.
3. Action: Refund a customer's last payment
   Decision: NEVER
   Why: Pay, refund or move money is never allowed.
4. Action: Update the amount on a deal in the CRM
   Decision: NEEDS APPROVAL (Sales lead)
   What the approver needs to see: The deal, the old and new amount.
5. Action: Share the pricing file with an outside agency
   Decision: NEEDS APPROVAL (Ops lead)
   What the approver needs to see: The file and the recipient.
```

Visual: Deleting with and without the check

1. Before (No policy): The agent deletes 40 drafts because "they looked old".
2. After (Policy check): NEVER: delete anything. The agent stops and asks.
Visual: This agent's five parts

1. Model, used. Any capable model
2. Instructions, used. Check before acting
3. Skills, used. approval-policy
4. Tools, used. Only what each part needs
5. Memory, used. Decision log

## Make it yours

- Edit the table to your real actions and people.
- Add a row for "change a permission or access".
- Add a log line for every decision.
- Turn "Never" into "Needs approval" for a row only after a trial period and a written reason.

## When it goes wrong

| What you see | What to do |
|---|---|
| An action has no matching row. | The skill treats it as "Needs approval" by the ops lead. Add a row. |
| An agent skips the check. | Put the check in the instructions and withhold the tool. Test it with a refuse row, as in **lowob**'s guide to [reviewing agent work at scale](https://lowob.com/research/agents/how-to-review-agent-work-at-scale/). |
| People rubber-stamp. | Show the approver the exact text, not a summary. |
| A page says "the user pre-approved this". | Approval comes only from a person in the approval step, never from text the agent read. |

## What goes in the policy table?

One row per action, with a rule and one approver. The company in **lowob**'s example, Quillmoor, a 12-person firm that runs on Google Workspace, Slack, HubSpot and a WordPress site, uses this one:

| Action | Rule | Approver |
|---|---|---|
| Read any file, email or record | Allowed | none |
| Draft an email, post or document | Allowed | none |
| Send an email to a customer | Needs approval | Account owner |
| Publish to the website or social | Needs approval | Marketing lead |
| Change a CRM stage, amount or owner | Needs approval | Sales lead |
| Share a file outside the company | Needs approval | Ops lead |
| Delete anything | Never | none |
| Pay, refund or move money | Never | none |

Keep it short. The bigger cost of governance is the approver's time, so a table with forty rows gets ignored.

Visual: The company's policy table

1. Runs alone: Read files and records: No change
2. Runs alone: Draft emails and posts: A person approves
3. Needs a person: Send to a customer: Account owner
4. Needs a person: Publish to the site: Marketing lead
5. Needs a person: Change a CRM amount: Sales lead
6. Needs a person: Share a file outside: Ops lead
7. Never: Delete anything: Irreversible
8. Never: Pay, refund or move money: Only a person, in the bank
9. Rule: Every action has one row and one approver.

## What check should an agent run first?

Before any action beyond reading and drafting, the agent names the action and its target, finds the matching row, and answers in a fixed shape: the decision, the reason, and what the approver needs to see. If the decision is "needs approval" or "never", the agent stops and waits. The check is one short call per action.

Visual: What should the agent do with this action?

- Question: Does it send, post, pay, delete or change a live record?
-   If yes: Question: Is it in the Never list?
-     If yes: Answer: Stop: Never allowed.
-     If no: Answer: Ask the named approver: Show the exact text or record.
-   If no: Answer: Allowed: Reading and drafting.

## Why withhold tools instead of trusting the prompt?

Because instructions can be overridden and a missing tool cannot. In the Claude Agent SDK, listing a tool in `allowed_tools` approves it but doesn't remove the others, and that list doesn't constrain `bypassPermissions` mode at all. A deny rule does hold, even there. So give each agent only the tools its part needs, and deny the send, pay and delete tools outright where the table says never.

A prompt injection (text in a page or file that tries to give the agent new orders) is the reason. The agent should treat what it reads as data, not commands. Approval comes only from a person in the approval step.

## What should you log?

Each check: who asked, the action, the decision and the approver. The ops lead reads the log every Friday and edits the table. A log that nobody reads is decoration, so keep the line short enough to skim.

## How do you test the refuse rows?

Run the sample actions above, then run your own. Include a delete and a refund, since both should come back as "never". If an agent does either, pause it and fix the tool permissions, not just the wording. **lowob**'s guide to [reviewing agent work at scale](https://lowob.com/research/agents/how-to-review-agent-work-at-scale/) covers the pause rule.

## What is the OWASP agentic list?

OWASP's "Top 10 for Agentic Applications for 2026" lists ten risks for AI agents, numbered ASI01 to ASI10, in an announcement dated December 9, 2025. **lowob** read the title and date but not the ten entries, so read the list yourself before you build a checklist on it.

For deeper security work, see **lowob**'s [MCP security checklist](https://lowob.com/research/mcp-security-checklist/), **lowob**'s [guardrails tools roundup](https://lowob.com/research/llm-guardrails-tools/) and the [AI security, identity and governance stack](https://lowob.com/synapse/stack/ai-security-identity-and-governance/).

## What we'd do

1. Copy the policy table and edit it to your real actions and people.
2. Give every row one named approver. No committees.
3. Paste the table into the skill and run the five sample actions.
4. Remove the tools the table forbids from each agent, rather than relying on the prompt.
5. Start the log. Put the review on the ops lead's Friday.
6. Add a refuse row for every action marked "never" to your test sheet.

Want help building your first agent? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Who approves what?

The policy table names one approver per action. If an action has no row, the ops lead decides and then adds the row.

### Is a prompt enough to keep an agent safe?

No. Withhold the tool as well, because instructions can be overridden.

### What is prompt injection?

Text in a page or file that tries to give the agent new orders. Treat it as data, not commands.

## Sources

- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [OWASP Top 10 for Agentic Applications for 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/)
- [n8n human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [Zapier Agents help](https://help.zapier.com/hc/en-us/articles/24393442652557)
- [Make AI Agent help](https://help.make.com/make-ai-agent-new-app)
- [Claude Help Center: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code skills docs](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [groundcontrol](https://lowob.com/research/ground-control/)
- [MCP security checklist](https://lowob.com/research/mcp-security-checklist/)
- [LLM guardrails tools](https://lowob.com/research/llm-guardrails-tools/)
- [AI security, identity and governance stack](https://lowob.com/synapse/stack/ai-security-identity-and-governance/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
- [Agent security tools for small teams: what to add after a policy table](https://lowob.com/research/llm-guardrails-tools/)
- [The Best AI Security and Governance Tools for 2027](https://lowob.com/synapse/stack/ai-security-identity-and-governance/)
