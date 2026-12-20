# How to log, trace and cost an agent run

Source: https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Copy a small helper that logs every tool call and records each run's turns, time and cost to a spreadsheet, then see when to move to an observability tool.

<section id="answer">

**To log and cost an agent, record every tool call it makes and, at the end of each run, write one line with the number of turns, the time taken, the cost and how the run ended; the Claude and OpenAI SDKs report all of these.** The helper below does it for the Claude Agent SDK with two files and about 50 lines. Open the second file in a spreadsheet and you have a cost trend for your weekly review.

</section>

**IN SHORT:** A log answers "what did the agent do?" and a cost line answers "what did it cost?" You can get both with two plain files before you pay for any observability product. Move to a tool when you run more than three agents or more than 500 runs a month. That threshold is **lowob**'s rule of thumb, not a standard.

## Key facts

| Fact | Detail |
|---|---|
| Claude hooks | Hooks are functions your application (not Claude) runs at fixed points in the loop; Python events include `PreToolUse`, `PostToolUse`, `PostToolUseFailure`, `UserPromptSubmit` and `Stop` ([Claude Agent SDK](https://pypi.org/project/claude-agent-sdk/)) |
| Claude run result | `ResultMessage` reports `num_turns`, `duration_ms`, `total_cost_usd`, `usage`, `model_usage`, `permission_denials` and `terminal_reason` ([Claude Agent SDK](https://pypi.org/project/claude-agent-sdk/), checked in v0.2.200) |
| Cost can be empty | `total_cost_usd` can be `None`, for example on some providers (**lowob** note from the SDK types) |
| OpenAI tracing | On by default; model calls, tool calls, handoffs and guardrails appear in the OpenAI Traces dashboard; turn it off with `OPENAI_AGENTS_DISABLE_TRACING=1` ([OpenAI Agents SDK: tracing](https://openai.github.io/openai-agents-python/tracing/)) |
| Tracing and Zero Data Retention | Tracing is unavailable for organizations on Zero Data Retention ([OpenAI Agents SDK: tracing](https://openai.github.io/openai-agents-python/tracing/)) |
| OpenAI usage | `result.context_wrapper.usage` reports requests, input_tokens, output_tokens and total_tokens (checked in openai-agents 0.28.0) ([OpenAI Agents SDK](https://pypi.org/project/openai-agents/)) |
| Helper test | Both helper functions were unit-tested against claude-agent-sdk 0.2.200 with no model call (**lowob** test, December 20, 2026) |

## The opening five

### Want this? Copy this skill

Want to see every tool call your agent made, and what each run cost? Copy this helper. It adds two hooks to any Claude Agent SDK agent: every tool call goes into `run-log.jsonl`, and every finished run adds a row to `runs.csv` with turns, seconds, cost, how it ended and how many tool calls were refused. This one is Python code, not a SKILL.md, so save it as `log_and_cost.py`.

````python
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
````

**The OpenAI Agents SDK equivalent:** traces go to the OpenAI Traces dashboard by default. Turn them off with `OPENAI_AGENTS_DISABLE_TRACING=1`. They aren't available under Zero Data Retention. For cost, read `result.context_wrapper.usage` (requests, input tokens and output tokens) and multiply by your model's price. Per-model token prices are not in groundcontrol yet, so use the vendor's price page.

### Try it in 5 minutes

- **Claude Agent SDK:** save the helper as `log_and_cost.py` next to your agent, then call `await run("my-job", "your prompt", allowed_tools=["Read"], permission_mode="dontAsk")` inside `anyio.run(...)`.
- **Claude Code, no code:** hooks can also be set in Claude Code settings. **lowob** hasn't confirmed the exact settings keys, so check the hooks page in the Claude Code docs.
- **First run:** use a small agent you already have, then open `runs.csv` in a spreadsheet.

### What you should see

This helper has been unit-tested, not run against a live model. On December 20, 2026 **lowob** tested it against claude-agent-sdk 0.2.200 with no model call. `record_run` wrote a correct row from a test `ResultMessage`, and `log_tool` wrote a correct JSON line. This is the real output of that test:

```
date,job,turns,seconds,cost_usd,error,ended_because,denied_tools
2026-12-20,gsc-digest (FAKE TEST ROW),7,48.2,0.1234,False,completed,0
{"time": "2026-12-20T06:16:05", "event": "PreToolUse", "tool": "Read", "input": {"file_path": "Queries.csv"}}
```

The cost in that row is a test value, not a real run. A full run with a real API key is still to do, so **lowob** has no real `runs.csv` row or log lines to show you. When you run it, expect one JSON line before and after each tool call, and one CSV row at the end.

Visual: A trace, line by line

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

The usual failure is a blank `cost_usd`. The SDK's `total_cost_usd` can be `None`. The one-line fix: log the `usage` tokens instead, and price them yourself with your model's rate.

## What should you record, and what shouldn't you?

Record what you'd need to answer "what happened?" and leave out what you'd regret keeping. For each tool call: the time, the event (before or after), the tool name and what went in. For each run: the date, the job, turns, seconds, cost, whether it errored, how it ended and how many calls were refused.

Leave out anything personal that a tool call might carry. Tool inputs can contain names, emails and file contents. The helper logs `input` by default, so decide before you turn it on whether you want that. For the longer answer on what to log, read **lowob**'s guide, and for how long to keep it, see [how long to keep agent traces](https://lowob.com/research/how-long-to-keep-agent-traces/).

## How does the tool-call log work?

Two hooks write one JSON line each time a tool is about to run and each time it finishes. A hook is a Python function that your application, not Claude, runs at a fixed point in the loop. The helper registers `log_tool` on both `PreToolUse` and `PostToolUse`, so a call that crashes in the middle still leaves its "before" line.

Visual: What gets recorded in one run

1. Trigger: Run starts
2. Tool call: Each tool call → run-log.jsonl
3. Agent step: Run ends
4. Data: One row → runs.csv
5. Person reviews: Weekly review

## How does the run log work: turns, time, cost, ending?

When the run finishes, the SDK sends a final `ResultMessage`. The helper's `record_run` turns it into one CSV row.

| Column | From which field | Why it matters |
|---|---|---|
| `turns` | `num_turns` | A sudden rise means the agent is looping |
| `seconds` | `duration_ms` ÷ 1,000 | Slow runs often mean many tool calls |
| `cost_usd` | `total_cost_usd` | The number your weekly review is for |
| `error` | `is_error` | Did it fail? |
| `ended_because` | `terminal_reason` | Finished, ran out of turns, or something else |
| `denied_tools` | length of `permission_denials` | Refusals; any value above 0 deserves a look |

A made-up example for the picture: a fictional 12-person firm called Quillmoor logs its Search Console agent from day one. After four weeks, `runs.csv` shows the cost and turn trend. In a sample like the chart below, one week costs more than the others, so you read that week's trace to see why.

## What do you get with OpenAI's built-in traces?

You get a full trace with no code, in the OpenAI Traces dashboard. Tracing is on by default. It covers model calls, tool calls, handoffs and guardrails. If your organization is on Zero Data Retention, tracing isn't available, so you'd log with your own hooks. For cost, read the usage object on the run result and multiply tokens by your model's price. **lowob**'s [AI agent cost per run](https://lowob.com/research/ai-agent-cost-per-run/) page shows how to work that out.

## How do you read the logs in the weekly review?

Open `runs.csv`, sort by date, and look at three columns: cost, turns and `denied_tools`. Anything that jumped gets its trace read. Anything with a refusal gets looked at by a person. That takes ten minutes a week. The logs aren't memory: the agent never reads them.

**lowob** logs each groundcontrol recheck with the date, URL and evidence quote. That is what makes the "Checked" flag trustworthy.

## When should you move to an observability tool?

When you run more than three agents or more than 500 runs a month. That's **lowob**'s rule of thumb, an opinion, not a standard. Below it, two files and a spreadsheet do the job. Above it, you want search, dashboards and alerts.

Visual: Spreadsheet or observability tool?

- Question: More than 3 agents or 500 runs a month?
-   If yes: Answer: Use an observability tool
-   If no: Answer: Two files + a spreadsheet
From groundcontrol by **lowob**, read December 20, 2026: Langfuse is $29 a month, LangSmith is $39 a seat a month, AgentOps is $40 a month and Helicone is $79 a month (Helicone says the service has been in maintenance mode since March 3, 2026). For the upgrade path, see [what to count in spans per agent run](https://lowob.com/research/how-to-count-spans-per-agent-run/), the [OpenTelemetry setup guide](https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/), the [observability and evals stack](https://lowob.com/synapse/stack/observability-and-evals/), and, for production, [how to monitor AI agents](https://lowob.com/research/how-to-monitor-ai-agents-in-production/). Logging itself adds no model cost, and the storage at this scale is small.

## What about privacy and retention?

Log less than you think, and keep it shorter than you think. Strip personal data from `input`, restrict who can open the files, and delete on a schedule. **lowob**'s guide to [how long to keep agent traces](https://lowob.com/research/how-long-to-keep-agent-traces/) gives the detail.

## What we'd do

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

## Sources

- [Claude Agent SDK on PyPI](https://pypi.org/project/claude-agent-sdk/)
- [OpenAI Agents SDK: tracing](https://openai.github.io/openai-agents-python/tracing/)
- [OpenAI Agents SDK on PyPI](https://pypi.org/project/openai-agents/)
- groundcontrol by **lowob**, tool entries read December 20, 2026
- **lowob** unit test of the helper against claude-agent-sdk 0.2.200, December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What to log from an AI agent, and what to leave out](https://lowob.com/research/what-to-log-from-an-ai-agent/)
- [How Long to Keep AI Agent Traces: Retention by Tool, and What Regulators Expect](https://lowob.com/research/how-long-to-keep-agent-traces/)
- [How to Count Spans, Model Calls and Scores per Agent Run Before You Buy Observability](https://lowob.com/research/how-to-count-spans-per-agent-run/)
- [OpenTelemetry for AI agents: a setup guide](https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/)
- [How to Track the Cost of Each AI Agent Run](https://lowob.com/research/ai-agent-cost-per-run/)
- [The Best LLM Observability and Eval Tools for 2027](https://lowob.com/synapse/stack/observability-and-evals/)
