# EU AI Act Fundamental Rights Impact Assessment: Who Must Do One Under Article 27, and What It Contains

Source: https://lowob.com/research/eu-ai-act-fundamental-rights-impact-assessment/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: Article 27 of the EU AI Act, paragraph by paragraph: which deployers must do a fundamental rights impact assessment, its six contents, and the draft template.

Under Article 27 of the EU AI Act, three groups of deployers must assess a high-risk system's impact on fundamental rights before first use: public bodies, private entities providing public services, and anyone using AI for credit scoring or for life and health insurance pricing. The assessment has **six required elements**, and the results go to the market surveillance authority.

**IN SHORT:** The FRIA is a duty for deployers, done once before first use and updated when something changes, and it can reuse parts of a GDPR data protection impact assessment. The AI Office has published a draft questionnaire template, which wasn't final when last checked and is open for feedback until January 15, 2027.

**What this means for 2027:** Article 27 applies from December 2, 2027 for Annex III systems, and ones already on the market before then are covered only if they're [substantially modified](https://lowob.com/research/eu-ai-act-after-the-omnibus/). If you're a lender or a life or health insurer using AI in those decisions, plan the assessment into your 2027 budget, and your vendors should expect requests for the information behind it.

This page is research, not legal advice. Check the source text and your counsel before you rely on it.

## Key facts

| Item | Detail | Source |
| --- | --- | --- |
| Article | 27, Fundamental rights impact assessment for high-risk AI systems | EU AI Act |
| Applies from | December 2, 2027 for Annex III systems | artificialintelligenceact.eu |
| When | Before first use; updated when an element changes | Art. 27(2) |
| Required elements | Six, points (a) to (f) | Art. 27(1) |
| Notification | Results to the market surveillance authority, using the template questionnaire | Art. 27(3) |
| Template | Draft published for consultation by the AI Office on November 16, 2026; feedback open until January 15, 2027; seven sections; not adopted | European Commission; LexisNexis, November 16, 2026; Pearl Cohen, November 30, 2026 |
| Checked | December 9, 2026 |  |

## Who must do a FRIA?

Article 27(1) applies to deployers of high-risk systems under Article 6(2), which covers the systems listed in Annex III, in three groups. Systems used in critical infrastructure (Annex III point 2) are excluded.

| Deployer | FRIA under Art. 27(1)? | Basis |
| --- | --- | --- |
| Body governed by public law using an Annex III system | Yes, unless the system is in critical infrastructure | 27(1) |
| Private entity providing public services, using an Annex III system | Yes, same exception | 27(1) |
| Any deployer evaluating creditworthiness or setting credit scores for individuals | Yes | 27(1); Annex III 5(b), fraud detection excluded |
| Any deployer doing risk assessment and pricing for life and health insurance | Yes | 27(1); Annex III 5(c) |
| Private company using an Annex III system for hiring, with no public service role | Not under 27(1), in **lowob**'s reading | Not in the three groups |
| Provider (vendor) of the system | No; provider duties apply instead | Article 27 binds deployers |

In similar cases, a deployer may rely on a FRIA the provider has already carried out (27(2)), which gives vendors a reason to prepare one for their standard deployment.

## What must the assessment contain?

1. **(a)** The deployer's processes in which the system will be used, in line with its intended purpose.
2. **(b)** The period of time and frequency of intended use.
3. **(c)** The categories of people and groups likely to be affected.
4. **(d)** The specific risks of harm to those groups, taking account of the provider's Article 13 information.
5. **(e)** The human oversight measures, according to the instructions for use.
6. **(f)** What happens if the risks materialize, including internal governance and complaint mechanisms.

