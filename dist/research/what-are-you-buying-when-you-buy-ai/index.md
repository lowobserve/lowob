# What Are You Buying When You Buy AI?

Source: https://lowob.com/research/what-are-you-buying-when-you-buy-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-01
Updated: 2026-12-23
Function: Synapse

> Summary: An AI product is a stack of parts from several companies. Ask for the list, who controls each part and what happens when one changes.

**In short:** When you pay for an AI subscription, you're buying a workflow built from several parts. Before you rely on the product for work that matters, list the models, identity services, connectors, logging and fallback.

One AI subscription can hide six operational dependencies. Draw them out before you sign, and pick the one whose failure on day one would change your decision.

**If you already know this:** check whether the fallback model follows the same data and policy rules as the primary. If it switches over during an outage without telling you, the terms you reviewed may not apply anymore.

Picture a buyer who signs for a support assistant in one line. A risk reviewer draws six boxes behind it and asks who can swap a model, change access or keep things running during an outage. Those six boxes describe what the company is going to depend on.

| Dependency in the example | Buyer question |
| --- | --- |
| Interface and routing | Who controls which workflow runs? |
| Identity provider | How is user permission checked and revoked? |
| Ticket connector and index | Which fields are accessed or retained, and where? |
| Model endpoint | What provider and version are eligible, and what changes require review? |
| Logging and evaluation | What evidence is retained and who can see it? |
| Fallback | Can support continue if a required dependency is unavailable? |

![Confirm access, model changes, data handling and recovery separately for the workflow you buy.](https://lowob.com/assets/research/dec26/what-are-you-buying-when-you-buy-ai-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

## Make the dependency list answer a buying question

For each part, record where it comes from, what it does, who provides it and who owns it. If it's an AI component, record the version and what it can be swapped for, and if it's a data source, describe which content goes to which service, why and under what limits. Mark what the contract and documentation confirm and what the vendor hasn't disclosed. The Open Worldwide Application Security Project (OWASP) runs an AI bill-of-materials initiative that works on open, standard ways to show what's in an AI supply chain, and it has an open-source generator you can ask a vendor to run. A commercial inventory can go further and cover responsibilities, service commitments and fallback. [OWASP AI Bill of Materials](https://genai.owasp.org/owasp-aibom/)

## Ask what happens when one part changes

If a provider switches retrieval services, find out whether access, stored records or citations will change. If the main model goes down, check whether the fallback uses different policies or handles data differently. And if a logged source reference matters for audit, check that the right person can still retrieve it after the change. Where the vendor doesn't disclose a dependency, you'll have to decide whether you can rely on contractual notice, tested behavior or a narrower scope instead.

Here's what that looks like right now. Mistral listed Codestral 25.08 as deprecated on November 30, 2026 and retires it on December 31 without naming a replacement, and OpenAI retires its gpt-4o and gpt-4.1 text models on January 14, 2027 ([model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)). If the product you're buying runs on one of those, the vendor has to move it, and the answers you tested may change. In [**lowob**'s count of 19 retirements](https://lowob.com/research/which-ai-providers-give-the-most-notice-before-retiring-a-model/), OpenAI gave a median of 92 days' notice and Anthropic 62, so your vendor may only have two or three months itself. So ask which models the product uses, ask to be told when the vendor is told, and keep the cases you tested with so you can run them again on the replacement. For low-risk work like internal drafts, the rerun is probably enough and you don't need to negotiate the notice.

Run one case end to end with approved, representative data, and look at what can carry on by hand if identity or data access is lost. A service can be useful on low-risk front-line work, where the fallback is simple, and still be hard to rely on for a workflow that matters. Note what could block the purchase and what you can monitor after adoption. [US National Institute of Standards and Technology Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)

## Give each dependency a failure the buyer can test

Ask the vendor to show you what happens when the ticket connector can't return a record. Does the interface say the evidence is unavailable, send people to a staffed queue or carry on with partial context? Then ask whether the fallback follows the same data rules and who controls when it kicks in. A bill of materials lists the parts, while an acceptance checklist shows which changes affect the commercial promise, and the two records should point to each other.

Before you award the contract, run a small approved comparison against the workflow you use today. Check permissions at the boundary, the expected result and the evidence left behind. If the vendor won't disclose a detail, note what substitute evidence it can provide and who accepts that limit for the real scope. An open dependency can be fine for an internal draft trial and still block work that customers rely on, so say which it is before either side assumes the system is approved for more.

## What lowob would do

**lowob** would draw the parts behind the AI product before signing, and pick the one whose failure would change your decision.

1. **List each model, connector and service** with its provider and owner.
2. **Mark what the contract confirms** and what the vendor hasn't disclosed.
3. **Ask what happens when one part changes** and who approves it.
4. **Test one failure** with approved data.

## Common questions

### Do buyers need source code for every service?

No, not usually. What you need first is enough evidence to judge how the product is used, who has access, what can change and whether it keeps running, within the scope of the purchase.

### What should we ask the vendor?

Ask which models, connectors and services the product depends on, who provides each one, which data rules apply to each and what happens when one of them changes. Note what the contract confirms and what it leaves unsaid.

### How do we test a dependency?

Pick the part whose failure would change your decision, then simulate that failure with approved data and see what the product does. Watch for a fallback that changes which terms apply.

## Sources and notes

- [OWASP AI Bill of Materials](https://genai.owasp.org/owasp-aibom/)
- [US National Institute of Standards and Technology Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Are You Buying When You Buy AI?. **lowob**. Published December 1, 2026, updated December 23, 2026. [https://lowob.com/research/what-are-you-buying-when-you-buy-ai/](https://lowob.com/research/what-are-you-buying-when-you-buy-ai/)

BibTeX

```
@online{lowob2026whatareyoubuyingwhenyoub,
  author  = {{lowob RESEARCH}},
  title   = {What Are You Buying When You Buy AI?},
  organization = {lowob},
  date    = {2026-12-01},
  url     = {https://lowob.com/research/what-are-you-buying-when-you-buy-ai/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added two dated model retirements and how much notice providers have given, to show what a change in one part looks like.
- Dec 1, 2026: First published.

## Next move

Start by asking which dependency the provider can replace and what evidence would make you approve that change.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-083) · [Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
