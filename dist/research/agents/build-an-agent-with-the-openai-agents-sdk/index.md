# Build the same agent with the OpenAI Agents SDK

Source: https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: The Search Console digest agent rebuilt with the OpenAI Agents SDK: same skill, two function tools, a turn limit and built-in tracing, set beside Claude.

**To build an agent with the OpenAI Agents SDK, you install `openai-agents`, define an `Agent` with a name, instructions and Python functions as tools, and then call `Runner.run_sync` with a turn limit. Tracing is on by default. The agent below does the same Search Console digest job as lowob's [Claude Agent SDK build](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/), so you can compare the two fairly. It was built against openai-agents 0.28.0, and its model run is still to test as of December 20, 2026.**

**IN SHORT:** The OpenAI version reuses the same written instructions, but you write the tools yourself as small Python functions, which makes the folder boundary your code's job and not a setting. The turn limit and the trace come built in.

## Key facts

| Fact | Detail |
| --- | --- |
| Version | Python `openai-agents` 0.28.0, Python 3.10 or later; JavaScript `@openai/agents` 0.24.0 ([PyPI](https://pypi.org/project/openai-agents/), checked December 20, 2026). Both ship often. |
| Building blocks | Agents, handoffs (agents as tools) and guardrails ([OpenAI Agents SDK docs](https://openai.github.io/openai-agents-python/)) |
| Models | Provider-agnostic: Responses and Chat Completions APIs plus 100+ other models ([GitHub README](https://github.com/openai/openai-agents-python)) |
| Turn limit | `max_turns` defaults to 10; going over raises `MaxTurnsExceeded` ([running agents docs](https://openai.github.io/openai-agents-python/running_agents/)) |
| Approval | `needs_approval=True` on a tool pauses the run with `interruptions` ([human-in-the-loop docs](https://openai.github.io/openai-agents-python/human_in_the_loop/)) |
| Tracing | On by default; off with `OPENAI_AGENTS_DISABLE_TRACING=1`; not available under Zero Data Retention ([tracing docs](https://openai.github.io/openai-agents-python/tracing/)) |
| Saved prompts | OpenAI stopped supporting saved prompt objects on November 30, 2026 ([agents docs](https://openai.github.io/openai-agents-python/agents/)) |
| Price | The SDK is free; model usage is billed at OpenAI's rates ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |

## Want this? Copy this skill

This is the digest agent from the Claude build, written for the OpenAI Agents SDK. It takes its instructions from the same `SKILL.md` and has two function tools, one that reads the CSV (and refuses files outside the folder) and one that saves the digest. It's capped at 12 turns.

First the skill, saved as `.claude/skills/gsc-digest/SKILL.md` (the same file as in the Claude build; the format is shared):

```
---
name: gsc-digest
description: Turns a Google Search Console Queries.csv export into a one-page weekly digest of query clusters and quick wins. Use when the user shares a Search Console export, asks what people search to find the site, or asks for SEO quick wins.
---

# Search Console weekly digest

## Input
A Search Console "Queries.csv" export with the columns: Top queries, Clicks, Impressions, CTR, Position.

## Steps
1. Read the whole file. Ignore rows with fewer than 3 impressions.
2. Group the queries into 5 to 10 clusters by what the searcher wants (not by shared words alone). Name each cluster in plain words.
3. For each cluster give: total impressions, total clicks, the best (lowest) average position, and up to 5 example queries.
4. List "quick wins": queries with at least 10 impressions and an average position between 5 and 20. Sort by impressions.
5. List "gaps": clusters where no query ranks better than position 30.

## Output
Write the digest as Markdown with these headings, in this order:
- `## Clusters` (a table: cluster, impressions, clicks, best position, example queries)
- `## Quick wins` (a table: query, impressions, position)
- `## Gaps` (bullets)
- `## Three things to do this week` (three bullets, each naming a page to write or update)

## Rules
- Use only numbers that are in the file. Do not estimate or round impressions.
- If the file is not a Queries export, say so and stop.
- Keep the digest under 400 words, not counting the tables.
```

Then the agent, saved as `digest_openai.py` in the same project folder:

```
"""The same weekly Search Console digest, built with the OpenAI Agents SDK (Python).

Run:  pip install openai-agents
      export OPENAI_API_KEY=...           # your own API key
      python digest_openai.py Queries.csv
"""
import csv
import sys
from pathlib import Path

from agents import Agent, Runner, function_tool

SKILL = Path(".claude/skills/gsc-digest/SKILL.md").read_text().split("---", 2)[2]
WORKDIR = Path(".").resolve()

@function_tool
def read_queries(path: str) -> str:
    """Read a Search Console Queries.csv file from the working folder and return its rows."""
    p = (WORKDIR / path).resolve()
    if WORKDIR not in p.parents and p != WORKDIR:
        return "Refused: the file is outside the working folder."
    with p.open(newline="", encoding="utf-8") as f:
        rows = list(csv.reader(f))
    return "\n".join(",".join(r) for r in rows)

@function_tool
def save_digest(markdown: str) -> str:
    """Save the finished digest to digest.md in the working folder."""
    (WORKDIR / "digest.md").write_text(markdown, encoding="utf-8")
    return "Saved digest.md"

agent = Agent(
    name="Search Console digest",
    instructions=SKILL,
    tools=[read_queries, save_digest],
)

if __name__ == "__main__":
    csv_path = sys.argv[1] if len(sys.argv) > 1 else "Queries.csv"
    result = Runner.run_sync(
        agent,
        f"Make the digest for {csv_path}, save it, then reply with the three things to do this week.",
        max_turns=12,
    )
    print(result.final_output)
    u = result.context_wrapper.usage
    print(f"\nRequests: {u.requests}  Input tokens: {u.input_tokens}  Output tokens: {u.output_tokens}")
```

![The same agent, OpenAI version. Steps: Queries.csv; Instructions = SKILL.md; read_queries(); Cluster + quick wins; save_digest(); Trace in dashboard.](https://lowob.com/assets/agents/build-an-agent-with-the-openai-agents-sdk-1.svg)

The same job on OpenAI's SDK.

Text version of this visual

1. Input: Queries.csv
2. Agent step: Instructions = SKILL.md
3. Tool call: read_queries()
4. Agent step: Cluster + quick wins
5. Tool call: save_digest()
6. Output: Trace in dashboard

## Try it in 5 minutes

1. Run `pip install openai-agents`. You need Python 3.10 or later.
2. Run `export OPENAI_API_KEY=...` with your own key.
3. Put `Queries.csv` and the skill folder next to the script.
4. Run `python digest_openai.py Queries.csv`.
5. Open the trace in the OpenAI Traces dashboard. It's on by default.

## What you should see

There's no real output to show, since the model run hasn't been done yet. The script compiles, and the `Agent` builds with the tools `read_queries` and `save_digest` on openai-agents 0.28.0. Use what follows as your pass rule.

**lowob** computed the ground truth on December 20, 2026 from a real three-month **lowob** Search Console export of 1,000 rows. You don't have that export, so check your agent against a filter you run yourself on your own file, and take **lowob**'s numbers as a picture of the shape. 75 queries meet the rule (at least 10 impressions, position 5 to 20), and the top five by impressions are:

| Query | Impressions | Position |
| --- | --- | --- |
| seobility alternative | 130 | 7.44 |
| better than seobility | 114 | 7.1 |
| what is ai credit overages | 85 | 8.96 |
| zendesk relate 2027 | 83 | 5.94 |
| marketing mix modelling | 68 | 16.13 |

On your own run, keep the final output, the `Requests / Input tokens / Output tokens` line and a screenshot of the trace, so you have something to compare the next run against.

## Make it yours

1. **`instructions=SKILL`:** keep it, or write instructions inline.
2. **`Agent(model="...")`:** add it to pin a model.
3. **`max_turns=12`:** your brake. The default is 10.
4. **`save_digest`:** add `needs_approval=True` to `@function_tool` if saving should wait for a person, then handle `result.interruptions`.
5. **`read_queries`:** the folder check is your permission boundary, so keep it.

## When it goes wrong

**lowob** hasn't run this yet, so nobody has tested how it fails. If you hit `MaxTurnsExceeded`, raise max_turns. If your export is big, have `read_queries` drop rows under 3 impressions before the model sees them, which saves tokens and shouldn't change the digest, because the skill already tells the agent to ignore those rows.

## Same job, different SDK

It's the same job as the Claude build, where you read a Search Console export, cluster the queries, list the quick wins, write `digest.md` and hand it to a person. What changes is who supplies the pieces. In the Claude SDK, Read, Glob and Write are built in and you allow them by name, while in OpenAI's SDK you write the tools, so you're writing the guardrails around them too.

Picture Quillmoor, a made-up 12-person firm, building it both ways to help them choose. They run the same test sheet on both and compare cost and pass rate.

## Install and authenticate

Install `openai-agents` and set `OPENAI_API_KEY` to your own key. You'll need Python 3.10 or later. The SDK is provider-agnostic, so it can run non-OpenAI models too, but this build sticks with the default.

## Instructions from the same SKILL.md

The script reads the skill file, splits off the header at the first two `---` markers and passes the body as `instructions`, so the know-how lives in one place and both builds follow it. OpenAI stopped supporting saved prompt objects on November 30, 2026, which means instructions now live in code or in files like this one.

![Five parts, OpenAI version. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/build-an-agent-with-the-openai-agents-sdk-4.svg)

The card.

Text version of this visual

1. Model, used. Default or Agent(model=)
2. Instructions, used. SKILL.md body
3. Skills, used. Reused as instructions
4. Tools, used. 2 function tools
5. Memory, not used

## Function tools, with a folder boundary

A function tool is a plain Python function with a decorator, and the SDK builds the tool's schema from its type hints and docstring. `read_queries` resolves the path and refuses anything outside the working folder, and that check is your permission boundary, so keep it. `save_digest` writes one file with a fixed name, so the agent can't choose where to write.

## Running, limits and errors

`Runner.run_sync` runs the loop and returns when the model gives a final answer, and `max_turns=12` caps it. If the agent needs more turns than that, the SDK raises `MaxTurnsExceeded` and doesn't keep looping. This script doesn't set a spend cap, so you read the usage after the run and work out the cost yourself.

## Tracing and usage

Every model call and tool call shows up in the OpenAI Traces dashboard without any extra code. There are two caveats. Traces go to OpenAI's dashboard and include the inputs and outputs of those calls by default, so decide whether your data can go there, and tracing isn't available to organizations on Zero Data Retention. To keep the trace but leave the content out, set `OPENAI_AGENTS_TRACE_INCLUDE_SENSITIVE_DATA=0`, and to turn tracing off, set `OPENAI_AGENTS_DISABLE_TRACING=1` ([tracing docs](https://openai.github.io/openai-agents-python/tracing/)).

For cost, `result.context_wrapper.usage` gives you requests, input tokens and output tokens, which you multiply by your model's price. **lowob** won't publish a figure until it's run this itself.

## Adding an approval step

If you put `needs_approval=True` on a tool, the run pauses before the tool executes and returns `interruptions` for a person to approve or reject. The run state can be saved, so you can resume later. You can also give it a function that decides call by call, and if the SDK can't read a call's arguments, it skips your function and asks for manual approval. For this agent, the sensible tool to gate is `save_digest`.

![Adding an approval step. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/build-an-agent-with-the-openai-agents-sdk-3.svg)

One argument adds approval.

Text version of this visual

1. Before (Saves automatically): @function_tool\ndef save_digest(...)
2. After (Waits for a person): @function_tool(needs_approval=True)\ndef save_digest(...)

## Claude SDK vs OpenAI SDK: the side-by-side

| Task | Claude Agent SDK | OpenAI Agents SDK |
| --- | --- | --- |
| Install | `pip install claude-agent-sdk` | `pip install openai-agents` |
| Instructions | `skills=["gsc-digest"]` plus the prompt | `instructions=SKILL` |
| Tools | Built-in Read, Glob, Write, allowed by name | Functions you write with `@function_tool` |
| Permission boundary | `permission_mode="dontAsk"` plus `allowed_tools` | Your own code (the folder check) |
| Turn limit | `max_turns=12` | `max_turns=12` (default 10) |
| Spend cap | `max_budget_usd=1.00` | None in this script |
| Approval step | `dontAsk` refuses; for a person to decide, use default mode with a `can_use_tool` callback | `needs_approval=True` |
| Logs | A hook writes `run-log.jsonl` | Traces dashboard, on by default |
| Reading cost | `ResultMessage.total_cost_usd` | `result.context_wrapper.usage` times model price |
| Models | Claude models | Provider-agnostic |
| SDK price | $0 | Free |

![Claude SDK vs OpenAI SDK. An architecture map joining the parts left to right.](https://lowob.com/assets/agents/build-an-agent-with-the-openai-agents-sdk-2.svg)

Same job, two shapes.

Text version of this visual

1. Claude Agent SDK: skills= + .claude/skills; built-in Read/Write; dontAsk + allowed_tools; ResultMessage cost
2. OpenAI Agents SDK: instructions=; @function_tool; max_turns + needs_approval; Traces + usage

**lowob**'s view: the Claude build gives you more safety out of the box, and the OpenAI build gives you more freedom and a free dashboard. **lowob** hasn't tested which one does this job better, so run the same test sheet on both before you settle on one. For the wider field, see [agent SDKs compared](https://lowob.com/research/agent-sdks-compared/).

## What we'd do

1. Build the Claude version first, then this one, on the same export.
2. Check both quick-wins tables against the same filter run in a spreadsheet on your own export.
3. Add `needs_approval=True` to `save_digest` if the digest feeds anything beyond your team.
4. Decide on tracing before you run real data: leave it on, or set the environment variable to turn it off.
5. Pick the SDK your team can maintain, even if the other one has a longer feature list. If nobody on the team codes, start with the [n8n version](https://lowob.com/research/agents/build-an-agent-in-n8n/) instead.

Want help building your first agent? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Start with a free one-hour consultation. **lowob** SYNAPSE audits start at $1,000, then an 8-week build.

## Common questions

### Can it use non-OpenAI models?

Yes. The SDK is provider-agnostic, so it supports OpenAI's Responses and Chat Completions APIs and 100+ other models.

### Is tracing private?

Not by default. Traces go to OpenAI's dashboard with the inputs and outputs of each call, and they aren't available under Zero Data Retention. Turn them off with the `OPENAI_AGENTS_DISABLE_TRACING=1` environment variable.

### What replaced saved prompts?

Instructions in code did. OpenAI stopped supporting saved prompt objects on November 30, 2026, which is why this build reads its instructions from a file.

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
- [How to log, trace and cost an agent run](https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/) Building agents
- [Build your first agent with the Claude Agent SDK](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/) Building agents

## Next move

Pick an export someone on your team already goes through by hand each week, work out what a right answer looks like for it, and bring both to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-build-an-agent-with-the-openai-agents-sd) Starts with a free one-hour consultation.

## Sources

- [OpenAI Agents SDK docs](https://openai.github.io/openai-agents-python/)
- [openai-agents-python, GitHub](https://github.com/openai/openai-agents-python)
- [openai-agents, PyPI](https://pypi.org/project/openai-agents/)
- [groundcontrol prices, **lowob**](https://lowob.com/research/ground-control/prices/)
- [Agent SDKs compared, **lowob**](https://lowob.com/research/agent-sdks-compared/)
- [Claude Agent SDK review, **lowob**](https://lowob.com/research/claude-agent-sdk-review/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Build the same agent with the OpenAI Agents SDK. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected what happens when an approval check cannot read a call, and added what a trace records by default.
- December 20, 2026: First published.
