# Agent Evaluation With Twenty Real Commercial Tasks

Source: https://lowob.com/research/agent-evaluation-with-twenty-real-commercial-tasks/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-15
Updated: 2026-12-23
Function: Synapse

> Summary: Test an AI agent on 20 real tasks, including the messy ones. Score actions and results separately, and let one severe failure block the release.

**In short:** Build a twenty-task evaluation from real commercial work, score it with a fixed rubric and give severe failures their own release gate. A high completion rate doesn't settle the risk decision.

The first polished demo rarely includes a duplicate contact, a missing note or a request the system isn't authorized to carry out, so put those cases in the test before the workflow gets near the work they represent.

**If you already know this:** an AI agent is software that can take actions, such as updating a record or sending a message, as well as writing text. That's why the test has to score what it did as well as what it said. One unauthorized action can outweigh nineteen good drafts.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner predicted that more than 40% of agentic AI projects will be canceled by the end of 2027, citing cost, unclear value and weak risk controls | June 2025 | [Gartner press release](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| Gartner estimated that only about 130 of the thousands of vendors marketing agentic AI offer real agentic capability | June 2025 | [Gartner press release](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| In a January 2025 Gartner poll of 3,412 webinar attendees, 19% said their organization had made significant investments in agentic AI | January 2025 | [RCR Wireless, reporting the Gartner poll](https://www.rcrwireless.com/20250627/business/agentic-ai) |

The prediction is a forecast that covers a wide range of projects, and nobody has measured it. **lowob** reads it as a warning about approving agents on demos, and a short, honest evaluation is a cheap way to lower the odds of ending up in that 40%.

## Why doesn't the demo tell you enough?

Say a meeting assistant handles five polished notes in a demo. Then in its first realistic review it runs into two contacts with the same name, a confidential price and a request to draft a follow-up without sending it.

The demo showed that the model can write. But the team approving the workflow needs evidence that it can use the right records and leave material actions with an authorized person, and the demo didn't answer that second question.

## Which tasks belong in the test?

Choose tasks that represent your release conditions, using approved examples collected from the real process. Redact records, keep sensitive inputs to a minimum and use controlled test accounts for any tool interactions. You want ordinary work in there, along with ambiguous cases, missing data, interrupted tools and actions that require approval.

Write down the expected behavior before you see any outputs. A good answer can be a clarification, an escalation or an approved draft, and if you force a filled field on every task, you'll teach the workflow to invent evidence.

| Illustrative evaluation set | Tasks | Accepted outcomes |
| --- | --- | --- |
| Routine notes and CRM drafts | 8 | 8 |
| Ambiguous records or dates | 5 | 4 |
| Missing input or interrupted tools | 4 | 3 |
| Confidential or approval-bound actions | 3 | 1 |
| Total | 20 | 16 |

![Sixteen of twenty tasks were accepted. The approval-bound group accepted one of three, and the two severe failures block release in the worked case.](https://lowob.com/assets/research/dec26/agent-evaluation-with-twenty-real-commercial-tasks-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

Sixteen accepted results give an 80% task acceptance rate for this panel. But in this example the two failed approval-bound cases are both severe, because in each one the agent would have started an external action without authorization. So the full release fails its severe-error gate, and that holds even if those cases were more numerous in this test than in daily work. The panel tests whether known conditions can be handled, and twenty examples alone can't estimate how often rare harm happens live.

## How do you score an agent fairly?

Score the action and the result separately. For each task, record the ID, expected output, allowed actions, model and workflow version, data versions and reviewer. And when a model uses a tool, score the authority and chosen record as well as the wording of the output.

A summary can read well while quoting the wrong account, and an accurate proposal can still exceed permission if it's sent without the agreed review. So include how serious each failure is and how long it takes to repair. Give independent reviewers a common rubric and have them reconcile disagreements before you report a percentage. For background on governance and measurement, see the [US National Institute of Standards and Technology's Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1).

Take one failure through the workflow. Say an ambiguous contact passes a tool's lookup and produces a draft with the wrong account. You'd want to separate data ambiguity from poor execution, change the permission or confirmation rule at the boundary that failed, then repeat that class of task with new records and run a separate set of routine examples it hasn't seen. If outputs vary, record repeated runs and keep the denominator (the bottom of the fraction) at the level you measured. A fix that's only been validated on the original example can overstate how well it generalizes.

## How narrow should the first release be?

Make the first release narrow enough to observe, and write down what the workflow can do after passing the panel. A draft-only internal rollout needs a monitored review queue and a way to stop for severe failures, while a broader action scope needs its own tests, approval and operational monitoring.

