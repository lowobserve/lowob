# AI BOM (AIBOM) Explained: Sample File, CycloneDX vs SPDX, a Sample File, and Who Asks for One

Source: https://lowob.com/research/what-is-an-ai-bill-of-materials/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-10-01
Function: Trust
Research checked: 2026-11-28

> Summary: An AI BOM (AIBOM, also called an AI SBOM or ML-BOM) lists the models, datasets and dependencies in an AI system. CycloneDX vs SPDX 3.0 and a sample file.

<section id="answer">

**An AI bill of materials (AI BOM or AIBOM) is a machine-readable list of everything inside an AI system: its models, datasets, software dependencies and infrastructure, with where each came from, its license and its known limits.** It extends the software bill of materials (SBOM). In May 2026, CISA and G7 partners published voluntary minimum elements for one.

</section>

**IN SHORT:** An AIBOM answers the buyer's question "what's actually in this, and where did it come from?" in a file a machine can check. It's voluntary today, but enterprise security teams are starting to ask for it. Use CycloneDX or SPDX 3.0, and generate it from your build, not by hand.

## Key facts

| | |
| --- | --- |
| What it is | A machine-readable inventory of an AI system's models, data, dependencies and infrastructure |
| Main guidance | "Software Bill of Materials for AI: Minimum Elements," CISA and G7 partners, May 12, 2026 |
| Who released it | CISA with Germany, Canada, France, Italy, Japan, the UK and the EU |
| Legal status | Voluntary; creates no new legal requirements |
| Element clusters | 7: metadata, system-level properties, models, datasets, infrastructure, security, key performance indicators |
| Formats | CycloneDX (ML-BOM since v1.5; ratified as ECMA-424; the 2026 guide uses 1.7) and SPDX 3.0 (AI and Dataset profiles) |
| Related binding duty | EU AI Act technical documentation for high-risk AI (Articles 11 and 13, Annex IV), per Morgan Lewis |
| Last checked | November 28, 2026 |

## What is an AI BOM?

**An AI BOM is a parts list for an AI system, written so software can read it.** A traditional SBOM lists the software components in a product, their versions, cryptographic hashes, licenses and dependencies. That's enough for ordinary software. It isn't enough for AI, because the behavior of an AI system depends on things an SBOM never captured: which model, trained how, on what data, tested against what, with what known weaknesses.

The AIBOM keeps everything from the SBOM and adds those AI-specific parts. In their 2025 guide to AI BOMs in SPDX 3.0, Bennet and co-authors describe it as extending the SBOM to cover an AI system's algorithms, data collection, frameworks and libraries, license terms and standards conformance.

**If you already know this:** the hard part isn't the format. It's keeping the file true when a vendor silently swaps a model version or retrains on new data. Treat the AIBOM as a build output with a version, not a document.

## What does the 2026 CISA and G7 guidance ask for in an AIBOM?

**The guidance groups its minimum elements into seven clusters, on top of the general SBOM minimum elements.** CISA released it on May 12, 2026 with G7 partners and says it is neither exhaustive nor mandatory. Morgan Lewis notes it reflects G7 expert consensus and is meant to evolve.

| Cluster | What it covers | Example elements |
| --- | --- | --- |
| Metadata | The AIBOM document itself | Author, version, format, digital signature, generation context, timestamp |
| System-level properties | The AI system as a whole | System description |
| Models | Lineage and training | Model sources, training properties |
| Datasets | Provenance and sensitivity across the lifecycle | Where data came from, how sensitive it is |
| Infrastructure | What the system needs to run | Infrastructure dependencies |
| Security properties | Security controls | Adversarial robustness, prompt-injection controls |
| Key performance indicators | How well it works | Benchmarks, performance metrics |

The cluster summaries above follow Morgan Lewis's June 2026 analysis of the guidance.

## CycloneDX ML-BOM vs SPDX 3.0 AI profile: which AI BOM format?

**Both formats can carry an AIBOM. Pick the one your security tools already read.** CycloneDX, an OWASP project, added machine-learning support in version 1.5 (the `modelCard` object first appears in the 1.5 schema) and is standardized as ECMA-424. SPDX 3.0 added separate AI and Dataset profiles.

| | CycloneDX ML-BOM | SPDX 3.0 AI profile |
| --- | --- | --- |
| Steward | OWASP | SPDX project |
| AI support since | v1.5 (current guide examples use 1.7; our sample uses 1.6) | 3.0 |
| How a model is represented | A component with `type: "machine-learning-model"` and an embedded `modelCard` | An `AIPackage` element |
| Datasets | A component with `type: "data"`, plus `data` entries (type `dataset`), classification and `sensitiveData` | A separate Dataset profile (`DatasetPackage`) |
| Model details | `modelParameters`: approach, task, architectureFamily, modelArchitecture, datasets, inputs, outputs | Properties such as `typeOfModel`, `hyperparameter`, `informationAboutTraining`, `modelDataPreprocessing` |
| Performance | `quantitativeAnalysis.performanceMetrics`: type, value, slice, confidenceInterval | `metric`, `metricDecisionThreshold` |
| Risks and limits | `considerations`: useCases, technicalLimitations, ethicalConsiderations, fairnessAssessments, environmentalConsiderations | `limitation`, `safetyRiskAssessment`, `modelExplainability` |
| Energy use | `environmentalConsiderations` | `energyConsumption` (training, fine-tuning, inference) |
| Autonomy and sensitive data | Not a dedicated field | `autonomyType`, `useSensitivePersonalInformation` |
| Licensing | Component `licenses` | Exactly one concluded and one declared license per `AIPackage` |
| Best fit | Teams already producing CycloneDX SBOMs | Teams already on SPDX, or needing autonomy and energy fields |

