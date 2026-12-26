# Agent memory explained: what an agent remembers, and what it should forget

Source: https://lowob.com/research/agents/memory-explained/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: The four kinds of agent memory in plain English, what each costs, and simple rules for what an agent should keep, update and forget.

**Agent memory is anything an agent carries from one step or run to the next: the current conversation, notes it saves, documents it can look up, and skills that hold its know-how. A model remembers nothing by itself, so each kind of memory is something you decide to provide, and each needs its own rule for what to keep and what to forget.**

**IN SHORT:** Agents forget by default, and four kinds of memory fix that: this conversation, a notes file, company documents and skills. Keep little, date everything, and never store secrets.

*Lesson 6 of 10 in Agents 101. For the definition and the vendor comparison, see [what agent memory is](https://lowob.com/research/what-is-agent-memory/) and [the five memory layers worth testing](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/).*

## Key facts

| Fact | Detail |
| --- | --- |
| Sessions | OpenAI's SDK keeps conversation history between runs automatically; `SQLiteSession` is built in and Redis is an optional extra ([OpenAI sessions](https://openai.github.io/openai-agents-python/sessions/)) |
| Project memory in Claude | `setting_sources` takes "user", "project" and "local", and controls whether `.claude/` settings, CLAUDE.md and skills load ([claude-agent-sdk 0.2.200](https://pypi.org/project/claude-agent-sdk/)) |
| Subagent memory | A Claude subagent can carry `memory` set to user, project or local ([claude-agent-sdk 0.2.200](https://pypi.org/project/claude-agent-sdk/)) |
| Skills as know-how | Skill names and descriptions (about 100 tokens each) load at startup; the body loads only when used ([Agent Skills spec](https://agentskills.io/specification)) |
| Prices (groundcontrol) | Mem0: free plan, paid price not published. Zep: free for 10,000 credits a month, then $125 a month for 50,000. Letta: $20 a month. A plain file costs nothing extra ([Mem0](https://lowob.com/synapse/tools/mem0/), [Zep](https://lowob.com/synapse/tools/zep/)) |

## Why do agents forget by default?

Because the model is stateless, which means each call starts from the text you send it and nothing else. When a run ends, whatever the agent "knew" ends with it, unless something wrote it down.

That's a feature as much as a limit, and a fresh start means yesterday's mistake can't leak into today's run. What you have to choose is which facts deserve to survive.

## The four kinds, in one table

| Kind | Example | Where it lives (Claude / OpenAI) | Forget rule |
| --- | --- | --- | --- |
| This conversation | The last 10 messages | Session / `SQLiteSession` | Clear it when the task ends |
| Notes it keeps | "Prefers emails under 100 words (user, 2026-12-20)" | CLAUDE.md or a memory file / a file or store you manage | Replace when a newer fact contradicts it |
| Company knowledge | Policy docs, past proposals | A document store it searches | Update the source document, not the agent |
| Know-how | "How we write a client recap" | A skill | Edit the skill file |

![Four kinds of agent memory. An architecture map joining the parts left to right.](https://lowob.com/assets/agents/memory-explained-1.svg)

Names the four boxes.

Text version of this visual

1. This run: Conversation (session)
2. Saved notes: MEMORY.md
3. Looked up: Company docs
4. Know-how: Skills

## Kind 1: the conversation (sessions)

A session is the history of one conversation, and it's what lets the agent follow "make it shorter" without being told what "it" is. OpenAI sessions do this automatically, and Claude's SDK has sessions too.

The rule is to keep a session as long as the task lasts and drop it afterward. A long session is also a growing bill, because it's re-sent every turn.

## Kind 2: notes it keeps (a memory file)

A memory file is a plain text file of saved facts that the agent reads at the start of a run. In Claude, CLAUDE.md files load through `setting_sources`. For most agents this is the right place to start, with one file and one fact per line.

Take Quillmoor, a made-up 12-person company. Its weekly Search Console check needs last week's numbers to report what changed, so those go in a notes file, while its inbox agent only needs session memory.

## Kind 3: company knowledge it looks up

Documents are a library the agent searches, so it isn't carrying them around as memory. The usual technique, retrieval (often called RAG), finds the relevant passages before the model answers. Quillmoor's onboarding Q&A agent would use this, pointed at its handbook. See [enterprise search for AI agents](https://lowob.com/research/enterprise-search-for-ai-agents/) for the options.

The rule here is to fix the document and leave the agent alone. If the answer is stale, the source is stale.

## Kind 4: know-how (skills)

A skill is memory for how to do something, a procedure the agent loads when a task matches. It's the only kind that holds method instead of facts, and **lowob** covered it in [lesson 2](https://lowob.com/research/agents/the-five-parts-of-an-agent/). When you edit the skill file, every later run uses the new version.

## What should it keep, and what should it forget?

Keep a fact only if it will matter in a future task, came from the user or a named source, and isn't private. Write each one on its own line with its source and date. When a new fact contradicts an old one, replace the old one, and when someone says "forget", delete it completely.

![What happens to a fact at the end of a task. Steps: Task finishes; Worth keeping?; No: drop it; Yes: write one line + source + date; About a person? Review first.](https://lowob.com/assets/agents/memory-explained-2.svg)

Keep and forget as a flow.

Text version of this visual

1. Agent step: Task finishes
2. Agent step: Worth keeping?
3. Stop: No: drop it
4. Memory: Yes: write one line + source + date
5. Person approves: About a person? Review first

Here's a messy file and its tidy version, with duplicates, a stale fact and a secret removed.

![A memory file before and after a tidy-up. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/memory-explained-3.svg)

Duplicates, stale facts and secrets removed.

Text version of this visual

1. Before (Messy): Client likes short emails. Client likes short emails. Ops lead is Sam (old). API key sk-…
2. After (Tidy): - Prefers emails under 100 words. (user, 2026-12-20) - Ops lead: Priya. (user, 2026-12-18)

A stale fact is one that was true and isn't now, like an old ops lead. Dates make staleness visible. A person should review anything about a person (roles, preferences) before it's kept long-term.

## Does memory have a cost?

Yes, because anything loaded into every call adds tokens to every call. A long memory file costs you on every turn, so keep it short and prune it. [Lesson 9](https://lowob.com/research/agents/what-agents-cost-to-run/) shows how that adds up.

How much depends on how often the agent runs. As an illustration, say the file is 2,000 tokens and a run takes 8 turns, like the trace in lesson 9. That's 16,000 extra input tokens a run, or about 3 cents at Claude Sonnet 5.5's list price of $2 per million. A weekly agent won't notice that, so the reason to prune its file is that facts go stale. An agent that runs 100 times a day would pay about $96 a month to keep re-reading the same file, and that's when it makes sense to trim it for cost.

## What must never go in memory?

Passwords, keys, card numbers, health details and private contact details. Agent memory is just text a model reads back, and text spreads into logs, prompts and outputs.

Keep logs and memory separate. Logs are for people checking what happened ([what to log from an AI agent](https://lowob.com/research/what-to-log-from-an-ai-agent/)), while memory is for the agent. **lowob**'s recheck agents keep only last-run values and the date, and no personal data goes in agent memory.

## What lowob would do

1. Start with no memory. Add a notes file only when a fact must carry over.
2. Paste the rules below into your agent's instructions.
3. Review the file monthly. Delete, merge, re-date.
4. Compare vendors later, once a single file stops being enough, using the [agent memory stack](https://lowob.com/synapse/stack/agent-memory/).

```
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

Not for a first agent, where a single file works. You can compare vendors later on the [memory layers page](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/).

### How do I make an agent forget something?

Delete it from the store it reads. The full memory skill is in [How to give an agent memory](https://lowob.com/research/agents/how-to-give-an-agent-memory/).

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

In this series · **lowob** AGENTS · Module 0: Agents 101

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [What an AI agent is, in one page](https://lowob.com/research/agents/what-an-agent-is/) Agents 101
- [The five parts of an AI agent: model, instructions, skills, tools and memory](https://lowob.com/research/agents/the-five-parts-of-an-agent/) Agents 101
- [How the agent loop works: one example task traced step by step](https://lowob.com/research/agents/how-the-loop-works/) Agents 101
- [Agent, workflow, chatbot or skill: how to pick the right one](https://lowob.com/research/agents/agent-vs-workflow-vs-chatbot-vs-skill/) Agents 101
- [Tools and connectors: how agents use APIs and MCP](https://lowob.com/research/agents/tools-and-connectors-apis-and-mcp/) Agents 101
- [Agent guardrails: permissions, approvals and what to do when it fails](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/) Agents 101
- [How to tell if an agent is working: tests and logs](https://lowob.com/research/agents/how-to-tell-if-an-agent-is-working/) Agents 101
- [What AI agents cost to run, and why](https://lowob.com/research/agents/what-agents-cost-to-run/) Agents 101
- [Your first agent build: a one-hour exercise with a template](https://lowob.com/research/agents/your-first-build-in-one-hour/) Agents 101

## Next move

Read back whatever notes your agent keeps between runs, and delete anything that's out of date, repeated or private. If you can't tell what it's keeping or where, that's a good reason to bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-memory-explained) Starts with a free one-hour consultation.

## Sources

- [OpenAI Agents SDK: sessions](https://openai.github.io/openai-agents-python/sessions/)
- [claude-agent-sdk on PyPI](https://pypi.org/project/claude-agent-sdk/) (version 0.2.200, checked December 20, 2026)
- [Agent Skills specification](https://agentskills.io/specification)
- groundcontrol by **lowob**, read December 20, 2026: [Mem0](https://lowob.com/synapse/tools/mem0/), [Zep](https://lowob.com/synapse/tools/zep/)

Checked December 20, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Agent memory explained: what an agent remembers, and what it should forget. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/memory-explained/](https://lowob.com/research/agents/memory-explained/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of what a memory file costs to re-read, and Zep's free plan.
- December 20, 2026: First published.
