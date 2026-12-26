# LLM observability tools compared: tracing, cost and price for small teams

Source: https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-10-20
Updated: 2026-12-20
Function: Strategy

> Summary: Eight LLM observability tools compared for small teams: what each one traces, how it counts cost, list prices, self-hosting, and a 20-run test before you buy.

**Of the LLM observability tools compared here, a small team should try Langfuse Core first, at $29 a month. It records model and tool calls, tracks what the model calls cost, charges nothing per seat and can be self-hosted free. Choose LangSmith at $39 a seat if you build on LangChain, or Braintrust if scoring outputs is the main job.** As of December 20, 2026, Helicone is in maintenance mode, so check its status before you build on it. Prices and features come from each vendor's own pages. **lowob** hasn't tested these tools hands-on.

**IN SHORT:** LLM observability tools record what an AI app or agent did, what it cost and whether it passed. Prices use different units (a month, a seat, usage), so compare cost at your own volume, not the headline. Before you pay, replay 20 past runs: that tells you whether a tool's traces are complete and its costs are right.

For full price tables and worked bills, see [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/).

## Key facts

| Fact                      | Detail                                                                                                                                                                                                                                                                                                                                                                                      |
|---------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Langfuse                  | Core is $29 a month with unlimited users and 100,000 units ([Langfuse](https://langfuse.com/pricing), [review](https://lowob.com/synapse/tools/langfuse/))                                                                                                                                                                                                                                 |
| LangSmith                 | Plus is $39 a seat a month with 10,000 traces, then $5 per 1,000 ([LangChain](https://www.langchain.com/pricing), [review](https://lowob.com/synapse/tools/langsmith/))                                                                                                                                                                                                                   |
| Braintrust                | Starter is $0 and Pro is $249 a month, both with unlimited users ([Braintrust](https://www.braintrust.dev/pricing), [review](https://lowob.com/synapse/tools/braintrust/))                                                                                                                                                                                                                |
| Arize Phoenix             | Free to self-host under the Elastic License 2.0 ([Phoenix on GitHub](https://github.com/Arize-ai/phoenix)). Arize AX Pro, the separate hosted product, is $50 a month ([Arize](https://arize.com/pricing/))                                                                                                                                                                                |
| Helicone                  | Pro $79 a month on [Helicone's pricing page](https://www.helicone.ai/pricing), read December 20, 2026. The same page says Helicone is now part of Experiential Labs, and Helicone's [March 3, 2026 post](https://www.helicone.ai/blog/joining-mintlify) says the service stays live in maintenance mode (security updates, new models and fixes). Check its status before you build on it. |
| Opik                      | Free to self-host (Apache 2.0); Pro Cloud is $19 a month for up to 50 people and 100,000 spans ([Comet](https://www.comet.com/site/pricing/))                                                                                                                                                                                                                                              |
| Pydantic Logfire          | Free for one person; Team is $49 a month with 5 seats and 10 million records ([Pydantic](https://pydantic.dev/pricing))                                                                                                                                                                                                                                                                    |
| Datadog LLM Observability | Free to 40,000 LLM spans a month; Pro is $160 a month on annual terms with 100,000 LLM spans ([Datadog](https://www.datadoghq.com/pricing/?product=llm-observability))                                                                                                                                                                                                                     |
| Cost check                | The Claude Agent SDK's `ResultMessage` reports `total_cost_usd` and `usage` per run, which you can compare with your invoice ([claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python))                                                                                                                                                                             |
| Features                  | Langfuse, LangSmith, Braintrust, Phoenix, Opik, Logfire and Datadog all document tool-call traces, cost tracking, evals and OpenTelemetry. They split on self-hosting (table below)                                                                                                                                                                                                         |

## Want this? Copy this skill

Choose an observability tool (software that records what an agent did, what it cost and whether it passed) against a small team's needs. Paste the table. The skill shortlists and writes the test.

![From a table to a replay test. Steps: Needs and the table; Drop tools that fail a must; Score; unknown stays unknown; Developer trials; person buys; Shortlist and replay test.](https://lowob.com/assets/agents/agent-observability-tools-compared-1.svg) The agent flow. [Link to this chart](#figure-1) Text version of this visual

1.  Input: Needs and the table
2.  Agent step: Drop tools that fail a must
3.  Person reviews: Score; unknown stays unknown
4.  Person approves: Developer trials; person buys
5.  Output: Shortlist and replay test

&nbsp;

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

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, ZIP the folder, and upload it at Customize \> Skills \> + \> "Upload a skill". Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

    Shortlist for the company (12 people, one developer). Job: trace the weekly report agent and read cost per run. Must: traces; cost per run. Table:
    - Langfuse | price: "$29 a month (Core), unlimited users" | notes: traces, cost, evals; free self-host
    - LangSmith | price: "$39 a seat a month" | notes: traces, cost, evals; Enterprise self-host
    - Braintrust | price: "Starter $0; Pro $249 a month" | notes: traces, cost, evals; Enterprise self-host
    - Arize Phoenix | price: "$0, self-hosted" | notes: traces, cost, evals; free self-host
    - Datadog LLM Observability | price: "Free to 40,000 LLM spans; Pro $160 a month on annual terms" | notes: traces, cost, evals; hosted
    - Pydantic Logfire | price: "Free plan; Team $49 a month, 5 seats" | notes: traces, cost, evals; Enterprise self-host

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above and an earlier table that had prices but no feature notes. It also listed Phoenix at Arize AX Pro's $50. It shows the skill writing "unknown" where a table is silent; the fuller table above should give real scores.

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

![Lists versus a trial plan. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/agent-observability-tools-compared-3.svg) The real test run. [Link to this chart](#figure-2) Text version of this visual

1.  Before (Vendor lists): "Eight tools, all with tracing and evals."
2.  After (Shortlist): Trial Langfuse and Pydantic Logfire; Datadog held on a price conflict.

## Make it yours

- Replace the criteria with your own five (mark each "must" or "nice").
- Paste a fresh table when prices change. The skill never converts or adds prices.
- Add a budget line in your own units.
- Run the 20-task test it writes before you pay for anything.

## When it goes wrong

| What you see                                   | What to do                                                                    |
|------------------------------------------------|-------------------------------------------------------------------------------|
| It recommends a tool with an unknown key fact. | The rule says trial, not final choice. Keep it.                               |
| It converts or adds prices.                    | Prices are quoted as written, and the units differ.                           |
| It scores from memory.                         | It may use only the table and your notes. Add the vendor's page to the table. |
| You buy before the test.                       | The test comes first.                                                         |

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/agent-observability-tools-compared-2.svg) Which parts of the frame this piece uses. [Link to this chart](#figure-3) Text version of this visual

1.  Model, used. Any capable chat model
2.  Instructions, used. Prices as written; conflicts flagged
3.  Skills, used. agent-tool-shortlist (new)
4.  Tools, not used
5.  Memory, not used

## What does observability mean for an agent?

It means you can see, after the fact, every model call and tool call a run made, what it cost and how it ended. Without that, "the agent got it wrong" is all you can say. With it, you can say which call went wrong.

Once an agent runs on its own, you need it. A person reviews traces for failed or risky runs and decides on changes. The tool records, and it doesn't fix or deploy. For the review side, see [how to review agent work at scale](https://lowob.com/research/agents/how-to-review-agent-work-at-scale/) and **lowob**'s [agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/).

## What should a small team require?

Two musts: a complete trace of every model and tool call, and a cost per run you can check against the API bill. Quillmoor, a 12-person company with one developer, adds a tracing tool to its weekly-report agent. Anything else, such as dashboards, evals or alerts, is nice to have until those two work.

**Check how each tool counts tool calls.** Most add up model costs for you, but a paid search or data call can be missing. Langfuse tracks cost [only on model and embedding calls](https://langfuse.com/docs/observability/features/token-and-cost-tracking). LangSmith asks you to [send the cost of a tool call yourself](https://docs.langchain.com/langsmith/cost-tracking). In Phoenix, [tool steps have no cost of their own](https://arize.com/docs/phoenix/tracing/how-to-tracing/cost-tracking). If your agent uses paid tools, add those charges before you compare a run with your bills.

## How do LLM observability tools compare on price and features?

| Tool                      | Price as written                                            | What the bill counts                          | Documented features                                                                                                                   |
|---------------------------|-------------------------------------------------------------|-----------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------|
| Langfuse                  | $29 a month (Core)                                         | Month, plus $8 per 100,000 extra units       | Agent traces, [cost tracking](https://langfuse.com/docs/observability/features/token-and-cost-tracking), evals; free MIT self-hosting |
| LangSmith                 | $39 a seat a month (Plus)                                  | Seat, plus $5 per 1,000 extra traces         | Traces, [cost tracking](https://docs.langchain.com/langsmith/cost-tracking), evals; self-hosting on Enterprise only                   |
| Braintrust                | $0 (Starter); $249 a month (Pro)                          | Month, plus GB and scores                     | [Traces with tool calls and cost](https://www.braintrust.dev/docs/observe/examine-traces), evals; on-premises on Enterprise only      |
| Arize Phoenix             | $0, self-hosted                                            | Your own servers                              | Traces, [cost per trace](https://arize.com/docs/phoenix/tracing/how-to-tracing/cost-tracking), evals; Elastic License 2.0             |
| Helicone                  | $79 a month (Pro); maintenance mode since March 3, 2026    | Month, plus requests and storage              | [Request logs, sessions, alerts](https://www.helicone.ai/pricing) and cost tracking                                                   |
| Opik                      | $19 a month (Pro Cloud)                                    | Month, plus $5 per 100,000 extra spans       | Traces, cost tracking, evals; [free Apache 2.0 self-hosting](https://github.com/comet-ml/opik)                                        |
| Pydantic Logfire          | Free plan; Team $49 a month                                | Month, plus $2 per million extra records     | Agent traces, [tool calls and cost](https://pydantic.dev/docs/logfire/observe/llm-panels/), evals; self-hosting on Enterprise only    |
| Datadog LLM Observability | Free to 40,000 LLM spans; Pro $160 a month on annual terms | Month, plus $3.50 per 10,000 extra LLM spans | Traces with tool calls, cost, evals                                                                                                   |

Headline prices don't compare. LangSmith's $39 is per seat, so it grows with the team. For Quillmoor's 12 people, plan fees alone are $468 on LangSmith Plus (12 x $39), $224 on Logfire Team ($49 plus 7 extra seats at $25), $29 on Langfuse Core and $19 on Opik Pro. Usage comes on top. For three people and 20,000 runs a month, **lowob**'s [worked bill](https://lowob.com/research/llm-observability-for-a-three-person-team/) is about $49: $37 for Langfuse Core and $12 in judge tokens. The [LLM observability cost calculator](https://lowob.com/research/llm-observability-cost-calculator/) and [cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) work through volumes.

## What is the Datadog price question?

Datadog lists three prices for the same plan, so quotes often disagree. The product is now called Agent Observability, and its Pro plan is $160 a month on annual terms, $200 month-to-month and $240 on-demand, each with 100,000 LLM spans. Extra LLM spans cost $3.50, $4.20 or $5 per 10,000 on the same terms ([Datadog](https://www.datadoghq.com/pricing/?product=llm-observability)). Only model calls are billed, and traces are kept 15 days. It suits a team that already runs Datadog.

## What is the replay test?

Pick 20 real past runs along with the API bill for them. Replay the same runs through each tool and check two things: is every model and tool call in the trace, and does the tool's cost match your API bill within 5%? Use the SDK's `total_cost_usd` and `usage` fields as your own count. A person then chooses and buys.

![The replay test. A numbered trace of each step the agent takes.](https://lowob.com/assets/agents/agent-observability-tools-compared-4.svg) The replay test [Link to this chart](#figure-4) Text version of this visual

1.  Read result: Pick 20 past runs: Real ones, with the API bill.
2.  Tool call: Replay through the tool: Same runs, same sheet for every tool.
3.  Think: Check traces: Every model and tool call present?
4.  Think: Check cost: Within 5% of the API bill?
5.  Person approves: Person chooses: Decides and buys.

## Should you self-host or use a hosted tool?

It depends on who looks after it. Self-hosting trades a plan fee for your developer's time. With one developer, start hosted unless traces must stay in your network. See [self-hosting Langfuse: what it costs](https://lowob.com/research/self-hosting-langfuse-cost/) and the list of [open-source LLM observability tools](https://lowob.com/research/open-source-llm-observability-tools/). **lowob** has not tested the hosting effort for any tool here.

## What does it cost to run?

The plan fee (a month, a seat or usage), plus storage, plus the tokens used for any evals. One run with 10 steps, 3 model calls and 1 score is 12 Langfuse units, 1 LangSmith trace or 3 Datadog LLM spans. The replay test shows the real cost for your volume. For wider context, see [agent observability in 2027](https://lowob.com/research/agent-observability-2027/) and the [observability and evals stack](https://lowob.com/synapse/stack/observability-and-evals/).

## What we'd do

1.  Write your two musts: complete traces, and cost per run.
2.  Start from the table above, then recheck the price on the vendor's page the week you buy.
3.  Settle any conflict by reading the vendor's page. Don't average numbers.
4.  Run the skill and trial the top two on the same 20 past runs.
5.  Compare each tool's cost with your API bill.
6.  Let a person choose and buy.

Want help building your first agent? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book SYNAPSE](https://lowob.com/contact/?offer=synapse).

## How do four of the main tools compare on self-hosting and free tiers?

*From the earlier version of this page, as last checked December 14, 2026.*

**What each one offers.** Cloud plans as listed on vendor pricing pages and docs, checked December 12, 2026.

| Tool       | Self-host                       | OTel ingest  | Evals | Free tier  | Published overage             |
|------------|---------------------------------|--------------|-------|------------|-------------------------------|
| Langfuse   | Free (MIT)                      | OTLP/HTTP    | Yes   | 50k units  | $8 per 100k                  |
| LangSmith  | Enterprise only                 | Yes          | Yes   | 5k traces  | $5 per 1k traces             |
| Arize AX   | Enterprise; Phoenix free (ELv2) | GenAI native | Yes   | 25k spans  | $0.0008 per span, $3 per GB |
| Braintrust | Enterprise only                 | OTLP/HTTP    | Yes   | 10k scores | Credits, GB, scores           |

*Table:* ***lowob*** *RESEARCH. Source: Langfuse, LangChain, Arize and Braintrust pricing pages and docs, December 12, 2026.*

Datadog's free tier is 40,000 LLM spans a month, and its prices are set out above. The LangSmith and Arize overage rates in this table were added in a later read: both sit behind info icons on the vendors' pricing pages.

## What about other tools?

*From the earlier version of this page, as last checked December 14, 2026.*

| Tool             | Suits                                   | Price signal                                                                                             |
|------------------|-----------------------------------------|----------------------------------------------------------------------------------------------------------|
| Comet Opik       | Open source with a cheap hosted option  | Apache 2.0, free to self-host; free cloud 25k spans; Pro $19 a month with 100k spans, then $5 per 100k |
| MLflow           | Teams already on MLflow or Databricks   | Open source, free to self-host                                                                           |
| Pydantic Logfire | Python teams using Pydantic             | Personal free with 10M records; Team $49 a month, then $2 per 1M records                               |
| W&B Weave        | Teams already on Weights & Biases       | Pro from $60 a month with 1.5 GB of Weave ingestion                                                     |
| HoneyHive        | Small teams wanting a free hosted start | Developer free: 10k events, 30 days, 5 users; the only other plan is custom Enterprise                   |

Sources: [Opik on GitHub](https://github.com/comet-ml/opik), [Comet pricing](https://www.comet.com/site/pricing/), [Pydantic pricing](https://pydantic.dev/pricing), [CoreWeave Forge pricing](https://www.coreweave.com/forge-pricing) and [HoneyHive](https://www.honeyhive.ai/pricing), checked December 12, 2026. Weights & Biases pricing now sits on CoreWeave's Forge pricing page. MLflow keeps its earlier check date.

**Gone or folded in:**

- **Humanloop** sunset its platform after the team joined Anthropic ([Humanloop](https://humanloop.com/)).
- **Galileo** was acquired by Cisco and is now sold as Splunk Agent Observability ([Splunk](https://www.splunk.com/en_us/about-splunk/acquisitions/galileo.html)).
- **OpenAI Evals** shut down on November 30, 2026. The shutdown covered the Evals API and dashboard, datasets, the prompt optimizer and graders. OpenAI points users to Promptfoo ([OpenAI](https://developers.openai.com/api/docs/deprecations)).

## How should you trace multi-step agents and customer-facing apps?

*From the earlier version of this page, as last checked December 14, 2026.*

**Multi-step agents** need a span tree, with each plan, model call and tool call as its own span under one trace. A flat log can't show which step failed or what it cost. The OpenTelemetry GenAI conventions now define agent, plan and tool spans, but they are still Development status, so pin your versions. The guide to [LLM observability for multi-step agents](https://lowob.com/research/llm-observability-multi-step-agents/) covers span design and which platforms show agent graphs well.

**Customer-facing applications** add two needs: masking personal data before it leaves your service, and sampling so evals don't score every conversation. The guide to [LLM tracing for customer-facing applications](https://lowob.com/research/llm-tracing-customer-facing-applications/) covers both.

Instrument with OpenTelemetry where you can, whichever tool you pick, so switching vendors later means changing an endpoint and leaving your code alone. Check each tool's OpenTelemetry support before you commit. See [OpenTelemetry GenAI semantic conventions explained](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/) and the [OpenTelemetry for AI agents setup guide](https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/).

## Common questions

### Do I need observability?

Yes, once an agent runs on its own. You need to see what it did and what it cost.

### Which tool is cheapest?

On paid plan fees for a whole team, Opik Pro at $19 a month (up to 50 people) and Langfuse Core at $29 (unlimited users) are lowest here. Braintrust Starter is $0 with unlimited users if 14 days of history is enough. At high volume the order changes.

### Can I use a free tool?

Yes, to start. Langfuse Hobby covers 50,000 units and 2 users, Opik Free Cloud 25,000 spans and 10 people, and Braintrust Starter 1 GB and 10,000 scores with unlimited users. Expect 14 to 60 days of history.
