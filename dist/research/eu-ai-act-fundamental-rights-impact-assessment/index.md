# EU AI Act Fundamental Rights Impact Assessment: Who Must Do One Under Article 27, and What It Contains

Source: https://lowob.com/research/eu-ai-act-fundamental-rights-impact-assessment/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Article 27 of the EU AI Act, paragraph by paragraph: which deployers must do a fundamental rights impact assessment, its six contents, and the draft template.

Under Article 27 of the EU AI Act, three groups of deployers must assess a high-risk system's impact on fundamental rights before first use: public bodies, private entities providing public services, and anyone using AI for credit scoring or for life and health insurance pricing. The assessment has **six required elements**, and the results go to the market surveillance authority.

**IN SHORT:** The FRIA is a deployer duty, done once before first use and updated when something changes. It can build on a GDPR data protection impact assessment. The AI Office has published a draft questionnaire template for consultation; it was not final when we checked.

**What this means for 2027:** Article 27 applies from December 2, 2027 for Annex III systems. Lenders and life and health insurers using AI in those decisions should plan the assessment into 2027 budgets, and their vendors should expect requests for the information behind it.

This page is research, not legal advice. Check the source text and your counsel before you rely on it.

## Key facts

| Item | Detail | Source |
| --- | --- | --- |
| Article | 27, Fundamental rights impact assessment for high-risk AI systems | EU AI Act |
| Applies from | December 2, 2027 for Annex III systems | artificialintelligenceact.eu |
| When | Before first use; updated when an element changes | Art. 27(2) |
| Required elements | Six, points (a) to (f) | Art. 27(1) |
| Notification | Results to the market surveillance authority, using the template questionnaire | Art. 27(3) |
| Template | Draft published for consultation by the AI Office; seven sections; not adopted | LexisNexis, November 16, 2026; Pearl Cohen, November 30, 2026 |
| Checked | December 9, 2026 |  |

## Who must do a FRIA?

Article 27(1) applies to deployers of high-risk systems under Article 6(2), which covers the systems listed in Annex III, in three groups. Systems used in critical infrastructure (Annex III point 2) are excluded.

| Deployer | FRIA under Art. 27(1)? | Basis |
| --- | --- | --- |
| Body governed by public law using an Annex III system | Yes, unless the system is in critical infrastructure | 27(1) |
| Private entity providing public services, using an Annex III system | Yes, same exception | 27(1) |
| Any deployer evaluating creditworthiness or setting credit scores for individuals | Yes | 27(1); Annex III 5(b), fraud detection excluded |
| Any deployer doing risk assessment and pricing for life and health insurance | Yes | 27(1); Annex III 5(c) |
| Private company using an Annex III system for hiring, with no public service role | Not under 27(1), in our reading | Not in the three groups |
| Provider (vendor) of the system | No; provider duties apply instead | Article 27 binds deployers |

A deployer may rely on a FRIA the provider already carried out, in similar cases (27(2)). That gives vendors a reason to prepare one for their standard deployment.

## What must the assessment contain?

1. **(a)** The deployer's processes in which the system will be used, in line with its intended purpose.
2. **(b)** The period of time and frequency of intended use.
3. **(c)** The categories of people and groups likely to be affected.
4. **(d)** The specific risks of harm to those groups, taking account of the provider's Article 13 information.
5. **(e)** The human oversight measures, according to the instructions for use.
6. **(f)** What happens if the risks materialize, including internal governance and complaint mechanisms.

## What happens after the assessment?

The deployer notifies the market surveillance authority of the results, submitting the filled-in questionnaire template (27(3)); Article 46(1) allows an exemption in specific cases. If any obligation is already met through a GDPR Article 35 data protection impact assessment, the FRIA cross-references the relevant sections and complements it (27(4), marked as amended on the site we checked). The AI Office develops the questionnaire, which may be automated (27(5)).

The draft template follows the structure of Article 27(1), according to LexisNexis on November 16, 2026. Pearl Cohen's November 30 summary lists seven sections: general information, context and frequency of use, affected groups, risks of harm (data protection first, then other rights, rated before and after mitigation), human oversight, measures if risks materialize, and a conclusion. It notes the draft has not been adopted or endorsed by the Commission.

## Worked example

Illustrative. A bank in Germany plans to deploy a vendor's credit-scoring system for personal loans in 2028. That is Annex III point 5(b), so a FRIA is due before first use. The bank describes the loan process (a), expected daily use (b), applicant groups (c), and risks such as lower approval rates for thin-file applicants, using the vendor's Article 13 information (d). It names the credit officers who can override (e) and the complaint route and correction process (f). The privacy sections point to the existing DPIA. The results go to the authority on the official template.

## What we'd do

Deployers: check every system against the three groups now, and start from your DPIA. Vendors: prepare a FRIA input pack for your standard deployment, since 27(2) lets customers rely on it in similar cases. For the side-by-side with a DPIA see [FRIA vs DPIA](https://lowob.com/research/fria-vs-dpia/); for other impact assessments see [what is an AI impact assessment](https://lowob.com/research/what-is-an-ai-impact-assessment/). The [Article 26 checklist](https://lowob.com/research/eu-ai-act-article-26-deployer-checklist/) and the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) cover the rest of the deployer file.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=eu-ai-act-fundamental-rights-impact-assessment)

## Common questions

### Who needs a fundamental rights impact assessment under the EU AI Act?

Deployers of Annex III high-risk AI that are public bodies or private entities providing public services (except for critical infrastructure systems), and any deployer using AI for individual credit scoring or for life and health insurance risk assessment and pricing.

### What does a FRIA contain?

Six elements under Article 27(1): the processes where the system is used, period and frequency of use, affected groups, specific risks of harm, human oversight measures, and measures if risks materialize, including complaint mechanisms.

### Is there an official FRIA template?

Article 27(5) asks the AI Office to develop a questionnaire template. A draft was published for consultation in November 2026; when we checked on December 9, 2026, it had not been adopted.

### Can a DPIA replace a FRIA?

Not entirely. Where a GDPR data protection impact assessment already meets some Article 27 obligations, the FRIA can cross-reference it and complements it.

## Sources

* [EU AI Act, Article 27: Fundamental rights impact assessment](https://artificialintelligenceact.eu/article/27/)
* [EU AI Act, Annex III: High-risk AI systems](https://artificialintelligenceact.eu/annex/3/)
* [EU AI Act, Article 26: Obligations of deployers of high-risk AI systems](https://artificialintelligenceact.eu/article/26/)
* [LexisNexis: Commission seeks feedback on draft FRIA template, November 16, 2026](https://www.lexisnexis.co.uk/legal/news/commission-seeks-feedback-on-draft-fundamental-rights-impact-assessment-template-under-eu-ai-act)
* [Pearl Cohen: EU AI Office publishes draft FRIA template, November 30, 2026](https://www.pearlcohen.com/eu-ai-office-publishes-draft-template-for-ai-act-fundamental-rights-impact-assessments/)
* [lowob RESEARCH: FRIA vs DPIA](https://lowob.com/research/fria-vs-dpia/)
* [lowob RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
