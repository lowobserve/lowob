# How the agent loop works: one real task traced step by step

Source: https://lowob.com/research/agents/how-the-loop-works/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Follow one real agent task through every turn of the loop: plan, call a tool, check, repeat, stop for approval. Plus the brakes on runaway loops.

<section id="answer">

**An agent works in a loop: the model reads the goal, picks one action, calls a tool, reads the result and decides again, repeating until the job is done, a limit is hit or a person must approve. This lesson follows one real kind of task through eight steps so you can see where the model thinks, where a tool runs, and where a person steps in. The trace below is illustrative until **lowob** replaces it with a logged run.**

</section>

**IN SHORT:** Each trip round the loop is a turn: think, act, read the result. Agents get more capable by taking more turns, and more expensive for the same reason, so every agent needs a stopping rule and a person at the step that changes something.

## Key facts

| Fact | Detail |
|---|---|
| OpenAI's loop | The runner calls the model, gets output, and checks `max_turns`. The default is 10, and going over raises `MaxTurnsExceeded` ([OpenAI running agents](https://openai.github.io/openai-agents-python/running_agents/)) |
| Claude's loop | `query()` streams messages, and the final `ResultMessage` reports `num_turns`, `total_cost_usd` and `terminal_reason`, such as "completed" or "max_turns" ([claude-agent-sdk 0.2.200](https://pypi.org/project/claude-agent-sdk/)) |
| Claude's two brakes | `max_turns` and `max_budget_usd` are both options in `ClaudeAgentOptions` ([claude-agent-sdk 0.2.200](https://pypi.org/project/claude-agent-sdk/)) |
| Tracing | OpenAI tracing is on by default for model calls, tool calls, handoffs and guardrails ([OpenAI tracing](https://openai.github.io/openai-agents-python/tracing/)) |
| Hooks | Claude hooks are functions the application runs at fixed points in the loop, such as before and after a tool call ([Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview)) |

## The loop in one sentence

Think, act, check, repeat. The model decides what to do next, a tool does it, the result goes back to the model, and the cycle continues until a stop condition fires.

Visual: The loop at its simplest

1. Trigger: Monday 7am
2. Agent step: Think: what next?
3. Tool call: Act: call a tool
4. Agent step: Check the result
5. Person approves: Person approves
6. Output: Report saved
Three things can end a run: the job is finished, a limit is reached, or the agent reaches a step where a person has to say yes. Everything else in this lesson is detail on those three.

## The task we'll trace

**lowob**'s example is a weekly Search Console check: find which pages lost clicks this week and draft fixes. It's the review run on its own site, so no client data is involved. In the course, Quillmoor's marketing team runs the same job, and Module 1 builds it three ways.

The five parts, in this run: one mid-size model for the whole trace; instructions that say "compare two weeks, find real drops, draft fixes, stop before publishing"; a skill for the digest format; two tools (Search Console data and fetch page); and last week's numbers as memory.

## Steps 1 to 3: plan, fetch, filter

**Step 1, think.** The model reads the goal and writes a short plan: pull data, rank the drops, inspect pages, draft fixes, stop for approval.

**Step 2, tool.** It calls Search Console for both weeks. Illustrative result: 412 pages come back, and 9 are down more than 30% in clicks.

**Step 3, think.** It decides which drops matter. Its instructions treat a drop of under 20 clicks as noise, so it discards 5 of the 9 and keeps 4. This is where instructions earn their keep: without that rule, the agent would chase every wobble.

## Steps 4 and 5: the repeat, one page at a time

**Step 4, tool.** For one page, it fetches the live page and compares it with last week's saved copy from memory. Illustrative finding: the title tag changed on December 12 and the main heading lost the target phrase.

**Step 5, think.** It picks one cause, with evidence and a confidence level: title change, high.

Steps 4 and 5 repeat for each of the four pages. That repeat is the loop. Each pass is one more turn, and each turn re-sends the conversation so far, which is why long loops cost more than short ones (lesson 9 shows the arithmetic).

## Steps 6 and 7: draft, then stop for a person

**Step 6, think.** The agent drafts one short fix per page with its evidence beside it. Illustrative result: two title tags, one internal link and one "no action, watch another week". Nothing on the site changes.

**Step 7, approve.** A person reviews the four drafts and approves, edits or rejects each. The agent can't publish, because publishing changes the live site. When a task would hit a point like this and the agent isn't sure, [an escalation threshold](https://lowob.com/research/agent-task-escalation-threshold/) says when to hand over.

## Step 8: save and remember

The agent saves the report with today's date and writes this week's numbers to memory, so next week it can report only what is new. That's the entire memory in this agent: last week's figures.

## The two brakes: turn limits and spend limits

A turn limit caps the number of loops. A spend limit caps the dollars. Use both.

| Setting | SDK | Default |
|---|---|---|
| `max_turns` | OpenAI Agents SDK | 10; going over raises `MaxTurnsExceeded` |
| `max_turns` | Claude Agent SDK | An option you set; a default isn't confirmed in **lowob**'s sources |
| `max_budget_usd` | Claude Agent SDK | An option you set; a default isn't confirmed in **lowob**'s sources |

Instructions help too. A sentence like "stop after the four pages and write the report" is a brake that costs nothing. Defaults change between SDK versions, so set the numbers yourself.

## What a trace looks like in the logs

A trace is the record of every step in a run, and each step is a span, one timed piece of it. In the trace above you'd see eight spans: three thinking, two tool calls repeated four times, and one approval. Claude's final result message gives you turns, cost and the reason it stopped. OpenAI's tracing shows model calls, tool calls and guardrails in a dashboard by default, though not under Zero Data Retention.

For counting and logging them, see [how to count spans per agent run](https://lowob.com/research/how-to-count-spans-per-agent-run/) and [what to log from an AI agent](https://lowob.com/research/what-to-log-from-an-ai-agent/).

## What we'd do

1. Paste the prompt below into any chat assistant and describe your task. It sketches the loop before you build.
2. Mark each step THINK, TOOL, ASK A PERSON or DONE. If you can't find an ask-a-person step on a task that changes anything, add one.
3. Write a turn limit and a spend limit next to the plan.
4. Replace the illustrative numbers with a real run once you have one. **lowob** will do the same: the trace here stays marked illustrative until a logged run is swapped in.

```markdown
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

It depends on the job, which is why you set a limit. OpenAI's SDK defaults to 10 turns.

### What stops an agent looping forever?

A turn limit, a spend limit, and instructions that say when it's done.

### Is each turn a separate charge?

Each model call is billed by tokens, so more turns means more cost. See [what agents cost to run](https://lowob.com/research/agents/what-agents-cost-to-run/) and the [cost per run](https://lowob.com/research/ai-agent-cost-per-run/) page.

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

## Sources

- [OpenAI Agents SDK: running agents](https://openai.github.io/openai-agents-python/running_agents/) and [tracing](https://openai.github.io/openai-agents-python/tracing/)
- [claude-agent-sdk on PyPI](https://pypi.org/project/claude-agent-sdk/) (version 0.2.200, fields checked December 20, 2026)
- [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is an Agent Loop?](https://lowob.com/research/what-is-an-agent-loop/)
- [How to Count Spans, Model Calls and Scores per Agent Run Before You Buy Observability](https://lowob.com/research/how-to-count-spans-per-agent-run/)
- [What to log from an AI agent, and what to leave out](https://lowob.com/research/what-to-log-from-an-ai-agent/)
- [How to Set an Escalation Threshold for an AI Agent Task](https://lowob.com/research/agent-task-escalation-threshold/)
- [How to Track the Cost of Each AI Agent Run](https://lowob.com/research/ai-agent-cost-per-run/)
