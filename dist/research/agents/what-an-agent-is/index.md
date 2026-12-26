# What an AI agent is, in one page

Source: https://lowob.com/research/agents/what-an-agent-is/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: An AI agent is a model that picks its own next step and uses tools in a loop until a job is done. The one-page version, with a test you can apply today.

**An AI agent is software that uses a language model to decide its own next step, uses tools such as email, files or a CRM to act, and repeats that loop until the job is done or it has to stop. The test is one question: does it choose its next step and use tools, in a loop, until the job is done? If it follows fixed steps, it's a workflow, and if it can't act in other apps, it's a chatbot.**

**IN SHORT:** An agent decides what to do next, does it with real tools, checks the result and goes again, while a chatbot answers once and a workflow runs the same steps every time. This is lesson 1 of 10 in Agents 101, and it ends with a test you can use today.

## Want this? Copy this skill

Paste this into any chat assistant. It's the test from this page, split into four yes or no questions and written as a reusable skill.

```
Is this an agent? Answer each question yes or no for the tool or idea below.
1. Does it decide its own next step, instead of following fixed steps?
2. Does it use tools (read or change things in other apps)?
3. Does it keep going over several steps until a goal is met?
4. Does it know when to stop or ask a person?
If 1 to 3 are all "yes", it is an agent. If 1 is "no", it is a workflow. If 2 is "no", it is a chatbot or a skill.
Tool or idea to check: <paste here>
```

## Try it in 5 minutes

1. Open any chat assistant and paste the skill above.
2. Replace `<paste here>` with a tool your team already pays for, such as "a HubSpot workflow that emails a lead after a form fill".
3. Read the four answers, then try a second tool.

## What you should see

You should get four yes or no answers, then a verdict. The first three questions are the test itself, and the fourth checks whether the tool knows when to stop or ask a person. The HubSpot example should come back as a workflow, because it follows the same steps every time. A tool that reads your inbox, looks up the deal and drafts replies should come back as an agent.

## Make it yours

Add a fifth question that matters in your business, such as "Does it touch customer data?" or "Does it spend money?". Add a line telling the assistant to name one risk for any tool it calls an agent.

## When it goes wrong

- **Everything comes back as an agent.** Vendors call almost anything an agent. Tell the assistant to answer question 1 from how the tool works, not from its marketing. That's the habit behind [spotting agent washing](https://lowob.com/research/what-is-agent-washing/).
- **The assistant can't tell.** Paste in a description of what the tool does step by step, and ask again.
- **Mixed answers.** Some tools do both. Check the version you actually use.

## Key facts

