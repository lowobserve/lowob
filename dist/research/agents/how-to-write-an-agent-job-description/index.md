# How to write an AI agent's job description (with a skill that interviews you)

Source: https://lowob.com/research/agents/how-to-write-an-agent-job-description/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Write the one-page job description an AI agent needs before you build: job, trigger, tools, limits and approvals. Copy a skill that interviews you.

<section id="answer">

**An agent's job description is a one-page brief that names its single job, what starts it, what it reads and produces, which tools it may use, what it must never do, where a person approves, and how you'll measure success. Write it before you build anything. It ends with a decision: agent, workflow, skill, or not worth automating yet.**

</section>

**IN SHORT:** Most agent projects go wrong because nobody wrote down what the agent is for. Copy the skill below and it interviews you, one question at a time, then fills in the one-page brief. A blank "needs approval" line means the agent isn't ready.

## Want this? Copy this skill

Before you build anything, write the agent's job description. This skill interviews you, one question at a time, and writes a one-page description that ends with a recommendation: agent, workflow, skill, or not worth automating.

````markdown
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

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-job-description`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/agent-job-description/SKILL.md` in a project, or `~/.claude/skills/agent-job-description/SKILL.md` for every project. Then type `/agent-job-description`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** "Use agent-job-description. The job I want to automate is: sorting our support inbox."

## What you should see

Tested by **lowob** on December 20, 2026. Your output will differ in wording. Your own run is the real check.

The first thing it does is ask question 1 only: "What is the one job, in one sentence, starting with a verb?"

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

Visual: A vague idea vs a job description

1. Before (Idea): "An AI to help with support."
2. After (Job description): Sort new support emails by urgency and route them. Read-only + labels. Never reply. 9 in 10 must match the lead.

## Make it yours

1. **The ten questions:** add one your team always asks, for example "Which client data does it touch?"
2. **The recommendation rule:** change the 30-minutes-a-week threshold to your own cut-off.
3. **The output shape:** add a line such as "Data owner:" if your security team wants one.
4. **The `description`:** add words your team uses ("automation brief", "AI use case").

## When it goes wrong

The usual failure is that it asks all ten questions at once. The one-line fix is to start your message with "Ask one question at a time and wait for my answer." The skill says this already, but some apps batch questions anyway.

## Key facts

