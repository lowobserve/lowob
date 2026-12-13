# Human check: BB-R01 what-is-an-ai-bill-of-materials, source-document sentences

What this is: every sentence in /home/claude/batchb/x/articles/what-is-an-ai-bill-of-materials.md (final text after the packet 2 verification, December 13, 2026) that characterizes what a standards body's, government's or other named source's document says, 74 items, plus the validation run and four attributed third-party readings, grouped by source document. A reviewer opens each source and ticks the "Checked" column. Locations are given as the fact file (/home/claude/batchb/facts/packet-2.md, sections R01.1 to R01.12) gives them. Sentences are as the article states them; where the article makes the point in a table cell or across two sentences, the row joins that wording into one line. "Quoted" means the article puts words in quotation marks. Repeats in Key facts, the answer block, IN SHORT and the FAQ are folded into the first row that states the claim.

## Do these text searches first

| Search | In | Article claim | Items affected | Checked |
|---|---|---|---|---|
| Each of the 50 element names and the seven cluster names | CISA or BSI copy of "Software Bill of Materials for AI - Minimum Elements" (the article's copy came from a third-party host, dirittobancario.it) | The cluster table: 10, 9, 13, 10, 2, 4, 2; "System Level Properties", "Datasets Properties"; Security Properties has four elements | 20-25 | |
| "structured record" | Same document, p. 3 | SBOM for AI described as a structured record or inventory of details and supply chain relationships | 18 | |
| "SPDX/CDX" | Same document, model license element | Formats named | 26 | |
| "bill of materials", "SBOM" | EU AI Act, https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202401689 | Absent from recitals 1-37, Articles 96-113 and Annexes I-XII (the parts read); Articles 1-95 and later recitals not read | 59 | |
| "AIBOM", "AI SBOM" | OWASP CycloneDX Guide to AI/ML-BOM PDF (only the first 100,000 of 174,608 characters were read) | The portion read never uses either term | 7 | |
| "Support for MLBOM is included" | Same guide | ML-BOM support from 1.5 up | 14 | |
| "additionalProperties" under modelCard and componentData | bom-1.7.schema.json | Both set it to false | 43 | |

The CISA resource page (https://www.cisa.gov/resources-tools/resources/software-bill-materials-ai-minimum-elements) returned a site error. Open the CISA or BSI copy before publishing the 50-element table; the article keeps that caveat directly under the table.

## NIST CSRC glossary

Source: https://csrc.nist.gov/glossary/term/Software_Bill_of_Materials (copy dated November 13, 2026)

| # | Sentence in the article | Where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| 1 | NIST's glossary describes a software bill of materials, or SBOM, as a formal record of the components used to build a piece of software and of their supply chain relationships. | Glossary entry, definition | Paraphrase | |
| 2 | The glossary entry traces that definition to two NIST publications that draw on Executive Order 14028. | Entry sources (SP 800-161r1-upd1, SP 800-18r2) | Paraphrase | |
| 3 | A search of NIST's glossaries on December 13, 2026 returned entries for AI, for AI model and for SBOM, and none for AI bill of materials. | Glossary search | Paraphrase (absence, dated) | |

## CycloneDX site, specification and history pages

Sources: https://cyclonedx.org/capabilities/mlbom/ ; https://cyclonedx.org/specification/overview/ ; https://cyclonedx.org/about/history/

| # | Sentence in the article | Where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| 4 | CycloneDX uses "AI/ML-BOM" on its site, "ML-BOM" or "MLBOM" in its guide. | Capabilities page; guide | Quoted (terms) | |
| 5 | The CycloneDX site lists "aibom" and "mlbom" among its page keywords. | Capabilities page metadata | Quoted (terms) | |
| 6 | CycloneDX version 1.7, released October 21, 2025, is current. | Specification overview | Paraphrase | |
| 7 | The portion of the CycloneDX guide read for this page never uses "AIBOM" or "AI SBOM." | Guide text search | Paraphrase (absence) | |
| 8 | ML-BOM from 1.5, June 2023. | History page | Paraphrase | |
| 9 | No 2.0 mentioned on the pages read. | Overview and history pages | Paraphrase (absence) | |
| 10 | Timeline chart: CycloneDX 1.5 adds ML-BOM support (June 2023); CycloneDX 1.7 released (October 21, 2025). | History; overview | Paraphrase | |

## OWASP CycloneDX Guide to AI/ML-BOM

Source: https://cyclonedx.org/guides/OWASP_CycloneDX-Authoritative-Guide-to-AI-ML-BOM-en.pdf (first 100,000 of 174,608 characters read)

| # | Sentence in the article | Where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| 11 | The guide describes two ways to link a model to its data: put dataset entries inline in the model card, or point by bom-ref to a separate data component, which the guide prefers for security and compliance use. | Datasets section | Paraphrase | |
| 12 | OWASP CycloneDX "Guide to AI/ML-BOM," First Edition (Revision 1), June 10, 2026; initial release March 3, 2026 (timeline chart). | Title page and revision history | Paraphrase (title quoted) | |
| 13 | The OWASP CycloneDX guide's examples use 1.7. | Example files | Paraphrase | |
| 14 | The CycloneDX guide says ML-BOM support is included from 1.5 up. | Introduction | Paraphrase | |
| 30 | FAQ: an AI BOM should use CycloneDX version 1.5 or higher, since ML-BOM support starts there; a file in a version older than 1.5 predates ML-BOM support. | Guide introduction; history page | Paraphrase | |

## CycloneDX 1.7 JSON schema

Source: https://raw.githubusercontent.com/CycloneDX/specification/master/schema/bom-1.7.schema.json (copy read November 18, 2026, first 200,000 characters; the full file was used in the December 13 validation run)

| # | Sentence in the article | Where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| 15 | `machine-learning-model` is one of the 13 component types the 1.7 schema allows. | component.type enum | Paraphrase (count) | |
| 16 | The CycloneDX `modelCard` object has no required fields. | modelCard definition | Paraphrase (absence) | |
| 17 | CycloneDX field list by group: approach, task, architectureFamily, modelArchitecture, inputs, outputs; datasets inside modelParameters; performanceMetrics, graphics; users, useCases, technicalLimitations, performanceTradeoffs, ethicalConsiderations, environmentalConsiderations, fairnessAssessments; dataset entry bom-ref, type, name, contents, classification, sensitiveData, graphics, description, governance (25 in total, lowob's grouping; chart 1). | modelCard, modelParameters, quantitativeAnalysis, considerations, componentData | Paraphrase (field names) | |
| 42 | Items in `datasets` can be inline data information or a reference object of the shape `{ "ref": "<bom-ref of a data component>" }`. | modelParameters.datasets items | Paraphrase (shape shown) | |
| 43 | `modelCard` and the dataset entry both set `additionalProperties` to false, which means an invented field name fails validation. | modelCard; componentData | Paraphrase | |
| 44 | The `energyConsumption` object requires `activity`, `energyProviders` and `activityEnergyCost`. | energyConsumption required list | Paraphrase | |
| 45 | `hashes`, `pedigree` and `externalReferences` exist on components in the 1.7 schema; the external reference types include `model-card`. | component; externalReference.type enum | Paraphrase | |
| 46 | CycloneDX has `fairnessAssessments`, `performanceTradeoffs`, `users` and a `governance` block for data custodians, stewards and owners, none of which has an SPDX counterpart by name. | considerations; componentData.governance | Paraphrase | |
| 47 | A model is a component of type `machine-learning-model` with a `modelCard`; a dataset is a component of type `data` with `data` entries; `sensitiveData` sits on a dataset entry. | component types; componentData | Paraphrase | |

## Validation run (main session, December 13, 2026)

Source: /home/claude/batchb/validate/RESULT.md and /home/claude/batchb/validate/work/withref.json (not a public document; a human can re-run /home/claude/batchb/validate/validate.py)

| # | Sentence in the article | Where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| V1 | The file was validated against the official CycloneDX 1.7 JSON schema (bom-1.7.schema.json from the CycloneDX specification repository on GitHub) on December 13, 2026, using a standard JSON Schema Draft 7 validator, and returned 0 errors. The same file with one invented field inside `modelCard` failed. Only JSON schema validation was run: no CycloneDX command-line tool, no XML version, no check of `bom-ref` uniqueness beyond the schema. (Repeated in "What changed", "What we'd do" and the changelog.) | RESULT.md; re-run validate.py on the JSON block in the article | Paraphrase | |

## Ecma ECMA-424

Source: https://ecma-international.org/publications-and-standards/standards/ecma-424/

| # | Sentence in the article | Where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| 48 | ECMA-424; the 2nd edition (December 2025) defines 1.7. | Edition list | Paraphrase | |
| 49 | The Ecma page also lists ISO/IEC DIS 27055. | Related standards | Paraphrase | |
| 50 | Timeline chart: ECMA-424 1st edition, June 2024 (CycloneDX 1.6). | Edition list; CycloneDX history | Paraphrase | |

## SPDX specification pages and releases

Sources: https://spdx.github.io/spdx-spec/v3.0.1/model/AI/Classes/AIPackage/ ; https://spdx.github.io/spdx-spec/v3.0.1/model/Dataset/Classes/DatasetPackage/ ; https://spdx.dev/use/specifications/ ; https://github.com/spdx/spdx-spec/releases (copy dated October 29, 2026)

| # | Sentence in the article | Where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| 27 | SPDX version 3.0.1, marked "Latest" and dated December 17, 2024; 3.1 was a release candidate (v3.1-RC1) only on the page copy read. | Releases page | Paraphrase (label quoted) | |
| 28 | SPDX 3.0.1 classes `AIPackage` and `DatasetPackage` (AI profile, Dataset profile). | Class pages | Paraphrase | |
| 29 | The SPDX pages read use no "AI BOM" class name at all. | Class pages | Paraphrase (absence) | |
| 31 | All 15 AI-specific properties on an SPDX `AIPackage` are optional. | AIPackage properties | Paraphrase | |
| 32 | SPDX makes five inherited properties mandatory for an AI package (`releaseTime`, `suppliedBy`, `downloadLocation`, `packageVersion`, `primaryPurpose`) on top of the always-required `name`, `spdxId` and `creationInfo`. | AIPackage, inherited properties | Paraphrase | |
| 33 | On a `DatasetPackage`, `datasetType` is the only mandatory dataset-specific property. | DatasetPackage properties | Paraphrase | |
| 34 | SPDX field list by group (typeOfModel, domain, hyperparameter, informationAboutTraining, informationAboutApplication, modelDataPreprocessing; metric, metricDecisionThreshold; limitation, safetyRiskAssessment, modelExplainability, autonomyType, useSensitivePersonalInformation, energyConsumption, standardCompliance; the 13 DatasetPackage properties), 28 in total by lowob's grouping; no property links model to data (relationships not read). | AIPackage; DatasetPackage | Paraphrase (field names) | |
| 35 | SPDX has named properties with no CycloneDX model-card counterpart by name: autonomyType, useSensitivePersonalInformation, standardCompliance, modelExplainability, knownBias, datasetNoise, anonymizationMethodUsed, sensor. | AIPackage; DatasetPackage | Paraphrase | |
| 36 | spdx.dev states that SPDX is ISO/IEC 5962:2021, names no SPDX version alongside the ISO number, and makes no claim that the 3.x line is an ISO standard. | spdx.dev specifications page | Paraphrase (absence) | |
| 37 | AI and Dataset profiles in 3.0. | Specification pages | Paraphrase | |
| 38 | Timeline chart: SPDX 3.0.1, with AI and Dataset profiles, December 17, 2024. | Releases page | Paraphrase | |

## CISA alert (May 12, 2026)

Source: https://content.govdelivery.com/accounts/USDHSCISA/bulletins/416bd74

| # | Sentence in the article | Where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| 51 | "Software Bill of Materials for AI - Minimum Elements," CISA and G7 partners, May 12, 2026. (The source title uses an en dash; the article uses a hyphen under the house rule.) | Alert headline and body | Quoted (title) | |
| 52 | CISA calls the elements "not exhaustive or mandatory." | Alert body | Quoted | |
| 53 | CISA announced it with Germany, Canada, France, Italy, Japan, the United Kingdom and the European Union. | Alert body | Paraphrase | |
| 54 | CISA's alert addresses it to public and private sector stakeholders. | Alert body | Paraphrase | |
| 55 | The guidance says its elements are meant to sit alongside the general SBOM minimum elements, on the reasoning that AI systems are software. | Alert body; document | Paraphrase | |

## G7 minimum elements document (third-party copy)

Source: https://www.dirittobancario.it/wp-content/uploads/2026/05/Linee-guida-G7-12-maggio-2026-trasparenza-componenti-sistemi-di-IA.pdf (confirm against the CISA or BSI copy)

| # | Sentence in the article | Where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| 18 | It describes an SBOM for AI in the same terms as an ordinary SBOM, as a structured record or inventory of details and supply chain relationships, applied to an AI system (p. 3). | p. 3 | Paraphrase | |
| 19 | Of the guidance's 50 elements, 23 sit in the models and datasets clusters (13 + 10). | Models and Datasets Properties clusters | Paraphrase (count) | |
| 20 | Metadata, 10: SBOM author; SBOM version; data format name; data format version; author signature; tool name; tool version; generation context; timestamp; dependency relationship. | Metadata cluster | Paraphrase (element names) | |
| 21 | System Level Properties, 9: system name; components; producer; version; timestamp; data flow; data usage; input/output properties; intended application area. | System Level Properties cluster | Paraphrase | |
| 22 | Models, 13: name; identifier; version; timestamp; producer; description; hash value; hash algorithm; properties; input-output properties; training properties; license; external references. | Models cluster | Paraphrase | |
| 23 | Datasets Properties, 10: name; description; content; identifier; hash; provenance; statistical properties; sensitivity; dependency relationship; license. | Datasets Properties cluster | Paraphrase | |
| 24 | Infrastructure, 2: infrastructure software; infrastructure hardware. Key Performance Indicators, 2: security metrics; operational performance KPIs. | Those clusters | Paraphrase | |
| 25 | Security Properties has four elements (security controls; security compliance; cybersecurity policy information; vulnerability referencing), and neither "prompt-injection controls" nor "adversarial robustness" is one of them. | Security Properties cluster | Paraphrase (absence) | |
| 26 | It names formats and identifiers along the way, including SPDX and CDX files under the model license element, plus CPE, PURL, OmniBOR, SWHID, JSON and XML. | Model license element and elsewhere | Paraphrase | |
| 56 | The document says it is not mandatory, that it creates no requirements, standards or legislation, and that it can be refined over time; it adds that some jurisdictions may already require or expect such elements. | Status paragraph | Paraphrase | |
| 57 | The document says the work ran from August 2025 to February 2026, and it cites an earlier G7 paper from June 2025 setting out a shared vision on SBOM for AI (timeline chart lists it). | Introduction; references | Paraphrase | |
| 58 | The guidance's metadata cluster includes an author signature, a timestamp and the tool name and version, and the models cluster includes a hash value and hash algorithm. | Metadata and Models clusters | Paraphrase | |

## ANSSI notice

Source: https://cyber.gouv.fr/nous-connaitre/publications/publications-internationales/software-bill-of-materials-sbom-for-artificial-intelligence/

| # | Sentence in the article | Where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| 39 | France's ANSSI published a notice on May 13, 2026 that credits Italy's ACN and Germany's BSI with negotiating the elements inside the G7 cybersecurity working group. | Notice body | Paraphrase | |

## OWASP project and generator pages

Sources: https://owasp.org/www-project-aibom ; https://genai.owasp.org/resource/owasp-aibom-generator/

| # | Sentence in the article | Where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| 40 | OWASP runs the "AI Bill of Materials (AIBOM)" project. | Project page title | Quoted (name) | |
| 41 | OWASP's project page says OWASP CycloneDX is defining the AIBOM format and attributes; SPDX is not mentioned on that page. | Project page body | Paraphrase (absence) | |
| 60 | The separate OWASP AIBOM project lists open-source tools, validation frameworks and integration guides among its planned deliverables, and its project page names no tool. | Project page, deliverables | Paraphrase | |
| 61 | The OWASP AIBOM Generator is an open-source tool from the OWASP Gen AI Security Project that generates AI BOMs for models hosted on Hugging Face. | Generator page | Paraphrase | |
| 62 | Output is JSON in CycloneDX format, which the page describes as "aligned with SPDX standards." | Generator page | Quoted fragment | |
| 63 | It includes a field checklist and completeness scoring, and it runs as a Hugging Face Space. The resource page is dated December 17, 2025. | Generator page | Paraphrase | |
| 64 | The page gives no CycloneDX version for the output, no software license, and no name for whoever first built it. | Generator page | Paraphrase (absence) | |

## EU AI Act (Regulation (EU) 2024/1689)

Source: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202401689 (copy dated November 30, 2026; read in part)

| # | Sentence in the article | Where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| 59 | The terms "bill of materials" and "SBOM" do not appear in the parts read: recitals 1 to 37, Articles 96 to 113 and the first twelve annexes. Articles 1 to 95 and the later recitals were not read. | Text search of the parts named | Paraphrase (absence) | |
| 65 | Annex IV sets out the technical documentation referred to in Article 11(1). | Annex IV heading | Paraphrase | |
| 66 | Its item 2 covers the development steps, including any use of pre-trained systems or third-party tools, the system architecture and compute, the data requirements and data provenance, the validation and testing procedures and metrics, and the cybersecurity measures. | Annex IV, item 2 (a), (c), (d), (g), (h) | Paraphrase | |
| 67 | Annex XI lists technical documentation for providers of general-purpose AI models, including training data provenance, compute and energy consumption. | Annex XI | Paraphrase | |
| 68 | Annex XII covers the information those providers give to downstream providers. | Annex XII | Paraphrase | |
| 69 | Annex IV of the EU AI Act asks for technical documentation that covers several of the same things [FAQ]. | Annex IV | Paraphrase | |

## Findings of absence (search-based; no single source to open)

| # | Sentence in the article | Where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| 70 | No document read for this page requires an "AI BOM" by that name (answer block, Key facts, FAQ). | All sources read | Paraphrase (absence) | |
| 71 | No US law or procurement rule requiring an AI BOM turned up in the research for this page. | Search only | Paraphrase (absence) | |
| 72 | No source read for this page says the names denote different files, and none says they are identical. | All naming sources | Paraphrase (absence) | |
| 73 | No other tool's claims were verified for this page; the AI BOM tools roundup has not been rechecked. | Sibling page /research/ai-bom-tools/ | Statement of method | |
| 74 | The element names are short paraphrases of the document, read on December 13, 2026 from a copy hosted by an Italian legal news site, because CISA's own resource page returned a site error that day. | CISA resource page; third-party PDF | Statement of method | |

## Attributed third-party readings (law firm and preprint)

| # | Sentence in the article | Source and where to look | Quoted or paraphrase | Checked |
|---|---|---|---|---|
| T1 | Morgan Lewis, in a June 16, 2026 note, cites Articles 11 and 13 and Annex IV, says the guidance overlaps with those duties and "could help" meet them, and stops short of saying an AI SBOM is required. | https://www.morganlewis.com/pubs/2026/06/us-cisa-g7-partners-in-europe-and-asia-release-minimum-elements-for-ai-software-bills-of-materials | Paraphrase, two words quoted | |
| T2 | The same note describes the federal SBOM background: EO 14028 (May 2021), NTIA minimum elements that July, later OMB memos on supplier attestations, an OMB memo in January 2026 rescinding the mandatory self-attestation memos, and FD&C Act section 524B requiring SBOMs for premarket "cyber devices"; none read at source, none presented as an AI BOM mandate. | Same note | Paraphrase, one term quoted | |
| T3 | The note says voluntary guidance often shapes procurement questionnaires, without calling this guidance a procurement mandate; it suggests checking whether reviews ask for model source, dataset provenance, third-party components, performance limits and infrastructure dependencies, contract terms requiring timely updates, and use in incident response. | Same note | Paraphrase | |
| T4 | Erfan, Ryan and Rahman (University of Alabama), arXiv:2607.17242, posted July 19, 2026: 97,940 public Hugging Face models with more than 100 downloads, AI BOMs generated with the OWASP AIBOM Generator; the ten-row field-presence table (73.14% to 0%); caveats on placeholder descriptions, the download cutoff and generator dependence; abstract says "approximately 97.5K" where the body says 97,940; 60.65% had no datasets field (100% minus 39.35%). | https://arxiv.org/abs/2607.17242 (article cites the alphaXiv mirror https://www.alphaxiv.org/abs/2607.17242.md) | Paraphrase, one fragment quoted | |
