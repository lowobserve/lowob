# How to Run a Two-Week AI Pilot That Ends in a Real Decision

Source: https://lowob.com/research/two-week-ai-pilot/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Strategy

> Summary: A two-week AI pilot should answer one question with numbers: does this save time or money on one workflow, safely? Day-by-day plan and scorecard.

*Updated December 23, 2026 · Next review: June 2027*

**IN SHORT:** A two-week AI pilot should test one workflow against a baseline you measured first, with a go/no-go rule you wrote down before starting. You spend week one on setup and a small live trial, and week two on real use and measurement. If you can't name the number the pilot is supposed to move, you're not ready to pilot.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| 46.9% of 1,636 technology decision makers reported AI spend over budget in the second half of 2026 | Sep 2026 | [Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/) |
| 37% of companies attribute some EBIT impact to AI, roughly flat year on year | Aug 2026 | [McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) |
| **lowob**'s rule for a pilot is to fix 3 things before day 1: one workflow, a baseline and a written go/no-go rule | Nov 2026 | **lowob** RESEARCH |

*Chart: **lowob** RESEARCH. Source: Futurum; McKinsey; Gartner.*

![Why pilots must end in a decision: Over AI budget 46.9%; Report EBIT impact 37%; Agent projects to be canceled by 2027 40%.](https://lowob.com/assets/research/charts/two-week-ai-pilot-1.svg)

Chart: **lowob** RESEARCH.

## Before day one

Get these down on one page first, and if you can't, the pilot isn't ready.

1. **The workflow:** one, specific. "Drafting first replies to inbound support tickets in billing," not "customer service."
2. **The baseline:** how long it takes now, how often it's wrong, what it costs. Measure a week of real work.
3. **The success number:** for example, "cut median handling time by 30% with error rate no worse than today."
4. **The go/no-go rule:** what result means scale, what means stop, what means one more round.
5. **The guardrails:** what the AI may not do (send without review, touch payments, see certain data).
6. **The people:** one owner, two to five users who do the work daily, and a security contact.

If you already know this, get security involved before day one, because day ten is too late. A pilot that works and then fails security review wastes both weeks, and [the pilot that survives security review](https://lowob.com/research/the-pilot-that-survives-security-review/) goes into that.

## The plan, day by day

| Day | What happens |
| --- | --- |
| 1 | Kickoff with users. Confirm baseline, success number and guardrails. Set up access. |
| 2 | Configure the tool for the one workflow. Load the instructions and reference docs it needs. |
| 3 | Build a test set: 30 to 50 real past cases with known good answers. |
| 4 | Run the test set. Score accuracy. Fix the obvious problems (missing context, unclear instructions). |
| 5 | Live trial with human review on everything. Users log time and every correction. |
| 6 and 7 | Weekend: no changes. |
| 8 | Review week-one logs. Fix the top three failure types. |
| 9 and 10 | Full live use within guardrails. Users log time, corrections and anything that felt risky. |
| 11 | Re-run the test set to confirm fixes didn't break other things. Compile the scorecard. |
| 12 | Decision meeting. Apply the go/no-go rule. |

## What goes on the scorecard?

| Measure | Baseline | Pilot | Change |
| --- | --- | --- | --- |
| Median time per case |  |  |  |
| Error rate (cases needing a substantive fix) |  |  |  |
| Cases the AI couldn't handle (escalated) |  |  |  |
| User rating (1 to 5, would you keep using it?) |  |  |  |
| Cost per case (license plus usage, divided by cases) |  |  |  |
| Risk incidents (any guardrail breach) |  |  |  |

If you save time but the error rate goes up, that doesn't count as a win. A tool the users won't keep using doesn't count either, whatever the numbers say.

Here's an illustrative run through the rule. Say a ticket takes a median of 10 minutes today and 5 in every 50 need a real fix. A 30% cut means the pilot has to come in at 7 minutes or less, with no more than 5 fixes in 50. If it comes back at 6.5 minutes and 4 fixes, and the users want to keep it, that's a go. If it's 7.5 minutes and most of the slow tickets trace to one missing reference doc, run one more round. And if it's 6 minutes with 9 fixes in 50, stop, because the time you saved is going into corrections.

## How do you make the call on day 12?

- **Go:** success number met, error rate no worse, no serious risk incident, users want to keep it. Plan a staged rollout to the rest of the team over 30 to 60 days, with the same measures.
- **Iterate once:** close to the number with a clear, fixable cause. Run one more two-week round. Only one.
- **Stop:** missed by a wide margin, or a serious incident. Write down why. That note saves the next team from repeating it.

Gartner expects many agent projects to be canceled by the end of 2027 for cost, unclear value or weak risk controls. So if you get a clear stop at week two, count it as a good result, since it costs far less than a six-month pilot that stalls. [Why AI agent projects fail](https://lowob.com/research/why-ai-agent-projects-fail/) has more on that.

## What lowob would do

1. **Pick the workflow where a person already checks the work.** That's the safest place to start.
2. **Measure a week of baseline** before buying anything.
3. **Build the test set from real cases.** It becomes your regression test for every future change.
4. **Hold the decision meeting on day 12** even if the results are messy.
5. **Keep the scorecard** for the rollout. If the numbers slip at scale, you'll know.

## Common questions

**How long should an AI pilot be?** Two weeks is enough to test one workflow with real users, if you measured the baseline first. When pilots run longer without a decision date, it's easy for them to drift.

**What should an AI pilot measure?**
Time per task, error rate, escalation rate, user willingness to keep using it, cost per task, and any risk incidents, all compared with a pre-pilot baseline.

**How do you choose a workflow for an AI pilot?** Pick a frequent, well-defined task with clean inputs, where a person already reviews the output. For your first pilot, stay away from workflows that touch money or legal commitments.

**Why do AI pilots fail?** Gartner puts the agent projects it expects to be canceled down to rising costs, unclear business value and weak risk controls. In a two-week pilot, look for the early versions of those, which are a vague goal, no baseline, data the AI needed but couldn't get to, and security brought in late.

**What happens after a successful AI pilot?** You roll it out in stages, and 30 to 60 days is a sensible plan. Keep the same scorecard so you can see whether the results hold at scale.

## Next move

Fill in the one-page "before day one" list for the workflow you're considering. If the baseline line comes up blank, spend next week measuring it.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- [Futurum: 46.9% of enterprises report AI spend over budget](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)
- [McKinsey: The state of AI in 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Run a Two-Week AI Pilot That Ends in a Real Decision. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/two-week-ai-pilot/](https://lowob.com/research/two-week-ai-pilot/)

BibTeX

```
@online{lowob2026twoweekaipilot,
  author  = {{lowob RESEARCH}},
  title   = {How to Run a Two-Week AI Pilot That Ends in a Real Decision},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/two-week-ai-pilot/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/two-week-ai-pilot/#figure-1](https://lowob.com/research/two-week-ai-pilot/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of the go, iterate or stop decision.
- December 23, 2026: Added who was surveyed for the AI budget figure and made the rollout time the same throughout, 30 to 60 days.
- Nov 30, 2026: First published.
- **Next review, Jun 2027.**
