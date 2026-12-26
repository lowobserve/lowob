# How to write an AI agent's job description (with a skill that interviews you)

Source: https://lowob.com/research/agents/how-to-write-an-agent-job-description/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Write the one-page job description an AI agent needs before you build: job, trigger, tools, limits and approvals. Copy a skill that interviews you.

**An agent's job description is a one-page brief that names its single job, what starts it, what it reads and produces, which tools it may use, what it must never do, where a person approves, and how you'll measure success.** Write it before you build anything. It ends with a decision on whether you need an agent, a workflow or a skill, or whether the job isn't worth automating yet.

**IN SHORT:** **lowob**'s view is that agent projects tend to go wrong when nobody has written down what the agent is for. If you copy the skill below, it interviews you one question at a time and then fills in the one-page brief. If the "needs approval" line is blank, the agent isn't ready.

## Want this? Copy this skill

It's worth writing the agent's job description before you build anything. This skill interviews you one question at a time and writes a one-page description, which ends with a recommendation of agent, workflow, skill or not worth automating.

````
---
name: agent-job-description
description: Interviews the user and writes a one-page job description for an AI agent before anything is built - the job, inputs, outputs, tools, limits, approvals and how success is measured. Use when someone says they want to build an agent, automate a task with AI, or asks "should this be an agent".
---

# Write an agent's job description

Ask these questions one at a time. Wait for each answer. If the user doesn't know, write "unknown" and move on.

1. What is the one job, in one sentence, starting with a verb?
2. What starts it: a person asking, a schedule, or an event (an email arrives, a form is filled)?
3. What does it read (inputs), and where do those live?
4. What does it produce (output), and who receives it?
5. Which tools or apps must it use? For each: read only, or can it change things?
6. What must it never do?
7. Which steps need a person to approve before they happen?
8. How often will it run, and how many items each time?
9. How will we know it worked? Name a number and a target.
10. What does a person do today, and how long does it take?

## Output
Write the job description in this exact shape:

```
AGENT JOB DESCRIPTION
Name:
Job (one sentence):
Trigger:
Inputs (and where they live):
Output (and who gets it):
Tools (read / write):
Never:
Needs approval before:
Volume:
Success measure:
Today's manual time:
Recommendation: agent | workflow | skill | not worth automating - and why in one line
```

## Recommendation rule
- Same steps every time and no judgment needed → **workflow**.
- Needs judgment but a person starts it and reads the answer → **skill**.
- Needs judgment, picks its own next step and uses tools across several turns → **agent**.
- Under 30 minutes a week of manual time → say it is probably not worth automating yet.
````

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-job-description`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or Customize > Skills if your sidebar still shows Customize. This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/agent-job-description/SKILL.md` in a project, or `~/.claude/skills/agent-job-description/SKILL.md` for every project. Then type `/agent-job-description`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** "Use agent-job-description. The job I want to automate is: sorting our support inbox."

## What you should see

Tested by **lowob** on December 20, 2026. Your output will differ in wording, so treat your own run as the real check.

It starts by asking question 1 and nothing else: "What is the one job, in one sentence, starting with a verb?"

