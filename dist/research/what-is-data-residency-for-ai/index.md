# What Is Data Residency for AI Tools?

Source: https://lowob.com/research/what-is-data-residency-for-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-10
Updated: 2026-12-20
Function: Strategy

> Summary: Data residency for AI is control over where prompts and files are stored and where the model runs. Storage vs inference, with Anthropic's settings.

<section id="answer">

**Data residency for AI tools is the ability to control the geographic location where your prompts, files, conversation history and outputs are stored, and where the model processes them.** For AI the second part matters as much as the first: a vendor can store data in Europe and still run inference (the model's work on your prompt) in another region. Anthropic's API separates the two. The inference_geo setting sets where the model runs, and workspace geo sets where data is stored at rest. On December 20, 2026, US-only inference was priced at 1.1 times the standard rate on Claude 4.6 and later models.

</section>

**IN SHORT:** Data residency means choosing which country your AI data is stored in and which country the AI runs in. Those are two separate settings, and a vendor can meet one and miss the other. Ask about both before you sign.

## Key facts

| Field | Detail |
|---|---|
| Term | Data residency for AI |
| Also called | Data location, regional processing, inference geography; data localization is a related legal term (**lowob**'s list of the usual names) |
| Created by | A concept from privacy and cloud law; no single creator |
| First released | Not confirmed as of December 20, 2026 |
| State on December 20, 2026* | Anthropic's inference_geo options are global (the default) and **lowob**. Workspace geo supports **lowob** only. US-only inference costs 1.1x the standard rate on Claude 4.6 and later ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/data-residency)) |
| Anthropic inference_geo | global (default; inference may run in any available geography) or **lowob** (US-based infrastructure only) ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/data-residency)) |
| Anthropic workspace geo | Controls storage at rest; set when the workspace is created and not changeable afterward; only **lowob** is available ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/data-residency)) |
| US-only inference price | 1.1x the standard rate across input, output, cache writes and cache reads, on Claude 4.6 and later ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/data-residency)) |
| Earlier Claude models | The inference_geo parameter returns a 400 error ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/data-residency)) |
| Related terms | Zero data retention, inference geography, workspace region, data processing addendum, model host, open-weight model |

*Fast-changing row; **lowob** rechecks it weekly.

## How it came about

Residency is an old idea from privacy and cloud law that AI has made harder, because the data now has two homes. The one dated milestone **lowob** could verify is the vendor setting itself.

| Date | Milestone | Source |
|---|---|---|
| December 20, 2026 | Anthropic's docs separate inference location from storage location and price US-only inference at 1.1x | [Anthropic docs, Data residency](https://platform.claude.com/docs/en/build-with-claude/data-residency) |

