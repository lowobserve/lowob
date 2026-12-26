# AI SBOM vs AIBOM vs ML-BOM: What Each Name Means, Who Uses It, and Which Format to Ask For

Source: https://lowob.com/research/ai-sbom-vs-aibom-vs-ml-bom/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: AI SBOM, AIBOM, ML-BOM and SPDX AI profile: who uses each name, what each one covers, and how to word the request in a contract or RFP. Checked December 2026.

AI SBOM, AIBOM and ML-BOM usually name the same thing, a machine-readable list of an AI system's models, datasets and dependencies. **ML-BOM is CycloneDX's name, "AI-SBOM" is SPDX's, and "SBOM for AI" is CISA's**, while AIBOM is the general term. What you actually have to choose is the format, which is either CycloneDX or SPDX 3.0.

**IN SHORT:** Ask for the format rather than the name. If you ask for "an AI BOM in CycloneDX 1.5 or later (ML-BOM) or SPDX 3.0 with the AI and Dataset profiles", you get a file your tools can read. If you just ask for "an AI SBOM", you might get a plain list of software libraries.

**What this means for 2027:** **lowob** expects more bank and enterprise questionnaires to ask for an AI BOM, though it's early, and they won't all call it the same thing. A vendor whose build already generates one in a standard format can answer whichever name turns up.

## Key facts

| Item | Detail | Source and date |
| --- | --- | --- |
| CycloneDX ML support | Introduced in v1.5, released June 26, 2023 | CycloneDX |
| CycloneDX ML-BOM guide | First edition, revision 1, dated June 10, 2026 | CycloneDX |
| SPDX 3.0 | Released April 16, 2024, with profiles including AI and dataset | Linux Foundation |
| SPDX AI profile classes | AIPackage, EnergyConsumption, EnergyConsumptionDescription | SPDX 3.0.1 spec |
| CISA and G7 guidance | "Software Bill of Materials for AI: Minimum Elements," May 12, 2026; voluntary | CISA |
| Checked | December 9, 2026 |  |

## Who uses which name?

| Name | Who uses it | What it refers to | Checked |
| --- | --- | --- | --- |
| ML-BOM (Machine Learning Bill of Materials) | OWASP CycloneDX | A CycloneDX BOM "designed to address the unique complexities and risks of AI/ML systems"; supported from CycloneDX v1.5 | CycloneDX ML-BOM page and guide, December 9, 2026 |
| AI/ML-BOM | OWASP CycloneDX | Same thing: the title of CycloneDX's guide and its navigation label; the guide body says ML-BOM | Same |
| AI profile and Dataset profile | SPDX 3.0 (Linux Foundation) | Profiles in SPDX 3.0; the AI profile describes an AI package with classes such as AIPackage | SPDX 3.0.1 spec, December 9, 2026 |
| AI-SBOM (AI System Bill of Materials) | SPDX project | SPDX's own name for an SBOM that covers models, data, prompts and agents | spdx.dev AI page, December 9, 2026 |
| SBOM for AI | CISA and G7 partners | The term in the May 12, 2026 minimum elements guidance | CISA bulletin, December 9, 2026 |
| AIBOM or AI BOM | OWASP AIBOM project; vendors; buyers | General name for the same idea; OWASP's project names CycloneDX as the format partner | OWASP AIBOM page, December 9, 2026 |

One to watch: an "SBOM for AI" in CISA's sense and SPDX's "AI-SBOM" both describe an AI system's parts. The phrase "AI SBOM" is less clear, because it can also be read as an ordinary software bill of materials for an AI product, which lists libraries and versions and leaves out models and data. Ask which one you'll get.

## CycloneDX or SPDX: what is the difference?

