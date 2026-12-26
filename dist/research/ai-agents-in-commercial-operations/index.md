# AI Agents in Commercial Operations: The RevOps Tasks Worth Handing Over

Source: https://lowob.com/research/ai-agents-in-commercial-operations/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-15
Updated: 2026-12-23
Function: Revenue

> Summary: Twelve RevOps tasks rated for how far an AI agent can take them today, the risk, the control, where each sits in the brain, and the first three to hand over.

Commercial operations is where agents can do the most on their own, and it's also where two tasks must never leave a person. In the **lowob** Agent Task Directory, seven of the twelve operations tasks are rated level 3, act and report: record clean-up, enrichment, the pipeline pack, delivery reconciliation, outcome write-back, commission calculation and agent monitoring. Three stay as drafts, while maintaining shared definitions and granting system access stay with a named person. Operations also builds the brain the other agents depend on, so start with the monitoring that keeps every other agent honest.

How an agent connects to your systems: its identity and limits, the information it reads, past decisions, the approval step, and the result written back.

Revenue operations owns the systems the rest of the commercial line runs on, which means the CRM, the price book, the definitions, the reports and, increasingly, the agents. That makes it different from sales or marketing, because a sales agent uses the brain and an operations agent maintains it. Its mistakes are harder for clients to see and do more damage downstream, since a wrong merge or a drifted definition quietly corrupts every report and every other agent that reads the store.

The data is in poor shape to begin with. Validity's State of CRM Data Management 2025, a survey of 602 CRM users and administrators, found 76% say less than half their CRM data is accurate and complete, 37% report losing revenue directly to data quality, and 45% say their CRM data isn't ready for AI. The ratings below are **lowob**'s working framework from the [Agent Task Directory](https://lowob.com/research/what-ai-agents-can-do-task-directory/), which gets reviewed quarterly. If the listed control isn't in place, drop the task one level.

## The twelve operations tasks, rated

| Task | Autonomy | Reliability today | Main risk | Control |
| --- | --- | --- | --- | --- |
| De-duplicate and clean CRM records | 3 Act and report | High | Wrong merge of distinct accounts | Merge rules; reversible changes; nightly report |
| Enrich records with third-party data | 3 Act and report | Medium | Inaccurate or non-consented data | Approved sources; privacy rules |
| Draft quotes from a price book | 1 Draft | Medium | Wrong price becomes a binding offer | Quote reviewer; price book marked current |
| Check contract terms against standard | 1 Draft | Medium | Missed non-standard clause | Legal owner reviews flagged items |
| Prepare the weekly pipeline review pack | 3 Act and report | High | Misleading summary | Links to underlying records |
| Reconcile delivery against what was sold | 3 Act and report | High | Under-delivery missed | Exceptions routed to account owner |
| Record decisions with reasons | 1 Draft | Medium | Reasons invented after the fact | Captured at the moment of approval |
| Write outcomes back to decisions | 3 Act and report | Medium | Wrong outcome linked | Owner confirms at check date |
| Maintain shared definitions | 0 Answer | Low | Definitions drift silently | Named owner per definition |
| Grant or change system access | 0 Answer | Low | Excessive agency; data exposure | Never delegated to an agent |
| Run the commission calculation | 3 Act and report | Medium | Disputes and trust loss | Finance review before payout |
| Monitor agent activity and cost | 3 Act and report | High | Runaway spend or loops | Spend caps; kill switch |

Level 3 here means the agent acts within written rules and reports what it did, and a person reads the report. It doesn't mean unsupervised. In Zapier's September 2026 survey of 513 US managers and executives at large companies, only 30% of leaders say their agents complete more than 60% of assigned tasks without human help. Operations is where **lowob** finds that level easiest to defend, since seven of its twelve tasks are rated level 3, the highest share of any function in the directory.

## Where each task plugs into the brain

The brain is a loop with five parts: the **store** of records, the **context** layer of definitions and permissions (called the wiring elsewhere on this site), the **record** of decisions with reason, owner, status and expected outcome, **reasoning** by models and agents, and **learning** when outcomes are written back. Operations is unusual in that several of its tasks are the loop itself. When you record decisions and write outcomes back, that's the record and learning layers at work.

| Task | Main layer | Start at | Move up when |
| --- | --- | --- | --- |
| De-duplicate and clean records | Store | 2, then 3 | Merge rules tested; pre-merge state kept |
| Third-party enrichment | Store | 2, then 3 | Approved source list and privacy check |
| Quotes from a price book | Context | 1 | Stays at 1 |
| Contract terms check | Context | 1 | Stays at 1 |
| Weekly pipeline pack | Context | 2, then 3 | Two cycles with every figure linked |
| Delivery reconciliation | Store | 2, then 3 | Exception routing tested with owners |
| Decision records | Record | 1 | Stays at 1; owner confirms each entry |
| Outcome write-back | Learning | 1, then 3 | Check dates on every decision |
| Shared definitions | Context | 0 | Never |
| System access | Context | 0 | Never |
| Commission calculation | Record | 1, then 3 | A quarter of shadow runs that match payroll |
| Agent activity and cost monitoring | Reasoning | 3 | From day one |

