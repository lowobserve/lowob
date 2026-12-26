# Model Makers vs Model Hosts: Bedrock, Vertex and Azure

Source: https://lowob.com/research/model-makers-vs-model-hosts/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: A model maker trains a model; a model host serves it. See how Amazon Bedrock, Google Vertex AI and Microsoft Foundry differ from the makers' own APIs.

**A model maker trains an AI model. A model host runs it for you and sends the bill.** Some companies are both: Anthropic trains Claude and also sells it through its own API. Cloud hosts such as Amazon Bedrock, Google's Vertex AI Model Garden and Microsoft Foundry serve models from several makers through one account. Terms, data handling, features and sometimes prices can differ between the maker and a host, so read the page of whoever you're buying from.

**IN SHORT:** You can often buy the same model two ways, under two different contracts. It makes sense to buy through your cloud when billing, data terms or location rules are already settled there, and from the maker when you want a direct relationship with the company that builds it. Check price, data terms and retirement date for both.

## Key facts

| Field | Detail |
| --- | --- |
| Term | Model maker vs model host |
| Also called | Model provider, inference provider, cloud model catalog, first-party and third-party model (**lowob**'s list of the usual names) |
| Who's on each host, December 20, 2026 | Bedrock lists providers including Anthropic, Meta, Mistral AI, DeepSeek and OpenAI ([AWS Bedrock FAQs](https://aws.amazon.com/bedrock/faqs/)). Model Garden lists Claude, Grok, Mistral, Meta and OpenAI as partner models ([Google Cloud docs](https://docs.cloud.google.com/gemini/platform/models/model-garden)). Foundry lists Anthropic and Hugging Face among partners ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/foundry-models-overview)) |
| Amazon Bedrock | A fully managed service offering a choice of foundation models; content is not used to improve base models and is not shared with model providers ([AWS Bedrock FAQs](https://aws.amazon.com/bedrock/faqs/)) |
| Google Model Garden | Groups first-party Google models, partner models and open models ([Google Cloud docs](https://docs.cloud.google.com/gemini/platform/models/model-garden)) |
| Microsoft Foundry | Models sold directly by Azure are billed on Azure meters; partner models are billed through Azure Marketplace ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/foundry-models-overview)) |
| Related terms | LLM gateway, model marketplace, data residency, data processing addendum, first-party model, partner model |

## How it came about

It's ordinary now to buy a model through a cloud account. Amazon Bedrock, Google's Model Garden and Microsoft Foundry each put several makers' models in one catalog, next to the storage and security tools a company already uses.

What matters today is whether the maker's or the host's terms, data handling and retirement dates apply to you.

## What is a model maker?

A model maker trains the model, so it decides what goes into training, what the model can do and what it's called. Anthropic trains Claude, for example, and Mistral AI trains Mistral models. Many makers also sell their own models through their own API, which makes them hosts as well.

## What is a model host?

A model host runs the model on its own machines and bills you for using it, and it may not have trained the model at all. Your invoice, your support ticket and your uptime promise all come from the host.

## How do Bedrock, Vertex and Foundry differ?

All three put several makers' models behind one cloud account, but each describes its catalog differently.

| Host | How it describes the catalog | Billing, as published |
| --- | --- | --- |
| Amazon Bedrock | A fully managed service offering a choice of foundation models | Per million tokens, by model and region; batch costs half for some models; Provisioned Throughput is billed by the hour ([AWS](https://aws.amazon.com/bedrock/pricing/)) |
| Google Vertex AI Model Garden | First-party Google models, partner models (Claude, Grok, Mistral AI, Meta, OpenAI) and open models | Google's own models per million tokens; partner models have a separate price page ([Google Cloud](https://cloud.google.com/vertex-ai/generative-ai/pricing)) |
| Microsoft Foundry | Models sold directly by Azure, plus partner models such as Anthropic's Claude and Hugging Face's | Direct models on Azure meters; partner models through Azure Marketplace |

Each host bills differently, so check its price page before you plan a budget.

Three terms to know. Batch means your requests wait in a queue for a lower price. Provisioned Throughput means you reserve capacity and pay for it whether you use it or not. Azure Marketplace is Microsoft's store for other companies' products.

## Who bills you, and under whose terms?

Whoever you buy from bills you, and that contract sets your terms. Say your company already buys everything through its Microsoft account. One team uses a Claude model through Foundry, so the charge lands on the Microsoft bill through Azure Marketplace, while another team calls the same model directly from Anthropic and signs Anthropic's terms. It's the same model family under two contracts. On a marketplace listing, check whose terms it names, because a partner model can carry the maker's terms as well.

## Who handles your data?

A host processes your prompts to serve the model, so read its data terms before you send anything sensitive. Bedrock's FAQ says content is not used to improve base models and is not shared with model providers. That's one host's statement, and it doesn't carry over to the others. Where inference runs is a separate question, covered in [What Is Data Residency for AI Tools?](https://lowob.com/research/what-is-data-residency-for-ai/). General information, not legal advice.

## Do features and prices match the maker's API?

Not always, and late 2026 has three real examples. When Claude Opus 5.6 launched on December 21, 2026, its fast mode was on Google Cloud and still "coming soon" on Anthropic's own platform ([Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)). Google's prices for its newer Gemini models work out 10% higher on a non-global endpoint than on the global one, so Gemini 4 Neon input is $3.30 per million tokens instead of $3.00 ([Google Cloud](https://cloud.google.com/vertex-ai/generative-ai/pricing)). And Claude Sonnet 4.5 retired from Anthropic's API on November 30, 2026 while staying on Bedrock ([**lowob** retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)). So compare price, features and retirement date on both pages, and note the day you looked. See [What Is a Model Deprecation?](https://lowob.com/research/what-is-model-deprecation/).

## How is a host different from a gateway or a marketplace?

A host runs the model, while a gateway only forwards your calls and adds control, and a marketplace is a catalog.

- **Gateway:** sits in front of providers and gives you one key and one log. See [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/) and [Best LLM gateways](https://lowob.com/research/best-llm-gateways/).
- **Marketplace:** the place you find and compare models; many hosts have one. See [What Is a Model Marketplace?](https://lowob.com/research/what-is-a-model-marketplace/).

![Architecture: a maker trains a model, which is served by the maker's own API or a cloud host, optionally through a gateway, to your app.](https://lowob.com/assets/research/visuals/model-makers-vs-model-hosts-2.svg)

Maker, host, gateway and your app

Text version of this visual

1. Maker: Maker trains the model
2. Host: Maker's own API; Cloud host (Bedrock, Vertex, Foundry)
3. Gateway: LLM gateway (optional)
4. You: Your app or agent
5. Link 1: Maker trains the model to Maker's own API, Maker serves its own model.
6. Link 2: Maker trains the model to Cloud host (Bedrock, Vertex, Foundry), Host serves the maker's model.
7. Link 3: Maker's own API to LLM gateway (optional), Calls pass through.
8. Link 4: LLM gateway (optional) to Your app or agent, One key and one log.

## How to choose

A host makes sense when procurement, billing, data terms or region needs are already tied to a cloud account. Go with the maker's API when you'd rather deal with the company that builds the model and you don't need one cloud bill. Either way, write the comparison down by copying this row once for each option:

| Same model ID? | Price per 1M tokens | Who bills | Whose data terms | Where inference runs | Feature lag vs maker | Retirement date |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

## What lowob would do

1. List every model your team calls today and who each call goes through: the maker or a host.
2. Fill in the comparison row for any model you can buy two ways.
3. Open the host's data addendum and the maker's terms side by side, and note which one your contract names.
4. Write down each retirement date and which page it came from.
5. Put a recheck of the table on your calendar for a month out, since prices and catalogs move.

## Common questions

### What is a model host?

A company that runs AI models for customers and bills for them. Amazon Bedrock, Google's Vertex AI Model Garden and Microsoft Foundry are three big ones.

### Is Bedrock a model maker?

No. Bedrock is a host. Amazon, which runs it, also builds its own models.

### Is a model on Vertex the same as on the maker's API?

It's the same model family, but prices, features and retirement dates can differ, so compare the host's page with the maker's before you choose.

### Whose privacy terms apply?

Start with the contract you signed, which is usually the host's terms plus any addendum named on its page. On a marketplace listing, check whether the maker's terms apply too.

### Does the cloud host see my prompts?

A host processes them to serve the model. Bedrock's FAQ says content is not used to improve base models and is not shared with model providers. Read the host's data addendum for your case.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

List every AI model your team calls and who bills you for each one. If two teams buy the same model two ways, compare the contracts first. If you want it wired into the tools you already use, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-model-makers-vs-model-hosts) Starts with a free one-hour consultation.

## Sources

- [AWS, Amazon Bedrock FAQs](https://aws.amazon.com/bedrock/faqs/)
- [AWS, Amazon Bedrock pricing](https://aws.amazon.com/bedrock/pricing/)
- [Google Cloud docs, Model Garden](https://docs.cloud.google.com/gemini/platform/models/model-garden)
- [Google Cloud, Vertex AI generative AI pricing](https://cloud.google.com/vertex-ai/generative-ai/pricing)
- [Microsoft Learn, Foundry Models overview](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/foundry-models-overview)
- [Anthropic, Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- Related on **lowob**: [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/), [Best LLM gateways](https://lowob.com/research/best-llm-gateways/), [What Is Data Residency for AI Tools?](https://lowob.com/research/what-is-data-residency-for-ai/), [What Is a Model Deprecation?](https://lowob.com/research/what-is-model-deprecation/), [AWS Anthropic Claude on-premises](https://lowob.com/news/aws-anthropic-claude-on-premises/), [Azure AI gateway billing](https://lowob.com/news/azure-ai-gateway-ga-billing-jan-2027/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Model Makers vs Model Hosts: Bedrock, Vertex and Azure. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/model-makers-vs-model-hosts/](https://lowob.com/research/model-makers-vs-model-hosts/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the date and prices behind the examples of how hosts differ from makers.
- December 20, 2026: First published.
