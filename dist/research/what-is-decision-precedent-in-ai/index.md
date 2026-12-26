# What Is Decision Precedent in AI?

Source: https://lowob.com/research/what-is-decision-precedent-in-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-14
Updated: 2026-12-08
Function: Strategy

> Summary: Decision precedent in AI means giving a model comparable past decisions, with reason, owner and outcome, before it recommends on a new one.

Decision precedent in AI means giving a model comparable past decisions, each with its reason, owner and outcome, as context when it helps with a new decision. The model's recommendation then reflects how the company has actually decided before and what happened as a result, on top of general rules. In **lowob**'s model this lives in a precedent slot: a reserved part of the agent's context holding three to five comparable past decisions, including at least one that went badly. Precedent comes from the decision record. Without recorded reasons and outcomes, there is nothing useful to retrieve.

The Build Order, end to end.

## What decision precedent means

Commercial decisions are rarely made from rules alone. If a seller asks for a 15% discount on a renewal, they'll be told the policy, and then someone will ask what was done the last time a similar client asked. That second question is about precedent.

You can give an AI system the same material, and it's a different thing from what a model is usually given.

| Context type | What it holds | Commercial example |
| --- | --- | --- |
| Rule | A standing policy | "Discounts above 10% need finance approval" |
| Precedent | A specific past decision with reason, owner and outcome | "Approved 15% on a three-year renewal; reason: competing quote; owner: revenue lead; outcome: renewed, margin held" (illustrative) |
| Memory | What an agent recalls from earlier sessions | "This user prefers short briefs" |
| Example | A sample of the format wanted | A model meeting brief |

The idea has a long history. Aamodt and Plaza's 1994 paper in AI Communications framed case-based reasoning as a cycle of case retrieval, reuse, solution testing and learning. Language models made it cheap, since past decisions can now be retrieved and placed in context as text, where before you needed a hand-built case library.

The evidence that selection matters is also older than agents. Liu and colleagues showed that GPT-3's results depended heavily on which examples it was shown, and that picking examples semantically similar to each new input did better than picking them at random. For a commercial decision, "similar" should mean the same decision class, segment and size, and similar wording is a weak match.

## How the precedent slot works

**lowob**'s precedent slot is a fixed part of an agent's context, filled before it reasons about a decision. Each entry carries the fields of a [decision record](https://lowob.com/research/what-is-a-decision-record/), and [a loop with good context](https://lowob.com/research/a-loop-with-good-context/) covers how to pick comparable cases and test the slot.

| Field | Why the model needs it |
| --- | --- |
| What was decided | The comparison point |
| Reason | So the model can judge whether the same reason applies now |
| Owner | So a person can be asked, and accountability is visible |
| Status | Superseded decisions are excluded or marked as replaced |
| Expected outcome | What the owner thought would happen |
| Actual outcome | What did happen, written back later |

The slot holds three to five entries, including at least one that went badly, because fewer doesn't give the model enough to compare and more adds noise. Anthropic's guidance on context makes the same trade-off in general terms. It says to find the "smallest possible set of high-signal tokens", since recall degrades as context grows. The bad outcome is in there because a model that's only shown successes is likely to recommend repeating them.

The model is asked to say which precedent it relied on and why the current case is like or unlike it, and then a person decides. The new decision gets recorded, and when its outcome arrives it's [written back](https://lowob.com/research/what-is-outcome-write-back/), so that record becomes a future precedent.

## Why it matters for a commercial team

Most firms already make decisions by precedent, but they keep it in people's heads. The investor Ashu Garg's essay on context graphs put the gap well: "Salesforce knows what happened. It doesn't know why." An opportunity record shows the final price, and it won't show that a vice-president approved the deviation on a call, or which earlier deal it was meant to match.

An AI system can't retrieve reasons that nobody recorded. That's why **lowob** starts the record on the commercial line, with [the decisions worth recording](https://lowob.com/research/the-commercial-decisions-worth-recording/), before asking agents to reason over it.

## Common mistakes

- **Successes only.** The model then learns to repeat what was done, and you lose the judgment.
- **Superseded precedents.** A decision made under an old pricing policy should be marked as replaced, never silently reused. See [Supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/).
- **Client detail traveling.** You can pass precedent along as a pattern, such as segment, size and discount, without another client's name or terms.
- **No outcome field.** If you don't record outcomes, what you've got is just history.

## What lowob would do

- **Precedent is past decisions as context.** Each with reason, owner and outcome.
- **Three to five, one bad.** A small, mixed set beats a large or flattering one.
- **Similarity should be structural.** Match on decision class, segment and size, since wording can mislead you.
- **No record, no precedent.** Reasons and outcomes must be written down first.

## Common questions

### What is a precedent slot in an AI agent?

A reserved part of the agent's context holding three to five comparable past decisions, each with its reason, owner and outcome, including at least one that went badly. The term is **lowob**'s.

### How is decision precedent different from few-shot prompting?

Few-shot examples show a model the format or behavior wanted. Precedents are real past decisions with reasons and outcomes, chosen because they resemble the decision at hand.

### Where does an AI agent get precedents from?

From a decision record: a structured log of what was decided, why, by whom, its status, and its expected and actual outcomes.

## Sources and notes

- [Aamodt and Plaza, Case-Based Reasoning: Foundational Issues, Methodological Variations, and System Approaches](https://www.doi.org/10.3233/AIC-1994-7104), *AI Communications* 7(1), 1994. Academic paper; predates language models.
- [Liu et al., What Makes Good In-Context Examples for GPT-3?](https://arxiv.org/pdf/2101.06804), January 2021. Academic preprint; the evidence comes from benchmark tasks, which differ from business decisions.
- [Anthropic, Effective context engineering for AI agents](https://anthropic.com/engineering/effective-context-engineering-for-ai-agents), September 29, 2025. Vendor engineering guidance.
- [Ashu Garg, AI's trillion-dollar opportunity: Context graphs](https://ashugarg.substack.com/p/ais-trillion-dollar-opportunity-context), December 26, 2025. Investor essay, so read it as an argument and not a study.
- The precedent slot, its size and the one-bad-outcome rule are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Decision Precedent in AI?. **lowob**. Published October 14, 2026, updated October 14, 2026. [https://lowob.com/research/what-is-decision-precedent-in-ai/](https://lowob.com/research/what-is-decision-precedent-in-ai/)

BibTeX

```
@online{lowob2026whatisdecisionprecedenti,
  author  = {{lowob RESEARCH}},
  title   = {What Is Decision Precedent in AI?},
  organization = {lowob},
  date    = {2026-10-14},
  urldate = {2026-10-14},
  url     = {https://lowob.com/research/what-is-decision-precedent-in-ai/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

Oct 14, 2026: First published.

## Next move

Pick one recurring decision, such as discount exceptions, and write up the last five with reason, owner and outcome. If you can't fill in the reason and outcome fields, you've found what to record first.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
