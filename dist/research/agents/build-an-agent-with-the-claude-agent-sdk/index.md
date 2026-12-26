# Build your first agent with the Claude Agent SDK

Source: https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: A complete Claude Agent SDK agent that turns a Search Console export into a weekly digest: one skill, about 50 lines of Python, locked tools, a spend cap.

**You install the Python package, write the know-how as a skill, and then call `query()` with limits on files, turns and spend. The agent below reads a Google Search Console export and writes a weekly digest of query clusters and quick wins. It can write one file, `digest.md`, and it stops at 12 turns or about $1. The script is checked against version 0.2.200 of the SDK, but lowob hasn't done a full model run yet.**

**IN SHORT:** An agent is a model that can use tools in a loop, and the SDK is the code that runs that loop for you. You give it a skill (written instructions), a short list of what it's allowed to do, and two safety limits. It does the job and writes a file, and then a person decides what to do with the result.

If you're still weighing this SDK against others, read the [review](https://lowob.com/research/claude-agent-sdk-review/) and the [tool card](https://lowob.com/synapse/tools/claude-agent-sdk/), because this page is about building it.

## Key facts

| Fact | Detail |
| --- | --- |
| Versions | Python `claude-agent-sdk` 0.2.200, needs Python 3.10 or later; TypeScript package 0.3.353 ([PyPI](https://pypi.org/project/claude-agent-sdk/), checked December 20, 2026). It ships several times a week. |
| What it is | The same tools, agent loop and context management as Claude Code, in Python and TypeScript ([Anthropic docs](https://code.claude.com/docs/en/agent-sdk/overview)) |
| Bundled CLI | The Python package bundles the Claude Code command-line program ([GitHub README](https://github.com/anthropics/claude-agent-sdk-python)) |
| Locked-down pattern | Pair `allowed_tools` with `permission_mode="dontAsk"` ([Anthropic permissions docs](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Limits | `max_turns` and `max_budget_usd` are options on `ClaudeAgentOptions` (checked in v0.2.200, [GitHub](https://github.com/anthropics/claude-agent-sdk-python)) |
| Cost line | `ResultMessage` reports `num_turns` and `total_cost_usd` ([GitHub](https://github.com/anthropics/claude-agent-sdk-python)) |
| Price | $0 for the SDK; usage at API token rates ([groundcontrol tools](https://lowob.com/research/ground-control/tools/)) |
| Sign-in | Products you offer to other people must use API-key authentication unless Anthropic has approved otherwise ([Anthropic docs](https://code.claude.com/docs/en/agent-sdk/overview)) |

## Want this? Copy this skill

You get a complete agent in two parts, a skill (the know-how) and a Python script of about 50 lines (the agent). It can read files in its own folder and write `digest.md`, it's capped at 12 turns and $1, and it logs every tool call that runs. It can read the whole folder, so keep passwords and keys out of there.

Save the skill as `.claude/skills/gsc-digest/SKILL.md` inside your project folder:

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

Then save the agent as `digest_claude.py` in the same folder:

```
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
        cwd=".",                              # starting folder; it doesn't fence Read or Write
        setting_sources=["project"],          # load .claude/skills from this folder
        skills=["gsc-digest"],                # the one skill this agent uses
        allowed_tools=["Glob", "Edit(/digest.md)"], # reads inside cwd need no rule; writes only digest.md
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

You should get a `digest.md` file, three suggested actions in the terminal and a line showing turns and cost. The script compiles, its options build without error on claude-agent-sdk 0.2.200, and the skill passes the open-format validator. The full model run hasn't been done yet, so use the numbers below as your pass mark.

This is the right answer for **lowob**'s own three-month Search Console export of 1,000 rows, worked out with plain Python on December 20, 2026. 75 queries meet the quick-win rule (at least 10 impressions, position 5 to 20), and these are the top five by impressions. Your numbers will differ, so run the same filter on your own file in a spreadsheet.

| Query | Impressions | Position |
| --- | --- | --- |
| seobility alternative | 130 | 7.44 |
| better than seobility | 114 | 7.1 |
| what is ai credit overages | 85 | 8.96 |
| zendesk relate 2027 | 83 | 5.94 |
| marketing mix modelling | 68 | 16.13 |

On your run, check three things: the three actions, the first rows of `digest.md`, and the `Turns: ... Cost: $...` line.

## Make it yours

1. **`allowed_tools`:** `Edit(/digest.md)` lets the agent write that one file. To allow a folder, add `Edit(/reports/**)`. Use `Edit` even for new files, because a path rule written as `Write(...)` [matches nothing](https://code.claude.com/docs/en/agent-sdk/permissions). Add `"Bash"` only if the skill needs to run scripts, and keep `dontAsk`.
2. **`max_turns=12` and `max_budget_usd=1.00`:** these are your brakes.
3. **The skill's quick-win rule** (at least 10 impressions, position 5 to 20): change the thresholds to suit your site.
4. **The prompt:** change the output file name, or ask for Slack-ready text.
5. **`model=`:** add it to `ClaudeAgentOptions` to pin a model, for example a smaller one for cost.

## When it goes wrong

One likely failure is a "tool call denied" message. `permission_mode="dontAsk"` refuses anything that would need approval and isn't in `allowed_tools`, such as writing a file other than `digest.md`. You can check `ResultMessage.permission_denials` to see what got refused, and then either add that one path or tool to `allowed_tools` or change the skill so it doesn't need it.

## What you're building, and the five parts

An agent can have up to five parts, which are a model, instructions, skills, tools and memory, and they all work inside a loop. This one uses the first four, and here's how it fills them in.

| Part | This agent |
| --- | --- |
| Model | The default, or pin one with `model=` |
| Instructions | The prompt plus the skill |
| Skills | `gsc-digest` |
| Tools | Read and Glob (find files) in the project folder; Write for `digest.md` only |
| Memory | None. Add last week's numbers later if you want week-on-week change |

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/build-an-agent-with-the-claude-agent-sdk-2.svg)

The card for this build.

Text version of this visual

1. Model, used. Default model
2. Instructions, used. Prompt + skill
3. Skills, used. gsc-digest
4. Tools, used. Read, Glob, Write
5. Memory, not used

![The digest agent. Steps: Queries.csv; Skill loads: gsc-digest; Read the file; Cluster + quick wins; Write digest.md; Marketing lead picks actions.](https://lowob.com/assets/agents/build-an-agent-with-the-claude-agent-sdk-1.svg)

What the script does.

Text version of this visual

1. Input: Queries.csv
2. Agent step: Skill loads: gsc-digest
3. Tool call: Read the file
4. Agent step: Cluster + quick wins
5. Tool call: Write digest.md
6. Person approves: Marketing lead picks actions

Picture Quillmoor, a made-up 12-person firm with two people in marketing. Their weekly Search Console digest is this agent. The marketing lead reads the draft and decides the three actions. The agent can't publish anything.

## Install and authenticate

Install the package with `pip install claude-agent-sdk` and export your own API key, and that's it. There's no separate command-line program to install, since the Python package ships with one.

There's one rule that matters if you ever turn this into a product. Anthropic doesn't let third parties offer claude.ai login or its rate limits without approval, so use an API key. On names, "Claude Agent" and "{YourAgentName} Powered by Claude" are allowed, and "Claude Code Agent" isn't ([Anthropic docs](https://code.claude.com/docs/en/agent-sdk/overview)).

## The skill: the know-how

A skill is a folder that holds a `SKILL.md` file, which has a short header with a name and description and then the steps in plain language. The agent reads the header at startup and only reads the body when the task needs it. That keeps the know-how out of your code, so someone in marketing can edit the thresholds without touching Python.

Look at what this skill pins down. It says what the input looks like, numbers the steps, fixes the output headings, and sets rules such as "use only numbers that are in the file". Rules like that are what let you test the result against known answers later on.

## The script, line by line

| Part of the script | What it does |
| --- | --- |
| `cwd="."` | The starting folder. Reads inside it need no approval. It isn't a fence by itself; the two permission lines below do that job |
| `setting_sources=["project"]` | Loads `.claude/skills` from this folder |
| `skills=["gsc-digest"]` | The one skill this agent may use |
| `allowed_tools=["Glob", "Edit(/digest.md)"]` | Approves finding files, and writing `digest.md` and nothing else |
| `permission_mode="dontAsk"` | Refuses anything else that would need approval, such as reading outside the folder |
| `max_turns=12`, `max_budget_usd=1.00` | Stops loops and runaway spend |
| `hooks={"PostToolUse": ...}` | Runs `log_tool_use` after every tool call that goes through |
| `query(prompt=..., options=...)` | Runs the agent and streams messages back |
| `ResultMessage` | Gives you turns and cost at the end |

![Project folder layout. An architecture map joining the parts left to right.](https://lowob.com/assets/agents/build-an-agent-with-the-claude-agent-sdk-3.svg)

Where files go.

Text version of this visual

1. Project folder: digest_claude.py; Queries.csv; digest.md; run-log.jsonl
2. .claude/skills: gsc-digest/SKILL.md
3. Link 1: digest_claude.py to gsc-digest/SKILL.md, setting_sources=project

## Locking it down: allowed tools, dontAsk, limits

It takes two lines working together. `allowed_tools` names what's approved, and `dontAsk` refuses everything else that would need a yes. The path matters here, since a bare `Read` or `Write` in that list would approve the tool anywhere on your machine, so the script names one file instead.

There are two limits to know about. Calls that never need approval still run under `dontAsk`, and those include reading files in the folder, shell commands that only read, such as `ls`, and starting a subagent. If you want to take the shell away completely, add `disallowed_tools=["Bash"]`. The other is that `allowed_tools` doesn't limit `bypassPermissions` mode at all, so never use that mode for an agent like this one ([Anthropic permissions docs](https://code.claude.com/docs/en/agent-sdk/permissions)).

![What the agent may do. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/build-an-agent-with-the-claude-agent-sdk-4.svg)

The lock-down.

Text version of this visual

- Runs alone: Read files in the folder: no rule needed
- Runs alone: Write digest.md: allowed_tools
- Needs a person: Act on the 3 recommendations: Marketing lead
- Never: Shell commands that change things: dontAsk refuses
- Never: Spend over $1 a run: max_budget_usd
- Rule: Anything that needs approval and isn't allowed is refused.

## Logging and cost

The `log_tool_use` hook writes one line per tool call to `run-log.jsonl`. A hook is a function your program runs at a fixed point in the loop, and the model doesn't get to skip it. That file is your audit trail of what the agent read and wrote, and in what order. Refused calls don't run, so you'll find those in `permission_denials`.

For cost, the `ResultMessage` at the end of the run carries `total_cost_usd`, which is the SDK's own estimate, so check your real spend in the Anthropic Console. For a weekly job, multiply your first real run by four or five to get a monthly figure.

## Testing against known answers

Test it the way you'd test a new hire, on a task where you already know the answer. Before you run it, filter your export in a spreadsheet to at least 10 impressions and position 5 to 20, then count the rows and note the top five. Compare those with the agent's quick-wins table (on **lowob**'s file that's 75 rows). If the agent invents a number, it's broken its "only numbers in the file" rule, so tighten the skill and run it again.

![The expected run. A numbered trace of each step the agent takes.](https://lowob.com/assets/agents/build-an-agent-with-the-claude-agent-sdk-5.svg)

The steps to expect, using **lowob**'s file as the example.

Text version of this visual

- Think: Plan from the skill
- Tool call: Read Queries.csv: 1,000 rows
- Think: Cluster; find 75 quick wins
- Tool call: Write digest.md
- Done: Reply with 3 actions + cost

## Next: run it every Monday

Once the digest is right, you can stop running it by hand. Where it runs matters, because your laptop, a scheduled server and a Cloudflare Worker each suit different jobs, and [where to run an agent](https://lowob.com/research/agents/where-to-run-an-agent/) goes through them. The same agent is also built with OpenAI's SDK in [the OpenAI version](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/), and if nobody on your team codes, there's [a no-code version in n8n](https://lowob.com/research/agents/build-an-agent-in-n8n/). For the wider comparison, see [agent SDKs compared](https://lowob.com/research/agent-sdks-compared/).

## What we'd do

1. Run the agent on a small export first (50 rows), then on your full file.
2. Check the quick-wins table against your own count before you trust any other part.
3. Keep `dontAsk`, the one-file write rule and both limits. Loosen one at a time, only when a denial tells you to.
4. Read `run-log.jsonl` after every early run.
5. Pick one person who owns the digest and acts on it. The agent drafts; it never publishes.

## Common questions

### Python or TypeScript?

Both are supported. This guide uses Python 3.10 or later, and the TypeScript package needs Node 18 or later.

### Can I use my Claude subscription?

Yes for your own runs, but not for a product you offer to other people. Signed in with a Claude plan, the SDK draws on that plan's usage limits ([Anthropic's billing article](https://support.claude.com/en/articles/15036540-use-the-agent-sdk-with-your-claude-plan), read December 14, 2026). Max, Ultra and Team plans also come with monthly API credits, $100 on Max, $200 on Ultra and up to $500 pooled on Team, and those cover the SDK when you run it with an API key from the linked Console organization ([**lowob**'s SDK page](https://lowob.com/synapse/tools/claude-agent-sdk/)). For a product, use API-key authentication, since Anthropic doesn't allow third parties to offer claude.ai login without its approval.

### Does it cost anything?

The SDK is free, and with an API key, as in this build, you pay API token rates for the work the model does. The `Cost:` line at the end of each run is a client-side estimate, so check your real spend in the Console.

### Can I call it "Claude Code"?

No. You can use "Claude Agent", but "Claude Code Agent" isn't allowed. Name your agent for what it does.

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
- [Build the same agent with the OpenAI Agents SDK](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/) Building agents

## Next move

Run it once on last week's export and see whether you'd act on the three suggestions. If you'd like help building it, [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) starts with a free one-hour call, then an audit from $1,000.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-build-an-agent-with-the-claude-agent-sdk) Starts with a free one-hour consultation.

## Sources

- [Claude Agent SDK overview, Anthropic](https://code.claude.com/docs/en/agent-sdk/overview)
- [Agent SDK permissions, Anthropic](https://code.claude.com/docs/en/agent-sdk/permissions)
- [claude-agent-sdk-python, GitHub](https://github.com/anthropics/claude-agent-sdk-python)
- [claude-agent-sdk, PyPI](https://pypi.org/project/claude-agent-sdk/)
- [groundcontrol tools, **lowob**](https://lowob.com/research/ground-control/tools/)
- [Claude Agent SDK review, **lowob**](https://lowob.com/research/claude-agent-sdk-review/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Build your first agent with the Claude Agent SDK. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the monthly API credits that some Claude plans include for SDK runs, and a link to the no-code version of this agent.
- December 23, 2026: Added when you can use a Claude plan with the SDK, and that starting a subagent also skips approval.
- December 20, 2026: First published.
