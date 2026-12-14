# AI Bill of Materials Tools: How to Generate an AIBOM

Source: https://lowob.com/research/ai-bom-tools/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Strategy

> Summary: Seven ways to generate an AI bill of materials compared: CycloneDX and SPDX support, what each scans, model cards and price. With a sample ML-BOM.

<section id="answer">

**AIBOM tools scan your code, containers or model hub entries and write a machine-readable list of the models, datasets, agents and libraries inside an AI system.** Free open-source options (OWASP AIBOM Generator, cdxgen, Cisco's aibom) cover most needs and output CycloneDX 1.6 or later. Commercial platforms like Snyk, Wiz and Manifest add continuous inventory and policy on top.

</section>

**IN SHORT:** If you ship an AI feature to enterprise buyers, you'll be asked what's inside it. Generate a CycloneDX AIBOM from your build pipeline with a free scanner, fill in the model card gaps by hand, and keep it with each release. Buy a platform only when you need inventory across many teams.

> **How this comparison was made:** from each project's or vendor's own documentation and announcements as of November 2026. These scanners haven't been run against a shared test repo here. See [How to test it](#how-wed-test-it).

## Key facts

| | |
|---|---|
| What an AIBOM is | A bill of materials for AI systems: models, datasets, dependencies, agents, tools |
| Main formats | CycloneDX (ML-BOM since v1.5, June 2023); SPDX 3.0 AI and Dataset profiles |
| Format most tools emit | CycloneDX 1.6 JSON (cdxgen defaults to 1.7) |
| Free generators | OWASP AIBOM Generator, cdxgen, Cisco aibom (all Apache 2.0) |
| Commercial options | Snyk (CLI and Evo), Wiz (AI-SPM), Manifest, Cisco AI Defense |
| Government guidance | CISA and G7 partners, "Software Bill of Materials for AI: Minimum Elements," voluntary, June 2026 |
| Minimum element clusters | 7: metadata, system properties, models, datasets, infrastructure, security, KPIs |
| Last checked | November 28, 2026 |

![Key numbers: A bill of materials for AI systems: models, datasets, dependencies, agents, tools; CycloneDX (ML-BOM since v1.5, June 2023); SPDX 3.0 AI and Dataset profiles; CycloneDX 1.6 JSON (cdxgen defaults to 1.7); OWASP AIBOM Generator, cdxgen, Cisco aibom (all Apache 2.0)](https://lowob.com/assets/research/visuals/ai-bom-tools-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## What goes in an AIBOM?

Everything an AI system is made of, from code libraries to models, data and services. A plain software bill of materials (SBOM) lists packages and versions. An AIBOM adds the parts that make AI behave the way it does:

- **Models:** name, version, source (for example a Hugging Face ID), license, hash.
- **Model card data:** task, architecture family, inputs and outputs, known limits.
- **Datasets:** what trained or tuned the model, where it came from, how it's classified.
- **Agents, prompts and tools:** including MCP clients and servers an agent calls.
- **Infrastructure and services:** hosted model APIs and cloud AI services in use.

The CISA and G7 guidance groups its minimum elements into seven clusters: metadata, system-level properties, models, dataset properties, infrastructure, security properties and key performance indicators. For the concept itself, see [what an AI bill of materials is](https://lowob.com/research/what-is-an-ai-bill-of-materials/).

## CycloneDX or SPDX?

Use CycloneDX unless a buyer asks for SPDX. Most of the generators checked emit CycloneDX 1.6, and its model card fields map neatly to what security reviewers ask.

| | CycloneDX | SPDX |
|---|---|---|
| AI support since | v1.5 (ML-BOM), announced June 2023 | 3.0, with AI and Dataset profiles |
| Model component | `machine-learning-model` with a `modelCard` | `AIPackage` |
| Model fields (examples) | `modelParameters`: approach, task, architectureFamily, modelArchitecture, datasets, inputs, outputs | autonomyType, domain, energyConsumption, limitation, metric, safetyRiskAssessment, typeOfModel |
| Dataset fields (examples) | `data` component with classification, governance, sensitive data | `DatasetPackage` with datasetType, datasetSize, intendedUse, knownBias |
| Where SPDX goes further | | Energy use, safety risk assessment, sensitive personal data flags |

**If you already know this:** SPDX's AI profile is stronger on regulatory-style fields (energy, safety risk, explainability). CycloneDX is stronger on tooling. Cisco's aibom is the one tool found that writes both: CycloneDX 1.6 ML-BOM and SPDX 3.0 with AI and Dataset profiles.

## AIBOM tools compared

| Tool | Type | What it scans | Output formats | Model card data | Price |
|---|---|---|---|---|---|
| **OWASP AIBOM Generator** | Open source (Apache 2.0); CLI plus hosted demo | Hugging Face model IDs: model cards, configs, repo files | CycloneDX 1.6 JSON; aligned with SPDX AI profile | Yes, pulled from Hugging Face; adds a completeness score | Free |
| **cdxgen** (OWASP) | Open source (Apache 2.0) CLI | Codebases, plus prompt files, AI services, MCP configs, model metadata; Hugging Face purls and URLs via `aibom` | CycloneDX 1.7 by default; 1.6 and 2.0 supported | Model metadata | Free |
| **Cisco aibom** | Open source (Apache 2.0) CLI; v1.10.1, Nov 4, 2026 | Codebases, container images, cloud environments; Python, JS/TS, Java, Go, Rust, Ruby, C# | CycloneDX 1.6 ML-BOM, SPDX 3.0 AI and Dataset, JSON, SARIF, HTML, Markdown, CSV and more | Agents, prompts, models, tools and how they connect | Free; optional upload to Cisco AI Defense |
| **Snyk CLI `snyk aibom`** | Commercial vendor CLI; no longer needs the experimental flag from CLI v1.1304.0 | Local projects in Python, Java, JavaScript, Go | CycloneDX 1.6 JSON | Model card and license info where available; agents, tools, MCP clients and servers | Plan requirements not stated in the docs reviewed |
| **Snyk Evo** | Commercial platform | AI components across projects | CycloneDX 1.6 (all ModelCard fields, per Snyk) | Yes, plus origin, hash and license normalization | Not published |
| **Wiz AI-SPM** | Commercial cloud security platform | Cloud environments, agentless: AI services (such as Bedrock, SageMaker, Vertex AI), libraries, SDKs | Export format not stated in the announcement | Not described | Not published |
| **Manifest** | Commercial supply chain platform; AIBOM capability announced December 2023 | Generates, ingests and analyzes AIBOMs and SBOMs | Format not stated in the announcement | Built on SBOM and model card concepts | Demo only |

Checked November 28, 2026. Vendor pages win if they disagree.

## Sample output: what a CycloneDX AIBOM looks like

Here's a trimmed example of the shape a CycloneDX 1.6 AIBOM takes for one model and one dataset. The field names follow the CycloneDX 1.6 schema; the values are illustrative.

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "components": [
    {
      "type": "machine-learning-model",
      "bom-ref": "model-support-classifier",
      "name": "support-ticket-classifier",
      "version": "2.3.0",
      "licenses": [{ "license": { "id": "Apache-2.0" } }],
      "modelCard": {
        "modelParameters": {
          "approach": { "type": "supervised" },
          "task": "text-classification",
          "architectureFamily": "BERT",
          "modelArchitecture": "BertForSequenceClassification",
          "datasets": [{ "ref": "data-tickets-2025" }],
          "inputs": [{ "format": "text" }],
          "outputs": [{ "format": "label" }]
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
          "name": "support-tickets-2025",
          "classification": "confidential"
        }
      ]
    }
  ]
}
```

Notice what a scanner can't know: that the training data is confidential, what the model's limits are, who owns it. Scanners fill the technical half. Your team fills the rest, usually from a [model card](https://lowob.com/research/what-is-a-model-card/).

## Who asks for an AIBOM?

Three groups, in the order you'll meet them.

1. **Enterprise security reviewers.** When a buyer's security team wants to know which models you use, where they're hosted and what data they saw, an AIBOM answers in one file.
2. **Government buyers.** CISA and G7 partners (Canada, France, Germany, Italy, Japan, the UK and the EU) published minimum elements for SBOMs for AI. It's voluntary and creates no new legal duty, per Morgan Lewis, but it gives buyers a checklist.
3. **Regulators.** Rules that ask for technical documentation of AI systems ask for the facts an AIBOM holds. The guide to [documenting an AI model for regulators](https://lowob.com/research/how-to-document-an-ai-model-for-regulators/) maps that out.

## Worked example: a sales team's AI email assistant

Illustrative numbers. A startup sells an AI email assistant to a bank. The bank's security team asks for an AIBOM before the pilot.

| Step | Tool | Time (illustrative) | Result |
|---|---|---|---|
| Scan the repo and container | Cisco aibom or cdxgen | 15 minutes | 2 hosted model APIs, 1 open model, 3 agent tools, 2 MCP servers found |
| Pull model card data for the open model | OWASP AIBOM Generator | 5 minutes | Model card fields plus a completeness score |
| Fill gaps by hand | Spreadsheet, then merge | 2 hours | Dataset classification, owner, known limits |
| Add to CI | Pipeline step on each release | 1 hour | A fresh AIBOM stored with every build |

About half a day, once. After that it's free on every release. Compare that with answering the same component questions by email for each new buyer.

## How to test it

Point every free tool at the same repo with a known set of AI components and score:

1. **Recall:** share of known models, datasets, prompts and MCP servers each tool finds.
2. **False positives:** components reported that aren't really there.
3. **Validity:** whether the output passes a CycloneDX or SPDX schema validator.
4. **Model card depth:** how many `modelCard` fields come back filled.
5. **Pipeline fit:** time to run in CI and whether it fails the build cleanly.

## The verdict, by use case

Tools are scored on five criteria, one point each: open format output (CycloneDX or SPDX), breadth of what it scans (code, containers, cloud, model hubs), model card depth, documented agent and MCP coverage, and public pricing or a free tier. A point is awarded only where the tool's own documentation shows it.

| Tool | **lowob** score | Use it when | Skip it when |
|---|---|---|---|
| Cisco aibom | 5/5 | You want CycloneDX and SPDX from one free scanner across code and containers | You need a hosted dashboard without Cisco AI Defense |
| cdxgen | 4/5 | You already generate SBOMs with it and want AI parts in the same file | You need SPDX AI fields |
| OWASP AIBOM Generator | 3/5 | You ship or fine-tune Hugging Face models and need model card data fast | Your system mostly calls hosted APIs |
| Snyk CLI and Evo | 3/5 | You already use Snyk for code security | You want a free standalone tool |
| Wiz AI-SPM | 2/5 | You need cloud-wide AI inventory, agentless | You need a portable AIBOM file for a buyer |
| Manifest | 2/5 | You manage SBOMs and AIBOMs from many suppliers | You need a quick self-serve start |

**Best pick for most teams: start with Cisco aibom or cdxgen in CI, add the OWASP generator for open models.** Move to a platform when more than a handful of teams ship AI.

## What **lowob** would do

1. Run one free scanner on your main AI repo today and save the CycloneDX file.
2. Compare what it found with what your engineers say is in there. Note the gaps.
3. Add owner, data classification and known limits by hand for each model.
4. Put the scan in your build pipeline so every release gets a fresh AIBOM.
5. Check the file against the CISA and G7 minimum element clusters before your next security review.

## Common questions

### What is an AIBOM?

An AI bill of materials: a machine-readable list of the models, datasets, libraries, prompts, agents and tools inside an AI system, with versions, sources and licenses. It's a software bill of materials extended to cover AI parts.

### What format should an AIBOM use?

CycloneDX or SPDX. CycloneDX added machine learning support in v1.5 in 2023 and most tools checked output CycloneDX 1.6 JSON. SPDX 3.0 has AI and Dataset profiles. Pick the one your buyers and security tools already read.

### What is a CycloneDX ML-BOM?

CycloneDX's machine learning bill of materials capability. It describes models and datasets as components, with a model card section covering things like task, architecture family, inputs and outputs.

### Is there a free AIBOM generator?

Yes. The OWASP AIBOM Generator, cdxgen and Cisco's aibom tool are all Apache 2.0 open source. Snyk's CLI also has an aibom command; check your Snyk plan for access.

### Who asks for an AIBOM?

Enterprise security and procurement teams, government buyers, and regulators asking for technical documentation. In 2026 CISA and G7 partners published voluntary minimum elements for SBOMs for AI, which gives buyers a checklist to ask against.

### Is an AIBOM required by law?

Not as a named document in the guidance reviewed. The CISA and G7 minimum elements are voluntary. But regulators and large buyers ask for the same facts an AIBOM holds, so having one makes those requests quick.

### How is an AIBOM different from a model card?

A model card describes one model: what it's for, how it was trained and evaluated, its limits. An AIBOM inventories every component of a system, and can embed model card data for each model it lists.

### How often should I regenerate an AIBOM?

On every release, from your build pipeline, the same way you'd generate an SBOM. Models, prompts and MCP servers change more often than libraries, so a quarterly manual inventory goes stale fast.

On the calendar · **groundcontrol**

- Dec 2, 2026 [EU AI Act: new prohibitions and synthetic-content marking apply](https://lowob.com/research/ground-control/regulation/#2-december-2026-under-regulation-eu-2026-1744-article) Rule
- Jan 1, 2027 [Colorado automated decision-making law takes effect](https://lowob.com/research/ground-control/regulation/#1-january-2027-colorado-s-automated-decision-making-tec) Rule

[See every date →](https://lowob.com/research/ground-control/)

## Next move

Run one free scanner against your main AI repo this week and send the file to whoever answers your security questionnaires. Then read [what an AI bill of materials is](https://lowob.com/research/what-is-an-ai-bill-of-materials/) and [how to document an AI model for regulators](https://lowob.com/research/how-to-document-an-ai-model-for-regulators/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [CycloneDX: ML-BOM capability](https://cyclonedx.org/capabilities/mlbom/)
- [CycloneDX: v1.5 released](https://cyclonedx.org/news/cyclonedx-v1.5-released/)
- [CycloneDX v1.6 JSON reference](https://cyclonedx.org/docs/1.6/json/)
- [SPDX: AI and datasets](https://spdx.dev/learn/areas-of-interest/ai/)
- [SPDX 3.0.1 specification: AI profile](https://spdx.github.io/spdx-spec/v3.0.1/model/AI/AI/)
- [OWASP GenAI Security Project: AIBOM Generator README](https://cdn.jsdelivr.net/gh/GenAI-Security-Project/aibom-generator@main/README.md)
- [cdxgen on GitHub](https://github.com/cdxgen/cdxgen)
- [Snyk docs: snyk aibom](https://docs.snyk.io/developer-tools/snyk-cli/commands/aibom)
- [Snyk blog: Evo adds CycloneDX AI-BOM support](https://snyk.io/de/blog/evo-adds-cyclonedx/)
- [PyPI: cisco-aibom](https://pypi.org/p/cisco-aibom/)
- [Cisco blog: AI BOM in Cisco AI Defense](https://blogs.cisco.com/ai/know-your-ai-stack-introducing-ai-bom-in-cisco-ai-defense)
- [PR Newswire: Manifest AIBOM capability](https://prnewswire.com/news-releases/manifests-breakthrough-artificial-intelligence-bill-of-materials-aiboms-capability-delivers-ai-transparency-and-security-302007699.html)
- [Wiz blog: AI Security Posture Management](https://wiz.io/blog/ai-security-posture-management)
- [Morgan Lewis: CISA and G7 partners release minimum elements for AI SBOMs](https://www.morganlewis.com/pubs/2026/06/us-cisa-g7-partners-in-europe-and-asia-release-minimum-elements-for-ai-software-bills-of-materials)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
