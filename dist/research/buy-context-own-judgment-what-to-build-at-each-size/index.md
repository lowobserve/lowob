# Buy Context. Own Judgment. What Enterprise AI Teams Should Build

Source: https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-20
Updated: 2026-12-14
Function: Strategy

> Summary: At every size the same rule holds: rent the context layer as it matures, and own the record of how you decide. Three tests before buying anything.

The same rule holds at every size, which is to rent the context layer as it matures and own the record of how you decide. Models, connectors, search, assistants and agent registries are products you can rent and replace, while approvals, reasoning, decision history and the ability to change vendors are what your company has to control. Most firms now buy their AI rather than build it, so the practical question is less "build or buy" than what to keep portable, and that answer grows with headcount.

Go deeper: [Keep, Buy, Configure or Build: Deciding Every Part of Your AI Stack](https://lowob.com/research/company-brain/03-keep-buy-configure-build/) (Chapter 3 of The Company Brain).

No single layer is a brain. The brain is the loop: what is stored, wired, recorded, reasoned over and learned from.

Most teams rent models and search, and a few have specific reasons to build. A more useful place to start is deciding what information and decision history your company needs to control. The [build vs buy guide for AI agents](https://lowob.com/research/build-vs-buy-ai-agents/) covers the agent layer in detail.

## Most firms are already renting

On the narrow question, the market has largely answered. Menlo Ventures' survey of 495 US enterprise AI decision-makers, fielded in November 2025, found 76% of AI use cases were purchased rather than built internally, against 53% a year earlier. Enterprise spend on generative AI reached an estimated $37 billion in 2025, split roughly evenly between applications and infrastructure.

Buying doesn't guarantee results, though. McKinsey's 2025 global survey found 88% of organizations using AI in at least one function but only 39% attributing any enterprise-level EBIT impact to it, most of them less than 5%. The high performers were more likely to have redesigned workflows and to have defined processes for when model outputs need human validation. Gartner expects more than 40% of agentic AI projects to be canceled by the end of 2027. Rented tools get replaced often, which is exactly why the record of your decisions shouldn't live only inside them.

The question changes as your organization grows. If you buy everything, decision history can end up locked into vendor tools, and if you build every system yourself, you can create complexity before anyone knows what you need.

## What changes as the company grows

| Size | Buy or rent | Own | Don't build yet |
| --- | --- | --- | --- |
| Two | A model, transcription, a shared document | The founders' ledger and the weekly review | Knowledge base, taxonomy, integrations |
| Ten | An assistant that can read your documents | The ledger, readable by strangers; first definitions | A wiki organized by topic |
| Fifty | Meeting and writing tools that export | Glossary with owners; decision rights; one home for records | An ontology |
| Two hundred | Workflow tools that can carry a precedent slot | Decision classes, templates, handover packs, first calibration | A platform team |
| One thousand | Enterprise search, agent registry, identity and permissions | Trace specification; function-owned records; evidenced review | A single enterprise ontology |
| Ten thousand | Most of the context layer, at scale and under contract | Central invariants, export format, calibration, the learning layer | Anything that forces divisions into one model |

These rows are **lowob**'s illustrations, so adapt them to your own case. Each rung has its own piece: [the founders' ledger](https://lowob.com/research/two-people-the-founders-ledger/), [the first stranger](https://lowob.com/research/ten-people-the-first-stranger/), [when words start to mean different things](https://lowob.com/research/fifty-people-when-words-start-to-mean-different-things/), [reasoning that travels without its author](https://lowob.com/research/two-hundred-people-reasoning-that-travels-without-its-author/), [when governance arrives](https://lowob.com/research/one-thousand-people-governance-arrives/) and [the case for federation](https://lowob.com/research/ten-thousand-people-density-and-the-case-for-federation/). For the commercial side of the same progression, see [Building the commercial system at 20, 50 and 200 people](https://lowob.com/research/building-the-commercial-system-at-every-size/).

The column worth reading twice is "Don't build yet". Take the precedent slot in the two hundred row, which is a reserved part of an agent's context holding three to five comparable past decisions ([A loop with good context](https://lowob.com/research/a-loop-with-good-context/) covers how to add one). It's worth having at two hundred people because there are enough comparable decisions to fill it. At ten people, you're better off spending that same effort making the ledger readable by someone who wasn't in the room.

## Three tests before buying anything that touches decisions

| Test | Question | Pass looks like |
| --- | --- | --- |
| Export | Can the tool export every decision record, including its history, in a documented format? | A published schema and a sample export your team can read without the vendor |
| Replaceability | Will those records remain usable if the vendor is replaced? | Records stored as data with links, kept out of model state and prompts |
| Control | Does the company control retention and deletion for individual records? | Record-level retention settings and a deletion log |

If any answer is no, either negotiate it into the contract or keep the record somewhere else and let the tool read from it.

Regulation sets a floor in the EU. Since September 12, 2025, the Data Act has required providers of data processing services, SaaS included, to support switching within a 30-day transition and to port exportable data "including metadata", with switching charges eliminated from January 12, 2027. It doesn't cover everything a decision record holds, and it doesn't apply outside its scope, so you still need the three tests. [Whoever holds the record holds the company](https://lowob.com/research/company-brain/08-ownership-and-exit/) sets out the contract clauses.

For governance, the NIST AI Risk Management Framework, released in January 2023 and intended for voluntary use, organizes the work into four functions, which are Govern, Map, Measure and Manage. Its Generative AI Profile followed in July 2024. Neither one prescribes the size-based rows above, which are a way to decide how much of that governance a company needs at each stage.

## The cost of getting it wrong in each direction

Over-building early costs you time, money and, less obviously, accuracy, since structures you design before the organization knows what it needs lock in guesses that have to be unwound later. An ontology built at fifty people fixes definitions the company hasn't even argued about yet. The piece on [what to cut from the build order](https://lowob.com/research/what-we-would-cut-from-the-build-order/) lists the common cases.

Under-owning late costs more. If an organization lets its decision history pile up inside several vendors' products, it finds out at the first migration or audit that its judgment is spread across systems it can't query together and may not be able to export.

| Error | When it happens | What it costs |
| --- | --- | --- |
| Over-building | Two to fifty people | Time, money, and definitions fixed before they were understood |
| Under-owning | Two hundred people and up | Decision history trapped across vendors; failed reconstruction at migration or audit |

## In practice

Start with the company-size guide above and check whether you're building something before you need it. Put the three questions to the tools that write important decisions, then review export and retention provisions with procurement, legal and security before the next contract renewal.

**What would prove this wrong:** organizations that rent their entire judgment record inside vendor products, never own it, and still lose no capability or bargaining power through migrations, audits and renewals.

## What lowob would do

- **Rent the tools, own the record.** Rent useful tools where they solve a real task, and keep your important decision records portable.
- **Use the size table as a starting point.** It is an illustration, so adapt the architecture to your case.
- **Run the three tests.** Check export, replaceability and record-level retention before you commit.
- **Watch both errors.** Over-building early and under-owning late.

## Common questions

### Should a company build or buy its AI tools?

Mostly buy, since 76% of enterprise AI use cases were purchased in 2025 in Menlo Ventures' survey. Rent models, connectors and search, but own the record of your decisions, with reasons, history and outcomes, in a form you can take with you.

### What should a small company build for AI first?

At two to ten people, start with a decision ledger and a weekly review, and rent a model, transcription and a shared document. Knowledge bases, taxonomies and integrations can wait.

### How do I check whether an AI tool will lock in my decision history?

Ask whether it exports every decision record with its history in a documented format, whether the records stay usable if you replace the vendor, and whether you control retention record by record. If not, negotiate it or keep the record somewhere else.

### When does a company need an enterprise ontology?

Rarely as a single model. Up to fifty people it fixes definitions too early, and at a thousand or more, a single enterprise ontology usually forces divisions into one model. Owned glossaries and an export format travel better.

## Sources and notes

- [Menlo Ventures, 2025: The State of Generative AI in the Enterprise](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/), December 9, 2025. Investor research; survey of 495 US enterprise decision-makers.
- [McKinsey, The state of AI in 2025](https://www.mckinsey.com/featured-insights/artificial-intelligence/the-state-of-ai-2025), November 5, 2025. Self-reported survey of 1,993 respondents.
- [Gartner, Over 40% of agentic AI projects will be canceled by end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), June 25, 2025. Analyst forecast.
- [Cooley, New switching rules will become applicable in EU](https://www.cooley.com/news/insight/2025/2025-09-08-paas-iaas-or-saas-be-aware-new-switching-rules-will-become-applicable-in-eu), September 2025. Law-firm summary of the EU Data Act; not legal advice.
- [NIST, AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework). Voluntary US framework; the company-size examples here are **lowob** illustrations. NIST doesn't make them.
- The size table, three tests and table of errors are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Buy Context. Own Judgment. What Enterprise AI Teams Should Build. **lowob**. Published October 20, 2026, updated October 20, 2026. [https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/](https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/)

BibTeX

```
@online{lowob2026buycontextownjudgmentwha,
  author  = {{lowob RESEARCH}},
  title   = {Buy Context. Own Judgment. What Enterprise AI Teams Should Build},
  organization = {lowob},
  date    = {2026-10-20},
  urldate = {2026-10-20},
  url     = {https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

Oct 20, 2026: First published.

## Next move

Find your row in the size table and check the "Don't build yet" column against what's on this quarter's roadmap. Then run the three tests on the one tool that writes most of your important decisions.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
