# Build the same agent with the OpenAI Agents SDK

Source: https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: The Search Console digest agent rebuilt with the OpenAI Agents SDK: same skill, two function tools, a turn limit and built-in tracing, set beside Claude.

<section id="answer">

**To build an agent with the OpenAI Agents SDK, install `openai-agents`, define an `Agent` with a name, instructions and Python functions as tools, then call `Runner.run` with a turn limit; tracing is recorded by default. The agent below is the same Search Console digest job as **lowob**'s [Claude Agent SDK build](/research/agents/build-an-agent-with-the-claude-agent-sdk/), so you can compare the two fairly. It was built against openai-agents 0.28.0, and its model run is still to test as of December 20, 2026.**

</section>

**IN SHORT:** The OpenAI version reuses the same written instructions, but you write the tools yourself as small Python functions. That makes the folder boundary your code's job, not a setting. The turn limit and the trace come built in.

## Key facts

| Fact | Detail |
|---|---|
| Version | Python `openai-agents` 0.28.0, Python 3.10 or later; JavaScript `@openai/agents` 0.24.0 ([PyPI](https://pypi.org/project/openai-agents/), checked December 20, 2026). Both ship often. |
| Building blocks | Agents, handoffs (agents as tools) and guardrails ([OpenAI Agents SDK docs](https://openai.github.io/openai-agents-python/)) |
| Models | Provider-agnostic: Responses and Chat Completions APIs plus 100+ other models ([GitHub README](https://github.com/openai/openai-agents-python)) |
| Turn limit | `max_turns` defaults to 10; going over raises `MaxTurnsExceeded` ([running agents docs](https://openai.github.io/openai-agents-python/running_agents/)) |
| Approval | `needs_approval=True` on a tool pauses the run with `interruptions` ([human-in-the-loop docs](https://openai.github.io/openai-agents-python/human_in_the_loop/)) |
| Tracing | On by default; off with `OPENAI_AGENTS_DISABLE_TRACING=1`; not available under Zero Data Retention ([tracing docs](https://openai.github.io/openai-agents-python/tracing/)) |
| Saved prompts | OpenAI stopped supporting saved prompt objects on November 30, 2026 ([agents docs](https://openai.github.io/openai-agents-python/agents/)) |
| Price | The SDK is free; model usage is billed at OpenAI's rates ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |

## Want this? Copy this skill

Here is the same digest agent as the Claude build, written for the OpenAI Agents SDK. It reuses the same `SKILL.md` as its instructions and has two function tools: one reads the CSV and refuses files outside the folder, and one saves the digest. It is capped at 12 turns.

First the skill, saved as `.claude/skills/gsc-digest/SKILL.md` (the same file as in the Claude build; the format is shared):

```markdown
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

```python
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

## Try it in 5 minutes

1. Run `pip install openai-agents`. You need Python 3.10 or later.
2. Run `export OPENAI_API_KEY=...` with your own key.
3. Put `Queries.csv` and the skill folder next to the script.
4. Run `python digest_openai.py Queries.csv`.
5. Open the trace in the OpenAI Traces dashboard. It's on by default.

## What you should see

The model run has not been done yet, so there's no real output to show. The script compiles, and the `Agent` builds with the tools `read_queries` and `save_digest` on openai-agents 0.28.0. Treat the following as the pass rule.

**lowob** computed the ground truth from a real three-month **lowob** Search Console export on December 20, 2026 (1,000 rows). Your agent's quick-wins table must match it. 75 queries meet the rule (at least 10 impressions, position 5 to 20), and the top five by impressions are:

| Query | Impressions | Position |
|---|---|---|
| seobility alternative | 130 | 7.44 |
| better than seobility | 114 | 7.1 |
| what is ai credit overages | 85 | 8.96 |
| zendesk relate 2027 | 83 | 5.94 |
| marketing mix modelling | 68 | 16.13 |

When it runs for real, the things to capture are the final output, the `Requests / Input tokens / Output tokens` line and a screenshot of the trace.

## Make it yours

1. **`instructions=SKILL`:** keep it, or write instructions inline.
2. **`Agent(model="...")`:** add it to pin a model.
3. **`max_turns=12`:** your brake. The default is 10.
4. **`save_digest`:** add `needs_approval=True` to `@function_tool` if saving should wait for a person, then handle `result.interruptions`.
5. **`read_queries`:** the folder check is your permission boundary, so keep it.

## When it goes wrong

The usual failure is `MaxTurnsExceeded` on a big export. The one-line fix: raise `max_turns`, or have `read_queries` drop rows under 3 impressions before returning them. That means fewer tokens and fewer turns.

## Same job, different SDK

The job is identical to the Claude build: read a Search Console export, cluster the queries, list the quick wins, write `digest.md`, and hand it to a person. What changes is who supplies the pieces. In the Claude SDK, Read, Glob and Write are built in and you allow them by name. In OpenAI's SDK, you write the tools, so you also write the guardrails around them.

Picture Quillmoor, a made-up 12-person firm, building it both ways to choose. They run the same test sheet on both and compare cost and pass rate.

## Install and authenticate

Install `openai-agents` and set `OPENAI_API_KEY` to your own key. The SDK needs Python 3.10 or later. It is provider-agnostic, so it can also run non-OpenAI models, but this build uses the default.

## Instructions from the same SKILL.md

The script reads the skill file, splits off the header at the first two `---` markers and passes the body as `instructions`. So there is one source of truth for the know-how, and both builds follow it. OpenAI stopped supporting saved prompt objects on November 30, 2026, so instructions now live in code or files like this one.

Visual: Five parts, OpenAI version

1. Model, used. Default or Agent(model=)
2. Instructions, used. SKILL.md body
3. Skills, used. Reused as instructions
4. Tools, used. 2 function tools
5. Memory, not used

## Function tools, with a folder boundary

A function tool is a plain Python function with a decorator. The SDK builds the tool's schema from its type hints and docstring. `read_queries` resolves the path and refuses anything outside the working folder; that check is your permission boundary, so keep it. `save_digest` writes one file with a fixed name, so the agent can't choose where to write.

## Running, limits and errors

`Runner.run_sync` runs the loop and returns when the model gives a final answer. `max_turns=12` caps it. If the agent needs more turns than that, the SDK raises `MaxTurnsExceeded` rather than looping on. This script sets no spend cap. You read usage after the run and work out cost yourself.

## Tracing and usage

Every model call and tool call shows up in the OpenAI Traces dashboard without extra code. Two caveats. Traces go to OpenAI's dashboard, so decide whether your data can go there. And tracing isn't available to organizations on Zero Data Retention. To turn it off, set `OPENAI_AGENTS_DISABLE_TRACING=1`.

For cost, `result.context_wrapper.usage` gives requests, input tokens and output tokens. Multiply by your model's price. **lowob** won't publish a figure until **lowob** has run it.

## Adding an approval step

Put `needs_approval=True` on a tool and the run pauses before it executes, returning `interruptions` for a person to approve or reject. The saved run state lets you resume later. If the approval rule is malformed, it fails closed, meaning the call is blocked. For this agent, the sensible tool to gate is `save_digest`.

Visual: Adding an approval step

1. Before (Saves automatically): @function_tool\ndef save_digest(...)
2. After (Waits for a person): @function_tool(needs_approval=True)\ndef save_digest(...)

## Claude SDK vs OpenAI SDK: the side-by-side

| Task | Claude Agent SDK | OpenAI Agents SDK |
|---|---|---|
| Install | `pip install claude-agent-sdk` | `pip install openai-agents` |
| Instructions | `skills=["gsc-digest"]` plus the prompt | `instructions=SKILL` |
| Tools | Built-in Read, Glob, Write, allowed by name | Functions you write with `@function_tool` |
| Permission boundary | `permission_mode="dontAsk"` plus `allowed_tools` | Your own code (the folder check) |
| Turn limit | `max_turns=12` | `max_turns=12` (default 10) |
| Spend cap | `max_budget_usd=1.00` | None in this script |
| Approval step | `dontAsk` refuses; a `can_use_tool` callback can decide | `needs_approval=True` |
| Logs | A hook writes `run-log.jsonl` | Traces dashboard, on by default |
| Reading cost | `ResultMessage.total_cost_usd` | `result.context_wrapper.usage` times model price |
| Models | Claude models | Provider-agnostic |
| SDK price | $0 | Free |

Visual: Claude SDK vs OpenAI SDK

1. Claude Agent SDK: skills= + .claude/skills; built-in Read/Write; dontAsk + allowed_tools; ResultMessage cost
2. OpenAI Agents SDK: instructions=; @function_tool; max_turns + needs_approval; Traces + usage
**lowob**'s view: the Claude build gives you more safety out of the box, and the OpenAI build gives you more freedom and a free dashboard. Which is better for you is not yet tested; the same test sheet, run on both, is what will settle it. For the wider field, see [agent SDKs compared](https://lowob.com/research/agent-sdks-compared/).

## What we'd do

1. Build the Claude version first, then this one, on the same export.
2. Check both quick-wins tables against the ground truth above.
3. Add `needs_approval=True` to `save_digest` if the digest feeds anything beyond your team.
4. Decide on tracing before you run real data: leave it on, or set the environment variable to turn it off.
5. Pick the SDK your team can maintain, not the one with the longer feature list.

Want help building your first agent? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### Can it use non-OpenAI models?

Yes. The SDK is provider-agnostic: it supports OpenAI's Responses and Chat Completions APIs and 100+ other models.

### Is tracing private?

Traces go to OpenAI's dashboard, and they aren't available under Zero Data Retention. Turn them off with the `OPENAI_AGENTS_DISABLE_TRACING=1` environment variable.

### What replaced saved prompts?

Instructions in code. OpenAI stopped supporting saved prompt objects on November 30, 2026, which is why this build reads its instructions from a file.

## Sources

- [OpenAI Agents SDK docs](https://openai.github.io/openai-agents-python/)
- [openai-agents-python, GitHub](https://github.com/openai/openai-agents-python)
- [openai-agents, PyPI](https://pypi.org/project/openai-agents/)
- [groundcontrol prices, **lowob**](https://lowob.com/research/ground-control/prices/)
- [Agent SDKs compared, **lowob**](https://lowob.com/research/agent-sdks-compared/)
- [Claude Agent SDK review, **lowob**](https://lowob.com/research/claude-agent-sdk-review/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Agent SDKs for small teams: what to pick when one developer builds](https://lowob.com/research/agent-sdks-compared/)
- [The Best AI Agent Frameworks and SDKs for 2027](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/)
- [Claude Agent SDK Review: What It Is Good For in Commercial Teams](https://lowob.com/research/claude-agent-sdk-review/)
- [OpenAI Review (2027)](https://lowob.com/synapse/tools/openai/)
