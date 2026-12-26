# What Is an AI Impact Assessment? Template, EU FRIA, ISO 42005 and Colorado Compared

Source: https://lowob.com/research/what-is-an-ai-impact-assessment/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-17
Updated: 2026-12-23
Function: Governance

> Summary: An AI impact assessment documents how an AI system could help or harm people. A one-page template, and EU FRIA vs ISO 42005 vs Colorado's 2027 law.

**An AI impact assessment is a documented review of how an AI system could help or harm the people and groups it affects.** You do it before deployment and repeat it when the system, its data or its use changes. Some are already required by law (GDPR's DPIA for high-risk processing), some will be (the EU AI Act's FRIA, from December 2, 2027) and others are voluntary (ISO/IEC 42005).

**IN SHORT:** An impact assessment is about people, and your own company's exposure is a separate exercise. If you're a mid-size company handling EU or UK personal data, the one the law can already require of you is the GDPR data protection impact assessment, whenever the processing is likely to be high risk. The EU fundamental rights assessment has a narrow scope and applies from December 2, 2027, and Colorado no longer requires impact assessments at all under the law that takes effect January 1, 2027.

To see how this lines up with the other frameworks, use the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/): SR 26-2, OCC 2026-54, NIST AI RMF and the EU AI Act on one page.

## Key facts

|  |  |
| --- | --- |
| What it is | A record of an AI system's likely benefits and harms to people, with controls and owners |
| Voluntary standard | ISO/IEC 42005:2025, published May 2025, 39 pages |
| EU legal requirement | Fundamental rights impact assessment (FRIA), AI Act Article 27 |
| When the EU FRIA applies | December 2, 2027 for stand-alone (Annex III) high-risk systems, after the Digital Omnibus on AI (Regulation (EU) 2026/1744, in force July 27, 2026) |
| Colorado | SB 26-189, signed May 14, 2026, effective January 1, 2027: impact assessment duty removed |
| Legal duty already in force | GDPR / UK GDPR Article 35 data protection impact assessment (DPIA) for high-risk processing |
| US federal framework | NIST AI Risk Management Framework 1.0, January 26, 2023, voluntary; successor SI RMF 2.0 in draft since December 9, 2026 |
| Last checked | November 28, 2026. Article 27 and the Colorado rules rechecked December 23, 2026 |

