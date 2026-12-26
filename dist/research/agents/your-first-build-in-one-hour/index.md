# Your first agent build: a one-hour exercise with a template

Source: https://lowob.com/research/agents/your-first-build-in-one-hour/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Copy a working skill that turns meeting notes into actions and a follow-up email, try it in five minutes, then make it yours. No code needed.

**Your first build can be a skill: a short, copyable file that turns meeting notes into decisions, owned actions and a draft follow-up, which you can paste into Claude or ChatGPT and use today. It needs no code and no connectors. This lesson gives you the skill, a five-minute test, and a 60-minute plan that ends with your next job picked.**

**IN SHORT:** Copy the skill below, paste it into a chat with your last meeting's notes, and read what comes back. Spend the rest of the hour testing it on real meetings, tuning it to your team and choosing your second job. You're building two of an agent's five parts here, the instructions and the skill, so it's a small first step on purpose.

*Lesson 10 of 10, the end of Agents 101. If you run a small business and wonder where else agents fit, see [AI agents for small business](https://lowob.com/research/ai-agents-for-small-business/).*

## Want this? Copy this skill

This is the first build in the course. It turns raw meeting notes into decisions, actions with owners and dates, and open questions, then drafts the follow-up email. It works in Claude, ChatGPT and Claude Code, and it never sends anything.

````
---
name: meeting-notes-to-actions
description: Turns raw meeting notes or a transcript into decisions, action items with owners and dates, and open questions, then drafts the follow-up email. Use when the user pastes meeting notes, a call transcript or says "what came out of this meeting".
---

# Meeting notes to actions

## Steps
1. Read the notes once. List who was there if the notes say so.
2. Pull out **decisions**: things the group agreed. One line each.
3. Pull out **actions**: a task, an owner and a due date. If the notes give no owner, write "Owner: not named". If no date, write "Due: not set". Never guess a name or a date.
4. Pull out **open questions**: things raised but not settled.
5. Draft a follow-up email of no more than 150 words that lists decisions and actions. Do not send it.

## Output format
```
## Decisions
- ...
## Actions
| Task | Owner | Due |
## Open questions
- ...
## Draft follow-up email (not sent)
Subject: ...
...
```

## Rules
- Use only what is in the notes.
- If the notes are too thin to find any action, say so in one line.
````

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the fastest test is to paste the whole block above into a new chat, then paste your notes under it. To install it as a skill, save it as `SKILL.md` in a folder called `meeting-notes-to-actions`, ZIP the folder, and upload it under Plugins (Add, then "Upload plugin"), or at Customize > Skills > + > Create skill > "Upload a skill" if your sidebar still shows that. Custom skills need code execution turned on. Menu names move, so follow the current Claude help article if yours differ.
- **Claude Code:** save it as `~/.claude/skills/meeting-notes-to-actions/SKILL.md`, then type `/meeting-notes-to-actions` and paste your notes.
- **ChatGPT:** paste the block into a new chat with your notes. Or ask "Build me a skill from this" and install it when ChatGPT offers. **lowob** hasn't confirmed which ChatGPT plans include skills as of December 20, 2026, so check OpenAI's [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) article.
- **First message to send:** "Use the meeting-notes-to-actions skill on these notes:" followed by your last meeting's notes.

## What you should see

This output is from **lowob**'s own test on December 20, 2026. Yours will differ in wording, so treat your run as the real test. Here's the sample input:

> Weekly pipeline call 12/18. Sam, Priya, Lee. Agreed to drop the Q1 webinar, budget goes to two case studies instead. Priya to draft first case study outline. Lee said pricing page still shows old annual discount, someone needs to fix before Jan. Sam will ask finance whether we can offer 3-month pilots. Next call Jan 8.

Output:

```
Attendees: Sam, Priya, Lee
## Decisions
- Drop the Q1 webinar.
- Move the webinar budget to two case studies.
- Next call: January 8.
## Actions
| Task | Owner | Due |
| Draft the first case study outline | Priya | Due: not set |
| Fix the old annual discount on the pricing page | Owner: not named | Before January (no exact date) |
| Ask finance whether we can offer 3-month pilots | Sam | Due: not set |
## Open questions
- Can we offer 3-month pilots? (waiting on finance)
- Who owns the pricing page fix?
## Draft follow-up email (not sent)
Subject: Pipeline call 12/18, decisions and actions
Hi all, quick recap. We're dropping the Q1 webinar and putting that budget into two case studies.
Actions: Priya drafts the first case study outline; Sam asks finance about 3-month pilots; the old annual
discount on the pricing page needs fixing before January, and we still need an owner for that.
Next call is January 8.
```

Look at the pricing-page action. The notes said "someone needs to fix" it, and the skill wrote "Owner: not named" instead of inventing one. That is the behavior to check for in your own runs, because a skill that guesses owners creates actions nobody agreed to.

![Raw notes vs the skill's output. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/your-first-build-in-one-hour-2.svg)

The sample run above.

Text version of this visual

1. Before (Raw notes): Weekly pipeline call 12/18. Sam, Priya, Lee. Agreed to drop the Q1 webinar…
2. After (Skill output): Decisions (3) · Actions table (3, one owner "not named") · Open questions (2) · Draft email

## Make it yours

1. In step 3, change "Owner: not named" to your team's default, such as "Owner: ops lead", if you want unassigned tasks routed.
2. In step 5, change "no more than 150 words" to suit your culture.
3. Add the words your team uses ("call recap", "standup notes") to the `description` line, so the skill triggers on them.
4. Add a rule under `## Rules`, for example "Dates in DD/MM/YYYY".
5. If you want to post the result to Slack later, that becomes a tool (lesson 5), so don't add it to this skill.

## When it goes wrong

- **It invents an owner or a date** ("Priya, by Friday") when the notes don't say. Fix it with one line under Rules: "If a name or date is not written in the notes, write 'not named' or 'not set'. Never infer one."
- **The skill doesn't trigger in Claude**, because the description doesn't match how you asked. Say "Use the meeting-notes-to-actions skill", or add your own words to `description`.

## Key facts

| Fact | Detail |
| --- | --- |
| Skill structure | A skill is a folder holding a SKILL.md file; SKILL.md is YAML frontmatter followed by Markdown ([Agent Skills spec](https://agentskills.io/specification)) |
| Required fields | `name` (1 to 64 characters, lowercase letters, numbers and hyphens, matching the folder name) and `description` (1 to 1,024 characters, saying what it does and when to use it) ([Agent Skills spec](https://agentskills.io/specification)) |
| Validation | This skill passes the reference validator (checked December 20, 2026). The validator checks format, not quality ([Agent Skills spec](https://agentskills.io/specification)) |
| Where it installs in Claude Code | `~/.claude/skills/<name>/SKILL.md` for every project, or `.claude/skills/<name>/SKILL.md` for one ([Claude Code skills](https://code.claude.com/docs/en/skills)) |
| Claude.ai upload | ZIP the folder and upload it. Skills are on every Claude plan, Free included, and need code execution turned on ([Claude help](https://support.claude.com/en/articles/12512180), read December 23, 2026) |
| Syncing | Claude Code 2.1.273 or later can load the skills in your Claude account when you sign in with the same account ([Claude help](https://support.claude.com/en/articles/12512180)). The API needs its own upload ([Claude docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)) |
| ChatGPT skills | Described as a reusable workflow you can ask ChatGPT to build or upload; plan availability not confirmed ([OpenAI Academy](https://openai.com/academy/skills)) |
| Prices (groundcontrol) | Claude: $20 a month or $17 on annual billing ($200). ChatGPT: $8 a month, the Go tier. Claude Code: $20 a month ($17 annual), check the current price ([Claude](https://lowob.com/synapse/tools/claude/), [Claude Code](https://lowob.com/synapse/tools/claude-code/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)) |
| Cost to run | Covered by your chat plan when you use the Claude or ChatGPT apps; no extra API cost |

## Why is the first build a skill, not a full agent?

Because the skill is the part that matters most and costs least to test. There's no connector to wire up, no permission to configure and no loop to watch. A person triggers it and reads the output, so the person is the approval step.

That's the argument in [the first AI agent should be boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/), and this build applies it. Of the five parts, you build two, because the skill's body doubles as the instructions. Your chat app already supplies the model, and tools and memory stay off.

![You build two of an agent's five parts, the instructions and the skill. The model comes with your chat app, and tools and memory stay off.](https://lowob.com/assets/agents/your-first-build-in-one-hour-3.svg)

Start small.

Text version of this visual

1. Model, used. The chat app's model
2. Instructions, used. The skill body
3. Skills, used. meeting-notes-to-actions
4. Tools, not used
5. Memory, not used

## Minutes 0 to 5: try it

Here is the whole hour at a glance.

![The 60-minute plan. Steps: 0 to 5 Try it; 5 to 20 Test on 3 meetings; 20 to 35 Make it yours; 35 to 50 Five-part card; 50 to 60 Pick job #2.](https://lowob.com/assets/agents/your-first-build-in-one-hour-4.svg)

The exercise as a timeline.

Text version of this visual

1. Agent step: 0 to 5 Try it
2. Agent step: 5 to 20 Test on 3 meetings
3. Agent step: 20 to 35 Make it yours
4. Agent step: 35 to 50 Five-part card
5. Output: 50 to 60 Pick job #2

Paste the skill and your last meeting's notes, using the first message above. Read the output against the notes, line by line. Does every action come from something actually said?

![Notes in, actions out. Steps: Paste meeting notes; Find decisions; Find actions, owners, dates; List open questions; Draft follow-up email; You send it.](https://lowob.com/assets/agents/your-first-build-in-one-hour-1.svg)

The skill as a flow.

Text version of this visual

1. Input: Paste meeting notes
2. Agent step: Find decisions
3. Agent step: Find actions, owners, dates
4. Agent step: List open questions
5. Output: Draft follow-up email
6. Person approves: You send it

## Minutes 5 to 20: test it on three real meetings

Run it on three real past meetings, ideally different kinds, and log each result.

| Meeting | Pass or fail | What to change |
| --- | --- | --- |
| Client kickoff call | Fail: invented a due date | Add the "never infer" rule |
| Internal planning session | Pass | Nothing |
| Weekly pipeline call | Pass | Nothing |

Those rows are **lowob**'s illustration of how it went for Quillmoor, a made-up 12-person company: its ops lead ran three past meetings, caught one invented date and added the stronger rule. From then on the team used the skill after every client call.

## Minutes 20 to 35: make it yours

Work through the edits above. Change one thing at a time and re-run your failing meeting. If the output gets worse, undo the change.

## Minutes 35 to 50: fill in the five-part card

Fill in a card for this skill now, and you'll have the habit for the bigger builds. **lowob**'s would read: model, whatever the chat app uses; instructions, the skill body; skills, `meeting-notes-to-actions`; tools, none yet; memory, none.

## Minutes 50 to 60: pick the next job

Choose one recurring job that takes you over 30 minutes a week and ask: skill, workflow or agent? Lesson 4 has the decision tree, and [how to pick a pilot workflow](https://lowob.com/research/pick-sales-workflow-agent-pilot/) helps with your second job. The [task directory](https://lowob.com/research/what-ai-agents-can-do-task-directory/) lists what agents can do if you're short of ideas.

## What you've learned in this course

Nine lessons came before this one build, and they covered:

1. What an agent is (lesson 1).
2. Its five parts: model, instructions, skills, tools and memory.
3. The loop, traced step by step.
4. How to choose between agent, workflow, chatbot and skill.
5. Tools and MCP.
6. The four kinds of memory.
7. Guardrails, approvals and failure.
8. How to tell if it's working.
9. What it costs to run.

This tenth lesson gave you a working skill. When you're ready for Module 1, it starts with [how to write an agent's job description](https://lowob.com/research/agents/how-to-write-an-agent-job-description/).

## What lowob would do

1. Do the 60 minutes this week, in one sitting if you can.
2. Before using it at work, check your company's AI policy and remove confidential details from notes if unsure.
3. Use it after every meeting for two weeks, and keep a log of fixes.
4. Then, if you want a team's first three agents built and tested, [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) can help. It starts with a free one-hour consultation.

**lowob** uses a version of this after every internal planning session, with action owners limited to two named people.

## Common questions

### Is a skill really an agent?

Not on its own. A skill is one of the five parts, and it becomes an agent once you add tools and a trigger (lessons 2 and 4).

### Can I use this at work?

Check your company's AI policy first. Remove confidential details from notes if unsure.

### Will the skill send the email?

No, it only drafts. Sending would be a tool with an approval step.

## Check your understanding

1. Why does the skill write "Owner: not named" and not guess? *Answer: guessing creates false actions. The rule makes the gap visible so a person fills it.*
2. Where would you install this so it works in Claude Code across all projects? *Answer: `~/.claude/skills/meeting-notes-to-actions/SKILL.md`.*
3. What would turn this skill into an agent? *Answer: a trigger (for example a new transcript), tools (save to the CRM, post to Slack) and an approval step.*

## Glossary

- **SKILL.md:** the file that defines a skill.
- **Frontmatter:** the name and description block at the top, between the `---` lines.
- **Trigger words:** words in the description that make the skill load.
- **Draft:** output a person reviews before using.

**Next:** Module 1, starting with [how to write an agent's job description](https://lowob.com/research/agents/how-to-write-an-agent-job-description/).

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
- [What AI agents cost to run, and why](https://lowob.com/research/agents/what-agents-cost-to-run/) Agents 101

## Next move

Block out one hour, paste the skill and your last meeting's notes into a chat, and check every action it lists against what was said. The job you pick in the last ten minutes is the one to bring to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-your-first-build-in-one-hour) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) and [Claude help: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, read December 20, 2026: [Claude](https://lowob.com/synapse/tools/claude/), [Claude Code](https://lowob.com/synapse/tools/claude-code/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Your first agent build: a one-hour exercise with a template. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/your-first-build-in-one-hour/](https://lowob.com/research/agents/your-first-build-in-one-hour/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected how skills sync between Claude and Claude Code, and updated where the upload sits.
- December 20, 2026: First published.
