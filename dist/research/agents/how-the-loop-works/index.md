# How the agent loop works: one example task traced step by step

Source: https://lowob.com/research/agents/how-the-loop-works/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Follow one illustrative agent task through every turn of the loop: plan, call a tool, check, repeat, stop for approval. Plus the brakes on runaway loops.

**An agent works in a loop: the model reads the goal, picks one action, calls a tool, reads the result and decides again, repeating until the job is done, a limit is hit or a person must approve. This lesson follows one example task through eight steps so you can see where the model thinks, where a tool runs, and where a person steps in. The trace below is illustrative until lowob replaces it with a logged run.**

**IN SHORT:** Each trip round the loop is a turn, where the agent thinks, acts and reads the result. Taking more turns makes an agent more capable and also more expensive, so every agent needs a stopping rule and a person at the step that changes something.

*Lesson 3 of 10 in Agents 101. The short definition is on [what an agent loop is](https://lowob.com/research/what-is-an-agent-loop/); this lesson shows one in motion.*

## Key facts

| Fact | Detail |
| --- | --- |
| OpenAI's loop | The runner calls the model, gets output, and checks `max_turns`. The default is 10, and going over raises `MaxTurnsExceeded` ([OpenAI running agents](https://openai.github.io/openai-agents-python/running_agents/)) |
| Claude's loop | `query()` streams messages, and the final `ResultMessage` reports `num_turns`, `total_cost_usd` and `terminal_reason`, such as "completed" or "max_turns" ([claude-agent-sdk 0.2.200](https://pypi.org/project/claude-agent-sdk/), [SDK types](https://github.com/anthropics/claude-agent-sdk-python/blob/main/src/claude_agent_sdk/types.py)) |
| Claude's two brakes | `max_turns` and `max_budget_usd` are both options in `ClaudeAgentOptions`, and neither has a limit until you set one ([claude-agent-sdk 0.2.200](https://pypi.org/project/claude-agent-sdk/), [Claude docs](https://code.claude.com/docs/en/agent-sdk/agent-loop)) |
| Tracing | OpenAI tracing is on by default for model calls, tool calls, handoffs and guardrails ([OpenAI tracing](https://openai.github.io/openai-agents-python/tracing/)) |
| Hooks | Claude hooks are functions the application runs at fixed points in the loop, such as before and after a tool call ([Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview)) |

## The loop in one sentence

It goes think, act, check and repeat, which means the model decides what to do next, a tool does it, the result goes back to the model, and that carries on until a stop condition fires.

![The loop at its simplest. Steps: Monday 7am; Think: what next?; Act: call a tool; Check the result; Person approves; Report saved.](https://lowob.com/assets/agents/how-the-loop-works-2.svg)

Trigger → loop → approval → output.

Text version of this visual

1. Trigger: Monday 7am
2. Agent step: Think: what next?
3. Tool call: Act: call a tool
4. Agent step: Check the result
5. Person approves: Person approves
6. Output: Report saved

Three things can end a run: the job is finished, a limit is reached, or the agent reaches a step where a person has to say yes. Everything else in this lesson is detail on those three.

## The task we'll trace

The example is a weekly Search Console check, where the job is to find which pages lost clicks this week and draft fixes. You can run it on your own site, so there's no client data involved, and if you want to see actual numbers, **lowob** has a real [Search Console analysis](https://lowob.com/research/agents/analyze-search-console/) from its own export. In the course, Quillmoor's marketing team runs the same job, and Module 1 builds it three ways.

Here are the five parts in this run. There's one mid-size model for the whole trace, instructions that say "compare two weeks, find real drops, draft fixes, stop before publishing", a skill for the digest format, three tools (Search Console data, fetch page and save report), and last week's numbers and page copies as memory.

## Steps 1 to 3: plan, fetch, filter

**Step 1, think.** The model reads the goal and writes a short plan: pull data, rank the drops, inspect pages, draft fixes, stop for approval.

**Step 2, tool.** It calls Search Console for both weeks. Illustrative result: 412 pages come back, and 9 are down more than 30% in clicks.

**Step 3, think.** It decides which drops matter. Its instructions treat a drop of under 20 clicks as noise, so it discards 5 of the 9 and keeps 4. This is where the instructions pay off, because without that rule the agent would chase every wobble.

## Steps 4 and 5: the repeat, one page at a time

**Step 4, tool.** For one page, it fetches the live page and compares it with last week's saved copy from memory. Illustrative finding: the title tag has changed since then and the main heading lost the target phrase.

**Step 5, think.** It picks one cause, with evidence and a confidence level: title change, high.

Steps 4 and 5 repeat for each of the four pages, and that repeat is the loop. Each pass is one more turn, and every turn sends the conversation so far all over again, which is why long loops cost more than short ones (lesson 9 shows the arithmetic).

## Steps 6 and 7: draft, then stop for a person

**Step 6, think.** The agent drafts one short fix per page with its evidence beside it. Illustrative result: two title tags, one internal link and one "no action, watch another week". Nothing on the site changes.

**Step 7, approve.** A person reviews the four drafts and approves, edits or rejects each. The agent can't publish, because publishing changes the live site. When a task would hit a point like this and the agent isn't sure, [an escalation threshold](https://lowob.com/research/agent-task-escalation-threshold/) says when to hand over.

## Step 8: save and remember

The agent saves the report with today's date and writes this week's numbers to memory, so next week it can report only what's new. Last week's figures and a saved copy of each page it checked are the entire memory in this agent.

## The two brakes: turn limits and spend limits

A turn limit caps the number of loops and a spend limit caps the dollars, so use both.

| Setting | SDK | Default |
| --- | --- | --- |
| `max_turns` | OpenAI Agents SDK | 10; going over raises `MaxTurnsExceeded` |
| `max_turns` | Claude Agent SDK | No limit unless you set one ([Claude docs](https://code.claude.com/docs/en/agent-sdk/agent-loop)) |
| `max_budget_usd` | Claude Agent SDK | No limit unless you set one ([Claude docs](https://code.claude.com/docs/en/agent-sdk/agent-loop)) |

Instructions help too, since a sentence like "stop after the four pages and write the report" is a brake that costs nothing. Defaults change between SDK versions, so set the numbers yourself.

To pick the number, count the thinking steps on the busiest week you'd expect. The run traced here has seven of them, so it needs at least seven turns, and because it takes the pages one at a time, each extra page adds another. With seven falling pages instead of four, that's 10 turns used before the report is saved, and OpenAI's default would stop the run right there. Claude's SDK has the opposite problem, since nothing caps a run that keeps going unless you've set a limit. So for this job you'd raise the limit in one and add it in the other.

## What a trace looks like in the logs

A trace is the record of every step in a run, and each step in it is a span, which is one timed piece. In the trace above you'd see at least 14 spans, made up of seven thinking steps, six tool calls (the Search Console pull, four page fetches and the save) and one approval. Claude's final result message gives you turns, cost and the reason it stopped. OpenAI's tracing shows model calls, tool calls and guardrails in a dashboard by default, though not under Zero Data Retention.

For counting and logging them, see [how to count spans per agent run](https://lowob.com/research/how-to-count-spans-per-agent-run/) and [what to log from an AI agent](https://lowob.com/research/what-to-log-from-an-ai-agent/).

## What lowob would do

1. Paste the prompt below into any chat assistant and describe your task, and it'll sketch the loop before you build.
2. Mark each step THINK, TOOL, ASK A PERSON or DONE. If you can't find an ask-a-person step on a task that changes anything, add one.
3. Write a turn limit and a spend limit next to the plan.
4. Replace the illustrative numbers with a real run once you have one. **lowob** will do the same: the trace here stays marked illustrative until a logged run is swapped in.

```
Trace my agent run. For the task below, write each step the agent would take as:
Step N: THINK or TOOL or ASK A PERSON or DONE
What it does:
What it gets back:
Why it chose this step:
Stop after 10 steps even if not done, and say why it would stop.
Task: <describe your task>
```

Want help building your first agent? [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) engagements start from a fixed scope.

## Common questions

### How many turns does a normal task take?

It depends on the job, which is why you set a limit. The example on this page needs at least seven turns for four pages, and OpenAI's SDK stops at 10 unless you change it.

### What stops an agent looping forever?

A turn limit, a spend limit, and instructions that say when it's done.

### Is each turn a separate charge?

Each model call is billed by tokens, so more turns means more cost. You can read more on [what agents cost to run](https://lowob.com/research/agents/what-agents-cost-to-run/) and the [cost per run](https://lowob.com/research/ai-agent-cost-per-run/) page.

## Check your understanding

1. In the trace, why does the agent drop 5 of the 9 falling pages? *Answer: its instructions treat drops of under 20 clicks as noise.*
2. What happens if the turn limit is hit before the task is done? *Answer: the run stops with an error or a fallback answer (in OpenAI's SDK, `MaxTurnsExceeded`). Nothing more runs.*
3. Which step needs a person, and why? *Answer: the fix drafts, because publishing changes the live site.*

## Glossary

- **Turn:** one model call and the actions it takes.
- **Trace:** the record of every step in a run.
- **Span:** one timed step inside a trace.
- **Turn limit (`max_turns`):** the most loops allowed.
- **Spend limit (`max_budget_usd`):** the most money one run may spend.

**Next:** lesson 4, [picking agent, workflow, chatbot or skill](https://lowob.com/research/agents/agent-vs-workflow-vs-chatbot-vs-skill/).

In this series · **lowob** AGENTS · Module 0: Agents 101

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [What an AI agent is, in one page](https://lowob.com/research/agents/what-an-agent-is/) Agents 101
- [The five parts of an AI agent: model, instructions, skills, tools and memory](https://lowob.com/research/agents/the-five-parts-of-an-agent/) Agents 101
- [Agent, workflow, chatbot or skill: how to pick the right one](https://lowob.com/research/agents/agent-vs-workflow-vs-chatbot-vs-skill/) Agents 101
- [Tools and connectors: how agents use APIs and MCP](https://lowob.com/research/agents/tools-and-connectors-apis-and-mcp/) Agents 101
- [Agent memory explained: what an agent remembers, and what it should forget](https://lowob.com/research/agents/memory-explained/) Agents 101
- [Agent guardrails: permissions, approvals and what to do when it fails](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/) Agents 101
- [How to tell if an agent is working: tests and logs](https://lowob.com/research/agents/how-to-tell-if-an-agent-is-working/) Agents 101
- [What AI agents cost to run, and why](https://lowob.com/research/agents/what-agents-cost-to-run/) Agents 101
- [Your first agent build: a one-hour exercise with a template](https://lowob.com/research/agents/your-first-build-in-one-hour/) Agents 101

## Next move

Look up the turn limit and the spend limit on any agent you already run, because in Claude's SDK neither one exists until you set it. If you haven't built one yet, sketch your task with the prompt above and bring the sketch to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-the-loop-works) Starts with a free one-hour consultation.

## Sources

- [OpenAI Agents SDK: running agents](https://openai.github.io/openai-agents-python/running_agents/) and [tracing](https://openai.github.io/openai-agents-python/tracing/)
- [claude-agent-sdk on PyPI](https://pypi.org/project/claude-agent-sdk/) (version 0.2.200, fields checked December 20, 2026)
- [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- [Claude Agent SDK: how the agent loop works](https://code.claude.com/docs/en/agent-sdk/agent-loop), as read for [what an agent loop is](https://lowob.com/research/what-is-an-agent-loop/) on December 23, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How the agent loop works: one example task traced step by step. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-the-loop-works/](https://lowob.com/research/agents/how-the-loop-works/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected Claude's default limits, which are none until you set them, and added how to work out a turn limit.
- December 23, 2026: Made it clear that the traced task is an example and not a logged run, and corrected the number of tools it uses.
- December 20, 2026: First published.
