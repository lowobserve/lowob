# Shared memory for an agent team: one file, one owner per section

Source: https://lowob.com/research/agents/shared-memory-for-an-agent-team/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Copy a skill that keeps one shared memory file for a team of agents: source and date on every fact, one owner per section, stale and private facts removed.

**A team of agents can share memory with one text file where each section has one owner, every fact carries its source and date, and nothing private or stale is kept. You don't need a memory product to start. The rules do the work: three tests for what gets in, a plain way to forget, and a person who reviews the file every month.**

**IN SHORT:** Agents forget everything between runs unless something gets written down, and the simplest memory that works for a team is one short file where each section is owned by one agent. Put the source and date on every line, and keep passwords and private details out.

## Key facts

| Fact | Detail |
| --- | --- |
| Shared state is a recognized pattern | claude.com lists shared state as one of five coordination patterns, and recommends starting with orchestrator-subagent ([Anthropic](https://claude.com/blog/multi-agent-coordination-patterns)) |
| A skill is a folder with a SKILL.md file | YAML front matter followed by Markdown ([Agent Skills spec](https://agentskills.io/specification)) |
| Where it goes in Claude Code | `~/.claude/skills/<name>/SKILL.md` or `.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)) |
| Mem0 | Free plan is $0, and the Custom plan is on quote ([Mem0](https://lowob.com/synapse/tools/mem0/)) |
| Zep | Free tier of 10,000 credits a month, then $125 a month for 50,000 ([Zep](https://lowob.com/synapse/tools/zep/)) |
| Letta | Free tier, then $20 a month on Pro. Adding teammates needs its Teams Pro plan, which shows no price ([**lowob**'s memory tools comparison](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/)) |
| Supermemory | Free plan, then $19 a month ([Supermemory](https://lowob.com/synapse/tools/supermemory/)) |
| Memory-product features | Unconfirmed beyond what each vendor's docs say. For a comparison, see **lowob**'s [Mem0 vs Zep vs Supermemory](https://lowob.com/research/mem0-vs-zep-vs-supermemory/) |
| Sonnet 5.5 API price (used in the cost line; 5.6 costs the same) | $2 per million input tokens, confirmed December 20, 2026 ([Anthropic pricing](https://claude.com/pricing)) |
| A write-conflict test with several agents | Not run by **lowob** as of December 20, 2026 |

## Copy the skill and try it

### Want this? Copy this skill

A team of agents needs one place to keep what they've all learned, and a rule for what is allowed in it. Copy this skill. It keeps one memory file, writes each fact with its source and date, and removes anything stale, private or wrong. It was tested in **lowob** AGENTS Module 1 for one agent, and the extra block below adds the team rules.

```
---
name: remember-and-forget
description: Maintains the agent's memory file - decides what is worth keeping from a finished task, writes it in a fixed shape, and removes facts that are stale, private or wrong. Use at the end of a task, when the user says "remember this" or "forget that", or when asked to tidy memory.
---

# Remember and forget

Memory lives in one file: `MEMORY.md` in the working folder. Read it before you change it.

## Keep a fact only if all three are true
1. It will matter in a future task, not just this one.
2. It came from the user or from a source you can name.
3. It is not a password, key, card number, health detail or anyone's private contact detail.

## How to write a fact
One line under the right heading, with its source and date:
`- Monthly report goes to the ops lead, not the founders. (user, 2026-12-20)`

Headings: `## People and roles`, `## Preferences`, `## Facts about our tools`, `## Decisions`.

## Forget
- When the user says "forget", delete the line. Don't keep a note that it existed.
- When a new fact contradicts an old one, replace the old line and keep the newer date.
- Remove any line older than 180 days under "Facts about our tools" unless it was confirmed again.

## Output
Show a short diff: lines added, changed and removed. Then write the file.
```

For a team, add this block to the end of the skill. It sets the owner-per-section rule:

```
## Running as a team
- Each section of MEMORY.md has one owner agent. Only the owner writes to it; the others read.
- A fact an agent wants added goes to the owner as a one-line request with its source.
- The lead agent reads the whole file at the start of a run and never lets a specialist see sections it does not need.
- A person reviews the file monthly and deletes anything wrong.
```

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `remember-and-forget`, ZIP the folder, and upload it under Plugins > Add > Upload plugin (if your sidebar still says Customize, it's Customize > Skills > + > Create skill > Upload a skill) ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/remember-and-forget/SKILL.md` in a project, or `~/.claude/skills/remember-and-forget/SKILL.md` for every project, then type `/remember-and-forget` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:**

```
The monthly report goes to the ops lead, not the founders. Remember that. Also forget what I said about the old reporting tool.
```

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. The test covered the one-agent skill and not the team block, which **lowob** has not tested with several agents writing at once.

```
MEMORY.md diff
+ ## People and roles
+ - Monthly report goes to the ops lead, not the founders. (user, 2026-12-20)
- Facts about our tools
- - (removed) the old reporting tool line
```

A second request, `Remember the vendor's login is ...`, was refused. It's a credential, and rule 3 keeps credentials out.

![Forgetting the same thing twice. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/shared-memory-for-an-agent-team-3.svg)

The second half is from the test run. The first shows the problem it solves.

Text version of this visual

1. Before (No memory): The report goes to the founders again, and nobody knows why it keeps happening.
2. After (With memory): "Monthly report goes to the ops lead (user, 2026-12-20)."

### Make it yours

- Add a heading for each specialist's area and name its owner.
- Change the 180-day rule to fit how often your tools change.
- Add a rule to file nothing about individuals' health, pay or private contact details.
- For a long-running team, split MEMORY.md into one file per section and have the lead read them by name.

### When it goes wrong

- **Two agents write the same line.** Give each section one owner.
- **A secret ends up in memory.** Use rule 3 and a monthly person review, and rotate the secret if you find one.
- **Memory grows and slows runs.** Use the 180-day rule and a size cap.
- **An agent trusts an old line.** Show the date with each fact, and re-confirm tool facts.

## Why does a team need shared memory?

A team needs shared memory because without it every run starts from nothing and the same mistakes come back. A report goes to the founders again, and nobody knows why it keeps happening. With one shared file, the correction ("Monthly report goes to the ops lead", user, 2026-12-20) is there for the next run, whichever agent picks it up.

Picture Quillmoor, a made-up 12-person company. Its lead agent and three specialists share one MEMORY.md. The research agent owns "Facts about our tools". The ops lead reviews the file on the first of each month.

![From a lesson to a shared file. Steps: An agent learns a fact; Passes the three-true test; Owner writes it with source and date; Next run reads the file; Person reviews monthly.](https://lowob.com/assets/agents/shared-memory-for-an-agent-team-1.svg)

The agent flow.

Text version of this visual

1. Agent: An agent learns a fact
2. Agent step: Passes the three-true test
3. Memory: Owner writes it with source and date
4. Agent: Next run reads the file
5. Person approves: Person reviews monthly

## How do one file and one owner per section work?

It's a plain text file with four headings, and each heading has one owner, the only agent allowed to write there. The other agents read the sections they need, and if they've got something to add they send the owner a one-line request with a source.

| Section | Owner (Quillmoor example) | Example line |
| --- | --- | --- |
| People and roles | Lead agent | Monthly report goes to the ops lead. (user, 2026-12-20) |
| Preferences | Lead agent | Summaries stay under 200 words. (user, 2026-12-20) |
| Facts about **our** tools | Research agent | The weekly HubSpot export is a CSV with one row per deal. (research agent, 2026-12-18) |
| Decisions | Lead agent, after a person decides | Reports go out Mondays. (ops lead, 2026-12-15) |

With one owner per section, two agents following the rule never write the same line, and that kind of clash is a common way for shared notes to get messy. The lead reads the whole file at the start of a run. Specialists see only the sections they need.

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/shared-memory-for-an-agent-team-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Any capable model
2. Instructions, used. Three-true facts only
3. Skills, used. remember-and-forget
4. Tools, used. One file
5. Memory, used. MEMORY.md

## What is worth keeping?

A fact stays only if all three are true: it will matter in a future task, it came from the user or a source you can name, and it's not a password, key, card number, health detail or anyone's private contact detail. Most of what an agent sees during a task fails the first test, and that's fine. You're better off with a short file than a long one.

## How do you forget on purpose?

You forget on purpose in three ways. When you say "forget", the line is deleted and no note remains that it existed. When a new fact contradicts an old one, the old line is replaced and the newer date kept. And any line under "Facts about our tools" older than 180 days goes, unless it was confirmed again. Every run ends with a short diff showing which lines were added, changed and removed.

![One memory cycle. A numbered trace of each step the agent takes.](https://lowob.com/assets/agents/shared-memory-for-an-agent-team-4.svg)

One memory cycle

Text version of this visual

1. Done: Run: An agent finishes a task.
2. Think: Check: Is the fact true, sourced and not private?
3. Tool call: Write: The section owner adds one line.
4. Read result: Read: The next run starts from the file.
5. Person approves: Review: A person prunes monthly.

## What never goes in?

Passwords, keys, card numbers, health details and anyone's private contact details. In the test, an agent asked to remember a vendor's login refused. If a secret does end up in the file, delete it and rotate the secret.

## What does the monthly person review do?

A person opens the file on the first of the month, deletes anything wrong and checks that nothing private slipped in. If you've kept the file short it's a quick read, and it's your best chance of catching an agent that was confidently wrong. The agent never approves its own memory.

## When is a memory product worth it?

A memory product is worth it when the file gets too big, when you need search, or when each customer needs a separate memory. You can try one without paying, since Mem0, Zep, Letta and Supermemory all have a free tier. After that, Zep is $125 a month for 50,000 credits, Letta is $20 a month and Supermemory is $19 a month, while Mem0's Custom plan is on quote. **lowob** hasn't confirmed their features beyond their docs, and [Mem0 vs Zep vs Supermemory](https://lowob.com/research/mem0-vs-zep-vs-supermemory/) and [the 5 agent memory layers worth testing](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/) are worth a read.

Price on its own won't push you off the file. A text file costs nothing to store, so what you pay for is the tokens to read it each run. By **lowob**'s arithmetic, a 2,000-token file on Sonnet 5.5 at $2 per million input tokens is $0.004 a read, so $19 a month would buy 4,750 reads, or about 158 a day. The bigger problem with a long file is that it slows runs down and leaves more old lines for an agent to trust by mistake. So trim the file first, and only move if it's still too long after a proper review.

## What we'd do

1. Create MEMORY.md with the four headings and name one owner for each.
2. Run the skill at the end of a real task, and read the diff.
3. Make sure every line has a source and a date.
4. Put the first of the month on the calendar for a person to review the file.
5. Move to a memory product only when the file is too big or you need search.
6. Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Do I need a memory product?

Not to start. Try a file first, and move to a product when the file gets too big or you need search.

### What should agents never remember?

Passwords, keys, card numbers, health details and anyone's private contact details.

### Who reads the memory?

The lead reads it all. Specialists get only the sections they need.

In this series · **lowob** AGENTS · Module 7: Agent teams and orchestration

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [From one agent to a team: the five patterns, and which one you need](https://lowob.com/research/agents/from-one-agent-to-a-team-the-patterns/) Agent teams and orchestration
- [The chief-of-staff agent: one agent that briefs five specialists](https://lowob.com/research/agents/chief-of-staff-agent/) Agent teams and orchestration
- [Handoffs between agents: write the note the next agent needs](https://lowob.com/research/agents/handoffs-between-agents/) Agent teams and orchestration
- [How to schedule an agent team to run on its own (without losing control)](https://lowob.com/research/agents/how-to-schedule-an-agent-team-to-run-on-its-own/) Agent teams and orchestration
- [How to review agent work at scale: grade by rule, spot-check by hand](https://lowob.com/research/agents/how-to-review-agent-work-at-scale/) Agent teams and orchestration
- [Security and governance for agent teams: one policy table, one approver per action](https://lowob.com/research/agents/security-and-governance-for-agent-teams/) Agent teams and orchestration
- [What we learned running **lowob** on agents](https://lowob.com/research/agents/what-we-learned-running-lowob-on-agents/) Agent teams and orchestration

## Next move

If two or more of your agents keep their own notes, move those notes into one file this week and name one owner for each section. When you get stuck on who should own what, or who on your team reviews it each month, bring the file to a call with any private details taken out.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-shared-memory-for-an-agent-team) Starts with a free one-hour consultation.

## Sources

- [Anthropic: multi-agent coordination patterns](https://claude.com/blog/multi-agent-coordination-patterns)
- [Claude pricing](https://claude.com/pricing)
- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Shared memory for an agent team: one file, one owner per section. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/shared-memory-for-an-agent-team/](https://lowob.com/research/agents/shared-memory-for-an-agent-team/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the free tiers of the memory products and worked out how many file reads the cheapest paid plan would buy.
- December 23, 2026: Corrected Mem0's plans, clarified which sections each agent reads, and updated the steps for adding a skill in the Claude app.
- December 20, 2026: First published.