| Fact | Detail |
| --- | --- |
| Anthropic's definition | Agents are systems where models "dynamically direct their own processes and tool usage" ([Anthropic](https://www.anthropic.com/research/building-effective-agents)) |
| OpenAI's definition | An agent is a large language model configured with instructions and tools ([OpenAI Agents SDK](https://openai.github.io/openai-agents-python/agents/)) |
| n8n's version | You connect a chat model and one or more tools, and the agent picks which tools to call ([n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/)) |
| The test | Does it choose its next step and use tools, in a loop, until the job is done? (**lowob**'s reduction of the three) |

## What makes something an agent, and not just a chatbot?

Two things: it uses tools to act in other systems, and it loops over several steps toward a goal. A chatbot reads your message and replies. An agent can find the meeting notes, look up the contact, draft the follow-up and wait for your OK. The longer comparison lives in [AI agent vs chatbot](https://lowob.com/research/ai-agent-vs-chatbot/).

## The one-question test

Does it choose its own next step, use tools to act in other apps, and keep going until the job is done? Take the parts in order and stop at the first no.

| Answer | What it is |
| --- | --- |
| It doesn't choose its next step | A workflow: fixed steps, same order every time |
| It chooses, but can't act in other apps | A chatbot or a skill: it answers but doesn't act |
| It chooses, acts and loops | An agent |

![Decision tree: does it choose its next step? No → workflow. Yes → does it use tools? No → chatbot or skill. Yes → agent.](https://lowob.com/assets/agents/what-an-agent-is-3.svg)

A single test separates agents from look-alikes.

Text version of this visual

- Question: Does it choose its own next step?
- If yes: Question: Does it use tools to act in other apps?
- If yes: Answer: Agent: It decides, acts and loops until done.
- If no: Answer: Chatbot or skill: It answers, but doesn't act.
- If no: Answer: Workflow: Fixed steps, same order every time.

### Five everyday tools, checked

These are generic examples of tools a 12-person company, Quillmoor (a made-up firm), would already pay for. **lowob** describes what the tool type does, not any one product.

| Tool | Is it an agent? | Why |
| --- | --- | --- |
| A Slack message that posts every Monday | No, a workflow | Same step on a timer |
| A form-fill follow-up email in a CRM | No, a workflow | Fixed trigger, fixed steps |
| A chat assistant you paste an email into to get a draft reply | No, a chatbot | It answers once and acts nowhere |
| A WordPress plugin that publishes scheduled posts | No, a workflow | It runs on a list you set |
| A tool that reads the inbox, looks up the deal, drafts replies and stops for approval | Yes | It chooses steps, uses tools and loops |

Quillmoor has 2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person. It has 11 recurring jobs that eat about 14 hours a week across the team, including meeting follow-ups, inbox triage, call research and weekly SEO numbers. The course builds them one job at a time, and lesson 10 builds the first one.

## Three vendors, one definition

Three vendors describe an agent in different words, and they mostly agree.

| Vendor | In their words | Source |
| --- | --- | --- |
| Anthropic | Systems where models "dynamically direct their own processes and tool usage" | [Anthropic](https://www.anthropic.com/research/building-effective-agents) |
| OpenAI | A large language model configured with instructions and tools | [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/agents/) |
| n8n | A chat model plus tools, where the agent picks which tools to call | [n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/) |

Each one has a model and some tools. Anthropic and n8n also say the model picks what to do with them, while OpenAI's line covers what an agent is made of and leaves out who decides. None of the three lines spells out the loop, so **lowob** adds it, because the loop is what separates finishing a job from answering once. That's why the one question has three parts: it chooses its next step, it uses tools, and it keeps going in a loop. For the longer definition, see [what an AI agent is](https://lowob.com/research/what-is-an-ai-agent/).

## What an agent is made of

An agent has five parts that work inside a loop, and lesson 2 covers them.

- **Model:** the language model that reasons, such as Claude or GPT.
- **Instructions:** the written brief: the job, the rules and when to stop.
- **Skills:** reusable know-how it loads when a task matches.
- **Tools:** what it can reach and change, such as email, files and a CRM.
- **Memory:** what it keeps between runs.

Every agent in this course has at least one step where a person approves. Lesson 7 covers that.

## What agents are good at today, and what they are not

Right now agents are good at repeated jobs with clear rules and a result you can check, and they're not good at jobs where a mistake is expensive and nobody reviews it. **lowob** runs agents for its own groundcontrol price rechecks and daily news roundup. Each one picks its next step (which page to check, what changed) and stops for a person before anything goes live. See [what AI agents still can't do](https://lowob.com/research/what-ai-agents-still-cannot-do/) and [why the first agent should be boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/).

![Chatbot reply vs agent run, same request. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/what-an-agent-is-4.svg)

Shows the difference in one glance.

Text version of this visual

1. Before (Chatbot): "Here is a template follow-up email you could send."
2. After (Agent): It finds the meeting notes, drafts three follow-ups with real names and dates, and waits for your OK.

## Check your understanding

1. A tool follows the same five steps every time someone fills in a form. Is it an agent? No. It's a workflow, because it doesn't choose its own next step.
2. What are the two things an agent does that a plain chatbot does not? It uses tools to act in other systems, and it loops over several steps toward a goal.
3. Name one reason an agent should stop before finishing. It reaches a step that needs a person's approval, or it can't complete the task safely.

## Glossary

- **Agent:** a model that picks its next step and uses tools in a loop until a job is done.
- **Language model (LLM):** the AI that reads and writes text and does the reasoning.
- **Tool:** an app or function the agent can call, such as "search email".
- **Loop:** the cycle of think, act, check, repeated.
- **Agent washing:** calling a product an agent when it isn't one.

## Your next lesson

Lesson 2 covers the five parts in detail. You are on lesson 1 of 10. For platform options, see [enterprise agent platforms](https://lowob.com/synapse/stack/enterprise-agent-platforms/) and [no-code agent builders](https://lowob.com/synapse/stack/no-code-agent-builders/). To go deeper on the terms, read [agentic AI](https://lowob.com/research/what-is-agentic-ai/), [agentic vs generative AI](https://lowob.com/research/agentic-ai-vs-generative-ai/) and [copilot vs agent](https://lowob.com/research/ai-copilot-vs-ai-agent/). What agents cost to run is lesson 9.

## What we'd do

1. Run the skill on three tools your team already uses.
2. Write down which of your recurring jobs follow fixed steps and which need judgment.
3. Pick the most boring job as your first candidate.
4. Decide now where a person approves.

## Common questions

### Is ChatGPT an agent?

The chat on its own isn't, but it becomes one when it uses tools, picks its own steps and keeps going until a task is done.

### Do I need to code to build one?

No. Lesson 10 builds a first one with no code, using a skill.

### Is an agent the same as automation?

No. Automation follows fixed steps, while an agent decides its own. Lesson 4 covers when you want each.

In this series · **lowob** AGENTS · Module 0: Agents 101

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [The five parts of an AI agent: model, instructions, skills, tools and memory](https://lowob.com/research/agents/the-five-parts-of-an-agent/) Agents 101
- [How the agent loop works: one example task traced step by step](https://lowob.com/research/agents/how-the-loop-works/) Agents 101
- [Agent, workflow, chatbot or skill: how to pick the right one](https://lowob.com/research/agents/agent-vs-workflow-vs-chatbot-vs-skill/) Agents 101
- [Tools and connectors: how agents use APIs and MCP](https://lowob.com/research/agents/tools-and-connectors-apis-and-mcp/) Agents 101
- [Agent memory explained: what an agent remembers, and what it should forget](https://lowob.com/research/agents/memory-explained/) Agents 101
- [Agent guardrails: permissions, approvals and what to do when it fails](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/) Agents 101
- [How to tell if an agent is working: tests and logs](https://lowob.com/research/agents/how-to-tell-if-an-agent-is-working/) Agents 101
- [What AI agents cost to run, and why](https://lowob.com/research/agents/what-agents-cost-to-run/) Agents 101
- [Your first agent build: a one-hour exercise with a template](https://lowob.com/research/agents/your-first-build-in-one-hour/) Agents 101

## Next move

Ask the one question on this page about three tools your team already uses, so you know which of them are agents and which only get called that. Then bring your most boring recurring job to a call, because that's a good place to start with a first one.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-an-agent-is) Starts with a free one-hour consultation.

## Sources

- [Anthropic, Building effective agents](https://www.anthropic.com/research/building-effective-agents)
- [OpenAI Agents SDK, Agents](https://openai.github.io/openai-agents-python/agents/)
- [n8n, AI Agent node](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/)
- Related on **lowob**: [what is an AI agent](https://lowob.com/research/what-is-an-ai-agent/), [AI agent vs chatbot](https://lowob.com/research/ai-agent-vs-chatbot/), [agent washing](https://lowob.com/research/what-is-agent-washing/), [what AI agents still cannot do](https://lowob.com/research/what-ai-agents-still-cannot-do/), [the first AI agent should be boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/)

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). What an AI agent is, in one page. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/what-an-agent-is/](https://lowob.com/research/agents/what-an-agent-is/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected how the three vendor definitions compare: OpenAI's line doesn't say who decides the next step.
- December 20, 2026: First published.
