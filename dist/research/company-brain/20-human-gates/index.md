# When must a person approve AI work?

Source: https://lowob.com/research/company-brain/20-human-gates/
Publisher: lowob (https://lowob.com)
Published: 2026-12-02 · Updated: 2026-12-08

> Summary: Human in the loop AI that isn't a rubber stamp: four approval gates, automation bias, edit rates, sample audits and approval logs.

*Updated 8 December 2026 · Next review: June 2027*

The 60-second version

Human in the loop AI means an agent's work stops for a person's approval at set points, and that approval only works if the gate is designed to keep people reading. In the company brain we use four: before anything is sent, before price or scope is set, before a record is corrected or an outcome written, and before customer data is shared or used in a third-party model. Gates are only as good as the attention behind them. People reliably over-trust automated suggestions (automation bias), and a reviewer who approves 99% of drafts may be confirming a good system or rubber-stamping a bad one; the rate alone can't tell you which. So design the gate: show the evidence, make the reviewer's job specific, track edit rates, audit a sample, rotate reviewers, and keep volume low enough that people actually read. Log every approval with who and when. That log is what customers, auditors and, for high-risk uses, regulators will ask for.

**Do this first:** **Confirm the four gates** in your permission table.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| In April 2026, the FDA cited a manufacturer that used AI to create drug specifications and procedures and failed to review them for accuracy | Nov 2026 | [PharmTech](https://www.pharmtech.com/view/drapeaus-ai-deep-dive-qualify-the-reviewer-before-the-ai-goes-live) |
| A study in PNAS Nexus found experts were more likely to accept incorrectly harsh decisions when told they came from an AI system | Jun 2026 | [PsyPost](https://www.psypost.org/teachers-say-they-distrust-ai-but-still-accept-its-harsh-grading-mistakes-study-finds/) |
| "Bias in the Loop," a randomized experiment with 2,784 participants verifying AI-extracted values, was published in the Harvard Data Science Review in 2026 | 2026 | [Taskade, summarizing](https://www.taskade.com/wiki/productivity/automation-bias); [arXiv](https://arxiv.org/abs/2509.08514v1) |
| EU AI Act high-risk obligations, including human oversight, apply to stand-alone systems from 2 December 2027 | May 2026 | [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) |

Chart: **lowob** RESEARCH. [Link to this chart](#figure-1)

## Where must a person approve?

| Gate | What stops | Who approves | Why |
| --- | --- | --- | --- |
| **1. Before sending** | Any message to a customer, prospect, member or the public | The person it will come from | Relationships and reputation; mistakes can't be unsent |
| **2. Before price or scope** | Quotes, discounts, scope changes, commitments to dates | The person accountable for the deal | Money and contractual commitments |
| **3. Before writing to memory** | Record corrections, merges, outcomes, decision records | The record's owner | The record is what everything else trusts ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)) |
| **4. Before sharing data** | Customer data across accounts or into a third-party model | The data owner, per contract | Privacy, contracts and trust |

These come straight from the permission table ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)). Everything else agents may do alone: search, brief, draft, flag, prioritize and route by rules.

## Why do approval gates fail?

The comfortable assumption is that a person checking an agent's work catches its mistakes. The evidence says that's not reliable.

**Automation bias** is the tendency to accept an automated suggestion without checking it properly. That's how attention works, even for careful people. A system that's usually right teaches people to look less closely, and the better the system gets, the worse the bias becomes.

The 2026 evidence:

* A study in PNAS Nexus found experts were more likely to accept incorrectly harsh decisions when they believed those decisions came from an AI system. Human review didn't catch the errors as well as people assumed.
* A large randomized experiment, "Bias in the Loop," tested 2,784 people verifying values an AI had extracted from documents, and found that how review is structured and who reviews both shape how many errors get through.
* Regulators are noticing. In April 2026 the FDA cited a manufacturer that used AI to create product specifications and procedures and failed to review them for accuracy.

As one 2026 governance review put it, a 99% agreement rate may reflect a rubber stamp or a strong model being properly confirmed, and the rate alone can't tell which.

## Designing a gate that works

### 1. Show the evidence alongside the output

A reviewer looking at a polished draft has little to check against. A reviewer looking at the draft next to its sources (the meeting notes, the record fields used, the approved answer it was built from, the signal's link) can verify in seconds. Every draft should arrive with its evidence attached.

### 2. Make the reviewer's job specific

"Approve this?" invites a glance. A short checklist focuses attention:

| For a follow-up email | Check |
| --- | --- |
| Facts | Do names, dates and figures match the notes? |
| Promises | Does it commit to anything not agreed? |
| Tone | Would I say this to this person? |
| Recipient | Right person, right owner? |

Three or four checks. Twenty is too many.

### 3. Keep the volume humane

Reviewers asked to approve hundreds of items a day stop reading. Keep gates where judgment matters and let low-risk work flow ungated. If a queue regularly runs past what a person can genuinely read, reduce the volume (better triage, fewer drafts) rather than speed up the reviewer.

### 4. Track the edit rate

Chart: **lowob** RESEARCH. [Link to this chart](#figure-2)

Record how much each reviewer changes each item. The pattern tells you a lot:

| Edit rate pattern | Likely meaning | Action |
| --- | --- | --- |
| High and steady | The agent isn't good enough yet | Fix examples, definitions or the record |
| Falling over weeks | The agent is improving | Good; keep sampling |
| Near zero, suddenly | Either very good or rubber-stamping | Audit a sample |
| Rising | Drift: data, definitions or model changed | Investigate before the next change ships |

### 5. Audit a sample

Each week, someone other than the usual reviewer checks a small random sample of approved items against the evidence. If they find errors the reviewer missed, the gate isn't working, whatever the approval rate says.

### 6. Seed known errors occasionally

For high-stakes gates, insert an occasional draft with a deliberate, harmless error (a wrong date in a test item) and see whether it's caught. It's the only direct measure of whether reviewers are reading.

### 7. Rotate and rest reviewers

The same person approving the same kind of item all day becomes faster and less careful. Rotate where you can, and don't put gate reviews at the end of a long day.

### 8. Don't measure reviewers on speed

If reviewers are judged on throughput, they'll approve faster and catch less. Measure gates on errors caught in sample audits.

## Logging approvals

Every gate writes a log line:

| Field | Example |
| --- | --- |
| Item | Follow-up email draft, deal #1182 |
| Agent | Follow-up drafter |
| Evidence shown | Meeting notes, CRM record, glossary |
| Reviewer | Account owner |
| Decision | Approved with edits |
| Edit size | Small (one line) |
| Time | 2 Dec 2026, 14:12 |

The log serves three purposes: you can see what happened when something goes wrong; you can measure edit rates and audit samples; and you can answer the questions customers, auditors and regulators now ask. The EU AI Act's human-oversight duties apply to high-risk systems from December 2027; most small-company uses won't be high-risk, but the same questions are arriving through security reviews and contracts. Approval logs plus decision records ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)) are the start of the decision traces they're asking for ([what are decision traces](https://lowob.com/research/what-are-decision-traces/)).

## When can you remove a gate?

Sometimes a gate should go: the work is low-risk, the agent is consistently right, and review is wasting attention that should be spent elsewhere. Remove a gate only when:

1. The scored tasks show the agent meets the bar ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)).
2. Edit rates have been near zero for a sustained period **and** sample audits found no missed errors.
3. The action is reversible and low-stakes (for example, a booking confirmation, not a price).
4. The decision is written down with what would bring the gate back.
5. Sampling continues after removal.

Never remove gates 2 or 4 (price and data sharing) for agents. Remove gate 1 only for narrow, routine message types.

## A worked example

Chart: **lowob** RESEARCH. [Link to this chart](#figure-3)

An illustrative gate at a 20-person agency: follow-up drafts after client meetings.

| Week | Drafts | Approved without edits | Sample audit errors missed | Action |
| --- | --- | --- | --- | --- |
| 1 | 42 | 18% | 0 of 5 | Improve voice examples |
| 3 | 45 | 51% | 0 of 5 | Continue |
| 6 | 47 | 92% | 2 of 5 | Reviewer overloaded; spread reviews, add checklist |
| 8 | 44 | 79% | 0 of 5 | Healthy |

Week 6 is the pattern to watch for: approvals jumped, and the sample audit showed the cause was attention. Quality hadn't changed.

## What changes for consultancies, software, communities and service firms?

| Business | The gate that matters most | Typical reviewer |
| --- | --- | --- |
| **Consultancy or agency** | Before sending to clients and prospects | The relationship owner |
| **B2B software** | Before price, discount or contract terms | Account executive, then sales lead above a threshold |
| **Community-led product or exchange** | Before any public reply about funds, security or incidents | Support lead; comms and compliance for incidents |
| **Fintech or regulated** | Before sharing data or using it in a model | Data owner per contract |
| **Service business** | Before quotes and refunds | Owner |

## Reviewer checklists you can copy

| Gate | Checklist |
| --- | --- |
| **Before sending** | Facts match the evidence; no promise not agreed; right recipient and owner; would I say this? |
| **Before price or scope** | Within approved bands; matches the decision log for similar deals; terms correct; approver named above threshold |
| **Before writing to memory** | Source shown and dated; doesn't overwrite a human-set field without the owner; duplicate check passed |
| **Before sharing data** | Contract allows it; minimum data needed; model or recipient approved for this data class |

Print them, put them next to the approve button, and keep them to four lines each.

## Thresholds and escalation

Not every item needs the same reviewer. Set thresholds:

| Item | Up to threshold | Above threshold |
| --- | --- | --- |
| Discount | Account owner approves up to an agreed percentage | Sales lead or founder |
| Refund or credit | Support lead up to an agreed amount | Finance |
| Public incident statement | Not applicable | Comms plus legal or compliance, always |
| Data sharing | Data owner | Data owner plus whoever signs the contract |

Write thresholds into the permission table ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)) and enforce them in the tool where possible.

