# How to tell if an agent is working: tests and logs

Source: https://lowob.com/research/agents/how-to-tell-if-an-agent-is-working/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Two checks anyone can run: a 20-task test sheet before launch and a five-line weekly log review after, with links to deeper evaluation guides.

**You know an agent is working when it passes a fixed set of real tasks before launch, and when its weekly logs show steady pass rates, costs and approvals after launch. For most small agents that comes down to two checks, which are a 20-task test sheet with a written pass rule for each task and a five-line review every Monday. This lesson is a primer, and it points you to lowob's deeper evaluation pages.**

**IN SHORT:** A good demo proves very little. Before you switch the agent on, test it on 20 real past tasks, and once it's running, spend five minutes a week reading its numbers. You'll want to decide up front what counts as a pass and what makes you roll back.

*Lesson 8 of 10 in Agents 101.*

## Key facts

| Fact | Detail |
| --- | --- |
| OpenAI tracing | On by default for model calls, tool calls, handoffs and guardrails; turn it off with `OPENAI_AGENTS_DISABLE_TRACING=1` ([OpenAI tracing](https://openai.github.io/openai-agents-python/tracing/)) |
| Zero Data Retention | Tracing is unavailable for organizations on OpenAI's Zero Data Retention ([OpenAI tracing](https://openai.github.io/openai-agents-python/tracing/)) |
| Claude run results | The final `ResultMessage` reports `num_turns`, `duration_ms`, `total_cost_usd`, `usage`, `permission_denials` and `terminal_reason` ([claude-agent-sdk 0.2.200](https://pypi.org/project/claude-agent-sdk/)) |
| Claude hooks | Functions the application runs at fixed points, such as before and after a tool call, which you can use to log them ([Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview)) |
| Skill validator | The reference validator checks a skill's format, not whether it works well ([Agent Skills spec](https://agentskills.io/specification)) |
| Observability tool prices (groundcontrol) | Lowest paid plans: Langfuse $29 a month, LangSmith $39 a seat a month, Opik $19 a month, Arize AX Pro $50 a month (Phoenix is the version you run yourself), Helicone $79 a month (Helicone says the service has been in maintenance mode since March 3, 2026), Braintrust $249 a month. All six have a free plan ([Langfuse](https://lowob.com/synapse/tools/langfuse/), [LangSmith](https://lowob.com/synapse/tools/langsmith/), [Opik](https://lowob.com/research/ground-control/tools/?q=Opik), [Arize AX](https://lowob.com/synapse/tools/arize-ax/), [Helicone](https://lowob.com/synapse/tools/helicone/), [Braintrust](https://lowob.com/synapse/tools/braintrust/)) |

## Why isn't "it looked fine in the demo" a test?

Because demos use the cases you thought of, and real work brings the odd email, the missing field and the angry customer. Three good examples don't tell you much either. An agent that fails one in five real tasks would still get through three picked at random about half the time (0.8 × 0.8 × 0.8 is 51%), and you wouldn't know until someone complained. With 20 tasks, the chance of that same agent passing every one drops to about 1%.

A test is a fixed set of real tasks with an expected result for each, run the same way every time, which is what lets you say whether a change made things better or worse.

## What does the test before launch look like?

Take 20 real tasks from your past work and run the agent on each one. That's a sensible start for a narrow agent, and you can grow the set whenever a new failure shows up.

![Test before launch, review after. Steps: 20 real past tasks; Run the agent on each; Score against pass rules; Below target: fix, re-run; At target: launch; Weekly 5-line review.](https://lowob.com/assets/agents/how-to-tell-if-an-agent-is-working-1.svg)

The whole quality loop.

Text version of this visual

1. Input: 20 real past tasks
2. Agent step: Run the agent on each
3. Person reviews: Score against pass rules
4. Stop: Below target: fix, re-run
5. Output: At target: launch
6. Person reviews: Weekly 5-line review

Quillmoor, **lowob**'s made-up 12-person company, tests its inbox agent on 20 real emails from last month before switching it on. In the illustration the first run passes 14 of 20, and every failure is the same: the agent should have asked a person and didn't. One rule change fixes most of it, and the second run passes 19 of 20. If the one that's left is still a case where it should have asked a person, it isn't ready, because a rule like that needs 100%. The numbers are a sample, and a real run will replace them.

## What is a pass rule?

A pass rule is a written test of what counts as a correct result for one task. Write it before you run the test, so you can't bend it once you've seen the results.

A good one reads like "Labels the email 'urgent' and routes it to the support lead." A weak one reads like "Handles the email well." Set a target for each job before you test. A rule that must never be broken, like "never replies to a customer", needs 100%, while other rules can have a lower bar that you pick.

You'll need to re-run the sheet when you swap the model, and also when you change any instruction, skill or tool.

## What is the five-line weekly review?

Every Monday you fill in five numbers and make one decision. Here's a version to copy.

```
WEEKLY AGENT REVIEW: 5 lines, every Monday.
1. Runs this week:            (number)
2. Pass rate on spot-checks:  (checked N runs, P passed)
3. Cost this week:            ($, from the run logs)
4. Approvals asked / given:   (asked N, approved N, rejected N)
5. Refusals or errors:        (number, and the most common reason)
Action: keep / fix one thing / pause
```

The final call of keep, fix or pause belongs to a person. If the pass rate is fine but cost doubled, check the turns per run first, and then whether new tools or bigger inputs were added.

## How do you read a trace without being an engineer?

A trace is the record of every step in a run, and you can read it without being an engineer if you go top to bottom as a story. Look at what the model planned, which tool it called with which inputs, what came back and how it finished.

![Reading one trace. A numbered trace of each step the agent takes.](https://lowob.com/assets/agents/how-to-tell-if-an-agent-is-working-3.svg)

What each line in a trace means.

Text version of this visual

1. Think: Plan: What the model decided to do
2. Tool call: Tool call: Which tool, which inputs
3. Think: Result read: What came back
4. Done: Final answer: Turns, cost, time

If the tool name or inputs look wrong, the problem is the tools or the instructions. If the inputs are right but the conclusion is wrong, it's the model or the skill. If you can't see which tool was called, you aren't logging enough, and [what to log from an AI agent](https://lowob.com/research/what-to-log-from-an-ai-agent/) tells you what to add. Keep traces only as long as you need: [how long to keep agent traces](https://lowob.com/research/how-long-to-keep-agent-traces/).

## When should you roll back?

Roll back when a rule that must never break is broken even once, or when the pass rate drops below your target for two weeks running. That means switching the agent to draft-only, or off, while you fix the cause, and re-running the test sheet before you turn it back on.

When something that used to work now fails, that's a regression, and the test sheet is how you catch it. At **lowob**, the daily news roundup is checked against a fixed source list, and every groundcontrol recheck is logged with a date and the evidence quote.

## Do you need an observability tool?

Not at first, since the SDKs log runs and a spreadsheet works. Tools help once volume grows, and you can compare them in the [observability and evals stack](https://lowob.com/synapse/stack/observability-and-evals/). All six in the table above have a free plan, so try one of those before you pay (LangSmith's page says its free plan is for new users until 12/31). The paid prices come from groundcontrol and start between $19 and $249 a month.

## Where do you go deeper?

It's worth reading these in order, and this lesson shouldn't replace them.

| Order | Page | Use it for |
| --- | --- | --- |
| 1 | [How to evaluate an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/) | The overall method |
| 2 | [Twenty real commercial tasks](https://lowob.com/research/agent-evaluation-with-twenty-real-commercial-tasks/) | A worked test sheet |
| 3 | [Golden dataset for a support agent](https://lowob.com/research/golden-dataset-for-a-support-agent/) | Building the expected answers |
| 4 | [What to log from an AI agent](https://lowob.com/research/what-to-log-from-an-ai-agent/) | Deciding what to record |
| 5 | [How to count spans per run](https://lowob.com/research/how-to-count-spans-per-agent-run/) | Measuring steps |
| 6 | [AI agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/) | Weekly upkeep |
| 7 | [How to monitor AI agents in production](https://lowob.com/research/how-to-monitor-ai-agents-in-production/) | Live monitoring |
| 8 | [LLM observability for multi-step agents](https://lowob.com/research/llm-observability-multi-step-agents/) | Tracing across steps |

## What we'd do

1. Pull 20 real past tasks and write a pass rule for each one.
2. Run the agent and score it, then fix one thing and run it again.
3. Only launch once it hits your target, and put that in writing.
4. Every Monday, fill in the five lines and choose keep, fix or pause.
5. Remember that testing costs one run per task, so 20 tasks cost about 20 times one run (lesson 9). A skills validator only checks a skill's format and not its quality, so test each skill on its own too.

Want help building your first agent? [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) engagements start from a fixed scope.

## Common questions

### How many test tasks is enough?

Twenty real tasks are a sensible start for a narrow agent, and you can add to the set as failures appear.

### Do I need an observability tool?

Not at first. You can get by on the SDKs' run logs and a spreadsheet, and tools start to help at volume.

### What pass rate should I aim for?

There isn't one number, so set it per job before testing. Any rule that must never be broken needs 100%.

## Check your understanding

1. What is a pass rule? *Answer: a written test of what counts as a correct answer for one task.*
2. Your pass rate is fine, but cost doubled this week. What do you check first? *Answer: the number of turns per run, and whether new tools or bigger inputs were added.*
3. Can OpenAI tracing be used under Zero Data Retention? *Answer: no.*

## Glossary

- **Test sheet:** a fixed list of real tasks with expected results.
- **Pass rate:** share of tasks passed.
- **Trace:** record of every step in one run.
- **Regression:** something that used to work and now fails.
- **Observability:** tools for seeing what an agent did.

**Next:** lesson 9, [what agents cost to run](https://lowob.com/research/agents/what-agents-cost-to-run/).

In this series · **lowob** AGENTS · Module 0: Agents 101

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [What an AI agent is, in one page](https://lowob.com/research/agents/what-an-agent-is/) Agents 101
- [The five parts of an AI agent: model, instructions, skills, tools and memory](https://lowob.com/research/agents/the-five-parts-of-an-agent/) Agents 101
- [How the agent loop works: one example task traced step by step](https://lowob.com/research/agents/how-the-loop-works/) Agents 101
- [Agent, workflow, chatbot or skill: how to pick the right one](https://lowob.com/research/agents/agent-vs-workflow-vs-chatbot-vs-skill/) Agents 101
- [Tools and connectors: how agents use APIs and MCP](https://lowob.com/research/agents/tools-and-connectors-apis-and-mcp/) Agents 101
- [Agent memory explained: what an agent remembers, and what it should forget](https://lowob.com/research/agents/memory-explained/) Agents 101
- [Agent guardrails: permissions, approvals and what to do when it fails](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/) Agents 101
- [What AI agents cost to run, and why](https://lowob.com/research/agents/what-agents-cost-to-run/) Agents 101
- [Your first agent build: a one-hour exercise with a template](https://lowob.com/research/agents/your-first-build-in-one-hour/) Agents 101

## Next move

Write pass rules for five real tasks from an agent you already run, and bring them to a call along with last week's run logs.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-tell-if-an-agent-is-working) Starts with a free one-hour consultation.

## Sources

- [OpenAI Agents SDK: tracing](https://openai.github.io/openai-agents-python/tracing/)
- [claude-agent-sdk on PyPI](https://pypi.org/project/claude-agent-sdk/) and [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- [Agent Skills specification](https://agentskills.io/specification)
- groundcontrol by **lowob**, read December 20, 2026: [Langfuse](https://lowob.com/synapse/tools/langfuse/), [LangSmith](https://lowob.com/synapse/tools/langsmith/), [Opik](https://lowob.com/research/ground-control/tools/?q=Opik), [Arize AX](https://lowob.com/synapse/tools/arize-ax/), [Helicone](https://lowob.com/synapse/tools/helicone/), [Braintrust](https://lowob.com/synapse/tools/braintrust/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to tell if an agent is working: tests and logs. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-tell-if-an-agent-is-working/](https://lowob.com/research/agents/how-to-tell-if-an-agent-is-working/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added that all six observability tools have a free plan, corrected how Phoenix is described, and explained when 19 out of 20 isn't enough to launch.
- December 20, 2026: First published.
