# The First AI Agent Should Be Boring

Source: https://lowob.com/research/the-first-ai-agent-should-be-boring/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-20
Updated: 2026-12-23
Function: Revenue

> Summary: Your first sales AI agent should be frequent, checkable and low-risk. Why autonomous outbound is the wrong start, and how to run a pipeline clerk.

Make your first sales agent a pipeline clerk, one that keeps the CRM current, flags stale deals and drafts follow-ups into a queue without ever sending anything itself. It's boring on purpose, because the job comes up often, can be checked quickly, does little damage if it goes wrong and is one people dislike doing. Autonomous outbound, a common request for a first agent, fails two of those four tests outright and only partly passes a third. Measure the clerk for four weeks before you give it anything else.

When a commercial team decides to deploy its first agent, the request is usually ambitious: an AI sales development rep that researches prospects, writes sequences and sends them, or an agent that runs campaigns end to end. These are the most visible jobs, and also the ones where a mistake reaches the outside world before anyone has checked it.

Gartner's mid-2025 forecast was blunt: more than 40% of agentic AI projects will be canceled by the end of 2027, because of escalating costs, unclear business value or inadequate risk controls. Its analysts also observed that many use cases positioned as agentic do not need agents at all. The first agent should be chosen to avoid all three failure modes, which means choosing something unglamorous.

## Four tests for a first job

| Test | Question | Why it matters |
| --- | --- | --- |
| Frequent | Does it happen daily or weekly? | Enough runs to measure within a month |
| Checkable | Can a person verify the output in under a minute? | Errors are caught before they compound |
| Low blast radius | If it is wrong, who notices and what does it cost? | A bad first incident ends the program |
| Disliked | Do people avoid doing it today? | People keep using something that takes a chore off them |

### How the common candidates score

| Candidate first agent | Frequent | Checkable | Low blast radius | Disliked | Verdict |
| --- | --- | --- | --- | --- | --- |
| Autonomous outbound ("AI SDR") | Yes | No: quality shows weeks later | No: reaches prospects directly | Partly | Not first |
| Auto-published social content | Yes | Partly | No: public | Partly | Not first |
| Website chatbot for prospects | Yes | No | No: client-facing | No | Not first |
| Meeting preparation briefs | Yes | Yes | Yes: internal | Yes | Good first |
| Pipeline clerk (CRM hygiene and follow-up drafts) | Yes | Yes | Yes: internal fields and drafts only | Yes | Best first |

Anything that reaches a client directly fails the blast-radius test, and anything whose quality shows weeks later fails the checkable test, so what's left is internal work that someone can review.

## Why the pipeline clerk

The clerk works right where commercial time gets lost. Salesforce's 2026 State of Sales survey of more than 4,000 sales professionals found sellers spend about 40% of their time selling, with junior sellers losing about two hours a week to manual data entry. Sellers using agents expected them to cut prospect research time by about a third and email drafting by a similar share. Validity's 2026 survey of 500 marketers found 62% believed poor CRM data had probably or definitely cost their organization revenue. A clerk takes on the data, the drafting and the follow-up gap at once, without touching a client.

## Specifying the pipeline clerk

A clerk's specification fits on one page, and that's part of the point.

