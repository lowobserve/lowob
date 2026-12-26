# SOC 2 vs ISO 27001: Differences, Cost and Timeline (and Which One AI Vendors Need)

Source: https://lowob.com/research/soc-2-vs-iso-27001/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-06
Updated: 2026-12-23
Function: Strategy

> Summary: SOC 2 audits run about $10,000 to $60,000 and ISO 27001 about $10,000 to $50,000, by vendor estimates. How they differ, timing and which to get first.

**SOC 2 is a CPA firm's report on whether your controls meet the AICPA Trust Services Criteria; ISO/IEC 27001 is a certificate that you run an information security management system.** US enterprise buyers usually ask for SOC 2 and international buyers for ISO 27001. By vendor estimates, SOC 2 audits run from about $10,000 to $60,000 and take 5 to 17 months depending on the type, while ISO 27001 audits run from about $10,000 to $50,000 and take about 10 months. The two overlap by about 80%, but neither tests AI model behavior.

**IN SHORT:** Pick the one your buyers name first, then reuse the evidence for the other. By vendor estimates, you should budget roughly $30,000 to $60,000 for a first SOC 2 Type 2 audit and $10,000 to $50,000 for ISO 27001 certification audits. And if you sell AI, plan separate answers on evaluation and drift, since neither framework covers them.

## Key facts

|  |  |
| --- | --- |
| SOC 2 | Attestation by a CPA firm against the AICPA Trust Services Criteria |
| ISO/IEC 27001 | Certification by an accredited body; current edition 2022 |
| Reported audit cost | SOC 2 Type 1 about $10,000 to $20,000; Type 2 about $30,000 to $60,000; ISO 27001 audit about $10,000 to $50,000 (Secureframe, December 2024) |
| Reported time to first report | SOC 2 Type 2 about 8 to 17 months including prep; ISO 27001 about 10 months (Secureframe estimates) |
| Validity | SOC 2 Type 2 typically renewed every year; ISO 27001 certificate three years with annual surveillance |
| Overlap | About 80%, per Secureframe citing the AICPA mapping |
| 2013 edition deadline | Clients had to move to ISO/IEC 27001:2022 by October 31, 2025 |
| AI coverage | Neither AI-specific; AICPA proposed AI points of focus on October 28, 2026; comments close January 15, 2027 |

