# AI BOM Generator

Source: https://lowob.com/research/ai-bom-generator/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Build an AI bill of materials (AIBOM, AI SBOM) in CycloneDX 1.6 JSON: models, datasets and libraries, plus the gaps a buyer will ask about. Free.

List the models, datasets and libraries in your AI system. The generator writes a CycloneDX 1.6 AI BOM (also called an AI SBOM or ML-BOM) you can download, and flags the gaps a buyer or security reviewer will ask about.

For every CycloneDX field an ML-BOM can carry, see [CycloneDX ML-BOM fields](https://lowob.com/research/cyclonedx-ml-bom-fields/).

## 1. The AI system

System name Version Who supplies it

## 2. Models

Every model the system calls, including hosted models you don't run yourself.

## 3. Datasets

Data used to train, fine-tune, evaluate or ground the models (for example a retrieval index).

## 4. Libraries and services

## Your AI BOM (CycloneDX 1.6, JSON)

[Send these results to **lowob** →](https://lowob.com/contact/?offer=synapse&topic=tool-ai-bom&source=tool-research-ai-bom-generator)

Validate the file with the CycloneDX CLI or your buyer's intake tool before you send it. Nothing you type leaves this browser.

## What the generator produces

An AI BOM (AI bill of materials, also called an AI SBOM or ML-BOM) lists the models, datasets and dependencies inside an AI system, so a buyer, auditor or security team can see what it's made of. This generator writes CycloneDX 1.6 JSON, using the `machine-learning-model` and `data` component types and a model card for each model, the same structure as the sample in [What Is an AI BOM?](https://lowob.com/research/what-is-an-ai-bill-of-materials/).

It also lists the gaps a buyer is likely to ask about: unpinned model versions, missing licenses, models with no datasets listed and no written limitations. CycloneDX and SPDX 3.0 both describe AI systems; the explainer compares them.

### A filled-in example

The **Load an example** button builds this file for a made-up support-ticket system.

| Line             | Entry                                                                        | CycloneDX field                                           |
|------------------|------------------------------------------------------------------------------|-----------------------------------------------------------|
| System           | support-triage-assistant, version 2.3.0                                      | `metadata.component`                                      |
| Model            | triage-classifier 2026.11 from Example Vendor Inc., Apache-2.0               | `machine-learning-model` with version, supplier, licenses |
| Task and use     | Supervised text classification that routes inbound tickets to a queue        | `modelCard`: modelParameters, useCases                    |
| Dataset          | support-tickets-2025, confidential, holds customer names and email addresses | `data` with classification, sensitiveData                 |
| Known limitation | Not evaluated on non-English text                                            | `technicalLimitations`                                    |
| Risk and fix     | Urgent complaints get misrouted; a person reviews low-confidence routes      | `ethicalConsiderations`                                   |
| Library          | langgraph 1.0.0, pkg:pypi/langgraph@1.0.0                                    | `library` with purl                                       |

### Who asks for one, and what to send

- **Banks reviewing a vendor.** Attach it as evidence for the design and component answers in [bank vendor due diligence](https://lowob.com/research/ai-vendor-due-diligence-questions-banks/).
- **Enterprise security and procurement reviewers**, before they approve a supplier with AI in the product.
- **Government guidance** points the same way: CISA and G7 partners published [minimum elements for an SBOM for AI](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/416bd74). CISA says those added elements are not mandatory.

This tool writes CycloneDX 1.6. [CycloneDX 1.7 is newer, and 2.0 has been announced](https://cyclonedx.org/news/), so ask which version the buyer's intake tool accepts.

## Where to go next

[**AI BOM explained** CycloneDX vs SPDX, a sample file and who asks for one](https://lowob.com/research/what-is-an-ai-bill-of-materials/) [**AI governance and audit-trail tools** Platforms that keep the inventory for you](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/) [**AI security and governance tools** The directory category](https://lowob.com/synapse/stack/ai-security-identity-and-governance/) [**AI governance in 2027** From policy to proof: the dates, laws and buyer checks](https://lowob.com/research/ai-governance-2027/)

## Want a second pair of eyes on your results?

Copy your results, then send them with a short brief. Chris reads every brief and replies within two working days. Every engagement starts with a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-research-ai-bom-generator)[All free tools](https://lowob.com/tools/)

## Common questions

### What is an AI BOM?

An AI bill of materials lists the models, datasets and software dependencies inside an AI system, with versions, suppliers and licenses, so others can check what it's built from. It's sometimes called an AI SBOM or ML-BOM.

### Which format should an AI BOM use?

CycloneDX 1.6 and SPDX 3.0 both support AI and dataset components. This generator writes CycloneDX JSON; check which format and version your buyer's intake tool accepts. CycloneDX 1.7 is newer than the 1.6 this tool writes.

### Who asks for an AI BOM?

Enterprise buyers, regulated firms and security reviewers, usually during vendor due diligence. The explainer covers who asks and why.

### Is anything I enter stored?

Your entries are saved in this browser so you can come back to them. Nothing is sent anywhere unless you choose to.

## Sources

- [**lowob** RESEARCH: AI BOM (AIBOM) Explained](https://lowob.com/research/what-is-an-ai-bill-of-materials/)
- [CycloneDX: v1.6 JSON reference](https://cyclonedx.org/docs/1.6/json/)
- [CycloneDX newsroom: release announcements](https://cyclonedx.org/news/)
- [CISA: SBOM for AI, minimum elements](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/416bd74)

Your answers stay in this browser. Nothing is sent to **lowob** unless you choose to send a brief.
