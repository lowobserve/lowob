# Model Makers vs Model Hosts: Bedrock, Vertex and Azure

Source: https://lowob.com/research/model-makers-vs-model-hosts/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A model maker trains a model; a model host serves it. See how Amazon Bedrock, Google Vertex AI and Microsoft Foundry differ from the makers' own APIs.

<section id="answer">

**A model maker is the company that trains a model, and a model host is a company that serves that model to customers from its own infrastructure and bills for it.** Some companies are both: Anthropic trains Claude and also sells it through its own API. Cloud hosts such as Amazon Bedrock, Google's Vertex AI Model Garden and Microsoft Foundry serve models from several makers through one account and one bill. Terms, data handling, features and sometimes prices can differ between the maker's API and a host, so the host's page is the one that binds you.

</section>

**IN SHORT:** The maker builds the AI. The host runs it for you, often next to many other makers' models. When you buy through a host, the host's contract and data terms apply to you, not the maker's.

## Key facts

| Field | Detail |
|---|---|
| Term | Model maker vs model host |
| Also called | Model provider, inference provider, cloud model catalog, first-party and third-party model (**lowob**'s list of the usual names) |
| Created by | No single creator |
| First released | Not confirmed as of December 20, 2026. **lowob** did not verify the launch dates of Azure OpenAI Service, Amazon Bedrock or Vertex AI Model Garden |
| State on December 20, 2026* | Bedrock lists providers including Anthropic, Meta, Mistral AI, DeepSeek and OpenAI ([AWS Bedrock FAQs](https://aws.amazon.com/bedrock/faqs/)). Model Garden lists Claude, Grok, Mistral, Meta and OpenAI as partner models ([Google Cloud docs](https://docs.cloud.google.com/gemini/platform/models/model-garden)). Foundry lists Anthropic and Hugging Face among partners ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/foundry-models-overview)) |
| Amazon Bedrock | A fully managed service offering a choice of foundation models; content is not used to improve base models and is not shared with model providers ([AWS Bedrock FAQs](https://aws.amazon.com/bedrock/faqs/)) |
| Google Model Garden | Groups first-party Google models, partner models and open models ([Google Cloud docs](https://docs.cloud.google.com/gemini/platform/models/model-garden)) |
| Microsoft Foundry | Models sold directly by Azure are billed on Azure meters; partner models are billed through Azure Marketplace ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/foundry-models-overview)) |
| Related terms | LLM gateway, model marketplace, data residency, data processing addendum, first-party model, partner model |

*Fast-changing row; **lowob** rechecks it first.

## How it came about

Buying a model through a cloud account is now ordinary. The two milestones **lowob** could read and date today are both descriptions of the current setup.

| Date | Milestone | Source |
|---|---|---|
| December 20, 2026 | Microsoft's Foundry documentation describes models sold directly by Azure versus partner models billed through Azure Marketplace | [Microsoft Learn, Foundry Models overview](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/foundry-models-overview) |
| December 20, 2026 | AWS's Bedrock FAQ lists a multi-provider catalog and says content is not shared with model providers | [AWS, Amazon Bedrock FAQs](https://aws.amazon.com/bedrock/faqs/) |

**lowob** left out the launch dates of Azure OpenAI Service, Bedrock and Model Garden. They are not confirmed as of December 20, 2026, and AWS's "what's new" page blocked access. The question that matters today isn't when these services started. It's whose terms, data handling and retirement dates apply to you: the maker's or the host's.

## What is a model maker?

A model maker trains the model. It decides what goes into training, what the model can do and what it's called. Anthropic trains Claude. Mistral AI trains Mistral models. Many makers also sell their own models through their own API, which makes them hosts as well.

## What is a model host?

A model host runs the model on its own machines and bills you for using it. The host may not have trained the model at all. Your contract is with the host, and so are the invoice, the support ticket and the uptime promise.

## How do Bedrock, Vertex and Foundry differ?

All three put several makers' models behind one cloud account, but each describes its catalog differently.

| Host | How it describes the catalog | Billing, as published |
|---|---|---|
| Amazon Bedrock | A fully managed service offering a choice of foundation models | Not read today |
| Google Vertex AI Model Garden | First-party Google models, partner models (Claude, Grok, Mistral AI, Meta, OpenAI) and open models | Not read today |
| Microsoft Foundry | Models sold directly by Azure, plus partner models such as Anthropic's Claude and Hugging Face's | Direct models on Azure meters; partner models through Azure Marketplace |

Only Microsoft's page spelled out the billing split in what **lowob** read. For the other two, check the price page before you plan a budget.

## Who bills you, and under whose terms?

The host bills you, and the host's terms and data addendum bind you. Take a company that already buys everything through its Microsoft account. It uses a Claude model through Foundry, so billing and data terms stay under Microsoft's paper. A different team at the same company calls the same model directly from Anthropic and signs Anthropic's terms. Same model family, two contracts.

## Who handles your data?

A host processes your prompts to serve the model, so read its data terms before you send anything sensitive. Bedrock's FAQ says content is not used to improve base models and is not shared with model providers. That's one host's statement, and it doesn't carry over to the others. Where inference runs is a separate question, covered in [What Is Data Residency for AI Tools?](https://lowob.com/research/what-is-data-residency-for-ai/). General information, not legal advice.

## Do features and prices match the maker's API?

Not guaranteed, and **lowob** hasn't checked. Price and feature parity between each maker's API and its hosts was not read today, so no claim is made that they match or differ. Compare the host's price page with the maker's, note the date, and ask whether new features reach the host later. No feature delay could be confirmed as of December 20, 2026. The same goes for retirement dates; see [What Is a Model Deprecation?](https://lowob.com/research/what-is-model-deprecation/).

## How is a host different from a gateway or a marketplace?

A host runs the model. A gateway only forwards your calls and adds control, and a marketplace is a catalog.

- **Gateway:** sits in front of providers and gives you one key and one log. See [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/) and [Best LLM gateways](https://lowob.com/research/best-llm-gateways/).
- **Marketplace:** the place you find and compare models; many hosts have one. See [What Is a Model Marketplace?](https://lowob.com/research/what-is-a-model-marketplace/).

Visual: Maker, host, gateway and your app

1. Maker: Maker trains the model
2. Host: Maker's own API; Cloud host (Bedrock, Vertex, Foundry)
3. Gateway: LLM gateway (optional)
4. You: Your app or agent
5. Link 1: Maker trains the model to Maker's own API, Maker serves its own model.
6. Link 2: Maker trains the model to Cloud host (Bedrock, Vertex, Foundry), Host serves the maker's model.
7. Link 3: Maker's own API to LLM gateway (optional), Calls pass through.
8. Link 4: LLM gateway (optional) to Your app or agent, One key and one log.

## How to choose

Use a host when procurement, billing, data terms or region needs are already tied to a cloud account. Use the maker's API when you need its newest features first, though **lowob** couldn't confirm how big any feature lag is. Either way, write the comparison down. One row per option:

| Same model ID? | Price per 1M tokens | Who bills | Whose data terms | Where inference runs | Feature lag vs maker | Retirement date |
|---|---|---|---|---|---|---|
| | | | | | | |

## What we'd do

1. List every model your team calls today and who each call goes through: the maker or a host.
2. Fill in the comparison row for any model you can buy two ways.
3. Open the host's data addendum and the maker's terms side by side. Note which one your contract names.
4. Write down each retirement date and which page it came from.
5. Put the table on a calendar for a recheck in a month. Prices and catalogs move.

## Common questions

### What is a model host?

A company that serves AI models to customers and bills for them.

### Is Bedrock a model maker?

No. Amazon builds its own models and also hosts models from other makers, per its FAQ.

### Is a model on Vertex the same as on the maker's API?

Not necessarily. Prices, features and terms can differ. Compare on the host's page. **lowob** did not check parity today.

### Whose privacy terms apply?

The host's, plus any addendum named on its page. Read both.

### Does the cloud host see my prompts?

A host processes them to serve the model. Bedrock's FAQ says content is not used to improve base models and is not shared with model providers. Read the host's data addendum for your case.

## Sources

- [AWS, Amazon Bedrock FAQs](https://aws.amazon.com/bedrock/faqs/)
- [Google Cloud docs, Model Garden](https://docs.cloud.google.com/gemini/platform/models/model-garden)
- [Microsoft Learn, Foundry Models overview](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/foundry-models-overview)
- Related on **lowob**: [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/), [Best LLM gateways](https://lowob.com/research/best-llm-gateways/), [What Is Data Residency for AI Tools?](https://lowob.com/research/what-is-data-residency-for-ai/), [What Is a Model Deprecation?](https://lowob.com/research/what-is-model-deprecation/), [AWS Anthropic Claude on-premises](https://lowob.com/news/aws-anthropic-claude-on-premises/), [Azure AI gateway billing](https://lowob.com/news/azure-ai-gateway-ga-billing-jan-2027/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [What Is Data Residency for AI Tools?](https://lowob.com/research/what-is-data-residency-for-ai/)
- [AWS and Anthropic Let Enterprises Run Claude in Their Own Data Centers](https://lowob.com/news/aws-anthropic-claude-on-premises/)
- [Azure AI Gateway Is Now Its Own Product. Paid Billing Starts January 1](https://lowob.com/news/azure-ai-gateway-ga-billing-jan-2027/)
- [What Is a Model Deprecation, and How Do You Plan for One?](https://lowob.com/research/what-is-model-deprecation/)
