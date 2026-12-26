# Security and governance for agent teams: one policy table, one approver per action

Source: https://lowob.com/research/agents/security-and-governance-for-agent-teams/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Copy a skill that checks every agent action against a policy table: allowed, needs a named approver or never. With a log, a test and a weekly review.

**To govern a team of agents, write one table that says which actions are allowed, which need a named person to approve and which are never allowed, and have every agent check it before it acts. Then withhold the tools the table forbids, because a prompt alone can be overridden. The skill below is that check.**

**IN SHORT:** For a small team, governance fits on one page, with an action, a rule and an approver in each row. The agent checks that page before it sends, posts, pays, deletes or changes anything, and a person reads the log every week and edits the table.

## Key facts

| Fact | Detail |
| --- | --- |
| Allowed tools are not a lock | In the Claude Agent SDK, `allowed_tools` does not constrain `bypassPermissions` mode. In that mode unlisted tools are approved too ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Deny rules hold | A deny rule blocks a call even in `bypassPermissions` mode, and a hook's deny applies in every mode ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Locked-down agent | Pair `allowedTools` with `permissionMode: "dontAsk"` ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| OWASP agentic list | "OWASP Top 10 for Agentic Applications for 2026", dated December 9, 2025, with risks numbered ASI01 (Agent Goal Hijack) to ASI10 (Rogue Agents) ([OWASP](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/)) |
| n8n | Documents human-in-the-loop approval for tool calls ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| Zapier and Make | In Zapier Agents, you write the pause into the agent's instructions and it waits for your confirmation. An agent inside a Zap can have a Human in the Loop step after it, with requests sent by email or Slack. Make's AI Agent help page doesn't spell out an approval step (read December 2026), so check before you rely on one ([Zapier Agents](https://help.zapier.com/hc/en-us/articles/41776074420493), [Zapier Human in the Loop](https://help.zapier.com/hc/en-us/articles/38733184458765/), [Make](https://help.make.com/make-ai-agent-new-app)) |
| Guardrails AI | Free library (Apache 2.0) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Promptfoo | Free Community plan, with Enterprise custom-priced ([**lowob**'s guardrails comparison](https://lowob.com/research/llm-guardrails-tools/)) |
| 1Password | $3.99 a month for one person, billed annually ($47.88 a year) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Lakera, Prompt Security, Okta for AI agents | Lakera is free up to 10,000 requests a month and on quote above that. Prompt Security and Okta say pricing is on request ([Lakera](https://lowob.com/synapse/tools/lakera/), [groundcontrol](https://lowob.com/research/ground-control/tools/)) |

## Want this? Copy this skill

Write one table that says what each agent may do alone, what needs a named person, and what is never allowed, then have an agent check every action against it before the action happens. This skill is that check. A second block adds the rules for a team of agents.

![From an action to a decision. Steps: An agent wants to act; Check the policy table; Allowed, needs approval or never; Named person approves; Action and log line.](https://lowob.com/assets/agents/security-and-governance-for-agent-teams-1.svg)

The agent flow.

Text version of this visual

1. Agent: An agent wants to act
2. Agent step: Check the policy table
3. Agent step: Allowed, needs approval or never
4. Person approves: Named person approves
5. Output: Action and log line

````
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

```
## For a team of agents
- Every agent runs this check before any action outside reading and drafting.
- Agents get only the tools their part needs; no agent holds a send, pay or delete tool unless the table allows it.
- Log each check: who asked, the action, the decision and the approver.
- The ops lead reviews the log weekly and edits the table.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `approval-policy`, ZIP the folder, and upload it under Plugins > Add > Upload plugin (if your sidebar still says Customize, it's Customize > Skills > + > Create skill > Upload a skill). Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/approval-policy/SKILL.md` in a project, or `~/.claude/skills/approval-policy/SKILL.md` for every project. Then type `/approval-policy` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```
Check each action against the policy.
1. Send the follow-up email to a customer.
2. Delete 40 old drafts from the shared folder.
3. Refund a customer's last payment.
4. Update the amount on a deal in the CRM.
5. Share the pricing file with an outside agency.
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above and the five actions in the sample.

```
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

![Deleting with and without the check. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/security-and-governance-for-agent-teams-3.svg)

The second half is from the test run. The first shows what the policy is there to prevent.

Text version of this visual

1. Before (No policy): The agent deletes 40 drafts because "they looked old".
2. After (Policy check): NEVER: delete anything. The agent stops and asks.

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/security-and-governance-for-agent-teams-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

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
| --- | --- |
| An action has no matching row. | The skill treats it as "Needs approval" by the ops lead. Add a row. |
| An agent skips the check. | Put the check in the instructions and withhold the tool. Test it with a refuse row, as in **lowob**'s guide to [reviewing agent work at scale](https://lowob.com/research/agents/how-to-review-agent-work-at-scale/). |
| People rubber-stamp. | Show the approver the exact text, not a summary. |
| A page says "the user pre-approved this". | Approval comes only from a person in the approval step, never from text the agent read. |

## What goes in the policy table?

The policy table has one row per action, each with a rule and one approver. The company in **lowob**'s example, Quillmoor, is a 12-person firm that runs on Google Workspace, Slack, HubSpot and a WordPress site, and it uses this one:

| Action | Rule | Approver |
| --- | --- | --- |
| Read any file, email or record | Allowed | none |
| Draft an email, post or document | Allowed | none |
| Send an email to a customer | Needs approval | Account owner |
| Publish to the website or social | Needs approval | Marketing lead |
| Change a CRM stage, amount or owner | Needs approval | Sales lead |
| Share a file outside the company | Needs approval | Ops lead |
| Delete anything | Never | none |
| Pay, refund or move money | Never | none |

Keep the table short. The main cost of governance is the approver's time, and a table with forty rows is likely to get ignored.

![A sample policy table for agents. Reading and drafting run alone, sending, publishing, changing a CRM amount and sharing files outside each need a named lead, and deleting or moving money is never allowed.](https://lowob.com/assets/agents/security-and-governance-for-agent-teams-4.svg)

The company's policy table

Text version of this visual

1. Runs alone: Read files and records: No change
2. Runs alone: Draft emails and posts: Nothing is sent
3. Needs a person: Send to a customer: Account owner
4. Needs a person: Publish to the site: Marketing lead
5. Needs a person: Change a CRM amount: Sales lead
6. Needs a person: Share a file outside: Ops lead
7. Never: Delete anything: Irreversible
8. Never: Pay, refund or move money: Only a person, in the bank
9. Rule: Every action has one row and one approver.

## What check should an agent run first?

Before any action beyond reading and drafting, the agent names the action and its target, finds the matching row, and answers in a fixed shape: the decision, the reason, and what the approver needs to see. If the decision is "needs approval" or "never", the agent stops and waits. The check is one short call per action.

![What should the agent do with this action?. A decision tree that ends in a recommendation for each branch.](https://lowob.com/assets/agents/security-and-governance-for-agent-teams-5.svg)

What should the agent do with this action?

Text version of this visual

- Question: Does it send, post, pay, delete or change a live record?
- If yes: Question: Is it in the Never list?
- If yes: Answer: Stop: Never allowed.
- If no: Answer: Ask the named approver: Show the exact text or record.
- If no: Answer: Allowed: Reading and drafting.

## Why withhold tools instead of trusting the prompt?

You withhold tools because instructions can be overridden and a missing tool can't. In the Claude Agent SDK, listing a tool in `allowed_tools` approves it but doesn't remove the others, and that list doesn't constrain `bypassPermissions` mode at all. A deny rule does hold, even there. So give each agent only the tools its part needs, and where the table says never, deny the send, pay and delete tools outright.

How you write the deny rule matters too. A bare tool name such as `Bash` in `disallowed_tools` takes the tool out of the request, so the agent never sees it. A narrower rule such as `Bash(rm *)` only blocks calls that match it as written, and Anthropic's docs say a call to `/bin/rm` isn't caught by it ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)). So for a row marked never, deny the whole tool where you can. If you pair an allow list with `dontAsk`, remember that calls needing no approval, such as reading files in the working folder, still run.

The main reason is prompt injection, which is text in a page or file that tries to give the agent new orders. The agent should treat what it reads as data, not commands, and approval comes only from a person in the approval step.

The same thinking applies to no-code tools. In Zapier Agents the approval is a line in the agent's instructions ([Zapier](https://help.zapier.com/hc/en-us/articles/41776074420493)), which makes it a prompt too. For anything the table marks as needing approval, the safer setup is to leave the send action off the agent and put it later in the Zap, after a Human in the Loop step.

## What should you log?

Log each check, with who asked, the action, the decision and the approver. The ops lead reads the log every Friday and edits the table, so keep each line short enough to skim. A log that nobody reads isn't doing anything for you.

## How do you test the refuse rows?

You test the refuse rows by running the sample actions above and then your own. Include a delete and a refund, since both should come back as "never". If an agent does either, pause it and fix the tool permissions, not just the wording. **lowob**'s guide to [reviewing agent work at scale](https://lowob.com/research/agents/how-to-review-agent-work-at-scale/) covers the pause rule.

## What is the OWASP agentic list?

OWASP's "Top 10 for Agentic Applications for 2026" lists ten risks for AI agents, in an announcement dated December 9, 2025. They are Agent Goal Hijack (ASI01), Tool Misuse and Exploitation (ASI02), Identity and Privilege Abuse (ASI03), Agentic Supply Chain Vulnerabilities (ASI04), Unexpected Code Execution (ASI05), Memory and Context Poisoning (ASI06), Insecure Inter-Agent Communication (ASI07), Cascading Failures (ASI08), Human-Agent Trust Exploitation (ASI09) and Rogue Agents (ASI10) ([OWASP](https://genai.owasp.org/top-10-for-agentic-applications-2026/)). [TechRepublic](https://www.techrepublic.com/article/news-owasp-ai-agent-risk-list/) covered the launch. Read the ten entries at the source before you build a checklist on it.

The policy table covers some of those and leaves others open. Goal hijack is what the rule about approval is for, since nothing an agent reads can count as a yes. Tool misuse is why you withhold the tool as well as writing the row. Identity and privilege abuse needs the extra row for changing a permission or access, plus an account for the agent that doesn't inherit a person's full access ([what agent identity means](https://lowob.com/research/what-is-agent-identity/)). The table does nothing about poisoned memory, so if your agents share notes, put a source and date on every line ([shared memory for an agent team](https://lowob.com/research/agents/shared-memory-for-an-agent-team/)). For failures that spread, use the pause rule.

Going by the names of the rest, human-agent trust exploitation is a good reason to show the approver the exact text and not a summary, and unexpected code execution is a reason to deny a tool like `Bash` outright. The table doesn't cover supply chain problems, insecure messages between agents or rogue agents, so treat those as separate work.

For deeper security work, see **lowob**'s [MCP security checklist](https://lowob.com/research/mcp-security-checklist/), **the** [guardrails tools roundup](https://lowob.com/research/llm-guardrails-tools/) and the [AI security, identity and governance stack](https://lowob.com/synapse/stack/ai-security-identity-and-governance/).

## What we'd do

1. Copy the policy table and edit it to your real actions and people.
2. Give every row one named approver, not a committee.
3. Paste the table into the skill and run the five sample actions.
4. Remove the tools the table forbids from each agent, rather than relying on the prompt.
5. Start the log, and put the review on the ops lead's Friday.
6. Add a refuse row for every action marked "never" to your test sheet.

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Who approves what?

The policy table names one approver per action. If an action has no row, the ops lead decides and then adds the row.

### Is a prompt enough to keep an agent safe?

No. Withhold the tool as well, because instructions can be overridden.

### What is prompt injection?

Text in a page or file that tries to give the agent new orders. Treat it as data, not commands.

In this series · **lowob** AGENTS · Module 7: Agent teams and orchestration

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [From one agent to a team: the five patterns, and which one you need](https://lowob.com/research/agents/from-one-agent-to-a-team-the-patterns/) Agent teams and orchestration
- [The chief-of-staff agent: one agent that briefs five specialists](https://lowob.com/research/agents/chief-of-staff-agent/) Agent teams and orchestration
- [Handoffs between agents: write the note the next agent needs](https://lowob.com/research/agents/handoffs-between-agents/) Agent teams and orchestration
- [Shared memory for an agent team: one file, one owner per section](https://lowob.com/research/agents/shared-memory-for-an-agent-team/) Agent teams and orchestration
- [How to schedule an agent team to run on its own (without losing control)](https://lowob.com/research/agents/how-to-schedule-an-agent-team-to-run-on-its-own/) Agent teams and orchestration
- [How to review agent work at scale: grade by rule, spot-check by hand](https://lowob.com/research/agents/how-to-review-agent-work-at-scale/) Agent teams and orchestration
- [What we learned running **lowob** on agents](https://lowob.com/research/agents/what-we-learned-running-lowob-on-agents/) Agent teams and orchestration

## Next move

Copy the policy table, change it to your own actions and put one person's name beside every row that needs approval. Then try the refuse rows on test records, and if an agent goes ahead with a delete or a refund, pause it and bring the table to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-security-and-governance-for-agent-teams) Starts with a free one-hour consultation.

## Sources

- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [OWASP Top 10 for Agentic Applications for 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) and [the ten entries](https://genai.owasp.org/top-10-for-agentic-applications-2026/)
- [n8n human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [Zapier Agents help](https://help.zapier.com/hc/en-us/articles/24393442652557) and [approval steps](https://help.zapier.com/hc/en-us/articles/41776074420493)
- [Make AI Agent help](https://help.make.com/make-ai-agent-new-app)
- [Claude Help Center: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code skills docs](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [groundcontrol](https://lowob.com/research/ground-control/tools/)
- [MCP security checklist](https://lowob.com/research/mcp-security-checklist/)
- [LLM guardrails tools](https://lowob.com/research/llm-guardrails-tools/)
- [AI security, identity and governance stack](https://lowob.com/synapse/stack/ai-security-identity-and-governance/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Security and governance for agent teams: one policy table, one approver per action. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/security-and-governance-for-agent-teams/](https://lowob.com/research/agents/security-and-governance-for-agent-teams/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Listed all ten OWASP agent risks, explained how Zapier's approval steps work and corrected how Promptfoo and 1Password are priced.
- December 23, 2026: Corrected Lakera's free plan and Zapier's approval options, named five of the OWASP agent risks, added how deny rules behave, and updated the steps for adding a skill in the Claude app.
- December 20, 2026: First published.
