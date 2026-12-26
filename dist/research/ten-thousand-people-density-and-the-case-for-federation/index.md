# Ten Thousand People: Density, and the Case for Federation

Source: https://lowob.com/research/ten-thousand-people-density-and-the-case-for-federation/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-19
Updated: 2026-12-23
Function: Strategy

> Summary: One company-wide ontology tends to stall. Why lowob would set a few rules centrally, leave records with each function and map local terms to shared ones.

At ten thousand people there's finally enough volume, in enough classes of decision, for a learning layer to be worth having. Whether to record judgment is settled by then, and the harder part is how one organization runs many records without forcing them into one. It's tempting to build a single enterprise brain with one ontology, but the design **lowob** would use is federated, with a few rules that never change (the invariants) set centrally, records kept locally by the functions, and a map between local and enterprise definitions.

![Steps: Use the volume. Calibration, staggered rollouts, seeded errors and cross-division precedent all become practical.; Set only the shared rules centrally.; Leave records with functions. Local definitions and templates stay local.; Map, do not unify. A definition map and a conflicts process beat a single ontology.; If you sell data, sell the record too.](https://lowob.com/assets/research/visuals/ten-thousand-people-density-and-the-case-for-federation-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

This is the sixth rung of [The scale ladder](https://lowob.com/research/the-scale-ladder/). The previous rung, [One thousand people: governance arrives](https://lowob.com/research/one-thousand-people-governance-arrives/), made decisions defensible, and at ten thousand there are enough defensible decisions to learn from.

## Why density changes the problem

A large enterprise makes thousands of comparable decisions a week in dozens of classes, including credit approvals, alerts, claims, renewals, procurement, hiring and pricing. Outcomes arrive on a known schedule, experts handle the exceptions, and someone will have to defend the calls. This is where judgment systems learn in a real sense, and where the measurement discipline in the rest of this series pays off.

Firms of this size are rare. The SBA Office of Advocacy counts 21,041 US businesses with 500 or more employees against about 6.4 million smaller employer firms, and those at 10,000 are a small subset of that group. They are also where external obligations stack highest: the EU's amended due diligence directive will apply to EU companies only above 5,000 employees and EUR 1.5 billion of turnover when the changes take effect on July 26, 2029.

Below this scale, as [Below the volume floor](https://lowob.com/research/below-the-volume-floor/) argues, no model will learn a firm's judgment from a few hundred dissimilar decisions a year. Above it the volume is there, and what you have to figure out is whether the records are consistent enough to learn from.

## What becomes possible

**Calibration at scale.** You get enough outcomes per class to see, within a quarter or two, where judgment is overconfident and who reads which situations well. The forecasting research shows how much value sits in recorded probabilities. Mellers, Tetlock and colleagues, summarizing the Good Judgment Project, report that teams beat individuals and that the best way of combining forecasts beat the simple average of a control group by as much as 60%. The method is set out in [Calibration is the honest learning signal](https://lowob.com/research/calibration-is-the-honest-learning-signal/).

**Staggered rollouts as standard.** Deploy every change to a decision workflow in waves, so each wave is the control for the next.

**Seeded errors and second looks** across every review queue. You plant a few outputs with known flaws, see how many the reviewers catch, and report the catch rate like any other control.

**Precedent across divisions.** A credit officer in one region can see how a comparable case was handled in another, and how it turned out.

**Noise measured directly.** In the insurer noise audit reported by Insurance Thought Leadership, executives expected a 10% spread between underwriters' quotes on the same case and found a typical spread of 55%. At ten thousand people the same audit can be run continuously, class by class, because comparable cases arrive every day.

| Capability | Minimum volume needed | What it reports |
| --- | --- | --- |
| Calibration by class | Hundreds of outcomes per class per quarter | Where stated confidence and results diverge |
| Staggered rollout | Enough decisions per wave to compare | Whether a workflow change helped |
| Seeded errors | A steady review queue | Reviewer catch rates |
| Cross-division precedent | Shared template and outcome fields | Comparable cases elsewhere, with results |
| Continuous noise audit | Comparable cases arriving daily | Spread between deciders on similar cases |

## The federation problem

It's tempting to respond with one enterprise brain, meaning a single ontology, a single store and a single definition of every term. In **lowob**'s view these programs tend to stall. Divisions have legitimately different meanings for some terms, as well as different regulators, data and speeds, and forcing them into one model takes years and produces a compromise nobody uses.

That's **lowob**'s judgment and not a measured failure rate, and there appears to be no reliable study of how often such programs fail. The supporting evidence is that data architecture reached the same conclusion independently. Zhamak Dehghani's 2020 statement of data mesh, published on martinfowler.com, rests on four principles: domain-oriented ownership, data as a product, a self-serve platform, and federated computational governance. In her account, domains keep autonomy over local decisions, such as their own data models, while a federation sets the global rules needed for interoperability, such as how a customer who spans several domains is identified.

> So the local definitions stay, and each one is mapped to the enterprise term.

## The federated design

**Set centrally:** the five invariants, which are that every decision has a reason and a falsifier (what would prove it wrong), sources are kept, views are superseded and never overwritten, outcomes are written back, and the organization owns the record. Alongside those go one trace specification, one export format and a short enterprise glossary for the terms that cross divisions, such as revenue, customer and exposure.

**Kept locally:** the records themselves, owned by the functions. Local definitions where they genuinely differ, mapped to the enterprise terms rather than replaced by them. Local decision classes and templates.

**Bridged:** a map between local and enterprise definitions, and a conflicts process for when they diverge.

| Layer | What sits there | Who owns it |
| --- | --- | --- |
| Central | Five invariants, trace specification, export format, enterprise glossary | Enterprise standards group with function representatives |
| Local | Records, local definitions, decision classes, templates | Each business function |
| Bridge | Definition map, conflicts process | Joint, with a named owner per mapped term |

The comparison [*Semantic layer vs knowledge graph*](https://lowob.com/research/semantic-layer-vs-knowledge-graph/) covers the tools that typically hold the bridge, and [*What is a knowledge graph?*](https://lowob.com/research/what-is-a-knowledge-graph/) explains where a graph helps with the mapping.

## The data provider's two brains

There's one extra point for firms whose product is data and analytics, because they run two brains. The internal one records how the firm decides, and the external one is what they sell, the context layer their clients' agents consume. The two can reinforce each other. A provider that helps clients keep a structured, exportable record of how they used its data is selling the start of a judgment layer, which **lowob** thinks is worth far more than the raw data. That may be the most interesting product opportunity at this scale.

**In practice:** publish the central invariants and the export format, leave records with the functions, and map local definitions to a short enterprise glossary instead of replacing them. Make staggered rollout and seeded errors standard for every change to a decision workflow. Then report calibration for the five highest-volume decision classes quarterly, with outcomes written back as described in [What is outcome write-back?](https://lowob.com/research/what-is-outcome-write-back/).

**What would prove this wrong:** large enterprises that deploy a single unified ontology across all divisions on schedule, with high adoption, outperforming federated designs. The closing piece, [*Five invariants, from two people to ten thousand*](https://lowob.com/research/five-invariants-from-two-people-to-ten-thousand/), sets out what the central layer must hold.

## What lowob would do

- **Use the volume.** Calibration, staggered rollouts, seeded errors and cross-division precedent all become practical.
- **Set only the shared rules centrally.** That's the five invariants, one trace specification, one export format and a short glossary.
- **Leave records with functions.** Local definitions and templates stay local.
- **Map, do not unify.** A definition map and a conflicts process beat a single ontology.
- **If you sell data, sell the record too.** Your clients' agents need context, and your clients need a record of how they used it.

## Common questions

### Should a large enterprise build one unified knowledge graph or ontology?

Usually not, in **lowob**'s view. Single-ontology programs tend to stall and produce a compromise nobody uses. It's more workable to run a federated design, with central invariants and local records mapped to a short enterprise glossary.

### What should be standardized centrally in an enterprise decision record system?

Standardize the five invariants centrally: every decision has a reason and a falsifier, sources are kept, records are superseded and never overwritten, outcomes are written back, and the organization owns the record. Add one trace specification, one export format and a short glossary for cross-division terms.

### What is federated governance in data mesh?

It's a model in which domain teams own their data and local decisions, while a federation of domain and platform owners sets global standards, such as shared identifiers, so data can be combined across domains.

### Why do decision-learning systems work better in large companies?

Large enterprises make thousands of comparable decisions a week with outcomes on a known schedule, which gives them enough volume per class to see where judgment is overconfident.

## Sources and notes

- [Zhamak Dehghani, Data Mesh Principles and Logical Architecture](https://martinfowler.com/articles/data-mesh-principles.html), martinfowler.com, December 3, 2020. Practitioner architecture essay; about analytical data, so read across to decision records with care.
- [Mellers, Tetlock, Baker, Friedman and Zeckhauser, Improving the accuracy of geopolitical risk assessments](https://scholar.harvard.edu/sites/scholar.harvard.edu/files/rzeckhauser/files/improving_the_accuracy_of_geopolitical_risk_assessments.pdf), University of Pennsylvania Press, 2019. Book chapter on forecasting tournaments.
- [Paul Carroll, Our Big Problem With 'Noise'](https://www.insurancethoughtleadership.com/our-big-problem-with-noise/), Insurance Thought Leadership, May 18, 2021. Secondary account of one insurer's noise audit.
- [DLA Piper, EU Omnibus I Directive amending CSRD and CSDDD will enter into force on March 18, 2026](https://www.dlapiper.com/insights/blogs/environment-health-safety-and-product-compliance/2026/eu-omnibus-i-directive-amending-csrd-and-csddd-will-enter-into-force-on-18-march-2026), March 2026. Law-firm summary of Directive (EU) 2026/470.
- [SBA Office of Advocacy, Frequently Asked Questions About Small Business 2026](https://advocacy.sba.gov/wp-content/uploads/2026/02/FINAL_FAQsAboutSmallBusiness_2026_012826.pdf), January 2026. Agency summary of 2022 Census data; US only.
- The capability and federated layer tables are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Ten Thousand People: Density, and the Case for Federation. **lowob**. Published October 19, 2026, updated December 23, 2026. [https://lowob.com/research/ten-thousand-people-density-and-the-case-for-federation/](https://lowob.com/research/ten-thousand-people-density-and-the-case-for-federation/)

BibTeX

```
@online{lowob2026tenthousandpeopledensity,
  author  = {{lowob RESEARCH}},
  title   = {Ten Thousand People: Density, and the Case for Federation},
  organization = {lowob},
  date    = {2026-10-19},
  urldate = {2026-10-19},
  url     = {https://lowob.com/research/ten-thousand-people-density-and-the-case-for-federation/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Matched the list of central rules to the five invariants in the rest of the series, and clarified what the 60% forecasting gain was measured against.
- December 23, 2026: Marked the case for a federated design as lowob's judgment, and noted that the EU due diligence threshold quoted is the one for EU companies.
- Oct 19, 2026: First published.

## Next move

List the terms your divisions define differently, starting with customer and revenue. For each, keep the local definitions and write one enterprise definition with a map to them, rather than forcing a single meaning.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
