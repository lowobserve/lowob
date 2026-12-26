# What Is Data Residency for AI Tools?

Source: https://lowob.com/research/what-is-data-residency-for-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-10
Updated: 2026-12-24
Function: Strategy

> Summary: Data residency for AI is control over where prompts and files are stored and where the model runs. Storage vs inference, with Anthropic's settings.

**Data residency for AI tools means choosing where in the world your prompts, files, conversation history and outputs are stored, and where the model processes them.** For AI the second part matters as much as the first: a vendor can store data in Europe and still run inference (the model's work on your prompt) in another region. Anthropic's API shows the split. The inference_geo setting controls where the model runs, and workspace geo controls where data is stored. On December 20, 2026, US-only inference was priced at 1.1 times the standard rate on Claude 4.6 and later models.

**IN SHORT:** Data residency means choosing which country your AI data is stored in and which country the AI runs in. Those are two separate settings, and a vendor can meet one and miss the other. Ask about both before you sign.

## Key facts

| Field | Detail |
| --- | --- |
| Term | Data residency for AI |
| Also called | Data location, regional processing, inference geography; data localization is a related legal term |
| Anthropic inference_geo | global (default; inference may run in any available geography) or **us** (US-based infrastructure only) ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/data-residency)) |
| Anthropic workspace geo | Controls storage at rest, plus side jobs such as running code and converting images; set when the workspace is created and not changeable afterward; only us is available ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/data-residency)) |
| US-only inference price | 1.1x the standard rate across input, output, cache writes and cache reads, on Claude 4.6 and later ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/data-residency)) |
| Earlier Claude models | The inference_geo parameter returns a 400 error ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/data-residency)) |
| Related terms | Zero data retention, inference geography, workspace region, data processing addendum, model host, open-weight model |

Anthropic's settings and prices are as read on December 20, 2026. They change often, so check the docs before you build on them.

## What is data residency for AI?

It's your say over where AI data sits and where the work happens, and "data" here means prompts, files, conversation history and outputs. Say a firm has promised a client that its files will be stored and processed in Europe, but its AI vendor stores them there and runs the model in the US. It has met the storage half of that promise and missed the processing half, so both settings need checking.

## Where does AI data live?

In more places than one. A single request touches your office, the vendor's storage, the machine that runs the model, and any logs or files kept afterward. Each stage can sit in a different country.

![Flow: prompt, stored at rest, model runs, logs and files, answer. Each stage can sit in a different country.](https://lowob.com/assets/research/visuals/what-is-data-residency-for-ai-2.svg)

A request touches several places

Text version of this visual

1. Trigger: Prompt leaves your office
2. Tool call: Stored at rest: Workspace geo.
3. Agent step: Model runs: inference_geo.
4. Tool call: Logs and files: Check retention.
5. Output: Answer returned

## What is the difference between storage and inference location?

Storage is your data at rest, and inference is where the model runs on it. At Anthropic they're independent settings, so moving one doesn't move the other, and the common mistake is to check only storage.

## How does Anthropic handle it?

Anthropic gives you two controls, and the second is limited today.

| Setting | What it controls | Options on December 20, 2026 |
| --- | --- | --- |
| inference_geo | Where the model runs, set per request | global (default) or **us** |
| Workspace geo | Where data is stored at rest, set when you create the workspace | **us** only |

The inference_geo setting works on Claude 4.6 and later models. On earlier models the parameter returns a 400 error, meaning the request fails. An administrator can also limit a workspace to US-only inference, so nobody sends a request elsewhere by accident. Because us is the only value for workspace geo, Anthropic's own API doesn't offer European storage today.

## What does a stricter region cost?

At Anthropic, US-only inference costs 1.1 times the standard rate, on every token category (tokens are the chunks of text you're billed for). Global routing uses standard pricing. Here's **lowob**'s worked example using Sonnet 5.6, which costs $2 per million input tokens and $10 per million output tokens at the standard rate. Sonnet 5.5 costs the same.

| Monthly usage | Standard (global) | US-only (1.1x) |
| --- | --- | --- |
| 10 million input tokens | $20.00 | $22.00 |
| 2 million output tokens | $20.00 | $22.00 |
| Total | $40.00 | $44.00 |

The premium is $4 on a $40 bill. It's always 10%, so it's trivial for a small team and worth budgeting for on a heavy workload. Opus 5.6 and 5.5, both at $4 and $20, follow the same 1.1x rule.

OpenAI charges for this too. It adds 10% for regional processing on models released on or after March 5, 2026, as covered on **lowob**'s page about [AI inference cost](https://lowob.com/research/what-is-ai-inference-cost/). So with either maker, a tenth more on the token bill is a fair first estimate, and at that size it makes sense to let your contracts decide whether you need a fixed region and then budget for it.

## How do cloud hosts and open-weight models change it?

With a cloud host, the region comes from your cloud account and not from Anthropic's setting. On Amazon Bedrock and Google's own Claude service, the endpoint or inference profile you call decides where the model runs, and each has its own regional pricing. Microsoft Foundry has a US-only deployment type ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/data-residency)). So if you need a region Anthropic's API doesn't offer, ask your cloud host whether it runs your model there.