Our view: if you have no SBOM tooling yet, CycloneDX is easier to start with because a model and its model card live in one object. If your customers' procurement teams specify SPDX, use SPDX.

## What does an AIBOM file look like? A sample

**Here's a minimal CycloneDX 1.6 AIBOM for one model and one dataset.** It's illustrative: the product, vendor and metric are made up. We checked that it passes the official CycloneDX 1.6 JSON schema, and the 1.7 schema with `specVersion` set to "1.7".

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "version": 1,
  "metadata": {
    "timestamp": "2026-11-28T00:00:00Z",
    "component": { "type": "application", "name": "support-triage-assistant", "version": "2.3.0" }
  },
  "components": [
    {
      "type": "machine-learning-model",
      "bom-ref": "model-triage-classifier",
      "name": "triage-classifier",
      "version": "2026.11",
      "supplier": { "name": "Example Vendor Inc." },
      "licenses": [ { "license": { "id": "Apache-2.0" } } ],
      "modelCard": {
        "modelParameters": {
          "approach": { "type": "supervised" },
          "task": "text-classification",
          "architectureFamily": "transformer",
          "datasets": [ { "ref": "data-tickets-2025" } ],
          "inputs": [ { "format": "text/plain" } ],
          "outputs": [ { "format": "application/json" } ]
        },
        "quantitativeAnalysis": {
          "performanceMetrics": [ { "type": "f1", "value": "0.91", "slice": "English tickets" } ]
        },
        "considerations": {
          "useCases": [ "Route inbound support tickets to a queue" ],
          "technicalLimitations": [ "Not evaluated on non-English text" ],
          "ethicalConsiderations": [
            { "name": "Misrouting urgent complaints", "mitigationStrategy": "Human review of low-confidence routes" }
          ]
        }
      }
    },
    {
      "type": "data",
      "bom-ref": "data-tickets-2025",
      "name": "support-tickets-2025",
      "data": [
        {
          "type": "dataset",
          "name": "Support tickets, Jan to Dec 2025",
          "classification": "confidential",
          "sensitiveData": [ "customer names", "email addresses" ],
          "description": "De-identified support tickets used for training and evaluation"
        }
      ]
    }
  ]
}
```

How to read it: the top `metadata` names the product. The first component is the model, with its supplier, license and an embedded model card covering how it was trained, what data it used (by reference), how well it performs and on what slice, and its known limits. The second component is the dataset, with its sensitivity flagged. A real file would add hashes, the model's own dependencies and the infrastructure it runs on.

## Who asks for an AI BOM?

**Mostly enterprise buyers' security and procurement teams, and increasingly in contracts.** The CISA guidance is aimed at public and private sector stakeholders who want more transparency in AI systems and supply chains. Morgan Lewis suggests buyers use AIBOMs to:

- Ask vendors to name model sources, dataset provenance, third-party and open-source components, performance limits and infrastructure dependencies.
- Add AIBOM requests to security questionnaires, vendor risk reviews and procurement rules.
- Require timely AIBOM updates in contracts when models, datasets or components change, especially for higher-risk uses.
- Use AIBOM data in incident response, to find affected systems when a model, dataset or dependency is compromised.

There's also a regulatory pull. Morgan Lewis notes the guidance overlaps with the EU AI Act's technical documentation duties for high-risk systems (Articles 11 and 13 and Annex IV), which are binding once in effect. An AIBOM won't satisfy those duties on its own, but it gives you the inventory they assume you have.

## How should a buyer use an AIBOM?

**Use it to ask better questions, not to collect files.** For a 20 to 500 person company buying AI tools, three uses matter most:

- [ ] **Before you sign:** ask your top three AI vendors which models they use, from whom, and how you'll hear when that changes.
- [ ] **In the contract:** require notice and an updated AIBOM when the model or training data changes.
- [ ] **In an incident:** when a model or library is reported compromised, check your vendors' AIBOMs to see if you're exposed.

If a vendor can't tell you which model sits behind its product, that's the finding.

## How do you create an AI BOM?

**Generate it from your build pipeline, not a spreadsheet.**

1. List every model, dataset and AI library in one system, including hosted model APIs.
2. Pick CycloneDX or SPDX 3.0, matching your existing SBOM tooling.
3. Record each model's source, version, license, training data references, metrics and known limits.
4. Validate the file against the official schema.
5. Version it, sign it, and regenerate it on every model or data change.

For tooling options, see our comparison of [AI BOM tools](https://lowob.com/research/ai-bom-tools/).

## What we'd do

1. Pick one AI system you sell or rely on most, and write its AIBOM this week, even if half the fields say "unknown."
2. Send your three most important AI vendors one question: which models and datasets are in your product, and how will you tell us when they change?
3. Add an AIBOM clause to your standard AI vendor contract.
4. If you sell AI, publish a [model card](https://lowob.com/research/what-is-a-model-card/) for each model and generate your AIBOM in CI.

## Common questions

**What is an AI BOM?**
An AI bill of materials (AI BOM or AIBOM) is a machine-readable inventory of what's inside an AI system: its models, datasets, software dependencies and infrastructure, with where each came from, its license and its known limits. It extends a software bill of materials (SBOM) to cover AI.

**What's the difference between an SBOM and an AIBOM?**
An SBOM lists software components, versions, hashes, licenses and dependencies. An AIBOM keeps all of that and adds what's specific to AI: model lineage and training, dataset provenance and sensitivity, security properties like prompt-injection controls, and performance metrics.

**Is an AI BOM required by law?**
Not as such. The May 2026 CISA and G7 minimum elements are voluntary and create no new legal requirements. But an AIBOM can help meet binding duties, such as the technical documentation the EU AI Act requires for high-risk systems.

**What format should an AIBOM use?**
The two main formats are CycloneDX, whose ML-BOM support arrived in version 1.5 and which is standardized as ECMA-424, and SPDX 3.0, which has dedicated AI and Dataset profiles. Pick the one your security tooling already reads.

**What's the difference between an AI BOM and a model card?**
A model card is a human-readable description of one model: what it's for, how it was tested, its limits. An AIBOM is a machine-readable inventory of a whole system. CycloneDX actually embeds a model card inside each model entry.

**Who asks for an AI BOM?**
Mostly enterprise security and procurement teams, through vendor questionnaires and contracts. The CISA and G7 guidance is aimed at public and private buyers, and legal commentators suggest building AIBOM requests into procurement rules.

**How do I create an AI BOM?**
Start with an inventory of every model, dataset and AI dependency in one system. Then record each in CycloneDX or SPDX, validate the file against the official schema, and regenerate it whenever a model or dataset changes.

**Which CycloneDX version should an AIBOM use?**
Any version from 1.5 up supports ML-BOMs. The 2026 OWASP CycloneDX guide's examples use 1.7. Our sample is written in 1.6 and also passes the 1.7 schema when you change its specVersion.

## Next move

Write a one-system AIBOM using the sample above as a starting point, then compare [AI BOM tools](https://lowob.com/research/ai-bom-tools/) to automate it. Pair it with a [model card](https://lowob.com/research/what-is-a-model-card/) for each model you ship.

## Changelog

- 2026-11-28: Used "AI BOM" and "AIBOM" in headings and FAQ; added a CycloneDX ML-BOM vs SPDX 3.0 AI profile table; added a sample CycloneDX 1.6 file validated against the official schema; added who asks for one and how to create one; corrected the date of the Bennet et al. paper to April 23, 2025.
- 2026-11-28: Edited and fact-checked before launch: verified the CISA and G7 guidance, Morgan Lewis summary, CycloneDX guide and SPDX AI profile; noted the 2026 CycloneDX guide uses 1.7 and re-validated the sample against the 1.6 and 1.7 schemas; changed "signed" to "released"; added an eighth FAQ; added visual direction.
- 2026-11-17: Updated.

## Sources

- [CISA: CISA and G7 partners release joint guidance on the minimum elements of a software bill of materials for AI (May 12, 2026)](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/416bd74)
- [Morgan Lewis: US CISA, G7 partners in Europe and Asia release minimum elements for AI software bills of materials (June 2026)](https://www.morganlewis.com/ru/pubs/2026/06/us-cisa-g7-partners-in-europe-and-asia-release-minimum-elements-for-ai-software-bills-of-materials)
- [OWASP: AI Bill of Materials (AIBOM) project](https://owasp.org/www-project-aibom)
- [CycloneDX: Machine Learning Bill of Materials (ML-BOM)](https://cyclonedx.org/capabilities/mlbom/)
- [CycloneDX: v1.6 JSON reference](https://cyclonedx.org/docs/1.6/json/)
- [OWASP CycloneDX: Authoritative Guide to AI/ML-BOM (First Edition, Revision 1, Jun 10, 2026)](https://cyclonedx.org/guides/OWASP_CycloneDX-Authoritative-Guide-to-AI-ML-BOM-en.pdf)
- [SPDX 3.0.1 specification: AI profile](https://spdx.github.io/spdx-spec/v3.0.1/model/AI/AI/)
- [Bennet, Rajbahadur, Suriyawongkul and Stewart: Implementing AI Bill of Materials (AI BOM) with SPDX 3.0, arXiv:2504.16743 (Apr 23, 2025)](https://arxiv.org/abs/2504.16743)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
