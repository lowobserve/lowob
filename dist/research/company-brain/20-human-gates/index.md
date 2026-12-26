# When must a person approve AI work?

Source: https://lowob.com/research/company-brain/20-human-gates/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: Human in the loop AI that isn't a rubber stamp: four approval gates, automation bias, edit rates, sample audits and approval logs.

A small company needs four checkpoints, and here's how to design them so people keep reading instead of clicking yes.

*Updated December 23, 2026 · Next review: June 2027*

The 60-second version

Human in the loop AI means an agent's work stops for a person's approval at set points, and that approval only works if the gate is designed to keep people reading. The company brain uses four, which sit before anything is sent, before price or scope is set, before a record is corrected or an outcome written, and before customer data is shared or used in a third-party model. Gates are only as good as the attention behind them. People tend to over-trust automated suggestions (automation bias), and a reviewer who approves 99% of drafts may be confirming a good system or rubber-stamping a bad one, but the rate alone can't tell you which. So design the gate to show the evidence, make the reviewer's job specific and keep volume low enough that people actually read, and then track edit rates, audit a sample and rotate reviewers. Log every approval with who and when, since that log is what customers, auditors and, for high-risk uses, regulators may ask for.

**Do this first:** **Confirm the four gates** in your permission table.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| In an April 2026 warning letter, the FDA cited a manufacturer that used AI to create drug product specifications, procedures and production records and failed to review them for accuracy | Nov 2026 | [PharmTech](https://www.pharmtech.com/view/drapeaus-ai-deep-dive-qualify-the-reviewer-before-the-ai-goes-live) |
| A study in PNAS Nexus of 1,300+ teachers in Greece found they were less likely to correct an overly harsh grade when it was labeled as AI's. For overly generous grades the label made no significant difference | Jun 2026 | [PsyPost](https://www.psypost.org/teachers-say-they-distrust-ai-but-still-accept-its-harsh-grading-mistakes-study-finds/) |
| "Bias in the Loop," a randomized experiment with 2,784 participants reviewing AI-generated suggestions, was posted in September 2025 and is listed as an April 2026 Harvard Data Science Review paper | Apr 2026 | [arXiv](https://arxiv.org/abs/2509.08514v1); [author's page](https://stepheckman.com/publication/hdsr_2026/) |
| EU AI Act high-risk obligations, including human oversight, apply to stand-alone (Annex III) systems from December 2, 2027, under an amendment in force since July 27, 2026 | Jul 2026 | [White & Case](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) |

![The four human gates in a company brain.](https://lowob.com/assets/research/company-brain/20-human-gates-1.svg)

Chart: **lowob** RESEARCH.

## Where must a person approve?

| Gate | What stops | Who approves | Why |
| --- | --- | --- | --- |
| **1. Before sending** | Any message to a customer, prospect, member or the public | The person it will come from | Relationships and reputation; mistakes can't be unsent |
| **2. Before price or scope** | Quotes, discounts, scope changes, commitments to dates | The person accountable for the deal | Money and contractual commitments |
| **3. Before writing to memory** | Record corrections, merges, outcomes, decision records | The record's owner | The record is what everything else trusts ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)) |
| **4. Before sharing data** | Customer data across accounts or into a third-party model | The data owner, per contract | Privacy, contracts and trust |

These come straight from the permission table ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)). Agents may do most other things alone, which covers searching, briefing, drafting, flagging, prioritizing and routing by rules, though deleting records stays with a person.

## Why do approval gates fail?

It's comfortable to assume that if a person checks an agent's work, they'll catch its mistakes, but the evidence says you can't rely on that.

**Automation bias** is the tendency to accept an automated suggestion without checking it properly. It's how attention works, even for careful people. A system that's usually right teaches people to look less closely, so the bias can get worse as the system gets better.

Here's some recent evidence:

- A [study in PNAS Nexus](https://www.psypost.org/teachers-say-they-distrust-ai-but-still-accept-its-harsh-grading-mistakes-study-finds/) found teachers were less likely to correct an overly harsh grade when they were told it came from AI than when it came from a colleague. With overly generous grades, the label made no significant difference.
- A large experiment, ["Bias in the Loop,"](https://arxiv.org/abs/2509.08514v1) had 2,784 people review suggestions an AI had made. When reviewers had to correct the errors they flagged, they engaged less and accepted more wrong suggestions, and people who were skeptical of AI caught errors more reliably than people who favored automation.
- Regulators are noticing. In an April 2026 warning letter, the FDA cited a manufacturer that used AI to create drug product specifications, procedures and production records and didn't review them for accuracy ([PharmTech](https://www.pharmtech.com/view/drapeaus-ai-deep-dive-qualify-the-reviewer-before-the-ai-goes-live)).

That's also why the approval rate can mislead you. A [September 2026 article in Corporate Compliance Insights](https://www.corporatecomplianceinsights.com/human-in-loop-just-another-rubber-stamp/) points out that reviewers who agree with the AI 99% of the time could be checking a very good model or waving everything through, and you can't tell which from the number.

## Designing a gate that works

### 1. Show the evidence alongside the output

If a reviewer only has a polished draft in front of them, there isn't much to check it against. Put the draft next to its sources (the meeting notes, the record fields used, the approved answer it was built from, the signal's link) and they can verify it quickly. So every draft should arrive with its evidence attached.

### 2. Make the reviewer's job specific

If you just ask "Approve this?", people tend to glance and click, and a short checklist gets them to focus:

| For a follow-up email | Check |
| --- | --- |
| Facts | Do names, dates and figures match the notes? |
| Promises | Does it commit to anything not agreed? |
| Tone | Would I say this to this person? |
| Recipient | Right person, right owner? |

Three or four checks is plenty, and twenty is too many.

### 3. Keep the volume humane

If you ask reviewers to approve hundreds of items a day, they stop reading. [Chapter 25](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/) budgets three minutes a draft, so 200 drafts in a day would be ten hours of checking, and nobody can do that properly. Keep gates where judgment matters and let low-risk work flow through ungated. When a queue regularly runs past what a person can genuinely read, bring the volume down (better triage, fewer drafts) rather than asking the reviewer to speed up.

### 4. Track the edit rate

![Edit-rate patterns, what each means and what to do.](https://lowob.com/assets/research/company-brain/20-human-gates-2.svg)

Chart: **lowob** RESEARCH.

Record how much each reviewer changes each item, because the pattern tells you a lot:

| Edit rate pattern | Likely meaning | Action |
| --- | --- | --- |
| High and steady | The agent isn't good enough yet | Fix examples, definitions or the record |
| Falling over weeks | The agent is improving | Good; keep sampling |
| Near zero, suddenly | Either very good or rubber-stamping | Audit a sample |
| Rising | Drift: data, definitions or model changed | Investigate before the next change ships |

### 5. Audit a sample

Each week, have someone other than the usual reviewer check a small random sample of approved items against the evidence. If they find errors the reviewer missed, the gate isn't working, whatever the approval rate says.

### 6. Seed known errors occasionally

For high-stakes gates, slip in a draft now and then with a deliberate, harmless error (a wrong date in a test item) and see whether it gets caught. It's the most direct way to measure whether reviewers are reading.

### 7. Rotate and rest reviewers

Someone approving the same kind of item all day gets faster and less careful. Rotate people where you can, and don't put gate reviews at the end of a long day.

### 8. Don't measure reviewers on speed

If you judge reviewers on throughput, they're likely to approve faster and catch less, so measure gates on the errors caught in sample audits.

## Logging approvals

Every gate writes a line to the log:

| Field | Example |
| --- | --- |
| Item | Follow-up email draft, deal #1182 |
| Agent | Follow-up drafter |
| Evidence shown | Meeting notes, CRM record, glossary |
| Reviewer | Account owner |
| Decision | Approved with edits |
| Edit size | Small (one line) |
| Time | Dec 2, 2026, 14:12 |

The log lets you see what happened when something goes wrong, measure edit rates and audit samples, and answer questions from customers, auditors and regulators. The EU AI Act's human-oversight duties apply to stand-alone high-risk systems from December 2, 2027, and while most small-company uses won't be high-risk, similar questions can come up in security reviews and contracts. Approval logs plus decision records ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)) are the start of a decision trace ([what are decision traces](https://lowob.com/research/what-are-decision-traces/)).

## When can you remove a gate?

Sometimes a gate should go, when the work is low-risk, the agent is consistently right and review is using up attention that's needed elsewhere. Only remove one when:

1. The scored tasks show the agent is meeting the bar ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)).
2. Edit rates have been near zero for a sustained period **and** sample audits found no missed errors.
3. The action is reversible and low-stakes (for example, a booking confirmation, not a price).
4. You've written down the decision, along with what would bring the gate back.
5. You keep sampling after it's gone.

For agents, never remove gate 2 (price) or gate 4 (data sharing), and only remove gate 1 for narrow, routine message types.

## A worked example

![An illustrative gate where approvals jumped to 92% while sample audits found missed errors.](https://lowob.com/assets/research/company-brain/20-human-gates-3.svg)

Chart: **lowob** RESEARCH.

Picture an illustrative gate at a 20-person agency, where someone reviews follow-up drafts after client meetings.

| Week | Drafts | Approved without edits | Sample audit errors missed | Action |
| --- | --- | --- | --- | --- |
| 1 | 42 | 18% | 0 of 5 | Improve voice examples |
| 3 | 45 | 51% | 0 of 5 | Continue |
| 6 | 47 | 92% | 2 of 5 | Reviewer overloaded; spread reviews, add checklist |
| 8 | 44 | 79% | 0 of 5 | Healthy |

Week 6 is the pattern to watch for. Approvals without edits jumped from 51% to 92%, which could look like the agent getting better, but the audit found missed errors in two of the five drafts it sampled. The reviewer had stopped reading closely, and spreading the work out fixed it by week 8.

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

Put each one next to the approve button, and keep it to four lines at most.

## Thresholds and escalation

Not every item needs the same reviewer, so set thresholds:

| Item | Up to threshold | Above threshold |
| --- | --- | --- |
| Discount | Account owner approves up to an agreed percentage | Sales lead or founder |
| Refund or credit | Support lead up to an agreed amount | Finance |
| Public incident statement | Not applicable | Comms plus legal or compliance, always |
| Data sharing | Data owner | Data owner plus whoever signs the contract |

Write the thresholds into the permission table ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)), and have the tool enforce them where you can.

