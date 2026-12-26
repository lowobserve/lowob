# What Is Agentic AI?

Source: https://lowob.com/research/what-is-agentic-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-05
Updated: 2026-12-24
Function: Strategy

> Summary: Agentic AI is software that pursues a goal by planning steps, using tools and acting with limited supervision. What it is, what it is not, and where to start.

Agentic AI is software that pursues a goal by planning its own steps, calling tools and acting on the results, with limited human supervision. A chatbot only answers one prompt and a fixed workflow follows steps written in advance, so it's different from both. Interest is growing fast, but Gartner expects more than 40% of these projects to be canceled by the end of 2027, so **lowob**'s advice is to set the level of autonomy per task and start with work that's cheap to get wrong.

## What agentic AI means

IBM's definition is a good place to start: agentic AI is a system that can accomplish a specific goal with limited supervision. Where generative AI produces content in response to a prompt, agentic AI applies those outputs towards a goal, one step after another.

Anthropic, in its December 2024 guidance on building agents, draws a sharper line. In a workflow, models and tools are orchestrated through predefined code paths, while in an agent the model dynamically directs its own process and tool use. Both count as "agentic systems", and both are built from the same unit, which is a model with access to retrieval, tools and memory.

Anthropic's advice is to find the simplest solution possible and only add complexity when you need it. Many business problems need a workflow, and an agent is overkill for them.

| It is | It is not |
| --- | --- |
| A model that plans steps and chooses tools to reach a goal | A chatbot that answers one question and stops |
| Software that reads from and writes to other systems | A rules engine or RPA script with fixed branches |
| Something whose autonomy you set per task | A product that is either "on" or "off" |
| A component inside a larger system of data, records and review | The whole system on its own |

## How it works, and why it matters on the commercial line

An agent runs a loop, where it receives a goal, reads from connected systems, calls a tool such as a CRM search, checks the result and decides again. Standards such as the Model Context Protocol make those connections cheaper to build.

The loop is what makes agents both useful and risky, since a model that can update a CRM record can also update the wrong one. So if you're on a commercial team, the question is what the agent may do without a person.

**lowob** treats this as a dial with five settings.

| Level | What the agent does | Example on the commercial line |
| --- | --- | --- |
| 0 Answer | Responds to questions only | "Which deals have had no activity in 30 days?" |
| 1 Draft | Prepares work for a person to send or apply | Follow-up email drafts in a review queue |
| 2 Act with approval | Takes an action once a person approves it | Updates a deal stage after a click to confirm |
| 3 Act and report | Takes reversible actions and reports them | Fixes missing fields, then lists the changes nightly |
| 4 Act alone | Acts without review | Rare in commercial work, and not for anything client-facing |

At the start, keep anything client-facing at level 1 or below, and don't take it past level 2 until the logs give you a reason to. That way nothing sends without a person. The explainer on [autonomy levels](https://lowob.com/research/what-is-an-ai-autonomy-level/) covers when to move a task up.

Gartner predicts that by 2028 at least 15% of day-to-day work decisions will be made autonomously through agentic AI, up from 0% in 2024. Yet in its January 2025 poll of 3,412 webinar attendees, only 19% reported significant investment.

## Where to start, and the common mistakes

Plenty of these projects stall before they pay off. Gartner predicted in June 2025 that more than 40% of agentic AI projects will be canceled by the end of 2027, and its analyst Anushree Verma said most of them were "early stage experiments or proofs of concept". McKinsey's 2025 survey found 23% of respondents scaling agents, and its August 2026 survey still put it at about two in ten organizations.

There are three mistakes to watch for:

- **Starting with the most visible job.** Autonomous outbound or a prospect-facing chatbot reaches your clients directly, so one bad day turns into a client apology.
- **Buying a label.** Many products marketed as agents are really assistants or scripts with a new name. See the explainer on [agent washing](https://lowob.com/research/what-is-agent-washing/).
- **Skipping the record.** If an agent acts without writing down what it did and why, you've got nothing to audit and nothing to learn from.

A better first job is one that's frequent, checkable, low in blast radius and disliked. On the commercial line, a pipeline clerk that keeps the CRM current and drafts follow-ups passes all four tests.

Agents are also only the reasoning stage of what **lowob** calls the enterprise brain, so without clean data and a decision record around them, they're reasoning over noise.

## What lowob would do

- **Define it by behavior.** An agent chooses its own steps and tools, whereas a workflow follows the steps you wrote.
- **Prefer the simpler option.** Use a workflow unless the task really needs the model to decide the path.
- **Set autonomy per task.** Reversible internal changes can run and get reported, but client-facing work stays a draft.
- **Start boring.** For a first job, pick one where the worst day is just an internal annoyance.

## Common questions

### What is the difference between agentic AI and generative AI?

Generative AI produces content in response to a prompt. Agentic AI uses those outputs to pursue a goal across several steps, calling tools and acting on results with limited supervision.

### Is an AI agent the same as a workflow automation?

No. In a workflow, a developer fixes the steps in code, while an agent's model decides which steps and tools to use. Many business tasks are better off with a workflow.

### Why do agentic AI projects fail?

Gartner cites escalating costs, unclear business value and inadequate risk controls. In **lowob**'s view, an ambitious first project that faces clients makes all three more likely.

### How much autonomy should an AI agent have?

Set it per task. Answering and drafting are safe places to start, and acting alone should be kept for reversible, internal work with a track record.

## Sources and notes

- [IBM, What is agentic AI?](https://ibm.com/think/topics/agentic-ai), undated explainer. Vendor definition.
- [Anthropic, Building effective agents](https://www.anthropic.com/research/building-effective-agents), December 19, 2024. Vendor engineering guidance.
- Gartner forecast and January 2025 poll, June 25, 2025, as reported by [RCR Wireless](https://www.rcrwireless.com/20250627/business/agentic-ai) and [Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2025/06/25/over-40-of-agentic-ai-projects-will-be-scrapped-by-2027-gartner-says). Analyst predictions; poll of webinar attendees, which isn't a random sample.
- McKinsey, The state of AI in 2025, as reported by [IDM](https://idm.net.au/node/15415). Self-reported survey of 1,993 respondents, June to July 2025. The 2026 figure is from [McKinsey's August 25, 2026 survey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai), as covered in **lowob**'s [enterprise AI adoption statistics](https://lowob.com/research/enterprise-ai-adoption-statistics-2026/).
- The autonomy dial and four tests for a first job are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Agentic AI?. **lowob**. Published August 5, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-agentic-ai/](https://lowob.com/research/what-is-agentic-ai/)

BibTeX

```
@online{lowob2026whatisagenticai,
  author  = {{lowob RESEARCH}},
  title   = {What Is Agentic AI?},
  organization = {lowob},
  date    = {2026-08-05},
  urldate = {2026-08-05},
  url     = {https://lowob.com/research/what-is-agentic-ai/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Explained when client-facing work can move from level 1 to level 2.
- December 23, 2026: Corrected the year of the McKinsey survey, added its 2026 result and added Gartner's forecast on canceled projects.
- Aug 5, 2026: First published.

## Next move

List three agent ideas your team has talked about and give each one an autonomy level from 0 to 4. If an idea only works at level 4, it shouldn't be your first project.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
