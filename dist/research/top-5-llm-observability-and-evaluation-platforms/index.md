# Agent observability tools compared: tracing, cost and review for small teams

Source: https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-10-20
Updated: 2026-12-20
Function: Strategy

> Summary: Compare LLM and agent observability tools for a small team: tracing, cost per run, price as written and a replay test. Upgrades our observability guides.

<section id="answer">

**For a small team, choose an agent observability tool by whether it records every model and tool call and shows what each run cost, then check it by replaying 20 past runs and comparing the cost to your API bill. As of December 20, 2026, **lowob** has not read any vendor's feature pages for this comparison, so every feature below is unknown until you test it. Prices are quoted as groundcontrol lists them.**

</section>

**IN SHORT:** Observability tools are software that records what an agent did, what it cost and whether it passed. Prices use different units (a month, a seat, usage), so compare cost at your own volume, not the headline. The replay test tells you whether a tool's traces are complete and its costs are right.

## Key facts

| Fact | Detail |
|---|---|
| Langfuse | $29 a month ([groundcontrol](https://lowob.com/synapse/tools/langfuse/)) |
| LangSmith | $39 a seat a month ([groundcontrol](https://lowob.com/synapse/tools/langsmith/)) |
| Braintrust | $249 a month ([groundcontrol](https://lowob.com/synapse/tools/braintrust/)) |
| Arize Phoenix | $50 a month ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Helicone | Pro $79 a month on [Helicone's pricing page](https://www.helicone.ai/pricing), read December 20, 2026. The same page says Helicone is now part of Experiential Labs, and Helicone's [March 3, 2026 post](https://www.helicone.ai/blog/joining-mintlify) says the service stays live in maintenance mode (security updates, new models and fixes). Check its status before you build on it. |
| Opik | $19 a month ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Pydantic Logfire | Free plan; Team from $49 a month ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Datadog LLM Observability | Price not confirmed. Two of **lowob**'s own sources disagree, and a person has to read Datadog's pricing page to settle it ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Cost check | The Claude Agent SDK's `ResultMessage` reports `total_cost_usd` and `usage` per run, which you can compare with your invoice ([claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python)) |
| Features | Not read for any tool in this comparison. Treat them as unknown |

## Want this? Copy this skill

Choose an observability tool (software that records what an agent did, what it cost and whether it passed) against a small team's needs. Paste the table. The skill shortlists and writes the test.

Visual: From a table to a replay test

1. Input: Needs and the table
2. Agent step: Drop tools that fail a must
3. Person reviews: Score; unknown stays unknown
4. Person approves: Developer trials; person buys
5. Output: Shortlist and replay test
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

## For this comparison
Criteria to start from (edit them): Traces every model and tool call (must); shows cost per run (must); self-host or export option (nice); price published (nice); can run evals (nice).
Show each price exactly as written; units differ (a seat, a month, usage). Say if a price on the live lowob page and in the table disagree and ask which is current.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```text
Shortlist for the company (12 people, one developer). Job: trace the weekly report agent and read cost per run. Must: traces; cost per run. Table:
- Langfuse | price: "$29 a month" | notes: not read this session
- LangSmith | price: "$39 a seat a month" | notes: not read this session
- Braintrust | price: "$249 a month" | notes: not read this session
- Arize Phoenix | price: "$50 a month" | notes: not read this session
- Datadog LLM Observability | price: "conflicting; two sources disagree" | notes: not read this session; price unresolved
- Pydantic Logfire | price: "Free plan; Team from $49 a month" | notes: not read this session
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above. No vendor page was read for this run. It shows the skill staying honest when every feature is unknown and a price is in conflict.

```text
| Tool | Price (as in table) | Traces (must) | Cost per run (must) | Unknowns |
| Langfuse | $29 a month | unknown | unknown | all features |
| LangSmith | $39 a seat a month | unknown | unknown | all features; 12 seats not added up |
| Braintrust | $249 a month | unknown | unknown | all features |
| Arize Phoenix | $50 a month | unknown | unknown | all features |
| Datadog LLM Observability | price conflict | unknown | unknown | price conflict between two sources |
| Pydantic Logfire | Free plan; Team from $49 a month | unknown | unknown | all features |

Trial these: Langfuse and Pydantic Logfire (lowest price text); LangSmith if the team already uses LangChain tools.
Dropped, and why: none dropped. Datadog is held until its price conflict is settled by a person reading the vendor page.
The 20-task test: replay 20 past runs through each tool, a pass rule each (trace complete; cost matches the API bill within 5%), same sheet per tool.
```

Visual: Lists versus a trial plan

1. Before (Vendor lists): "Eight tools, all with tracing and evals."
2. After (Shortlist): Trial Langfuse and Pydantic Logfire; Datadog held on a price conflict.

## Make it yours

- Replace the criteria with your own five (mark each "must" or "nice").
- Paste a fresh table when prices change. The skill never converts or adds prices.
- Add a budget line in your own units.
- Run the 20-task test it writes before you pay for anything.

## When it goes wrong

| What you see | What to do |
|---|---|
| It recommends a tool with an unknown key fact. | The rule says trial, not final choice. Keep it. |
| It converts or adds prices. | Prices are quoted as written, and the units differ. |
| It scores from memory. | It may use only the table and your notes. Add the vendor's page to the table. |
| You buy before the test. | The test comes first. |

Visual: This agent's five parts

1. Model, used. Any capable chat model
2. Instructions, used. Prices as written; conflicts flagged
3. Skills, used. agent-tool-shortlist (new)
4. Tools, not used
5. Memory, not used

## What does observability mean for an agent?

It means you can see, after the fact, every model call and tool call a run made, what it cost and how it ended. Without that, "the agent got it wrong" is all you can say. With it, you can say which call went wrong.

Once an agent runs on its own, you need it. A person reviews traces for failed or risky runs and decides on changes. The tool records, and it doesn't fix or deploy. For the review side, see [how to review agent work at scale](https://lowob.com/research/agents/how-to-review-agent-work-at-scale/) and **lowob**'s [agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/).

## What should a small team require?

Two musts: a complete trace of every model and tool call, and a cost per run you can check against the API bill. Quillmoor, a 12-person company with one developer, adds a tracing tool to its weekly-report agent. Anything else, such as dashboards, evals or alerts, is nice to have until those two work.

## How do the tools compare on price and unknowns?

| Tool | Price as written | Unit | Features |
|---|---|---|---|
| Langfuse | $29 a month | Month | Unknown |
| LangSmith | $39 a seat a month | Seat | Unknown |
| Braintrust | $249 a month | Month | Unknown |
| Arize Phoenix | $50 a month | Month | Unknown |
| Helicone | $79 a month (Pro); maintenance mode since March 3, 2026 | Month | Unknown |
| Opik | $19 a month | Month | Unknown |
| Pydantic Logfire | Free plan; Team from $49 a month | Month | Unknown |
| Datadog LLM Observability | Not confirmed | Unknown | Unknown |

Headline prices don't compare. LangSmith's $39 is per seat, so a team with several seats pays a different bill from a flat $29, and **lowob** hasn't added any of them up. Which is cheapest for you can't be said from here. The [LLM observability cost calculator](https://lowob.com/research/llm-observability-cost-calculator/) and [cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) work through volumes.

## What is the Datadog price question?

Two of **lowob**'s own sources disagree on Datadog LLM Observability's price. One is the earlier observability page and the other is groundcontrol, and they differ on the amount. So neither number is printed here. A person has to read Datadog's own pricing page and fix both. Until then, treat Datadog as held, and don't budget from any figure you've seen for it, including **lowob**'s.

## What is the replay test?

Pick 20 real past runs along with the API bill for them. Replay the same runs through each tool and check two things: is every model and tool call in the trace, and does the tool's cost match your API bill within 5%? Use the SDK's `total_cost_usd` and `usage` fields as your own count. A person then chooses and buys.

Visual: The replay test

1. Read result: Pick 20 past runs: Real ones, with the API bill.
2. Tool call: Replay through the tool: Same runs, same sheet for every tool.
3. Think: Check traces: Every model and tool call present?
4. Think: Check cost: Within 5% of the API bill?
5. Person approves: Person chooses: Decides and buys.

## Should you self-host or use a hosted tool?

It depends on who looks after it. Self-hosting trades a plan fee for your developer's time. See [self-hosting Langfuse: what it costs](https://lowob.com/research/self-hosting-langfuse-cost/) and the list of [open-source LLM observability tools](https://lowob.com/research/open-source-llm-observability-tools/). **lowob** has not tested the hosting effort for any tool here.

## What does it cost to run?

The plan fee (a month, a seat or usage), plus storage, plus the tokens used for any evals. Don't add different units. The replay test shows the real cost for your volume. **lowob** hasn't measured it yet. For wider context, see [agent observability in 2027](https://lowob.com/research/agent-observability-2027/) and the [observability and evals stack](https://lowob.com/synapse/stack/observability-and-evals/).

## What we'd do

1. Write your two musts: complete traces, and cost per run.
2. Fill the table from each vendor's own page and write the unit next to every price.
3. Settle any conflict by reading the vendor's page. Don't average numbers.
4. Run the skill and trial the top two on the same 20 past runs.
5. Compare each tool's cost with your API bill.
6. Let a person choose and buy.

Want help building your first agent? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book SYNAPSE](https://lowob.com/contact/?offer=synapse).

## How do four of the main tools compare on self-hosting and free tiers?

*From the earlier version of this page, as last checked December 14, 2026.*

**What each one offers.** Cloud plans as listed on vendor pricing pages and docs, checked December 12, 2026.

| Tool | Self-host | OTel ingest | Evals | Free tier | Published overage |
| --- | --- | --- | --- | --- | --- |
| Langfuse | Free (MIT) | OTLP/HTTP | Yes | 50k units | $8 per 100k |
| LangSmith | Enterprise only | Yes | Yes | 5k traces | Not shown |
| Arize AX | Ent. / Phoenix OSS | GenAI native | Yes | 25k spans | Not on page |
| Braintrust | Enterprise only | OTLP/HTTP | Yes | 10k scores | Credits, GB, scores |

*Table:* ***lowob*** *RESEARCH. Source: Langfuse, LangChain, Arize and Braintrust pricing pages and docs, December 12, 2026.*

Datadog is left out of this table because its price is held above until someone reads Datadog's own pricing page.

## What about other tools?

*From the earlier version of this page, as last checked December 14, 2026.*

| Tool | Suits | Price signal |
| --- | --- | --- |
| Comet Opik | Open source with a cheap hosted option | Apache 2.0, free to self-host; free cloud 25k spans; Pro $19 a month with 100k spans, then $5 per 100k |
| MLflow | Teams already on MLflow or Databricks | Open source, free to self-host |
| Pydantic Logfire | Python teams using Pydantic | Personal free with 10M records; Team $49 a month, then $2 per 1M records |
| W&B Weave | Teams already on Weights & Biases | Pro from $60 a month with 1.5 GB of Weave ingestion |
| HoneyHive | Small teams wanting a free hosted start | Developer free: 10k events, 30 days, 5 users; the only other plan is custom Enterprise |

Sources: [Opik on GitHub](https://github.com/comet-ml/opik), [Comet pricing](https://www.comet.com/site/pricing/), [Pydantic pricing](https://pydantic.dev/pricing), [CoreWeave Forge pricing](https://www.coreweave.com/forge-pricing) and [HoneyHive](https://www.honeyhive.ai/pricing), checked December 12, 2026. Weights & Biases pricing now sits on CoreWeave's Forge pricing page. MLflow keeps its earlier check date.

**Gone or folded in:**

- **Humanloop** sunset its platform after the team joined Anthropic ([Humanloop](https://humanloop.com/)).
- **Galileo** was acquired by Cisco and is now sold as Splunk Agent Observability ([Splunk](https://www.splunk.com/en_us/about-splunk/acquisitions/galileo.html)).
- **OpenAI Evals** shut down on November 30, 2026. The shutdown covered the Evals API and dashboard, datasets, the prompt optimizer and graders. OpenAI points users to Promptfoo ([OpenAI](https://developers.openai.com/api/docs/deprecations)).

## How should you trace multi-step agents and customer-facing apps?

*From the earlier version of this page, as last checked December 14, 2026.*

**Multi-step agents** need a span tree, with each plan, model call and tool call as its own span under one trace. A flat log can't show which step failed or what it cost. The OpenTelemetry GenAI conventions now define agent, plan and tool spans, but they are still Development status, so pin your versions. The guide to [LLM observability for multi-step agents](/research/llm-observability-multi-step-agents/) covers span design and which platforms show agent graphs well.

**Customer-facing applications** add two needs: masking personal data before it leaves your service, and sampling so evals don't score every conversation. The guide to [LLM tracing for customer-facing applications](/research/llm-tracing-customer-facing-applications/) covers both.

Instrument with OpenTelemetry where you can, whichever tool you pick, so switching vendors later means changing an endpoint and leaving your code alone. Check each tool's OpenTelemetry support before you commit. See [OpenTelemetry GenAI semantic conventions explained](/research/opentelemetry-genai-semantic-conventions-explained/) and the [OpenTelemetry for AI agents setup guide](/research/opentelemetry-for-ai-agents-setup-guide/).

## Common questions

### Do I need observability?

Yes, once an agent runs on its own. You need to see what it did and what it cost.

### Which tool is cheapest?

Prices use different units, so compare cost for your volume, not the headline.

### Can I use a free tool?

Often, to start. Test that the traces and costs are complete.

## Sources

- [claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python)
- [Claude Help Center: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code skills docs](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [groundcontrol](https://lowob.com/research/ground-control/)
- [Langfuse on **lowob** SYNAPSE](https://lowob.com/synapse/tools/langfuse/)
- [LangSmith on **lowob** SYNAPSE](https://lowob.com/synapse/tools/langsmith/)
- [Braintrust on **lowob** SYNAPSE](https://lowob.com/synapse/tools/braintrust/)
- [Helicone on **lowob** SYNAPSE](https://lowob.com/synapse/tools/helicone/)
- [Top 5 LLM observability and evaluation platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/)
- [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/)
- [Open-source LLM observability tools](https://lowob.com/research/open-source-llm-observability-tools/)
- [AI agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/)
- [Observability and evals stack](https://lowob.com/synapse/stack/observability-and-evals/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: Helicone checked on its own site (pricing page and its March 3, 2026 post, read December 20, 2026): Pro is $79 a month, Helicone says it is now part of Experiential Labs, and the service runs in maintenance mode. The key facts and price table now say so.
- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.

## Related research

- [LLM Observability Pricing Compared for 2027: LangSmith, Langfuse, Datadog, Arize and Braintrust](https://lowob.com/research/llm-observability-pricing-compared/)
- [Open-Source LLM Observability Tools Going Into 2027: Who Got Acquired, What's Still Independent, and How to Stay Portable](https://lowob.com/research/open-source-llm-observability-tools/)
- [AI Agent Monitoring Checklist: What to Watch in Production](https://lowob.com/research/ai-agent-monitoring-checklist/)
- [The Best LLM Observability and Eval Tools for 2027](https://lowob.com/synapse/stack/observability-and-evals/)