![Comparison chart: CycloneDX calls it ML-BOM, added AI support in v1.5 in June 2023, describes a model as a machine learning model component, and is stewarded by OWASP. SPDX calls it AI-SBOM, added AI support in 3.0 in April 2024, describes a model as an AIPackage, and is a Linux Foundation project.](https://lowob.com/research/ai-sbom-vs-aibom-vs-ml-bom/chart-bom-names.svg)

Both carry models, datasets and dependencies, but they lay them out differently. CycloneDX puts a model in a component of type machine-learning-model, with the model card embedded in it. SPDX 3.0 uses an AIPackage element in its AI profile, with properties such as autonomyType, energyConsumption, limitation and safetyRiskAssessment, and keeps datasets in a separate Dataset profile. The [AI BOM explainer](https://lowob.com/research/what-is-an-ai-bill-of-materials/) compares the fields line by line and includes a sample file.

## Which should a buyer ask for?

Ask for whichever one your security tooling already reads. If you have no preference, CycloneDX is the simpler place to start because a model and its card sit in one object, and the OWASP AIBOM project names CycloneDX as its format partner. If your procurement policy specifies SPDX, ask for SPDX 3.0 or later with the AI and Dataset profiles, which arrived with version 3.0.

Suggested wording for a contract or RFP: "Supplier will provide a machine-readable AI bill of materials in CycloneDX 1.5 or later, or SPDX 3.0 or later with the AI and Dataset profiles, covering every model, dataset and AI service in the product, and will deliver an updated file within an agreed period of any model change." The part about updates matters most, because a file that isn't updated when the model changes describes last quarter's product.

## Worked example

Illustrative. A bank's questionnaire asks a vendor for "an AI SBOM", and the vendor sends its standard CycloneDX SBOM, which lists 400 libraries and no model. That doesn't help the bank, which wants to know which foundation models sit underneath. Vendor risk is one of the components bank examiners look at under the OCC's supervisory framework for AI, [Bulletin 2026-54](https://lowob.com/research/occ-bulletin-2026-54-explained/), issued November 4, 2026. The fix is a CycloneDX file with the foundation model as a machine-learning-model component, the fine-tuning dataset as a data component, and the inference API as a service. The [AI BOM generator](https://lowob.com/research/ai-bom-generator/) builds that file in a browser.

## What lowob would do

Vendors should generate a CycloneDX AI BOM from the build and attach it to every bank questionnaire, whatever name the question uses. Buyers can take the contract wording above and ask for it that way. For tools that produce the file, see [AI BOM tools](https://lowob.com/research/ai-bom-tools/), and the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) shows where vendor component lists sit in SR 26-2, the OCC framework, NIST and the EU AI Act.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=ai-sbom-vs-aibom-vs-ml-bom)

## Common questions

### What is the difference between an AI SBOM and an AIBOM?

Usually there's no difference, and both name a machine-readable list of an AI system's models, data and dependencies. SPDX calls it an AI-SBOM, CISA says SBOM for AI, and OWASP's AIBOM project uses AIBOM. The phrase can also be read as a plain software list for an AI product, though, so check what's inside.

### What is an ML-BOM?

An ML-BOM is CycloneDX's name for a bill of materials that covers machine learning models and datasets. Support arrived in CycloneDX v1.5, released in June 2023.

### Does SPDX support AI?

Yes, SPDX 3.0 supports AI. It was released in April 2024 and added profiles including AI and Dataset, with the AI profile describing models through an AIPackage element.

### Is an AI BOM legally required?

Not in general. The CISA and G7 minimum elements guidance of May 12, 2026 is voluntary, and a June 2026 [report from the Institute for Security and Technology](https://securityandtechnology.org/wp-content/uploads/2026/06/Driving-AI-Transparency-Supply-and-Demand-Based-Paths-Toward-AIBOM-FULL.pdf) says the EU AI Act doesn't require an AI BOM specifically. A customer can still ask for one in a contract.

## Sources

- [CycloneDX: Machine Learning Bill of Materials (AI/ML-BOM)](https://cyclonedx.org/capabilities/mlbom/)
- [OWASP CycloneDX: Authoritative Guide to AI/ML-BOM](https://cyclonedx.org/guides/OWASP_CycloneDX-Authoritative-Guide-to-AI-ML-BOM-en.pdf)
- [CycloneDX: v1.5 released](https://cyclonedx.org/news/cyclonedx-v1.5-released)
- [SPDX: AI](https://spdx.dev/learn/areas-of-interest/ai/)
- [SPDX 3.0.1 specification: AI profile](https://spdx.github.io/spdx-spec/v3.0.1/model/AI/AI/)
- [Linux Foundation: SPDX 3.0 release, April 16, 2024](https://linuxfoundation.org/press/spdx-3-revolutionizes-software-management-in-systems-with-enhanced-functionality-and-streamlined-use-cases)
- [CISA: Software Bill of Materials for AI, Minimum Elements, May 12, 2026](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/416bd74)
- [OWASP AIBOM project](https://owasp.org/www-project-aibom)
- [OCC: Super Intelligence Supervisory Framework (document)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [**lowob** RESEARCH: What is an AI BOM?](https://lowob.com/research/what-is-an-ai-bill-of-materials/)
- [**lowob** RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)

[Institute for Security and Technology: Driving AI Transparency, supply and demand based paths toward AIBOMs, June 2026](https://securityandtechnology.org/wp-content/uploads/2026/06/Driving-AI-Transparency-Supply-and-Demand-Based-Paths-Toward-AIBOM-FULL.pdf)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Named and dated the OCC framework, corrected what its vendor component covers, and replaced an unsourced line about buyer demand with a sourced one.
- Dec 9, 2026: Published.
