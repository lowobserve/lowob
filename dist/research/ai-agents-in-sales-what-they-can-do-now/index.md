# AI Agents in Sales: What They Can Do Now, Task by Task

Source: https://lowob.com/research/ai-agents-in-sales-what-they-can-do-now/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-21
Updated: 2026-12-23
Function: Revenue

> Summary: Of 17 sales tasks, AI agents can run three and report back, and ten should stay as drafts. Start with call summaries, stale-deal flags and meeting briefs.

Of the seventeen sales tasks in the **lowob** Agent Task Directory, three can run and report today, three can act with a seller's approval, ten should stay as drafts and one, approving a discount, should never leave a person. Agents are reliable on internal work a seller can check in a minute, like call summaries, stale-deal flags, source tags and meeting briefs. They're weak wherever a task reaches a prospect, commits money or shapes the forecast. So start with that internal work, and move one task up the dial at a time as the evidence comes in.

Autonomy is a dial you can turn up or down. Client-facing work stays at level 2 or below until there is evidence to move it.

A common brief for a first sales agent is to research prospects, write sequences and send them, which pairs a task agents do well (research) with one they do badly (unsupervised contact with buyers). This guide walks through all seventeen sales rows of the [Agent Task Directory](https://lowob.com/research/what-ai-agents-can-do-task-directory/). The ratings are **lowob**'s working framework for 20- to 500-person teams, reviewed quarterly, and they assume the control in the last column is in place. If it isn't, drop the task one level.

## The seventeen sales tasks, rated

| Task | Autonomy | Reliability today | Main risk | Control |
| --- | --- | --- | --- | --- |
| Research an account before a meeting | 1 Draft | High | Stale or wrong facts in the brief | Sources attached; current-or-superseded marking |
| Summarize a sales call and extract next steps | 3 Act and report | High | Missed commitment or misheard figure | Recording consent; owner reviews within 48 hours |
| Draft a follow-up email after a meeting | 1 Draft | High | Wrong figure or tone sent to a client | Queue to account owner; nothing sends |
| Update deal stage from email and calendar evidence | 2 Act with approval | Medium | Forecast distorted by wrong stage | Suggested change accepted by owner |
| Flag stale opportunities | 3 Act and report | High | Noise if definitions are loose | Agreed stale rule (for example 30 days) |
| Tag lead source from a fixed list | 3 Act and report | High | Misattributed channel spend | Fixed list; weekly spot-check |
| Qualify an inbound lead | 2 Act with approval | Medium | Good leads dropped | Owner approves drops; record the reason |
| Prioritize accounts for the quarter | 1 Draft | Medium | Bias toward accounts with more data | Leadership decides; record the reasoning |
| Draft a proposal from approved templates | 1 Draft | Medium | Unapproved claims or terms | Template library; proposal approver |
| Price a proposal | 1 Draft | Low | Margin loss; inconsistent pricing | Pricing rules; finance approval for exceptions |
| Approve a discount | 0 Answer | Low | Commits money without accountability | Human decision with recorded reason |
| Write outbound sequences | 1 Draft | Medium | Spam, brand damage, compliance breach | Approval per sequence; volume caps |
| Send outbound sequences autonomously | 2 Act with approval | Low | Reputational and deliverability damage | Not a first agent; gate and caps required |
| Prepare a win-loss summary | 1 Draft | Medium | Wrong reason recorded as fact | Interview evidence; owner sign-off |
| Draft a mutual action plan | 1 Draft | Medium | Commitments the client never agreed | Shared with the client only after review |
| Answer a security questionnaire | 1 Draft | Medium | Inaccurate security claims | Approved answer library; security owner review |
| Forecast the quarter | 1 Draft | Medium | False confidence | Human forecast call; agent shows evidence |

METR's study of long tasks found that models succeed less often as the human time a task needs goes up. A call summary is short and bounded, with the answer sitting in the transcript, while a forecast is a long chain of judgments, and the reliability column tracks that difference. In Salesforce's [2026 State of Sales survey](https://www.salesforce.com/news/stories/state-of-sales-report-announcement-2026/) of more than 4,000 sellers, reps spent about 40% of the week selling and expected agents to cut research time by 34% and email drafting by 36%. Both of those are level 1 rows in the table, so someone still reads the result, and they're expectations and not measured savings.

## Where each task plugs into the brain

**lowob** treats the brain as a loop, made up of the **store** (CRM, email, calendar, recordings), the **context** layer that wires them with definitions and permissions, the **record** of decisions with reason, owner, status and expected outcome, **reasoning** by models and agents, and **learning** when outcomes are written back. Each task leans on one layer, and if that layer is weak, that's where the task fails.

| Task | Main layer | Start at | Move up when |
| --- | --- | --- | --- |
| Account research | Context | 1 | Stays at 1 |
| Call summary and next steps | Store | 2, then 3 | Four clean weekly spot-checks |
| Follow-up email | Reasoning | 1 | Stays at 1; nothing sends |
| Deal stage update | Record | 1, then 2 | Most suggestions accepted unedited |
| Stale-opportunity flags | Context | 3 | Stale rule agreed first |
| Lead-source tags | Store | 3 | Fixed list agreed first |
| Inbound qualification | Record | 1, then 2 | Every drop has a recorded reason |
| Account prioritization | Reasoning | 1 | Stays at 1 |
| Proposal from templates | Context | 1 | Stays at 1 |
| Proposal pricing | Record | 0, then 1 | Pricing rules written and current |
| Discount approval | Record | 0 | Never |
| Outbound copy | Reasoning | 1 | Stays at 1 |
| Autonomous outbound send | Reasoning | Not started | A quarter of gate logs on drafts |
| Win-loss summary | Learning | 1 | Stays at 1 |
| Mutual action plan | Record | 1 | Stays at 1 |
| Security questionnaire | Context | 1 | Stays at 1, with the answer library approved and dated first |
| Quarterly forecast | Learning | 0, then 1 | Stage definitions stable two quarters |

Once the data is clean and the definitions are written, tasks on the store or context layers (tags, flags, summaries, research) are reliable. Tasks on the record or learning layers (stage, qualification, pricing, win-loss, forecast) depend on reasons people have rarely written down, and an agent can't reconstruct a reason that was never recorded. That's why [The Ten Commercial Decisions Worth Recording](https://lowob.com/research/the-commercial-decisions-worth-recording/) comes before most of these tasks can move up.

## The five tasks that decide the program

Five rows carry the most weight, and they cover the best early win and the common ways a program ends badly.

### Call summaries and next steps

This is the strongest level 3 task in sales, since the transcript is the source and you can check the output against it. The control has two parts. The first is consent. California Penal Code section 632 makes it an offense to record a confidential communication without the consent of all parties, with a fine of up to USD 2,500 per violation for a first offense, possible jail time, or both, and several other jurisdictions have similar all-party rules. Recording consent belongs in the meeting invite and the opening of the call. The second is review within 48 hours, because a misheard figure in a summary becomes a wrong figure in a follow-up.

### Deal stage updates

An agent can read an email that says "we signed", or see a canceled steering meeting, and suggest a stage change, but it shouldn't make the change itself. Stage drives the forecast, so the control is a suggestion the owner accepts, with the evidence attached. Be careful how you read acceptance rates. The lowob piece on [approval rate and fatigue](https://lowob.com/research/approval-rate-measures-fatigue-too/) shows how approval climbs as reviewers tire, so pair it with a weekly random sample.

### Inbound qualification

If a lead gets dropped wrongly and nobody records the drop, you'll never see it. The agent scores and routes at level 2, and every drop needs an owner's approval and a reason from a fixed list. Those reasons calibrate next quarter's qualification rules, which is the learning layer doing its job.

### Pricing and discounts

Pricing is level 1 with Low reliability, and discount approval is level 0. A price stated to a client can bind the firm. In Moffatt v. Air Canada (2024), the British Columbia Civil Resolution Tribunal held the airline responsible for a fare policy its website chatbot misstated, rejecting the argument that the chatbot was a separate entity. So treat anything your software tells a customer as something your company said. An agent can show the pricing rules, past precedent and the margin effect, but a person sets the price, and a named approver signs any exception with a recorded reason. [Nothing Sends Without a Person](https://lowob.com/research/nothing-sends-without-a-person/) sets out the approval gate.

### Autonomous outbound

Sending outbound without review is one of three sales tasks rated Low, along with pricing a proposal and approving a discount. Writing the sequences is level 1, Medium. The constraints come from outside your company. Gmail's sender guidelines require anyone sending more than 5,000 messages a day to Gmail to authenticate with SPF, DKIM and DMARC, offer one-click unsubscribe on marketing mail and keep the spam rate reported in Postmaster Tools below 0.30%, with 0.10% recommended. The FTC states that CAN-SPAM "makes no exception for business-to-business email", that opt-outs must be honored within 10 business days, that a firm cannot contract its liability away to a vendor, and that each violating email can draw a penalty of up to $53,088. An agent sending at volume can breach all of these in an afternoon. So the controls are approval per sequence, hard volume caps and a quarter of gated drafts before any send is automated.

> If an agent drafts a bad email, a seller loses a minute fixing it, but if it sends one, it's your domain's reputation at stake.

## The security and tool-access rule

Sales agents read a lot of untrusted content, like inbound email, attachments and prospects' websites. OWASP's 2025 Top 10 for LLM applications traces excessive agency to excessive functionality, permissions and autonomy. Its mitigations translate directly to sales: give the agent only the tools the task needs and the seller's own permissions (not an administrator's), require human approval for high-impact actions, and log and rate-limit its tool calls. In practice that means a research agent can't write to the CRM, a follow-up agent has no send permission, and no agent both reads inbound mail and sends outbound mail. [What Is Excessive Agency?](https://lowob.com/research/what-is-excessive-agency/) has more.

## Start here: the first three tasks

Gartner expects more than 40% of agentic AI projects to be canceled by the end of 2027, citing rising costs and unclear business value. Your defense is a gain you can measure in the first quarter, on low-risk work.

1. **Summarize sales calls and extract next steps.** Run it at level 2 for four weeks, with the seller confirming, then move to level 3. The baseline is meetings with no logged next step, and the control is consent wording in every invite.
2. **Flag stale opportunities and tag lead source.** These can run at level 3 from the start, once you've agreed the source list and the stale rule (for example, 30 days without activity). Baseline them on open deals with no recent activity, and control them with a nightly report and a weekly spot-check.
3. **Research the account before each meeting.** This stays at level 1. The brief lands in the calendar with sources attached and old facts marked superseded, and the baseline is the preparation time your sellers report.

The flags and tags are part of the pipeline clerk in [The First AI Agent Should Be Boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/), which also drafts follow-ups. Here those drafts come fourth, and proposals and outbound copy wait for a quarter of evidence.

Illustrative example: scoping a sales agent pilot

- **Decision:** For a twelve-seller team, approve call summaries, stale-deal flags and meeting briefs, and turn down a vendor's autonomous outbound proposal.
- **Reason and owner:** The approved tasks are internal and checkable in a minute, while the outbound proposal had no volume caps, no per-sequence approval and send rights on the main domain. The head of sales owns it, and revenue operations runs the spot-checks.
- **What changed:** After four weeks, fewer meetings go without a logged next step and every stale deal is flagged. Outbound copy drafting follows at level 1.

Illustrative: a made-up mid-size B2B services firm, and not a client.

## Moving a task up the dial

**lowob** uses three tests before any move up. The directory control has run for at least four weeks, a weekly random sample shows errors that are few, internal and caught before reaching a client, and the decision the task touches is recorded with a reason, so a later review can see why the agent acted.

In Zapier's September 2026 survey of 513 US managers and executives at companies with 1,000 or more people, only 30% of leaders say their agents complete more than 60% of assigned tasks without human help. For most sales teams, a realistic target for the next year is a few level 3 tasks on the store and context layers, plus a larger set of level 1 drafts that make sellers faster without speaking for them.

## What lowob would do

- **Start where the seller can check in a minute.** Summaries, flags, tags and briefs are where an agent earns trust first.
- **Keep money and prospects behind a person.** Pricing, discounts and sends stay at level 2 or below.
- **Record the reason with the change.** Stage, drop and discount decisions need it.
- **Treat outbound as compliance work.** Before anything else, you're dealing with sender rules and CAN-SPAM.

### Before a sales agent goes live

- Task found in the directory and set at or below its level
- Recording consent wording in every meeting invite
- Agent permissions limited to the task; no send rights on any drafting agent
- Stale rule and lead-source list written and agreed
- Baseline counts taken for missed next steps and stale deals
- Named owner, nightly report and weekly random spot-check

## Common questions

### What can AI agents do in sales today?

They can reliably handle call summaries, stale-opportunity flags, lead-source tags, account research and follow-up drafts. Stage changes and inbound qualification work with a seller approving. Autonomous sending is listed at that level too, but it shouldn't be a first agent. Pricing, discounts and unsupervised outbound stay with a person.

### Can an AI agent send sales emails on its own?

It can, but it shouldn't be your first agent. Autonomous sending is rated Low, and the sender is bound by Gmail's bulk sender rules and by CAN-SPAM, which covers business email.

### Is it legal to have an AI notetaker record sales calls?

It depends on the jurisdiction. California, among others, requires the consent of all parties to record a confidential conversation. Put consent wording in the invite and the call opening, and take legal advice.

### Should an AI agent forecast the sales quarter?

It should pull together the evidence, meaning stage history, activity and slippage. The call stays with a person, because the main risk is false confidence in a number the board relies on.

## Sources and notes

- [Gartner forecast on agentic AI cancellations, as reported by Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2025/06/25/over-40-of-agentic-ai-projects-will-be-scrapped-by-2027-gartner-says), June 25, 2025. Analyst forecast reported second-hand; Gartner's own release is not linked.
- [Salesforce, State of Sales 2026 announcement](https://www.salesforce.com/news/stories/state-of-sales-report-announcement-2026/). Vendor-run survey of 4,050 sales professionals, August to September 2025. The 34% and 36% figures are what sellers expect, with no measured savings behind them.
- [METR, Measuring AI Ability to Complete Long Software Tasks (arXiv:2503.14499)](https://arxiv.org/html/2503.14499v3). Measured on software and research tasks, with no sales work tested; used here for the relationship between task length and success.
- [Federal Trade Commission, CAN-SPAM Act: A Compliance Guide for Business](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business). US law only; the penalty figure is inflation-adjusted and changes annually.
- [Google, Email sender guidelines](https://support.google.com/mail/answer/81126?hl=en). Applies to mail sent to Gmail accounts; other mailbox providers set their own rules.
- [OWASP, LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/). Security guidance for LLM applications; not sales-specific.
- [California Penal Code section 632, via Justia](https://law.justia.com/codes/california/code-pen/part-1/title-15/chapter-1-5/section-632). One state's statute; recording rules vary by jurisdiction and this is not legal advice.
- [Civil Resolution Tribunal of British Columbia, Moffatt v. Air Canada, 2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do). Small-claims tribunal decision in one Canadian province; persuasive elsewhere, though not binding.
- [Zapier, 2026 AI agents survey](https://zapier.com/blog/ai-agents-survey/). Vendor survey of 513 US managers and executives at companies with 1,000 or more employees, September 16 to 21, 2026, self-reported.
- Autonomy levels, reliability ratings, brain-layer mapping and starting levels are **lowob**'s working framework, reviewed quarterly.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). AI Agents in Sales: What They Can Do Now, Task by Task. **lowob**. Published August 21, 2026, updated December 23, 2026. [https://lowob.com/research/ai-agents-in-sales-what-they-can-do-now/](https://lowob.com/research/ai-agents-in-sales-what-they-can-do-now/)

BibTeX

```
@online{lowob2026aiagentsinsaleswhattheyc,
  author  = {{lowob RESEARCH}},
  title   = {AI Agents in Sales: What They Can Do Now, Task by Task},
  organization = {lowob},
  date    = {2026-08-21},
  urldate = {2026-08-21},
  url     = {https://lowob.com/research/ai-agents-in-sales-what-they-can-do-now/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the security questionnaire row, which stays a draft, and how the starting tasks overlap with the pipeline clerk.
- December 23, 2026: Replaced Australian survey figures with Salesforce's overall ones, clarified who Zapier surveyed and when, and added that breaking California's recording law can mean jail as well as a fine.
- Aug 21, 2026: First published.

## Next move

Find each sales agent you run, or are being sold, in the table above. If its control is missing, move it down one level this week and write the control before you move it back.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
