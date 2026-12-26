# NIST AI RMF vs ISO/IEC 42001

Source: https://lowob.com/research/nist-ai-rmf-vs-iso-42001/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-18
Updated: 2026-12-23
Function: Strategy

> Summary: NIST AI RMF is free, voluntary guidance on AI risk. ISO/IEC 42001 is a management system standard you can have audited. Use NIST to plan and ISO to prove.

The NIST AI Risk Management Framework (AI RMF) is free, voluntary guidance from the US National Institute of Standards and Technology on identifying and managing AI risk. ISO/IEC 42001 is an international standard that sets requirements for an AI management system, and an organization can have itself audited against it. For most firms NIST is the place to start, because it's free and gives you a structure for the work, and ISO/IEC 42001 comes in when a customer wants audited proof.

The [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) maps 12 controls across SR 26-2, OCC 2026-54, the NIST AI RMF and the EU AI Act.

## What each one is

Each has its own explainer, one on [the NIST AI RMF](https://lowob.com/research/what-is-the-nist-ai-risk-management-framework/) and one on [ISO/IEC 42001](https://lowob.com/research/what-is-iso-42001/). This piece compares them.

The AI RMF is a framework that describes outcomes to aim for under four functions, which are govern, map, measure and manage. It doesn't say how much is enough, and nobody audits against it. What you get from it is a shared language for AI risk that buyers, auditors and other frameworks refer to.

There's also a successor in draft. On December 9, 2026, NIST published the initial public draft of the Super Intelligence Risk Management Framework (SI RMF 2.0, NIST SP 2400-101 ipd), and comments are due February 8, 2027. The new name follows Executive Order 14434 (September 29, 2026), which tells federal agencies to say "super intelligence" where they said "artificial intelligence" and leaves the legal meaning unchanged. The draft stays voluntary and keeps the four functions with the same category and subcategory counts, and NIST says the changes are intended to be backwards compatible, so the comparison below still holds for it.

ISO/IEC 42001 is a management system standard, built on the same clause structure as ISO 27001 and ISO 9001. It requires a defined scope, an AI policy, assigned roles, risk and impact assessment, chosen controls, internal audit, management review and continual improvement. A passed audit tells you that system exists and runs, but it doesn't tell you any AI output is correct.

|  | NIST AI RMF | ISO/IEC 42001 |
| --- | --- | --- |
| Publisher | US National Institute of Standards and Technology | ISO and IEC, international |
| Type | Voluntary framework of outcomes | Requirements for a management system |
| Certifiable | No | Yes, by an accredited certification body |
| Cost to obtain | Free | CHF 225 for the standard, plus audit fees if audited |
| Structure | Four functions: govern, map, measure, manage | Clauses 4 to 10, plus reference controls in annexes |
| What it produces | A risk vocabulary and profiles | Documented policy, assessments, records and audit evidence |
| Status in 2026 | 1.0 in use; SI RMF 2.0 draft published December 9, 2026, comments due February 8, 2027 | 2023 edition (Edition 1); no revision listed |
| EU AI Act standing | None formal | Not sufficient alone for presumption of conformity |

## Where they overlap and differ

There's a lot of overlap. The crosswalk on NIST's AI Resource Center pairs, for example, GOVERN 2.3 on executive responsibility with ISO clause 5 on leadership and clause 9.3 on management review. MAP 1.1 on intended purpose maps to ISO's AI system impact assessment, and MEASURE 2.4 on monitoring in production maps to clause 9.1 on monitoring and measurement.

Where they differ is in what you're obliged to do and what you can prove. NIST describes what good looks like, while ISO sets requirements you audit yourself against, and if you want a certificate, an external auditor checks them too. ISO also makes you do the dull parts (document control, competence records, corrective actions), and NIST says more about the AI risks themselves.

## How regulation changes the choice

Neither framework is a legal requirement in itself. If you sell into the EU, the AI Act's high-risk obligations now apply to Annex III systems from December 2, 2027, and to Annex I systems from August 2, 2028, after Regulation (EU) 2026/1744 amended the timetable. The route to presumption of conformity is harmonized European standards, and it only covers the requirements each standard deals with. The first, EN 18286 for quality management systems, was referenced in the EU's Official Journal on October 14, 2026 and is cited for Articles 11(1) and 17(1). [Orrick](https://www.orrick.com/en/Insights/2026/10/First-Harmonised-Technical-Standard-Published-Under-the-EU-AI-Act) notes it uses the same management system structure as ISO/IEC 42001 and is designed to sit on top of it, but that 42001 alone does not confer the presumption.

Don't assume a framework gives you legal cover in the US either. Colorado's 2024 AI Act offered a rebuttable presumption of compliance for following frameworks like NIST's, but [the law that replaces it](https://lowob.com/research/colorado-ai-act-2027/) on January 1, 2027 took that out, so check the state law you're working under.

US banks have a separate line to follow. SR 26-2, the Federal Reserve letter of April 17, 2026, replaced SR 11-7 as model risk guidance, with the OCC and FDIC issuing the same text, and neither NIST nor ISO substitutes for it. It leaves generative and agentic AI out of scope, and for those the OCC gave its examiners a [separate framework](https://lowob.com/research/occ-bulletin-2026-54-explained/) in November 2026. There's more in [What is model risk management?](https://lowob.com/research/what-is-model-risk-management/).

## Which to choose

| Situation | Start with |
| --- | --- |
| First AI policy, no customer pressure yet | NIST AI RMF, free, as the structure for an inventory and risk register |
| Enterprise buyers asking for AI governance evidence in security reviews | ISO/IEC 42001 gap assessment, then an external audit if deals depend on it |
| Already certified to ISO 27001 | ISO/IEC 42001, reusing the same management system |
| Building or selling high-risk AI into the EU | ISO/IEC 42001 as the base, with EN 18286 layered on |
| US-regulated bank or lender | SR 26-2 first (and the OCC's Bulletin 2026-54 framework for generative and agentic AI), with NIST as the AI risk vocabulary |
| Mostly using vendor tools, low exposure | NIST functions as a checklist; no external audit |

If a deal depends on a certificate, start early. On the Cloud Security Alliance figures in **lowob**'s [ISO/IEC 42001 explainer](https://lowob.com/research/what-is-iso-42001/), the audit takes roughly 5 to 14 weeks once you've prepared, and most of that is the gap for fixing findings between the two stages. If nobody has asked for one, the NIST framework gets you most of the same groundwork, the register and the decision log, for free.

## The lowob view

**lowob**'s view is that both frameworks want the same basic thing from you, a record of what you do and what you learn from it, even though they ask for it differently. NIST's map function is an inventory of each AI use and its context, and ISO's documented information, management review and continual improvement add up to a decision record with outcomes written back. Regulators want the chain from decision to result, which is the argument in [Regulators Want the Chain of Decisions](https://lowob.com/research/regulators-want-the-chain-not-the-model/).

So build one record and map it to both. Keep a register of each AI use with its owner, purpose, data, autonomy level and approver, log each material decision with its reason, status and expected outcome, and review the outcomes quarterly. That one set of paperwork serves a NIST self-assessment today and an ISO audit later.

## What lowob would do

- **Start with NIST if nobody is asking for proof yet.** It's free, and its four functions give you a structure for the AI inventory and risk register.
- **Move to ISO when a deal needs it.** Do the gap assessment first, and book the external audit only if buyers want the certificate.
- **If you sell high-risk AI into the EU, work to EN 18286 as well.** Neither framework is enough there on its own, and a harmonized standard only carries the presumption of conformity for the requirements it covers.
- **Keep one AI register and one decision log.** They serve either framework, so you won't have to redo the paperwork when a customer asks about the other one.

## Common questions

### What is the difference between NIST AI RMF and ISO 42001?

The NIST AI RMF is free, voluntary US guidance on managing AI risk. ISO/IEC 42001 is an international management system standard for AI that organizations can have audited against its requirements.

### Can you be certified to the NIST AI RMF?

No. NIST publishes it for voluntary use, and there is no certification scheme. Firms that need audit evidence use ISO/IEC 42001.

### Does ISO 42001 make you compliant with the EU AI Act?

Not on its own. It doesn't give presumption of conformity, which harmonized standards such as EN 18286 do for the requirements they cover, though it's a sound base for the management system the Act expects.

## Sources and notes

- [NIST, AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework), page updated December 9, 2026. Primary source; release date and revision status.
- [IEC Webstore, ISO/IEC 42001:2023 Artificial intelligence management system](https://webstore.iec.ch/publication/90574), December 18, 2023. Standard abstract; full text is paid.
- [NIST AI Resource Center, NIST AI RMF to ISO/IEC 42001 crosswalk](https://airc.nist.gov/docs/NIST_AI_RMF_to_ISO_IEC_42001_Crosswalk.pdf), undated. Maps to the draft (FDIS) text of the standard; clause numbers may differ slightly from the final edition.
- [Orrick, First harmonised technical standard published under the EU AI Act](https://www.orrick.com/en/Insights/2026/10/First-Harmonised-Technical-Standard-Published-Under-the-EU-AI-Act), October 27, 2026. Law firm analysis of EN 18286.
- [Steptoe via Mondaq, EU AI Act amendments enter into force](https://webiis08.mondaq.com/technology/1824674/eu-ai-act-amendments-enter-into-force), July 30, 2026. Law firm summary of Regulation (EU) 2026/1744 and the revised dates.
- [Federal Reserve, SR 26-2: Revised guidance on model risk management](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm), April 17, 2026. Primary supervisory letter; applies to US banking organizations.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). NIST AI RMF vs ISO/IEC 42001. **lowob**. Published October 18, 2026, updated December 23, 2026. [https://lowob.com/research/nist-ai-rmf-vs-iso-42001/](https://lowob.com/research/nist-ai-rmf-vs-iso-42001/)

BibTeX

```
@online{lowob2026nistairmfvsiso42001,
  author  = {{lowob RESEARCH}},
  title   = {NIST AI RMF vs ISO/IEC 42001},
  organization = {lowob},
  date    = {2026-10-18},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/nist-ai-rmf-vs-iso-42001/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the price of ISO/IEC 42001, typical audit timing and Colorado's removal of its presumption for following frameworks like NIST's.
- December 23, 2026: Clarified that ISO/IEC 42001 certification is optional, what EN 18286's presumption of conformity covers, and that SR 26-2 leaves generative and agentic AI out of scope.
- December 13, 2026: Added the SI RMF 2.0 draft (December 9, 2026; comments due February 8, 2027) and the Executive Order 14434 rename. Added the Annex I date (August 2, 2028). NIST page date updated to December 9, 2026.

Oct 18, 2026: First published.

## Next move

Write a one-page register of every AI tool your firm uses, with an owner, purpose, data touched and autonomy level for each. It's useful for both frameworks, so it's a good place to start.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
