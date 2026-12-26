# A Loop With Good Context

Source: https://lowob.com/research/a-loop-with-good-context/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-18
Updated: 2026-12-08
Function: Strategy

> Summary: An agent is a loop, and the context it most needs is prior judgment on comparable cases. How to add a precedent slot, and how to test it blind.

An agent is a loop, and the engineering that matters has moved from what you ask to what the loop knows when it asks. Research on long inputs shows that adding more context makes models less reliable, so you end up having to choose what goes in. In **lowob**'s view the most valuable context is prior judgment on comparable cases, and it's usually the part that gets left out. That means a precedent slot of three to five past decisions, each with its reason, outcome and any dissent, filled before the task runs and tested blind against the current version.

People sometimes joke that an agent is a for-loop with better PR, and there's a design rule inside the joke. If the loop is a commodity, the work is in what goes into it. The explainer on [the agent loop](https://lowob.com/research/what-is-an-agent-loop/) covers the mechanics, and this piece is about the inputs.

## The loop is cheap; the context is the work

Anthropic's engineering guidance describes context engineering as "the set of strategies for curating and maintaining the optimal set of tokens" during a model's work, and treats it as the successor to prompt engineering. The goal is the "smallest possible set of high-signal tokens" that makes the outcome you want likely, and the reason comes from testing. Chroma's July 2025 technical report tested 18 models from Anthropic, OpenAI, Google and Alibaba and found reliability fell as input length grew, even on simple retrieval tasks. Liu and colleagues had earlier found that models do best when relevant information sits at the start or end of a long input and worse when it sits in the middle.

The same pressure shows up on the practitioner side. Nicolas Bustamante, who builds a financial-research agent at Fintool, wrote in February 2026 that "past 32K tokens, most models show sharp performance degradation" in his experience, and that crossing 200,000 input tokens triggers premium pricing on some models. In a January 2026 account he wrote that normalizing financial data was "80% of the work", with off-the-shelf parsers failing on multi-column proxy statements and scanned exhibits. These are one builder's observations and not a controlled study, but they match the research.

So you can't pour everything in, and you have to choose. The comparison of [long context windows and RAG](https://lowob.com/research/long-context-vs-rag/) covers the trade-offs in more depth. Once you're choosing, it's worth looking at what usually gets left out, which is the company's own decisions.

## Documents tell the loop what is true. Decisions tell it what the company does.

Most context pipelines carefully index the material that describes the world, but they rarely index the company's own past decisions. So the loop gets asked to reason like a senior analyst while seeing only what a capable new hire would see on day one, which is the facts without the house view of what they usually mean.

| Context source | What it tells the loop | Usually indexed |
| --- | --- | --- |
| Policies and rules | What is allowed | Yes |
| Research, filings, reference data | What is true about the world | Yes |
| Product documentation | What the company sells and how it works | Yes |
| Prior decisions with reasons and outcomes | What this company does in cases like this, and what happened | Rarely |
| Recorded dissent | Where the people who knew the case disagreed | Almost never |

A senior analyst's edge is rarely that they know more facts. They remember the three similar cases, what was decided, what went wrong in one of them and which signal turned out to matter, and all of that can be retrieved if someone wrote it down. The explainer on [decision precedent in AI](https://lowob.com/research/what-is-decision-precedent-in-ai/) sets out how precedent differs from rules, memory and format examples.

## Designing a precedent slot

In practice, you reserve a section of every agent's context as a precedent slot and fill it before the task runs.

**What goes in.** The three to five most comparable prior decisions in the same class, each with the decision, the one-sentence reason, the outcome where it's known and any recorded dissent. Leave out superseded decisions or mark them clearly as replaced, for the reasons set out in [Supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/).

**How comparability is judged.** Which cases you pick matters. Liu and colleagues showed in 2021 that GPT-3's results varied widely with the choice of in-context examples, and that retrieving examples close to each new input beat random choice, with reported gains of 41.9% on a table-to-text task and 45.5% on open-domain question answering. They measured closeness in sentence-embedding space, which works when similar wording means a similar task, but for business decisions it often doesn't. Text similarity matches cases that are described alike, while applicability fields match cases that are alike.

| Applicability field | Example values | Why it matters |
| --- | --- | --- |
| Decision class | Renewal discount, credit exception, partner terms | Precedent from another class misleads |
| Segment | Mid-market, enterprise, public sector | Same request, different economics |
| Size band | Contract value or headcount range | Thresholds change by size |
| Stage | New business, renewal, expansion | Different risks at each stage |
| Jurisdiction | Country or regulatory regime | Rules and norms differ |
| Trigger | Competing quote, budget cut, late payment | The cause often decides the answer |

