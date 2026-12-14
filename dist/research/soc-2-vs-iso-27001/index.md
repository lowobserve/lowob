# SOC 2 vs ISO 27001: Differences, Cost and Timeline (and Which One AI Vendors Need)

Source: https://lowob.com/research/soc-2-vs-iso-27001/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-06
Updated: 2026-12-08
Function: Strategy

> Summary: SOC 2 vs ISO 27001: attestation vs certification, cost and timeline side by side, what each misses for AI vendors, and which buyers ask for.

<section id="answer">

**SOC 2 is a CPA firm's report on whether your controls meet the AICPA Trust Services Criteria; ISO/IEC 27001 is a certificate that you run an information security management system.** US enterprise buyers usually ask for SOC 2, international buyers for ISO 27001. They overlap about 80%, cost tens of thousands of dollars each, and neither tests AI model behavior.

</section>

**IN SHORT:** Pick the one your buyers name first, then reuse the evidence for the other. Budget roughly $30,000 to $60,000 for a first SOC 2 Type 2 audit and $10,000 to $50,000 for ISO 27001 certification audits, by vendor estimates. If you sell AI, plan separate answers on evaluation and drift, because neither framework covers them.

## Key facts

| | |
|---|---|
| SOC 2 | Attestation by a CPA firm against the AICPA Trust Services Criteria |
| ISO/IEC 27001 | Certification by an accredited body; current edition 2022 |
| Reported audit cost | SOC 2 Type 1 about $10,000 to $20,000; Type 2 about $30,000 to $60,000; ISO 27001 audit about $10,000 to $50,000 (Secureframe, December 2024) |
| Reported time to first report | SOC 2 Type 2 about 8 to 17 months including prep; ISO 27001 about 10 months (Secureframe estimates) |
| Validity | SOC 2 Type 2 typically renewed every year; ISO 27001 certificate three years with annual surveillance |
| Overlap | About 80%, per Secureframe citing the AICPA mapping |
| 2013 edition deadline | Clients had to move to ISO/IEC 27001:2022 by October 31, 2025 |
| AI coverage | Neither AI-specific; AICPA proposed AI points of focus on October 28, 2026; comments close January 15, 2027 |