![Key facts on AI impact assessments. An assessment is a record of an AI system's likely benefits and harms to people, with controls and owners. The voluntary standard is ISO/IEC 42005:2025, published May 2025, 39 pages. The EU legal requirement is the fundamental rights impact assessment (FRIA), AI Act Article 27, from December 2, 2027 for stand-alone (Annex III) high-risk systems.](https://lowob.com/assets/research/visuals/what-is-an-ai-impact-assessment-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## What is an AI impact assessment?

An AI impact assessment is a written answer to one question: if we use this AI system this way, what happens to the people on the other end of it? You list who is affected, the benefits and harms they could face, how likely and how severe those are, how humans oversee the system, and what you'll do if harm happens.

A risk assessment is a different exercise, which asks what could go wrong for your organization, like fines, outages or damage to your reputation. An impact assessment asks what could go wrong for the applicant who gets rejected, the employee who gets scored or the customer who gets a wrong answer. Most teams need both, and the evidence overlaps.

ISO/IEC 42005, the international standard, frames it the same way: guidance for assessing how AI systems and their foreseeable uses may affect individuals, groups and society, across the system's lifecycle.

## Which AI impact assessment applies to you?

Which AI impact assessment applies to you depends on where you operate and what the system does, so start with the one the law makes you do and then use a standard to give it structure.

| Framework | Status | Who it covers | When | What it asks for |
| --- | --- | --- | --- | --- |
| **EU AI Act Article 27 (FRIA)** | Mandatory, narrow | Public bodies; private entities providing public services; deployers of high-risk AI for credit scoring or life and health insurance risk and pricing | Before first use; Annex III obligations apply from December 2, 2027 | Six elements (below); notify the market surveillance authority |
| **ISO/IEC 42005:2025** | Voluntary guidance | Any organization that develops, provides or uses AI | Across the lifecycle, with reassessment triggers | Scope, roles, process, thresholds, documentation, approval, review |
| **Colorado SB 26-189** | Law from January 1, 2027 | Developers and deployers of automated decision-making technology used for consequential decisions | From January 1, 2027 | No impact assessment. Notice before use, disclosure within 30 days of an adverse outcome, records kept 3 years |
| **GDPR / UK GDPR Article 35 (DPIA)** | Mandatory for high-risk processing | Anyone processing personal data in a way likely to be high risk | Before processing | Data protection risks to people and the measures to address them |
| **NIST AI RMF** | Voluntary; successor in draft since December 9, 2026 | Any organization | Ongoing | Four functions: Govern, Map, Measure, Manage |

If you already know the law, here's the detail: the FRIA's scope is set by Article 27(1), which ties it to deployer type and to Annex III point 5(b) and (c). Systems in the critical infrastructure area (Annex III point 2) are excluded. A private SaaS company using AI for hiring isn't caught by Article 27 unless it provides a public service.

## What does the EU fundamental rights impact assessment require?

Article 27 lists six elements, and the deployer must notify the market surveillance authority of the results using a template the AI Office is to provide. A draft template went out for consultation in November 2026 and hadn't been adopted when **lowob** checked on December 9, 2026 ([Pearl Cohen](https://www.pearlcohen.com/eu-ai-office-publishes-draft-template-for-ai-act-fundamental-rights-impact-assessments/)).

| Article 27 element | Plain meaning |
| --- | --- |
| (a) Processes | Where in your work the system is used, in line with its intended purpose |
| (b) Period and frequency | How long and how often it's used |
| (c) Affected people | The categories of people and groups likely to be affected |
| (d) Risks of harm | Specific risks to those groups, using the provider's information |
| (e) Human oversight | How oversight works, following the instructions for use |
| (f) If harm happens | Internal governance, complaint routes and remedies |

In practice, the duty applies to first use, and you can rely on an earlier FRIA, or the provider's assessment, for similar cases. You must update it if any element changes. If a GDPR DPIA already covers part of it, you can cross-reference or reuse that part ([amended Article 27(4)](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202601744)).

**What the Digital Omnibus changed.** The Digital Omnibus on AI (Regulation (EU) 2026/1744), published July 24, 2026 and in force July 27, 2026, postponed Chapter III high-risk obligations to December 2, 2027 for stand-alone Annex III systems and August 2, 2028 for systems built into regulated products. The [AI Act Explorer's copy of Article 27](https://artificialintelligenceact.eu/article/27/) marks paragraphs 4 and 5 (the DPIA link and the template) as amended, while paragraph 3, the duty to notify, carries no such mark (checked December 23, 2026). Check the consolidated text before you rely on the exact wording. See [EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/) for the full timeline.

## What happened to Colorado's impact assessment requirement?

Colorado's impact assessment requirement is gone. The state's 2024 AI Act (SB 24-205) would have required deployers of high-risk AI to run annual impact assessments and keep a risk management program, starting June 30, 2026, but that law never took effect.

SB 26-189, signed by Governor Jared Polis on May 14, 2026, repealed and replaced it. The new law takes effect January 1, 2027. According to the [Colorado General Assembly's bill page](https://leg.colorado.gov/bills/sb26-189), Ropes & Gray and Shook, Hardy & Bacon:

- **Removed:** annual impact assessments, the risk management program and the duty of care.
- **Developers must** give deployers documentation on intended uses, known limitations, training data categories and monitoring, and keep records for three years.
- **Deployers must** give consumers notice before using covered automated decision-making technology for a consequential decision, send a disclosure within 30 days of an adverse outcome, and keep records for three years.
- **Consumers can** ask to correct inaccurate personal data and, where commercially reasonable, ask for meaningful human review.
- **Enforcement** is by the Attorney General only, with no private right of action. There's a 60-day cure period where a cure is possible, for actions brought before January 1, 2030, but it doesn't cover knowing or repeated violations. The Attorney General adopted the rules on November 19, 2026. They take effect January 14, 2027, and the office says it won't bring ADMT enforcement for the first three months after that ([Colorado Attorney General](https://coag.gov/app/uploads/2026/12/2026.12.11-ADMT-Chatbot-Cover-Letter_.pdf)).

It still makes sense to do an assessment for Colorado, because the 30-day disclosure asks you to explain the technology's role in a decision, and you can't do that well if you never mapped it. A light one is the cheapest way to have the answer ready. The [Colorado AI Act 2027](https://lowob.com/research/colorado-ai-act-2027/) page covers the new duties in detail.

## A one-page AI impact assessment template

This is the proportionate version **lowob** would use for each AI use case. It covers the Article 27 elements, maps to ISO/IEC 42005's structure and gives you the facts Colorado's disclosure needs.

| Section | What to write | Maps to |
| --- | --- | --- |
| 1. System and purpose | What the system is, the vendor and model, the decision or task it supports | FRIA (a); ISO scope |
| 2. Use pattern | Who uses it, how often, for how long | FRIA (b) |
| 3. Affected people | Groups affected, including people who never see the system | FRIA (c) |
| 4. Impacts | Benefits and harms per group, each rated for likelihood and severity | FRIA (d); ISO impacts |
| 5. Human oversight | Who reviews outputs, when, with what authority to override | FRIA (e) |
| 6. Controls | Testing, monitoring, limits, data checks | ISO; NIST Manage |
| 7. If harm happens | Complaints route, correction, human review, notice | FRIA (f); Colorado disclosure and review |
| 8. Reassessment triggers | New data, users, model version, law, complaint pattern | ISO triggers; FRIA update duty |
| 9. Owner and review date | One named person; next review date | ISO approval and review |
| 10. Linked documents | DPIA, vendor documentation, test results | Article 27(4) cross-reference |

**Worked example (illustrative):** a lender uses an AI model to recommend credit limits for small-business applicants in the EU.

- **Purpose:** recommends a credit limit; an underwriter approves it.
- **Affected people:** applicants, including sole traders whose personal finances are assessed.
- **Main harm:** systematically lower limits for newer businesses with thin credit files. Likelihood medium, severity high.
- **Oversight:** underwriters must review every recommendation below a set threshold, with authority to override.
- **Triggers:** vendor model update, a new applicant country, or override rate moving by more than 10 points in a quarter.
- **Legal note:** credit scoring of individuals is an Annex III point 5(b) use, so this lender would need a FRIA before first use once the high-risk rules apply, plus a DPIA.

## What are the reassessment triggers?

An assessment is out of date as soon as something changes, so write the triggers down and nobody has to remember them.

- [ ] New data source or training data
- [ ] New users, new countries or a new use of the same system
- [ ] A new model version from your vendor, even if you changed nothing
- [ ] A change in law or regulator guidance
- [ ] A pattern of complaints, appeals or overrides
- [ ] The scheduled review date

The vendor update is the easy one to miss, because your system's behavior can change overnight with no change on your side.

## What lowob would do

1. List every AI system you're using and mark the ones that make or shape decisions about people.
2. For each of those, check whether a DPIA is required. The ICO's examples of likely high-risk processing include AI combined with another risk factor, and automated decisions about access to services.
3. Check whether you're in FRIA scope, which means a public body, a public service provider, or anyone deploying high-risk AI for credit scoring or life and health insurance pricing. If you are, put December 2, 2027 in the plan.
4. Pick your highest-impact use case and fill in the one-page template for it this week, with a named owner.
5. For Colorado, draft your pre-use notice and your 30-day adverse-outcome disclosure now, and then check both against the Attorney General's rules, which take effect January 14, 2027.

## Common questions

### What is an AI impact assessment?

An AI impact assessment is a documented review of how an AI system could help or harm the people and groups it affects. You do it before you deploy the system and repeat it when the system, its data or its use changes. The focus is on people, and risk to your company is a separate exercise.

### Is an AI impact assessment required by law?

An AI impact assessment is sometimes required by law. The EU AI Act requires a fundamental rights impact assessment from certain deployers of high-risk systems, now from December 2, 2027, and under GDPR a data protection impact assessment is often required for AI that processes personal data. ISO/IEC 42005 and the NIST framework are voluntary.

### Does Colorado's AI law require impact assessments?

No, Colorado's AI law doesn't require impact assessments any more. SB 26-189, signed May 14, 2026 and effective January 1, 2027, replaced the 2024 law and removed the duty to run annual impact assessments and keep a risk management program. The duties around notice, adverse-outcome disclosure and record-keeping are still there.

### What is the difference between an AI impact assessment and a risk assessment?

A risk assessment asks what could go wrong for your organization, while an impact assessment asks what could happen to the people and groups the system affects. Most teams need both, and a lot of the evidence is the same.

### What is a FRIA under the EU AI Act?

A FRIA is a fundamental rights impact assessment under Article 27 of the EU AI Act. Public bodies, private providers of public services, and deployers using high-risk AI for credit scoring or life and health insurance pricing must do one before first use and notify the market surveillance authority of the results.

### What is ISO/IEC 42005?

ISO/IEC 42005 is the international standard for AI system impact assessment, published in May 2025. It gives guidance on how to assess the impacts of an AI system on individuals, groups and society across its lifecycle, and it's neither a law nor a certification standard.

### How often should an AI impact assessment be updated?

Update an AI impact assessment whenever one of the triggers comes up, which means new data, new users or uses, a new model version, a change in law or a pattern of complaints. Set a review date too, at least yearly, because vendor model updates can change behavior without any change on your side.

### Can one assessment cover the DPIA and the FRIA?

Partly. Article 27 lets a deployer cross-reference or reuse parts of a GDPR data protection impact assessment. You can keep one document with sections for each.

In this series · AI governance

- [What Is AI Governance?](https://lowob.com/research/what-is-ai-governance/) Definition hub
- [AI Governance Framework Template for Mid-Size Financial Firms](https://lowob.com/research/ai-governance-framework-template/) Template
- [What Is an AI Audit Trail?](https://lowob.com/research/what-is-an-ai-audit-trail/) Definition: audit trail
- [AI Audit Trail Checklist: What to Log for Every AI Decision](https://lowob.com/research/ai-audit-trail-checklist/) Checklist
- [Top 5 AI Governance and Audit-Trail Tools](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/) Tools
- [What Is the NIST AI Risk Management Framework (AI RMF)?](https://lowob.com/research/what-is-the-nist-ai-risk-management-framework/) NIST AI RMF

## Next move

Fill in the one-page template this week for one AI use case you already have live, then check your dates against [Colorado AI Act 2027](https://lowob.com/research/colorado-ai-act-2027/) and [the EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [ISO: ISO/IEC 42005:2025, AI system impact assessment](https://www.iso.org/standard/42005)
- [CMS: ISO/IEC 42005:2025, a new blueprint for legal and commercial leaders (September 3, 2025)](https://cms.law/en/gbr/legal-updates/iso-iec-42005-2025-a-new-blueprint-for-legal-and-commercial-leaders-navigating-ai-risk-and-governance)
- [European Commission AI Act Service Desk: Article 27, fundamental rights impact assessment](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-27)
- [AI Act Explorer: Article 27 text](https://artificialintelligenceact.eu/article/27/)
- [Pearl Cohen: EU AI Office publishes draft FRIA template (November 30, 2026)](https://www.pearlcohen.com/eu-ai-office-publishes-draft-template-for-ai-act-fundamental-rights-impact-assessments/)
- [White & Case: EU AI Omnibus enters into force, amending the AI Act (July 2026)](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act)
- [Council of the EU via EEAS: Council gives final green light to simplify AI rules (June 30, 2026)](https://eeas.europa.eu/delegations/chile/artificial-intelligence-council-gives-final-green-light-simplify-and-streamline-rules_en)
- [Ropes & Gray: Colorado scales back AI law (May 2026)](https://www.ropesgray.com/en/insights/alerts/2026/05/colorado-scales-back-ai-law-with-targeted-implications-for-health-care)
- [Shook, Hardy & Bacon: Colorado hits reset on AI regulation (May 2026)](https://www.shb.com/intelligence/newsletters/pds/hansen-mccarthy-may-2026-colorado-hits-reset-ai)
- [Colorado General Assembly: SB 26-189 bill page](https://leg.colorado.gov/bills/sb26-189)
- [Colorado Attorney General: cover letter on the adopted rules (December 2026)](https://coag.gov/app/uploads/2026/12/2026.12.11-ADMT-Chatbot-Cover-Letter_.pdf)
- [ICO: Examples of processing likely to result in high risk](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/examples-of-processing-likely-to-result-in-high-risk)
- [NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)

Last checked November 28, 2026, with Article 27 and the Colorado rules rechecked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an AI Impact Assessment? Template, EU FRIA, ISO 42005 and Colorado Compared. **lowob**. Published September 17, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-an-ai-impact-assessment/](https://lowob.com/research/what-is-an-ai-impact-assessment/)

BibTeX

```
@online{lowob2026whatisanaiimpactassessme,
  author  = {{lowob RESEARCH}},
  title   = {What Is an AI Impact Assessment? Template, EU FRIA, ISO 42005 and Colorado Compared},
  organization = {lowob},
  date    = {2026-09-17},
  urldate = {2026-11-28},
  url     = {https://lowob.com/research/what-is-an-ai-impact-assessment/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Removed a line from the older text of Article 27(4) saying the FRIA complements the DPIA, which the 2026 amendment dropped.
- December 23, 2026: Corrected when the EU fundamental rights assessment applies, added the status of its draft template, and cited the Colorado bill and Attorney General letter for the 2027 dates.
- Nov 28, 2026: Updated EU dates for the Digital Omnibus (Annex III high-risk obligations from December 2, 2027); corrected Colorado to SB 26-189, effective January 1, 2027, which removes the impact assessment duty; added an FRIA vs ISO 42005 vs Colorado vs DPIA comparison, an Article 27 element table, a one-page template with a worked example, a trigger checklist and an expanded FAQ.
- Nov 28, 2026: Rechecked ISO 42005, Article 27, the Omnibus dates, Colorado SB 26-189 and ICO examples against sources (all current); noted NIST is revising the AI RMF; added no private right of action and the 2030 cure-period sunset for Colorado; named the amended Article 27 paragraphs.
- Nov 17, 2026: Updated.
