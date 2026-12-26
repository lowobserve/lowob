# Below the Volume Floor

Source: https://lowob.com/research/below-the-volume-floor/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-29
Updated: 2026-12-23
Function: Strategy

> Summary: At 150 decisions a year, all different, no model will learn your judgment, and pooling across companies does not rescue it.

At 150 decisions a year, all different, no model will learn your judgment, and pooling across companies doesn't rescue it. If you split 150 decisions across ten classes, a calibration curve needs years per class to stabilize. What still works is narrower but valuable, and that's your own prior reasoning, recorded properly, plus public base rates, read and argued with by a person. Forecasting research supports starting from the base rate.

![Steps: Volume is the precondition for learning. At 15 cases a class a year, waiting does not help.; Pooling adds records. It doesn't add comparable samples.; Start from the base rate. Forecasting research shows reference classes improve judgment.; Use AI to draft and challenge. A person reads the nearest prior case and argues with it.](https://lowob.com/assets/research/visuals/below-the-volume-floor-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

The enterprise designs that work rest on volume, meaning enough similar cases that exceptions recur and patterns form. A large financial institution can run tens of thousands of comparable credit decisions a year through the same workflow. JPMorgan Chase, for example, made 94,243 mortgage loans in 2025, going by federal lending data ([HousingWire](https://www.housingwire.com/articles/rocket-uwm-2025-hmda-loan-count/)). At that density rare variations cluster, and a system can learn from the experts who handle them.

A founder-led company, or a small specialist team inside a large one, has the opposite profile.

## Different physics

| Property | Large enterprise workflow | Founder-led company |
| --- | --- | --- |
| Material decisions a year | Tens of thousands in one class | About 150 across many classes |
| Similarity | High; same product, same form, same criteria | Low; a pricing exception, a partnership, a first sales hire |
| Cost of one wrong call | Small, absorbed by the portfolio | Can be the company, or the year |
| Time to outcome | Weeks to months | Often eighteen months or more |
| Noise in the outcome | Low; the outcome is mostly the decision's | High; confounded by everything else that happened |

You might make 150 material commercial decisions a year, like a pricing exception, a partnership choice, the sequence of a launch, or whether to hire a first salesperson. They share almost nothing with each other, and each one is expensive.

The outcomes are slow and noisy too. You can't grade a partnership for eighteen months, and by then the grade is mixed up with everything else that happened in those eighteen months.

That combination (low volume, high heterogeneity, slow and noisy outcomes) defeats pattern learning, and waiting longer won't change it.

## Why waiting longer does not fix it

Waiting doesn't fix it because the cases build up too slowly. Split 150 decisions a year across ten decision classes and each class gets about 15 cases a year. [**lowob**'s piece on calibration as the honest learning signal](https://lowob.com/research/calibration-is-the-honest-learning-signal/) suggests a few dozen outcomes per probability band before a calibration curve is stable, and forty to fifty outcomes before plotting one at all. At 15 cases a year, the first plot arrives in year three, and if the outcome takes eighteen months to read, you add another year and a half. By then the company, the market and the people making the decisions have changed.

It's harder still for pattern learning. A model that learns from examples needs repeated, comparable cases with clean labels, and a handful of very different examples is enough to retrieve from but not enough to train on. The explainers on [fine-tuning](https://lowob.com/research/what-is-fine-tuning/) and [decision precedent](https://lowob.com/research/what-is-decision-precedent-in-ai/) cover why.

## Why pooling does not fix it

The obvious response is to pool, and fifteen companies times 150 decisions does give you 2,250 records. It doesn't give you 2,250 samples, though. Within any segment comparable enough to learn from (same stage, same model, same market, same kind of decision), the effective sample may be in single digits.

Pooling also raises problems that matter more than statistics. Did each client consent to their decisions informing someone else's? Who owns a pattern derived from several clients, and what happens when it helps a competitor? In a narrow market, a pattern assembled from three accounts can be recognizable without a single name attached, so taking the names out doesn't make it anonymous when the market has twenty players.

## What does work at this scale

**Your own prior reasoning.** At low volume, the thing that carries over best is the company's own reasoning on its nearest comparable decision. You only need one organization, no consent architecture, and a record kept with discipline that holds the evidence, the alternatives, a falsifier (what would prove the decision wrong) and the outcome. Martin Fowler's description of the architecture decision record is a good template. It covers one decision, its context, the alternatives considered and the consequences, and the record is superseded rather than edited when the decision changes. The piece [Two People: The Founders' Ledger](https://lowob.com/research/two-people-the-founders-ledger/) shows the smallest working version.

**Public base rates.** Where a decision has a public reference class, use it. [A review of the research on reference class forecasting](https://arxiv.org/pdf/1302.3642) reports that people forecast more accurately when they start from the outside view, how similar efforts usually turn out, than from the specifics of their own plan. In the Good Judgment Project, which used geopolitical questions, Barbara Mellers, Philip Tetlock and colleagues found that training forecasters to use reference classes, along with simple heuristics such as averaging estimates, improved both calibration and resolution. Neither tested company decisions like yours, so treat it as a good starting habit and not a guarantee. Some domains have rich public outcome data, and credit is the clearest. S&P Global publishes default rates by rating back to 1981, including a five-year cumulative default rate of 0.34% for AAA-rated corporates. Launches, listings, funding rounds and program results have thinner but usable equivalents. A base rate tells you less than a learned pattern would, but it doesn't claim more than the data behind it supports.

**AI as drafter and checker. It isn't learning from the records.** At this scale the model's job is to draft the entry from a call or a memo, propose the alternatives nobody named, suggest a falsifier, flag contradictions with earlier entries, and surface the nearest prior case before the next meeting. Then a person reads it and argues with it. This is close to what Daniel Kahneman, Olivier Sibony and Cass Sunstein call decision hygiene, which means sequencing information so judgment isn't formed too early, and breaking a complex judgment into parts.

| Job | What the model does | What the person does |
| --- | --- | --- |
| Capture | Drafts the record from a call, memo or thread | Corrects it in under five minutes |
| Challenge | Proposes alternatives and a falsifier | Accepts, rejects or sharpens them |
| Consistency | Flags contradictions with earlier entries | Decides which one still holds |
| Recall | Surfaces the nearest prior case and a base rate | Reads it aloud before deciding |

## A rhythm that fits

A good place to start is a 30-minute weekly decision review for anything material, with a quarterly sweep of every falsifier whose date has passed. Then once a year the leadership team reads the whole record and asks one question: what did we keep getting wrong?

This is one layer of what a large enterprise would build, and it works at any size because it doesn't depend on a model learning from repetition. The guide to [building the commercial system at every size](https://lowob.com/research/building-the-commercial-system-at-every-size/) shows where it goes in the wider sequence.

## What would prove this wrong

This would be wrong if pooled cross-company models produced demonstrably better decisions for low-volume, heterogeneous classes than a company's own disciplined record plus public base rates, under independent evaluation.

## Key takeaways

- **Volume is the precondition for learning.** At 15 cases a class a year, waiting does not help.
- **Pooling adds records. It doesn't add comparable samples.** And it brings consent, ownership and recognizability problems.
- **Start from the base rate.** Forecasting research shows reference classes improve judgment.
- **Use AI to draft and challenge.** A person reads the nearest prior case and argues with it.

## Common questions

### Can AI learn a small company's decision-making judgment?

Not at around 150 material decisions a year that share little with each other. Low volume, very different cases and slow, noisy outcomes defeat pattern learning, and waiting longer doesn't fix it.

### Does pooling decision data across companies help train a model?

Pooling decision data rarely helps. Within any segment comparable enough to learn from, the effective sample may be in single digits, and in narrow markets it raises problems with consent, ownership and clients being recognizable.

### What should a small team use instead of a learned decision model?

A small team should use its own prior reasoning on the nearest comparable decision, recorded with evidence, alternatives, a falsifier and the outcome. Add public base rates for the decision's reference class.

### What is reference class forecasting?

Reference class forecasting means starting an estimate from how similar efforts usually turn out, the outside view, before adjusting for the specifics of your own case. In one large forecasting tournament on geopolitical questions, training that included it improved accuracy.

## Sources and notes

- [Mellers et al., Psychological Strategies for Winning a Geopolitical Forecasting Tournament](https://www.psychologicalscience.org/journals/psychological-science/0956797614524255/), *Psychological Science*, 2014. Peer-reviewed; the questions were geopolitical, so read across to company decisions with care.
- [S&P Global, Ratings track record: standing the test of time](https://investorfactbook.spglobal.com/sp-global-ratings/ratings-track-record-standing-the-test-of-time/), citing the corporate default study of March 27, 2025. Rating agency's own investor material; an example of a public base rate.
- [strategy+business, How noisy is your company?](https://www.strategy-business.com/article/How-noisy-is-your-company?gko=5a57c), Theodore Kinni, May 19, 2021. Article on Kahneman, Sibony and Sunstein's decision hygiene.
- [Martin Fowler, Architecture Decision Record](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html), March 24, 2026. Practitioner reference from software architecture.
- The volume arithmetic, comparison and job tables are **lowob**'s analysis; the 150-decision figure is **lowob**'s working estimate, with no survey behind it.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Below the Volume Floor. **lowob**. Published September 29, 2026, updated December 23, 2026. [https://lowob.com/research/below-the-volume-floor/](https://lowob.com/research/below-the-volume-floor/)

BibTeX

```
@online{lowob2026belowthevolumefloor,
  author  = {{lowob RESEARCH}},
  title   = {Below the Volume Floor},
  organization = {lowob},
  date    = {2026-09-29},
  urldate = {2026-09-29},
  url     = {https://lowob.com/research/below-the-volume-floor/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a source for the lending volume example and narrowed what the forecasting research shows.
- Sep 29, 2026: First published.

## Next move

Write down your last five material decisions with the evidence, the alternatives and what would prove each wrong, then find one public base rate for each. Before your next decision of the same kind, read the nearest one aloud.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
