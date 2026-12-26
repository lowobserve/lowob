# What AI Agents Can Do: A Task Directory for Commercial Teams

Source: https://lowob.com/research/what-ai-agents-can-do-task-directory/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-16
Updated: 2026-12-23
Function: Revenue

> Summary: Of 60 commercial tasks, lowob rates 21 ready for an AI agent to do and report on, 29 as draft only and none to run alone. Risks and controls for each.

Of the sixty commercial tasks in this directory, AI agents can do 21 and report back afterward, as long as the control is in place. Another 7 need a person to approve each action, 29 should stop at a draft, 3 should stay with a person, and none is ready for an agent to do alone. Each row gives the highest sensible autonomy level on **lowob**'s five-step scale, a plain reliability rating, the main risk and the control. Use it to choose first agents, to challenge vendor claims, and to decide where a person must stay in the loop. The ratings are the **lowob** working view for mid-size commercial teams in late 2026, and they'll move as capability improves.

Autonomy is a dial you can turn up or down. Client-facing work stays at level 2 or below until there is evidence to move it.

## How to read the directory

The directory is the reference table. If you want to go one function at a time, the [Agents at Work](https://lowob.com/research/ai-agents-in-sales-what-they-can-do-now/) series does that, with a start-here sequence for each: [sales](https://lowob.com/research/ai-agents-in-sales-what-they-can-do-now/), [marketing](https://lowob.com/research/ai-agents-in-marketing-what-they-can-do-now/), [commercial operations](https://lowob.com/research/ai-agents-in-commercial-operations/), [partners and distribution](https://lowob.com/research/ai-agents-in-partners-and-distribution/) and [customer success](https://lowob.com/research/ai-agents-in-customer-success-and-account-management/). [What AI Agents Still Cannot Do](https://lowob.com/research/what-ai-agents-still-cannot-do/) covers the limits across all sixty tasks.

**Autonomy level** is the highest level **lowob** would set for a mid-size firm today: 0 answer, 1 draft, 2 act with approval, 3 act and report, 4 act alone. See [What Is an AI Agent?](https://lowob.com/research/what-is-an-ai-agent/) for the full scale.

**Reliability today** is the **lowob** rating of how often current tools complete the task to a standard a reviewer would accept without major edits, marked High, Medium or Low. It reflects the evidence that agents handle checkable, internal work far better than open-ended or client-facing work. METR's measurements show success rates falling sharply as tasks get longer, and Salesforce's 2026 State of Sales survey found that the time sellers expect agents to save sits in research and drafting.

**Main risk** is what goes wrong when the task fails, and **Control** is the minimum guardrail. For the security controls the reference is OWASP's 2025 Top 10 for LLM applications, which means you limit tool scope and permissions, require approval for high-risk actions, and log every tool call.

## Sales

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

## Marketing

| Task | Autonomy | Reliability today | Main risk | Control |
| --- | --- | --- | --- | --- |
| Monitor competitors and market news | 3 Act and report | High | Missing a material change | Named sources; weekly human read |
| Turn an interview into draft posts | 1 Draft | High | Claims the company cannot support | Claims checked by a subject owner |
| Publish social posts | 1 Draft | Medium | Public error; regulatory breach in finance or crypto | Nothing publishes without a person |
| Draft campaign variants for testing | 1 Draft | High | Off-brand or unapproved claims | Brand and claims rules in context |
| Reallocate campaign budget | 1 Draft | Low | Spend moved on weak evidence | Budget holder approves; record expected outcome |
| Build audience segments from CRM data | 2 Act with approval | Medium | Consent or privacy breach | Consent fields respected; privacy review |
| Write SEO and answer-engine content briefs | 1 Draft | High | Thin or duplicative content | Editorial owner; check existing pages first |
| Draft long-form research | 1 Draft | Medium | Invented sources or statistics | Every figure opened and cited by a person |
| Score leads | 3 Act and report | Medium | Scores that encode old bias | Quarterly calibration against outcomes |
| Produce a monthly marketing report | 3 Act and report | High | Activity reported as impact | Report against agreed outcome measures |
| Personalize website content | 2 Act with approval | Medium | Wrong message to the wrong audience | Approved variants only |
| Reply to community questions | 1 Draft | Medium | Wrong or market-moving statements | Named communications owner approves |
| Translate and localize approved content | 2 Act with approval | Medium | Mistranslated claims in regulated markets | Native reviewer for regulated content |

## Partners and distribution

| Task | Autonomy | Reliability today | Main risk | Control |
| --- | --- | --- | --- | --- |
| Research and rank potential partners | 1 Draft | Medium | Partners chosen on surface signals | Human selection; record the reasoning |
| Draft partner outreach | 1 Draft | High | Overpromising terms | Approved terms only |
| Track referrals and attribute partner-sourced deals | 3 Act and report | Medium | Disputes over credit | Agreed attribution rules |
| Prepare partner quarterly reviews | 1 Draft | High | Missing context from the relationship | Partner manager edits |
| Monitor marketplace listings and reviews | 3 Act and report | High | Missed negative signal | Weekly human read |
| Respond to marketplace leads | 1 Draft | Medium | Slow or wrong first response | Queue with response-time alert |
| Draft co-marketing content | 1 Draft | High | Partner brand or claims breach | Both parties approve |
| Detect channel conflict on a deal | 3 Act and report | Medium | Two partners claim the same deal | Rules of engagement written down |
| Prepare partner onboarding and enablement packs | 1 Draft | High | Inconsistent messaging across partners | Approved enablement kit as the only source |

## Customer success and account management

| Task | Autonomy | Reliability today | Main risk | Control |
| --- | --- | --- | --- | --- |
| Prepare a renewal brief from usage and delivery data | 1 Draft | High | Missing a known issue | Account owner review |
| Flag at-risk accounts | 3 Act and report | Medium | False alarms or missed churn | Health score calibrated against outcomes |
| Draft a renewal or expansion proposal | 1 Draft | Medium | Wrong pricing or terms | Proposal approver |
| Summarize support tickets for an account | 3 Act and report | High | Misread sentiment | Linked to source tickets |
| Answer routine customer questions | 2 Act with approval | Medium | Wrong answer stated as fact | Approved knowledge base; escalation path |
| Resolve support cases end to end | 3 Act and report | Medium | Incorrect resolution | Outcome-priced tools allow measurement; sampling |
| Remind advisers of client moments (clienteling) | 3 Act and report | High | Relationship feels automated | Adviser writes every client message |
| Schedule quarterly business reviews | 3 Act and report | High | Clashes and missed stakeholders | Calendar rules |
| Draft a quarterly business review deck | 1 Draft | High | Stale or cherry-picked metrics | Figures pulled from live sources and checked |

## Commercial operations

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

> If the control in the last column is not in place, drop the task one autonomy level.

## What the pattern shows

Three things make a task safe to delegate further, which are that it's internal, you can check it within minutes, and you can reverse it. Call summaries, source tagging, stale-deal flags and record clean-up meet all three, which is why they sit at level 3 with High reliability. Account research is rated High too, but it stays at level 1 because someone should read the brief before the meeting. Three things hold a task back: it reaches a client or the public, it commits money or terms, or it reads untrusted content while holding permissions. Outbound, pricing, discounts, public posts and access changes all fall here.

The evidence on adoption supports this pattern. In Zapier's September 2026 survey of managers and executives at large US companies, only 30% of leaders say their agents complete more than 60% of assigned tasks without human help, and Gartner expects over 40% of agentic projects to be canceled by the end of 2027, citing costs, unclear value and weak risk controls. An earlier **lowob** piece, [The First AI Agent Should Be Boring,](https://lowob.com/research/the-first-ai-agent-should-be-boring/) sets out how to choose the safest tasks in this directory first.

Illustrative example: using the directory to scope a pilot

- **Decision:** Pilot three tasks rated High reliability (account research, call summaries, stale-deal flags) and decline an autonomous outbound pilot rated Low.
- **Reason and owner:** The three tasks are internal, checkable and reversible; outbound reaches prospects directly. Owned by the head of revenue operations.
- **What changed:** The pilot reports weekly against preparation time and stale-deal counts; outbound is revisited after the approval gate has three months of logs.

Illustrative: a made-up mid-size B2B services firm, and not a client.

## What lowob would do

- **Start with the safest rows.** Tasks that are internal, checkable and reversible earn trust first.
- **Read the control column first.** If the control isn't there, go one level lower.
- **Client-facing and money-committing tasks stay at level 2 or below** until there's sustained evidence. The directory has three exceptions at level 3, and each depends on its control. End-to-end support resolution needs sampling, quarterly review scheduling needs calendar rules, and the commission calculation needs a finance review before anyone is paid.
- **Re-rate quarterly.** Capability is moving faster than any static rating.

### Before you assign a task to an agent

- Task found in this directory, or rated the same way
- Autonomy level set at or below the directory level
- The control in the last column in place
- A named owner and a weekly spot-check

## Common questions

### What can AI agents do for a sales team today?

Right now they can reliably handle account research, call summaries, follow-up drafts, CRM hygiene, stale-deal flags and lead-source tagging. With a person approving, add stage updates, qualification and proposal drafts. It isn't wise yet to hand them autonomous outbound, pricing or discount approval.

### Which marketing tasks can AI agents automate?

AI agents can handle monitoring, drafting campaign variants and content briefs, monthly reporting, and lead scoring with calibration. Publishing and budget moves should stay with a person.

### What should an AI agent never do without approval?

An AI agent should never send anything to a client or the public, commit money or terms, or act on untrusted inbound content with broad permissions without approval, and it shouldn't change system access at all. This directory makes two narrow client-facing exceptions, resolving support cases with sampling and scheduling quarterly reviews under calendar rules.

### How often should these ratings change?

Review them quarterly. Agent capability on long tasks has been improving rapidly, but **lowob** expects reliability on client-facing work to improve more slowly than headline benchmarks suggest.

## Sources and notes

- [OWASP Top 10 for LLM Applications 2025](https://www.hackerone.com/blog/owasp-top-10-llms-2025-how-genai-risks-are-evolving), via HackerOne.
- [Salesforce, State of Sales 2026](https://www.salesforce.com/news/stories/state-of-sales-report-announcement-2026/). Vendor-run survey of 4,000+ sales professionals; expected savings.
- [Zapier, 2026 AI agents survey](https://zapier.com/blog/ai-agents-survey/). Vendor survey of 513 US managers and executives at companies with 1,000 or more employees, September 16 to 21, 2026, self-reported.
- Gartner forecast, June 2025, as reported by [Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2025/06/25/over-40-of-agentic-ai-projects-will-be-scrapped-by-2027-gartner-says).
- METR, [Measuring AI Ability to Complete Long Tasks](https://arxiv.org/abs/2503.14499).
- All ratings are **lowob**'s working framework for mid-size commercial teams, reviewed quarterly; they are not a benchmark.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What AI Agents Can Do: A Task Directory for Commercial Teams. **lowob**. Published August 16, 2026, updated December 23, 2026. [https://lowob.com/research/what-ai-agents-can-do-task-directory/](https://lowob.com/research/what-ai-agents-can-do-task-directory/)

BibTeX

```
@online{lowob2026whataiagentscandotaskdir,
  author  = {{lowob RESEARCH}},
  title   = {What AI Agents Can Do: A Task Directory for Commercial Teams},
  organization = {lowob},
  date    = {2026-08-16},
  urldate = {2026-08-16},
  url     = {https://lowob.com/research/what-ai-agents-can-do-task-directory/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a count of how many of the sixty tasks sit at each autonomy level, and corrected the answer on system access to match the table.
- December 23, 2026: Named all three level 3 exceptions, corrected which tasks sit at level 3, and added who Zapier surveyed and when.
- Aug 16, 2026: First published.

## Next move

Take the three agent proposals on your desk and find each task in this directory. If any of them is rated above the level your controls support, scale it back before you sign.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
