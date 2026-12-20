# Agent memory explained: what an agent remembers, and what it should forget

Source: https://lowob.com/research/agents/memory-explained/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: The four kinds of agent memory in plain English, what each costs, and simple rules for what an agent should keep, update and forget.

<section id="answer">

**Agent memory is anything an agent carries from one step or run to the next: the current conversation, notes it saves, documents it can look up, and skills that hold its know-how. A model remembers nothing by itself, so each kind of memory is something you decide to provide, and each needs its own rule for what to keep and what to forget.**

</section>

**IN SHORT:** Agents forget by default. Four kinds of memory fix that: this conversation, a notes file, company documents and skills. Keep little, date everything, and never store secrets.

## Key facts

| Fact | Detail |
|---|---|
| Sessions | OpenAI's SDK keeps conversation history between runs automatically; `SQLiteSession` is built in and Redis is an optional extra ([OpenAI sessions](https://openai.github.io/openai-agents-python/sessions/)) |
| Project memory in Claude | `setting_sources` takes "user", "project" and "local", and controls whether `.claude/` settings, CLAUDE.md and skills load ([claude-agent-sdk 0.2.200](https://pypi.org/project/claude-agent-sdk/)) |
| Subagent memory | A Claude subagent can carry `memory` set to user, project or local ([claude-agent-sdk 0.2.200](https://pypi.org/project/claude-agent-sdk/)) |
| Skills as know-how | Skill names and descriptions (about 100 tokens each) load at startup; the body loads only when used ([Agent Skills spec](https://agentskills.io/specification)) |
| Prices (groundcontrol) | Mem0: not published, free plan is $0. Zep: $125 a month for 50,000 credits. Letta: $20 a user a month. A plain file costs nothing extra ([Mem0](https://lowob.com/synapse/tools/mem0/), [Zep](https://lowob.com/synapse/tools/zep/)) |

## Why do agents forget by default?

Because the model is stateless. Each call starts from the text you send it and nothing else. When a run ends, whatever the agent "knew" ends with it, unless something wrote it down.

That's a feature as much as a limit. A fresh start means yesterday's mistake can't leak into today's run. So the question isn't how to give an agent a memory, it's which facts deserve to survive.

## The four kinds, in one table

| Kind | Example | Where it lives (Claude / OpenAI) | Forget rule |
|---|---|---|---|
| This conversation | The last 10 messages | Session / `SQLiteSession` | Clear it when the task ends |
| Notes it keeps | "Prefers emails under 100 words (user, 2026-12-20)" | CLAUDE.md or a memory file / a file or store you manage | Replace when a newer fact contradicts it |
| Company knowledge | Policy docs, past proposals | A document store it searches | Update the source document, not the agent |
| Know-how | "How we write a client recap" | A skill | Edit the skill file |

Visual: Four kinds of agent memory

1. This run: Conversation (session)
2. Saved notes: MEMORY.md
3. Looked up: Company docs
4. Know-how: Skills

## Kind 1: the conversation (sessions)

A session is the history of one conversation. It lets the agent follow "make it shorter" without being told what "it" is. OpenAI sessions do this automatically, and Claude's SDK has sessions too.

Rule: keep a session as long as the task lasts and drop it afterward. A long session is also a growing bill, because it's re-sent every turn.

## Kind 2: notes it keeps (a memory file)

A memory file is a plain text file of saved facts that the agent reads at the start of a run. In Claude, CLAUDE.md files load through `setting_sources`. This is the right first step for most agents: one file, one fact per line.

Quillmoor's Search Console agent (a made-up 12-person company's weekly check) needs last week's numbers to report what changed. Those go in a notes file. Its inbox agent needs session memory only.

## Kind 3: company knowledge it looks up

Documents are not memory the agent carries. They're a library it searches. The usual technique, retrieval (often called RAG), finds relevant passages before the model answers. Quillmoor's onboarding Q&A agent would use this, pointed at its handbook. See [enterprise search for AI agents](https://lowob.com/research/enterprise-search-for-ai-agents/) for the options.

Rule: fix the document, not the agent. If the answer is stale, the source is stale.

## Kind 4: know-how (skills)

A skill is memory for how to do something: a procedure the agent loads when a task matches. It's the only kind that holds method instead of facts. **lowob** covered it in lesson 2. Edit the skill file and every later run uses the new version.

## What should it keep, and what should it forget?

Keep a fact only if it will matter in a future task, came from the user or a named source, and is not private. Write each on one line with its source and date. When a new fact contradicts an old one, replace the old. When someone says "forget", delete it completely.

Visual: What happens to a fact at the end of a task

1. Agent step: Task finishes
2. Agent step: Worth keeping?
3. Stop: No: drop it
4. Memory: Yes: write one line + source + date
5. Person approves: About a person? Review first
Here's a messy file and its tidy version, with duplicates, a stale fact and a secret removed.

Visual: A memory file before and after a tidy-up

1. Before (Messy): Client likes short emails. Client likes short emails. Ops lead is Sam (old). API key sk-…
2. After (Tidy): - Prefers emails under 100 words. (user, 2026-12-20) - Ops lead: Priya. (user, 2026-12-18)
A stale fact is one that was true and isn't now, like an old ops lead. Dates make staleness visible. A person should review anything about a person (roles, preferences) before it's kept long-term.

## Does memory have a cost?

Yes. Anything loaded into every call adds tokens to every call. A long memory file taxes every turn, so keep it short and prune it. Lesson 9 shows how that adds up.

## What must never go in memory?

Passwords, keys, card numbers, health details and private contact details. Agent memory is just text a model reads back, and text spreads: into logs, into prompts, into outputs.

Keep logs and memory separate. Logs are for people checking what happened ([what to log from an AI agent](https://lowob.com/research/what-to-log-from-an-ai-agent/)). Memory is for the agent. **lowob**'s recheck agents keep only last-run values and the date, and no personal data goes in agent memory.

## What we'd do

1. Start with no memory. Add a notes file only when a fact must carry over.
2. Paste the rules below into your agent's instructions.
3. Review the file monthly. Delete, merge, re-date.
4. Compare vendors later, once a single file stops being enough, using the [agent memory stack](https://lowob.com/synapse/stack/agent-memory/).

```markdown
MEMORY RULES: add to any agent's instructions.
Keep a fact only if it will matter in a future task, came from the user or a named source, and is not a password, key, card number, health detail or private contact detail.
Write each fact on one line with its source and date.
When a new fact contradicts an old one, replace the old one.
When the user says "forget", delete it completely.
```

Want help building your first agent? [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) engagements start from a fixed scope.

## Common questions

### Does the model learn from my agent's memory?

No. Memory here is text the agent reads back in. It doesn't retrain the model.

### Should I use a memory vendor?

Not for a first agent. A single file works. Compare vendors later on the memory layers page.

### How do I make an agent forget something?

Delete it from the store it reads. The full memory skill comes in Module 1.

## Check your understanding

1. Your agent needs to know last week's figures to report what changed. Which kind of memory? *Answer: notes it keeps, in a memory file or store.*
2. Why not just keep everything? *Answer: it costs tokens on every call, goes stale, and can hold private data that should not be kept.*
3. Which kind of memory is a skill? *Answer: know-how, a procedure loaded when a task matches.*

## Glossary

- **Session:** the history of one conversation.
- **Memory file:** a text file of saved facts the agent reads.
- **Knowledge base:** documents the agent searches.
- **Retrieval (RAG):** looking up relevant passages before answering.
- **Stale fact:** a fact that was true and isn't now.

**Next:** lesson 7, [guardrails](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/).

## Sources

- [OpenAI Agents SDK: sessions](https://openai.github.io/openai-agents-python/sessions/)
- [claude-agent-sdk on PyPI](https://pypi.org/project/claude-agent-sdk/) (version 0.2.200, checked December 20, 2026)
- [Agent Skills specification](https://agentskills.io/specification)
- groundcontrol by **lowob**, read December 20, 2026: [Mem0](https://lowob.com/synapse/tools/mem0/), [Zep](https://lowob.com/synapse/tools/zep/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is Agent Memory?](https://lowob.com/research/what-is-agent-memory/)
- [Agent memory tools compared: what to try after a plain text file](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/)
- [The Best AI Agent Memory Tools for 2027](https://lowob.com/synapse/stack/agent-memory/)
- [What to log from an AI agent, and what to leave out](https://lowob.com/research/what-to-log-from-an-ai-agent/)
- [Enterprise Search for AI Agents: Glean and Alternatives Compared](https://lowob.com/research/enterprise-search-for-ai-agents/)
