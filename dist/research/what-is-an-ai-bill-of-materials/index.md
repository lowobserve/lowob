# AI BOM (AI Bill of Materials): What It Is, With a Sample

Source: https://lowob.com/research/what-is-an-ai-bill-of-materials/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-01
Updated: 2026-12-23
Function: Trust

> Summary: An AI BOM is a structured inventory of an AI system's models, datasets and software. See who uses which name, both formats, the 50 elements and a sample file.

**An AI BOM (AI bill of materials, also written AIBOM) is a structured inventory of what an AI system is made of: its models, datasets, software and infrastructure, with where each part came from and how the parts relate. It is usually written as a file in one of two open formats, CycloneDX or SPDX. No document read for this page requires an "AI BOM" by that name, and NIST's glossary defines the software bill of materials (SBOM) only.**

**IN SHORT:** "AI BOM" is a working term with several spellings and no single owner, but the file behind it is real and checkable. CycloneDX 1.7 and SPDX 3.0.1 both have fields for models and datasets, and in May 2026 CISA and G7 partners listed 50 minimum elements that CISA says are neither exhaustive nor mandatory. If someone asks you for an AI BOM, ask which format and version they want, then read the sample below.

If you're working from bank model risk rules, the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) maps 12 controls across SR 26-2, OCC 2026-54, the NIST AI RMF and the EU AI Act.

## Key facts

