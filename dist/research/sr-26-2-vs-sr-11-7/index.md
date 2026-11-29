# SR 11-7 vs SR 26-2: What Changed in US Model Risk Guidance, and What Banks Now Ask AI Vendors

Source: https://lowob.com/research/sr-26-2-vs-sr-11-7/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-16
Function: Strategy
Research checked: 2026-11-28

> Summary: SR 11-7 was replaced by SR 26-2 on April 17, 2026. A side-by-side table of what changed, a timeline, and what banks now ask AI vendors.

<section id="answer">

**SR 11-7, the Federal Reserve's 2011 model risk guidance, was replaced by SR 26-2 on April 17, 2026.** The new guidance, from the Fed, OCC and FDIC, narrows what counts as a model, drops the annual validation expectation in favor of materiality, adds a vendor section, targets banks over $30 billion, and leaves generative and agentic AI out of scope.

</section>

**IN SHORT:** The lifecycle is the same: inventory, validate, monitor, govern. What changed is how much is expected and of whom. If you sell AI to banks, the questions didn't go away; they moved to vendor due diligence, contracts and the OCC's separate AI examiner framework.

## Key facts

| | |
| --- | --- |
| SR 11-7 issued | April 4, 2011, by the Federal Reserve and OCC |
| FDIC adoption of SR 11-7 | June 7, 2017 (FIL-22-2017), generally for institutions with $1 billion or more in assets |
| SR 26-2 issued | April 17, 2026, by the Federal Reserve, OCC and FDIC |
| OCC version | Bulletin 2026-13, Model Risk Management: Revised Guidance |
| Also superseded | SR 21-8, the April 9, 2021 BSA/AML model risk statement |
| Most relevant to | Banking organizations with over $30 billion in total assets |
| Status | Non-binding; sets no enforceable standards |
| Generative and agentic AI | Out of scope (footnote 3) |
| OCC AI examiner framework | Bulletin 2026-54, November 4, 2026 |

## What is the difference between SR 11-7 and SR 26-2?

SR 26-2 keeps the same model risk lifecycle but makes it lighter, more principles-based and more focused on large banks. Here's every material change, side by side.

