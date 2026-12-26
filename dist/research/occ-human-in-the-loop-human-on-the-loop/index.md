# Human-in-the-Loop vs Human-on-the-Loop at a Bank: The OCC Definitions, the Tiers, and What Real Review Looks Like

Source: https://lowob.com/research/occ-human-in-the-loop-human-on-the-loop/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: How the OCC defines human-in-the-loop and human-on-the-loop, how the two map to its four illustrative tiers, and the evidence that shows a review was real.

In the OCC's November 2026 framework, human-in-the-loop means a person reviews and approves before an output is used or an action runs, and human-on-the-loop means active monitoring with the authority and practical ability to intervene. Its tiers name each one once: **Tier 3 requires in-the-loop review, Tier 2 runs on the loop**.

**IN SHORT:** The tier follows consequence and autonomy, so the on-the-loop use sits higher than the in-the-loop one. Either way the OCC looks for reviewers with the expertise, information and authority to act, a workload they can handle, and logged overrides.

**What this means for 2027:** Examiners may ask how many agents or alerts one reviewer covers and how you know the review happened, and approval clicks alone won't answer that. The framework is a resource for them and sets no supervisory expectations for banks.

This page is research, not legal advice. Check the source text and your counsel before you rely on it.

## Key facts

| Item | OCC framework, November 4, 2026 |
| --- | --- |
| Human-in-the-loop | Review and approval before an output is used or an action is executed |
| Human-on-the-loop | Active monitoring with the authority and practical ability to intervene |
| Lexicon wording (on the loop) | A qualified human oversees, overrides or halts a system operating independently under predefined parameters |
| Where they sit | One component, listed under both the Control and Oversight pillars |
| Calibration | Involvement may scale with consequence, autonomy, reversibility and operating volume |
| Checked | December 9, 2026 |

## How do the two modes map to the OCC tiers?

| Tier | Oversight in the OCC description | What that implies for review |
| --- | --- | --- |
| 1 Critical | Autonomous or partly autonomous; no oversight mode named | Controls carry the load: limits, circuit breakers, kill switch, monitoring |
| 2 High | Human-on-the-loop | A monitor who can step in, with time and information to do it |
| 3 Moderate | Mandatory human-in-the-loop | Approval of each output before it is used |
| 4 Low | Fully human-controlled | The person does the work; the tool assists |

The order can look backwards at first. A use with in-the-loop review sits below one with on-the-loop review, because the tier measures what the system can do and break, and human review is just one of the inputs. The seven tier factors include autonomy level and reversibility, so moving a Tier 3 use to on-the-loop monitoring can move it up a tier. If you make that move, record it as a decision. The factors and the full tier profiles are in [OCC risk tiers](https://lowob.com/research/occ-ai-risk-tiers/).

![Comparison chart: human-in-the-loop acts before output is used, is named in OCC Tier 3, risks bulk approvals, and shows evidence through edits and rejections. Human-on-the-loop acts while the system runs, is named in Tier 2, risks too much to watch, and shows evidence through interventions and halts.](https://lowob.com/research/occ-human-in-the-loop-human-on-the-loop/chart-hitl-hotl.svg)

## What does real review look like?

The OCC lists what examiners may look for, and each point leaves evidence you can keep.

| OCC consideration | Evidence that shows it |
| --- | --- |
| Reviewers have the expertise, information and authority to evaluate, reject, modify, pause or halt | Named reviewers, their training, and a screen that shows sources next to the output |
| Review triggers, evidence and procedures are defined so approval is more than a formality | A written review procedure and a record of what the reviewer opened |
| Workload allows credible monitoring; bulk approvals and high volume can cause alert fatigue | Items per reviewer per hour, and time spent per item |
| Reviewer independence where appropriate | Reviewer sits outside the team that built or owns the system |
| Override authority, reasons, patterns and escalations are logged and reviewed | An override log with reasons, reviewed monthly |
| More human involvement after a misfire, hallucination or control breach | A dated record of when oversight was raised and lowered |

Edit and rejection rates help, but read them with care, since a rate near zero can mean a very good system or a reviewer who has stopped looking. Planting a few known errors is a good way to find out which. The essay [An Approval Without Checking Is Only a Signature](https://lowob.com/research/a-reviewer-who-does-not-verify-is-not-a-control/) covers the design, and the general comparison of the two modes, with EU and UK rules, is in [human-in-the-loop vs human-on-the-loop](https://lowob.com/research/human-in-the-loop-vs-human-on-the-loop/).

## Worked example

Illustrative. A bank uses an assistant to summarize documents for credit memos, and an analyst approves each summary, which is the OCC's Tier 3 example. A year later the team wants the assistant to file summaries directly while one analyst samples them. That change raises autonomy and removes per-item approval, so re-run the seven factors before you switch. If it lands in Tier 2, the analyst now needs a sampling plan, a stop button and enough time to use both.

## What lowob would do

Write the oversight mode into each inventory entry, next to the tier. For every in-the-loop use, measure the time each review takes, and for every on-the-loop use, measure how fast someone noticed the last problem. How many systems one person can watch is its own question, covered in [how many agents one reviewer can supervise](https://lowob.com/research/how-many-agents-can-one-reviewer-supervise/). The [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) compares human oversight in the OCC framework, the NIST AI RMF and the EU AI Act, and shows that the fourth framework it covers, SR 26-2, doesn't address it.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=occ-human-in-the-loop-human-on-the-loop)

## Common questions

### How does the OCC define human-in-the-loop?

The OCC defines human-in-the-loop as review and approval before an output is used or an action is executed.

### How does the OCC define human-on-the-loop?

The OCC defines human-on-the-loop as active monitoring with the authority and practical ability to intervene. Its Lexicon describes a qualified human who oversees, overrides or halts a system operating independently under predefined parameters.

### Which OCC tier requires human-in-the-loop review?

Tier 3 Moderate describes decision support with mandatory human-in-the-loop review. Tier 2 High describes human-on-the-loop oversight, and Tier 1 Critical covers autonomous or partly autonomous uses.

### Is human-on-the-loop riskier than human-in-the-loop?

Not by itself. In the OCC tiers the on-the-loop description sits in a higher tier, because tiering follows consequence, reversibility and autonomy. Moving a use from in the loop to on the loop is a reason to re-tier it.

## Sources

- [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC: Super Intelligence Supervisory Framework (document)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [**lowob** RESEARCH: Human-in-the-loop vs human-on-the-loop](https://lowob.com/research/human-in-the-loop-vs-human-on-the-loop/)
- [**lowob** RESEARCH: An Approval Without Checking Is Only a Signature](https://lowob.com/research/a-reviewer-who-does-not-verify-is-not-a-control/)
- [**lowob** RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the description of the AI model risk crosswalk, because SR 26-2 doesn't address human oversight.
- Dec 9, 2026: Published.
