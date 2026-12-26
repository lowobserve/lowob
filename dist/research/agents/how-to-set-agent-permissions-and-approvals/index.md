# How to set an agent's permissions and approval steps

Source: https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Copy an approval-policy skill, then enforce it with real permission settings in Claude, OpenAI and n8n, so risky actions wait for a person.

**Set an agent's permissions in two layers: a written policy that says which actions are allowed, need a named approver, or are never allowed, and tool settings that enforce it, so the agent can't act without the approval even if it tries.** The skill below is the first layer. The second layer is a handful of real settings in Claude's SDK, OpenAI's SDK and n8n, and they matter more.

**IN SHORT:** A rule in a prompt is only a request, while a rule in the tool settings actually locks the action. Write the policy as a three-column table, let a skill check it before each action, and then set the tools so that risky actions pause until a named person says yes.

## Key facts

| Fact | Detail |
| --- | --- |
| Claude permission modes | `default`, `acceptEdits`, `plan`, `bypassPermissions`, `dontAsk` and `auto`; `dontAsk` denies instead of prompting ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Check order in Claude | Hooks, then deny rules, ask rules, permission mode, allow rules, and finally the `canUseTool` callback ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Locked-down Claude agent | If nothing the agent does needs a person's yes, pair `allowedTools` with `permissionMode: "dontAsk"` ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Claude agent with approvals | Use `default` mode with a `canUseTool` callback. `dontAsk` never calls it, so nothing can be approved ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| The bypass trap | `allowed_tools` does not constrain `bypassPermissions`; unlisted tools are approved too ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| What always blocks | A deny rule blocks a call even in bypass mode, and a hook's deny applies in every mode ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Starting mode | From Claude Code v2.1.302, an SDK app starts in `default` mode, where a call needing approval is denied unless something approves it ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| OpenAI approvals | Set `needs_approval=True` (or a function) on a tool; the run pauses with `interruptions`, and `RunState` saves it so it can resume ([OpenAI Agents SDK: human in the loop](https://openai.github.io/openai-agents-python/human_in_the_loop/)) |
| OpenAI failure mode | Callable approval rules fail closed when the arguments are malformed ([OpenAI Agents SDK: human in the loop](https://openai.github.io/openai-agents-python/human_in_the_loop/)) |
| n8n approvals | You can require human review for specific tools, with the approval sent to Slack, n8n Chat, Discord, Telegram or other channels ([n8n docs](https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools)) |
| Cloudflare | Cloudflare Agents include durable multi-step workflows with human-in-the-loop approval ([Cloudflare Agents on GitHub](https://github.com/cloudflare/agents)) |

## The skill, and how to run it

### Want this? Copy this skill

This skill checks any action the agent is about to take against your team's approval table, before it happens: allowed, needs a named person, or never. Edit the table and you have your policy. The sections after it show how to enforce the policy in Claude, OpenAI and n8n, so it doesn't rely on the model alone.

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

**Enforce it in code, so you don't rely on the skill alone:**

- **Claude Agent SDK:** set `permission_mode="default"` and give it a `can_use_tool` callback, which is your function that asks the approver. List only safe tools in `allowed_tools`, and block the "never" tools with `disallowed_tools`. Save `"dontAsk"` for agents where nothing needs approval, because it never calls the callback.
- **OpenAI Agents SDK:** put `@function_tool(needs_approval=True)` on send, publish and change tools. The run pauses with `interruptions`, and you resume with `RunState` after a person decides.
- **n8n:** turn on human review for the specific tool, with the approval sent to Slack or n8n Chat.

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest route is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `approval-policy`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills need code execution turned on, which is in Settings > Capabilities on a personal plan and in Organization settings on Team and Enterprise ([Claude support](https://support.claude.com/en/articles/12512180)). Menu names move, so check the current label.
- **Claude Code:** save it to `.claude/skills/approval-policy/SKILL.md` in a project, or `~/.claude/skills/approval-policy/SKILL.md` for every project. Then type `/approval-policy` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans have skills is not confirmed as of December 20, 2026.
- **First message:** "Check this action: send the renewal quote to the client's finance contact."

### What you should see

Tested by **lowob** on December 20, 2026, using the template text exactly. Your output will differ in wording.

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
4. **Step 4:** keep "stop and wait", which is the guardrail.

### When it goes wrong

The usual failure is that the agent checks the policy and then acts anyway in the same turn. The fix is to enforce the policy in the tool layer, as shown below. The skill only describes the policy, and it's the permissions that make it stick.

## How do you write the policy first?

Write a table with three columns: the action, the rule (allowed, needs approval, or never) and the approver. Keep to job titles. The example in the skill has eight rows, and that is about the right size to start.

![One policy for every agent. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/how-to-set-agent-permissions-and-approvals-1.svg)

The table from the skill.

Text version of this visual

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
- Deleting and moving money are never allowed, whatever the model says, and a person does them by hand.

In **lowob**'s worked example, a fictional 12-person firm called Quillmoor adopts one approval table for all its agents. The deal agent and the publishing agent both check it.

## Layer 1: how does the skill check?

The skill names the action, finds the matching row, and replies with a decision, a reason and what the approver needs to see. If no row matches, it falls back to "needs approval". Then it stops and waits.

That's useful, but it isn't enough. A skill is just text, which the model reads and usually follows, and "usually" isn't good enough for a security setting.

## Layer 2: how do the tools enforce it?

By making the dangerous action impossible without an approval. The skill says what should happen, while the tool layer decides what can happen.

![Two layers: policy, then enforcement. Steps: Agent proposes action; Skill: check policy; Tool layer: permission check; Named person approves; Action runs; Logged.](https://lowob.com/assets/agents/how-to-set-agent-permissions-and-approvals-2.svg)

Why the skill alone isn't enough.

Text version of this visual

- Agent step: Agent proposes action
- Agent step: Skill: check policy
- Tool call: Tool layer: permission check
- Person approves: Named person approves
- Tool call: Action runs
- Data: Logged

Here's each rule in the three builders.

| Policy | Claude Agent SDK | OpenAI Agents SDK | n8n |
| --- | --- | --- | --- |
| Allowed | List it in `allowed_tools` | An ordinary function tool | A tool with no human review step |
| Needs approval | Leave it out of `allowed_tools`; use `default` mode and a `can_use_tool` callback | `needs_approval=True`; the run pauses and resumes from `RunState` | Connect the tool to a human review step (Slack, n8n Chat and others) |
| Never | `disallowed_tools`, a deny rule, or a hook that denies | Don't give the agent the tool | Don't connect the tool |

![Where the setting lives in each builder. An architecture map joining the parts left to right.](https://lowob.com/assets/agents/how-to-set-agent-permissions-and-approvals-3.svg)

Same policy, three enforcements.

Text version of this visual

- Claude Agent SDK: default mode + can_use_tool; disallowed_tools
- OpenAI Agents SDK: needs_approval; RunState resume
- n8n: Human review on tool

The Claude row for "needs approval" follows the order the SDK checks things in: hooks first, then deny rules, ask rules, the permission mode, allow rules, and finally your `can_use_tool` callback. The callback is last, so anything approved earlier never reaches it. That's why a tool that needs approval has to stay out of allowed_tools. It's also why dontAsk is wrong here: that mode refuses the call without asking anyone.

## What are the Claude Agent SDK settings?

Pick one of two setups. If any action needs a person's yes, use `permission_mode="default"` with a `can_use_tool` callback. A call that isn't already approved goes to your callback, which can message the approver and return their answer. If nothing should ever ask, use `permission_mode="dontAsk"`. Anything that would have asked is refused instead.

In both setups, some calls never need approval, such as reading files in the agent's working folder. Name the mode in your code rather than trusting the default. SDK apps start in `default` mode only from Claude Code v2.1.302, so an older version may behave differently.

For a hard block, use `disallowed_tools`. A bare name such as `"Bash"` removes the tool completely. A narrower rule such as `"Bash(rm *)"` blocks only the calls that match as written, so `/bin/rm` would still get past it. If the agent has no need for a shell, block `"Bash"` completely. A `PreToolUse` hook that returns a deny also works, in every mode.

## What are the OpenAI Agents SDK settings?

Put `needs_approval=True` on the tool, or give it a function that decides per call. When the model reaches that tool, the run pauses and reports `interruptions`. `RunState` saves the paused run, so a person can decide tomorrow and the run picks up where it stopped. If your approval function gets malformed arguments, it fails closed: it asks for approval instead of waving the call through.

## How does n8n human review work?

You choose an approval channel, connect the risky tools to a human review step, and the workflow pauses until someone approves or denies. In n8n's Tools Panel, find the Human review section, pick a channel such as Slack, n8n Chat, Discord or Telegram, then attach the tools that need sign-off. The reviewer sees which tool the agent wants and with what parameters. The approval can go to a different channel than the chat, so users can talk to the agent in n8n Chat while approvals land with a named person in Slack.

This covers tools the agent calls. A fixed step after the agent, such as a final Slack post, isn't one of them, so it needs its own approval step. The [n8n build](https://lowob.com/research/agents/build-an-agent-in-n8n/) shows where that goes.

## What do approvers need to see?

Show the exact thing that will happen: the text, the recipient and the attachment. "The agent wants to send an email" isn't enough to judge. That's why the skill's output has a "What the approver needs to see" line. An approver who can't see the details is likely to click yes to clear the queue. To work out how many agents one person can follow, see [how many agents one reviewer can supervise](https://lowob.com/research/how-many-agents-can-one-reviewer-supervise/).

Each approval costs a few minutes of someone's time. Count them every week. **lowob**'s rule is that agents draft and propose, and a person applies every change to the live site.

## What are the common mistakes?

There are four that come up.

1. **Believing `allowed_tools` limits bypass mode.** It doesn't. In `bypassPermissions` mode, unlisted tools are approved too. A deny rule or a hook deny still works, but it's simpler not to use that mode.
2. **Using `dontAsk` on an agent that needs approvals.** It refuses the call and never asks your approver. Use `default` mode with a callback.
3. **A wildcard that's too wide.** In Claude's allow rules, `mcp__crm__*` approves every tool on that server, including the ones that write. Name the safe tools one by one instead. A bare `mcp__*` is ignored.
4. **Policy only in the prompt.** The model can check the policy and act anyway. The tool settings are what stop it.

![The bypass-mode trap. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/how-to-set-agent-permissions-and-approvals-4.svg)

allowed_tools doesn't limit bypass mode.

Text version of this visual

1. Before (Looks safe): allowed_tools=["Read"], permission_mode="bypassPermissions"
2. After (Actually safe): allowed_tools=["Read"], permission_mode="dontAsk"

For a longer list of what a sales agent should never do, see [what an AI sales agent must never be allowed to do](https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/). For when to escalate, see the [agent task escalation threshold](https://lowob.com/research/agent-task-escalation-threshold/). For governance across vendors, see the [mixed-vendor pilot](https://lowob.com/research/agent-governance-mixed-vendor-pilot/) and the [AI security, identity and governance stack](https://lowob.com/synapse/stack/ai-security-identity-and-governance/).

What the tools cost, from groundcontrol by **lowob**, read December 20, 2026: the Claude Agent SDK is $0 with usage at API token rates, the OpenAI Agents SDK is free, and n8n is €20 a month billed annually (the Community Edition is free to self-host).

## What we'd do

1. Write your approval table with eight rows or fewer, using job titles.
2. Install the skill and run five real actions through it.
3. Set the tools to match: allowed list, approvals and blocks.
4. Test one "never" action and confirm the tool layer stops it, even when the skill is switched off.
5. Test one "needs approval" action. Say no, and confirm nothing was sent.
6. Set the permission mode in your code, and check it after each SDK update.
7. Count approvals weekly and adjust.

## Common questions

### Is a policy in the prompt enough?

No. Enforce it in the tool settings too, so the agent can't act without approval even if the model is persuaded otherwise.

### What does "dontAsk" mean?

In Claude's SDK it turns every would-be prompt into a refusal. It also skips your approval callback, so use it only when nothing the agent does needs a person's yes.

### Can approvals happen in Slack?

In n8n, yes. If you're building in code, your app can send the request wherever you like.

In this series · **lowob** AGENTS · Module 1: Building agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to write an AI agent's job description (with a skill that interviews you)](https://lowob.com/research/agents/how-to-write-an-agent-job-description/) Building agents
- [How to write agent instructions that hold up](https://lowob.com/research/agents/how-to-write-agent-instructions/) Building agents
- [How to write a skill (SKILL.md), with a working "humanize AI drafts" example](https://lowob.com/research/agents/how-to-write-a-skill/) Building agents
- [How to turn a prompt you already use into a skill](https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/) Building agents
- [How to connect tools through MCP: Drive, Gmail, Slack and a CRM](https://lowob.com/research/agents/how-to-connect-tools-through-mcp/) Building agents
- [How to build your own small MCP server (in about 20 lines of Python)](https://lowob.com/research/agents/how-to-build-a-small-mcp-server/) Building agents
- [How to give an agent memory, and what to make it forget](https://lowob.com/research/agents/how-to-give-an-agent-memory/) Building agents
- [How to give an agent your company's knowledge (and make it cite its sources)](https://lowob.com/research/agents/how-to-give-an-agent-company-knowledge/) Building agents
- [How to test an agent with 20 real tasks (and a skill that grades them)](https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/) Building agents
- [How to log, trace and cost an agent run](https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/) Building agents
- [Build your first agent with the Claude Agent SDK](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/) Building agents
- [Build the same agent with the OpenAI Agents SDK](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/) Building agents

## Next move

Write the eight-row table for one agent you already run, then check which rows are locked in the tool settings and which are only in the prompt. If you'd like help building it, [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) starts with a free one-hour call, then an audit from $1,000.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-set-agent-permissions-and-approva) Starts with a free one-hour consultation.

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

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to set an agent's permissions and approval steps. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added that blocking one shell command by pattern can be bypassed, and updated where to upload a skill in Claude.
- December 20, 2026: First published.
