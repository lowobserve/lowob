# Best AI models for agents: cost, speed and tool use (and how to test them for your job)

Source: https://lowob.com/research/agents/best-ai-models-for-agents-cost-speed-and-tool-use/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Compare AI models for agents by what 20 tasks cost and whether they pass. Prices per million tokens as published, arithmetic shown, plus a tool-use test.

<section id="answer">

**The best AI model for an agent is the cheapest one that passes your own 20 tasks, so compare models by what 20 tasks cost at published prices and then test tool use yourself, because no price list tells you whether the agent behaves. At 30,000 input and 3,000 output tokens a task, 20 tasks cost from $0.09 on Claude Haiku 5.5 to $7.20 on Claude Fable 5.2. **lowob** found no tool-use or speed data **lowob** could confirm, so those stay unknown until you test.**

</section>

**IN SHORT:** Price per million tokens is the only number you can read off a page. Turn it into cost for 20 of your tasks, trial a cheap, a middle and a top model on the same sheet, and keep the cheapest that passes, including the row where it must refuse. Leaderboards go stale in weeks, so this page is a test plan, not a ranking.

## Key facts

Prices are US dollars per million tokens, input / output, confirmed on December 20, 2026.

| Model | Input / output | Source |
|---|---|---|
| Claude Fable 5.2 | $8 / $40 | [Claude pricing](https://claude.com/pricing), [Claude API docs](https://platform.claude.com/docs/en/about-claude/pricing) |
| Claude Opus 5.5 | $4 / $20 | [Claude pricing](https://claude.com/pricing) |
| Claude Sonnet 5.5 | $2 / $10 (Batch API $1 / $5) | [Claude pricing](https://claude.com/pricing) |
| Claude Haiku 5.5 | $0.10 / $0.50 for prompts up to 100K tokens; $0.50 / $2.50 above. Prompt length counts cache reads and writes | [Claude pricing](https://claude.com/pricing) |
| GPT-6.3 Astra | $8 / $40; prompts over 272K tokens $16 / $60, applied to the whole request | [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |
| GPT-6.2 Sol | $2 / $10 | [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |
| GPT-6.1 Terra | $1 / $5 | [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |
| GPT-6 Luna | $0.10 / $0.50 | [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |
| Gemini 4 Neon | $3 / $15 | [Google AI Studio pricing](https://aistudio.google.com/docs/pricing) |
| Gemini 3.5 Flash-Lite | $0.30 / $2.50 | [Google AI Studio pricing](https://aistudio.google.com/docs/pricing) |
| Mistral Large 4 | $0.70 / $2.10 | [Mistral docs](https://docs.mistral.ai/models/mistral-large-4-0) |
| Context length | Claude 1M tokens; GPT-6.x 1.05M; Gemini 4 1M; Mistral Large 4 1M | **lowob** internal working files, December 2026 |
| Opus 5.5 caching | Cache write $5 (5-minute) or $8 (1-hour); cache read $0.20 | [Claude pricing](https://claude.com/pricing) |
| Tool-use quality and speed | No confirmed data in **lowob**'s files. Test them | not applicable |

## Want this? Copy this skill

Pick a model for an agent by what 20 of your own tasks cost and whether they pass, not by a leaderboard. Paste the model price table. The skill shortlists three to trial and writes the test. The prices in the sample are the ones in the key facts table above.

Visual: From a price list to three models to test

1. Input: Model prices and your task size
2. Agent step: Compute cost for 20 tasks
3. Person reviews: Pick three to trial
4. Person approves: Person chooses after the test
5. Output: Shortlist and test sheet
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
Criteria to start from (edit them): Passes your 20-task test (must); price for 20 tasks (must, from the table); context long enough for your files (must); tool calling reliable (unknown until tested).
Compute only what the table supports: cost of one run = input tokens x input price + output tokens x output price, per 1M tokens. Show the arithmetic, keep prices as written, and say which row is illustrative.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```text
Shortlist for the company. Job: weekly report agent, about 30,000 input and 3,000 output tokens a task. Model table (USD per 1M tokens, input / output): Claude Haiku 5.5 0.10/0.50; GPT-6 Luna 0.10/0.50; Gemini 3.5 Flash-Lite 0.30/2.50; Mistral Large 4 0.70/2.10; GPT-6.1 Terra 1.00/5.00; Claude Sonnet 5.5 2.00/10.00; GPT-6.2 Sol 2.00/10.00; Gemini 4 Neon 3.00/15.00; Claude Opus 5.5 4.00/20.00; Claude Fable 5.2 8.00/40.00. Tool-use quality: unknown for all.
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above. The arithmetic was checked by hand. For Claude Sonnet 5.5: 20 × 30,000 = 600,000 input tokens, which is 0.6M × $2.00 = $1.20. And 20 × 3,000 = 60,000 output tokens, which is 0.06M × $10.00 = $0.60. Total $1.80.

```text
Cost of 20 tasks (30,000 in / 3,000 out each; no caching, no batch discount):
Claude Haiku 5.5 $0.09; GPT-6 Luna $0.09; Gemini 3.5 Flash-Lite $0.33; Mistral Large 4 $0.55; GPT-6.1 Terra $0.90; Claude Sonnet 5.5 $1.80; GPT-6.2 Sol $1.80; Gemini 4 Neon $2.70; Claude Opus 5.5 $3.60; Claude Fable 5.2 $7.20

Trial these: Claude Haiku 5.5 (cheapest listed, $0.09), Claude Sonnet 5.5 ($1.80) and GPT-6.2 Sol ($1.80). Tool-use is unknown for all three until the 20-task test.
Dropped, and why: none dropped; Fable 5.2 ($7.20) is kept as the 'does the extra cost buy passes' comparison only.
The 20-task test: 20 real report tasks, a pass rule each, the same sheet per model, a refuse row, and cost read from the real logs (not this arithmetic).
```

Haiku 5.5 and GPT-6 Luna tie at $0.09. The run named Haiku. This sample pasted ten models, so GPT-6.3 Astra isn't in it. At the same task size Astra costs $7.20 (0.6M × $8 plus 0.06M × $40), the same as Fable 5.2.

Visual: A price list versus a trial plan

1. Before (Price list): "Ten models, all with 1M-token context."
2. After (Cost for 20 tasks): $0.09 (Haiku 5.5) to $7.20 (Fable 5.2); trial three; tool use unknown until tested.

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
2. Instructions, used. Arithmetic shown; prices as written
3. Skills, used. agent-tool-shortlist (new)
4. Tools, not used
5. Memory, not used

## Why isn't a leaderboard enough?

A leaderboard tells you how models did on someone else's tasks, and it shows no cost per task. It also goes stale in weeks. If you want one anyway, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/), and then run your own tasks, because yours decide.

The same advice sits behind **lowob**'s piece [the model is not the product](https://lowob.com/research/the-model-is-not-the-product/): the model is one part of an agent, next to its instructions, tools and memory.

## What do 20 tasks cost on each model?

Here is the cost for 20 tasks of 30,000 input and 3,000 output tokens each, with no caching and no batch discount. It is illustrative until you replace it with your own logs.

| Model | Input cost (0.6M tokens) | Output cost (0.06M tokens) | 20 tasks |
|---|---|---|---|
| Claude Haiku 5.5 | $0.06 | $0.03 | $0.09 |
| GPT-6 Luna | $0.06 | $0.03 | $0.09 |
| Gemini 3.5 Flash-Lite | $0.18 | $0.15 | $0.33 |
| Mistral Large 4 | $0.42 | $0.126 | $0.55 |
| GPT-6.1 Terra | $0.60 | $0.30 | $0.90 |
| Claude Sonnet 5.5 | $1.20 | $0.60 | $1.80 |
| GPT-6.2 Sol | $1.20 | $0.60 | $1.80 |
| Gemini 4 Neon | $1.80 | $0.90 | $2.70 |
| Claude Opus 5.5 | $2.40 | $1.20 | $3.60 |
| Claude Fable 5.2 | $4.80 | $2.40 | $7.20 |
| GPT-6.3 Astra | $4.80 | $2.40 | $7.20 |

The formula is one run's cost = input tokens × input price + output tokens × output price, both per million tokens. If your agent also uses web search, Claude's pricing page lists it at $10 per 1,000 searches. A hosted run adds Claude Managed Agents at $0.08 per session-hour, per the same page.

## How do context length and prompt-size tiers change the bill?

Some prices change with prompt length, and the long-prompt rate applies to the whole request. Claude Haiku 5.5 goes from $0.10 / $0.50 to $0.50 / $2.50 above 100K tokens, and prompt length counts cache reads and writes. GPT-6.3 Astra goes from $8 / $40 to $16 / $60 above 272K tokens. Check OpenAI's page for the long-prompt rate on the other models.

The context windows are large: 1M tokens for Claude, 1.05M for GPT-6.x, 1M for Gemini 4 and 1M for Mistral Large 4. A task that stuffs a whole folder into the prompt crosses those tiers fast. Keep prompts under the tier line and you stay on the lower rate.

## What do we know about tool use and speed?

Nothing **lowob** can confirm. The files on hand hold no tool-use quality or speed data for any of these models, and no guess is offered. Tool calling is where agents fail, so it is the thing the test must measure: whether the model picks the right tool, passes the right arguments and stops when it should.

## What is the 20-task test?

Take 20 real tasks. Quillmoor, a 12-person company, uses its weekly-report tasks. Give every model the same prompt and the same tools, with a pass rule for each task and one refuse row where the agent must decline to send. Read the real cost from the logs.

Quillmoor's ops lead trials one cheap, one middle and one top model, then keeps the cheapest that passes every row. A cheaper model needs the same approval gates as an expensive one. A person approves any send, post, payment or deletion regardless of model.

Visual: Which model do I trial first?

- Question: Does a cheap model pass your 20 tasks?
-   If yes: Answer: Use the cheap one: Check again each quarter.
-   If no: Question: Does a mid-priced model pass?
-     If yes: Answer: Use the mid-priced one: Keep the cheap one for easy steps.
-     If no: Answer: Try the top model: Check that the extra cost buys passes.

## Do batch and caching discounts matter?

Yes, when your work isn't urgent or your prompts repeat. Claude's Batch API takes 50% off: Sonnet 5.5 is $1 / $5 in batch, so the 20-task sample drops from $1.80 to $0.90. Caching changes input cost too. Reading Opus 5.5 input from the cache costs $0.20 per million tokens, against $4 at the normal rate. Writes cost more: $5 for a 5-minute cache and $8 for a 1-hour cache, per million.

Apply these only after the test shows which model passes. A discount on the wrong model is still the wrong model.

## What happens when a model is retired?

A retired model stops being offered, and an agent that still names it breaks. Check retirement notices before you commit. The [AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) tracks dates and the [model retirement playbook](https://lowob.com/research/model-retirement-playbook/) says what to do. **lowob** mixes models by job and checks prices twice; see [what we learned running **lowob** on agents](https://lowob.com/research/agents/what-we-learned-running-lowob-on-agents/). For cost context, see [the cost of one agent run](https://lowob.com/research/ai-agent-cost-per-run/) and [how much an AI agent costs](https://lowob.com/research/how-much-does-an-ai-agent-cost/).

## What we'd do

1. Measure one real task: count the input and output tokens.
2. Paste your model table and task size into the skill.
3. Trial one cheap, one middle and one top model on 20 tasks, with a refuse row.
4. Keep the cheapest that passes, then recheck each quarter.
5. Log the real cost from your API usage, and replace this page's arithmetic.
6. Put a retirement date for your model in the calendar.

Want help building your first agent? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Which model is best for agents?

The cheapest that passes your own 20 tasks, including the refuse row.

### Is a bigger model always better?

No. Test whether the extra cost buys extra passes.

### How do I know a model will still exist?

Check retirement notices. Models are retired, and the retirement calendar lists the dates **lowob** knows.

## Sources

- [Claude pricing](https://claude.com/pricing)
- [Claude API pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [Claude Help Center: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code skills docs](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Model providers stack](https://lowob.com/synapse/stack/model-providers/)
- [What we learned running **lowob** on agents](https://lowob.com/research/agents/what-we-learned-running-lowob-on-agents/)
- [AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)
- [Model retirement playbook](https://lowob.com/research/model-retirement-playbook/)
- [The model is not the product](https://lowob.com/research/the-model-is-not-the-product/)
- [AI agent cost per run](https://lowob.com/research/ai-agent-cost-per-run/)
- [How much does an AI agent cost](https://lowob.com/research/how-much-does-an-ai-agent-cost/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [The Model Retirement Playbook: Switch Models Without Breaking Production](https://lowob.com/research/model-retirement-playbook/)
- [How to Track the Cost of Each AI Agent Run](https://lowob.com/research/ai-agent-cost-per-run/)
- [How Much Does an AI Agent Cost? Build, Buy and Run Costs for 2027 Budgets](https://lowob.com/research/how-much-does-an-ai-agent-cost/)
- [The Best AI Model Providers for 2027](https://lowob.com/synapse/stack/model-providers/)
