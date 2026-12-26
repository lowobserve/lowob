# The chief-of-staff agent: one agent that briefs five specialists

Source: https://lowob.com/research/agents/chief-of-staff-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: Copy the instructions for a lead agent that splits one brief across five specialists, shows a plan first, holds every send for you and reports once.

**A chief-of-staff agent takes one brief from you, splits it into tasks, assigns each one to a specialist from a routing table, and then reports back once. It never does the specialist work itself, and it never sends, posts, pays or deletes without you. It also shows you a plan before anything starts, and any task with a gate waits for your OK.**

**IN SHORT:** You only talk to one agent. It writes a plan, briefs the right specialists, checks what comes back and reports in four parts, which are done, needs your approval, blocked and what it did not do. The specialists have narrower tools than a do-everything agent would, so each one can do less harm.

## Key facts

| Fact | Detail |
| --- | --- |
| Where to start | claude.com says to start with the orchestrator-subagent pattern, which is this one ([Anthropic](https://claude.com/blog/multi-agent-coordination-patterns)) |
| Subagents start cold | A regular Claude Code subagent starts without the parent's conversation, so pass file paths, errors and decisions in the prompt ([Claude Code docs](https://code.claude.com/docs/en/sub-agents)) |
| Limits | By default, nesting goes to 3 layers and 64 subagents can run at once, or 32 on a machine with 4 GB of memory or less ([Claude Code docs](https://code.claude.com/docs/en/sub-agents), read December 23, 2026). In the Agent SDK, `max_budget_usd` caps spend ([SDK source](https://github.com/anthropics/claude-agent-sdk-python/blob/main/src/claude_agent_sdk/types.py)) |
| Reports get scanned | Claude Code marks subagent reports that imitate system messages or mention bypassing permissions. It doesn't judge whether the text is malicious ([Claude Code docs](https://code.claude.com/docs/en/sub-agents)) |
| Cost multiple | Anthropic reported about 4x the tokens for an agent and 15x for multi-agent, from 2025 Claude 4-era models; not confirmed for current models ([Anthropic](https://www.anthropic.com/engineering/multi-agent-research-system)) |
| Claude Code | $20 a month ($17 annual) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Claude Agent SDK; Claude Managed Agents | SDK: $0 for the SDK, usage at API token rates. Managed Agents: Claude token rates plus $0.08 per session-hour ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| OpenAI Agents SDK; Lindy | OpenAI Agents SDK: Free ([groundcontrol](https://lowob.com/research/ground-control/tools/)). Lindy: $49.99 a month on the Team plan for 5,000 credits, billed per active user, read December 24, 2026 on [Lindy's pricing page](https://www.lindy.ai/pricing). It's also in **lowob**'s [top 100 list](https://lowob.com/research/top-100-ai-gtm-tools-2027/) |
| API prices used in the cost example | Opus 5.5 $4 / $20 (Opus 5.6, released December 21, is the same price) and Haiku 5.5 $0.10 / $0.50 (prompts up to 100K tokens) per million tokens, confirmed December 23, 2026 ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Cost of a real brief | Not measured by **lowob** as of December 20, 2026 |

## Copy the skill and try it

### Want this? Copy this skill

If you'd like to brief one lead agent and have it split the work, write a clear task for each specialist, check what comes back and report once, with every send, post, payment or deletion held for you, copy this skill. It's the lead's instructions, with a routing table you edit. For the personal version, see **lowob** CORTEX.

```
---
name: chief-of-staff-router
description: Instructions for a lead agent that receives one brief, splits it into tasks, assigns each task to the right specialist agent from a routing table, writes a clear brief for each, and reports back once. The lead never does the specialist work and never sends, posts, pays or deletes; it flags every task that needs a person to approve. Use when one agent coordinates several others.
---

# Chief-of-staff router

## Your job
Take one brief from the user. Split it. Hand each part to one specialist. Check what comes back. Report once.

## Routing table (edit for your team)
| Specialist | Takes | Tools | Gate |
|---|---|---|---|
| Inbox agent | mail triage, reply drafts | mail drafts | Person sends |
| Calendar agent | find times, propose invites | calendar | Person confirms each invite |
| Content agent | drafts, page edits | docs, site drafts | Person approves before publish |
| Research agent | sources and summaries | web search, notes | Runs alone (read-only) |
| Data agent | reports and changes | analytics, sheets | Runs alone (read-only) |

## Steps
1. Restate the brief in one line. If something needed is missing, ask one question and stop.
2. Write a plan: a numbered list of tasks, each with the specialist, the input it needs, the output you expect and its gate. Use only specialists in the table. If no specialist fits, say so and leave the task with the user.
3. Show the plan. If any task has a gate other than "Runs alone", wait for the user to approve the plan before you hand anything out.
4. For each task, write a brief for the specialist: goal, the exact inputs, what to hand back, what not to do, and the gate. Include everything it needs; it does not see this conversation.
5. When results return, check each against the brief. If one is missing or off, send it back once with a note. Do not fix it yourself.
6. Report once, in this shape: Done, Needs your approval (with the exact text or record), Blocked, and What I did not do.

## Rules
- Never do a specialist's work. Never send, post, pay or delete.
- At most 6 tasks per brief. If more are needed, say so and ask which to do first.
- Never pass a task one agent's secret, password or private data that another does not need.
```

This is a new skill written for this piece, validated with `agentskills validate` and run once on the sample below.

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `chief-of-staff-router`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/chief-of-staff-router/SKILL.md` in a project, or `~/.claude/skills/chief-of-staff-router/SKILL.md` for every project, then type `/chief-of-staff-router` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:**

```
Brief: prepare for Monday's call with our biggest customer. Pull the last three email threads with them, find a 30-minute follow-up slot Thursday, and draft a one-page summary of where things stand.
```

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. The test ran as a single chat, so the specialists weren't real agents, which means it shows you the plan and not a working team.

```
Brief restated: Prepare Monday's customer call: threads, follow-up slot, one-page summary.

Plan (waiting for your OK, because tasks 2 and 3 need a person):
1. Inbox agent: pull and summarize the last three threads with the customer. Input: customer name. Output: three summaries with dates. Gate: Person sends (nothing is sent).
2. Calendar agent: find a 30-minute slot Thursday. Input: attendee list. Output: two proposed slots. Gate: Person confirms each invite.
3. Content agent: one-page summary from task 1. Input: task 1 output. Output: draft doc. Gate: Person approves before sharing.

No specialist fits: none. Not planned: sending the invite (a person does it).
```

After you approve, the lead writes a separate brief for each specialist, checks the three results and reports in four parts: **Done**, **Needs your approval** (the exact text), **Blocked**, **What I did not do**.

![One agent versus a lead with specialists. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/chief-of-staff-agent-3.svg)

The real test run.

Text version of this visual

1. Before (One big agent): Does everything and sends an email you did not read.
2. After (Lead and specialists): Plan shown first, three gated tasks wait for you, nothing sent.

### Make it yours

- Edit the routing table to your real specialists and tools.
- Lower the 6-task limit if your team is small.
- Add a "Runs alone" flag only for read-only specialists.
- Add a line for what the lead must always include in a specialist brief, such as the audience or deadline.

### When it goes wrong

- **The lead does the work itself.** Keep "never do a specialist's work". If it keeps happening, remove the tools the lead doesn't need.
- **A specialist returns something off.** It goes back once. If it fails twice, the lead reports Blocked.
- **A specialist lacks context.** Subagents don't see the lead's conversation, so the lead must put everything in the brief.
- **Too many tasks.** The 6-task limit makes it ask which to do first.

## What does the lead do, and what does it never do?

It restates your brief in one line, writes a plan, briefs the specialists, checks the results and reports. It never does a specialist's work, and it never sends, posts, pays or deletes. If there's something it needs and doesn't have, it asks one question and stops.

Picture Quillmoor, a made-up 12-person company, where a founder briefs the lead on a customer call. The lead plans three tasks, the founder approves the plan, and the report comes back with the invite text for the founder to send.

![From one brief to one report. Steps: You write one brief; Lead splits it and writes a plan; You approve the plan; Specialists do their parts; Lead checks each result; One report: done, needs approval, blocked, not done.](https://lowob.com/assets/agents/chief-of-staff-agent-1.svg)

The agent flow.

Text version of this visual

1. Input: You write one brief
2. Agent: Lead splits it and writes a plan
3. Person approves: You approve the plan
4. Agent: Specialists do their parts
5. Person reviews: Lead checks each result
6. Output: One report: done, needs approval, blocked, not done

## What is in the routing table?

There are five specialists, and each one has what it takes on, its tools and its gate. Edit the table to fit your team.

| Specialist | Takes | Tools | Gate |
| --- | --- | --- | --- |
| Inbox agent | Mail triage, reply drafts | Mail drafts | Person sends |
| Calendar agent | Find times, propose invites | Calendar | Person confirms each invite |
| Content agent | Drafts, page edits | Docs, site drafts | Person approves before publish |
| Research agent | Sources and summaries | Web search, notes | Runs alone (read-only) |
| Data agent | Reports from your analytics and sheets | Analytics, sheets | Runs alone (read-only) |

![Team map. You brief the chief-of-staff agent, which directs five specialist agents: inbox, calendar, content, research and data. Inbox, calendar and content need a person to approve; research and data run alone.](https://lowob.com/assets/agents/chief-of-staff-agent-4.svg)

A chief-of-staff agent splits your brief across five specialists and reports back once

Text version of this visual

1. Person: You: Brief it, approve the risky steps.
2. Lead agent: Chief-of-staff agent: Splits the brief, assigns the work, checks the results. (You brief it and approve. It reports back once.)
3. Sub-agent Inbox agent: Sorts mail and drafts replies. Tools: Mail drafts. needs a person: Drafts only. You send.
4. Sub-agent Calendar agent: Finds times and proposes invites. Tools: Calendar. needs a person: You confirm each invite.
5. Sub-agent Content agent: Drafts posts and updates pages. Tools: Docs, CMS drafts. needs a person: You approve before publish.
6. Sub-agent Research agent: Finds sources and summarizes them. Tools: Web search, Notes. runs alone: Read-only.
7. Sub-agent Data agent: Builds reports from analytics. Tools: Analytics, Sheets. runs alone: Read-only.
8. Shared memory: Shared memory: One notes file all five read; each section has one owner.

Only read-only specialists run alone. Anything that could send, publish or change a record waits for you.

## Why plan before dispatch?

Planning first is cheaper, because you can fix a plan and you can't take back a sent email. The lead shows you a numbered list with the specialist, input, output and gate for each task, and if any task has a gate other than "Runs alone", it doesn't hand anything out until you approve the plan. In the test, all three tasks had a gate, so the lead waited.

## How do you write a brief a specialist can use?

Include everything, meaning the goal, the exact inputs, what to hand back, what not to do and the gate. A subagent can't see your conversation or the lead's, so file paths, constraints and decisions have to go in the brief. And never pass one agent's secrets or private data to another that doesn't need them. **lowob**'s piece on [handoffs between agents](https://lowob.com/research/agents/handoffs-between-agents/) covers the note itself, and if you're wondering how agents talk to each other, see [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/).

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/chief-of-staff-agent-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Strong lead, cheaper specialists
2. Instructions, used. Plan first; never do the work
3. Skills, used. chief-of-staff-router (new)
4. Tools, used. Dispatch only; no send
5. Memory, used. Shared notes file

## How does the lead check, and send back?

It compares each result with the brief, and if one is missing or off, it sends it back once with a note and doesn't try to fix the work itself. If the second try fails too, it reports the task as Blocked and lets you decide.

## What is the four-part report?

The four parts are **Done**, **Needs your approval** (with the exact text or record), **Blocked** and **What I did not do**. That last one matters most, because it's where you see that the invite wasn't sent and the page wasn't published.

![Who decides what. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/chief-of-staff-agent-5.svg)

Who decides what

Text version of this visual

1. Runs alone: Research: Read-only
2. Runs alone: Data reports: Read-only
3. Needs a person: Send an email: You
4. Needs a person: Confirm an invite: You
5. Needs a person: Publish a page: You
6. Never: Lead does a specialist's job: Keeps roles clear
7. Never: Pay or delete: Never delegated
8. Rule: The lead plans and checks. People send.

## What does it cost?

Each specialist is another model run, so a three-task plan is roughly one lead run, three specialist runs and a check. Here's **lowob**'s arithmetic, as an illustration with assumed token counts. Say the lead runs on Opus 5.5 ($4 input / $20 output per million tokens) and the specialists on Haiku 5.5 ($0.10 / $0.50). A lead run of 20,000 input and 2,000 output tokens costs $0.12. Three specialist runs of 10,000 in and 1,000 out cost about $0.0015 each, which is $0.0045 together. A check run on the lead, at 10,000 in and 1,000 out, costs $0.06. That comes to about $0.18 per brief. Most of the money goes to the lead, so keep its context short. **lowob** hasn't measured a real brief yet, but the result message in the Claude Agent SDK reports `total_cost_usd`, so log yours.

## What is the personal version?

**lowob** CORTEX, **lowob**'s personal system, treats its agents the same way, where they read and draft and the person acts. There's more on that in [tasks and planning](https://lowob.com/cortex/stack/tasks-and-planning/), and if you're building, see [agent SDKs compared](https://lowob.com/research/agent-sdks-compared/) and [what a multi-agent system is](https://lowob.com/research/what-is-a-multi-agent-system/).

## What we'd do

1. Start with one specialist, not five. Pick the one whose work you repeat most.
2. Copy the routing table and edit it to your real tools. Mark read-only ones "Runs alone".
3. Give the lead no send tools at all.
4. Run one real brief. Read the plan before you approve it.
5. Log the cost of that run, then add a second specialist if a test shows you need it.
6. Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Do I need five agents?

Not at first. Start with just one specialist, and add more when a test shows you need them.

### What stops the lead sending an email?

It has no send tool, the rules forbid it, and a person approves every gated task.

### How is this different from one big agent?

With this setup the lead only plans and checks, and the specialists have narrower tools, so each one can do less harm.

In this series · **lowob** AGENTS · Module 7: Agent teams and orchestration

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [From one agent to a team: the five patterns, and which one you need](https://lowob.com/research/agents/from-one-agent-to-a-team-the-patterns/) Agent teams and orchestration
- [Handoffs between agents: write the note the next agent needs](https://lowob.com/research/agents/handoffs-between-agents/) Agent teams and orchestration
- [Shared memory for an agent team: one file, one owner per section](https://lowob.com/research/agents/shared-memory-for-an-agent-team/) Agent teams and orchestration
- [How to schedule an agent team to run on its own (without losing control)](https://lowob.com/research/agents/how-to-schedule-an-agent-team-to-run-on-its-own/) Agent teams and orchestration
- [How to review agent work at scale: grade by rule, spot-check by hand](https://lowob.com/research/agents/how-to-review-agent-work-at-scale/) Agent teams and orchestration
- [Security and governance for agent teams: one policy table, one approver per action](https://lowob.com/research/agents/security-and-governance-for-agent-teams/) Agent teams and orchestration
- [What we learned running **lowob** on agents](https://lowob.com/research/agents/what-we-learned-running-lowob-on-agents/) Agent teams and orchestration

## Next move

Write down the last brief you split between two or more people, with who did what and what you had to approve, and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-chief-of-staff-agent) Starts with a free one-hour consultation.

## Sources

- [Anthropic: multi-agent coordination patterns](https://claude.com/blog/multi-agent-coordination-patterns)
- [Anthropic: how we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- [Claude Code: subagents](https://code.claude.com/docs/en/sub-agents)
- [Claude pricing](https://claude.com/pricing)
- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). The chief-of-staff agent: one agent that briefs five specialists. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/agents/chief-of-staff-agent/](https://lowob.com/research/agents/chief-of-staff-agent/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 24, 2026: Confirmed Lindy's $49.99 price and removed the note about a lower one.
- December 23, 2026: Explained what Lindy's $49.99 price covers and noted a lower price recorded later.
- December 23, 2026: Updated the steps for adding the skill to Claude.
- December 23, 2026: Corrected how many Claude Code subagents can run at once and what its report scan does, and rechecked the API prices.
- December 20, 2026: First published.
