# Agent SDKs for small teams: what to pick when one developer builds

Source: https://lowob.com/research/agent-sdks-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-11-29
Updated: 2026-12-24
Function: Strategy

> Summary: Claude's SDK caps spend per run in dollars, LangGraph and CrewAI hold approvals for days, OpenAI's sets approval per tool. Four compared for small teams.

**Pick the Claude Agent SDK if you want a dollar cap on every run. Pick LangGraph or CrewAI if a run has to wait days for someone's approval. Pick the OpenAI Agents SDK if you want approval switched on tool by tool, with one setting. You can start free with all four, so the real cost is the model, the hosting and your developer's time.**

**IN SHORT:** An SDK (software development kit) is a code library for building an agent yourself, and it's the step up from a no-code builder when you need finer control. There are three things to check first, which are whether a person can approve risky actions, whether you can cap spend per run and whether it comes in a language your developer already uses. Then run 20 of your own tasks through your top two.

New to the idea? Start with [what an agent framework is](https://lowob.com/research/what-is-an-agent-framework/). Leaning toward Claude already? Read the [Claude Agent SDK review](https://lowob.com/research/claude-agent-sdk-review/). For the wider tool list, see the [agent frameworks, SDKs and standards stack](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/).

## The SDKs side by side

"State" is what the agent remembers about a run in progress. "Recovery" is how it picks up again after a crash or a long wait.

|  | Claude Agent SDK | OpenAI Agents SDK | LangGraph | CrewAI |
| --- | --- | --- | --- | --- |
| **Pick it for** | A dollar cap per run | Approval set tool by tool | Long waits and restarts | Long waits, with a team of agents |
| **Price** | $0 for the SDK; usage at API token rates, or from a Claude plan's limits if you sign in with one ([groundcontrol](https://lowob.com/synapse/tools/claude-agent-sdk/)) | Free ([groundcontrol](https://lowob.com/research/ground-control/)) | Free, open source; LangSmith Plus, an optional paid layer, is $39 a seat a month ([groundcontrol](https://lowob.com/synapse/tools/langgraph/)) | Free plan; paid price not published ([groundcontrol](https://lowob.com/research/ground-control/)) |
| **Spend cap** | `max_budget_usd` per run, plus `max_turns` ([GitHub](https://github.com/anthropics/claude-agent-sdk-python)) | No dollar cap confirmed; `max_turns` stops a run at 10 turns by default ([docs](https://openai.github.io/openai-agents-python/running_agents/)) | Not confirmed | Not confirmed |
| **Human approval** | Permission rules, modes and a `canUseTool` callback; hooks can block any call ([docs](https://code.claude.com/docs/en/agent-sdk/permissions)) | `needs_approval=True` on a tool pauses the run; approve or reject, then resume ([docs](https://openai.github.io/openai-agents-python/human_in_the_loop/)) | `interrupt()` pauses; `Command(resume=...)` continues; needs a checkpointer | `@human_feedback` (CrewAI 1.8.0+) pauses a Flow |
| **State** | Session transcript written to disk as JSONL | Sessions hold the conversation; `RunState` can be saved | Graph state saved as checkpoints per thread | Flow state with an ID; `@persist` saves it |
| **Recovery** | `resume` by session ID; restores the conversation only, and file checkpointing reverts edits | Restore `RunState` from JSON and run again | Resume from the last checkpoint on the same thread | Resume with `kickoff(inputs={"id": ...})` |
| **Run log** | `ResultMessage` reports turns, time and cost; exports to OpenTelemetry tools (traces in beta) | Tracing on by default; not for organizations on Zero Data Retention ([docs](https://openai.github.io/openai-agents-python/tracing/)) | LangSmith, or export to other tools | Built-in tracing to CrewAI AMP, its hosted platform |
| **MCP (the standard plug for tools)** | Built in | Works alongside function tools | Adapter, in beta | `mcps` field on agents, or an adapter |
| **Hosting** | Your own server; Anthropic's Managed Agents is a separate hosted option | Your own Python app | Your own server, or LangSmith Deployment | Your own server, or CrewAI AMP |
| **License** | Python package's code is MIT, and use falls under Anthropic's Commercial Terms ([GitHub](https://github.com/anthropics/claude-agent-sdk-python)) | MIT | MIT | MIT |

The LangGraph and CrewAI details, and the state, recovery, MCP and hosting rows, were last checked December 8, 2026.

Three more are free too. Pydantic AI can cap a run in dollars through `SpendLimits` in its [Harness package](https://pydantic.dev/docs/ai/harness/spend/), which is still pre-1.0, so expect changes. Google ADK suits a team that's already on Google Cloud, and the [framework ranking](https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/) covers it. That ranking puts LangGraph first because saving and resuming state carries the most weight there, while this page starts from what one developer needs. **lowob** hasn't compared the Vercel AI SDK in depth yet.

## Want this? Copy this skill

Choose an agent SDK (a code library for building agents) against your own needs: one developer, a human approval step, a spend cap and a way to test. Paste the table. The skill shortlists the options and writes the 20-task test.

![From a table to an SDK trial. Steps: Needs and the table; Drop tools that fail a must; Score; unknown stays unknown; Developer chooses; person approves spend; Shortlist and test.](https://lowob.com/assets/agents/agent-sdks-for-small-teams-1.svg)

The agent flow.

Text version of this visual

1. Input: Needs and the table
2. Agent step: Drop tools that fail a must
3. Person reviews: Score; unknown stays unknown
4. Person approves: Developer chooses; person approves spend
5. Output: Shortlist and test

```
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

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```
Shortlist for the company (12 people, one developer). Job: a lead agent with helpers that drafts the weekly report. Must: documented approval step, a spend cap, Python or TypeScript. Table:
- Claude Agent SDK | price: "$0 for the SDK; usage at API token rates" | notes: spend cap `max_budget_usd` documented; subagents documented; permissions and allowed tools documented (docs read 2026-12-20)
- OpenAI Agents SDK | price: "Free" | notes: handoffs and agents-as-tools documented; approval wording not read
- LangGraph | price: "Free, open source (MIT); LangSmith Plus optional at $39 a seat a month" | notes: not read this session
- CrewAI | price: "Free plan; paid price not published" | notes: not read this session
- Pydantic AI | price: "Free" | notes: not read this session
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above. The skill only knows what's in the table you paste. A fact that's missing from the table shows as unknown, even where this page has it.

```
| Tool | Price (as in table) | Approval (must) | Spend cap (must) | Language (must) | Unknowns |
| Claude Agent SDK | $0 for the SDK; usage at API token rates | 2 (permissions documented) | 2 (max_budget_usd) | 2 | none for these criteria |
| OpenAI Agents SDK | Free | unknown | unknown | 2 | approval step, spend cap |
| LangGraph | Free, open source (MIT); LangSmith Plus optional at $39 a seat a month | unknown | unknown | 2 | everything but price |
| CrewAI | Free plan; paid price not published | unknown | unknown | 2 | everything but price |
| Pydantic AI | Free | unknown | unknown | 2 | everything but price |

Trial these: Claude Agent SDK (all three musts documented); OpenAI Agents SDK (check approval and cap).
Dropped, and why: none fail a must; Pydantic AI stays unknown until its docs are read. LangGraph and CrewAI approval steps are described further down, as checked December 8.
The 20-task test: 20 past weekly-report tasks, a pass rule each, the same sheet for each SDK, one row that must refuse to send.
```

The OpenAI row says "unknown" because the pasted table left out its `needs_approval` setting. Add that from the comparison above and the score changes. The same goes for LangGraph and CrewAI. The LangGraph price was corrected in both boxes after the test, since LangGraph itself is free and $39 a seat is LangSmith Plus, an optional add-on. Price isn't a must here, so the shortlist is the same either way.

![A feature list versus a shortlist. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/agent-sdks-for-small-teams-3.svg)

The real test run.

Text version of this visual

1. Before (Feature list): "Five SDKs with tools, memory, tracing and handoffs."
2. After (Shortlist): Trial the Claude Agent SDK (cap and approval documented); the rest are unknown.

## Make it yours

- Replace the criteria with your own five (mark each "must" or "nice").
- Paste a fresh table when prices change. The skill never converts or adds prices.
- Add a budget line in your own units.
- Run the 20-task test it writes before you pay for anything.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It recommends a tool with an unknown key fact. | The rule says trial, not final choice. Keep it. |
| It converts or adds prices. | Prices are quoted as written, and the units differ. |
| It scores from memory. | It may use only the table and your notes. Add the vendor's page to the table. |

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/agent-sdks-for-small-teams-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Any capable chat model
2. Instructions, used. Only use the table
3. Skills, used. agent-tool-shortlist (new)
4. Tools, not used
5. Memory, not used

## What is an SDK, and when is a builder enough?

An SDK is a library your developer calls from code. A no-code builder is enough when nobody codes and the builder has an approval step, and **lowob**'s [comparison of no-code agent builders](https://lowob.com/research/agents/no-code-ai-agent-builders-compared/) covers those. Choose an SDK when you need a hard spend cap, your own tools or a custom approval flow. If you're not sure, try the builder first, because it costs you less developer time to find out.

## What are the must-haves for a small team?

There are three, and in order they're an approval step, a spend cap, and a language your developer already uses. Tracing (a record of each step in a run) and a free price are nice to have. Take Quillmoor, an invented 12-person company with one developer, which wants a lead agent with helper agents that drafts the weekly report. Its musts are approval, a cap, and Python or TypeScript. The Claude and OpenAI SDKs [come in both](https://lowob.com/research/what-is-an-sdk/). LangGraph does too, with [Python](https://docs.langchain.com/oss/python/langgraph/overview) and [TypeScript](https://docs.langchain.com/oss/javascript/langgraph/overview) docs. CrewAI's [install page](https://docs.crewai.com/en/installation) only covers Python, version 3.10 up to but not including 3.14, so leave it off the shortlist if your developer works in TypeScript.

If you plan on helper agents, keep in mind that Claude's [subagents](https://code.claude.com/docs/en/agent-sdk/subagents) don't see the parent's conversation, which means the lead agent has to pass on everything the helper needs.

## What does running one cost?

The SDK is free to start with, so its price doesn't decide anything. What you pay is two separate bills, model tokens at the provider's rates and hosting, so budget for each on its own line. As a guide, the account research brief worked out in **lowob**'s [Claude Agent SDK review](https://lowob.com/research/claude-agent-sdk-review/) comes to about $0.27 a run, or about $108 a month for 400 of them before hosting. If you sign in with a Claude plan instead of an API key, the Claude Agent SDK [draws on that plan's limits](https://lowob.com/synapse/tools/claude-agent-sdk/). For more worked numbers, see [what a small agent team costs each month](https://lowob.com/research/agents/what-a-small-agent-team-costs-each-month/).

## How do approval and spend caps work?

In the Claude Agent SDK, `max_budget_usd` caps spend for a run and `max_turns` caps its length. For approval, use `default` mode with a `canUseTool` callback (`can_use_tool` in Python), which asks your person about each call that needs approval and isn't already allowed. Put only harmless tools in `allowed_tools`, because a tool listed there by name is approved before the callback ever runs. If nothing should ever ask, use `dontAsk` mode, which refuses instead. And avoid `bypassPermissions`, because `allowed_tools` doesn't limit it, though a deny rule still does ([docs](https://code.claude.com/docs/en/agent-sdk/permissions)).

In OpenAI's SDK, `max_turns` limits turns and not dollars, and you'll want a budget set with your model provider as well. Whichever SDK you pick, block or gate the tools that send, pay and delete, and then test it with a task the agent must refuse. A person approves every send, post, payment, deletion or change to live data. The full setup is in [how to set an agent's permissions](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/).

## How do you review what a run did?

Log every run. In the Claude Agent SDK, `ResultMessage` carries `total_cost_usd`, so each run can write its own cost line (it's an estimate, so check it against your Console bill), and OpenAI's SDK has tracing on by default, though not for organizations on Zero Data Retention. If you want a trace store and dashboards, see **lowob**'s [observability tools comparison](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

![Which SDK path?. A decision tree that ends in a recommendation for each branch.](https://lowob.com/assets/agents/agent-sdks-for-small-teams-4.svg)

Which SDK path?

Text version of this visual

- Question: Does a builder cover the job?
- If yes: Answer: Use the builder: Use a no-code builder.
- If no: Question: Is a documented approval and spend cap available?
- If yes: Answer: Trial the SDK: Run the 20-task test.
- If no: Answer: Unknown: read the docs first

## What is the 20-task test?

Take twenty real past tasks, write a pass rule for each and run the same sheet on every SDK. Add one task where the agent must decline to send something. Quillmoor's developer would trial two SDKs on 20 weekly-report tasks and keep the one where the spend cap and the approval step both work. Log the cost of each run as you go, so you can compare that too.

## What lowob would do

1. Write your three musts and mark approval as one.
2. Check those three against the table above, then against the vendor's own docs. Mark anything you can't find as unknown.
3. Paste it into the skill and take the top two to a trial.
4. Build 20 real tasks, plus one the agent must refuse.
5. Set `max_budget_usd` , or a budget with your model provider if your SDK has no cap, and log the cost of every run.
6. A person picks. The agent never signs up or pays.

## Why state and recovery decide it

An agent is a loop where the model picks a step, a tool runs, and the result goes back to the model. Demos run the loop once and it works, but production runs it thousands of times, and some of those runs fail halfway on a timeout, a rate limit, or a human who takes two days to approve a refund.

The question that matters is what happens next, whether you can resume from step four or have to start again and send the email twice. That depends on who owns state, which could be the framework, a database you pick, or your own code. Read [what an agent framework is](https://lowob.com/research/what-is-an-agent-framework/) for the basics.

## The same task, built four ways

Say you have a renewal agent that reads an account's usage, drafts a renewal email with a discount, waits for a manager to approve the discount, then sends it and logs the result in the CRM. The approval might take two days. These designs were last checked December 8, 2026.

| Step | LangGraph | CrewAI | OpenAI Agents SDK | Claude Agent SDK |
| --- | --- | --- | --- | --- |
| Read usage, draft email | Two nodes in a graph | A Crew inside a Flow step | An agent with a usage tool | One `query()` with a CRM MCP server |
| Pause for approval | `interrupt()` in the approve node; Postgres checkpointer saves state | `@human_feedback` on the approve step, with `@persist` | Mark the send tool `needs_approval=True`; store `RunState` as JSON on your server | A `canUseTool` callback or ask rule on the send tool; store the session ID |
| Two days later | Invoke with `Command(resume=...)` and the same `thread_id` | `kickoff(inputs={"id": ...})` | `RunState.from_json(...)`, approve, `Runner.run(...)` | `resume=session_id`; across hosts, use a `SessionStore` |
| Avoid double-send | Keep the send after the interrupt; idempotency key on the send | Idempotency key on the send | Idempotency key (the docs say so) | Idempotency key; a hook can block repeat sends |

An idempotency key is an ID attached to an action so that repeating it has no extra effect, and you need one because a resumed run can repeat work. In LangGraph, a node restarts from its beginning when you resume after an interrupt, so any code before `interrupt()` runs again. OpenAI's docs give a similar warning, that approval doesn't guarantee a tool runs exactly once after a crash.

What this shows is that LangGraph and CrewAI were built for the "wait two days" case. The OpenAI Agents SDK supports it if you store and protect the run state yourself. The Claude Agent SDK can do it too, but its approval model is built around tool permissions in a live session, and session files live on the machine that created them. To resume on another host you add a `SessionStore`, or, as the docs suggest, capture the results as application state and pass them into a fresh session.

## When to use none of them

Don't use an agent framework if you can draw the flowchart in advance. If the renewal email is always "pull usage, fill template, send for approval", that's a workflow with one model call in it, and plain code or a workflow tool is cheaper, faster and easier to audit. See [workflow automation vs AI agents](https://lowob.com/research/workflow-automation-vs-ai-agents/) and [build vs buy for AI agents](https://lowob.com/research/build-vs-buy-ai-agents/).

Use an agent when the next step genuinely depends on what the last one found.

## Common questions

### Are agent SDKs free?

Yes, you can start free with every one on this page, though LangSmith and CrewAI also sell paid plans and you still pay for the model and hosting.

### Which SDK has a spend cap?

The Claude Agent SDK has one, with `max_budget_usd`. Pydantic AI has one too, in its pre-1.0 [Harness package](https://pydantic.dev/docs/ai/harness/spend/), where the request that crosses the line still finishes, so spend can go slightly over. **lowob** hasn't confirmed a dollar cap in the others.

### Do I need an SDK?

Only if no-code builders can't do the job. A good place to start is [the builder comparison](https://lowob.com/research/agents/no-code-ai-agent-builders-compared/).

In this series · **lowob** AGENTS · Module 8: Best options

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [No-code AI agent builders compared: what a 12-person team can build without a developer](https://lowob.com/research/agents/no-code-ai-agent-builders-compared/) Best options
- [Best MCP servers for content, SEO and site work: what a small team can connect safely](https://lowob.com/research/agents/best-mcp-servers-for-content-seo-and-site-work/) Best options
- [Best AI models for agents: cost, speed and tool use (and how to test them for your job)](https://lowob.com/research/agents/best-ai-models-for-agents-cost-speed-and-tool-use/) Best options
- [Agent memory tools compared: what to try after a plain text file](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/) Best options
- [Agent observability tools compared: tracing, cost and review for small teams](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) Best options
- [Browser and computer-use agents compared: when an agent should click for you](https://lowob.com/research/agents/browser-and-computer-use-agents-compared/) Best options
- [Where to host AI agents compared: a table for small teams](https://lowob.com/research/agents/where-to-host-ai-agents-compared/) Best options
- [What a small agent team costs each month: an illustrative bill of materials](https://lowob.com/research/agents/what-a-small-agent-team-costs-each-month/) Best options
- [Agent security tools for small teams: what to add after a policy table](https://lowob.com/research/llm-guardrails-tools/) Best options

## Next move

Write down one job your developer could hand to an agent, and the one action in it that must never happen without a yes. That tells you which SDK to trial. If you'd like help building it, **lowob** SYNAPSE starts with a free one-hour call, then an audit from $1,000.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-agent-sdks-for-small-teams) Starts with a free one-hour consultation.

## Sources

- [Claude Agent SDK subagents](https://code.claude.com/docs/en/agent-sdk/subagents)
- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python)
- [OpenAI Agents SDK: running agents](https://openai.github.io/openai-agents-python/running_agents/)
- [OpenAI Agents SDK: human in the loop](https://openai.github.io/openai-agents-python/human_in_the_loop/)
- [OpenAI Agents SDK: tracing](https://openai.github.io/openai-agents-python/tracing/)
- [Pydantic AI Harness: spend limits](https://pydantic.dev/docs/ai/harness/spend/)
- [Claude Help Center: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code skills docs](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [groundcontrol](https://lowob.com/research/ground-control/)
- [Claude Agent SDK on **lowob** SYNAPSE](https://lowob.com/synapse/tools/claude-agent-sdk/)
- [LangGraph on **lowob** SYNAPSE](https://lowob.com/synapse/tools/langgraph/)
- [Claude Agent SDK review](https://lowob.com/research/claude-agent-sdk-review/)
- [Agent frameworks, SDKs and standards](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/)
- [No-code agent builders stack](https://lowob.com/synapse/stack/no-code-agent-builders/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Agent SDKs for small teams: what to pick when one developer builds. **lowob**. Published November 29, 2026, updated December 24, 2026. [https://lowob.com/research/agent-sdks-compared/](https://lowob.com/research/agent-sdks-compared/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 24, 2026: Added which languages LangGraph and CrewAI support.
- December 23, 2026: Added a worked cost per run, how the Claude Agent SDK bills if you sign in with a Claude plan, and which SDKs come in Python and TypeScript.
- December 23, 2026: Updated the steps for adding the skill to Claude.
- December 23, 2026: Corrected the Claude Agent SDK license row and which tool calls ask a person for approval.
- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.
- Nov 29, 2026: First published.