| Fact | Detail |
|---|---|
| The skill is valid | It's a folder with a SKILL.md, with `name` and `description` set as the spec requires, and it passes the reference validator as of December 20, 2026 ([Agent Skills spec](https://agentskills.io/specification)) |
| Approval line maps to settings | In Claude's SDK, the "needs approval before" line maps to permission modes. In OpenAI's, it maps to `needs_approval` on a tool ([Claude permissions](https://code.claude.com/docs/en/agent-sdk/permissions), [OpenAI human in the loop](https://openai.github.io/openai-agents-python/human_in_the_loop/)) |
| Where it installs | `~/.claude/skills/<name>/SKILL.md` or `.claude/skills/<name>/SKILL.md` in Claude Code ([Claude Code skills](https://code.claude.com/docs/en/skills)); ZIP upload on claude.ai ([Claude help](https://support.claude.com/en/articles/12512180)) |
| Prices (groundcontrol) | Claude: $20 a month or $17 on annual billing ($200). ChatGPT: $8 a month, the Go tier. Any chat app can run the interview ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)) |
| Cost to run | One chat, covered by your plan |

## Why one job, in one sentence?

Because an agent with two jobs fails at both, and you can't test it. If your sentence needs an "and", you probably have two agents, or one agent and a workflow. Start with a verb ("sort", "draft", "check"), so the job is something it does, not something it is.

How long should the whole page be? One page. If it runs longer, the job is probably two jobs. The person who does the job today should write it, with the person who will own the agent. It isn't the system prompt. It's the spec, and the instructions are written from it later in Module 1.

Visual: From idea to job description

1. Input: A task you want gone
2. Agent step: Skill asks 10 questions
3. Person: You answer
4. Output: One-page job description
5. Agent step: Recommendation: agent, workflow, skill, not worth it

## What do the ten questions get you?

Each question fills one line of the brief and heads off one common failure.

| Questions | Line it fills | What it prevents |
|---|---|---|
| 1 | Job | An agent that tries to do everything |
| 2, 3, 4 | Trigger, inputs, output | Nobody knowing when it runs or who reads the result |
| 5 | Tools | Giving write access where read would do |
| 6, 7 | Never, approval | Surprises with customers and money |
| 8, 9, 10 | Volume, success, manual time | Building something nobody can judge or afford |

## How do you write the trigger, inputs and outputs?

Name each one concretely, with a place. A trigger is a person asking, a schedule, or an event. Inputs are what it reads and where they live. The output is what it produces and who receives it.

| Field | Vague | Good |
|---|---|---|
| Trigger | "When needed" | An email arrives in the support inbox |
| Inputs | "Customer data" | New emails in the Gmail support inbox |
| Output | "A response" | A label and a routing line per email, for the support person |

## Tools: read or change?

For each tool, say whether it only reads or can change something. Read-only is safe to give freely. Anything that sends, edits or deletes needs a limit and an approver.

Be precise about partial access. "Gmail: read, plus apply labels" is a different risk from "Gmail". List the exact verbs. Lesson 5 covers how tools connect, and the five-part card shows where this line lands.

Visual: The spec fills the five-part card

1. Model, not used. Chosen later
2. Instructions, used. Job + never-do
3. Skills, not used
4. Tools, used. Gmail read + label
5. Memory, not used

## What goes in the never-do lines and approval steps?

Never-do lines are the things that would hurt if they happened once: reply to a customer, delete, pay. Approval steps are the actions that are allowed, but only after a named person says yes.

The "needs approval before" line is mandatory. If it's blank on a job that changes anything, the agent isn't ready. Write "nothing, it only labels" if that's true, so the blank is deliberate. See [guardrails and approvals](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/) for the full map.

| Field | Vague | Good |
|---|---|---|
| Never | "Be careful with customers" | Reply, forward or delete any email |
| Needs approval before | "Important actions" | Sending any email to a customer; the account owner approves |

## How will you know it worked?

Name a number and a target. "Routing matches the support lead's choice in at least 9 of 10 emails" can be tested. "Works well" can't.

| Field | Vague | Good |
|---|---|---|
| Success measure | "Saves time" | Routing matches the lead in 9 of 10 emails |
| Volume | "A lot" | About 40 emails a day |
| Manual time | "Quite a while" | About 45 minutes a day |

Lesson 8 shows how to turn this into a 20-task test.

## Agent, workflow, skill or not worth it?

The recommendation is the point of the exercise. Four rules, applied in order.

Visual: The recommendation rule

- Question: Under 30 minutes a week?
-   If yes: Answer: Not worth it yet: Revisit when volume grows.
-   If no: Question: Same steps every time?
-     If yes: Answer: Workflow
-     If no: Question: Picks its own steps and uses tools?
-       If yes: Answer: Agent
-       If no: Answer: Skill
If under 30 minutes a week of manual time is at stake, it's probably not worth automating yet. If the steps are the same every time, build a workflow. If it needs judgment but a person starts it and reads the answer, build a skill. If it needs judgment, picks its own next step and uses tools across several turns, it's an agent.

If you decide on an agent, ask whether to build or buy: [build vs buy AI agents](https://lowob.com/research/build-vs-buy-ai-agents/) and [how to choose an AI agent platform](https://lowob.com/research/how-to-choose-an-ai-agent-platform/) pick up from here.

## Quillmoor's 11 jobs, run through the template

These are the same 11 jobs as in lesson 4, abbreviated. Quillmoor writes full job descriptions for its first four: meeting follow-ups, humanizing drafts, inbox triage and the weekly Search Console digest.

| Job | Trigger | Tools | Approval | Recommendation |
|---|---|---|---|---|
| Meeting follow-ups | A person pastes notes | None | A person sends the draft | Skill |
| Humanizing drafts | A person asks | None | A person reads it | Skill |
| Support inbox triage | An email arrives | Gmail: read, apply labels | None, labels only | Agent |
| Weekly Search Console digest | Monday schedule | Search Console: read; fetch page | A person approves fixes | Scheduled agent |
| Prospect research before calls | A call is booked | HubSpot: read; fetch page | Sales lead reviews | Agent |
| Invoice reminders | Weekly schedule | Sheet: read; email: send | Finance approves the list | Workflow |
| Weekly pipeline report | Monday schedule | HubSpot: read; Slack: post | None, internal channel | Workflow |
| Publish approved posts | Marketing lead approves | WordPress: publish; Slack: post | Marketing lead, before it starts | Workflow |
| New-hire questions | A person asks | Drive: read | None | Chatbot |
| Contract key-dates summary | A person hands over a file | None | A person checks it | Skill |
| Client status updates | A person asks, with notes | None | A person sends | Skill |

The template's rule has no slot for a chatbot, so a question-and-answer job lands on "skill" in the interview, and lesson 4 calls it a chatbot. The rest agree. **lowob** writes one of these for every internal agent, starting with the groundcontrol price recheck. For ideas beyond these 11, see the [task directory](https://lowob.com/research/what-ai-agents-can-do-task-directory/), and for choosing which workflow to pilot, [how to pick a sales workflow pilot](https://lowob.com/research/pick-sales-workflow-agent-pilot/). The [first AI agent should be boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/), and this exercise is how you check yours is.

## What we'd do

1. List five jobs you do every week, with minutes.
2. Run the top two through the skill. Don't skip the "never" and "approval" lines.
3. Build only what the recommendation says: a skill or workflow first, an agent when the job earns it.
4. Keep the one-page description. You'll write the instructions from it next, and test against its success measure.

Want help building your first agent? [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) engagements start from a fixed scope.

## Common questions

### How long should it be?

One page. If it runs longer, the job is probably two jobs.

### Who should write it?

The person who does the job today, with the person who will own the agent.

### Is this the same as the system prompt?

No. It's the spec. The instructions are written from it.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude Code: skills](https://code.claude.com/docs/en/skills) and [Claude help: skills](https://support.claude.com/en/articles/12512180)
- [Claude Agent SDK: permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [OpenAI Agents SDK: human in the loop](https://openai.github.io/openai-agents-python/human_in_the_loop/)
- groundcontrol by **lowob**, read December 20, 2026: [Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [How to Pick One Sales Workflow for an AI Agent Pilot](https://lowob.com/research/pick-sales-workflow-agent-pilot/)
- [The First AI Agent Should Be Boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/)
- [Build vs Buy AI Agents: A Decision Guide for Mid-Size Firms](https://lowob.com/research/build-vs-buy-ai-agents/)
- [What AI Agents Can Do: A Task Directory for Commercial Teams](https://lowob.com/research/what-ai-agents-can-do-task-directory/)
- [How to Choose an AI Agent Platform: A Buyer's Checklist](https://lowob.com/research/how-to-choose-an-ai-agent-platform/)
