# What Is a Model Marketplace?

Source: https://lowob.com/research/what-is-a-model-marketplace/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A model marketplace is a catalog to find and access AI models from many makers. Compare hubs, cloud catalogs and routers, with Dec 2026 facts.

<section id="answer">

**A model marketplace is a catalog where you can find, compare and get access to AI models from many makers in one place, often with one account or one bill.** Three kinds exist. A hub is where you download open models; the Hugging Face Hub hosts over 3 million. A cloud catalog is where a host serves models from several makers: Google Model Garden, Microsoft Foundry and Amazon Bedrock. A router gives you one API and one bill across providers; OpenRouter charges a 5.5 percent fee on credits. They differ in who runs the model and who bills you.

</section>

**IN SHORT:** A model marketplace is a shop window for AI models: you browse, pick one and get access. The word covers three different products, so ask which one before you compare anything. Not to be confused with a business software marketplace, such as a cloud vendor's app store.

## Key facts

| Field | Detail |
|---|---|
| Term | Model marketplace |
| Also called | Model catalog, model hub, model zoo, model garden, model aggregator (**lowob**'s list of the usual names) |
| Created by | No single creator |
| First released | Not confirmed as of December 20, 2026 |
| State on December 20, 2026* | Hugging Face Hub: over 3M models. Model Garden groups first-party, partner and open models. Foundry bills partner models through Azure Marketplace |
| Hugging Face Hub | Over 3M models, over 1M datasets and 2M Spaces ([Hugging Face docs](https://huggingface.co/docs/hub/index), read December 20, 2026) |
| OpenRouter | A 5.5% fee on credits bought ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/)) |
| Vercel AI Gateway | Tokens at provider list price, no markup or platform fee ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/)) |
| Related terms | Model host, model maker, LLM gateway, model routing, open-weight model, Hugging Face Hub |

*Fast-changing row.

## How it came about

The history here is thin because **lowob** only dated what **lowob** could read. The Hub's founding and the launch dates of the cloud catalogs are not confirmed as of December 20, 2026, so they're left out.

| Date | Milestone | Source |
|---|---|---|
| December 20, 2026 | Hugging Face's Hub docs call it the reference platform for open AI and say it holds over 3M models | [Hugging Face docs, Hub](https://huggingface.co/docs/hub/index) |
| December 20, 2026 | Google's Model Garden groups first-party, partner and open models | [Google Cloud docs, Model Garden](https://docs.cloud.google.com/gemini/platform/models/model-garden) |
| December 20, 2026 | Microsoft describes Foundry as a destination for discovering, evaluating and deploying models; partner models bill through Azure Marketplace | [Microsoft Learn, Foundry Models overview](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/foundry-models-overview) |

Where it stands today: the word is used for three different products. Say which one you mean, because who runs the model and who bills you changes with each.

## What is a model marketplace?

It's a place to discover models, not a model itself. Google describes Model Garden as a single place to discover, customize and deploy a wide variety of models. That sentence would fit any of the three kinds below.

## What are the three kinds?

Hub, cloud catalog and router. The table shows how they split the work.

| Kind | Example | Who runs the model | Who bills you |
|---|---|---|---|
| Hub | Hugging Face Hub | You, if you download the weights | Not covered by what **lowob** read |
| Cloud catalog | Model Garden, Foundry, Bedrock | The cloud host | The cloud host |
| Router | OpenRouter, Vercel AI Gateway | The providers behind it | The router, one bill |

**lowob** hasn't read each hub's or router's terms in full, so the table describes the usual shape, not a promise.

## What is the Hugging Face Hub?

