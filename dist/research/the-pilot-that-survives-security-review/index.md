# The Pilot That Survives Security Review

Source: https://lowob.com/research/the-pilot-that-survives-security-review/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-04-09
Updated: 2026-12-23
Function: Revenue

> Summary: AI pilots die from security review, missing owners, demo-grade accuracy and pricing confusion. Design the pilot to pass all four before you sign it.

AI pilots tend to die from security review, missing owners, demo-grade accuracy and pricing confusion, so design yours to get past all four before you sign it. Gartner says [at least 50%](https://www.gartner.com/en/articles/genai-project-failure) of generative AI projects were abandoned after proof of concept by the end of 2025, well above the floor of 30% it predicted in 2024, and it points to poor data quality, inadequate risk controls, escalating costs and unclear business value. You can start working on each of those while you're designing the pilot.

![Steps: Scope one use case. Drafting first replies for tier-one billing tickets in English is a pilot, and "AI for support" isn't.; Write the success test first. Metric, threshold and method, plus a failure clause.; Answer the standard questionnaires once. SIG, CAIQ and a SOC 2 status cover most of what buyers send.; Charge for the pilot. Free pilots drift.](https://lowob.com/assets/research/visuals/the-pilot-that-survives-security-review-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## Why AI pilots die

Pilots often die from everything around the product rather than the product itself.

**Security and data review.** Where does the data go, who sees it, is it used for training, and how long is it kept? If you can't answer in writing, the pilot sits waiting until you do.

**No owner.** A sponsor who likes the demo isn't an owner. An owner has budget, a deadline and something to lose if it fails.

**Demo accuracy versus production accuracy.** The demo ran on clean examples, but production has typos, edge cases and missing fields. The gap surprises the buyer and their confidence drops.

**Procurement.** This covers vendor onboarding, the data processing agreement and insurance, a parallel track that often nobody has started until month three.

**Pricing confusion.** Seats, usage or outcomes? If finance cannot forecast the bill, finance will not approve it.

The outside evidence lines up with that list. Gartner's 2024 prediction on abandoned generative AI projects named data quality, risk controls, cost and unclear value, with its analyst noting that costs "aren't as predictable as other technologies", and its January 2026 follow-up gave the same reasons. Andreessen Horowitz's 2025 CIO survey found that "procurement now mirrors traditional software buying", with security and cost gaining weight relative to accuracy. How many pilots make it depends on what's being counted. Menlo Ventures' 2025 survey found 47% of AI deals reached production, against 25% for traditional SaaS, while MIT's NANDA initiative found only 5% of custom enterprise AI tools did. The piece on [pilots that never reach production](https://lowob.com/research/selling-ai-agents-pilot-purgatory/) goes through the harsher numbers.

## Scope one use case and get real data early

"Explore AI for the support team" is not a pilot. "Draft first replies for tier-one billing tickets in English" is.

A narrow scope makes the security review smaller, the success test clearer and the owner easier to find. It also makes the result believable, since a win on one ticket type is a reference you can use, while a vague win on "support" is only a slide.

Ask for real data in week one. A sanitized sample is enough to prove the demo, but the product needs the real thing. If getting access takes eight weeks, that's your pilot's real timeline, and it's better to know that now than to find out in week six.

## Write the success test before you start

Before you start, agree in writing what passing looks like, in three parts, which are metric, threshold and method.

For example, over a fixed volume and a fixed period, what share of outputs get used with minor or no edits, and who judges that? Pick the number with the buyer so neither side can move it later.

Add a failure clause, which says that if the test fails, the pilot ends and both sides say so. Without it, a weak pilot can drift on for months with nobody deciding anything.

The test is also how you measure the demo-to-production gap honestly. Run it on the buyer's real data, report the production number and keep the demo number out of the result. The explainer on [AI evals](https://lowob.com/research/what-are-ai-evals/) covers how to set up a test both sides can read, and a [mutual action plan](https://lowob.com/research/what-is-a-mutual-action-plan/) is the right place to record who signs it off and when.

## The security pack

Build it before your first enterprise call. Most enterprise security questionnaires ask the same things, because most are built on a handful of standards, so answer them once in plain language and keep the answers dated. **lowob**'s [50 security questions for AI vendors](https://lowob.com/research/ai-vendor-security-questionnaire/) come with what a good answer looks like, so they're a quick way to find the ones you can't answer yet.

| Questionnaire or report | Who publishes it | What it is | What to have ready |
| --- | --- | --- | --- |
| SIG (Standardized Information Gathering) | Shared Assessments | The common third-party risk questionnaire, issued in Lite, Core and Detail scopes; the 2026 edition added an ISO/IEC 42001 mapping for AI governance | Answers to the Core scope, kept current each year |
| CAIQ and AI-CAIQ | Cloud Security Alliance | Self-assessment questionnaires; the AI Controls Matrix v1.1 (July 2026) has 247 control objectives across 18 domains, and its AI-CAIQ has 320 questions | A completed AI-CAIQ, optionally filed on the STAR Registry |
| SOC 2 report | Issued by a CPA firm against AICPA criteria | An attestation on security and operational controls, which says nothing about model accuracy | A Type 1 or Type 2 report, or a dated timeline |
| Data processing agreement | Required of processors under GDPR Article 28 | Contract terms for personal data, including sub-processors | Template DPA and sub-processor list |

SOC 2 is changing. In October 2026 the AICPA proposed revised trust services criteria that add points of focus on AI governance, model monitoring, prompt manipulation and data poisoning, with comments due by January 15, 2027 and a proposed effective date for engagements beginning on or after December 31, 2027. The explainer on [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/) covers what a report does and does not prove.

Whatever the questionnaire, the content of the pack comes down to the same six sections.

| Section | What to include |
| --- | --- |
| Compliance status | SOC 2 or ISO status, or a plain timeline if not yet |
| Data flow | One diagram: what enters, where it is stored, where it leaves |
| Model and vendor disclosure | Which models, which providers, whether data is used for training |
| Retention and deletion | How long, where, and how a customer gets it deleted |
| Access control | Who at your company can see customer data, and when |
| Incident process | Who gets called, how fast, what they get told |

If you don't have SOC 2 yet, say so and say when you will. Buyers will often forgive a gap, but a surprise in week five is much harder to recover from.

For AI, the model and vendor section matters most, since buyers want to know whose servers see their data and under what terms. Have the sub-processor list ready, and say whether your model providers offer [zero data retention](https://lowob.com/research/what-is-zero-data-retention/) on the endpoints you use. The explainer on [data processing agreements for AI](https://lowob.com/research/what-is-a-data-processing-agreement-for-ai/) lists the clauses buyers' lawyers check first.

## Owner, money and price

**Named owner.** Get a name, a title and a budget line before you start, because if nobody will own it, nobody will buy it.

**Paid pilot.** Charge something, even if it isn't much, since the invoice matters more than the amount. A paid pilot gets a deadline, a purchase order and an owner, because someone had to approve the spend, while free pilots tend to drift.

**Price after, structure before.** Fix the pilot fee now and agree the full-contract price after the success test, but settle the structure up front. Pick seats, usage or outcomes and explain it in one paragraph. Usage-based pricing on an AI product needs a cap or an estimate, or finance is likely to block it. The a16z survey found CIOs mostly preferred usage-based pricing because outcome-based terms were hard to set and measure, and the piece on [seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/) covers the trade-offs.

## The checklist

| Check | Done when |
| --- | --- |
| Scope | One use case, one team, one language, written in a sentence |
| Data | Real data access agreed for week one |
| Success test | Metric, threshold and method, signed by both sides, with a failure clause |
| Security pack | Complete and dated, mapped to SIG and CAIQ, including model and vendor disclosure |
| Owner and fee | Named owner with budget, and a pilot fee on an invoice |
| Pricing | Structure chosen and explained before the pilot starts |

## What lowob would do

- **Scope one use case.** "Drafting first replies for tier-one billing tickets in English" is a pilot, and "AI for support" isn't.
- **Write the success test first.** Metric, threshold and method, plus a failure clause.
- **Answer the standard questionnaires once.** SIG, CAIQ and a SOC 2 status cover most of what buyers send.
- **Charge for the pilot.** Free pilots drift.

## Common questions

### Why do enterprise AI pilots fail?

Enterprise AI pilots usually fail on what surrounds the product, such as security and data review, having no real owner, the gap between demo and production accuracy, procurement that started late, and pricing finance can't forecast. Gartner says at least 50% of generative AI projects were abandoned after proof of concept by the end of 2025, citing data quality, risk controls, cost and unclear value.

### What should an AI vendor security pack include?

A good one covers compliance status, a data flow diagram, model and vendor disclosure (including whether data is used for training), retention and deletion, access control and the incident process, all mapped to the SIG and CAIQ questionnaires. Keep it dated and have the sub-processor list ready.

### What security questionnaires will an enterprise send an AI vendor?

Expect Shared Assessments' SIG, the Cloud Security Alliance's CAIQ or its AI-CAIQ, a request for a SOC 2 report, or the buyer's own form. A completed AI-CAIQ and SIG Core also cover much of what custom questionnaires ask.

### What if my startup is not SOC 2 compliant yet?

Say so and say when you will be. Buyers will often forgive a gap, but a surprise in week five is much harder to recover from. A completed CAIQ with a dated audit timeline is a good start.

## In the news

- October 28, 2026 · AICPA and CIMA [AICPA proposes updated SOC 2 trust services criteria](https://lowob.com/news/#2026-10-28-aicpa-proposes-updated-soc-2-trust-services-criteria) An exposure draft, so the criteria can still change. AI vendors in security review should know it is coming.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources and notes

- [Gartner, Gartner Predicts 30% of Generative AI Projects Will Be Abandoned After Proof of Concept By End of 2025](https://www.gartner.com/en/newsroom/press-releases/2024-07-29-gartner-predicts-30-percent-of-generative-ai-projects-will-be-abandoned-after-proof-of-concept-by-end-of-2025), July 29, 2024. Analyst prediction. Gartner's later article puts the outcome higher.
- [Gartner, Why 50% of GenAI Projects Fail](https://www.gartner.com/en/articles/genai-project-failure), January 26, 2026. Analyst article with the abandonment rate at the end of 2025.
- [Andreessen Horowitz, How 100 Enterprise CIOs Are Building and Buying Gen AI in 2025](https://a16z.com/ai-enterprise-2025/), June 10, 2025. Investor research; 100 CIOs, data as of May 2025.
- [Menlo Ventures, 2025: The State of Generative AI in the Enterprise](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/), December 9, 2025. Investor research; 495 US enterprise AI decision makers.
- [Cloud Security Alliance, AI Controls Matrix v1.1](https://cloudsecurityalliance.org/blog/2026/07/14/ai-controls-matrix-v1-1-strengthening-the-foundation-for-trustworthy-ai), July 14, 2026. Standards body announcement; mapping figures are CSA's own.
- [Mitratech, SIG 2026: Key Updates and Considerations](https://mitratech.com/resource-hub/blog/sig-2026-key-updates-and-considerations/), March 5, 2026. Vendor blog summarizing the Shared Assessments release; the primary SIG pages require a login.
- [AICPA and CIMA, AICPA proposes update of SOC 2 trust services criteria](https://www.aicpa-cima.com/news/article/aicpa-proposes-update-of-soc-2-r-trust-services-criteria-to-enhance-the-relevance-usability-and-value-of-cpas-reports), October 28, 2026. Exposure draft; the criteria may change before adoption.
- The security pack, success test and checklist are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Pilot That Survives Security Review. **lowob**. Published April 9, 2026, updated December 23, 2026. [https://lowob.com/research/the-pilot-that-survives-security-review/](https://lowob.com/research/the-pilot-that-survives-security-review/)

BibTeX

```
@online{lowob2026thepilotthatsurvivessecu,
  author  = {{lowob RESEARCH}},
  title   = {The Pilot That Survives Security Review},
  organization = {lowob},
  date    = {2026-04-09},
  urldate = {2026-04-09},
  url     = {https://lowob.com/research/the-pilot-that-survives-security-review/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added MIT's much lower production figure beside Menlo Ventures' 47%, because they count different things.
- December 23, 2026: Replaced Gartner's 2024 prediction with its later figure of at least 50% of generative AI projects abandoned after proof of concept.
- Apr 9, 2026: First published.

## Next move

This week, download the AI-CAIQ and start on its 320 questions, in plain language and with a date on the front. Then turn your answers into the six-section pack and send it before the buyer asks.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
