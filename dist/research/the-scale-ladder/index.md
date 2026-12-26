# The Scale Ladder

Source: https://lowob.com/research/the-scale-ladder/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-06
Updated: 2026-12-23
Function: Strategy

> Summary: Match the system to your size: one decision ledger at two people, shared definitions at 50, full traces at 1,000. Build only for the next stage.

The right enterprise brain depends on how big you are, because your record of decisions has a different problem to solve at each size. At two people it's two honest memories of the same decision, at ten it's the first stranger, and at fifty it's words that mean different things to different teams. At two hundred it's delegation, at a thousand it's governance, and at ten thousand it's density, which means there are finally enough similar decisions to learn from and too many records to unify. The common mistake is building for a size you haven't reached, so build for the next rung and leave the one after that for later.

No single layer is a brain. The brain is the loop: what is stored, wired, recorded, reasoned over and learned from.

Most writing about enterprise brains assumes you're a large, regulated organization with platform teams, data stewards and a compliance function. Most organizations aren't that, and the ones that are didn't start that way. Every 10,000-person firm was once two people in a room, deciding things and remembering why, until one day they didn't.

The SBA Office of Advocacy's 2026 profile, built on 2022 Census data, counts about 6.4 million small employer firms and 21,041 large businesses with 500 or more employees, and small businesses employ 45.9% of private-sector workers. Take advice written for a 10,000-person firm and apply it at fifty, and it can do real harm.

