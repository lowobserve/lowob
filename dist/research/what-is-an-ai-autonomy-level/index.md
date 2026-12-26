# What Is an AI Autonomy Level?

Source: https://lowob.com/research/what-is-an-ai-autonomy-level/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-20
Updated: 2026-12-24
Function: Strategy

> Summary: An AI autonomy level states how much an agent may do without a person. lowob's five-step dial, how it compares with other scales, and how to set one per task.

An AI autonomy level is a setting that states how much an AI system may do without a person: answer a question, draft work, act once approved, act and report afterwards, or act alone. You decide it for each task, and it's a separate thing from how capable the model is. **lowob** uses a five-step dial from 0 to 4 and expects most commercial work to sit at levels 1 to 3, with anything that reaches a client staying at level 2 or below until there's evidence to move it.

## What an autonomy level means

The idea comes from driving. SAE International's J3016 standard, last revised in 2021, defines six levels of driving automation, from 0 to 5, based on who performs the driving task and whether a human must respond when asked. **lowob**'s dial asks that question about work, meaning what the agent may do before a person is involved.

Autonomy is a dial you can turn up or down. Client-facing work stays at level 2 or below until there is evidence to move it.

| Level | What the agent does | What the person does | Commercial example |
| --- | --- | --- | --- |
| 0. Answer | Responds to a question | Decides and acts | "What did we quote this client last year?" |
| 1. Draft | Prepares work in a queue | Reviews, edits and sends | A renewal email waiting for the account owner |
| 2. Act with approval | Acts once a named person approves | Approves each action | Moves deal stages after a manager signs off |
| 3. Act and report | Acts within fixed bounds, then reports | Reads the report, can reverse | Tags lead sources overnight and sends a summary |
| 4. Act alone | Acts with no review inside hard limits | Monitors and can switch off | Rare in commercial work today |

The level belongs to a task and not to an agent, so one agent can answer pricing questions at level 0 and update CRM fields at level 3.

## How it compares with other scales

Other frameworks only map onto the dial roughly. Levels of Autonomy for AI Agents, a 2025 working paper from the Knight First Amendment Institute by Kevin Feng, David McDonald and Amy Zhang, defines five levels by the user's role, from operator to observer, where the only control left is an emergency off-switch. It also proposes "autonomy certificates" stating the maximum level an agent may operate at. AWS's Agentic AI Security Scoping Matrix was built for security teams, and it pairs each of its four scopes with the controls it needs.

| **lowob** dial | Nearest AWS scope | What AWS says the scope means |
| --- | --- | --- |
| 0 Answer, 1 Draft | Scope 1: No agency | Read-only; recommends but cannot change systems without a person acting |
| 2 Act with approval | Scope 2: Prescribed agency | Proposes and prepares changes; a person approves each one before it runs |
| 3 Act and report | Scope 3: Supervised agency | Acts within set limits without per-action approval; needs monitoring and shutoff |
| 4 Act alone | Scope 4: Full agency | Self-initiating, continuous, minimal oversight; needs the most advanced controls |

AWS doesn't publish this mapping. It's **lowob**'s reading of the AWS definitions.

## Why it matters for a commercial team

If nobody sets the level, autonomy drifts. Anthropic's study of millions of interactions found new Claude Code users (under 50 sessions) used full auto-approve in roughly 20% of sessions, rising to over 40% for experienced users. Experienced users also interrupted more often, in about 9% of turns against 5% for new users, so oversight shifted from approving each step to watching and stepping in. That is a move from level 2 to level 3, made by habit rather than by decision.

The same study shows where commercial risk concentrates. Across nearly a million API tool calls, only 0.8% of actions appeared irreversible, and Anthropic's example of one was sending an email to a customer. Software engineering accounted for nearly half of tool calls, while sales, finance and customer service each took a few percentage points. Commercial agent use is still early, and its riskiest actions are the ones that leave the building, which is why **lowob** holds client-facing work at level 2 or below, where nothing sends without a person.

## How to set and change a level

1. **List tasks first, and leave agents for later.** Record each task's level, owner and what the agent may touch. The [agent task directory](https://lowob.com/research/what-ai-agents-can-do-task-directory/) rates sixty commercial tasks this way, and the split shows what to expect: 29 stop at a draft, 7 need approval for each action, 21 can act and report, 3 stay with a person and none can run alone.
2. **Start low.** Most first agents belong at level 1.
3. **Promote on evidence.** Set a review date and a test, such as four weeks of logs with edits to drafts below an agreed rate. Don't rely on approval rate alone, because reviewers get tired.
4. **Demote on incident.** If one wrong action reaches a client, the task goes back to level 1.
5. **Keep a switch.** From level 3 up, someone has to be able to stop the agent at once.

## What lowob would do

- **Autonomy is a dial you can turn up or down.** Five levels, set per task.
- **Capability does not set the level.** You can still run a strong model at level 1.
- **Habit raises autonomy quietly.** In Anthropic's Claude Code data, full auto-approve roughly doubled with experience, from about 20% of sessions to over 40%.
- **Client-facing work stays at level 2 or below.** Promote only on logged evidence.

## Common questions

### What are the levels of autonomy for AI agents?

Scales differ. **lowob** uses five, which are 0 answer, 1 draft, 2 act with approval, 3 act and report, and 4 act alone. The other scales on this page have four to six levels, and they count things like the user's role or the controls required.

### What autonomy level should an AI sales agent have?

For anything a client will see, keep it at level 2 or below, where the agent drafts or prepares and a named person approves before it sends. Internal housekeeping such as CRM tagging can reach level 3 with a nightly report.

### Is autonomy the same as capability?

No. Capability is what an agent can do; autonomy is what it is allowed to do without a person. A highly capable agent can be required to ask before every action.

## Sources and notes

- [Feng, McDonald and Zhang, Levels of Autonomy for AI Agents](https://knightcolumbia.org/content/levels-of-autonomy-for-ai-agents-1), Knight First Amendment Institute, July 28, 2025. Academic working paper; the certificate idea is a proposal that no standard has adopted.
- [AWS, Agentic AI Security Scoping Matrix](https://aws.amazon.com/ai/security/agentic-ai-scoping-matrix/), undated web page, accessed November 2026. Vendor framework.
- [Anthropic, Measuring AI agent autonomy in practice](https://www.anthropic.com/research/measuring-agent-autonomy), February 18, 2026. Vendor research on its own products; human-involvement figures are stated as upper bounds.
- [ANSI blog, SAE levels of driving automation, J3016-2021](https://blog.ansi.org/sae-levels-driving-automation-j-3016-2021/). Secondary summary of a paid standard.
- The five-level dial and the promotion rules are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an AI Autonomy Level?. **lowob**. Published October 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-an-ai-autonomy-level/](https://lowob.com/research/what-is-an-ai-autonomy-level/)

BibTeX

```
@online{lowob2026whatisanaiautonomylevel,
  author  = {{lowob RESEARCH}},
  title   = {What Is an AI Autonomy Level?},
  organization = {lowob},
  date    = {2026-10-20},
  urldate = {2026-10-20},
  url     = {https://lowob.com/research/what-is-an-ai-autonomy-level/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added how sixty commercial tasks split across the autonomy levels.
- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- Oct 20, 2026: First published.

## Next move

Take every AI tool your commercial team uses and write one line per task with the autonomy level it runs at today and who decided that. Any task without a named decider is your first review.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
