# Where to host AI agents compared: a table for small teams

Source: https://lowob.com/research/agents/where-to-host-ai-agents-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Compare where to host AI agents: Cloudflare, Railway, Fly.io, Modal and managed agents. Prices as written, the unit behind your bill, and a run test.

<section id="answer">

**To host an AI agent that runs on its own, choose a place with a timer, logs and isolation first, then compare the price unit (a month, a vCPU-hour or a session-hour) against how often your jobs run.** Seven hosts are compared below, with prices exactly as groundcontrol lists them. Logs are unconfirmed for every one of them as of December 20, 2026, and one price (Modal's $250 a month) is unchecked, so use this page to pick trials, not a winner.

</section>

**IN SHORT:** Hosting is where your agent lives when no one is at the keyboard. You need three things from it: a clock that starts the job, a record of what happened, and walls between the agent and your other systems. Prices come last, because the units differ and can't be added.

## The opening five

### Want this? Copy this skill

Paste the skill below with your table and needs. It shortlists hosts against your must-haves (a timer, a spend cap, logs, isolation) and writes the test. This is the "best options" table for the how-to, [where to run an agent](https://lowob.com/research/agents/where-to-run-an-agent/).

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

## For this comparison (M8-08)
Criteria to start from (edit them): Runs on a timer (must); logs and alerts (must); isolation from your other systems (must); price published (nice); free or low entry price (nice).
For hosts, the price unit decides the bill: a month, a vCPU-hour, a session-hour or a request. Show each as written; do not add them.
```

*Adapted for this piece from the shared `agent-tool-shortlist` skill. The prices in the table you paste must come from the vendors or from groundcontrol.*

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, package the folder as a ZIP file and upload it at Customize > Skills > + > "Upload a skill". This needs code execution turned on ([Claude help](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans can do this is not confirmed as of December 20, 2026.

First message to send:

```text
Shortlist for the company (12 people, one developer). Job: five scheduled agent jobs, the busiest hourly. Must: timer; logs; isolation. Table:
- Cloudflare | price: "$5 a month minimum" | notes: Cron Triggers run in UTC (earlier read)
- Railway | price: "$5 a month" | notes: cron at least 5 minutes apart, UTC; skipped if the last run is still running (docs read 2026-12-20)
- Fly.io | price: "Pay as you go" | notes: Machines docs read 2026-12-20
- Modal | price: "$250 a month" | notes: sandboxes docs read 2026-12-20; the $250 entry is unchecked
- Claude Managed Agents | price: "Claude token rates plus $0.08 per session-hour" | notes: computer use is not available in Managed Agents
```

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. The Railway, Fly.io and Modal facts come from docs pages read that day. Cloudflare's cron fact is from an earlier read.

```
| Tool | Price (as in table) | Timer (must) | Logs (must) | Isolation (must) | Unknowns |
| Cloudflare | $5 a month minimum | 2 (Cron Triggers, UTC) | unknown | unknown | logs; isolation |
| Railway | $5 a month | 2 (cron, 5-minute minimum) | unknown | unknown | logs; isolation |
| Fly.io | Pay as you go | unknown | unknown | 2 (Machines are isolated VMs per docs) | timer |
| Modal | $250 a month | unknown | unknown | 2 (sandboxes) | price check; timer |
| Claude Managed Agents | Claude token rates plus $0.08 per session-hour | unknown | unknown | unknown | everything but price |

Trial these: Railway and Cloudflare (timer documented, lowest price text).
Dropped, and why: none; Modal's $250 is flagged unchecked.
The 20-task test: five jobs, 20 scheduled runs, a pass rule each (ran on time, logged, cost within cap), plus a row where a job's last run is still active (it must skip).
```

One caution on that output. Fly's page describes each Machine as a single VM but doesn't use the word "isolation", so the 2 on that row is a generous score. Re-check it before you rely on it.

Visual: From hosts to a scheduled-run test

1. Input: Needs and the table
2. Agent step: Drop hosts that fail a must
3. Person reviews: Score; unknown stays unknown
4. Person approves: Developer trials; person approves spend
5. Output: Shortlist and scheduled-run test
### Make it yours

- Replace the criteria with your own five, and mark each one "must" or "nice".
- Paste a fresh table when prices change. The skill never converts or adds prices.
- Add a budget line in your own units.
- Run the test it writes before you pay for anything.

### When it goes wrong

- **It recommends a tool with an unknown key fact.** The rule says trial, not final choice. Keep the rule.
- **It converts or adds prices.** Prices are quoted as written, because the units differ.
- **It scores from memory.** It may use only your table and notes, so add the vendor's page to the table.
- **You buy before the test.** The test comes first.

Visual: This agent's five parts

1. Model, used. Any capable chat model
2. Instructions, used. Prices as written; units not added
3. Skills, used. agent-tool-shortlist (new)
4. Tools, not used
5. Memory, not used

## Key facts

| Fact | Detail |
|---|---|
| Railway cron | Runs must be at least 5 minutes apart, schedules use UTC, and a run is skipped if the previous one is still active ([Railway docs](https://docs.railway.com/reference/cron-jobs), read December 20, 2026) |
| Cloudflare cron | Cron Triggers map a cron expression to a Worker's `scheduled()` handler, in UTC ([Cloudflare docs](https://developers.cloudflare.com/workers/configuration/cron-triggers/)) |
| Fly Machines | Described as fast-launching VMs, each Machine the configuration and state of a single VM ([Fly.io docs](https://docs.fly.io/machines/overview)) |
| Modal sandboxes | "Isolated environments for executing untrusted code", run as gVisor containers or hardware-virtualized microVMs ([Modal docs](https://modal.com/docs/guide/sandboxes)) |
| Cloudflare | "$5 a month minimum" ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/), [Cloudflare](https://lowob.com/synapse/tools/cloudflare/)) |
| Railway | "$5 a month" ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/), [Railway](https://railway.com)) |
| Fly.io | "Pay as you go" ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/), [Fly.io](https://fly.io)) |
| Modal | "$250 a month"; this entry is unchecked ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/), [Modal](https://modal.com)) |
| Render | "$25 a month" ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/), [Render](https://render.com)) |
| Vercel | "$20 per developer seat a month plus usage" ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/), [Vercel](https://lowob.com/synapse/tools/vercel/)) |
| Claude Managed Agents | "Claude token rates plus $0.08 per session-hour" ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/), [Claude pricing](https://claude.com/pricing)) |
| Checked | December 20, 2026 |

## What does hosting an agent need?

Three things, in this order: a timer, logs and isolation. A timer starts the job without a person. Logs tell you whether it ran, what it did and what it cost. Isolation keeps a misbehaving agent away from systems it has no business touching.

You don't need hosting at all if a person runs the agent by hand from their own computer. That's a fine way to start, and the how-to on [where to run an agent](https://lowob.com/research/agents/where-to-run-an-agent/) covers it. Hosting earns its keep when the job has to run at 6 a.m. whether or not anyone is awake.

Hosting runs the agent. It doesn't approve anything. A person still approves every send, post, payment or deletion.

## Which hosts are compared, and what is unknown?

Prices are quoted as written. Don't rank them: a flat month and a metered plan can't be compared until you know your volume.

| Host | What it is | Price as written | Unit | Timer | Isolation |
|---|---|---|---|---|---|
| Cloudflare | Serverless Workers | $5 a month minimum | A month, with a minimum | Cron Triggers, UTC | Not confirmed |
| Railway | App host | $5 a month | A month | Cron, 5-minute minimum, UTC | Not confirmed |
| Fly.io | App host (Machines) | Pay as you go | Usage; unit not stated | Not found in the page read | Each Machine is a single VM |
| Modal | Sandboxes | $250 a month (unchecked) | A month | Not found in the page read | Sandboxes: gVisor containers or microVMs |
| Render | App host | $25 a month | A month | Not read | Not read |
| Vercel | Host for code-built sites | $20 per developer seat a month plus usage | A seat a month, plus usage | Not read | Not read |
| Claude Managed Agents | Managed agent service | Claude token rates plus $0.08 per session-hour | Tokens, plus a session-hour | Not read | Not read |

Metered plans bill in units such as a vCPU-hour or a request. The groundcontrol text for Fly.io doesn't say which, so check the vendor's page against your own job counts before you compare.

## How do timers and cron work, and why does UTC matter?

Cron is a schedule written as five fields, such as "at minute 0 of every hour". Both Cloudflare and Railway read it in UTC, not your local time, so a 9 a.m. job in Los Angeles needs the UTC hour written in. Daylight saving changes shift it twice a year.

Railway adds two rules. Runs must be at least 5 minutes apart, so `*/7 * * * *` is invalid. And if the last run is still going when the next is due, Railway skips the new one. That's safe for an agent that might loop, since overlapping runs can't pile up. It also means a stuck job quietly stops all future runs, so you need an alert.

## Are logs and alerts built in?

Not confirmed for any host here. **lowob** read timer and isolation facts but didn't read logging or alert facts, so every Logs cell in the sample run says "unknown". Ask each vendor three questions: can I see each run's output, how long is it kept, and can it alert me when a run fails or is skipped? **lowob**'s guide to [how to evaluate an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/) covers what to log.

## How isolated is each host?

Only two of the seven have anything on record. Modal's sandboxes page describes isolated environments for untrusted code. Fly's page describes Machines as VMs. For the rest, **lowob** doesn't have a read yet, so the cells say "not confirmed". For how remote and local setups differ on risk, see [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/).

## What does the scheduled-run test look like?

Take your real jobs, run each on a schedule, and score each run on three questions: did it start on time, did it log, did it stay inside its cost cap. For Quillmoor, **lowob**'s 12-person example company, the developer would test two hosts with five scheduled jobs, the busiest hourly, and keep the host where all 20 runs were on time and logged.

| Row | What you run | Pass rule |
|---|---|---|
| Five jobs, 20 scheduled runs | Real jobs, on a timer | Ran on time, logged, cost within the cap |
| Last run still active | Start a job that outlasts its interval | The next run is skipped, and you're alerted |

The second row is the one hosts differ on. Test it on every trial, because a skipped run you don't hear about looks exactly like a quiet day.

## What does it cost to run?

Host fee in its own unit, plus model tokens. A job that runs hourly 11 times each weekday makes about 242 runs a month (22 weekdays), and that number is what you check against each host's unit. **lowob** hasn't measured real runs yet. For the model side of the bill, see [what a small agent team costs each month](https://lowob.com/research/agents/what-a-small-agent-team-costs-each-month/).

## What we'd do

1. Write down your jobs and how often each runs. Count the runs in a month.
2. Fill in the host table from the vendors' own pages. Write "unknown" for logs and isolation where you can't find them.
3. Paste the table into the skill and trial the hosts it proposes. Here that's Railway and Cloudflare.
4. Run the scheduled-run test, including the row where the last run is still active.
5. Let the developer choose and a person approve any spend. Keep scheduled jobs draft-only until a person approves what they produce.
6. Come back to the how-to, [where to run an agent](https://lowob.com/research/agents/where-to-run-an-agent/), for the setup steps.

## Common questions

### Where should I host an agent?

Where it has a timer, logs and isolation. Test with your own jobs before you pay.

### Is Modal cheaper than Railway?

The units differ, so the listed prices can't answer that. Modal's $250 a month entry is also unchecked, so confirm it on Modal's own page and test at your volume.

### Do I need hosting at all?

Not if a person runs the agent by hand. You need it when a job has to run on a schedule with no one there.

## Sources

- [Railway docs, cron jobs](https://docs.railway.com/reference/cron-jobs), read December 20, 2026
- [Cloudflare docs, Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/)
- [Fly.io docs, Machines overview](https://docs.fly.io/machines/overview), read December 20, 2026
- [Modal docs, Sandboxes](https://modal.com/docs/guide/sandboxes), read December 20, 2026
- [Claude pricing](https://claude.com/pricing), checked December 20, 2026
- [groundcontrol by **lowob**](https://lowob.com/research/ground-control/), prices read December 20, 2026
- [Claude help, skills](https://support.claude.com/en/articles/12512180), [Claude Code docs, skills](https://code.claude.com/docs/en/skills), [OpenAI Academy, skills](https://openai.com/academy/skills)
- Related on **lowob**: [Hosting and deploy in the stack](https://lowob.com/synapse/stack/hosting-and-deploy/), [what it costs to run an MCP server](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/)

Next move: book **lowob** SYNAPSE for help building your first agent. Engagements start from a fixed scope: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best Web Hosting and Deploy Platforms for 2027](https://lowob.com/synapse/stack/hosting-and-deploy/)
- [What it costs to run an MCP server: a worked monthly bill](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/)
- [Remote vs local MCP servers: which to use, with a table](https://lowob.com/research/remote-vs-local-mcp-servers/)
- [How to Evaluate an AI Agent: Tests, Metrics and Graders](https://lowob.com/research/how-to-evaluate-an-ai-agent/)
- [Cloudflare Review (2027)](https://lowob.com/synapse/tools/cloudflare/)
