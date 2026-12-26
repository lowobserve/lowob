# CycloneDX 1.6 Machine Learning BOM Fields: The Model Card and Dataset Reference

Source: https://lowob.com/research/cyclonedx-ml-bom-fields/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: Every CycloneDX 1.6 field for an AI model: the machine-learning-model component, the modelCard's three parts and the data component, from cyclonedx.org.

**CycloneDX 1.7 is the current version; this reference covers 1.6. CycloneDX 1.6 describes an AI model as a component of type machine-learning-model with a modelCard in three parts: modelParameters (7 fields), quantitativeAnalysis and considerations (7 fields).** Training and evaluation data get their own component of type data, which the model card links to.

**IN SHORT:** The model card is optional in the schema, and none of its fields are required, so a valid AI BOM can say almost nothing. The fields a bank or enterprise buyer will read first are the version, supplier and license on the component, then datasets, performance metrics and technical limitations in the model card. This reference lists every field with what it holds, checked against cyclonedx.org on December 9, 2026.

**What this means for 2027:** As banks and enterprise buyers ask AI vendors for a component list, the model card is what separates a thin AI BOM from a useful one. Fill in datasets, performance metrics and limitations before a reviewer asks.

## Key facts

| Item | What the schema says | Checked |
| --- | --- | --- |
| Component types | 13, including machine-learning-model and data | December 9, 2026 |
| modelCard | "SHOULD be specified" for machine-learning-model components and not used on other types; no required fields | December 9, 2026 |
| modelCard top level | bom-ref, modelParameters, quantitativeAnalysis, considerations, properties | December 9, 2026 |
| modelParameters | 7 fields: approach, task, architectureFamily, modelArchitecture, datasets, inputs, outputs | December 9, 2026 |
| considerations | 7 fields, from users to fairnessAssessments | December 9, 2026 |
| Data component | Required field: type (source-code, configuration, dataset, definition or other) | December 9, 2026 |
| Hyperparameters | Mentioned in the modelParameters description; no field of their own | December 9, 2026 |

## How does CycloneDX describe an AI model?

CycloneDX describes an AI model as a component. The component type list in CycloneDX 1.6 has 13 values: application, framework, library, container, platform, operating-system, device, device-driver, firmware, file, machine-learning-model, data and cryptographic-asset. A model gets **machine-learning-model**, and it carries the usual component fields (name, version, supplier, licenses) plus a **modelCard**.

The schema describes the model card as covering a model's intended uses and limitations, including biases and ethical considerations, and says it "SHOULD be specified" for machine-learning-model components and must not be used on other types. Nothing inside it is required.

