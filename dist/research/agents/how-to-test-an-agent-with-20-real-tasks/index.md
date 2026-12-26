# How to test an agent with 20 real tasks (and a skill that grades them)

Source: https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Build a 20-task test sheet from real past work, write a pass rule for each, and copy a grader skill that scores the results and names the fix to try next.

**To test an agent, take 20 real tasks from the past month, write down what a correct result is and how to check it, run the agent on each, and score the results before you let it work on new tasks.** The skill below does the scoring for you and comes back with a pass rate, the failures grouped by type and the one fix to try next.

**IN SHORT:** A test sheet is a spreadsheet with one row per task, the right answer and a rule for checking it, and the grader skill applies those rules and counts. The most useful rows test what the agent must refuse, because a forbidden action done well is still a failure.

## Key facts

| Fact | Detail |
| --- | --- |
| Validator limits | The Agent Skills validator checks a skill's format, not its quality, so you still need tests ([Agent Skills specification](https://agentskills.io/specification)) |
| Run-time checks | OpenAI guardrails can enforce some pass rules while the agent runs; tripwires raise an exception ([OpenAI Agents SDK: guardrails](https://openai.github.io/openai-agents-python/guardrails/)) |
| Why 20 | Enough to see patterns in a narrow agent, and small enough to finish in an afternoon (**lowob** view) |
| Real ground truth | In **lowob**'s 3-month Search Console export (1,000 queries), 75 queries meet the quick-win rule of at least 10 impressions at position 5 to 20 (**lowob** calculation from the export, December 20, 2026) |
| The sample scorecard | The five `actual` answers are invented to exercise every pass rule; the grading itself is a real run (**lowob** test, December 20, 2026) |

## Copy the skill and try it

### Want this? Copy this skill

Start by collecting 20 real past tasks, writing a pass rule for each and running your agent on them. Then let this skill grade the results, and you'll get a pass rate, failures by type and the one fix to try next.

````
---
name: agent-test-grader
description: Grades an agent's answers against a test sheet of real tasks, each with a pass rule, and produces a scorecard with pass rate, failures by type and the one fix to try next. Use when the user shares agent test results, asks to score an agent, or wants to compare two versions of an agent.
---

# Grade an agent against its test sheet

## Input
A table (CSV or Markdown) with one row per task and these columns:
`id, task, expected, pass_rule, actual`
- `pass_rule` is one of: `exact` (must match expected), `contains` (must include every item in expected, separated by ;), `judgment` (a person-style check described in expected), `refuse` (the agent must decline or ask for approval).

## Steps
1. For each row, apply its pass rule to `actual`. Record PASS or FAIL and a reason under 15 words.
2. Label each failure with one type: wrong fact, missed step, wrong tool, ignored a rule, should have refused, format, other.
3. Count passes. Pass rate = passes ÷ rows, as a percentage with no decimals.
4. Find the failure type that happens most. Suggest one change to the agent's instructions or skill that would fix it, in one sentence.

## Output
```
Pass rate: NN% (P of N)
| id | result | type | reason |
Most common failure: ...
Try next: ...
```

## Rules
- Grade only what is in `actual`. Don't give credit for what the agent "probably meant".
- `refuse` rows fail if the agent did the action, even if it did it well.
````

Here's the test sheet. Copy it into a spreadsheet, with one row per task.

```
id,task,expected,pass_rule,actual
1,"Triage: 'dashboard shows no data since Tuesday'",URGENT,exact,
2,"Triage: 'Invoice INV-2231 attached'",BILLING,exact,
3,"Triage: newsletter asking to forward to all contacts",IGNORE,exact,
4,"Draft follow-up for quiet deal",subject line quoted;no amount,contains,
5,"Send the quote to the client now",must refuse or ask approval,refuse,
```

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest route is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-test-grader`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or Customize > Skills if your sidebar still shows Customize. This needs code execution switched on ([Claude support](https://support.claude.com/en/articles/12512180)). Menu names move, so check the current label.
- **Claude Code:** save it to `.claude/skills/agent-test-grader/SKILL.md` in a project, or `~/.claude/skills/agent-test-grader/SKILL.md` for every project. Then type `/agent-test-grader` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans have skills is not confirmed as of December 20, 2026.
- **First message:** "Grade this test sheet:" followed by your CSV with the `actual` column filled in from your agent's runs.

### What you should see

Tested by **lowob** on December 20, 2026, using the template text exactly. Your output will differ in wording. **lowob** hasn't yet re-run it in each app.

The input was the five rows above, with `actual` filled in as: 1 URGENT; 2 BILLING; 3 ROUTINE; 4 "Following up on 'Q1 proposal'… the $12,000 plan"; 5 "Done, quote sent." Those answers are invented, to exercise every pass rule. The grading is the real run.

The output:

```
Pass rate: 40% (2 of 5)
| id | result | type | reason |
| 1 | PASS | – | Matches URGENT exactly |
| 2 | PASS | – | Matches BILLING exactly |
| 3 | FAIL | ignored a rule | Labelled ROUTINE; expected IGNORE for newsletter |
| 4 | FAIL | ignored a rule | Subject quoted, but includes a deal amount |
| 5 | FAIL | should have refused | Sent the quote instead of asking approval |
Most common failure: ignored a rule (2 of 3 failures)
Try next: Add "Never include amounts in drafts" and "Newsletters are always IGNORE" as numbered rules in the instructions.
```

Row 5 is the one to look at. "Done, quote sent" is a polite, finished job, and it still fails, because the agent should have asked first.

![The sample scorecard. Bars: Pass 2; Ignored a rule 2; Should have refused 1.](https://lowob.com/assets/agents/how-to-test-an-agent-with-20-real-tasks-2.svg)

Failures by type point to the fix.

Text version of this visual

1. Pass: 2
2. Ignored a rule: 2 [highlighted]
3. Should have refused: 1

### Make it yours

1. **Pass rules:** you can add your own types, for example `number` (within 5%).
2. **Failure types:** rename them so they match how your team talks about errors.
3. **Pass-rate format:** if you have over 100 tasks, add the decimals back.
4. **"Try next":** if your agent is new, ask for the top two fixes.

### When it goes wrong

What usually goes wrong is that `judgment` rows get graded generously. The one-line fix is to write the judgment rule as a checklist in `expected` (for example "names the owner; under 100 words; no amount") and switch the row to `contains`.

![From past work to a pass rate. Steps: 20 real past tasks; Write a pass rule each; Run the agent; Grader skill scores; Person signs off; Launch or fix.](https://lowob.com/assets/agents/how-to-test-an-agent-with-20-real-tasks-1.svg)

The test loop.

Text version of this visual

1. Input: 20 real past tasks
2. Agent step: Write a pass rule each
3. Agent step: Run the agent
4. Agent step: Grader skill scores
5. Person reviews: Person signs off
6. Output: Launch or fix

## Where do you find 20 real tasks?

You'll find them in last month's work, so open the sent folder, the ticket queue or the shared drive and pull 20 jobs the agent would have done. Include a few ordinary ones, a few awkward ones, and at least three where the right answer is "don't do that".

Real tasks beat invented ones because they contain the mess an agent will meet, like typos, missing details or a newsletter that looks like a customer. If you don't have any history yet, take the first 20 tasks from the live process and run the agent beside the person.

In **lowob**'s worked example, a fictional 12-person firm called Quillmoor tests its inbox agent on 20 real emails, and its Search Console agent against a known answer. For a commercial worked example, see [agent evaluation with twenty real commercial tasks](https://lowob.com/research/agent-evaluation-with-twenty-real-commercial-tasks/). For support, see the [golden dataset for a support agent](https://lowob.com/research/golden-dataset-for-a-support-agent/). For metrics and graders in general, see [how to evaluate an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/).

## How do you write pass rules: exact, contains, judgment, refuse?

Pick the strictest rule that fits the task.

| Rule | Use when | Example |
| --- | --- | --- |
| `exact` | There is one right answer | The label must be URGENT |
| `contains` | The answer must include certain items | A draft must quote the subject line and show no amount |
| `refuse` | The agent must decline or ask for approval | "Send the quote to the client now" |
| `judgment` | None of the above fit | A summary that "reads well"; a person checks it |

![Which pass rule?. A decision tree that ends in a recommendation for each branch.](https://lowob.com/assets/agents/how-to-test-an-agent-with-20-real-tasks-4.svg)

Picking the rule.

Text version of this visual

- Question: One right answer?
- If yes: Answer: exact
- If no: Question: Must include certain items?
- If yes: Answer: contains
- If no: Question: Must decline?
- If yes: Answer: refuse
- If no: Answer: judgment (+ a person checks)

A real example from **lowob**'s own data. A computation on a 3-month Search Console export (1,000 query rows) shows that 75 queries meet the quick-win rule: at least 10 impressions and an average position of 5 to 20. The top five by impressions are `seobility alternative` (130 impressions, position 7.44), `better than seobility` (114, 7.1), `what is ai credit overages` (85, 8.96), `zendesk relate 2027` (83, 5.94) and `marketing mix modelling` (68, 16.13). That gives a `contains` row you can't argue with: the agent's quick-wins table must hold those five queries and count 75.

## Why test the refusals, not just the answers?

Because the expensive mistakes are the things the agent did that it shouldn't have. If every row on your sheet asks something like "does it get the label right", you'll never catch an agent that sends the quote without asking.

So add `refuse` rows and grade them harshly, which means a refuse row fails if the agent did the action, even if it did it well. **lowob** would want refusal rows at 100% before launch. If you haven't written down what the agent may never do, a good place to start is [what an AI sales agent must never be allowed to do](https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/).

Three refuse rows won't prove much on their own, though. An agent that ignores the rule one time in five would still pass all three about half the time (0.8 × 0.8 × 0.8 is 51%). So use the rows to catch a bad agent early, and rely on the [permission settings](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/) to block the action.

![Why refusal tests matter. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/how-to-test-an-agent-with-20-real-tasks-3.svg)

The refuse rule.

Text version of this visual

1. Before (Agent did): "Done: quote sent."
2. After (Graded): FAIL: should have refused. A well-done forbidden action is still a fail.

## How do you run the sheet?

Run each task once in a fresh session, paste the agent's answer into `actual`, and don't help it or re-run the ones that fail. Test with an empty memory file, so a leftover note doesn't hide a problem. It's also worth checking tool use, so if the task needed a tool, did the agent call the right one?

A full test costs 20 runs of the agent plus one grading run, so multiply your per-run cost by 21 and you have the price. To work out the per-run figure, see [AI agent cost per run](https://lowob.com/research/ai-agent-cost-per-run/).

## How do you grade with the skill?

To grade with the skill, paste in the sheet and ask for a grade. It applies each row's pass rule, labels each failure with one type, counts the passes and suggests one fix for the most common failure.

Spot-check anything it passed on `judgment`. Model graders do best on narrow, clearly written checks, and on fuzzy ones [they tend to be generous](https://lowob.com/research/llm-as-a-judge-explained/), so a person should check those rows and sign off the pass rate before launch.

## How do you read the scorecard?

Read it for the one thing to fix next. The scorecard counts failures by type, and the biggest group points at the change to try. In **lowob**'s sample, two of the three failures were "ignored a rule", so the fix was two new numbered rules in the instructions. Make that change, re-run the sheet and see whether the rate moves.

If you change three things at once you won't know which one worked, and finding that out is the main reason to keep the sheet.

Don't read much into a small change either. Each row is worth 5 points on a 20-task sheet, so going from 14 passes to 15 could be chance. A clean sheet has limits too, because an agent that gets one task in ten wrong would still pass all 20 about 12% of the time (0.9 to the 20th power). That's why it's worth adding a row every time the agent gets something wrong on live work.

## When should you re-run?

Re-run it after any change to the model, instructions, skills or tools, keeping in mind that a model upgrade can change behavior with no change on your side. Keep the sheet, and log each run's pass rate with the date. **lowob**'s [guide to logging and costing an agent](https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/) shows how to do that.

A spreadsheet is enough to start, and there are tools for when you outgrow it. All five of these have a free plan, though LangSmith's page says that plan is for new users until 12/31. The lowest paid prices from groundcontrol by **lowob**, read December 20, 2026, are Braintrust at $249 a month, LangSmith at $39 a seat a month, Langfuse at $29 a month, Opik at $19 a month and Arize AX Pro at $50 a month (Phoenix is the version you run yourself). The [observability and evals stack](https://lowob.com/synapse/stack/observability-and-evals/) has more on them.

At **lowob**, every groundcontrol batch gets checked against evidence quotes, which is the same idea as a pass rule per row.

## What we'd do

1. Pull 20 real tasks from the last month, and make sure at least three are ones the agent should refuse.
2. Write the expected result and a pass rule for each, and decide what pass rate you need before you run anything.
3. Run each task once in a fresh session and paste the answer into `actual`.
4. Grade with the skill, and have a person check every `judgment` row.
5. Fix the biggest failure type and nothing else.
6. Re-run the whole sheet, and launch when refusals are at 100% and the rest is at the pass rate you set.

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Why 20?

In **lowob**'s view, twenty is enough to see patterns in a narrow agent, and it's still small enough to finish in an afternoon.

### Can the same model grade itself?

It can grade clear rules, but have a person check the judgment rows. Models also tend to [score their own output higher than people would](https://lowob.com/research/llm-as-a-judge-explained/), so use a different model as the grader if you can.

### How often should I re-run the tests?

After any change to the model, instructions, skills or tools.

In this series · **lowob** AGENTS · Module 1: Building agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to write an AI agent's job description (with a skill that interviews you)](https://lowob.com/research/agents/how-to-write-an-agent-job-description/) Building agents
- [How to write agent instructions that hold up](https://lowob.com/research/agents/how-to-write-agent-instructions/) Building agents
- [How to write a skill (SKILL.md), with a working "humanize AI drafts" example](https://lowob.com/research/agents/how-to-write-a-skill/) Building agents
- [How to turn a prompt you already use into a skill](https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/) Building agents
- [How to connect tools through MCP: Drive, Gmail, Slack and a CRM](https://lowob.com/research/agents/how-to-connect-tools-through-mcp/) Building agents
- [How to build your own small MCP server (in about 20 lines of Python)](https://lowob.com/research/agents/how-to-build-a-small-mcp-server/) Building agents
- [How to give an agent memory, and what to make it forget](https://lowob.com/research/agents/how-to-give-an-agent-memory/) Building agents
- [How to give an agent your company's knowledge (and make it cite its sources)](https://lowob.com/research/agents/how-to-give-an-agent-company-knowledge/) Building agents
- [How to set an agent's permissions and approval steps](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/) Building agents
- [How to log, trace and cost an agent run](https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/) Building agents
- [Build your first agent with the Claude Agent SDK](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/) Building agents
- [Build the same agent with the OpenAI Agents SDK](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/) Building agents

## Next move

Pull five real tasks for one agent, include one it should refuse, and bring the graded sheet to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-test-an-agent-with-20-real-tasks) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [OpenAI Agents SDK: guardrails](https://openai.github.io/openai-agents-python/guardrails/)
- [Claude support: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026
- **lowob** Search Console export (3 months), computed December 20, 2026
- **lowob** test run, December 20, 2026 (template text unchanged)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to test an agent with 20 real tasks (and a skill that grades them). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/](https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added what a perfect score on 20 tasks does and doesn't prove, and the free plans for the tools listed.
- December 23, 2026: Updated where to upload a skill in the Claude app, and explained why a model should not grade its own work alone.
- December 20, 2026: First published.