It's a platform for open AI that hosts models, datasets and apps. Its docs, read December 20, 2026, say it has over 3 million models, over 1 million datasets and 2 million Spaces (apps). You can download many models if the license allows. Each model's license is stated on its page, so read it before you build on it. For the business angle, see [NVIDIA and Hugging Face](https://lowob.com/research/nvidia-hugging-face-acquisition/). For what "open" means, see [What Is an Open-Weight Model?](https://lowob.com/research/what-is-an-open-weight-model/).

## What are cloud model catalogs?

They're the model lists inside a cloud account: you pick a model, the cloud runs it and you pay the cloud. Model Garden groups Google's own models, partner models and open models. Microsoft says Foundry's models sold directly by Azure are billed on Azure meters, while partner models are billed through Azure Marketplace. Amazon Bedrock is the third big one; its FAQ describes a choice of foundation models. The model host side of this is in [Model Makers vs Model Hosts](https://lowob.com/research/model-makers-vs-model-hosts/).

## What are routers and aggregators?

A router gives you one API key and one bill, then forwards each call to whichever provider serves the model you named. A team that wants to test five models fast can use one router key and swap model names in a config file instead of opening five vendor accounts. For how routing decisions work, see [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/). **lowob**'s tool page for [OpenRouter](https://lowob.com/synapse/tools/openrouter/) has more.

## How does billing work in each?

Each kind charges in a different place, and fees change, so check the page the day you buy.

- **Hub:** the docs **lowob** read describe the platform, not its pricing, so **lowob** is not quoting one.
- **Cloud catalog:** you pay the cloud, on its meters, as above.
- **Router:** groundcontrol lists OpenRouter with a 5.5% fee on credits bought. It lists Vercel AI Gateway at provider list price with no markup or platform fee. Both figures were checked December 14 to 15, 2026.

## How is a marketplace different from a host and a gateway?

A host runs the model, a gateway controls your traffic and a marketplace is where you discover and sign up. Many hosts have a marketplace-style catalog, so the lines blur. A gateway doesn't list models for you to browse; it forwards calls and adds control. See [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/) and [Best LLM gateways](https://lowob.com/research/best-llm-gateways/).

One more mix-up. A business marketplace lists vendor software you can buy. Pages on **lowob** about [marketplace listings for B2B](https://lowob.com/research/marketplace-listings-for-b2b/) use that meaning, not this one.

Visual: Which kind of marketplace do you need?

- Answer: undefined

## What to check before you pick a model there

Marketplaces don't necessarily check model quality, so run the check yourself.

- Maker and exact model ID
- License, copied from the model card
- Who runs it and who bills you
- Where inference runs
- Date of last update

## What we'd do

1. Decide which kind you need using the tree above: download, cloud account or router.
2. Pick two or three candidates and write each one's listing check from the list above.
3. Read the model card and the license for each.
4. Run your own test prompts before you trust any listing.
5. Note the fee or meter you'll pay and the date you read it.

## Common questions

### What is a model marketplace?

A catalog where you find and access AI models from many makers.

### Is Hugging Face a marketplace?

It is a hub: a platform hosting models, datasets and apps. Docs read December 20, 2026 say over 3M models.

### Is OpenRouter a marketplace?

It is a router and aggregator: one API and one bill across providers, with a fee on credits per groundcontrol.

### Do marketplaces check model quality?

Not necessarily. Read the model card and run your own test.

### Do I pay extra for a router?

It depends. groundcontrol lists OpenRouter with a 5.5 percent fee on credits bought and Vercel AI Gateway at provider list price with no markup. Fees change; check the page.

### Is a model marketplace safe?

Safety varies. Read each model's license and model card, check who hosts it and where your data goes, and test before production.

## Sources

- [Hugging Face docs, Hub](https://huggingface.co/docs/hub/index)
- [Google Cloud docs, Model Garden](https://docs.cloud.google.com/gemini/platform/models/model-garden)
- [Microsoft Learn, Foundry Models overview](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/foundry-models-overview)
- [groundcontrol AI prices (**lowob**), checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- Related on **lowob**: [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/), [Best LLM gateways](https://lowob.com/research/best-llm-gateways/), [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/), [What Is an Open-Weight Model?](https://lowob.com/research/what-is-an-open-weight-model/), [OpenRouter](https://lowob.com/synapse/tools/openrouter/), [NVIDIA and Hugging Face](https://lowob.com/research/nvidia-hugging-face-acquisition/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)
- [OpenRouter Review (2027)](https://lowob.com/synapse/tools/openrouter/)
- [NVIDIA Buying Hugging Face: What Happens to Open Models, the Hub and Its Users](https://lowob.com/research/nvidia-hugging-face-acquisition/)