![Audit cost and overlap for SOC 2 and ISO 27001. A SOC 2 Type 1 audit costs about $10,000 to $20,000 and a Type 2 about $30,000 to $60,000, and the two frameworks overlap by about 80%, per Secureframe citing the AICPA mapping.](https://lowob.com/assets/research/visuals/soc-2-vs-iso-27001-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## What is the difference between SOC 2 and ISO 27001?

SOC 2 tests your controls and ISO 27001 certifies your management system, and everything else in the table follows from that one difference.

A SOC 2 report is an attestation, which means you describe your system, design controls that meet the criteria you chose, and a CPA firm tests them and writes a detailed report that's usually shared under NDA. ISO/IEC 27001 is a certification. You build an information security management system (ISMS: the policies, risk process and reviews that run security as an ongoing program), an accredited certification body checks it, and you get a certificate that states the scope.

| Dimension | SOC 2 | ISO/IEC 27001 |
| --- | --- | --- |
| Type of assurance | Attestation report by a CPA firm | Certification by an accredited certification body |
| Criteria owner | AICPA Trust Services Criteria | ISO and IEC |
| What is assessed | Controls for a described system, against chosen categories | A management system for a defined scope |
| Control set | Vendor designs its own controls to meet the criteria | Risk-based selection, with 93 Annex A reference controls |
| Output | Detailed report, usually under NDA | Certificate stating the scope; audit report stays private |
| Evidence of operation | Type 2 tests controls over a period | Annual surveillance audits within a three-year cycle |
| Where buyers ask for it | Mostly US enterprise procurement | International buyers and tenders that name ISO |
| AI coverage today | None specific; AI points of focus proposed in October 2026 | None specific; ISO/IEC 42001 is the AI counterpart |

If you already know this, the practical difference for a reviewer is that a SOC 2 Type 2 shows test results and exceptions, while an ISO certificate only shows that you passed. If you want to see what failed, SOC 2 gives you more to read.

## How much do SOC 2 and ISO 27001 cost?

Both can run to tens of thousands of dollars in year one, and the audit fee is only part of that. Neither the AICPA nor ISO publishes prices, and what you see here are estimates from compliance-software vendors. Treat them as ranges and get quotes.

| Cost line | SOC 2 | ISO/IEC 27001 | Source |
| --- | --- | --- | --- |
| Audit fee | Type 1 about $10,000 to $20,000; Type 2 about $30,000 to $60,000 | Certification audit about $10,000 to $50,000 | Secureframe |
| Stage 1 and stage 2 audits together | Not applicable | $14,000 to $16,000 | Vanta |
| Gap analysis | Not separately estimated | $5,000 to $8,000 by an external auditor | Vanta |
| Penetration testing | Not separately estimated | $5,000 to $20,000 | Vanta |
| The standard itself | Criteria free from the AICPA | ISO/IEC 27001 and 27002 documents about $350 | Vanta |
| Ongoing | New Type 2 report typically every year | Surveillance audits about $6,000 to $7,500; recertification $14,000 to $16,000 | Secureframe; Vanta |
| Total | Not given as a single range | $6,000 to over $40,000 | Vanta |

The cost people tend to miss is internal time, and Vanta estimates about 400 internal hours a year of continuous monitoring for ISO 27001. If you're an AI startup, a Cloud Security Alliance research note cites one industry estimate of six to fourteen months and tens of thousands of dollars for a first SOC 2 Type 2.

## How long does each take?

A first SOC 2 Type 2 can take longer than ISO 27001 because of the observation window, which is the period the auditor spends watching your controls run. The estimates below are Secureframe's, for a team without an automation platform.

| Phase | SOC 2 Type 1 | SOC 2 Type 2 | ISO/IEC 27001 |
| --- | --- | --- | --- |
| Preparation | About 3 months | About 4 months | About 4 months of readiness |
| Audit | About 2 months | 3 to 12 month observation window | Stage 1 and stage 2, averaging about 6 months in total |
| Report or certificate | Included above | About 1 more month | Included above |
| Rough total | About 5 months | About 8 to 17 months | About 10 months |
| After that | Move to Type 2 | New report each year | Annual surveillance; recertify in year three |

Here's how Amtivo describes the ISO cycle. Stage 1 checks that you're ready and stage 2 assesses the whole system, then surveillance audits re-check it each year, and a recertification audit at year three resets the clock.

**Worked example (illustrative).** A 40-person AI vendor starts in January. It runs SOC 2 Type 1 by about May to unblock US deals, then a six-month Type 2 window from June to November, with the report around December. It starts ISO 27001 readiness in September, reusing the same policies and evidence, and could reach certification in mid-year two. Using midpoints of the vendor estimates above, audit fees alone come to roughly $75,000 to $90,000 across both in the first 18 months, before tools, pen testing and staff time. That's $15,000 for Type 1 and $45,000 for Type 2 at Secureframe's midpoints, plus $15,000 for the ISO audits at Vanta's stage 1 and 2 midpoint or $30,000 at Secureframe's.

## Which should you get first?

Get the one your buyers name, and use this to work out which that is.

| Situation | What to get, or ask a vendor for |
| --- | --- |
| US enterprise buyers, or procurement that names SOC 2 | SOC 2 Type 2, period ending within 12 months |
| International buyers, or tenders that name ISO | ISO/IEC 27001:2022 certificate and scope statement |
| You hold client confidential data | Either, with Confidentiality in SOC 2 scope |
| AI outputs drive decisions or customer messages | SOC 2 with Processing Integrity, plus evaluation evidence |
| You claim AI governance maturity | ISO/IEC 42001, or a written answer on drift and evaluation |
| New vendor with neither | A dated plan, and interim controls the buyer can check |

Who it's not for: if you have only a few enterprise prospects and none of them has asked, a full Type 2 is probably early. A completed [security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/) and a dated plan are a sensible thing to offer while you find out what buyers require.

## What do both miss for AI vendors?

There are three gaps to plan for.

- **Scope.** If an AI feature launched after the audit period, or was left out of the system description, it isn't covered.
- **Model providers.** Third-party model providers sit outside your controls, so the report leans on their own SOC 2 or ISO status, and CSA notes that auditors now ask for documentation of this subprocessor risk.
- **Model behavior.** Neither framework, as written, tests accuracy, drift or bias.

The AICPA's October 28, 2026 exposure draft adds AI points of focus that cover model monitoring, prompt manipulation, data poisoning and training data management. If they're approved in 2027, they'll apply to engagements beginning on or after December 31, 2027, with early adoption allowed, and comments are open until January 15, 2027. For the criterion-by-criterion detail and an ISO 42001 crosswalk, see [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/).

## How to review either one: checklist

- [ ] Date and edition: Type 2 period ending within 12 months, or a 2022-edition ISO certificate
- [ ] Scope: the product and AI features you buy are named
- [ ] Model providers: listed, and their own assurance requested
- [ ] ISO: ask for the Statement of Applicability (the list of Annex A controls the vendor chose and why)
- [ ] SOC 2: read exceptions and complementary user entity controls
- [ ] Record what you accepted and why

## What lowob would do

1. Ask your last ten prospects or customers which one they require, and count the answers.
2. Get that one first, and design your controls so the evidence maps to both from day one.
3. If that's SOC 2, start with Type 1 to unblock deals and begin the Type 2 window right after.
4. Put your AI features in scope explicitly, and list model providers in the system description.
5. Write a one-page answer on model evaluation and drift now. Neither report will answer that question for a buyer.

## Common questions

### What is the main difference between SOC 2 and ISO 27001?

SOC 2 is an attestation: a CPA firm reports on whether your controls meet the AICPA Trust Services Criteria. ISO/IEC 27001 is a certification: an accredited body confirms you run an information security management system for a defined scope.

### Which is better, SOC 2 or ISO 27001?

Neither is better in general. US enterprise buyers usually ask for SOC 2, while international buyers and public tenders usually name ISO 27001, so go by which one your last ten prospects or customers asked for.

### How much does SOC 2 cost compared with ISO 27001?

Secureframe estimates a SOC 2 Type 2 audit at about $30,000 to $60,000 and an ISO 27001 certification audit at about $10,000 to $50,000. Vanta puts the total cost of ISO 27001 at $6,000 to over $40,000, which starts below Secureframe's range for the audit alone. These are vendor estimates, so get quotes.

### How long does SOC 2 take compared with ISO 27001?

Secureframe estimates a first SOC 2 Type 2 at about 4 months of preparation, a 3 to 12 month observation window and about a month for the report. It puts ISO 27001 at about 4 months of readiness and an average of 6 months for the two audits.

### Does ISO 27001 replace SOC 2?

Not for buyers who require SOC 2. An ISO certificate states scope, but it doesn't carry the test results or exceptions that a SOC 2 report gives a reviewer.

### How much do SOC 2 and ISO 27001 overlap?

A lot. Secureframe, citing the AICPA mapping, puts the overlap at about 80%, which means you can reuse evidence, but it doesn't mean one report substitutes for the other.

### How long is an ISO 27001 certificate valid?

Three years, with annual surveillance audits and a recertification audit at the end. Certificates on the 2013 edition had to transition to the 2022 edition by October 31, 2025.

### Do SOC 2 or ISO 27001 cover AI risks?

Not specifically today. The AICPA proposed AI points of focus for SOC 2 in October 2026, and there's a separate management system standard for AI, ISO/IEC 42001.

## Next move

List each AI vendor you rely on and note whether it holds SOC 2, ISO/IEC 27001:2022 or both, and whether the AI features you use are in scope. Send any vendor that's out of scope the [AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/), and read [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/) for the AI-specific gaps.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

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

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). SOC 2 vs ISO 27001: Differences, Cost and Timeline (and Which One AI Vendors Need). **lowob**. Published November 6, 2026, updated December 23, 2026. [https://lowob.com/research/soc-2-vs-iso-27001/](https://lowob.com/research/soc-2-vs-iso-27001/)

BibTeX

```
@online{lowob2026soc2vsiso27001,
  author  = {{lowob RESEARCH}},
  title   = {SOC 2 vs ISO 27001: Differences, Cost and Timeline (and Which One AI Vendors Need)},
  organization = {lowob},
  date    = {2026-11-06},
  urldate = {2026-11-28},
  url     = {https://lowob.com/research/soc-2-vs-iso-27001/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Gave SOC 2 and ISO 27001 separate cost and time ranges in the opening.
- December 23, 2026: Said which vendor midpoints the worked example uses and stated the audit cost range in the opening.
- Nov 28, 2026: Edited and fact-checked before launch: verified Secureframe and Vanta cost and timeline estimates, the INAB transition deadline, the 93 Annex A controls and the AICPA exposure draft; added the January 15, 2027 comment deadline and early adoption; reworded the model provider gap to match what the CSA note says.
- Nov 28, 2026: New title, description and answer block; added cost and timeline comparison tables from vendor estimates, an illustrative 18-month plan, a review checklist and FAQ on cost, time and overlap.
- Nov 17, 2026: Updated for the AICPA exposure draft.