**lowob** left out the dates of the GDPR, the Schrems II ruling and the EU AI Act's general-purpose model duties, because the primary texts weren't read. They are not confirmed as of December 20, 2026. The EU AI Act's Annex XII covers transparency information for model providers and isn't about residency, so it is cited for context only: [Annex XII](https://artificialintelligenceact.eu/annex/12/). General information, not legal advice. Where it stands today: residency has two settings that must be read together, and some makers charge a premium for the stricter option.

## What is data residency for AI?

It's your say over where AI data sits and where the work happens. "Data" here means prompts, files, conversation history and outputs. A firm that stores client files in Europe but whose AI vendor runs the model in the US has met the storage rule and missed the processing rule. It needs both settings checked.

## Where does AI data live?

In more places than one. A single request touches your office, the vendor's storage, the machine that runs the model, and any logs or files kept afterward. Each stage can sit in a different country.

Visual: A request touches several places

1. Trigger: Prompt leaves your office
2. Tool call: Stored at rest: Workspace geo.
3. Agent step: Model runs: inference_geo.
4. Tool call: Logs and files: Check retention.
5. Output: Answer returned

## What is the difference between storage and inference location?

Storage is data at rest. Inference is where the model runs on it. They're independent settings at Anthropic, and moving one doesn't move the other. Checking only storage is the common mistake.

## How does Anthropic handle it?

Anthropic gives you two controls, and the second is limited today.

| Setting | What it controls | Options on December 20, 2026 |
|---|---|---|
| inference_geo | Where the model runs, set per request | global (default) or **lowob** |
| Workspace geo | Where data is stored at rest, set when you create the workspace | **lowob** only |

The inference_geo setting works on Claude 4.6 and later models. On earlier models the parameter returns a 400 error. Because only **lowob** is available for workspace geo, Anthropic's docs don't offer a European option for storage as of today. Settings like these change, so read the page before you build on it.

## What does a stricter region cost?

At Anthropic, US-only inference costs 1.1 times the standard rate, on every token category. Global routing uses standard pricing. Here's a worked example using Sonnet 5.5, which costs $2 per million input tokens and $10 per million output tokens at the standard rate. That arithmetic is **lowob**'s, not Anthropic's.

| Monthly usage | Standard (global) | US-only (1.1x) |
|---|---|---|
| 10 million input tokens | $20.00 | $22.00 |
| 2 million output tokens | $20.00 | $22.00 |
| Total | $40.00 | $44.00 |

The premium is $4 on a $40 bill. For a small team that's trivial, and for a heavy workload it grows with volume. Opus 5.5 at $4 and $20 would follow the same 1.1x rule.

## How do cloud hosts and open-weight models change it?

With a cloud host, the region is something you choose in your cloud account, so check the host's own settings. **lowob** didn't read each host's region options here. With an open-weight model you run yourself, both storage and inference stay in your own region. That is **lowob**'s reasoning, not a dated source, and you then carry the hosting, patching and security. See [What Is an Open-Weight Model?](https://lowob.com/research/what-is-an-open-weight-model/), [Model Makers vs Model Hosts](https://lowob.com/research/model-makers-vs-model-hosts/) and [What Is a Small Language Model?](https://lowob.com/research/what-is-a-small-language-model/).

## Residency vs sovereignty vs retention

Three words that get mixed up.

- **Residency** is where data sits.
- **Sovereignty** is who has legal control over it, a stricter idea.
- **Retention** is how long data is kept. Zero data retention means it isn't kept. See [What Is Zero Data Retention?](https://lowob.com/research/what-is-zero-data-retention/).

Residency also doesn't mean your data isn't used for training. That's a separate term in the vendor's data addendum.

## What to ask a vendor

Put these five questions in writing:

1. Where is data stored at rest?
2. Where does the model run for each request?
3. Can I set both, and what does it cost?
4. Are logs and files kept elsewhere?
5. Which models support the setting?

## What we'd do

1. Map one real workflow from prompt to answer and write down each place the data touches.
2. Send the five questions to every AI vendor in that workflow.
3. If you use Claude, check which model version you call, because inference_geo needs 4.6 or later.
4. Price the stricter setting on your actual volume, like the table above.
5. Decide which workflows need it. For the rest, global routing is cheaper. **lowob**'s [three decisions before any AI tool](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/) page helps frame this, and an [LLM gateway](https://lowob.com/research/what-is-an-llm-gateway/) can add control in front.

## Is data residency legally required?

*From the earlier version of this page, as last checked December 8, 2026.*

For most commercial data, no. The GDPR regulates transfers of personal data outside the EEA rather than requiring storage inside it. **lowob** has not re-read the primary texts, so treat this as a starting point for your own adviser, not a conclusion.

Residency requirements more often come from three other places: customer contracts and security questionnaires, sector rules in areas such as financial services, health and the public sector, and internal policy for sensitive categories of data.

General information, not legal advice.

## Common questions

### What is data residency in AI?

Control over where your AI data is stored and where the model processes it.

### Is storage in Europe enough?

Not if inference runs elsewhere. Ask where the model runs too.

### Does Anthropic offer US-only inference?

Yes, inference_geo **lowob** on Claude 4.6 and later, at 1.1x the standard rate per docs read December 20, 2026.

### Does self-hosting solve residency?

It keeps processing in your own region, but you carry hosting and security.

### Does data residency mean my data isn't used for training?

No. Residency is about location. Training use is a separate term in the vendor's data addendum.

## Sources

- [Anthropic docs, Data residency](https://platform.claude.com/docs/en/build-with-claude/data-residency)
- [EU AI Act, Annex XII (artificialintelligenceact.eu)](https://artificialintelligenceact.eu/annex/12/)
- Model prices: [claude.com/pricing](https://claude.com/pricing) and [Claude API pricing docs](https://platform.claude.com/docs/en/about-claude/pricing), confirmed December 20, 2026
- Related on **lowob**: [What Is Zero Data Retention?](https://lowob.com/research/what-is-zero-data-retention/), [What Is an Open-Weight Model?](https://lowob.com/research/what-is-an-open-weight-model/), [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/), [What Is a Small Language Model?](https://lowob.com/research/what-is-a-small-language-model/), [Gateway 0: three decisions before any AI tool](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.

## Related research

- [What Is Zero Data Retention (ZDR)?](https://lowob.com/research/what-is-zero-data-retention/)
- [Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [What Is a Small Language Model?](https://lowob.com/research/what-is-a-small-language-model/)
- [Gateway 0: Three Decisions Before Any AI Tool](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/)
