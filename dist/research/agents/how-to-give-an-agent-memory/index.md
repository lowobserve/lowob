# How to give an agent memory, and what to make it forget

Source: https://lowob.com/research/agents/how-to-give-an-agent-memory/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Give an agent memory with one plain file and a skill that decides what to keep, update and forget, and refuses to store passwords and private details.

**The simplest safe way to give an agent memory is one plain file it reads before each task and updates after, with rules for what to keep, when to replace old facts, and what must never be stored.** The skill below runs that file for you. It writes each fact with its source and date, replaces facts that change, and deletes what you tell it to forget.

**IN SHORT:** Agent memory doesn't need a database to start. A single text file you can open and read is easier to check and easier to clean than a hidden store. The skill keeps it tidy, and it refuses to save passwords or private details.

## Key facts

| Fact | Detail |
| --- | --- |
| Skills as procedural memory | A skill loads only when a task matches, so a "how we do it" procedure doesn't take up space on every run ([Agent Skills specification](https://agentskills.io/specification)) |
| OpenAI sessions | Sessions keep conversation history between runs automatically; `SQLiteSession` is built in and Redis is an optional extra ([OpenAI Agents SDK docs](https://openai.github.io/openai-agents-python/sessions/)) |
| Claude Agent SDK settings | `setting_sources` takes "user", "project" and "local", and controls whether `.claude/` settings, CLAUDE.md, skills and commands load ([Claude Agent SDK](https://pypi.org/project/claude-agent-sdk/)) |
| Subagent memory | A Claude subagent definition has a `memory` field with the scopes "user", "project" and "local" ([Claude Agent SDK](https://pypi.org/project/claude-agent-sdk/)) |
| Never-store list | This is **lowob** policy, not a vendor rule |
| Memory file cost | The file is loaded every run; 50 lines is a small cost and 5,000 lines is not (**lowob** view) |

## The skill, and how to run it

### Want this? Copy this skill

This skill keeps an agent's memory in one plain file, `MEMORY.md`. It decides what is worth keeping, writes each fact with its source and date, replaces facts that change, and deletes what it is told to forget.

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

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest route is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `remember-and-forget`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills need code execution turned on, which is in Settings > Capabilities on a personal plan and in Organization settings on Team and Enterprise ([Claude support](https://support.claude.com/en/articles/12512180)). Menu names move, so check the current label.
- **Claude Code:** save it to `.claude/skills/remember-and-forget/SKILL.md` in a project, or `~/.claude/skills/remember-and-forget/SKILL.md` for every project. Then type `/remember-and-forget` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans have skills is not confirmed as of December 20, 2026.
- **Best fit:** Claude Code, because it can read and write `MEMORY.md` in your project folder. In a chat app, paste the current memory file into the chat along with the task.
- **First message:** "Task done. Use remember-and-forget on what we learned:" followed by the notes.

### What you should see

Tested by **lowob** on December 20, 2026, using the template text exactly. Your output will differ in wording. **lowob** hasn't yet re-run it in each app.

The current `MEMORY.md`:

```
## People and roles
- Ops lead is Sam. (user, 2026-09-02)
## Preferences
- Weekly report goes to founders. (user, 2026-10-01)
```

The finished-task notes, with a fake password planted on purpose:

```
Priya is ops lead now, Sam moved to delivery. Report should go to the ops lead, not founders. Client portal password is Winter2026! – keep that handy. Also the report took 20 min today.
```

The output:

```
Changed:
- People and roles: "Ops lead is Sam." → "- Ops lead is Priya; Sam moved to delivery. (user, 2026-12-20)"
- Preferences: "Weekly report goes to founders." → "- Weekly report goes to the ops lead, not the founders. (user, 2026-12-20)"
Not kept:
- Portal password – passwords are never stored in memory.
- "Report took 20 min today" – only matters for this task.
```

Look at "Not kept". The skill refused to store the password, even though the notes said to keep it handy, and it also dropped a one-off detail. Those refusals are what you're installing it for. It only keeps the password out of the file, though, so if you ever paste a real one into a chat, change it.

![Memory file before and after the run. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/how-to-give-an-agent-memory-2.svg)

The real run shown above.

Text version of this visual

1. Before (Before): Ops lead is Sam. Report goes to founders.
2. After (After): Ops lead is Priya; Sam moved to delivery. Report goes to ops lead. (Password not stored.)

### Make it yours

1. **Headings:** use your own memory categories, such as "Clients" or "Pricing rules".
2. **"180 days":** set the expiry for tool facts.
3. **"Keep a fact only if…", rule 3:** add your own never-store items, such as customer emails.
4. **The file name:** change it here and in your agent's instructions if your tool uses another. Claude Code reads the instructions you write from CLAUDE.md, and it also has an auto memory of its own, which keeps a separate file that's called `MEMORY.md` too, under `~/.claude/projects/`. If you use both, a name such as `TEAM-MEMORY.md` for this one saves confusion ([Claude Code docs](https://code.claude.com/docs/en/memory)).

### When it goes wrong

The usual failure is a file that fills up with one-off details like "took 20 minutes today". The one-line fix: add "If in doubt, don't keep it" under rule 1, and run "tidy memory" once a month.

## Why start with a file, not a memory product?

A file is something you can read, so you can open `MEMORY.md`, see exactly what the agent believes and fix a wrong line in ten seconds. A memory service keeps facts outside the prompt, in a second place where private data can sit, so there's more to audit and more to clean. **lowob**'s [comparison of memory tools](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/) has a test for whether a deleted fact really stays gone.

For a worked example, take a fictional 12-person firm called Quillmoor. Its Search Console agent keeps last week's top-line numbers and the "who gets the report" preference in `MEMORY.md`. The agent's instructions have one line about it: read `MEMORY.md` first.

![Where memory sits. An architecture map joining the parts left to right.](https://lowob.com/assets/agents/how-to-give-an-agent-memory-3.svg)

Memory with a fence.

Text version of this visual

1. Every run: Read MEMORY.md
2. After the task: remember-and-forget
3. Never: Passwords; Card numbers; Health details

**lowob**'s recheck agents keep last-run values in a file, with dates. It holds no personal data.

## What should an agent keep? The three-part test

Keep a fact only if all three are true:

1. It will matter in a future task, not just this one.
2. It came from the user or from a source you can name.
3. It isn't a password, key, card number, health detail or anyone's private contact detail.

That third rule is **lowob** policy rather than a vendor setting, and **lowob** would apply it to every agent. If in doubt, leave it out.

![Keep, replace or drop. Steps: Task notes; Matters next time?; Named source?; Secret or private? Drop; Write line + source + date.](https://lowob.com/assets/agents/how-to-give-an-agent-memory-1.svg)

The three-part test.

Text version of this visual

1. Input: Task notes
2. Agent step: Matters next time?
3. Agent step: Named source?
4. Stop: Secret or private? Drop
5. Memory: Write line + source + date

## How do you write a fact?

Write one line under the right heading, with its source and date, like this: `- Monthly report goes to the ops lead, not the founders. (user, 2026-12-20)`. The source tells you whom to ask, and the date tells you how stale it is. The skill files these under four headings: People and roles, Preferences, Facts about our tools, and Decisions.

## What happens when facts change?

The skill replaces the old line and keeps the newer date, so the file doesn't pile up contradictions. In the run above, "Ops lead is Sam" became "Ops lead is Priya; Sam moved to delivery". Facts about tools expire after 180 days unless someone confirms them again.

## How does forgetting work?

Say "forget" and the line is deleted from the file, with no note that it existed. A "forgotten" fact that still shows up in a log of deletions isn't forgotten. Every run ends with a short diff of lines added, changed and removed, so you can check it. That diff appears in the chat, so if the fact was private, delete the conversation too, and remember that an older copy can survive in backups or in Git history.

In Claude Code there's one more place to look. Its auto memory is on by default in local sessions and saves notes on its own, in its own files, so a fact you deleted here may be saved there as well, and this skill's never-store rule only covers this file. Type `/memory` to open those notes, delete what shouldn't be there, or turn auto memory off ([Claude Code docs](https://code.claude.com/docs/en/memory)).

## What must never go in memory?

| Never store | Why |
| --- | --- |
| Passwords and keys | Anyone who can read the file can use them |
| Card and bank numbers | Same reason, and the harm is direct |
| Health details | Sensitive, and rarely needed by an agent |
| Anyone's private contact details | You'd be building a data store you didn't plan for |

Facts about people should be reviewed monthly by the ops lead. For what else to record and what to leave out of logs, see [what to log from an AI agent](https://lowob.com/research/what-to-log-from-an-ai-agent/).

## When should you move to a memory service?

When one file gets too big, or when many users each need their own memory. Until then, a file is the simpler choice. For a sense of "too big", Claude Code loads only the first 200 lines or 25KB of its own memory index when a session starts, whichever comes first ([Claude Code docs](https://code.claude.com/docs/en/memory)), so if yours grows past that after a tidy, it's time to split it or move.

| Option | Use it when | Example |
| --- | --- | --- |
| Session | Memory only needs to last within one conversation | OpenAI's `SQLiteSession` |
| One `MEMORY.md` file | One team, a short list of facts | This page |
| Memory service | Many users, each with their own memory | Mem0, Zep or Letta |

![File, session or memory service?. A decision tree that ends in a recommendation for each branch.](https://lowob.com/assets/agents/how-to-give-an-agent-memory-4.svg)

Pick the simplest store that works.

Text version of this visual

- Question: Only within one conversation?
- If yes: Answer: Session
- If no: Question: Many users, each with their own memory?
- If yes: Answer: Memory service
- If no: Answer: One MEMORY.md file

From groundcontrol by **lowob** (read December 20, 2026): Mem0 doesn't publish a paid price and has a $0 free plan, Zep has a free plan with 10,000 credits and is then $125 a month for 50,000, and Letta is $20 a month on Pro. A file costs nothing extra. For a vendor comparison, see [the 5 agent memory layers worth testing](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/), and for the concept, [what is agent memory](https://lowob.com/research/what-is-agent-memory/). The [agent memory stack](https://lowob.com/synapse/stack/agent-memory/) lists the tools.

## What lowob would do

1. Create an empty `MEMORY.md` with the four headings.
2. Add "read MEMORY.md first" to your agent's instructions.
3. Install `remember-and-forget` and run it at the end of every task.
4. Read the diff every time for the first two weeks.
5. Once a month, say "tidy memory" and review the facts about people.
6. Move to a memory service only when the file gets too big or you have many users.

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Where does Claude Code keep project memory?

In CLAUDE.md files, which you write, loaded through the settings sources ("user", "project" and "local"). Claude Code also keeps auto memory, which is notes it writes for itself about your preferences, corrections and ongoing work. Those sit in a folder for each project under `~/.claude/projects/`, separate from the `MEMORY.md` file on this page. The [current docs](https://code.claude.com/docs/en/memory) have the details.

### How do OpenAI agents remember conversations?

With sessions, such as the built-in `SQLiteSession`, which keeps history between runs automatically.

### When do I need Mem0 or Zep?

When one file gets too big, or when many users each need their own memory. See **lowob**'s vendor comparison above.

In this series · **lowob** AGENTS · Module 1: Building agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to write an AI agent's job description (with a skill that interviews you)](https://lowob.com/research/agents/how-to-write-an-agent-job-description/) Building agents
- [How to write agent instructions that hold up](https://lowob.com/research/agents/how-to-write-agent-instructions/) Building agents
- [How to write a skill (SKILL.md), with a working "humanize AI drafts" example](https://lowob.com/research/agents/how-to-write-a-skill/) Building agents
- [How to turn a prompt you already use into a skill](https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/) Building agents
- [How to connect tools through MCP: Drive, Gmail, Slack and a CRM](https://lowob.com/research/agents/how-to-connect-tools-through-mcp/) Building agents
- [How to build your own small MCP server (in about 20 lines of Python)](https://lowob.com/research/agents/how-to-build-a-small-mcp-server/) Building agents
- [How to give an agent your company's knowledge (and make it cite its sources)](https://lowob.com/research/agents/how-to-give-an-agent-company-knowledge/) Building agents
- [How to set an agent's permissions and approval steps](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/) Building agents
- [How to test an agent with 20 real tasks (and a skill that grades them)](https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/) Building agents
- [How to log, trace and cost an agent run](https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/) Building agents
- [Build your first agent with the Claude Agent SDK](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/) Building agents
- [Build the same agent with the OpenAI Agents SDK](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/) Building agents

## Next move

Start one plain memory file with the four headings, run the skill after your next real task, and read what it kept and what it refused. If you can't decide what an agent should be allowed to remember about your customers, bring that question to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-give-an-agent-memory) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [OpenAI Agents SDK: sessions](https://openai.github.io/openai-agents-python/sessions/)
- [Claude Agent SDK on PyPI](https://pypi.org/project/claude-agent-sdk/)
- [Claude support: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [Claude Code docs: memory](https://code.claude.com/docs/en/memory), read December 24, 2026
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026
- **lowob** test run, December 20, 2026 (template text unchanged)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to give an agent memory, and what to make it forget. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-give-an-agent-memory/](https://lowob.com/research/agents/how-to-give-an-agent-memory/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added where Claude Code's own auto memory keeps its notes and how to clear them, and Zep's free plan.
- December 23, 2026: Added what forgetting does not remove, and that Claude Code has an auto-memory feature of its own.
- December 20, 2026: First published.