## What do human gates depend on, and what do they feed?

Gates are where accountability lives, so they need design. A button isn't enough.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 6: Owners and permissions](https://lowob.com/research/company-brain/06-owners-and-permissions/) | Who owns what |
| Needs | [Chapter 15: The actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/) | Which actions are gated |
| Feeds | [Chapter 13: Capturing reasoning](https://lowob.com/research/company-brain/13-capturing-reasoning/) | Approval logs alongside decision records |
| Feeds | [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) | Scored tasks before removing a gate |
| Feeds | [Chapter 23: Failure modes](https://lowob.com/research/company-brain/23-failure-modes/) | The "something goes out" failure mode |

## How will you know the gates are working?

Chart: **lowob** RESEARCH. [Link to this chart](#figure-4)

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Four gates confirmed; evidence shown with every item; approvals logged | Items arrive without evidence: fix before adding more drafts |
| 60 | Checklists in use; edit rates tracked; weekly sample audit running | Approval rate jumped: audit a sample now |
| 90 | Sample audits finding no missed errors for a month | Missed errors found: reduce volume and rotate reviewers |

## What do people push back on about human gates?

**"Reviewing every draft defeats the point."** Reviewing a good draft with evidence takes seconds. Writing it took minutes. The gate keeps the saving and the accountability.

**"Our reviewers are experienced; they won't rubber-stamp."** 2026 research found experts more likely to accept AI errors. Experience doesn't protect against automation bias; design does.

**"Seeding errors feels like a trick."** Tell reviewers it happens. The point is to measure the gate. Nobody is being caught out.

**"Logging approvals is bureaucracy."** It's one automatic line per item. It's also the answer when a customer asks who approved something.

**"We'll remove gates once the agent is good."** Only by written decision, with scored tasks and sample audits, and never for price or data sharing.

## What should you do in the first two weeks?

Designing the four gates takes about ten working days.

| Day | Do | Output |
| --- | --- | --- |
| 1 | Confirm the four gates in the permission table | Agreed |
| 2 | List what reaches each gate and how many a week | Volumes |
| 3 | Attach evidence to every item | Evidence views |
| 4 | Write a four-line checklist per gate | Checklists |
| 5 | Set thresholds and escalation | Thresholds |
| 6 | Turn on approval logging | Logs |
| 7 | Start tracking edit size | Edit rates |
| 8 | Choose a second reviewer for sample audits | Auditor named |
| 9 | Run the first sample audit | Baseline |
| 10 | Add edit-rate trends to the Friday triage | Weekly review |

## A closer look: the evidence view

What a reviewer should see beside every draft at the sending gate:

| Panel | Contents |
| --- | --- |
| **The draft** | The message, with any changed facts highlighted |
| **Sources** | The meeting notes, record fields or approved answer it used, with links |
| **Flags** | Anything the agent noticed: price mentioned, contact owned by someone else, missing data |
| **History** | The last three messages with this person |
| **Checklist** | The four lines for this gate |

Reviewers with this view verify in seconds. Reviewers with only the draft glance and approve.

## Which approach fits your team?

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Security and governance](https://lowob.com/synapse/stack/#dir-gov), [Observability and evals](https://lowob.com/synapse/stack/#dir-eval) in the **lowob** SYNAPSE directory, and our [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) |
| **With us** | We run it with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch20-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks seven questions and gives you a starting stack by layer.

## More from **lowob** RESEARCH

* [An Approval Without Checking Is Only a Signature](https://lowob.com/research/a-reviewer-who-does-not-verify-is-not-a-control/)
* [Approval rate measures fatigue too](https://lowob.com/research/approval-rate-measures-fatigue-too/)
* [Reviewer minutes per useful decision](https://lowob.com/research/reviewer-minutes-per-useful-decision/)
* [Human in the loop vs human on the loop](https://lowob.com/research/human-in-the-loop-vs-human-on-the-loop/)

## If you already know this:

The approval rate tells you nothing on its own. Show evidence with every item, give reviewers a three- or four-point checklist, keep volume humane, track edit rates, audit a weekly sample with a second person, and for high-stakes gates seed occasional known errors. Log every approval; never remove the price or data-sharing gates for agents.

## What we'd do

1. **Confirm the four gates** in your permission table.
2. **Attach evidence** to every item that reaches a gate.
3. **Write a short checklist** per gate.
4. **Start logging** approvals and edit size.
5. **Run a weekly sample audit** with a second reviewer.
6. **Review edit-rate trends** at the Friday meeting ([Chapter 24](https://lowob.com/research/company-brain/24-running-it/)).

## Worksheet: gate design

| Gate | Items per week | Reviewer | Evidence shown | Checklist | Logged? | Sample audit | Edit rate trend |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Before sending |  |  |  |  |  |  |  |
| Before price or scope |  |  |  |  |  |  |  |
| Before writing to memory |  |  |  |  |  |  |  |
| Before sharing data |  |  |  |  |  |  |  |

## Common questions

**What is human in the loop?**
A design where an AI system's output stops for a person to approve, edit or reject it before it takes effect.

**What is automation bias?**
The tendency to accept automated suggestions without proper checking. It gets stronger as systems become more reliable, which is why gates need design as well as a person present.

**How do we know if reviewers are rubber-stamping?**
Track edit rates, audit a random sample with a second reviewer, and for high-stakes work insert occasional known errors to see whether they're caught.

**Which AI actions always need human approval?**
Sending messages, setting price or scope, writing corrections or outcomes to the record, and sharing customer data or using it in third-party models.

**Do we need to log approvals?**
Yes. Logs show what happened, let you measure the gate, and answer the questions customers, auditors and regulators increasingly ask.

## Next move

Add evidence and a checklist to your busiest gate this week. Then read [Chapter 21: scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/). See **lowob** picks for governance tools in our [run and govern picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/). To design it with us, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch20)Starts with a free one-hour consultation..

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)Starts with a free one-hour consultation.[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 19: Signals from outside](https://lowob.com/research/company-brain/19-outside-signals/) · Next: [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/)

## Sources

* [PharmTech: Qualify the reviewer before the AI goes live (Nov 2026)](https://www.pharmtech.com/view/drapeaus-ai-deep-dive-qualify-the-reviewer-before-the-ai-goes-live)
* [PsyPost: Teachers say they distrust AI but still accept its harsh grading mistakes (Jun 2026)](https://www.psypost.org/teachers-say-they-distrust-ai-but-still-accept-its-harsh-grading-mistakes-study-finds/)
* [Corporate Compliance Insights: Human in the loop, or just another rubber stamp? (Sep 2026)](https://www.corporatecomplianceinsights.com/human-in-loop-just-another-rubber-stamp/)
* [arXiv: Bias in the Loop: How Humans Evaluate AI-Generated Suggestions](https://arxiv.org/abs/2509.08514v1)
* [Taskade: Automation bias (summary of 2026 research)](https://www.taskade.com/wiki/productivity/automation-bias)
* [Gibson Dunn: EU AI Act Omnibus agreement (May 2026)](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Where a person must approve AI work. **lowob** RESEARCH. Published 2 December 2026, updated 2 December 2026. [https://lowob.com/research/company-brain/20-human-gates/](https://lowob.com/research/company-brain/20-human-gates/)

BibTeX

```
@online{lowob202620humangates,
  author  = {{lowob SYNAPSE}},
  title   = {Human gates: where a person must approve, and how to keep it meaningful},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/20-human-gates/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/20-human-gates/#figure-1](https://lowob.com/research/company-brain/20-human-gates/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 2 Dec 2026: First published.

[All Research](https://lowob.com/research/#all)

## Content List

1. [Key facts](#key-facts)
2. [Where must a person approve?](#where-must-a-person-approve)
3. [Why do approval gates fail?](#why-do-approval-gates-fail)
4. [Designing a gate that works](#designing-a-gate-that-works)
5. [Logging approvals](#logging-approvals)
6. [When can you remove a gate?](#when-can-you-remove-a-gate)
7. [A worked example](#a-worked-example)
8. [What changes for consultancies, software, communities and service firms?](#what-changes-for-consultancies-software-communities-and-service-firms)
9. [Reviewer checklists you can copy](#reviewer-checklists-you-can-copy)
10. [Thresholds and escalation](#thresholds-and-escalation)
11. [What do human gates depend on, and what do they feed?](#what-do-human-gates-depend-on-and-what-do-they-feed)
12. [How will you know the gates are working?](#how-will-you-know-the-gates-are-working)
13. [What do people push back on about human gates?](#what-do-people-push-back-on-about-human-gates)
14. [What should you do in the first two weeks?](#what-should-you-do-in-the-first-two-weeks)
15. [A closer look: the evidence view](#a-closer-look-the-evidence-view)
16. [Which approach fits your team?](#which-approach-fits-your-team)
17. [More from lowob RESEARCH](#more-from-lowob-research)
18. [If you already know this:](#if-you-already-know-this)
19. [What we'd do](#what-wed-do)
20. [Worksheet: gate design](#worksheet-gate-design)
21. [Common questions](#common-questions)
22. [Next move](#next-move)
23. [Sources](#sources)
24. [How to cite this](#cite-this-heading)
