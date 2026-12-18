# One Workflow, End to End: Redesigning Work Around Agents

Source: https://lowob.com/research/ai-transformation/02-one-workflow/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-09
Function: Strategy

> Summary: Chapter 2 of lowob's AI Transformation series: mapping invoice disputes step by step, deciding where agents act and people approve, and measuring it.

<section id="answer">

**In short:** The unit of AI transformation is the workflow, from request to result. Map every step, then decide for each one whether an agent does it, an agent drafts and a person approves, or a person does it. Calloway & Finch redesigned invoice disputes this way and cut average resolution from 11 days to 4, with a person still approving every refund. The steps that disappeared were handoffs; the judgment stayed.

</section>

*[AI Transformation](https://lowob.com/research/ai-transformation/) · Chapter 2 of 5*

Lena Marsh ran payments operations at Calloway & Finch, and she chose the workflow nobody else wanted: invoice disputes. A merchant says a fee was wrong. Someone has to find the transaction, check the contract, check whether the fee schedule changed, decide, refund or explain, and record why. It took eleven days on average, and merchants said so in every renewal conversation.

*Calloway & Finch is a composite company built for this series. Its people, numbers and decisions are illustrative. Every figure about a real company or survey is cited.*

## Key facts

| Fact | As of | Source |
|---|---|---|
| Microsoft's 2026 Work Trend Index frames the leader's main task as redesigning the operating model around human and agent collaboration | May 2026 | [Microsoft](https://news.microsoft.com/source/asia/?p=106158) |
| Firms combining a clear AI strategy with real daily use generate five times the AI value | Sep 2026 | [BCG](https://www.bcg.com/publications/2026/the-formula-for-agentic-ai-value) |
| Gartner advises pursuing agentic AI only where it delivers clear value or ROI | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |

## Why this workflow

Lena had three reasons, and they're the same three that make any workflow a good first choice.

- **Volume.** About 900 disputes a month, enough for small gains to add up.
- **Clear rules, mostly.** The contract and fee schedule decide most cases. Judgment matters at the edges.
- **A cost you can see.** Analyst hours, refund leakage and merchants who cited disputes when they churned.

She ruled out two tempting alternatives. Sales prospecting had more excitement but no agreed measure. Month-end close had a clear measure but touched the auditors, which made it a poor place to learn.

## Mapping every step

Lena's team spent two days with sticky notes and the ticket history. The dispute workflow had fourteen steps and five handoffs between teams. Most of the eleven days were waiting: for someone in billing to pull the transaction, for someone in account management to find the contract, for a manager to approve.

For each step they asked one question: who should do this? There were four possible answers.

1. **Agent does it.** Routine and reversible: pull the transaction, find the contract, compare the fee to the schedule.
2. **Agent drafts, person approves.** The decision and the message to the merchant.
3. **Person does it, agent assists.** Negotiations, goodwill credits, anything with a large customer.
4. **Person does it.** Disputes that suggest fraud or a legal issue.

![Calloway & Finch's invoice dispute steps sorted by who does the work after the redesign: 5 done by the agent, 3 drafted by the agent and approved by a person, 2 done by a person with the agent assisting, and 1 done by a person alone. Illustrative.](https://lowob.com/assets/research/at/at-02-1.svg)

*Chart: **lowob** RESEARCH. Source: Calloway & Finch, a composite company. Figures are illustrative.* [Link to this chart](#figure-1)

Three of the original fourteen steps vanished entirely. They existed only to move information between teams: forwarding a ticket, asking for a contract, chasing an approval. When the agent could read the billing system and the contract store directly, the handoffs had no reason to exist.

## The pilot

They ran the redesign for six weeks on disputes under $5,000, with an analyst approving every decision the agent drafted. Every action was logged. Every disagreement between agent and analyst was reviewed on Fridays.

The first two weeks were humbling. The agent was fast and often wrong in a specific way: it applied the current fee schedule to old transactions. The schedule had changed twice in 2025, and the old versions lived in a shared drive nobody had told the agent about. That problem gets its own chapter, because it wasn't the agent's fault.

By week six, analysts were overriding about one draft in twelve, mostly on goodwill judgments the policy didn't cover.

![Invoice dispute resolution before and after the redesign: average days to resolve fell from 11 to 4, steps from 14 to 9 and handoffs from 5 to 2. Illustrative.](https://lowob.com/assets/research/at/at-02-2.svg)

*Chart: **lowob** RESEARCH. Source: Calloway & Finch, a composite company. Figures are illustrative.* [Link to this chart](#figure-2)

## What changed, and what didn't

Average resolution fell from eleven days to four. Analysts spent their time on the hard cases and on fixing policy gaps the agent exposed. Merchants noticed.

What didn't change was who decided. Every refund still had a person's name on it. Lena was deliberate about that: the redesign removed waiting and copying, and left judgment exactly where it was. Autonomy would come later, if the record earned it.

The cost line moved too, though less than the CFO had hoped. The analyst team didn't shrink. It stopped growing, and the two open roles were redefined, which is the subject of chapter 4.

## What **lowob** would do

1. **Pick for volume, rules and a visible cost.** Avoid workflows with no agreed measure or with auditors in the loop, at first.
2. **Map every step and every handoff.** Use the real ticket history. The process document describes the workflow people intended.
3. **Assign each step one of four answers.** Agent does it; agent drafts and a person approves; person does it with help; person does it.
4. **Pilot narrow, with full approval and full logs.** Review every disagreement weekly.
5. **Measure the whole workflow.** Cycle time, cost and error rate, end to end, against a baseline.

> **Choosing the first workflow to redesign?** Talk to Chris directly. **lowob** helps AI, Web3, fintech, gaming and media companies map a workflow, decide where agents act and where people approve, and connect the tools so the handoffs disappear. [Book a free consultation on AI transformation](https://lowob.com/contact/?topic=ai-transformation&source=at-02) or email [chris@lowob.com](mailto:chris@lowob.com).

The [AI readiness scorecard](https://lowob.com/the-read/ai-readiness/) asks ten yes-or-no questions and tells you which level to fix first. [More free tools](https://lowob.com/tools/).

## Common questions

### What makes a good first workflow for AI agents?

High volume, mostly clear rules, a cost you can measure, and an owner willing to change it. Support triage, disputes and sales research are common first choices.

### Should the agent act on its own from day one?

No. Start with a person approving every action and a full log. Give the agent more room only where the record shows it's right.

### How long does a first workflow redesign take?

About 90 days: two weeks to map, two to four to fix the records it depends on, four to six to pilot, and two to measure and decide.

## Sources and notes

- [Microsoft News: 2026 Work Trend Index and Frontier Firms](https://news.microsoft.com/source/asia/?p=106158) (June 2026)
- [BCG: The formula for agentic AI value](https://www.bcg.com/publications/2026/the-formula-for-agentic-ai-value) (September 2026)
- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) (June 2025)
- Calloway & Finch is a composite company. Its people and numbers are illustrative.

## Changelog

- Dec 9, 2026: First published.

## Related research

- [AI Transformation: What It Actually Means for an Organization in 2027](https://lowob.com/research/ai-transformation/)
- [The Board Slide: When AI Licenses Don't Show Up in the P&L](https://lowob.com/research/ai-transformation/01-the-board-slide/)
- [The Record: Why Agents Need a Company That Writes Things Down](https://lowob.com/research/ai-transformation/03-the-record/)
- [The 2027 Stack Audit: How to Audit Your Tools and Own Your Company's Memory](https://lowob.com/research/the-2027-stack-audit/)

## Next move

Pull last month's tickets for one workflow and count the handoffs. Then talk to **lowob**.

[Talk to Chris about your first workflow →](https://lowob.com/contact/?topic=ai-transformation&source=at-02-next)

[chris@lowob.com](mailto:chris@lowob.com)
