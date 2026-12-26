# What AI agents cost to run, and why

Source: https://lowob.com/research/agents/what-agents-cost-to-run/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Why an agent's running cost grows: tokens, turns, context, tools and people's time. A simple formula, a worked example and the settings that cap spend.

**What an AI agent costs to run is its model's token charges, plus hosting and the time people spend approving its work. In lowob's worked example, one small weekly agent on Claude Sonnet 5.5 comes to about $1.31 a month in tokens, $5 in hosting and $43 in review time. Token charges grow with how much text the agent reads each turn and how many turns a task takes.** The SDKs themselves are free. This lesson works the formula with the list prices **lowob** confirmed on December 20, 2026, and shows the settings that cap spend.

**IN SHORT:** Five things drive the bill: tokens per turn, turns per task, tasks per month, price per token and people's review time. Every turn re-reads the whole conversation so far, so a long loop costs far more than its length suggests. Cap turns and spend, keep what's sent every turn short, and count the people's time.

*Lesson 9 of 10 in Agents 101. The prices are list prices confirmed December 20, 2026. The token counts are an illustrative trace, not a logged run.*

## Key facts

| Fact | Detail |
| --- | --- |
| Claude Agent SDK | $0 for the SDK; usage at API token rates ([groundcontrol: Claude Agent SDK](https://lowob.com/synapse/tools/claude-agent-sdk/)) |
| OpenAI Agents SDK | Free ([groundcontrol: OpenAI](https://lowob.com/synapse/tools/openai/)) |
| OpenAI model rates | $0.10 to $8 per 1M input tokens and $0.50 to $40 per 1M output tokens across models, as groundcontrol lists them ([groundcontrol: OpenAI](https://lowob.com/synapse/tools/openai/)) |
| Claude Managed Agents | Claude token rates plus $0.08 per session-hour ([Claude API pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Cloudflare | $5 a month minimum on the paid Workers plan. Workers Free covers 100,000 requests a day ([groundcontrol: Cloudflare](https://lowob.com/synapse/tools/cloudflare/)) |
| Cloudflare AI Gateway | Free on all plans; 5% fee on credits bought through Unified Billing ([groundcontrol: AI Gateway](https://lowob.com/synapse/tools/cloudflare-ai-gateway/)) |
| Claude Opus 5.5 | $4 input / $20 output per 1M tokens ([Claude pricing](https://claude.com/pricing), [API docs](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Claude Sonnet 5.5 (Sonnet 5.6, out December 21, 2026, has the same price) | $2 / $10 per 1M tokens ([API docs](https://platform.claude.com/docs/en/about-claude/pricing), checked December 23, 2026, and [Claude pricing](https://claude.com/pricing)) |
| Claude Haiku 5.5 | $0.10 / $0.50 per 1M tokens for prompts up to 100K tokens ([Claude pricing](https://claude.com/pricing), [API docs](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Claude Fable 5.2 | $8 / $40 per 1M tokens ([Claude pricing](https://claude.com/pricing), [API docs](https://platform.claude.com/docs/en/about-claude/pricing)) |
| OpenAI gpt-6.3-astra | $8 / $40 per 1M tokens ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| OpenAI gpt-6.2-sol | $2 / $10 per 1M tokens ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| OpenAI gpt-6.1-terra | $1 / $5 per 1M tokens ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| OpenAI gpt-6-luna | $0.10 / $0.50 per 1M tokens ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Claude spend cap | `max_budget_usd` caps spend per run, and `total_cost_usd` and `usage` come back on the result ([claude-agent-sdk 0.2.200](https://pypi.org/project/claude-agent-sdk/)) |
| OpenAI usage | Run results report requests, input tokens, output tokens and total tokens ([OpenAI Agents SDK](https://openai.github.io/openai-agents-python/running_agents/)) |
| Skills in context | Each skill costs about 100 tokens at startup; the body loads only when used ([Agent Skills spec](https://agentskills.io/specification)) |

## Where does the money go?

The money goes to five places. In each run you pay for the text you send in, the text the model writes and the tool results that get added. Around the run you pay for hosting and for the time of the person who reviews the work. What pushes each one up or down is in the formula table further down.

![Where the money goes in one run. Steps: Instructions + skill + data; Each turn re-reads it all; Tool results added; Answer written; Person's review time.](https://lowob.com/assets/agents/what-agents-cost-to-run-2.svg)

Five places the money goes.

Text version of this visual

1. Input: Instructions + skill + data: input tokens
2. Agent step: Each turn re-reads it all
3. Tool call: Tool results added
4. Output: Answer written: output tokens
5. Person approves: Person's review time

The model bill is all tokens, and tool results count because they're sent back in as input. Hosting and review time are separate, and for a small agent they can cost more than the tokens.

## What is a token, in plain words?

A token is a chunk of text, roughly a short word, that models are billed by. Input tokens are everything you send in. Output tokens are what the model writes back. Output usually costs more per token, but input is usually much bigger.

Context is everything sent to the model on one call: instructions, the conversation so far, skills that loaded, tool definitions and tool results. You pay for all of it, every call.

## Why do turns multiply cost?

Because each turn re-sends the growing conversation. Turn 1 sends the instructions and the task. Turn 2 sends all that plus what turn 1 produced. By turn 8 the model is re-reading seven turns of history.

So a 10-turn task costs much more than ten times a 1-turn task. In **lowob**'s illustrative trace, the input sent grows from about 4,000 tokens on turn 1 to about 32,000 on turn 8. Add up all eight and you've paid for 144,000 input tokens, which is 36 times what turn 1 sent.

For the per-run math, see **lowob**'s [cost per run](https://lowob.com/research/ai-agent-cost-per-run/) page. This lesson explains why it works out that way.

## What do tools, memory and skills add?

Each one rides along in the context. Every tool definition is sent on every call, so ten tools you never use still cost tokens. A long memory file is read every turn. Instructions are sent every turn.

Skills are much lighter on this, at about 100 tokens each at startup, with the body loaded only when the skill is used. Cloudflare's MCP guidance warns about tool definitions crowding the context window for the same reason. What a server itself costs to host is a separate bill, covered in [what it costs to run an MCP server](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/).

## What about hosting and seats?

Hosting is usually a small, steady cost, though for a light weekly agent it can still be more than the tokens. The SDKs are free, so you pay for the place the agent runs, if it isn't your laptop. Cloudflare's paid Workers plan has a $5 a month minimum in groundcontrol, and the free one covers 100,000 requests a day with 10 ms of CPU time for each, so see if a light agent fits in that first. Cloudflare AI Gateway, which sits in front of model calls, is free on all plans with a 5% fee on credits bought through Unified Billing. Claude Managed Agents adds $0.08 per session-hour on top of token rates, counted only while the session is running, per Claude's pricing page. For vendor price comparisons, see the [AI agent pricing teardown](https://lowob.com/research/ai-agent-pricing-teardown-2026/), and for build, buy and run budgets, [how much an AI agent costs](https://lowob.com/research/how-much-does-an-ai-agent-cost/).

## What is the cost people forget?

It's people's time, because someone has to read the drafts and say yes or no. At Quillmoor, **lowob**'s made-up 12-person company, that is 10 minutes a week to approve the Search Console fixes. It doesn't show up on a model invoice, so most budgets leave it out.

To put it in the formula, count the approvals in a week, multiply by the minutes each one takes, and then by your hourly cost.

## What's the formula, worked for one agent?

Each driver, and how to measure and cut it:

| Driver | What it is | How to measure | How to cut it |
| --- | --- | --- | --- |
| Tokens per turn | Text sent and written each turn | Run log: usage on the result | Shorter instructions, memory and tool lists |
| Turns per task | Loops before it stops | `num_turns` on the result | Clearer instructions, a turn limit |
| Tasks per month | How often it runs | Your schedule | Run weekly, not daily, if weekly is enough |
| Price per token | Your model's rate | Provider's price page (rates above, confirmed December 20, 2026) | The smallest model that passes your tests |
| People's time | Review and approval minutes | A stopwatch | Fewer, clearer drafts |

Now a worked example. The token counts come from **lowob**'s illustrative trace. The prices are the list prices in the Key facts table, confirmed December 20, 2026.

- Weekly run: 8 turns, with input tokens growing 4,000 a turn (4,000 on turn 1, 32,000 on turn 8). That is 144,000 input tokens. Output: 500 tokens a turn, 4,000 in total.
- Model cost per run: 144,000 ÷ 1,000,000 × the input price, plus 4,000 ÷ 1,000,000 × the output price.
- Four runs a month: four times that.

| Model | Input / output per 1M | Cost per run | Cost for four runs |
| --- | --- | --- | --- |
| Claude Fable 5.2 | $8 / $40 | $1.31 | $5.25 |
| Claude Opus 5.5 | $4 / $20 | $0.66 | $2.62 |
| Claude Sonnet 5.5 | $2 / $10 | $0.33 | $1.31 |
| Claude Haiku 5.5 | $0.10 / $0.50 | $0.02 | $0.07 |
| OpenAI gpt-6.3-astra | $8 / $40 | $1.31 | $5.25 |
| OpenAI gpt-6.2-sol | $2 / $10 | $0.33 | $1.31 |
| OpenAI gpt-6.1-terra | $1 / $5 | $0.16 | $0.66 |
| OpenAI gpt-6-luna | $0.10 / $0.50 | $0.02 | $0.07 |

For Sonnet 5.5, that is 144,000 ÷ 1,000,000 × $2 = $0.29 plus 4,000 ÷ 1,000,000 × $10 = $0.04, so about $0.33 a run. Every call here sends 32,000 input tokens or fewer, inside Haiku 5.5's 100K-token price tier.

None of these figures use prompt caching, which charges less for text you send again, so it can bring a loop like this one down. In **lowob**'s [cost per run](https://lowob.com/research/ai-agent-cost-per-run/) example, a different eight-call run on Sonnet 5.5 goes from $0.300 to $0.153 with caching on.

People's time: 10 minutes a week is about 43 minutes a month. At $60 an hour, a **lowob** assumption, that is $43.

On Sonnet 5.5 the model costs about $1.31 a month and the person costs about 33 times that. Even on Fable 5.2, at $5.25, review time is about 8 times the token bill. Your numbers will differ, but the thing to take away is that with a small, weekly agent, review time can outweigh tokens, while with a high-volume agent, tokens win.

![Cost drivers for one monthly budget. Bars: Model tokens 1.31; People's approval time 43.33; Hosting 5.](https://lowob.com/assets/agents/what-agents-cost-to-run-3.svg)

People's time is the biggest line.

Text version of this visual

1. Basis: Worked example on Claude Sonnet 5.5 list prices (December 20, 2026), people's time at $60 an hour (a **lowob** assumption), Cloudflare's $5 a month minimum for hosting.
2. Model tokens: 1.31
3. People's approval time: 43.33 [highlighted]
4. Hosting: 5

## Five ways to cut cost without breaking it

1. **Set limits.** `max_budget_usd` and a turn limit in Claude's SDK, `max_turns` (default 10) in OpenAI's, and a monthly budget at your model provider.
2. **Trim what's sent every turn.** Short instructions, short memory, only the tools the job needs.
3. **Cut turns.** Tell it when to stop, and handle the fixed steps in a plain workflow instead of asking the model each time.
4. **Right-size the model.** A bigger model costs more per token, but it may finish in fewer turns. Test both on 20 real past tasks, the way lesson 8 on testing sets it up, and compare cost per passed task.
5. **Cut review time.** Draft fewer things, and put the evidence next to each one.

## What we'd do

1. Run your agent once and write down input tokens, output tokens and turns from the log.
2. Fill in the calculator below, which is a short form you can copy, with your provider's current prices. **lowob**'s table is a starting point, so check the price page before you rely on it.
3. Add the people's-time line before you decide whether it's worth it.
4. Set the limits before you schedule it.

**lowob** tracks the cost of each groundcontrol recheck batch per run and per checked entry. The method will be published before the numbers, and the numbers only once they're checked.

```
AGENT COST CALCULATOR: fill in from one real run.
Input tokens per run:        ____ (from the run log)
Output tokens per run:       ____
Price per 1M input tokens:   $____ (your model, from the provider's price page)
Price per 1M output tokens:  $____
Runs per month:              ____
Model cost per month = runs × (input/1,000,000 × input price + output/1,000,000 × output price)
Hosting per month:           $____
Approval minutes per month:  ____ × your hourly cost ÷ 60
TOTAL per month:             $____
```

Want help building your first agent? [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) starts with a free one-hour consultation. Audits start at $1,000, then an 8-week build. For model choices and gateways, see [model providers](https://lowob.com/synapse/stack/model-providers/) and [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/).

## Common questions

### Is the SDK itself paid?

The Claude Agent SDK and OpenAI Agents SDK are free. You pay for model usage.

### How do I cap spend?

Set a spend limit per run (Claude's `max_budget_usd`), a turn limit, and a monthly budget at your model provider.

### Is a bigger model always more expensive per task?

Per token, yes. Per task, not always: a stronger model may finish in fewer turns. Test both.

## Check your understanding

1. Why does a 10-turn task cost much more than ten times a 1-turn task? *Answer: each turn re-sends the growing conversation, so input tokens grow with each turn.*
2. Name the setting in Claude's SDK that caps spend per run. *Answer: `max_budget_usd`.*
3. What cost do most agent budgets leave out? *Answer: people's time spent reviewing and approving.*

## Glossary

- **Token:** a chunk of text, roughly a short word, that models are billed by.
- **Input tokens:** text sent to the model.
- **Output tokens:** text the model writes.
- **Context:** everything sent to the model on one call.
- **Spend limit:** a cap that stops a run at a dollar amount.

**Next:** lesson 10, [your first build in one hour](https://lowob.com/research/agents/your-first-build-in-one-hour/).

In this series · **lowob** AGENTS · Module 0: Agents 101

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [What an AI agent is, in one page](https://lowob.com/research/agents/what-an-agent-is/) Agents 101
- [The five parts of an AI agent: model, instructions, skills, tools and memory](https://lowob.com/research/agents/the-five-parts-of-an-agent/) Agents 101
- [How the agent loop works: one example task traced step by step](https://lowob.com/research/agents/how-the-loop-works/) Agents 101
- [Agent, workflow, chatbot or skill: how to pick the right one](https://lowob.com/research/agents/agent-vs-workflow-vs-chatbot-vs-skill/) Agents 101
- [Tools and connectors: how agents use APIs and MCP](https://lowob.com/research/agents/tools-and-connectors-apis-and-mcp/) Agents 101
- [Agent memory explained: what an agent remembers, and what it should forget](https://lowob.com/research/agents/memory-explained/) Agents 101
- [Agent guardrails: permissions, approvals and what to do when it fails](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/) Agents 101
- [How to tell if an agent is working: tests and logs](https://lowob.com/research/agents/how-to-tell-if-an-agent-is-working/) Agents 101
- [Your first agent build: a one-hour exercise with a template](https://lowob.com/research/agents/your-first-build-in-one-hour/) Agents 101

## Next move

Copy the input tokens, output tokens and turns from one of your agent's runs into the calculator, then add the minutes somebody spends approving its work. If the total is higher than the job is worth to you, bring the filled-in form to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-agents-cost-to-run) Starts with a free one-hour consultation.

## Sources

- [claude-agent-sdk on PyPI](https://pypi.org/project/claude-agent-sdk/) (version 0.2.200, checked December 20, 2026)
- [OpenAI Agents SDK: running agents](https://openai.github.io/openai-agents-python/running_agents/)
- [Agent Skills specification](https://agentskills.io/specification)
- [Cloudflare Agents: MCP guidance](https://developers.cloudflare.com/agents/model-context-protocol/)
- [Claude pricing](https://claude.com/pricing) and [Claude API pricing docs](https://platform.claude.com/docs/en/about-claude/pricing) (list prices confirmed by **lowob** December 20, 2026, and the API docs checked again December 23, 2026)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing) (confirmed by **lowob** December 20, 2026)
- groundcontrol by **lowob**, read December 20, 2026: [Claude Agent SDK](https://lowob.com/synapse/tools/claude-agent-sdk/), [OpenAI](https://lowob.com/synapse/tools/openai/), [Cloudflare](https://lowob.com/synapse/tools/cloudflare/), [Cloudflare AI Gateway](https://lowob.com/synapse/tools/cloudflare-ai-gateway/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). What AI agents cost to run, and why. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/what-agents-cost-to-run/](https://lowob.com/research/agents/what-agents-cost-to-run/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added Cloudflare's free Workers plan next to the $5 paid one.
- December 23, 2026: Put the worked example's three costs up front, noted that prompt caching isn't included, and rechecked Anthropic's prices.
- December 20, 2026: First published.