![Diagram of the three parts of a CycloneDX 1.6 model card: modelParameters with 7 fields, quantitativeAnalysis with 2 and considerations with 7. Under each part it lists fields buyers read first, such as datasets, performanceMetrics and technicalLimitations.](https://lowob.com/research/cyclonedx-ml-bom-fields/chart-modelcard.svg)

## What goes in modelParameters?

The modelParameters fields cover how the model was built and what it was trained on.

| Field | What it holds | Example value |
| --- | --- | --- |
| **approach** | Object with a type: supervised, unsupervised, reinforcement-learning, semi-supervised or self-supervised | supervised |
| **task** | What the model does to its input and output, such as classification, regression or clustering | text-classification |
| **architectureFamily** | The architecture family, such as transformer or CNN | transformer |
| **modelArchitecture** | The specific architecture, such as GPT-1 or ResNet-50 | your model name |
| **datasets** | Training and evaluation data: an inline data object or a ref to a data component | ref: data-support-tickets |
| **inputs** | Input formats; each item has one field, format | string |
| **outputs** | Output formats; each item has one field, format | string |

The description of modelParameters mentions "hyper-parameters for construction of the model," but there's no field for them. If you need to record them, use properties elsewhere in the component.

## What goes in quantitativeAnalysis?

There are two fields here. **performanceMetrics** is a list, and each metric has a type (accuracy, F1 score, precision), a value, a slice (the subset of data it was measured on, unsliced if blank) and a confidenceInterval with lowerBound and upperBound. type, value, slice and both interval bounds are text in the schema, so "0.91" and "91%" both validate and you'll want to pick one style. **graphics** holds a description and a collection of named images, base64-encoded if binary.

## What goes in considerations?

| Field | What it holds |
| --- | --- |
| **users** | Intended users (list of text) |
| **useCases** | Intended uses (list of text) |
| **technicalLimitations** | Known limitations (list of text) |
| **performanceTradeoffs** | Known accuracy or performance tradeoffs (list of text) |
| **ethicalConsiderations** | Risks, each with name and mitigationStrategy |
| **fairnessAssessments** | Each with groupAtRisk, benefits, harms and mitigationStrategy |
| **environmentalConsiderations** | energyConsumptions (activity, energyProviders, activityEnergyCost, co2CostEquivalent, co2CostOffset) and properties |

The energy activity field takes one of nine values: design, data-collection, data-preparation, training, fine-tuning, validation, deployment, inference or other.

## How are datasets described?

As separate components of type **data**, each with a data object. Its fields are bom-ref, type (required: source-code, configuration, dataset, definition or other), name, contents (an attachment, a URL or properties), classification, sensitiveData (a list of text), graphics, description and governance. Governance names custodians, owners and stewards. The model card's datasets field can either embed this object or point to the data component with a ref, which keeps one dataset reusable across several models.

## Which fields do buyers read first?

If you map the fields to what a reviewer needs, you end up with a short list. Here's how it looks against the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/):

| Reviewer question | Fields that answer it |
| --- | --- |
| What is it and who supplies it? (inventory) | name, version, supplier, licenses on the component |
| What was it trained on? (data governance) | modelParameters.datasets, and each data component's classification, sensitiveData and governance |
| How well does it work? (testing) | quantitativeAnalysis.performanceMetrics with slice and confidenceInterval |
| Where does it fail? (documentation) | considerations.technicalLimitations and performanceTradeoffs |
| What could go wrong for people? (oversight) | considerations.ethicalConsiderations and fairnessAssessments |

A pinned version matters more than any model card field. A model that changes under the same name breaks every record built on it.

## What lowob would do

Start with the [AI BOM generator](https://lowob.com/research/ai-bom-generator/), which fills the component, the data components and a model card with approach, task, datasets, use cases, limitations and one ethical consideration. Then add performance metrics by hand from your last evaluation run, with the slice named. Validate the file against the schema before it goes to a buyer. For how CycloneDX compares with SPDX, see [AI BOM explained](https://lowob.com/research/what-is-an-ai-bill-of-materials/); for software that maintains the file, see [AI BOM tools](https://lowob.com/research/ai-bom-tools/).

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=ai-bom-fields&source=cyclonedx-ml-bom-fields)

## Common questions

### What is an ML-BOM in CycloneDX?

A CycloneDX bill of materials that lists machine learning models and datasets alongside software. Models use the machine-learning-model component type with a modelCard; datasets use the data component type.

### Which modelCard fields are required in CycloneDX 1.6?

None. The schema says a model card should be specified for machine-learning-model components, but no field inside it is required. Buyers will still expect datasets, performance metrics and technical limitations.

### Can CycloneDX record hyperparameters?

Not in a dedicated field. The modelParameters description mentions hyperparameters, but the object has only approach, task, architectureFamily, modelArchitecture, datasets, inputs and outputs. Use properties for anything else.

### What approach types does CycloneDX allow?

CycloneDX allows five approach types: supervised, unsupervised, reinforcement-learning, semi-supervised and self-supervised.

## Sources

- [CycloneDX: v1.6 JSON reference](https://cyclonedx.org/docs/1.6/json/)
- [CycloneDX: bom-1.6 JSON schema](https://cyclonedx.org/schema/bom-1.6.schema.json)
- [CycloneDX: Machine Learning Bill of Materials (ML-BOM)](https://cyclonedx.org/capabilities/mlbom/)
- [**lowob** RESEARCH: AI BOM generator](https://lowob.com/research/ai-bom-generator/)
- [**lowob** RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the considerations object to seven fields; properties sits on the model card itself.
- Dec 9, 2026: Published.
