# Where Judgment Arrives First

Source: https://lowob.com/research/where-judgment-arrives-first/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-16
Updated: 2026-12-24
Function: Strategy

> Summary: AI that learns from past decisions will work first where decisions are frequent, similar and graded quickly, and where someone will later have to defend them.

AI that learns from past decisions will work first where decisions are frequent, similar and graded quickly, and where someone will later have to defend them. Research on expertise says the same thing about people, which is that skilled judgment is learnable only where the environment is regular and feedback arrives. Map your decision classes on volume and outcome lag before choosing where to build. Everywhere else, judgment is something you practice before it can be a product.

Autonomy is a dial you can turn up or down. Client-facing work stays at level 2 or below until there is evidence to move it.

Look at where AI is shaping decisions in 2026, rather than drafting documents about them, and you'll find screening and compliance alerts, fraud and financial-crime investigation, early-warning signals on loan books, credit memo preparation, support resolutions and code review. Vendors in each of these areas publish striking figures about alerts avoided and hours saved. Those are vendor-reported and should be treated as such. But the pattern in where they appear is consistent, and independent evidence supports it.

## What the independent evidence shows

The Bank of England's 2024 survey of 118 UK financial firms is one of the few regulator-run views of where AI is actually used. It found 75% of firms already using AI, with a further 10% planning to within three years. Among the most common uses were optimization of internal processes (41%), cybersecurity (37%) and fraud detection (33%). What says more for this argument is that 55% of all AI use cases had some degree of automated decision-making, but only 2% were fully autonomous. About a quarter of the automated ones (24%) were semi-autonomous, which means the system decides some things on its own and a person oversees the critical or ambiguous cases.

Customer support is the other clear example. Gartner predicted in March 2025 that by 2029 agentic AI will resolve 80% of common customer service issues without human intervention. It's a forecast and there's no result to check yet, but it covers exactly the conditions described below: high volume, similar cases and quick confirmation of whether the issue was resolved.

Banks also have to defend the decisions they make with models. US bank supervisors' revised model risk guidance, SR 26-2, issued in April 2026 to replace SR 11-7, describes outcomes analysis as comparing "model outputs to corresponding real-world outcomes" and calls for "effective challenge" by objective experts. It explicitly excludes generative and agentic AI from its scope, but the discipline it describes (record the call, compare with the outcome, let someone challenge it) is the same loop a judgment layer needs. The explainer on [model risk management for AI](https://lowob.com/research/what-is-model-risk-management/) covers the regulatory side.

## Four conditions

Daniel Kahneman and Gary Klein, who began from opposite views of expert intuition, agreed in a 2009 paper that whether to trust an intuitive judgment depends on "the predictability of the environment in which the judgment is made" and on the judge's opportunity to learn its regularities. In a 2010 interview Klein named predictability and feedback as the two conditions, and Kahneman said he would be "less trusting of intuition" where problems are unique. A machine learning from an organization's decisions faces the same constraints.

**Volume of similar decisions.** You need enough cases of the same kind for exceptions to recur. At 20,000 comparable cases a year you see about 385 a week, so a variation that turns up once in 100 cases comes round nearly four times a week. At 200 cases a year, you'd see it twice.

**Expert judgment at the exceptions.** The rulebook handles most cases, and a skilled person decides the rest. That person's decisions are what the system learns from.

**Outcomes that arrive soon enough.** A false positive is known in days, a credit outcome in months. Both are short enough to close the loop, though with months you'll want leading indicators in the meantime.

**Someone who must defend the decision.** That might be a regulator, a budget holder or an investment committee, and it's what makes the record worth paying for.

| Decision class | Volume of similar cases | Outcome lag | Defender | Where it sits |
| --- | --- | --- | --- | --- |
| Screening or fraud alerts | Very high | Days | Regulator | Build the learning layer now |
| Support resolutions | Very high | Hours to days | Budget holder | Build now |
| Loan early warnings, credit memos | High | Months | Credit committee, supervisor | Build with leading indicators |
| Renewal discounts | Medium | One quarter | Revenue leader | Record and review; learning is possible |
| Partnerships, market entries | Low | Years | Board | Practice comes before product |

The rows are illustrative, and the volumes and lags in your firm will differ.

## Map before you build

Take your organization's decision classes and place each on two axes: annual volume of comparable decisions, and time until the outcome is known. Mark the ones where someone must later defend the call.

If volume is high, the lag is short and there's a defender, that's where a learning system can be built and evidenced now.

High volume with a long lag is possible if you're careful and use leading indicators as interim outcomes. Choose those indicators deliberately, because a system will learn to optimize whatever proxy you give it. A collections model rewarded for promises to pay, rather than payments, will learn to collect promises (an illustrative case).

Low volume with a long lag covers strategic decisions, partnerships and market entries, and patterns won't form there. McKinsey's 2019 survey of 1,228 respondents found respondents least familiar with "big bets", the infrequent, high-stakes decisions such as acquisitions, and only 30% familiar with all three decision types it studied. What works here is a disciplined record that a person reads, with AI drafting, checking and surfacing precedent rather than learning.

