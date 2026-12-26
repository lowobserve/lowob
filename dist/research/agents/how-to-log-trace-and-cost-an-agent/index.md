# How to log, trace and cost an agent run

Source: https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Copy a small helper that logs every tool call and records each run's turns, time and cost to a spreadsheet, then see when to move to an observability tool.

**To log and cost an agent, record every tool call it makes and, at the end of each run, write one line with the number of turns, the time taken, the cost and how the run ended. Claude's SDK reports all four when a run finishes, while OpenAI's gives you token counts that you price yourself.** The helper below does it for the Claude Agent SDK with two files and about 50 lines. Open the second file in a spreadsheet and you have a cost trend for your weekly review.

**IN SHORT:** A log answers "what did the agent do?" and a cost line answers "what did it cost?" You can get both with two plain files before you pay for any observability product. Move to a tool when you run more than three agents or more than 500 runs a month. That threshold is **lowob**'s rule of thumb, not a standard.

## Key facts

| Fact | Detail |
| --- | --- |
| Claude hooks | Hooks are functions your application (not Claude) runs at fixed points in the loop; Python events include `PreToolUse`, `PostToolUse`, `PostToolUseFailure`, `UserPromptSubmit` and `Stop` ([Claude Agent SDK](https://pypi.org/project/claude-agent-sdk/)) |
| Claude run result | `ResultMessage` reports `num_turns`, `duration_ms`, `total_cost_usd`, `usage`, `model_usage`, `permission_denials` and `terminal_reason` ([Claude Agent SDK](https://pypi.org/project/claude-agent-sdk/), checked in v0.2.200, [SDK types](https://github.com/anthropics/claude-agent-sdk-python/blob/main/src/claude_agent_sdk/types.py)) |
| Cost can be empty | `total_cost_usd` is typed as a number or `None`, so your code has to handle a missing value ([SDK types](https://github.com/anthropics/claude-agent-sdk-python/blob/main/src/claude_agent_sdk/types.py)) |
| OpenAI tracing | On by default; model calls, tool calls, handoffs and guardrails appear in the OpenAI Traces dashboard; turn it off with `OPENAI_AGENTS_DISABLE_TRACING=1` ([OpenAI Agents SDK: tracing](https://openai.github.io/openai-agents-python/tracing/)) |
| Tracing and Zero Data Retention | Tracing is unavailable for organizations on Zero Data Retention ([OpenAI Agents SDK: tracing](https://openai.github.io/openai-agents-python/tracing/)) |
| OpenAI usage | `result.context_wrapper.usage` reports requests, input_tokens, output_tokens and total_tokens (checked in openai-agents 0.28.0) ([OpenAI Agents SDK](https://pypi.org/project/openai-agents/)) |
| Helper test | Both helper functions were unit-tested against claude-agent-sdk 0.2.200 with no model call (**lowob** test, December 20, 2026) |

## The helper, and how to run it

### Want this? Copy this skill

Want to see every tool call your agent made, and what each run cost? Copy this helper. It adds two hooks to any Claude Agent SDK agent: every tool call goes into `run-log.jsonl`, and every finished run adds a row to `runs.csv` with turns, seconds, cost, how it ended and how many tool calls were refused. This one is Python code, not a SKILL.md, so save it as `log_and_cost.py`.

```
"""Add a run log and a cost line to any Claude Agent SDK agent.

Every tool call goes to run-log.jsonl; every finished run adds one row to runs.csv.
"""
import csv
import json
import time
from pathlib import Path

from claude_agent_sdk import ClaudeAgentOptions, HookMatcher, ResultMessage, query

async def log_tool(input_data, tool_use_id, context):
    with open("run-log.jsonl", "a") as f:
        f.write(json.dumps({
            "time": time.strftime("%Y-%m-%dT%H:%M:%S"),
            "event": input_data.get("hook_event_name"),
            "tool": input_data.get("tool_name"),
            "input": input_data.get("tool_input"),
        }) + "\n")
    return {}

def record_run(job: str, m: ResultMessage) -> None:
    new = not Path("runs.csv").exists()
    with open("runs.csv", "a", newline="") as f:
        w = csv.writer(f)
        if new:
            w.writerow(["date", "job", "turns", "seconds", "cost_usd", "error", "ended_because", "denied_tools"])
        w.writerow([time.strftime("%Y-%m-%d"), job, m.num_turns, round(m.duration_ms / 1000, 1),
                    m.total_cost_usd, m.is_error, m.terminal_reason, len(m.permission_denials or [])])

def logged_options(**kwargs) -> ClaudeAgentOptions:
    """Your usual options, plus the two logging hooks."""
    return ClaudeAgentOptions(
        hooks={
            "PreToolUse": [HookMatcher(hooks=[log_tool])],
            "PostToolUse": [HookMatcher(hooks=[log_tool])],
        },
        **kwargs,
    )

async def run(job: str, prompt: str, **kwargs):
    async for message in query(prompt=prompt, options=logged_options(**kwargs)):
        if isinstance(message, ResultMessage):
            record_run(job, message)
            print(f"{job}: {message.num_turns} turns, ${message.total_cost_usd}")
```

**The OpenAI Agents SDK equivalent:** traces go to the OpenAI Traces dashboard by default, and you can turn them off with `OPENAI_AGENTS_DISABLE_TRACING=1`. They aren't available under Zero Data Retention. For cost, read `result.context_wrapper.usage` (requests, input tokens and output tokens) and multiply by your model's price. The [groundcontrol prices page](https://lowob.com/research/ground-control/prices/) lists token prices for some vendors but not every model, so take the exact rate from the vendor's price page.

### Try it in 5 minutes

- **Claude Agent SDK:** save the helper as `log_and_cost.py` next to your agent, then call `await run("my-job", "your prompt", allowed_tools=["Read"], permission_mode="dontAsk")` inside `anyio.run(...)`.
- **Claude Code, without the SDK:** put the hook in `.claude/settings.json`, under `hooks`, then the event name (such as `PostToolUse`), then a `matcher` for the tool names and a `hooks` list with `"type": "command"` and the command to run. Your command receives the event as JSON, including `tool_name` and `tool_input`, so a small script that appends it to a file gives you the same kind of log. **lowob** hasn't tested this route, so copy the example on the [hooks page](https://code.claude.com/docs/en/hooks) and start from that.
- **First run:** use a small agent you already have, then open `runs.csv` in a spreadsheet.

### What you should see

This helper has been unit-tested, not run against a live model. On December 20, 2026 **lowob** tested it against claude-agent-sdk 0.2.200 with no model call. `record_run` wrote a correct row from a test `ResultMessage`, and `log_tool` wrote a correct JSON line. This is the real output of that test:

```
date,job,turns,seconds,cost_usd,error,ended_because,denied_tools
2026-12-20,gsc-digest (FAKE TEST ROW),7,48.2,0.1234,False,completed,0
{"time": "2026-12-20T06:16:05", "event": "PreToolUse", "tool": "Read", "input": {"file_path": "Queries.csv"}}
```

The cost in that row is a test value, not a real run. A full run with a real API key is still to do, so **lowob** has no real `runs.csv` row or log lines to show you. When you run it, expect one JSON line before and after each tool call, and one CSV row at the end.

![A trace, line by line. A numbered trace of each step the agent takes.](https://lowob.com/assets/agents/how-to-log-trace-and-cost-an-agent-2.svg)

What the log shows.

Text version of this visual

1. Tool call: PreToolUse: Read Queries.csv: logged before it runs
2. Tool call: PostToolUse: Read done: logged after
3. Tool call: PreToolUse: Write digest.md
4. Done: ResultMessage: turns, seconds, cost, ended_because

### Make it yours

1. **Log fields:** remove `input` if tool inputs can contain personal data. See [what to log from an AI agent](https://lowob.com/research/what-to-log-from-an-ai-agent/).
2. **`runs.csv` columns:** add `model` if you switch models.
3. **File locations:** point both files at a shared folder for the weekly review.
4. **A `Stop` hook:** add one if you want a line when the agent finishes, even with no tool calls.

### When it goes wrong

The usual failure is a blank `cost_usd`, which happens because the SDK's `total_cost_usd` can be `None`. To fix it in one line, log the `usage` tokens instead and price them yourself with your model's rate.

## What should you record, and what shouldn't you?

Record what you'd need to answer "what happened?" and leave out what you'd regret keeping. For each tool call: the time, the event (before or after), the tool name and what went in. For each run: the date, the job, turns, seconds, cost, whether it errored, how it ended and how many calls were refused.

Leave out anything personal that a tool call might carry. Tool inputs can contain names, emails and file contents. The helper logs `input` by default, so decide before you turn it on whether you want that. For the longer answer, read **lowob**'s guide to [what to log from an AI agent](https://lowob.com/research/what-to-log-from-an-ai-agent/), and for how long to keep it, see [how long to keep agent traces](https://lowob.com/research/how-long-to-keep-agent-traces/).

## How does the tool-call log work?

Two hooks write one JSON line each time a tool is about to run and each time it finishes. A hook is a Python function that your application, not Claude, runs at a fixed point in the loop. The helper registers `log_tool` on both `PreToolUse` and `PostToolUse`, so a call that crashes in the middle still leaves its "before" line.

The helper has one gap to know about before you rely on it. In the Claude SDK a failed tool call has its own event, `PostToolUseFailure`, and the helper doesn't listen for it. A "before" line with no "after" line is your sign that something went wrong, but the log won't say what. To record the reason, register `log_tool` on `PostToolUseFailure` as well and add `input_data.get("error")` to the fields it writes. The two "after" events can also carry a `duration_ms` value, which tells you which tool is slow when `seconds` jumps in `runs.csv`. **lowob** hasn't tested either addition, so try it on a small run first.

![What gets recorded in one run. Steps: Run starts; Each tool call → run-log.jsonl; Run ends; One row → runs.csv; Weekly review.](https://lowob.com/assets/agents/how-to-log-trace-and-cost-an-agent-1.svg)

Two files.

Text version of this visual

1. Trigger: Run starts
2. Tool call: Each tool call → run-log.jsonl
3. Agent step: Run ends
4. Data: One row → runs.csv
5. Person reviews: Weekly review

## How does the run log work: turns, time, cost, ending?

When the run finishes, the SDK sends a final `ResultMessage`. The helper's `record_run` turns it into one CSV row.

| Column | From which field | Why it matters |
| --- | --- | --- |
| `turns` | `num_turns` | A sudden rise can mean the agent is looping |
| `seconds` | `duration_ms` ÷ 1,000 | Slow runs often mean many tool calls |
| `cost_usd` | `total_cost_usd` | An estimate to watch the trend; check the real bill in your Claude Console. The helper makes one call per run, so you can add its rows up. If you change it to keep one session open, the figure is a running total and you can't |
| `error` | `is_error` | Did it fail? |
| `ended_because` | `terminal_reason` | Finished, ran out of turns, or something else |
| `denied_tools` | length of `permission_denials` | Refusals; any value above 0 deserves a look |

Here's a made-up example. A fictional 12-person firm called Quillmoor logs its Search Console agent from day one, and after four weeks `runs.csv` shows the cost and turn trend. If one of those weeks costs more than the others, that's the week whose trace you read to see why.

## What do you get with OpenAI's built-in traces?

You get a full trace with no code, in the OpenAI Traces dashboard. Tracing is on by default and covers model calls, tool calls, handoffs and guardrails, but it isn't available if your organization is on Zero Data Retention, so you'd log with your own hooks. For cost, read the usage object on the run result and multiply tokens by your model's price. **lowob**'s [AI agent cost per run](https://lowob.com/research/ai-agent-cost-per-run/) page shows how to work that out.

## How do you read the logs in the weekly review?

Open `runs.csv`, sort by date, and look at three columns, which are cost, turns and `denied_tools`. If something jumped, read its trace, and have a person look at anything with a refusal. Set aside ten minutes a week for it.

Finding the right trace takes one small change if you run more than one job a day. The helper writes only the date in `runs.csv`, and the lines in `run-log.jsonl` have a time but no job name. In `record_run`, change `"%Y-%m-%d"` to `"%Y-%m-%dT%H:%M:%S"`, and each row then shows when its run ended. Count back by the number in `seconds`, and the tool calls in that window belong to that run, as long as two runs didn't overlap. **lowob** hasn't tested this change.

**lowob** logs each groundcontrol recheck with the date, URL and evidence quote, so anyone can see why a record is marked checked.

## When should you move to an observability tool?

When you run more than three agents or more than 500 runs a month. That's **lowob**'s rule of thumb, so treat it as an opinion and not a standard. Below that, two files and a spreadsheet do the job, and above it you'll want search, dashboards and alerts.

![Spreadsheet or observability tool?. A decision tree that ends in a recommendation for each branch.](https://lowob.com/assets/agents/how-to-log-trace-and-cost-an-agent-4.svg)

When to upgrade (**lowob** rule of thumb).

Text version of this visual

- Question: More than 3 agents or 500 runs a month?
- If yes: Answer: Use an observability tool
- If no: Answer: Two files + a spreadsheet

From groundcontrol by **lowob**, read December 20, 2026: Langfuse has a free plan and is then $29 a month, LangSmith is free for one seat and then $39 a seat a month, AgentOps has a free tier and is then $40 a month, and Helicone is free for 10,000 requests and then $79 a month (Helicone says the service has been in maintenance mode since March 3, 2026, and **lowob** does not recommend it for new builds). For the upgrade path, see [what to count in spans per agent run](https://lowob.com/research/how-to-count-spans-per-agent-run/), the [OpenTelemetry setup guide](https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/), the [observability and evals stack](https://lowob.com/synapse/stack/observability-and-evals/), and, for production, [how to monitor AI agents](https://lowob.com/research/how-to-monitor-ai-agents-in-production/). Logging itself adds no model cost, and the storage at this scale is small.

If you do move, [Langfuse](https://lowob.com/synapse/tools/langfuse/) is **lowob**'s pick, because it doesn't charge per seat, so the whole team can look at the traces. Try the free plan on one agent first. Watch how much you score, though, since scores count toward the usage you pay for.

## What about privacy and retention?

Try to log less than you think you need, and keep it for less time too. That means stripping personal data from `input`, restricting who can open the files and deleting on a schedule. OpenAI's traces store model and tool inputs and outputs by default, so if you use them, set `OPENAI_AGENTS_TRACE_INCLUDE_SENSITIVE_DATA` to `false` before anything personal goes through ([OpenAI docs](https://openai.github.io/openai-agents-python/tracing/)). **lowob**'s guide to [how long to keep agent traces](https://lowob.com/research/how-long-to-keep-agent-traces/) gives the detail.

## What lowob would do

1. Save the helper next to your agent and wrap your run call in `run(...)`.
2. Decide now whether to log `input`, and remove it if it can hold personal data.
3. Run the agent a few times and open `runs.csv` in a spreadsheet.
4. Set up a ten-minute weekly review of cost, turns and refusals.
5. Read the trace for any week that jumped.
6. Revisit the tool question when you pass three agents or 500 runs a month.

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Does Claude's SDK report cost?

Yes, as `total_cost_usd` on the final `ResultMessage`, but it can be empty.

### Where are OpenAI traces?

In the OpenAI Traces dashboard, on by default.

### How long should I keep logs?

See [how long to keep agent traces](https://lowob.com/research/how-long-to-keep-agent-traces/).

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
- [How to set an agent's permissions and approval steps](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/) Building agents
- [How to test an agent with 20 real tasks (and a skill that grades them)](https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/) Building agents
- [Build your first agent with the Claude Agent SDK](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/) Building agents
- [Build the same agent with the OpenAI Agents SDK](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/) Building agents

## Next move

Get one agent writing a line per run with its turns, time and cost, and let the file build up for a few weeks. When one week costs more than the others and you can't see why, bring that file to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-log-trace-and-cost-an-agent) Starts with a free one-hour consultation.

## Sources

- [Claude Agent SDK on PyPI](https://pypi.org/project/claude-agent-sdk/)
- [OpenAI Agents SDK: tracing](https://openai.github.io/openai-agents-python/tracing/)
- [OpenAI Agents SDK on PyPI](https://pypi.org/project/openai-agents/)
- groundcontrol by **lowob**, tool entries read December 20, 2026
- **lowob** unit test of the helper against claude-agent-sdk 0.2.200, December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to log, trace and cost an agent run. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/](https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the settings for logging in Claude Code, the free tiers of the tools compared, and how to match a cost row to its tool calls.
- December 23, 2026: Corrected what OpenAI's SDK reports at the end of a run, and added how to log failed tool calls and keep personal data out of OpenAI traces.
- December 20, 2026: First published.
