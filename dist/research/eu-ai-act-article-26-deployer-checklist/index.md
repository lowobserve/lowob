# EU AI Act Article 26 Deployer Checklist: All 12 Paragraphs, the Evidence to Keep, and the Financial Services Carve-Outs

Source: https://lowob.com/research/eu-ai-act-article-26-deployer-checklist/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: EU AI Act Article 26 paragraph by paragraph: what deployers of high-risk AI must do, the evidence to keep, and two carve-outs for financial institutions.

Article 26 of the EU AI Act sets the obligations of organizations that use high-risk AI. It has 12 paragraphs, and **9 of them put a duty on a typical private-sector deployer**, from following the instructions for use to telling people that high-risk AI is involved in decisions about them. It applies from December 2, 2027 for Annex III systems.

**IN SHORT:** Most of Article 26 is operational: use it as instructed, put competent people in charge of oversight, watch it, keep the logs, tell workers and affected people, and stop it if it looks risky. Banks and other financial institutions get two carve-outs, for monitoring and for where logs are kept.

**What this means for 2027:** Annex III deployers, including lenders that score credit and insurers that price life and health cover, have 12 months to put these duties in place. Expect procurement to ask vendors for the instructions for use and oversight design during 2027.

This page is research, not legal advice. Check the source text and your counsel before you rely on it.

## Key facts

| Item | Detail |
| --- | --- |
| Article | 26, Obligations of deployers of high-risk AI systems |
| Paragraphs | 12 |
| Applies from | December 2, 2027 (Annex III systems); August 2, 2028 (Annex I systems) |
| Log retention | At least six months, unless other Union or national law provides otherwise |
| Financial institution carve-outs | 26(5) monitoring met through governance rules; 26(6) logs kept within financial services documentation |
| Text checked | artificialintelligenceact.eu, December 9, 2026 |

## What does each paragraph require?

| Paragraph | Duty (summarized) | Evidence to keep | Financial institutions and scope notes |
| --- | --- | --- | --- |
| 26(1) | Use the system according to the provider's instructions for use, with appropriate technical and organizational measures | Instructions for use on file; a procedure that follows them |  |
| 26(2) | Assign human oversight to people with the necessary competence, training, authority and support | Named overseers, training records, written authority to stop |  |
| 26(3) | Saving clause: other legal duties and the deployer's freedom to organize oversight are unaffected | None |  |
| 26(4) | Where you control input data, make sure it is relevant and sufficiently representative for the intended purpose | Input data review |  |
| 26(5) | Monitor operation; tell the provider; if use may present a risk, inform the provider and authority and suspend use; report serious incidents | Monitoring log, suspension decisions, incident reports | Monitoring duty met through financial services governance rules |
| 26(6) | Keep automatically generated logs under your control, at least six months unless other law says otherwise | Log retention rule | Keep logs within financial services documentation |
| 26(7) | Employers inform workers' representatives and affected workers before workplace use | Notices sent, with dates |  |
| 26(8) | Public authorities and EU bodies comply with Article 49 registration; don't use unregistered systems | Registration check | Public bodies only |
| 26(9) | Use the provider's Article 13 information for any data protection impact assessment | DPIA referencing provider information |  |
| 26(10) | Rules for post-remote biometric identification in criminal investigations | Authorization records | Law enforcement only |
| 26(11) | For Annex III systems that make or assist decisions about people, inform those people that high-risk AI is used | Notice text and where it appears |  |
| 26(12) | Cooperate with competent authorities | Contact point and response log |  |

Paragraphs 3, 8 and 10 rarely bind a private firm: 3 is a saving clause, 8 covers public authorities and 10 covers law enforcement use of post-remote biometric identification.

## Who is a deployer?

The organization using a high-risk system under its own authority, as opposed to the provider that builds it and places it on the market. A bank that licenses a vendor's credit-scoring model is the deployer; the vendor is the provider. Credit scoring of individuals (excluding fraud detection) and risk assessment and pricing for life and health insurance are both Annex III high-risk uses, under point 5(b) and 5(c).

## Which duties take the most work?

**26(2), oversight.** Naming people is easy. Showing that they have the competence, training, authority and support to act takes records: training completed, written authority to suspend, and time in their week to do it.

**26(5), monitor and suspend.** The deployer must suspend use when it has reason to believe the system may present a risk, and tell the provider and the market surveillance authority. That requires a monitoring signal someone reads and a suspension path that works. Our [kill switch explainer](https://lowob.com/research/what-is-an-ai-kill-switch/) covers the second half.

**26(11), tell affected people.** Where an Annex III system makes or assists decisions about a person, the person must be told. Put the notice where the customer sees the decision, and keep a copy of the wording with its date.

Article 27 adds a fundamental rights impact assessment for some deployers, including credit and life and health insurance; see our [Article 27 explainer](https://lowob.com/research/eu-ai-act-fundamental-rights-impact-assessment/). Logging detail is in the [logging requirements explainer](https://lowob.com/research/eu-ai-act-logging-requirements/).

## Worked example

Illustrative. A European consumer lender deploys a vendor's credit-scoring system. Its checklist: file the instructions for use (26(1)); name two trained credit officers with authority to halt the system (26(2)); review whether its applicant data matches the population the model was built for (26(4)); route monitoring through its existing governance and record suspension decisions (26(5)); keep the logs inside its lending records (26(6)); notify staff representatives (26(7)); add a sentence to the decision letter saying a high-risk AI system was used (26(11)); and complete the Article 27 assessment before first use.

## What we'd do

Copy the table into your control register, one row per paragraph, with an owner and evidence link for each. Ask every high-risk provider for its instructions for use now, since 26(1), 26(2) and 26(9) all depend on them. The [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) shows how Article 26 lines up with the OCC and NIST controls.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=eu-ai-act-article-26-deployer-checklist)

## Common questions

### What does Article 26 of the EU AI Act require?

It sets the duties of deployers of high-risk AI: use the system as instructed, assign competent human oversight, check input data, monitor and suspend if needed, keep logs at least six months, inform workers and affected people, and cooperate with authorities.

### When does Article 26 apply?

From December 2, 2027 for high-risk systems listed in Annex III, and August 2, 2028 for those covered by Annex I.

### Do banks get special treatment under Article 26?

Two carve-outs. Under 26(5), a financial institution's monitoring duty is treated as met by complying with its internal governance rules under financial services law. Under 26(6), it keeps logs within the documentation required by financial services law.

### Must deployers tell people that AI is used in decisions about them?

Yes, for Annex III high-risk systems that make or assist decisions about natural persons. Article 26(11) requires deployers to inform those people.

## Sources

* [EU AI Act, Article 26: Obligations of deployers of high-risk AI systems](https://artificialintelligenceact.eu/article/26/)
* [EU AI Act, Annex III: High-risk AI systems](https://artificialintelligenceact.eu/annex/3/)
* [EU AI Act, Chapter III: High-risk AI systems](https://artificialintelligenceact.eu/chapter/3/)
* [lowob RESEARCH: EU AI Act logging requirements](https://lowob.com/research/eu-ai-act-logging-requirements/)
* [lowob RESEARCH: The EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/)
* [lowob RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