Sample answers, for Quillmoor (**lowob**'s made-up 12-person company): 1 Sort new support emails by urgency and route them. 2 An email arrives. 3 The support inbox in Gmail. 4 A label and a routing line, to the support person. 5 Gmail, read-only, plus apply labels. 6 Never reply or delete. 7 None, it only labels. 8 About 40 emails a day. 9 Routing matches what the support lead would do, 9 times in 10. 10 Support spends about 45 minutes a day.

Output:

```
AGENT JOB DESCRIPTION
Name: Support inbox triage
Job (one sentence): Sort new support emails by urgency and route each to the right person.
Trigger: An email arrives in the support inbox.
Inputs (and where they live): New emails in the Gmail support inbox.
Output (and who gets it): A label and a routing line per email, for the support person.
Tools (read / write): Gmail: read; apply labels (write, labels only).
Never: Reply, forward or delete any email.
Needs approval before: Nothing, it only labels.
Volume: About 40 emails a day.
Success measure: Routing matches the support lead's choice in at least 9 of 10 emails.
Today's manual time: About 45 minutes a day.
Recommendation: agent, it needs judgment on each email and acts through a tool, on an event trigger.
```

![A vague idea vs a job description. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/how-to-write-an-agent-job-description-3.svg)

Specific beats vague.

Text version of this visual

1. Before (Idea): "An AI to help with support."
2. After (Job description): Sort new support emails by urgency and route them. Read-only + labels. Never reply. 9 in 10 must match the lead.

## Make it yours

1. **The ten questions:** add one your team always asks, for example "Which client data does it touch?"
2. **The recommendation rule:** change the 30-minutes-a-week threshold to your own cut-off.
3. **The output shape:** add a line such as "Data owner:" if your security team wants one.
4. **The `description`:** add words your team uses ("automation brief", "AI use case").

## When it goes wrong

What usually goes wrong is that it asks all ten questions at once. The one-line fix is to start your message with "Ask one question at a time and wait for my answer." The skill says this already, but some apps batch questions anyway.

## Key facts

| Fact | Detail |
| --- | --- |
| The skill is valid | It's a folder with a SKILL.md, with `name` and `description` set as the spec requires, and it passes the reference validator as of December 20, 2026 ([Agent Skills spec](https://agentskills.io/specification)) |
| Approval line maps to settings | In Claude's SDK, the "needs approval before" line maps to ask rules and the canUseTool callback. In OpenAI's, it maps to `needs_approval` on a tool ([Claude permissions](https://code.claude.com/docs/en/agent-sdk/permissions), [OpenAI human in the loop](https://openai.github.io/openai-agents-python/human_in_the_loop/)) |
| Where it installs | `~/.claude/skills/<name>/SKILL.md` or `.claude/skills/<name>/SKILL.md` in Claude Code ([Claude Code skills](https://code.claude.com/docs/en/skills)); ZIP upload on claude.ai ([Claude help](https://support.claude.com/en/articles/12512180)) |
| Prices (groundcontrol) | Claude: $20 a month or $17 on annual billing ($200). ChatGPT: $8 a month, the Go tier. Any chat app can run the interview ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)) |
| Cost to run | One chat, covered by your plan |

## Why one job, in one sentence?

Because an agent with two jobs is hard to test, and when it goes wrong you can't tell which job failed. If an "and" in your sentence joins two different jobs, you probably have two agents, or one agent and a workflow. Sorting an email and routing it is still one job. Start with a verb ("sort", "draft", "check"), so the job is something it does and not something it is.

How long should the whole page be? One page, and if it runs longer, the job is probably two jobs. The person who does the job today should write it, along with the person who will own the agent. It's also not the system prompt. It's the spec, and you'll write the instructions from it later in Module 1.

![From idea to job description. Steps: A task you want gone; Skill asks 10 questions; You answer; One-page job description; Recommendation: agent, workflow, skill, not worth it.](https://lowob.com/assets/agents/how-to-write-an-agent-job-description-1.svg)

The interview flow.

Text version of this visual

1. Input: A task you want gone
2. Agent step: Skill asks 10 questions
3. Person: You answer
4. Output: One-page job description
5. Agent step: Recommendation: agent, workflow, skill, not worth it

## What do the ten questions get you?

Each question fills one line of the brief and heads off one common way things go wrong.

| Questions | Line it fills | What it prevents |
| --- | --- | --- |
| 1 | Job | An agent that tries to do everything |
| 2, 3, 4 | Trigger, inputs, output | Nobody knowing when it runs or who reads the result |
| 5 | Tools | Giving write access where read would do |
| 6, 7 | Never, approval | Surprises with customers and money |
| 8, 9, 10 | Volume, success, manual time | Building something nobody can judge or afford |

## How do you write the trigger, inputs and outputs?

Name each one concretely, with a place. A trigger can be a person asking, a schedule or an event. Inputs are what the agent reads and where that lives, and the output is what it produces and who gets it.

| Field | Vague | Good |
| --- | --- | --- |
| Trigger | "When needed" | An email arrives in the support inbox |
| Inputs | "Customer data" | New emails in the Gmail support inbox |
| Output | "A response" | A label and a routing line per email, for the support person |

## Tools: read or change?

For each tool, say whether it only reads or whether it can change something. Read-only is safe to give freely, but anything that sends, edits or deletes needs a limit and an approver.

Be precise about partial access too, because "Gmail: read, plus apply labels" is a different risk from "Gmail". List the exact verbs. [Lesson 5](https://lowob.com/research/agents/tools-and-connectors-apis-and-mcp/) covers how tools connect, and the five-part card shows where this line lands.

![The spec fills the five-part card. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/how-to-write-an-agent-job-description-4.svg)

The spec feeds the build.

Text version of this visual

1. Model, not used. Chosen later
2. Instructions, used. Job + never-do
3. Skills, not used
4. Tools, used. Gmail read + label
5. Memory, not used

## What goes in the never-do lines and approval steps?

Never-do lines cover the things that would hurt if they happened even once, like replying to a customer, deleting or paying. Approval steps cover actions that are allowed, but only after a named person says yes.

You can't skip the "needs approval before" line. If it's blank on a job that changes anything, the agent isn't ready. Where it's true, write "nothing, it only labels", so the blank is deliberate. For the full map, see [guardrails and approvals](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/).

| Field | Vague | Good |
| --- | --- | --- |
| Never | "Be careful with customers" | Reply, forward or delete any email |
| Needs approval before | "Important actions" | For an agent that sends: any email to a customer, approved by the account owner |

## How will you know it worked?

Name a number and a target. You can test "Routing matches the support lead's choice in at least 9 of 10 emails", but you can't test "Works well".

| Field | Vague | Good |
| --- | --- | --- |
| Success measure | "Saves time" | Routing matches the lead in 9 of 10 emails |
| Volume | "A lot" | About 40 emails a day |
| Manual time | "Quite a while" | About 45 minutes a day |

[Lesson 8](https://lowob.com/research/agents/how-to-tell-if-an-agent-is-working/) shows how to turn this into a 20-task test.

## Agent, workflow, skill or not worth it?

The recommendation is the point of the exercise. There are four rules, and you check the 30-minute one first.

![The recommendation rule. A decision tree that ends in a recommendation for each branch.](https://lowob.com/assets/agents/how-to-write-an-agent-job-description-2.svg)

Built into the skill.

Text version of this visual

- Question: Under 30 minutes a week?
- If yes: Answer: Not worth it yet: Revisit when volume grows.
- If no: Question: Same steps every time?
- If yes: Answer: Workflow
- If no: Question: Picks its own steps and uses tools?
- If yes: Answer: Agent
- If no: Answer: Skill

If under 30 minutes a week of manual time is at stake, it's probably not worth automating yet. If the steps are the same every time, build a workflow. If it needs judgment but a person starts it and reads the answer, build a skill. If it needs judgment, picks its own next step and uses tools across several turns, it's an agent.

If you decide on an agent, the next question is whether to build or buy, and [build vs buy AI agents](https://lowob.com/research/build-vs-buy-ai-agents/) and [how to choose an AI agent platform](https://lowob.com/research/how-to-choose-an-ai-agent-platform/) pick up from there.

## Quillmoor's 11 jobs, run through the template

These are the same 11 jobs as in lesson 4, abbreviated. Quillmoor writes full job descriptions for its first four: meeting follow-ups, humanizing drafts, inbox triage and the weekly Search Console digest.

| Job | Trigger | Tools | Approval | Recommendation |
| --- | --- | --- | --- | --- |
| Meeting follow-ups | A person pastes notes | None | A person sends the draft | Skill |
| Humanizing drafts | A person asks | None | A person reads it | Skill |
| Support inbox triage | An email arrives | Gmail: read, apply labels | None, labels only | Agent |
| Weekly Search Console digest | Monday schedule | Search Console: read; fetch page | A person approves fixes | Scheduled agent |
| Prospect research before calls | A call is booked | HubSpot: read; fetch page | Sales lead reviews | Agent |
| Invoice reminders | Weekly schedule | Sheet: read; email: send | Finance approves the list | Workflow |
| Weekly pipeline report | Monday schedule | HubSpot: read; Slack: post | None, internal channel | Workflow |
| Publish approved posts | Marketing lead approves | WordPress: publish; Slack: post | Marketing lead, before it starts | Workflow |
| New-hire questions | A person asks | Drive: read | None | Chatbot (the template says skill) |
| Contract key-dates summary | A person hands over a file | None | A person checks it | Skill |
| Client status updates | A person asks, with notes | None | A person sends | Skill |

Ten of the 11 get the same answer from the template as they did in [lesson 4](https://lowob.com/research/agents/agent-vs-workflow-vs-chatbot-vs-skill/). The exception is new-hire questions, because the template's rule has no slot for a chatbot and a question-and-answer job lands on "skill". **lowob** writes one of these for every internal agent, starting with the groundcontrol price recheck. If you want ideas beyond these 11, see the [task directory](https://lowob.com/research/what-ai-agents-can-do-task-directory/), and if you're choosing which workflow to pilot, see [how to pick a sales workflow pilot](https://lowob.com/research/pick-sales-workflow-agent-pilot/). The [first AI agent should be boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/), and this exercise is how you check that yours is.

## What we'd do

1. List five jobs you do every week, with the minutes each one takes.
2. Run the top two through the skill. Don't skip the "never" and "approval" lines.
3. Only build what the recommendation says, so start with a skill or workflow and move to an agent when the job earns it.
4. Keep the one-page description. You'll write the instructions from it next, and test against its success measure.

Want help building your first agent? [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) engagements start from a fixed scope.

## Common questions

### How long should it be?

One page. If it runs longer, the job is probably two jobs.

### Who should write it?

The person who does the job today, with the person who will own the agent.

### Is this the same as the system prompt?

No, it's the spec, and the instructions are written from it.

In this series · **lowob** AGENTS · Module 1: Building agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to write agent instructions that hold up](https://lowob.com/research/agents/how-to-write-agent-instructions/) Building agents
- [How to write a skill (SKILL.md), with a working "humanize AI drafts" example](https://lowob.com/research/agents/how-to-write-a-skill/) Building agents
- [How to turn a prompt you already use into a skill](https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/) Building agents
- [How to connect tools through MCP: Drive, Gmail, Slack and a CRM](https://lowob.com/research/agents/how-to-connect-tools-through-mcp/) Building agents
- [How to build your own small MCP server (in about 20 lines of Python)](https://lowob.com/research/agents/how-to-build-a-small-mcp-server/) Building agents
- [How to give an agent memory, and what to make it forget](https://lowob.com/research/agents/how-to-give-an-agent-memory/) Building agents
- [How to give an agent your company's knowledge (and make it cite its sources)](https://lowob.com/research/agents/how-to-give-an-agent-company-knowledge/) Building agents
- [How to set an agent's permissions and approval steps](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/) Building agents
- [How to test an agent with 20 real tasks (and a skill that grades them)](https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/) Building agents
- [How to log, trace and cost an agent run](https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/) Building agents
- [Build your first agent with the Claude Agent SDK](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/) Building agents
- [Build the same agent with the OpenAI Agents SDK](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/) Building agents

## Next move

Is one of your own jobs a fit, something your tools could do without you retyping anything? Pick one from this piece and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-write-an-agent-job-description) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude Code: skills](https://code.claude.com/docs/en/skills) and [Claude help: skills](https://support.claude.com/en/articles/12512180)
- [Claude Agent SDK: permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [OpenAI Agents SDK: human in the loop](https://openai.github.io/openai-agents-python/human_in_the_loop/)
- groundcontrol by **lowob**, read December 20, 2026: [Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to write an AI agent's job description (with a skill that interviews you). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-write-an-agent-job-description/](https://lowob.com/research/agents/how-to-write-an-agent-job-description/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Cleared up where the template and lesson 4 give different answers, and updated where to upload a skill in the Claude app.
- December 20, 2026: First published.
