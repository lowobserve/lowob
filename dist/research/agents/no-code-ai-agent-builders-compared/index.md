# No-code AI agent builders compared: what a 12-person team can build without a developer

Source: https://lowob.com/research/agents/no-code-ai-agent-builders-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Compare no-code agent builders by your must-haves: approval step, Workspace link, no code. Prices as written and a 20-task test to run before you pay.

<section id="answer">

**The best no-code AI agent builder for a small team is the one that passes your must-haves first (a documented human approval step, your apps, no code) and then your 20-task test, not the one with the longest feature list. As of December 20, 2026, only n8n has a documented approval step on the pages **lowob** read. For the others it is unknown, and it stays unknown here.**

</section>

**IN SHORT:** A no-code agent builder lets you assemble an agent from a screen instead of code. Choose by your must-haves, read each price exactly as the vendor writes it, and never add prices that use different units (a month, a user, credits). Then run the same 20 real tasks through your top two or three before you pay.

## Key facts

| Fact | Detail |
|---|---|
| n8n approval | Documents human-in-the-loop approval for tool calls ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| Zapier approval | The Zapier Agents help page does not state an approval step. Not confirmed as of December 20, 2026 ([Zapier help](https://help.zapier.com/hc/en-us/articles/24393442652557)) |
| Make approval | The Make AI Agent help page does not state an approval step. Not confirmed as of December 20, 2026 ([Make help](https://help.make.com/make-ai-agent-new-app)) |
| Make AI Agent status | In open beta, so product functionality and pricing may change ([Make help](https://help.make.com/make-ai-agent-new-app)) |
| n8n | €20 a month, billed annually; Community Edition is free to self-host ([groundcontrol](https://lowob.com/synapse/tools/n8n/)) |
| Zapier | From $19.99 a month, billed annually ([groundcontrol](https://lowob.com/synapse/tools/zapier/)) |
| Make | $12 a month at 10,000 credits ([groundcontrol](https://lowob.com/synapse/tools/make/)) |
| Lindy | $49.99 a user a month. The unit is unclear, so **lowob** hasn't written a team total ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Gumloop | $37 a month ([groundcontrol](https://lowob.com/research/ground-control/)) |
| MindStudio | From $20 a month, or $16 a month billed yearly ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Dust | €30 a user a month ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Relevance AI | Not published ([groundcontrol](https://lowob.com/synapse/tools/relevance-ai/)) |

## Want this? Copy this skill

Choose a no-code agent builder against your own must-haves, not a vendor's feature list. Paste the comparison table. The skill drops tools that fail a must-have, scores the rest and writes the 20-task test to run before you pay.

Visual: From a table to a trial shortlist

1. Input: Your needs and the table
2. Agent step: Drop tools that fail a must
3. Person reviews: Score the rest, unknown stays unknown
4. Person approves: Person chooses and signs up
5. Output: Shortlist and the 20-task test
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
Criteria to start from (edit them): Human approval step (must); connects to Google Workspace and Slack (must); price published (nice); runs on a schedule (nice); no code needed (must).
For builders, the approval step must be a documented feature, not a promise in the prompt. Mark it unknown unless the vendor page you read states it.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```text
Shortlist for the company (12 people, nobody codes). Job: draft replies from the shared inbox for a person to send. Budget: under $300 a month in total. Must: documented human approval step, Google Workspace connection, no code. Table:
- n8n | workflow builder | price: "€20 a month, billed annually; Community Edition is free to self-host" | notes: human-in-the-loop for tool calls is documented (docs.n8n.io, read 2026-12-20)
- Zapier | workflow and agents | price: "from $19.99 a month, billed annually" | notes: Zapier Agents help page read 2026-12-20 states no approval step
- Make | workflow and agents | price: "$12 a month at 10,000 credits" | notes: AI Agent help page read 2026-12-20 states no approval step
- Lindy | agent builder | price: "$49.99 a user a month" | notes: home page read; approval not stated
- Gumloop | agent builder | price: "$37 a month" | notes: home page read; approval not stated
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above and a trimmed version of this page's table. The approval notes come from vendor help pages read that day. Nothing was bought or signed up for.

```text
| Tool | Price (as in table) | Approval step (must) | Google Workspace (must) | No code (must) | Unknowns |
| n8n | €20 a month, billed annually; Community Edition is free to self-host | 2 (documented) | unknown | 1 (low-code nodes) | Google Workspace connection |
| Zapier | from $19.99 a month, billed annually | unknown | unknown | 2 | approval step; Workspace |
| Make | $12 a month at 10,000 credits | unknown | unknown | 2 | approval step; Workspace |
| Lindy | $49.99 a user a month | unknown | unknown | 2 | approval; seats for 12 people (unit: a user) |
| Gumloop | $37 a month | unknown | unknown | 2 | approval; Workspace |

Trial these: n8n (approval step documented), Zapier and Make (approval must be confirmed on the vendor's page before trial).
Dropped, and why: none fail a must yet; Lindy is held back because its price is per user and the table does not say for how many users the 12-person total would be (not added up).
The 20-task test: 20 past inbox messages, pass rule per row, same sheet for each tool, plus one row where the draft must wait for approval and one where it must refuse to send.
```

Read it for what it won't do. It does not rank by price, because the units differ, and it does not give a tool credit for an approval step nobody documented.

Visual: A feature list versus a shortlist

1. Before (Feature list): "Eight builders, all with AI agents, memory and integrations."
2. After (Shortlist): Trial n8n, Zapier, Make; Lindy held back on a per-user price; approval unknown for four.
Visual: This agent's five parts

1. Model, used. Any capable chat model
2. Instructions, used. Only use the table and notes
3. Skills, used. agent-tool-shortlist (new)
4. Tools, not used
5. Memory, not used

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

## What are your must-haves?

Write at most five, and mark each "must" or "nice". **lowob**'s example company, Quillmoor, has 12 people, nobody who codes, and a shared inbox it wants a drafting agent for. Its list:

| Criterion | Must or nice |
|---|---|
| Documented human approval step | Must |
| Connects to Google Workspace and Slack | Must |
| No code needed | Must |
| Price published | Nice |
| Runs on a schedule | Nice |

A tool that fails a "must" is out, however good its demo looks.

## How do the builders compare on price and unknowns?

On price text alone you can't rank them, because the units differ: a month, a user, credits. n8n bills a monthly plan and has a free self-hosted edition. Zapier is a monthly plan. Make is a monthly plan priced by credits, and Lindy and Dust are priced per user. Adding those together would be wrong, so don't.

What matters more is what **lowob** doesn't know. For Zapier, Make, Lindy, Gumloop, MindStudio and Dust, the pages read do not state an approval step. That doesn't mean they lack one. It means you must find out before you trust one with sending anything. It also hasn't been confirmed which of them connect to Google Workspace.

## Why is the approval step a feature, not a prompt?

A prompt can ask an agent to wait for a person, and a prompt can be overridden. A built-in approval step stops the tool call until a person says yes. n8n documents that for tool calls. For the others, treat approval as unknown until the vendor's page says so, and test it with a row in your 20 tasks where the draft must wait.

**lowob**'s rule: any agent that sends, posts, pays, deletes or changes live data has a person-approval step. Drafting alone needs none.

Visual: Builder or SDK?

- Question: Does anyone on the team write code?
-   If yes: Answer: Consider an SDK: More control, more upkeep.
-   If no: Question: Is a documented approval step available?
-     If yes: Answer: Trial the builder: Run the 20-task test.
-     If no: Answer: Do not use it for sending: Drafting only.

## What is each builder best at?

**lowob** hasn't tested these builders against a common task, so no winner is named. Here is what the pages read say each one does:

- **n8n:** a workflow builder whose AI Agent node connects a chat model to one or more tools, with the agent choosing which to call. It can use outside MCP servers through its MCP Client Tool node ([n8n docs](https://docs.n8n.io/)).
- **Make:** its AI Agent (New) app lets an agent use tools that are modules, scenarios and MCP tools, plus knowledge files for extra context ([Make help](https://help.make.com/make-ai-agent-new-app)).
- **Zapier:** Zapier Agents are AI assistants that do work on your behalf, with a trigger, actions and knowledge sources ([Zapier help](https://help.zapier.com/hc/en-us/articles/24393442652557)).
- **Lindy, Gumloop, MindStudio, Dust, Relevance AI:** agent builders by their own descriptions. Not yet tested by **lowob**.

## What is the 20-task test?

Take 20 real past tasks, write a pass rule for each, run the same sheet through each tool, and add a refuse row for every risky action. For Quillmoor that means 20 past inbox messages, one row where the draft must wait for approval and one where the agent must refuse to send. The ops lead trials two builders on the same 20 messages and keeps the one that passes the approval row.

## What does it cost to run?

Builders charge in different units, so a fair cost needs your own volume. Use this formula: monthly fee + (runs × credits per run × price per credit), then model costs if they are billed separately. Run the 20-task test and read the credits used. **lowob** hasn't measured any of these yet.

## When is a builder not enough?

When someone on the team writes code and you need finer control, such as a spend cap or a custom approval. That is the SDK side of the choice. See [agent SDKs for small teams](https://lowob.com/research/agent-sdks-compared/), [workflow automation versus AI agents](https://lowob.com/research/workflow-automation-vs-ai-agents/) and [the cost of one agent run](https://lowob.com/research/ai-agent-cost-per-run/).

## What we'd do

1. Write your five criteria, with the approval step as a "must".
2. Fill the table from each vendor's own page, with the date you read it.
3. Paste it into the skill. Trial the top two or three, never one.
4. Build the 20-task sheet from real past tasks, plus a refuse row.
5. Run every trial on the same sheet. Read the credits used.
6. A person picks and signs up. The agent never buys.

Want help building your first agent? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Do I need a developer?

Not for these builders, though someone must own the set-up.

### Which has a human approval step?

Check each vendor's page. n8n documents it. Zapier and Make state none on the pages **lowob** read, which is not the same as saying they have none.

### Can I add the prices together?

No. The units differ: a user, a month, credits.

## Sources

- [n8n human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [n8n docs](https://docs.n8n.io/)
- [Zapier Agents help](https://help.zapier.com/hc/en-us/articles/24393442652557)
- [Make AI Agent help](https://help.make.com/make-ai-agent-new-app)
- [Claude Help Center: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code skills docs](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [groundcontrol](https://lowob.com/research/ground-control/)
- [n8n on **lowob** SYNAPSE](https://lowob.com/synapse/tools/n8n/)
- [Zapier on **lowob** SYNAPSE](https://lowob.com/synapse/tools/zapier/)
- [Make on **lowob** SYNAPSE](https://lowob.com/synapse/tools/make/)
- [Relevance AI on **lowob** SYNAPSE](https://lowob.com/synapse/tools/relevance-ai/)
- [How to choose an AI agent platform](https://lowob.com/research/how-to-choose-an-ai-agent-platform/)
- [No-code agent builders stack](https://lowob.com/synapse/stack/no-code-agent-builders/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [How to Choose an AI Agent Platform: A Buyer's Checklist](https://lowob.com/research/how-to-choose-an-ai-agent-platform/)
- [The Best No-Code AI Agent Builders for 2027](https://lowob.com/synapse/stack/no-code-agent-builders/)
- [Workflow Automation vs AI Agents: Which Do You Need?](https://lowob.com/research/workflow-automation-vs-ai-agents/)
- [How to Track the Cost of Each AI Agent Run](https://lowob.com/research/ai-agent-cost-per-run/)
- [Agent SDKs for small teams: what to pick when one developer builds](https://lowob.com/research/agent-sdks-compared/)
