# What Is a Model Marketplace?

Source: https://lowob.com/research/what-is-a-model-marketplace/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: A model marketplace is a catalog to find and access AI models from many makers. Compare hubs, cloud catalogs and routers, with Dec 2026 facts.

**A model marketplace is a catalog where you can find, compare and get access to AI models from many makers in one place, often with one account or one bill.** There are three kinds, and they differ in who runs the model and who bills you. A hub is where you download open models, and the Hugging Face Hub hosts over 3 million. A cloud catalog is where a host serves models from several makers, such as Google Model Garden, Microsoft Foundry and Amazon Bedrock. A router gives you one API and one bill across providers, and OpenRouter charges a 5.5 percent fee on credits on its Standard plan.

**IN SHORT:** A model marketplace is a shop window for AI models, where you browse, pick one and get access. The word covers three different products, so ask which one someone means before you compare anything. It's also not the same as a business software marketplace, such as a cloud vendor's app store.

## Key facts

| Field | Detail |
| --- | --- |
| Term | Model marketplace |
| Also called | Model catalog, model hub, model zoo, model garden, model aggregator (**lowob**'s list of the usual names) |
| Created by | No single creator |
| State on December 20, 2026* | Hugging Face Hub: over 3M models. Model Garden groups first-party, partner and open models. Foundry bills partner models through Azure Marketplace |
| Hugging Face Hub | Over 3M models, over 1M datasets and 2M Spaces ([Hugging Face docs](https://huggingface.co/docs/hub/index), read December 20, 2026) |
| OpenRouter | A 5.5% fee on credits bought on the Standard plan ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/)) |
| Vercel AI Gateway | Tokens at provider list price, no markup or platform fee ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/)) |
| Related terms | Model host, model maker, LLM gateway, model routing, open-weight model, Hugging Face Hub |

*Fast-changing row.

## How it came about

**lowob** couldn't confirm when the Hub was founded or when the cloud catalogs launched, so those dates are left out as of December 20, 2026. What the table shows is how each one described itself when its docs were read that day.

| Date | Milestone | Source |
| --- | --- | --- |
| December 20, 2026 | Hugging Face's Hub docs call it the reference platform for open AI and say it holds over 3M models | [Hugging Face docs, Hub](https://huggingface.co/docs/hub/index) |
| December 20, 2026 | Google's Model Garden groups first-party, partner and open models | [Google Cloud docs, Model Garden](https://docs.cloud.google.com/gemini/platform/models/model-garden) |
| December 20, 2026 | Microsoft describes Foundry as a destination for discovering, evaluating and deploying models; partner models bill through Azure Marketplace | [Microsoft Learn, Foundry Models overview](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/foundry-models-overview) |

## What is a model marketplace?

It's a place to discover models, and it isn't a model itself. Google describes Model Garden as a single place to discover, customize and deploy a wide variety of models, and that sentence would fit any of the three kinds below.

## What are the three kinds?

The three are a hub, a cloud catalog and a router, and the table shows how they split the work.

| Kind | Example | Who runs the model | Who bills you |
| --- | --- | --- | --- |
| Hub | Hugging Face Hub | You, if you download the weights | No per-use bill for downloads; you pay your compute |
| Cloud catalog | Model Garden, Foundry, Bedrock | The cloud host | The cloud host |
| Router | OpenRouter, Vercel AI Gateway | The providers behind it | The router, one bill |

**lowob** hasn't read each hub's or router's terms in full, so take the table as the usual shape and not a promise.

## What is the Hugging Face Hub?

