# From one agent to a team: the five patterns, and which one you need

Source: https://lowob.com/research/agents/from-one-agent-to-a-team-the-patterns/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Answer seven questions and get the simplest agent set-up that works: one agent, a workflow, a lead with helpers, a checker pair or shared state.

<section id="answer">

**Most jobs need one agent, not a team: use one agent when one person could do the job with the same tools, a lead with helpers when parts are independent or need different permissions, and a generator and checker pair only when you have a written rule for "good". If the steps are the same every time, you don't need an agent at all, you need a fixed workflow. Start with the simplest choice and move up only when a test shows it helps.**

</section>

**IN SHORT:** More agents means more model calls, more cost and more places for things to go wrong. Seven questions will tell you the simplest set-up that fits your job, its main risk and who approves the risky step. **lowob**'s rule: the first match wins.

## Key facts

| Fact | Detail |
|---|---|
| Five coordination patterns | claude.com names generator-verifier, orchestrator-subagent, agent teams, message bus and shared state, and says to start with orchestrator-subagent ([Anthropic](https://claude.com/blog/multi-agent-coordination-patterns)) |
| Simplest solution first | Anthropic advises preferring the simplest solution, and separates workflows (fixed paths) from agents (the model directs the steps) ([Anthropic](https://www.anthropic.com/research/building-effective-agents)) |
| Cost multiple | Anthropic reported roughly 4x the tokens for an agent and 15x for a multi-agent system versus chat, worth it only for high-value work. Figures are from 2025 Claude 4-era models; not confirmed for current models ([Anthropic](https://www.anthropic.com/engineering/multi-agent-research-system)) |
| Handoff versus agent-as-tool | In OpenAI's guide, a handoff transfers the conversation to the next agent; with agents-as-tools the manager keeps ownership of the reply ([OpenAI docs](https://developers.openai.com/api/docs/guides/agents/orchestration)) |
| Claude Code subagents | A subagent does not see the parent conversation, so give it file paths, errors and decisions. Nesting goes to 3 layers, at least 20 can run at once, and `max_budget_usd` caps spend ([Claude Code docs](https://code.claude.com/docs/en/sub-agents)) |
| Claude Code | $20 a month ($17 annual) ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Claude Agent SDK; OpenAI Agents SDK | Claude Agent SDK: $0 for the SDK, usage at API token rates. OpenAI Agents SDK: Free ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| LangGraph; CrewAI | LangGraph: $39 a seat a month. CrewAI: free plan; paid price not published ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Sonnet 5.5 API price (used in the cost example) | $2 input / $10 output per million tokens, confirmed December 20, 2026 ([Anthropic pricing](https://claude.com/pricing)) |

## The opening five

### Want this? Copy this skill

Most jobs need one agent, not five. Answer seven questions and this skill tells you the simplest set-up that will work (one agent, a fixed workflow, a lead with helpers, a generator and checker, or a shared-state team), its main risk and who approves.

````markdown
---
name: agent-pattern-picker
description: Interviews the user about a job they want automated, one question at a time, then recommends the simplest set-up that will work (one agent, a fixed workflow, a lead agent with helpers, a generator and checker pair, or a shared-state team). Gives the main risk and the approval step for the choice. Use when someone asks whether they need several agents, how to split work between agents, or which multi-agent pattern to use.
---

# Agent pattern picker

Ask these questions one at a time. Wait for each answer.
1. What is the job, in one sentence?
2. Could one person do all of it with the same tools and access? (yes/no)
3. Can the job be split into parts that don't depend on each other? (yes/no)
4. Do different parts need different tools or different permissions? (yes/no)
5. Is there a written rule for "good", such as tests, a checklist or a number? (yes/no)
6. How often does it run, and does it run without anyone watching? (one line)
7. Does any part send, post, pay, delete or change a live record? (yes/no, and which)

## Choose, in this order. Stop at the first match.
- Q2 yes and Q3 no: **One agent.** Add tools, not agents.
- The steps are the same every time: **Fixed workflow** (a chain, or a router that picks one branch). Not an agent.
- Q3 yes and Q4 no: **Lead agent with helpers** (the lead splits the job, helpers do parts in parallel, the lead combines).
- Q4 yes: **Lead agent with helpers**, one helper per permission set, so no helper has more access than its part needs.
- Q5 yes and quality matters most: **Generator and checker**: one agent drafts, a second checks against the written rule, with a limit of 3 rounds.
- Many agents add to the same body of work over time: **Shared state**: they read and write one shared file or store, with one owner per section.

## Output
```
Job: ...
Recommended: ...
Why: one or two lines tied to the answers
Main risk: one line
Where a person approves: the step from Q7, or "the final result"
Cost warning: more agents means more model calls. Start with the simplest choice and move up only when a test shows it helps.
```

## Rules
- Prefer the simpler choice when two fit. Say what evidence would make you move up one level.
- Never recommend an agent for a job with fixed steps and no judgment.
- Every send, post, pay, delete or record change needs a named approver.
````

This is a new skill written for this piece, validated with `agentskills validate` and run on the two samples below.

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-pattern-picker`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/agent-pattern-picker/SKILL.md` in a project, or `~/.claude/skills/agent-pattern-picker/SKILL.md` for every project, then type `/agent-pattern-picker` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:**

```text
Interview me. The job: every weekday, sort the company's shared inbox, draft replies and flag anything urgent.
```

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. Answers given: Q2 yes (one person could do it with the same mailbox), Q3 no, Q4 no (drafts only), Q5 no, Q6 hourly and unattended, Q7 yes (sending replies).

```text
Job: Sort the shared inbox, draft replies, flag urgent mail.
Recommended: One agent. Add tools, not agents.
Why: One person could do it with one mailbox, and the parts depend on each other.
Main risk: A draft reply goes out wrong because someone skims it.
Where a person approves: Every reply (Q7). The agent drafts; a person sends.
Cost warning: More agents means more model calls. Start with the simplest choice and move up only when a test shows it helps.
```

A second run, on a different job: a weekly report that needs analytics numbers, a competitor scan and a written summary (Q2 no, Q3 yes, Q4 yes). The result was a lead agent with helpers, one helper per permission set (the analytics helper is read-only and the writer helper drafts only), and a person approving the final report.

Visual: Five agents versus the right one

1. Before (Without it): "We need a research agent, a writer agent, an editor agent and a manager agent."
2. After (With it): One agent for the inbox; a lead with two helpers for the weekly report; a person approves both.
### Make it yours

- Edit the seven questions to match your jobs, and add one on budget.
- Add your own routing rule, for example "anything touching customer money goes to a person first".
- Change the stop rule: ask for the next-simplest option too.
- After a month, ask it to compare its recommendation with what you actually built.

### When it goes wrong

- **It recommends a team for a simple job.** Keep the rule "prefer the simpler choice", and re-answer Q2 honestly.
- **It skips the approver.** Q7 must always produce a named approver.
- **You disagree with Q3.** Parts that share a file are not independent. Answer "no".
- **The recommendation doesn't match the pattern names you read elsewhere.** The names here are **lowob**'s plain-English versions of the vendor patterns. See the table below.

## Why is one agent usually enough?

If one person could do the whole job with the same tools and access, splitting it across agents adds hand-offs without adding ability. **lowob**'s view: the fix for a weak single agent is usually better tools or clearer instructions, so the skill's answer is "add tools, not agents". Anthropic's own advice is the same: prefer the simplest solution that works.

The distinction behind it: a workflow follows fixed steps you wrote, and an agent decides its own steps. If the steps never change, write a workflow, a chain or a router that picks one branch, and skip the agent. For the definition of a multi-agent system, see [what is a multi-agent system](https://lowob.com/research/what-is-a-multi-agent-system/). This page is the decision.

Picture Quillmoor, a made-up 12-person company. It wants help with its shared inbox and its weekly report. The picker says one agent for the inbox and a lead with helpers for the report, and each has a named approver.

Visual: From a job to the simplest pattern that works

1. Input: The job, in one sentence
2. Agent step: Answer seven questions
3. Agent step: First matching pattern wins
4. Output: Pattern, risk, approver
5. Person approves: Person approves the risky step

## What are the five patterns in plain English?

| **lowob** label | What it means | Closest vendor name (**lowob**'s reading) |
|---|---|---|
| One agent | A single agent with the right tools | Not a coordination pattern |
| Fixed workflow | Steps you wrote, in order or by a router | Anthropic calls these workflows, as opposed to agents |
| Lead agent with helpers | A lead splits the job, helpers do parts, the lead combines | Orchestrator-subagent |
| Generator and checker | One agent drafts, a second checks against a written rule, at most 3 rounds | Generator-verifier |
| Shared state | Many agents read and write one store, with one owner per section | Shared state |

claude.com also lists "agent teams" and "message bus". **lowob** hasn't mapped those to one of its labels here. The table is an in-house reading of the vendor names, not an official translation.

## Which seven questions pick one?

The skill asks them one at a time, and the first match wins.

| Your answers | Pick |
|---|---|
| One person could do it with the same tools, and parts depend on each other | One agent |
| The steps are the same every time | Fixed workflow |
| Parts are independent, and no part needs different tools or permissions | Lead agent with helpers |
| Different parts need different permissions | Lead agent with helpers, one helper per permission set |
| There's a written rule for "good", and quality matters most | Generator and checker, limit 3 rounds |
| Many agents add to one body of work over time | Shared state |

Visual: Which pattern?

- Question: Could one person do it with the same tools?
-   If yes: Answer: One agent: Add tools, not agents.
-   If no: Question: Do parts need different permissions or can run in parallel?
-     If yes: Answer: Lead agent with helpers: One helper per permission set.
-     If no: Answer: Generator and checker, or shared state: Only with a written rule for good.

## What do more agents cost?

More model calls. Anthropic reported in 2025 that an agent used roughly 4 times the tokens of a chat, and a multi-agent system roughly 15 times. Those numbers come from older Claude 4-era models, and **lowob** hasn't re-measured them on current ones, so treat them as a direction.

Here is **lowob**'s arithmetic, as an illustration only. Take a chat that uses 10,000 input and 1,000 output tokens on Sonnet 5.5, priced at $2 and $10 per million tokens on December 20, 2026. That's $0.02 plus $0.01, or $0.03. At 4 times it's about $0.12. At 15 times it's about $0.45. Cents, but multiplied by an hourly inbox run it adds up, which is why you start small.

## Where does a person approve in each pattern?

Wherever something is sent, posted, paid, deleted or a live record changes. The skill's Q7 forces you to name that step and a named approver. In a lead-with-helpers set-up, the person approves the final result and anything that leaves. No agent in any pattern is given permission to send on its own.

Visual: This agent's five parts

1. Model, used. Any capable chat model
2. Instructions, used. Simplest choice first
3. Skills, used. agent-pattern-picker (new)
4. Tools, not used
5. Memory, not used

## When should you move up a level?

When a test shows the simpler choice falls short, and not before. The skill says what evidence would make it move up one level. For example, if one agent's draft quality keeps missing a checklist you can write down, add a checker. If you can't say what "better" would look like, don't add an agent. See [how to evaluate an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/).

## What do you build it with?

For code, [agent SDKs compared](https://lowob.com/research/agent-sdks-compared/) lists the options. Groundcontrol lists the Claude Agent SDK at $0 for the SDK with usage at API token rates, the OpenAI Agents SDK as free, LangGraph at $39 a seat a month and CrewAI with a free plan and no published paid price. For no-code, see [no-code agent builders](https://lowob.com/synapse/stack/no-code-agent-builders/). How agents pass work along is a separate question, covered in [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/). One caution for Claude Code subagents: they don't see your conversation, so everything they need goes in the prompt.

## What we'd do

1. Write the job in one sentence.
2. Run the picker and answer honestly, especially Q2 and Q7.
3. Build only the recommended pattern, with a person named as the approver.
4. Log what each run costs. In the Claude Agent SDK, the result message reports `total_cost_usd`.
5. Move up a level only when a test shows the simpler one falls short.
6. Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### How many agents do I need?

Usually one. Add more only when a test shows one agent isn't enough.

### What is the difference between a workflow and an agent?

A workflow follows fixed steps. An agent decides the steps itself.

### Does a team cost more?

Yes, because it makes more model calls. The 2025 Anthropic figures were about 4 times the tokens for an agent and 15 times for a multi-agent system, from older models, so re-measure.

## Sources

- [Anthropic: multi-agent coordination patterns](https://claude.com/blog/multi-agent-coordination-patterns)
- [Anthropic: building effective agents](https://www.anthropic.com/research/building-effective-agents)
- [Anthropic: how we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- [OpenAI: agent orchestration](https://developers.openai.com/api/docs/guides/agents/orchestration)
- [Claude Code: subagents](https://code.claude.com/docs/en/sub-agents)
- [Claude pricing](https://claude.com/pricing)
- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is a Multi-Agent System?](https://lowob.com/research/what-is-a-multi-agent-system/)
- [Agent SDKs for small teams: what to pick when one developer builds](https://lowob.com/research/agent-sdks-compared/)
- [MCP vs A2A: How the Two Agent Protocols Fit Together](https://lowob.com/research/mcp-vs-a2a/)
- [The Best No-Code AI Agent Builders for 2027](https://lowob.com/synapse/stack/no-code-agent-builders/)
- [How to Evaluate an AI Agent: Tests, Metrics and Graders](https://lowob.com/research/how-to-evaluate-an-ai-agent/)
