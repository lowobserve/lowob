# What a small agent team costs each month: an illustrative bill of materials

Source: https://lowob.com/research/agents/what-a-small-agent-team-costs-each-month/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: An illustrative monthly bill for five scheduled agent jobs: tokens, web search, host and tracing. Published prices, arithmetic shown, assumptions marked.

**Five scheduled agent jobs came to $49.77 a month in lowob's illustrative bill, before anyone's review time, or $20.77 if your tracing fits Langfuse's free plan, but only your own logs can say what yours will cost, so build a bill of materials from published prices and mark every usage number as assumed until you measure it.** Every run count and token count below is an assumption. The prices are not: they come from vendor pages and groundcontrol, read December 20, 2026, with Anthropic's API prices and Railway's checked again on December 23.

**IN SHORT:** A bill of materials is a list of every line you pay for, with its price, its usage and the arithmetic. This one has four lines, which are model tokens, web search, a host and a tracing tool. Only add lines together when they're in the same unit, and label every guess as a guess.

## The bill of materials skill

### Want this? Copy this skill

Paste the skill below with your job list and price table. It builds the bill of materials from published prices, shows the arithmetic and tells you which numbers are guesses until you read your own logs.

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
Criteria to start from (edit them): Every line has a source for its price (must); every usage number is marked assumed or measured (must); units are never added unless they are the same unit (must).
Build a bill of materials: one row per line (model tokens, web search, host, tracing), its price as written, its monthly usage and the arithmetic. Total only lines with the same unit. Label every assumed usage number "assumed".
```

*Adapted for this piece from the shared `agent-tool-shortlist` skill. The prices in the table you paste must come from the vendors or from groundcontrol.*

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, package the folder as a ZIP file and upload it under Plugins (Add, then "Upload plugin"), or at Customize > Skills > + > Create skill > "Upload a skill" if your sidebar still shows Customize. This needs code execution turned on ([Claude help](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans can do this is not confirmed as of December 20, 2026.

First message to send:

```
Build the monthly bill for the company's five jobs on Claude Sonnet 5.5 ($2.00 input and $10.00 output per 1M tokens). Jobs (runs a month, input / output tokens per run, all assumed): inbox triage 242 runs, 8,000 / 1,000; news roundup 22 runs, 60,000 / 6,000, 10 web searches each at $10 per 1,000; weekly report 4 runs, 150,000 / 10,000; subscription audit 1 run, 40,000 / 4,000; price recheck 2 runs, 300,000 / 20,000. Host: Railway "$5 a month". Tracing: Langfuse "$29 a month".
```

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. The arithmetic was also checked by hand: inbox triage is 242 runs x 8,000 = 1.936 million input tokens at $2.00, which is $3.87, plus 242 x 1,000 = 0.242 million output tokens at $10.00, which is $2.42. That's $6.29.

```
| Job | Runs a month | Tokens in / out per run (assumed) | Model cost |
| Inbox triage | 242 | 8,000 / 1,000 | $6.29 |
| News roundup | 22 | 60,000 / 6,000 | $3.96 |
| Weekly report | 4 | 150,000 / 10,000 | $1.60 |
| Subscription audit | 1 | 40,000 / 4,000 | $0.12 |
| Price recheck | 2 | 300,000 / 20,000 | $1.60 |

Model tokens subtotal: $13.57
Web search: 22 runs x 10 searches = 220 searches x $10 per 1,000 = $2.20
Host (Railway, price as written): $5 a month
Tracing (Langfuse, price as written): $29 a month
Same unit (a month), so the four lines can be added: $49.77 a month