![Three steps of the EU AI Act fundamental rights impact assessment: assess six elements before first use (Art. 27(1) and (2)), notify the market surveillance authority (27(3)), update when any element changes (27(2)). Reuse a DPIA where it covers the ground (27(4)).](https://lowob.com/research/eu-ai-act-fundamental-rights-impact-assessment/chart-fria-steps.svg)

## What happens after the assessment?

Once it's done, the deployer notifies the market surveillance authority of the results and submits the filled-in questionnaire template (27(3)), though Article 46(1) allows an exemption in specific cases. If a GDPR Article 35 data protection impact assessment already meets any of the obligations, the deployer may cross-reference its relevant sections or include the relevant parts in the FRIA (27(4)). That wording comes from the [Digital Omnibus on AI](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202601744), in force since July 27, 2026. It replaced a line that only said the FRIA complements the DPIA, so check that the copy of the Act you're using is current. The AI Office develops the questionnaire, which may be automated and has to leave room for those cross-references where relevant (27(5)).

According to LexisNexis on November 16, 2026, the draft template follows the structure of Article 27(1). Pearl Cohen's November 30 summary lists seven sections, which are general information, context and frequency of use, affected groups, risks of harm (data protection first, then other rights, rated before and after mitigation), human oversight, measures if risks materialize, and a conclusion. It also notes that the Commission hasn't adopted or endorsed the draft. [The Commission](https://digital-strategy.ec.europa.eu/en/news/commission-seeks-feedback-draft-template-fundamental-rights-impact-assessment-under-ai-act) is taking feedback until January 15, 2027 and hasn't given a date for the final version, so if the questions don't fit how your business works, now is the time to say so.

## Worked example

Illustrative. Say a bank in Germany plans to deploy a vendor's credit-scoring system for personal loans in 2028. That's Annex III point 5(b), so a FRIA is due before first use. The bank describes the loan process (a), expected daily use (b), applicant groups (c), and risks such as lower approval rates for thin-file applicants, using the vendor's Article 13 information (d). It names the credit officers who can override (e) and the complaint route and correction process (f). The privacy sections point to the existing DPIA, and the results go to the authority on the official template.

## What lowob would do

If you're a deployer, check every system against the three groups now, and start from your DPIA. If you're a vendor, prepare a FRIA input pack for your standard deployment, since 27(2) lets customers rely on it in similar cases. For the side-by-side with a DPIA see [FRIA vs DPIA](https://lowob.com/research/fria-vs-dpia/), and for other impact assessments see [what is an AI impact assessment](https://lowob.com/research/what-is-an-ai-impact-assessment/). The [Article 26 checklist](https://lowob.com/research/eu-ai-act-article-26-deployer-checklist/) and the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) cover the rest of the deployer file.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=eu-ai-act-fundamental-rights-impact-assessment)

## Common questions

### Who needs a fundamental rights impact assessment under the EU AI Act?

Deployers of Annex III high-risk AI that are public bodies or private entities providing public services (except for critical infrastructure systems), and any deployer using AI for individual credit scoring or for life and health insurance risk assessment and pricing.

### What does a FRIA contain?

Six elements under Article 27(1): the processes where the system is used, period and frequency of use, affected groups, specific risks of harm, human oversight measures, and measures if risks materialize, including complaint mechanisms.

### Is there an official FRIA template?

Not a final one yet. Article 27(5) asks the AI Office to develop a questionnaire template, and a draft was published for consultation on November 16, 2026, with feedback open until January 15, 2027. When checked on December 9, 2026, it had not been adopted.

### Can a DPIA replace a FRIA?

Not entirely. Where a GDPR data protection impact assessment already meets some of the Article 27 obligations, you can cross-reference it or include the relevant parts, but the FRIA still has to cover everything else in Article 27(1).

## Sources

- [EU AI Act, Article 27: Fundamental rights impact assessment](https://artificialintelligenceact.eu/article/27/)
- [EU AI Act, Annex III: High-risk AI systems](https://artificialintelligenceact.eu/annex/3/)
- [EU AI Act, Article 26: Obligations of deployers of high-risk AI systems](https://artificialintelligenceact.eu/article/26/)
- [LexisNexis: Commission seeks feedback on draft FRIA template, November 16, 2026](https://www.lexisnexis.co.uk/legal/news/commission-seeks-feedback-on-draft-fundamental-rights-impact-assessment-template-under-eu-ai-act)
- [Pearl Cohen: EU AI Office publishes draft FRIA template, November 30, 2026](https://www.pearlcohen.com/eu-ai-office-publishes-draft-template-for-ai-act-fundamental-rights-impact-assessments/)
- [European Commission: feedback on the draft FRIA template, open until January 15, 2027](https://digital-strategy.ec.europa.eu/en/news/commission-seeks-feedback-draft-template-fundamental-rights-impact-assessment-under-ai-act)
- [Regulation (EU) 2026/1744 (Digital Omnibus on AI), which amended Article 27(4) and (5)](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202601744)
- [**lowob** RESEARCH: FRIA vs DPIA](https://lowob.com/research/fria-vs-dpia/)
- [**lowob** RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how the rules treat systems already on the market.
- December 23, 2026: Updated the DPIA rule to the amended Article 27(4) and added the January 15, 2027 deadline for feedback on the draft template.
- Dec 9, 2026: Published.