Treat the "start at" column as a rule of thumb. If a task changes the store, start it at least one level below the directory rating until the change can be undone. If it only reads and reports, it can start at the directory level once its links to source records work.

## The five groups of tasks that decide the program

### De-duplication and enrichment

Record hygiene is the most valuable operations task, and it's also the easiest to get badly wrong. If two companies with similar names, or a parent and its subsidiary, get merged into one account, it can be very hard to separate their histories again. HubSpot's documentation is plain about it: "It's not possible to unmerge records", and the primary record's property values take precedence in a merge. Where your CRM can't reverse a merge, the agent has to make it reversible, so have it stage proposed merges, keep a snapshot of both records and apply only the merges that pass written rules, with a nightly report of every change. Enrichment carries a second risk, since third-party data may be inaccurate or collected without the consent your use requires, so the agent draws only from an approved source list. [What Is CRM Data Hygiene?](https://lowob.com/research/what-is-crm-data-hygiene/) covers the rules to write first.

### Quotes and contract checks

Both of these stay as drafts. A quote is an offer and a stated price can bind the firm, and in Moffatt v. Air Canada (2024) the tribunal held the company responsible for what its chatbot told a customer. So every quote gets a reviewer, and the price book is marked current, with superseded prices kept but flagged. Contract review is one area where models have shown real promise. A 2024 study, "Better Call GPT", reported that advanced models matched or exceeded junior lawyers and outsourced reviewers on identifying legal issues, at a fraction of the time and cost, though it's one study on a defined contract set. The directory keeps the task at level 1 because the costly error is the missed non-standard clause, and a legal owner reviews every flagged item.

### Decision records and outcome write-back

These two tasks are the record and learning layers. When a discount, a stage change or a budget move is approved, an agent can draft the decision record, with the decision, the reason, the owner and the expected outcome. The risk is reasons invented after the fact. In Validity's survey, 37% of CRM users said staff fabricate data to tell leaders what they want to hear, which is why the reason has to be captured at the moment of approval. If you try to reconstruct it at quarter end, you invite invention. Write-back is level 3, so at each decision's check date the agent links the outcome and the owner confirms it. Without check dates there's nothing to write back. [The Ten Commercial Decisions Worth Recording](https://lowob.com/research/the-commercial-decisions-worth-recording/) lists where to start and [What Is Outcome Write-Back?](https://lowob.com/research/what-is-outcome-write-back/) covers the mechanics.

### Commission calculation

Commission is rule-based and checkable, which suits an agent, but getting it wrong is the fastest way to lose a sales team's trust. Run the agent's calculation in shadow alongside your current method for a full quarter, reconcile every difference and keep finance review before any payout. NIST's Generative AI Profile warns of automation bias, "excessive deference to automated systems". A reviewer who has seen a quarter of matching runs is the one most at risk of approving a wrong one, so sample the payouts and don't just read the totals.

### Access, definitions and agent monitoring

Granting access and maintaining definitions are level 0. OWASP's 2025 guidance on excessive agency names excessive functionality, permissions and autonomy as its root causes, and it recommends that agents act in the user's own context with minimal privileges and that downstream systems enforce authorization. The model's judgment shouldn't be the control, and an agent that can change its own permissions has no meaningful limits. Definitions can drift too, with a "qualified opportunity" changing meaning one edit at a time. So each definition has a named owner, and the agent may only answer questions about it.

Monitoring is the opposite case, at level 3 from day one. Anthropic's guidance on building agents notes that autonomy brings "higher costs, and the potential for compounding errors", and recommends stopping conditions such as a maximum number of iterations. In operations that means a spend cap per agent, a loop limit, a log of every tool call and a [kill switch](https://lowob.com/research/what-is-an-ai-kill-switch/) a named person can use without asking.

## Start here: the first three tasks

1. **Monitor agent activity and cost.** This one runs at level 3 and goes live before any other agent. It sends a daily report of runs, tool calls, spend against cap and any loop stopped, and the control is a named owner of the kill switch.
2. **De-duplicate and clean CRM records.** Run it at level 2 for four weeks, where the agent proposes merges and fixes and an operations analyst approves them in batches. Move to level 3 once the merge rules hold and you've tested the pre-merge snapshot. For a baseline, use the duplicate count from the clean-up described in [Your CRM Is the Company's Memory](https://lowob.com/research/company-brain/12-clean-data/).
3. **Prepare the weekly pipeline review pack.** Keep it at level 2 for two cycles, then move to level 3. Every figure links to the underlying records so a reviewer can check any number in one click, and the baseline is the hours you spend building the pack.

Decision records and outcome write-back come next, once people trust the pack. Commission runs in shadow from the second quarter.

Illustrative example: sequencing a RevOps agent rollout

- **Decision:** Deploy agent monitoring and staged de-duplication first, hold off on an enrichment agent until there's an approved source list, and refuse a vendor request for the agent to manage user permissions.
- **Reason and owner:** The CRM couldn't reverse merges, so every merge is staged with a snapshot. The enrichment sources had no consent review, and access changes are never delegated. The head of revenue operations owns it.
- **What changed:** Duplicate counts fall over six weeks with no wrong merge reaching a seller; the pipeline pack moves to level 3 after two clean cycles.

Illustrative: a made-up mid-size B2B software firm, and not a client.

## How to move an operations task up the dial

The tests are the ones in [Part 1](https://lowob.com/research/ai-agents-in-sales-what-they-can-do-now/): four weeks with the control in place, a clean weekly sample and a recorded reason for the decision touched. Operations adds one more, which is that the change can be undone, or is staged so that it can be. Any task that writes to the store without a way back stays at level 2, however accurate it is.

## What lowob would do

- **Make every change reversible first.** Where your CRM can't undo a change, the agent has to stage it and keep a snapshot.
- **Capture reasons at the moment of approval.** Anything reconstructed later is a guess.
- **Never delegate access or definitions.** They set the limits every other agent works within.
- **Monitor agents before you deploy them.** Get spend caps, loop limits and a kill switch in place first.

### Before an operations agent goes live

- Task found in the directory and set at or below its level
- Agent monitoring live, with spend caps and a named kill-switch owner
- Merge rules written; pre-merge snapshots kept and restorable
- Approved source list for any enrichment
- Every report figure linked to its source record
- No agent holds permission to change access or definitions

## Common questions

### What can AI agents do in revenue operations?

They can clean and de-duplicate CRM records, enrich them from approved sources, build the weekly pipeline pack, reconcile delivery against what was sold, write outcomes back to decisions, calculate commission for finance review and monitor other agents.

### Can an AI agent merge duplicate CRM records automatically?

Yes, under written merge rules with a nightly report. Some CRMs cannot reverse a merge, so the agent should stage merges and keep a snapshot of both records first.

### Should an AI agent calculate sales commission?

It can, after a quarter of shadow runs that match your current method. Finance should still review before every payout and sample individual payments as well as totals.

### What should an AI agent never do in operations?

It should never grant or change system access, or change shared definitions. Both set the limits other agents work within.

## Sources and notes

- [Validity, State of CRM Data Management in 2025 (press release)](https://www.prnewswire.com/news-releases/validity-releases-state-of-crm-data-management-in-2025-report-revealing-disconnect-between-data-quality-and-ai-implementation-302499899.html), July 10, 2025. Vendor survey of 602 CRM users; self-reported.
- [HubSpot Knowledge Base, Merge records](https://knowledge.hubspot.com/records/merge-records). Vendor documentation for one CRM; behavior differs across platforms and may change.
- [OWASP, LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/). Security guidance for LLM applications; not operations-specific.
- [Anthropic, Building effective agents](https://anthropic.com/engineering/building-effective-agents), December 19, 2024. Vendor engineering guidance; it describes practice, with no measured outcomes.
- [NIST, AI 600-1: Generative Artificial Intelligence Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf), July 2024. Voluntary US framework; names risks without measuring frequency.
- [Better Call GPT, Comparing Large Language Models Against Lawyers (arXiv:2401.16212)](https://arxiv.org/abs/2401.16212), January 2024. arXiv preprint; a single study on a defined set of contracts.
- [Civil Resolution Tribunal of British Columbia, Moffatt v. Air Canada, 2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do). Provincial small-claims decision; persuasive elsewhere, though not binding.
- [Zapier, 2026 AI agents survey](https://zapier.com/blog/ai-agents-survey/). Vendor survey of 513 US managers and executives at companies with 1,000 or more employees, September 16 to 21, 2026, self-reported.
- Autonomy levels, reliability ratings, brain-layer mapping and starting levels are **lowob**'s working framework, reviewed quarterly.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). AI Agents in Commercial Operations: The RevOps Tasks Worth Handing Over. **lowob**. Published September 15, 2026, updated December 23, 2026. [https://lowob.com/research/ai-agents-in-commercial-operations/](https://lowob.com/research/ai-agents-in-commercial-operations/)

BibTeX

```
@online{lowob2026aiagentsincommercialoper,
  author  = {{lowob RESEARCH}},
  title   = {AI Agents in Commercial Operations: The RevOps Tasks Worth Handing Over},
  organization = {lowob},
  date    = {2026-09-15},
  urldate = {2026-09-15},
  url     = {https://lowob.com/research/ai-agents-in-commercial-operations/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Clarified who Zapier surveyed and when, and said the worked example is made up.
- Sep 15, 2026: First published.

## Next move

List every agent that can write to your CRM and check whether its changes can be undone, and whether it has a spend cap and a named person who can stop it. Fix whatever's missing before you add another agent.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
