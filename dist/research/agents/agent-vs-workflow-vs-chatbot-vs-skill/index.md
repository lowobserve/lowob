# Agent, workflow, chatbot or skill: how to pick the right one

Source: https://lowob.com/research/agents/agent-vs-workflow-vs-chatbot-vs-skill/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Four ways to automate a task with AI. A decision tree and 11 worked jobs show when you need an agent, and when a skill or workflow is enough.

<section id="answer">

**Use a workflow when the steps never change, a chatbot when you only need answers, a skill when you want repeatable know-how that a person triggers, and an agent only when the job needs judgment and several tool steps in a loop. Most first projects turn out to be a skill or a workflow. Of the 11 recurring jobs in **lowob**'s worked example, only three need an agent.**

</section>

**IN SHORT:** Four options, from simplest to most capable: chatbot, skill, workflow, agent. Pick the simplest one that does the job, because every step up adds cost, risk and review time. Skills are the option most people skip, and they are often the right first move.

## Key facts

| Fact | Detail |
|---|---|
| What a skill is | A folder with instructions, and optionally scripts and reference files, that loads only when a task matches ([Agent Skills spec](https://agentskills.io/specification)) |
| Skills are available to non-developers | Skills work across Claude's agent products: the API, Claude Code and claude.ai ([Claude docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)). ChatGPT also has skills, described as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which ChatGPT plans include them is not confirmed as of December 20, 2026 |
| Workflow tools now have agent steps | n8n's AI Agent node connects a chat model and tools and lets the agent choose which to call ([n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/)). Make's AI Agent app is in open beta ([Make Help](https://help.make.com/make-ai-agent-new-app)). Zapier Agents are assistants with a trigger, actions and knowledge sources ([Zapier Help](https://help.zapier.com/hc/en-us/articles/24393442652557)) |
| Saved prompts | OpenAI stopped supporting saved prompt objects on November 30, 2026; put instructions in code ([OpenAI Agents SDK](https://openai.github.io/openai-agents-python/agents/)) |
| Prices (groundcontrol) | n8n: €20 a month billed annually, Community Edition free to self-host. Make: $12 a month at 10,000 credits. Zapier: from $19.99 a month billed annually. Claude: $20 a month or $17 on annual billing ($200). ChatGPT: $8 a month, the Go tier ([n8n](https://lowob.com/synapse/tools/n8n/), [Make](https://lowob.com/synapse/tools/make/), [Zapier](https://lowob.com/synapse/tools/zapier/), [Claude](https://lowob.com/synapse/tools/claude/)) |

## The four options in one table

| | Chatbot | Skill | Workflow | Agent |
|---|---|---|---|---|
| Who starts it | A person asks | A person asks | A trigger: schedule, event or button | A trigger or a person |
| Who decides the steps | The model, in one reply | The skill's written steps | You, in advance | The model, turn by turn |
| Uses tools | No | Usually no | Yes | Yes |
| Typical cost per task | One model call | One model call | Few or none | Several model calls |
| Example | "What's our refund policy?" | Turn meeting notes into actions | Every Friday, pull three sheets and email the report | Read the inbox, decide urgency, label and route |

Cost here is relative and not yet tested by **lowob** run for run. The rule of thumb is workflow below skill below agent, because agents make several model calls per task.

For the two-way comparisons, see [workflow automation vs AI agents](https://lowob.com/research/workflow-automation-vs-ai-agents/), [AI agent vs chatbot](https://lowob.com/research/ai-agent-vs-chatbot/) and [AI copilot vs AI agent](https://lowob.com/research/ai-copilot-vs-ai-agent/). **lowob** won't repeat their tables. The new ground here is the skill.

## The decision tree

Ask four questions in order. Do the steps ever change? Does a person start it and read the answer? Does it need to take actions in other apps? Does it need to pick its own next step?


If the steps never change, it's a workflow. If it only needs a good answer, it's a chatbot or a skill. Only when it needs judgment and several tool actions in a loop does it become an agent.

## Why is a skill often the right first step?

A skill gives you the judgment of a model with none of the plumbing. You paste or install it, a person triggers it, and a person reads the output before using it. There's no connector to build and no approval step to design, because the person is the approval step.

It also isn't just a saved prompt. A skill is a folder that can carry scripts and reference files, and its body loads only when a task matches its description. That is why one assistant can hold dozens of them. The [first AI agent should be boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/), and a skill is about as boring as it gets.

## When does a workflow beat an agent?

When the steps are the same every time. A workflow is fixed steps in a fixed order, and that predictability is the point: it's cheaper, faster to test and easier to explain to an auditor.

Hybrids are normal. A workflow can hold one agent step in the middle, such as a form entry that triggers a CRM update, then an agent researching the company, then a sales lead approving the draft email.

Visual: A workflow with one agent step inside

1. Trigger: New form entry
2. Tool call: Add to CRM
3. Agent step: Agent: research the company
4. Person approves: Sales lead approves
5. Output: Email draft saved
If you'd rather not code it, compare the [workflow automation tools](https://lowob.com/synapse/stack/workflow-automation/) and [no-code agent builders](https://lowob.com/synapse/stack/no-code-agent-builders/).

## When do you really need an agent?

When the job needs judgment about its next step and several tool actions, in a loop. Triage is the classic case: each email needs reading, a decision, and an action in the mail tool, and no two emails want the same path.

Before you commit, ask whether you will build or buy ([build vs buy AI agents](https://lowob.com/research/build-vs-buy-ai-agents/) covers it). And remember the price of an agent is more than tokens: it needs tests, logs and someone to approve its work.

## Quillmoor's 11 jobs, sorted

Quillmoor is **lowob**'s made-up 12-person company: 2 founders, 3 sales, 2 marketing, 2 client delivery, 1 ops lead, 1 finance and 1 support, using Google Workspace, Slack, HubSpot and a WordPress site. These are its 11 recurring jobs. Minutes a week are illustrative.

| Job | Minutes a week | Type | Why |
|---|---|---|---|
| Meeting follow-ups | 90 | Skill | A person pastes notes and sends the draft |
| Humanizing drafts | 60 | Skill | Rewrites on request, no tools needed |
| Support inbox triage | 225 | Agent | Judgment on each email, acts through the mail tool |
| Weekly Search Console digest | 90 | Scheduled agent | Several tool steps, runs on a timer |
| Prospect research before calls | 120 | Agent | Picks its own sources, then a person reviews |
| Invoice reminders | 40 | Workflow | Same steps every time |
| Weekly pipeline report to Slack | 45 | Workflow | Fixed query, fixed layout |
| Publish approved posts and ping Slack | 30 | Workflow | Fixed steps after a person approves |
| New-hire "where do I find X" questions | 30 | Chatbot | Answers only, no actions |
| Contract key-dates summary | 40 | Skill | Judgment on a document a person hands over |
| Client status updates | 75 | Skill | Drafts from notes, a person sends |

Four skills, three workflows, three agents, one chatbot. That spread is why **lowob** tells people to start boring. The first job Quillmoor builds is meeting follow-ups (lesson 10), as a skill.

## Moving up a level later

You can climb one rung at a time. A skill that a person triggers every day can get a trigger and a tool, and become an agent. **lowob**'s own news roundup began as a skill, where a person pasted sources, and became a scheduled agent once the steps settled.

Move up only when the extra step pays for its review time. Workflows and agents that change things need an approval step. Skills don't, because a person reads the output first.

## What we'd do

1. List your recurring jobs with minutes a week. Anything under 30 minutes a week is probably not worth automating yet.
2. Run each job through the interview skill below. Its last line recommends agent, workflow, skill or "not worth it".
3. Build the highest-minute skill or workflow first.
4. Revisit agents once you have a log of failures a skill couldn't fix.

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

That's the same skill **lowob** uses in [how to write an agent job description](https://lowob.com/research/agents/how-to-write-an-agent-job-description/).


Want help building your first agent? [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) engagements start from a fixed scope.

## Common questions

### Can a workflow contain an agent?

Yes. n8n, Make and Zapier all let an agent step sit inside a fixed workflow.

### Is a skill just a saved prompt?

No. It's a folder with instructions, and optionally scripts and reference files, that loads only when a task matches.

### Which is cheapest to run?

Usually the workflow, because it makes fewer model calls. **lowob**'s cost chart for this lesson is a sample until **lowob** counts calls from real runs.

## Check your understanding

1. Every Friday, the same report is pulled from the same three sheets and emailed. Agent or workflow? *Answer: workflow. The steps never change.*
2. A marketer wants every blog draft rewritten in the house voice when they ask. What fits? *Answer: a skill.*
3. What has to be true before you pick an agent? *Answer: the job needs judgment about the next step, and several tool actions, in a loop.*

## Glossary

- **Workflow:** fixed steps in a fixed order.
- **Chatbot:** answers questions, takes no actions.
- **Skill:** packaged know-how that loads when a task matches.
- **Agent:** decides steps and uses tools in a loop.
- **Trigger:** what starts a run: a person, a schedule or an event.

**Next:** lesson 5, [tools and connectors](https://lowob.com/research/agents/tools-and-connectors-apis-and-mcp/).

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [OpenAI Agents SDK: agents](https://openai.github.io/openai-agents-python/agents/)
- [n8n AI Agent node](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/), [Make AI Agent app](https://help.make.com/make-ai-agent-new-app), [Zapier Agents](https://help.zapier.com/hc/en-us/articles/24393442652557)
- groundcontrol by **lowob**, read December 20, 2026: [n8n](https://lowob.com/synapse/tools/n8n/), [Make](https://lowob.com/synapse/tools/make/), [Zapier](https://lowob.com/synapse/tools/zapier/), [Claude](https://lowob.com/synapse/tools/claude/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Workflow Automation vs AI Agents: Which Do You Need?](https://lowob.com/research/workflow-automation-vs-ai-agents/)
- [AI Agent vs Chatbot: The Difference That Matters to a Buyer](https://lowob.com/research/ai-agent-vs-chatbot/)
- [AI Copilot vs AI Agent: What Is the Difference?](https://lowob.com/research/ai-copilot-vs-ai-agent/)
- [Build vs Buy AI Agents: A Decision Guide for Mid-Size Firms](https://lowob.com/research/build-vs-buy-ai-agents/)
- [The First AI Agent Should Be Boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/)
- [The Best Workflow Automation Tools for 2027](https://lowob.com/synapse/stack/workflow-automation/)
- [The Best No-Code AI Agent Builders for 2027](https://lowob.com/synapse/stack/no-code-agent-builders/)