| Element | Specification |
| --- | --- |
| Goal | Keep every open opportunity current, and make sure no follow-up is forgotten |
| Runs | Overnight, for both the clean-up and any follow-up drafts that are due |
| Reads | CRM, email and calendar for the commercial team, plus the [shared definitions](https://lowob.com/research/the-context-layer-followed-through-one-account/) the team has agreed |
| Writes (level 3: act and report) | Source tags from a fixed list; activity dates; "stale" flags on deals with no activity in 30 days |
| Writes (level 1: draft only) | Stage changes suggested for a person to make; follow-up emails placed in each owner's queue |
| Never | Sends email; changes values or close dates; deletes records |
| Reports | A nightly summary to the owner: changes made, drafts queued, exceptions |
| Owner | The head of operations, with each seller approving their own drafts |

On **lowob**'s [autonomy scale](https://lowob.com/research/what-is-an-ai-autonomy-level/), level 1 means draft only and level 3 means act and report, and the split matters here. Low-risk, reversible changes (tags, dates, flags) can run and be reported, but anything that changes the commercial picture or reaches a client stays as a draft.

### A day in the clerk's life

1. Overnight, it reads the day's email and calendar activity for the commercial team and matches it to accounts and opportunities.
2. It updates last-activity dates, tags new opportunities with their source, and flags deals with no activity in 30 days.
3. For each meeting held with no follow-up sent within 48 hours, it drafts a follow-up email and places it in the owner's queue with the meeting notes attached.
4. It suggests stage changes where the evidence is clear (a signed proposal, a lost-deal email) and leaves them for the owner to accept.
5. It sends the owner a summary: what changed, what is waiting, and anything it could not resolve.

## Measuring it for four weeks

Before you give the clerk anything else, measure it. Four weeks is long enough to see a pattern and short enough to keep people's attention.

| Measure | Baseline from the CRM clean-up | What good looks like after four weeks |
| --- | --- | --- |
| Open deals with no activity in 30 days | Counted at clean-up | Down, and every remaining one flagged |
| Meetings without follow-up in 48 hours | Counted from calendar and email | Close to zero |
| Draft acceptance rate | n/a | High, with edits; read alongside the checks below |
| Seller time on CRM updates | Self-reported estimate | Down |
| Errors found on spot-check | n/a | Few, and none reaching a client |

Draft acceptance on its own is a weak measure. The **lowob** piece [Approval rate measures fatigue too](https://lowob.com/research/approval-rate-measures-fatigue-too/) shows how approval rates rise when reviewers tire, so pair it with a weekly spot-check of a random sample of the clerk's changes.

> Choose a first agent whose worst day is an internal annoyance, because a client apology costs too much.

## What comes after the clerk

Once the clerk has four good weeks, the next steps build out the same pattern: meeting preparation briefs, then draft proposals from approved templates, then prioritized account lists for the quarter. Each one moves only one notch up the autonomy dial, on evidence. Autonomous outbound may come eventually, but it shouldn't come first.

Illustrative example: replacing an "AI SDR" pilot

- **Decision:** Decline an autonomous outbound pilot and deploy a pipeline clerk for the commercial team instead.
- **Reason and owner:** The outbound pilot would reach prospects directly with no way to check quality for weeks, while the clerk addresses stale deals and missed follow-ups, which the CRM baseline showed were common. Owned by the head of operations.
- **What changed:** After four weeks, missed follow-ups fall sharply and stale deals are all flagged. Meeting briefs become the second agent.

Illustrative: a made-up mid-size services firm, not a client case.

## What lowob would do

- **Pick for the worst day.** Judge a first agent by what happens when it gets something wrong, and keep those mistakes internal and cheap.
- **Use the four tests.** Frequent, checkable, low blast radius, disliked.
- **Split autonomy by task.** Reversible changes can run and report; anything client-facing stays a draft.
- **Measure for four weeks.** Then move one notch up the dial, on evidence.

### Before the first agent goes live

- Goal, runs, reads, writes and "never" list on one page
- Autonomy level set per task
- Baseline counts from the CRM clean-up
- A weekly random spot-check scheduled
- A named owner and a nightly report

## Common questions

### What should be my first AI agent in sales?

A pipeline clerk: an agent that keeps CRM records current, flags stale deals and drafts follow-up emails into a queue for sellers to approve. It is frequent, checkable, low-risk and addresses work sellers dislike.

### Should we start with an AI SDR for outbound?

Usually not. Autonomous outbound reaches prospects directly and its quality shows only weeks later, so errors are costly and hard to catch. It is better as a later step once simpler agents have a track record.

### How do you measure an AI agent's performance?

Against a baseline taken before launch: stale deals, missed follow-ups, time spent on CRM updates, and errors found in a weekly random spot-check. Approval rates alone can be misleading.

### Why do agentic AI projects fail?

Gartner cites escalating costs, unclear business value and inadequate risk controls. In **lowob**'s view, choosing an ambitious, client-facing first agent makes all three more likely.

## Sources and notes

- Gartner forecast, June 2025, as reported by [Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2025/06/25/over-40-of-agentic-ai-projects-will-be-scrapped-by-2027-gartner-says) and [Martechvibe](https://martechvibe.com/?p=49029).
- [Salesforce, State of Sales 2026](https://www.salesforce.com/news/stories/state-of-sales-report-announcement-2026/), with detail via [Dynamic Business](https://dynamicbusiness.com/topics/news/high-performing-sales-teams-are-1-7x-more-likely-to-use-ai-agents). Vendor-run survey; expected savings.
- Validity, State of CRM Data 2026, as reported by [MarTech](https://martech.org/marketers-know-ai-is-using-bad-data-to-make-decisions/), August 2026. Survey of 500 marketers in five countries, July 2026.
- The four tests, scoring and clerk specification are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The First AI Agent Should Be Boring. **lowob**. Published July 20, 2026, updated December 23, 2026. [https://lowob.com/research/the-first-ai-agent-should-be-boring/](https://lowob.com/research/the-first-ai-agent-should-be-boring/)

BibTeX

```
@online{lowob2026thefirstaiagentshouldbeb,
  author  = {{lowob RESEARCH}},
  title   = {The First AI Agent Should Be Boring},
  organization = {lowob},
  date    = {2026-07-20},
  urldate = {2026-07-20},
  url     = {https://lowob.com/research/the-first-ai-agent-should-be-boring/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected when the clerk drafts follow-ups and the wording of Validity's 62% finding.
- December 23, 2026: Removed claims that had no source about which first agents teams ask for and which fail, and labeled the example as made up.
- Jul 20, 2026: First published.

## Next move

Write your first agent's specification on one page, including the list of things it must never do. If it does not fit on a page, the job is too big for a first agent.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