| Topic | SR 11-7 (2011) | SR 26-2 (2026) |
| --- | --- | --- |
| Issuers | Federal Reserve and OCC; FDIC adopted it in 2017 | Federal Reserve, OCC and FDIC together |
| Scope | Fed-supervised banks, scaled to size, complexity and model use | Most relevant to banks over $30 billion; may matter to smaller banks with significant model risk |
| Model definition | A quantitative method applying statistical, economic, financial or mathematical theories, including partly qualitative inputs | A complex quantitative method; excludes simple arithmetic such as spreadsheets, deterministic rule-based processes and software without underlying theory |
| Validation cadence | Periodic review "at least annually" | No fixed cadence; depends on purpose, method, change frequency and data limits |
| Materiality | Rigor scaled to risk | Purpose plus exposure determines materiality; immaterial models may only be monitored |
| Effective challenge | Depends on incentives, competence and influence | Needs expertise, enough independence to stay objective, and the standing to effect change |
| Independence | Validation separate from development and use | Judged by rigor and effectiveness, not organizational structure |
| Vendor models | Same validation expectations as in-house models | Separate section; principles apply even when vendors withhold code, data or method |
| Vendor contingency plans | Expected | No longer explicitly required (Sullivan & Cromwell's reading) |
| Inventory | Expected | Described as common practice, scaled to complexity |
| Status | Non-binding, but framed as expectations | States it sets no enforceable standards; supervisors can still act on unsafe practices or legal violations |
| Generative and agentic AI | Not addressed | Out of scope |

## What stayed the same?

The core program. Banks still identify their models, validate them before use, monitor them, and keep governance around them. Validation still means testing conceptual soundness, checking outcomes, and monitoring performance over time. SR 26-2 says validation generally happens before first use, and if a bank must use a model sooner, it should apply controls such as usage limits or closer monitoring.

## Which banks does the change affect most?

Large banks feel the shape change most, and smaller banks gain the most relief. SR 26-2 is expected to be most relevant to banks with over $30 billion in assets. SR 11-7, as adopted by the FDIC in 2017, generally reached institutions with $1 billion or more. A bank between those sizes with complex models should still read the new text: the OCC says it can be relevant to smaller institutions with significant model risk.

## A timeline of US model risk guidance

| Date | Event |
| --- | --- |
| April 4, 2011 | SR 11-7 issued by the Federal Reserve and OCC (OCC Bulletin 2011-12) |
| June 7, 2017 | FDIC adopts the guidance (FIL-22-2017) |
| April 9, 2021 | SR 21-8, interagency statement on BSA/AML models |
| April 17, 2026 | SR 26-2 and OCC Bulletin 2026-13 replace both; OCC rescinds Bulletins 2011-12, 2021-19 and 1997-24 and the Comptroller's Handbook booklet |
| November 4, 2026 | OCC Bulletin 2026-54, the examiner framework for AI (which the OCC now calls "super intelligence") |

The agencies said in April they plan a request for information (RFI, a public call for comment) on model risk management, with a focus on banks' use of AI. As of November 28, 2026 we couldn't find it published. Watch for it: it's the likeliest place for the agencies to say how generative and agentic AI fit.

## What happens to generative AI that sat in an SR 11-7 program?

It moves out of model risk guidance but not out of oversight. SR 26-2's footnote 3 says generative and agentic AI are novel and evolving fast, so they're outside its scope, and banks should still apply their broader risk management to them.

The OCC filled the gap on November 4, 2026 with [Bulletin 2026-54](https://lowob.com/news/occ-bulletin-2026-54/), a supervisory framework for examiners. It's not binding on banks and sets no new expectations, but it tells you what examiners will look at. Its illustrative tiers run use cases from Tier 1 (critical, such as an autonomous payment agent) to Tier 4 (low, such as internal productivity tools). Risk is classified by potential consequences, how much agency moves to the AI, and human oversight, not by technical sophistication. It also says examiners shouldn't treat AI as a separate risk category.

## What do banks now ask AI vendors?

More, not less, even though the model guidance got lighter. The vendor questions now come from three places: SR 26-2's vendor section, the OCC framework's third-party considerations, and law firm contract checklists such as Arnold & Porter's.

| Question you'll get | Where it comes from |
| --- | --- |
| How was the model designed, what data was it built on, and how does it perform? | SR 26-2 vendor section: understand conceptual soundness, design, development data and performance |
| What evidence do you provide for ongoing monitoring and outcome analysis? | SR 26-2 vendor section |
| What did you customize for us, and how was it tested? | SR 26-2: customizations documented, justified and evaluated |
| Will you notify us before adding AI features or changing models? | OCC framework; Arnold & Porter contract checklist |
| Is our data used to train models for other customers? | OCC framework; Arnold & Porter |
| What's your AI incident vocabulary and notification timeline? | OCC framework (hallucination, misfire, drift, manipulation) |
| Who is liable for model errors and customer harm, and what are the caps? | OCC framework; Arnold & Porter |
| What foundation models and sub-vendors sit underneath? | OCC framework: data provenance and concentration in common models |
| Can we reconstruct a decision: inputs, sources, tool calls, approvals, overrides? | OCC framework: decision traceability |
| How are model, prompt and configuration changes logged? | OCC framework: version and change control |

Accountability stays with the bank, the OCC says, even when the work is spread across vendors. That's why the questionnaire lands on you.

### A worked example

**Illustrative.** A $45 billion regional bank buys an AI tool that drafts credit memos for a human underwriter. Under the OCC framework that's close to the Tier 3 example (credit memo summarization with a human in the loop). Because it's generative, it sits outside SR 26-2. The bank governs it under its AI framework, and its vendor review asks the vendor for change notice, a no-training-on-our-data clause, an incident timeline and decision logs. If the same vendor also supplies a statistical credit-scoring model, that one falls under SR 26-2, with validation depth set by materiality.

## Should banks scrap their SR 11-7 programs?

No. Re-tier them. The work that matters is reclassifying tools under the new definition, setting review frequency by materiality, and writing down why.

- [ ] Re-run the inventory against the new model definition; move spreadsheets and deterministic rules to a lighter list
- [ ] Assign materiality from purpose and exposure; record the reasoning
- [ ] Set validation timing by tier, not by calendar
- [ ] Keep strong independence for high-materiality models
- [ ] Keep board sign-off on the model risk policy, even though SR 26-2 no longer spells out annual board approval
- [ ] Move generative and agentic AI to a separate AI framework with decision-level records
- [ ] Keep exit and contingency plans for material vendors, even though they're no longer explicitly required

## What we'd do

If you're a bank:
1. Map every SR 11-7 model to keep, re-tier or reclassify this week.
2. Write a one-page materiality method and get it approved.
3. Stand up a separate inventory for generative and agentic AI, using the OCC's four tiers as a starting point.

If you sell AI to banks:
1. Draft answers to the ten questions above before procurement asks.
2. Offer change notice, a training-data clause and an incident timeline in your standard paper.
3. Make decision logs exportable.

## Common questions

**What is SR 11-7?**
SR 11-7 was the Federal Reserve's Guidance on Model Risk Management, issued with the OCC on April 4, 2011. It set US banks' expectations for building, validating and governing models for 15 years, until SR 26-2 replaced it on April 17, 2026.

**What replaced SR 11-7?**
SR 26-2, Revised Guidance on Model Risk Management, issued April 17, 2026 by the Federal Reserve, OCC and FDIC. It also supersedes SR 21-8, the 2021 interagency statement on models used for BSA/AML compliance.

**Does SR 26-2 still require annual model validation?**
No. SR 11-7 called for periodic review of each model at least annually. SR 26-2 sets no fixed cadence and ties the depth and timing of oversight to materiality, which depends on a model's purpose and exposure.

**Is SR 11-7 still useful after SR 26-2?**
Yes, as a working program. Most of the lifecycle is the same, so banks are re-tiering their SR 11-7 programs rather than scrapping them. Its specific expectations, such as annual review, no longer apply as guidance.

**Does SR 26-2 cover generative AI?**
No. A footnote puts generative and agentic AI outside its scope because they're novel and changing fast. Banks are still expected to govern them, and the OCC's November 2026 examiner framework, Bulletin 2026-54, covers that ground.

**What changed for vendor models under SR 26-2?**
Vendor models now have their own section. The principles still apply when a vendor withholds code or data: the bank should understand the model's soundness, design, data and performance, and monitor outcomes. Customizations should be documented, justified and evaluated.

**Which banks does SR 26-2 apply to?**
It's expected to be most relevant to banking organizations with over $30 billion in total assets. The OCC says it may also be relevant to smaller institutions with significant model risk.

**What do banks now ask AI vendors?**
Expect questions on model design and testing evidence, notice before model or feature changes, whether bank data trains models for other customers, incident notification timelines, liability for errors, and the records needed to reconstruct a decision.

## Next move

Pull your three most material models and re-tier them under SR 26-2's materiality test this week. For the full text walk-through, read [what SR 26-2 is](https://lowob.com/research/what-is-sr-26-2/); for the AI side, read our [OCC Bulletin 2026-54 breakdown](https://lowob.com/news/occ-bulletin-2026-54/).

## Changelog

- 2026-11-28: Edited and fact-checked before launch: rechecked every date, threshold and footnote against SR 26-2, the OCC release and Bulletin 2026-54 (all confirmed); clarified that Bulletin 2026-54's tiers are illustrative and set no new expectations; confirmed the planned RFI is still unpublished; removed law firm publication dates from the regulatory timeline; reworded the board approval checklist item to match Sullivan & Cromwell's reading.
- 2026-11-28: Rebuilt around the "SR 11-7" query; expanded the side-by-side table (materiality, inventory, vendor contingency); added a dated timeline, a "what banks now ask AI vendors" table drawn from SR 26-2, the OCC framework and Arnold & Porter, a worked example, and a re-tiering checklist; linked the OCC Bulletin 2026-54 page; added the FDIC 2017 letter as a source.
- 2026-11-17: Page updated.

## Sources

- [Federal Reserve: SR 11-7, Guidance on Model Risk Management (April 4, 2011)](https://www.federalreserve.gov/supervisionreg/srletters/sr1107.htm)
- [Federal Reserve: SR 26-2, Revised Guidance on Model Risk Management (April 17, 2026)](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm)
- [Federal Reserve: SR 26-2 attachment, Revised Guidance on Model Risk Management (PDF)](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)
- [OCC News Release 2026-29: updated model risk management guidance (April 17, 2026)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-29.html)
- [OCC Bulletin 2026-54: Super Intelligence, Supervisory Framework (November 4, 2026)](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC: Supervisory Framework on Bank Use of Super Intelligence (PDF)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [FDIC FIL-22-2017: adoption of supervisory guidance on model risk management (June 7, 2017)](https://www.fdic.gov/news/financial-institution-letters/2017/fil17022.html)
- [Orrick: Agencies overhaul model risk management guidance for banks (April 24, 2026)](https://www.orrick.com/en/Insights/2026/04/Agencies-Overhaul-Model-Risk-Management-Guidance-for-Banks-Heres-What-Changed)
- [Sullivan & Cromwell: OCC, Fed, FDIC issue revised guidance on model risk management (April 29, 2026)](https://www.sullcrom.com/insights/memo/2026/April/OCC-Fed-FDIC-Issue-Revised-Guidance-Model-Risk-Management)
- [Arnold & Porter: OCC issues supervisory framework for bank use of super intelligence (November 11, 2026)](https://www.arnoldporter.com/en/perspectives/advisories/2026/11/occ-issues-supervisory-framework-for-bank-use-of-super-intelligence)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
