# The Record: Why Agents Need a Company That Writes Things Down

Source: https://lowob.com/research/ai-transformation/03-the-record/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-09
Updated: 2026-12-23
Function: Strategy

> Summary: Chapter 3 of lowob's AI Transformation series: an agent applies the wrong fee schedule, and the fix turns out to be the company's written record, with an owner.

**In short:** AI agents often give confident wrong answers because the right one isn't anywhere the agent can read it. It's sitting in an old file, in an exception somebody carries in their head or in a decision left in a chat thread. The 2025 MIT NANDA study pointed the same way, naming tools that don't adapt to context or improve over time as the main barrier to getting pilots into production. The fix is a company record that people and agents both read, with a named owner keeping it current, every policy dated and every exception written as a rule.

*[AI Transformation](https://lowob.com/research/ai-transformation/) · Chapter 3 of 5*

In the second week of the pilot the dispute agent didn't refund anything it shouldn't have, because a person approved everything. But it drafted forty-one wrong answers in a row on one merchant category, all with the same calm confidence, by applying the current fee schedule to transactions from early 2025. The old schedule existed, in a spreadsheet in a shared drive named "FINAL v3 use this one."

*Calloway & Finch is a composite company built for this series. Its people, numbers and decisions are illustrative. Every figure about a real company or survey is cited.*

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| MIT NANDA's main explanation for stalled enterprise AI pilots was tools that don't retain feedback, adapt to context or improve over time (52 interviews, 153 survey responses and 300+ public initiatives) | Aug 2025 | [Campus Technology on MIT NANDA](https://campustechnology.com/Articles/2025/08/26/MIT-Report-Most-Organizations-See-No-Business-Return-on-Gen-AI-Investments.aspx) |
| Over 40% of agentic AI projects will be canceled by the end of 2027, Gartner predicts | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| 32% of organizations have passed on buying software because they could build it with agentic coding tools | Aug 2026 | [McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) |

## Where the policy really lived

After the bad week, Lena asked a simple question, which was where the dispute policy actually lived. Her team traced every rule the agent had needed in the pilot back to its source.

About a third was in the official policy document. The rest was scattered across chat threads where a manager had decided an edge case two years ago, old spreadsheets in the shared drive, and rules that three senior analysts carried only in their heads. One of those analysts was about to go on parental leave.

![Where Calloway & Finch's dispute rules actually lived: 34% in the official policy document, 27% in chat threads, 22% in old shared-drive files and 17% only in people's heads. Illustrative.](https://lowob.com/assets/research/at/at-03-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Calloway & Finch, a composite company. Figures are illustrative.*

The analysts had never needed it written down, because they knew it. New hires learned by sitting next to them for three months, and an agent can't sit next to anyone.

## What an agent needs to know

When the team listed what the agent had got wrong, every miss turned out to be one of four kinds of missing record.

1. **Dated policies.** You need to know which version of a rule applied on a given date, which was the fee schedule problem.
2. **Exceptions as rules.** "We always waive this for merchants on the legacy plan" had to become a written rule with a scope and an owner.
3. **Decisions and their reasons.** The record needs to say why a past case was decided a certain way, so similar cases get similar answers.
4. **Who to ask.** It also needs to name the person who decides when the record runs out.

None of this is new, and good operations teams have always kept runbooks. The difference with agents is that the gaps show up immediately, and at volume.

## One record, with an owner

Calloway & Finch made three decisions.

**One place.** Policies, fee schedules, exceptions and decision notes moved into a single store the company controlled, which people could read directly and the agent could read through a connector. The shared drive stayed, but nothing the agent needed lived only there.

**An owner.** Lena's deputy took over the dispute record, with time set aside each week to keep it current, and every rule got an effective date and a named approver.

**A loop.** Every time an analyst overrode the agent, the reason went into a short note, and once a month the owner turned repeated overrides into written rules. The pilot ended at week six, but the team kept counting overrides until week ten, when they were down to 8%. The record got better because every mistake was logged and somebody had the job of fixing the rule behind it.

![Share of the dispute agent's drafts that analysts overrode, by week from the start of the six-week pilot. It fell from 31% in week one to 8% by week ten as missing rules were written into the record. Figures are illustrative.](https://lowob.com/assets/research/at/at-03-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Calloway & Finch, a composite company. Figures are illustrative.*

This is the argument of **lowob**'s [Company Brain series](https://lowob.com/research/company-brain/): a company's knowledge becomes an asset when it lives in one place that people and agents both read, with someone accountable for it. Without that, every agent the company buys inherits the same gaps.

## Own the record, rent the tools

The record also changed how Calloway & Finch thought about software. Once the dispute rules lived in their own store, you could swap out the agent that read them, and if a better tool came along the knowledge would move with the company.

Software is also getting easier to build: in McKinsey's 2026 survey, 32% of organizations had passed on buying at least one product or feature because they could build it with agentic coding tools.

## What lowob would do

1. **Trace every rule back to its source.** Pick one workflow and find where each rule really lives.
2. **Date every policy.** Agents need to know which version applied when.
3. **Write exceptions as rules.** Give each one a scope, an owner and an effective date.
4. **Name an owner with time to do it.** Keeping the record current is a job, with time set aside for it.
5. **Turn overrides into rules monthly.** The agent's mistakes are your best list of gaps.

> **Agents giving confident wrong answers?** Talk to Chris directly. **lowob** helps AI, Web3, fintech, gaming and media companies get their knowledge into one record that people and agents both read, and connect it to the tools they already use. [Book a free consultation on AI transformation](https://lowob.com/contact/?topic=ai-transformation&source=at-03) or email [chris@lowob.com](mailto:chris@lowob.com).

The [AI readiness scorecard](https://lowob.com/the-read/ai-readiness/) asks ten yes-or-no questions and tells you which level to fix first. [More free tools](https://lowob.com/tools/).

## Common questions

### Why do AI agents give confident wrong answers?

It's often because the information they need is missing, out of date or scattered across chat threads and old files, and the agent fills the gap with the most recent or most common answer.

### What is a company record, or company brain?

One store of the company's policies, decisions and exceptions, kept current by named owners and readable by both people and AI tools through connectors.

### Who should own it?

The leader of each workflow owns the record for that workflow, and one person is accountable for keeping it current. A central team can set the format and the tools.

## Sources and notes

- [The Register: MIT NANDA, The GenAI Divide](https://www.theregister.com/software/2025/08/18/generative-ai-does-nothing-for-95-percent-of-companies/1118115) (August 2025)
- [Campus Technology: MIT report on returns from generative AI](https://campustechnology.com/Articles/2025/08/26/MIT-Report-Most-Organizations-See-No-Business-Return-on-Gen-AI-Investments.aspx) (August 2025), checked December 23, 2026
- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) (June 2025)
- [McKinsey: The state of AI in 2026: On the road to ROI](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) (August 2026)
- Calloway & Finch is a composite company. Its people and numbers are illustrative.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Record: Why Agents Need a Company That Writes Things Down. **lowob**. Published December 9, 2026, updated December 23, 2026. [https://lowob.com/research/ai-transformation/03-the-record/](https://lowob.com/research/ai-transformation/03-the-record/)

BibTeX

```
@online{lowob2026aitransformation03therec,
  author  = {{lowob RESEARCH}},
  title   = {The Record: Why Agents Need a Company That Writes Things Down},
  organization = {lowob},
  date    = {2026-12-09},
  url     = {https://lowob.com/research/ai-transformation/03-the-record/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected how the MIT NANDA finding is described, added its sample size, and explained why the override chart runs past the six-week pilot.
- Dec 9, 2026: First published.

## Next move

Pick one workflow and find where its rules really live. What you find is usually the start of the conversation.

[Talk to Chris about your company record →](https://lowob.com/contact/?topic=ai-transformation&source=at-03-next) Starts with a free one-hour consultation. [chris@lowob.com](mailto:chris@lowob.com)