For most mid-size companies **lowob** would expect the commercial line to come closest first, because decisions recur weekly and outcomes arrive within a quarter. Volume is what's missing. At one decision a week you make about 52 a year, so an exception that turns up once in 100 cases would come round about every two years. That's why renewal discounts sit at record and review in the table above, and a learning layer can wait until you have far more similar cases. [The commercial decisions worth recording](https://lowob.com/research/the-commercial-decisions-worth-recording/) lists the candidates.

## Below the floor is a different object

It's a mistake to treat the low-volume case as a smaller version of the same product and to promise it the same learning. What it gives you is different. It keeps the organization's own reasoning on record, so people can argue with it before the next call. [Below the volume floor](https://lowob.com/research/below-the-volume-floor/) sets out what that practice looks like.

## In practice

List your top twenty decision classes and estimate annual volume and outcome lag for each. Mark the classes where someone must later defend the decision. Build the learning layer only in the high-volume, short-lag, defended quadrant, and set the autonomy level there one notch at a time on evidence.

For the rest, deploy the record and the review discipline, and say clearly that it is a practice.

**What would prove this wrong:** a judgment system showing measurable learning in low-volume, long-lag, heterogeneous decision classes, under independent evaluation. If one turns up, the volume floor is lower than it looks.

## What lowob would do

- **Judgment arrives where decisions repeat.** It takes volume, exceptions, quick outcomes and a defender.
- **Full autonomy is still rare.** Only 2% of UK financial-services AI use cases were fully autonomous in 2024.
- **Choose proxies with care.** A system learns whatever interim outcome you reward.
- **Below the floor, keep a record. A model needs more cases.** AI drafts and surfaces precedent, and a person decides.

## Common questions

### Where is AI most useful for business decision-making?

Where decisions are frequent, similar and graded quickly, and someone must later defend them, such as screening and fraud alerts, support resolutions, loan early-warning signals and credit memo preparation.

### Can AI learn from strategic decisions like partnerships or market entries?

Patterns will not form in low-volume, long-lag decisions. What works there is a disciplined record that a person reads, with AI drafting, checking and surfacing precedent rather than learning.

### How should a company decide where to build an AI judgment system?

List your top twenty decision classes, estimate annual volume and outcome lag for each, and mark where someone must defend the decision. Build the learning layer only in the high-volume, short-lag, defended quadrant.

### What is the risk of using leading indicators to train AI on long-lag decisions?

A system will learn to optimize whatever proxy you give it, so choose the leading indicators deliberately and check them against the real outcome when it arrives.

## Sources and notes

- [Bank of England, Artificial intelligence in UK financial services 2024](https://www.bankofengland.co.uk/report/2024/artificial-intelligence-in-uk-financial-services-2024), November 21, 2024. Regulator survey of 118 firms; UK financial services only.
- [Kahneman and Klein, Conditions for intuitive expertise: a failure to disagree](https://pubmed.ncbi.nlm.nih.gov/19739881/), *American Psychologist* 64(6), 2009. Academic review about human experts, applied here by analogy.
- [McKinsey Quarterly, Strategic decisions: When can you trust your gut?](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/strategic-decisions-when-can-you-trust-your-gut), March 2010. Interview; opinion, with no new data.
- [Federal Reserve, SR 26-2: Revised Guidance on Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm) and [attachment](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf), April 17, 2026. US bank supervisory guidance; excludes generative and agentic AI.
- [Gartner, Agentic AI will autonomously resolve 80% of common customer service issues by 2029](https://www.gartner.com/en/newsroom/press-releases/2025-03-05-gartner-predicts-agentic-ai-will-autonomously-resolve-80-percent-of-common-customer-service-issues-without-human-intervention-by-20290), March 5, 2025. Analyst prediction, with no measured result.
- [McKinsey, Decision making in the age of urgency](https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/decision-making-in-the-age-of-urgency), April 2019. Self-reported survey of 1,228 respondents.
- The four conditions, the decision map and its example rows are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Where Judgment Arrives First. **lowob**. Published September 16, 2026, updated December 24, 2026. [https://lowob.com/research/where-judgment-arrives-first/](https://lowob.com/research/where-judgment-arrives-first/)

BibTeX

```
@online{lowob2026wherejudgmentarrivesfirs,
  author  = {{lowob RESEARCH}},
  title   = {Where Judgment Arrives First},
  organization = {lowob},
  date    = {2026-09-16},
  urldate = {2026-09-16},
  url     = {https://lowob.com/research/where-judgment-arrives-first/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Clarified that weekly commercial decisions are usually too few for a system to learn from, and described the McKinsey sample as respondents.
- December 23, 2026: Corrected the Bank of England figures. 24% of partly automated uses were semi-autonomous, not most of them.
- Sep 16, 2026: First published.

## Next move

List your top twenty decision classes this week with a rough annual volume and outcome lag for each. Circle the ones in the high-volume, short-lag quadrant that someone must defend, and build there first.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