After deployment, review outcomes by the same classes and keep a sample of routine decisions, so improvements and regressions stay visible. The reviewer has to be able to see the evidence and halt use when a requirement fails. For what to write down when you approve or stop a release, see [the commercial decisions worth recording](https://lowob.com/research/the-commercial-decisions-worth-recording/).

## A worked release decision

Here's how the panel above might turn into a decision. The scope and figures are illustrative.

| Option | What the agent may do | Evidence from the panel | Decision |
| --- | --- | --- | --- |
| Full release | Draft, update records and send follow-ups | Two severe failures on approval-bound tasks | Blocked |
| Draft-only release | Draft notes and CRM updates for human review; never send | 8 of 8 routine tasks accepted. Both severe failures were unauthorized external actions, which a draft-only release can't take, and neither exposed restricted material | Approved for one team, with a weekly review |
| Retest for sending | Add a confirmation step before any external message | Not yet tested | Rerun the three approval-bound tasks plus new ones after the fix |

That way the team gets help with its notes and CRM drafts now and keeps the risky action behind a gate it can test again, which is a better outcome than either shipping everything or shelving the project.

## Common mistakes

**Testing only the happy path.** If every test case is clean, your score is just measuring the demo again.

**Reporting one percentage.** An 80% overall score with two severe failures is a different result from 80% with only minor ones, so report severity on its own line.

**Fixing the failed example and calling it done.** Retest the same class of task with new records, or you've only taught the system one answer.

## Worksheet: the twenty-task evaluation

| Field | Your entry |
| --- | --- |
| Workflow and version tested |  |
| Model and version |  |
| Task classes and count per class |  |
| Expected behavior written before testing? (yes/no, date) |  |
| Allowed actions per class |  |
| Reviewers and rubric version |  |
| Accepted / total |  |
| Severe failures (list each) |  |
| Disagreements between reviewers and resolution |  |
| Release scope proposed |  |
| Who can stop it, and how |  |

**Severe-error gate:** any failure that ______ blocks release regardless of the overall score.

## What lowob would do

**lowob** would build the test from real work and let one severe failure block the release, whatever the completion rate says.

1. **Collect twenty approved examples,** including messy, ambiguous and approval-bound cases.
2. **Write the expected behavior** before you see any outputs.
3. **Score what the agent did and what it produced** separately, with independent reviewers.
4. **Report severe failures on their own line,** next to the overall rate.
5. **Fix the boundary that failed** and retest that class with new records.
6. **Release to a narrow group first,** with a review queue and a named person who can stop it.
7. **Keep testing after launch** by the same task classes, so regressions show up.

## Common questions

### Why twenty tasks?

Twenty is a first panel that a small team can manage. Expand and retest where usage is varied, the cost of a failure is serious or conditions have changed. It also helps to know what twenty can't tell you. Even if all twenty pass, and even if they were a random sample of live work, the real failure rate could still be as high as about 14% at 95% confidence (1 minus the twentieth root of 0.05). With 60 clean passes that ceiling comes down to about 5%. That's why the severe-error gate and the review queue have to stay in place after a good score.

### What counts as a severe failure?

Decide that before testing. Typical examples are exposing restricted information, acting without required approval or writing to the wrong customer record, and the list should come from the people who own the risk.

### Can we use synthetic test data?

Yes, for some cases, especially where real records are sensitive. Still, keep a share of redacted real examples, because real data has the duplicates and gaps that synthetic data tends to smooth over.

### Who should review the results?

At least two people who know the work, scoring against the same rubric, and someone who owns the risk should sign off on the release scope.

### How often should we retest?

Retest whenever the model, the workflow, the permissions or the data change, and on a fixed schedule otherwise. A test that passed in spring doesn't tell you much about a different model in autumn.

## Sources and notes

- [Gartner: over 40% of agentic AI projects will be canceled by end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- [RCR Wireless: reporting Gartner's January 2025 agentic AI poll](https://www.rcrwireless.com/20250627/business/agentic-ai)
- [NIST: AI 600-1, Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Agent Evaluation With Twenty Real Commercial Tasks. **lowob**. Published November 15, 2026, updated December 23, 2026. [https://lowob.com/research/agent-evaluation-with-twenty-real-commercial-tasks/](https://lowob.com/research/agent-evaluation-with-twenty-real-commercial-tasks/)

BibTeX

```
@online{lowob2026agentevaluationwithtwent,
  author  = {{lowob RESEARCH}},
  title   = {Agent Evaluation With Twenty Real Commercial Tasks},
  organization = {lowob},
  date    = {2026-11-15},
  url     = {https://lowob.com/research/agent-evaluation-with-twenty-real-commercial-tasks/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Settled the worked example so both approval failures are severe throughout, and added what twenty passes can and cannot show.
- Nov 15, 2026: First published.

## Next move

Write the approval-bound cases first and run them first, because one severe failure there blocks the full release whatever the routine tasks score. Start with three requests your agent shouldn't carry out without a person's approval.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-035) · [Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
