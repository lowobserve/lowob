# What Is an AI Impact Assessment? Template, EU FRIA, ISO 42005 and Colorado Compared

Source: https://lowob.com/research/what-is-an-ai-impact-assessment/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-09-17
Updated: 2026-12-08
Function: Governance

> Summary: An AI impact assessment documents how an AI system could help or harm people. A one-page template, and EU FRIA vs ISO 42005 vs Colorado's 2027 law.

<section id="answer">

**An AI impact assessment is a documented review of how an AI system could help or harm the people and groups it affects.** You do it before deployment and repeat it when the system, its data or its use changes. It's required in some cases (the EU AI Act's FRIA, GDPR's DPIA) and voluntary in others (ISO/IEC 42005).

</section>

**IN SHORT:** Focus on people. Your own exposure is a separate exercise. For most mid-size companies, the assessment the law actually requires today is the GDPR data protection impact assessment. The EU fundamental rights assessment has a narrow scope and applies from December 2, 2027. Colorado no longer requires impact assessments at all under the law that takes effect January 1, 2027.

To see how this lines up with the other frameworks, use the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/): SR 26-2, OCC 2026-54, NIST AI RMF and the EU AI Act on one page.

## Key facts

| | |
|---|---|
| What it is | A record of an AI system's likely benefits and harms to people, with controls and owners |
| Voluntary standard | ISO/IEC 42005:2025, published May 2025, 39 pages |
| EU legal requirement | Fundamental rights impact assessment (FRIA), AI Act Article 27 |
| When the EU FRIA applies | December 2, 2027 for stand-alone (Annex III) high-risk systems, after the Digital Omnibus on AI (Regulation (EU) 2026/1744, in force July 27, 2026) |
| Colorado | SB 26-189, signed May 14, 2026, effective January 1, 2027: impact assessment duty removed |
| Most common legal duty today | GDPR / UK GDPR Article 35 data protection impact assessment (DPIA) for high-risk processing |
| US federal framework | NIST AI Risk Management Framework 1.0, January 26, 2023, voluntary; NIST says it is being revised |
| Last checked | November 28, 2026 |

