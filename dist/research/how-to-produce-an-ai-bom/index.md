# How to produce an AI BOM, step by step

Source: https://lowob.com/research/how-to-produce-an-ai-bom/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Make an AI bill of materials in six steps: inventory models, datasets and services, pick CycloneDX or SPDX 3, generate, enrich and validate it.

<section id="answer">

**To produce an AI BOM, inventory every model, dataset, library and service in your AI system, then record it in CycloneDX (ML-BOM) or SPDX 3.0 (AI profile) using a generator, fill the gaps by hand and validate the file. A generator finds what's in your code. You supply what isn't, such as model versions, licenses, training data and known limits.**

</section>

**IN SHORT:** An AI BOM (AI bill of materials) is a list of everything an AI system is built from, in a standard file format. Software already has SBOMs for libraries. An AI BOM adds models and datasets. Six steps get you a file a customer or security team can read.

## Key facts

| Fact | Detail |
|---|---|
| CycloneDX version | Current version 1.7, with a release date of 2025-10-21 on the spec page, which also shows a second date, 2025-12-10, unexplained ([CycloneDX](https://cyclonedx.org/specification/overview/)) |
| CycloneDX formats | JSON, XML, Protobuf; built on ECMA-424 ([CycloneDX](https://cyclonedx.org/specification/overview/)) |
| CycloneDX ML-BOM | Represents "datasets, models, and configurations for AI and machine learning systems" ([CycloneDX](https://cyclonedx.org/capabilities/mlbom/)); added in version 1.5 ([release notes](https://github.com/CycloneDX/specification/releases)) |
| SPDX AI profile | Class AIPackage with properties including autonomyType, energyConsumption, limitation, metric, safetyRiskAssessment and typeOfModel ([SPDX 3.0.1](https://spdx.github.io/spdx-spec/v3.0.1/model/AI/AI/)) |
| SPDX conformance | Each AIPackage needs exactly one hasConcludedLicense and one hasDeclaredLicense relationship ([SPDX 3.0.1](https://spdx.github.io/spdx-spec/v3.0.1/model/AI/AI/)) |
| SPDX Dataset profile | A separate profile "provides additional metadata" for datasets ([SPDX 3.0.1](https://spdx.github.io/spdx-spec/v3.0.1/model/Dataset/Dataset/)) |
| Cisco aibom | Version 1.10.1, released November 4, 2026, Apache-2.0, Python 3.11.4 or later but below 3.14 ([PyPI](https://pypi.org/project/cisco-aibom/)); re-check for newer |
| Linux Foundation report | "Implementing AI Bill of Materials (AI BOM) with SPDX 3.0," October 2024 ([Linux Foundation](https://www.linuxfoundation.org/hubfs/LF%20Research/lfr_spdx_aibom_102524a.pdf)) |

## What is an AI BOM, and how is it different from an SBOM?

An AI BOM lists the models, datasets, configurations and services in an AI system, alongside the libraries an SBOM already covers. It's the same idea, a parts list, applied to AI. For definitions and the differences with ML-BOM, read [AI SBOM vs AIBOM vs ML-BOM](https://lowob.com/research/ai-sbom-vs-aibom-vs-ml-bom/).

## Who asks for one, and what do they expect?

Security and procurement teams ask, usually as part of a vendor review. They expect a machine-readable file, a list of models with versions, the data sources and licenses. Whether any regulator requires an AI BOM isn't something **lowob** has researched, so **lowob** doesn't say one does. If a requirement matters to you, check the regulator's own page and take advice. This is general information, not legal advice.

## Step 1: How do you inventory models, datasets, prompts and services?

Write a flat list of everything the system calls or loads. Include four kinds of item:

- **Models**, hosted or local, with the exact version or checkpoint.
- **Datasets**, for training, fine-tuning and retrieval.
- **Libraries and frameworks**, as in an ordinary SBOM.
- **Services**, such as hosted APIs, vector stores and other third-party tools.

Prompts and system instructions belong in the list if your reviewers will want them. Don't skip the "unpinned" ones, such as a model called by a name that points to whatever's latest. Flag them.

## Step 2: CycloneDX or SPDX 3.0: which format should you use?

Use CycloneDX if you already run SBOM tooling and want a JSON file a vulnerability scanner can read. Use SPDX 3.0.1 with the AI and Dataset profiles if a buyer or regulator asks for SPDX, or you want its named fields for energy consumption and safety risk. That's **lowob**'s decision rule.

| | CycloneDX | SPDX 3.0.1 |
|---|---|---|
| AI support | ML-BOM, added in 1.5; modelCard fields for model parameters, quantitative analysis and considerations | AI profile (AIPackage) plus a separate Dataset profile |
| Current version | 1.7 | 3.0.1 |
| Formats | JSON, XML, Protobuf | See the SPDX spec |
| License rule | Not covered here | One hasConcludedLicense and one hasDeclaredLicense per AIPackage |


Not every SPDX property is mapped here to its closest CycloneDX field. For the CycloneDX side, see [CycloneDX ML-BOM fields](https://lowob.com/research/cyclonedx-ml-bom-fields/). **lowob**'s own [AI BOM generator](https://lowob.com/research/ai-bom-generator/) outputs CycloneDX 1.6.

## Step 3: Which tool should generate it?

Pick a generator that matches your language and format, then check its output. Here is what **lowob** has confirmed.

| Tool | What **lowob** confirmed |
|---|---|
| Cisco aibom | Scans codebases, container images and cloud environments; CycloneDX 1.6 is one of 10 output formats; analyze needs an LLM model and provider extra ([PyPI](https://pypi.org/project/cisco-aibom/)) |
| cdxgen | Defaults to CycloneDX 1.7, also supports 1.6 and 2.0, has an AI-BOM mode ([GitHub](https://github.com/CycloneDX/cdxgen)) |
| Snyk | `snyk aibom` outputs CycloneDX v1.6 JSON for Python, Java, JavaScript and Go ([Snyk docs](https://docs.snyk.io/)) |
| Wiz | Lists AI-BOM capabilities in its AI-SPM product ([Wiz](https://www.wiz.io/solutions/ai-spm)) |
| OWASP AIBOM Generator | Not confirmed; **lowob** couldn't read its repository |
| Manifest | Not read |

No tool is "best" here. **lowob** hasn't tested them against each other. The [AI BOM tools](https://lowob.com/research/ai-bom-tools/) page goes deeper.

## Step 4: What do you have to add by hand (versions, licenses, limitations)?

Everything a scanner can't see. That means exact model versions, the license for each model and dataset, where the training data came from, and known limits and intended uses. In CycloneDX these go in the modelCard (fields include modelParameters, quantitativeAnalysis and considerations). In SPDX they map to properties like limitation, informationAboutTraining and safetyRiskAssessment. Check key names against the schema before you write them.

## Step 5: How do you validate it?

Run a validator against the schema, then read the file as a reviewer would. For CycloneDX, `cyclonedx-cli validate` checks a file against the spec. Then ask: are all models pinned? Does every model and dataset have a license? Is anything marked unknown? Signing isn't covered on this page.

## Step 6: Where do you store it and when do you regenerate it?

Store it with the release, in version control or your artifact store, and regenerate it whenever a model, dataset or dependency changes. Treat it like an SBOM: one file per release. Re-check the spec versions at least when CycloneDX or SPDX publishes a new one.

## What does a finished AI BOM look like?

Here is a minimal, invented example in CycloneDX JSON. It's illustrative and not complete. Check every field name against the schema.

```json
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

## What we'd do

1. List every model, dataset, library and service in one AI system this week.
2. Choose CycloneDX or SPDX using the rule above.
3. Run one generator and read what it missed.
4. Add versions, licenses and limitations by hand.
5. Validate the file and fix every blank.
6. Save it with the release and set a reminder to regenerate it.

To have **lowob** set this up for your team, book **lowob** SYNAPSE at [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse). Related: [AI governance framework template](https://lowob.com/research/ai-governance-framework-template/).

## Common questions

### What is the difference between an AIBOM and an SBOM?

An SBOM lists software components. An AI BOM adds models, datasets and their configurations. See [AI SBOM vs AIBOM vs ML-BOM](https://lowob.com/research/ai-sbom-vs-aibom-vs-ml-bom/).

### Is an AI BOM required by law?

**lowob** hasn't found a regulator requirement it can cite, so it can't say it is. Check the regulator's own pages and take advice. General information, not legal advice.

### Can I generate an AI BOM automatically?

Partly. Tools such as Cisco aibom, cdxgen and Snyk generate files from code. You still add versions, licenses and limits by hand.

### AIBOM vs CBOM?

They're different bills of materials with different contents. An AI BOM lists models and datasets. CBOMs weren't researched for this page, so **lowob** doesn't define them here.

### Which format do customers prefer?

It depends on the customer. Ask. CycloneDX suits scanner pipelines, and SPDX suits buyers who ask for it by name.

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

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [AI Bill of Materials Tools: How to Generate an AIBOM](https://lowob.com/research/ai-bom-tools/)
- [AI BOM Generator](https://lowob.com/research/ai-bom-generator/)
- [AI SBOM vs AIBOM vs ML-BOM: What Each Name Means, Who Uses It, and Which Format to Ask For](https://lowob.com/research/ai-sbom-vs-aibom-vs-ml-bom/)
- [CycloneDX 1.6 Machine Learning BOM Fields: The Model Card and Dataset Reference](https://lowob.com/research/cyclonedx-ml-bom-fields/)
- [AI Governance Framework Template for Mid-Size Financial Firms](https://lowob.com/research/ai-governance-framework-template/)
- [Top 5 AI Governance and Audit-Trail Tools](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/)
- [The Best AI Security and Governance Tools for 2027](https://lowob.com/synapse/stack/ai-security-identity-and-governance/)
