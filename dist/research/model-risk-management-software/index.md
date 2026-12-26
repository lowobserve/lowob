# Model Risk Management Software for 2027: What It Does, Who Sells It, and How to Choose After SR 26-2

Source: https://lowob.com/research/model-risk-management-software/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Strategy

> Summary: MRM software keeps a model inventory, runs validation workflows and produces examiner-ready evidence. Who sells it after SR 26-2, plus AI governance platforms.

*Updated December 23, 2026 · Next review: June 2027*

**IN SHORT:** Model risk management (MRM) software gives a bank or financial firm one record of every model it uses, the validation work done on each, and evidence to show an examiner. The US guidance behind it changed on April 17, 2026, when SR 26-2 replaced SR 11-7. It leaves generative AI and agents out of scope, and a separate category called AI governance platforms covers those. Most regulated firms will end up needing both, or one tool that does both well.

To see how this lines up with the other frameworks, use the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/): SR 26-2, OCC 2026-54, NIST AI RMF and the EU AI Act on one page.

SR 26-2 also changes what's worth paying for. It doesn't count simple arithmetic, such as spreadsheet calculations, or fixed rules with no statistical, economic or financial theory behind them as models ([Federal Reserve](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)). So a tool that lists every spreadsheet will make your inventory look bigger than it is, and you'll want one that lets you mark what's out of scope and why. The guidance has no fixed review cadence, so look for scheduling by risk tier and not one annual date. It also says it's most relevant to banks with over $30 billion in assets and sets no enforceable standards, which gives a smaller bank more reason to start with a simple inventory before buying. **lowob** goes through the wording in [SR 26-2 vs SR 11-7](https://lowob.com/research/sr-26-2-vs-sr-11-7/). This is general information, not legal advice.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| The Fed issued SR 26-2 on April 17, 2026, superseding SR 11-7 and the 2021 BSA/AML model statement. The OCC and FDIC issued the same guidance and rescinded their own versions that day | Apr 2026 | [Federal Reserve](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm), [**lowob**: SR 26-2 vs SR 11-7](https://lowob.com/research/sr-26-2-vs-sr-11-7/) |
| SR 26-2 excludes generative and agentic AI from scope, and the agencies plan a separate request for information | Apr 2026 | [Federal Reserve](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf), [**lowob**: SR 26-2 vs SR 11-7](https://lowob.com/research/sr-26-2-vs-sr-11-7/) |
| Gartner published its first Magic Quadrant for AI Governance Platforms on June 16, 2026, evaluating 13 vendors | Jun 2026 | [OneTrust](https://onetrust.com/resources/gartner-magic-quadrant-for-ai-governance-platforms-2026-report/), via [**lowob**'s top 5](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/) |
| Gartner named IBM, ServiceNow and Truyo Leaders; Credo AI, ModelOp, Monitaur, OneTrust and Airia Visionaries | Jun 2026 | [Alan Paris's newsletter](https://alanparis.substack.com/p/gartners-2026-ai-governance-platform), via [**lowob**'s top 5](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/) |

Chart: **lowob** RESEARCH. Source: placements as reported by vendors and a newsletter, listed on [**lowob**'s top 5 page](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/). They aren't taken from Gartner's own report.

![Gartner AI Governance MQ, June 2026: Leaders 3; Visionaries 5; Challengers 1; Niche players 4.](https://lowob.com/assets/research/charts/model-risk-management-software-1.svg)

Chart: **lowob** RESEARCH.

## What MRM software does

| Capability | What it means | Why examiners care |
| --- | --- | --- |
| Model inventory | One list of every model, including vendor models and spreadsheets that do more than simple arithmetic | You can't govern what you haven't counted |
| Tiering | Ranking models by risk and materiality | Effort should match risk |
| Validation workflow | Assigning validators, tracking findings, recording sign-off | Shows independent review happened |
| Ongoing monitoring | Performance and drift checks on a schedule | Models degrade; see [how to detect model drift](https://lowob.com/research/what-is-model-drift/) |
| Issue tracking | Findings, owners, due dates, closure evidence | Shows problems got fixed |
| Documentation and reporting | Model documentation and board or examiner reports | Evidence on demand |

## Who sells MRM software now?

There are two groups of vendors, and they increasingly overlap.

**Traditional MRM platforms** (built for statistical and credit models in banks)

| Vendor | Known for |
| --- | --- |
| SAS Model Risk Management | Long-standing bank MRM, deep in credit and risk teams |
| IBM OpenPages Model Risk Governance | Part of a broader governance, risk and compliance suite |
| Moody's | Model risk tooling alongside its risk analytics |
| Mitratech ClusterSeven | Discovering spreadsheets and end-user computing tools that act as models |
| CIMCON EUC Insight | Spreadsheet and end-user tool discovery and control |
| Yields | Validation and monitoring automation, Belgium-based |
| ValidMind | Automating model documentation and validation, including AI models |

**AI governance platforms** (built for AI use cases, policies and generative AI)

| Vendor | Known for |
| --- | --- |
| ModelOp | Governance tied to production model monitoring |
| Credo AI | AI governance workflows and policy packs |
| Monitaur | Governance and audit evidence for AI systems |
| Holistic AI | Risk assessments and monitoring across AI systems |
| ServiceNow | AI governance inside its workflow platform; bought Traceloop in 2026 for LLM observability |
| OneTrust | AI governance alongside privacy programs |

These tables leave out prices and SR 26-2 support, and the second one is missing IBM and Truyo, two of Gartner's three Leaders. The [top 5 AI governance tools page](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/) fills in some of that. IBM watsonx.governance starts at $3,500 a month (as listed in November 2026), and ValidMind publishes an SR 26-2 mapping. **lowob** hasn't assessed Truyo yet, though being a Leader is reason enough to put it on a shortlist.

If a vendor tells you it covers SR 26-2, ask to see the mapping. Of the five tools on that page, ValidMind is the only one where **lowob** found an explicit one. ModelOp's financial services page cites the older SR 11-7, and most of the category maps to the EU AI Act and the NIST AI RMF instead. A demo proves little either way, so test the claim with your own models.

The inventory is the hard part, and software won't fix it for you. A first honest count tends to turn up models hiding in spreadsheets and vendor tools, which is why discovery (scanning for spreadsheets and AI usage) deserves budget before a nicer validation screen.

## How do you choose one?

1. **Start with what you must cover.** If it's only bank models under SR 26-2, a traditional MRM platform fits. If it's generative AI and agents too, add or choose an AI governance platform.
2. **Count your models, including spreadsheets** that do more than simple arithmetic. That number decides how much discovery and automation you need.
3. **Check integration** with where models actually run (data science platforms, cloud ML services, vendor APIs).
4. **Ask for an examiner-ready report** on a sample model during the trial.
5. **Check generative AI handling:** prompt version history, evaluation results, and who approved a prompt change in a credit or customer workflow.

## Build or buy?

This is **lowob**'s judgment and not from data, so treat it as a rough line. Institutions with fewer than about 50 models can run MRM in a well-structured GRC tool, or even a governed spreadsheet plus document store. If you're above that, or you've got any AI in customer decisions, the evidence burden usually justifies software.

## What lowob would do

1. **Build the inventory first**, in a sheet if needed: model, owner, purpose, tier, last validation date.
2. **Flag every AI use case** separately, including vendor AI features.
3. **Shortlist one MRM and one AI governance vendor** and ask both to cover your top five models in a trial.
4. **Map your existing evidence to SR 26-2** before buying anything.

## Common questions

**What is model risk management software?** It's software that keeps an inventory of models, manages validation and monitoring, tracks issues and produces documentation for regulators.

**Did SR 26-2 replace SR 11-7?** Yes. The Federal Reserve's SR 26-2, dated April 17, 2026, supersedes SR 11-7, and the OCC and FDIC rescinded their own versions of the 2011 guidance the same day.

**Does SR 26-2 cover generative AI?** No. It puts generative and agentic AI outside its scope, and the agencies said they plan a separate request for information. Firms are using AI governance platforms and frameworks like the NIST AI RMF to cover that gap.

**Who are the leading AI governance platform vendors?**
In Gartner's first Magic Quadrant for AI Governance Platforms (June 2026), IBM, ServiceNow and Truyo were named Leaders, with Credo AI, ModelOp, Monitaur, OneTrust and Airia as Visionaries.

**Do small banks need MRM software?** Not always. If you don't have many models, a structured inventory and document process can be enough, and software pays off as your model count and AI use grow.

## Next move

Ask each department head: "What spreadsheets, scores or tools do you use to make decisions about customers or money?" What they tell you is the starting list for your model inventory, and then you can take out anything that's only simple arithmetic or a fixed rule.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Mitratech: Top model risk management software for 2026](https://mitratech.com/resource-hub/blog/top-8-model-risk-management-mrm-software-solutions-for-2026/)
- [Mitratech: Best AI governance tools for financial services](https://mitratech.com/en-gb/resource-hub/blog/best-ai-governance-tools-for-financial-services/), a vendor page, and [Federal Reserve: SR 26-2](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm) with its [attached guidance](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)
- [Traceloop: joining ServiceNow](https://www.traceloop.com/blog/traceloop-is-joining-servicenow)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Model Risk Management Software for 2027: What It Does, Who Sells It, and How to Choose After SR 26-2. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/model-risk-management-software/](https://lowob.com/research/model-risk-management-software/)

BibTeX

```
@online{lowob2026modelriskmanagementsoftw,
  author  = {{lowob RESEARCH}},
  title   = {Model Risk Management Software for 2027: What It Does, Who Sells It, and How to Choose After SR 26-2},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/model-risk-management-software/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/model-risk-management-software/#figure-1](https://lowob.com/research/model-risk-management-software/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected which vendors document SR 26-2 support, and noted the Gartner Leaders missing from the vendor table.
- December 23, 2026: Moved the SR 26-2 facts to Federal Reserve sources, and corrected how the guidance treats spreadsheets.
- Dec 9, 2026: Refocused for 2027 planning. Figures are unchanged and keep their original dates.
- Nov 30, 2026: First published.
- **Next review, Jun 2027:** check for the regulators' generative AI request for information and vendor consolidation.