Your records need those fields at the time you capture them, or similarity search degrades into keyword matching. The piece on [the commercial decisions worth recording](https://lowob.com/research/the-commercial-decisions-worth-recording/) lists where to start.

**How much budget.** Not much. Allow a few hundred tokens per precedent, summarized from the source record, with a link back. Anthropic's guidance favors "diverse, canonical examples" over long lists of edge cases, and the same goes here, so keep precedent dense and short.

## The failure mode to design against

Precedent can create anchoring. **lowob**'s view is that a model given three prior approvals is likely to look for reasons to approve. Two guards help.

First, always include outcomes, and when there's a comparable case that went badly, deliberately include at least one. A precedent set made only of successes is a sales pitch.

Second, tell the loop to say how the current case differs from each precedent before it uses them, since the differences are often where the judgment lies. If it can't name a difference, that's worth a reviewer's attention too.

Illustrative example: a renewal-preparation agent

- **Decision:** Add a precedent slot to the agent that prepares renewal briefs, holding the four closest prior renewal decisions by segment, size band and trigger.
- **Reason and owner:** Reviewers said briefs were accurate but generic, and kept adding "last time we did X" by hand. Owned by the head of account management.
- **What changed:** The slot included one renewal where a discount was granted and the account churned anyway. The agent began flagging when a new request matched that pattern, and stated how the current case differed.

Illustrative: a made-up mid-size B2B services firm, not a client case.

## Test it blind before you trust it

Pick one agent workflow and add a precedent slot. Add four or five applicability fields to the decision records it draws from, so records get matched on the situation, because matching on wording misleads. Then run the precedent version side by side with the current one on twenty cases, give both preparations to the usual reviewer without saying which is which, and record which was more useful and why.

Twenty cases is small, so read the result as a direction and not as proof, and look at the reasons as much as the tally. It's a good sign if the reviewer cited a precedent in the final decision, the stated differences were correct and review took less time.

**What would prove this wrong:** a blind comparison in which adding precedent makes no difference to reviewer-judged quality, or makes it worse through anchoring that the guards do not fix.

## What lowob would do

- **Choose what enters the loop.** Longer context is less reliable, so selecting what goes in is the engineering.
- **Index decisions as well as documents.** Policies say what is allowed; precedent says what the company does.
- **Match on situation.** Applicability fields such as segment, stage and jurisdiction beat text similarity.
- **Guard against anchoring.** Include a case that went badly and make the loop state how the current case differs.
- **Test blind.** Twenty cases, the usual reviewer, no labels.

## Common questions

### What is a precedent slot in an AI agent?

A precedent slot is a reserved section of an agent's context, filled before the task runs, that holds the three to five most comparable prior decisions, each with the decision, the one-sentence reason, the outcome if known and any recorded dissent.

### Does a bigger context window remove the need to choose what an agent sees?

No, you still have to choose. Chroma's tests of 18 models found reliability falls as input length grows, and earlier research found models do worse when the information they need sits mid-context, so selecting a small, high-signal set still matters.

### How do you pick comparable past cases for an AI agent?

Pick comparable cases using applicability fields that describe the situation, such as decision class, segment, size band, stage, jurisdiction and the trigger for the decision. Text similarity on its own finds cases that are described alike, and those aren't always the cases that are alike.

### Does giving an AI agent past decisions cause anchoring?

Past decisions can cause anchoring. To guard against it, include outcomes and at least one comparable case that went badly, and have the loop state how the current case differs from each precedent before it uses them.

## Sources and notes

- [Anthropic, Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), September 29, 2025. Vendor engineering guidance.
- [Chroma, Context Rot: How Increasing Input Tokens Impacts LLM Performance](https://www.trychroma.com/research/context-rot), July 14, 2025. Vendor technical report; 18 models on synthetic tasks.
- [Liu et al., Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/abs/2307.03172v3), July 2023. Academic preprint; models tested are older than current ones.
- [Liu et al., What Makes Good In-Context Examples for GPT-3?](https://arxiv.org/pdf/2101.06804), January 2021. Academic preprint; the evidence comes from benchmark tasks, which differ from business decisions.
- [Nicolas Bustamante, The LLM Context Tax](https://www.nicolasbustamante.com/p/the-llm-context-tax-best-tips-for), February 10, 2026. Practitioner essay by a vendor founder; these are observations from practice with no controlled study.
- [Nicolas Bustamante, Lessons from Building AI Agents for Financial Services](https://nicolasbustamante.com/blog/lessons-from-building-ai-agents-for-financial-services), January 23, 2026. Practitioner account from one product team.
- The precedent slot, applicability fields and anchoring guards are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). A Loop With Good Context. **lowob**. Published August 18, 2026, updated August 18, 2026. [https://lowob.com/research/a-loop-with-good-context/](https://lowob.com/research/a-loop-with-good-context/)

BibTeX

```
@online{lowob2026aloopwithgoodcontext,
  author  = {{lowob RESEARCH}},
  title   = {A Loop With Good Context},
  organization = {lowob},
  date    = {2026-08-18},
  urldate = {2026-08-18},
  url     = {https://lowob.com/research/a-loop-with-good-context/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

Aug 18, 2026: First published.

## Next move

Pick one agent workflow and add a precedent slot with three comparable prior decisions, including outcomes and dissent. Run it side by side with the current version on twenty cases and have the usual reviewer judge, blind, which preparation was more useful.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
