# No-code AI agent builders compared: what a 12-person team can build without a developer

Source: https://lowob.com/research/agents/no-code-ai-agent-builders-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Eight no-code agent builders compared. n8n and Gumloop document a human approval step. See prices, what's still unknown and a 20-task test to run first.

**The best no-code AI agent builder for a small team is the one that passes your must-haves first (a documented human approval step, your apps, no code) and then your 20-task test. If approval matters most, start with n8n and Gumloop, because both document a pause that holds a tool call until a person says yes. Lindy says it asks before it acts, Zapier has you write the step into the agent's instructions, and for the others it's still unknown. Paid plans start at $12 a month on Make and €20 a month on n8n, both billed yearly, and n8n is free if you host it yourself.**

**IN SHORT:** A no-code agent builder lets you put an agent together from a screen instead of writing code. Choose by your must-haves, read each price exactly as the vendor writes it, and never add up prices that use different units (a month, a user, credits). Then run the same 20 real tasks through your top two or three before you pay.

For the wider choice between platform types, see [how to choose an AI agent platform](https://lowob.com/research/how-to-choose-an-ai-agent-platform/) and **lowob**'s [no-code agent builders stack](https://lowob.com/synapse/stack/no-code-agent-builders/). This page is the dated table plus the test.

## Key facts

| Fact | Detail |
| --- | --- |
| n8n approval | Documents human-in-the-loop approval for tool calls ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| Zapier approval | You [add the approval step to the agent's instructions](https://help.zapier.com/hc/en-us/articles/41776074420493), so it asks in a chat or email app before it goes on. If the agent runs inside a Zap, a separate [Human in the Loop step](https://help.zapier.com/hc/en-us/articles/38733184458765/) can pause the Zap for review. The main Zapier Agents help page doesn't state an approval step ([Zapier help](https://help.zapier.com/hc/en-us/articles/24393442652557)) |
| Make approval | The Make AI Agent help page does not state an approval step. Not confirmed as of December 20, 2026 ([Make help](https://help.make.com/make-ai-agent-new-app)) |
| Lindy and Gumloop approval | Gumloop holds a gated tool call until a person approves it, but its app-level setting starts as always allow, so you have to turn approval on ([Gumloop](https://docs.gumloop.com/core-concepts/human_in_the_loop)). Lindy's [pricing page](https://www.lindy.ai/pricing) says it won't send, post or update anything outside without approval. **lowob** hasn't read Lindy's [human in the loop page](https://docs.lindy.ai/testing/human-in-the-loop) yet |
| Make AI Agent status | In open beta, so product functionality and pricing may change ([Make help](https://help.make.com/make-ai-agent-new-app)) |
| n8n | €20 a month, billed annually; Community Edition is free to self-host ([groundcontrol](https://lowob.com/synapse/tools/n8n/)) |
| Zapier | Free for 100 tasks a month, then from $19.99 a month, billed annually ([groundcontrol](https://lowob.com/synapse/tools/zapier/)) |
| Make | Free for 1,000 credits a month, then $12 a month at 10,000 credits, billed yearly, or $16 billed monthly ([groundcontrol](https://lowob.com/synapse/tools/make/)) |
| Lindy | $49.99 a month on the Team plan for 5,000 credits, billed per active user, so 12 active users would be about $600 a month. A new workspace gets $50 in credits that last 7 days ([Lindy](https://www.lindy.ai/pricing), read December 24, 2026, and [**lowob**'s pricing teardown](https://lowob.com/research/ai-agent-pricing-teardown-2026/)). It's also in **lowob**'s [top 100 list](https://lowob.com/research/top-100-ai-gtm-tools-2027/) |
| Gumloop | Free tier, then $37 a month ([groundcontrol](https://lowob.com/research/ground-control/)) |
| MindStudio | Free tier, then from $20 a month, or $16 a month billed yearly ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Dust | €30 a user a month ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Relevance AI | Not published ([groundcontrol](https://lowob.com/synapse/tools/relevance-ai/)) |

## Want this? Copy this skill

Choose a no-code agent builder against your own must-haves instead of a vendor's feature list. You paste in the comparison table, and the skill drops the tools that fail a must-have, scores the rest and writes the 20-task test to run before you pay.

![From a table to a trial shortlist. Steps: Your needs and the table; Drop tools that fail a must; Score the rest, unknown stays unknown; Person chooses and signs up; Shortlist and the 20-task test.](https://lowob.com/assets/agents/no-code-ai-agent-builders-compared-1.svg)

The agent flow.

Text version of this visual

1. Input: Your needs and the table
2. Agent step: Drop tools that fail a must
3. Person reviews: Score the rest, unknown stays unknown
4. Person approves: Person chooses and signs up
5. Output: Shortlist and the 20-task test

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
Criteria to start from (edit them): Human approval step (must); connects to Google Workspace and Slack (must); price published (nice); runs on a schedule (nice); no code needed (must).
For builders, the approval step must be a documented feature, not a promise in the prompt. Mark it unknown unless the vendor page you read states it.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills are available on every Claude plan, including Free, once code execution is turned on, though a Team or Enterprise owner can switch them off ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```
Shortlist for the company (12 people, nobody codes). Job: draft replies from the shared inbox for a person to send. Budget: under $300 a month in total. Must: documented human approval step, Google Workspace connection, no code. Table:
- n8n | workflow builder | price: "€20 a month, billed annually; Community Edition is free to self-host" | notes: human-in-the-loop for tool calls is documented (docs.n8n.io, read 2026-12-20)
- Zapier | workflow and agents | price: "from $19.99 a month, billed annually" | notes: Zapier Agents help page read 2026-12-20 states no approval step
- Make | workflow and agents | price: "$12 a month at 10,000 credits" | notes: AI Agent help page read 2026-12-20 states no approval step
- Lindy | agent builder | price: "$49.99 a user a month" | notes: home page read; approval not stated
- Gumloop | agent builder | price: "$37 a month" | notes: home page read; approval not stated
```

## What you should see

**lowob** tested this on December 20, 2026, using the skill text above and a trimmed version of this page's table with five of the eight builders: n8n, Zapier, Make, Lindy and Gumloop. The approval notes come from vendor pages read that day, and nothing was bought or signed up for.

```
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

It's worth reading for what it won't do. It doesn't rank by price, because the units differ, and it doesn't give a tool credit for an approval step that isn't in the notes. That's why four of the five came back unknown. **lowob** read the approval details for Zapier, Lindy and Gumloop in the table above after this test, so paste them into your own notes before you run it, and expect Gumloop to do better than it did here.

The skill gave n8n a 1 for its low-code nodes. **lowob**'s [n8n guide](https://lowob.com/research/agents/build-an-agent-in-n8n/) builds an agent with no code.

![A feature list versus a shortlist. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/no-code-ai-agent-builders-compared-3.svg)

The real test run.

Text version of this visual

1. Before (Feature list): "Eight builders, all with AI agents, memory and integrations."
2. After (Shortlist): Trial n8n, Zapier, Make; Lindy held back on a per-user price; approval unknown for four.

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/no-code-ai-agent-builders-compared-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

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
| --- | --- |
| It recommends a tool with an unknown key fact. | The rule says trial, not final choice. Keep it. |
| It converts or adds prices. | Prices are quoted as written, and the units differ. |
| It scores from memory. | It may use only the table and your notes. Add the vendor's page to the table. |
| You buy before the test. | The test comes first. |

## What are your must-haves?

Write at most five, and mark each one "must" or "nice". **lowob**'s example company, Quillmoor, has 12 people, nobody who codes, and a shared inbox it wants a drafting agent for. This is its list:

| Criterion | Must or nice |
| --- | --- |
| Documented human approval step | Must |
| Connects to Google Workspace and Slack | Must |
| No code needed | Must |
| Price published | Nice |
| Runs on a schedule | Nice |

If a tool fails a "must", it's out, however good its demo looks.

## How do the builders compare on price and unknowns?

You can't rank them on price text alone, because the units differ: a month, a user, credits. n8n bills a monthly plan and has a free self-hosted edition, Zapier is a monthly plan, Make is a monthly plan priced by credits, and Lindy and Dust are priced per user. Adding those together would be wrong, so don't.

What matters more is how each one handles approval. n8n and [Gumloop](https://docs.gumloop.com/core-concepts/human_in_the_loop) hold the tool call until a person says yes. Lindy says it asks before doing anything with an outside effect, like sending an email, and its [human in the loop page](https://docs.lindy.ai/testing/human-in-the-loop) is the place to check how. With [Zapier](https://help.zapier.com/hc/en-us/articles/41776074420493), the agent's approval step is a line in its instructions, so if it's going to send anything, run it inside a Zap and put the Human in the Loop step straight after it. The pages **lowob** read on December 20, 2026 for Make, MindStudio and Dust don't state an approval step, and it hasn't checked Relevance AI. That doesn't mean they lack one, but find out before you trust any of them to send something. **lowob** didn't check integration lists for this piece either, so look up Google Workspace and Slack on each vendor's integrations page before you shortlist.

## Why is the approval step a feature, not a prompt?

A prompt can ask an agent to wait for a person, but a prompt can be overridden, while a built-in approval step stops the tool call until a person says yes. n8n and Gumloop document the built-in kind, and Zapier's approval page for agents describes the prompt kind. When you read another vendor's page, look for which of the two it is. Then test it with a row in your 20 tasks where the draft must wait.

**lowob**'s rule is that any agent that sends, posts, pays, deletes or changes live data gets a step where a person approves. Drafting alone doesn't need one.

![Builder or SDK?. A decision tree that ends in a recommendation for each branch.](https://lowob.com/assets/agents/no-code-ai-agent-builders-compared-4.svg)

Builder or SDK?

Text version of this visual

- Question: Does anyone on the team write code?
- If yes: Answer: Consider an SDK: More control, more upkeep.
- If no: Question: Is a documented approval step available?
- If yes: Answer: Trial the builder: Run the 20-task test.
- If no: Answer: Do not use it for sending: Drafting only.

## What is each builder best at?

**lowob** hasn't tested these builders against a common task, so it isn't naming a winner. Here's what the pages it read say each one does:

- **n8n:** a workflow builder whose AI Agent node connects a chat model to one or more tools, with the agent choosing which to call. It can use outside MCP servers through its MCP Client Tool node ([n8n docs](https://docs.n8n.io/)).
- **Make:** its AI Agent (New) app lets an agent use tools that are modules, scenarios and MCP tools, plus knowledge files for extra context ([Make help](https://help.make.com/make-ai-agent-new-app)).
- **Zapier:** Zapier Agents are AI assistants that do work on your behalf, with a trigger, actions and knowledge sources ([Zapier help](https://help.zapier.com/hc/en-us/articles/24393442652557)). Zapier's approval article also says Agents is moving to AI by Zapier, so check which of the two you'd be building in before you start ([Zapier help](https://help.zapier.com/hc/en-us/articles/41776074420493)).
- **Lindy, Gumloop, MindStudio, Dust, Relevance AI:** agent builders by their own descriptions. Not yet tested by **lowob**.

## What is the 20-task test?

Take 20 real past tasks, write a pass rule for each, run the same sheet through each tool, and add a refuse row for every risky action. For Quillmoor that means 20 past inbox messages, plus one row where the draft must wait for approval and one where the agent must refuse to send. The ops lead trials two builders on the same sheet and keeps the one that passes the approval row.

Here's how that shortlist would go for Quillmoor. n8n and Gumloop go first, because they're the two with a documented hold on the tool call, at €20 a month billed yearly and $37 a month. Lindy depends on how many people use it. The sample above has a $300 monthly budget, which covers six active users at $49.99 each ($299.94), so it works if only the ops lead and a few others touch the inbox, and it doesn't for all 12. Zapier makes sense if the job already runs as a Zap, since that's where its separate review step sits. Make, MindStudio, Dust and Relevance AI wait until someone has found their approval step in writing.

## What does it cost to run?

Builders charge in different units, so you need your own volume to work out a fair cost. The formula is monthly fee + (runs × credits per run × price per credit), plus model costs if they're billed separately. Run the 20-task test and read the credits used. **lowob** hasn't measured any of these yet.

## When is a builder not enough?

When someone on your team writes code and you need finer control, such as a spend cap or a custom approval, which is the SDK side of the choice. See [agent SDKs for small teams](https://lowob.com/research/agent-sdks-compared/), [workflow automation versus AI agents](https://lowob.com/research/workflow-automation-vs-ai-agents/) and [the cost of one agent run](https://lowob.com/research/ai-agent-cost-per-run/).

## What lowob would do

1. Write your five criteria, with the approval step as a "must".
2. Fill the table from each vendor's own page, with the date you read it.
3. Paste it into the skill. Trial the top two or three, never one.
4. Build the 20-task sheet from real past tasks, plus a refuse row.
5. Run every trial on the same sheet. Read the credits used.
6. A person picks and signs up. The agent never buys.

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Do I need a developer?

Not for these builders, though someone does have to own the set-up.

### Which has a human approval step?

n8n and [Gumloop](https://docs.gumloop.com/core-concepts/human_in_the_loop) document one that holds a tool call until a person approves, though in Gumloop you have to turn it on. Lindy says on its [pricing page](https://www.lindy.ai/pricing) that it won't act outside without approval, and it has a [human in the loop page](https://docs.lindy.ai/testing/human-in-the-loop) **lowob** hasn't read yet. [Zapier](https://help.zapier.com/hc/en-us/articles/41776074420493) has you write the step into the agent's instructions or add a Human in the Loop step to the Zap. The Make page **lowob** read on December 20, 2026 doesn't state one, which isn't the same as saying it has none.

### Can I add the prices together?

No. The units differ: a user, a month, credits.

In this series · **lowob** AGENTS · Module 8: Best options

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [Agent SDKs for small teams: what to pick when one developer builds](https://lowob.com/research/agent-sdks-compared/) Best options
- [Best MCP servers for content, SEO and site work: what a small team can connect safely](https://lowob.com/research/agents/best-mcp-servers-for-content-seo-and-site-work/) Best options
- [Best AI models for agents: cost, speed and tool use (and how to test them for your job)](https://lowob.com/research/agents/best-ai-models-for-agents-cost-speed-and-tool-use/) Best options
- [Agent memory tools compared: what to try after a plain text file](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/) Best options
- [Agent observability tools compared: tracing, cost and review for small teams](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) Best options
- [Browser and computer-use agents compared: when an agent should click for you](https://lowob.com/research/agents/browser-and-computer-use-agents-compared/) Best options
- [Where to host AI agents compared: a table for small teams](https://lowob.com/research/agents/where-to-host-ai-agents-compared/) Best options
- [What a small agent team costs each month: an illustrative bill of materials](https://lowob.com/research/agents/what-a-small-agent-team-costs-each-month/) Best options
- [Agent security tools for small teams: what to add after a policy table](https://lowob.com/research/llm-guardrails-tools/) Best options

## Next move

Get your must-haves down to five and pull 20 real past tasks into a sheet, plus one where the draft has to wait for approval and one the agent should refuse. Bring that sheet to a call before you pay for a builder, so you're choosing on your own work.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-no-code-ai-agent-builders-compared) Starts with a free one-hour consultation.

## Sources

- [n8n human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [n8n docs](https://docs.n8n.io/)
- [Zapier Agents help](https://help.zapier.com/hc/en-us/articles/24393442652557)
- [Zapier: approval steps for agents](https://help.zapier.com/hc/en-us/articles/41776074420493)
- [Gumloop: human in the loop](https://docs.gumloop.com/core-concepts/human_in_the_loop)
- [Lindy pricing](https://www.lindy.ai/pricing)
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

Checked December 20, 2026, with Anthropic's skills article rechecked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). No-code AI agent builders compared: what a 12-person team can build without a developer. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/no-code-ai-agent-builders-compared/](https://lowob.com/research/agents/no-code-ai-agent-builders-compared/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Read the approval pages for Gumloop and Zapier and Lindy's current pricing, updated which builders hold a tool call for a person, and added a worked shortlist.
- December 23, 2026: Added Zapier's article on a Human in the Loop step that pauses a Zap for review, which lowob has found but not yet read.
- December 23, 2026: Added approval pages from Zapier, Lindy and Gumloop that lowob has found but not yet read, noted that Make's $12 price is for yearly billing, and explained what Lindy's $49.99 covers.
- December 20, 2026: First published.