With an open-weight model (one you can download and run yourself), storage and inference both stay wherever you put the machine, but the hosting, patching and security become your job. See [What Is an Open-Weight Model?](https://lowob.com/research/what-is-an-open-weight-model/), [Model Makers vs Model Hosts](https://lowob.com/research/model-makers-vs-model-hosts/) and [What Is a Small Language Model?](https://lowob.com/research/what-is-a-small-language-model/).

## Residency vs sovereignty vs retention

These three words often get mixed up.

- **Residency** is where data is stored and processed.
- **Sovereignty** is who has legal control over it, a stricter idea.
- **Retention** is how long data is kept. Zero data retention means it isn't kept. See [What Is Zero Data Retention?](https://lowob.com/research/what-is-zero-data-retention/).

Residency also doesn't mean a vendor won't train on your data, which is a separate term in its data addendum.

## What to ask a vendor

It's worth putting these five questions in writing.

1. Where is data stored at rest?
2. Where does the model run for each request?
3. Can I set both, and what does it cost?
4. Are logs and files kept elsewhere?
5. Which models support the setting?

## What lowob would do

1. Take one real workflow, map it from prompt to answer, and write down each place the data touches.
2. Send the five questions to every AI vendor in that workflow.
3. If you use Claude, check which model version you call, because inference_geo needs 4.6 or later.
4. Price the stricter setting on your actual volume, the way the table above does.
5. Then decide which workflows need it, since global routing is cheaper for the rest. **lowob**'s [three decisions before any AI tool](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/) page helps frame this, and an [LLM gateway](https://lowob.com/research/what-is-an-llm-gateway/) can add control in front.

## Is data residency legally required?

For most commercial data, no. The GDPR regulates transfers of personal data outside the EEA rather than requiring storage inside it. Other countries have their own rules, so check each one you hold customer data for. Use this as a starting point with your own adviser.

You're more likely to run into residency requirements from three other places, which are customer contracts and security questionnaires, sector rules in areas such as financial services, health and the public sector, and internal policy for sensitive categories of data.

General information, not legal advice.

## Common questions

### What is data residency in AI?

Control over where your AI data is stored and where the model processes it.

### Is storage in Europe enough?

Not if inference runs elsewhere. Ask where the model runs too.

### Does Anthropic offer US-only inference?

Yes, inference_geo **us** on Claude 4.6 and later, at 1.1x the standard rate per docs read December 20, 2026.

### Does self-hosting solve residency?

It can, because storage and processing stay wherever you put the machine, but the hosting and security are on you.

### Does data residency mean my data isn't used for training?

No. Residency is about location. Training use is a separate term in the vendor's data addendum.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick the one AI tool that sees your most sensitive customer data and send its vendor the five questions above. If the answers don't fit your contracts, you'll know before a customer's security team asks. If you want help mapping where data goes across your tools, [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) starts with a free one-hour call, and the audit is from $1,000.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-data-residency-for-ai) Starts with a free one-hour consultation.

## Sources

- [Anthropic docs, Data residency](https://platform.claude.com/docs/en/build-with-claude/data-residency)
- Model prices: [claude.com/pricing](https://claude.com/pricing) and [Claude API pricing docs](https://platform.claude.com/docs/en/about-claude/pricing), confirmed December 20, 2026, with the 5.6 models read December 23, 2026
- Related on **lowob**: [What Is Zero Data Retention?](https://lowob.com/research/what-is-zero-data-retention/), [What Is an Open-Weight Model?](https://lowob.com/research/what-is-an-open-weight-model/), [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/), [What Is a Small Language Model?](https://lowob.com/research/what-is-a-small-language-model/), [Gateway 0: three decisions before any AI tool](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Data Residency for AI Tools?. **lowob**. Published September 10, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-data-residency-for-ai/](https://lowob.com/research/what-is-data-residency-for-ai/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added OpenAI's charge for regional processing and Opus 5.6's price, and removed a table that repeated the key facts.
- December 23, 2026: Clarified that Claude Sonnet 5.6 and 5.5 share the same price, and what self-hosting does and doesn't settle.
- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.
- [Which AI Assistant, Which Seats](https://lowob.com/research/which-ai-assistant-which-seats/)
- [Gateway 0: Three Decisions Before Any AI Tool](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/)
- [The Pilot That Survives Security Review](https://lowob.com/research/the-pilot-that-survives-security-review/)
- [The RFP Nobody Can Answer Yet](https://lowob.com/research/the-rfp-nobody-can-answer-yet/)
- [What Is an AI Impact Assessment?](https://lowob.com/research/what-is-an-ai-impact-assessment/)
