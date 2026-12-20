# Agent SDKs for small teams: what to pick when one developer builds

Source: https://lowob.com/research/agent-sdks-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-11-29
Updated: 2026-12-20
Function: Strategy

> Summary: Pick an agent SDK by what keeps a small team in control: approval step, spend cap, tracing. Prices as written, plus a 20-task test. Upgrades our SDK guide.

<section id="answer">

**For a small team, pick an agent SDK by what keeps you in control (a documented approval step, a spend cap and a way to review runs) before features, because most SDKs are free and the real cost is the model and your time. As of December 20, 2026, the Claude Agent SDK is the only one on **lowob**'s list whose approval step and spend cap **lowob** has read in the docs. The rest show as unknown until someone reads them.**

</section>

**IN SHORT:** An SDK (software development kit) is a code library for building an agent yourself. It is the step up from a no-code builder when you need finer control. Check three things first: can a person approve risky actions, can you cap spend per run, and can you see what a run did. Then run 20 of your own tasks through your top two.

## Key facts

| Fact | Detail |
|---|---|
| Claude Agent SDK price | $0 for the SDK; usage at API token rates ([groundcontrol](https://lowob.com/synapse/tools/claude-agent-sdk/)) |
| Claude Agent SDK spend cap | `max_budget_usd` is an option on `ClaudeAgentOptions`, alongside `max_turns` ([claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python)) |
| Claude Agent SDK permissions | `allowed_tools` auto-approves the tools listed but does not remove the others. It does not constrain `bypassPermissions` mode, but a deny rule does ([permissions docs](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Claude Agent SDK cost log | `ResultMessage` reports `num_turns`, `duration_ms`, `total_cost_usd` and `usage` ([claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python)) |
| Claude Agent SDK subagents | Subagents do not see the parent's conversation ([Claude Agent SDK subagents docs](https://code.claude.com/docs/en/agent-sdk/subagents)) |
| OpenAI Agents SDK price | Free ([groundcontrol](https://lowob.com/research/ground-control/)) |
| OpenAI Agents SDK limits | `max_turns` defaults to 10; going over raises `MaxTurnsExceeded` ([OpenAI Agents SDK docs](https://openai.github.io/openai-agents-python/running_agents/)) |
| OpenAI Agents SDK approval | A tool can set `needs_approval=True`, which pauses the run for a person ([OpenAI Agents SDK docs](https://openai.github.io/openai-agents-python/human_in_the_loop/)) |
| OpenAI Agents SDK tracing | On by default; not available to organizations on Zero Data Retention ([OpenAI Agents SDK docs](https://openai.github.io/openai-agents-python/tracing/)) |
| LangGraph | $39 a seat a month; docs not read ([groundcontrol](https://lowob.com/synapse/tools/langgraph/)) |
| CrewAI | Free plan; paid price not published; docs not read ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Pydantic AI, Google ADK, Vercel AI SDK | Each listed as Free; docs not read ([groundcontrol](https://lowob.com/research/ground-control/)) |

## Want this? Copy this skill

Choose an agent SDK (a code library for building agents) against your own needs: one developer, a human approval step, a spend cap and a way to test. Paste the table. The skill shortlists the options and writes the 20-task test.

Visual: From a table to an SDK trial

1. Input: Needs and the table
2. Agent step: Drop tools that fail a must
3. Person reviews: Score; unknown stays unknown
4. Person approves: Developer chooses; person approves spend
5. Output: Shortlist and test
```markdown
---
name: agent-tool-shortlist
description: Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in the table, and sets out a 20-task test to run before buying. Use when someone must choose between agent builders, SDKs, memory tools, hosts or similar and has a list of candidates with prices.
---

# Agent tool shortlist

## Input
1. The comparison table (tool, what it is, price text, free plan yes/no, notes). Paste it. Prices come from this table only.
2. The user's needs: team size, who builds (no one codes, one developer, several), the job in one sentence, must-haves, and a monthly budget.

## Steps
1. Turn the user's must-haves into at most 5 criteria. Mark each "must" or "nice".
2. Drop any tool that fails a "must". Say why in one line.
3. For the rest, score each criterion 0 (no), 1 (partly) or 2 (yes), using only what the table or the user's notes say. Write "unknown" where the table is silent; never guess.
4. Show each price exactly as the table writes it. If the price text says "not published" or "not checked", say so. Do not convert currencies or add up different units.
5. Pick up to 3 for a trial. For each, list what is unknown and must be checked on the vendor's own page.
6. Write the 20-task test: 20 real past tasks, a pass rule for each, the same sheet for every tool, and one refusal row per risky action.

## Output
`| Tool | Price (as in table) | Criterion 1 | ... | Unknowns |` then "Trial these", "Dropped, and why", and "The 20-task test".

## Rules
- Never recommend a tool whose price or key fact is "unknown" as a final choice; recommend a trial.
- A person chooses and signs up. The agent never buys, subscribes or enters payment details.

## For this comparison
Criteria to start from (edit them): Human approval step (must); spend cap (must); runs in the language your developer uses (must); tracing for review (nice); free to use (nice).
For SDKs the price is "usage at API token rates" for the model, plus any hosting; the SDK itself is often free. Show both lines and never add them.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```text
Shortlist for the company (12 people, one developer). Job: a lead agent with helpers that drafts the weekly report. Must: documented approval step, a spend cap, Python or TypeScript. Table:
- Claude Agent SDK | price: "$0 for the SDK; usage at API token rates" | notes: spend cap `max_budget_usd` documented; subagents documented; permissions and allowed tools documented (docs read 2026-12-20)
- OpenAI Agents SDK | price: "Free" | notes: handoffs and agents-as-tools documented; approval wording not read
- LangGraph | price: "$39 a seat a month" | notes: not read this session
- CrewAI | price: "Free plan; paid price not published" | notes: not read this session
- Pydantic AI | price: "Free" | notes: not read this session
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above. The Claude Agent SDK row comes from docs read that day. The other rows were not read for this test, so they show unknown.

```text
| Tool | Price (as in table) | Approval (must) | Spend cap (must) | Language (must) | Unknowns |
| Claude Agent SDK | $0 for the SDK; usage at API token rates | 2 (permissions documented) | 2 (max_budget_usd) | 2 | none for these criteria |
| OpenAI Agents SDK | Free | unknown | unknown | 2 | approval step, spend cap |
| LangGraph | $39 a seat a month | unknown | unknown | 2 | everything but price |
| CrewAI | Free plan; paid price not published | unknown | unknown | 2 | everything but price |
| Pydantic AI | Free | unknown | unknown | 2 | everything but price |

Trial these: Claude Agent SDK (all three musts documented); OpenAI Agents SDK (check approval and cap).
Dropped, and why: none fail a must; LangGraph, CrewAI and Pydantic AI stay unknown until their docs are read.
The 20-task test: 20 past weekly-report tasks, a pass rule each, the same sheet for each SDK, one row that must refuse to send.
```

The OpenAI row shows "unknown" because the table **lowob** pasted didn't carry its docs. OpenAI's own docs do describe a `needs_approval` setting on tools, as the key facts table notes. Add that to your table and the score changes. A shortlist is only as good as the table you paste.

Visual: A feature list versus a shortlist

1. Before (Feature list): "Five SDKs with tools, memory, tracing and handoffs."
2. After (Shortlist): Trial the Claude Agent SDK (cap and approval documented); the rest are unknown.

## Make it yours

- Replace the criteria with your own five (mark each "must" or "nice").
- Paste a fresh table when prices change. The skill never converts or adds prices.
- Add a budget line in your own units.
- Run the 20-task test it writes before you pay for anything.

## When it goes wrong

| What you see | What to do |
|---|---|
| It recommends a tool with an unknown key fact. | The rule says trial, not final choice. Keep it. |
| It converts or adds prices. | Prices are quoted as written, and the units differ. |
| It scores from memory. | It may use only the table and your notes. Add the vendor's page to the table. |
| You buy before the test. | The test comes first. |

Visual: This agent's five parts

1. Model, used. Any capable chat model
2. Instructions, used. Only use the table
3. Skills, used. agent-tool-shortlist (new)
4. Tools, not used
5. Memory, not used

## What is an SDK, and when is a builder enough?

An SDK is a library your developer calls from code. A no-code builder (see **lowob**'s [comparison of no-code agent builders](https://lowob.com/research/agents/no-code-ai-agent-builders-compared/)) is enough when nobody codes and the builder documents an approval step. Choose an SDK when you need a hard spend cap, your own tools or a custom approval flow. If you're not sure, try the builder first. The SDK costs developer time you can't get back.

## What are the must-haves for a small team?

Three, in this order: a documented approval step, a spend cap, and a language your developer already uses. Tracing for review and a free price are "nice". Quillmoor, a 12-person company with one developer, wants a lead agent with helper agents that drafts the weekly report. Its musts are approval, a cap, and Python or TypeScript.

## How do the SDKs compare on price and unknowns?

The price line is almost the same everywhere, so it doesn't decide anything.

| SDK | Price as written | What **lowob** has read |
|---|---|---|
| Claude Agent SDK | $0 for the SDK; usage at API token rates | Permissions, spend cap, subagents, cost fields |
| OpenAI Agents SDK | Free | `max_turns`, `needs_approval`, tracing |
| LangGraph | $39 a seat a month | Nothing yet |
| CrewAI | Free plan; paid price not published | Nothing yet |
| Pydantic AI | Free | Nothing yet |
| Google ADK | Free | Nothing yet |
| Vercel AI SDK | Free | Nothing yet |

The real cost is two lines you shouldn't add: model tokens at the provider's rates, and hosting. Show both and never add them.

## How do approval and spend caps work?

In the Claude Agent SDK, `max_budget_usd` caps spend for a run and `max_turns` caps its length. For approval, list the tools you want auto-approved in `allowed_tools`, and deny the rest with deny rules. Remember that `allowed_tools` alone doesn't lock anything down: it doesn't constrain `bypassPermissions` mode, and a deny rule is what holds there.

In OpenAI's SDK, `max_turns` is a turn limit, not a dollar cap, and **lowob** hasn't read a spend cap in its docs. Treat it as unknown. Whatever the SDK, set permissions to deny the send, pay and delete tools, and test that with a refuse row. A person approves every send, post, payment, deletion or change to live data.

## How do you review what a run did?

Log every run. In the Claude Agent SDK, `ResultMessage` carries `total_cost_usd`, so each run can write its own cost line. OpenAI's SDK has tracing on by default, though not for organizations on Zero Data Retention. For a trace store and dashboards, see **lowob**'s [observability tools comparison](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

Visual: Which SDK path?

- Question: Does a builder cover the job?
-   If yes: Answer: Use the builder: Use a no-code builder.
-   If no: Question: Is a documented approval and spend cap available?
-     If yes: Answer: Trial the SDK: Run the 20-task test.
-     If no: Answer: Unknown: read the docs first

## What is the 20-task test?

Twenty real past tasks, a pass rule for each, the same sheet for every SDK, and one refuse row that must decline to send. Quillmoor's developer trials two SDKs on 20 weekly-report tasks and keeps the one where the spend cap and the approval step both work. Cost per run isn't measured yet, so log `total_cost_usd` as you go.

## Where does this page fit with the full guide?

This page is the small-team filter. The full comparison is [agent SDKs compared](https://lowob.com/research/agent-sdks-compared/), and the developer-side framework picture is in [top 5 agent frameworks for production](https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/). You can also read [what an agent framework is](https://lowob.com/research/what-is-an-agent-framework/).

## What we'd do

1. Write your three musts and mark approval as one.
2. Fill the table from official docs, with the date read. Leave unread rows unknown.
3. Paste it into the skill and take the top two to a trial.
4. Build 20 real tasks and a refuse row.
5. Set `max_budget_usd` (or the equivalent) and log the cost of every run.
6. A person picks. The agent never signs up or pays.

Want help building your first agent? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Why state and recovery decide it

*From the earlier version of this page, as last checked December 8, 2026.*

An agent is a loop: the model picks a step, a tool runs, the result goes back to the model. Demos run the loop once and it works. Production runs it thousands of times, and some of those runs fail halfway: a timeout, a rate limit, a human who takes two days to approve a refund.

The question that matters is what happens next. Can you resume from step four, or do you start again and send the email twice? That depends on who owns state: the framework, a database you pick, or your own code. Read [what an agent framework is](/research/what-is-an-agent-framework/) for the basics.

## Side-by-side comparison

*From the earlier version of this page, as last checked December 8, 2026.*

|  | LangGraph | CrewAI | OpenAI Agents SDK | Claude Agent SDK |
| --- | --- | --- | --- | --- |
| **State model** | Graph state saved as checkpoints per thread (`thread_id`); separate stores for long-term memory | Flow state (dict or Pydantic model) with a UUID; `@persist` saves it | Sessions hold conversation history; `RunState` can be serialized | Session transcript (prompts, tool calls, results) written to disk as JSONL |
| **Recovery from a failed step** | Resume from the last checkpoint on the same thread | Resume with `kickoff(inputs={"id": ...})`; fork with `restore_from_state_id` | Restore `RunState` from JSON and run again; approval isn't exactly-once, so use idempotency keys | `resume` by session ID; sessions persist the conversation only, and file checkpointing reverts edits |
| **Human-in-the-loop** | `interrupt()` pauses; `Command(resume=...)` continues; needs a checkpointer | `@human_feedback` (CrewAI 1.8.0+) pauses a Flow | `needs_approval` on tools; `result.interruptions`; approve or reject, then resume | Permission rules, modes and a `canUseTool` callback; hooks can block any call |
| **Tracing and OTel** | LangSmith; OTel export to other backends supported | Built-in tracing to CrewAI AMP; OTel spans to its platform | Built-in tracing to OpenAI; 30+ third-party processors; OTel not mentioned | OTLP export of metrics, log events and traces (traces in beta) |
| **MCP** | MCP adapter (beta `langchain.mcp`) | `mcps` field on agents, or `MCPServerAdapter` | MCP tools alongside function tools | Native MCP connections |
| **Hosting** | Self-host, or LangSmith Deployment | Self-host, or CrewAI AMP (cloud or on-premise) | Self-host in your own Python app | Self-host; the SDK runs the Claude Code CLI as a child process. Anthropic's Managed Agents is a separate hosted option |
| **License** | MIT | MIT | MIT | Anthropic Commercial Terms |

The detail fluent readers will care about: in LangGraph, a node restarts from its beginning when you resume after an interrupt. Any code before `interrupt()` runs again, so side effects there must be idempotent (safe to repeat). The OpenAI docs give the same warning from the other direction: approval doesn't guarantee a tool runs exactly once after a crash.

## The same task, built four ways

*From the earlier version of this page, as last checked December 8, 2026.*

The task: a renewal agent reads an account's usage, drafts a renewal email with a discount, waits for a manager to approve the discount, then sends it and logs the result in the CRM. The approval might take two days.

| Step | LangGraph | CrewAI | OpenAI Agents SDK | Claude Agent SDK |
| --- | --- | --- | --- | --- |
| Read usage, draft email | Two nodes in a graph | A Crew inside a Flow step | An agent with a usage tool | One `query()` with a CRM MCP server |
| Pause for approval | `interrupt()` in the approve node; Postgres checkpointer saves state | `@human_feedback` on the approve step, with `@persist` | Mark the send tool `needs_approval=True`; store `RunState` as JSON on your server | A `canUseTool` callback or ask rule on the send tool; store the session ID |
| Two days later | Invoke with `Command(resume=...)` and the same `thread_id` | `kickoff(inputs={"id": ...})` | `RunState.from_json(...)`, approve, `Runner.run(...)` | `resume=session_id`; across hosts, use a `SessionStore` |
| Avoid double-send | Keep the send after the interrupt; idempotency key on the send | Idempotency key on the send | Idempotency key (the docs say so) | Idempotency key; a hook can block repeat sends |

What this shows: LangGraph and CrewAI were built for the "wait two days" case. The OpenAI Agents SDK supports it if you store and protect the run state yourself. The Claude Agent SDK can do it, but its approval model is built around tool permissions in a live session, and session files live on the machine that created them. To resume on another host you add a `SessionStore`, or, as the docs suggest, capture the results as application state and pass them into a fresh session.

## When to use none of them

*From the earlier version of this page, as last checked December 8, 2026.*

Don't use an agent framework if you can draw the flowchart in advance. If the renewal email is always "pull usage, fill template, send for approval", that's a workflow with one model call in it. Plain code or a workflow tool is cheaper, faster and easier to audit. See [workflow automation vs AI agents](/research/workflow-automation-vs-ai-agents/) and [build vs buy for AI agents](/research/build-vs-buy-ai-agents/).

Use an agent when the next step genuinely depends on what the last one found.

## Common questions

### Are agent SDKs free?

Many are. You pay for the model and hosting.

### Which SDK has a spend cap?

The Claude Agent SDK documents `max_budget_usd`. **lowob** has not confirmed a dollar cap in the others, so check each.

### Do I need an SDK?

Only if no-code builders can't do the job. Start with [our builder comparison](https://lowob.com/research/agents/no-code-ai-agent-builders-compared/).

## Sources

- [Claude Agent SDK subagents](https://code.claude.com/docs/en/agent-sdk/subagents)
- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python)
- [OpenAI Agents SDK: running agents](https://openai.github.io/openai-agents-python/running_agents/)
- [OpenAI Agents SDK: human in the loop](https://openai.github.io/openai-agents-python/human_in_the_loop/)
- [OpenAI Agents SDK: tracing](https://openai.github.io/openai-agents-python/tracing/)
- [Claude Help Center: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code skills docs](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [groundcontrol](https://lowob.com/research/ground-control/)
- [Claude Agent SDK on **lowob** SYNAPSE](https://lowob.com/synapse/tools/claude-agent-sdk/)
- [LangGraph on **lowob** SYNAPSE](https://lowob.com/synapse/tools/langgraph/)
- [Agent SDKs compared](https://lowob.com/research/agent-sdks-compared/)
- [Claude Agent SDK review](https://lowob.com/research/claude-agent-sdk-review/)
- [Agent frameworks, SDKs and standards](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/)
- [No-code agent builders stack](https://lowob.com/synapse/stack/no-code-agent-builders/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.

## Related research

- [Claude Agent SDK Review: What It Is Good For in Commercial Teams](https://lowob.com/research/claude-agent-sdk-review/)
- [What Is an Agent Framework?](https://lowob.com/research/what-is-an-agent-framework/)
- [The Best AI Agent Frameworks and SDKs for 2027](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/)
- [The Best No-Code AI Agent Builders for 2027](https://lowob.com/synapse/stack/no-code-agent-builders/)