## What do human gates depend on, and what do they feed?

A gate only works when it's clear who owns what, so it starts from the permission table, and what it logs feeds the decision records and the scored tasks.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 6: Owners and permissions](https://lowob.com/research/company-brain/06-owners-and-permissions/) | Who owns what |
| Needs | [Chapter 15: The actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/) | Which actions are gated |
| Feeds | [Chapter 13: Capturing reasoning](https://lowob.com/research/company-brain/13-capturing-reasoning/) | Approval logs alongside decision records |
| Feeds | [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) | Scored tasks before removing a gate |
| Feeds | [Chapter 23: Failure modes](https://lowob.com/research/company-brain/23-failure-modes/) | The "something goes out" failure mode |

## How will you know the gates are working?

![What good looks like for human gates at 30, 60 and 90 days: Day 30: Four gates confirmed; Day 60: Checklists in use; Day 90: Sample audits finding no missed errors for a month.](https://lowob.com/assets/research/company-brain/20-human-gates-4.svg)

Chart: **lowob** RESEARCH.

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Four gates confirmed; evidence shown with every item; approvals logged | Items arrive without evidence: fix before adding more drafts |
| 60 | Checklists in use; edit rates tracked; weekly sample audit running | Approval rate jumped: audit a sample now |
| 90 | Sample audits finding no missed errors for a month | Missed errors found: reduce volume and rotate reviewers |

## What do people push back on about human gates?

**"Reviewing every draft defeats the point."** Checking a good draft against its evidence should take less time than writing it, and [Chapter 25](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/) budgets three minutes a draft. So with the gate you keep most of the time saved, and the accountability too.

**"Our reviewers are experienced; they won't rubber-stamp."** The 2026 study was of working teachers, who grade for a living, and they still let more harsh grades stand when the label said AI. So don't count on expertise alone, and design the gate with evidence, a checklist and sample audits.

**"Seeding errors feels like a trick."** Tell reviewers that it happens. You're doing it to measure the gate, and nobody is being caught out.

**"Logging approvals is bureaucracy."** It's one automatic line per item, and it's also your answer when a customer asks who approved something.

**"We'll remove gates once the agent is good."** Only do that by written decision, with scored tasks and sample audits behind it, and never for price or data sharing.

## What should you do in the first two weeks?

It takes about ten working days to design the four gates.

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

At the sending gate, this is what a reviewer should see beside every draft:

| Panel | Contents |
| --- | --- |
| **The draft** | The message, with any changed facts highlighted |
| **Sources** | The meeting notes, record fields or approved answer it used, with links |
| **Flags** | Anything the agent noticed: price mentioned, contact owned by someone else, missing data |
| **History** | The last three messages with this person |
| **Checklist** | The four lines for this gate |

With this view a reviewer can verify quickly, but with only the draft they tend to glance and approve.

## Which approach fits your team?

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Security and governance](https://lowob.com/synapse/stack/#dir-gov), [Observability and evals](https://lowob.com/synapse/stack/#dir-eval) in the **lowob** SYNAPSE directory, and the matching [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch20-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks ten questions and gives you a starting stack by layer.

## More from lowob RESEARCH

- [An Approval Without Checking Is Only a Signature](https://lowob.com/research/a-reviewer-who-does-not-verify-is-not-a-control/)
- [Approval rate measures fatigue too](https://lowob.com/research/approval-rate-measures-fatigue-too/)
- [Reviewer minutes per useful decision](https://lowob.com/research/reviewer-minutes-per-useful-decision/)
- [Human in the loop vs human on the loop](https://lowob.com/research/human-in-the-loop-vs-human-on-the-loop/)

## If you already know this:

The approval rate tells you nothing on its own. Show evidence with every item, give reviewers a three- or four-point checklist and keep the volume humane. Then track edit rates, have a second person audit a sample each week, and for high-stakes gates seed the occasional known error. Log every approval, and never remove the price or data-sharing gates for agents.

## What lowob would do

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

**What is automation bias?** It's the tendency to accept automated suggestions without checking them properly. It can get stronger as a system becomes more reliable, which is why a gate needs design as well as a person being there.

**How do we know if reviewers are rubber-stamping?** Track edit rates, have a second reviewer audit a random sample, and for high-stakes work slip in the occasional known error to see whether it's caught.

**Which AI actions always need human approval?**
Sending messages, setting price or scope, writing corrections or outcomes to the record, and sharing customer data or using it in third-party models.

**Do we need to log approvals?** Yes. The logs show what happened, let you measure the gate and help you answer questions from customers, auditors and regulators.

## Next move

Add evidence and a checklist to your busiest gate this week. Then read [Chapter 21: scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/). See **lowob** picks for governance tools in the [run and govern picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/). For help designing it, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch20) and start with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 19: Signals from outside](https://lowob.com/research/company-brain/19-outside-signals/) · Next: [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/)

## Sources

- [PharmTech: Qualify the reviewer before the AI goes live (Nov 2026)](https://www.pharmtech.com/view/drapeaus-ai-deep-dive-qualify-the-reviewer-before-the-ai-goes-live)
- [PsyPost: Teachers say they distrust AI but still accept its harsh grading mistakes (Jun 2026)](https://www.psypost.org/teachers-say-they-distrust-ai-but-still-accept-its-harsh-grading-mistakes-study-finds/)
- [Corporate Compliance Insights: Human in the loop, or just another rubber stamp? (Sep 2026)](https://www.corporatecomplianceinsights.com/human-in-loop-just-another-rubber-stamp/)
- [arXiv: Bias in the Loop: How Humans Evaluate AI-Generated Suggestions](https://arxiv.org/abs/2509.08514v1)
- [Stephanie Eckman: Bias in the Loop, Harvard Data Science Review (April 2026)](https://stepheckman.com/publication/hdsr_2026/)
- [White & Case: EU AI Omnibus enters into force, amending the AI Act (Jul 2026)](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Where a person must approve AI work. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/20-human-gates/](https://lowob.com/research/company-brain/20-human-gates/)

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

## Changelog

- December 23, 2026: Confirmed the journal and month for the Bias in the Loop study, noted that deleting records also stays with a person, and worked out how many drafts one reviewer can realistically check.
- December 23, 2026: Corrected what the teacher study and the FDA letter say, described the Bias in the Loop experiment from the paper itself, and updated the EU AI Act source.
- Dec 2, 2026: First published.
