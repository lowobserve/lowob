# How to produce an AI BOM, step by step

Source: https://lowob.com/research/how-to-produce-an-ai-bom/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Make an AI bill of materials in six steps: inventory models, datasets and services, pick CycloneDX or SPDX 3, generate, enrich and validate it.

**To produce an AI BOM, inventory every model, dataset, library and service in your AI system, then record it in CycloneDX (ML-BOM) or SPDX 3.0 (AI profile) using a generator, fill the gaps by hand and validate the file. A generator finds what's in your code. You supply what isn't, such as model versions, licenses, training data and known limits.**

**IN SHORT:** An AI BOM (AI bill of materials) is a list of everything an AI system is built from, in a standard file format. Software already has SBOMs for libraries, and an AI BOM adds models and datasets to that. Six steps get you a file a customer or security team can read.

## Key facts

| Fact | Detail |
| --- | --- |
| CycloneDX version | Current version 1.7, released 2025-10-21 ([CycloneDX](https://cyclonedx.org/specification/overview/)) |
| CycloneDX formats | JSON, XML, Protobuf; built on ECMA-424 ([CycloneDX](https://cyclonedx.org/specification/overview/)) |
| CycloneDX ML-BOM | Represents "datasets, models, and configurations for AI and machine learning systems" ([CycloneDX](https://cyclonedx.org/capabilities/mlbom/)); added in version 1.5 ([release notes](https://github.com/CycloneDX/specification/releases)) |
| SPDX AI profile | Class AIPackage with properties including autonomyType, energyConsumption, limitation, metric, safetyRiskAssessment and typeOfModel ([SPDX 3.0.1](https://spdx.github.io/spdx-spec/v3.0.1/model/AI/AI/)) |
| SPDX conformance | Each AIPackage needs exactly one hasConcludedLicense and one hasDeclaredLicense relationship ([SPDX 3.0.1](https://spdx.github.io/spdx-spec/v3.0.1/model/AI/AI/)) |
| SPDX Dataset profile | A separate profile "provides additional metadata" for datasets ([SPDX 3.0.1](https://spdx.github.io/spdx-spec/v3.0.1/model/Dataset/Dataset/)) |
| Cisco aibom | Version 1.10.1, released November 4, 2026, Apache-2.0, Python 3.11.4 or later but below 3.14 ([PyPI](https://pypi.org/project/cisco-aibom/)); re-check for newer |
| Linux Foundation report | "Implementing AI Bill of Materials (AI BOM) with SPDX 3.0," October 2024 ([Linux Foundation](https://www.linuxfoundation.org/hubfs/LF%20Research/lfr_spdx_aibom_102524a.pdf)) |

## What is an AI BOM, and how is it different from an SBOM?

An AI BOM lists the models, datasets, configurations and services in an AI system, alongside the libraries an SBOM already covers, so it's the same parts-list idea applied to AI. For definitions and the differences with ML-BOM, read [AI SBOM vs AIBOM vs ML-BOM](https://lowob.com/research/ai-sbom-vs-aibom-vs-ml-bom/).

## Who asks for one, and what do they expect?

Security and procurement teams ask, usually as part of a vendor review, and they expect a machine-readable file, a list of models with versions, the data sources and licenses. **lowob** hasn't found a regulator that requires an AI BOM by name. The closest thing to an official list is the minimum elements that CISA and its G7 partners published in May 2026, which CISA calls "not exhaustive or mandatory" ([what is an AI bill of materials](https://lowob.com/research/what-is-an-ai-bill-of-materials/)). If a requirement matters to you, check the regulator's own page and take advice. This is general information, not legal advice.

## Step 1: How do you inventory models, datasets, prompts and services?

Write a flat list of everything the system calls or loads, and include four kinds of item:

- **Models**, hosted or local, with the exact version or checkpoint.
- **Datasets**, for training, fine-tuning and retrieval.
- **Libraries and frameworks**, as in an ordinary SBOM.
- **Services**, such as hosted APIs, vector stores and other third-party tools.

If your reviewers will want prompts and system instructions, put them in the list too. Don't skip the "unpinned" items, such as a model called by a name that points to whatever's latest. Flag them.

## Step 2: CycloneDX or SPDX 3.0: which format should you use?

Use CycloneDX if you already run SBOM tooling and want a JSON file a vulnerability scanner can read. Use SPDX 3.0.1 with the AI and Dataset profiles if a buyer or regulator asks for SPDX, or you want its named fields for energy consumption and safety risk. That's **lowob**'s decision rule. The choice narrows your tools too, because Cisco aibom is the only generator **lowob** found that writes both formats ([AI BOM tools](https://lowob.com/research/ai-bom-tools/)).

|  | CycloneDX | SPDX 3.0.1 |
| --- | --- | --- |
| AI support | ML-BOM, added in 1.5; modelCard fields for model parameters, quantitative analysis and considerations | AI profile (AIPackage) plus a separate Dataset profile |
| Current version | 1.7 | 3.0.1 |
| Formats | JSON, XML, Protobuf | JSON-LD, Turtle, N-Triples, RDF/XML |
| License rule | Not compared here, so check the CycloneDX schema | One hasConcludedLicense and one hasDeclaredLicense per AIPackage |

For the CycloneDX side, see [CycloneDX ML-BOM fields](https://lowob.com/research/cyclonedx-ml-bom-fields/). **lowob**'s own [AI BOM generator](https://lowob.com/research/ai-bom-generator/) outputs CycloneDX 1.6.

## Step 3: Which tool should generate it?

Pick a generator that matches your language and format, then check its output. Here's what **lowob** has confirmed about each one.

| Tool | What **lowob** confirmed |
| --- | --- |
| Cisco aibom | Scans codebases, container images and cloud environments; CycloneDX 1.6 and SPDX 3.0 are two of its 10 output formats; analyze needs an LLM model and provider extra ([PyPI](https://pypi.org/project/cisco-aibom/)) |
| cdxgen | Defaults to CycloneDX 1.7 and also lists 1.6 and 2.0 as targets, has an AI-BOM mode ([GitHub](https://github.com/CycloneDX/cdxgen)). CycloneDX's own site still gives 1.7 as the current version, so stay on 1.7 unless a customer asks for something else |
| Snyk | `snyk aibom` outputs CycloneDX v1.6 JSON for Python, Java, JavaScript and Go ([Snyk docs](https://docs.snyk.io/)) |
| Wiz | Lists AI-BOM capabilities in its AI-SPM product ([Wiz](https://www.wiz.io/solutions/ai-spm)) |
| OWASP AIBOM Generator | Builds CycloneDX 1.6 JSON from Hugging Face model IDs and adds a completeness score (see [AI BOM tools](https://lowob.com/research/ai-bom-tools/)) |
| Manifest | Commercial platform that generates, ingests and analyzes AIBOMs and SBOMs (see [AI BOM tools](https://lowob.com/research/ai-bom-tools/)) |

No tool here is "best", and **lowob** hasn't tested them against each other. The [AI BOM tools](https://lowob.com/research/ai-bom-tools/) page goes deeper.

## Step 4: What do you have to add by hand (versions, licenses, limitations)?

You add everything a scanner can't see, which means exact model versions, the license for each model and dataset, where the training data came from, and known limits and intended uses. In CycloneDX these go in the modelCard (fields include modelParameters, quantitativeAnalysis and considerations), and in SPDX they map to properties like limitation, informationAboutTraining and safetyRiskAssessment. Check key names against the schema before you write them.

## Step 5: How do you validate it?

Run a validator against the schema, then read the file as a reviewer would. For CycloneDX, `cyclonedx-cli validate` checks a file against the spec. Then ask whether all your models are pinned, whether every model and dataset has a license, and whether anything is marked unknown. Signing isn't covered on this page.

## Step 6: Where do you store it and when do you regenerate it?

Store it with the release, in version control or your artifact store, and regenerate it whenever a model, dataset or dependency changes. Treat it like an SBOM, with one file per release. Re-check the spec versions at least when CycloneDX or SPDX publishes a new one.

## What does a finished AI BOM look like?

Here's a minimal, invented example in CycloneDX JSON. It's only an illustration and isn't complete, so check every field name against the schema.

As you read it, look for the gaps Step 5 is meant to catch. The dataset has no license and nothing about where it came from, all three modelCard sections are empty, and there are no libraries or services in the list. So all it really tells a buyer is that one model and one dataset exist, and the parts a reviewer asks about are the parts you'd still have to add by hand. It's also written as CycloneDX 1.6, which is what most of the generators above produce. If your customer wants 1.7, generate the file again with a tool that writes it, such as cdxgen, because changing the version number in the file doesn't check anything against the newer spec.

```
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "version": 1,
  "components": [
    {
      "type": "machine-learning-model",
      "name": "example-classifier",
      "version": "2.3.0",
      "licenses": [{ "license": { "id": "Apache-2.0" } }],
      "modelCard": {
        "modelParameters": {},
        "quantitativeAnalysis": {},
        "considerations": {}
      }
    },
    {
      "type": "data",
      "name": "example-training-set",
      "version": "2026-11"
    }
  ]
}
```

## What lowob would do

1. List every model, dataset, library and service in one AI system this week.
2. Choose CycloneDX or SPDX using the rule above.
3. Run one generator and read what it missed.
4. Add versions, licenses and limitations by hand.
5. Validate the file and fix every blank.
6. Save it with the release and set a reminder to regenerate it.

To have **lowob** set this up for your team, book **lowob** SYNAPSE at [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse). Related: [AI governance framework template](https://lowob.com/research/ai-governance-framework-template/).

## Common questions

### What is the difference between an AIBOM and an SBOM?

An SBOM lists software components, and an AI BOM adds models, datasets and their configurations. See [AI SBOM vs AIBOM vs ML-BOM](https://lowob.com/research/ai-sbom-vs-aibom-vs-ml-bom/).

### Is an AI BOM required by law?

**lowob** hasn't found a law or regulator that requires an AI BOM by that name. CISA says the minimum elements it published with G7 partners in May 2026 aren't mandatory, and Annex IV of the EU AI Act asks for technical documentation that covers several of the same things without using the term ([what is an AI bill of materials](https://lowob.com/research/what-is-an-ai-bill-of-materials/)). Check the regulator's own pages and take advice, and treat this as general information, not legal advice.

### Can I generate an AI BOM automatically?

Partly. Tools such as Cisco aibom, cdxgen and Snyk generate files from code, but you still add versions, licenses and limits by hand.

### AIBOM vs CBOM?

They're different bills of materials with different contents. An AI BOM lists models and datasets, while a CBOM, or cryptography bill of materials, lists the cryptography a system uses. CycloneDX has supported the CBOM since version 1.6.

### Which format do customers prefer?

It depends on the customer, so ask. CycloneDX suits scanner pipelines, and SPDX suits buyers who ask for it by name.

## Next move

Pick one AI system you've already shipped, write the list from Step 1 by hand, then run one generator against the same code. Whatever is on your list and missing from the file is what someone has to keep up to date, so decide who that is before the next release.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-produce-an-ai-bom) Starts with a free one-hour consultation.

## Sources

- [CycloneDX specification overview](https://cyclonedx.org/specification/overview/)
- [CycloneDX ML-BOM](https://cyclonedx.org/capabilities/mlbom/)
- [CycloneDX specification releases](https://github.com/CycloneDX/specification/releases)
- [SPDX 3.0.1 AI profile](https://spdx.github.io/spdx-spec/v3.0.1/model/AI/AI/)
- [SPDX 3.0.1 Dataset profile](https://spdx.github.io/spdx-spec/v3.0.1/model/Dataset/Dataset/)
- [Cisco aibom on PyPI](https://pypi.org/project/cisco-aibom/)
- [cdxgen](https://github.com/CycloneDX/cdxgen)
- [Snyk documentation](https://docs.snyk.io/)
- [Wiz AI-SPM](https://www.wiz.io/solutions/ai-spm)
- [Linux Foundation: Implementing AI BOM with SPDX 3.0](https://www.linuxfoundation.org/hubfs/LF%20Research/lfr_spdx_aibom_102524a.pdf)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to produce an AI BOM, step by step. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-produce-an-ai-bom/](https://lowob.com/research/how-to-produce-an-ai-bom/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added what the sample file is missing and which generator also writes SPDX.
- December 23, 2026: Explained which CycloneDX version to pick in cdxgen and added what CISA and the EU AI Act say.
- December 20, 2026: First published.
