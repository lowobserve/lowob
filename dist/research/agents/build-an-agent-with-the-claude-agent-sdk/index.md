# Build your first agent with the Claude Agent SDK

Source: https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A complete Claude Agent SDK agent that turns a Search Console export into a weekly digest: one skill, about 50 lines of Python, locked tools, a spend cap.

<section id="answer">

**To build an agent with the Claude Agent SDK, install the Python package, write a skill with the know-how, then call `query()` with options that name the allowed tools, the skill, a turn limit and a spend limit. The agent below does one real job: it reads a Google Search Console export and writes a weekly digest of query clusters and quick wins. It was checked against version 0.2.200 of the SDK, but its model run is still to test as of December 20, 2026.**

</section>

**IN SHORT:** An agent is a model that can use tools in a loop, and the SDK is the code that runs that loop for you. You give it a skill (written instructions), three tools and two safety limits. It does the job and writes a file, and a person decides what to do with the result.

## Key facts

| Fact | Detail |
|---|---|
| Versions | Python `claude-agent-sdk` 0.2.200, needs Python 3.10 or later; TypeScript package 0.3.353 ([PyPI](https://pypi.org/project/claude-agent-sdk/), checked December 20, 2026). It ships several times a week. |
| What it is | The same tools, agent loop and context management as Claude Code, in Python and TypeScript ([Anthropic docs](https://code.claude.com/docs/en/agent-sdk/overview)) |
| Bundled CLI | The Python package bundles the Claude Code command-line program ([GitHub README](https://github.com/anthropics/claude-agent-sdk-python)) |
| Locked-down pattern | Pair `allowed_tools` with `permission_mode="dontAsk"` ([Anthropic permissions docs](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Limits | `max_turns` and `max_budget_usd` are options on `ClaudeAgentOptions` (checked in v0.2.200, [GitHub](https://github.com/anthropics/claude-agent-sdk-python)) |
| Cost line | `ResultMessage` reports `num_turns` and `total_cost_usd` ([GitHub](https://github.com/anthropics/claude-agent-sdk-python)) |
| Price | $0 for the SDK; usage at API token rates ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Sign-in | Products built on the SDK must use API-key authentication ([Anthropic docs](https://code.claude.com/docs/en/agent-sdk/overview)) |

## Want this? Copy this skill

This is a complete agent in two parts: a skill (the know-how) and a Python script of about 50 lines (the agent). It is locked down to three tools (Read, Glob, Write), capped at 12 turns and $1, and it logs every tool call.

Save the skill as `.claude/skills/gsc-digest/SKILL.md` inside your project folder:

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

Then save the agent as `digest_claude.py` in the same folder:

```python
"""Weekly Search Console digest, built with the Claude Agent SDK (Python).

Run:  pip install claude-agent-sdk
      export ANTHROPIC_API_KEY=...        # your own API key
      python digest_claude.py Queries.csv
"""
import json
import sys
import time

import anyio
from claude_agent_sdk import (
    AssistantMessage,
    ClaudeAgentOptions,
    HookMatcher,
    ResultMessage,
    TextBlock,
    query,
)


async def log_tool_use(input_data, tool_use_id, context):
    # Append one line per tool call to run-log.jsonl (the agent's audit trail).
    with open("run-log.jsonl", "a") as f:
        f.write(json.dumps({
            "time": time.strftime("%Y-%m-%dT%H:%M:%S"),
            "tool": input_data.get("tool_name"),
            "input": input_data.get("tool_input"),
        }) + "\n")
    return {}


async def main(csv_path: str) -> None:
    options = ClaudeAgentOptions(
        cwd=".",                              # the folder the agent may work in
        setting_sources=["project"],          # load .claude/skills from this folder
        skills=["gsc-digest"],                # the one skill this agent uses
        allowed_tools=["Read", "Glob", "Write"],
        permission_mode="dontAsk",            # anything not allowed above is refused
        max_turns=12,                         # stop runaway loops
        max_budget_usd=1.00,                  # stop runaway spend
        hooks={"PostToolUse": [HookMatcher(hooks=[log_tool_use])]},
    )
    prompt = (
        f"Use the gsc-digest skill on {csv_path}. "
        "Save the digest to digest.md, then reply with the three things to do this week."
    )
    async for message in query(prompt=prompt, options=options):
        if isinstance(message, AssistantMessage):
            for block in message.content:
                if isinstance(block, TextBlock):
                    print(block.text)
        elif isinstance(message, ResultMessage):
            print(f"\nTurns: {message.num_turns}  Cost: ${message.total_cost_usd}")


if __name__ == "__main__":
    anyio.run(main, sys.argv[1] if len(sys.argv) > 1 else "Queries.csv")
```

## Try it in 5 minutes

1. Run `pip install claude-agent-sdk`. You need Python 3.10 or later, and the command-line program it relies on comes bundled.
2. Set your API key: `export ANTHROPIC_API_KEY=...`. Products built on the SDK must use an API key, not a claude.ai login.
3. Export **Queries.csv** from Search Console (Performance, then Export) into the project folder.
4. Run `python digest_claude.py Queries.csv`.
5. No code? The skill alone works in Claude. Paste it, attach Queries.csv and say "Use gsc-digest on this file."

## What you should see

The model run has not been done yet, so **lowob** can't show you real output. The script compiles, and its options build without error on claude-agent-sdk 0.2.200. The skill passes the open-format validator. Treat everything below as the pass rule, not as a result.

**lowob** computed the answer directly from a real three-month **lowob** Search Console export (1,000 rows) with plain Python on December 20, 2026. So the agent's "Quick wins" table has to match this: 75 queries meet the rule (at least 10 impressions, position 5 to 20), and the top five by impressions are:

| Query | Impressions | Position |
|---|---|---|
| seobility alternative | 130 | 7.44 |
| better than seobility | 114 | 7.1 |
| what is ai credit overages | 85 | 8.96 |
| zendesk relate 2027 | 83 | 5.94 |
| marketing mix modelling | 68 | 16.13 |

When it runs for real, the output to check is the three things to do this week, the first rows of `digest.md` and the `Turns: ... Cost: $...` line. **lowob** will replace this section with the logged run.

## Make it yours

1. **`allowed_tools`:** add `"Bash"` only if the skill needs to run scripts, and keep `dontAsk`.
2. **`max_turns=12` and `max_budget_usd=1.00`:** these are your brakes.
3. **The skill's quick-win rule** (at least 10 impressions, position 5 to 20): change the thresholds to suit your site.
4. **The prompt:** change the output file name, or ask for Slack-ready text.
5. **`model=`:** add it to `ClaudeAgentOptions` to pin a model, for example a smaller one for cost.

## When it goes wrong

The usual failure is a "tool call denied" message. `permission_mode="dontAsk"` refuses anything not in `allowed_tools`, such as a `Bash` call. The one-line fix: check `ResultMessage.permission_denials`, then either add the tool to `allowed_tools` or change the skill so it doesn't need it.

## What you're building, and the five parts

The agent has five parts: a model, instructions, skills, tools and memory, all running inside a loop. Here is how this one fills them.

| Part | This agent |
|---|---|
| Model | The default, or pin one with `model=` |
| Instructions | The prompt plus the skill |
| Skills | `gsc-digest` |
| Tools | Read, Glob, Write only |
| Memory | None. Add last week's numbers later if you want week-on-week change |

Visual: This agent's five parts

1. Model, used. Default model
2. Instructions, used. Prompt + skill
3. Skills, used. gsc-digest
4. Tools, used. Read, Glob, Write
5. Memory, not used
Visual: The digest agent

1. Input: Queries.csv
2. Agent step: Skill loads: gsc-digest
3. Tool call: Read the file
4. Agent step: Cluster + quick wins
5. Tool call: Write digest.md
6. Person approves: Marketing lead picks actions
Picture Quillmoor, a made-up 12-person firm with two people in marketing. Their weekly Search Console digest is this agent. The marketing lead reads the draft and decides the three actions. The agent can't publish anything.

## Install and authenticate

Install the package with `pip install claude-agent-sdk` and export your own API key. That's it. You don't install a separate command-line program, because the Python package ships with one.

One rule matters if you ever turn this into a product: Anthropic doesn't let third parties offer claude.ai login or its rate limits without approval. Use an API key. On names, "Claude Agent" and "{YourAgentName} Powered by Claude" are allowed, and "Claude Code Agent" is not ([Anthropic docs](https://code.claude.com/docs/en/agent-sdk/overview)).

## The skill: the know-how

A skill is a folder holding a `SKILL.md` file: a short header with a name and description, then plain-language steps. The agent reads the header at startup and the body only when the task needs it. That keeps the know-how out of your code, so a marketing person can edit the thresholds without touching Python.

Look at what this skill pins down. It says what the input looks like, numbers the steps, fixes the output headings, and sets rules such as "use only numbers that are in the file". Rules like that are what let you test the result against known answers later.

## The script, line by line

| Part of the script | What it does |
|---|---|
| `cwd="."` | The folder the agent works in |
| `setting_sources=["project"]` | Loads `.claude/skills` from this folder |
| `skills=["gsc-digest"]` | The one skill this agent may use |
| `allowed_tools=[...]` | Pre-approves Read, Glob and Write |
| `permission_mode="dontAsk"` | Refuses everything else instead of asking |
| `max_turns=12`, `max_budget_usd=1.00` | Stops loops and runaway spend |
| `hooks={"PostToolUse": ...}` | Runs `log_tool_use` after every tool call |
| `query(prompt=..., options=...)` | Runs the agent and streams messages back |
| `ResultMessage` | Gives you turns and cost at the end |

Visual: Project folder layout

1. Project folder: digest_claude.py; Queries.csv; digest.md; run-log.jsonl
2. .claude/skills: gsc-digest/SKILL.md
3. Link 1: digest_claude.py to gsc-digest/SKILL.md, setting_sources=project

## Locking it down: allowed tools, dontAsk, limits

Pair a short tool list with `dontAsk` and the agent can only do what you named. Without `dontAsk`, an SDK app starts in `default` mode, where a call that needs approval is denied unless something approves it. With `dontAsk`, the refusal is explicit and shows up in `permission_denials`.

Listing a tool in `allowed_tools` approves it but doesn't remove the others, which is why the mode matters. And `allowed_tools` doesn't constrain `bypassPermissions` mode at all, so never use that mode for an agent like this one ([Anthropic permissions docs](https://code.claude.com/docs/en/agent-sdk/permissions)).

Visual: What the agent may do

1. Runs alone: Read files in the folder: allowed_tools
2. Runs alone: Write digest.md: allowed_tools
3. Needs a person: Act on the 3 recommendations: Marketing lead
4. Never: Run shell commands: dontAsk refuses
5. Never: Spend over $1 a run: max_budget_usd
6. Rule: Anything not allowed is refused, not asked.

## Logging and cost

The `log_tool_use` hook writes one line per tool call to `run-log.jsonl`. A hook is a function your program runs at a fixed point in the loop, not something the model decides. That file is your audit trail: what the agent read, what it wrote, in what order.

For cost, the `ResultMessage` at the end of the run carries `total_cost_usd`. Put the figure from your first real run into a cost calculator. **lowob** won't print a number until **lowob** has run it.

## Testing against known answers

Test it the way you'd test a new hire: on a task where you already know the answer. **lowob** computed the ground truth above. Run the agent on the same export, then check the quick-wins table against it: 75 rows, with the top five in the order shown. If the agent invents a number, the skill's "only numbers in the file" rule failed, and you tighten the skill.

Visual: The expected run

1. Think: Plan from the skill
2. Tool call: Read Queries.csv: 1,000 rows
3. Think: Cluster; find 75 quick wins
4. Tool call: Write digest.md
5. Done: Reply with 3 actions + cost

## Next: run it every Monday

Once the digest is right, stop running it by hand. Where it runs matters: your laptop, a scheduled server or a Cloudflare Worker each suit different jobs. See [where to run an agent](https://lowob.com/research/agents/where-to-run-an-agent/). To see the same agent built with OpenAI's SDK, read [the OpenAI version](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/), and for the wider comparison, [agent SDKs compared](https://lowob.com/research/agent-sdks-compared/).

## What we'd do

1. Run the agent on a small export first (50 rows), then on your full file.
2. Check the quick-wins table against your own count before you trust any other part.
3. Keep `dontAsk`, three tools and both limits. Loosen one at a time, only when a denial tells you to.
4. Read `run-log.jsonl` after every early run.
5. Pick one person who owns the digest and acts on it. The agent drafts; it never publishes.

Want this agent running on your own data, tested and scheduled? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### Python or TypeScript?

Both are supported. This guide uses Python 3.10 or later, and the TypeScript package needs Node 18 or later.

### Can I use my Claude subscription?

For a product, no. Use API-key authentication. Anthropic doesn't allow third-party products to use claude.ai login.

### Does it cost anything?

The SDK is free. You pay API token rates for the model's work, and the `Cost:` line at the end of each run shows what that run cost.

### Can I call it "Claude Code"?

No. "Claude Agent" is allowed, and "Claude Code Agent" is not. Name your agent for what it does.

## Sources

- [Claude Agent SDK overview, Anthropic](https://code.claude.com/docs/en/agent-sdk/overview)
- [Agent SDK permissions, Anthropic](https://code.claude.com/docs/en/agent-sdk/permissions)
- [claude-agent-sdk-python, GitHub](https://github.com/anthropics/claude-agent-sdk-python)
- [claude-agent-sdk, PyPI](https://pypi.org/project/claude-agent-sdk/)
- [groundcontrol prices, **lowob**](https://lowob.com/research/ground-control/prices/)
- [Claude Agent SDK review, **lowob**](https://lowob.com/research/claude-agent-sdk-review/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Claude Agent SDK Review: What It Is Good For in Commercial Teams](https://lowob.com/research/claude-agent-sdk-review/)
- [Claude Agent SDK Review (2027)](https://lowob.com/synapse/tools/claude-agent-sdk/)
- [Agent SDKs for small teams: what to pick when one developer builds](https://lowob.com/research/agent-sdks-compared/)
- [The Best AI Agent Frameworks and SDKs for 2027](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/)
- [The Best SEO Tools for 2027](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/)