It's a platform for open AI that hosts models, datasets and apps. Its docs, read December 20, 2026, say it has over 3 million models, over 1 million datasets and 2 million Spaces (apps). You can download many models if the license allows, and each model's license is stated on its page, so read it before you build on it. For the business angle, see [NVIDIA and Hugging Face](https://lowob.com/research/nvidia-hugging-face-acquisition/), and for what "open" means, see [What Is an Open-Weight Model?](https://lowob.com/research/what-is-an-open-weight-model/).

## What are cloud model catalogs?

They're the model lists inside a cloud account: you pick a model, the cloud runs it and you pay the cloud. Model Garden groups Google's own models, partner models and open models. Microsoft says Foundry's models sold directly by Azure are billed on Azure meters, while partner models are billed through Azure Marketplace. Amazon Bedrock is the third big one; its FAQ describes a choice of foundation models. The model host side of this is in [Model Makers vs Model Hosts](https://lowob.com/research/model-makers-vs-model-hosts/).

## What are routers and aggregators?

A router gives you one API key and one bill, then forwards each call to whichever provider serves the model you named. So if your team wants to test five models fast, you can use one router key and swap model names in a config file instead of opening five vendor accounts. For how routing decisions work, see [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/), and **lowob**'s tool page for [OpenRouter](https://lowob.com/synapse/tools/openrouter/) has more.

## How does billing work in each?

Each kind charges you in a different place, and fees change, so check the page the day you buy.

- **Hub:** see Hugging Face's pricing page.
- **Cloud catalog:** you pay the cloud, on its meters, as above.
- **Router:** groundcontrol lists OpenRouter with a 5.5% fee on credits bought on its Standard plan. It lists Vercel AI Gateway at provider list price with no markup or platform fee. Both figures were checked December 14 to 15, 2026.

Here's what that fee comes to. If your team runs $10,000 a month of model usage through credits, OpenRouter's Standard plan adds $550, and its Business plan, at 8%, adds $800. The same usage through Vercel AI Gateway adds no platform fee, though payment processing fees may apply. OpenRouter also lets you bring your own provider keys, which is free on the first $25,000 of usage a month and 5% after that, so at this size a team that already has vendor accounts wouldn't pay the fee at all ([Best LLM gateways](https://lowob.com/research/best-llm-gateways/) has the comparison). A router fee makes the most sense while you're still testing and don't want to open five accounts. Once most of your usage has settled on one or two makers, work out the fee for a normal month and compare it with going direct.

## How is a marketplace different from a host and a gateway?

A host runs the model, a gateway controls your traffic and a marketplace is where you discover and sign up. The lines blur, though, since many hosts have a marketplace-style catalog, and routers do some of a gateway's job. That's why OpenRouter and Vercel AI Gateway count as routers here and also show up in **lowob**'s comparison of the [best LLM gateways](https://lowob.com/research/best-llm-gateways/). For the control side, see [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)

There's one more mix-up to watch for. A business marketplace lists vendor software you can buy, and **lowob**'s pages about [marketplace listings for B2B](https://lowob.com/research/marketplace-listings-for-b2b/) use that meaning, not this one.

![Decision tree: download weights from a hub, buy inside your cloud account from a catalog, or use a router for one API across makers.](https://lowob.com/assets/research/visuals/what-is-a-model-marketplace-2.svg)

Which kind of marketplace do you need?

Text version of this visual

- Download the weights: hub. Buy through your cloud account: cloud catalog. One key across providers: router.

## What to check before you pick a model there

Marketplaces don't necessarily check model quality, so you'll want to run that check yourself.

- Maker and exact model ID
- License, copied from the model card
- Who runs it and who bills you
- Where inference runs
- Date of last update

It's worth adding who owns the marketplace to that list, because two of the best known ones have buyers. NVIDIA agreed on September 3, 2026 to buy Hugging Face for $12.93 billion, and that deal [hadn't closed](https://lowob.com/research/nvidia-hugging-face-acquisition/) as of December 21. Stripe agreed on August 19 to buy [OpenRouter](https://lowob.com/synapse/tools/openrouter/), and **lowob** found no confirmation from Stripe that it had completed as of December 23. NVIDIA has promised the Hub stays open, and Stripe says OpenRouter stays neutral across models, so there's no reason to leave either one today. It does make sense to be ready to move. If you rely on an open model, keep your own copy of the weights where the license allows it, and if you rely on a router, write down a second way to reach each model you use in production.

## What lowob would do

1. Decide which kind you need using the tree above: download, cloud account or router.
2. Pick two or three candidates and write each one's listing check from the list above.
3. Read the model card and the license for each.
4. Run your own test prompts before you trust any listing.
5. Note the fee or meter you'll pay and the date you read it.

## Common questions

### What is a model marketplace?

A catalog where you find and access AI models from many makers.

### Is Hugging Face a marketplace?

It's a hub, which means a platform hosting models, datasets and apps. Its docs, read December 20, 2026, say it has over 3M models.

### Is OpenRouter a marketplace?

It's a router and aggregator, so you get one API and one bill across providers, with a 5.5% fee on credits on the Standard plan per groundcontrol.

### Do marketplaces check model quality?

Not necessarily. Read the model card and run your own test.

### Do I pay extra for a router?

It depends. groundcontrol lists OpenRouter with a 5.5 percent fee on credits bought on its Standard plan and Vercel AI Gateway at provider list price with no markup. Fees change, so check the page.

### Is a model marketplace safe?

Safety varies. Read each model's license and model card, check who hosts it and where your data goes, and test before production.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

For every model you use in production, write down who runs it, who bills you and how else you'd reach it if that service changed. Any model with nothing in that last column is worth bringing to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-a-model-marketplace) Starts with a free one-hour consultation.

## Sources

- [Hugging Face docs, Hub](https://huggingface.co/docs/hub/index)
- [Google Cloud docs, Model Garden](https://docs.cloud.google.com/gemini/platform/models/model-garden)
- [Microsoft Learn, Foundry Models overview](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/foundry-models-overview)
- [groundcontrol AI prices (**lowob**), checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- Related on **lowob**: [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/), [Best LLM gateways](https://lowob.com/research/best-llm-gateways/), [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/), [What Is an Open-Weight Model?](https://lowob.com/research/what-is-an-open-weight-model/), [OpenRouter](https://lowob.com/synapse/tools/openrouter/), [NVIDIA and Hugging Face](https://lowob.com/research/nvidia-hugging-face-acquisition/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Model Marketplace?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-model-marketplace/](https://lowob.com/research/what-is-a-model-marketplace/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the pending Hugging Face and OpenRouter deals and what they mean if you rely on either one.
- December 23, 2026: Named the OpenRouter plan the 5.5% fee applies to and added what the fee costs on $10,000 a month.
- December 20, 2026: First published.
