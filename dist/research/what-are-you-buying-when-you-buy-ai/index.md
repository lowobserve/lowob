# What Are You Buying When You Buy AI?

*By [Chris Wells](https://lowob.com/about/#chris) · Published 1 December 2026 · 4-minute read · AI*


One AI subscription can hide six operational dependencies. Draw them before you sign, and pick the one whose failure on day one would change your decision.

**IN SHORT:** An AI subscription buys a workflow built from several parts. List the models, identity services, connectors, logging and fallback before you rely on the product for work that matters.

**If you already know this:** check whether the fallback model follows the same data and policy rules as the primary. If it switches during an outage without telling you, the terms you reviewed may no longer apply.

The buyer signs for a support assistant in one line. Her risk reviewer draws six boxes behind it and asks who can swap a model, change access or keep things running during an outage. Those six boxes describe what the company will really depend on.

| Dependency in the example | Buyer question |
|---|---|
| Interface and routing | Who controls which workflow runs? |
| Identity provider | How is user permission checked and revoked? |
| Ticket connector and index | Which fields are accessed or retained, and where? |
| Model endpoint | What provider and version are eligible, and what changes require review? |
| Logging and evaluation | What evidence is retained and who can see it? |
| Fallback | Can support continue if a required dependency is unavailable? |

![Confirm access, model changes, data handling and recovery separately for the workflow you buy.](/assets/research/dec26/what-are-you-buying-when-you-buy-ai-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

## Make the dependency list answer a buying question

For each part, record where it comes from, what it does, who provides it and who owns it. For an AI component, record the version and what it can be swapped for. For a data source, describe which content goes to which service, why and under what limits. Mark what the contract and documentation confirm and what the vendor hasn't disclosed. The Open Worldwide Application Security Project (OWASP) AI bill-of-materials initiative is working to standardize visibility into model components. A commercial inventory can go further, to cover responsibilities, service commitments and fallback. [OWASP AI Bill of Materials](https://genai.owasp.org/owasp-aibom/)

## Ask what happens when one part changes

If a provider switches retrieval services, find out whether access, stored records or citations will change. If the main model goes down, check whether the fallback uses different policies or handles data differently. If a logged source reference matters for audit, check that the right person can still retrieve it after the change. Where the vendor doesn't disclose a dependency, decide whether you can rely on contractual notice, tested behavior or a narrower scope instead.

Run one case end to end with approved, representative data. Look at what can carry on by hand if identity or data access is lost. A service can be useful on low-risk front-line work, where the fallback is simple, and still be hard to rely on for a workflow that matters. Note what could block the purchase and what you can monitor after adoption. [US National Institute of Standards and Technology Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)

## Give each dependency a failure the buyer can test

Ask the vendor to show what happens when the ticket connector can't return a record. Does the interface say the evidence is unavailable, send people to a staffed queue, or carry on with partial context? Then ask whether the fallback follows the same data rules and who controls when it kicks in. A bill of materials lists the parts. An acceptance checklist shows which changes affect the commercial promise. The two records should point to each other.

Before you award the contract, run a small approved comparison against the workflow you use today. Check permissions at the boundary, the expected result and the evidence left behind. If the vendor won't disclose a detail, note what substitute evidence it can provide and who accepts that limit for the real scope. An open dependency can be fine for an internal draft trial and still block work customers rely on. Say which it is before either side assumes the system is approved for more.

## What we'd do

We'd draw the parts behind the AI product before signing, and pick the one whose failure would change your decision.

1. **List each model, connector and service** with its provider and owner.
2. **Mark what the contract confirms** and what the vendor hasn't disclosed.
3. **Ask what happens when one part changes** and who approves it.
4. **Test one failure** with approved data.

## Common questions

### Do buyers need source code for every service?

Usually the first need is enough evidence to evaluate use, access, change and continuity within the purchase scope.

### What should we ask the vendor?

Which models, connectors and services the product depends on, who provides each one, which data rules apply to each, and what happens when one of them changes. Note what the contract confirms and what it leaves unsaid.

### How do we test a dependency?

Pick the part whose failure would change your decision, then simulate it with approved data and see what the product does. Watch for a fallback that changes which terms apply.

## Related research

- [Vendor Exit Day: Could You Leave Your AI Stack?](https://lowob.com/research/vendor-exit-day-could-you-leave-your-ai-stack/)
- [The Friday Afternoon AI Failure Nobody Planned For](https://lowob.com/research/the-friday-afternoon-ai-failure-nobody-planned-for/)
- [Your AI Assistant Stopped Working. Where Do You Look First?](https://lowob.com/research/your-ai-assistant-stopped-working-where-do-you-look-first/)

## Next move

Ask which dependency the provider can replace and what evidence would make you approve that change.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-083)

Starts with a stack audit.

[Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)

## Sources and notes

- [OWASP AI Bill of Materials](https://genai.owasp.org/owasp-aibom/)
- [US National Institute of Standards and Technology Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). What Are You Buying When You Buy AI?. **lowob** RESEARCH. Published 1 December 2026. https://lowob.com/research/what-are-you-buying-when-you-buy-ai/

```bibtex
@online{lowob2026whatareyoubuyingwhenyoubuyai,
  author  = {Wells, Chris},
  title   = {What Are You Buying When You Buy AI?},
  organization = {lowob},
  date    = {2026-12-01},
  urldate = {2026-12-01},
  url     = {https://lowob.com/research/what-are-you-buying-when-you-buy-ai/}
}
```

Each chart has its own link (for example https://lowob.com/research/what-are-you-buying-when-you-buy-ai/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 1 December 2026: First published.
