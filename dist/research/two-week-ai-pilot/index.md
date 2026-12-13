---
title: How to Run a Two-Week AI Pilot That Ends in a Real Decision
seoTitle: 'Two-Week AI Pilot: A Day-by-Day Plan and Scorecard'
slug: two-week-ai-pilot
description: 'A two-week AI pilot should answer one question with numbers: does this
  save time or money on one workflow, safely? A day-by-day plan, scorecard and go/no-go
  rules.'
pillar: Strategy
type: how-to
primary_query: two-week ai pilot
gsc_evidence: '''two-week ai pilot'' ranks at 73 with no dedicated page; ''why-ai-agent-projects-fail''
  is one of only five pages with clicks (2 clicks, pos 4.8). Agents cluster: 62 queries,
  200 impressions.'
author: Chris Wells
status: published
dataAsOf: '2026-11-29'
related:
- /research/why-ai-agent-projects-fail/
- /research/the-pilot-that-survives-security-review/
- /research/how-to-evaluate-an-ai-agent/
- /research/ai-budgets-2027/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# How to Run a Two-Week AI Pilot That Ends in a Real Decision

*Updated 29 November 2026 · Next review: June 2027 · By Chris Wells*

**IN SHORT:** A two-week AI pilot should test one workflow, against a baseline you measured first, with a go/no-go rule you wrote down before starting. Week one is setup and a small live trial. Week two is real use and measurement. If you can't name the number the pilot is supposed to move, you're not ready to pilot.

## Key facts

| Fact | As of | Source |
|---|---|---|
| Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| 46.9% of enterprises ran over their planned AI budget in H2 2026 | 2026 | [Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/) |
| 37% of companies attribute some EBIT impact to AI, roughly flat year on year | Aug 2026 | [McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) |
| A pilot needs 3 things fixed before day 1: one workflow, a baseline, a written go/no-go rule | Nov 2026 | **lowob** RESEARCH |

![Why pilots must end in a decision: Over AI budget 46.9%; Report EBIT impact 37%; Agent projects to be canceled by 2027 40%.](/assets/research/charts/two-week-ai-pilot-1.svg)
*Chart: **lowob** RESEARCH. Source: Futurum; McKinsey; Gartner.*

## Before day one

Write these on one page. If you can't, the pilot isn't ready.

1. **The workflow:** one, specific. "Drafting first replies to inbound support tickets in billing," not "customer service."
2. **The baseline:** how long it takes now, how often it's wrong, what it costs. Measure a week of real work.
3. **The success number:** for example, "cut median handling time by 30% with error rate no worse than today."
4. **The go/no-go rule:** what result means scale, what means stop, what means one more round.
5. **The guardrails:** what the AI may not do (send without review, touch payments, see certain data).
6. **The people:** one owner, two to five users who do the work daily, and a security contact.

If you already know this: get security involved before day one, not on day ten. A pilot that works and then fails security review wastes both weeks. See [the pilot that survives security review](/research/the-pilot-that-survives-security-review/).

## The plan, day by day

| Day | What happens |
|---|---|
| 1 | Kickoff with users. Confirm baseline, success number and guardrails. Set up access. |
| 2 | Configure the tool for the one workflow. Load the instructions and reference docs it needs. |
| 3 | Build a test set: 30 to 50 real past cases with known good answers. |
| 4 | Run the test set. Score accuracy. Fix the obvious problems (missing context, unclear instructions). |
| 5 | Live trial with human review on everything. Users log time and every correction. |
| 6 and 7 | Weekend: no changes. |
| 8 | Review week-one logs. Fix the top three failure types. |
| 9 to 11 | Full live use within guardrails. Users log time, corrections and anything that felt risky. |
| 12 | Re-run the test set to confirm fixes didn't break other things. |
| 13 | Compile the scorecard. |
| 14 | Decision meeting. Apply the go/no-go rule. |

## What goes on the scorecard?

| Measure | Baseline | Pilot | Change |
|---|---|---|---|
| Median time per case | | | |
| Error rate (cases needing a substantive fix) | | | |
| Cases the AI couldn't handle (escalated) | | | |
| User rating (1 to 5, would you keep using it?) | | | |
| Cost per case (license + usage ÷ cases) | | | |
| Risk incidents (any guardrail breach) | | | |

Saving time while raising the error rate doesn't count as a win. Neither does a tool the users won't keep using, whatever the numbers say.

## How do you make the call on day 14?

- **Go:** success number met, error rate no worse, no serious risk incident, users want to keep it. Plan a 60-day rollout to the rest of the team, with the same measures.
- **Iterate once:** close to the number with a clear, fixable cause. Run one more two-week round. Only one.
- **Stop:** missed by a wide margin, or a serious incident. Write down why. That note saves the next team from repeating it.

Gartner expects many agent projects to be canceled by the end of 2027 for cost, unclear value or weak risk controls. So we'd count a clear stop at week two as a good result. It costs far less than a six-month pilot that stalls. See [why AI agent projects fail](/research/why-ai-agent-projects-fail/).

## What we'd do

1. **Pick the workflow where a person already checks the work.** It's the safest place to start.
2. **Measure a week of baseline** before buying anything.
3. **Build the test set from real cases.** It becomes your regression test for every future change.
4. **Hold the decision meeting on day 14** even if the results are messy.
5. **Keep the scorecard** for the rollout. If the numbers slip at scale, you'll know.

## Common questions

**How long should an AI pilot be?**
Two weeks is enough to test one workflow with real users, if you measured the baseline first. Longer pilots often drift without a decision.

**What should an AI pilot measure?**
Time per task, error rate, escalation rate, user willingness to keep using it, cost per task, and any risk incidents, all compared with a pre-pilot baseline.

**How do you choose a workflow for an AI pilot?**
Pick a frequent, well-defined task with clean inputs, where a person already reviews the output. Avoid workflows that touch money or legal commitments for the first pilot.

**Why do AI pilots fail?**
Usually because the goal was vague, there was no baseline, the data the AI needed wasn't available, or security wasn't involved early.

**What happens after a successful AI pilot?**
A staged rollout, usually 30 to 60 days, keeping the same scorecard so you can see whether results hold at scale.

## Next move

Fill in the one-page "before day one" list for the workflow you're considering. If the baseline line is blank, spend next week measuring it.

## Changelog

- **29 Nov 2026:** First published.
- **Next review, Jun 2027.**

## Sources

- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- [Futurum: 46.9% of enterprises report AI spend over budget](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)
- [McKinsey: The state of AI in 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)