This piece is the hub of an eight-part series, with a page for each rung and a closing piece on the five invariants. If you want to know which layers to rent and which to own at each size, the companion piece [Buy context, own judgment](https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/) covers that, and [Building the commercial system at every size](https://lowob.com/research/building-the-commercial-system-at-every-size/) applies the same ladder to sales, marketing and pricing.

## Why one design cannot fit every size

The first reason is arithmetic. Fred Brooks observed in The Mythical Man-Month (1975) that adding people to a late software project makes it later, partly because communication paths grow as n(n-1)/2. The formula counts possible channels and not actual conversations, but it shows why informal memory stops working.

| Headcount | Possible pairwise channels | What that means for memory |
| --- | --- | --- |
| 2 | 1 | Two memories of every decision, and no third party to settle disputes |
| 10 | 45 | Founders can still answer every question, but it becomes their main job |
| 50 | 1,225 | Teams form, and each develops its own vocabulary |
| 200 | 19,900 | Most decisions are made by people the founders never talk to |
| 1,000 | 499,500 | Functions exist whose job is to question other functions' decisions |
| 10,000 | 49,995,000 | Enough repeated decisions to learn from, and too many records to unify |

The organizational research points the same way. J. Richard Hackman, interviewed in Harvard Business Review in 2009, said the number of links a team has to manage rises "at an accelerating, almost exponential rate" as it grows, and gave his rule of thumb for team size as "no double digits". An organization isn't a team, but it's made of them, and the links between teams grow the same way.

Research on social group sizes suggests the breaks come in steps and not smoothly. Zhou, Sornette, Hill and Dunbar's analysis, published by the Royal Society in 2005, found human group sizes cluster in a hierarchy with a scaling ratio close to three. That pattern, more than any single number, is why a ladder with distinct rungs is a better model than a smooth curve.

The second reason is that scrutiny and tooling change with size too. The US Census Bureau's Business Trends and Outlook Survey found AI use rising among firms with 20 or more employees in the six months to May 2026, reaching 32% of firms with 100 to 249 employees and 37% of those with 250 or more, while fewer than 20% of firms with four or fewer employees reported using it. Regulation also kicks in at size thresholds, as you'll see on the governance rung below.

## Six rungs, six problems

**Two people: false shared memory.** Two founders remember the same decision differently, and neither is lying, because memory favors the version that fits each person's own view. Ross and Sicoly's classic 1979 study, as summarized by Caruso, Epley and Bazerman in 2006, found that when spouses each estimated their own share of household tasks, including important decisions, the estimates summed to more than 100%. So the record's job is to be the one version both founders wrote at the time. See [Two people: the founders' ledger](https://lowob.com/research/two-people-the-founders-ledger/).

**Ten people: the first stranger.** New hires don't share the founders' history, so every "why do we..." question ends up with a founder. McKinsey Global Institute estimated in 2012 that interaction workers spend nearly 20% of their time looking for internal information or tracking down colleagues who can help, and at ten people that colleague is usually a founder. See [Ten people: the first stranger](https://lowob.com/research/ten-people-the-first-stranger/).

**Fifty people: meaning.** Teams form, and the same words start to mean different things in different rooms, so "customer" means a signed contract to finance and anyone in a trial to marketing. At the same time, each team adopts its own AI tools, and each tool keeps its own memory. Microsoft and LinkedIn's 2024 Work Trend Index found 78% of AI users were bringing their own tools to work. See [Fifty people: when words start to mean different things](https://lowob.com/research/fifty-people-when-words-start-to-mean-different-things/).

**Two hundred people: delegation.** By now managers make most decisions rather than founders, and the reasoning has to travel without the founders. This is also where inconsistency becomes measurable. In a noise audit described by Daniel Kahneman and colleagues, executives at an insurer expected about a 10% difference between underwriters' quotes on the same case, and the median difference was 55%. See [Two hundred people: reasoning that travels without its author](https://lowob.com/research/two-hundred-people-reasoning-that-travels-without-its-author/).

**One thousand people: governance.** Auditors, regulators, risk functions and security teams arrive, and "we decided it in a meeting" stops being an acceptable record. In the EU, the Omnibus I Directive (EU) 2026/470, in force from March 18, 2026, sets the scope of the Corporate Sustainability Reporting Directive at more than 1,000 employees and more than EUR 450 million of turnover. See [One thousand people: governance arrives](https://lowob.com/research/one-thousand-people-governance-arrives/).

**Ten thousand people: density.** There's finally enough volume in enough decision classes for a system to learn, and the challenge is federation, meaning one organization with many records. The same Omnibus I Directive puts the due diligence directive's scope at more than 5,000 employees and more than EUR 1.5 billion of turnover, with the changes taking effect on July 26, 2029. See [Ten thousand people: density, and the case for federation](https://lowob.com/research/ten-thousand-people-density-and-the-case-for-federation/).

## The ladder in one table

Here's each rung summed up. The headcounts are approximate, and the problems are what you diagnose by.

| Rung | Approximate headcount | What breaks | What the record must do | What to build | The risk at this rung |
| --- | --- | --- | --- | --- | --- |
| Founders | 2 | Shared memory: two honest versions of each decision | Be the single version both wrote at the time | One append-only ledger, a 30-minute weekly review, transcription with consent | Building a knowledge base instead of the habit |
| First stranger | About 10 | Context: newcomers cannot see why anything is done | Answer "why do we do it this way?" without a founder | A ledger strangers can read, "why we do it" pages, first definitions, onboarding through the record | A topic wiki that decays within weeks |
| Meaning | About 50 | Vocabulary: teams define the same words differently | Hold one current definition of each term, and one home for records | A glossary of 20 to 30 terms with owners, written decision rights, a conflicts list | Every team's AI tool keeping its own memory |
| Delegation | About 200 | Precedent: managers inherit decisions from people who have left | Let reasoning travel without its author | Formal decision classes, a precedent slot, handover packs, first calibration | Compliance theater: long templates filled to satisfy a process |
| Governance | About 1,000 | Defensibility: outsiders ask how decisions were made | Let any AI-assisted decision be reconstructed end to end | A trace specification, an evidenced review gate, agent registration, retention rules | A platform team owning a record that is technically sound and commercially empty |
| Density | About 10,000 | Unity: one model of everything stalls | Let many records learn, and map between them | Central invariants and export format, local records, a definitions map | A single enterprise ontology that takes years and is used by nobody |

Each rung has its own way of failing, and each failure is a good idea at the wrong size. The ten-person wiki is a large firm's tool used too early, while the single enterprise ontology is a small firm's instinct, one definition of everything, applied at a size it can't survive.

## Five things that change with size

**Decision volume per class.** When you're small it's low and varied, and when you're large it's high and repetitive. Two founders might make a few dozen significant decisions in their first year, nearly all different, whereas a large lender or insurer can make thousands of comparable calls a week. Only the second can be learned from, which is why [Below the volume floor](https://lowob.com/research/below-the-volume-floor/) argues against expecting a small firm's record to train anything.

**Distance between decider and consequence.** It's zero at two people and several layers at 10,000, and the further a decision travels, the more its reason has to be written down.

**Turnover of context.** It's rare at first and constant later, through hiring, rotation and departures. The US Bureau of Labor Statistics reported median tenure with the current employer of 4.1 years in January 2026, and 3.9 years in the private sector. So in a firm of several hundred, many of the people who set a precedent will probably have gone before anyone questions it.

**External scrutiny.** It's investors at first, then customers, auditors and regulators, and the thresholds are explicit. In US banking, SR 26-2, issued on April 17, 2026 by the Federal Reserve, OCC and FDIC, replaced SR 11-7 and is expected to be most relevant to banks with more than $30 billion of assets. In the EU, Regulation (EU) 2026/1744 moved the AI Act's Annex III high-risk obligations to December 2, 2027.

**Who maintains the record.** First it's the founders, then everyone, then a function and then a platform. Each handover is a moment when the record can lose its purpose.

| Variable | 2 people | 50 people | 1,000 people | 10,000 people |
| --- | --- | --- | --- | --- |
| Decision volume per class | A handful, all different | Dozens, some recurring | Hundreds, classed | Thousands, comparable |
| Decider to consequence | Same person | One team away | Several layers | Divisions apart |
| Context turnover | Rare | Each new hire | Monthly | Constant |
| External scrutiny | Investors | Investors, early customers | Auditors, regulators, large customers | All of these, in several jurisdictions |
| Record maintained by | Founders | Everyone, with owners for terms | Business functions, with platform standards | Functions locally, invariants centrally |

## Build for the next rung

In practice, build the layer the next stage will break and leave the one after that for later. A ten-person company that builds a governed ontology is spending money on a problem it doesn't have, and the ontology will be wrong by the time it matters. A 1,000-person company that's still running decisions through a founders' document is about to discover the problem it skipped.

The two errors aren't equal. Building too early costs time and money, and the structure goes stale before you need it. Building too late costs more, because you can't recover the reasons behind past decisions once the people who made them have left. Michael Nygard's 2011 case for architecture decision records describes the result, where a newcomer facing an unexplained decision can only blindly accept it or blindly change it, and neither is safe.

The rungs are approximate, and the evidence on group size supports reading them loosely. Lindenfors, Wartel and Lind's 2021 re-analysis of the data behind "Dunbar's number" found estimates of maximum human group size so uncertain that the 95% interval for their main model ran from about 4 to 292. They concluded that a fixed cognitive limit on group size can't be derived this way. Headcount is a proxy for the problem.

A regulated fintech may hit the governance rung at 80 people, when a bank partner or regulator asks how a credit decision was made, while a research lab may stay at the meaning rung for years. A firm that grows by acquisition can meet federation at 2,000 people, because it has inherited several records at once. So go by the problem you're seeing, more than by how many people you have.

| Symptom | Rung it signals | First thing to build |
| --- | --- | --- |
| The founders describe last month's big decision differently | Founders | An append-only ledger |
| Founders answer more questions each week as hiring continues | First stranger | Ledger entries a stranger can read |
| Two dashboards disagree in a board meeting | Meaning | A glossary with owners |
| Similar cases get different answers from different managers | Delegation | Decision classes and a precedent slot |
| A customer security review asks who approved an AI action | Governance | A trace specification |
| A central data model has been "nearly finished" for two years | Density | Central invariants and a definitions map |

**In practice:** work out your current rung from its problem, name the problem of the next rung, and build only what solves that. Revisit the diagnosis every time headcount roughly doubles, or when an event such as an acquisition, a regulator or a large customer changes the problem without changing the headcount.

## The five invariants underneath

Almost everything about the record changes with size, including the tools, the owners, the governance, the automation and whether it can learn. Five things don't, and they're what make it a record of judgment rather than a pile of content. The closing piece, [Five invariants, from two people to ten thousand](https://lowob.com/research/five-invariants-from-two-people-to-ten-thousand/), sets them out in full.

| Invariant | At two people | At ten thousand people |
| --- | --- | --- |
| Decisions carry a reason and a falsifier | A line in a shared document | A required field in every decision workflow |
| Sources are kept; summaries are views | A link to the call note or email | Evidence stored with timestamp and origin |
| Views are superseded, never overwritten | A new entry that names the old one | Version history enforced by the platform |
| Outcomes are written back | A weekly check of falsifier dates | Calibration reports by decision class |
| The organization owns the record | A document both founders can export | An export format every tool must support |

At two people the invariants cost almost nothing, and at ten thousand they're the hardest thing to retrofit. Each rung adds volume, automation, governance or federation on top of them. None of that substitutes for the invariants, and all of it amplifies whatever they are, good or bad. The explainer [What is a decision record?](https://lowob.com/research/what-is-a-decision-record/) covers the basic fields.

## What would prove this wrong

The ladder is a claim about the order you build things in, so it can be tested. It would be wrong if organizations that build the full large-scale stack early gained from it at every stage, without excess cost or rework. In that case the ladder is a false economy, and firms should build the 10,000-person brain at fifty.

It would also be weakened if the problems didn't arrive in roughly this order, so if most firms met governance before meaning, the ladder would need reordering. Regulated sectors are the clearest known exception.

## What lowob would do

- **Diagnose by problem. Headcount is only a proxy.** Memory, strangers, meaning, delegation, governance and density arrive roughly in that order, at sizes that vary by sector.
- **Build for the next rung.** Solve the problem you're about to meet, and let problems two rungs away wait.
- **Expect each rung's characteristic failure.** The wiki at ten, tool sprawl at fifty, compliance theater at two hundred, platform ownership at a thousand, the single ontology at ten thousand.
- **Hold the five invariants from day one.** They are cheap at two people and nearly impossible to retrofit at scale.
- **Revisit at each doubling.** Or sooner, when an acquisition, regulator or large customer changes the problem.

## Common questions

### How should a company's knowledge system change as it grows?

The record has to solve a different problem at each stage: false shared memory at two people, the first stranger at about ten, meaning at fifty, delegation at two hundred, governance at a thousand, then density and federation at ten thousand. You only need to build for the next one.

### What breaks first when a startup grows?

Shared memory breaks first, and then context. Two founders remember decisions differently, and from the first hires onward every "why do we do this?" question lands on a founder unless the reasons are written down.

### Should a small startup build a knowledge graph or ontology?

No. A ten-person company that builds one is spending on a problem it doesn't have, and the structure will be wrong by the time it matters. At that size a shared, append-only decision ledger does more.

### Is Dunbar's number a reliable guide to when a company needs more structure?

Only loosely. Group sizes appear to cluster in steps, but a 2021 re-analysis found the evidence too uncertain to support a fixed limit near 150. It's better to diagnose by symptoms, such as conflicting definitions or inconsistent decisions, because a headcount threshold misleads.

## In the news

- September 24, 2026 · US Bureau of Labor Statistics [BLS publishes Employee Tenure in 2026](https://lowob.com/news/#2026-09-24-bls-publishes-employee-tenure-in-2026) People move on faster than decisions expire. That is the case for writing down why as well as what.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources and notes

- [SBA Office of Advocacy, Frequently Asked Questions About Small Business 2026](https://advocacy.sba.gov/wp-content/uploads/2026/02/FINAL_FAQsAboutSmallBusiness_2026_012826.pdf), January 2026. Agency summary of 2022 Census SUSB and Nonemployer data; small means fewer than 500 employees.
- [Project Wizards, Brooks's law (glossary)](https://www.projectwizards.net/en/project-management-glossary/brooks-law). Vendor glossary summarizing Brooks's 1975 book; the n(n-1)/2 formula counts possible channels, which exceed the ones in use.
- [Diane Coutu, Why Teams Don't Work (interview with J. Richard Hackman)](https://bu.edu/sph/files/2019/01/Why-Teams-Don%E2%80%99t-Work.pdf), Harvard Business Review, May 2009. Interview, hosted copy; about teams, so read across to whole organizations with care.
- [Zhou, Sornette, Hill and Dunbar, Discrete hierarchical organization of social group sizes](https://arxiv.org/abs/cond-mat/0403299), 2004 preprint, later published by the Royal Society. Analysis of social network data; not workplace-specific.
- [Lindenfors, Wartel and Lind, 'Dunbar's number' deconstructed](https://pmc.ncbi.nlm.nih.gov/articles/PMC8103230), Biology Letters, May 5, 2021. Re-analysis of primate brain data; it challenges a fixed limit while leaving the layers intact.
- [US Census Bureau, Large firms with at least 20 employees biggest AI users](https://census.gov/library/stories/2026/05/ai-use-businesses.html), May 2026. Business Trends and Outlook Survey, December 2025 to May 2026; self-reported.
- [Caruso, Epley and Bazerman, The costs and benefits of undoing egocentric responsibility assessments in groups](https://anderson-review.ucla.edu/wp-content/uploads/2021/03/Caruso-et_al_Undoing_Egocentrism_JPSP2006.pdf), Journal of Personality and Social Psychology, 2006. Summarizes Ross and Sicoly (1979); laboratory and field studies, with no founders in the samples.
- [McKinsey Global Institute, The social economy](https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/the-social-economy), July 2012. Consultancy estimate; predates generative AI.
- [Microsoft and LinkedIn, 2024 Work Trend Index](https://news.microsoft.com/source/2024/05/08/microsoft-and-linkedin-release-the-2024-work-trend-index-on-the-state-of-ai-at-work/), May 8, 2024. Vendor survey of 31,000 people in 31 countries.
- [Paul Carroll, Our Big Problem With 'Noise'](https://www.insurancethoughtleadership.com/our-big-problem-with-noise/), Insurance Thought Leadership, May 18, 2021. Secondary account of Kahneman's underwriter noise audit of 48 underwriters.
- [strategy+business, How Noisy Is Your Company?](https://www.strategy-business.com/article/How-noisy-is-your-company?gko=5a57c), read December 23, 2026. Second account of the same audit, giving the 10% expectation and the 55% median.
- [US Bureau of Labor Statistics, Employee Tenure in 2026](https://www.bls.gov/news.release/archives/tenure_09242026.htm), September 24, 2026. US wage and salary workers, January 2026.
- [Board of Governors of the Federal Reserve System, SR 26-2: Revised Guidance on Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm), April 17, 2026. US banking guidance; generative and agentic AI are outside its scope.
- [DLA Piper, EU Omnibus I Directive amending CSRD and CSDDD will enter into force on March 18, 2026](https://www.dlapiper.com/insights/blogs/environment-health-safety-and-product-compliance/2026/eu-omnibus-i-directive-amending-csrd-and-csddd-will-enter-into-force-on-18-march-2026), March 2026. Law-firm summary of Directive (EU) 2026/470.
- [White & Case, EU AI Omnibus enters into force, amending the AI Act](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act), July 2026. Law-firm summary of Regulation (EU) 2026/1744.
- [Michael Nygard, Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions), November 15, 2011. Practitioner essay on software teams.
- The rung table, the variables table and the symptom table are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Scale Ladder. **lowob**. Published October 6, 2026, updated December 23, 2026. [https://lowob.com/research/the-scale-ladder/](https://lowob.com/research/the-scale-ladder/)

BibTeX

```
@online{lowob2026thescaleladder,
  author  = {{lowob RESEARCH}},
  title   = {The Scale Ladder},
  organization = {lowob},
  date    = {2026-10-06},
  urldate = {2026-10-06},
  url     = {https://lowob.com/research/the-scale-ladder/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the date the EU due diligence changes take effect, July 26, 2029.
- December 23, 2026: Added a second source for the insurance underwriter figures.
- Oct 6, 2026: First published.

## Next move

Name your rung by its symptom, and treat headcount only as a proxy. Then write the next rung's problem in one sentence, and cut anything from this year's plan that solves a problem two rungs away.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