| Fact | Detail |
| --- | --- |
| What it is | A structured record of an AI system's components and their supply chain relationships, per the CISA and G7 guidance (p. 3) |
| NIST definition | NIST's glossary has an entry for SBOM. A search on December 13, 2026 found no entry for AI bill of materials ([NIST](https://csrc.nist.gov/glossary/term/Software_Bill_of_Materials)) |
| Names in use | AI/ML-BOM or ML-BOM (CycloneDX), AIBOM (OWASP project), SBOM for AI (CISA and G7), AI-SBOM and AI profile (SPDX) |
| CycloneDX | Version 1.7, released October 21, 2025; ML-BOM support since 1.5 ([CycloneDX](https://cyclonedx.org/specification/overview/)) |
| SPDX | Version 3.0.1, marked "Latest" and dated December 17, 2024; 3.1 was a release candidate only on the page copy read ([SPDX releases](https://github.com/spdx/spdx-spec/releases)) |
| Main guidance | "Software Bill of Materials for AI - Minimum Elements," CISA and G7 partners, May 12, 2026 ([CISA alert](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/416bd74)) |
| Size of the guidance | 7 clusters, 50 elements |
| Status of the guidance | CISA calls the elements "not exhaustive or mandatory" |
| Rules that require one by name | None found in the documents read |
| Checked | December 13, 2026 |

## What is an AI BOM?

An AI BOM is a parts list for an AI system. It names the models, the datasets, the software around them and the infrastructure underneath, and it records how those parts depend on each other.

The idea is borrowed from software. NIST's glossary describes a software bill of materials, or SBOM, as a formal record of the components used to build a piece of software and of their supply chain relationships ([NIST](https://csrc.nist.gov/glossary/term/Software_Bill_of_Materials)), and it traces that definition to two NIST publications that draw on Executive Order 14028.

There's no matching NIST entry for the AI version. A search of NIST's glossaries on December 13, 2026 returned entries for AI, for AI model and for SBOM, and none for AI bill of materials, so if anyone tells you there is an official NIST definition of "AI BOM," ask them for the link.

The closest thing to an official definition comes from the May 2026 guidance by CISA and G7 partners. It describes an SBOM for AI in the same terms as an ordinary SBOM, as a structured record or inventory of details and supply chain relationships, applied to an AI system (p. 3). It also says its elements are meant to sit alongside the general SBOM minimum elements, on the reasoning that AI systems are software.

What the AI version adds is two kinds of entry, one for each model and one for each dataset. Of the guidance's 50 elements, 23 sit in the models and datasets clusters.

## Is an AI BOM the same as an AI SBOM or an ML-BOM?

Nobody with authority has said whether an AI BOM, an AI SBOM and an ML-BOM are the same thing. No source read for this page says the names denote different files, and none says they are identical, so what can be stated is which body uses which name.

| Name | Who uses it | Where |
| --- | --- | --- |
| AI/ML-BOM, ML-BOM, MLBOM | CycloneDX | "AI/ML-BOM" on its site, "ML-BOM" or "MLBOM" in its guide ([CycloneDX](https://cyclonedx.org/capabilities/mlbom/)) |
| AIBOM | OWASP | The "AI Bill of Materials (AIBOM)" project ([OWASP](https://owasp.org/www-project-aibom)) |
| SBOM for AI | CISA and G7 partners | The May 2026 minimum elements guidance |
| AI-SBOM, AI profile, Dataset profile | SPDX | "AI-SBOM" on its [AI page](https://spdx.dev/learn/areas-of-interest/ai/), and SPDX 3.0.1 classes `AIPackage` and `DatasetPackage` ([SPDX](https://spdx.github.io/spdx-spec/v3.0.1/model/AI/Classes/AIPackage/)) |

Two details are easy to miss. The first half of the CycloneDX guide never uses "AIBOM" or "AI SBOM," although the CycloneDX site lists "aibom" and "mlbom" among its page keywords. And although SPDX's own site says "AI-SBOM," the specification pages read have no class with that name. They describe an AI package and a dataset package.

OWASP's project page says OWASP CycloneDX is defining the AIBOM format and attributes, and it doesn't mention SPDX.

**lowob**'s view is that the label carries no information a reviewer can use, because "AI SBOM" in a questionnaire could mean a CycloneDX file, an SPDX file or a spreadsheet. A request that names the format and version, for example "CycloneDX 1.7 with a model card on each model component," can be checked against a schema. A request for "an AI BOM" can't. Another page here covers [the three names](https://lowob.com/research/ai-sbom-vs-aibom-vs-ml-bom/) on their own.

## What goes in an AI BOM, field by field?

The fullest public list of what goes in an AI BOM is the CISA and G7 guidance, which sets out 50 elements in seven clusters. The models cluster is the largest, with 13.

![Models carry the most minimum elements, 13 of 50. Bar chart of elements per cluster in the May 2026 CISA and G7 guidance: Models 13, Metadata 10, Datasets 10, System Level 9, Security 4, Infrastructure 2, Key Performance Indicators 2.](https://lowob.com/assets/research/batch-b/what-is-an-ai-bill-of-materials-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source: CISA and G7, "Software Bill of Materials for AI - Minimum Elements" (May 12, 2026), read Dec 13, 2026 via a third-party copy*

| Cluster | Count | Elements |
| --- | --- | --- |
| Metadata | 10 | SBOM author; SBOM version; data format name; data format version; author signature; tool name; tool version; generation context; timestamp; dependency relationship |
| System Level Properties | 9 | System name; components; producer; version; timestamp; data flow; data usage; input/output properties; intended application area |
| Models | 13 | Name; identifier; version; timestamp; producer; description; hash value; hash algorithm; properties; input-output properties; training properties; license; external references |
| Datasets Properties | 10 | Name; description; content; identifier; hash; provenance; statistical properties; sensitivity; dependency relationship; license |
| Infrastructure | 2 | Infrastructure software; infrastructure hardware |
| Security Properties | 4 | Security controls; security compliance; cybersecurity policy information; vulnerability referencing |
| Key Performance Indicators | 2 | Security metrics; operational performance KPIs |
| Total | 50 | 10 + 9 + 13 + 10 + 2 + 4 + 2 |

One caution about this table: the element names are short paraphrases of the document. It was read on December 13, 2026 from a copy hosted by an Italian legal news site, because CISA's own resource page returned a site error that day, so check the names against the CISA or BSI copy before you paste them into a contract or a questionnaire.

The guidance is a list of things to record. It names formats and identifiers along the way, including SPDX and CDX files under the model license element, plus CPE, PURL, OmniBOR, SWHID, JSON and XML, but the two formats below are where those things get field names.

| Group | CycloneDX 1.7 | SPDX 3.0.1 |
| --- | --- | --- |
| Model description | `approach`, `task`, `architectureFamily`, `modelArchitecture`, `inputs`, `outputs` | `typeOfModel`, `domain`, `hyperparameter`, `informationAboutTraining`, `informationAboutApplication`, `modelDataPreprocessing` |
| Link from model to data | `datasets` (inside `modelParameters`) | No property; SPDX links elements through relationships, which were not read for this page |
| Performance | `performanceMetrics`, `graphics` | `metric`, `metricDecisionThreshold` |
| Limits, risk, ethics, energy | `users`, `useCases`, `technicalLimitations`, `performanceTradeoffs`, `ethicalConsiderations`, `environmentalConsiderations`, `fairnessAssessments` | `limitation`, `safetyRiskAssessment`, `modelExplainability`, `autonomyType`, `useSensitivePersonalInformation`, `energyConsumption`, `standardCompliance` |
| Dataset description | `bom-ref`, `type`, `name`, `contents`, `classification`, `sensitiveData`, `graphics`, `description`, `governance` | `anonymizationMethodUsed`, `confidentialityLevel`, `dataCollectionProcess`, `dataPreprocessing`, `datasetAvailability`, `datasetNoise`, `datasetSize`, `datasetType`, `datasetUpdateMechanism`, `hasSensitivePersonalInformation`, `intendedUse`, `knownBias`, `sensor` |

Sources: the [CycloneDX 1.7 JSON schema](https://raw.githubusercontent.com/CycloneDX/specification/master/schema/bom-1.7.schema.json) and the SPDX 3.0.1 [AIPackage](https://spdx.github.io/spdx-spec/v3.0.1/model/AI/Classes/AIPackage/) and [DatasetPackage](https://spdx.github.io/spdx-spec/v3.0.1/model/Dataset/Classes/DatasetPackage/) pages. The grouping is **lowob**'s. Neither specification sorts its fields this way.

Very little of this is mandatory inside the formats, so a file can pass a schema check and still tell you almost nothing. The CycloneDX `modelCard` object has no required fields. All 15 AI-specific properties on an SPDX `AIPackage` are optional, although SPDX does make five inherited properties mandatory for an AI package (`releaseTime`, `suppliedBy`, `downloadLocation`, `packageVersion` and `primaryPurpose`) on top of the always-required `name`, `spdxId` and `creationInfo`. On a `DatasetPackage`, `datasetType` is the only mandatory dataset-specific property.

## What does an AIBOM file look like?

Here's an example: one short CycloneDX 1.7 file for a made-up product with one model and one dataset.

**Illustrative sample.** The product, vendor, metric and dataset are invented. The file was validated against the official CycloneDX 1.7 JSON schema (bom-1.7.schema.json from the CycloneDX specification repository on GitHub) on December 13, 2026, using a standard JSON Schema Draft 7 validator, and returned 0 errors. The same file with one invented field added inside `modelCard` failed, so the check does enforce the schema. Only JSON schema validation was run, which means no CycloneDX command-line tool, no XML version of the file, and no check of `bom-ref` uniqueness beyond what the schema itself tests. Validate your own file before you send it to anyone.

```
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.7",
  "version": 1,
  "metadata": {
    "timestamp": "2026-12-13T00:00:00Z",
    "component": {
      "type": "application",
      "name": "support-triage-assistant",
      "version": "2.3.0"
    }
  },
  "components": [
    {
      "type": "machine-learning-model",
      "bom-ref": "model-triage-classifier",
      "name": "triage-classifier",
      "version": "2026.11",
      "supplier": {
        "name": "Example Vendor Inc."
      },
      "licenses": [
        {
          "license": {
            "id": "Apache-2.0"
          }
        }
      ],
      "modelCard": {
        "modelParameters": {
          "approach": {
            "type": "supervised"
          },
          "task": "text-classification",
          "architectureFamily": "transformer",
          "inputs": [
            {
              "format": "text/plain"
            }
          ],
          "outputs": [
            {
              "format": "application/json"
            }
          ],
          "datasets": [
            {
              "ref": "data-tickets-2025"
            }
          ]
        },
        "quantitativeAnalysis": {
          "performanceMetrics": [
            {
              "type": "f1",
              "value": "0.91",
              "slice": "English tickets"
            }
          ]
        },
        "considerations": {
          "useCases": [
            "Route inbound support tickets to a queue"
          ],
          "technicalLimitations": [
            "Not evaluated on non-English text"
          ],
          "ethicalConsiderations": [
            {
              "name": "Misrouting urgent complaints",
              "mitigationStrategy": "Human review of low-confidence routes"
            }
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
          "sensitiveData": [
            "customer names",
            "email addresses"
          ],
          "description": "De-identified support tickets used for training and evaluation"
        }
      ]
    }
  ]
}
```

Read it from the top. `metadata` names the product the file describes and when the file was made. The first entry in `components` is the model, and its `type` is `machine-learning-model`, one of the 13 component types the 1.7 schema allows. It carries a supplier, a license and a `modelCard` with three parts: how the model works (`modelParameters`), how well it performs and on which slice of data (`quantitativeAnalysis`), and what it's for and where it falls short (`considerations`). The second entry is the dataset, a component of type `data`, with its classification and the kinds of sensitive data in it.

The two entries are tied together by `"datasets": [ { "ref": "data-tickets-2025" } ]` inside the model's `modelParameters`, which points at the dataset's `bom-ref`. The [OWASP CycloneDX guide](https://cyclonedx.org/guides/OWASP_CycloneDX-Authoritative-Guide-to-AI-ML-BOM-en.pdf) describes two ways to link a model to its data. You can put dataset entries inline in the model card, or you can point by `bom-ref` to a separate data component, which the guide prefers for security and compliance use. The 1.7 schema accepts both, since items in `datasets` can be inline data information or a reference object of the shape `{ "ref": "<bom-ref of a data component>" }`, and the sample uses the second.

A production file would also carry `hashes`, `pedigree` and `externalReferences` on each component, all of which exist in the 1.7 schema. The list of external reference types includes `model-card`, so you can link out to a published one. For the full CycloneDX field list, see the [ML-BOM field reference](https://lowob.com/research/cyclonedx-ml-bom-fields/), and for the model card itself, [what a model card is](https://lowob.com/research/what-is-a-model-card/).

## CycloneDX or SPDX: which format should you ask for?

Ask for whichever of the two your security tooling already reads. Both formats can describe a model and a dataset, and the field counts are close, with 25 named AI and dataset properties in CycloneDX 1.7 against 28 in SPDX 3.0.1, by **lowob**'s grouping.

![The formats differ most on dataset fields. Grouped bars of named properties in CycloneDX 1.7 and SPDX 3.0.1: model description 6 and 6, model-to-data link 1 and 0, performance 2 and 2, limits and risk 7 and 7, dataset description 9 and 13.](https://lowob.com/assets/research/batch-b/what-is-an-ai-bill-of-materials-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: CycloneDX 1.7 JSON schema; SPDX 3.0.1 AIPackage and DatasetPackage pages (read Dec 13, 2026). Grouping by* ***lowob; nested sub-fields not counted*

The arithmetic is 6 + 1 + 2 + 7 + 9 = 25 for CycloneDX and 6 + 0 + 2 + 7 + 13 = 28 for SPDX, counting only the top-level property names in each group. The CycloneDX dataset count includes four general names (bom-ref, type, name and description), and without them CycloneDX has 21. Other core fields that both formats use for every kind of component, such as licenses, hashes and suppliers, are left out, because counting them would compare the whole of each specification.

Where each stands on December 13, 2026:

|  | CycloneDX | SPDX |
| --- | --- | --- |
| Current version | 1.7, released October 21, 2025 | 3.0.1, dated December 17, 2024 |
| Next version | No 2.0 mentioned on the pages read | 3.1 release candidate (v3.1-RC1) only, on a page copy dated October 29, 2026 |
| AI support | ML-BOM from 1.5, June 2023 ([history](https://cyclonedx.org/about/history/)) | AI and Dataset profiles in 3.0 |
| How a model appears | A component of type `machine-learning-model` with a `modelCard` | An `AIPackage` element |
| How a dataset appears | A component of type `data` with `data` entries | A `DatasetPackage` element |
| Standard | ECMA-424; the 2nd edition (December 2025) defines 1.7 | spdx.dev states that SPDX is ISO/IEC 5962:2021 |
| Guide | OWASP CycloneDX "Guide to AI/ML-BOM," First Edition (Revision 1), June 10, 2026 | Specification pages |

Two cautions on the standards row. The [Ecma page](https://ecma-international.org/publications-and-standards/standards/ecma-424/) also lists ISO/IEC DIS 27055, and this page draws no conclusion from that listing. The [spdx.dev page](https://spdx.dev/use/specifications/) names no SPDX version alongside the ISO number, and makes no claim that the 3.x line is an ISO standard. The AI profile lives in 3.x, so when a vendor tells you its SPDX AI file is "ISO standard," ask which document says so.

The field differences are narrow and specific. SPDX has named properties with no CycloneDX model-card counterpart by name: `autonomyType`, `useSensitivePersonalInformation`, `standardCompliance`, `modelExplainability`, `knownBias`, `datasetNoise`, `anonymizationMethodUsed` and `sensor`. CycloneDX has `fairnessAssessments`, `performanceTradeoffs`, `users` and a `governance` block for data custodians, stewards and owners, none of which has an SPDX counterpart by name.

So the choice comes down to what you need recorded. If your reviewers care about dataset bias, noise and anonymization as named fields, SPDX has them. If you want the model card inside the same object as the model, with a current guide whose examples use 1.7, CycloneDX has that. This comparison isn't for teams with an existing SBOM pipeline in either format, who should stay where they are and add the AI fields.

## Who is asking for AI BOMs, and under which rules?

Governments have published guidance on AI BOMs, but no rule read for this page requires the file by name. That's as far as the documents go.

![The CISA and G7 minimum elements for AI BOMs arrived in May 2026. Timeline of eight releases from CycloneDX 1.5 in June 2023 through SPDX 3.0.1, the G7 vision paper, ECMA-424 and the OWASP guide to the CISA and G7 minimum elements on May 12, 2026.](https://lowob.com/assets/research/batch-b/what-is-an-ai-bill-of-materials-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: CycloneDX history and specification pages, Ecma, SPDX releases, OWASP CycloneDX guide, CISA alert (read Dec 13, 2026)*

**The CISA and G7 guidance.** CISA announced it on May 12, 2026 with Germany, Canada, France, Italy, Japan, the United Kingdom and the European Union. CISA's alert addresses it to public and private sector stakeholders and calls the elements "not exhaustive or mandatory." The document itself, as read through the third-party copy, says it is not mandatory, that it creates no requirements, standards or legislation, and that it can be refined over time, though it adds that some jurisdictions may already require or expect such elements. It says the work ran from August 2025 to February 2026, and it cites an earlier G7 paper from June 2025 setting out a shared vision on SBOM for AI. France's ANSSI published [a notice](https://cyber.gouv.fr/nous-connaitre/publications/publications-internationales/software-bill-of-materials-sbom-for-artificial-intelligence/) on May 13, 2026 that credits Italy's ACN and Germany's BSI with negotiating the elements inside the G7 cybersecurity working group.

**The EU AI Act.** The terms "bill of materials" and "SBOM" do not appear in the parts of Regulation (EU) 2024/1689 read for this page, which were recitals 1 to 37, Articles 96 to 113 and the first twelve annexes ([EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202401689)). Articles 1 to 95 and the later recitals were not read, so this page makes no statement about them. Annex IV, which sets out the technical documentation referred to in Article 11(1), asks for several of the same things an AI BOM records. Its item 2 covers the development steps, including any use of pre-trained systems or third-party tools, the system architecture and compute, the data requirements and data provenance, the validation and testing procedures and metrics, and the cybersecurity measures. Annex XI lists technical documentation for providers of general-purpose AI models, including training data provenance, compute and energy consumption. Annex XII covers the information those providers give to downstream providers.

Law firm Morgan Lewis, in a [June 16, 2026 note](https://www.morganlewis.com/pubs/2026/06/us-cisa-g7-partners-in-europe-and-asia-release-minimum-elements-for-ai-software-bills-of-materials), cites Articles 11 and 13 and Annex IV and says the guidance overlaps with those duties and "could help" meet them, but it stops short of saying an AI SBOM is required. That's a law firm's reading, and this page repeats it as such. A June 2026 [report from the Institute for Security and Technology](https://securityandtechnology.org/wp-content/uploads/2026/06/Driving-AI-Transparency-Supply-and-Demand-Based-Paths-Toward-AIBOM-FULL.pdf) is more direct and says the EU AI Act doesn't require an AI BOM specifically.

**The United States.** No US law or procurement rule requiring an AI BOM turned up in the research for this page. The same Morgan Lewis note describes the federal background for ordinary SBOMs: Executive Order 14028 in May 2021, minimum elements from NTIA that July, later OMB memos on supplier attestations, and an OMB memo in January 2026 that rescinded the mandatory self-attestation memos. It also says section 524B of the FD&C Act requires SBOMs for premarket "cyber devices." None of those items was read at source for this page, and the note does not present any of them as an AI BOM mandate.

The Morgan Lewis note also says voluntary guidance often shapes procurement questionnaires, though it doesn't call this guidance a procurement mandate. Nothing here is legal or compliance advice. Whether any rule applies to your product is a question for counsel reading the full text. For how this sits beside bank model risk guidance, see the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) and [what AI governance covers](https://lowob.com/research/what-is-ai-governance/).

## How do you build an AI BOM for a system you run?

Generate the AI BOM from the build, version it, and regenerate it when a model or dataset changes. A file you edit by hand goes stale the first time someone swaps a model.

1. **Inventory one system.** List every model it calls, every dataset used to train or evaluate those models, and the software and infrastructure around them. The CISA and G7 clusters work as a checklist.
2. **Pick the format and pin the version.** CycloneDX 1.7 or SPDX 3.0.1, matched to your existing SBOM tooling. The CycloneDX guide says ML-BOM support is included from 1.5 up, so check what version your tool emits.
3. **Describe each model.** In CycloneDX, that's a component of type `machine-learning-model` with supplier, version, license, hashes and a `modelCard`. In SPDX it's an `AIPackage`, which must carry `releaseTime`, `suppliedBy`, `downloadLocation`, `packageVersion` and `primaryPurpose`.
4. **Describe each dataset as its own entry.** The CycloneDX guide prefers a separate `data` component, referenced from the model, for security and compliance use. In SPDX, a `DatasetPackage` needs at least one `datasetType`.
5. **Use only field names the schema has.** In CycloneDX 1.7, `modelCard` and the dataset entry both set `additionalProperties` to false, which means an invented field name fails validation. If you record energy use, the `energyConsumption` object requires `activity`, `energyProviders` and `activityEnergyCost`.
6. **Validate, then sign and date it.** The guidance's metadata cluster includes an author signature, a timestamp and the tool name and version, and the models cluster includes a hash value and hash algorithm.

Write "unknown" where you don't know, because an honest gap is more useful to a reviewer than a blank field, and it gives you a list of questions for your own suppliers.

## How should a buyer read an AI BOM from a vendor?

Read a vendor's AI BOM for what is actually filled in. It's easy to have the fields there, and a file can validate with a nearly empty model card.

One preprint puts numbers on that. In a paper posted to arXiv on July 19, 2026 (arXiv:2607.17242), Erfan, Ryan and Rahman of the University of Alabama report generating AI BOMs for 97,940 public Hugging Face models with more than 100 downloads, using the OWASP AIBOM Generator, and counting which fields came out populated. The paper was read for this page through a mirror, so the figures are reported here on the authors' word.

| Field present in the generated file | Share of 97,940 models | Count |
| --- | --- | --- |
| Component license | 73.15% | 71,640 |
| Version-control link | 58.70% | 57,496 |
| Datasets | 39.35% | 38,542 |
| Hyperparameters | 25.40% | 24,884 |
| Technical limitations | 16.74% | 16,393 |
| Paper reference | 13.50% | 13,228 |
| Safety risk assessment | 9.76% | 9,555 |
| Meaningful description | 0.22% | 211 |
| Energy consumption | 0.02% | 19 |
| Ethical considerations, intended use, explainability, metric | 0% | 0 |

Source: Erfan, Ryan and Rahman, [arXiv:2607.17242](https://www.alphaxiv.org/abs/2607.17242.md), preprint, read via the alphaXiv mirror on December 13, 2026.

The authors' own caveats matter. Field presence can overstate quality, since a placeholder description counts as present, only models above 100 downloads were kept, and the results depend on what the generator can extract. The abstract also says "approximately 97.5K" models where the body says 97,940. Even so, the gap is wide, and by the paper's count 60.65% of the generated files (100% minus 39.35%) had no datasets field.

So when a vendor's file arrives, go through it in this order.

1. **Format and version.** Check `specVersion` or the SPDX version first, because a file in a version older than CycloneDX 1.5 predates ML-BOM support.
2. **The model entries.** Is every model the product calls listed, including hosted models from a third party? Does each have a supplier, a version, a license and a hash?
3. **The datasets.** Is each one named, with its classification and sensitive data described, and is it linked to the model that used it?
4. **The limits.** Look for `technicalLimitations` and `performanceMetrics` in CycloneDX, or `limitation` and `metric` in SPDX. If a section is empty, go back to the vendor and ask about it.
5. **The date.** Compare the file's timestamp with the vendor's last model change.

Morgan Lewis's note points buyers at the same things. It suggests checking whether procurement and security reviews ask for AI-specific data such as model source, dataset provenance, third-party components, performance limits and infrastructure dependencies, and considering contract terms that require timely updates when models or datasets change. It also suggests using the files in incident response, to find affected systems. Those are the firm's suggestions, and your own counsel should weigh them.

If a vendor can't say which model sits behind its product, that tells you something no file would. An AI BOM doesn't replace other evidence either, because it lists parts and says nothing about how the vendor operates them. That's covered by reports like the one in [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/).

## Which tools generate an AI BOM?

The [OWASP AIBOM Generator](https://genai.owasp.org/resource/owasp-aibom-generator/) is the one tool checked for this update. Its own page describes an open-source tool from the OWASP Gen AI Security Project that generates AI BOMs for models hosted on Hugging Face. Output is JSON in CycloneDX format, which the page describes as "aligned with SPDX standards." It includes a field checklist and completeness scoring, and it runs as a Hugging Face Space. The resource page is dated December 17, 2025.

The page leaves three things out: the CycloneDX version of the output, a software license, and the name of whoever first built it. If you plan to hand its output to a customer, check the `specVersion` in the file yourself.

The separate OWASP AIBOM project lists open-source tools, validation frameworks and integration guides among its planned deliverables, and its project page names no tool.

No other tool's claims were verified for this page. **lowob**'s roundup of [AI BOM tools](https://lowob.com/research/ai-bom-tools/) covers more of them but has not been rechecked in this update, and there is a free [AI BOM generator](https://lowob.com/research/ai-bom-generator/) on this site if you want a first draft. Whatever you use, validate the output against the official schema before it leaves your company.

## What lowob would do

1. When someone asks for "an AI BOM," reply with one question: which format and which version?
2. Write the file for the one AI system that matters most to your customers, in CycloneDX 1.7 or SPDX 3.0.1, with "unknown" wherever that's the truth.
3. Run it through a schema validator before a customer sees it. The sample on this page passed the official CycloneDX 1.7 JSON schema on December 13, 2026, but treat a schema pass as the minimum, since it says nothing about whether the fields are true.
4. Ask your three most important AI vendors which models and datasets are in their product, and how you'll hear when that changes.
5. Recheck the versions before you put one in a contract. SPDX 3.1 is at release-candidate stage, and the CISA and G7 document says it can be refined over time.

Build a file for your own system with the free [AI BOM generator, which writes CycloneDX 1.6 (the current version is 1.7)](https://lowob.com/research/ai-bom-generator/). [More free tools](https://lowob.com/tools/).

## Common questions

### What is an AI BOM?

An AI BOM is a structured inventory of an AI system's parts: models, datasets, software and infrastructure, with their sources and relationships. It is usually written as a file in CycloneDX or SPDX format.

### What does AIBOM stand for?

AIBOM stands for AI bill of materials, and it's the spelling OWASP uses for its project. CycloneDX says AI/ML-BOM or ML-BOM, SPDX says AI-SBOM, and CISA and its G7 partners say SBOM for AI.

### Is an AI BOM the same as an AI SBOM or an ML-BOM?

No source read for this page says an AI BOM is different from an AI SBOM or an ML-BOM, and none says they're identical. The names belong to different bodies, so to avoid confusion, ask for a format and version instead of a label.

### What is the AI equivalent of a software bill of materials?

The AI BOM is the AI equivalent of a software bill of materials. CISA and G7 partners call it a "Software Bill of Materials for AI" and say its elements are to be used alongside the general SBOM minimum elements.

### Is an AI BOM required by law?

No document read for this page requires an "AI BOM" by that name. CISA describes the May 2026 minimum elements as "not exhaustive or mandatory." Annex IV of the EU AI Act asks for technical documentation that covers several of the same things. This is a description of documents and is not legal advice.

### Does NIST define an AI BOM?

NIST doesn't define an AI BOM in its glossary, as of a search on December 13, 2026. It does define the software bill of materials (SBOM), and has entries for AI and AI model.

### What's the difference between an SBOM and an AI BOM?

An SBOM records the components used to build software, and an AI BOM adds entries for models and datasets, covering things like training properties, data provenance and sensitivity.

### Which CycloneDX version should an AI BOM use?

For an AI BOM in CycloneDX, use version 1.5 or higher, since ML-BOM support starts there. The current version is 1.7, released October 21, 2025, and the OWASP CycloneDX guide's examples use 1.7.

### What's the difference between an AI BOM and a model card?

In CycloneDX the model card is one part of the file. It's the `modelCard` object on a model component, holding parameters, performance metrics and considerations, and the AI BOM is the whole inventory around it. There's more in [what a model card is](https://lowob.com/research/what-is-a-model-card/).

### Where can I find an AI BOM example?

There's a short CycloneDX 1.7 sample on this page, labeled as illustrative. The OWASP CycloneDX "Guide to AI/ML-BOM" has its own examples in the same version.

## Next move

Take the sample above, replace the invented names with one real system of yours, and see how many fields you can fill without asking anyone. Whatever you can't fill in is your to-do list.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batchb-bb-r01) · [Or book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batchb-bb-r01)

[Book a free one-hour consultation](https://lowob.com/contact/?offer=read&source=batchb-bb-r01) to go through how your AI vendors document what they sell you, or [ask about **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batchb-bb-r01) to connect your tools. Mapping the rest of your stack? Try the free [stack builder](https://lowob.com/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

## Sources

All read on December 13, 2026, unless another date is given.

- [NIST CSRC glossary: Software Bill of Materials](https://csrc.nist.gov/glossary/term/Software_Bill_of_Materials) (copy dated November 13, 2026)
- [CISA: CISA and G7 partners release joint guidance on the minimum elements of a software bill of materials for artificial intelligence (May 12, 2026)](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/416bd74)
- [G7 guidance document, third-party copy hosted by dirittobancario.it](https://www.dirittobancario.it/wp-content/uploads/2026/05/Linee-guida-G7-12-maggio-2026-trasparenza-componenti-sistemi-di-IA.pdf)
- [ANSSI: notice on the SBOM for AI minimum elements (May 13, 2026)](https://cyber.gouv.fr/nous-connaitre/publications/publications-internationales/software-bill-of-materials-sbom-for-artificial-intelligence/)
- [CycloneDX: Machine Learning Bill of Materials (AI/ML-BOM)](https://cyclonedx.org/capabilities/mlbom/)
- [CycloneDX: specification overview](https://cyclonedx.org/specification/overview/)
- [CycloneDX: history](https://cyclonedx.org/about/history/)
- [CycloneDX 1.7 JSON schema](https://raw.githubusercontent.com/CycloneDX/specification/master/schema/bom-1.7.schema.json) (copy dated November 18, 2026, first 200,000 of 315,716 characters read; the full schema file was used for the December 13, 2026 validation run)
- [OWASP CycloneDX: Guide to AI/ML-BOM, First Edition (Revision 1), June 10, 2026](https://cyclonedx.org/guides/OWASP_CycloneDX-Authoritative-Guide-to-AI-ML-BOM-en.pdf) (first 100,000 of 174,608 characters read)
- [Ecma International: ECMA-424](https://ecma-international.org/publications-and-standards/standards/ecma-424/)
- [SPDX 3.0.1: AIPackage](https://spdx.github.io/spdx-spec/v3.0.1/model/AI/Classes/AIPackage/)
- [SPDX 3.0.1: DatasetPackage](https://spdx.github.io/spdx-spec/v3.0.1/model/Dataset/Classes/DatasetPackage/)
- [SPDX: specifications](https://spdx.dev/use/specifications/)
- [SPDX: AI](https://spdx.dev/learn/areas-of-interest/ai/) (read December 9, 2026)
- [SPDX: specification releases on GitHub](https://github.com/spdx/spdx-spec/releases) (copy dated October 29, 2026)
- [OWASP: AI Bill of Materials (AIBOM) project](https://owasp.org/www-project-aibom)
- [OWASP Gen AI Security Project: OWASP AIBOM Generator](https://genai.owasp.org/resource/owasp-aibom-generator/)
- [EUR-Lex: Regulation (EU) 2024/1689](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202401689) (copy dated November 30, 2026; read in part)
- [Morgan Lewis: US CISA, G7 partners in Europe and Asia release minimum elements for AI software bills of materials (June 16, 2026)](https://www.morganlewis.com/pubs/2026/06/us-cisa-g7-partners-in-europe-and-asia-release-minimum-elements-for-ai-software-bills-of-materials) (law firm commentary)
- [Erfan, Ryan and Rahman: A Large-Scale Measurement of AI Bill of Materials Completeness in Hugging Face Models, arXiv:2607.17242](https://www.alphaxiv.org/abs/2607.17242.md) (preprint, read via the alphaXiv mirror)
- [Institute for Security and Technology: Driving AI Transparency, supply and demand based paths toward AIBOMs, June 2026](https://securityandtechnology.org/wp-content/uploads/2026/06/Driving-AI-Transparency-Supply-and-Demand-Based-Paths-Toward-AIBOM-FULL.pdf) (read December 23, 2026)

*Last checked December 13, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). AI BOM (AI Bill of Materials): What It Is, With a Sample. **lowob**. Published October 1, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-an-ai-bill-of-materials/](https://lowob.com/research/what-is-an-ai-bill-of-materials/)

BibTeX

```
@online{lowob2026whatisanaibillofmaterials,
  author  = {{lowob RESEARCH}},
  title   = {AI BOM (AI Bill of Materials): What It Is, With a Sample},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/what-is-an-ai-bill-of-materials/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added SPDX's own name for the file, AI-SBOM, and a June 2026 report that says the EU AI Act doesn't require an AI BOM specifically.
- December 13, 2026: Rebuilt around the term and a sample. Added the NIST finding, a table of which body uses which name, the full 50-element list from the CISA and G7 document, current versions (CycloneDX 1.7, SPDX 3.0.1), a field map with counts, three charts and a tools section. Moved the sample to CycloneDX 1.7, linked the model to its dataset with a `ref` in the shape the 1.7 schema accepts, and validated the file against the official CycloneDX 1.7 JSON schema on December 13, 2026 (JSON schema validation only). Replaced "voluntary" with CISA's own wording. Corrected the Security Properties elements and the CycloneDX sensitive-data field. Removed an unverified SPDX licensing line and a citation that was not reread.
- November 28, 2026: Added a format comparison table, a sample CycloneDX 1.6 file, and sections on who asks for an AI BOM and how to create one.
- November 17, 2026: Updated.
- October 1, 2026: First published.
