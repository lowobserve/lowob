# One Workflow, End to End: Redesigning Work Around Agents

Source: https://lowob.com/research/ai-transformation/02-one-workflow/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-09
Updated: 2026-12-23
Function: Strategy

> Summary: Chapter 2 of lowob's AI Transformation series: mapping invoice disputes step by step, deciding where agents act and people approve, and measuring it.

**In short:** The unit of AI transformation is the workflow, from request to result. Map every step, then decide for each one whether an agent does it, an agent drafts and a person approves, or a person does it. Calloway & Finch, a composite company, redesigned invoice disputes this way and cut average resolution from 11 days to 4, with a person still approving every refund. The steps that disappeared were handoffs, and the judgment stayed.

*[AI Transformation](https://lowob.com/research/ai-transformation/) · Chapter 2 of 5*

Lena Marsh ran payments operations at Calloway & Finch, and she chose the workflow nobody else wanted, which was invoice disputes. A merchant says a fee was wrong, and someone has to find the transaction, check the contract, check whether the fee schedule changed, decide, refund or explain, and record why. It took eleven days on average, and merchants said so in every renewal conversation.

*Calloway & Finch is a composite company built for this series. Its people, numbers and decisions are illustrative. Every figure about a real company or survey is cited.*

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Microsoft's 2026 Work Trend Index frames the leader's main task as redesigning the operating model around human and agent collaboration | Jun 2026 | [Microsoft News](https://news.microsoft.com/source/asia/?p=106158) |
| Firms combining a clear AI strategy with real daily use generate five times the AI value of firms that don't prioritize both | Sep 2026 | [BCG](https://www.bcg.com/publications/2026/the-formula-for-agentic-ai-value) |
| Gartner advises pursuing agentic AI only where it delivers clear value or ROI | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |

## Why this workflow

Lena had three reasons, and they're the same three that make any workflow a good first choice.

- **Volume.** About 900 disputes a month is enough for small gains to add up.
- **Clear rules, mostly.** The contract and fee schedule decide most cases, and judgment matters at the edges.
- **A cost you can see.** It showed up in analyst hours, refund leakage and merchants who cited disputes when they churned.

She ruled out two tempting alternatives. Sales prospecting had more excitement around it but no agreed measure, and month-end close had a clear measure but touched the auditors, which made it a poor place to learn.

## Mapping every step

Lena's team spent two days with sticky notes and the ticket history, and found that the dispute workflow had fourteen steps and five handoffs between teams. Most of the eleven days were waiting, whether for someone in billing to pull the transaction, someone in account management to find the contract, or a manager to approve.

For each step they asked one question: who should do this? There were four possible answers.

1. **Agent does it.** Routine and reversible: pull the transaction, find the contract, compare the fee to the schedule.
2. **Agent drafts, person approves.** The decision and the message to the merchant.
3. **Person does it, agent assists.** Negotiations, goodwill credits, anything with a large customer.
4. **Person does it.** Disputes that suggest fraud or a legal issue.

![Calloway & Finch's invoice dispute steps sorted by who does the work after the redesign: 5 done by the agent, 3 drafted by the agent and approved by a person, 2 done by a person with the agent assisting, and 1 done by a person alone. Illustrative.](https://lowob.com/assets/research/at/at-02-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Calloway & Finch, a composite company. Figures are illustrative.*

Three of the original fourteen steps vanished entirely, which left eleven. They existed only to move information between teams, like forwarding a ticket, asking for a contract or chasing an approval. When the agent could read the billing system and the contract store directly, there wasn't any reason for those handoffs to exist.

## The pilot

They ran the redesign for six weeks on disputes under $5,000, with an analyst approving every decision the agent drafted. Every action was logged, and on Fridays they reviewed every disagreement between agent and analyst.

The first two weeks were humbling, with an agent that was fast and often wrong in a specific way, which was applying the current fee schedule to old transactions. The schedule had changed twice in 2025, and the old versions lived in a shared drive nobody had told the agent about. It wasn't the agent's fault, and that problem gets its own chapter.

By week six, analysts were overriding about one draft in eight, mostly on goodwill judgments the policy didn't cover. The team kept counting after the pilot, and by week ten it was about one in twelve.

![Invoice disputes before and after the redesign. Average days to resolve fell from 11 to 4, steps from 14 to 11 and handoffs between teams from 5 to 2. Figures are illustrative.](https://lowob.com/assets/research/at/at-02-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Calloway & Finch, a composite company. Figures are illustrative.*

## What changed, and what didn't

Average resolution fell from eleven days to four, and analysts spent their time on the hard cases and on fixing the policy gaps the agent exposed. Merchants noticed.

Who decided didn't change, and every refund still had a person's name on it. Lena was deliberate about that. The redesign took out the waiting and copying and left judgment exactly where it was, and autonomy would come later if the record earned it.

The cost line moved too, though less than the CFO had hoped. The analyst team didn't shrink, but it did stop growing, and neither open role was filled as an analyst job, which is what chapter 4 is about.

## What lowob would do

1. **Pick for volume, rules and a visible cost.** At first, stay away from workflows that have no agreed measure or have auditors in the loop.
2. **Map every step and every handoff.** Use the real ticket history, because the process document only describes the workflow people intended.
3. **Assign each step one of four answers.** Agent does it; agent drafts and a person approves; person does it with help; person does it.
4. **Pilot narrow, with full approval and full logs.** Review every disagreement weekly.
5. **Measure the whole workflow.** Cycle time, cost and error rate, end to end, against a baseline.

> **Choosing the first workflow to redesign?** Talk to Chris directly. **lowob** helps AI, Web3, fintech, gaming and media companies map a workflow, decide where agents act and where people approve, and connect the tools so the handoffs disappear. [Book a free consultation on AI transformation](https://lowob.com/contact/?topic=ai-transformation&source=at-02) or email [chris@lowob.com](mailto:chris@lowob.com).

The [AI readiness scorecard](https://lowob.com/the-read/ai-readiness/) asks ten yes-or-no questions and tells you which level to fix first. [More free tools](https://lowob.com/tools/).

## Common questions

### What makes a good first workflow for AI agents?

High volume, mostly clear rules, a cost you can measure, and an owner willing to change it. Support triage, disputes and sales research are common first choices.

### Should the agent act on its own from day one?

No. Start with a person approving every action and a full log, and give the agent more room only where the record shows it's right.

### How long does a first workflow redesign take?

About 90 days: two weeks to map, two to four to fix the records it depends on, four to six to pilot, and two to measure and decide.

## Sources and notes

- [Microsoft News: 2026 Work Trend Index and Frontier Firms](https://news.microsoft.com/source/asia/?p=106158) (June 2026)
- [BCG: The formula for agentic AI value](https://www.bcg.com/publications/2026/the-formula-for-agentic-ai-value) (September 2026)
- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) (June 2025)
- Calloway & Finch is a composite company. Its people and numbers are illustrative.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). One Workflow, End to End: Redesigning Work Around Agents. **lowob**. Published December 9, 2026, updated December 23, 2026. [https://lowob.com/research/ai-transformation/02-one-workflow/](https://lowob.com/research/ai-transformation/02-one-workflow/)

BibTeX

```
@online{lowob2026aitransformation02onewor,
  author  = {{lowob RESEARCH}},
  title   = {One Workflow, End to End: Redesigning Work Around Agents},
  organization = {lowob},
  date    = {2026-12-09},
  url     = {https://lowob.com/research/ai-transformation/02-one-workflow/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected what happened to the two open analyst roles, so chapters 2 and 4 agree.
- December 23, 2026: Corrected the number of steps left after the redesign and the override rate at week six, so the chapters agree.
- Dec 9, 2026: First published.

## Next move

A good place to start is to pull last month's tickets for one workflow and count the handoffs. Then talk to **lowob**.

[Talk to Chris about your first workflow →](https://lowob.com/contact/?topic=ai-transformation&source=at-02-next) Starts with a free one-hour consultation. [chris@lowob.com](mailto:chris@lowob.com)
