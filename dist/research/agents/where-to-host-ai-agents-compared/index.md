# Where to host AI agents compared: a table for small teams

Source: https://lowob.com/research/agents/where-to-host-ai-agents-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Compare where to host AI agents: Cloudflare, Railway, Fly.io, Modal and managed agents. Prices as written, the unit behind your bill, and a run test.

**To host an AI agent that runs on its own, choose a place with a timer, logs and isolation first, then compare the price unit (a month, a vCPU-hour or a session-hour) against how often your jobs run.** Of the seven hosts below, Modal and Fly.io are the two where **lowob** has found all three documented, each with a catch: Modal describes isolation for its sandboxes and not for scheduled functions, and Fly.io's timer isn't precise. Modal's Starter plan has no monthly fee and Fly.io is pay as you go. Railway's Hobby plan and Cloudflare's paid Workers plan both start at $5 a month. **lowob** hasn't measured real agent runs on any of them, so use this page to pick trials, not a winner.

**IN SHORT:** Hosting is where your agent lives when no one is at the keyboard. You need three things from it: a clock that starts the job, a record of what happened, and walls between the agent and your other systems. Prices come last, because the units differ and can't be added.

## The host shortlist skill

### Want this? Copy this skill

Paste the skill below with your table and needs. It shortlists hosts against your must-haves (a timer, logs and isolation) and writes the test. If you're still choosing between a laptop, a server and a Worker, start with [where to run an agent](https://lowob.com/research/agents/where-to-run-an-agent/) and come back here to pick the host.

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
Criteria to start from (edit them): Runs on a timer (must); logs and alerts (must); isolation from your other systems (must); price published (nice); free or low entry price (nice).
For hosts, the price unit decides the bill: a month, a vCPU-hour, a session-hour or a request. Show each as written; do not add them.
```

*Adapted for this piece from the shared `agent-tool-shortlist` skill. The prices in the table you paste must come from the vendors or from groundcontrol.*

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, package the folder as a ZIP file and upload it under Plugins (Add, then "Upload plugin"), or at Customize > Skills > + > Create skill > "Upload a skill" if your sidebar still shows Customize. This needs code execution turned on ([Claude help](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans can do this is not confirmed as of December 20, 2026.

First message to send:

```
Shortlist for the company (12 people, one developer). Job: five scheduled agent jobs, the busiest hourly. Must: timer; logs; isolation. Table:
- Cloudflare | price: "$5 a month minimum" | notes: Cron Triggers run in UTC (earlier read)
- Railway | price: "$5 a month" | notes: cron at least 5 minutes apart, UTC; skipped if the last run is still running (docs read 2026-12-20)
- Fly.io | price: "Pay as you go" | notes: Machines docs read 2026-12-20
- Modal | price: "$250 a month" | notes: sandboxes docs read 2026-12-20; the $250 entry is unchecked
- Claude Managed Agents | price: "Claude token rates plus $0.08 per session-hour" | notes: computer use is not available in Managed Agents
```

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. The Railway, Fly.io and Modal facts come from docs pages read that day. Cloudflare's cron fact is from an earlier read. **lowob** read more vendor pages on December 23, so the tables further down know more than this run did, including that Modal's $250 is its Team plan and that it has a free Starter plan.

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

![From hosts to a scheduled-run test. Steps: Needs and the table; Drop hosts that fail a must; Score; unknown stays unknown; Developer trials; person approves spend; Shortlist and scheduled-run test.](https://lowob.com/assets/agents/where-to-host-ai-agents-compared-1.svg)

The agent flow.

Text version of this visual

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

- **It recommends a tool with an unknown key fact.** The rule is that a host like that can get a trial but can't be the final choice, so hold to it.
- **It converts or adds prices.** Prices are quoted as written, because the units differ.
- **It scores from memory.** It may use only your table and notes, so add the vendor's page to the table.
- **You buy before the test.** The test comes first.

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/where-to-host-ai-agents-compared-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Any capable chat model
2. Instructions, used. Prices as written; units not added
3. Skills, used. agent-tool-shortlist (new)
4. Tools, not used
5. Memory, not used

![A vendor line, "Deploy agents in minutes", next to a shortlist. The shortlist says to trial Railway and Cloudflare, and that Modal's $250 is its Team plan while Starter is $0.](https://lowob.com/assets/agents/where-to-host-ai-agents-compared-3.svg)

A typical vendor line compared with the shortlist from **lowob**'s December 20 run, with Modal's price updated from the December 23 check.

Text version of this visual

1. Before (Vendor pages): "Deploy agents in minutes."
2. After (Shortlist): Trial Railway and Cloudflare. Modal's $250 is its Team plan, and Starter is $0.

![Which host first?. A decision tree that ends in a recommendation for each branch.](https://lowob.com/assets/agents/where-to-host-ai-agents-compared-4.svg)

Which host first?

Text version of this visual

- Question: Does a person run it by hand?
- If yes: Answer: No hosting needed: Use your computer.
- If no: Question: Is it a timed job in your own code?
- If yes: Answer: A serverless or app host: Run the scheduled-run test.
- If no: Answer: A managed agent service: Check price per session-hour.

## Key facts

| Fact | Detail |
| --- | --- |
| Railway cron | Runs must be at least 5 minutes apart, schedules use UTC, and a run is skipped if the previous one is still active ([Railway docs](https://docs.railway.com/reference/cron-jobs), read December 20, 2026) |
| Cloudflare cron | Cron Triggers map a cron expression to a Worker's `scheduled()` handler, in UTC ([Cloudflare docs](https://developers.cloudflare.com/workers/configuration/cron-triggers/)) |
| Fly Machines | Described as fast-launching VMs, each Machine the configuration and state of a single VM ([Fly.io docs](https://docs.fly.io/machines/overview)) |
| Modal sandboxes | "Isolated environments for executing untrusted code", run as gVisor containers or hardware-virtualized microVMs ([Modal docs](https://modal.com/docs/guide/sandboxes)) |
| Cloudflare | "$5 a month minimum" ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/tools/), [Cloudflare](https://lowob.com/synapse/tools/cloudflare/)) |
| Railway | $5 a month on Hobby, a minimum that includes $5 of usage, or $20 on Pro ([Railway](https://railway.com/pricing), December 23, 2026) |
| Fly.io | "Pay as you go" ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/tools/), [Fly.io](https://fly.io)) |
| Modal | $0 on Starter with $30 a month of compute included, or $250 a month on Team with $100 included ([Modal](https://modal.com/pricing), December 23, 2026) |
| Render | $0 on Hobby or $25 a month on Pro, per workspace, with compute billed on top ([Render](https://render.com/pricing), December 23, 2026) |
| Vercel | "$20 per developer seat a month plus usage" ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/tools/), [Vercel](https://lowob.com/synapse/tools/vercel/)) |
| Claude Managed Agents | "Claude token rates plus $0.08 per session-hour", counted only while a session is running ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/tools/), [Anthropic pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Checked | December 20, 2026 |

## What does hosting an agent need?

Three things, in this order: a timer, logs and isolation. A timer starts the job without a person. Logs tell you whether it ran, what it did and what it cost. Isolation keeps a misbehaving agent away from systems it has no business touching.

You don't need hosting at all if a person runs the agent by hand from their own computer. That's a fine way to start, and the how-to on [where to run an agent](https://lowob.com/research/agents/where-to-run-an-agent/) covers it. Hosting starts to make sense when the job has to run at 6 a.m. whether or not anyone is awake.

Hosting only runs the agent and doesn't approve anything, and a person still approves every send, post, payment or deletion.

## Which hosts are compared, and what is unknown?

Prices are quoted as written. Don't rank them, because a flat month and a metered plan can't be compared until you've worked out your volume.

| Host | What it is | Price as written | Unit | Timer | Isolation |
| --- | --- | --- | --- | --- | --- |
| Cloudflare | Serverless Workers | $5 a month minimum (the free plan allows 5 cron triggers) | A month, with a minimum | Cron Triggers, UTC | Not confirmed |
| Railway | App host | $5 a month on Hobby, with $5 of usage included | A month, with a minimum | Cron, 5-minute minimum, UTC | Not confirmed |
| Fly.io | App host (Machines) | Pay as you go | Usage; unit not stated | Scheduled Machines: hourly, daily, weekly or monthly, not precise | Each Machine is a single VM |
| Modal | Sandboxes and functions | $0 on Starter or $250 a month on Team | A month, plus compute by the second | Crons: 5 deployed on Starter, unlimited on Team | Sandboxes: gVisor containers or microVMs |
| Render | App host | $0 on Hobby or $25 a month on Pro | A month per workspace, plus compute | Cron jobs, from $0.00016 a minute | Not confirmed |
| Vercel | Host for code-built sites | $20 per developer seat a month plus usage | A seat a month, plus usage | Cron: once a day on Hobby, once a minute on Pro | Not confirmed |
| Claude Managed Agents | Managed agent service | Claude token rates plus $0.08 per session-hour | Tokens, plus a session-hour | Scheduled deployments (beta), with a time zone | Not stated on the page read |

Metered plans bill in units such as a vCPU-hour or a request. The groundcontrol text for Fly.io doesn't say which, so check the vendor's page against your own job counts before you compare.

A managed agent service makes sense when you don't want to run the agent loop or a server yourself. With Claude Managed Agents the vendor runs the loop, and [scheduled deployments](https://platform.claude.com/docs/en/managed-agents/scheduled-deployments), still in beta, start each run on a cron schedule in the time zone you pick. If the job is already a script of your own, a serverless or app host is the simpler place to start, which is why the decision tree above splits there.

## How do timers and cron work, and why does UTC matter?

Cron is a schedule written as five fields, such as "at minute 0 of every hour". Both Cloudflare and Railway read it in UTC, not your local time, so a 9 a.m. job in Los Angeles needs the UTC hour written in. Daylight saving changes shift it twice a year.

Railway adds two rules. Runs must be at least 5 minutes apart, so `*/7 * * * *` is invalid. And if the last run is still going when the next is due, Railway skips the new one. That's safe for an agent that might loop, since overlapping runs can't pile up. It also means a stuck job quietly stops all future runs, so you need an alert.

## Are logs and alerts built in?

Yes, all seven hosts keep some record of what ran. How long they keep it varies a lot, though, and the only failure alert **lowob** has confirmed is the webhook that Claude Managed Agents can send.

As of December 23, 2026, [Cloudflare](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) records cron runs and keeps Workers Logs for up to 7 days. [Railway](https://railway.com/pricing) keeps 7 days on Hobby and 30 on Pro, [Render](https://render.com/pricing) keeps 7 on Hobby and 14 on Pro, and [Modal](https://modal.com/pricing) keeps 1 day on Starter and 30 on Team. [Vercel](https://vercel.com/docs/runtime-logs) is the shortest, at 1 hour on Hobby and 1 day on Pro, unless you add Observability Plus, which takes Pro to 30 days. [Fly.io](https://docs.fly.io/monitoring/logging-overview) has a log search that goes back 7 days, going by a copy of its docs saved October 24, 2026. [Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/scheduled-deployments) records every scheduled run, including the ones that fail.

The sample run above came before those reads, so its Logs cells say "unknown". Ask each vendor three questions: can I see each run's output, how long is it kept, and can it alert me when a run fails or is skipped? **lowob**'s guide to [how to evaluate an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/) covers what to log.

## How isolated is each host?

Only two of the seven have anything on record. Modal's sandboxes page describes isolated environments for untrusted code, but it says nothing about ordinary or scheduled functions, so ask before you count on it for a timed job. Fly.io describes each Machine as a single VM. **lowob** hasn't confirmed isolation on the other five. For how remote and local setups differ on risk, see [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/).

## What does the scheduled-run test look like?

Take your real jobs, run each on a schedule, and score each run on three questions: did it start on time, did it log, and did it stay inside its cost cap? For Quillmoor, **lowob**'s 12-person example company, the developer would test two hosts with five scheduled jobs, the busiest hourly, and keep the host where all 20 runs were on time and logged.

| Row | What you run | Pass rule |
| --- | --- | --- |
| Five jobs, 20 scheduled runs | Real jobs, on a timer | Ran on time, logged, cost within the cap |
| Last run still active | Start a job that outlasts its interval | The next run is skipped, and you're alerted |

Test the second row on every trial. Railway is the only one of the seven where **lowob** has read what happens when runs overlap, and a skipped run you don't hear about looks exactly like a quiet day.

## What does it cost to run?

Running it costs you the host fee, in that host's own unit, plus model tokens. A job that runs hourly 11 times each weekday makes about 242 runs a month (22 weekdays), and that number is what you check against each host's unit. **lowob** hasn't measured real runs yet. For the model side of the bill, see [what a small agent team costs each month](https://lowob.com/research/agents/what-a-small-agent-team-costs-each-month/).

The timer can rule out a plan before the price does. Quillmoor's busiest job is hourly, so Vercel's Hobby plan can't take it, because [cron jobs there run once a day at most](https://vercel.com/docs/cron-jobs/usage-and-pricing). [Fly.io's scheduled Machines](https://docs.fly.io/blueprints/task-scheduling) do offer hourly, but Fly's docs say the timing isn't precise. Modal's Starter plan allows 5 deployed crons, which is exactly Quillmoor's five jobs, so a sixth would mean doubling up or moving to the $250 plan. Starter also keeps logs for one day, so if a job fails on Friday night, the log could be gone by Monday.

## What lowob would do

1. Write down your jobs and how often each runs. Count the runs in a month.
2. Fill in the host table from the vendors' own pages. Write "unknown" for logs and isolation where you can't find them.
3. Paste the table into the skill and trial the hosts it proposes. In the December 20 run that was Railway and Cloudflare. Add Modal's Starter plan now that its price, timer and logs are confirmed, but check that the isolation covers a scheduled function, because Modal's page only describes it for sandboxes.
4. Run the scheduled-run test, including the row where the last run is still active.
5. Let the developer choose and a person approve any spend. Keep scheduled jobs draft-only until a person approves what they produce.
6. Come back to the how-to, [where to run an agent](https://lowob.com/research/agents/where-to-run-an-agent/), for the setup steps.

## Common questions

### Where should I host an agent?

Host it somewhere that has a timer, logs and isolation, and test with your own jobs before you pay.

### Is Modal cheaper than Railway?

It can be at the start. Modal's Starter plan has no monthly fee and includes $30 a month of compute, while Railway's Hobby plan has a $5 minimum that includes $5 of usage. The next step up is where they part, at $250 a month for Modal's Team plan and $20 for Railway's Pro, so check which limit you'd hit first and test at your volume.

### Do I need hosting at all?

Not if a person runs the agent by hand. You need it when a job has to run on a schedule with no one there.

In this series · **lowob** AGENTS · Module 8: Best options

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [No-code AI agent builders compared: what a 12-person team can build without a developer](https://lowob.com/research/agents/no-code-ai-agent-builders-compared/) Best options
- [Agent SDKs for small teams: what to pick when one developer builds](https://lowob.com/research/agent-sdks-compared/) Best options
- [Best MCP servers for content, SEO and site work: what a small team can connect safely](https://lowob.com/research/agents/best-mcp-servers-for-content-seo-and-site-work/) Best options
- [Best AI models for agents: cost, speed and tool use (and how to test them for your job)](https://lowob.com/research/agents/best-ai-models-for-agents-cost-speed-and-tool-use/) Best options
- [Agent memory tools compared: what to try after a plain text file](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/) Best options
- [Agent observability tools compared: tracing, cost and review for small teams](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) Best options
- [Browser and computer-use agents compared: when an agent should click for you](https://lowob.com/research/agents/browser-and-computer-use-agents-compared/) Best options
- [What a small agent team costs each month: an illustrative bill of materials](https://lowob.com/research/agents/what-a-small-agent-team-costs-each-month/) Best options
- [Agent security tools for small teams: what to add after a policy table](https://lowob.com/research/llm-guardrails-tools/) Best options

## Next move

Count how many times each of your jobs would run in a month, and mark the ones that have to run with nobody there. Add who should hear about it when a run fails or gets skipped, and bring the list to a call so you can hold it up against each host's timer, logs and price unit.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-where-to-host-ai-agents-compared) Starts with a free one-hour consultation.

## Sources

- [Railway docs, cron jobs](https://docs.railway.com/reference/cron-jobs), read December 20, 2026
- [Cloudflare docs, Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/)
- [Fly.io docs, Machines overview](https://docs.fly.io/machines/overview), read December 20, 2026
- [Modal docs, Sandboxes](https://modal.com/docs/guide/sandboxes), read December 20, 2026
- [Modal, pricing](https://modal.com/pricing), read December 23, 2026
- [Railway, pricing](https://railway.com/pricing), read December 23, 2026
- [Render, pricing](https://render.com/pricing), read December 23, 2026
- [Vercel docs, cron jobs usage and pricing](https://vercel.com/docs/cron-jobs/usage-and-pricing), read December 23, 2026, and [runtime logs](https://vercel.com/docs/runtime-logs), read December 24, 2026
- [Fly.io docs, task scheduling](https://docs.fly.io/blueprints/task-scheduling), read December 23, 2026, and [logging](https://docs.fly.io/monitoring/logging-overview), from a copy saved October 24, 2026
- [Cloudflare docs, Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/), read December 23, 2026
- [Claude docs, scheduled deployments](https://platform.claude.com/docs/en/managed-agents/scheduled-deployments), read December 23, 2026
- [Claude pricing](https://claude.com/pricing), checked December 20, 2026
- [groundcontrol by **lowob**](https://lowob.com/research/ground-control/tools/), prices read December 20, 2026
- [Claude help, skills](https://support.claude.com/en/articles/12512180), [Claude Code docs, skills](https://code.claude.com/docs/en/skills), [OpenAI Academy, skills](https://openai.com/academy/skills)
- Related on **lowob**: [Hosting and deploy in the stack](https://lowob.com/synapse/stack/hosting-and-deploy/), [what it costs to run an MCP server](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/)

Next move: book **lowob** SYNAPSE for help building your first agent. Start with a free one-hour consultation; SYNAPSE audits start at $1,000: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Where to host AI agents compared: a table for small teams. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/where-to-host-ai-agents-compared/](https://lowob.com/research/agents/where-to-host-ai-agents-compared/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added how long Vercel and Fly.io keep logs, and corrected the opening, because Fly.io also documents a timer, logs and isolation.
- December 23, 2026: Corrected Modal's price ($250 is its Team plan, and Starter has no monthly fee) and added timers, log retention and plan details for the other hosts.
- December 20, 2026: First published.
