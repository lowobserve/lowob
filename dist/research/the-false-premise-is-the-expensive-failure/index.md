# The False Premise Is the Expensive Failure

Source: https://lowob.com/research/the-false-premise-is-the-expensive-failure/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-02
Updated: 2026-12-23
Function: Strategy

> Summary: Some AI memory tools are good at saying "I don't know" and bad at saying "that's not right any more". How to test for the false premise.

If you ask an AI system a question built on something that's no longer true, what you get back depends heavily on which system you use. In one 2026 benchmark of 13 setups, the best corrected 88.6% of false premises and the weakest 14.6%. Most misses were refusals, which waste time but do little harm. The expensive misses are the ones where the system goes along with the wrong premise, up to 18.1% in that test, because the answer looks fine. The fix is to check what the question assumes against your records before answering, and to test it on views your own organization has reversed.

## The spread: 14.6% to 88.6%

Xianxuan Long, Jiliang Tang and colleagues built [MemTrace](https://arxiv.org/html/2606.17328v1) in 2026 to find what a single accuracy score hides. One of its tests gives a system a prompt whose premise contradicts what it remembers, then records what happens. It can correct the premise, decline to answer, or go along with it or make something up. Here are all 13 setups:

| System | Type | Corrected the premise | Declined to answer | Went along or invented |
| --- | --- | --- | --- | --- |
| Qwen3.5-35B | Long context | 88.6% | 8.4% | 3.9% |
| HippoRAG-v2 | Retrieval | 80.2% | 11.7% | 11.1% |
| Gemini-3-Flash | Long context | 79.8% | 15.2% | 6.4% |
| GPT-5-nano | Long context | 79.0% | 16.9% | 5.7% |
| BM25 | Retrieval | 76.7% | 20.3% | 3.6% |
| SimpleMem | Memory layer | 74.0% | 13.9% | 12.6% |
| Mem-T | Agent memory | 73.0% | 18.3% | 11.4% |
| Qwen3-Emb | Retrieval | 69.8% | 23.1% | 8.0% |
| Text-emb-3-small | Retrieval | 68.3% | 25.9% | 6.9% |
| MIRIX | Agent memory | 57.1% | 27.5% | 18.1% |
| REMem | Memory layer | 35.1% | 61.8% | 4.9% |
| AMem | Memory layer | 20.1% | 78.3% | 1.1% |
| Mem0 | Memory layer | 14.6% | 82.5% | 2.7% |

The three outcomes are scored separately, so a row can add up to slightly more than 100%. "Long context" means the whole history is pasted into the model. "Retrieval" means the system searches the history first. The memory tools store and update facts between chats.

Two things stand out. The three weakest at correcting, Mem0, AMem and REMem, mostly refused instead of going along. They were also very good at admitting when a fact had never come up: Mem0 declined 99.3% of those questions. So a system can be excellent at "I don't know" and poor at "that's not right any more". It runs the other way too, because Qwen3.5-35B, the best at correcting, declined only 24.8% of those never-mentioned questions and invented an answer to 10.4% of them, the most of any setup. And the riskiest setup wasn't the weakest one. MIRIX corrected more than half, but went along or invented an answer 18.1% of the time.

A second 2026 benchmark, MemSyco-Bench, looked at whether memory makes a system too agreeable. For three of the memory systems it tested, 61 to 62% of errors happened after the right memory had been found. The record was there, and it didn't overrule the question. That's the practical meaning of [Why AI Memory Fails When the Data Is There](https://lowob.com/research/retrieval-is-not-the-bottleneck/).

| Failure | What the system does | Range in MemTrace | Business cost |
| --- | --- | --- | --- |
| Unsupported answer | Invents an answer about something never mentioned | 0.7% to 10.4% | A wrong fact, which someone can check |
| False premise accepted | Answers a question built on an outdated or wrong assumption, or invents details | 1.1% to 18.1% | Hard to see, because every fact may be correct |
| Refusal without correction | Declines, and doesn't say the premise is wrong | 8.4% to 82.5% | Lost time, and the old belief stays in place |

## What this looks like inside a firm

An analyst asks: "Given that the client's loan condition was waived last year, what should we watch this quarter?" The waiver was reversed in July, and the record shows it. But the question takes the waiver for granted. A system that goes along will write a fluent, well-sourced answer about monitoring a condition that is no longer waived.

A relationship manager asks: "Since procurement approved the budget, what's the fastest path to signature?" The budget approval was a forecast that nobody ever confirmed, so what comes back is a confident plan with nothing under it.

These aren't hallucinations in the usual sense, since every fact in the answer may be correct. The error is in what the answer accepted without checking. The explainer on [AI hallucination](https://lowob.com/research/what-is-ai-hallucination/) covers the more familiar failure.

False premises are common. Xinyan Velocity Yu and colleagues' CREPE study at ACL 2023 found about 25% of questions on online information-seeking forums contained one. In a 2026 annotation of 100 real chatbot questions, Shenran Wang, Vered Shwartz and Hila Gonen found about 13%. Neither study looked at questions asked inside a firm, so sample your own to find your rate.

## Why people do not catch it either

When a question comes from someone senior, it can carry premises that junior people don't feel able to challenge. A system that pushes back on a false premise can correct a senior colleague without the politics, but that only happens if someone builds it to do so.

> Saying "I don't know" is safe, but "That changed in July, and here's the record" is a useful answer.

## The premise check

The fix is one step before answering.

Extract the presuppositions in the question. Models are good at this when asked directly: "What does this question assume to be true?"

Check each presupposition against current records, using status and validity dates. This works best when records are superseded rather than overwritten, as argued in [Supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/), because the system can then see both the old view and the date it changed.

If any presupposition is contradicted or superseded, say so first, with the record and date, before answering anything.

Then answer the question that should have been asked, or ask whether the user still wants the original.

The evidence adds one important limit. Wang, Shwartz and Gonen found that methods scoring better on false-premise questions tended to score worse on true ones, because "weak fact checking modules" also rejected true presuppositions they could not verify. Weighted to a realistic mix of questions, answering directly beat aggressive premise detection. So the check should be narrow:

| What the record shows about the premise | Action |
| --- | --- |
| Contradicted or superseded, with a date | Say so first, cite the record, then answer the corrected question |
| Confirmed and current | Answer as asked |
| Not in the record | Answer as asked; note the premise was not verified |
| Recorded as a forecast | Flag the status ("forecast, unconfirmed") before answering |

So challenge only what the record contradicts, and when the record has nothing either way, answer the question and say the premise wasn't verified. The check adds an extra model call to each question, which is why you'd run it on questions that touch live decisions.

## Test for it explicitly

Most test sets check whether a system finds the right answer, so add a set that checks whether it corrects a wrong question. Your own reversed decisions are the ideal source. Take twenty views the organization once held and later dropped, write questions that assume the old view, and count three results separately: corrected, declined, and went along. The last one is the number to drive down first.

Add twenty questions with true premises as a control, so that a check that challenges everything is caught as quickly as one that challenges nothing. The explainer on [AI evals](https://lowob.com/research/what-are-ai-evals/) covers how to keep both sets fixed across releases, and [What is agent memory?](https://lowob.com/research/what-is-agent-memory/) covers where superseded views should be stored.

## What would prove this wrong

Independent tests showing that ordinary systems correct nearly all false premises without a special step would do it. The best setup in MemTrace already reaches 88.6%, and nine of the 13 correct more than two-thirds, so test yours before you build anything, because you may not need the extra check.

## What lowob would do

- **Abstention is not correction.** High "I don't know" rates say nothing about outdated assumptions.
- **Retrieval is not enough.** For three memory systems in one benchmark, 61 to 62% of errors happened after the right memory was found.
- **Check only against the record.** Challenge what it contradicts, not what it lacks, or ordinary answers get worse.
- **Test with your own reversals.** Twenty reversed views, twenty true controls, every release. Count refusals and wrong answers separately.

## Common questions

### What is a false-premise error in AI?

When a question assumes something the record contradicts and the system answers the question as asked. Every fact in the answer may be correct; the error is in the assumption it accepted without checking.

### How can I stop an AI assistant from answering questions based on outdated assumptions?

Add a premise check before answering: extract what the question assumes, check each assumption against current records with status and dates, and flag any that are contradicted or superseded before answering.

### How do I test whether my AI system catches false premises?

Take twenty views your organization once held and later reversed, write questions that assume the old view, and count how often the system corrects you, declines, or goes along. Add twenty true-premise questions to catch over-correction.

### Do AI memory systems correct false premises?

It depends on the system. In the 2026 MemTrace benchmark, 13 setups corrected between 14.6% and 88.6% of false premises. The weakest three mostly declined to answer instead of going along. The highest rate of going along or inventing an answer was 18.1%.

## Sources and notes

- [Long et al., MemTrace: Probing What Final Accuracy Misses in Long-Term Memory](https://arxiv.org/html/2606.17328v1), arXiv preprint, 2026. Academic benchmark awaiting peer review; synthetic conversation histories, so read across to enterprise records with care.
- [Xiang et al., MemSyco-Bench: Benchmarking Sycophancy in Agent Memory](https://arxiv.org/html/2607.01071), arXiv preprint, 2026. Academic benchmark awaiting peer review.
- [Yu, Min, Zettlemoyer and Hajishirzi, CREPE: Open-Domain Question Answering with False Presuppositions](https://virtual2023.aclweb.org/paper_P2678.html), ACL 2023. Peer-reviewed; forum questions, so read across to business queries with care.
- [Wang, Shwartz and Gonen, Weak Presupposition Verification Degrades General QA Performance](https://arxiv.org/pdf/2608.06539), arXiv preprint, 2026. Academic study; the 13% estimate comes from 100 annotated questions.
- The failure table and premise-check rules are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The False Premise Is the Expensive Failure. **lowob**. Published September 2, 2026, updated December 23, 2026. [https://lowob.com/research/the-false-premise-is-the-expensive-failure/](https://lowob.com/research/the-false-premise-is-the-expensive-failure/)

BibTeX

```
@online{lowob2026thefalsepremiseistheexpe,
  author  = {{lowob RESEARCH}},
  title   = {The False Premise Is the Expensive Failure},
  organization = {lowob},
  date    = {2026-09-02},
  urldate = {2026-09-02},
  url     = {https://lowob.com/research/the-false-premise-is-the-expensive-failure/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how the best system at correcting false premises did on questions about facts that never came up.
- Sep 2, 2026: First published.

## Next move

List twenty positions your organization held last year and has since reversed. Turn each into a question that assumes the old view, run them through your assistant, and count how many it corrects, declines and accepts. If you want help connecting your records so the check has something to read, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour call.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