Every token count above is assumed. Replace with real counts from your logs before using the total.
```

![From a job list to a monthly bill. Steps: Job list and price table; Cost each line with its arithmetic; Add only same-unit lines; Person replaces assumed numbers with logs; Bill of materials.](https://lowob.com/assets/agents/what-a-small-agent-team-costs-each-month-1.svg)

The agent flow.

Text version of this visual

1. Input: Job list and price table
2. Agent step: Cost each line with its arithmetic
3. Person reviews: Add only same-unit lines
4. Person approves: Person replaces assumed numbers with logs
5. Output: Bill of materials

### Make it yours

- Put in your own jobs with your own run and token counts, and mark each number "assumed" or "measured".
- Paste a fresh price table when prices change. The skill never converts currencies or adds lines in different units.
- Add a budget line in dollars a month, so you can see how much room is left.
- Swap in a number from your logs as soon as you have a month of runs.

### When it goes wrong

- **A line comes back without a price.** The skill can only use the table you paste, so look the price up on the vendor's page, add it and run the skill again.
- **It adds lines in different units.** It should only total lines in the same unit, so turn everything into dollars a month first.
- **It fills in a price from memory.** It may use only your table and notes, so add the vendor's page to the table.
- **It suggests tools to trial.** The skill is adapted from **lowob**'s shortlist skill, so it may offer a shortlist and a 20-task test as well. Skip those if all you want is the bill.

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/what-a-small-agent-team-costs-each-month-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Any capable chat model
2. Instructions, used. Label assumed numbers
3. Skills, used. agent-tool-shortlist (new)
4. Tools, not used
5. Memory, not used

## Key facts

| Fact | Detail |
| --- | --- |
| Model used in the example | Claude Sonnet 5.5: $2.00 input and $10.00 output per million tokens (Sonnet 5.6, out December 21, 2026, is the same price) ([Anthropic pricing docs](https://platform.claude.com/docs/en/about-claude/pricing), checked December 23, 2026, and [Claude pricing](https://claude.com/pricing)) |
| Web search | $10 per 1,000 searches; web fetch has no extra charge beyond tokens ([Anthropic pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Batch API | Sonnet 5.5 at $1 input and $5 output per million tokens, half the standard rate ([Anthropic pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Host | Railway, "$5 a month", which is the Hobby plan's minimum and includes $5 of usage ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/), [Railway](https://railway.com/pricing), checked December 23, 2026) |
| Tracing | Langfuse, "$29 a month" ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/), [Langfuse](https://lowob.com/synapse/tools/langfuse/)) |
| Alternative host | Cloudflare, "$5 a month minimum" ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/), [Cloudflare](https://lowob.com/synapse/tools/cloudflare/)) |
| Illustrative total | $49.77 a month on assumed usage (**lowob** worked example, below) |
| Checked | December 20, 2026 |

## What are the five jobs?

Take Quillmoor, **lowob**'s 12-person example company: two founders, three in sales, two in marketing, two in client delivery, one ops lead, one in finance and one in support. It runs five scheduled agent jobs. The ops lead keeps the bill in a sheet.

| Job | Runs a month | Why that count (assumed) |
| --- | --- | --- |
| Inbox triage | 242 | Hourly, 11 times each weekday, 22 weekdays |
| News roundup | 22 | Once each weekday |
| Weekly report | 4 | Once a week |
| Subscription audit | 1 | Once a month |
| Price recheck | 2 | Twice a month |

## The bill: model tokens

Model cost is runs x tokens per run x price per million tokens, for input and output separately. At Sonnet 5.5's $2.00 input and $10.00 output, the five jobs cost $13.57 a month.

| Job | Input tokens a month | Output tokens a month | Model cost |
| --- | --- | --- | --- |
| Inbox triage | 1,936,000 | 242,000 | $6.29 |
| News roundup | 1,320,000 | 132,000 | $3.96 |
| Weekly report | 600,000 | 40,000 | $1.60 |
| Subscription audit | 40,000 | 4,000 | $0.12 |
| Price recheck | 600,000 | 40,000 | $1.60 |
| Subtotal |  |  | $13.57 |

Check one row by hand. News roundup: 1.32 million input tokens x $2.00 is $2.64, and 0.132 million output tokens x $10.00 is $1.32, so $3.96.

## What do web search, hosting and tracing add?

They add three more lines, which come to $36.20 a month here. Web search is metered: the news roundup runs 10 searches a time, 22 times a month, so 220 searches at $10 per 1,000 is $2.20. The host is Railway at "$5 a month", which is a minimum that includes $5 of usage, so a busier service would cost more. Tracing, which records what each run did, is Langfuse at "$29 a month" with 100,000 units included. For what Langfuse costs at other volumes, see [Langfuse pricing](https://lowob.com/research/langfuse-pricing/).

The tracing line is the one to look at, and at $29 it's the biggest on this bill. Langfuse also has a free Hobby plan with 50,000 units a month, and if your runs fit inside it, this line is $0 and the total is $20.77. If you expected the model to be the main cost, here the tool that watches the model costs about twice as much. Among the model lines, inbox triage is the largest.

On these numbers, Hobby would probably be enough. The five jobs make 271 runs a month, and **lowob**'s [Langfuse pricing guide](https://lowob.com/research/langfuse-pricing/) counts 12 units for a run with one trace, 10 spans and one score. That's about 3,252 units, and the jobs would need to average more than 184 units a run to use up 50,000. Hobby only keeps 30 days of data against 90 on the $29 plan, so a good reason to pay is needing to look back further, or running far more jobs than this ([comparison](https://lowob.com/research/llm-evaluation-platforms-compared/)).

## Can you add all the lines?

Only if they share a unit. Here the model, search, host and tracing lines are all in dollars a month, so they add up:

| Line | Monthly cost |
| --- | --- |
| Model tokens | $13.57 |
| Web search | $2.20 |
| Host (Railway) | $5.00 |
| Tracing (Langfuse) | $29.00 |
| **Total** | **$49.77** |

The rule matters when prices arrive in different units. A host priced by the session-hour or a plan priced per seat can't be added to a monthly fee until you've turned your usage into dollars a month. Don't do that conversion in your head. Write the usage down and then the arithmetic.

The bill also leaves out people's time, and that may turn out to be your biggest line. In **lowob**'s lesson on [what agents cost to run](https://lowob.com/research/agents/what-agents-cost-to-run/), 10 minutes of review a week at an assumed $60 an hour comes to about $43 a month, which is nearly as much as these four lines put together. With five jobs to check it could easily be more, so write down the review minutes for each job and add them as a fifth line.

## What is assumed, and what is not?

All usage is assumed: the runs, the tokens in and out, and the searches per run. All prices are sourced.

| Number | Status |
| --- | --- |
| Sonnet 5.5 $2.00 / $10.00 per million tokens | Published, checked December 23, 2026 |
| Web search $10 per 1,000 | Published |
| Railway "$5 a month", Langfuse "$29 a month" | Published, from groundcontrol |
| Runs a month | Assumed |
| Tokens in and out per run | Assumed |
| Searches per run | Assumed |

![A range versus a bill. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/what-a-small-agent-team-costs-each-month-3.svg)

A range compared with a bill.

Text version of this visual

1. Before (A range): "AI agents cost $20 to $2,000 a month."
2. After (A bill): $49.77 a month for five jobs, with every usage number marked assumed.

A range such as "AI agents cost $20 to $2,000 a month" tells you nothing about your own bill. A bill with its assumptions labeled does, because you can replace each guess with a measured number. **lowob**'s wider guides, [how much an AI agent costs](https://lowob.com/research/how-much-does-an-ai-agent-cost/) and [AI agent cost per run](https://lowob.com/research/ai-agent-cost-per-run/), cover the ranges.

## How do you read your own logs?

Log one line per run: the job, the input tokens, the output tokens, the searches and the cost. After a month, sum each job's runs and replace the assumed columns. The how-to on [logging, tracing and costing an agent run](https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/) shows how to capture those numbers. Quillmoor's ops lead does this after the first month and keeps the old assumed bill next to the measured one to see which guess was furthest off.

## Which levers cut the bill: batch and smaller models?

There are two levers to look at, batch and a smaller model, and **lowob** has priced both on the same assumed usage.

**Batch.** Jobs that can wait can run through the Batch API, where Sonnet 5.5 costs $1 input and $5 output. If the four jobs other than inbox triage can wait, their $7.28 becomes $3.64, and the total falls from $49.77 to $46.13. Inbox triage stays at full price because **lowob** has assumed it needs fast answers.

**A smaller model.** Haiku 5.5 costs $0.10 input and $0.50 output per million tokens for prompts up to 100,000 tokens. Inbox triage prompts are assumed at 8,000, so that job would cost about $0.31 instead of $6.29, and the total would be about $43.79. Whether Haiku 5.5 can triage your inbox well enough is not yet tested by **lowob**. Run it against your own tasks first. See [how to compare two AI models on your own tasks](https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/).

Neither lever touches the $29 tracing line, and moving to Langfuse's free plan saves more than both of them together ($29 against $9.62). With all three, the same five jobs come to about $11.15 a month, which is $3.95 for the model, $2.20 for search and $5 for the host.

## What we'd do

1. List your scheduled jobs and count the runs in a month. Mark each count "assumed".
2. Write the token counts you expect for each job, also marked "assumed".
3. Look up each price on the vendor's page and note the date. Quote it as written.
4. Build the bill with the skill, and check one row by hand.
5. Run the jobs for a month with one log line per run.
6. Replace the assumed numbers with the logged ones, and decide then about batch, a smaller model or a cheaper tracing plan.

## Common questions

### How much does an agent team cost?

It depends on runs and tokens. The five-job example on this page comes to $49.77 a month, with every usage number marked as assumed and people's review time not included.

### What is the biggest cost?

In this bill it's the $29 tracing plan. Among the model lines, it's the busiest job, inbox triage at $6.29. Your own logs may rank them differently.

### Can I add all prices?

Only prices in the same unit, such as dollars a month. Turn anything else into dollars a month first, with the arithmetic written down.

In this series · **lowob** AGENTS · Module 8: Best options

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [No-code AI agent builders compared: what a 12-person team can build without a developer](https://lowob.com/research/agents/no-code-ai-agent-builders-compared/) Best options
- [Agent SDKs for small teams: what to pick when one developer builds](https://lowob.com/research/agent-sdks-compared/) Best options
- [Best MCP servers for content, SEO and site work: what a small team can connect safely](https://lowob.com/research/agents/best-mcp-servers-for-content-seo-and-site-work/) Best options
- [Best AI models for agents: cost, speed and tool use (and how to test them for your job)](https://lowob.com/research/agents/best-ai-models-for-agents-cost-speed-and-tool-use/) Best options
- [Agent memory tools compared: what to try after a plain text file](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/) Best options
- [Agent observability tools compared: tracing, cost and review for small teams](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) Best options
- [Browser and computer-use agents compared: when an agent should click for you](https://lowob.com/research/agents/browser-and-computer-use-agents-compared/) Best options
- [Where to host AI agents compared: a table for small teams](https://lowob.com/research/agents/where-to-host-ai-agents-compared/) Best options
- [Agent security tools for small teams: what to add after a policy table](https://lowob.com/research/llm-guardrails-tools/) Best options

## Next move

Count how many times each of your scheduled jobs runs in a month, and price one of them by hand from the vendor's own page. Bring the sheet to a call with every guess marked, so it's clear which numbers still need your logs.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-a-small-agent-team-costs-each-month) Starts with a free one-hour consultation.

## Sources

- [Claude pricing](https://claude.com/pricing), checked December 20, 2026
- [Anthropic docs, pricing](https://platform.claude.com/docs/en/about-claude/pricing), checked December 23, 2026
- [Railway, pricing](https://railway.com/pricing), checked December 23, 2026
- [groundcontrol by **lowob**](https://lowob.com/research/ground-control/), prices for Railway, Langfuse and Cloudflare, read December 20, 2026
- [Claude help, skills](https://support.claude.com/en/articles/12512180), [Claude Code docs, skills](https://code.claude.com/docs/en/skills), [OpenAI Academy, skills](https://openai.com/academy/skills)
- Related on **lowob**: [What it costs to set up AI for a small team](https://lowob.com/research/what-it-costs-to-set-up-ai-for-a-small-team/), [AI credit cost calculator](https://lowob.com/research/ai-credit-cost-calculator/), [LLM observability cost calculator](https://lowob.com/research/llm-observability-cost-calculator/)

Next move: book **lowob** SYNAPSE for help building your first agent. Start with a free one-hour consultation; SYNAPSE audits start at $1,000: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). What a small agent team costs each month: an illustrative bill of materials. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/what-a-small-agent-team-costs-each-month/](https://lowob.com/research/agents/what-a-small-agent-team-costs-each-month/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Noted that the bill leaves out people's review time, and added the total with all three savings, about $11.15 a month.
- December 23, 2026: Explained that Railway's $5 is a minimum, added the lower total on Langfuse's free plan, and rechecked Anthropic's prices.
- December 20, 2026: First published.
