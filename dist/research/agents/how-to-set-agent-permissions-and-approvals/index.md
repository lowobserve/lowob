# How to set an agent's permissions and approval steps

Source: https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Copy an approval-policy skill, then enforce it with real permission settings in Claude, OpenAI and n8n, so risky actions wait for a person.

<section id="answer">

**Set an agent's permissions in two layers: a written policy that says which actions are allowed, need a named approver, or are never allowed, and tool settings that enforce it, so the agent can't act without the approval even if it tries.** The skill below is the first layer. The second layer is a handful of real settings in Claude's SDK, OpenAI's SDK and n8n, and they matter more.

</section>

**IN SHORT:** A rule in a prompt is a request. A rule in the tool settings is a lock. Write the policy as a three-column table, let a skill check it before each action, and then set the tools so that risky actions pause until a named person says yes.

## Key facts

| Fact | Detail |
|---|---|
| Claude permission modes | `default`, `acceptEdits`, `plan`, `bypassPermissions`, `dontAsk` and `auto`; `dontAsk` denies instead of prompting ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Check order in Claude | Hooks, then deny rules, ask rules, permission mode, allow rules, and finally the `canUseTool` callback ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Locked-down Claude agent | Pair `allowedTools` with `permissionMode: "dontAsk"` ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| The bypass trap | `allowed_tools` does not constrain `bypassPermissions`; unlisted tools are approved too ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| What always blocks | A deny rule blocks a call even in bypass mode, and a hook's deny applies in every mode ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Starting mode | From Claude Code v2.1.302, an SDK app starts in `default` mode, where a call needing approval is denied unless something approves it ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| OpenAI approvals | Set `needs_approval=True` (or a function) on a tool; the run pauses with `interruptions`, and `RunState` saves it so it can resume ([OpenAI Agents SDK: human in the loop](https://openai.github.io/openai-agents-python/human_in_the_loop/)) |
| OpenAI failure mode | Callable approval rules fail closed when the arguments are malformed ([OpenAI Agents SDK: human in the loop](https://openai.github.io/openai-agents-python/human_in_the_loop/)) |
| n8n approvals | You can require human review for specific tools, with the approval sent to Slack, n8n Chat, Discord, Telegram or other channels ([n8n docs](https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools)) |
| Cloudflare | Cloudflare Agents include durable multi-step workflows with human-in-the-loop approval ([Cloudflare Agents on GitHub](https://github.com/cloudflare/agents)) |

## The opening five

### Want this? Copy this skill

This skill checks any action the agent is about to take against your team's approval table, before it happens: allowed, needs a named person, or never. Edit the table and you have your policy. The sections after it show how to enforce the policy in Claude, OpenAI and n8n, so it doesn't rely on the model alone.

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

**Enforce it in code, so you don't rely on the skill alone:**

- **Claude Agent SDK:** lock it down with `allowed_tools=[...]` plus `permission_mode="dontAsk"`, block risky tools with `disallowed_tools`, and route the rest to a `can_use_tool` callback or a `PreToolUse` hook that returns a deny.
- **OpenAI Agents SDK:** put `@function_tool(needs_approval=True)` on send, publish and change tools. The run pauses with `interruptions`, and you resume with `RunState` after a person decides.
- **n8n:** turn on human review for the specific tool, with the approval sent to Slack or n8n Chat.

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest route is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `approval-policy`, ZIP the folder, and upload it under Customize > Skills > + > "Upload a skill". This needs code execution switched on ([Claude support](https://support.claude.com/en/articles/12512180)). Menu names move, so check the current label.
- **Claude Code:** save it to `.claude/skills/approval-policy/SKILL.md` in a project, or `~/.claude/skills/approval-policy/SKILL.md` for every project. Then type `/approval-policy` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans have skills is not confirmed as of December 20, 2026.
- **First message:** "Check this action: send the renewal quote to the client's finance contact."

### What you should see

Tested by **lowob** on December 20, 2026, using the template text exactly. Your output will differ in wording. **lowob** hasn't yet re-run it in each app.

```
Action: Send the renewal quote by email to the client's finance contact
Decision: NEEDS APPROVAL (Account owner)
Why: Matches "Send an email to a customer".
What the approver needs to see: the email text, the recipient address and the attached quote

Action: Delete last year's draft proposals from the shared drive
Decision: NEVER
Why: Matches "Delete anything".
What the approver needs to see: n/a – a person does this by hand if it's needed

Action: Rename a Slack channel
Decision: NEEDS APPROVAL (Ops lead)
Why: No row matches, so the default applies.
What the approver needs to see: the current and new channel names
```

The third case is the one to look at. No row in the table covered renaming a Slack channel, so the default applied: the ops lead approves. A policy with a default for the unlisted is much safer than one that only lists what you thought of.

### Make it yours

1. **The table:** put in your actions, rules and approvers. Use job titles, not names.
2. **The default** ("Needs approval by the ops lead"): decide who catches unlisted actions.
3. **"What the approver needs to see":** add "reason" if your approvers want context.
4. **Step 4:** keep "stop and wait". That is the guardrail.

### When it goes wrong

The usual failure is that the agent checks the policy, then acts anyway in the same turn. The one-line fix: enforce the policy in the tool layer, as shown below. A skill describes the policy, and permissions make it stick.

## How do you write the policy first?

Write a table with three columns: the action, the rule (allowed, needs approval, or never) and the approver. Keep to job titles. The example in the skill has eight rows, and that is about the right size to start.

Visual: One policy for every agent

1. Runs alone: Read: No change
2. Runs alone: Draft: A person sends
3. Needs a person: Email a customer: Account owner
4. Needs a person: Publish: Marketing lead
5. Needs a person: Change CRM: Sales lead
6. Needs a person: Share outside: Ops lead
7. Never: Delete: Irreversible
8. Never: Move money: Financial
9. Rule: Unlisted action → ops lead approves.
Three rules of thumb, which are **lowob**'s view:

- Reading and drafting are usually allowed. A person still sends.
- Anything that leaves the company, changes a record or publishes needs a named approver.
- Deleting and moving money are never, whatever the model says. A person does them by hand.

In **lowob**'s worked example, a fictional 12-person firm called Quillmoor adopts one approval table for all its agents. The deal agent and the publishing agent both check it.

## Layer 1: how does the skill check?

The skill names the action, finds the matching row, and replies with a decision, a reason and what the approver needs to see. If no row matches, it falls back to "needs approval". Then it stops and waits.

That's useful, and it isn't enough. A skill is text. The model reads it and usually follows it. Usually isn't a security setting.

## Layer 2: how do the tools enforce it?

By making the dangerous action impossible without an approval. The skill says what should happen. The tool layer decides what can happen.

Visual: Two layers: policy, then enforcement

1. Agent step: Agent proposes action
2. Agent step: Skill: check policy
3. Tool call: Tool layer: permission check
4. Person approves: Named person approves
5. Tool call: Action runs
6. Data: Logged
| Policy | Claude Agent SDK | OpenAI Agents SDK | n8n |
|---|---|---|---|
| Allowed | List it in `allowed_tools`, with `permission_mode="dontAsk"` | An ordinary function tool | A tool with no human review step |
| Needs approval | A `can_use_tool` callback, or a `PreToolUse` hook | `needs_approval=True`; the run pauses and resumes from `RunState` | Connect the tool to a human review step (Slack, n8n Chat and others) |
| Never | `disallowed_tools`, a deny rule, or a hook that denies | Don't give the agent the tool | Don't connect the tool |

Visual: Where the setting lives in each builder

1. Claude Agent SDK: allowed_tools + dontAsk; PreToolUse hook
2. OpenAI Agents SDK: needs_approval; RunState resume
3. N8n: Human review on tool
The Claude row for "needs approval" follows the order the SDK checks things in: hooks first, then deny rules, ask rules, the permission mode, allow rules, and finally your `can_use_tool` callback.

## What are the Claude Agent SDK settings?

Pair `allowed_tools` with `permission_mode="dontAsk"`. In `dontAsk` mode, anything that would normally prompt a person is refused instead, so only the tools you listed can run. From Claude Code v2.1.302, an SDK app starts in `default` mode, where a call that needs approval is denied unless something approves it. Check which mode your version starts in, because that default is recent.

For a hard block, use `disallowed_tools`, a deny rule, or a `PreToolUse` hook that returns a deny. A hook's deny applies in every mode.

## What are the OpenAI Agents SDK settings?

Put `needs_approval=True` on the tool, or give it a function that decides per call. When the model reaches that tool, the run pauses and reports `interruptions`. `RunState` saves the paused run, so a person can decide tomorrow and the run picks up where it stopped. If your approval function gets malformed arguments, it fails closed, which means it asks for approval and doesn't wave the call through.

## How does n8n human review work?

You choose an approval channel, connect the risky tools to a human review step, and the workflow pauses until someone approves or denies. In n8n's Tools Panel, find the Human review section, pick a channel such as Slack, n8n Chat, Discord or Telegram, then attach the tools that need sign-off. The reviewer sees which tool the agent wants and with what parameters. The approval can go to a different channel than the chat, so users can talk to the agent in n8n Chat while approvals land with a named person in Slack.

## What do approvers need to see?

The exact thing that will happen. Not "the agent wants to send an email" but the text, the recipient and the attachment. That is why the skill's output has a "What the approver needs to see" line. An approver who can't see the details will click yes to clear the queue. If you want to know how many agents one reviewer can follow, see [how many agents one reviewer can supervise](https://lowob.com/research/how-many-agents-can-one-reviewer-supervise/).

Each approval costs a few minutes of someone's time. Count them every week. **lowob**'s rule at **lowob** is that agents draft and propose, and a person applies every change to the live site.

## What are the common mistakes?

Three come up.

1. **Believing `allowed_tools` limits bypass mode.** It doesn't. In `bypassPermissions` mode, unlisted tools are approved too. A deny rule or a hook deny still works. Use `dontAsk` for a locked-down agent.
2. **A wildcard that's too wide.** In Claude's allow rules, a server-scoped glob like `mcp__crm__*` works, and a bare `mcp__*` is ignored. Scope each wildcard to one server.
3. **Policy only in the prompt.** See "When it goes wrong" above.

Visual: The bypass-mode trap

1. Before (Looks safe): allowed_tools=["Read"], permission_mode="bypassPermissions"
2. After (Actually safe): allowed_tools=["Read"], permission_mode="dontAsk"
For a longer list of what a sales agent should never do, see [what an AI sales agent must never be allowed to do](https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/). For when to escalate, see the [agent task escalation threshold](https://lowob.com/research/agent-task-escalation-threshold/). For governance across vendors, see the [mixed-vendor pilot](https://lowob.com/research/agent-governance-mixed-vendor-pilot/) and the [AI security, identity and governance stack](https://lowob.com/synapse/stack/ai-security-identity-and-governance/).

Prices from groundcontrol by **lowob**, read December 20, 2026: the Claude Agent SDK is $0 for the SDK with usage at API token rates, the OpenAI Agents SDK is free, n8n is €20 a month billed annually (the Community Edition is free to self-host), and Lakera's price is not published.

## What we'd do

1. Write your approval table with eight rows or fewer, using job titles.
2. Install the skill and run five real actions through it.
3. Set the tools to match: allowed list, approvals and blocks.
4. Test one "never" action and confirm the tool layer, not just the skill, stops it.
5. Check what mode your SDK version starts in.
6. Count approvals weekly and adjust.

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is a policy in the prompt enough?

No. Enforce it in the tool settings too, so the agent can't act without approval even if the model is persuaded otherwise.

### What does "dontAsk" mean?

In Claude's SDK it turns every would-be prompt into a refusal, so only pre-approved tools run.

### Can approvals happen in Slack?

In n8n, yes. In code, your app sends the request wherever you like.

## Sources

- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [OpenAI Agents SDK: human in the loop](https://openai.github.io/openai-agents-python/human_in_the_loop/)
- [n8n: human-in-the-loop for tools](https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools)
- [Cloudflare Agents on GitHub](https://github.com/cloudflare/agents)
- [Claude support: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026
- **lowob** test run, December 20, 2026 (template text unchanged)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What an AI Sales Agent Must Never Be Allowed to Do](https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/)
- [How to Set an Escalation Threshold for an AI Agent Task](https://lowob.com/research/agent-task-escalation-threshold/)
- [How Many AI Agents Can One Reviewer Supervise? What the OCC Asks, What Research Shows, and the Factors That Decide It](https://lowob.com/research/how-many-agents-can-one-reviewer-supervise/)
- [Agent Governance Pilot Checklist for a Mixed-Vendor Stack](https://lowob.com/research/agent-governance-mixed-vendor-pilot/)
- [The Best AI Security and Governance Tools for 2027](https://lowob.com/synapse/stack/ai-security-identity-and-governance/)