![Key numbers: $10,000 SOC 2 Type 1 about $10,000 to $20,000; Type 2 about $30,000 to $60,000; 80% About 80%, per Secureframe citing the AICPA mapping](https://lowob.com/assets/research/visuals/soc-2-vs-iso-27001-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## What is the difference between SOC 2 and ISO 27001?

SOC 2 tests your controls; ISO 27001 certifies your management system. That one difference drives everything else in the table.

A SOC 2 report is an attestation. You describe your system and design controls that meet the criteria you chose. A CPA firm tests them and writes a detailed report, usually shared under NDA. ISO/IEC 27001 is a certification. You build an information security management system (ISMS: the policies, risk process and reviews that run security as an ongoing program), and an accredited certification body checks it. You get a certificate that states the scope.

| Dimension | SOC 2 | ISO/IEC 27001 |
|---|---|---|
| Type of assurance | Attestation report by a CPA firm | Certification by an accredited certification body |
| Criteria owner | AICPA Trust Services Criteria | ISO and IEC |
| What is assessed | Controls for a described system, against chosen categories | A management system for a defined scope |
| Control set | Vendor designs its own controls to meet the criteria | Risk-based selection, with 93 Annex A reference controls |
| Output | Detailed report, usually under NDA | Certificate stating the scope; audit report stays private |
| Evidence of operation | Type 2 tests controls over a period | Annual surveillance audits within a three-year cycle |
| Where buyers ask for it | Mostly US enterprise procurement | International buyers and tenders that name ISO |
| AI coverage today | None specific; AI points of focus proposed for 2027 | None specific; ISO/IEC 42001 is the AI counterpart |

If you already know this: the practical difference for a reviewer is that a SOC 2 Type 2 shows test results and exceptions, while an ISO certificate shows only that you passed. Security teams that want to see what failed prefer SOC 2.

## How much do SOC 2 and ISO 27001 cost?

Both run to tens of thousands of dollars in year one, and the audit fee is only part of it. Neither the AICPA nor ISO publishes prices; these are compliance-software vendors' estimates, so treat them as ranges and get quotes.

| Cost line | SOC 2 | ISO/IEC 27001 | Source |
|---|---|---|---|
| Audit fee | Type 1 about $10,000 to $20,000; Type 2 about $30,000 to $60,000 | Certification audit about $10,000 to $50,000 | Secureframe |
| Stage 1 and stage 2 audits together | Not applicable | $14,000 to $16,000 | Vanta |
| Gap analysis | Not separately estimated | $5,000 to $8,000 by an external auditor | Vanta |
| Penetration testing | Not separately estimated | $5,000 to $20,000 | Vanta |
| The standard itself | Criteria free from the AICPA | ISO/IEC 27001 and 27002 documents about $350 | Vanta |
| Ongoing | New Type 2 report typically every year | Surveillance audits about $6,000 to $7,500; recertification $14,000 to $16,000 | Secureframe; Vanta |
| Total | Not given as a single range | $6,000 to over $40,000 | Vanta |

The cost people miss is internal time. Vanta estimates continuous monitoring at about 400 internal hours a year for ISO 27001. For AI startups, a Cloud Security Alliance research note cites one industry estimate of six to fourteen months and tens of thousands of dollars for a first SOC 2 Type 2.

## How long does each take?

A first SOC 2 Type 2 takes longer than ISO 27001 because of the observation window: the period over which the auditor watches your controls run. These are Secureframe's estimates for a team without an automation platform.

| Phase | SOC 2 Type 1 | SOC 2 Type 2 | ISO/IEC 27001 |
|---|---|---|---|
| Preparation | About 3 months | About 4 months | About 4 months of readiness |
| Audit | About 2 months | 3 to 12 month observation window | Stage 1 and stage 2, averaging about 6 months in total |
| Report or certificate | Included above | About 1 more month | Included above |
| Rough total | About 5 months | About 8 to 17 months | About 10 months |
| After that | Move to Type 2 | New report each year | Annual surveillance; recertify in year three |

How the ISO cycle runs, per Amtivo: stage 1 checks you're ready, stage 2 assesses the whole system, then surveillance audits each year re-check it, and a recertification audit at year three resets the clock.

**Worked example (illustrative).** A 40-person AI vendor starts in January. It runs SOC 2 Type 1 by about May to unblock US deals, then a six-month Type 2 window from June to November, with the report around December. It starts ISO 27001 readiness in September, reusing the same policies and evidence, and could reach certification in mid-year two. Using the midpoints of the vendor estimates above, audit fees alone come to roughly $75,000 to $90,000 across both in the first 18 months ($15,000 Type 1, $45,000 Type 2, and $15,000 to $30,000 for the ISO audits), before tools, pen testing and staff time.

## Which should you get first?

Get the one your buyers name. This is how to decide.

| Situation | What to get, or ask a vendor for |
|---|---|
| US enterprise buyers, or procurement that names SOC 2 | SOC 2 Type 2, period ending within 12 months |
| International buyers, or tenders that name ISO | ISO/IEC 27001:2022 certificate and scope statement |
| You hold client confidential data | Either, with Confidentiality in SOC 2 scope |
| AI outputs drive decisions or customer messages | SOC 2 with Processing Integrity, plus evaluation evidence |
| You claim AI governance maturity | ISO/IEC 42001, or a written answer on drift and evaluation |
| New vendor with neither | A dated plan, and interim controls the buyer can check |

Who it's not for: if you have fewer than a handful of enterprise prospects and none has asked, a full Type 2 is probably early. A completed [security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/) and a dated plan will carry most early deals.

## What do both miss for AI vendors?

Three gaps show up again and again:

- **Scope.** New AI features launched after the audit period, or left out of the system description, aren't covered.
- **Model providers.** Third-party model providers sit outside your controls, so the report leans on their own SOC 2 or ISO status. CSA notes auditors now ask for documentation of this subprocessor risk.
- **Model behavior.** Accuracy, drift and bias are untested under both frameworks as written.

The AICPA's October 28, 2026 exposure draft adds AI points of focus covering model monitoring, prompt manipulation, data poisoning and training data management. If approved in 2027, they apply to engagements beginning on or after December 31, 2027, with early adoption allowed. Comments are open until January 15, 2027. The [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/) page has the criterion-by-criterion detail and an ISO 42001 crosswalk.

## How to review either one: checklist

- [ ] Date and edition: Type 2 period ending within 12 months, or a 2022-edition ISO certificate
- [ ] Scope: the product and AI features you buy are named
- [ ] Model providers: listed, and their own assurance requested
- [ ] ISO: ask for the Statement of Applicability (the list of Annex A controls the vendor chose and why)
- [ ] SOC 2: read exceptions and complementary user entity controls
- [ ] Record what you accepted and why

## What **lowob** would do

1. Ask your last ten prospects or customers which they require. Count the answers.
2. Get that one first, and design controls so evidence maps to both from day one.
3. If you choose SOC 2, start with Type 1 to unblock deals, and begin the Type 2 window right after.
4. Put your AI features in scope explicitly, and list model providers in the system description.
5. Write a one-page answer on model evaluation and drift now; buyers will ask regardless of the framework.

## Common questions

### What is the main difference between SOC 2 and ISO 27001?

SOC 2 is an attestation: a CPA firm reports on whether your controls meet the AICPA Trust Services Criteria. ISO/IEC 27001 is a certification: an accredited body confirms you run an information security management system for a defined scope.

### Which is better, SOC 2 or ISO 27001?

Neither in general. US enterprise buyers usually ask for SOC 2; international buyers and public tenders usually name ISO 27001. Let your next ten customers decide.

### How much does SOC 2 cost compared with ISO 27001?

Secureframe estimates a SOC 2 Type 2 audit at about $30,000 to $60,000 and an ISO 27001 certification audit at about $10,000 to $50,000. Vanta puts total ISO 27001 cost at $6,000 to over $40,000. These are vendor estimates. Get quotes.

### How long does SOC 2 take compared with ISO 27001?

Secureframe estimates a first SOC 2 Type 2 at about 4 months of preparation, a 3 to 12 month observation window and about a month for the report. It puts ISO 27001 at about 4 months of readiness and an average of 6 months for the two audits.

### Does ISO 27001 replace SOC 2?

Not for buyers who require SOC 2. A certificate states scope but carries no test results or exceptions, which is what a SOC 2 report gives a reviewer.

### How much do SOC 2 and ISO 27001 overlap?

A lot. Secureframe, citing the AICPA mapping, puts the overlap at about 80%. Overlap means you can reuse evidence, not that one report substitutes for the other.

### How long is an ISO 27001 certificate valid?

Three years, with annual surveillance audits and a recertification audit at the end. Certificates on the 2013 edition had to transition to the 2022 edition by October 31, 2025.

### Do SOC 2 or ISO 27001 cover AI risks?

Not specifically today. The AICPA proposed AI points of focus for SOC 2 in October 2026, and ISO/IEC 42001 is the separate management system standard for AI.

On the calendar · **groundcontrol**

- Dec 2, 2026 [EU AI Act: new prohibitions and synthetic-content marking apply](https://lowob.com/research/ground-control/regulation/#2-december-2026-under-regulation-eu-2026-1744-article) Rule
- Jan 1, 2027 [Colorado automated decision-making law takes effect](https://lowob.com/research/ground-control/regulation/#1-january-2027-colorado-s-automated-decision-making-tec) Rule

[See every date →](https://lowob.com/research/ground-control/)

## Next move

List each AI vendor you rely on and note whether it holds SOC 2, ISO/IEC 27001:2022 or both, and whether the AI features you use are in scope. Send any out-of-scope vendor the [AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/), and read [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/) for the AI-specific gaps.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## In the news

- October 28, 2026 · AICPA and CIMA [AICPA proposes updated SOC 2 trust services criteria](https://lowob.com/news/#2026-10-28-aicpa-proposes-updated-soc-2-trust-services-criteria) An exposure draft, so the criteria can still change. AI vendors in security review should know it is coming.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources

- [AICPA & CIMA: SOC 2 reporting on an examination of controls at a service organization (guide)](https://www.aicpa-cima.com/cpe-learning/publication/soc-2-reporting-on-an-examination-of-controls-at-a-service-organization-relevant-to-security-availability-processing-integrity-confidentiality-or-privacy)
- [AICPA & CIMA: AICPA proposes update of SOC 2 Trust Services Criteria, October 28, 2026](https://www.aicpa-cima.com/news/article/aicpa-proposes-update-of-soc-2-r-trust-services-criteria-to-enhance-the-relevance-usability-and-value-of-cpas-reports)
- [AICPA & CIMA: mapping 2017 Trust Services Criteria to ISO 27001](https://www.aicpa-cima.com/resources/download/mapping-2017-trust-services-criteria-to-iso-27001)
- [ISO: ISO/IEC 27001 information security management](https://committee.iso.org/standard/27001)
- [Schellman: prepare for ISO 27001:2022](https://www.schellman.com/blog/iso-certifications/prepare-for-iso-27001-2022)
- [Amtivo: the three-year certification cycle](https://amtivo.com/the-three-year-certification-cycle/)
- [INAB: transition requirements for ISO/IEC 27001:2022](https://www.inab.ie/inab-documents/notifications/transition-requirements-for-iso-27001-2022.pdf)
- [Secureframe: SOC 2 vs ISO 27001, December 18, 2024 (vendor estimates)](https://secureframe.com/blog/soc-2-vs-iso-27001)
- [Vanta: how much does it cost to get ISO 27001 certified (vendor estimates)](https://www.vanta.com/resources/how-much-does-it-cost-to-get-iso-27001-certified)
- [Cloud Security Alliance: research note on the SOC 2 AI controls gap, August 30, 2026](https://labs.cloudsecurityalliance.org/research/csa-research-note-soc2-ai-controls-gap-20260830-csa-styled/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 28, 2026: Edited and fact-checked before launch: verified Secureframe and Vanta cost and timeline estimates, the INAB transition deadline, the 93 Annex A controls and the AICPA exposure draft; added the January 15, 2027 comment deadline and early adoption; reworded the model provider gap to match what the CSA note says; added visual direction.
- Nov 28, 2026: New title, description and answer block aimed at "soc 2 vs iso 27001"; added cost and timeline comparison tables from vendor estimates, an illustrative 18-month plan, a review checklist and FAQ on cost, time and overlap.
- Nov 17, 2026: Updated for the AICPA exposure draft.