![Key numbers: A record of an AI system's likely benefits and harms to people, with controls and owners; ISO/IEC 42005:2025, published May 2025, 39 pages; Fundamental rights impact assessment (FRIA), AI Act Article 27; December 2, 2027 for stand-alone (Annex III) high-risk systems](https://lowob.com/assets/research/visuals/what-is-an-ai-impact-assessment-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## What is an AI impact assessment?

It's a written answer to one question: if we use this AI system this way, what happens to the people on the other end of it? You list who is affected, the benefits and harms they could face, how likely and how severe those are, how humans oversee the system, and what you'll do if harm happens.

It differs from a risk assessment. A risk assessment asks what could go wrong for your organization: fines, outages, reputation. An impact assessment asks what could go wrong for the applicant who gets rejected, the employee who gets scored, the customer who gets a wrong answer. Most teams need both, and the evidence overlaps.

ISO/IEC 42005, the international standard, frames it the same way: guidance for assessing how AI systems and their foreseeable uses may affect individuals, groups and society, across the system's lifecycle.

## Which AI impact assessment applies to you?

Start with the one the law makes you do, then use a standard for structure.

| Framework | Status | Who it covers | When | What it asks for |
|---|---|---|---|---|
| **EU AI Act Article 27 (FRIA)** | Mandatory, narrow | Public bodies; private entities providing public services; deployers of high-risk AI for credit scoring or life and health insurance risk and pricing | Before first use; Annex III obligations apply from December 2, 2027 | Six elements (below); notify the market surveillance authority |
| **ISO/IEC 42005:2025** | Voluntary guidance | Any organization that develops, provides or uses AI | Across the lifecycle, with reassessment triggers | Scope, roles, process, thresholds, documentation, approval, review |
| **Colorado SB 26-189** | Law from January 1, 2027 | Developers and deployers of automated decision-making technology used for consequential decisions | From January 1, 2027 | No impact assessment. Notice before use, disclosure within 30 days of an adverse outcome, records kept 3 years |
| **GDPR / UK GDPR Article 35 (DPIA)** | Mandatory for high-risk processing | Anyone processing personal data in a way likely to be high risk | Before processing | Data protection risks to people and the measures to address them |
| **NIST AI RMF** | Voluntary; under revision | Any organization | Ongoing | Four functions: Govern, Map, Measure, Manage |

If you already know this: the FRIA's scope is set by Article 27(1), which ties it to deployer type and to Annex III point 5(b) and (c). Systems in the critical infrastructure area (Annex III point 2) are excluded. A private SaaS company using AI for hiring isn't caught by Article 27 unless it provides a public service.

## What does the EU fundamental rights impact assessment require?

Article 27 lists six elements, and the deployer must notify the market surveillance authority of the results using a template the AI Office is to provide.

| Article 27 element | Plain meaning |
|---|---|
| (a) Processes | Where in your work the system is used, in line with its intended purpose |
| (b) Period and frequency | How long and how often it's used |
| (c) Affected people | The categories of people and groups likely to be affected |
| (d) Risks of harm | Specific risks to those groups, using the provider's information |
| (e) Human oversight | How oversight works, following the instructions for use |
| (f) If harm happens | Internal governance, complaint routes and remedies |

Three practical points. The duty applies to first use, and you can rely on an earlier FRIA, or the provider's assessment, for similar cases. You must update it if any element changes. And if a GDPR DPIA already covers part of it, you can cross-reference or reuse that part; the Act says the FRIA complements the DPIA.

**What the Digital Omnibus changed.** The Digital Omnibus on AI (Regulation (EU) 2026/1744), published July 24, 2026 and in force July 27, 2026, postponed Chapter III high-risk obligations to December 2, 2027 for stand-alone Annex III systems and August 2, 2028 for systems built into regulated products. The Commission's AI Act Service Desk marks paragraphs 4 and 5 of Article 27 (the DPIA link and the template) as amended by the Omnibus, so check the consolidated text before you rely on the exact notification wording. See [EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/) for the full timeline.

## What happened to Colorado's impact assessment requirement?

It's gone. Colorado's 2024 AI Act (SB 24-205) would have required deployers of high-risk AI to run annual impact assessments and keep a risk management program, starting June 30, 2026. That law never took effect.

SB 26-189, signed by Governor Jared Polis on May 14, 2026, repealed and replaced it. The new law takes effect January 1, 2027. According to Ropes & Gray and Shook, Hardy & Bacon:

- **Removed:** annual impact assessments, the risk management program and the duty of care.
- **Developers must** give deployers documentation on intended uses, known limitations, training data categories and monitoring, and keep records for three years.
- **Deployers must** give consumers notice before using covered automated decision-making technology for a consequential decision, send a disclosure within 30 days of an adverse outcome, and keep records for three years.
- **Consumers can** ask to correct inaccurate personal data and, where commercially reasonable, ask for meaningful human review.
- **Enforcement** is by the Attorney General only, with no private right of action and a 60-day cure period where a cure is possible (Shook, Hardy & Bacon reports the cure period ends January 1, 2030). The AG is due to adopt rules on adverse-outcome disclosures by January 1, 2027.

So why keep doing an assessment for Colorado? Because the 30-day disclosure asks you to explain the technology's role in a decision, and you can't do that well if you never mapped it. A light assessment is the cheapest way to have the answer ready. The Colorado AI Act 2027 page covers the new duties in detail.

## A one-page AI impact assessment template

This is the proportionate version **lowob** would use for each AI use case. It covers the Article 27 elements, maps to ISO/IEC 42005's structure and gives you the facts Colorado's disclosure needs.

| Section | What to write | Maps to |
|---|---|---|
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

The assessment goes stale the moment something changes. Write the triggers down so nobody has to remember them.

- [ ] New data source or training data
- [ ] New users, new countries or a new use of the same system
- [ ] A new model version from your vendor, even if you changed nothing
- [ ] A change in law or regulator guidance
- [ ] A pattern of complaints, appeals or overrides
- [ ] The scheduled review date

The vendor update is the one teams miss. Your system's behavior can change overnight with no change on your side.

## What **lowob** would do

1. List every AI system in use and mark which make or shape decisions about people.
2. For each of those, check whether a DPIA is required. The ICO lists AI combined with another risk factor, and automated decisions about access to services, among its examples of likely high-risk processing.
3. Check whether you're in FRIA scope: public body, public service provider, or credit scoring or life and health insurance pricing. Mark December 2, 2027 in the plan if so.
4. Fill in the one-page template for your highest-impact use case this week, with a named owner.
5. For Colorado, draft your pre-use notice and your 30-day adverse-outcome disclosure now, and watch for the Attorney General's rules.

## Common questions

### What is an AI impact assessment?

A documented review of how an AI system could help or harm the people and groups it affects, done before you deploy it and repeated when the system, its data or its use changes. It focuses on people. Risk to your company is a separate exercise.

### Is an AI impact assessment required by law?

Sometimes. The EU AI Act requires a fundamental rights impact assessment from certain deployers of high-risk systems, now from December 2, 2027. Under GDPR, a data protection impact assessment is often required for AI that processes personal data. ISO/IEC 42005 and the NIST framework are voluntary.

### Does Colorado's AI law require impact assessments?

Not any more. SB 26-189, signed May 14, 2026 and effective January 1, 2027, replaced the 2024 law and removed the duty to run annual impact assessments and keep a risk management program. It keeps notice, adverse-outcome disclosure and record-keeping duties.

### What is the difference between an AI impact assessment and a risk assessment?

A risk assessment asks what could go wrong for your organization. An impact assessment asks what could happen to the people and groups the system affects. Most teams need both, and they share much of the same evidence.

### What is a FRIA under the EU AI Act?

A fundamental rights impact assessment under Article 27. Public bodies, private providers of public services, and deployers using high-risk AI for credit scoring or life and health insurance pricing must do one before first use and notify the market surveillance authority of the results.

### What is ISO/IEC 42005?

An international standard, published in May 2025, giving guidance on how to assess the impacts of an AI system on individuals, groups and society across its lifecycle. It's guidance, not a law, and it isn't a certification standard.

### How often should an AI impact assessment be updated?

Whenever a trigger fires: new data, new users or uses, a new model version, a change in law or a pattern of complaints. Set a review date too, at least yearly, because vendor model updates can change behavior without any change on your side.

### Can one assessment cover the DPIA and the FRIA?

Partly. Article 27 lets a deployer cross-reference or reuse parts of a GDPR data protection impact assessment, and says the FRIA complements it. Many teams keep one document with sections for each.

In this series · AI governance

- [What Is AI Governance?](https://lowob.com/research/what-is-ai-governance/) Definition hub
- [AI Governance Framework Template for Mid-Size Financial Firms](https://lowob.com/research/ai-governance-framework-template/) Template
- [What Is an AI Audit Trail?](https://lowob.com/research/what-is-an-ai-audit-trail/) Definition: audit trail
- [AI Audit Trail Checklist: What to Log for Every AI Decision](https://lowob.com/research/ai-audit-trail-checklist/) Checklist
- [Top 5 AI Governance and Audit-Trail Tools](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/) Tools
- [What Is the NIST AI Risk Management Framework (AI RMF)?](https://lowob.com/research/what-is-the-nist-ai-risk-management-framework/) NIST AI RMF

On the calendar · **groundcontrol**

- Dec 2, 2026 [EU AI Act: new prohibitions and synthetic-content marking apply](https://lowob.com/research/ground-control/regulation/#2-december-2026-under-regulation-eu-2026-1744-article) Rule
- Jan 1, 2027 [Colorado automated decision-making law takes effect](https://lowob.com/research/ground-control/regulation/#1-january-2027-colorado-s-automated-decision-making-tec) Rule

[See every date →](https://lowob.com/research/ground-control/)

## Next move

Fill in the one-page template for one live AI use case this week. Then check your dates against Colorado AI Act 2027 and [the EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [ISO: ISO/IEC 42005:2025, AI system impact assessment](https://www.iso.org/standard/42005)
- [CMS: ISO/IEC 42005:2025, a new blueprint for legal and commercial leaders (September 3, 2025)](https://cms.law/en/gbr/legal-updates/iso-iec-42005-2025-a-new-blueprint-for-legal-and-commercial-leaders-navigating-ai-risk-and-governance)
- [European Commission AI Act Service Desk: Article 27, fundamental rights impact assessment](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-27)
- [AI Act Explorer: Article 27 text](https://artificialintelligenceact.eu/article/27/)
- [White & Case: EU AI Omnibus enters into force, amending the AI Act (July 2026)](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act)
- [Council of the EU via EEAS: Council gives final green light to simplify AI rules (June 30, 2026)](https://eeas.europa.eu/delegations/chile/artificial-intelligence-council-gives-final-green-light-simplify-and-streamline-rules_en)
- [Ropes & Gray: Colorado scales back AI law (May 2026)](https://www.ropesgray.com/en/insights/alerts/2026/05/colorado-scales-back-ai-law-with-targeted-implications-for-health-care)
- [Shook, Hardy & Bacon: Colorado hits reset on AI regulation (May 2026)](https://www.shb.com/intelligence/newsletters/pds/hansen-mccarthy-may-2026-colorado-hits-reset-ai)
- [ICO: Examples of processing likely to result in high risk](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/examples-of-processing-likely-to-result-in-high-risk)
- [NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 28, 2026: Updated EU dates for the Digital Omnibus (Annex III high-risk obligations from December 2, 2027); corrected Colorado to SB 26-189, effective January 1, 2027, which removes the impact assessment duty; added an FRIA vs ISO 42005 vs Colorado vs DPIA comparison, an Article 27 element table, a one-page template with a worked example, a trigger checklist and an expanded FAQ.
- Nov 28, 2026: Edited and fact-checked before launch: rechecked ISO 42005, Article 27, the Omnibus dates, Colorado SB 26-189 and ICO examples against sources (all current); noted NIST is revising the AI RMF; added no private right of action and the 2030 cure-period sunset for Colorado; named the amended Article 27 paragraphs; added visual direction.
- Nov 17, 2026: Updated.
