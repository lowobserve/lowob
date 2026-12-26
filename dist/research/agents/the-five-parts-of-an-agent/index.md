# The five parts of an AI agent: model, instructions, skills, tools and memory

Source: https://lowob.com/research/agents/the-five-parts-of-an-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Model, instructions, skills, tools and memory: what each part of an AI agent does, what goes wrong without it, and where it lives in real agent builders.

**Every AI agent is built from five parts: a model that reasons, instructions that set the job, skills that hold reusable know-how, tools that let it act, and memory that carries facts between runs. Each part fails in its own way and gets fixed in its own place, so once you've named the part you're halfway to the repair. You don't need all five on day one.**

**IN SHORT:** An agent is a model plus four things you control, which are what it's told, what it knows how to do, what it can touch and what it remembers. When an agent misbehaves, work out which of the five is at fault before you change anything.

This is lesson 2 of 10 in Agents 101, and lesson 3 traces the loop that ties these parts together.

## Key facts

| Fact | Detail |
| --- | --- |
| Skills are a separate part | A skill is a folder with a SKILL.md file. Only its name and description (about 100 tokens) load at startup; the body loads when the skill is used ([Agent Skills spec](https://agentskills.io/specification)) |
| OpenAI's agent fields | An OpenAI agent is a model configured with instructions, tools and optional handoffs, guardrails and structured output ([OpenAI Agents SDK](https://openai.github.io/openai-agents-python/agents/)) |
| Claude's agent options | The Claude Agent SDK options include `skills`, `setting_sources`, `mcp_servers`, `max_turns` and `max_budget_usd`; a subagent can also carry its own `model`, `skills` and `memory` ([claude-agent-sdk 0.2.200, checked December 20, 2026](https://pypi.org/project/claude-agent-sdk/)) |
| Memory in OpenAI | Sessions keep conversation history between runs; `SQLiteSession` is built in ([OpenAI sessions](https://openai.github.io/openai-agents-python/sessions/)) |
| Memory in Claude | `setting_sources` controls whether `.claude/` settings, CLAUDE.md and skills load ([Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview)) |
| SDK prices | Claude Agent SDK: $0 for the SDK, usage at API token rates. OpenAI Agents SDK: free. n8n: €20 a month billed annually, Community Edition free to self-host (groundcontrol by **lowob**, read December 20, 2026: [Claude Agent SDK](https://lowob.com/synapse/tools/claude-agent-sdk/), [OpenAI](https://lowob.com/synapse/tools/openai/), [n8n](https://lowob.com/synapse/tools/n8n/)) |

## Why five parts and not one prompt?

Splitting an agent into five parts gives you five places to look when something breaks, and one prompt can't do that. When everything lives in a single block of text, a wrong answer could come from a weak model, a vague rule, a missing fact or a tool that returned junk, and you can't tell which.

It also keeps cost and attention in check, because instructions are sent on every call and a skill's body is sent only when a task matches it. That difference is the whole reason skills are their own part instead of a longer instruction block.

![The five parts, all lit. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/the-five-parts-of-an-agent-1.svg)

The frame for the whole course.

Text version of this visual

1. Model, used. Reasons and decides the next step.
2. Instructions, used. The job, rules and when to stop.
3. Skills, used. Know-how loaded when a task matches.
4. Tools, used. Email, files, CRM: what it can reach.
5. Memory, used. What carries over between runs.

## Part 1: the model (and how to pick one)

The model is the language model that reads the situation and decides the next step. It's also where almost all of the running cost sits, which lesson 9 covers.

Pick the smallest model that passes your test tasks, then step up only if it fails them. **lowob** hasn't tested model rankings for this course, so it won't name a "best" one. What can be said is that if you write your instructions and skills in plain words, you can swap the model later. Run your tests again when you do, because a new model can read the same rule differently.

## Part 2: instructions, the job description in text

Instructions are the always-on brief: the job in one sentence, a few rules, and when to stop. Claude's SDK calls this `system_prompt` and OpenAI's calls it `instructions`.

Keep them short, because they go out on every turn and you pay for each extra paragraph again and again. A good place to start is one sentence for the job, three rules, and one line on when to stop and hand over to a person. The approval step lives here too: the instructions say when to stop, and the tool settings make that stop enforceable.

## Part 3: skills, know-how loaded on demand

A skill is a folder holding a SKILL.md file, plus optional scripts and reference files. Think of it as a procedure the agent can pick up when a task matches, such as "how we write a client recap" or "how we read a price page".

Because only the name and description load up front, an agent can carry many skills without crowding out its job. That means the long style guide goes in a skill, and the one-line rule that always applies goes in the instructions. Treat skills like installed software, so use ones you trust and read them first.

## Part 4: tools, what it can reach and change

Tools are the named functions an agent can call, such as "search email", "create draft" or "fetch page", and they're the only way it touches anything outside the conversation.

Mark each tool as read or can-change. Read-only is the safer place to start, but it isn't harmless, because a tool that only reads can still show the agent private data or bring in a page or email with instructions hidden in it. So give each agent only the read tools its job needs. Anything that sends, edits or deletes needs a person in the loop, and the permission setting on the tool is what enforces it. Lesson 5 covers how tools connect. If you want to see how the wiring is done in code, there's [what an agent framework is](https://lowob.com/research/what-is-an-agent-framework/), and for the connector side see [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/).

## Part 5: memory, what it keeps and what it drops

By default an agent starts every run blank, and memory is whatever you deliberately carry across, whether that's a notes file, a saved session or a set of documents it can look up.

Many good agents don't need any. Add memory only when a fact has to survive from one run to the next, like last week's numbers. [What agent memory is](https://lowob.com/research/what-is-agent-memory/) goes deeper, and lesson 6 gives the keep-and-forget rules.

## Where each part lives in Claude, OpenAI and n8n

The five parts map onto real settings in each builder. The Claude and OpenAI names below were checked against the installed Python packages (Claude Agent SDK 0.2.200, OpenAI Agents SDK 0.28.0) on December 20, 2026. That check doesn't cover the n8n column. [n8n's page on its AI Agent node](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/) confirms that it takes a chat model and at least one tool sub-node, so compare the other n8n names with what you see in the editor.

| Part | Claude Agent SDK | OpenAI Agents SDK | n8n |
| --- | --- | --- | --- |
| Model | `model=` | `Agent(model=)` | Chat Model sub-node |
| Instructions | `system_prompt` | `instructions` | System Message |
| Skills | `skills=` and `.claude/skills/` | Skills in a shell or sandbox, through the OpenAI API | No native SKILL.md support confirmed as of December 20, 2026 |
| Tools | Built-in tools plus `mcp_servers` | `tools`, `mcp_servers` | Tool sub-nodes, MCP Client Tool |
| Memory | CLAUDE.md loaded through `setting_sources`, plus sessions | `SQLiteSession` | A memory sub-node (exact name not confirmed) |

Setting names move, and the Claude `skills` option is recent, so recheck this table before you copy a line of code from it. [Agent SDKs compared](https://lowob.com/research/agent-sdks-compared/) tracks the differences.

![Where the five parts sit around the loop. An architecture map joining the parts left to right.](https://lowob.com/assets/agents/the-five-parts-of-an-agent-3.svg)

Shows which parts cost tokens every call.

Text version of this visual

1. Always loaded: Model; Instructions
2. Loaded on demand: Skills
3. Outside the model: Tools; Memory store
4. Link 1: Instructions to Skills, loads when matched
5. Link 2: Model to Tools, calls

## Which part do I fix when an agent goes wrong?

Match the symptom to the part, and change one thing at a time.

| Symptom | Likely part | First fix |
| --- | --- | --- |
| States a wrong fact | Tools or memory | Check the source it read, or the stale note |
| Ignores a rule | Instructions | Make the rule specific and testable |
| Forgets something from last run | Memory | Save that fact, with a date |
| Does a step badly | Skill or model | Tighten the skill; try a bigger model only if the skill is clear |
| Did something it shouldn't | Tools | Remove write access or add an approval |

![Which part do I fix?. A decision tree that ends in a recommendation for each branch.](https://lowob.com/assets/agents/the-five-parts-of-an-agent-4.svg)

A symptom-to-fix map.

Text version of this visual

- Question: Wrong facts?
- If yes: Answer: Tools or memory: It read the wrong source, or stale memory.
- If no: Question: Ignores a rule?
- If yes: Answer: Instructions: Make the rule specific and testable.
- If no: Answer: Skill or model: Weak steps, or a model too small for the job.

## What lowob would do

1. Copy the card below into a doc and fill it in before you build anything.
2. Start with three parts: model, instructions and one skill. Add tools when the job needs to reach an app, and memory when a fact must carry over.
3. Mark every tool read or can-change, and name who approves each change.
4. Write a loop limit on the card: the most steps or spend before it stops.
5. Test, then swap one part at a time and test again.

Quillmoor, **lowob**'s made-up 12-person company, builds its first agent (lesson 10) with just a model, instructions and one skill called `meeting-notes-to-actions`. It adds tools later, and memory after that.

![Quillmoor's first agent uses only three parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/the-five-parts-of-an-agent-2.svg)

You don't need all five on day one.

Text version of this visual

1. Model, used. A mid-size model.
2. Instructions, used. Turn notes into actions.
3. Skills, used. meeting-notes-to-actions
4. Tools, not used
5. Memory, not used

```
FIVE-PART CARD: fill this in before you build anything.
Agent name:
Model: (which one, and why that size)
Instructions: (the job in one sentence + 3 rules + when to stop)
Skills: (which know-how it loads, by name)
Tools: (each app, and read-only or can-change)
Memory: (what it keeps between runs, and what it must forget)
Loop limit: (most steps or spend before it stops)
Person approves: (which step)
```

**lowob** writes a card like this before every internal agent. The price recheck agent uses one tool (fetch a page), one skill (price-reading rules) and no memory except last week's prices.

Want help building your first agent? [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) engagements start from a fixed scope.

## Common questions

### What is the difference between instructions and a skill?

Instructions are always loaded and define the job, while a skill is loaded only when a task matches it. That's how an agent can carry many skills without crowding out the job.

### Does every agent need memory?

No. Many good agents start fresh every run. Add memory only when a fact must carry over.

### Can I swap the model later?

Yes, as long as the instructions and skills are written plainly, but test again after swapping.

## Check your understanding

1. Your agent keeps forgetting the client's name between Monday and Tuesday runs. Which part do you fix? *Answer: memory.*
2. Why keep a long style guide in a skill and not in the instructions? Answer: instructions load on every call, but a skill's body loads only when it's needed, so it saves tokens and attention.
3. Which part decides what the agent is allowed to change? *Answer: tools, through the permissions on each one and whether it can read or write.*

## Glossary

- **Model:** the language model that reasons.
- **Instructions (system prompt):** the always-on brief.
- **Skill:** a folder with a SKILL.md, loaded on demand.
- **Tool:** a function or app the agent can call.
- **Memory:** facts kept between runs.
- **Context window:** how much text the model can consider at once.

**Next:** lesson 3, [how the loop works](https://lowob.com/research/agents/how-the-loop-works/). Where to go next on the stack: [model providers](https://lowob.com/synapse/stack/model-providers/).

In this series · **lowob** AGENTS · Module 0: Agents 101

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [What an AI agent is, in one page](https://lowob.com/research/agents/what-an-agent-is/) Agents 101
- [How the agent loop works: one example task traced step by step](https://lowob.com/research/agents/how-the-loop-works/) Agents 101
- [Agent, workflow, chatbot or skill: how to pick the right one](https://lowob.com/research/agents/agent-vs-workflow-vs-chatbot-vs-skill/) Agents 101
- [Tools and connectors: how agents use APIs and MCP](https://lowob.com/research/agents/tools-and-connectors-apis-and-mcp/) Agents 101
- [Agent memory explained: what an agent remembers, and what it should forget](https://lowob.com/research/agents/memory-explained/) Agents 101
- [Agent guardrails: permissions, approvals and what to do when it fails](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/) Agents 101
- [How to tell if an agent is working: tests and logs](https://lowob.com/research/agents/how-to-tell-if-an-agent-is-working/) Agents 101
- [What AI agents cost to run, and why](https://lowob.com/research/agents/what-agents-cost-to-run/) Agents 101
- [Your first agent build: a one-hour exercise with a template](https://lowob.com/research/agents/your-first-build-in-one-hour/) Agents 101

## Next move

Think of the last time an agent got something wrong for you, and use the symptom table to name the part that caused it. Fix only that part and test again, and if it still goes wrong, fill in the card and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-the-five-parts-of-an-agent) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [OpenAI Agents SDK: agents](https://openai.github.io/openai-agents-python/agents/) and [sessions](https://openai.github.io/openai-agents-python/sessions/)
- [claude-agent-sdk on PyPI](https://pypi.org/project/claude-agent-sdk/) and [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- [openai-agents on PyPI](https://pypi.org/project/openai-agents/)
- [n8n: AI Agent node](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/), read December 23, 2026
- groundcontrol by **lowob**, tool pages read December 20, 2026: [Claude Agent SDK](https://lowob.com/synapse/tools/claude-agent-sdk/), [OpenAI](https://lowob.com/synapse/tools/openai/), [n8n](https://lowob.com/synapse/tools/n8n/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). The five parts of an AI agent: model, instructions, skills, tools and memory. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/the-five-parts-of-an-agent/](https://lowob.com/research/agents/the-five-parts-of-an-agent/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected the advice on read-only tools, which can still expose private data, and said which names in the table were checked.
- December 20, 2026: First published.
